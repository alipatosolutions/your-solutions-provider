export const firm = {
  name: 'Your Solutions Provider',
  shortName: 'YSP',
  tagline: 'We SOLVE.',
  subtitle: 'Legal & Business Consultancy • Notarial & Real Estate Services',
  heroEyebrow: 'CEBU CITY LEGAL & BUSINESS COUNSEL',
  heroHeadlineMain: 'Practical legal counsel,',
  heroHeadlineAccent: 'built to SOLVE.',
  heroDescription:
    'Your Solutions Provider (YSP) delivers clear, responsive guidance across legal & business consultancy, notarial services, and real estate transactions — guided by Service, Openness, Loyalty, Value, and Excellence.',
  address: 'Room 7, 2/F, Luña Bldg., Gorordo Ave., Brgy. Lahug, Cebu City 6000',
  addressShort: 'Room 7, 2/F, Luña Bldg., Gorordo Ave., Brgy. Lahug, Cebu City',
  coordinates: '10.31903, 123.89985',
  googleMapsUrl: 'https://www.google.com/maps/search/?api=1&query=10.31903,123.89985',
  phone: '+63 976 082 5729',
  phoneLocal: '0976 082 5729',
  phoneHref: 'tel:+639760825729',
  email: 'inquiry.yoursolutionsprovider@gmail.com',
  facebookUrl: 'https://www.facebook.com/profile.php?id=61580364749240',
  messengerUrl: 'https://m.me/61580364749240',
  whatsappUrl:
    'https://wa.me/639760825729?text=Hello%20Your%20Solutions%20Provider%2C%20I%20would%20like%20to%20inquire%20about%20a%20legal%20consultation.',
  hours: 'Mon – Fri, 9:00 AM – 5:00 PM',
  hoursNote: 'Saturday & Sunday: Closed (Urgent appointments by prior notice)',
  solveValues: [
    { letter: 'S', word: 'Service', desc: 'Responsive, client-first representation from initial call to resolution.' },
    { letter: 'O', word: 'Openness', desc: 'Plain-English legal explanations and transparent scope before you commit.' },
    { letter: 'L', word: 'Loyalty', desc: 'Unwavering advocacy and strict confidentiality for every matter.' },
    { letter: 'V', word: 'Value', desc: 'Preventive counsel designed to avoid costly disputes down the road.' },
    { letter: 'E', word: 'Excellence', desc: 'Thorough documentation, statutory diligence, and senior partner oversight.' },
  ],
};

export const quickTopics = [
  'Property title check',
  'Business compliance',
  'Contract review',
  'Document notarization',
  'Deed of sale',
];

