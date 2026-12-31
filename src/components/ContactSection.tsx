import { type FormEvent, useEffect, useMemo, useRef, useState } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { useGSAP } from '@gsap/react';
import {
  Check,
  Clock,
  Copy,
  InstagramLogo,
  MapPin,
  Phone,
  WhatsappLogo,
  X,
} from '@phosphor-icons/react';
import {
  CHAMBER,
  CONSULTATION_MODES,
  PRACTICE_AREAS,
  buildWhatsAppUrl,
} from '../data/chamberData';
import { PillButton } from './ChamberBrand';

gsap.registerPlugin(ScrollTrigger, useGSAP);

const DRAFT_STORAGE_KEY = 'jp-law-enquiry-draft-v1';
const MAX_DESC_LENGTH = 800;
const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;

interface DraftState {
  fullName: string;
  mobile: string;
  email: string;
  service: string;
  consultationMode: string;
  preferredDate: string;
  preferredTime: string;
  description: string;
}

const EMPTY_DRAFT: DraftState = {
  fullName: '',
  mobile: '',
  email: '',
  service: '',
  consultationMode: CONSULTATION_MODES[0],
  preferredDate: '',
  preferredTime: '',
  description: '',
};

const CONSULTATION_STEPS = [
  { num: '1', label: 'Share enquiry', text: 'Prepare a short WhatsApp draft with your topic.' },
  { num: '2', label: 'Confirm timing', text: 'The office confirms slot & mode (in-person, phone, or online).' },
  { num: '3', label: 'Initial discussion', text: 'Bring relevant dates or basic questions — no obligation.' },
];

function getTodayLocalIso(): string {
  const d = new Date();
  const y = d.getFullYear();
  const m = String(d.getMonth() + 1).padStart(2, '0');
  const day = String(d.getDate()).padStart(2, '0');
  return `${y}-${m}-${day}`;
}

function getScrollBehavior(): ScrollBehavior {
  return window.matchMedia('(prefers-reduced-motion: reduce)').matches ? 'auto' : 'smooth';
}

interface ContactSectionProps {
  selectedService: string;
  selectedNonce: number;
}

