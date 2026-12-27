import { ArrowRight } from 'lucide-react';
import { ConditionPhoto } from '../components/ConditionPhoto';
import { SiteLink } from '../components/SiteLink';
import { CATEGORY_HUBS } from '../data/categories';
import { getConditionsByCategory } from '../data/conditionsIndex';
import { HUB_GUIDES } from '../data/patientGuides';
import { FaqSection } from './ConditionDetailPage';
import type { CategoryHub } from '../data/types';
export function CategoryHubPage({hub,onNavigate}:{hub:CategoryHub;onNavigate:(path:string)=>void}) {
 const guides=getConditionsByCategory(hub.slug), g=HUB_GUIDES[hub.slug];
 return <main><section className="border-b border-[#dde6e3] bg-white"><div className="mx-auto max-w-6xl px-5 py-10"><nav aria-label="Breadcrumb" className="mb-5 text-sm text-[#647a7c]"><SiteLink to="/" onNavigate={onNavigate}>Home</SiteLink> / <span aria-current="page">{hub.name}</span></nav><div className="grid gap-8 lg:grid-cols-12 items-center"><div className="lg:col-span-7"><h1 className="font-serif text-[clamp(2rem,3.6vw,3rem)] font-semibold leading-tight">{g.title}</h1><p className="mt-4 leading-relaxed text-[#4b6163]">{g.lead}</p><SiteLink to="/book-home-visit/" onNavigate={onNavigate} className="mt-5 inline-flex items-center gap-2 rounded-md bg-[#0f6b66] px-5 py-3 text-sm font-semibold text-white">Prepare a home visit <ArrowRight className="h-4 w-4"/></SiteLink></div><div className="lg:col-span-5"><ConditionPhoto category={hub.slug} alt={hub.name+' rehabilitation illustration'} priority/></div></div></div></section>
 <div className="mx-auto max-w-6xl space-y-10 px-5 py-10">
 <section className="rounded-lg border border-[#ead2ad] bg-[#fef7ec] p-5"><h2 className="font-semibold text-[#92400e]">When a home visit is not enough</h2><p className="mt-2 text-[#78350f]">{g.urgent}</p></section>
 <section><h2 className="font-serif text-2xl font-semibold">Find guidance for your condition or difficulty</h2><div className="mt-5 grid gap-5 md:grid-cols-2 lg:grid-cols-3">{guides.map(p=><article key={p.slug} className="rounded-lg bg-white border border-[#dde6e3] p-5"><h3 className="font-serif text-xl font-semibold"><SiteLink to={p.canonicalPath} onNavigate={onNavigate} className="hover:text-[#0f6b66]">{p.shortTitle}</SiteLink></h3><p className="mt-2 text-sm leading-relaxed text-[#4b6163]">{p.metaDescription}</p><SiteLink to={p.canonicalPath} onNavigate={onNavigate} className="mt-3 inline-block text-sm font-semibold text-[#0f6b66]">Read patient guide →</SiteLink></article>)}</div></section>
 <section><h2 className="font-serif text-2xl font-semibold">How a home assessment can help</h2><p className="mt-3 leading-relaxed text-[#4b6163]">{g.assessment}</p><h3 className="mt-4 font-semibold">Before arranging care</h3><p className="mt-2 text-[#4b6163]">Prepare relevant records and the main activity you want to improve. Confirm your locality, clinician’s suitability, fee and availability directly.</p></section>
 <FaqSection faqs={g.faqs}/>
 <section><h2 className="font-serif text-2xl font-semibold">Explore related care</h2><div className="mt-4 flex flex-wrap gap-3">{CATEGORY_HUBS.filter(h=>hub.relatedHubSlugs.includes(h.slug)).map(h=><SiteLink key={h.slug} to={h.path} onNavigate={onNavigate} className="rounded-md border border-[#dde6e3] bg-white px-4 py-3 text-[#0f6b66] font-semibold text-sm">{h.name}</SiteLink>)}</div></section></div></main>
}
