import fs from 'node:fs';
import path from 'node:path';
import { CATEGORY_HUBS } from '../src/data/categories.ts';
import { ALL_CONDITIONS, SOUTH_DELHI_LOCALITIES } from '../src/data/conditionsIndex.ts';
import type { CategoryHub, CategorySlug, ConditionPage } from '../src/data/types.ts';

const SITE_ORIGIN = 'https://pthomedelhi.co.in';
const TODAY = '2026-12-27';

const PHOTO_MAP: Record<CategorySlug, string> = {
  'spinal-care': '/src/assets/images/physio_spinal_home_1798403139551.jpg',
  'joint-rehab': '/src/assets/images/physio_joint_knee_1798403140583.jpg',
  'neuro-rehab': '/src/assets/images/physio_neuro_stroke_1798403139983.jpg',
  'sports-rehab': '/src/assets/images/physio_sports_rehab_1798403142681.jpg',
  'post-operative': '/src/assets/images/physio_postop_tkr_1798403142399.jpg',
  'geriatric-care': '/src/assets/images/physio_geriatric_balance_1798403143041.jpg',
};

function esc(str: string): string {
  return str
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;');
}

function businessSchema() {
  return {
    '@context': 'https://schema.org',
    '@type': 'MedicalBusiness',
    name: 'SouthDelhi Physio',
    medicalSpecialty: 'Physiotherapy',
    url: `${SITE_ORIGIN}/`,
    description:
      'Certified 1-on-1 physiotherapy at home across South Delhi covering spinal pain, sciatica, joint rehab, neurological recovery, sports injuries, post-operative care, and geriatric physiotherapy.',
    areaServed: SOUTH_DELHI_LOCALITIES.map((l) => l.name),
  };
}

function injectHeadAndBody(
  baseHtml: string,
  opts: {
    title: string;
    description: string;
    canonicalPath: string;
    keywords?: string[];
    ogType?: 'website' | 'article';
    image?: string;
    jsonLd: Record<string, unknown>[];
    bodyHtml: string;
  }
): string {
  const canonicalUrl = `${SITE_ORIGIN}${opts.canonicalPath}`;
  const imageUrl = `${SITE_ORIGIN}${opts.image ?? PHOTO_MAP['spinal-care']}`;

  let html = baseHtml
    .replace(/\s*<link\s+rel="canonical"[^>]*\/?>/gi, '')
    .replace(/\s*<meta\s+property="og:url"[^>]*\/?>/gi, '')
    .replace(/\s*<meta\s+property="og:image"[^>]*\/?>/gi, '')
    .replace(/\s*<meta\s+name="twitter:image"[^>]*\/?>/gi, '')
    .replace(/\s*<meta\s+name="keywords"[^>]*\/?>/gi, '')
    .replace(/\s*<script[^>]*data-dynamic-seo="true"[^>]*>[\s\S]*?<\/script>/gi, '');

  html = html.replace(/<title>[\s\S]*?<\/title>/i, `<title>${esc(opts.title)}</title>`);
  html = html.replace(
    /<meta\s+name="description"[\s\S]*?\/>/i,
    `<meta name="description" content="${esc(opts.description)}" />`
  );
  html = html.replace(
    /<meta\s+property="og:title"[\s\S]*?\/>/i,
    `<meta property="og:title" content="${esc(opts.title)}" />`
  );
  html = html.replace(
    /<meta\s+property="og:description"[\s\S]*?\/>/i,
    `<meta property="og:description" content="${esc(opts.description)}" />`
  );
  html = html.replace(
    /<meta\s+property="og:type"[\s\S]*?\/>/i,
    `<meta property="og:type" content="${opts.ogType ?? 'article'}" />`
  );
  html = html.replace(
    /<meta\s+name="twitter:title"[\s\S]*?\/>/i,
    `<meta name="twitter:title" content="${esc(opts.title)}" />`
  );
  html = html.replace(
    /<meta\s+name="twitter:description"[\s\S]*?\/>/i,
    `<meta name="twitter:description" content="${esc(opts.description)}" />`
  );

  const extraHead = [
    `<link rel="canonical" href="${esc(canonicalUrl)}" />`,
    `<meta property="og:url" content="${esc(canonicalUrl)}" />`,
    `<meta property="og:image" content="${esc(imageUrl)}" />`,
    `<meta name="twitter:image" content="${esc(imageUrl)}" />`,
    opts.keywords?.length ? `<meta name="keywords" content="${esc(opts.keywords.join(', '))}" />` : '',
    ...opts.jsonLd.map(
      (schema) =>
        `<script type="application/ld+json" data-dynamic-seo="true">${JSON.stringify(schema)}</script>`
    ),
  ]
    .filter(Boolean)
    .join('\n    ');

  html = html.replace('</head>', `    ${extraHead}\n  </head>`);
  html = html.replace(/<div id="root">[\s\S]*?<\/body>/i, `<div id="root">${opts.bodyHtml}</div>\n  </body>`);
  return html;
}

