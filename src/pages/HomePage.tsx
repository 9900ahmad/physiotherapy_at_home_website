import { useMemo, useState } from 'react';
import { ArrowRight } from 'lucide-react';
import { ConditionPhoto } from '../components/ConditionPhoto';
import { SiteLink } from '../components/SiteLink';
import { CATEGORY_HUBS } from '../data/categories';
import { ALL_CONDITIONS, SOUTH_DELHI_LOCALITIES } from '../data/conditionsIndex';
import type { CategorySlug } from '../data/types';

interface HomePageProps {
  onNavigate: (path: string) => void;
}

const FEATURED_SLUGS = [
  'sciatica-treatment-south-delhi',
  'slip-disc-physiotherapy-at-home',
  'knee-osteoarthritis-physiotherapy',
  'frozen-shoulder-treatment-at-home',
  'stroke-recovery-physiotherapy-at-home',
  'knee-replacement-tkr-physiotherapy',
];

const TESTIMONIALS = [
  {
    name: 'Rajeshwar Malhotra',
    locality: 'Greater Kailash I',
    condition: 'L5–S1 Sciatica',
    quote:
      'Sitting in traffic for a clinic made my leg pain double every evening. Starting gentle nerve-gliding and core sessions in my own living room calmed the shooting calf pain within three weeks—I returned to desk work without daily painkillers.',
  },
  {
    name: 'Meenakshi Kapoor',
    locality: 'Saket',
    condition: 'Total Knee Replacement (TKR)',
    quote:
      'Our physiotherapist came 48 hours after hospital discharge, worked directly on our bedroom bed and staircase, and tracked my bending milestones weekly. By week six I walked smoothly down to the park with just light support.',
  },
  {
    name: 'Vikramjit Sethi',
    locality: 'Defence Colony',
    condition: 'Parent’s Stroke Recovery',
    quote:
      'Taking my father downstairs for hospital rehab was exhausting for everyone. Consistent 1-on-1 home training taught us safe transfers, eased his arm stiffness, and rebuilt his walking confidence room by room.',
  },
];

