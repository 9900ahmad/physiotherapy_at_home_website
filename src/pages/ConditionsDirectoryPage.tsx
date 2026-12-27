import { useMemo, useState } from 'react';
import { Search } from 'lucide-react';
import { ConditionPhoto } from '../components/ConditionPhoto';
import { SiteLink } from '../components/SiteLink';
import { CATEGORY_HUBS } from '../data/categories';
import { ALL_CONDITIONS } from '../data/conditionsIndex';
import type { CategorySlug } from '../data/types';

interface ConditionsDirectoryPageProps {
  onNavigate: (path: string) => void;
}

export function ConditionsDirectoryPage({ onNavigate }: ConditionsDirectoryPageProps) {
  const [selectedCategory, setSelectedCategory] = useState<'all' | CategorySlug>('all');
  const [query, setQuery] = useState('');

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    return ALL_CONDITIONS.filter((c) => {
      const catMatch = selectedCategory === 'all' || c.category === selectedCategory;
      if (!catMatch) return false;
      if (!q) return true;
      return (
        c.shortTitle.toLowerCase().includes(q) ||
        c.h1.toLowerCase().includes(q) ||
        c.primaryKeyword.toLowerCase().includes(q) ||
        c.supportingKeywords.some((k) => k.toLowerCase().includes(q)) ||
        c.categoryName.toLowerCase().includes(q)
      );
    });
  }, [selectedCategory, query]);

  return (
    <main>
      <section className="border-b border-[#dde6e3] bg-white">
        <div className="mx-auto max-w-6xl px-5 py-12 sm:px-6 lg:px-8">
          <nav aria-label="Breadcrumb" className="mb-4 flex items-center gap-2 text-xs text-[#647a7c]">
            <SiteLink to="/" onNavigate={onNavigate} className="hover:text-[#0f6b66]">
              Home
            </SiteLink>
            <span aria-hidden="true">/</span>
            <span className="text-[#162a2c]">All Condition Guides</span>
          </nav>

          <h1 className="font-serif text-[clamp(2rem,3.6vw,3rem)] font-semibold leading-[1.1] text-[#162a2c]">
            Physiotherapy Condition Guides: Symptoms & Home Recovery
          </h1>
          <p className="mt-3 max-w-2xl text-base text-[#4b6163]">
            Find the guide for your main difficulty, from back and joint pain to neurological recovery, surgery and older adult mobility. Each guide explains urgent signs, practical next steps and home assessment.
          </p>

          {/* Search & Interactive Category Segmented Filter */}
          <div className="mt-8 flex flex-col gap-4 lg:flex-row lg:items-center lg:justify-between">
            <div className="flex flex-wrap items-center gap-1 rounded-lg bg-[#eef3f1] p-1">
              <button
                type="button"
                onClick={() => setSelectedCategory('all')}
                className={`rounded-md px-3 py-1.5 text-xs font-semibold transition-colors whitespace-nowrap shrink-0 ${
                  selectedCategory === 'all'
                    ? 'bg-white text-[#162a2c] shadow-sm'
                    : 'text-[#4b6163] hover:text-[#162a2c]'
                }`}
              >
                All ({ALL_CONDITIONS.length})
              </button>
              {CATEGORY_HUBS.map((hub) => (
                <button
                  key={hub.slug}
                  type="button"
                  onClick={() => setSelectedCategory(hub.slug)}
                  className={`rounded-md px-3 py-1.5 text-xs font-semibold transition-colors whitespace-nowrap shrink-0 ${
                    selectedCategory === hub.slug
                      ? 'bg-white text-[#162a2c] shadow-sm'
                      : 'text-[#4b6163] hover:text-[#162a2c]'
                  }`}
                >
                  {hub.shortName}
                </button>
              ))}
            </div>

            <div className="relative w-full lg:w-72">
              <Search
                className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-[#647a7c]"
                aria-hidden="true"
              />
              <input
                type="search"
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                placeholder="Search sciatica, knee OA, Bell’s palsy..."
                aria-label="Search condition guides"
                className="w-full rounded-md border border-[#c6d4d0] bg-white py-2 pl-9 pr-3 text-sm text-[#162a2c] placeholder:text-[#8ea5a0] focus:border-[#0f6b66] focus:outline-none"
              />
            </div>
          </div>
        </div>
      </section>

      <section className="mx-auto max-w-6xl px-5 py-8 sm:px-6 lg:px-8" aria-labelledby="specialties-heading">
        <h2 id="specialties-heading" className="font-serif text-2xl font-semibold">Browse rehabilitation specialties</h2>
        <nav aria-labelledby="specialties-heading" className="mt-4 flex flex-wrap gap-2">
          {CATEGORY_HUBS.map(hub=><SiteLink key={hub.slug} to={hub.path} onNavigate={onNavigate} className="rounded-md border border-[#dde6e3] bg-white px-3 py-2 text-sm font-medium text-[#0f6b66] hover:border-[#0f6b66]">{hub.name}</SiteLink>)}
        </nav>
      </section>
      <section className="mx-auto max-w-6xl px-5 pb-12 sm:px-6 lg:px-8" aria-labelledby="guides-heading">
        <h2 id="guides-heading" className="mb-5 font-serif text-2xl font-semibold">Condition and recovery guides</h2>
        {filtered.length === 0 ? (
          <div className="rounded-lg border border-[#dde6e3] bg-white p-10 text-center">
            <h3 className="font-serif text-xl font-semibold text-[#162a2c]">No matching guides found</h3>
            <p className="mt-2 text-sm text-[#4b6163]">
              Try searching for a broader symptom such as “back”, “shoulder”, “nerve”, or “knee”.
            </p>
            <button
              type="button"
              onClick={() => {
                setQuery('');
                setSelectedCategory('all');
              }}
              className="mt-4 rounded-md bg-[#0f6b66] px-4 py-2 text-xs font-semibold text-white"
            >
              Reset Filters
            </button>
          </div>
        ) : (
          <div className="grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3">
            {filtered.map((cond) => (
              <article
                key={cond.slug}
                className="flex flex-col overflow-hidden rounded-lg border border-[#dde6e3] bg-white transition-colors hover:border-[#0f6b66]"
              >
                <div className="p-4 pb-0">
                  <ConditionPhoto category={cond.category} alt={cond.svgAlt} compact />
                </div>
                <div className="flex flex-1 flex-col p-5">
                  <div className="flex items-center gap-2 text-xs text-[#647a7c]">
                    <span>{cond.categoryName}</span>
                    <span aria-hidden="true">·</span>
                    <span>{cond.readTime}</span>
                  </div>
                  <h3 className="mt-1.5 font-serif text-lg font-semibold leading-snug text-[#162a2c]">
                    <SiteLink to={cond.canonicalPath} onNavigate={onNavigate} className="hover:text-[#0f6b66]">
                      {cond.shortTitle}
                    </SiteLink>
                  </h3>
                  <p className="mt-2 line-clamp-3 flex-1 text-sm text-[#4b6163]">{cond.heroSummary}</p>

                </div>
              </article>
            ))}
          </div>
        )}
      </section>
    </main>
  );
}
