const env = import.meta.env;
const phoneDisplay = env.VITE_CHAMBER_PHONE?.trim() || '+91 99665 42448';
const phoneE164 = env.VITE_CHAMBER_PHONE_E164?.trim() || '+919966542448';
const whatsappNumber = (env.VITE_CHAMBER_WHATSAPP_NUMBER?.trim() || '919966542448').replace(/\D/g, '');
const instagramHandle = env.VITE_CHAMBER_INSTAGRAM_HANDLE?.trim() || '@_johnprasad_';
const instagramUrlRaw = env.VITE_CHAMBER_INSTAGRAM_URL?.trim() || 'https://www.instagram.com/_johnprasad_/';
const instagramUrl = /^https:\/\//i.test(instagramUrlRaw)
  ? instagramUrlRaw
  : 'https://www.instagram.com/_johnprasad_/';
const siteUrl = env.VITE_SITE_URL?.trim() || 'https://saran-github232.github.io/jp-chamber/';

export const CHAMBER = {
  name: 'JP Law Chamber',
  advocate: 'Advocate G. John Prasad',
  credential: 'PhD in Psychology',
  credentialSub: 'Additional academic perspective on people, behaviour and relationships',
  locationShort: 'Pendurthi, Visakhapatnam',
  landmarkShort: 'Opposite Rythu Bazaar, Pendurthi',
  region: 'Andhra Pradesh, India',
  address:
    'JP Law Chamber, Opposite Rythu Bazaar, Sarada Nagar, Karmika Nagar, Pendurthi, Chinnamusidivada, Andhra Pradesh 531173',
  phoneDisplay,
  phoneHref: `tel:${phoneE164}`,
  whatsappNumber,
  whatsappDefaultUrl:
    `https://wa.me/${whatsappNumber}?text=Hello%20JP%20Law%20Chamber%2C%20I%20would%20like%20to%20make%20a%20general%20enquiry.`,
  instagramHandle,
  instagramUrl,
  email: env.VITE_CHAMBER_EMAIL?.trim() || '',
  googleMapsUrl:
    'https://www.google.com/maps/place/JP+Law+Chamber/@17.8104474,83.2105463,16z/data=!4m8!3m7!1s0x3a3967c0d15aaa7b:0x923aceaeac0503d3!8m2!3d17.8093085!4d83.2081645!9m1!1b1!16s%2Fg%2F11x373p43v?entry=ttu',
  googleDirectionsUrl:
    'https://www.google.com/maps/dir/?api=1&destination=17.8093085,83.2081645',
  coordinates: { lat: 17.8093085, lng: 83.2081645 },
  mapEmbedUrl:
    'https://www.openstreetmap.org/export/embed.html?bbox=83.2025%2C17.8055%2C83.2138%2C17.8131&layer=mapnik&marker=17.8093085%2C83.2081645',
  hoursNote:
    'Consultation hours vary and are not listed online. Please call or message on WhatsApp to confirm timing before visiting in person or requesting a phone/online discussion.',
  licenseUrl: 'https://github.com/saran-github232/jp-chamber/blob/main/LICENSE',
  siteUrl,
} as const;

export function buildWhatsAppUrl(message: string): string {
  return `https://wa.me/${CHAMBER.whatsappNumber}?text=${encodeURIComponent(message)}`;
}

export const CONSULTATION_MODES = [
  'In-person at Pendurthi',
  'Phone call',
  'Online (ask availability)',
] as const;

export interface PracticeArea {
  id: string;
  index: string;
  category: Exclude<PracticeCategory, 'All areas'>;
  title: string;
  description: string;
  featured?: boolean;
}

export type PracticeCategory =
  | 'Family & matrimonial matters'
  | 'Litigation & disputes'
  | 'Property & documentation'
  | 'Business & advisory'
  | 'Other listed areas'
  | 'All areas';

export const PRACTICE_CATEGORIES: PracticeCategory[] = [
  'Family & matrimonial matters',
  'Litigation & disputes',
  'Property & documentation',
  'Business & advisory',
  'Other listed areas',
  'All areas',
];