function renderConditionHtml(page: ConditionPage): string {
  const sectionsHtml = page.sections
    .map(
      (s) => `
      <section id="${esc(s.id)}">
        <h2>${esc(s.h2)}</h2>
        <p>${esc(s.intro)}${
        s.link ? ` ${esc(s.link.context)} <a href="/${esc(s.link.slug)}/">${esc(s.link.label)}</a>.` : ''
      }</p>
        ${s.h3Items
          .map(
            (h3) => `
          <h3>${esc(h3.h3)}</h3>
          <p>${esc(h3.intro)}${
              h3.link
                ? ` ${esc(h3.link.context)} <a href="/${esc(h3.link.slug)}/">${esc(h3.link.label)}</a>.`
                : ''
            }</p>
          ${h3.bullets ? `<ul>${h3.bullets.map((b) => `<li>${esc(b)}</li>`).join('')}</ul>` : ''}
          ${(h3.h4Items ?? [])
            .map(
              (h4) => `
            <h4>${esc(h4.h4)}</h4>
            <p>${esc(h4.intro)}</p>
            ${h4.h5Items
              .map(
                (h5) => `
              <h5>${esc(h5.h5)}</h5>
              ${h5.paragraphs
                .map(
                  (p) =>
                    `<p>${esc(p)}${
                      h5.link
                        ? ` ${esc(h5.link.context)} <a href="/${esc(h5.link.slug)}/">${esc(
                            h5.link.label
                          )}</a>.`
                        : ''
                    }</p>`
                )
                .join('')}
            `
              )
              .join('')}
          `
            )
            .join('')}
        `
          )
          .join('')}
      </section>`
    )
    .join('\n');

  const relatedLinks = page.relatedSlugs
    .map((slug) => ALL_CONDITIONS.find((c) => c.slug === slug))
    .filter((c): c is ConditionPage => Boolean(c))
    .map((c) => `<li><a href="${esc(c.canonicalPath)}">${esc(c.shortTitle)}</a></li>`)
    .join('');

  return `
  <main>
    <article>
      <header>
        <nav aria-label="Breadcrumb">
          <a href="/">Home</a> / <a href="${esc(page.categoryHubPath)}">${esc(page.categoryName)}</a> / <span>${esc(page.shortTitle)}</span>
        </nav>
        <h1>${esc(page.h1)}</h1>
        <p>${esc(page.heroSummary)}</p>
        <img src="${esc(PHOTO_MAP[page.category])}" alt="${esc(page.svgAlt)}" />
      </header>
      <section id="symptoms">
        <h2>Common Symptoms, Triggers &amp; Physiotherapy Focus</h2>
        <table>
          <thead><tr><th>Symptom</th><th>Where Felt</th><th>Trigger</th><th>Physiotherapy Focus</th></tr></thead>
          <tbody>
            ${page.symptomTable
              .map(
                (r) =>
                  `<tr><td>${esc(r.symptom)}</td><td>${esc(r.location)}</td><td>${esc(
                    r.trigger
                  )}</td><td>${esc(r.physioFocus)}</td></tr>`
              )
              .join('')}
          </tbody>
        </table>
        <h3>When to Seek Urgent Medical Evaluation (Red Flags)</h3>
        <ul>${page.redFlags.map((f) => `<li>${esc(f)}</li>`).join('')}</ul>
      </section>
      ${sectionsHtml}
      <section id="rehab-plan">
        <h2>Phase-by-Phase Home Physiotherapy Protocol</h2>
        ${page.rehabPhases
          .map(
            (p) =>
              `<h3>${esc(p.phase)} (${esc(p.timeframe)})</h3><p>Goal: ${esc(
                p.goal
              )} Methods: ${esc(p.interventions)}</p>`
          )
          .join('')}
      </section>
      <section id="faqs">
        <h2>Frequently Asked Questions</h2>
        ${page.faqs
          .map((f) => `<h3>${esc(f.question)}</h3><p>${esc(f.answer)}</p>`)
          .join('')}
      </section>
      <section>
        <h2>Related Conditions &amp; Internal Care Pathways</h2>
        <ul>${relatedLinks}</ul>
      </section>
    </article>
  </main>`;
}

