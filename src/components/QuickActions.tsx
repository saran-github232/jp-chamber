import { useEffect, useState } from 'react';
import {
  ChatText,
  MapPin,
  Phone,
  WhatsappLogo,
} from '@phosphor-icons/react';
import { CHAMBER } from '../data/chamberData';

export function QuickActions() {
  const [pastHero, setPastHero] = useState(false);

  useEffect(() => {
    const onScroll = () => {
      setPastHero(window.scrollY > window.innerHeight * 0.72);
    };
    window.addEventListener('scroll', onScroll, { passive: true });
    onScroll();
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  return (
    <>
      <div
        aria-hidden={!pastHero}
        className={`hidden md:flex fixed right-4 bottom-6 z-40 flex-col gap-2.5 transition-[transform,opacity] duration-500 ease-chamber ${
          pastHero
            ? 'opacity-100 translate-y-0 pointer-events-auto'
            : 'opacity-0 translate-y-4 pointer-events-none'
        }`}
      >
        <a
          href={CHAMBER.phoneHref}
          aria-label={`Call ${CHAMBER.phoneDisplay}`}
          title={`Call ${CHAMBER.phoneDisplay}`}
          tabIndex={pastHero ? 0 : -1}
          className="w-11 h-11 rounded-full bg-emerald-deep/94 backdrop-blur-md border border-brass/45 text-brass-pale flex items-center justify-center shadow-[0_8px_24px_-8px_rgba(36,26,18,0.52)] hover:bg-brass hover:text-emerald-deep transition-[background-color,color] duration-300"
        >
          <Phone size={18} weight="fill" aria-hidden="true" />
        </a>
        <a
          href={CHAMBER.whatsappDefaultUrl}
          target="_blank"
          rel="noopener noreferrer"
          aria-label="Message JP Law Chamber on WhatsApp"
          title="Message JP Law Chamber on WhatsApp"
          tabIndex={pastHero ? 0 : -1}
          className="w-12 h-12 rounded-full bg-whatsapp border border-brass-pale/55 text-emerald-deep flex items-center justify-center shadow-[0_10px_28px_-8px_rgba(36,26,18,0.55)] hover:scale-105 hover:bg-whatsapp-hover transition-[transform,background-color] duration-300"
        >
          <WhatsappLogo size={22} weight="fill" aria-hidden="true" />
        </a>
      </div>

      <nav
        aria-label="Quick Contact Actions"
        className="surface-dark md:hidden fixed bottom-0 inset-x-0 z-40 bg-emerald-deep/96 backdrop-blur-xl border-t border-brass/25 px-2 sm:px-3 pt-2 pb-[calc(0.5rem+env(safe-area-inset-bottom))] grid grid-cols-4 gap-1 sm:gap-1.5"
      >
        <a
          href={CHAMBER.phoneHref}
          className="flex flex-col items-center justify-center gap-0.5 rounded-xl min-h-[44px] py-1.5 text-[11px] font-medium text-parchment active:bg-emerald-rich"
        >
          <Phone size={18} weight="fill" className="text-brass-pale" aria-hidden="true" />
          Call
        </a>
        <a
          href={CHAMBER.whatsappDefaultUrl}
          target="_blank"
          rel="noopener noreferrer"
          className="flex flex-col items-center justify-center gap-0.5 rounded-xl min-h-[44px] py-1.5 text-[11px] font-semibold bg-brass text-emerald-deep"
        >
          <WhatsappLogo size={18} weight="fill" aria-hidden="true" />
          WhatsApp
        </a>
        <a
          href="#contact"
          className="flex flex-col items-center justify-center gap-0.5 rounded-xl min-h-[44px] py-1.5 text-[11px] font-medium text-parchment active:bg-emerald-rich"
        >
          <ChatText size={18} weight="fill" className="text-brass-pale" aria-hidden="true" />
          Enquire
        </a>
        <a
          href={CHAMBER.googleDirectionsUrl}
          target="_blank"
          rel="noopener noreferrer"
          className="flex flex-col items-center justify-center gap-0.5 rounded-xl min-h-[44px] py-1.5 text-[11px] font-medium text-parchment active:bg-emerald-rich"
        >
          <MapPin size={18} weight="fill" className="text-brass-pale" aria-hidden="true" />
          Directions
        </a>
      </nav>
    </>
  );
}
