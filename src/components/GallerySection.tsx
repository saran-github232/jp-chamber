import { type PointerEvent, useCallback, useEffect, useRef, useState } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { useGSAP } from '@gsap/react';
import {
  ArrowLeft,
  ArrowRight,
  CornersOut,
  Images,
  X,
} from '@phosphor-icons/react';
import { GALLERY_ITEMS } from '../data/chamberData';
import { PillButton } from './ChamberBrand';

gsap.registerPlugin(ScrollTrigger, useGSAP);

export function GallerySection({ onEnquire }: { onEnquire: () => void }) {
  const sectionRef = useRef<HTMLElement | null>(null);
  const dialogRef = useRef<HTMLDivElement | null>(null);
  const closeBtnRef = useRef<HTMLButtonElement | null>(null);
  const lastTriggerRef = useRef<HTMLButtonElement | null>(null);
  const swipeStart = useRef<{ x: number; y: number } | null>(null);

  const [showAll, setShowAll] = useState(false);
  const [lightboxIndex, setLightboxIndex] = useState<number | null>(null);
  const isLightboxOpen = lightboxIndex !== null;

  const visibleItems = showAll ? GALLERY_ITEMS : GALLERY_ITEMS.slice(0, 9);

  useGSAP(
    () => {
      const mm = gsap.matchMedia();
      mm.add('(prefers-reduced-motion: no-preference)', () => {
        gsap.from('.gallery-head', {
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

  const openLightbox = (globalIdx: number, triggerEl: HTMLButtonElement) => {
    lastTriggerRef.current = triggerEl;
    setLightboxIndex(globalIdx);
  };

  const closeLightbox = useCallback(() => {
    setLightboxIndex(null);
    window.setTimeout(() => {
      lastTriggerRef.current?.focus();
    }, 0);
  }, []);

  const goPrev = useCallback(() => {
    setLightboxIndex((prev) =>
      prev === null ? null : (prev - 1 + GALLERY_ITEMS.length) % GALLERY_ITEMS.length
    );
  }, []);

  const goNext = useCallback(() => {
    setLightboxIndex((prev) => (prev === null ? null : (prev + 1) % GALLERY_ITEMS.length));
  }, []);

  useEffect(() => {
    if (!isLightboxOpen) return;
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    closeBtnRef.current?.focus();

    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        e.preventDefault();
        closeLightbox();
        return;
      }
      if (e.key === 'ArrowRight') {
        e.preventDefault();
        goNext();
        return;
      }
      if (e.key === 'ArrowLeft') {
        e.preventDefault();
        goPrev();
        return;
      }
      if (e.key === 'Tab' && dialogRef.current) {
        const focusables = Array.from(
          dialogRef.current.querySelectorAll<HTMLElement>(
            'button:not([disabled]), a[href], [tabindex]:not([tabindex="-1"])'
          )
        );
        if (!focusables.length) return;
        const first = focusables[0];
        const last = focusables[focusables.length - 1];
        if (e.shiftKey && document.activeElement === first) {
          e.preventDefault();
          last.focus();
        } else if (!e.shiftKey && document.activeElement === last) {
          e.preventDefault();
          first.focus();
        }
      }
    };

    window.addEventListener('keydown', onKey);
    return () => {
      document.body.style.overflow = prevOverflow;
      window.removeEventListener('keydown', onKey);
    };
  }, [isLightboxOpen, closeLightbox, goNext, goPrev]);

  const handlePointerDown = (e: PointerEvent<HTMLDivElement>) => {
    swipeStart.current = { x: e.clientX, y: e.clientY };
  };

  const handlePointerCancel = () => {
    swipeStart.current = null;
  };

  const handlePointerUp = (e: PointerEvent<HTMLDivElement>) => {
    if (!swipeStart.current) return;
    const dx = e.clientX - swipeStart.current.x;
    const dy = e.clientY - swipeStart.current.y;
    swipeStart.current = null;
    if (Math.abs(dx) > 50 && Math.abs(dx) > Math.abs(dy)) {
      if (dx < 0) goNext();
      else goPrev();
    }
  };

  const activePhoto = lightboxIndex !== null ? GALLERY_ITEMS[lightboxIndex] : null;

  return (
    <section ref={sectionRef} id="gallery" className="scroll-mt-24 py-20 sm:py-28 bg-parchment">
      <div className="max-w-[1400px] mx-auto px-5 sm:px-8 lg:px-12">
        <div className="gallery-head flex items-center gap-3 mb-8">
          <span className="font-mono text-xs font-medium text-brass-deep">04</span>
          <span className="w-10 h-px bg-brass-border" aria-hidden="true" />
          <span className="text-[11px] font-medium uppercase tracking-[0.2em] text-ink-muted">
            Photo Gallery
          </span>
        </div>

        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 mb-10">
          <div className="gallery-head space-y-3 max-w-2xl">
            <div className="inline-flex items-center rounded-full bg-parchment-warm border border-parchment-border px-3.5 py-1 text-[11px] uppercase tracking-[0.16em] text-brass-deep font-medium">
              Inside JP Law Chamber
            </div>
            <h2 className="font-serif text-[clamp(2.2rem,3.8vw,3.3rem)] leading-[1.08] tracking-[-0.02em] text-emerald-deep text-balance">
              People, practice{' '}
              <em className="italic text-brass-deep font-normal">and professional moments.</em>
            </h2>
            <p className="text-sm text-ink-muted leading-relaxed">
              Photographs from JP Law Chamber in Pendurthi and courtroom visits across Andhra
              Pradesh. Select any photograph to view it larger.
            </p>
          </div>

          <div className="gallery-head flex items-center gap-3">
            <button
              type="button"
              onClick={() => setShowAll((prev) => !prev)}
              aria-expanded={showAll}
              className="inline-flex items-center gap-2 rounded-full border border-emerald-deep/25 bg-surface px-5 py-2.5 text-xs font-semibold uppercase tracking-[0.12em] text-emerald-deep hover:bg-emerald-deep hover:text-parchment transition-colors cursor-pointer min-h-[44px]"
            >
              <Images size={16} weight="regular" aria-hidden="true" />
              {showAll ? 'Show curated 9' : `View all ${GALLERY_ITEMS.length} photos`}
            </button>
          </div>
        </div>

        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-2.5 sm:gap-5">
          {visibleItems.map((item, idx) => {
            const globalIndex = GALLERY_ITEMS.findIndex((g) => g.id === item.id);
            const isHeroTile = !showAll && idx === 0;
            return (
              <button
                key={item.id}
                type="button"
                onClick={(e) => openLightbox(globalIndex, e.currentTarget)}
                aria-label={`View photograph: ${item.label}`}
                className={`group relative overflow-hidden rounded-2xl border border-parchment-border bg-parchment-warm cursor-pointer text-left transition-[border-color,box-shadow] duration-500 ease-chamber hover:border-brass-border hover:shadow-[0_14px_34px_-18px_rgba(11,41,35,0.35)] ${
                  isHeroTile
                    ? 'col-span-2 row-span-2 aspect-[4/3] md:aspect-auto'
                    : 'aspect-[4/3]'
                }`}
              >
                <img
                  src={item.src}
                  alt={item.alt}
                  loading="lazy"
                  className="w-full h-full object-cover object-top transition-transform duration-700 ease-chamber group-hover:scale-105"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-emerald-deep/82 via-transparent to-transparent opacity-80 sm:opacity-0 sm:group-hover:opacity-100 sm:group-focus-visible:opacity-100 transition-opacity duration-400" />
                <div className="absolute inset-x-3 bottom-3 flex items-center justify-between gap-2 opacity-100 sm:opacity-0 sm:translate-y-2 sm:group-hover:opacity-100 sm:group-hover:translate-y-0 sm:group-focus-visible:opacity-100 sm:group-focus-visible:translate-y-0 transition-[transform,opacity] duration-400 ease-chamber">
                  <span className="text-[11px] font-medium text-parchment truncate">
                    {item.label}
                  </span>
                  <span className="w-7 h-7 rounded-full bg-brass text-emerald-deep flex items-center justify-center shrink-0">
                    <CornersOut size={13} weight="bold" aria-hidden="true" />
                  </span>
                </div>
              </button>
            );
          })}
        </div>

        <div className="mt-10 flex flex-col sm:flex-row sm:items-center justify-between gap-4 pt-6 border-t border-parchment-border">
          <span className="font-mono text-[11px] uppercase tracking-[0.16em] text-ink-muted">
            {visibleItems.length} of {GALLERY_ITEMS.length} photographs shown
          </span>
          <PillButton variant="emerald" onClick={onEnquire}>
            Contact the chamber
          </PillButton>
        </div>
      </div>

      {activePhoto && lightboxIndex !== null && (
        <div
          ref={dialogRef}
          role="dialog"
          aria-modal="true"
          aria-label={activePhoto.label}
          className="surface-dark fixed inset-0 h-[100dvh] z-[70] bg-emerald-abyss/96 backdrop-blur-xl flex flex-col justify-between px-4 pt-4 pb-[calc(1rem+env(safe-area-inset-bottom))] sm:p-6"
          onClick={closeLightbox}
        >
          <div
            className="flex items-center justify-between gap-3 text-parchment"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="min-w-0">
              <div className="font-mono text-[11px] uppercase tracking-[0.18em] text-brass-pale">
                {String(lightboxIndex + 1).padStart(2, '0')} /{' '}
                {String(GALLERY_ITEMS.length).padStart(2, '0')}
              </div>
              <div className="font-serif text-lg sm:text-xl truncate">{activePhoto.label}</div>
            </div>

            <div className="flex items-center gap-2 shrink-0">
              <button
                type="button"
                onClick={goPrev}
                aria-label="Previous photograph"
                className="sm:hidden w-11 h-11 rounded-full border border-brass/45 bg-emerald-rich/85 text-brass-pale flex items-center justify-center cursor-pointer"
              >
                <ArrowLeft size={17} weight="bold" aria-hidden="true" />
              </button>
              <button
                type="button"
                onClick={goNext}
                aria-label="Next photograph"
                className="sm:hidden w-11 h-11 rounded-full border border-brass/45 bg-emerald-rich/85 text-brass-pale flex items-center justify-center cursor-pointer"
              >
                <ArrowRight size={17} weight="bold" aria-hidden="true" />
              </button>
              <button
                ref={closeBtnRef}
                type="button"
                onClick={closeLightbox}
                aria-label="Close photograph viewer"
                className="w-11 h-11 rounded-full border border-brass/45 bg-emerald-rich/85 text-parchment flex items-center justify-center hover:bg-brass hover:text-emerald-deep transition-colors cursor-pointer"
              >
                <X size={20} weight="bold" aria-hidden="true" />
              </button>
            </div>
          </div>

          <div
            className="relative flex-1 flex items-center justify-center my-4 min-h-0 select-none touch-pan-y"
            onClick={(e) => e.stopPropagation()}
            onPointerDown={handlePointerDown}
            onPointerUp={handlePointerUp}
            onPointerCancel={handlePointerCancel}
            onPointerLeave={handlePointerCancel}
          >
            <button
              type="button"
              onClick={goPrev}
              aria-label="Previous photograph"
              className="hidden sm:flex absolute left-3 z-10 w-11 h-11 rounded-full border border-brass/45 bg-emerald-deep/88 text-brass-pale items-center justify-center hover:bg-brass hover:text-emerald-deep transition-colors cursor-pointer"
            >
              <ArrowLeft size={18} weight="bold" aria-hidden="true" />
            </button>

            <img
              src={activePhoto.src}
              alt={activePhoto.alt}
              draggable={false}
              className="max-h-full max-w-full sm:max-w-[80vw] rounded-2xl border border-brass/30 object-contain shadow-2xl"
            />

            <button
              type="button"
              onClick={goNext}
              aria-label="Next photograph"
              className="hidden sm:flex absolute right-3 z-10 w-11 h-11 rounded-full border border-brass/45 bg-emerald-deep/88 text-brass-pale items-center justify-center hover:bg-brass hover:text-emerald-deep transition-colors cursor-pointer"
            >
              <ArrowRight size={18} weight="bold" aria-hidden="true" />
            </button>
          </div>

          <div
            className="flex items-center gap-2 overflow-x-auto pb-1 justify-start md:justify-center"
            onClick={(e) => e.stopPropagation()}
          >
            {GALLERY_ITEMS.map((thumb, i) => {
              const active = i === lightboxIndex;
              return (
                <button
                  key={thumb.id}
                  type="button"
                  onClick={() => setLightboxIndex(i)}
                  aria-label={`Open ${thumb.label}`}
                  aria-current={active ? 'true' : undefined}
                  className={`relative w-12 h-12 sm:w-14 sm:h-14 rounded-lg overflow-hidden shrink-0 border-2 transition-[transform,opacity,border-color] cursor-pointer ${
                    active
                      ? 'border-brass scale-105 opacity-100'
                      : 'border-transparent opacity-55 hover:opacity-90'
                  }`}
                >
                  <img
                    src={thumb.thumbSrc}
                    alt=""
                    loading="lazy"
                    className="w-full h-full object-cover object-top"
                  />
                </button>
              );
            })}
          </div>
        </div>
      )}
    </section>
  );
}
