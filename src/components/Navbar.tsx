import { type MouseEvent, useEffect, useRef, useState } from 'react';
import {
  InstagramLogo,
  MapPin,
  Phone,
  WhatsappLogo,
} from '@phosphor-icons/react';
import { CHAMBER } from '../data/chamberData';
import { ChamberCrest, PillButton } from './ChamberBrand';

const NAV_LINKS = [
  { label: 'About', id: 'about' },
  { label: 'Practice Areas', id: 'services' },
  { label: 'Our Approach', id: 'approach' },
  { label: 'Gallery', id: 'gallery' },
  { label: 'Reviews', id: 'reviews' },
];

export function Navbar({ onNavigate }: { onNavigate: (id: string) => void }) {
  const [scrolled, setScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);
  const [activeId, setActiveId] = useState('home');
  const hamburgerRef = useRef<HTMLButtonElement | null>(null);
  const drawerRef = useRef<HTMLDivElement | null>(null);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 40);
    window.addEventListener('scroll', onScroll, { passive: true });
    onScroll();
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  useEffect(() => {
    const ids = ['home', 'about', 'services', 'approach', 'gallery', 'reviews', 'contact', 'faq'];
    const sections = ids
      .map((id) => document.getElementById(id))
      .filter((el): el is HTMLElement => el !== null);
    if (!sections.length) return;

    const io = new IntersectionObserver(
      (entries) => {
        const visible = entries
          .filter((e) => e.isIntersecting)
          .sort((a, b) => b.intersectionRatio - a.intersectionRatio);
        if (visible[0]?.target.id) {
          setActiveId(visible[0].target.id);
        }
      },
      { rootMargin: '-25% 0px -55% 0px', threshold: [0.1, 0.35, 0.6] }
    );
    sections.forEach((s) => io.observe(s));
    return () => io.disconnect();
  }, []);

  useEffect(() => {
    if (!menuOpen) return;
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';

    const drawer = drawerRef.current;
    const focusables = drawer
      ? Array.from(
          drawer.querySelectorAll<HTMLElement>(
            'a[href], button:not([disabled]), [tabindex]:not([tabindex="-1"])'
          )
        )
      : [];
    focusables[0]?.focus();

    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        e.preventDefault();
        setMenuOpen(false);
        hamburgerRef.current?.focus();
        return;
      }
      if (e.key === 'Tab' && focusables.length > 0) {
        const active = document.activeElement;
        const firstEl = hamburgerRef.current ?? focusables[0];
        const lastEl = focusables[focusables.length - 1];
        if (e.shiftKey && (active === firstEl || active === focusables[0])) {
          e.preventDefault();
          lastEl.focus();
        } else if (!e.shiftKey && active === lastEl) {
          e.preventDefault();
          firstEl.focus();
        }
      }
    };
    window.addEventListener('keydown', onKeyDown);

    return () => {
      document.body.style.overflow = prevOverflow;
      window.removeEventListener('keydown', onKeyDown);
    };
  }, [menuOpen]);

  const handleAnchorClick = (e: MouseEvent<HTMLAnchorElement>, id: string) => {
    e.preventDefault();
    setMenuOpen(false);
    onNavigate(id);
    if (window.location.hash !== `#${id}`) {
      window.history.replaceState(null, '', `#${id}`);
    }
  };

  return (
    <>
      <div className="surface-dark hidden md:block bg-emerald-abyss text-parchment-warm/90 border-b border-brass/15 text-[11px] tracking-[0.14em] uppercase">
        <div className="max-w-[1400px] mx-auto px-5 sm:px-8 lg:px-12 h-9 flex items-center justify-between">
          <div className="flex items-center gap-4">
            <span className="font-mono text-brass-pale">JP LAW CHAMBER</span>
            <span className="text-brass/40" aria-hidden="true">|</span>
            <span className="flex items-center gap-1.5 normal-case tracking-wide text-xs">
              <MapPin size={13} weight="fill" className="text-brass" aria-hidden="true" />
              {CHAMBER.locationShort}
            </span>
          </div>
          <div className="flex items-center gap-5 normal-case tracking-wide text-xs">
            <a
              href={CHAMBER.whatsappDefaultUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1.5 hover:text-brass-pale transition-colors"
            >
              <WhatsappLogo size={14} weight="fill" className="text-brass" aria-hidden="true" />
              WhatsApp
            </a>
            <a
              href={CHAMBER.phoneHref}
              className="inline-flex items-center gap-1.5 font-mono text-[11px] text-brass-pale hover:text-white transition-colors"
            >
              <Phone size={13} weight="fill" aria-hidden="true" />
              {CHAMBER.phoneDisplay}
            </a>
          </div>
        </div>
      </div>

      <header
        className={`sticky top-0 z-50 transition-[padding] duration-500 ease-chamber ${
          scrolled ? 'px-2.5 sm:px-6 pt-2 sm:pt-3 pb-1.5 sm:pb-2' : 'bg-parchment/95 backdrop-blur-md border-b border-parchment-border/80'
        }`}
      >
        <div
          className={`mx-auto transition-[max-width,border-radius,background-color,box-shadow,padding] duration-500 ease-chamber flex items-center justify-between gap-2 ${
            scrolled
              ? 'max-w-6xl rounded-full bg-parchment/92 backdrop-blur-xl border border-parchment-border/90 shadow-[0_14px_38px_-20px_rgba(11,41,35,0.28)] px-3 sm:px-5 py-2'
              : 'max-w-[1400px] px-4 sm:px-8 lg:px-12 py-2.5 sm:py-3.5'
          }`}
        >
          <a
            href="#home"
            onClick={(e) => handleAnchorClick(e, 'home')}
            className="flex items-center gap-2.5 sm:gap-3 text-left group min-w-0 shrink"
          >
            <ChamberCrest size={scrolled ? 34 : 38} />
            <div className="leading-tight min-w-0">
              <div className="font-sans font-bold tracking-[0.1em] sm:tracking-[0.12em] text-emerald-deep text-xs sm:text-[13px] uppercase truncate">
                JP Law Chamber
              </div>
              <div className="text-[11px] tracking-[0.06em] sm:tracking-[0.1em] uppercase text-ink-muted font-medium mt-0.5 truncate">
                Advocate G. John Prasad
              </div>
            </div>
          </a>

          <nav aria-label="Primary Navigation" className="hidden lg:flex items-center gap-1">
            {NAV_LINKS.map((item) => {
              const active = activeId === item.id;
              return (
                <a
                  key={item.id}
                  href={`#${item.id}`}
                  aria-current={active ? 'location' : undefined}
                  onClick={(e) => handleAnchorClick(e, item.id)}
                  className={`px-3.5 py-2 text-[13px] font-medium rounded-full transition-colors whitespace-nowrap min-h-[40px] inline-flex items-center ${
                    active
                      ? 'bg-emerald-deep/8 text-emerald-deep font-semibold'
                      : 'text-ink-secondary hover:text-emerald-deep hover:bg-emerald-deep/5'
                  }`}
                >
                  {item.label}
                </a>
              );
            })}
          </nav>

          <div className="hidden lg:flex items-center gap-2.5 shrink-0">
            <PillButton variant="emerald" onClick={() => onNavigate('contact')}>
              Contact chamber
            </PillButton>
          </div>

          <button
            ref={hamburgerRef}
            type="button"
            aria-label={menuOpen ? 'Close navigation menu' : 'Open navigation menu'}
            aria-expanded={menuOpen}
            aria-controls="mobile-nav-drawer"
            onClick={() => setMenuOpen((prev) => !prev)}
            className="lg:hidden relative w-11 h-11 shrink-0 rounded-full border border-parchment-border bg-surface flex items-center justify-center cursor-pointer z-[70]"
          >
            <span
              className={`absolute w-5 h-[1.5px] bg-emerald-deep transition-transform duration-500 ease-chamber ${
                menuOpen ? 'rotate-45 translate-y-0' : '-translate-y-1.5'
              }`}
            />
            <span
              className={`absolute w-5 h-[1.5px] bg-emerald-deep transition-[transform,opacity] duration-300 ease-chamber ${
                menuOpen ? 'opacity-0 scale-x-0' : 'opacity-100'
              }`}
            />
            <span
              className={`absolute w-5 h-[1.5px] bg-emerald-deep transition-transform duration-500 ease-chamber ${
                menuOpen ? '-rotate-45 translate-y-0' : 'translate-y-1.5'
              }`}
            />
          </button>
        </div>
      </header>

      <div
        id="mobile-nav-drawer"
        ref={drawerRef}
        role="dialog"
        aria-modal={menuOpen || undefined}
        aria-label="Mobile Navigation"
        aria-hidden={!menuOpen}
        inert={!menuOpen}
        className={`surface-dark fixed inset-0 z-[60] lg:hidden transition-opacity duration-500 ease-chamber ${
          menuOpen
            ? 'opacity-100 visible pointer-events-auto'
            : 'opacity-0 invisible pointer-events-none'
        }`}
      >
        <div
          className="absolute inset-0 bg-emerald-deep/97 backdrop-blur-2xl"
          onClick={() => {
            setMenuOpen(false);
            hamburgerRef.current?.focus();
          }}
        />
        <div className="relative h-[100dvh] flex flex-col justify-between px-5 sm:px-6 pt-24 pb-[calc(2rem+env(safe-area-inset-bottom))] text-parchment overflow-y-auto">
          <nav className="flex flex-col gap-2" aria-label="Mobile Sections">
            {[...NAV_LINKS, { label: 'Contact', id: 'contact' }].map((item, idx) => (
              <a
                key={item.id}
                href={`#${item.id}`}
                onClick={(e) => handleAnchorClick(e, item.id)}
                style={{ transitionDelay: menuOpen ? `${60 + idx * 45}ms` : '0ms' }}
                className={`font-serif text-3xl sm:text-4xl py-2.5 border-b border-brass/15 flex items-baseline justify-between transition-[transform,opacity] duration-500 ease-chamber ${
                  menuOpen ? 'translate-y-0 opacity-100' : 'translate-y-5 opacity-0'
                }`}
              >
                <span>{item.label}</span>
                <span className="font-mono text-xs text-brass-pale">0{idx + 1}</span>
              </a>
            ))}
          </nav>

          <div
            style={{ transitionDelay: menuOpen ? '360ms' : '0ms' }}
            className={`pt-8 space-y-4 transition-[transform,opacity] duration-500 ease-chamber ${
              menuOpen ? 'translate-y-0 opacity-100' : 'translate-y-5 opacity-0'
            }`}
          >
            <div className="grid grid-cols-2 gap-3">
              <a
                href={CHAMBER.whatsappDefaultUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center justify-center gap-2 rounded-full bg-brass text-emerald-deep font-semibold py-3 text-sm min-h-[44px]"
              >
                <WhatsappLogo size={18} weight="fill" aria-hidden="true" />
                WhatsApp
              </a>
              <a
                href={CHAMBER.phoneHref}
                className="flex items-center justify-center gap-2 rounded-full border border-brass/50 text-parchment font-medium py-3 text-sm min-h-[44px]"
              >
                <Phone size={18} weight="fill" className="text-brass" aria-hidden="true" />
                Call Now
              </a>
            </div>
            <div className="flex items-center justify-between text-xs text-mint-muted pt-2">
              <a
                href={CHAMBER.instagramUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 text-brass-pale min-h-[44px]"
              >
                <InstagramLogo size={16} weight="fill" aria-hidden="true" />
                {CHAMBER.instagramHandle}
              </a>
              <a
                href={CHAMBER.googleDirectionsUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 min-h-[44px]"
              >
                <MapPin size={14} weight="fill" className="text-brass" aria-hidden="true" />
                Directions
              </a>
            </div>
          </div>
        </div>
      </div>
    </>
  );
}