function renderHubHtml(hub: CategoryHub): string {
  const links = hub.conditionsListed
    .map(
      (item) =>
        `<li><a href="/${esc(item.linkedSlug)}/">${esc(item.title)}</a>: ${esc(item.detail)}</li>`
    )
    .join('');

  return `
  <main>
    <nav aria-label="Breadcrumb"><a href="/">Home</a> / <a href="/conditions/">Conditions</a> / <span>${esc(hub.shortName)}</span></nav>
    <h1>${esc(hub.h1)}</h1>
    <p>${esc(hub.lead)}</p>
    <img src="${esc(PHOTO_MAP[hub.slug])}" alt="${esc(hub.svgAlt)}" />
    <h2>Why Doorstep ${esc(hub.shortName)} Works Better at Home</h2>
    <p>${esc(hub.whyHomeCare)}</p>
    <h2>Standalone Condition Pages in ${esc(hub.name)}</h2>
    <ul>${links}</ul>
  </main>`;
}

function writePage(distDir: string, routePath: string, html: string) {
  if (routePath === '/') {
    fs.writeFileSync(path.join(distDir, 'index.html'), html, 'utf8');
    return;
  }
  const cleanDir = routePath.replace(/^\/+|\/+$/g, '');
  const targetDir = path.join(distDir, cleanDir);
  fs.mkdirSync(targetDir, { recursive: true });
  fs.writeFileSync(path.join(targetDir, 'index.html'), html, 'utf8');
}

function generateSitemap(): string {
  const urls: { loc: string; priority: string }[] = [
    { loc: `${SITE_ORIGIN}/`, priority: '1.0' },
    { loc: `${SITE_ORIGIN}/conditions/`, priority: '0.9' },
    { loc: `${SITE_ORIGIN}/south-delhi-service-areas/`, priority: '0.8' },
    { loc: `${SITE_ORIGIN}/book-home-visit/`, priority: '0.9' },
    ...CATEGORY_HUBS.map((h) => ({ loc: `${SITE_ORIGIN}${h.path}`, priority: '0.9' })),
    ...ALL_CONDITIONS.map((c) => ({
      loc: `${SITE_ORIGIN}${c.canonicalPath}`,
      priority: c.slug === 'sciatica-treatment-south-delhi' ? '0.9' : '0.8',
    })),
  ];

  const entries = urls
    .map(
      (u) =>
        `  <url><loc>${u.loc}</loc><lastmod>${TODAY}</lastmod><priority>${u.priority}</priority></url>`
    )
    .join('\n');

  return `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n${entries}\n</urlset>\n`;
}

function generateRobots(): string {
  return `# SouthDelhi Physio — Open to Search Engines and AI Answer Crawlers
User-agent: *
Allow: /

User-agent: Googlebot
Allow: /

User-agent: Bingbot
Allow: /

User-agent: GPTBot
Allow: /

User-agent: OAI-SearchBot
Allow: /

User-agent: ChatGPT-User
Allow: /

User-agent: ClaudeBot
Allow: /

User-agent: anthropic-ai
Allow: /

User-agent: PerplexityBot
Allow: /

User-agent: Google-Extended
Allow: /

User-agent: Applebot-Extended
Allow: /

Sitemap: ${SITE_ORIGIN}/sitemap.xml
# AI knowledge index: ${SITE_ORIGIN}/llms.txt
# Full AI markdown corpus: ${SITE_ORIGIN}/llms-full.txt
`;
}

