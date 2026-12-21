export type WindowId =
  | 'about'
  | 'notes'
  | 'websites'
  | 'safari'
  | 'services'
  | 'contact'
  | 'case-studies'
  | 'blogs'
  | 'resume';

export type BlogCategory =
  | 'All Posts'
  | 'Digital Marketing'
  | 'SEO & Growth'
  | 'E-Commerce'
  | 'BBA Insights';

export interface BlogSection {
  heading: string;
  paragraphs?: string[];
  bullets?: string[];
}

export interface BlogPost {
  id: string;
  slug: string;
  title: string;
  category: Exclude<BlogCategory, 'All Posts'>;
  publishedAt: string;
  readTime: string;
  excerpt: string;
  keywords: string[];
  sections: BlogSection[];
  takeaways: string[];
}

export interface MusicTrack {
  id: string;
  title: string;
  artist: string;
  duration: string;
  coverFrom: string;
  coverTo: string;
  accent: string;
  /** Drop in a direct MP3/audio URL here later to enable playback */
  audioSrc?: string;
}

export interface SafariTab {
  id: string;
  title: string;
  url: string;
  displayUrl: string;
  subtitle: string;
  description: string;
  accent: string;
  highlights: string[];
}

export interface WebsiteItem {
  id: string;
  title: string;
  domain: string;
  url: string;
  subtitle: string;
  description: string;
  group: 'favorites' | 'external';
  featured?: boolean;
  openInSafari?: boolean;
  badgeText: string;
  badgeBg: string;
  actionLabel: string;
}

export interface CaseStudy {
  id: string;
  number: string;
  title: string;
  category: string;
  timeframe: string;
  clientType: string;
  summary: string;
  challenge: string;
  approach: string[];
  outcomes: { label: string; value: string }[];
  tools: string[];
}

export interface ServiceItem {
  number: string;
  title: string;
  description: string;
}

export interface NoteSection {
  id: 'about' | 'experience' | 'toolkit' | 'services' | 'contact';
  group: 'ABOUT' | 'WORK WITH ME';
  title: string;
  subtitle: string;
  updatedAt: string;
}

// Editable profile links — swap placeholder URLs with your exact handles anytime.
export const PORTFOLIO_CONFIG = {
  name: 'Yash Wajge',
  monogram: 'YW',
  course: 'BBA in Digital Business',
  college: 'K.P.B. Hinduja College of Commerce / IIDE',
  location: 'Mumbai, India',
  roleLine: 'BBA in Digital Business • Digital Strategy & Agency Co-Founder',
  availability: 'Open to Internships & Clients',
  introShort:
    'Bridging business strategy, digital marketing, and creative execution to help brands grow online.',
  email: 'yashwajge9@gmail.com',
  superdragonUrl: 'https://superdragon.in',
  bookingUrl: 'https://cal.com/yashwajge', // Swap with your live Cal.com or Calendly link
  instagramHandle: '@btw_me_yash',
  instagramUrl: 'https://instagram.com/btw_me_yash',
  linkedinUrl: 'https://www.linkedin.com/in/yashwajge', // Swap with your exact LinkedIn URL
};

export const SAFARI_TABS: SafariTab[] = [
  {
    id: 'superdragon',
    title: 'superdragon.in — Creative & Editing Portfolio',
    url: PORTFOLIO_CONFIG.superdragonUrl,
    displayUrl: 'superdragon.in',
    subtitle: 'Creative, Video Editing & Digital Portfolio',
    description:
      'High-retention video edits, visual direction, short-form reels, and digital showcase projects crafted by Yash Wajge.',
    accent: '#0A3D91',
    highlights: [
      'Short-form & long-form video editing showreel',
      'Motion graphics, sound design & pacing studies',
      'Creative direction for local brands and creators',
    ],
  },
];

export const WEBSITES: WebsiteItem[] = [
  {
    id: 'superdragon',
    title: 'superdragon.in',
    domain: 'superdragon.in',
    url: PORTFOLIO_CONFIG.superdragonUrl,
    subtitle: 'Creative, Video Editing & Digital Portfolio',
    description:
      'My flagship creative and editing portfolio featuring video reels, motion experiments, and digital storytelling work.',
    group: 'favorites',
    featured: true,
    openInSafari: true,
    badgeText: 'SD',
    badgeBg: 'from-[#0A3D91] via-[#1D63DC] to-[#111827]',
    actionLabel: 'Open in Safari',
  },
  {
    id: 'agency-work',
    title: 'Agency Work',
    domain: 'superdragon.in',
    url: PORTFOLIO_CONFIG.superdragonUrl,
    subtitle: 'Mumbai Digital Marketing Agency',
    description:
      'Helping local Mumbai cafes, studios, and independent retail brands build stronger digital visibility, content systems, and paid funnels.',
    group: 'favorites',
    openInSafari: true,
    badgeText: 'AG',
    badgeBg: 'from-[#0F172A] to-[#1E3A8A]',
    actionLabel: 'Launch Safari',
  },
];

