import { useState } from 'react';
import { Menu, X } from 'lucide-react';
import { CATEGORY_HUBS } from '../data/categories';
import { SiteLink } from './SiteLink';

interface SiteHeaderProps {
  currentPath: string;
  onNavigate: (path: string) => void;
}

const PRIMARY_LINKS = [
  { label: 'Conditions', path: '/conditions/' },
  { label: 'Spinal Care', path: '/spinal-physiotherapy-south-delhi/' },
  { label: 'Joint & Sports', path: '/joint-orthopedic-physiotherapy-south-delhi/' },
  { label: 'South Delhi', path: '/south-delhi-service-areas/' },
];

export function SiteHeader({ currentPath, onNavigate }: SiteHeaderProps) {
  const [mobileOpen, setMobileOpen] = useState(false);

  const handleNav = (path: string) => {
    setMobileOpen(false);
    onNavigate(path);
  };

  return (
    <header className="sticky top-0 z-40 border-b border-[#dde6e3] bg-[#f7f9f8]/95 backdrop-blur-sm">
      <div className="mx-auto flex h-16 max-w-6xl items-center justify-between gap-8 px-5 sm:px-6 lg:px-8">
        {/* Zone 1: Single clean wordmark */}
        <SiteLink
          to="/"
          onNavigate={handleNav}
          className="font-serif text-base sm:text-lg font-semibold tracking-tight text-[#162a2c] whitespace-nowrap shrink-0"
        >
          PHYSIOTHERAPY AT HOME
        </SiteLink>

        {/* Zone 2: 4 concise single-line text nav links */}
        <nav aria-label="Primary" className="hidden lg:flex items-center gap-5">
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
          className="border-t border-[#dde6e3] bg-white px-5 py-5 lg:hidden"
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
