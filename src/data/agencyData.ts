import tplSaasCloudImg from '../assets/images/tpl_saas_cloud_1795862653707.jpg';
import tplLuxuryRetailImg from '../assets/images/project_nordic_retail_1795186902514.jpg';
import tplClinicPortalImg from '../assets/images/project_medflow_portal_1795186901557.jpg';
import tplFintechImg from '../assets/images/tpl_fintech_terminal_1795862654068.jpg';
import tplHospitalityImg from '../assets/images/tpl_hospitality_dining_1795862655320.jpg';
import tplArchitectureImg from '../assets/images/tpl_architecture_studio_1795862654597.jpg';
import tplAiDevImg from '../assets/images/project_nexus_automation_1795186902144.jpg';
import tplRealEstateImg from '../assets/images/tpl_real_estate_1795862655257.jpg';
import tplFitnessImg from '../assets/images/tpl_fitness_club_1795862655258.jpg';
import type { PageId } from '../data/seoRoutes';

export const BRAND_IDENTITY = {
  name: 'GVX TECH',
  tagline: 'Ideas Into Digital Reality.',
  positioning: 'A global digital technology and software development partner.',
  message: 'Building Digital Experiences Without Boundaries.',
  email: 'gvxtechnologies@gmail.com',
  phones: [
    { display: '+91-8138837419', href: 'tel:+918138837419' },
    { display: '+91-7306123890', href: 'tel:+917306123890' },
  ],
  whatsappHref: 'https://wa.me/918138837419',
  closingCta: {
    heading: 'Ready to Build Something Better?',
    description:
      'Your next big idea deserves the right technology. Let’s turn your vision into reality.',
    ctaLabel: 'Let’s Talk About Your Project.',
  },
} as const;

export const ABOUT_CONTENT = {
  heading: 'A Technology Partner for Ambitious Businesses.',
  paragraphs: [
    'At GVX TECH, we believe every business deserves technology that works smarter.',
    'We combine creative design, modern development and intelligent automation to build digital solutions that solve real business challenges.',
    'From your first website to a complete business management platform, we turn ideas into meaningful digital experiences.',
  ],
} as const;

export const WHY_CHOOSE_GVX = {
  heading: 'More Than Just Development. We Build Solutions.',
  items: [
    {
      index: '01',
      title: 'Tailored to your business requirements.',
      detail: 'Every platform is scoped around your exact operational model rather than forced into rigid generic moulds.',
    },
    {
      index: '02',
      title: 'Modern and user-friendly designs.',
      detail: 'Clean typographic hierarchy and intuitive user journeys engineered to build immediate trust with visitors.',
    },
    {
      index: '03',
      title: 'Mobile-first development.',
      detail: 'Responsive layouts, fast touch targets, and smooth interaction performance across smartphones, tablets, and desktops.',
    },
    {
      index: '04',
      title: 'Scalable technology.',
      detail: 'Modular codebases and clean API boundaries ready to expand cleanly as customer demand and team complexity increase.',
    },
    {
      index: '05',
      title: 'Affordable solutions for growing businesses.',
      detail: 'Structured milestone delivery allowing emerging brands to launch quickly and expand capabilities over time.',
    },
    {
      index: '06',
      title: 'Ongoing technical support.',
      detail: 'Dedicated post-launch guidance, performance monitoring, security updates, and continuous feature evolution.',
    },
  ],
} as const;

export const LONG_TERM_PARTNER = {
  title: 'Long-Term Technology Partner',
  detail: 'Support your business as it evolves, expands and embraces new technology.',
} as const;

export const PARTNERSHIP_ADVANTAGES = [
  {
    index: '07',
    kicker: 'Automation Solutions',
    title: 'Smart Business Automation',
    detail:
      'We develop intelligent business automation solutions that reduce repetitive tasks, streamline workflows, improve efficiency, and help businesses manage their operations more effectively.',
  },
  {
    index: '08',
    kicker: 'Ongoing Partnership',
    title: 'Reliable Support & Long-Term Partnership',
    detail:
      "Our relationship doesn't end with project delivery. We believe in continuous improvement, reliable technical support, and long-term partnerships that help your business grow with changing technology.",
  },
] as const;

export const DIGITAL_FUTURE_CONTENT = {
  heading: "Let's Build Your Digital Future",
  paragraphs: [
    'Whether you are a startup, small business, established company, clinic, restaurant, or e-commerce brand, GVX Tech provides digital solutions designed to meet your business goals.',
    'From professional website development to advanced business automation, we bring technology, creativity, and strategy together to move your business forward.',
  ],
  signature: 'GVX Tech – Innovating Today. Empowering Tomorrow.',
} as const;

export const ABOUT_PARTNERSHIP_CARDS = [
  ...WHY_CHOOSE_GVX.items.map((item) => ({
    index: item.index,
    kicker: 'Why GVX TECH',
    title: item.title,
    detail: item.detail,
  })),
  ...PARTNERSHIP_ADVANTAGES,
] as const;