export const BLOG_CATEGORIES: BlogCategory[] = [
  'All Posts',
  'Digital Marketing',
  'SEO & Growth',
  'E-Commerce',
  'BBA Insights',
];

export const BLOG_POSTS: BlogPost[] = [
  {
    id: 'mumbai-local-seo-guide',
    slug: 'mumbai-local-seo-guide',
    title: 'How Local Businesses in Mumbai Can Rank #1 on Google (Local SEO Guide)',
    category: 'SEO & Growth',
    publishedAt: '18 Nov 2026',
    readTime: '6 min read',
    excerpt:
      'A practical step-by-step blueprint for cafes, salons, and studios in Mumbai to dominate Google Maps and turn nearby searches into walk-ins.',
    keywords: ['Mumbai Local SEO', 'Google Business Profile', 'Local Maps Ranking', 'Small Business Growth'],
    sections: [
      {
        heading: 'Why Google Maps beats random viral reels for local footfall',
        paragraphs: [
          'When someone searches "specialty cafe near Bandra West" or "digital print studio in Lower Parel", they already have buying intent. Unlike passive social scrolling, local search puts your storefront directly in front of people ready to visit today.',
        ],
      },
      {
        heading: 'The 4 pillars of ranking #1 in your neighborhood',
        bullets: [
          'Optimize your Google Business Profile completely: primary category, exact service areas, weekly posts, and clean storefront photography.',
          'Keep NAP (Name, Address, Phone) 100% consistent across Instagram, Justdial, Google Maps, and your website footer.',
          'Build review momentum every week: politely request honest reviews mentioning the product or service experienced (never fake or gated).',
          'Add neighborhood-specific service pages or FAQs answering the exact phrasing local customers type into search.',
        ],
      },
      {
        heading: 'Turning map clicks into repeat customers',
        paragraphs: [
          'Pair your Google listing with a frictionless WhatsApp or booking link. Track calls, direction requests, and website clicks monthly so you know which local keywords actually drive revenue instead of vanity views.',
        ],
      },
    ],
    takeaways: [
      'A fully updated Google Business Profile often outperforms expensive cold ads for neighborhood brands.',
      'Recency and keyword relevance inside genuine customer reviews send strong ranking signals.',
      'Measure direction requests and direct inquiries—not just raw impressions.',
    ],
  },
  {
    id: 'd2c-growth-video-content',
    slug: 'd2c-growth-playbook-lowering-cac',
    title: 'D2C Growth Playbook: Lowering CAC with High-Retention Video Content',
    category: 'Digital Marketing',
    publishedAt: '29 Oct 2026',
    readTime: '5 min read',
    excerpt:
      'How pairing structured Meta Ads creative testing with sharper first-3-second video editing cuts acquisition costs without inflating ad spend.',
    keywords: ['D2C Growth', 'Lowering CAC', 'Video Retention', 'Meta Ads Creative'],
    sections: [
      {
        heading: 'Creative is now the targeting lever',
        paragraphs: [
          'Modern ad platforms optimize delivery around who actually pauses, watches, and engages. If your customer acquisition cost (CAC) keeps climbing, the bottleneck is usually creative fatigue—not bid tweaks inside Ads Manager.',
        ],
      },
      {
        heading: 'A repeatable 3-hook video testing framework',
        bullets: [
          'Keep the core product proof body identical while editing 3 distinct opening 3-second hooks: bold problem statement, visual demonstration, or social proof.',
          'Cut dead air ruthlessly: every frame should advance curiosity, clarity, or trust using crisp pacing and readable captions.',
          'Review thumb-stop ratio (3-second views / impressions) and hold rate before declaring a creative dead.',
          'Recycle winning organic hooks directly into paid retargeting campaigns for warmer audiences.',
        ],
      },
      {
        heading: 'Connecting editing craft to business metrics',
        paragraphs: [
          'Great video editing is not about flashy transitions—it is about earning one more second of attention from the right buyer so outbound click-through rate rises and cost per purchase drops.',
        ],
      },
    ],
    takeaways: [
      'Test opening hooks separately before reshooting an entire video ad.',
      'Track thumb-stop rate alongside CTR to diagnose whether the issue is the hook or the offer.',
      'Clean mobile captions and tight pacing consistently beat over-produced studio gloss.',
    ],
  },
  {
    id: 'bba-live-portfolio-agency-mindset',
    slug: 'bba-digital-business-live-portfolio-mindset',
    title: 'Why Every BBA Digital Business Student Needs a Live Portfolio & Agency Mindset',
    category: 'BBA Insights',
    publishedAt: '08 Oct 2026',
    readTime: '4 min read',
    excerpt:
      'Degrees open conversations, but live projects, real client feedback, and documented outcomes are what actually set digital business students apart.',
    keywords: ['BBA in Digital Business', 'Student Portfolio', 'Agency Mindset', 'Career Strategy'],
    sections: [
      {
        heading: 'Moving from textbook theory to live execution',
        paragraphs: [
          'Studying marketing funnels, analytics, and consumer behavior in class builds the right vocabulary. Yet employers and founders immediately recognize the difference between someone who memorized slides and someone who shipped a real campaign for a real business.',
        ],
      },
      {
        heading: 'What an agency mindset teaches faster than any exam',
        bullets: [
          'Clear communication: translating jargon like MER, CTR, and SEO into simple outcomes a busy founder cares about.',
          'Ownership and deadlines: learning how to scope deliverables, iterate quickly on feedback, and hit launch dates.',
          'Cross-disciplinary speed: pairing strategy with hands-on editing, design audits, and AI-assisted workflows.',
        ],
      },
      {
        heading: 'Start small, publish publicly, iterate monthly',
        paragraphs: [
          'Your portfolio does not need twenty massive brands on day one. Document three honest breakdowns—what problem existed, what you tested, and what changed—and keep sharpening the work each semester.',
        ],
      },
    ],
    takeaways: [
      'Proof of work beats a generic list of buzzword skills on every internship application.',
      'Working with even one local business builds sharper commercial judgment than theoretical case decks alone.',
      'Treat your personal website as a living workspace that evolves alongside your skills.',
    ],
  },
  {
    id: 'ecommerce-cro-five-ux-fixes',
    slug: 'ecommerce-conversion-audit-ux-fixes',
    title: 'E-Commerce Conversion Audit: 5 UX Fixes That Boost Checkout Rates',
    category: 'E-Commerce',
    publishedAt: '21 Sep 2026',
    readTime: '5 min read',
    excerpt:
      'Most Shopify stores leak revenue between product discovery and checkout. Here are five high-impact mobile UX fixes uncovered in real storefront audits.',
    keywords: ['E-Commerce CRO', 'Shopify UX', 'Checkout Optimization', 'Conversion Audit'],
    sections: [
      {
        heading: 'Fix leaks before pouring more paid traffic in',
        paragraphs: [
          'Doubling ad spend on a leaky mobile product page simply doubles wasted clicks. Before scaling campaigns, inspect how smoothly a first-time phone shopper moves from hero landing to completed order.',
        ],
      },
      {
        heading: '5 practical UX improvements you can apply this week',
        bullets: [
          'Surface trust signals above the fold: display shipping timelines, return policy clarity, and verified ratings right near the Add to Cart button.',
          'Eliminate competing popups on arrival: let visitors browse the product value before asking for an email or phone number.',
          'Make the mobile Add to Cart button sticky when scrolling through long descriptions and galleries.',
          'Simplify checkout inputs: trim unnecessary fields and surface UPI, Apple Pay, or express payment options prominently.',
          'Use clear, honest pricing breakdowns early so surprise delivery fees do not trigger cart abandonment at the final step.',
        ],
      },
    ],
    takeaways: [
      'Clarity around shipping and returns removes more hesitation than flashy countdown timers.',
      'Always audit your storefront on a mid-range mobile phone over real cellular data.',
      'Small friction removals across the funnel compound into stronger conversion efficiency.',
    ],
  },
];

