import { useRef } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { useGSAP } from '@gsap/react';
import { BookOpen, Phone, WhatsappLogo } from '@phosphor-icons/react';
import { CHAMBER } from '../data/chamberData';
import { PillButton } from './ChamberBrand';

gsap.registerPlugin(ScrollTrigger, useGSAP);

const PILLARS = [
  {
    num: '01',
    title: 'Clear communication',
    desc: 'Understand procedures and potential options in plain, dignified language.',
  },
  {
    num: '02',
    title: 'Thoughtful assessment',
    desc: 'Consider the facts carefully before discussing possible next steps.',
  },
  {
    num: '03',
    title: 'Professional conduct',
    desc: 'Approach every legal enquiry with composure, respect, and care.',
  },
];

export function AboutSection({ onEnquire }: { onEnquire: () => void }) {
  const sectionRef = useRef<HTMLElement | null>(null);

  useGSAP(
    () => {
      const mm = gsap.matchMedia();
      mm.add('(prefers-reduced-motion: no-preference)', () => {
        gsap.from('.about-reveal', {
          y: 28,
          opacity: 0,
          duration: 0.75,
          stagger: 0.08,
          ease: 'power3.out',
          clearProps: 'transform,opacity',
          scrollTrigger: {
            trigger: sectionRef.current,
            start: 'top 90%',
            once: true,
          },
        });

        gsap.fromTo(
          '.about-portrait',
          { yPercent: -3 },
          {
            yPercent: 3,
            ease: 'none',
            scrollTrigger: {
              trigger: '.about-portrait-wrap',
              start: 'top bottom',
              end: 'bottom top',
              scrub: 0.7,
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
      id="about"
      className="scroll-mt-24 relative py-20 sm:py-28 bg-parchment overflow-hidden"
    >
      <div
        aria-hidden="true"
        className="pointer-events-none select-none absolute right-[-2%] top-12 font-serif text-[8rem] sm:text-[14rem] leading-none text-emerald-deep/[0.025] tracking-tight"
      >
        Counsel
      </div>

      <div className="relative z-10 max-w-[1400px] mx-auto px-5 sm:px-8 lg:px-12">
        <div className="about-reveal flex items-center gap-3 mb-8">
          <span className="font-mono text-xs font-medium text-brass-deep">01</span>
          <span className="w-10 h-px bg-brass-border" aria-hidden="true" />
          <span className="text-[11px] font-medium uppercase tracking-[0.2em] text-ink-muted">
            About the Chamber
          </span>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-start">
          <div className="lg:col-span-5 about-reveal about-portrait-wrap">
            <div className="bezel-light max-w-md mx-auto lg:mx-0">
              <div className="bezel-light-core overflow-hidden">
                <div className="relative aspect-[4/5] overflow-hidden bg-parchment-warm">
                  <img
                    src={`${import.meta.env.BASE_URL}images/gallery-04.jpg`}
                    alt="Advocate G. John Prasad seated in a sunlit lounge"
                    loading="lazy"
                    className="about-portrait w-full h-[106%] -mt-[3%] object-cover object-center"
                  />
                  <div className="absolute inset-x-0 bottom-0 h-28 bg-gradient-to-t from-emerald-deep/92 via-emerald-deep/45 to-transparent" />
                  <div className="absolute bottom-4 left-5 right-5 text-parchment">
                    <div className="text-[11px] font-mono uppercase tracking-[0.16em] text-brass-pale">
                      A professional practice
                    </div>
                    <div className="font-serif text-xl mt-0.5">Rooted in Pendurthi</div>
                  </div>
                </div>
                <div className="px-5 py-4 flex items-center justify-between gap-3 bg-surface">
                  <div>
                    <div className="font-serif text-lg text-emerald-deep font-semibold">
                      {CHAMBER.advocate}
                    </div>
                    <div className="text-[13px] text-ink-muted">{CHAMBER.credential}</div>
                  </div>
                  <div className="flex items-center gap-1.5">
                    <a
                      href={CHAMBER.phoneHref}
                      aria-label={`Call ${CHAMBER.phoneDisplay}`}
                      className="w-11 h-11 rounded-full border border-parchment-border flex items-center justify-center text-emerald-deep hover:bg-emerald-deep hover:text-brass-pale transition-colors"
                    >
                      <Phone size={18} weight="regular" aria-hidden="true" />
                    </a>
                    <a
                      href={CHAMBER.whatsappDefaultUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      aria-label="Message JP Law Chamber on WhatsApp"
                      className="w-11 h-11 rounded-full border border-parchment-border flex items-center justify-center text-emerald-deep hover:bg-emerald-deep hover:text-brass-pale transition-colors"
                    >
                      <WhatsappLogo size={19} weight="regular" aria-hidden="true" />
                    </a>
                  </div>
                </div>
              </div>
            </div>
          </div>

          <div className="lg:col-span-7 space-y-7">
            <div className="about-reveal space-y-3">
              <div className="inline-flex items-center rounded-full bg-parchment-warm border border-parchment-border px-3.5 py-1 text-[11px] uppercase tracking-[0.16em] text-brass-deep font-medium">
                The person behind the practice
              </div>
              <h2 className="font-serif text-[clamp(2.2rem,3.9vw,3.4rem)] leading-[1.08] tracking-[-0.02em] text-emerald-deep text-balance">
                Meet Advocate{' '}
                <em className="italic text-brass-deep font-normal">G. John Prasad.</em>
              </h2>
            </div>

            <div className="about-reveal space-y-4 text-ink-secondary text-base sm:text-[17px] leading-[1.72] max-w-2xl">
              <p>
                JP Law Chamber is associated with Advocate G. John Prasad and is located in
                Pendurthi, Visakhapatnam. The practice handles enquiries across family and
                matrimonial matters — divorce and separation, child custody and visitation,
                maintenance, family settlements, and domestic violence proceedings — alongside
                civil, criminal defence, property, and consumer matters.
              </p>
              <p>
                Whether you live nearby in Visakhapatnam or elsewhere in Andhra Pradesh seeking an
                initial phone or online discussion, the aim is to listen carefully, explain legal
                processes in plain language, and help you consider calm next steps.
              </p>
            </div>

            <div className="about-reveal bezel-light max-w-2xl">
              <div className="bezel-light-core p-5 sm:p-6 flex flex-col sm:flex-row sm:items-center gap-5">
                <div className="w-12 h-12 rounded-xl bg-emerald-deep text-brass-pale flex items-center justify-center shrink-0">
                  <BookOpen size={24} weight="light" aria-hidden="true" />
                </div>
                <div className="flex-1 space-y-1">
                  <div className="text-[11px] font-mono uppercase tracking-[0.16em] text-brass-deep">
                    Academic Qualification
                  </div>
                  <h3 className="font-serif text-2xl text-emerald-deep">PhD in Psychology</h3>
                  <p className="text-sm text-ink-secondary leading-relaxed">
                    Psychology studies human behaviour, communication, and relationships. This
                    academic background offers an additional perspective when understanding
                    sensitive family-law enquiries, alongside legal training and professional
                    obligations.
                  </p>
                </div>
                <div className="hidden sm:flex w-14 h-14 rounded-full border border-brass-border bg-parchment items-center justify-center font-serif text-sm font-semibold text-brass-deep shrink-0">
                  PhD
                </div>
              </div>
            </div>

            <div className="about-reveal grid grid-cols-1 sm:grid-cols-3 gap-5 pt-2">
              {PILLARS.map((pillar) => (
                <div key={pillar.num} className="border-t border-brass-border/60 pt-4 space-y-1.5">
                  <div className="font-mono text-xs text-brass-deep">{pillar.num}</div>
                  <h3 className="font-serif text-lg text-emerald-deep">{pillar.title}</h3>
                  <p className="text-sm text-ink-muted leading-relaxed">{pillar.desc}</p>
                </div>
              ))}
            </div>

            <div className="about-reveal flex flex-col sm:flex-row sm:flex-wrap items-stretch sm:items-center gap-3 pt-2">
              <PillButton variant="emerald" onClick={onEnquire}>
                Make an enquiry
              </PillButton>
              <PillButton
                variant="outline-dark"
                href={CHAMBER.whatsappDefaultUrl}
                target="_blank"
                rel="noopener noreferrer"
                icon={<WhatsappLogo size={16} weight="fill" aria-hidden="true" />}
              >
                Ask on WhatsApp
              </PillButton>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
