import { Suspense, lazy, useEffect, useRef, useState } from 'react';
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

gsap.registerPlugin(useGSAP);

// Lazy-load the 536 KB Three.js vendor bundle only when reduced-motion is NOT requested
const ChamberScene3D = lazy(() =>
  import('./ChamberScene3D').then((m) => ({ default: m.ChamberScene3D }))
);

function StaticHeroRings() {
  return (
    <div aria-hidden="true" className="pointer-events-none absolute inset-0 overflow-hidden">
      <div className="absolute right-[-120px] top-1/2 -translate-y-1/2 w-[520px] h-[520px] rounded-full border border-brass/20" />
      <div className="absolute right-4 top-1/2 -translate-y-1/2 w-[360px] h-[360px] rounded-full border border-brass/15" />
    </div>
  );
}

export function HeroSection({ onNavigate }: { onNavigate: (id: string) => void }) {
  const sectionRef = useRef<HTMLElement | null>(null);
  const [slideIdx, setSlideIdx] = useState(0);
  const [manualPaused, setManualPaused] = useState(false);
  const [interactionPaused, setInteractionPaused] = useState(false);
  const [prefersReduced, setPrefersReduced] = useState(false);
  const [shouldLoad3D, setShouldLoad3D] = useState(false);
  const [announcement, setAnnouncement] = useState('');

  useEffect(() => {
    const mq = window.matchMedia('(prefers-reduced-motion: reduce)');
    setPrefersReduced(mq.matches);
    setShouldLoad3D(!mq.matches);
    const onChange = (e: MediaQueryListEvent) => {
      setPrefersReduced(e.matches);
      if (!e.matches) setShouldLoad3D(true);
    };
    mq.addEventListener('change', onChange);
    return () => mq.removeEventListener('change', onChange);
  }, []);

  useGSAP(
    () => {
      const mm = gsap.matchMedia();
      mm.add('(prefers-reduced-motion: no-preference)', () => {
        const tl = gsap.timeline({ defaults: { ease: 'power3.out' } });
        tl.from('.hero-anim', {
          y: 20,
          opacity: 0,
          duration: 0.5,
          stagger: 0.05,
          clearProps: 'transform,opacity',
        }).from(
          '.hero-frame-anim',
          {
            scale: 0.97,
            opacity: 0,
            duration: 0.6,
            clearProps: 'transform,opacity',
          },
          '-=0.35'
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
            'radial-gradient(ellipse 68% 60% at 72% 38%, rgba(199,167,108,0.12), transparent 62%), radial-gradient(ellipse 55% 55% at 15% 70%, rgba(27,81,67,0.52), transparent 68%)',
        }}
      />

      {shouldLoad3D ? (
        <Suspense fallback={<StaticHeroRings />}>
          <ChamberScene3D />
        </Suspense>
      ) : (
        <StaticHeroRings />
      )}

      <div className="relative z-10 max-w-[1400px] w-full mx-auto px-5 sm:px-8 lg:px-12 pt-7 sm:pt-10 lg:pt-8 pb-8 grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-10 items-center my-auto">
        {/* Left: Copy & CTAs */}
        <div className="lg:col-span-7 space-y-5 order-2 lg:order-1">
          <div className="hero-anim inline-flex items-center gap-2.5 rounded-full border border-brass/35 bg-emerald-rich/75 px-3.5 py-1.5 text-[11px] uppercase tracking-[0.16em] text-brass-pale">
            <span className="w-1.5 h-1.5 rounded-full bg-brass shrink-0" aria-hidden="true" />
            <span className="sm:hidden">Family Law · Legal Information</span>
            <span className="hidden sm:inline">Family &amp; Matrimonial Matters · Legal Information</span>
          </div>

          <h1 className="hero-anim font-serif text-[clamp(2.2rem,4.6vw,4.25rem)] leading-[1.04] tracking-[-0.025em] text-parchment text-balance">
            Family matters.{' '}
            <em className="italic text-brass-pale font-normal">Clear legal guidance.</em>{' '}
            A considered next step.
          </h1>

          <p className="hero-anim text-mint-pale text-[15px] sm:text-[17px] leading-relaxed max-w-xl">
            JP Law Chamber in Pendurthi, Visakhapatnam. Find clear general information about
            family and matrimonial matters, civil disputes, property concerns, and phone or
            in-person consultations.
          </p>

          <div className="hero-anim flex flex-wrap items-center gap-3 pt-1">
            <PillButton variant="gold" onClick={() => onNavigate('services')}>
              Explore practice areas
            </PillButton>
            <PillButton variant="outline-light" onClick={() => onNavigate('contact')}>
              Contact the chamber
            </PillButton>
          </div>

          <div className="hero-anim bezel-dark max-w-lg">
            <div className="bezel-dark-core px-4 sm:px-5 py-3.5 flex items-center gap-4">
              <div className="w-11 h-11 rounded-full bg-brass/15 border border-brass/45 flex items-center justify-center text-brass-pale shrink-0">
                <BookOpen size={20} weight="light" aria-hidden="true" />
              </div>
              <div className="min-w-0 flex-1">
                <div className="text-[11px] font-mono uppercase tracking-[0.16em] text-brass-pale">
                  Academic Qualification
                </div>
                <div className="font-serif text-lg sm:text-xl text-parchment leading-tight mt-0.5">
                  {CHAMBER.credential}
                </div>
                <p className="text-xs text-mint-soft mt-0.5 leading-snug">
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
          <div className="bezel-dark max-w-[390px] w-full mx-auto lg:ml-auto lg:mr-0">
            <div className="bezel-dark-core overflow-hidden">
              <div className="relative aspect-[4/3] sm:aspect-[4/4.2] lg:aspect-[4/4.5] w-full overflow-hidden bg-emerald-abyss">
                {HERO_SLIDES.map((slide, i) => (
                  <img
                    key={slide.src}
                    src={slide.src}
                    alt={i === slideIdx ? slide.alt : ''}
                    aria-hidden={i !== slideIdx}
                    loading={i === 0 ? 'eager' : 'lazy'}
                    decoding={i === 0 ? 'sync' : 'async'}
                    fetchPriority={i === 0 ? 'high' : 'low'}
                    className={`absolute inset-0 w-full h-full object-cover transition-[transform,opacity] duration-1000 ease-chamber ${
                      slide.objectPosition === 'center' ? 'object-center' : 'object-top'
                    } ${
                      i === slideIdx
                        ? 'opacity-100 scale-100'
                        : 'opacity-0 scale-105 pointer-events-none'
                    }`}
                  />
                ))}
                <div className="absolute inset-x-0 bottom-0 h-32 bg-gradient-to-t from-emerald-abyss via-emerald-abyss/70 to-transparent" />

                <div className="absolute top-3 left-3 right-3 flex items-center justify-between gap-2">
                  <span className="inline-flex items-center rounded-full bg-emerald-deep/88 border border-brass/40 px-3 py-1 text-[11px] uppercase tracking-[0.14em] text-brass-pale">
                    {currentSlide.eyebrow}
                  </span>
                  <span className="rounded-full bg-emerald-deep/88 border border-brass/35 px-2.5 py-1 font-mono text-[11px] text-brass-pale">
                    0{slideIdx + 1} / 0{HERO_SLIDES.length}
                  </span>
                </div>

                <div className="absolute inset-x-3 bottom-3 flex items-end justify-between gap-2">
                  <div className="min-w-0">
                    <div className="font-serif text-[1.05rem] sm:text-lg text-parchment leading-snug text-balance">
                      {currentSlide.caption}
                    </div>
                    {currentSlide.captionLine2 && (
                      <div className="text-xs text-mint-soft leading-snug">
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
                      <span className="w-8 h-8 rounded-full border border-brass/50 bg-emerald-deep/85 text-brass-pale flex items-center justify-center group-hover:bg-brass group-hover:text-emerald-deep transition-colors">
                        <ArrowLeft size={14} weight="bold" aria-hidden="true" />
                      </span>
                    </button>
                    <button
                      type="button"
                      onClick={nextSlide}
                      aria-label="Next slide"
                      className="w-11 h-11 rounded-full flex items-center justify-center cursor-pointer group"
                    >
                      <span className="w-8 h-8 rounded-full border border-brass/50 bg-emerald-deep/85 text-brass-pale flex items-center justify-center group-hover:bg-brass group-hover:text-emerald-deep transition-colors">
                        <ArrowRight size={14} weight="bold" aria-hidden="true" />
                      </span>
                    </button>
                  </div>
                </div>
              </div>

              <div className="px-3.5 py-1.5 flex items-center justify-between gap-2 bg-emerald-well">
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
        <div className="max-w-[1400px] mx-auto px-5 sm:px-8 lg:px-12 py-4 grid grid-cols-2 lg:grid-cols-5 gap-4 sm:gap-6 items-center">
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
