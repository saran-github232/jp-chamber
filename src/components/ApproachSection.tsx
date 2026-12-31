import { useRef } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { useGSAP } from '@gsap/react';
import { APPROACH_STEPS } from '../data/chamberData';

gsap.registerPlugin(ScrollTrigger, useGSAP);

const MARQUEE_PHRASES = [
  'Family & Matrimonial Guidance',
  'Civil & Property Matters',
  'Pendurthi · Visakhapatnam',
  'PhD in Psychology',
  'Listen · Assess · Guide',
  'Phone & Online Enquiries',
  'Direct WhatsApp Draft',
];

export function ApproachSection() {
  const sectionRef = useRef<HTMLElement | null>(null);

  useGSAP(
    () => {
      const mm = gsap.matchMedia();
      mm.add('(prefers-reduced-motion: no-preference)', () => {
        gsap.from('.approach-step', {
          y: 30,
          opacity: 0,
          duration: 0.75,
          stagger: 0.12,
          ease: 'power3.out',
          clearProps: 'transform,opacity',
          scrollTrigger: {
            trigger: '.approach-grid',
            start: 'top 78%',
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
              start: 'top 80%',
              end: 'bottom 55%',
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
      className="surface-dark scroll-mt-24 relative bg-emerald-deep text-parchment overflow-hidden"
    >
      <div
        aria-hidden="true"
        className="border-b border-brass/20 bg-emerald-abyss py-3.5 overflow-hidden"
      >
        <div className="animate-chamber-marquee">
          {[...MARQUEE_PHRASES, ...MARQUEE_PHRASES].map((phrase, i) => (
            <span
              key={`${phrase}-${i}`}
              className="inline-flex items-center gap-6 px-6 text-[11px] font-mono uppercase tracking-[0.2em] text-brass-pale/90 whitespace-nowrap"
            >
              <span>{phrase}</span>
              <span className="w-1.5 h-1.5 rounded-full bg-brass/65" />
            </span>
          ))}
        </div>
      </div>

      <div className="relative z-10 max-w-[1400px] mx-auto px-5 sm:px-8 lg:px-12 py-20 sm:py-28">
        <div className="flex items-center gap-3 mb-8">
          <span className="font-mono text-xs font-medium text-brass-pale">03</span>
          <span className="w-10 h-px bg-brass/70" aria-hidden="true" />
          <span className="text-[11px] font-medium uppercase tracking-[0.2em] text-mint-soft">
            Our Approach
          </span>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-end mb-14">
          <div className="lg:col-span-7 space-y-3">
            <div className="inline-flex items-center rounded-full border border-brass/35 bg-emerald-rich/75 px-3.5 py-1 text-[11px] uppercase tracking-[0.16em] text-brass-pale">
              A clearer process
            </div>
            <h2 className="font-serif text-[clamp(2.2rem,3.9vw,3.4rem)] leading-[1.06] tracking-[-0.02em] text-balance">
              Understanding the matter{' '}
              <em className="italic text-brass-pale font-normal">comes first.</em>
            </h2>
          </div>
          <p className="lg:col-span-5 text-mint-soft text-base sm:text-lg leading-relaxed max-w-lg lg:ml-auto">
            Every legal concern is different. The starting point is a careful conversation about
            the circumstances and what help may be appropriate.
          </p>
        </div>

        <div className="hidden lg:block relative h-px bg-brass/22 mb-10" aria-hidden="true">
          <div className="approach-line-fill origin-left h-px bg-gradient-to-r from-brass via-brass-pale to-brass" />
        </div>

        <div className="approach-grid grid grid-cols-1 md:grid-cols-3 gap-6">
          {APPROACH_STEPS.map((step) => (
            <div key={step.number} className="approach-step bezel-dark">
              <div className="bezel-dark-core p-7 sm:p-8 h-full flex flex-col justify-between">
                <div>
                  <div className="flex items-center justify-between mb-7">
                    <span className="font-serif text-5xl text-brass-pale leading-none">
                      {step.number}
                    </span>
                    <span className="px-3 py-1 rounded-full border border-brass/35 bg-emerald-deep/65 font-mono text-[11px] text-brass-pale">
                      STEP
                    </span>
                  </div>
                  <h3 className="font-serif text-3xl text-parchment">{step.title}</h3>
                  <p className="text-parchment-warm text-[15px] leading-relaxed mt-3">
                    {step.description}
                  </p>
                </div>
                <p className="text-xs text-mint-muted leading-relaxed mt-6 pt-5 border-t border-brass/20">
                  {step.detail}
                </p>
              </div>
            </div>
          ))}
        </div>

        <div className="mt-14 pt-8 border-t border-brass/20 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
          <p className="font-serif italic text-xl sm:text-2xl text-brass-pale">
            No obligation upon enquiry — confirm availability before visiting or travelling.
          </p>
          <span className="font-mono text-[11px] uppercase tracking-[0.18em] text-mint-muted">
            JP Law Chamber · Pendurthi
          </span>
        </div>
      </div>
    </section>
  );
}
