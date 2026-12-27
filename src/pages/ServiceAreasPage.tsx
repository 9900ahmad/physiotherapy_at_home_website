import { ConditionPathways } from '../components/ConditionPathways';
import { AREA_FAQS } from '../data/patientGuides';
import { FaqSection } from './ConditionDetailPage';
import { ArrowRight, MapPin } from 'lucide-react';
import { SiteLink } from '../components/SiteLink';
import { CATEGORY_HUBS } from '../data/categories';
import { SOUTH_DELHI_LOCALITIES } from '../data/conditionsIndex';

interface ServiceAreasPageProps {
  onNavigate: (path: string) => void;
}

export function ServiceAreasPage({ onNavigate }: ServiceAreasPageProps) {
  return (
    <main>
      <section className="border-b border-[#dde6e3] bg-white">
        <div className="mx-auto max-w-6xl px-5 py-12 sm:px-6 lg:px-8">
          <nav aria-label="Breadcrumb" className="mb-4 flex items-center gap-2 text-xs text-[#647a7c]">
            <SiteLink to="/" onNavigate={onNavigate} className="hover:text-[#0f6b66]">
              Home
            </SiteLink>
            <span aria-hidden="true">/</span>
            <span className="text-[#162a2c]">South Delhi Service Areas</span>
          </nav>

          <h1 className="font-serif text-[clamp(2rem,3.6vw,3rem)] font-semibold leading-[1.1] text-[#162a2c]">
            Home Physiotherapy Service Areas Across South Delhi
          </h1>
          <p className="mt-4 max-w-2xl text-base leading-relaxed text-[#4b6163]">
            Explore listed South Delhi localities for home physiotherapy. Confirm address, type of care, clinician availability, access and fees directly before arranging a visit.
          </p>
        </div>
      </section>

      <section className="mx-auto max-w-6xl px-5 py-14 sm:px-6 lg:px-8">
        <h2 className="font-serif text-2xl font-semibold text-[#162a2c]">
          Listed South Delhi neighbourhoods
        </h2>
        <div className="mt-6 grid grid-cols-1 gap-5 md:grid-cols-2 lg:grid-cols-3">
          {SOUTH_DELHI_LOCALITIES.map((loc) => (
            <div key={loc.name} className="rounded-lg border border-[#dde6e3] bg-white p-5">
              <div className="flex items-start gap-2.5">
                <MapPin className="mt-0.5 h-4 w-4 shrink-0 text-[#0f6b66]" aria-hidden="true" />
                <div>
                  <h3 className="font-serif text-lg font-semibold text-[#162a2c]">{loc.name}</h3>
                </div>
              </div>
            </div>
          ))}
        </div>

        <h2 className="mt-14 font-serif text-2xl font-semibold text-[#162a2c]">
          Explore physiotherapy specialties
        </h2>
        <div className="mt-5 grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {CATEGORY_HUBS.map((hub) => (
            <SiteLink
              key={hub.slug}
              to={hub.path}
              onNavigate={onNavigate}
              className="rounded-lg border border-[#dde6e3] bg-[#eef3f1] p-5 transition-colors hover:border-[#0f6b66]"
            >
              <h3 className="font-serif text-base font-semibold text-[#162a2c]">{hub.name}</h3>
              <p className="mt-1.5 text-xs font-semibold text-[#0f6b66]">Browse guides →</p>
            </SiteLink>
          ))}
        </div>

        <div className="mt-12"><ConditionPathways onNavigate={onNavigate} title="Choose the type of care you want to arrange"/></div>
        <div className="mt-12"><FaqSection faqs={AREA_FAQS}/></div>
        <div className="mt-12 flex flex-col items-start justify-between gap-5 rounded-lg border border-[#dde6e3] bg-white p-7 sm:flex-row sm:items-center">
          <div>
            <h2 className="font-serif text-2xl font-semibold text-[#162a2c]">
              Don’t see your exact colony listed?
            </h2>
            <p className="mt-1 text-sm text-[#4b6163]">
              Ask the provider about your exact locality, floor access and preferred timing. The preparation form does not send a request.
            </p>
          </div>
          <SiteLink
            to="/book-home-visit/"
            onNavigate={onNavigate}
            className="inline-flex items-center gap-2 rounded-md bg-[#0f6b66] px-5 py-3 text-sm font-semibold text-white hover:bg-[#0a504c] whitespace-nowrap"
          >
            Prepare visit details
            <ArrowRight className="h-4 w-4" aria-hidden="true" />
          </SiteLink>
        </div>
      </section>
    </main>
  );
}
