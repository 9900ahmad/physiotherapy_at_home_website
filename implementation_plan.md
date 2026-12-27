# SouthDelhi Physio: Standalone Condition Pages, Real Photography & AI-Ready SEO Architecture

Upgrade the South Delhi Physiotherapy at Home site so every individual condition is published as its own separate, standalone pre-rendered HTML page with clean canonical URLs, unique metadata and structured schema, realistic physiotherapy photography replacing all sketched SVG diagrams, grouped topic FAQs at the bottom of the homepage, and full `sitemap.xml`, `llms.txt`, and `llms-full.txt` files for search engines and AI assistants.

## User Review & Critical Decisions

> [!IMPORTANT]
> You skipped the clarifying questions, so the plan below applies our recommended defaults. Review these choices and click Proceed (or share any adjustment you prefer) before we start building.

- **Page Granularity (Recommended Default)**: **30 completely separate condition pages** (1 condition = 1 topic = 1 standalone URL) plus 6 specialty hubs and 4 core pages (**40 standalone HTML pages total**), splitting previously combined topics (such as Tennis Elbow vs. Achilles/Plantar Fasciitis, Spine Surgery vs. Shoulder Surgery vs. Fracture ORIF, Osteoporosis vs. Sarcopenia, and Spinal Cord Injury).
- **Static SEO Rendering (Recommended Default)**: Build-time pre-rendering outputs a real standalone HTML document for every single URL (`/<clean-slug>/index.html`) containing its own server-readable `<title>`, meta description, canonical tag, OpenGraph tags, JSON-LD schema (`MedicalWebPage`, `BreadcrumbList`, `FAQPage`, `MedicalBusiness`), and full **H1–H5** body content—while keeping instant client-side navigation in the browser.
- **Photography Replacement (Recommended Default)**: Replace every sketched line-art SVG illustration with **6 original, photorealistic editorial physiotherapy photographs** (one high-resolution photo per clinical specialty generated specifically for this site, styled cleanly with natural lighting and real South Delhi home-care atmosphere). Because the platform caps image generation at 6 assets per request, the 6 specialty photographs cover every condition card and hero across their matching clinical domain, with clean descriptive captions and alt text.
- **Homepage FAQ Section (Recommended Default)**: Add a comprehensive, category-grouped **Topic FAQ Accordion** at the bottom of the homepage containing key patient questions across all 6 specialties—each answer paired with a direct internal link to that condition’s standalone page and backed by homepage `FAQPage` structured data.
- **AI Crawler & Search Indexing Files**: Publish an updated `sitemap.xml` (all 40 clean URLs), AI-friendly `robots.txt` explicitly welcoming major search and AI crawlers, concise `llms.txt` directory index, and comprehensive `llms-full.txt` knowledge file summarizing symptoms, red flags, rehab phases, FAQs, and canonical links for every condition.

---

## 1. Overview & Core Concept

- **What It Does**: Delivers a complete, fast, mobile-first South Delhi home physiotherapy website where **every single medical condition lives on its own dedicated standalone page** with rich clinical explanations, real photography, structured symptoms and rehab phases, FAQs, and cross-linked care pathways.
- **Target Audience / Persona**: Patients and family caregivers in South Delhi searching Google or AI assistants (ChatGPT, Gemini, Perplexity, Claude) for practical, trustworthy relief from specific pain, injury, neurological, post-surgery, or senior mobility problems at home.
- **Key Value**: Search engines and AI tools can directly crawl, index, and cite each individual condition URL independently without JavaScript-only barriers, while human visitors experience natural photography, calm editorial reading flow, and effortless booking.

---

## 2. User Experience & Visual Design

- **Key User Flows**:
  1. **Landing & Discovery (Homepage)**: Hero showcasing real doorstep physiotherapy photography → 6 clinical specialty cards with real photos → featured condition spotlights → 3-step home care process → South Delhi recovery stories → **grouped topic-by-topic FAQ section** linked directly to standalone condition pages → booking call to action.
  2. **1-Condition-1-Page Deep Reading**: Opening any clean URL (for example `/sciatica-treatment-south-delhi/` or `/achilles-tendinitis-plantar-fasciitis-rehab/`) loads a standalone page with breadcrumb trail, photorealistic editorial hero image, quick-facts summary, sticky table of contents, symptom table, urgent red flags, deep nested **H1 → H2 → H3 → H4 → H5** clinical prose with in-text internal links, phase-by-phase home protocol, topic-specific FAQ accordion, supporting keyword intent summary, and related condition photo cards.
  3. **Browsing & Filtering**: Full directory lets visitors search or filter across all 30 standalone condition pages by clinical specialty.
  4. **Booking Request**: Validated home visit request form pre-selects the condition you came from and saves requests locally in the browser for review and management.
