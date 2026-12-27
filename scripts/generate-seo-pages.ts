import fs from 'node:fs';
import path from 'node:path';
import { createElement } from 'react';
import { renderToStaticMarkup } from 'react-dom/server';
import App from '../src/App';
import { getSeo, ROUTES, seoTags } from '../src/lib/seo';
import { BRAND, SITE_ORIGIN, PATIENT_GUIDES } from '../src/data/patientGuides';
import { ALL_CONDITIONS } from '../src/data/conditionsIndex';
const dist=path.resolve('dist');
const base=fs.readFileSync(path.join(dist,'index.html'),'utf8');
const esc=(s:string)=>s.replace(/&/g,'&amp;').replace(/</g,'&lt;').replace(/>/g,'&gt;').replace(/"/g,'&quot;');
function buildPage(route:string,filename?:string) {
  const seo=getSeo(route);
  const head=[`<link rel="canonical" href="${esc(SITE_ORIGIN+seo.canonicalPath)}"/>`,...seoTags(seo).map(([a,k,v])=>`<meta ${a}="${esc(k)}" content="${esc(v)}"/>`),...seo.jsonLd.map(j=>`<script type="application/ld+json" data-dynamic-seo="true">${JSON.stringify(j).replace(/</g,'\\u003c')}</script>`)].join('\n');
  const markup=renderToStaticMarkup(createElement(App,{initialPath:route}));
  const html=base.replace(/<title>[\s\S]*?<\/title>/,`<title>${esc(seo.title)}</title>`).replace('<!-- SEO_HEAD -->',()=>head).replace('<div id="root"></div>',()=>'<div id="root">'+markup+'</div>');
  if(!html.includes('<h1') || !html.includes('rel="canonical"')) throw Error('Missing SEO markup '+route);
  const target=path.join(dist,filename??(route==='/'?'index.html':route.slice(1)+'index.html'));
  fs.mkdirSync(path.dirname(target),{recursive:true});fs.writeFileSync(target,html);
}
for(const route of ROUTES)buildPage(route);
buildPage('/404/','404.html');
const indexed=ROUTES.filter(r=>getSeo(r).robots.startsWith('index'));
// Check the actual pre-rendered HTML, not just the route configuration.
// Fail the build rather than deploy orphan pages or dead internal hrefs.
function verifyInternalNavigation(routes: string[]) {
  const routeSet = new Set(routes);
  const conditionSet = new Set(ALL_CONDITIONS.map(c => c.canonicalPath));
  const graph = new Map<string, Set<string>>();
  const conditionGraph = new Map<string, Set<string>>();
  const linksIn = new Map<string, number>();
  const read = (route: string) => fs.readFileSync(path.join(dist, route === '/' ? 'index.html' : route.slice(1) + 'index.html'), 'utf8');
  const extract = (source: string, markup: string) => {
    const links = new Set<string>();
    for (const match of markup.matchAll(/<a\b[^>]*\bhref="([^"]+)"/g)) {
      const raw = match[1].replace(/&amp;/g, '&');
      const url = new URL(raw, SITE_ORIGIN + source);
      if (url.origin !== SITE_ORIGIN) continue;
      if (routeSet.has(url.pathname)) {
        if (url.pathname !== source) links.add(url.pathname);
      } else if (!fs.existsSync(path.join(dist, url.pathname.replace(/^\//, '')))) {
        throw new Error('Broken internal link: ' + source + ' → ' + raw);
      }
    }
    return links;
  };
  for (const route of routes) {
    const html = read(route);
    graph.set(route, extract(route, html));
    if (conditionSet.has(route)) {
      const main = html.match(/<main\b[^>]*>[\s\S]*?<\/main>/)?.[0] || '';
      const peerLinks = new Set([...extract(route, main)].filter(link => conditionSet.has(link)));
      if (peerLinks.size < 2) throw new Error('Too few contextual condition links: ' + route);
      conditionGraph.set(route, peerLinks);
      for (const link of peerLinks) linksIn.set(link, (linksIn.get(link) || 0) + 1);
    }
  }
  function walk(start: string, links: Map<string, Set<string>>) {
    const seen = new Map([[start, 0]]);
    const pending = [start];
    while (pending.length) {
      const source = pending.shift()!;
      for (const target of links.get(source) || []) {
        if (!seen.has(target)) { seen.set(target, seen.get(source)! + 1); pending.push(target); }
      }
    }
    return seen;
  }
  const depths = walk('/', graph);
  if (depths.size !== routes.length || Math.max(...depths.values()) > 2) throw new Error('Orphaned or deeply nested page detected');
  for (const route of routes) if (walk(route, graph).size !== routes.length) throw new Error('Disconnected navigation from ' + route);
  for (const route of conditionSet) {
    if ((linksIn.get(route) || 0) < 2) throw new Error('Missing incoming peer links: ' + route);
    if (walk(route, conditionGraph).size !== conditionSet.size) throw new Error('Disconnected condition network from ' + route);
  }
  console.log('Crawl audit: ' + routes.length + ' linked pages, max home depth ' + Math.max(...depths.values()) +
    ', ' + [...conditionGraph.values()].reduce((n, links) => n + links.size, 0) + ' condition-to-condition links');
}
verifyInternalNavigation(indexed);
const sitemap='<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n'+indexed.map(r=>'  <url><loc>'+esc(SITE_ORIGIN+r)+'</loc></url>').join('\n')+'\n</urlset>\n';
const indexText='# '+BRAND+'\n\n> Educational home physiotherapy guidance in South Delhi. Not a substitute for diagnosis or treatment.\n\n'+indexed.map(r=>'- ['+getSeo(r).title+']('+SITE_ORIGIN+r+'): '+getSeo(r).description).join('\n')+'\n';
const full=indexText+'\n'+ALL_CONDITIONS.map(c=>{const g=PATIENT_GUIDES[c.slug];return '## '+g.title+'\n'+SITE_ORIGIN+c.canonicalPath+'\n\n'+g.summary+'\n\nUrgent care: '+g.urgent+'\n\n'+g.nextSteps.map(p=>'- '+p).join('\n')+'\n\n'+g.assessment+'\n\n'+g.progress+'\n\n'+g.faqs.map(f=>'Q: '+f.question+'\nA: '+f.answer).join('\n\n')+'\n\nSources: '+g.sources.map(s=>s.url).join(', ');}).join('\n\n');
const files={'sitemap.xml':sitemap,'robots.txt':'User-agent: *\nAllow: /\nSitemap: '+SITE_ORIGIN+'/sitemap.xml\n','llms.txt':indexText,'llms-full.txt':full};
for(const [file,content] of Object.entries(files))fs.writeFileSync(path.join(dist,file),content);
console.log('Generated '+ROUTES.length+' consistent static HTML pages, 404, sitemap and knowledge indexes');
