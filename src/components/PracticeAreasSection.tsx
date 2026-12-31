import { useMemo, useRef, useState } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { useGSAP } from '@gsap/react';
import {
  ArrowRight,
  MagnifyingGlass,
  Minus,
  Plus,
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
  const [expandedId, setExpandedId] = useState<string | null>('divorce-separation');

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
          y: 18,
          opacity: 0,
          duration: 0.65,
          stagger: 0.06,
          ease: 'power3.out',
          clearProps: 'transform,opacity',
          scrollTrigger: {
            trigger: sectionRef.current,
            start: 'top 90%',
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
      className="scroll-mt-24 py-20 sm:py-28 bg-parchment-warm/65 border-y border-parchment-border"
    >
      <div className="max-w-[1400px] mx-auto px-4 sm:px-8 lg:px-12">
        <div className="practice-header flex items-center gap-3 mb-7">
          <span className="font-mono text-xs font-medium text-brass-deep">02</span>
          <span className="w-10 h-px bg-brass-border" aria-hidden="true" />
          <span className="text-[11px] font-medium uppercase tracking-[0.2em] text-ink-muted">
            Practice Docket
          </span>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-7 items-end mb-10">
          <div className="lg:col-span-7 space-y-3 practice-header">
            <h2 className="font-serif text-[clamp(2.1rem,3.8vw,3.3rem)] leading-[1.08] tracking-[-0.02em] text-emerald-deep text-balance">
              Matters handled across{' '}
              <em className="italic text-brass-deep font-normal">family, civil &amp; property law.</em>
            </h2>
            <p className="text-ink-secondary text-[15.5px] sm:text-base max-w-2xl leading-relaxed">
              Select any heading in the docket below to read a brief scope note, prepare a
              general enquiry, or ask directly on WhatsApp.
            </p>
          </div>

          <div className="lg:col-span-5 practice-header flex flex-col items-stretch lg:items-end gap-2.5">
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
                {filteredAreas.length} of {PRACTICE_AREAS.length} matters listed
              </span>
              {hasFilter && (
                <button
                  type="button"
                  onClick={() => {
                    setActiveCategory('Family & matrimonial matters');
                    setSearchQuery('');
                  }}
                  className="text-xs font-semibold text-brass-deep underline underline-offset-4 hover:text-emerald-deep cursor-pointer min-h-[40px]"
                >
                  Reset
                </button>
              )}
            </div>
          </div>
        </div>

        {/* Underline editorial category tabs */}
        <div
          className="practice-header flex flex-wrap gap-x-2 gap-y-2 pb-6 mb-2 border-b border-parchment-border"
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
                  setExpandedId(null);
                }}
                className={`px-3.5 py-2 rounded-full text-xs sm:text-[13px] font-medium transition-[background-color,color,border-color] duration-300 ease-chamber cursor-pointer border min-h-[42px] ${
                  active
                    ? 'bg-emerald-deep text-parchment border-emerald-deep'
                    : 'bg-surface/80 text-ink-secondary border-parchment-border hover:border-brass-border hover:text-emerald-deep'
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

        {/* Distinguished Hairline-Ruled Legal Docket Ledger */}
        {filteredAreas.length === 0 ? (
          <div className="py-16 text-center space-y-3 border-b border-parchment-border">
            <p className="font-serif text-2xl text-emerald-deep">No matching practice areas</p>
            <p className="text-sm text-ink-muted">
              Try a different keyword or browse all 22 listed matters to check scope directly.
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
        ) : (
          <div className="divide-y divide-parchment-border border-b border-parchment-border">
            {filteredAreas.map((area) => {
              const isOpen = expandedId === area.id;
              const panelId = `docket-panel-${area.id}`;
              const triggerId = `docket-trigger-${area.id}`;
              const waUrl = buildWhatsAppUrl(
                `Hello JP Law Chamber, I would like to make a general enquiry about: ${area.title}.`
              );

              return (
                <article
                  key={area.id}
                  className={`transition-colors duration-300 ${
                    isOpen ? 'bg-surface/75' : 'hover:bg-surface/40'
                  }`}
                >
                  <button
                    id={triggerId}
                    type="button"
                    aria-expanded={isOpen}
                    aria-controls={panelId}
                    onClick={() => setExpandedId(isOpen ? null : area.id)}
                    className="w-full py-5 sm:py-6 px-2 sm:px-4 grid grid-cols-12 gap-3 sm:gap-5 items-center text-left cursor-pointer group"
                  >
                    <span className="col-span-2 sm:col-span-1 font-mono text-xs sm:text-[13px] font-medium text-brass-deep">
                      {area.index}
                    </span>
                    <div className="col-span-8 sm:col-span-7 min-w-0">
                      <h3 className="font-serif text-[1.28rem] sm:text-[1.58rem] leading-snug text-emerald-deep group-hover:text-brass-deep transition-colors">
                        {area.title}
                      </h3>
                      <span className="sm:hidden block text-xs text-ink-muted mt-0.5 truncate">
                        {area.category}
                      </span>
                    </div>
                    <span className="hidden sm:block sm:col-span-3 text-xs uppercase tracking-[0.09em] text-ink-muted text-right pr-2">
                      {area.category}
                    </span>
                    <span className="col-span-2 sm:col-span-1 flex justify-end">
                      <span
                        className={`w-9 h-9 rounded-full border flex items-center justify-center transition-colors ${
                          isOpen
                            ? 'bg-emerald-deep border-emerald-deep text-brass-pale'
                            : 'border-parchment-border bg-surface text-emerald-deep group-hover:border-brass-border'
                        }`}
                      >
                        {isOpen ? (
                          <Minus size={14} weight="bold" aria-hidden="true" />
                        ) : (
                          <Plus size={14} weight="bold" aria-hidden="true" />
                        )}
                      </span>
                    </span>
                  </button>

                  <div
                    id={panelId}
                    role="region"
                    aria-labelledby={triggerId}
                    aria-hidden={!isOpen}
                    inert={!isOpen}
                    className={`grid transition-[grid-template-rows,opacity] duration-400 ease-chamber ${
                      isOpen ? 'grid-rows-[1fr] opacity-100' : 'grid-rows-[0fr] opacity-0'
                    }`}
                  >
                    <div className="overflow-hidden">
                      <div className="px-2 sm:px-4 pb-6 grid grid-cols-1 sm:grid-cols-12 gap-4 sm:gap-5 items-center">
                        <div className="hidden sm:block sm:col-span-1" />
                        <p className="sm:col-span-7 text-[15px] text-ink-secondary leading-relaxed max-w-2xl">
                          {area.description}
                        </p>
                        <div className="sm:col-span-4 flex flex-wrap sm:justify-end items-center gap-2.5">
                          <button
                            type="button"
                            onClick={() => onSelectService(area.title)}
                            className="inline-flex items-center gap-2 rounded-full bg-emerald-deep text-parchment px-4 py-2.5 text-xs font-semibold tracking-[0.06em] hover:bg-emerald-rich transition-colors cursor-pointer min-h-[42px]"
                          >
                            Prepare enquiry
                            <ArrowRight size={13} weight="bold" aria-hidden="true" />
                          </button>
                          <a
                            href={waUrl}
                            target="_blank"
                            rel="noopener noreferrer"
                            aria-label={`Ask about ${area.title} on WhatsApp`}
                            className="inline-flex items-center gap-1.5 rounded-full border border-brass-border/60 bg-surface px-4 py-2.5 text-xs font-semibold text-emerald-deep hover:bg-brass hover:border-brass transition-colors min-h-[42px]"
                          >
                            <WhatsappLogo size={15} weight="fill" aria-hidden="true" />
                            WhatsApp
                          </a>
                        </div>
                      </div>
                    </div>
                  </div>
                </article>
              );
            })}
          </div>
        )}

        <div className="mt-8 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
          <p className="text-xs sm:text-[13px] text-ink-muted border-l-2 border-brass-border pl-4 max-w-2xl">
            Docket entries provide general informational scope only. Specific representation and
            court availability are confirmed directly with the chamber.
          </p>
          {activeCategory !== 'All areas' && !searchQuery.trim() && (
            <button
              type="button"
              onClick={() => setActiveCategory('All areas')}
              className="inline-flex items-center gap-2 rounded-full border border-emerald-deep/25 bg-surface px-5 py-2.5 text-xs font-semibold uppercase tracking-[0.12em] text-emerald-deep hover:bg-emerald-deep hover:text-parchment transition-colors cursor-pointer min-h-[44px] w-fit"
            >
              Show all 22 areas
            </button>
          )}
        </div>
      </div>
    </section>
  );
}