export const PROCESS_STEPS = [
  {
    step: '01',
    title: 'Discover',
    summary: 'Understand business goals and challenges.',
  },
  {
    step: '02',
    title: 'Strategise',
    summary: 'Create the right solution and design direction.',
  },
  {
    step: '03',
    title: 'Develop',
    summary: 'Transform the approved concept into a working digital product.',
  },
  {
    step: '04',
    title: 'Launch',
    summary: 'Test, optimise and launch.',
  },
  {
    step: '05',
    title: 'Grow',
    summary: 'Improve and scale as the business evolves.',
  },
] as const;

export interface ServiceItem {
  id: string;
  routeId: PageId;
  index: string;
  title: string;
  headline: string;
  description: string;
  longDescription: string;
  deliverables: string;
  iconName: 'globe' | 'layers' | 'smartphone' | 'trending' | 'workflow' | 'cpu';
  keywordTheme: string;
  capabilities: { title: string; detail: string }[];
  outcomes: string[];
  idealFor: string[];
  relatedServices: PageId[];
}

export const SERVICES: ServiceItem[] = [
  {
    id: 'website-development',
    routeId: 'website-development',
    index: '01',
    title: 'Website Development',
    headline: 'Custom Website Development Company Built for Conversion & Speed',
    description:
      'Beautiful, responsive and high-performing websites designed to turn visitors into customers.',
    longDescription:
      'As a website development company focused on clarity and speed, GVX TECH delivers professional web design services ranging from executive brand websites and high-converting landing pages to full e-commerce website development architectures.',
    deliverables: 'Responsive Web Design · Landing Pages · E-commerce Storefronts',
    iconName: 'globe',
    keywordTheme: 'Website Development Company & Professional Web Design Services',
    capabilities: [
      {
        title: 'Custom Business Websites',
        detail: 'Bespoke visual systems, accessible semantic HTML, and crisp brand storytelling structured to convert enquiries.',
      },
      {
        title: 'E-commerce Website Development',
        detail: 'High-speed product catalogs, intuitive cart flows, and streamlined mobile checkouts engineered for conversion.',
      },
      {
        title: 'Performance & Technical SEO Foundations',
        detail: 'Lean asset loading, clean URL architecture, structured data, and Core Web Vitals engineering from day one.',
      },
      {
        title: 'Interactive Brand Experiences',
        detail: 'Purposeful motion and spatial 3D accents that elevate brand memorability without sacrificing page speed.',
      },
    ],
    outcomes: [
      'Mobile-first responsive experience across all screen sizes',
      'Clean semantic structure ready for search indexing',
      'Clear conversion funnels and lead capture paths',
      'Maintainable, future-ready frontend architecture',
    ],
    idealFor: ['Growing businesses launching online', 'Brands outgrowing slow templates', 'Retailers needing modern storefronts'],
    relatedServices: ['digital-marketing', 'web-app-development', 'industries-retail-ecommerce' as PageId],
  },
  {
    id: 'web-applications',
    routeId: 'web-app-development',
    index: '02',
    title: 'Web Applications',
    headline: 'Custom Web Application Development Built Around Real Workflows',
    description:
      'Custom-built applications that streamline workflows, manage operations and simplify complex processes.',
    longDescription:
      'Our custom web application development services turn fragmented spreadsheets and manual tools into secure, role-based browser platforms tailored to how your team and customers actually work.',
    deliverables: 'Client Portals · Operational Dashboards · Cloud Platforms',
    iconName: 'layers',
    keywordTheme: 'Custom Web Application Development',
    capabilities: [
      {
        title: 'Role-Based Client & Staff Portals',
        detail: 'Secure login portals where customers manage bookings, files, orders, and account requests effortlessly.',
      },
      {
        title: 'Operational Dashboards & Reporting',
        detail: 'Real-time visibility into tasks, bookings, revenue pipelines, and operational bottlenecks in one unified view.',
      },
      {
        title: 'API & Third-Party System Integration',
        detail: 'Clean synchronization across payment gateways, accounting tools, calendars, and external service APIs.',
      },
      {
        title: 'Scalable Multi-Tenant SaaS Architecture',
        detail: 'Type-safe backend and frontend architecture structured to support growing user volumes cleanly.',
      },
    ],
    outcomes: [
      'Consolidates disconnected tools into one intuitive browser platform',
      'Reduces manual data re-entry and operational errors',
      'Fast, responsive interface across desktop and tablet teams',
      'Built for iterative expansion as product needs evolve',
    ],
    idealFor: ['Service businesses managing bookings & clients', 'SaaS startups shipping V1/V2 products', 'Operations teams replacing spreadsheets'],
    relatedServices: ['custom-software', 'business-automation', 'mobile-app-development'],
  },
  {
    id: 'mobile-applications',
    routeId: 'mobile-app-development',
    index: '03',
    title: 'Mobile Applications',
    headline: 'Mobile App Development Company for Android & iOS Experiences',
    description:
      'Intuitive mobile experiences that keep your business connected with customers anywhere.',
    longDescription:
      'As a mobile app development company, GVX TECH designs and builds Android and iOS mobile applications focused on responsive performance, clear onboarding, and seamless connection to your web and backend platforms.',
    deliverables: 'Android & iOS Apps · Companion Platforms · Push & Booking Flows',
    iconName: 'smartphone',
    keywordTheme: 'Mobile App Development Company',
    capabilities: [
      {
        title: 'Cross-Platform & Native Mobile Delivery',
        detail: 'Consistent user experiences across Android and iOS devices with streamlined maintenance and unified logic.',
      },
      {
        title: 'Customer Booking & Loyalty Apps',
        detail: 'Appointment booking, instant status updates, digital passes, and friction-free mobile account access.',
      },
      {
        title: 'Field & Operations Companion Apps',
        detail: 'Mobile interfaces allowing teams on the move to inspect schedules, update statuses, and sync records.',
      },
      {
        title: 'Unified Backend Synchronization',
        detail: 'Real-time synchronization between your mobile application, web dashboard, and customer CRM.',
      },
    ],
    outcomes: [
      'Thumb-friendly navigation and accessible mobile ergonomics',
      'Direct customer engagement channel on Android and iOS',
      'Synchronized state with your website and internal software',
      'Structured release roadmap from prototype to app store launch',
    ],
    idealFor: ['Consumer & hospitality brands', 'Startups launching mobile-first products', 'Field service and clinic teams'],
    relatedServices: ['web-app-development', 'website-development', 'custom-software'],
  },
  {
    id: 'digital-marketing-seo',
    routeId: 'digital-marketing',
    index: '04',
    title: 'Digital Marketing & SEO',
    headline: 'Technical SEO Services & Growth Architecture That Converts',
    description:
      'Improve your online visibility, attract the right audience and generate meaningful leads.',
    longDescription:
      'Great engineering deserves to be found. Our SEO services and digital marketing strategies combine clean technical search optimisation, keyword-structured landing pages, and conversion architecture to help qualified prospects discover your business.',
    deliverables: 'Technical SEO · Search Architecture · Conversion Optimization',
    iconName: 'trending',
    keywordTheme: 'SEO Services & Digital Growth Strategy',
    capabilities: [
      {
        title: 'Technical SEO & Crawl Architecture',
        detail: 'Semantic HTML hierarchy, XML sitemaps, canonical hygiene, structured schema markup, and fast Core Web Vitals.',
      },
      {
        title: 'Search-Intent Service & Location Pages',
        detail: 'Dedicated landing pages structured around real buyer intent without keyword stuffing or duplicate copy.',
      },
      {
        title: 'Conversion Rate & Funnel Refinement',
        detail: 'Clear messaging hierarchy, trust cues, and low-friction enquiry paths that turn organic visits into leads.',
      },
      {
        title: 'Analytics & Performance Measurement',
        detail: 'Clean goal tracking and search performance diagnostics focused on real enquiry quality over vanity impressions.',
      },
    ],
    outcomes: [
      'Stronger organic discoverability across search engines',
      'Structured metadata, canonical URLs, and schema markup',
      'Higher lead clarity from search-aligned landing pages',
      'Aligned technical performance and content readability',
    ],
    idealFor: ['Local clinics, restaurants & retailers', 'B2B service companies seeking inbound leads', 'Growing brands scaling online visibility'],
    relatedServices: ['website-development', 'business-automation', 'industries-small-business' as PageId],
  },
  {
    id: 'business-automation',
    routeId: 'business-automation',
    index: '05',
    title: 'Business Automation',
    headline: 'Business Process Automation Built to Eliminate Repetitive Work',
    description:
      'Reduce repetitive work with intelligent workflows, integrated systems and automated processes.',
    longDescription:
      'Manual handoffs slow growing companies down. Our business process automation solutions connect your intake forms, CRM pipelines, scheduling calendars, notifications, and billing systems into reliable automated workflows.',
    deliverables: 'Workflow Orchestration · Lead Routing · Automated Reporting',
    iconName: 'workflow',
    keywordTheme: 'Business Process Automation',
    capabilities: [
      {
        title: 'Lead Capture & Intake Automation',
        detail: 'Automatically validate enquiries, assign service categories, route alerts, and trigger timely follow-ups.',
      },
      {
        title: 'Cross-Platform System Integration',
        detail: 'Connect websites, calendars, email workflows, invoicing software, and inventory records cleanly via APIs.',
      },
      {
        title: 'Automated Billing & Status Notifications',
        detail: 'Eliminate manual reminders and repetitive status emails with event-driven operational triggers.',
      },
      {
        title: 'Operational Workflow Auditing',
        detail: 'Identify high-friction manual steps across departments and replace them with dependable automated sequences.',
      },
    ],
    outcomes: [
      'Fewer manual handoffs and copy-paste errors',
      'Faster response times for incoming customer enquiries',
      'Connected data flow between marketing, sales, and delivery',
      'More team time dedicated to high-value customer work',
    ],
    idealFor: ['Teams drowning in repetitive admin work', 'Clinics & hospitality venues automating bookings', 'Growing SMBs connecting legacy tools'],
    relatedServices: ['custom-software', 'web-app-development', 'digital-marketing'],
  },
  {
    id: 'custom-business-software',
    routeId: 'custom-software',
    index: '06',
    title: 'Custom Business Software',
    headline: 'Custom Software Development & CRM Systems Tailored to Your Operations',
    description:
      'Tailored CRM, inventory, billing and management systems built around your business needs.',
    longDescription:
      'Off-the-shelf software forces your team to adapt to someone else’s rules. GVX TECH delivers custom software development—including custom CRM software development, inventory tracking, billing automation, and internal management systems built specifically for your business.',
    deliverables: 'Custom CRM · Inventory & Billing · Management Platforms',
    iconName: 'cpu',
    keywordTheme: 'Custom Software Development & Custom CRM Software Development',
    capabilities: [
      {
        title: 'Custom CRM Software Development',
        detail: 'Customer pipelines, account histories, quote tracking, and follow-up workflows built strictly around your sales cycle.',
      },
      {
        title: 'Inventory & Order Management Systems',
        detail: 'Real-time stock visibility, supplier tracking, multi-location sync, and streamlined fulfilment workflows.',
      },
      {
        title: 'Billing, Invoicing & Operations Portals',
        detail: 'Unified invoicing, recurring billing logic, role permissions, and executive operational summaries.',
      },
      {
        title: 'Legacy Replacement & System Modernization',
        detail: 'Migrate fragile spreadsheets or outdated internal tools into clean, browser-accessible software.',
      },
    ],
    outcomes: [
      'Software designed cleanly around your exact business rules',
      'No unnecessary seat fees for unused generic features',
      'Unified source of truth across customers, stock, and billing',
      'Maintainable architecture you own and evolve on your schedule',
    ],
    idealFor: ['Businesses outgrowing off-the-shelf CRMs', 'Retailers & distributors needing custom inventory sync', 'Service firms unifying scheduling and billing'],
    relatedServices: ['web-app-development', 'business-automation', 'website-development'],
  },
];

