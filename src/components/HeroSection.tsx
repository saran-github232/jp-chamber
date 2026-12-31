import { useEffect, useRef, useState } from 'react';
import gsap from 'gsap';
import { useGSAP } from '@gsap/react';
import {
  ArrowDown,
  ArrowLeft,
  ArrowRight,
  BookOpen,
  MapPin,
  Pause,
  Phone,
  Play,
  WhatsappLogo,
} from '@phosphor-icons/react';
import { CHAMBER, HERO_SLIDES } from '../data/chamberData';
import { PillButton } from './ChamberBrand';
import { ChamberBackdrop } from './ChamberBackdrop';

gsap.registerPlugin(useGSAP);

export function HeroSection({ onNavigate }: { onNavigate: (id: string) => void }) {
  const sectionRef = useRef<HTMLElement | null>(null);
  const [slideIdx, setSlideIdx] = useState(0);
  const [manualPaused, setManualPaused] = useState(false);
  const [interactionPaused, setInteractionPaused] = useState(false);
  const [prefersReduced, setPrefersReduced] = useState(false);
  const [announcement, setAnnouncement] = useState('');

  useEffect(() => {
    const mq = window.matchMedia('(prefers-reduced-motion: reduce)');
    setPrefersReduced(mq.matches);
    const onChange = (e: MediaQueryListEvent) => {
      setPrefersReduced(e.matches);
    };
    mq.addEventListener('change', onChange);
    return () => mq.removeEventListener('change', onChange);
  }, []);

  useGSAP(
    () => {
      const mm = gsap.matchMedia();
      mm.add('(prefers-reduced-motion: no-preference)', () => {
        // Keep opacity visible from frame 0 so mobile devices never show a blank/stalled hero
        const tl = gsap.timeline({ defaults: { ease: 'power3.out' } });
        tl.from('.hero-anim', {
          y: 14,
          duration: 0.45,
          stagger: 0.04,
          clearProps: 'transform',
        }).from(
          '.hero-frame-anim',
          {
            scale: 0.98,
            duration: 0.5,
            clearProps: 'transform',
          },
          '-=0.3'
        );
      });
    },
    { scope: sectionRef }
  );

  const isPaused = manualPaused || interactionPaused || prefersReduced;

  useEffect(() => {
    if (isPaused) return;
    const timer = window.setInterval(() => {
      setSlideIdx((prev) => (prev + 1) % HERO_SLIDES.length);
    }, 6200);
    return () => window.clearInterval(timer);
  }, [isPaused]);

  const goToSlide = (nextIdx: number) => {
    setSlideIdx(nextIdx);
    const s = HERO_SLIDES[nextIdx];
    setAnnouncement(`Slide ${nextIdx + 1} of ${HERO_SLIDES.length}: ${s.caption}`);
  };

  const currentSlide = HERO_SLIDES[slideIdx];
  const prevSlide = () => goToSlide((slideIdx - 1 + HERO_SLIDES.length) % HERO_SLIDES.length);
  const nextSlide = () => goToSlide((slideIdx + 1) % HERO_SLIDES.length);

  return (
    <section
      ref={sectionRef}
      id="home"
      className="surface-dark relative lg:min-h-[calc(100dvh-107px)] bg-emerald-deep text-parchment overflow-hidden flex flex-col justify-between"
    >
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0"
        style={{
          background:
            'radial-gradient(ellipse 68% 58% at 72% 38%, rgba(201,158,92,0.17), transparent 64%), radial-gradient(ellipse 58% 58% at 15% 72%, rgba(120,82,45,0.34), transparent 68%)',
        }}
      />

      <ChamberBackdrop />

      <div className="relative z-10 max-w-[1400px] w-full mx-auto px-4 sm:px-8 lg:px-12 pt-3.5 sm:pt-9 lg:pt-16 pb-6 sm:pb-8 grid grid-cols-1 lg:grid-cols-12 gap-3.5 sm:gap-8 lg:gap-10 items-center my-auto">
        {/* Left: Copy & CTAs */}
        <div className="lg:col-span-7 space-y-3 sm:space-y-5 order-2 lg:order-1 min-w-0">
          <div className="hero-anim inline-flex items-center gap-2 rounded-full border border-brass/40 bg-emerald-rich/80 px-3 py-1 sm:px-3.5 sm:py-1.5 text-[11px] sm:text-xs font-medium uppercase tracking-[0.13em] sm:tracking-[0.15em] text-brass-pale max-w-full">
            <span className="w-1.5 h-1.5 rounded-full bg-brass shrink-0" aria-hidden="true" />
            <span className="sm:hidden truncate">Family Law · Legal Guidance</span>
            <span className="hidden sm:inline">Family &amp; Matrimonial Matters · Legal Information</span>
          </div>

          <h1 className="hero-anim font-serif text-[clamp(1.85rem,5vw,4.25rem)] leading-[1.08] sm:leading-[1.04] tracking-[-0.02em] text-parchment text-balance">
            Family matters.{' '}
            <em className="italic text-brass-pale font-normal">Clear legal guidance.</em>{' '}
            A considered next step.
          </h1>

          <p className="hero-anim text-mint-pale text-[15px] sm:text-[17.5px] leading-[1.52] sm:leading-relaxed max-w-xl">
            JP Law Chamber in Pendurthi, Visakhapatnam. Find clear general information about
            family and matrimonial matters, civil disputes, property concerns, and phone or
            in-person consultations.
          </p>

          <div className="hero-anim flex flex-col sm:flex-row sm:flex-wrap items-stretch sm:items-center gap-2 sm:gap-3 pt-0.5">
            <PillButton variant="gold" onClick={() => onNavigate('services')}>
              Explore practice areas
            </PillButton>
            <PillButton variant="outline-light" onClick={() => onNavigate('contact')}>
              Contact the chamber
            </PillButton>
          </div>

          <div className="hero-anim bezel-dark max-w-lg">
            <div className="bezel-dark-core px-4 sm:px-5 py-4 flex items-center gap-4">
              <div className="w-11 h-11 rounded-full bg-brass/18 border border-brass/50 flex items-center justify-center text-brass-pale shrink-0">
                <BookOpen size={20} weight="light" aria-hidden="true" />
              </div>
              <div className="min-w-0 flex-1">
                <div className="text-[11px] font-mono uppercase tracking-[0.16em] text-brass-pale">
                  Academic Qualification
                </div>
                <div className="font-serif text-lg sm:text-xl text-parchment leading-tight mt-0.5">
                  {CHAMBER.credential}
                </div>
                <p className="text-[13px] sm:text-xs text-mint-soft mt-0.5 leading-snug">
                  {CHAMBER.credentialSub}
                </p>
              </div>
              <span className="hidden sm:flex w-11 h-11 rounded-full border border-brass/45 items-center justify-center font-serif text-xs font-semibold text-brass-pale shrink-0">
                PhD
              </span>
            </div>
          </div>

          <div className="hero-anim hidden md:flex flex-wrap items-center gap-x-5 gap-y-2 pt-1 text-xs text-mint-soft">
            <a
              href={CHAMBER.whatsappDefaultUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1.5 hover:text-brass-pale transition-colors"
            >
              <WhatsappLogo size={16} weight="fill" className="text-brass" aria-hidden="true" />
              WhatsApp Enquiry
            </a>
            <a
              href={CHAMBER.phoneHref}
              className="inline-flex items-center gap-1.5 hover:text-brass-pale transition-colors"
            >
              <Phone size={15} weight="fill" className="text-brass" aria-hidden="true" />
              {CHAMBER.phoneDisplay}
            </a>
            <a
              href={CHAMBER.googleDirectionsUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1.5 hover:text-brass-pale transition-colors"
            >
              <MapPin size={15} weight="fill" className="text-brass" aria-hidden="true" />
              {CHAMBER.landmarkShort}
            </a>
          </div>
        </div>

        {/* Right: Double-Bezel Portrait Showcase Frame */}
        <div
          className="lg:col-span-5 hero-frame-anim order-1 lg:order-2"
          onMouseEnter={() => setInteractionPaused(true)}
          onMouseLeave={() => setInteractionPaused(false)}
          onFocusCapture={() => setInteractionPaused(true)}
          onBlurCapture={() => setInteractionPaused(false)}
        >
          <div className="sr-only" aria-live="polite">
            {announcement}
          </div>
          <div className="bezel-dark max-w-[380px] sm:max-w-[400px] lg:max-w-[410px] w-full mx-auto lg:ml-auto lg:mr-0">
            <div className="bezel-dark-core overflow-hidden bg-emerald-well">
              {/* Clean metadata strip above the photo so the portrait is 100% unobstructed */}
              <div className="px-3.5 py-1.5 sm:py-2.5 flex items-center justify-between gap-2 border-b border-brass/20 bg-emerald-abyss/80">
                <span className="inline-flex items-center gap-1.5 text-[11px] font-medium uppercase tracking-[0.14em] text-brass-pale truncate">
                  <span className="w-1.5 h-1.5 rounded-full bg-brass shrink-0" aria-hidden="true" />
                  {currentSlide.eyebrow}
                </span>
                <span className="font-mono text-[11px] text-brass-pale shrink-0">
                  0{slideIdx + 1} / 0{HERO_SLIDES.length}
                </span>
              </div>

              {/* Crisp, completely unobstructed portrait frame (no dark scrim or overlaid buttons) */}
              <div className="relative aspect-[16/10] sm:aspect-[4/3.6] lg:aspect-[4/3.8] w-full overflow-hidden bg-emerald-abyss">
                {HERO_SLIDES.map((slide, i) => (
                  <img
                    key={slide.src}
                    src={slide.src}
                    alt={i === slideIdx ? slide.alt : ''}
                    aria-hidden={i !== slideIdx}
                    loading={i === 0 ? 'eager' : 'lazy'}
                    decoding={i === 0 ? 'sync' : 'async'}
                    fetchPriority={i === 0 ? 'high' : 'low'}
                    className={`absolute inset-0 w-full h-full object-cover transition-[transform,opacity] duration-700 ease-chamber ${
                      slide.objectPosition === 'center' ? 'object-center' : 'object-top'
                    } ${
                      i === slideIdx
                        ? 'opacity-100 scale-100'
                        : 'opacity-0 scale-[1.03] pointer-events-none'
                    }`}
                  />
                ))}
              </div>

              {/* Clean caption & controls neatly below the photo */}
              <div className="px-3.5 pt-2 sm:pt-3 pb-0 sm:pb-1 border-t border-brass/20 bg-emerald-well flex items-center justify-between gap-2">
                <div className="min-w-0">
                  <div className="font-serif text-[1.15rem] sm:text-xl text-parchment leading-snug truncate">
                    {currentSlide.caption}
                  </div>
                  {currentSlide.captionLine2 && (
                    <div className="text-[13px] text-mint-soft leading-snug truncate">
                      {currentSlide.captionLine2}
                    </div>
                  )}
                </div>
                <div className="flex items-center gap-0.5 shrink-0">
                  <button
                    type="button"
                    onClick={prevSlide}
                    aria-label="Previous slide"
                    className="w-11 h-11 rounded-full flex items-center justify-center cursor-pointer group"
                  >
                    <span className="w-9 h-9 rounded-full border border-brass/55 bg-emerald-rich text-brass-pale flex items-center justify-center group-hover:bg-brass group-hover:text-emerald-deep transition-colors">
                      <ArrowLeft size={15} weight="bold" aria-hidden="true" />
                    </span>
                  </button>
                  <button
                    type="button"
                    onClick={nextSlide}
                    aria-label="Next slide"
                    className="w-11 h-11 rounded-full flex items-center justify-center cursor-pointer group"
                  >
                    <span className="w-9 h-9 rounded-full border border-brass/55 bg-emerald-rich text-brass-pale flex items-center justify-center group-hover:bg-brass group-hover:text-emerald-deep transition-colors">
                      <ArrowRight size={15} weight="bold" aria-hidden="true" />
                    </span>
                  </button>
                </div>
              </div>

              <div className="px-2.5 sm:px-3.5 py-0.5 flex items-center justify-between gap-2 bg-emerald-well">
                <button
                  type="button"
                  onClick={() => setManualPaused((p) => !p)}
                  aria-label={isPaused ? 'Resume slideshow' : 'Pause slideshow'}
                  aria-pressed={manualPaused}
                  className="inline-flex items-center gap-1.5 text-[11px] font-mono uppercase tracking-[0.12em] text-brass-pale hover:text-white min-h-[44px] px-1.5 cursor-pointer"
                >
                  {manualPaused || prefersReduced ? (
                    <Play size={13} weight="fill" aria-hidden="true" />
                  ) : (
                    <Pause size={13} weight="fill" aria-hidden="true" />
                  )}
                  {manualPaused || prefersReduced ? 'Play' : 'Pause'}
                </button>
                <div className="flex items-center">
                  {HERO_SLIDES.map((s, i) => (
                    <button
                      key={s.src}
                      type="button"
                      onClick={() => goToSlide(i)}
                      aria-label={`Show slide ${i + 1}: ${s.caption}`}
                      aria-current={i === slideIdx ? 'true' : undefined}
                      className="w-10 h-11 flex items-center justify-center cursor-pointer"
                    >
                      <span
                        className={`h-1.5 rounded-full transition-[width,background-color] duration-500 ease-chamber ${
                          i === slideIdx
                            ? 'w-6 bg-brass'
                            : 'w-2 bg-brass/35 hover:bg-brass/70'
                        }`}
                      />
                    </button>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>

      <div className="relative z-10 border-t border-brass/20 bg-emerald-abyss/80">
        <div className="max-w-[1400px] mx-auto px-4 sm:px-8 lg:px-12 py-3.5 sm:py-4 grid grid-cols-2 lg:grid-cols-5 gap-3 sm:gap-6 items-center">
          <div>
            <div className="text-[11px] font-mono uppercase tracking-[0.15em] text-brass-pale">
              Local presence
            </div>
            <div className="text-sm text-parchment mt-0.5">Pendurthi, Visakhapatnam</div>
          </div>
          <div>
            <div className="text-[11px] font-mono uppercase tracking-[0.15em] text-brass-pale">
              Out-of-station
            </div>
            <div className="text-sm text-parchment mt-0.5">Phone &amp; online enquiries</div>
          </div>
          <div>
            <div className="text-[11px] font-mono uppercase tracking-[0.15em] text-brass-pale">
              Client-focused
            </div>
            <div className="text-sm text-parchment mt-0.5">Understand. Assess. Guide.</div>
          </div>
          <div>
            <div className="text-[11px] font-mono uppercase tracking-[0.15em] text-brass-pale">
              Privacy first
            </div>
            <div className="text-sm text-parchment mt-0.5">Direct WhatsApp draft</div>
          </div>
          <div className="hidden lg:flex justify-end">
            <button
              type="button"
              onClick={() => onNavigate('about')}
              className="inline-flex items-center gap-2 text-[11px] font-mono uppercase tracking-[0.16em] text-brass-pale hover:text-white transition-colors cursor-pointer min-h-[44px]"
            >
              Scroll to explore
              <ArrowDown size={14} weight="bold" aria-hidden="true" />
            </button>
          </div>
        </div>
      </div>
    </section>
  );
}