export function HomePage({ onNavigate }: HomePageProps) {
  const [faqCategory, setFaqCategory] = useState<'all' | CategorySlug>('all');

  const featured = FEATURED_SLUGS.map((slug) =>
    ALL_CONDITIONS.find((c) => c.slug === slug)
  ).filter((c): c is NonNullable<typeof c> => Boolean(c));

  const topicFaqs = useMemo(() => {
    const items = ALL_CONDITIONS.filter(
      (c) => faqCategory === 'all' || c.category === faqCategory
    ).map((c) => ({
      slug: c.slug,
      canonicalPath: c.canonicalPath,
      category: c.category,
      categoryName: c.categoryName,
      shortTitle: c.shortTitle,
      question: c.faqs[0].question,
      answer: c.faqs[0].answer,
    }));
    return faqCategory === 'all' ? items.slice(0, 12) : items;
  }, [faqCategory]);

  return (
    <main>
      {/* Hero Section with Real South Delhi Doorstep Photography */}
      <section className="border-b border-[#dde6e3] bg-white">
        <div className="mx-auto max-w-6xl px-5 py-14 sm:px-6 md:py-20 lg:px-8">
          <div className="grid grid-cols-1 items-stretch gap-10 lg:grid-cols-12 lg:gap-12">
            <div className="flex flex-col justify-center lg:col-span-6">
              <p className="mb-3 text-xs font-medium text-[#0f6b66]">
                South Delhi · Certified 1-on-1 Home Visits · 30 Standalone Topic Pages
              </p>
              <h1 className="font-serif text-[clamp(2.2rem,4.2vw,3.45rem)] font-semibold leading-[1.08] tracking-tight text-[#162a2c]">
                Physiotherapy at home across South Delhi, built around real recovery
              </h1>
              <p className="mt-5 max-w-xl text-base leading-relaxed text-[#4b6163] sm:text-lg">
                Travelling through traffic with severe back pain, swollen knees, post-surgery incisions, or stroke mobility limits slows healing. Our certified physiotherapists bring hands-on spinal, joint, neurological, sports, post-operative, and senior rehabilitation straight to your doorstep.
              </p>
              <div className="mt-8 flex flex-wrap items-center gap-4">
                <SiteLink
                  to="/book-home-visit/"
                  onNavigate={onNavigate}
                  className="inline-flex items-center gap-2 rounded-md bg-[#0f6b66] px-6 py-3 text-sm font-semibold text-white transition-colors hover:bg-[#0a504c] whitespace-nowrap"
                >
                  Book Home Visit
                  <ArrowRight className="h-4 w-4" aria-hidden="true" />
                </SiteLink>
                <SiteLink
                  to="/conditions/"
                  onNavigate={onNavigate}
                  className="inline-flex items-center rounded-md border border-[#c6d4d0] bg-white px-5 py-3 text-sm font-semibold text-[#162a2c] transition-colors hover:border-[#0f6b66] hover:text-[#0f6b66] whitespace-nowrap"
                >
                  Explore 30 Condition Pages
                </SiteLink>
              </div>
            </div>

            <div className="flex flex-col justify-center lg:col-span-6">
              <ConditionPhoto
                category="spinal-care"
                alt="Certified physiotherapist performing gentle lower back and sciatica mobilization at home in South Delhi"
                priority
                className="w-full"
              />
              <div className="mt-3 flex items-center justify-between text-xs text-[#647a7c]">
                <span>Real 1-on-1 home care across South Delhi residences</span>
                <SiteLink
                  to="/sciatica-treatment-south-delhi/"
                  onNavigate={onNavigate}
                  className="font-semibold text-[#0f6b66] hover:underline whitespace-nowrap"
                >
                  Sciatica page →
                </SiteLink>
              </div>
            </div>
          </div>

          {/* Full-width quiet 4-column summary strip below hero */}
          <div className="mt-12 grid grid-cols-2 gap-6 border-t border-[#dde6e3] pt-8 md:grid-cols-4">
            <div>
              <p className="font-mono text-2xl font-medium tabular-nums text-[#162a2c]">30</p>
              <p className="mt-1 text-xs text-[#647a7c]">Standalone condition pages</p>
            </div>
            <div>
              <p className="font-mono text-2xl font-medium tabular-nums text-[#162a2c]">6</p>
              <p className="mt-1 text-xs text-[#647a7c]">Core clinical specialties</p>
            </div>
            <div>
              <p className="font-mono text-2xl font-medium tabular-nums text-[#162a2c]">45–60 min</p>
              <p className="mt-1 text-xs text-[#647a7c]">Dedicated 1-on-1 home care</p>
            </div>
            <div>
              <p className="font-mono text-2xl font-medium tabular-nums text-[#162a2c]">40</p>
              <p className="mt-1 text-xs text-[#647a7c]">Pre-rendered SEO HTML pages</p>
            </div>
          </div>
        </div>
      </section>

      {/* 6 Care Specialties Bento Section */}
      <section className="mx-auto max-w-6xl px-5 py-16 sm:px-6 lg:px-8">
        <div className="flex flex-col gap-3 md:flex-row md:items-end md:justify-between">
          <div>
            <p className="text-xs font-medium text-[#0f6b66]">Six Core Care Pillars</p>
            <h2 className="mt-1 font-serif text-3xl font-semibold text-[#162a2c]">
              Specialized Doorstep Rehabilitation
            </h2>
          </div>
          <p className="max-w-md text-sm text-[#4b6163]">
            Every specialty links to individual standalone condition pages with dedicated URLs, metadata, schema, and FAQs.
          </p>
        </div>

        <div className="mt-10 grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3">
          {CATEGORY_HUBS.map((hub, idx) => (
            <article
              key={hub.slug}
              className="group flex flex-col overflow-hidden rounded-lg border border-[#dde6e3] bg-white transition-colors hover:border-[#0f6b66]"
            >
              <div className="p-4 pb-0">
                <ConditionPhoto category={hub.slug} alt={hub.svgAlt} compact />
              </div>
              <div className="flex flex-1 flex-col p-5">
                <p className="text-xs text-[#647a7c] tabular-nums">
                  0{idx + 1}. {hub.shortName}
                </p>
                <h3 className="mt-1.5 font-serif text-xl font-semibold text-[#162a2c]">
                  <SiteLink
                    to={hub.path}
                    onNavigate={onNavigate}
                    className="hover:text-[#0f6b66] transition-colors"
                  >
                    {hub.name}
                  </SiteLink>
                </h3>
                <p className="mt-2 line-clamp-3 flex-1 text-sm leading-relaxed text-[#4b6163]">
                  {hub.lead}
                </p>
                <div className="mt-4 flex items-center justify-between border-t border-[#eef3f1] pt-3 text-xs">
                  <span className="text-[#647a7c]">{hub.conditionsListed.length} standalone pages</span>
                  <SiteLink
                    to={hub.path}
                    onNavigate={onNavigate}
                    className="inline-flex items-center gap-1 font-semibold text-[#0f6b66] hover:text-[#0a504c]"
                  >
                    View hub
                    <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
                  </SiteLink>
                </div>
              </div>
            </article>
          ))}
        </div>
      </section>

      {/* Flagship Individual Condition Pages Grid */}
      <section className="border-y border-[#dde6e3] bg-[#eef3f1]">
        <div className="mx-auto max-w-6xl px-5 py-16 sm:px-6 lg:px-8">
          <div className="flex flex-col gap-3 sm:flex-row sm:items-end sm:justify-between">
            <div>
              <p className="text-xs font-medium text-[#0f6b66]">One Condition · One Dedicated Page</p>
              <h2 className="mt-1 font-serif text-3xl font-semibold text-[#162a2c]">
                Most-Read Standalone Condition Pages
              </h2>
            </div>
            <SiteLink
              to="/conditions/"
              onNavigate={onNavigate}
              className="text-sm font-semibold text-[#0f6b66] hover:underline whitespace-nowrap"
            >
              Browse all 30 standalone pages →
            </SiteLink>
          </div>

          <div className="mt-10 grid grid-cols-1 gap-5 md:grid-cols-2 lg:grid-cols-3">
            {featured.map((item) => (
              <article
                key={item.slug}
                className="group flex flex-col overflow-hidden rounded-lg border border-[#dde6e3] bg-white transition-colors hover:border-[#0f6b66]"
              >
                <div className="p-4 pb-0">
                  <ConditionPhoto category={item.category} alt={item.svgAlt} compact />
                </div>
                <div className="flex flex-1 flex-col p-5">
                  <div className="mb-2 flex items-center gap-2 text-xs text-[#647a7c]">
                    <span>{item.categoryName}</span>
                    <span aria-hidden="true">·</span>
                    <span>{item.readTime}</span>
                  </div>
                  <h3 className="font-serif text-lg font-semibold leading-snug text-[#162a2c]">
                    <SiteLink
                      to={item.canonicalPath}
                      onNavigate={onNavigate}
                      className="hover:text-[#0f6b66] transition-colors"
                    >
                      {item.shortTitle}
                    </SiteLink>
                  </h3>
                  <p className="mt-2 line-clamp-3 flex-1 text-sm leading-relaxed text-[#4b6163]">
                    {item.heroSummary}
                  </p>
                  <div className="mt-4 flex items-center justify-between border-t border-[#eef3f1] pt-3 text-xs">
                    <span className="truncate font-mono text-[11px] text-[#647a7c] max-w-[165px]">
                      {item.canonicalPath}
                    </span>
                    <SiteLink
                      to={item.canonicalPath}
                      onNavigate={onNavigate}
                      className="font-semibold text-[#0f6b66] hover:underline whitespace-nowrap"
                    >
                      Open page
                    </SiteLink>
                  </div>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* Why Home Care + Patient Outcomes */}
      <section className="mx-auto max-w-6xl px-5 py-16 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 gap-10 lg:grid-cols-12">
          <div className="lg:col-span-5">
            <p className="text-xs font-medium text-[#0f6b66]">How Every Visit Works</p>
            <h2 className="mt-1 font-serif text-3xl font-semibold text-[#162a2c]">
              Calm, structured care—never rushed clinic rotations
            </h2>
            <p className="mt-4 text-sm leading-relaxed text-[#4b6163]">
              Every condition responds differently inside real homes. We assess your mattress, work chair, washroom safety, and staircases so exercises translate immediately into easier daily movement.
            </p>
            <ol className="mt-8 space-y-5 border-t border-[#dde6e3] pt-6">
              <li>
                <h3 className="font-sans text-sm font-semibold text-[#162a2c]">
                  01. Detailed Home Evaluation
                </h3>
                <p className="mt-1 text-sm text-[#4b6163]">
                  Posture, neurological screen, joint range, strength testing, and discharge report review.
                </p>
              </li>
              <li>
                <h3 className="font-sans text-sm font-semibold text-[#162a2c]">
                  02. Manual Therapy &amp; Pain Control
                </h3>
                <p className="mt-1 text-sm text-[#4b6163]">
                  Gentle joint glides, nerve sliders, soft-tissue release, and acute swelling guidance.
                </p>
              </li>
              <li>
                <h3 className="font-sans text-sm font-semibold text-[#162a2c]">
                  03. Progressive Plan &amp; Family Coaching
                </h3>
                <p className="mt-1 text-sm text-[#4b6163]">
                  Clear between-visit routines so strength gains hold long after sessions finish.
                </p>
              </li>
            </ol>
          </div>

          <div className="lg:col-span-7">
            <p className="text-xs font-medium text-[#0f6b66]">South Delhi Recovery Stories</p>
            <div className="mt-4 space-y-4">
              {TESTIMONIALS.map((t) => (
                <blockquote
                  key={t.name}
                  className="rounded-lg border border-[#dde6e3] bg-white p-6"
                >
                  <p className="text-sm leading-relaxed text-[#162a2c]">“{t.quote}”</p>
                  <footer className="mt-4 flex flex-wrap items-center gap-2 text-xs text-[#647a7c]">
                    <span className="font-semibold text-[#162a2c]">{t.name}</span>
                    <span aria-hidden="true">·</span>
                    <span>{t.locality}</span>
                    <span aria-hidden="true">·</span>
                    <span>{t.condition}</span>
                  </footer>
                </blockquote>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Complete Homepage Topic-Linked FAQ Section */}
      <section id="topic-faqs" className="border-y border-[#dde6e3] bg-[#eef3f1]">
        <div className="mx-auto max-w-6xl px-5 py-16 sm:px-6 lg:px-8">
          <div className="flex flex-col gap-3 md:flex-row md:items-end md:justify-between">
            <div>
              <p className="text-xs font-medium text-[#0f6b66]">Topic-Related Frequently Asked Questions</p>
              <h2 className="mt-1 font-serif text-3xl font-semibold text-[#162a2c]">
                Quick Answers Across Every Condition
              </h2>
            </div>
            <p className="max-w-md text-sm text-[#4b6163]">
              Filter by clinical specialty or open any answer’s dedicated standalone page for full H1–H5 guidance.
            </p>
          </div>

          {/* Interactive Filter Tabs */}
          <div className="mt-7 flex flex-wrap items-center gap-1 rounded-lg bg-white/80 p-1 border border-[#dde6e3] w-fit">
            <button
              type="button"
              onClick={() => setFaqCategory('all')}
              className={`rounded-md px-3 py-1.5 text-xs font-semibold transition-colors whitespace-nowrap shrink-0 ${
                faqCategory === 'all'
                  ? 'bg-[#0f6b66] text-white'
                  : 'text-[#4b6163] hover:text-[#162a2c]'
              }`}
            >
              Featured (12)
            </button>
            {CATEGORY_HUBS.map((hub) => (
              <button
                key={hub.slug}
                type="button"
                onClick={() => setFaqCategory(hub.slug)}
                className={`rounded-md px-3 py-1.5 text-xs font-semibold transition-colors whitespace-nowrap shrink-0 ${
                  faqCategory === hub.slug
                    ? 'bg-[#0f6b66] text-white'
                    : 'text-[#4b6163] hover:text-[#162a2c]'
                }`}
              >
                {hub.shortName}
              </button>
            ))}
          </div>

          <div className="mt-6 divide-y divide-[#dde6e3] rounded-lg border border-[#dde6e3] bg-white">
            {topicFaqs.map((faq) => (
              <details key={faq.slug} className="group p-5">
                <summary className="flex cursor-pointer list-none items-center justify-between gap-4 font-sans text-sm font-semibold text-[#162a2c]">
                  <div>
                    <span className="mr-2 text-xs font-medium text-[#0f6b66]">
                      {faq.shortTitle} ·
                    </span>
                    <span>{faq.question}</span>
                  </div>
                  <span className="text-lg leading-none text-[#0f6b66] transition-transform group-open:rotate-45">
                    +
                  </span>
                </summary>
                <div className="mt-3 space-y-2 text-sm leading-relaxed text-[#4b6163]">
                  <p>{faq.answer}</p>
                  <SiteLink
                    to={faq.canonicalPath}
                    onNavigate={onNavigate}
                    className="inline-flex items-center gap-1 text-xs font-semibold text-[#0f6b66] hover:underline"
                  >
                    Read full {faq.shortTitle} page
                    <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
                  </SiteLink>
                </div>
              </details>
            ))}
          </div>
        </div>
      </section>

      {/* Localities Strip & Final CTA */}
      <section className="bg-white">
        <div className="mx-auto max-w-6xl px-5 py-14 sm:px-6 lg:px-8">
          <div className="flex flex-col gap-3 sm:flex-row sm:items-end sm:justify-between">
            <div>
              <p className="text-xs font-medium text-[#0f6b66]">Neighbourhood Coverage</p>
              <h2 className="mt-1 font-serif text-2xl font-semibold text-[#162a2c]">
                Serving Every Corner of South Delhi
              </h2>
            </div>
            <SiteLink
              to="/south-delhi-service-areas/"
              onNavigate={onNavigate}
              className="text-sm font-semibold text-[#0f6b66] hover:underline whitespace-nowrap"
            >
              View all service zones →
            </SiteLink>
          </div>

          <div className="mt-6 grid grid-cols-2 gap-x-6 gap-y-2.5 text-sm text-[#4b6163] sm:grid-cols-3 lg:grid-cols-4">
            {SOUTH_DELHI_LOCALITIES.slice(0, 8).map((loc) => (
              <SiteLink
                key={loc.name}
                to="/south-delhi-service-areas/"
                onNavigate={onNavigate}
                className="border-b border-[#eef3f1] py-2 hover:text-[#0f6b66] transition-colors"
              >
                {loc.name}
              </SiteLink>
            ))}
          </div>

          <div className="mt-12 flex flex-col items-start justify-between gap-6 rounded-lg border border-[#dde6e3] bg-[#eef3f1] p-7 sm:flex-row sm:items-center">
            <div>
              <h2 className="font-serif text-2xl font-semibold text-[#162a2c]">
                Ready to start safe, 1-on-1 physiotherapy at home?
              </h2>
              <p className="mt-1 text-sm text-[#4b6163]">
                Book an initial assessment in your preferred morning or evening window.
              </p>
            </div>
            <SiteLink
              to="/book-home-visit/"
              onNavigate={onNavigate}
              className="inline-flex items-center gap-2 rounded-md bg-[#0f6b66] px-6 py-3 text-sm font-semibold text-white hover:bg-[#0a504c] whitespace-nowrap shrink-0"
            >
              Book Home Visit
              <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </SiteLink>
          </div>
        </div>
      </section>
    </main>
  );
}