export const reviewTabs = [
  {
    id: 'property',
    step: '01 / 03',
    title: 'Checks every title & deed',
    description:
      'Before you buy or sell property, we verify the Transfer Certificate of Title, confirm registered ownership, and check real property tax clearances.',
    docRef: 'YSP-RE-2026 • REAL ESTATE DUE DILIGENCE',
    docDate: 'CEBU CITY REGISTRY CHECK',
    docTitle: 'Property Acquisition & Title Review Memo',
    badge: 'VERIFIED BY SENIOR COUNSEL',
    clauses: [
      {
        code: '01.1 TITLE AUTHENTICATION',
        status: 'VERIFIED',
        tone: 'blue',
        text: 'Confirmed TCT cleanliness at the Registry of Deeds Cebu City; zero adverse claims, lis pendens, or mortgage encumbrances annotated.',
      },
      {
        code: '01.2 REGISTERED OWNER MATCH',
        status: 'FLAGGED',
        tone: 'amber',
        text: 'Spousal consent required under Art. 124 of the Family Code prior to executing the Deed of Absolute Sale. Addendum drafted.',
      },
      {
        code: '01.3 REAL PROPERTY & BIR TAXES',
        status: 'CLEARED',
        tone: 'emerald',
        text: 'Updated RPT receipt verified with Cebu City Treasurer; CGT & DST computation schedule prepared for seamless eCAR filing.',
      },
    ],
  },
  {
    id: 'business',
    step: '02 / 03',
    title: 'Flags risks before they cost you',
    description:
      'For any business, most legal problems are easier to prevent than to fix. We review commercial agreements, corporate filings, and regulatory compliance.',
    docRef: 'YSP-BC-2026 • BUSINESS & CONTRACT REVIEW',
    docDate: 'COMMERCIAL ADVISORY',
    docTitle: 'Master Service & Supply Agreement Review',
    badge: '3 RISK CLAUSES REVISED',
    clauses: [
      {
        code: '02.1 INDEMNITY & LIABILITY CAP',
        status: 'REVISED',
        tone: 'amber',
        text: 'Uncapped unilateral indemnity replaced with a balanced 12-month fee cap and mutual fault-based liability allocation.',
      },
      {
        code: '02.2 SEC & LGU COMPLIANCE',
        status: 'VERIFIED',
        tone: 'blue',
        text: 'Corporate GIS filing, Mayor’s Permit renewal, and BIR registration alignment verified for Cebu operations.',
      },
      {
        code: '02.3 TERMINATION & RENEWAL',
        status: 'CLEARED',
        tone: 'emerald',
        text: 'Removed silent 24-month auto-renewal lock-in; inserted 30-day written notice cure period protecting operational flexibility.',
      },
    ],
  },
  {
    id: 'notarial',
    step: '03 / 03',
    title: 'A lawyer signs, seals & protects it',
    description:
      'Notarization is more than just a stamp. It confirms willing execution, converts private papers into public instruments, and strengthens evidentiary weight in court.',
    docRef: 'YSP-NT-2026 • NOTARIAL EXECUTION',
    docDate: 'ROOM 7, LUÑA BLDG, LAHUG',
    docTitle: 'Notarial Acknowledgment & Jurat Protocol',
    badge: 'COMMISSIONED NOTARY PUBLIC',
    clauses: [
      {
        code: '03.1 IDENTITY & VOLUNTARINESS',
        status: 'VERIFIED',
        tone: 'blue',
        text: 'Competent evidence of identity verified in person; personal appearance confirmed in compliance with the 2004 Rules on Notarial Practice.',
      },
      {
        code: '03.2 PUBLIC INSTRUMENT STATUS',
        status: 'CLEARED',
        tone: 'emerald',
        text: 'Affidavit, contract, or deed duly entered in the Notarial Register — admissible in evidence without further proof of authenticity.',
      },
      {
        code: '03.3 SEAL & RECORD RETENTION',
        status: 'SEALED',
        tone: 'blue',
        text: 'Stamped, dry-sealed, and archived with monthly court submission compliance for lasting legal enforceability.',
      },
    ],
  },
];

export const metrics = [
  {
    label: 'MATTERS RESOLVED',
    value: '350+',
    note: 'Real estate, corporate, and notarial matters handled across Cebu.',
  },
  {
    label: 'SAME-DAY RESPONSE',
    value: '<24h',
    note: 'Direct reply from a senior counsel on every new consultation inquiry.',
  },
  {
    label: 'SOLVE STANDARD',
    value: '5/5',
    note: 'Service, Openness, Loyalty, Value, and Excellence in every engagement.',
  },
];

export const sectors = [
  { name: 'Cebu SMEs & Founders', tag: 'CORPORATE' },
  { name: 'Property Buyers & Sellers', tag: 'REAL ESTATE' },
  { name: 'Commercial Landlords', tag: 'LEASING' },
  { name: 'Family Enterprises', tag: 'GOVERNANCE' },
  { name: 'Developers & Brokers', tag: 'CONVEYANCING' },
  { name: 'Professionals & OFWs', tag: 'NOTARIAL & SPA' },
  { name: 'Retail & Hospitality', tag: 'COMPLIANCE' },
  { name: 'Private Investors', tag: 'DUE DILIGENCE' },
];

