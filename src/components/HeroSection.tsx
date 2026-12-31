import { useRef, useState } from 'react';
import gsap from 'gsap';
import { useGSAP } from '@gsap/react';
import {
  ArrowDown,
  BookOpen,
  MapPin,
  Phone,
  WhatsappLogo,
} from '@phosphor-icons/react';
import { CHAMBER, HERO_SLIDES } from '../data/chamberData';
import { PillButton } from './ChamberBrand';
import { ChamberBackdrop } from './ChamberBackdrop';

gsap.registerPlugin(useGSAP);

export function HeroSection({ onNavigate }: { onNavigate: (id: string) => void }) {
  const sectionRef = useRef<HTMLElement | null>(null);
  const [viewIdx, setViewIdx] = useState(0);
  const currentView = HERO_SLIDES[viewIdx];

  useGSAP(
    () => {
      const mm = gsap.matchMedia();
      mm.add('(prefers-reduced-motion: no-preference)', () => {
        // Keep opacity visible from frame 0 so mobile devices never show a blank hero
        const tl = gsap.timeline({ defaults: { ease: 'power3.out' } });
        tl.from('.hero-anim', {
          y: 12,
          duration: 0.45,
          stagger: 0.04,
          clearProps: 'transform',
        }).from(
          '.hero-frame-anim',
          {
            scale: 0.985,
            duration: 0.5,
            clearProps: 'transform',
          },
          '-=0.3'
        );
      });
    },
    { scope: sectionRef }
  );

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

      <div className="relative z-10 max-w-[1400px] w-full mx-auto px-4 sm:px-8 lg:px-12 pt-4 sm:pt-10 lg:pt-16 pb-6 sm:pb-10 grid grid-cols-1 lg:grid-cols-12 gap-4 sm:gap-8 lg:gap-12 items-center my-auto">
        {/* Left: Original editorial identity & primary actions */}
        <div className="lg:col-span-7 space-y-3.5 sm:space-y-6 order-2 lg:order-1 min-w-0">
          <div className="hero-anim flex items-center gap-3 text-[11px] sm:text-xs font-mono uppercase tracking-[0.16em] sm:tracking-[0.18em] text-brass-pale">
            <span className="w-8 h-px bg-brass/70 shrink-0" aria-hidden="true" />
            <span className="sm:hidden">Pendurthi, Visakhapatnam</span>
            <span className="hidden sm:inline">Pendurthi, Visakhapatnam · Andhra Pradesh</span>
          </div>

          <h1 className="hero-anim font-serif text-[clamp(1.95rem,5vw,4.3rem)] leading-[1.07] sm:leading-[1.03] tracking-[-0.022em] text-parchment text-balance">
            Counsel grounded in law,{' '}
            <em className="italic text-brass-pale font-normal">calm in perspective.</em>
          </h1>

          <p className="hero-anim text-mint-pale text-[15px] sm:text-[17.5px] leading-[1.58] sm:leading-[1.68] max-w-xl">
            The practice of <strong className="font-semibold text-parchment">Advocate G. John Prasad</strong>,{' '}
            combining legal counsel with a <strong className="font-medium text-brass-pale">PhD in Psychology</strong>{' '}
            for family, matrimonial, civil, and property enquiries.
          </p>

          <div className="hero-anim flex flex-col sm:flex-row sm:flex-wrap items-stretch sm:items-center gap-2.5 sm:gap-3 pt-0.5">
            <PillButton variant="gold" onClick={() => onNavigate('contact')}>
              Request a consultation
            </PillButton>
            <PillButton variant="outline-light" onClick={() => onNavigate('services')}>
              Browse practice docket
            </PillButton>
          </div>

          {/* Academic distinction strip — understated hairline folio (no nested clutter) */}
          <div className="hero-anim pt-3 border-t border-brass/22 max-w-lg flex items-center gap-3.5">
            <div className="w-10 h-10 rounded-full border border-brass/45 bg-emerald-rich/75 flex items-center justify-center text-brass-pale shrink-0">
              <BookOpen size={18} weight="light" aria-hidden="true" />
            </div>
            <div className="min-w-0">
              <div className="text-sm font-medium text-parchment leading-snug">
                {CHAMBER.credential} · Informed Perspective
              </div>
              <p className="text-[13px] text-mint-soft leading-snug mt-0.5">
                {CHAMBER.credentialSub}
              </p>
            </div>
          </div>

          <div className="hero-anim hidden md:flex flex-wrap items-center gap-x-6 gap-y-2 text-xs text-mint-soft">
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

        {/* Right: Single iconic, unobstructed portrait folio with quiet view selector */}
        <div className="lg:col-span-5 hero-frame-anim order-1 lg:order-2">
          <figure className="bezel-dark max-w-[380px] sm:max-w-[400px] lg:max-w-[410px] w-full mx-auto lg:ml-auto lg:mr-0">
            <div className="bezel-dark-core overflow-hidden bg-emerald-well">
              <div className="relative aspect-[16/10] sm:aspect-[4/3.6] lg:aspect-[4/3.8] w-full overflow-hidden bg-emerald-abyss">
                {HERO_SLIDES.map((view, i) => (
                  <img
                    key={view.src}
                    src={view.src}
                    alt={i === viewIdx ? view.alt : ''}
                    aria-hidden={i !== viewIdx}
                    loading={i === 0 ? 'eager' : 'lazy'}
                    decoding={i === 0 ? 'sync' : 'async'}
                    fetchPriority={i === 0 ? 'high' : 'low'}
                    className={`absolute inset-0 w-full h-full object-cover transition-[transform,opacity] duration-700 ease-chamber ${
                      view.objectPosition === 'center' ? 'object-center' : 'object-top'
                    } ${
                      i === viewIdx
                        ? 'opacity-100 scale-100'
                        : 'opacity-0 scale-[1.03] pointer-events-none'
                    }`}
                  />
                ))}
              </div>

              <figcaption className="px-3 sm:px-4 py-3 border-t border-brass/20 bg-emerald-well space-y-2.5">
                <div className="min-w-0">
                  <div className="font-serif text-[1.15rem] sm:text-xl text-parchment leading-snug">
                    {currentView.caption}
                  </div>
                  <div className="text-[13px] text-mint-soft leading-snug mt-0.5">
                    {currentView.captionLine2}
                  </div>
                </div>

                {/* Quiet 3-tab folio selector (Portrait · Courthouse · Chamber) */}
                <div
                  role="tablist"
                  aria-label="Featured chamber views"
                  className="grid grid-cols-3 gap-1 sm:gap-1.5 border-t border-brass/15 pt-2.5"
                >
                  {HERO_SLIDES.map((view, i) => {
                    const active = i === viewIdx;
                    return (
                      <button
                        key={view.tab}
                        type="button"
                        role="tab"
                        aria-selected={active}
                        onClick={() => setViewIdx(i)}
                        className={`min-w-0 rounded-full px-1 sm:px-2.5 py-2 text-[10px] sm:text-[11px] font-mono uppercase tracking-[0.05em] sm:tracking-[0.11em] transition-colors cursor-pointer min-h-[38px] flex items-center justify-center ${
                          active
                            ? 'bg-brass text-emerald-deep font-semibold'
                            : 'bg-emerald-rich/55 text-mint-soft hover:text-brass-pale hover:bg-emerald-rich'
                        }`}
                      >
                        {view.tab}
                      </button>
                    );
                  })}
                </div>
              </figcaption>
            </div>
          </figure>
        </div>
      </div>

      {/* Minimal editorial footer hairline rule */}
      <div className="relative z-10 border-t border-brass/20 bg-emerald-abyss/80">
        <div className="max-w-[1400px] mx-auto px-4 sm:px-8 lg:px-12 py-3.5 flex flex-wrap items-center justify-between gap-3 text-xs">
          <div className="flex flex-wrap items-center gap-x-4 gap-y-1 text-mint-soft">
            <span className="font-mono text-[11px] uppercase tracking-[0.15em] text-brass-pale">
              JP Law Chamber
            </span>
            <span className="text-brass/40" aria-hidden="true">·</span>
            <span>Family, Civil &amp; Property Enquiries</span>
            <span className="hidden sm:inline text-brass/40" aria-hidden="true">·</span>
            <span className="hidden sm:inline">In-Person, Phone &amp; Online</span>
          </div>
          <button
            type="button"
            onClick={() => onNavigate('about')}
            className="hidden lg:inline-flex items-center gap-2 text-[11px] font-mono uppercase tracking-[0.16em] text-brass-pale hover:text-white transition-colors cursor-pointer min-h-[40px]"
          >
            Continue reading
            <ArrowDown size={14} weight="bold" aria-hidden="true" />
          </button>
        </div>
      </div>
    </section>
  );
}
