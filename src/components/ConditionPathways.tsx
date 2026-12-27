import { CONDITION_PATHWAYS } from '../data/guideLinks';
import { getConditionBySlug } from '../data/conditionsIndex';
import { SiteLink } from './SiteLink';

export function ConditionPathways({onNavigate,title='Find a guide for the activities you find difficult'}:{onNavigate:(path:string)=>void;title?:string}) {
  return <section aria-labelledby="condition-pathways-heading">
    <h2 id="condition-pathways-heading" className="font-serif text-2xl font-semibold">{title}</h2>
    <p className="mt-2 text-sm leading-relaxed text-[#4b6163]">Explore these patient guides by daily activity or care stage. A symptom can have different causes; a guide cannot replace an assessment.</p>
    <div className="mt-5 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
      {CONDITION_PATHWAYS.map(group=><article key={group.title} className="rounded-lg border border-[#dde6e3] bg-white p-5">
        <h3 className="font-semibold text-[#162a2c]">{group.title}</h3>
        <ul className="mt-3 space-y-2 text-sm">{group.slugs.map(slug=>{
          const p=getConditionBySlug(slug);
          if(!p) throw new Error('Unknown guide in patient pathway: '+slug);
          return <li key={slug}><SiteLink to={p.canonicalPath} className="inline-condition-link" onNavigate={onNavigate}>{p.shortTitle}</SiteLink></li>
        })}</ul>
      </article>)}
    </div>
    <SiteLink to="/conditions/" className="mt-4 inline-block text-sm font-semibold text-[#0f6b66] hover:underline" onNavigate={onNavigate}>Browse all condition guides →</SiteLink>
  </section>;
}