export const practices = [
  {
    id: 'business-consultancy',
    title: 'Legal & Business Consultancy',
    meta: 'CONTRACTS • COMPLIANCE • RETAINERS',
    summary:
      'Proactive legal guidance for Cebu entrepreneurs, SMEs, and organizations — preventing costly disputes before they arise.',
    deliverables: [
      'Business formation, SEC & DTI structuring, and corporate housekeeping',
      'Commercial contract drafting, supplier agreements, and lease reviews',
      'Regulatory compliance audits and ongoing monthly legal retainers',
      'Workplace policies, employment agreements, and advisory memos',
    ],
  },
  {
    id: 'real-estate',
    title: 'Real Estate & Property Services',
    meta: 'TITLE CHECKS • DEEDS • TRANSFERS',
    summary:
      'End-to-end legal protection for property buyers, sellers, brokers, and developers — from title verification to final transfer.',
    deliverables: [
      'Transfer Certificate of Title (TCT/CCT) authentication & encumbrance checks',
      'Seller ownership verification and Real Property Tax (RPT) clearance checks',
      'Drafting Deeds of Absolute Sale, Contracts to Sell, and Lease Agreements',
      'BIR eCAR, Registry of Deeds transfer guidance, and estate settlement support',
    ],
  },
  {
    id: 'notarial',
    title: 'Notarial Services',
    meta: 'AFFIDAVITS • DEEDS • AGREEMENTS',
    summary:
      'Accurate, confidential, and compliant notarization that transforms private agreements into enforceable public documents.',
    deliverables: [
      'Acknowledgments for Deeds of Sale, Donations, Mortgages, and Leases',
      'Jurats for Sworn Statements, Affidavits of Loss, and Judicial Affidavits',
      'Special Powers of Attorney (SPA), Board Resolutions, and Secretary’s Certificates',
      'Certified contract execution at our Gorordo Ave., Lahug office',
    ],
  },
  {
    id: 'contracts-commercial',
    title: 'Contract Drafting & Review',
    meta: 'RISK AUDIT • NEGOTIATION • SIGN-OFF',
    summary:
      'Line-by-line legal review that flags hidden liabilities, unbalanced indemnities, and ambiguous obligations in plain English.',
    deliverables: [
      'Commercial leases, construction contracts, and joint venture agreements',
      'Shareholder agreements, MOAs, NDAs, and distribution contracts',
      'Redline markup with practical commercial fallback clauses',
      'Pre-signing risk briefings directly with a Senior Counsel',
    ],
  },
  {
    id: 'dispute-advisory',
    title: 'Pre-Litigation & Civil Counsel',
    meta: 'DEMAND LETTERS • SETTLEMENT • STRATEGY',
    summary:
      'Measured, strategic representation to resolve contract breaches, property boundary issues, and civil claims efficiently.',
    deliverables: [
      'Formal demand letters, cease-and-desist notices, and legal opinions',
      'Negotiated settlements, compromise agreements, and mediation support',
      'Property ejectment, collection, and contract enforcement strategy',
      'Clear cost-benefit assessments before escalating to court',
    ],
  },
];

export const processSteps = [
  {
    number: '1',
    title: 'You brief us',
    description:
      'Share your concern by phone, email, Messenger, or at our Lahug office. Send any contracts, titles, or documents that matter.',
    footer: 'DAY 1 • INTAKE',
    highlighted: false,
  },
  {
    number: '2',
    title: 'We audit every detail',
    description:
      'Senior counsel reviews your documents, verifies titles or compliance requirements, and flags every risk before you sign.',
    footer: 'THOROUGH DILIGENCE',
    highlighted: true,
  },
  {
    number: '3',
    title: 'Clear legal strategy',
    description:
      'We walk you through your options in plain English — no confusing legalese — with transparent scope and fees upfront.',
    footer: 'PLAIN ENGLISH',
    highlighted: false,
  },
  {
    number: '4',
    title: 'Executed & solved',
    description:
      'From redlined agreements and notarized deeds to compliant filings, we see your transaction through to a clean finish.',
    footer: 'WE SOLVE',
    highlighted: false,
  },
];