export interface IndustryItem {
  id: string;
  routeId: PageId;
  title: string;
  summary: string;
  capability: string;
  headline: string;
  longSummary: string;
  challenges: string[];
  solutions: { title: string; detail: string }[];
  recommendedServices: PageId[];
}

export const INDUSTRIES: IndustryItem[] = [
  {
    id: 'healthcare',
    routeId: 'industries-healthcare',
    title: 'Healthcare & Dental Clinics',
    summary:
      'Digital patient intake, online appointment scheduling, clinic websites, and calm clinical portals.',
    capability: 'Patient Portals & Booking',
    headline: 'Digital Websites & Operational Software for Healthcare & Dental Clinics',
    longSummary:
      'Modern clinics need clear patient communication, effortless online booking, and streamlined front-desk workflows. GVX TECH builds accessible clinic websites, digital intake forms, and custom scheduling systems designed around patient trust.',
    challenges: [
      'High phone volume from manual appointment booking and rescheduling',
      'Outdated clinic websites that feel confusing on mobile devices',
      'Paper-based or repetitive pre-visit patient intake forms',
    ],
    solutions: [
      {
        title: 'Patient-Friendly Clinic Websites',
        detail: 'Clean practitioner directories, treatment guides, insurance clarity, and local SEO structure.',
      },
      {
        title: 'Online Appointment & Recall Workflows',
        detail: 'Guided booking steps with automated confirmations and reminder notifications.',
      },
      {
        title: 'Digital Intake & Clinic Operations Tools',
        detail: 'Structured pre-visit forms and calm staff dashboards that reduce reception bottlenecks.',
      },
    ],
    recommendedServices: ['website-development', 'web-app-development', 'business-automation'],
  },
  {
    id: 'hospitality',
    routeId: 'industries-restaurants-bakeries',
    title: 'Restaurants, Cafés & Bakeries',
    summary:
      'Fast digital menus, table reservations, direct pickup ordering, and automated guest retention.',
    capability: 'Menus, Tables & Direct Orders',
    headline: 'High-Converting Websites & Ordering Flows for Restaurants, Cafés & Bakeries',
    longSummary:
      'Hungry guests decide in seconds on mobile. We design inviting digital storefronts, seasonal menu experiences, table reservation flows, and direct pickup systems so food brands own their guest relationships without third-party friction.',
    challenges: [
      'Slow PDF menus that frustrate smartphone visitors',
      'Dependence on third-party marketplaces cutting into direct margins',
      'Manual handling of catering enquiries, bakery pre-orders, and table bookings',
    ],
    solutions: [
      {
        title: 'Mobile-First Restaurant & Bakery Websites',
        detail: 'Rich visual menu browsing with dietary filters, opening hours, and multi-location clarity.',
      },
      {
        title: 'Direct Ordering & Custom Pre-Order Forms',
        detail: 'Streamlined cake pre-orders, catering enquiries, and pickup time-slot selection.',
      },
      {
        title: 'Reservation & Guest Workflow Automation',
        detail: 'Instant booking confirmations and automated enquiry routing to kitchen or floor managers.',
      },
    ],
    recommendedServices: ['website-development', 'digital-marketing', 'business-automation'],
  },
  {
    id: 'travel-hospitality',
    routeId: 'industries-travel-hospitality',
    title: 'Travel & Hospitality',
    summary:
      'Direct booking websites, itinerary portals, and streamlined guest concierge experiences.',
    capability: 'Direct Booking & Itineraries',
    headline: 'Direct Booking Platforms & Guest Software for Travel & Hospitality',
    longSummary:
      'Boutique hotels, tour operators, and travel brands rely on seamless discovery and trust before booking. GVX TECH creates responsive booking journeys, digital itinerary companions, and automated reservation workflows.',
    challenges: [
      'High OTA commission costs from weak direct booking experiences',
      'Fragmented communication between enquiry, confirmation, and trip arrival',
      'Complex multi-day package or room availability presentation on mobile',
    ],
    solutions: [
      {
        title: 'Direct Booking Brand Websites',
        detail: 'Immersive destination and property showcases engineered to convert lookers into direct bookings.',
      },
      {
        title: 'Custom Itinerary & Guest Portals',
        detail: 'Centralized web and mobile access to schedules, check-in notes, and local recommendations.',
      },
      {
        title: 'Automated Enquiry & Concierge Systems',
        detail: 'Structured group tour quotes, availability triage, and pre-arrival email automation.',
      },
    ],
    recommendedServices: ['website-development', 'mobile-app-development', 'web-app-development'],
  },
  {
    id: 'retail',
    routeId: 'industries-retail-ecommerce',
    title: 'Retail & E-commerce',
    summary:
      'E-commerce website development engineered for fast discovery, unified stock, and clean checkout.',
    capability: 'Online Storefronts & Inventory',
    headline: 'E-Commerce Website Development & Inventory Systems for Modern Retail',
    longSummary:
      'Every second of storefront friction costs sales. We deliver fast custom storefronts, intuitive product filtering, and connected inventory and billing software tailored to growing retail brands.',
    challenges: [
      'Sluggish template storefronts with low mobile checkout completion',
      'Disconnected online orders and warehouse or in-store stock counts',
      'Weak search visibility across category and product landing pages',
    ],
    solutions: [
      {
        title: 'Custom E-commerce Website Development',
        detail: 'Fast collection browsing, clean product detail pages, and frictionless checkout flows.',
      },
      {
        title: 'Custom Inventory & Order Software',
        detail: 'Unified stock management, supplier tracking, and automated fulfillment alerts.',
      },
      {
        title: 'E-commerce Technical SEO',
        detail: 'Clean category hierarchy, structured schema, and fast loading tuned for organic shoppers.',
      },
    ],
    recommendedServices: ['website-development', 'custom-software', 'digital-marketing'],
  },
  {
    id: 'smb',
    routeId: 'industries-small-business',
    title: 'Small and Medium Businesses',
    summary:
      'Affordable, scalable websites, custom CRM pipelines, and automation systems built to grow.',
    capability: 'Growth & Operations Systems',
    headline: 'Scalable Websites, CRM & Process Automation for Small & Medium Businesses',
    longSummary:
      'Growing businesses need dependable digital systems without enterprise overhead. GVX TECH partners with ambitious SMBs to build conversion-focused websites, lead automation, and tailored management software that scales cleanly.',
    challenges: [
      'Scattered leads lost across spreadsheets, inboxes, and chat messages',
      'Outdated web presence that undersells the quality of the business',
      'Manual quoting, invoicing, and follow-up tasks consuming team hours',
    ],
    solutions: [
      {
        title: 'High-Performing Business Websites',
        detail: 'Clear service positioning, search-ready structure, and intuitive enquiry capture.',
      },
      {
        title: 'Custom CRM & Lead Pipelines',
        detail: 'Track every prospect, proposal, and project milestone in one straightforward workspace.',
      },
      {
        title: 'Business Process Automation',
        detail: 'Connect intake forms, notifications, scheduling, and billing seamlessly.',
      },
    ],
    recommendedServices: ['website-development', 'business-automation', 'custom-software'],
  },
  {
    id: 'professional-services',
    routeId: 'industries-professional-services',
    title: 'Professional Services',
    summary:
      'Authority websites, client onboarding portals, and billing automation for advisory and service firms.',
    capability: 'Client Portals & Workflows',
    headline: 'Digital Platforms & Client Portals for Professional Services Firms',
    longSummary:
      'Consultancies, legal practices, accounting firms, and technical advisors win work on credibility and responsiveness. We create composed executive websites and secure client portals that simplify onboarding and project delivery.',
    challenges: [
      'Generic brochure sites that fail to articulate specialized expertise',
      'Back-and-forth emails required to onboard clients and collect documents',
      'Disconnected time, milestone, and billing administration',
    ],
    solutions: [
      {
        title: 'Executive Brand & Service Websites',
        detail: 'Clear practice area pages, structured case overviews, and search-optimised positioning.',
      },
      {
        title: 'Client Onboarding & Document Portals',
        detail: 'Branded web applications for proposals, intake checklists, and milestone visibility.',
      },
      {
        title: 'Automated Intake & Billing Sync',
        detail: 'Route consultation requests by practice area and automate recurring admin workflows.',
      },
    ],
    recommendedServices: ['web-app-development', 'website-development', 'digital-marketing'],
  },
];

