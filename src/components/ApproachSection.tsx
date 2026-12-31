import { useRef } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { useGSAP } from '@gsap/react';
import { APPROACH_STEPS } from '../data/chamberData';

gsap.registerPlugin(ScrollTrigger, useGSAP);

export function ApproachSection() {
  const sectionRef = useRef<HTMLElement | null>(null);

  useGSAP(
    () => {
      const mm = gsap.matchMedia();
      mm.add('(prefers-reduced-motion: no-preference)', () => {
        gsap.from('.approach-step', {
          y: 22,
          opacity: 0,
          duration: 0.65,
          stagger: 0.1,
          ease: 'power3.out',
          clearProps: 'transform,opacity',
          scrollTrigger: {
            trigger: '.approach-grid',
            start: 'top 90%',
            once: true,
          },
        });

        gsap.fromTo(
          '.approach-line-fill',
          { scaleX: 0 },
          {
            scaleX: 1,
            ease: 'none',
            scrollTrigger: {
              trigger: '.approach-grid',
              start: 'top 82%',
              end: 'bottom 58%',
              scrub: 0.65,
            },
          }
        );
      });
    },
    { scope: sectionRef }
  );

  return (
    <section
      ref={sectionRef}
      id="approach"
      className="surface-dark scroll-mt-24 relative bg-emerald-deep text-parchment overflow-hidden border-b border-brass/20"
    >
      <div className="relative z-10 max-w-[1400px] mx-auto px-4 sm:px-8 lg:px-12 py-20 sm:py-28">
        <div className="flex items-center gap-3 mb-8">
          <span className="font-mono text-xs font-medium text-brass-pale">03</span>
          <span className="w-10 h-px bg-brass/70" aria-hidden="true" />
          <span className="text-[11px] font-medium uppercase tracking-[0.2em] text-mint-soft">
            How Consultations Work
          </span>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-end mb-14">
          <div className="lg:col-span-7 space-y-3">
            <h2 className="font-serif text-[clamp(2.1rem,3.9vw,3.4rem)] leading-[1.06] tracking-[-0.02em] text-balance">
              A calm three-stage{' '}
              <em className="italic text-brass-pale font-normal">consultation path.</em>
            </h2>
          </div>
          <p className="lg:col-span-5 text-mint-soft text-[15.5px] sm:text-lg leading-relaxed max-w-lg lg:ml-auto">
            No rushed sales calls and no confusing checklists — every enquiry moves at a steady,
            transparent pace.
          </p>
        </div>

        {/* Architectural hairline timeline indicator */}
        <div className="hidden md:block relative h-px bg-brass/25 mb-12" aria-hidden="true">
          <div className="approach-line-fill origin-left h-px bg-gradient-to-r from-brass via-brass-pale to-brass" />
        </div>

        <div className="approach-grid grid grid-cols-1 md:grid-cols-3 gap-10 md:gap-8 lg:gap-12">
          {APPROACH_STEPS.map((step) => (
            <div key={step.number} className="approach-step flex flex-col justify-between pt-5 md:pt-0 border-t border-brass/25 md:border-t-0">
              <div>
                <div className="flex items-center gap-3 mb-5">
                  <span className="font-serif text-4xl sm:text-5xl text-brass-pale leading-none">
                    {step.number}
                  </span>
                  <span className="w-8 h-px bg-brass/45" aria-hidden="true" />
                  <span className="font-mono text-[11px] uppercase tracking-[0.16em] text-mint-muted">
                    Stage
                  </span>
                </div>
                <h3 className="font-serif text-2xl sm:text-[1.85rem] text-parchment leading-snug">
                  {step.title}
                </h3>
                <p className="text-parchment-warm text-[15.5px] leading-relaxed mt-3">
                  {step.description}
                </p>
              </div>
              <p className="text-xs sm:text-[13px] text-mint-muted leading-relaxed mt-6 pt-4 border-t border-brass/18">
                {step.detail}
              </p>
            </div>
          ))}
        </div>

        <div className="mt-14 pt-8 border-t border-brass/20 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
          <p className="font-serif italic text-xl sm:text-2xl text-brass-pale">
            Confirm timing by phone or WhatsApp before travelling to Pendurthi.
          </p>
          <span className="font-mono text-[11px] uppercase tracking-[0.18em] text-mint-muted">
            JP Law Chamber · Visakhapatnam
          </span>
        </div>
      </div>
    </section>
  );
}