export const PRACTICE_AREAS: PracticeArea[] = [
  {
    id: 'divorce-separation',
    index: '01',
    category: 'Family & matrimonial matters',
    title: 'Divorce and separation',
    description:
      'Guidance on mutual-consent or contested petitions, legal separation options, and court timelines.',
    featured: true,
  },
  {
    id: 'matrimonial-disputes',
    index: '02',
    category: 'Family & matrimonial matters',
    title: 'Matrimonial disputes',
    description:
      'Clarifying rights, notices, mediation possibilities, and procedures between spouses and families.',
    featured: true,
  },
  {
    id: 'child-custody',
    index: '03',
    category: 'Family & matrimonial matters',
    title: 'Child custody and visitation',
    description:
      'Parenting plans, interim guardianship, visitation schedules, and welfare-focused family court steps.',
    featured: true,
  },
  {
    id: 'maintenance-matters',
    index: '04',
    category: 'Family & matrimonial matters',
    title: 'Maintenance matters',
    description:
      'Understanding spousal and child support claims, interim relief, and revision applications.',
    featured: true,
  },
  {
    id: 'family-settlements',
    index: '05',
    category: 'Family & matrimonial matters',
    title: 'Family settlements',
    description:
      'Structuring respectful out-of-court terms, memorandums, and closure arrangements among relatives.',
    featured: true,
  },
  {
    id: 'domestic-violence',
    index: '06',
    category: 'Family & matrimonial matters',
    title: 'Domestic violence matters',
    description:
      'Information on protection orders, residence rights, and statutory remedies under applicable law.',
    featured: true,
  },
  {
    id: 'civil-litigation',
    index: '07',
    category: 'Litigation & disputes',
    title: 'Civil litigation',
    description:
      'Recovery suits, injunctions, declarations, and civil claims handled before local courts.',
  },
  {
    id: 'criminal-defence',
    index: '08',
    category: 'Litigation & disputes',
    title: 'Criminal defence matters',
    description:
      'Bail enquiries, FIR-stage guidance, trial representation, and defence procedure overview.',
  },
  {
    id: 'consumer-disputes',
    index: '09',
    category: 'Litigation & disputes',
    title: 'Consumer disputes',
    description:
      'Complaints regarding defective products, deficient services, refunds, and forum procedures.',
  },
  {
    id: 'property-land',
    index: '10',
    category: 'Property & documentation',
    title: 'Property & land disputes',
    description:
      'Title disagreements, partition claims, boundary concerns, and ownership document checks.',
  },
  {
    id: 'insurance-disputes',
    index: '11',
    category: 'Litigation & disputes',
    title: 'Insurance disputes',
    description:
      'Rejected or delayed health, life, motor, or property claims and escalation pathways.',
  },
  {
    id: 'landlord-tenant',
    index: '12',
    category: 'Litigation & disputes',
    title: 'Landlord & tenant matters',
    description:
      'Rental agreements, deposit issues, eviction notices, and possession disagreements.',
  },
  {
    id: 'government-litigation',
    index: '13',
    category: 'Litigation & disputes',
    title: 'Government-related litigation',
    description:
      'Disputes or notices involving public departments, subject to confirmation of chamber scope.',
  },
  {
    id: 'corporate-business',
    index: '14',
    category: 'Business & advisory',
    title: 'Corporate & business disputes',
    description:
      'Partnership conflicts, vendor breaches, contract disagreements, and commercial remedies.',
  },
  {
    id: 'wills-estate',
    index: '15',
    category: 'Property & documentation',
    title: 'Wills & estate matters',
    description:
      'Drafting basics, succession certificates, legal heir enquiries, and family asset transfers.',
  },
  {
    id: 'power-of-attorney',
    index: '16',
    category: 'Property & documentation',
    title: 'Power of attorney',
    description:
      'General or special authorization documents, registration steps, and revocation procedures.',
  },
  {
    id: 'legal-consultation',
    index: '17',
    category: 'Business & advisory',
    title: 'Legal consultation',
    description:
      'An initial discussion to understand your issue and confirm whether the chamber can assist.',
  },
  {
    id: 'debt-settlement',
    index: '18',
    category: 'Business & advisory',
    title: 'Debt settlement matters',
    description:
      'Loan notices, cheque-dishonour queries, repayment negotiations, and lawful resolution routes.',
  },
  {
    id: 'civil-rights',
    index: '19',
    category: 'Other listed areas',
    title: 'Civil rights matters',
    description:
      'Questions involving personal liberties, statutory protections, and appropriate legal forums.',
  },
  {
    id: 'intellectual-property',
    index: '20',
    category: 'Other listed areas',
    title: 'Intellectual property',
    description:
      'Basic guidance on trademark, copyright, or misuse disputes; confirm specialized scope directly.',
  },
  {
    id: 'probate-trusts',
    index: '21',
    category: 'Property & documentation',
    title: 'Probate & trusts',
    description:
      'Validating wills, administering estates, and resolving trustee or beneficiary questions.',
  },
  {
    id: 'specialized-litigation',
    index: '22',
    category: 'Other listed areas',
    title: 'Specialized litigation enquiries',
    description:
      'Reach out to check whether a specific tribunal or specialized matter falls within practice scope.',
  },
];