export interface PricingModel {
  index: string;
  tier: string;
  title: string;
  summary: string;
  bestFor: string;
  timeline: string;
  included: string[];
  topicPrefill: string;
}

export const PRICING_MODELS: PricingModel[] = [
  {
    index: '01',
    tier: 'Website Launch',
    title: 'Business Website & SEO Foundation',
    summary:
      'Designed for growing companies seeking a responsive, fast-loading brand website built to turn visitors into enquiries.',
    bestFor: 'Startups, clinics, hospitality venues & local service brands',
    timeline: 'Focused milestone delivery',
    included: [
      'Custom responsive UI & mobile-first architecture',
      'Core pages tailored around services, industries & enquiry conversion',
      'Technical SEO setup, canonical hygiene, sitemap & structured schema',
      'Accessible semantic HTML & performance optimisation',
    ],
    topicPrefill: 'Pricing Model: Business Website & SEO Foundation',
  },
  {
    index: '02',
    tier: 'Custom Build',
    title: 'Web, Mobile App & Custom Software',
    summary:
      'End-to-end engineering for custom web applications, mobile platforms, CRM portals, inventory tools, and business automation.',
    bestFor: 'Ambitious companies digitising operations or launching SaaS/mobile products',
    timeline: 'Iterative sprint milestones',
    included: [
      'Discovery & system architecture blueprint',
      'Custom web application, mobile app, or CRM/ERP workflow build',
      'Third-party API, calendar, payment, or automation integrations',
      'End-to-end testing, launch optimisation & post-launch handover',
    ],
    topicPrefill: 'Pricing Model: Custom Web, Mobile & Software Build',
  },
  {
    index: '03',
    tier: 'Growth Partner',
    title: 'Ongoing Engineering, SEO & Automation',
    summary:
      'Dedicated technical partnership providing continuous feature iteration, workflow automation, and search visibility growth.',
    bestFor: 'Established businesses scaling products and acquisition channels',
    timeline: 'Ongoing monthly partnership',
    included: [
      'Continuous product engineering and new module delivery',
      'Ongoing technical SEO improvements and conversion optimisation',
      'Workflow automation expansion as operations evolve',
      'Priority technical support, monitoring & performance tuning',
    ],
    topicPrefill: 'Pricing Model: Ongoing Growth & Engineering Partner',
  },
];