- **Visual Identity & Theme**:
  - *Aesthetic Direction*: Calm, trustworthy medical-editorial sanctuary matching real South Delhi residential home care—warm natural light, generous whitespace, and crisp reading structure.
  - *Color Palette & Mood*: 60% crisp clinical alabaster (`--color-canvas`) and pure white reading sheets (`--color-surface`), 30% soft sage-tint panels (`--color-surface-tint`), hairline borders (`--color-border-hair`), and deep pine-slate typography (`--color-ink`), 10% focused clinical teal (`--color-teal-brand`) for primary actions and internal links, plus restrained amber (`--color-alert-ink`) strictly for urgent red-flag notices with explicit text labels.
  - *Typography & Hierarchy*: `Fraunces` editorial serif for authoritative H1–H3 headings paired with `Plus Jakarta Sans` for dense clinical prose, H4–H5 subheadings, navigation, and UI tables, plus tabular monospace figures for session ranges and week timelines.
  - *Component Styling & Layout*: Strict single-row 3-zone top navigation (single clean wordmark, 4 concise single-line links, 1 primary `Book Home Visit` button) with a full mobile drawer; unboxed typographic metadata with `·` separators (zero static pill badges); all-around hairline borders (zero thick left accent stripes); full-bleed responsive `object-cover` photographic frames replacing all sketched SVGs.
- **Interactive Feedback & Motion**: Smooth `≤200ms` underline and card-border hovers, instant FAQ disclosure toggles, live search and category filtering with empty-state reset, validated booking confirmation banner, and full `prefers-reduced-motion` support.

---

## 3. Key Product Decisions & Trade-Offs

- **Decision 1: Split Merged Topics Into 30 Standalone Pages**
  - *Chosen Approach*: Give every core condition its own dedicated slug, pre-rendered HTML page, metadata, JSON-LD schema, H1–H5 hierarchy, and FAQ set—expanding from 24 to 30 distinct condition guides (40 total URLs including hubs and core pages).
  - *Why*: Directly fulfills “one condition = one topic = one page” so search engines rank each specific query (like *Osteoporosis* separately from *Sarcopenia*, or *Spinal Surgery* separately from *ORIF Fracture Fixation*, or *Tennis Elbow* separately from *Achilles Tendinitis*).
  - *Alternatives Considered*: Keeping 24 merged pages was rejected because pairing two conditions on one URL dilutes topic authority and canonical clarity.

- **Decision 2: True Build-Time Pre-Rendered Static HTML Per URL**
  - *Chosen Approach*: Add a lightweight build-time generator that renders each of the 40 routes directly into its own static `index.html` inside the route folder, complete with unique `<title>`, `<meta>`, `<link rel="canonical">`, JSON-LD scripts, and full readable HTML H1–H5 content, plus `sitemap.xml`, `robots.txt`, `llms.txt`, and `llms-full.txt`.
  - *Why*: Guarantees both traditional crawlers and AI fetchers immediately receive complete HTML text, headings, schema, and FAQs even without executing JavaScript, while still allowing smooth instant navigation in the browser.
  - *Alternatives Considered*: Client-side-only SPA routing leaves initial HTML empty for non-JS AI crawlers and makes every URL share the same raw source markup.

- **Decision 3: Photorealistic Specialty Photography Replacing All Sketch SVGs**
  - *Chosen Approach*: Generate 6 high-resolution, realistic home-physiotherapy photographs in one parallel batch (Spinal/Sciatica care, Joint/Knee therapy, Neurological/Stroke rehab, Sports injury rehab, Post-operative TKR/mobility care, and Senior/Geriatric balance care) and remove the sketched SVG component completely.
  - *Why*: Real human physiotherapy photography builds immediate clinical trust with patients and families, directly resolving the feedback against sketch drawings while staying cleanly within the platform’s 6-image generation cap.
  - *Alternatives Considered*: External stock URLs are banned for reliability/hermetic loading; keeping SVGs directly violates the user’s request.