export interface HeroSlide {
  tab: string;
  src: string;
  alt: string;
  eyebrow: string;
  caption: string;
  captionLine2?: string;
  objectPosition?: string;
}

export const HERO_SLIDES: HeroSlide[] = [
  {
    tab: 'Portrait',
    src: './images/advocate-john-prasad.jpg',
    alt: 'Advocate G. John Prasad smiling in advocate robes',
    eyebrow: 'Principal Advocate',
    caption: 'Advocate G. John Prasad',
    captionLine2: 'PhD in Psychology · Pendurthi',
    objectPosition: '50% 22%',
  },
  {
    tab: 'Courthouse',
    src: './images/gallery-07.jpg',
    alt: 'Advocate G. John Prasad in robes outside the courthouse columns',
    eyebrow: 'Court Practice',
    caption: 'Litigation & Counsel',
    captionLine2: 'Visakhapatnam & Andhra Pradesh',
    objectPosition: '38% 58%',
  },
  {
    tab: 'Chamber',
    src: './images/1000019697.jpg',
    alt: 'JP Law Chamber exterior signboard in Pendurthi, Visakhapatnam',
    eyebrow: 'Office Location',
    caption: 'Opposite Rythu Bazaar',
    captionLine2: 'Pendurthi, Visakhapatnam 531173',
    objectPosition: '50% 46%',
  },
];

export interface GalleryItem {
  id: string;
  src: string;
  thumbSrc: string;
  alt: string;
  featured: boolean;
  label: string;
  /** CSS object-position tuned so faces and human interactions stay centered inside aspect-[3/2] frames */
  objectPosition: string;
}