export const MUSIC_TRACKS: MusicTrack[] = [
  {
    id: 'marine-drive-lofi',
    title: 'Marine Drive After Rain',
    artist: 'Study Desk Sessions',
    duration: '3:14',
    coverFrom: '#0A3D91',
    coverTo: '#6EC1E4',
    accent: '#93C5FD',
    audioSrc: '', // Add your MP3 URL later
  },
  {
    id: 'late-night-strategy',
    title: 'Midnight Deck',
    artist: 'Mumbai Tape Club',
    duration: '2:48',
    coverFrom: '#1E1B4B',
    coverTo: '#3B82F6',
    accent: '#A5B4FC',
    audioSrc: '', // Add your MP3 URL later
  },
  {
    id: 'monsoon-coffee',
    title: 'Monsoon Coffee Loop',
    artist: 'Quiet Hours FM',
    duration: '3:32',
    coverFrom: '#0F172A',
    coverTo: '#0D9488',
    accent: '#5EEAD4',
    audioSrc: '', // Add your MP3 URL later
  },
];

export const SERVICES: ServiceItem[] = [
  {
    number: '01',
    title: 'Digital Marketing & Growth',
    description:
      'Full-funnel campaigns, local brand positioning, and performance tracking tailored to real revenue goals.',
  },
  {
    number: '02',
    title: 'Brand Strategy & E-Commerce',
    description:
      'Turning local businesses and D2C concepts into clear positioning systems and scalable digital storefronts.',
  },
  {
    number: '03',
    title: 'Content & Video Production',
    description:
      'High-retention video editing and visual storytelling built for attention across Instagram Reels, YouTube, and paid ads.',
  },
  {
    number: '04',
    title: 'Business Analytics & AI',
    description:
      'Data-backed decisions, KPI dashboards, and practical AI-assisted workflows that save time without sacrificing quality.',
  },
];