export interface WebsiteTemplateItem {
  id: string;
  index: string;
  category: string;
  layoutStyle: string;
  title: string;
  description: string;
  architectureNote: string;
  image?: string;
  alt: string;
  features: string[];
  stack: string[];
  highlights: { label: string; value: string }[];
}

export const GALLERY_TEMPLATES: WebsiteTemplateItem[] = [
  {
    id: 'tpl-saas-cloud',
    index: '01',
    category: 'SaaS & Cloud',
    layoutStyle: 'Interactive Pricing · Bento System',
    title: 'Aether SaaS Platform',
    description:
      'Conversion-engineered web application and software showcase featuring modular feature grids, tiered billing calculators, and live workspace tabs.',
    architectureNote:
      'Structured around clear product value propositions, technical trust blocks, and zero-friction demo booking.',
    image: tplSaasCloudImg,
    alt: 'Aether SaaS custom web application analytics and workspace UI built by GVX TECH',
    features: [
      'Monthly & annual pricing toggle with tier comparison matrix',
      'Interactive product module switcher with live status states',
      'Built-in security overview and conversion-focused footer',
    ],
    stack: ['React', 'TypeScript', 'Tailwind CSS', 'GSAP'],
    highlights: [
      { label: 'Architecture', value: 'Modular UI' },
      { label: 'Sections', value: '12 Blocks' },
      { label: 'Rendering', value: 'Edge Ready' },
    ],
  },
  {
    id: 'tpl-luxury-retail',
    index: '02',
    category: 'Retail & E-commerce',
    layoutStyle: 'Headless Storefront · Slide Cart',
    title: 'Veloce Commerce Store',
    description:
      'Editorial e-commerce website development system designed for fast product discovery, instant collection filtering, and slide-over checkout.',
    architectureNote:
      'Engineered to eliminate storefront bloat on mobile shoppers while spotlighting craftsmanship and product detail.',
    image: tplLuxuryRetailImg,
    alt: 'Veloce Commerce headless retail e-commerce website design by GVX TECH',
    features: [
      'Instant facet filtering by category, price, and availability',
      'Persistent slide-over cart drawer with live subtotal updates',
      'Lookbook split-layout collections and express checkout hooks',
    ],
    stack: ['React', 'TypeScript', 'Stripe Ready', 'Tailwind CSS'],
    highlights: [
      { label: 'Storefront', value: 'Headless' },
      { label: 'Checkout Flow', value: '2 Steps' },
      { label: 'Layout Modes', value: 'Grid & Rail' },
    ],
  },
  {
    id: 'tpl-clinic-portal',
    index: '03',
    category: 'Healthcare & Dental Clinics',
    layoutStyle: 'Patient Intake · Slot Booking',
    title: 'MedFlow Clinic Portal',
    description:
      'Accessible clinical website and web portal uniting practitioner directories, real-time appointment booking, and guided patient intake.',
    architectureNote:
      'Prioritizes calm contrast, WCAG AA legibility, and clear step-by-step scheduling for patients across all devices.',
    image: tplClinicPortalImg,
    alt: 'MedFlow Healthcare and Dental Clinic patient scheduling portal designed by GVX TECH',
    features: [
      'Filterable specialist directory with availability slots',
      'Multi-step digital pre-visit intake and triage clarity',
      'Clinic location overview with hours and direct patient booking',
    ],
    stack: ['TypeScript', 'React', 'Accessible UI', 'REST API'],
    highlights: [
      { label: 'Accessibility', value: 'WCAG AA' },
      { label: 'Booking Steps', value: '3 Clear' },
      { label: 'Validation', value: 'Real-Time' },
    ],
  },
  {
    id: 'tpl-fintech-terminal',
    index: '04',
    category: 'Professional Services',
    layoutStyle: 'Tabular Telemetry · Trust Grid',
    title: 'Apex Wealth Advisory',
    description:
      'Precision professional services website pairing structured advisory pillars, transparent fee tables, and secure client onboarding.',
    architectureNote:
      'Balances institutional clarity with disciplined numeric typography and restrained cobalt-and-slate surface hierarchy.',
    image: tplFintechImg,
    alt: 'Apex Wealth Advisory financial services dashboard and client web platform UI preview',
    features: [
      'Tabular performance comparison and fee transparency tables',
      'Interactive portfolio allocation and planning estimator',
      'Compliance-ready disclosures and advisor consultation booking',
    ],
    stack: ['TypeScript', 'React', 'Tabular CSS', 'Zod'],
    highlights: [
      { label: 'Data Layout', value: 'Tabular' },
      { label: 'Page Views', value: '8 Views' },
      { label: 'Onboarding', value: 'Guided' },
    ],
  },
  {
    id: 'tpl-hospitality-dining',
    index: '05',
    category: 'Restaurants & Hospitality',
    layoutStyle: 'Table Booking · Menu Index',
    title: 'Sora Dining & Booking',
    description:
      'Refined restaurant and hospitality website built for seasonal menus, real-time table reservations, catering enquiries, and bakery pre-orders.',
    architectureNote:
      'Guides guests straight from digital menu exploration to party-size reservation selection in seconds.',
    image: tplHospitalityImg,
    alt: 'Sora Dining and Booking restaurant cafe and hospitality reservation website preview',
    features: [
      'Categorized seasonal menu with dietary filter toggles',
      'Interactive reservation widget for date, seating, and party size',
      'Private event and catering inquiry form with capacity specifications',
    ],
    stack: ['React', 'TypeScript', 'Tailwind CSS', 'Motion'],
    highlights: [
      { label: 'Menu Sections', value: '6 Curated' },
      { label: 'Mobile UX', value: 'Thumb-First' },
      { label: 'Booking Flow', value: 'Streamlined' },
    ],
  },
  {
    id: 'tpl-architecture-studio',
    index: '06',
    category: 'Professional Services',
    layoutStyle: 'Monograph Grid · Spec Drawer',
    title: 'Monolith Studio Portfolio',
    description:
      'Minimalist editorial portfolio website tailored for architecture firms, design practices, and spatial consultants.',
    architectureNote:
      'Uses disciplined whitespace, hairline grid dividers, and clean project metadata indices without visual clutter.',
    image: tplArchitectureImg,
    alt: 'Monolith Studio Portfolio minimalist architectural website design preview',
    features: [
      'Curated project index with location, area, and completion year',
      'Specification sheets with material and structural notes',
      'Practice capabilities overview and consultation intake',
    ],
    stack: ['React', 'GSAP', 'Lenis', 'Tailwind CSS'],
    highlights: [
      { label: 'Typography', value: 'Editorial' },
      { label: 'Case Views', value: '6 Layouts' },
      { label: 'Smooth Scroll', value: 'Lenis' },
    ],
  },
  {
    id: 'tpl-ai-developer',
    index: '07',
    category: 'Custom Business Software',
    layoutStyle: 'API Workflow · Automation Hub',
    title: 'Nova Automation & CRM Core',
    description:
      'Custom software and automation workbench pairing role-based operational views, workflow orchestration, and API integrations.',
    architectureNote:
      'Built for businesses uniting CRM records, automated notifications, and developer APIs in one coherent platform.',
    image: tplAiDevImg,
    alt: 'Nova Automation and Custom CRM software dashboard interface built by GVX TECH',
    features: [
      'Multi-workflow trigger monitoring and CRM status pipelines',
      'Role-based operational views for sales and delivery teams',
      'API webhook configuration and usage breakdown',
    ],
    stack: ['TypeScript', 'React', 'Node.js', 'Tailwind CSS'],
    highlights: [
      { label: 'Workflows', value: 'Event-Driven' },
      { label: 'Theme Mode', value: 'Light / Dark' },
      { label: 'Access Control', value: 'Role-Based' },
    ],
  },
  {
    id: 'tpl-real-estate',
    index: '08',
    category: 'Travel & Hospitality',
    layoutStyle: 'Property Index · Tour Booking',
    title: 'Atelier Stays & Residences',
    description:
      'Hospitality and residence showcase featuring availability tables, location highlights, and private viewing or stay booking.',
    architectureNote:
      'Organizes floorplans, amenities, and booking dates cleanly so guests compare stays and book directly.',
    image: tplRealEstateImg,
    alt: 'Atelier Stays and Residences hospitality property booking website template preview',
    features: [
      'Interactive availability table with room and exposure filters',
      'Local transit, dining, and landmark proximity matrix',
      'Direct private viewing and stay enquiry scheduler',
    ],
    stack: ['React', 'TypeScript', 'Tailwind CSS', 'Booking Flow'],
    highlights: [
      { label: 'Filters', value: 'Instant' },
      { label: 'Spec Cards', value: 'Tabular' },
      { label: 'Enquiry Flow', value: 'Validated' },
    ],
  },
  {
    id: 'tpl-fitness-club',
    index: '09',
    category: 'Small & Medium Businesses',
    layoutStyle: 'Class Timetable · Passes',
    title: 'Kinetic Wellness Club',
    description:
      'Modern service-business web platform uniting live weekly schedules, coach rosters, and transparent membership passes.',
    architectureNote:
      'Pairs high-contrast schedule grids with effortless trial booking designed around mobile commuters.',
    image: tplFitnessImg,
    alt: 'Kinetic Wellness Club 7-day class schedule and membership website preview',
    features: [
      'Day-by-day timetable with discipline & intensity filters',
      'Coach specialty profiles and personal session request flow',
      'Membership comparison with instant trial pass signup',
    ],
    stack: ['React', 'TypeScript', 'Tailwind CSS', 'GSAP'],
    highlights: [
      { label: 'Schedule Grid', value: '7-Day' },
      { label: 'Mobile UX', value: 'Thumb-First' },
      { label: 'Pass Tiers', value: '3 Options' },
    ],
  },
  {
    id: 'tpl-creative-agency',
    index: '10',
    category: 'Website Development',
    layoutStyle: 'Interactive Stage · Lead Funnel',
    title: 'Orbit Digital Showcase',
    description:
      'Interactive brand website combining 3D capability showcases, clear service architecture, and friction-free project scoping.',
    architectureNote:
      'Connects strategic positioning directly to capability pages and an intuitive project enquiry brief.',
    alt: 'Orbit Digital Showcase custom interactive agency website UI built by GVX TECH',
    features: [
      '3D cylindrical capability showcase and interactive stage',
      'Structured engagement breakdown from launch site to software build',
      'Scoped project intake form with service pre-selection',
    ],
    stack: ['React', 'GSAP', 'Three.js', 'Tailwind CSS'],
    highlights: [
      { label: 'Conversion', value: 'Scoped Brief' },
      { label: '3D Stage', value: 'GSAP Arc' },
      { label: 'Theme Support', value: 'Light / Dark' },
    ],
  },
];

export const AGENCY_PILLARS = [
  {
    label: 'Strategy First',
    detail: 'Every product begins with business goals, operational realities, and measurable user needs.',
  },
  {
    label: 'Creative Craft',
    detail: 'Responsive interfaces, balanced typography, and interactive experiences without visual clutter.',
  },
  {
    label: 'Custom Engineering',
    detail: 'Modular websites, web apps, mobile platforms, and custom software built for long-term scale.',
  },
  {
    label: 'Intelligent Automation',
    detail: 'Connected workflows that reduce repetitive admin work across CRM, booking, and billing.',
  },
  {
    label: LONG_TERM_PARTNER.title,
    detail: LONG_TERM_PARTNER.detail,
  },
];
