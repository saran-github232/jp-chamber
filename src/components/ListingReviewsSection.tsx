import { useRef, useState } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { useGSAP } from '@gsap/react';
import {
  ArrowUpRight,
  MapPin,
  Phone,
  Quotes,
  WhatsappLogo,
} from '@phosphor-icons/react';
import { CHAMBER, REVIEWS } from '../data/chamberData';
import { PillButton } from './ChamberBrand';

gsap.registerPlugin(ScrollTrigger, useGSAP);

export function ListingReviewsSection() {
  const sectionRef = useRef<HTMLElement | null>(null);
  const [mapInteractive, setMapInteractive] = useState(false);

  useGSAP(
    () => {
      const mm = gsap.matchMedia();
      mm.add('(prefers-reduced-motion: no-preference)', () => {
        gsap.from('.review-reveal', {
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
      id="reviews"
      className="scroll-mt-24 py-20 sm:py-28 bg-parchment-warm/65 border-y border-parchment-border"
    >
      <div className="max-w-[1400px] mx-auto px-5 sm:px-8 lg:px-12 space-y-16">
        <div>
          <div className="review-reveal flex items-center gap-3 mb-8">
            <span className="font-mono text-xs font-medium text-brass-deep">05</span>
            <span className="w-10 h-px bg-brass-border" aria-hidden="true" />
            <span className="text-[11px] font-medium uppercase tracking-[0.2em] text-ink-muted">
              Public Listing &amp; Reviews
            </span>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-stretch">
            <div className="lg:col-span-5 review-reveal bezel-light flex">
              <div className="bezel-light-core p-7 sm:p-8 flex flex-col justify-between w-full space-y-6">
                <div className="space-y-4">
                  <div className="inline-flex items-center rounded-full bg-parchment-warm border border-parchment-border px-3.5 py-1 text-[11px] uppercase tracking-[0.16em] text-brass-deep font-medium">
                    Chamber Information
                  </div>
                  <h2 className="font-serif text-[clamp(1.9rem,3vw,2.5rem)] leading-[1.1] text-emerald-deep text-balance">
                    Find the official{' '}
                    <em className="italic text-brass-deep font-normal">listing details.</em>
                  </h2>
                  <p className="text-sm text-ink-secondary leading-relaxed">
                    For current public listing information, live directions, and visitor reviews
                    shown by Google, visit the official listing directly.
                  </p>
                </div>

                <div className="p-4 rounded-xl bg-parchment border border-parchment-border space-y-1.5">
                  <div className="flex items-center gap-2 text-[11px] font-mono uppercase tracking-[0.16em] text-brass-deep">
                    <MapPin size={14} weight="fill" aria-hidden="true" />
                    Landmark &amp; Address
                  </div>
                  <p className="text-sm text-ink leading-relaxed">{CHAMBER.address}.</p>
                </div>

                <div className="flex flex-col sm:flex-row sm:flex-wrap gap-3">
                  <PillButton
                    variant="emerald"
                    href={CHAMBER.googleDirectionsUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                  >
                    Get directions
                  </PillButton>
                  <PillButton
                    variant="outline-dark"
                    href={CHAMBER.googleMapsUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                  >
                    Open Google listing
                  </PillButton>
                </div>
              </div>
            </div>

            <div className="lg:col-span-7 review-reveal bezel-light flex">
              <div className="bezel-light-core overflow-hidden w-full flex flex-col">
                <div className="relative flex-1 min-h-[260px] sm:min-h-[360px] bg-parchment-map">
                  <iframe
                    title="Map of JP Law Chamber, Opposite Rythu Bazaar, Pendurthi"
                    src={CHAMBER.mapEmbedUrl}
                    loading="lazy"
                    sandbox="allow-scripts allow-same-origin allow-popups"
                    referrerPolicy="no-referrer-when-downgrade"
                    className={`w-full h-full border-0 ${
                      mapInteractive ? 'pointer-events-auto' : 'pointer-events-none'
                    }`}
                  />
                  {!mapInteractive && (
                    <div className="absolute inset-0 flex items-end justify-end p-4 bg-gradient-to-t from-emerald-deep/25 via-transparent to-transparent">
                      <button
                        type="button"
                        onClick={() => setMapInteractive(true)}
                        className="rounded-full bg-emerald-deep text-parchment border border-brass/50 px-4 py-2 text-xs font-medium shadow-md hover:bg-emerald-rich transition-colors cursor-pointer min-h-[44px]"
                      >
                        Interact with map
                      </button>
                    </div>
                  )}
                  {mapInteractive && (
                    <button
                      type="button"
                      onClick={() => setMapInteractive(false)}
                      className="absolute top-3 right-3 rounded-full bg-emerald-deep/92 text-parchment border border-brass/50 px-4 py-2 text-xs font-medium cursor-pointer min-h-[44px]"
                    >
                      Lock map scroll
                    </button>
                  )}
                </div>
                <div className="px-5 py-3 bg-surface border-t border-parchment-border flex flex-wrap items-center justify-between gap-2 text-xs">
                  <span className="font-medium text-ink-secondary">
                    {CHAMBER.landmarkShort}, Visakhapatnam 531173
                  </span>
                  <a
                    href={CHAMBER.googleDirectionsUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1 font-semibold text-emerald-deep hover:text-brass-deep transition-colors min-h-[44px]"
                  >
                    Turn-by-turn directions
                    <ArrowUpRight size={13} weight="bold" aria-hidden="true" />
                  </a>
                </div>
              </div>
            </div>
          </div>
        </div>

        <div className="space-y-8">
          <div className="review-reveal flex flex-col md:flex-row md:items-end justify-between gap-5">
            <div className="space-y-2">
              <div className="inline-flex items-center gap-2 text-[11px] font-mono uppercase tracking-[0.16em] text-brass-deep">
                <Quotes size={15} weight="fill" aria-hidden="true" />
                Client Experiences
              </div>
              <h3 className="font-serif text-[clamp(1.85rem,3vw,2.35rem)] text-emerald-deep text-balance">
                What people say about JP Law Chamber
              </h3>
              <p className="text-sm text-ink-muted">
                Selected feedback shared on the public Google Business Profile for Advocate G.
                John Prasad.
              </p>
            </div>
            <a
              href={CHAMBER.googleMapsUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 text-xs font-semibold uppercase tracking-[0.12em] text-emerald-deep border-b border-brass-border pb-1 hover:text-brass-deep transition-colors w-fit min-h-[44px]"
            >
              Read ratings &amp; reviews on Google
              <ArrowUpRight size={14} weight="bold" aria-hidden="true" />
            </a>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
            {REVIEWS.map((review) => (
              <article key={review.name} className="review-reveal bezel-light flex">
                <div className="bezel-light-core p-6 flex flex-col justify-between w-full space-y-5">
                  <div className="space-y-4">
                    <div className="flex items-center justify-between gap-3">
                      <span className="inline-flex items-center gap-1.5 rounded-full bg-parchment-warm border border-parchment-border px-2.5 py-1 text-xs font-medium text-brass-deep">
                        Google Review Excerpt
                      </span>
                      <span className="text-xs font-mono text-ink-muted">{review.date}</span>
                    </div>
                    <p className="text-sm sm:text-[15px] text-ink leading-relaxed">
                      “{review.text}”
                    </p>
                  </div>

                  <div className="pt-4 border-t border-parchment-divider flex items-center justify-between gap-3">
                    <div className="flex items-center gap-3 min-w-0">
                      <span
                        aria-hidden="true"
                        className="w-9 h-9 rounded-full bg-emerald-deep text-brass-pale font-serif text-sm font-semibold flex items-center justify-center shrink-0"
                      >
                        {review.initial}
                      </span>
                      <div className="min-w-0">
                        <div className="font-semibold text-sm text-emerald-deep leading-snug">
                          {review.name}
                        </div>
                        <div className="text-xs text-ink-muted">{review.contributions}</div>
                      </div>
                    </div>
                    <a
                      href={CHAMBER.googleMapsUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      aria-label={`View review by ${review.name} on Google`}
                      className="text-xs font-semibold text-brass-deep hover:text-emerald-deep shrink-0 min-h-[44px] inline-flex items-center px-1"
                    >
                      Source ↗
                    </a>
                  </div>
                </div>
              </article>
            ))}
          </div>

          <p className="text-xs text-ink-muted">
            Selected excerpts from public Google reviews. Visit the official Google listing for
            current star ratings, full context, and the latest feedback. Display of reviews is
            subject to advocate approval under Bar Council of India Rule 36.
          </p>
        </div>

        <div className="surface-dark review-reveal bezel-dark">
          <div className="bezel-dark-core bg-emerald-deep p-7 sm:p-10 rounded-[calc(1.25rem-6px)] flex flex-col lg:flex-row lg:items-center justify-between gap-8">
            <div className="space-y-2.5 max-w-xl">
              <div className="text-[11px] font-mono uppercase tracking-[0.2em] text-brass-pale">
                Direct Channels
              </div>
              <h3 className="font-serif text-[clamp(1.85rem,3vw,2.35rem)] text-parchment leading-tight text-balance">
                Reach the chamber directly by phone or WhatsApp.
              </h3>
              <p className="text-sm text-mint-soft leading-relaxed">
                Ask about general enquiries, consultation availability (in-person, phone, or
                online), or directions to our Pendurthi office.
              </p>
            </div>

            <div className="flex flex-col sm:flex-row sm:flex-wrap items-stretch sm:items-center gap-3">
              <PillButton
                variant="gold"
                href={CHAMBER.whatsappDefaultUrl}
                target="_blank"
                rel="noopener noreferrer"
                icon={<WhatsappLogo size={17} weight="fill" aria-hidden="true" />}
              >
                Message on WhatsApp
              </PillButton>
              <PillButton
                variant="outline-light"
                href={CHAMBER.phoneHref}
                icon={<Phone size={16} weight="fill" aria-hidden="true" />}
              >
                Call {CHAMBER.phoneDisplay}
              </PillButton>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