function generateLlmsTxt(): string {
  const hubSection = CATEGORY_HUBS.map(
    (h) => `- [${h.name}](${SITE_ORIGIN}${h.path}): ${h.metaDescription}`
  ).join('\n');

  const conditionSections = CATEGORY_HUBS.map((h) => {
    const list = ALL_CONDITIONS.filter((c) => c.category === h.slug)
      .map(
        (c) =>
          `- [${c.shortTitle}](${SITE_ORIGIN}${c.canonicalPath}): ${c.metaDescription}`
      )
      .join('\n');
    return `### ${h.name}\n${list}`;
  }).join('\n\n');

  return `# SouthDelhi Physio

> Certified 1-on-1 physiotherapy at home across South Delhi covering spinal care, sciatica, joint rehabilitation, neurological recovery, sports injuries, post-operative surgery rehab, and geriatric senior care.

Every condition has its own dedicated standalone canonical page containing H1–H5 clinical depth, symptom tables, urgent red flags, phase-by-phase home rehabilitation protocols, and topic-specific FAQs.

## Core Pages
- [Home](${SITE_ORIGIN}/): Overview of South Delhi doorstep physiotherapy services, 6 specialty pillars, recovery stories, and topic-linked FAQs.
- [All 30 Condition Pages](${SITE_ORIGIN}/conditions/): Searchable directory of every individual standalone physiotherapy topic.
- [South Delhi Service Areas](${SITE_ORIGIN}/south-delhi-service-areas/): Colonies covered including Greater Kailash, Defence Colony, Hauz Khas, Saket, Vasant Vihar, Green Park, Lajpat Nagar, Malviya Nagar, CR Park, and Kalkaji.
- [Book Home Visit](${SITE_ORIGIN}/book-home-visit/): Request a certified 1-on-1 home physiotherapy assessment.

## Specialty Hubs
${hubSection}

## Standalone Condition Guides (30 Individual Pages)

${conditionSections}

## Full Knowledge Corpus
- [llms-full.txt](${SITE_ORIGIN}/llms-full.txt): Complete markdown text of symptoms, red flags, rehab phases, and FAQs for all 30 conditions.
- [sitemap.xml](${SITE_ORIGIN}/sitemap.xml): Full XML sitemap indexing all 40 clean canonical URLs.
`;
}

function generateLlmsFullTxt(): string {
  const pagesMd = ALL_CONDITIONS.map((c) => {
    const symptoms = c.symptomTable
      .map((s) => `- **${s.symptom}** (${s.location}) — Trigger: ${s.trigger}. Focus: ${s.physioFocus}.`)
      .join('\n');
    const flags = c.redFlags.map((f) => `- ${f}`).join('\n');
    const phases = c.rehabPhases
      .map((p) => `- **${p.phase}** (${p.timeframe}): ${p.goal} Methods: ${p.interventions}`)
      .join('\n');
    const faqs = c.faqs.map((f) => `- **Q: ${f.question}**\n  A: ${f.answer}`).join('\n');
    return `## ${c.h1}
URL: ${SITE_ORIGIN}${c.canonicalPath}
Category: ${c.categoryName}
Primary Keyword: ${c.primaryKeyword}
Supporting Topics: ${c.supportingKeywords.join(', ')}
Typical Sessions: ${c.typicalSessions} | Recovery Window: ${c.recoveryWindow}

${c.heroSummary}

### Symptoms & Physiotherapy Focus
${symptoms}

### Urgent Red Flags
${flags}

### Phase-by-Phase Home Physiotherapy Protocol
${phases}

### Frequently Asked Questions
${faqs}
`;
  }).join('\n---\n\n');

  const localities = SOUTH_DELHI_LOCALITIES.map((l) => `- **${l.name}** (${l.response}): ${l.note}`).join('\n');

  return `# SouthDelhi Physio — Complete Clinical Knowledge Base (llms-full.txt)

Source: ${SITE_ORIGIN}/
Coverage: South Delhi, India (Monday–Sunday, 7:00 AM – 8:30 PM)
Disclaimer: Educational content supports and does not replace in-person medical diagnosis or emergency care.

## South Delhi Localities Served
${localities}

---

${pagesMd}
`;
}

