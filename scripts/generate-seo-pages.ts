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
const sitemap='<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n'+indexed.map(r=>'  <url><loc>'+esc(SITE_ORIGIN+r)+'</loc></url>').join('\n')+'\n</urlset>\n';
const indexText='# '+BRAND+'\n\n> Educational home physiotherapy guidance in South Delhi. Not a substitute for diagnosis or treatment.\n\n'+indexed.map(r=>'- ['+getSeo(r).title+']('+SITE_ORIGIN+r+'): '+getSeo(r).description).join('\n')+'\n';
const full=indexText+'\n'+ALL_CONDITIONS.map(c=>{const g=PATIENT_GUIDES[c.slug];return '## '+g.title+'\n'+SITE_ORIGIN+c.canonicalPath+'\n\n'+g.summary+'\n\nUrgent care: '+g.urgent+'\n\n'+g.nextSteps.map(p=>'- '+p).join('\n')+'\n\n'+g.assessment+'\n\n'+g.progress+'\n\n'+g.faqs.map(f=>'Q: '+f.question+'\nA: '+f.answer).join('\n\n')+'\n\nSources: '+g.sources.map(s=>s.url).join(', ');}).join('\n\n');
const files={'sitemap.xml':sitemap,'robots.txt':'User-agent: *\nAllow: /\nSitemap: '+SITE_ORIGIN+'/sitemap.xml\n','llms.txt':indexText,'llms-full.txt':full};
for(const [file,content] of Object.entries(files))fs.writeFileSync(path.join(dist,file),content);
console.log('Generated '+ROUTES.length+' consistent static HTML pages, 404, sitemap and knowledge indexes');