export const caseOutcomes = [
  {
    tag: 'REAL ESTATE • LAHUG, CEBU',
    metric: 'Clean Title Transfer',
    summary: 'Flagged an uncancelled prior mortgage annotation and cleared RPT arrears before buyer released ₱8.4M purchase payment.',
    caption: 'PRE-CLOSING TITLE AUDIT • 6 DAYS',
    image: '/images/editorial/outcome-realestate.jpg',
  },
  {
    tag: 'BUSINESS CONSULTANCY',
    metric: 'Zero Compliance Penalties',
    summary: 'Restructured vendor contracts, commercial lease terms, and SEC corporate filings for a multi-branch Cebu hospitality group.',
    caption: 'CORPORATE RETAINER • ONGOING',
    image: '/images/editorial/outcome-corporate.jpg',
  },
  {
    tag: 'NOTARIAL & DEEDS',
    metric: 'Same-Day Execution',
    summary: 'Reviewed, drafted, and notarized a full suite of Special Powers of Attorney, deeds, and corporate resolutions with zero defects.',
    caption: 'PUBLIC INSTRUMENT • VERIFIED',
    image: '/images/editorial/outcome-notarial.jpg',
  },
];

export const testimonials = [
  {
    id: 'realestate',
    index: '01',
    category: 'REAL ESTATE & PROPERTY',
    quote:
      'Before we paid a single peso for our Lahug lot, YSP checked the title, confirmed the registered owners, and caught unpaid property taxes that would have delayed our transfer for months.',
    highlight: 'Atty. Holganza walked us through every document before signing.',
    author: 'Marco & Elaine Tan',
    role: 'Property Buyers • Cebu City',
    initials: 'MT',
  },
  {
    id: 'business',
    index: '02',
    category: 'BUSINESS CONSULTANCY',
    quote:
      'Having Your Solutions Provider as our legal partner changed how we sign supplier and lease contracts. They explain risks in plain English and help us prevent problems before they happen.',
    highlight: 'Direct access to senior counsel whenever a commercial question comes up.',
    author: 'Ramon Alcantara',
    role: 'Managing Director • Visayas Distribution Co.',
    initials: 'RA',
  },
  {
    id: 'notarial',
    index: '03',
    category: 'NOTARIAL SERVICES',
    quote:
      'Fast, thorough, and genuinely careful. They didn’t just stamp our deed of sale — they spotted a typo in the technical description that would have caused a rejection at the Registry of Deeds.',
    highlight: 'More than a stamp — real legal attention at every step.',
    author: 'Patricia Lim-Gomez',
    role: 'Licensed Real Estate Broker • Metro Cebu',
    initials: 'PG',
  },
];

export const teamMembers = [
  {
    name: 'Atty. Juan Bernardo Z. Holganza',
    role: 'Senior Counsel / Co-Founder',
    specialty: 'LAW • BUSINESS • REAL ESTATE',
    image: '/images/fb/founder-holganza.jpg',
    bio: 'Co-founder of Your Solutions Provider advising businesses, property buyers, and individuals across commercial contracts, corporate compliance, and real estate transactions in Cebu.',
    pillars: ['Business & Corporate Advisory', 'Real Estate Due Diligence', 'Commercial Contracts'],
    verified: true,
  },
  {
    name: 'Atty. Geo Leo G. Atillo',
    role: 'Senior Counsel / Co-Founder',
    specialty: 'NOTARIAL • LEGAL CONSULTANCY',
    image: '/images/fb/founder-atillo.jpg',
    bio: 'Co-founder of Your Solutions Provider focused on preventive legal counsel, commissioned notarial practice, legal documentation, and practical dispute resolution.',
    pillars: ['Commissioned Notarial Practice', 'Legal Risk & Prevention', 'Affidavits, Deeds & Agreements'],
    verified: true,
  },
];