function main() {
  const rootDir = process.cwd();
  const distDir = path.join(rootDir, 'dist');
  const publicDir = path.join(rootDir, 'public');
  const baseTemplatePath = path.join(distDir, 'index.html');

  if (!fs.existsSync(baseTemplatePath)) {
    throw new Error('dist/index.html not found. Run vite build before generate-seo-pages.ts.');
  }

  const baseHtml = fs.readFileSync(baseTemplatePath, 'utf8');
  let generatedCount = 0;

  // 1. Homepage (dist/index.html) with grouped topic FAQ schema and static fallback HTML
  const homeFaqSchema = {
    '@context': 'https://schema.org',
    '@type': 'FAQPage',
    mainEntity: ALL_CONDITIONS.slice(0, 12).map((c) => ({
      '@type': 'Question',
      name: c.faqs[0].question,
      acceptedAnswer: { '@type': 'Answer', text: c.faqs[0].answer },
    })),
  };

  const homeBody = `
  <main>
    <h1>Physiotherapy at home across South Delhi, built around real recovery</h1>
    <p>Certified 1-on-1 home physiotherapy across Greater Kailash, Defence Colony, Hauz Khas, Saket, Vasant Vihar, Green Park, Lajpat Nagar, Malviya Nagar, CR Park, and Kalkaji.</p>
    <img src="${PHOTO_MAP['spinal-care']}" alt="Certified physiotherapist performing gentle lower back and sciatica mobilization at home in South Delhi" />
    <h2>Specialized Doorstep Rehabilitation Hubs</h2>
    <ul>${CATEGORY_HUBS.map((h) => `<li><a href="${h.path}">${esc(h.name)}</a></li>`).join('')}</ul>
    <h2>30 Standalone Condition Pages</h2>
    <ul>${ALL_CONDITIONS.map((c) => `<li><a href="${c.canonicalPath}">${esc(c.shortTitle)}</a></li>`).join('')}</ul>
    <h2>Topic-Related Frequently Asked Questions</h2>
    ${ALL_CONDITIONS.slice(0, 12)
      .map(
        (c) =>
          `<h3>${esc(c.faqs[0].question)}</h3><p>${esc(
            c.faqs[0].answer
          )} <a href="${c.canonicalPath}">Read ${esc(c.shortTitle)}</a></p>`
      )
      .join('')}
  </main>`;

  writePage(
    distDir,
    '/',
    injectHeadAndBody(baseHtml, {
      title: 'SouthDelhi Physio – Physiotherapy at Home Across South Delhi',
      description:
        'Certified 1-on-1 physiotherapy at home across South Delhi for sciatica, slip disc, knee OA, frozen shoulder, stroke recovery, sports injuries, post-surgery rehab, and senior care.',
      canonicalPath: '/',
      ogType: 'website',
      image: PHOTO_MAP['spinal-care'],
      jsonLd: [businessSchema(), homeFaqSchema],
      bodyHtml: homeBody,
    })
  );
  generatedCount++;

  // 2. Core Pages
  const corePages = [
    {
      path: '/conditions/',
      title: 'All 30 Standalone Physiotherapy Condition Pages | SouthDelhi Physio',
      description:
        'Browse 30 standalone home physiotherapy condition pages covering spinal pain, sciatica, joint OA, neuro rehab, sports injuries, post-op recovery, and senior care.',
      body: `<main><h1>Complete Physiotherapy Condition Directory (30 Standalone Pages)</h1><ul>${ALL_CONDITIONS.map(
        (c) => `<li><a href="${c.canonicalPath}">${esc(c.shortTitle)}</a> — ${esc(c.categoryName)}</li>`
      ).join('')}</ul></main>`,
    },
    {
      path: '/south-delhi-service-areas/',
      title: 'South Delhi Home Physiotherapy Service Areas | Localities',
      description:
        'Doorstep 1-on-1 physiotherapy coverage across Greater Kailash, Defence Colony, Hauz Khas, Saket, Vasant Vihar, Green Park, Lajpat Nagar, Malviya Nagar, and CR Park.',
      body: `<main><h1>Home Physiotherapy Service Areas Across South Delhi</h1><ul>${SOUTH_DELHI_LOCALITIES.map(
        (l) => `<li><strong>${esc(l.name)}</strong> (${esc(l.response)}): ${esc(l.note)}</li>`
      ).join('')}</ul></main>`,
    },
    {
      path: '/book-home-visit/',
      title: 'Book Physiotherapy at Home in South Delhi | Assessment',
      description:
        'Request a certified 1-on-1 home physiotherapy assessment across South Delhi in your preferred morning, midday, or evening slot.',
      body: `<main><h1>Request a Certified Home Physiotherapy Assessment</h1><p>Book 1-on-1 home care across South Delhi for spinal pain, joint rehab, neurological recovery, sports injuries, post-op care, and senior balance.</p></main>`,
    },
  ];

  for (const cp of corePages) {
    writePage(
      distDir,
      cp.path,
      injectHeadAndBody(baseHtml, {
        title: cp.title,
        description: cp.description,
        canonicalPath: cp.path,
        ogType: 'website',
        image: PHOTO_MAP['spinal-care'],
        jsonLd: [businessSchema()],
        bodyHtml: cp.body,
      })
    );
    generatedCount++;
  }

  // 3. 6 Specialty Hubs
  for (const hub of CATEGORY_HUBS) {
    writePage(
      distDir,
      hub.path,
      injectHeadAndBody(baseHtml, {
        title: hub.metaTitle,
        description: hub.metaDescription,
        canonicalPath: hub.path,
        ogType: 'website',
        image: PHOTO_MAP[hub.slug],
        jsonLd: [
          businessSchema(),
          {
            '@context': 'https://schema.org',
            '@type': 'BreadcrumbList',
            itemListElement: [
              { '@type': 'ListItem', position: 1, name: 'Home', item: `${SITE_ORIGIN}/` },
              { '@type': 'ListItem', position: 2, name: hub.name, item: `${SITE_ORIGIN}${hub.path}` },
            ],
          },
        ],
        bodyHtml: renderHubHtml(hub),
      })
    );
    generatedCount++;
  }

  // 4. 30 Standalone Condition Pages
  for (const cond of ALL_CONDITIONS) {
    writePage(
      distDir,
      cond.canonicalPath,
      injectHeadAndBody(baseHtml, {
        title: cond.metaTitle,
        description: cond.metaDescription,
        canonicalPath: cond.canonicalPath,
        keywords: [cond.primaryKeyword, ...cond.supportingKeywords],
        ogType: 'article',
        image: PHOTO_MAP[cond.category],
        jsonLd: [
          businessSchema(),
          {
            '@context': 'https://schema.org',
            '@type': 'MedicalWebPage',
            name: cond.h1,
            description: cond.metaDescription,
            url: `${SITE_ORIGIN}${cond.canonicalPath}`,
            about: { '@type': 'MedicalCondition', name: cond.shortTitle },
          },
          {
            '@context': 'https://schema.org',
            '@type': 'BreadcrumbList',
            itemListElement: [
              { '@type': 'ListItem', position: 1, name: 'Home', item: `${SITE_ORIGIN}/` },
              {
                '@type': 'ListItem',
                position: 2,
                name: cond.categoryName,
                item: `${SITE_ORIGIN}${cond.categoryHubPath}`,
              },
              {
                '@type': 'ListItem',
                position: 3,
                name: cond.shortTitle,
                item: `${SITE_ORIGIN}${cond.canonicalPath}`,
              },
            ],
          },
          {
            '@context': 'https://schema.org',
            '@type': 'FAQPage',
            mainEntity: cond.faqs.map((faq) => ({
              '@type': 'Question',
              name: faq.question,
              acceptedAnswer: { '@type': 'Answer', text: faq.answer },
            })),
          },
        ],
        bodyHtml: renderConditionHtml(cond),
      })
    );
    generatedCount++;
  }

  // 5. Write sitemap.xml, robots.txt, llms.txt, llms-full.txt to BOTH public/ and dist/
  const sitemapXml = generateSitemap();
  const robotsTxt = generateRobots();
  const llmsTxt = generateLlmsTxt();
  const llmsFullTxt = generateLlmsFullTxt();

  fs.mkdirSync(publicDir, { recursive: true });
  for (const dir of [publicDir, distDir]) {
    fs.writeFileSync(path.join(dir, 'sitemap.xml'), sitemapXml, 'utf8');
    fs.writeFileSync(path.join(dir, 'robots.txt'), robotsTxt, 'utf8');
    fs.writeFileSync(path.join(dir, 'llms.txt'), llmsTxt, 'utf8');
    fs.writeFileSync(path.join(dir, 'llms-full.txt'), llmsFullTxt, 'utf8');
  }

  console.log(
    `Generated ${generatedCount} standalone pre-rendered HTML pages + sitemap.xml + robots.txt + llms.txt + llms-full.txt`
  );
}

main();
