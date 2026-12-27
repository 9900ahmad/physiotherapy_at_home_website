import { ArrowRight, AlertTriangle } from 'lucide-react';
import { ConditionPhoto } from '../components/ConditionPhoto';
import { SiteLink } from '../components/SiteLink';
import { getAdditionalGuideLinks, getContextGuideLinks } from '../data/guideLinks';
import { PATIENT_GUIDES } from '../data/patientGuides';
import type { ConditionSummary } from '../data/conditionsIndex';

type Navigate = (path:string)=>void;
export function FaqSection({faqs,title='Frequently asked questions'}:{faqs:{question:string;answer:string}[];title?:string}) {
  return <section id="faqs" className="scroll-mt-24 border-t border-[#dde6e3] pt-8">
    <h2 className="font-serif text-2xl font-semibold">{title}</h2>
    <div className="mt-4 divide-y divide-[#dde6e3] rounded-lg border border-[#dde6e3] bg-white">
      {faqs.map(f=><details key={f.question} className="p-5 group"><summary className="cursor-pointer font-semibold text-[#162a2c]"><span>{f.question}</span></summary><p className="mt-3 leading-relaxed text-[#4b6163]">{f.answer}</p></details>)}
    </div>
  </section>;
}
export function ConditionDetailPage({page,onNavigate}:{page:ConditionSummary;onNavigate:Navigate}) {
  const g=PATIENT_GUIDES[page.slug];
  const contextLinks=getContextGuideLinks(page.slug);
  const related=getAdditionalGuideLinks(page);
  const sections=[['symptoms','Common difficulties'],['next-steps','What you can do now'],['assessment','Home assessment'],['related-reading','Related difficulties'],['progress','Measuring progress'],['faqs','Questions and answers']];
  return <main><article>
    <header className="border-b border-[#dde6e3] bg-white">
      <div className="mx-auto max-w-6xl px-5 py-10 sm:px-6 lg:px-8">
        <nav aria-label="Breadcrumb" className="mb-5 flex flex-wrap gap-2 text-xs text-[#647a7c]"><SiteLink to="/" onNavigate={onNavigate}>Home</SiteLink><span>/</span><SiteLink to={page.categoryHubPath} onNavigate={onNavigate}>{page.categoryName}</SiteLink><span>/</span><span aria-current="page">{g.topic}</span></nav>
        <div className="grid gap-8 lg:grid-cols-12 items-center">
          <div className="lg:col-span-7">
            <p className="text-sm font-semibold text-[#0f6b66]">{page.categoryName} · South Delhi</p>
            <h1 className="mt-3 font-serif text-[clamp(2rem,3.6vw,3.1rem)] font-semibold leading-tight">{g.title}</h1>
            <p className="mt-4 max-w-2xl leading-relaxed text-[#4b6163]">{g.summary}</p>
            <div className="mt-6 flex flex-wrap items-center gap-4">
              <SiteLink to={'/book-home-visit/?topic='+page.slug} onNavigate={onNavigate} className="inline-flex items-center gap-2 rounded-md bg-[#0f6b66] px-5 py-3 text-sm font-semibold text-white">Prepare a home visit <ArrowRight className="h-4 w-4"/></SiteLink>
              <a href="#urgent" className="text-sm font-semibold text-[#92400e] underline">When to seek urgent care</a>
            </div>
          </div>
          <figure className="lg:col-span-5"><ConditionPhoto category={page.category} alt={g.topic+' home rehabilitation illustration'} priority/><figcaption className="mt-2 text-xs text-[#647a7c]">Illustrative rehabilitation image.</figcaption></figure>
        </div>
      </div>
    </header>
    <div className="mx-auto max-w-6xl px-5 py-10 sm:px-6 lg:px-8 grid gap-10 lg:grid-cols-12">
      <div className="editorial-prose lg:col-span-8 space-y-9">
        <section id="symptoms"><h2 className="font-serif text-2xl font-semibold">How {g.topic.toLowerCase()} affects daily life</h2><ul className="mt-3 list-disc space-y-2 pl-5 text-[#4b6163]">{g.problems.map(p=><li key={p}>{p}</li>)}</ul><p className="mt-3 text-sm text-[#647a7c]">These difficulties can have other causes; they are not a self-diagnosis.</p></section>
        <section id="urgent" className="scroll-mt-24 rounded-lg border border-[#ead2ad] bg-[#fef7ec] p-5"><h2 className="flex items-center gap-2 text-lg font-semibold text-[#92400e]"><AlertTriangle className="h-5 w-5"/> When to seek medical care urgently</h2><p className="mt-2 text-[#78350f]">{g.urgent}</p><p className="mt-2 text-sm text-[#78350f]">Do not wait for a routine home visit in an emergency.</p></section>
        <section id="next-steps" className="scroll-mt-24 border-t border-[#dde6e3] pt-8"><h2 className="font-serif text-2xl font-semibold">What you can do while arranging assessment</h2><ol className="mt-4 list-decimal space-y-3 pl-5 text-[#4b6163]">{g.nextSteps.map(p=><li key={p}>{p}</li>)}</ol></section>
        <section id="assessment" className="scroll-mt-24 border-t border-[#dde6e3] pt-8"><h2 className="font-serif text-2xl font-semibold">What home physiotherapy may involve</h2><h3 className="mt-4 font-semibold text-lg">First assessment</h3><p className="mt-2 leading-relaxed text-[#4b6163]">{g.assessment}</p><h3 className="mt-5 font-semibold text-lg">Preparing for a home visit in South Delhi</h3><p className="mt-2 leading-relaxed text-[#4b6163]">Keep relevant reports, medication information and any discharge precautions available. Identify the activity you most want to improve, and confirm the clinician, charges and slot before arranging a visit.</p></section>
        <section id="related-reading" className="scroll-mt-24 rounded-lg border border-[#dde6e3] bg-white p-6">
          <h2 className="font-serif text-xl font-semibold">Related difficulties and care pathways</h2>
          <ul className="mt-3 space-y-3 text-sm leading-relaxed text-[#4b6163]">
            {contextLinks.map(({slug,context,label,target})=><li key={slug}>{context}{' '}<SiteLink to={target.canonicalPath} onNavigate={onNavigate} className="inline-condition-link">{label}</SiteLink>.</li>)}
          </ul>
          <p className="mt-3 text-xs text-[#647a7c]">These guides cover separate situations; they do not establish your diagnosis. Follow medical advice and do not delay urgent care.</p>
        </section>
        <section id="progress" className="scroll-mt-24 border-t border-[#dde6e3] pt-8"><h2 className="font-serif text-2xl font-semibold">How to measure recovery and decide the next step</h2><p className="mt-3 leading-relaxed text-[#4b6163]">{g.progress} The number of sessions is individualized; review goals and changes with your clinician.</p></section>
        <FaqSection faqs={g.faqs} title={g.topic+' — questions patients ask'}/>
        <section className="border-t border-[#dde6e3] pt-7"><h2 className="font-serif text-xl font-semibold">Medical information and further reading</h2><p className="mt-2 text-sm text-[#4b6163]">This educational guide is not a diagnosis, prescription, or clinician-reviewed individual treatment plan.</p><ul className="mt-3 list-disc space-y-2 pl-5 text-sm">{g.sources.map(s=><li key={s.url}><a className="text-[#0f6b66] underline" href={s.url}>{s.label}</a></li>)}</ul></section>
      </div>
      <aside className="lg:col-span-4"><nav aria-label="On this page" className="lg:sticky lg:top-24 rounded-lg border border-[#dde6e3] bg-white p-5"><p className="font-semibold">On this page</p><ul className="mt-3 space-y-3 text-sm">{sections.map(([id,label])=><li key={id}><a className="text-[#0f6b66] hover:underline" href={'#'+id}>{label}</a></li>)}</ul><div className="mt-6 border-t border-[#dde6e3] pt-5"><SiteLink to="/south-delhi-service-areas/" onNavigate={onNavigate} className="text-sm text-[#0f6b66] underline">Check South Delhi service areas</SiteLink></div></nav></aside>
    </div>
  </article><section className="bg-[#eef3f1] border-t border-[#dde6e3]"><div className="mx-auto max-w-6xl px-5 py-10"><h2 className="font-serif text-2xl font-semibold">Related physiotherapy guides</h2><div className="mt-5 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">{related.map(p=><div key={p.slug} className="rounded-lg border border-[#dde6e3] bg-white p-5"><h3 className="font-semibold"><SiteLink to={p.canonicalPath} onNavigate={onNavigate} className="text-[#0f6b66] hover:underline">{p.shortTitle}</SiteLink></h3><p className="mt-2 text-sm text-[#4b6163]">{p.metaDescription}</p></div>)}</div><SiteLink to={page.categoryHubPath} onNavigate={onNavigate} className="mt-5 inline-block text-sm font-semibold text-[#0f6b66]">Explore {page.categoryName} →</SiteLink><SiteLink to="/conditions/" onNavigate={onNavigate} className="ml-4 mt-5 inline-block text-sm font-semibold text-[#0f6b66]">Browse all condition guides →</SiteLink></div></section></main>
}
