import { useMemo, useRef, useState } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { useGSAP } from '@gsap/react';
import {
  ArrowRight,
  MagnifyingGlass,
  WhatsappLogo,
  X,
} from '@phosphor-icons/react';
import {
  PRACTICE_AREAS,
  PRACTICE_CATEGORIES,
  type PracticeCategory,
  buildWhatsAppUrl,
} from '../data/chamberData';

gsap.registerPlugin(ScrollTrigger, useGSAP);

interface PracticeAreasSectionProps {
  onSelectService: (serviceTitle: string) => void;
}

export function PracticeAreasSection({ onSelectService }: PracticeAreasSectionProps) {
  const sectionRef = useRef<HTMLElement | null>(null);
  const [activeCategory, setActiveCategory] = useState<PracticeCategory>(
    'Family & matrimonial matters'
  );
  const [searchQuery, setSearchQuery] = useState('');

  const categoryCounts = useMemo(() => {
    const counts: Record<PracticeCategory, number> = {
      'Family & matrimonial matters': 0,
      'Litigation & disputes': 0,
      'Property & documentation': 0,
      'Business & advisory': 0,
      'Other listed areas': 0,
      'All areas': PRACTICE_AREAS.length,
    };
    for (const area of PRACTICE_AREAS) {
      counts[area.category] += 1;
    }
    return counts;
  }, []);

  const filteredAreas = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();
    return PRACTICE_AREAS.filter((area) => {
      const catMatch =
        q.length > 0 || activeCategory === 'All areas' || area.category === activeCategory;
      const qMatch =
        !q ||
        area.title.toLowerCase().includes(q) ||
        area.description.toLowerCase().includes(q) ||
        area.category.toLowerCase().includes(q);
      return catMatch && qMatch;
    });
  }, [activeCategory, searchQuery]);

  const hasFilter = activeCategory !== 'Family & matrimonial matters' || searchQuery.trim() !== '';

  useGSAP(
    () => {
      const mm = gsap.matchMedia();
      mm.add('(prefers-reduced-motion: no-preference)', () => {
        gsap.from('.practice-header', {
          y: 24,
          opacity: 0,
          duration: 0.7,
          stagger: 0.08,
          ease: 'power3.out',
          clearProps: 'transform,opacity',
          scrollTrigger: {
            trigger: sectionRef.current,
            start: 'top 78%',
            once: true,
          },
        });
      });
    },
    { scope: sectionRef }
  );

  return (
    <section
      ref={sectionRef}
      id="services"
      className="scroll-mt-24 py-20 sm:py-28 bg-parchment-warm/60 border-y border-parchment-border"
    >
      <div className="max-w-[1400px] mx-auto px-5 sm:px-8 lg:px-12">
        <div className="practice-header flex items-center gap-3 mb-8">
          <span className="font-mono text-xs font-medium text-brass-deep">02</span>
          <span className="w-10 h-px bg-brass-border" aria-hidden="true" />
          <span className="text-[11px] font-medium uppercase tracking-[0.2em] text-ink-muted">
            Practice Areas
          </span>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-end mb-10">
          <div className="lg:col-span-7 space-y-3 practice-header">
            <div className="inline-flex items-center rounded-full bg-surface border border-parchment-border px-3.5 py-1 text-[11px] uppercase tracking-[0.16em] text-brass-deep font-medium">
              Family, Matrimonial &amp; Other Matters
            </div>
            <h2 className="font-serif text-[clamp(2.2rem,3.8vw,3.3rem)] leading-[1.08] tracking-[-0.02em] text-emerald-deep text-balance">
              Explore legal matter{' '}
              <em className="italic text-brass-deep font-normal">information.</em>
            </h2>
            <p className="text-ink-secondary text-base max-w-2xl leading-relaxed">
              Showing family and matrimonial matters first. Browse other categories or search all
              22 listed areas to check scope before reaching out.
            </p>
          </div>

          <div className="lg:col-span-5 practice-header flex flex-col items-stretch lg:items-end gap-3">
            <div className="relative w-full max-w-sm">
              <MagnifyingGlass
                size={18}
                className="absolute left-4 top-1/2 -translate-y-1/2 text-ink-muted pointer-events-none"
                aria-hidden="true"
              />
              <input
                type="text"
                role="searchbox"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                placeholder="Search all 22 practice areas..."
                aria-label="Search all 22 practice areas"
                className="w-full rounded-full bg-surface border border-parchment-border pl-11 pr-12 py-2.5 text-base sm:text-sm text-ink focus:border-emerald-deep transition-colors min-h-[44px]"
              />
              {searchQuery && (
                <button
                  type="button"
                  onClick={() => setSearchQuery('')}
                  aria-label="Clear search query"
                  className="absolute right-0.5 top-1/2 -translate-y-1/2 w-11 h-11 rounded-full flex items-center justify-center text-ink-muted hover:text-emerald-deep cursor-pointer"
                >
                  <X size={16} weight="bold" aria-hidden="true" />
                </button>
              )}
            </div>
            <div className="flex items-center gap-3 text-xs">
              <span
                aria-live="polite"
                className="font-mono tracking-[0.14em] uppercase text-emerald-deep"
              >
                {filteredAreas.length} of {PRACTICE_AREAS.length} areas shown
              </span>
              {hasFilter && (
                <button
                  type="button"
                  onClick={() => {
                    setActiveCategory('Family & matrimonial matters');
                    setSearchQuery('');
                  }}
                  className="text-xs font-semibold text-brass-deep underline underline-offset-4 hover:text-emerald-deep cursor-pointer min-h-[44px]"
                >
                  Reset
                </button>
              )}
            </div>
          </div>
        </div>

        <div
          className="practice-header flex flex-wrap gap-2 mb-9"
          role="group"
          aria-label="Filter practice areas by category"
        >
          {PRACTICE_CATEGORIES.map((category) => {
            const active = !searchQuery.trim() && activeCategory === category;
            return (
              <button
                key={category}
                type="button"
                aria-pressed={active}
                onClick={() => {
                  setSearchQuery('');
                  setActiveCategory(category);
                }}
                className={`px-4 py-2 rounded-full text-xs sm:text-[13px] font-medium transition-[background-color,color,border-color] duration-300 ease-chamber cursor-pointer border min-h-[44px] ${
                  active
                    ? 'bg-emerald-deep text-parchment border-emerald-deep'
                    : 'bg-surface text-ink-secondary border-parchment-border hover:border-brass-border hover:text-emerald-deep'
                }`}
              >
                {category}{' '}
                <span className={active ? 'text-brass-pale' : 'text-ink-muted'}>
                  ({categoryCounts[category]})
                </span>
              </button>
            );
          })}
        </div>

        {filteredAreas.length === 0 ? (
          <div className="bezel-light">
            <div className="bezel-light-core p-10 text-center space-y-3">
              <p className="font-serif text-2xl text-emerald-deep">No matching practice areas</p>
              <p className="text-sm text-ink-muted">
                Try a different keyword or view all 22 listed areas to check scope directly.
              </p>
              <button
                type="button"
                onClick={() => {
                  setActiveCategory('All areas');
                  setSearchQuery('');
                }}
                className="mt-2 inline-flex items-center gap-2 rounded-full bg-emerald-deep text-parchment px-5 py-2.5 text-xs font-medium cursor-pointer min-h-[44px]"
              >
                View all 22 areas
              </button>
            </div>
          </div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
            {filteredAreas.map((area) => {
              const waUrl = buildWhatsAppUrl(
                `Hello JP Law Chamber, I would like to make a general enquiry about: ${area.title}.`
              );
              return (
                <article
                  key={area.id}
                  className="group bezel-light transition-transform duration-500 ease-chamber hover:-translate-y-1 flex"
                >
                  <div className="bezel-light-core p-6 flex flex-col justify-between w-full">
                    <div>
                      <div className="flex items-start justify-between gap-3 mb-4">
                        <span className="font-mono text-xs font-medium text-brass-deep bg-parchment-warm border border-parchment-border px-2.5 py-0.5 rounded-full">
                          {area.index}
                        </span>
                        <span
                          className={`text-[11px] uppercase tracking-[0.08em] font-medium px-2.5 py-1 rounded-full text-right ${
                            area.featured
                              ? 'bg-emerald-deep/8 text-emerald-deep'
                              : 'bg-parchment text-ink-muted'
                          }`}
                        >
                          {area.category}
                        </span>
                      </div>

                      <h3 className="font-serif text-[1.42rem] leading-snug text-emerald-deep group-hover:text-emerald-rich transition-colors">
                        {area.title}
                      </h3>
                      <p className="text-sm text-ink-muted leading-relaxed mt-2.5">
                        {area.description}
                      </p>
                    </div>

                    <div className="mt-5 pt-3 border-t border-parchment-divider flex items-center justify-between gap-2">
                      <button
                        type="button"
                        onClick={() => onSelectService(area.title)}
                        className="inline-flex items-center gap-2 text-xs font-semibold uppercase tracking-[0.1em] text-emerald-deep hover:text-brass-deep transition-colors cursor-pointer min-h-[44px] pr-2"
                      >
                        Enquire about this
                        <ArrowRight
                          size={14}
                          weight="bold"
                          aria-hidden="true"
                          className="transition-transform duration-300 group-hover:translate-x-1"
                        />
                      </button>

                      <a
                        href={waUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        aria-label={`Ask about ${area.title} on WhatsApp`}
                        title={`WhatsApp enquiry: ${area.title}`}
                        className="w-11 h-11 rounded-full border border-parchment-border flex items-center justify-center text-emerald-rich hover:bg-emerald-deep hover:text-brass-pale hover:border-emerald-deep transition-colors shrink-0"
                      >
                        <WhatsappLogo size={18} weight="fill" aria-hidden="true" />
                      </a>
                    </div>
                  </div>
                </article>
              );
            })}
          </div>
        )}

        <div className="mt-9 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
          <p className="text-xs text-ink-muted border-l-2 border-brass-border pl-4 max-w-2xl">
            Practice-area descriptions are informational only. Specialized services and
            availability must be confirmed directly with the chamber.
          </p>
          {activeCategory !== 'All areas' && !searchQuery.trim() && (
            <button
              type="button"
              onClick={() => setActiveCategory('All areas')}
              className="inline-flex items-center gap-2 rounded-full border border-emerald-deep/25 bg-surface px-5 py-2.5 text-xs font-semibold uppercase tracking-[0.12em] text-emerald-deep hover:bg-emerald-deep hover:text-parchment transition-colors cursor-pointer min-h-[44px] w-fit"
            >
              View all 22 areas
            </button>
          )}
        </div>
      </div>
    </section>
  );
}
