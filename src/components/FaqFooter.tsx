import { useEffect, useRef, useState } from 'react';
import {
  ArrowUp,
  InstagramLogo,
  MapPin,
  Minus,
  Phone,
  Plus,
  WhatsappLogo,
  X,
} from '@phosphor-icons/react';
import { CHAMBER, FAQS } from '../data/chamberData';
import { ChamberCrest } from './ChamberBrand';

const FOOTER_NAV = [
  { label: 'About', id: 'about' },
  { label: 'Practice Docket', id: 'services' },
  { label: 'Consultation Path', id: 'approach' },
  { label: 'Gallery', id: 'gallery' },
  { label: 'Location & Listing', id: 'reviews' },
  { label: 'Contact', id: 'contact' },
];

export function FaqSection() {
  const [openIdx, setOpenIdx] = useState<number | null>(0);

  return (
    <section
      id="faq"
      className="scroll-mt-24 py-20 sm:py-28 bg-parchment-warm/55 border-t border-parchment-border"
    >
      <div className="max-w-5xl mx-auto px-5 sm:px-8">
        <div className="flex items-center gap-3 mb-8">
          <span className="font-mono text-xs font-medium text-brass-deep">07</span>
          <span className="w-10 h-px bg-brass-border" aria-hidden="true" />
          <span className="text-[11px] font-medium uppercase tracking-[0.2em] text-ink-muted">
            Common Questions
          </span>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10">
          <div className="lg:col-span-5 space-y-3">
            <h2 className="font-serif text-[clamp(2.1rem,3.6vw,2.85rem)] leading-[1.08] text-emerald-deep text-balance">
              Questions before{' '}
              <em className="italic text-brass-deep font-normal">you reach out?</em>
            </h2>
            <p className="text-sm text-ink-muted leading-relaxed">
              Helpful notes about consultations, out-of-station enquiries, and how WhatsApp
              drafts work.
            </p>
          </div>

          <div className="lg:col-span-7 border-t border-parchment-border">
            {FAQS.map((faq, idx) => {
              const isOpen = openIdx === idx;
              const triggerId = `faq-trigger-${idx}`;
              const panelId = `faq-panel-${idx}`;
              return (
                <div key={faq.question} className="border-b border-parchment-border">
                  <button
                    id={triggerId}
                    type="button"
                    aria-expanded={isOpen}
                    aria-controls={panelId}
                    onClick={() => setOpenIdx(isOpen ? null : idx)}
                    className="w-full py-5 flex items-center justify-between gap-4 text-left cursor-pointer group min-h-[56px]"
                  >
                    <span className="font-serif text-base sm:text-xl text-emerald-deep group-hover:text-brass-deep transition-colors">
                      {faq.question}
                    </span>
                    <span className="w-9 h-9 rounded-full border border-parchment-border bg-surface flex items-center justify-center text-emerald-deep shrink-0">
                      {isOpen ? (
                        <Minus size={14} weight="bold" aria-hidden="true" />
                      ) : (
                        <Plus size={14} weight="bold" aria-hidden="true" />
                      )}
                    </span>
                  </button>
                  <div
                    id={panelId}
                    role="region"
                    aria-labelledby={triggerId}
                    aria-hidden={!isOpen}
                    inert={!isOpen}
                    className={`grid transition-[grid-template-rows,opacity,padding] duration-400 ease-chamber ${
                      isOpen ? 'grid-rows-[1fr] pb-5 opacity-100' : 'grid-rows-[0fr] opacity-0'
                    }`}
                  >
                    <div className="overflow-hidden">
                      <p className="text-sm text-ink-secondary leading-relaxed pr-2 sm:pr-6">
                        {faq.answer}
                      </p>
                    </div>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}

export function Footer({ onNavigate }: { onNavigate: (id: string) => void }) {
  const [noticeOpen, setNoticeOpen] = useState(false);
  const closeRef = useRef<HTMLButtonElement | null>(null);
  const triggerRef = useRef<HTMLButtonElement | null>(null);

  useEffect(() => {
    if (!noticeOpen) return;
    closeRef.current?.focus();
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        setNoticeOpen(false);
        triggerRef.current?.focus();
      }
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [noticeOpen]);

  const scrollToTop = () => {
    const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    window.scrollTo({ top: 0, behavior: reduced ? 'auto' : 'smooth' });
  };

  return (
    <footer className="surface-dark bg-emerald-deep text-parchment border-t border-brass/25 pb-28 md:pb-0">
      <div className="max-w-[1400px] mx-auto px-5 sm:px-8 lg:px-12 py-14 sm:py-18">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-12 gap-10 pb-12 border-b border-brass/20">
          <div className="lg:col-span-5 space-y-5">
            <div className="flex items-center gap-3.5">
              <ChamberCrest size={48} dark={false} />
              <div>
                <div className="font-sans font-bold tracking-[0.14em] text-sm uppercase">
                  {CHAMBER.name}
                </div>
                <div className="text-[11px] tracking-[0.12em] uppercase text-brass-pale mt-0.5">
                  {CHAMBER.advocate} · {CHAMBER.credential}
                </div>
              </div>
            </div>
            <p className="text-sm text-mint-soft leading-relaxed max-w-sm">
              General legal information and enquiry details for JP Law Chamber, Pendurthi,
              Visakhapatnam, Andhra Pradesh.
            </p>
            <div className="flex items-center gap-2.5">
              <a
                href={CHAMBER.whatsappDefaultUrl}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="WhatsApp JP Law Chamber"
                className="w-11 h-11 rounded-full border border-brass/35 bg-emerald-rich/65 flex items-center justify-center text-brass-pale hover:bg-brass hover:text-emerald-deep transition-colors"
              >
                <WhatsappLogo size={18} weight="fill" aria-hidden="true" />
              </a>
              <a
                href={CHAMBER.instagramUrl}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Instagram profile"
                className="w-11 h-11 rounded-full border border-brass/35 bg-emerald-rich/65 flex items-center justify-center text-brass-pale hover:bg-brass hover:text-emerald-deep transition-colors"
              >
                <InstagramLogo size={18} weight="fill" aria-hidden="true" />
              </a>
              <a
                href={CHAMBER.phoneHref}
                aria-label={`Call ${CHAMBER.phoneDisplay}`}
                className="w-11 h-11 rounded-full border border-brass/35 bg-emerald-rich/65 flex items-center justify-center text-brass-pale hover:bg-brass hover:text-emerald-deep transition-colors"
              >
                <Phone size={17} weight="fill" aria-hidden="true" />
              </a>
              <a
                href={CHAMBER.googleDirectionsUrl}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Google Maps directions"
                className="w-11 h-11 rounded-full border border-brass/35 bg-emerald-rich/65 flex items-center justify-center text-brass-pale hover:bg-brass hover:text-emerald-deep transition-colors"
              >
                <MapPin size={17} weight="fill" aria-hidden="true" />
              </a>
            </div>
          </div>

          <div className="lg:col-span-3 space-y-4">
            <div className="text-[11px] font-mono uppercase tracking-[0.2em] text-brass-pale">
              Explore
            </div>
            <ul className="space-y-1 text-sm text-mint-soft">
              {FOOTER_NAV.map((item) => (
                <li key={item.id}>
                  <a
                    href={`#${item.id}`}
                    onClick={(e) => {
                      e.preventDefault();
                      onNavigate(item.id);
                    }}
                    className="hover:text-brass-pale transition-colors inline-flex items-center min-h-[44px]"
                  >
                    {item.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          <div className="lg:col-span-4 space-y-3.5">
            <div className="text-[11px] font-mono uppercase tracking-[0.2em] text-brass-pale">
              Contact
            </div>
            <p className="text-sm text-mint-soft leading-relaxed">{CHAMBER.address}.</p>
            <div className="space-y-1.5 text-sm">
              <a
                href={CHAMBER.phoneHref}
                className="block font-mono text-brass-pale hover:text-white transition-colors"
              >
                {CHAMBER.phoneDisplay}
              </a>
              <a
                href={CHAMBER.googleMapsUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center min-h-[44px] text-mint-soft hover:text-brass-pale transition-colors"
              >
                Google listing ↗
              </a>
            </div>
            <p className="font-serif italic text-lg text-brass-pale pt-1">
              “Understanding the matter comes first.”
            </p>
          </div>
        </div>

        <div className="pt-8 flex flex-col gap-5 lg:flex-row lg:items-center lg:justify-between">
          <div className="space-y-2.5 max-w-3xl">
            <div className="text-xs text-parchment-warm leading-relaxed">
              <a
                href={CHAMBER.siteUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="font-medium text-parchment hover:text-brass-pale underline underline-offset-4 transition-colors"
              >
                © 2026 JP Law Chamber
              </a>
              <span className="mx-2 text-brass/50" aria-hidden="true">·</span>
              <span>
                General information only — not legal advice and does not establish an
                advocate-client relationship.
              </span>
            </div>
            <div className="flex flex-wrap items-center gap-x-4 gap-y-1 text-xs text-mint-dim">
              <button
                ref={triggerRef}
                type="button"
                onClick={() => setNoticeOpen(true)}
                className="underline underline-offset-4 hover:text-brass-pale transition-colors cursor-pointer min-h-[44px] inline-flex items-center"
              >
                Bar Council Rule 36 Notice &amp; Legal Disclaimer
              </button>
              <span className="text-brass/40" aria-hidden="true">·</span>
              <a
                href={CHAMBER.licenseUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="underline underline-offset-4 hover:text-brass-pale transition-colors min-h-[44px] inline-flex items-center"
              >
                MIT License
              </a>
            </div>
          </div>

          <button
            type="button"
            onClick={scrollToTop}
            aria-label="Back to top"
            className="inline-flex items-center gap-1.5 rounded-full border border-brass/40 px-4 py-2 text-[11px] font-mono uppercase tracking-[0.16em] text-brass-pale hover:bg-brass hover:text-emerald-deep transition-colors cursor-pointer shrink-0 w-fit min-h-[44px]"
          >
            Back to top
            <ArrowUp size={13} weight="bold" aria-hidden="true" />
          </button>
        </div>

        {/* Seal-like Maker Signature */}
        <div className="mt-8 pt-6 border-t border-brass/15 flex justify-center">
          <div className="inline-flex items-center gap-3 rounded-full border border-brass/35 bg-emerald-abyss/75 px-4 py-2 shadow-[inset_0_1px_0_rgba(234,208,160,0.12)]">
            <svg
              width="34"
              height="34"
              viewBox="0 0 40 40"
              fill="none"
              xmlns="http://www.w3.org/2000/svg"
              aria-hidden="true"
              className="shrink-0"
            >
              <circle cx="20" cy="20" r="18" stroke="#C99E5C" strokeWidth="1" strokeDasharray="2.5 2.5" />
              <circle cx="20" cy="20" r="14.5" stroke="#EAD0A0" strokeWidth="1.1" fill="#241A12" />
              <circle cx="20" cy="20" r="11.5" stroke="#C99E5C" strokeWidth="0.6" strokeOpacity="0.65" />
              <text
                x="20"
                y="23.5"
                textAnchor="middle"
                fill="#EAD0A0"
                fontFamily="Georgia, serif"
                fontSize="10"
                fontWeight="600"
                letterSpacing="0.5"
              >
                GZ
              </text>
            </svg>
            <div className="text-left leading-tight pr-1">
              <div className="text-[11px] font-mono uppercase tracking-[0.16em] text-mint-dim">
                Designed and developed by
              </div>
              <div className="font-serif text-[15px] tracking-[0.04em] text-brass-pale font-medium mt-0.5">
                GenZLabs
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Accessible Non-Blocking BCI Rule 36 Notice Modal */}
      {noticeOpen && (
        <div
          role="dialog"
          aria-modal="true"
          aria-labelledby="bci-notice-title"
          className="fixed inset-0 z-[80] bg-emerald-abyss/90 backdrop-blur-md flex items-center justify-center p-4"
          onClick={() => {
            setNoticeOpen(false);
            triggerRef.current?.focus();
          }}
        >
          <div
            className="bezel-dark max-w-lg w-full max-h-[90dvh] flex flex-col"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="bezel-dark-core bg-emerald-deep p-5 sm:p-7 space-y-4 overflow-y-auto">
              <div className="flex items-start justify-between gap-4">
                <div>
                  <div className="text-[11px] font-mono uppercase tracking-[0.16em] text-brass-pale">
                    Legal Disclaimer
                  </div>
                  <h3 id="bci-notice-title" className="font-serif text-2xl text-parchment mt-1">
                    Bar Council of India Rule 36 Notice
                  </h3>
                </div>
                <button
                  ref={closeRef}
                  type="button"
                  onClick={() => {
                    setNoticeOpen(false);
                    triggerRef.current?.focus();
                  }}
                  aria-label="Close legal disclaimer"
                  className="w-11 h-11 rounded-full border border-brass/40 flex items-center justify-center text-parchment hover:bg-brass hover:text-emerald-deep transition-colors cursor-pointer shrink-0"
                >
                  <X size={18} weight="bold" aria-hidden="true" />
                </button>
              </div>
              <div className="space-y-3 text-sm text-mint-soft leading-relaxed">
                <p>
                  This website is meant solely for providing general informational particulars
                  about JP Law Chamber and Advocate G. John Prasad at the visitor&apos;s own
                  request. There has been no solicitation, advertisement, inducement, or
                  persuasion of any kind to solicit legal work through this website.
                </p>
                <p>
                  Content on this website is not legal advice and does not create an
                  advocate-client relationship. Do not transmit confidential or sensitive case
                  documents via a public form or messaging app before formal engagement.
                </p>
                <p className="text-xs text-mint-dim">
                  Note: Specific enrolment details and final review of public review excerpts
                  should be approved by Advocate G. John Prasad prior to public launch.
                </p>
              </div>
            </div>
          </div>
        </div>
      )}
    </footer>
  );
}