export const GALLERY_ITEMS: GalleryItem[] = [
  { id: 'g-07', src: './images/gallery-07.jpg', thumbSrc: './images/thumbs/gallery-07.jpg', alt: 'Advocate G. John Prasad in robes outside the courthouse', featured: true, label: 'Courthouse & Practice', objectPosition: '38% 58%' },
  { id: 'g-04', src: './images/gallery-04.jpg', thumbSrc: './images/thumbs/gallery-04.jpg', alt: 'Advocate G. John Prasad seated in a sunlit lounge', featured: true, label: 'Advocate Portrait', objectPosition: '50% 48%' },
  { id: 'g-01', src: './images/gallery-01.jpg', thumbSrc: './images/thumbs/gallery-01.jpg', alt: 'Advocate G. John Prasad presenting a gift with guests at the chamber', featured: true, label: 'Chamber Reception', objectPosition: '50% 22%' },
  { id: 'p-697', src: './images/1000019697.jpg', thumbSrc: './images/thumbs/1000019697.jpg', alt: 'JP Law Chamber signboard in Pendurthi, Visakhapatnam', featured: true, label: 'Chamber Exterior', objectPosition: '50% 46%' },
  { id: 'g-06', src: './images/gallery-06.jpg', thumbSrc: './images/thumbs/gallery-06.jpg', alt: 'Team gathering celebrating a milestone at JP Law Chamber', featured: true, label: 'Chamber Milestone', objectPosition: '50% 38%' },
  { id: 'g-08', src: './images/gallery-08.jpg', thumbSrc: './images/thumbs/gallery-08.jpg', alt: 'Ribbon-cutting inauguration of JP Law Chamber with family and guests', featured: true, label: 'Chamber Inauguration', objectPosition: '55% 32%' },
  { id: 'g-03', src: './images/gallery-03.jpg', thumbSrc: './images/thumbs/gallery-03.jpg', alt: 'Advocate G. John Prasad receiving flowers with family outside the chamber', featured: false, label: 'Community Welcome', objectPosition: '42% 28%' },
  { id: 'p-601', src: './images/1000019601.jpg', thumbSrc: './images/thumbs/1000019601.jpg', alt: 'Floral felicitation with a senior colleague inside the chamber', featured: false, label: 'Chamber Felicitation', objectPosition: '50% 22%' },
  { id: 'p-638', src: './images/1000019638.jpg', thumbSrc: './images/thumbs/1000019638.jpg', alt: 'Advocates standing together in front of award displays', featured: false, label: 'Legal Services Event', objectPosition: '50% 44%' },
  { id: 'p-667', src: './images/1000019667.jpg', thumbSrc: './images/thumbs/1000019667.jpg', alt: 'Guests presenting a bouquet inside JP Law Chamber', featured: false, label: 'Office Visit', objectPosition: '50% 28%' },
  { id: 'p-669', src: './images/1000019669.jpg', thumbSrc: './images/thumbs/1000019669.jpg', alt: 'Advocate G. John Prasad greeting a guest in the library office', featured: false, label: 'Library Greeting', objectPosition: '50% 28%' },
  { id: 'p-672', src: './images/1000019672.jpg', thumbSrc: './images/thumbs/1000019672.jpg', alt: 'Group photograph outside the chamber premises at dusk', featured: false, label: 'Evening Gathering', objectPosition: '50% 35%' },
  { id: 'p-674', src: './images/1000019674.jpg', thumbSrc: './images/thumbs/1000019674.jpg', alt: 'Senior guest seated during the chamber inauguration', featured: false, label: 'Inauguration Guest', objectPosition: '45% 22%' },
  { id: 'p-682', src: './images/1000019682.jpg', thumbSrc: './images/thumbs/1000019682.jpg', alt: 'Advocates seated together outside the Principal District and Sessions Court', featured: false, label: 'District Court Bench', objectPosition: '50% 72%' },
  { id: 'p-683', src: './images/1000019683.jpg', thumbSrc: './images/thumbs/1000019683.jpg', alt: 'Advocate G. John Prasad standing in the courthouse courtyard', featured: false, label: 'Courtyard Visit', objectPosition: '50% 62%' },
  { id: 'p-685', src: './images/1000019685.jpg', thumbSrc: './images/thumbs/1000019685.jpg', alt: 'Advocate G. John Prasad with colleagues and families at a hall function', featured: false, label: 'Community Function', objectPosition: '44% 48%' },
  { id: 'p-686', src: './images/1000019686.jpg', thumbSrc: './images/thumbs/1000019686.jpg', alt: 'Group of advocates standing in robes on the court lawn', featured: false, label: 'Advocate Colleagues', objectPosition: '46% 36%' },
  { id: 'p-687', src: './images/1000019687.jpg', thumbSrc: './images/thumbs/1000019687.jpg', alt: 'Advocates meeting inside a legal library room', featured: false, label: 'Law Library Meeting', objectPosition: '42% 32%' },
  { id: 'p-688', src: './images/1000019688.jpg', thumbSrc: './images/thumbs/1000019688.jpg', alt: 'Outdoor conversation with visitors near the Pendurthi chamber', featured: false, label: 'Pendurthi Street', objectPosition: '48% 36%' },
  { id: 'p-690', src: './images/1000019690.jpg', thumbSrc: './images/thumbs/1000019690.jpg', alt: 'Group portrait of senior advocates and guests seated indoors', featured: false, label: 'Association Portrait', objectPosition: '48% 38%' },
  { id: 'p-691', src: './images/1000019691.jpg', thumbSrc: './images/thumbs/1000019691.jpg', alt: 'Exchanging flowers during the chamber opening outside', featured: false, label: 'Opening Wishes', objectPosition: '50% 25%' },
  { id: 'p-693', src: './images/1000019693.jpg', thumbSrc: './images/thumbs/1000019693.jpg', alt: 'Advocate G. John Prasad congratulated with a garland inside the library', featured: false, label: 'Felicitation Moment', objectPosition: '46% 42%' },
  { id: 'p-694', src: './images/1000019694.jpg', thumbSrc: './images/thumbs/1000019694.jpg', alt: 'Group photograph beneath a Visakhapatnam District Court banner', featured: false, label: 'District Court Visit', objectPosition: '36% 26%' },
  { id: 'p-695', src: './images/1000019695.jpg', thumbSrc: './images/thumbs/1000019695.jpg', alt: 'Advocates lined up in court robes on a checkered plaza', featured: false, label: 'Court Plaza Group', objectPosition: '50% 48%' },
  { id: 'p-699', src: './images/1000019699.jpg', thumbSrc: './images/thumbs/1000019699.jpg', alt: 'Cutting the inauguration ribbon at JP Law Chamber entrance', featured: false, label: 'Chamber Opening', objectPosition: '50% 28%' },
  { id: 'p-701', src: './images/1000019701.jpg', thumbSrc: './images/thumbs/1000019701.jpg', alt: 'Visitors and colleagues gathered around the chamber desk', featured: false, label: 'Desk Greeting', objectPosition: '50% 34%' },
  { id: 'p-704', src: './images/1000019704.jpg', thumbSrc: './images/thumbs/1000019704.jpg', alt: 'Advocate G. John Prasad presenting a keepsake box with a guest', featured: false, label: 'Guest Appreciation', objectPosition: '48% 28%' },
  { id: 'adv-jp', src: './images/advocate-john-prasad.jpg', thumbSrc: './images/thumbs/advocate-john-prasad.jpg', alt: 'Close-up portrait of Advocate G. John Prasad in advocate robes', featured: false, label: 'Advocate Portrait (Robes)', objectPosition: '50% 22%' },
];