export const practiceDesks = [
  {
    code: 'DESK 01',
    name: 'Real Estate & Title Desk',
    focus: 'Registry of Deeds verification, RPT clearances, Deeds of Sale & transfers across Metro Cebu.',
  },
  {
    code: 'DESK 02',
    name: 'Notarial & Documentation Desk',
    focus: 'Walk-in and scheduled notarization for affidavits, SPAs, contracts, and corporate instruments.',
  },
];

export const featuredInsight = {
  category: 'REAL ESTATE LAW',
  readTime: '4 MIN READ',
  date: 'NOV 26',
  title: 'Before you buy property in Cebu: the 3 legal checks you must never skip',
  excerpt:
    'Buying or selling property is a big decision, and the paperwork has to be done right. Check the title, confirm the seller is the registered owner, and make sure real property taxes are paid before you sign anything.',
  image: '/images/fb/post-property.jpg',
  fbUrl: 'https://www.facebook.com/profile.php?id=61580364749240',
};

export const insightsList = [
  {
    category: 'NOTARIAL SERVICES',
    date: 'NOV 3',
    title: 'Why notarize? It’s more than just a stamp.',
    excerpt:
      'Notarization confirms willing execution, converts private papers into public documents, and carries stronger evidentiary weight in court.',
    image: '/images/fb/post-notarize.jpg',
    fbUrl: 'https://www.facebook.com/profile.php?id=61580364749240',
  },
  {
    category: 'BUSINESS LAW',
    date: 'OCT 12',
    title: 'Why your business needs a proactive legal partner',
    excerpt:
      'For any business, most legal problems are easier to prevent than to fix. Practical guidance across contracts, compliance, and daily operations.',
    image: '/images/fb/post-business.jpg',
    fbUrl: 'https://www.facebook.com/profile.php?id=61580364749240',
  },
  {
    category: 'FIRM OVERVIEW',
    date: 'SEP 2',
    title: 'One Provider. Multiple Solutions.',
    excerpt:
      'How YSP brings legal & business consultancy, notarial services, and real estate assistance together under one roof in Lahug, Cebu City.',
    image: '/images/fb/post-services.jpg',
    fbUrl: 'https://www.facebook.com/profile.php?id=61580364749240',
  },
];

export const faqs = [
  {
    question: 'How do I book an initial legal consultation with YSP?',
    answer:
      'You can submit the consultation form below, call or text us directly at 0976 082 5729, email inquiry.yoursolutionsprovider@gmail.com, or message our Facebook page. We respond within one business day and can meet in person at our Lahug, Cebu City office or via online video consultation.',
  },
  {
    question: 'What documents do I need to bring for notarization?',
    answer:
      'Bring the complete unsigned document (or ready for signature), at least one valid government-issued photo ID with signature (such as Passport, Driver’s License, UMID, or PhilSys ID) for each signatory, and ensure all signing parties appear personally before our notary public.',
  },
  {
    question: 'Can you help verify a property title before I pay a seller?',
    answer:
      'Yes. Our Real Estate Services cover certified title verification with the Registry of Deeds, confirming the seller is the true registered owner (or holds a valid Special Power of Attorney), checking tax declarations and real property tax clearances, and drafting or reviewing the Deed of Sale.',
  },
  {
    question: 'Do you work on fixed fees or monthly retainers for businesses?',
    answer:
      'We offer transparent, upfront fee structures tailored to your needs — including fixed fees for notarial services, contract reviews, and property due diligence, as well as monthly legal retainer plans for Cebu businesses needing ongoing counsel.',
  },
  {
    question: 'Is everything I share with Your Solutions Provider confidential?',
    answer:
      'Strictly yes. All consultations, documents, and inquiries shared with our lawyers are treated with utmost confidentiality in accordance with Philippine legal ethics and attorney-client privilege standards.',
  },
  {
    question: 'Where is your Cebu office located and what are your hours?',
    answer:
      'We are located at Room 7, 2/F, Luña Bldg., Gorordo Ave., Brgy. Lahug, Cebu City 6000 (near La Parisienne Cebu, PAREF Springdale School, and the Cebu City Philippines Temple). Our office is open Monday to Friday, 9:00 AM to 5:00 PM.',
  },
];
