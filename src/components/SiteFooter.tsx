import { CATEGORY_HUBS } from '../data/categories';
import { SiteLink } from './SiteLink';

interface SiteFooterProps {
  onNavigate: (path: string) => void;
}

const FLAGSHIP_LINKS = [
  { label: 'Sciatica Treatment', path: '/sciatica-treatment-south-delhi/' },
  { label: 'Slip Disc Care', path: '/slip-disc-physiotherapy-at-home/' },
  { label: 'Knee Osteoarthritis', path: '/knee-osteoarthritis-physiotherapy/' },
  { label: 'Frozen Shoulder', path: '/frozen-shoulder-treatment-at-home/' },
  { label: 'Stroke Recovery Rehab', path: '/stroke-recovery-physiotherapy-at-home/' },
  { label: 'Knee Replacement (TKR)', path: '/knee-replacement-tkr-physiotherapy/' },
];

export function SiteFooter({ onNavigate }: SiteFooterProps) {
  return (
    <footer className="border-t border-[#dde6e3] bg-[#162a2c] text-[#d9e5e2]">
      <div className="mx-auto max-w-6xl px-5 py-14 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 gap-10 md:grid-cols-2 lg:grid-cols-4">
          <div className="space-y-3">
            <SiteLink to="/" onNavigate={onNavigate} className="brand-link flex items-center gap-3 text-sm font-bold leading-tight text-white" aria-label="PHYSIOTHERAPY AT HOME — home page">
              <span className="flex shrink-0 items-center justify-center rounded-2xl bg-[#f7f9f8] p-2">
                <img className="brand-logo h-[60px] w-[78px] object-contain" src="/physiotherapy-at-home-logo.png" width={560} height={434} alt="" loading="lazy" decoding="async"/>
              </span>
              <span>PHYSIOTHERAPY<br/>AT HOME</span>
            </SiteLink>
            <p className="text-sm leading-relaxed text-[#b5c7c3]">
              Home physiotherapy information and care planning across Greater Kailash, Defence Colony, Hauz Khas, Saket, Vasant Vihar, Green Park, Lajpat Nagar, and nearby South Delhi colonies.
            </p>
            <p className="text-xs text-[#8ea5a0]">
              Confirm appointment availability directly.
            </p>
          </div>

          <div>
            <p className="mb-3 text-xs font-semibold tracking-wide text-white">Specialties</p>
            <ul className="space-y-2 text-sm text-[#b5c7c3]">
              {CATEGORY_HUBS.map((hub) => (
                <li key={hub.slug}>
                  <SiteLink
                    to={hub.path}
                    onNavigate={onNavigate}
                    className="transition-colors hover:text-white"
                  >
                    {hub.name}
                  </SiteLink>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <p className="mb-3 text-xs font-semibold tracking-wide text-white">Popular Condition Guides</p>
            <ul className="space-y-2 text-sm text-[#b5c7c3]">
              {FLAGSHIP_LINKS.map((item) => (
                <li key={item.path}>
                  <SiteLink
                    to={item.path}
                    onNavigate={onNavigate}
                    className="transition-colors hover:text-white"
                  >
                    {item.label}
                  </SiteLink>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <p className="mb-3 text-xs font-semibold tracking-wide text-white">Patient Resources</p>
            <ul className="space-y-2 text-sm text-[#b5c7c3]">
              <li>
                <SiteLink to="/conditions/" onNavigate={onNavigate} className="transition-colors hover:text-white">
                  All 30 Condition Guides
                </SiteLink>
              </li>
              <li>
                <SiteLink
                  to="/south-delhi-service-areas/"
                  onNavigate={onNavigate}
                  className="transition-colors hover:text-white"
                >
                  South Delhi Areas Covered
                </SiteLink>
              </li>
              <li>
                <SiteLink to="/book-home-visit/" onNavigate={onNavigate} className="transition-colors hover:text-white">
                  Prepare a Home Assessment
                </SiteLink>
              </li>
              <li>
                <a href="/sitemap.xml" className="transition-colors hover:text-white">
                  XML Sitemap
                </a>
              </li>
              <li>
                <a href="/llms.txt" className="transition-colors hover:text-white">
                  AI Knowledge Index (llms.txt)
                </a>
              </li>
            </ul>
          </div>
        </div>

        <div className="mt-12 flex flex-col gap-3 border-t border-white/10 pt-6 text-xs text-[#8ea5a0] sm:flex-row sm:items-center sm:justify-between">
          <p>© PHYSIOTHERAPY AT HOME. Educational guides support—and do not replace—in-person medical diagnosis.</p>
          <p>South Delhi, India</p>
        </div>
      </div>
    </footer>
  );
}