export interface ApproachStep {
  number: string;
  title: string;
  description: string;
  detail: string;
}

export const APPROACH_STEPS: ApproachStep[] = [
  {
    number: '01',
    title: 'Initial Conversation',
    description: 'Start with an unhurried overview of the background, dates, and questions on your mind.',
    detail: 'Reach out by phone, WhatsApp, or in person at Pendurthi to confirm timing before discussing next steps.',
  },
  {
    number: '02',
    title: 'Legal Orientation',
    description: 'Walk through the relevant procedures, documentation needs, and realistic pathways in plain English.',
    detail: 'Grounded in applicable law and informed by academic training in human behaviour and communication.',
  },
  {
    number: '03',
    title: 'Considered Next Steps',
    description: 'Decide calmly how you wish to proceed, with clear visibility into scope and preparation.',
    detail: 'No pressure or obligation upon enquiry — every engagement is confirmed directly with the chamber.',
  },
];

export interface FaqItem {
  question: string;
  answer: string;
}

export const FAQS: FaqItem[] = [
  {
    question: 'What family-law matters can I enquire about?',
    answer:
      'You can enquire about divorce and separation, matrimonial disputes, child custody and visitation, maintenance, family settlements, and domestic violence matters. We confirm directly whether the chamber can assist with your specific circumstances.',
  },
  {
    question: 'Can out-of-station clients request a phone or online consultation?',
    answer:
      'Yes, you can ask about an initial phone or online discussion if you live outside Pendurthi or elsewhere in Andhra Pradesh. Select your preferred mode in the enquiry form or mention it on WhatsApp so the office can confirm availability.',
  },
  {
    question: 'How does the enquiry form work?',
    answer:
      'After checking your details, the form prepares a WhatsApp message draft. You review it inside WhatsApp and tap Send yourself — nothing is stored on this website or sent automatically.',
  },
  {
    question: 'Can I call or message the chamber directly?',
    answer:
      'Yes. Tap +91 99665 42448 to call directly, or use any WhatsApp button to start a chat with the chamber number.',
  },
  {
    question: 'Does sending an enquiry confirm an appointment?',
    answer:
      'No. Sending a message only starts an enquiry. Consultation timings and appointments are confirmed separately by the chamber.',
  },
  {
    question: 'Is information on this website legal advice?',
    answer:
      'No. Everything here is general legal information only and does not create an advocate-client relationship. Please avoid sharing sensitive or confidential case documents through a public form or messaging app.',
  },
];