export function ContactSection({ selectedService, selectedNonce }: ContactSectionProps) {
  const sectionRef = useRef<HTMLElement | null>(null);
  const fullNameRef = useRef<HTMLInputElement | null>(null);
  const draftBoxRef = useRef<HTMLDivElement | null>(null);

  const [form, setForm] = useState<DraftState>(() => {
    try {
      const saved = sessionStorage.getItem(DRAFT_STORAGE_KEY);
      if (saved) {
        const parsed: unknown = JSON.parse(saved);
        if (parsed && typeof parsed === 'object' && !Array.isArray(parsed)) {
          const rec = parsed as Record<string, unknown>;
          const str = (key: keyof DraftState, max = 200): string =>
            typeof rec[key] === 'string' ? rec[key].slice(0, max) : EMPTY_DRAFT[key];
          const modeRaw = str('consultationMode', 60);
          const mode = (CONSULTATION_MODES as readonly string[]).includes(modeRaw)
            ? modeRaw
            : CONSULTATION_MODES[0];
          return {
            fullName: str('fullName', 120),
            mobile: str('mobile', 25),
            email: str('email', 160),
            service: str('service', 120),
            consultationMode: mode,
            preferredDate: str('preferredDate', 12),
            preferredTime: str('preferredTime', 20),
            description: str('description', MAX_DESC_LENGTH),
          };
        }
      }
    } catch {
      // sessionStorage unavailable or malformed
    }
    return EMPTY_DRAFT;
  });
  const [acknowledged, setAcknowledged] = useState(false);
  const [errors, setErrors] = useState<Partial<Record<string, string>>>({});
  const [draftMessage, setDraftMessage] = useState<string | null>(null);
  const [copiedField, setCopiedField] = useState<string | null>(null);
  const [copyError, setCopyError] = useState<string | null>(null);
  const [liveMsg, setLiveMsg] = useState('');
  const [preselectedChip, setPreselectedChip] = useState('');

  const todayIso = useMemo(() => getTodayLocalIso(), []);

  useEffect(() => {
    try {
      sessionStorage.setItem(DRAFT_STORAGE_KEY, JSON.stringify(form));
    } catch {
      // Ignore quota/privacy-mode errors
    }
  }, [form]);

  useEffect(() => {
    if (selectedService && selectedNonce > 0) {
      setForm((prev) => ({ ...prev, service: selectedService }));
      setPreselectedChip(selectedService);
      setErrors((prev) => ({ ...prev, service: undefined }));
      setLiveMsg(`Pre-selected legal service: ${selectedService}`);
      window.setTimeout(() => {
        fullNameRef.current?.focus({ preventScroll: true });
      }, 450);
    }
  }, [selectedService, selectedNonce]);

  useGSAP(
    () => {
      const mm = gsap.matchMedia();
      mm.add('(prefers-reduced-motion: no-preference)', () => {
        gsap.from('.contact-reveal', {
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

  const updateField = <K extends keyof DraftState>(key: K, value: DraftState[K]) => {
    setForm((prev) => ({ ...prev, [key]: value }));
    setErrors((prev) => (prev[key] ? { ...prev, [key]: undefined } : prev));
  };

  const handleCopy = async (field: string, label: string, text: string) => {
    setCopyError(null);
    try {
      await navigator.clipboard.writeText(text);
      setCopiedField(field);
      setLiveMsg(`${label} copied to clipboard.`);
      window.setTimeout(() => setCopiedField(null), 2400);
    } catch {
      setCopyError(
        `Could not copy ${label.toLowerCase()} automatically. Please select and copy it manually.`
      );
      setLiveMsg(`Could not copy ${label.toLowerCase()}. Please copy it manually.`);
    }
  };

  const handleReset = () => {
    setForm(EMPTY_DRAFT);
    setAcknowledged(false);
    setErrors({});
    setDraftMessage(null);
    setPreselectedChip('');
    try {
      sessionStorage.removeItem(DRAFT_STORAGE_KEY);
    } catch {
      // Ignore
    }
    setLiveMsg('Enquiry form cleared.');
  };

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();

    const nextErrors: Partial<Record<string, string>> = {};
    const cleanName = form.fullName.trim();
    const cleanMobile = form.mobile.trim();
    const digitsOnly = cleanMobile.replace(/\D/g, '');
    const cleanEmail = form.email.trim();
    const cleanDesc = form.description.trim();

    if (!cleanName) nextErrors.fullName = 'Enter your full name.';
    if (!digitsOnly) {
      nextErrors.mobile = 'Enter a 10-digit mobile number.';
    } else if (digitsOnly.length < 10 || digitsOnly.length > 13 || /^(\d)\1+$/.test(digitsOnly)) {
      nextErrors.mobile = 'Enter a valid 10-digit mobile number (or include +91).';
    }
    if (cleanEmail && !EMAIL_RE.test(cleanEmail)) {
      nextErrors.email =
        'Enter a valid email address (for example, name@example.com), or leave it blank.';
    }
    if (!form.service) nextErrors.service = 'Choose a legal service from the list.';
    if (form.preferredDate && form.preferredDate < todayIso) {
      nextErrors.preferredDate = 'Choose today or a future date.';
    }
    if (!cleanDesc) {
      nextErrors.description = 'Add a short general summary of your enquiry.';
    } else if (cleanDesc.length > MAX_DESC_LENGTH) {
      nextErrors.description = `Keep your summary under ${MAX_DESC_LENGTH} characters so WhatsApp can open it cleanly.`;
    }
    if (!acknowledged) {
      nextErrors.acknowledged = 'Confirm the acknowledgement box before continuing to WhatsApp.';
    }

    setErrors(nextErrors);

    const firstKey = Object.keys(nextErrors)[0];
    if (firstKey) {
      setLiveMsg(
        `Please fix ${Object.keys(nextErrors).length} highlighted field(s) before continuing.`
      );
      document.getElementById(firstKey)?.focus();
      return;
    }

    const lines = [
      'Hello JP Law Chamber, I would like to make a general enquiry.',
      '',
      `Name: ${cleanName}`,
      `Mobile: ${cleanMobile}`,
      cleanEmail ? `Email: ${cleanEmail}` : null,
      `Legal Service: ${form.service}`,
      form.consultationMode ? `Preferred Mode: ${form.consultationMode}` : null,
      form.preferredDate ? `Preferred Date: ${form.preferredDate}` : null,
      form.preferredTime ? `Preferred Time: ${form.preferredTime}` : null,
      `Enquiry: ${cleanDesc}`,
      '',
      '(Prepared via JP Law Chamber website — general enquiry only, not confidential case details.)',
    ].filter((line): line is string => line !== null);

    const message = lines.join('\n');
    const waUrl = buildWhatsAppUrl(message);
    if (!waUrl.startsWith('https://wa.me/')) {
      return;
    }
    if (waUrl.length > 3800) {
      setErrors({
        description:
          'This message is too long for a WhatsApp link. Please shorten your summary slightly.',
      });
      return;
    }

    setDraftMessage(message);
    setLiveMsg(
      'WhatsApp draft ready below. If WhatsApp did not open automatically, tap Open in WhatsApp or Copy draft.'
    );
    window.open(waUrl, '_blank', 'noopener,noreferrer');
    window.setTimeout(() => {
      draftBoxRef.current?.scrollIntoView({ behavior: getScrollBehavior(), block: 'nearest' });
    }, 80);
  };

  const fieldClass = (hasErr: boolean) =>
    `w-full rounded-xl bg-surface border px-4 py-3 text-base sm:text-sm text-ink transition-colors min-h-[44px] ${
      hasErr ? 'border-danger focus:border-danger' : 'border-parchment-border focus:border-emerald-deep'
    }`;

  return (
    <section ref={sectionRef} id="contact" className="scroll-mt-24 py-20 sm:py-28 bg-parchment">
      <div className="sr-only" aria-live="polite">
        {liveMsg}
      </div>

      <div className="max-w-[1400px] mx-auto px-5 sm:px-8 lg:px-12">
        <div className="contact-reveal flex items-center gap-3 mb-8">
          <span className="font-mono text-xs font-medium text-brass-deep">06</span>
          <span className="w-10 h-px bg-brass-border" aria-hidden="true" />
          <span className="text-[11px] font-medium uppercase tracking-[0.2em] text-ink-muted">
            Contact &amp; Enquiries
          </span>
        </div>

        {/* Concise Consultation Process Strip (Onboarding Clarity) */}
        <div className="contact-reveal grid grid-cols-1 md:grid-cols-3 gap-4 mb-12 pb-10 border-b border-parchment-border">
          {CONSULTATION_STEPS.map((st) => (
            <div key={st.num} className="flex items-start gap-3.5">
              <span className="w-8 h-8 rounded-full bg-emerald-deep text-brass-pale font-mono text-xs font-semibold flex items-center justify-center shrink-0 mt-0.5">
                {st.num}
              </span>
              <div>
                <div className="font-serif text-lg text-emerald-deep leading-snug">{st.label}</div>
                <p className="text-xs text-ink-muted leading-relaxed mt-0.5">{st.text}</p>
              </div>
            </div>
          ))}
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-start">
          <div className="lg:col-span-5 space-y-5">
            <div className="contact-reveal space-y-3 mb-6">
              <div className="inline-flex items-center rounded-full bg-parchment-warm border border-parchment-border px-3.5 py-1 text-[11px] uppercase tracking-[0.16em] text-brass-deep font-medium">
                Start a conversation
              </div>
              <h2 className="font-serif text-[clamp(2.2rem,3.8vw,3.15rem)] leading-[1.08] tracking-[-0.02em] text-emerald-deep text-balance">
                Tell us what brings{' '}
                <em className="italic text-brass-deep font-normal">you here.</em>
              </h2>
              <p className="text-sm sm:text-base text-ink-secondary leading-relaxed">
                After checking your details, this form opens WhatsApp with a draft message for
                you to review and send. No submissions are stored on a server.
              </p>
            </div>

            {copyError && (
              <div
                role="alert"
                className="rounded-xl bg-danger-bg border border-danger/25 px-4 py-3 text-xs font-medium text-danger"
              >
                {copyError}
              </div>
            )}

            <div className="contact-reveal bezel-light">
              <div className="bezel-light-core p-5 space-y-2.5">
                <div className="flex items-center justify-between gap-2">
                  <div className="flex items-center gap-2 text-[11px] font-mono uppercase tracking-[0.16em] text-brass-deep">
                    <MapPin size={15} weight="fill" aria-hidden="true" />
                    Visit the chamber
                  </div>
                  <button
                    type="button"
                    aria-label="Copy chamber address"
                    onClick={() => handleCopy('address', 'Chamber address', CHAMBER.address)}
                    className="inline-flex items-center gap-1.5 text-xs font-medium text-ink-secondary hover:text-emerald-deep cursor-pointer min-h-[44px] px-2 -my-2 -mr-2 rounded-lg"
                  >
                    {copiedField === 'address' ? (
                      <>
                        <Check size={14} weight="bold" className="text-emerald-rich" aria-hidden="true" />
                        Copied
                      </>
                    ) : (
                      <>
                        <Copy size={14} aria-hidden="true" />
                        Copy
                      </>
                    )}
                  </button>
                </div>
                <div className="font-serif text-xl text-emerald-deep">{CHAMBER.name}</div>
                <p className="text-sm text-ink-secondary leading-relaxed">{CHAMBER.address}.</p>
                <a
                  href={CHAMBER.googleDirectionsUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1.5 text-xs font-semibold text-emerald-deep hover:text-brass-deep transition-colors min-h-[44px]"
                >
                  Open map directions ↗
                </a>
              </div>
            </div>

            <div className="contact-reveal bezel-light">
              <div className="bezel-light-core p-5 space-y-4">
                <div className="flex items-center justify-between gap-2">
                  <div className="flex items-center gap-2 text-[11px] font-mono uppercase tracking-[0.16em] text-brass-deep">
                    <Phone size={15} weight="fill" aria-hidden="true" />
                    Phone &amp; WhatsApp
                  </div>
                  <button
                    type="button"
                    aria-label="Copy phone number"
                    onClick={() => handleCopy('phone', 'Phone number', CHAMBER.phoneDisplay)}
                    className="inline-flex items-center gap-1.5 text-xs font-medium text-ink-secondary hover:text-emerald-deep cursor-pointer min-h-[44px] px-2 -my-2 -mr-2 rounded-lg"
                  >
                    {copiedField === 'phone' ? (
                      <>
                        <Check size={14} weight="bold" className="text-emerald-rich" aria-hidden="true" />
                        Copied
                      </>
                    ) : (
                      <>
                        <Copy size={14} aria-hidden="true" />
                        Copy
                      </>
                    )}
                  </button>
                </div>
                <a
                  href={CHAMBER.phoneHref}
                  className="block font-serif text-2xl sm:text-3xl text-emerald-deep hover:text-brass-deep transition-colors"
                >
                  {CHAMBER.phoneDisplay}
                </a>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
                  <a
                    href={CHAMBER.phoneHref}
                    className="flex items-center justify-center gap-2 rounded-full bg-emerald-deep text-parchment text-xs font-semibold py-2.5 px-4 hover:bg-emerald-rich transition-colors min-h-[44px]"
                  >
                    <Phone size={15} weight="fill" aria-hidden="true" />
                    Call the chamber
                  </a>
                  <a
                    href={CHAMBER.whatsappDefaultUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex items-center justify-center gap-2 rounded-full bg-brass text-emerald-deep text-xs font-semibold py-2.5 px-4 hover:bg-brass-light transition-colors min-h-[44px]"
                  >
                    <WhatsappLogo size={16} weight="fill" aria-hidden="true" />
                    Direct WhatsApp
                  </a>
                </div>
                <a
                  href={CHAMBER.instagramUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center justify-between gap-2 rounded-xl bg-parchment border border-parchment-border px-4 py-2.5 text-xs hover:border-brass-border transition-colors min-h-[44px]"
                >
                  <span className="inline-flex items-center gap-2 font-medium text-emerald-deep min-w-0 truncate">
                    <InstagramLogo size={17} weight="fill" className="text-brass-deep" aria-hidden="true" />
                    Instagram: {CHAMBER.instagramHandle}
                  </span>
                  <span className="text-ink-muted">Profile ↗</span>
                </a>
              </div>
            </div>

            <div className="contact-reveal bezel-light">
              <div className="bezel-light-core p-5 space-y-1.5">
                <div className="flex items-center gap-2 text-[11px] font-mono uppercase tracking-[0.16em] text-brass-deep">
                  <Clock size={15} weight="fill" aria-hidden="true" />
                  Consultation Hours
                </div>
                <div className="font-serif text-lg text-emerald-deep">
                  Please confirm before visiting
                </div>
                <p className="text-xs text-ink-muted leading-relaxed">{CHAMBER.hoursNote}</p>
              </div>
            </div>
          </div>

          <div className="lg:col-span-7 contact-reveal bezel-light">
            <div className="bezel-light-core p-6 sm:p-9 space-y-6">
              <div className="border-b border-parchment-divider pb-5 space-y-1.5">
                <div className="text-[11px] font-mono uppercase tracking-[0.16em] text-brass-deep">
                  {CHAMBER.name} · {CHAMBER.locationShort}
                </div>
                <h3 className="font-serif text-2xl sm:text-3xl text-emerald-deep">
                  What matter is your enquiry about?
                </h3>
                <p className="text-xs text-ink-muted leading-relaxed">
                  Fields marked * are required. Your draft stays only in this browser tab until
                  you open WhatsApp and tap Send. Do not include confidential case documents.
                </p>
              </div>

              {preselectedChip && (
                <div className="flex items-center justify-between gap-2 rounded-xl bg-parchment-warm border border-brass/60 px-4 py-2.5 text-xs text-emerald-deep">
                  <span>
                    Pre-selected matter: <strong>{preselectedChip}</strong>
                  </span>
                  <button
                    type="button"
                    aria-label="Dismiss pre-selected matter notice"
                    onClick={() => setPreselectedChip('')}
                    className="w-8 h-8 rounded-full flex items-center justify-center hover:bg-emerald-deep/10 cursor-pointer"
                  >
                    <X size={14} weight="bold" aria-hidden="true" />
                  </button>
                </div>
              )}

              <form onSubmit={handleSubmit} className="space-y-5" noValidate>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div className="space-y-1.5">
                    <label
                      htmlFor="fullName"
                      className="block text-xs font-semibold text-emerald-deep"
                    >
                      Full name *
                    </label>
                    <input
                      ref={fullNameRef}
                      id="fullName"
                      type="text"
                      autoComplete="name"
                      value={form.fullName}
                      onChange={(e) => updateField('fullName', e.target.value)}
                      placeholder="Your full name"
                      aria-invalid={Boolean(errors.fullName)}
                      aria-describedby={errors.fullName ? 'fullName-error' : undefined}
                      className={fieldClass(Boolean(errors.fullName))}
                      required
                    />
                    {errors.fullName && (
                      <p id="fullName-error" className="text-xs font-medium text-danger">
                        {errors.fullName}
                      </p>
                    )}
                  </div>

                  <div className="space-y-1.5">
                    <label
                      htmlFor="mobile"
                      className="block text-xs font-semibold text-emerald-deep"
                    >
                      Mobile number *
                    </label>
                    <input
                      id="mobile"
                      type="tel"
                      inputMode="tel"
                      autoComplete="tel"
                      value={form.mobile}
                      onChange={(e) => updateField('mobile', e.target.value)}
                      placeholder="+91 98765 43210"
                      aria-invalid={Boolean(errors.mobile)}
                      aria-describedby={errors.mobile ? 'mobile-error' : undefined}
                      className={fieldClass(Boolean(errors.mobile))}
                      required
                    />
                    {errors.mobile && (
                      <p id="mobile-error" className="text-xs font-medium text-danger">
                        {errors.mobile}
                      </p>
                    )}
                  </div>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div className="space-y-1.5">
                    <label
                      htmlFor="email"
                      className="block text-xs font-semibold text-emerald-deep"
                    >
                      Email address (optional)
                    </label>
                    <input
                      id="email"
                      type="email"
                      autoComplete="email"
                      value={form.email}
                      onChange={(e) => updateField('email', e.target.value)}
                      placeholder="you@example.com"
                      aria-invalid={Boolean(errors.email)}
                      aria-describedby={errors.email ? 'email-error' : undefined}
                      className={fieldClass(Boolean(errors.email))}
                    />
                    {errors.email && (
                      <p id="email-error" className="text-xs font-medium text-danger">
                        {errors.email}
                      </p>
                    )}
                  </div>

                  <div className="space-y-1.5">
                    <label
                      htmlFor="service"
                      className="block text-xs font-semibold text-emerald-deep"
                    >
                      Legal service *
                    </label>
                    <select
                      id="service"
                      value={form.service}
                      onChange={(e) => updateField('service', e.target.value)}
                      aria-invalid={Boolean(errors.service)}
                      aria-describedby={errors.service ? 'service-error' : undefined}
                      className={fieldClass(Boolean(errors.service))}
                      required
                    >
                      <option value="">Select a service</option>
                      {PRACTICE_AREAS.map((area) => (
                        <option key={area.id} value={area.title}>
                          {area.title}
                        </option>
                      ))}
                    </select>
                    {errors.service && (
                      <p id="service-error" className="text-xs font-medium text-danger">
                        {errors.service}
                      </p>
                    )}
                  </div>
                </div>

                <fieldset className="space-y-2">
                  <legend className="text-xs font-semibold text-emerald-deep">
                    Preferred consultation mode
                  </legend>
                  <div className="flex flex-wrap gap-2">
                    {CONSULTATION_MODES.map((mode) => {
                      const active = form.consultationMode === mode;
                      return (
                        <button
                          key={mode}
                          type="button"
                          aria-pressed={active}
                          onClick={() => updateField('consultationMode', mode)}
                          className={`rounded-full border px-4 py-2 text-xs font-medium transition-colors cursor-pointer min-h-[44px] ${
                            active
                              ? 'bg-emerald-deep text-parchment border-emerald-deep'
                              : 'bg-surface text-ink-secondary border-parchment-border hover:border-brass-border'
                          }`}
                        >
                          {mode}
                        </button>
                      );
                    })}
                  </div>
                </fieldset>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div className="space-y-1.5">
                    <label
                      htmlFor="preferredDate"
                      className="block text-xs font-semibold text-emerald-deep"
                    >
                      Preferred date
                    </label>
                    <input
                      id="preferredDate"
                      type="date"
                      min={todayIso}
                      value={form.preferredDate}
                      onChange={(e) => updateField('preferredDate', e.target.value)}
                      aria-invalid={Boolean(errors.preferredDate)}
                      aria-describedby={errors.preferredDate ? 'preferredDate-error' : undefined}
                      className={fieldClass(Boolean(errors.preferredDate))}
                    />
                    {errors.preferredDate && (
                      <p id="preferredDate-error" className="text-xs font-medium text-danger">
                        {errors.preferredDate}
                      </p>
                    )}
                  </div>
                  <div className="space-y-1.5">
                    <label
                      htmlFor="preferredTime"
                      className="block text-xs font-semibold text-emerald-deep"
                    >
                      Preferred time
                    </label>
                    <select
                      id="preferredTime"
                      value={form.preferredTime}
                      onChange={(e) => updateField('preferredTime', e.target.value)}
                      className={fieldClass(false)}
                    >
                      <option value="">Choose a time</option>
                      <option value="Morning">Morning</option>
                      <option value="Afternoon">Afternoon</option>
                      <option value="Evening">Evening</option>
                    </select>
                  </div>
                </div>

                <div className="space-y-1.5">
                  <div className="flex items-center justify-between gap-2">
                    <label
                      htmlFor="description"
                      className="block text-xs font-semibold text-emerald-deep"
                    >
                      Brief description of enquiry *
                    </label>
                    <span className="font-mono text-[11px] text-ink-muted">
                      {form.description.length} / {MAX_DESC_LENGTH}
                    </span>
                  </div>
                  <textarea
                    id="description"
                    rows={4}
                    maxLength={MAX_DESC_LENGTH}
                    value={form.description}
                    onChange={(e) => updateField('description', e.target.value)}
                    placeholder="Share a brief general summary (avoid confidential case details)..."
                    aria-invalid={Boolean(errors.description)}
                    aria-describedby={errors.description ? 'description-error' : undefined}
                    className={fieldClass(Boolean(errors.description))}
                    required
                  />
                  {errors.description && (
                    <p id="description-error" className="text-xs font-medium text-danger">
                      {errors.description}
                    </p>
                  )}
                </div>

                <div className="space-y-1.5">
                  <label className="flex items-start gap-3 rounded-xl bg-parchment border border-parchment-border p-3.5 cursor-pointer">
                    <input
                      id="acknowledged"
                      type="checkbox"
                      checked={acknowledged}
                      onChange={(e) => {
                        setAcknowledged(e.target.checked);
                        setErrors((prev) =>
                          prev.acknowledged ? { ...prev, acknowledged: undefined } : prev
                        );
                      }}
                      aria-invalid={Boolean(errors.acknowledged)}
                      aria-describedby={errors.acknowledged ? 'acknowledged-error' : undefined}
                      className="mt-0.5 accent-emerald-deep w-4 h-4 shrink-0"
                    />
                    <span className="text-xs text-ink-secondary leading-relaxed">
                      I understand this is an enquiry only, WhatsApp will open with a draft, and
                      I must tap Send. This is not legal advice.
                    </span>
                  </label>
                  {errors.acknowledged && (
                    <p id="acknowledged-error" className="text-xs font-medium text-danger">
                      {errors.acknowledged}
                    </p>
                  )}
                </div>

                <div className="flex flex-wrap items-center gap-3 pt-1">
                  <PillButton
                    type="submit"
                    variant="emerald"
                    icon={<WhatsappLogo size={18} weight="fill" aria-hidden="true" />}
                    className="w-full sm:w-auto"
                  >
                    Continue to WhatsApp
                  </PillButton>
                  <button
                    type="button"
                    onClick={handleReset}
                    className="text-xs font-medium text-ink-muted hover:text-emerald-deep px-3 min-h-[44px] cursor-pointer"
                  >
                    Clear form
                  </button>
                </div>
              </form>

              {draftMessage && (
                <div
                  ref={draftBoxRef}
                  tabIndex={-1}
                  className="surface-dark mt-6 rounded-xl bg-emerald-deep text-parchment p-5 space-y-3"
                >
                  <div className="flex items-center justify-between gap-2">
                    <span className="text-[11px] font-mono uppercase tracking-[0.16em] text-brass-pale">
                      WhatsApp Draft Ready
                    </span>
                    <button
                      type="button"
                      aria-label="Copy enquiry draft"
                      onClick={() => handleCopy('draft', 'Enquiry draft', draftMessage)}
                      className="inline-flex items-center gap-1.5 text-xs text-brass-pale hover:text-white cursor-pointer min-h-[44px] px-2"
                    >
                      {copiedField === 'draft' ? (
                        <>
                          <Check size={14} weight="bold" aria-hidden="true" />
                          Copied draft
                        </>
                      ) : (
                        <>
                          <Copy size={14} aria-hidden="true" />
                          Copy draft
                        </>
                      )}
                    </button>
                  </div>
                  <p className="text-xs text-mint-soft leading-relaxed">
                    If WhatsApp did not open automatically (some in-app browsers block popups),
                    tap <strong>Open in WhatsApp</strong> below or copy the draft manually.
                  </p>
                  <pre className="text-xs text-parchment-warm whitespace-pre-wrap break-words overflow-x-auto font-sans leading-relaxed bg-emerald-abyss rounded-lg p-3.5 border border-brass/25">
                    {draftMessage}
                  </pre>
                  <a
                    href={buildWhatsAppUrl(draftMessage)}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-2 rounded-full bg-brass text-emerald-deep text-xs font-semibold px-5 py-2.5 min-h-[44px]"
                  >
                    <WhatsappLogo size={16} weight="fill" aria-hidden="true" />
                    Open in WhatsApp
                  </a>
                </div>
              )}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
