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
    title: 'Plain-language counsel',
    desc: 'Legal steps, filings, and timelines explained without intimidating jargon.',
  },
  {
    num: '02',
    title: 'Measured assessment',
    desc: 'Careful review of circumstances before outlining practical pathways forward.',
  },
  {
    num: '03',
    title: 'Respectful conduct',
    desc: 'Sensitive family and civil discussions handled with composure and discretion.',
  },
];

export function AboutSection({ onEnquire }: { onEnquire: () => void }) {
  const sectionRef = useRef<HTMLElement | null>(null);

  useGSAP(
    () => {
      const mm = gsap.matchMedia();
      mm.add('(prefers-reduced-motion: no-preference)', () => {
        gsap.from('.about-reveal', {
          y: 20,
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

        gsap.fromTo(
          '.about-portrait',
          { yPercent: -2.5 },
          {
            yPercent: 2.5,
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
      <div className="relative z-10 max-w-[1400px] mx-auto px-4 sm:px-8 lg:px-12">
        <div className="about-reveal flex items-center gap-3 mb-8">
          <span className="font-mono text-xs font-medium text-brass-deep">01</span>
          <span className="w-10 h-px bg-brass-border" aria-hidden="true" />
          <span className="text-[11px] font-medium uppercase tracking-[0.2em] text-ink-muted">
            About the Advocate
          </span>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-start">
          {/* Left: Clean monograph portrait frame */}
          <div className="lg:col-span-5 about-reveal about-portrait-wrap">
            <figure className="max-w-md mx-auto lg:mx-0">
              <div className="overflow-hidden rounded-2xl border border-parchment-border bg-parchment-warm shadow-[0_18px_42px_-26px_rgba(36,26,18,0.28)]">
                <div className="relative aspect-[4/4.6] overflow-hidden">
                  <img
                    src={`${import.meta.env.BASE_URL}images/gallery-04.jpg`}
                    alt="Advocate G. John Prasad seated in a sunlit lounge"
                    loading="lazy"
                    style={{ objectPosition: '50% 48%' }}
                    className="about-portrait w-full h-[106%] -mt-[3%] object-cover"
                  />
                </div>
              </div>
              <figcaption className="mt-4 pt-3 border-t border-parchment-border flex items-center justify-between gap-3">
                <div>
                  <div className="font-serif text-lg text-emerald-deep font-semibold leading-tight">
                    {CHAMBER.advocate}
                  </div>
                  <div className="text-[13px] text-ink-muted mt-0.5">
                    {CHAMBER.credential} · Pendurthi
                  </div>
                </div>
                <div className="flex items-center gap-1.5">
                  <a
                    href={CHAMBER.phoneHref}
                    aria-label={`Call ${CHAMBER.phoneDisplay}`}
                    className="w-11 h-11 rounded-full border border-parchment-border bg-surface flex items-center justify-center text-emerald-deep hover:bg-emerald-deep hover:text-brass-pale transition-colors"
                  >
                    <Phone size={18} weight="regular" aria-hidden="true" />
                  </a>
                  <a
                    href={CHAMBER.whatsappDefaultUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label="Message JP Law Chamber on WhatsApp"
                    className="w-11 h-11 rounded-full border border-parchment-border bg-surface flex items-center justify-center text-emerald-deep hover:bg-emerald-deep hover:text-brass-pale transition-colors"
                  >
                    <WhatsappLogo size={19} weight="regular" aria-hidden="true" />
                  </a>
                </div>
              </figcaption>
            </figure>
          </div>

          {/* Right: Editorial monograph bio & pull-quote */}
          <div className="lg:col-span-7 space-y-7">
            <h2 className="about-reveal font-serif text-[clamp(2.1rem,3.9vw,3.4rem)] leading-[1.08] tracking-[-0.02em] text-emerald-deep text-balance">
              Advocate{' '}
              <em className="italic text-brass-deep font-normal">G. John Prasad</em>{' '}
              and the chamber in Pendurthi.
            </h2>

            <blockquote className="about-reveal border-l-2 border-brass pl-5 py-1">
              <p className="font-serif italic text-xl sm:text-2xl text-emerald-deep/90 leading-snug">
                “Clarity of law works best when paired with patience for the human situation behind every file.”
              </p>
            </blockquote>

            <div className="about-reveal space-y-4 text-ink-secondary text-[15.5px] sm:text-[17px] leading-[1.72] max-w-2xl">
              <p>
                Based opposite Rythu Bazaar in Pendurthi, Visakhapatnam, JP Law Chamber receives
                enquiries across family and matrimonial matters — divorce and separation, child
                custody, maintenance, family settlements, and domestic violence proceedings —
                alongside civil disputes, criminal defence, property concerns, and consumer
                matters.
              </p>
              <p>
                Clients in Visakhapatnam as well as out-of-station individuals across Andhra
                Pradesh may request an initial phone or online orientation to understand scope
                and timing before deciding on a formal consultation.
              </p>
            </div>

            {/* Highlighted doctoral qualification folio */}
            <div className="about-reveal bezel-light max-w-2xl">
              <div className="bezel-light-core p-5 sm:p-6 flex flex-col sm:flex-row sm:items-center gap-4 sm:gap-5">
                <div className="w-12 h-12 rounded-xl bg-emerald-deep text-brass-pale flex items-center justify-center shrink-0">
                  <BookOpen size={24} weight="light" aria-hidden="true" />
                </div>
                <div className="flex-1 space-y-1">
                  <div className="text-[11px] font-mono uppercase tracking-[0.16em] text-brass-deep">
                    Academic Qualification
                  </div>
                  <h3 className="font-serif text-2xl text-emerald-deep">PhD in Psychology</h3>
                  <p className="text-sm text-ink-secondary leading-relaxed">
                    Doctoral study in human behaviour, communication, and relationships informs a
                    steady, observant approach to sensitive family enquiries alongside formal
                    legal obligations.
                  </p>
                </div>
              </div>
            </div>

            <div className="about-reveal grid grid-cols-1 sm:grid-cols-3 gap-6 pt-2">
              {PILLARS.map((pillar) => (
                <div key={pillar.num} className="border-t border-brass-border/65 pt-4 space-y-1.5">
                  <div className="font-mono text-xs text-brass-deep">{pillar.num}</div>
                  <h3 className="font-serif text-lg text-emerald-deep">{pillar.title}</h3>
                  <p className="text-sm text-ink-muted leading-relaxed">{pillar.desc}</p>
                </div>
              ))}
            </div>

            <div className="about-reveal flex flex-col sm:flex-row sm:flex-wrap items-stretch sm:items-center gap-3 pt-1">
              <PillButton variant="emerald" onClick={onEnquire}>
                Request a consultation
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