export const CASE_STUDIES: CaseStudy[] = [
  {
    id: 'local-transformation',
    number: '01',
    title: 'Local Business Digital Transformation',
    category: 'Agency Execution · Local SEO',
    timeframe: '10 Weeks · Mumbai',
    clientType: 'Independent Cafe & Retail Studio',
    summary:
      'Repositioned a walk-in neighborhood brand into a discoverable, content-led business across Google Maps, Instagram Reels, and WhatsApp ordering.',
    challenge:
      'Heavy dependence on weekend footfall with inconsistent social presence, outdated business listings, and no structured repeat-customer funnel.',
    approach: [
      'Rebuilt Google Business Profile with keyword-aligned categories, product catalog, and geo-tagged visual assets.',
      'Designed a 12-video monthly Reels calendar filmed on mobile and edited for high first-3-second retention.',
      'Connected Instagram DMs and QR table cards to a simple WhatsApp broadcast flow for weekday promotions.',
    ],
    outcomes: [
      { label: 'Discovery Reach', value: '3.4×' },
      { label: 'Profile Actions', value: '+162%' },
      { label: 'Repeat Inquiries', value: '+48%' },
    ],
    tools: ['Instagram Reels', 'Google Business Profile', 'Premiere Pro', 'GA4'],
  },
  {
    id: 'd2c-paid-funnel',
    number: '02',
    title: 'D2C Paid Growth Funnel',
    category: 'Performance Marketing · Meta Ads',
    timeframe: '8 Weeks · Concept & Launch',
    clientType: 'Emerging Apparel & Accessories Brand',
    summary:
      'Structured a full-funnel Meta Ads testing matrix pairing hook-driven short-form video creatives with warm retargeting sequences.',
    challenge:
      'Rising CPMs and flat click-through rates caused by running a single static product creative across cold audiences.',
    approach: [
      'Segmented TOF, MOF, and BOF ad sets with distinct creative angles: problem-solution, founder story, and social proof.',
      'Edited 9 modular creative variants with swapped opening 3-second hooks to isolate attention drivers quickly.',
      'Implemented weekly creative fatigue reviews using thumb-stop ratio, hold rate, and outbound CTR.',
    ],
    outcomes: [
      { label: 'Outbound CTR', value: '2.6%' },
      { label: 'Cost per Click', value: '-34%' },
      { label: 'Creative Variants', value: '9 Tests' },
    ],
    tools: ['Meta Ads Manager', 'After Effects', 'Figma', 'GA4'],
  },
  {
    id: 'ecommerce-cro-audit',
    number: '03',
    title: 'E-Commerce Conversion Audit',
    category: 'CRO · Shopify UX',
    timeframe: '3 Weeks · Storefront Review',
    clientType: 'Specialty Consumer Storefront',
    summary:
      'Conducted a mobile-first funnel audit identifying friction between product discovery, PDP trust cues, and checkout completion.',
    challenge:
      'Healthy mobile traffic arriving from paid social, yet steep drop-offs between product page views and add-to-cart events.',
    approach: [
      'Mapped session drop-off points across landing page, collection filter, PDP gallery, and slide-out cart drawer.',
      'Redesigned above-the-fold product hierarchy to elevate delivery timelines, sizing clarity, and verified reviews.',
      'Simplified mobile sticky CTA placement and trimmed redundant form fields at checkout.',
    ],
    outcomes: [
      { label: 'UX Friction Fixes', value: '18 Items' },
      { label: 'Mobile Speed Gain', value: '+24 pts' },
      { label: 'Checkout Steps', value: '5 → 3' },
    ],
    tools: ['Shopify', 'Figma', 'Google Analytics 4', 'Hotjar'],
  },
  {
    id: 'marketing-analytics-dashboard',
    number: '04',
    title: 'Marketing Analytics Dashboard',
    category: 'Business Analytics · BI',
    timeframe: '4 Weeks · BBA Capstone',
    clientType: 'Multi-Channel Campaign Reporting',
    summary:
      'Built an executive KPI dashboard uniting ad spend, organic content reach, and storefront conversions into a single weekly decision view.',
    challenge:
      'Channel metrics lived in scattered spreadsheets across Meta, GA4, and Shopify, slowing weekly budget reallocation decisions.',
    approach: [
      'Standardized UTM naming conventions and revenue attribution definitions across organic and paid campaigns.',
      'Modeled channel efficiency metrics in Power BI: blended CAC, MER, cohort retention, and creative ROI.',
      'Added automated summary callouts using AI-assisted prompts to draft concise Monday review notes.',
    ],
    outcomes: [
      { label: 'Reporting Time', value: '-70%' },
      { label: 'Unified KPIs', value: '14 Metrics' },
      { label: 'Data Sources', value: '4 Channels' },
    ],
    tools: ['Power BI', 'Google Analytics 4', 'Excel', 'AI Workflows'],
  },
];

