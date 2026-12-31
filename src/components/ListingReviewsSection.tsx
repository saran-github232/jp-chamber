import { useRef, useState } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { useGSAP } from '@gsap/react';
import {
  ArrowUpRight,
  MapPin,
  Phone,
  WhatsappLogo,
} from '@phosphor-icons/react';
import { CHAMBER } from '../data/chamberData';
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
          y: 20,
          opacity: 0,
          duration: 0.65,
          stagger: 0.08,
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
      id="reviews"
      className="scroll-mt-24 py-20 sm:py-28 bg-parchment-warm/65 border-y border-parchment-border"
    >
      <div className="max-w-[1400px] mx-auto px-4 sm:px-8 lg:px-12 space-y-12">
        <div>
          <div className="review-reveal flex items-center gap-3 mb-8">
            <span className="font-mono text-xs font-medium text-brass-deep">05</span>
            <span className="w-10 h-px bg-brass-border" aria-hidden="true" />
            <span className="text-[11px] font-medium uppercase tracking-[0.2em] text-ink-muted">
              Location &amp; Official Listing
            </span>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-stretch">
            <div className="lg:col-span-5 review-reveal flex flex-col justify-between space-y-6">
              <div className="space-y-4">
                <h2 className="font-serif text-[clamp(2rem,3.3vw,2.75rem)] leading-[1.09] text-emerald-deep text-balance">
                  Visit Pendurthi or check the{' '}
                  <em className="italic text-brass-deep font-normal">official listing.</em>
                </h2>
                <p className="text-[15px] text-ink-secondary leading-relaxed">
                  For live map directions, current public profile details, and visitor feedback
                  hosted by Google, open the verified listing directly. In line with Bar Council
                  of India Rule 36 principles, client testimonials are not reproduced on this
                  page.
                </p>
              </div>

              <div className="border-y border-parchment-border py-5 space-y-2">
                <div className="flex items-center gap-2 text-[11px] font-mono uppercase tracking-[0.16em] text-brass-deep">
                  <MapPin size={14} weight="fill" aria-hidden="true" />
                  Office Address
                </div>
                <p className="text-[15px] text-ink leading-relaxed">{CHAMBER.address}.</p>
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
                  View Google listing
                </PillButton>
              </div>
            </div>

            <div className="lg:col-span-7 review-reveal flex flex-col overflow-hidden rounded-2xl border border-parchment-border bg-surface shadow-[0_14px_34px_-22px_rgba(36,26,18,0.28)]">
              <div className="relative flex-1 min-h-[280px] sm:min-h-[380px] bg-parchment-map">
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

        {/* Direct Channels Band */}
        <div className="surface-dark review-reveal rounded-2xl border border-brass/30 bg-emerald-deep p-7 sm:p-10 flex flex-col lg:flex-row lg:items-center justify-between gap-7">
          <div className="space-y-2 max-w-xl">
            <div className="text-[11px] font-mono uppercase tracking-[0.2em] text-brass-pale">
              Direct Channels
            </div>
            <h3 className="font-serif text-[clamp(1.8rem,3vw,2.35rem)] text-parchment leading-tight text-balance">
              Reach JP Law Chamber by phone or WhatsApp.
            </h3>
            <p className="text-sm sm:text-[15px] text-mint-soft leading-relaxed">
              Confirm consultation availability (in-person, phone, or online) or ask for
              directions to our office opposite Rythu Bazaar.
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
    </section>
  );
}