- **Decision 4: Homepage Topic-Linked FAQ Section**
  - *Chosen Approach*: Render all 6 specialty groups’ top FAQs in a clean filterable accordion at the bottom of the homepage, where every expanded answer links directly to its full standalone condition page and mirrors valid `FAQPage` JSON-LD.
  - *Why*: Satisfies user search intent right on the homepage while pushing strong internal authority down into every individual condition URL.

---

## 4. Technical Architecture & Data Strategy

### Architecture & Component Diagram

```text
┌─────────────────────────────────────────────────────────────────────────┐
│                       Canonical Condition Catalog                       │
│  30 Standalone Conditions · 6 Specialty Hubs · 4 Core Pages (40 URLs)   │
│  6 Photorealistic Specialty Images · Unified Metadata & FAQ Knowledge   │
└───────────────┬─────────────────────────────────────────┬───────────────┘
                │                                         │
                ▼                                         ▼
┌───────────────────────────────┐         ┌───────────────────────────────┐
│   Interactive Browser Layer   │         │ Build-Time SEO & AI Generator │
│  • 3-Zone Header + Drawer     │         │  • 40 Standalone HTML Pages   │
│  • Homepage + Grouped FAQs    │         │    (/<slug>/index.html)       │
│  • Standalone Condition View  │         │  • Unique Meta + Canonical    │
│    (H1→H5, Symptoms, Photos)  │         │  • MedicalWebPage + FAQPage   │
│  • Searchable All-Topics Grid │         │  • Complete sitemap.xml       │
│  • Local Booking Request Log  │         │  • AI-open robots.txt         │
└───────────────┬───────────────┘         │  • llms.txt + llms-full.txt   │
                │                         └───────────────────────────────┘
                ▼
┌───────────────────────────────┐
│   Real-Photo Media Delivery   │
│  6 Generated JPG Assets       │
│  (Spinal · Joint · Neuro ·    │
│   Sports · Post-Op · Senior)  │
│  + Resilient Fallback Wrapper │
└───────────────────────────────┘
```

### Data Model & State
- **Condition Record**: Unique slug, clean canonical URL, parent specialty hub, dedicated specialty photograph + descriptive alt text, primary & supporting keywords, search-intent summary, quick-facts table, symptom matrix, urgent red flags, deep nested H2→H3→H4→H5 sections with contextual in-text internal links, phase-by-phase protocol, topic-specific FAQ array, and related condition slugs.
- **Specialty Hub Record**: Dedicated path, lead overview, home-care rationale, linked standalone condition pages, 3-step process, and cross-hub links.
- **Booking History**: Client-side validated request records stored in browser `localStorage` so submitted home visit requests persist across refreshes and can be managed or removed.

### Interactive Component & State Mapping
- **Navigation & Clean Routing**: Clicking any real `<a href="/clean-slug/">` link loads the target view instantly with synced `<title>`, canonical tag, meta description, OpenGraph, and JSON-LD schema; full browser reloads hit the matching pre-rendered standalone HTML page seamlessly.
- **Homepage Topic FAQ Accordion**: Interactive category tabs filter FAQs across Spinal, Joint, Neuro, Sports, Post-Op, and Senior topics, with smooth open/close disclosures and direct deep links into each condition’s dedicated page.
- **Directory Search & Filter**: Instant keyword search and segmented specialty tabs narrow all 30 condition cards with a clear empty state and reset button.
- **Booking Form**: Validates name and 10-digit phone number, auto-selects condition from query parameter when clicked from a guide, displays immediate confirmation status, and updates saved request history.

### Key Deliverables Generated for Search Engines & AI Tools
- **40 Standalone HTML Documents**: Every URL emits complete static semantic HTML (`<h1>`–`<h5>`, symptom tables, red flags, FAQs, internal links, and JSON-LD).
- **`sitemap.xml`**: Lists all 40 clean canonical URLs with logical crawl priorities.
- **`robots.txt`**: Explicitly allows Google, Bing, and major AI crawlers (`GPTBot`, `OAI-SearchBot`, `ClaudeBot`, `PerplexityBot`, `Google-Extended`) and advertises both `sitemap.xml` and `llms.txt`.
- **`llms.txt`**: Concise structured directory index following the standard `llms.txt` specification so AI tools navigate directly to the right solution page.
- **`llms-full.txt`**: Complete plain-markdown clinical knowledge base summarizing every condition’s symptoms, red flags, rehab phases, FAQs, and South Delhi service coverage for rich AI citations.
