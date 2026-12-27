import { ArrowRight, AlertTriangle } from 'lucide-react';
import { ConditionPhoto } from '../components/ConditionPhoto';
import { SiteLink } from '../components/SiteLink';
import { getConditionBySlug } from '../data/conditionsIndex';
import type { ConditionPage } from '../data/types';

interface ConditionDetailPageProps {
  page: ConditionPage;
  onNavigate: (path: string) => void;
}

export function ConditionDetailPage({ page, onNavigate }: ConditionDetailPageProps) {
  const relatedPages = page.relatedSlugs
    .map((slug) => getConditionBySlug(slug))
    .filter((item): item is ConditionPage => Boolean(item));

  return (
    <main>
      {/* Top Article Hero */}
      <article>
        <header className="border-b border-[#dde6e3] bg-white">
          <div className="mx-auto max-w-6xl px-5 py-10 sm:px-6 lg:px-8">
            <nav aria-label="Breadcrumb" className="mb-5 flex flex-wrap items-center gap-2 text-xs text-[#647a7c]">
              <SiteLink to="/" onNavigate={onNavigate} className="hover:text-[#0f6b66]">
                Home
              </SiteLink>
              <span aria-hidden="true">/</span>
              <SiteLink to={page.categoryHubPath} onNavigate={onNavigate} className="hover:text-[#0f6b66]">
                {page.categoryName}
              </SiteLink>
              <span aria-hidden="true">/</span>
              <span className="text-[#162a2c]">{page.shortTitle}</span>
            </nav>

            <div className="grid grid-cols-1 items-stretch gap-10 lg:grid-cols-12">
              <div className="flex flex-col justify-center lg:col-span-7">
                <div className="flex flex-wrap items-center gap-2 text-xs text-[#647a7c]">
                  <span className="font-medium text-[#0f6b66]">{page.categoryName}</span>
                  <span aria-hidden="true">·</span>
                  <span>{page.readTime}</span>
                  <span aria-hidden="true">·</span>
                  <span>{page.typicalSessions}</span>
                </div>

                {/* Primary H1 */}
                <h1 className="mt-3 font-serif text-[clamp(2rem,3.6vw,3.1rem)] font-semibold leading-[1.1] text-[#162a2c]">
                  {page.h1}
                </h1>

                <p className="mt-4 max-w-2xl text-base leading-relaxed text-[#4b6163]">
                  {page.heroSummary}
                </p>

                <div className="mt-6 flex flex-wrap items-center gap-4">
                  <SiteLink
                    to="/book-home-visit/"
                    onNavigate={onNavigate}
                    className="inline-flex items-center gap-2 rounded-md bg-[#0f6b66] px-5 py-2.5 text-sm font-semibold text-white transition-colors hover:bg-[#0a504c]"
                  >
                    Book Home Visit
                    <ArrowRight className="h-4 w-4" aria-hidden="true" />
                  </SiteLink>
                  <a
                    href="#symptoms"
                    className="text-sm font-semibold text-[#0f6b66] hover:underline"
                  >
                    Jump to symptoms &amp; rehab
                  </a>
                </div>
              </div>

              <div className="flex flex-col justify-center lg:col-span-5">
                <figure>
                  <ConditionPhoto category={page.category} alt={page.svgAlt} priority />
                  <figcaption className="mt-2.5 text-xs text-[#647a7c]">
                    {page.svgAlt}.
                  </figcaption>
                </figure>
              </div>
            </div>

            {/* Full-width 4-column Quick Facts */}
            <div className="mt-10 grid grid-cols-2 gap-6 border-t border-[#dde6e3] pt-6 md:grid-cols-4">
              {page.quickFacts.map((fact) => (
                <div key={fact.label}>
                  <p className="text-xs text-[#647a7c]">{fact.label}</p>
                  <p className="mt-1 text-sm font-semibold text-[#162a2c] tabular-nums">{fact.value}</p>
                </div>
              ))}
            </div>
          </div>
        </header>

        {/* Main Content + Editorial Sidebar */}
        <div className="mx-auto max-w-6xl px-5 py-12 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 gap-12 lg:grid-cols-12">
            {/* Primary Deep H2–H5 Reading Column */}
            <div className="editorial-prose space-y-12 lg:col-span-8">
              {/* Symptoms & Problems Matrix (H2) */}
              <section id="symptoms" className="scroll-mt-24">
                <h2 className="font-serif text-2xl font-semibold text-[#162a2c] sm:text-3xl">
                  Common Symptoms, Triggers &amp; Physiotherapy Focus
                </h2>
                <p className="mt-3 text-sm leading-relaxed text-[#4b6163]">
                  Recognizing exact symptom location and aggravating movements helps distinguish {page.shortTitle.toLowerCase()} from neighbouring joint or nerve conditions.
                </p>

                <div className="mt-5 overflow-x-auto rounded-lg border border-[#dde6e3] bg-white">
                  <table className="w-full min-w-[560px] border-collapse text-left text-sm">
                    <thead className="border-b border-[#dde6e3] bg-[#eef3f1] text-xs font-semibold text-[#162a2c]">
                      <tr>
                        <th className="px-4 py-3">Symptom</th>
                        <th className="px-4 py-3">Where Felt</th>
                        <th className="px-4 py-3">Typical Trigger</th>
                        <th className="px-4 py-3">Physiotherapy Focus</th>
                      </tr>
                    </thead>
                    <tbody className="divide-y divide-[#eef3f1] text-[#4b6163]">
                      {page.symptomTable.map((row) => (
                        <tr key={row.symptom}>
                          <td className="px-4 py-3 font-medium text-[#162a2c]">{row.symptom}</td>
                          <td className="px-4 py-3">{row.location}</td>
                          <td className="px-4 py-3">{row.trigger}</td>
                          <td className="px-4 py-3">{row.physioFocus}</td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>

                {/* Red Flag Alert Box (all-around hairline border, explicit text label, no border-l-4) */}
                <div className="mt-6 rounded-lg border border-[#ead2ad] bg-[#fef7ec] p-5">
                  <div className="flex items-start gap-3">
                    <AlertTriangle className="mt-0.5 h-5 w-5 shrink-0 text-[#92400e]" aria-hidden="true" />
                    <div>
                      <h3 className="font-sans text-sm font-semibold text-[#92400e]">
                        When to Seek Urgent Medical Evaluation (Red Flags)
                      </h3>
                      <ul className="mt-2 list-disc space-y-1.5 pl-4 text-sm text-[#78350f]">
                        {page.redFlags.map((flag) => (
                          <li key={flag}>{flag}</li>
                        ))}
                      </ul>
                    </div>
                  </div>
                </div>
              </section>

              {/* Deep Structured H2 -> H3 -> H4 -> H5 Clinical Prose */}
              {page.sections.map((section) => (
                <section key={section.id} id={section.id} className="scroll-mt-24 space-y-6 border-t border-[#dde6e3] pt-10">
                  <h2 className="font-serif text-2xl font-semibold text-[#162a2c] sm:text-3xl">
                    {section.h2}
                  </h2>
                  <p className="text-base leading-relaxed text-[#4b6163]">
                    {section.intro}{' '}
                    {section.link && (
                      <span>
                        {section.link.context}{' '}
                        <SiteLink
                          to={`/${section.link.slug}/`}
                          onNavigate={onNavigate}
                          className="inline-condition-link"
                        >
                          {section.link.label}
                        </SiteLink>
                        .
                      </span>
                    )}
                  </p>

                  {section.h3Items.map((h3) => (
                    <div key={h3.h3} className="space-y-4 pt-2">
                      <h3 className="font-serif text-xl font-semibold text-[#162a2c]">
                        {h3.h3}
                      </h3>
                      <p className="text-base leading-relaxed text-[#4b6163]">
                        {h3.intro}{' '}
                        {h3.link && (
                          <span>
                            {h3.link.context}{' '}
                            <SiteLink
                              to={`/${h3.link.slug}/`}
                              onNavigate={onNavigate}
                              className="inline-condition-link"
                            >
                              {h3.link.label}
                            </SiteLink>
                            .
                          </span>
                        )}
                      </p>

                      {h3.bullets && h3.bullets.length > 0 && (
                        <ul className="list-disc space-y-2 pl-5 text-sm leading-relaxed text-[#4b6163]">
                          {h3.bullets.map((b) => (
                            <li key={b}>{b}</li>
                          ))}
                        </ul>
                      )}

                      {h3.h4Items?.map((h4) => (
                        <div key={h4.h4} className="mt-4 space-y-3 rounded-lg border border-[#dde6e3] bg-white p-5">
                          <h4 className="font-sans text-base font-semibold text-[#162a2c]">
                            {h4.h4}
                          </h4>
                          <p className="text-sm leading-relaxed text-[#4b6163]">{h4.intro}</p>

                          <div className="space-y-4 pt-2">
                            {h4.h5Items.map((h5) => (
                              <div key={h5.h5} className="border-t border-[#eef3f1] pt-3">
                                <h5 className="font-sans text-sm font-semibold text-[#0f6b66]">
                                  {h5.h5}
                                </h5>
                                {h5.paragraphs.map((para) => (
                                  <p key={para} className="mt-1.5 text-sm leading-relaxed text-[#4b6163]">
                                    {para}{' '}
                                    {h5.link && (
                                      <span>
                                        {h5.link.context}{' '}
                                        <SiteLink
                                          to={`/${h5.link.slug}/`}
                                          onNavigate={onNavigate}
                                          className="inline-condition-link"
                                        >
                                          {h5.link.label}
                                        </SiteLink>
                                        .
                                      </span>
                                    )}
                                  </p>
                                ))}
                              </div>
                            ))}
                          </div>
                        </div>
                      ))}
                    </div>
                  ))}
                </section>
              ))}

              {/* Phase-by-Phase Rehab Timeline */}
              <section id="rehab-plan" className="scroll-mt-24 border-t border-[#dde6e3] pt-10">
                <h2 className="font-serif text-2xl font-semibold text-[#162a2c] sm:text-3xl">
                  Phase-by-Phase Home Physiotherapy Protocol
                </h2>
                <p className="mt-3 text-sm leading-relaxed text-[#4b6163]">
                  Typical recovery window: <strong className="text-[#162a2c]">{page.recoveryWindow}</strong> ({page.typicalSessions}). Every progression is paced around symptom response rather than arbitrary dates.
                </p>

                <div className="mt-6 space-y-4">
                  {page.rehabPhases.map((phase) => (
                    <div key={phase.phase} className="rounded-lg border border-[#dde6e3] bg-white p-5">
                      <div className="flex flex-wrap items-baseline justify-between gap-2">
                        <h3 className="font-serif text-lg font-semibold text-[#162a2c]">{phase.phase}</h3>
                        <span className="font-mono text-xs text-[#0f6b66] tabular-nums">{phase.timeframe}</span>
                      </div>
                      <p className="mt-2 text-sm text-[#162a2c]">
                        <span className="font-semibold">Goal:</span> {phase.goal}
                      </p>
                      <p className="mt-1 text-sm text-[#4b6163]">
                        <span className="font-semibold text-[#162a2c]">Key methods:</span> {phase.interventions}
                      </p>
                    </div>
                  ))}
                </div>
              </section>

              {/* FAQs matching JSON-LD FAQPage Schema */}
              <section id="faqs" className="scroll-mt-24 border-t border-[#dde6e3] pt-10">
                <h2 className="font-serif text-2xl font-semibold text-[#162a2c] sm:text-3xl">
                  Frequently Asked Questions
                </h2>
                <div className="mt-5 divide-y divide-[#dde6e3] rounded-lg border border-[#dde6e3] bg-white">
                  {page.faqs.map((faq) => (
                    <details key={faq.question} className="group p-5">
                      <summary className="cursor-pointer list-none font-sans text-sm font-semibold text-[#162a2c] flex items-center justify-between gap-4">
                        <span>{faq.question}</span>
                        <span className="text-[#0f6b66] text-lg leading-none transition-transform group-open:rotate-45">+</span>
                      </summary>
                      <p className="mt-3 text-sm leading-relaxed text-[#4b6163]">{faq.answer}</p>
                    </details>
                  ))}
                </div>
              </section>

              {/* Search Intent & Supporting Keywords Reference (Unboxed clean editorial list) */}
              <section className="border-t border-[#dde6e3] pt-8">
                <h2 className="font-sans text-sm font-semibold text-[#162a2c]">
                  Topics &amp; Search Intent Covered in This Guide
                </h2>
                <p className="mt-2 text-sm leading-relaxed text-[#4b6163]">{page.searchIntentSummary}</p>
                <p className="mt-3 text-xs leading-relaxed text-[#647a7c]">
                  <span className="font-semibold text-[#4b6163]">Primary focus:</span> {page.primaryKeyword} ·{' '}
                  <span className="font-semibold text-[#4b6163]">Related searches:</span>{' '}
                  {page.supportingKeywords.join(' · ')}
                </p>
              </section>
            </div>

            {/* Right Sidebar: TOC + Booking Card + Internal Hub Link */}
            <aside className="space-y-6 lg:col-span-4">
              <div className="lg:sticky lg:top-24 space-y-6">
                <div className="rounded-lg border border-[#dde6e3] bg-white p-5">
                  <p className="text-xs font-semibold text-[#162a2c]">On This Page</p>
                  <ul className="mt-3 space-y-2 text-sm text-[#4b6163]">
                    <li>
                      <a href="#symptoms" className="hover:text-[#0f6b66]">Symptoms &amp; red flags</a>
                    </li>
                    {page.sections.map((s) => (
                      <li key={s.id}>
                        <a href={`#${s.id}`} className="hover:text-[#0f6b66]">
                          {s.h2.split(':')[0]}
                        </a>
                      </li>
                    ))}
                    <li>
                      <a href="#rehab-plan" className="hover:text-[#0f6b66]">Phase-by-phase protocol</a>
                    </li>
                    <li>
                      <a href="#faqs" className="hover:text-[#0f6b66]">Frequently asked questions</a>
                    </li>
                  </ul>
                </div>

                <div className="rounded-lg border border-[#dde6e3] bg-[#eef3f1] p-5">
                  <p className="font-serif text-lg font-semibold text-[#162a2c]">
                    Need home physiotherapy for {page.shortTitle.toLowerCase()}?
                  </p>
                  <p className="mt-2 text-sm text-[#4b6163]">
                    Same-day and next-day 1-on-1 visits across South Delhi with no clinic travel pain.
                  </p>
                  <SiteLink
                    to={`/book-home-visit/?topic=${page.slug}`}
                    onNavigate={onNavigate}
                    className="mt-4 inline-flex w-full items-center justify-center gap-2 rounded-md bg-[#0f6b66] px-4 py-2.5 text-sm font-semibold text-white hover:bg-[#0a504c]"
                  >
                    Book Home Visit
                    <ArrowRight className="h-4 w-4" aria-hidden="true" />
                  </SiteLink>
                  <p className="mt-3 text-center text-xs text-[#647a7c]">
                    Canonical URL: <code className="font-mono text-[11px]">{page.canonicalPath}</code>
                  </p>
                </div>

                <div className="rounded-lg border border-[#dde6e3] bg-white p-5">
                  <p className="text-xs font-semibold text-[#162a2c]">Parent Care Hub</p>
                  <SiteLink
                    to={page.categoryHubPath}
                    onNavigate={onNavigate}
                    className="mt-1.5 block font-serif text-base font-semibold text-[#0f6b66] hover:underline"
                  >
                    {page.categoryName} →
                  </SiteLink>
                </div>
              </div>
            </aside>
          </div>
        </div>
      </article>

      {/* Related Conditions Cross-Linking Cluster */}
      <section className="border-t border-[#dde6e3] bg-[#eef3f1]">
        <div className="mx-auto max-w-6xl px-5 py-14 sm:px-6 lg:px-8">
          <div className="flex flex-col gap-2 sm:flex-row sm:items-end sm:justify-between">
            <div>
              <p className="text-xs font-medium text-[#0f6b66]">Internal Care Pathways</p>
              <h2 className="mt-1 font-serif text-2xl font-semibold text-[#162a2c]">
                Related Conditions &amp; Recovery Guides
              </h2>
            </div>
            <SiteLink
              to="/conditions/"
              onNavigate={onNavigate}
              className="text-sm font-semibold text-[#0f6b66] hover:underline"
            >
              View all 30 pages →
            </SiteLink>
          </div>

          <div className="mt-7 grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3">
            {relatedPages.map((rel) => (
              <article
                key={rel.slug}
                className="flex flex-col overflow-hidden rounded-lg border border-[#dde6e3] bg-white transition-colors hover:border-[#0f6b66]"
              >
                <div className="p-4 pb-0">
                  <ConditionPhoto category={rel.category} alt={rel.svgAlt} compact />
                </div>
                <div className="flex flex-1 flex-col p-4">
                  <p className="text-xs text-[#647a7c]">{rel.categoryName}</p>
                  <h3 className="mt-1 font-serif text-lg font-semibold leading-snug text-[#162a2c]">
                    <SiteLink to={rel.canonicalPath} onNavigate={onNavigate} className="hover:text-[#0f6b66]">
                      {rel.shortTitle}
                    </SiteLink>
                  </h3>
                  <p className="mt-1.5 line-clamp-2 flex-1 text-sm text-[#4b6163]">{rel.heroSummary}</p>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>
    </main>
  );
}
