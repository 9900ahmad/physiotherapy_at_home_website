import { useState } from 'react';
import { ChevronDown, Menu, X } from 'lucide-react';
import { CATEGORY_HUBS } from '../data/categories';
import { SiteLink } from './SiteLink';

interface SiteHeaderProps {
  currentPath: string;
  onNavigate: (path: string) => void;
}

const PRIMARY_LINKS = [
  { label: 'Conditions', path: '/conditions/' },
  { label: 'South Delhi', path: '/south-delhi-service-areas/' },
];

export function SiteHeader({ currentPath, onNavigate }: SiteHeaderProps) {
  const [mobileOpen, setMobileOpen] = useState(false);
  const [specialtiesOpen, setSpecialtiesOpen] = useState(false);

  const handleNav = (path: string) => {
    setMobileOpen(false);
    setSpecialtiesOpen(false);
    onNavigate(path);
  };

  return (
    <header className="sticky top-0 z-40 border-b border-[#dde6e3] bg-[#f7f9f8]/95 backdrop-blur-sm">
      <div className="mx-auto flex min-h-[79px] max-w-6xl items-center justify-between gap-3 px-4 py-2 sm:min-h-[94px] sm:gap-6 sm:px-6 lg:px-8">
        {/* Original brand mark on a transparent background */}
        <SiteLink
          to="/"
          onNavigate={handleNav}
          className="brand-link flex min-w-0 items-center gap-2.5 text-[#162a2c] sm:gap-3"
          aria-label="PHYSIOTHERAPY AT HOME — home page"
        >
          <img className="brand-logo h-[61px] w-[79px] shrink-0 object-contain sm:h-[78px] sm:w-[101px]" src="/physiotherapy-at-home-logo.png" width={560} height={434} alt="" decoding="async" fetchPriority="high"/>
          <span className="text-[11px] font-bold leading-tight tracking-wide sm:text-sm sm:leading-tight"><span className="block">PHYSIOTHERAPY</span><span className="block">AT HOME</span></span>
        </SiteLink>

        {/* Zone 2: 4 concise single-line text nav links */}
        <nav aria-label="Primary" className="hidden lg:flex items-center gap-5">
          <details className="relative" open={specialtiesOpen} onToggle={e=>setSpecialtiesOpen(e.currentTarget.open)}>
            <summary className="flex cursor-pointer list-none items-center gap-1 text-sm font-medium text-[#4b6163] hover:text-[#0f6b66] [&::-webkit-details-marker]:hidden">
              Care specialties <ChevronDown className="h-4 w-4" aria-hidden="true"/>
            </summary>
            <div className="absolute left-0 top-full mt-4 w-[270px] rounded-xl border border-[#dde6e3] bg-white p-2 shadow-lg">
              {CATEGORY_HUBS.map(hub=><SiteLink key={hub.slug} to={hub.path} onNavigate={handleNav} className="block rounded-lg px-3 py-2.5 text-sm font-medium text-[#4b6163] hover:bg-[#eef3f1] hover:text-[#0f6b66]">{hub.name}</SiteLink>)}
              <SiteLink to="/conditions/" onNavigate={handleNav} className="mt-1 block border-t border-[#dde6e3] px-3 py-2.5 text-sm font-semibold text-[#0f6b66]">All condition guides →</SiteLink>
            </div>
          </details>
          {PRIMARY_LINKS.map((item) => {
            const isActive =
              item.path === '/'
                ? currentPath === '/'
                : currentPath.startsWith(item.path.replace(/\/$/, ''));
            return (
              <SiteLink
                key={item.path}
                to={item.path}
                onNavigate={handleNav}
                data-active={isActive ? 'true' : 'false'}
                className="nav-underline text-sm font-medium text-[#4b6163] transition-colors hover:text-[#162a2c] whitespace-nowrap shrink-0"
              >
                {item.label}
              </SiteLink>
            );
          })}
        </nav>

        {/* Zone 3: 1 primary CTA (plus accessible mobile drawer toggle) */}
        <div className="flex items-center gap-3 shrink-0">
          <SiteLink
            to="/book-home-visit/"
            onNavigate={handleNav}
            className="hidden lg:inline-flex items-center justify-center rounded-md bg-[#0f6b66] px-4 py-2 text-xs font-semibold text-white transition-colors hover:bg-[#0a504c] whitespace-nowrap shrink-0"
          >
            Prepare Visit
          </SiteLink>
          <button
            type="button"
            aria-label={mobileOpen ? 'Close navigation menu' : 'Open navigation menu'}
            aria-expanded={mobileOpen}
            onClick={() => setMobileOpen((prev) => !prev)}
            className="inline-flex h-10 w-10 items-center justify-center rounded-md border border-[#dde6e3] bg-white text-[#162a2c] lg:hidden"
          >
            {mobileOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
          </button>
        </div>
      </div>

      {/* Mobile Drawer Navigation */}
      {mobileOpen && (
        <nav
          aria-label="Mobile navigation"
          className="max-h-[72dvh] overflow-y-auto border-t border-[#dde6e3] bg-white px-5 py-5 lg:hidden"
        >
          <div className="flex flex-col gap-1">
            <SiteLink
              to="/"
              onNavigate={handleNav}
              className="py-2.5 text-sm font-semibold text-[#162a2c] border-b border-[#eef3f1]"
            >
              Home
            </SiteLink>
            <SiteLink
              to="/conditions/"
              onNavigate={handleNav}
              className="py-2.5 text-sm font-semibold text-[#162a2c] border-b border-[#eef3f1]"
            >
              All 30 Condition Guides
            </SiteLink>
            <div className="py-2">
              <p className="mb-2 text-xs font-semibold text-[#647a7c]">Care Specialties</p>
              <div className="grid grid-cols-1 gap-1.5 pl-2">
                {CATEGORY_HUBS.map((hub) => (
                  <SiteLink
                    key={hub.slug}
                    to={hub.path}
                    onNavigate={handleNav}
                    className="py-1.5 text-sm text-[#4b6163] hover:text-[#0f6b66]"
                  >
                    {hub.name}
                  </SiteLink>
                ))}
              </div>
            </div>
            <SiteLink
              to="/south-delhi-service-areas/"
              onNavigate={handleNav}
              className="py-2.5 text-sm font-semibold text-[#162a2c] border-t border-[#eef3f1]"
            >
              South Delhi Service Areas
            </SiteLink>
            <SiteLink
              to="/book-home-visit/"
              onNavigate={handleNav}
              className="mt-3 inline-flex items-center justify-center rounded-md bg-[#0f6b66] px-4 py-3 text-sm font-semibold text-white"
            >
              Prepare Visit
            </SiteLink>
          </div>
        </nav>
      )}
    </header>
  );
}
