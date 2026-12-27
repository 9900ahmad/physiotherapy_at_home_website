import { ArrowRight } from 'lucide-react';
import { ConditionPhoto } from '../components/ConditionPhoto';
import { SiteLink } from '../components/SiteLink';
import { CATEGORY_HUBS } from '../data/categories';
import { getConditionsByCategory } from '../data/conditionsIndex';
import type { CategoryHub } from '../data/types';

interface CategoryHubPageProps {
  hub: CategoryHub;
  onNavigate: (path: string) => void;
}

export function CategoryHubPage({ hub, onNavigate }: CategoryHubPageProps) {
  const conditions = getConditionsByCategory(hub.slug);
  const relatedHubs = hub.relatedHubSlugs
    .map((slug) => CATEGORY_HUBS.find((h) => h.slug === slug))
    .filter((h): h is CategoryHub => Boolean(h));

  return (
    <main>
      <section className="border-b border-[#dde6e3] bg-white">
        <div className="mx-auto max-w-6xl px-5 py-10 sm:px-6 lg:px-8">
          <nav aria-label="Breadcrumb" className="mb-6 flex items-center gap-2 text-xs text-[#647a7c]">
            <SiteLink to="/" onNavigate={onNavigate} className="hover:text-[#0f6b66]">
              Home
            </SiteLink>
            <span aria-hidden="true">/</span>
            <SiteLink to="/conditions/" onNavigate={onNavigate} className="hover:text-[#0f6b66]">
              Conditions
            </SiteLink>
            <span aria-hidden="true">/</span>
            <span className="text-[#162a2c]">{hub.shortName}</span>
          </nav>

          <div className="grid grid-cols-1 items-stretch gap-10 lg:grid-cols-12">
            <div className="flex flex-col justify-center lg:col-span-7">
              <p className="text-xs font-medium text-[#0f6b66]">
                South Delhi Home Care Hub · {conditions.length} Detailed Guides
              </p>
              <h1 className="mt-2 font-serif text-[clamp(2rem,3.6vw,3rem)] font-semibold leading-[1.1] text-[#162a2c]">
                {hub.h1}
              </h1>
              <p className="mt-4 max-w-2xl text-base leading-relaxed text-[#4b6163]">{hub.lead}</p>
              <div className="mt-7 flex flex-wrap gap-3">
                <SiteLink
                  to="/book-home-visit/"
                  onNavigate={onNavigate}
                  className="inline-flex items-center gap-2 rounded-md bg-[#0f6b66] px-5 py-2.5 text-sm font-semibold text-white hover:bg-[#0a504c]"
                >
                  Book Home Visit
                  <ArrowRight className="h-4 w-4" aria-hidden="true" />
                </SiteLink>
              </div>
            </div>
            <div className="flex flex-col justify-center lg:col-span-5">
              <ConditionPhoto category={hub.slug} alt={hub.svgAlt} priority />
            </div>
          </div>
        </div>
      </section>

      <section className="mx-auto max-w-6xl px-5 py-14 sm:px-6 lg:px-8">
        <div className="max-w-3xl">
          <h2 className="font-serif text-2xl font-semibold text-[#162a2c]">
            Why Doorstep {hub.shortName} Works Better at Home
          </h2>
          <p className="mt-3 text-base leading-relaxed text-[#4b6163]">{hub.whyHomeCare}</p>
        </div>

        <h2 className="mt-12 font-serif text-2xl font-semibold text-[#162a2c]">
          In-Depth Condition Guides in {hub.name}
        </h2>
        <div className="mt-6 grid grid-cols-1 gap-6 md:grid-cols-2">
          {conditions.map((cond) => (
            <article
              key={cond.slug}
              className="flex flex-col overflow-hidden rounded-lg border border-[#dde6e3] bg-white transition-colors hover:border-[#0f6b66]"
            >
              <div className="grid grid-cols-1 sm:grid-cols-5">
                <div className="p-4 sm:col-span-2 sm:pr-0">
                  <ConditionPhoto category={cond.category} alt={cond.svgAlt} compact className="h-full" />
                </div>
                <div className="flex flex-col p-5 sm:col-span-3">
                  <p className="text-xs text-[#647a7c]">{cond.readTime} · {cond.typicalSessions}</p>
                  <h3 className="mt-1 font-serif text-lg font-semibold leading-snug text-[#162a2c]">
                    <SiteLink to={cond.canonicalPath} onNavigate={onNavigate} className="hover:text-[#0f6b66]">
                      {cond.shortTitle}
                    </SiteLink>
                  </h3>
                  <p className="mt-2 line-clamp-3 flex-1 text-sm text-[#4b6163]">{cond.heroSummary}</p>
                  <SiteLink
                    to={cond.canonicalPath}
                    onNavigate={onNavigate}
                    className="mt-3 inline-flex items-center gap-1 text-xs font-semibold text-[#0f6b66] hover:underline"
                  >
                    Read full H1–H5 guide
                    <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
                  </SiteLink>
                </div>
              </div>
            </article>
          ))}
        </div>

        <h2 className="mt-14 font-serif text-2xl font-semibold text-[#162a2c]">
          Complete Conditions We Address
        </h2>
        <div className="mt-5 grid grid-cols-1 gap-4 md:grid-cols-2 lg:grid-cols-3">
          {hub.conditionsListed.map((item) => (
            <div key={item.title} className="rounded-lg border border-[#dde6e3] bg-white p-5">
              <h3 className="font-sans text-sm font-semibold text-[#162a2c]">
                <SiteLink to={`/${item.linkedSlug}/`} onNavigate={onNavigate} className="hover:text-[#0f6b66]">
                  {item.title}
                </SiteLink>
              </h3>
              <p className="mt-1.5 text-sm leading-relaxed text-[#4b6163]">{item.detail}</p>
            </div>
          ))}
        </div>

        <h2 className="mt-14 font-serif text-2xl font-semibold text-[#162a2c]">
          Our 3-Step Home Care Process
        </h2>
        <div className="mt-5 grid grid-cols-1 gap-5 md:grid-cols-3">
          {hub.careProcess.map((p) => (
            <div key={p.step} className="rounded-lg border border-[#dde6e3] bg-[#eef3f1] p-5">
              <p className="font-mono text-xs font-medium text-[#0f6b66]">Step {p.step}</p>
              <h3 className="mt-1 font-serif text-lg font-semibold text-[#162a2c]">{p.title}</h3>
              <p className="mt-2 text-sm leading-relaxed text-[#4b6163]">{p.detail}</p>
            </div>
          ))}
        </div>

        <div className="mt-14 border-t border-[#dde6e3] pt-10">
          <h2 className="font-serif text-xl font-semibold text-[#162a2c]">Related Care Specialties</h2>
          <div className="mt-4 grid grid-cols-1 gap-4 sm:grid-cols-3">
            {relatedHubs.map((rh) => (
              <SiteLink
                key={rh.slug}
                to={rh.path}
                onNavigate={onNavigate}
                className="rounded-lg border border-[#dde6e3] bg-white p-4 transition-colors hover:border-[#0f6b66]"
              >
                <p className="font-serif text-base font-semibold text-[#162a2c]">{rh.name}</p>
                <p className="mt-1 text-xs text-[#0f6b66]">Explore specialty hub →</p>
              </SiteLink>
            ))}
          </div>
        </div>
      </section>
    </main>
  );
}