export const NOTE_SECTIONS: NoteSection[] = [
  {
    id: 'about',
    group: 'ABOUT',
    title: 'About',
    subtitle: 'My story & approach',
    updatedAt: 'Updated Today · Mumbai',
  },
  {
    id: 'experience',
    group: 'ABOUT',
    title: 'Experience',
    subtitle: 'What I bring to the table',
    updatedAt: 'Agency & Freelance',
  },
  {
    id: 'toolkit',
    group: 'ABOUT',
    title: 'Toolkit',
    subtitle: 'Tools I work with',
    updatedAt: '9 Core Platforms',
  },
  {
    id: 'services',
    group: 'WORK WITH ME',
    title: 'Services',
    subtitle: 'Ways we can work together',
    updatedAt: '4 Focus Areas',
  },
  {
    id: 'contact',
    group: 'WORK WITH ME',
    title: 'Contact',
    subtitle: 'Start a conversation',
    updatedAt: 'Direct & Booking',
  },
];

export const TOOLKIT_GROUPS = [
  {
    category: 'Analytics & Performance',
    tools: ['Google Analytics 4', 'Meta Ads', 'Power BI'],
  },
  {
    category: 'Storefronts & Design',
    tools: ['Shopify', 'Figma'],
  },
  {
    category: 'Video, Motion & Creative',
    tools: ['Adobe Premiere Pro', 'After Effects', 'Photoshop'],
  },
  {
    category: 'Automation & Leverage',
    tools: ['AI Workflows'],
  },
];

export const RESUME_DATA = {
  education: [
    {
      degree: 'BBA in Digital Business',
      institution: 'K.P.B. Hinduja College of Commerce / IIDE',
      location: 'Mumbai, India',
      period: 'Pursuing',
      focus: 'Digital Marketing, E-Commerce Strategy, Business Analytics, Consumer Behavior & AI Applications.',
    },
  ],
  experience: [
    {
      role: 'Co-Founder & Digital Strategist',
      org: 'Mumbai Digital Marketing Agency',
      period: 'Current',
      points: [
        'Partner with local cafes, studios, and growing retail brands to scale digital reach and customer acquisition.',
        'Plan full-funnel social media, short-form content, and Meta Ads campaigns backed by weekly performance tracking.',
        'Translate business goals into sharp visual assets, landing experiences, and clear client reporting.',
      ],
    },
    {
      role: 'Freelance Creative & Digital Specialist',
      org: 'Independent · superdragon.in',
      period: 'Ongoing',
      points: [
        'Produce high-retention video edits, motion sequences, and social creatives built for scroll-stopping performance.',
        'Support brand launches with Figma layouts, Shopify storefront audits, and AI-assisted production workflows.',
      ],
    },
  ],
  skills: [
    'Digital Marketing & Paid Funnels',
    'Brand Positioning & Local SEO',
    'E-Commerce & Conversion Audits',
    'Video Editing & Motion Graphics',
    'GA4 & Power BI Reporting',
    'AI Workflows & Automation',
  ],
  tools: [
    'Google Analytics 4',
    'Meta Ads',
    'Shopify',
    'Power BI',
    'Adobe Premiere Pro',
    'After Effects',
    'Photoshop',
    'Figma',
    'AI Workflows',
  ],
};
