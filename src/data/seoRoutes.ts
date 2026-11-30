export type PageId =
  | 'home'
  | 'about'
  | 'services'
  | 'website-development'
  | 'web-app-development'
  | 'mobile-app-development'
  | 'digital-marketing'
  | 'business-automation'
  | 'custom-software'
  | 'industries'
  | 'industries-healthcare'
  | 'industries-restaurants-bakeries'
  | 'industries-travel-hospitality'
  | 'industries-retail-ecommerce'
  | 'industries-small-business'
  | 'industries-professional-services'
  | 'portfolio'
  | 'pricing'
  | 'contact';

export type SchemaKind = 'website' | 'about' | 'collection' | 'service' | 'industry' | 'contact';

export interface FaqItem {
  question: string;
  answer: string;
}

export interface RouteSeoConfig {
  id: PageId;
  path: string;
  title: string;
  description: string;
  breadcrumbLabel: string;
  parentId?: PageId;
  schemaKind: SchemaKind;
  serviceName?: string;
  serviceDescription?: string;
  faqs?: FaqItem[];
  priority: string;
  changefreq: 'weekly' | 'monthly';
}

export const SITE_ORIGIN = 'https://gvxtech.com';

export const ROUTE_CONFIGS: RouteSeoConfig[] = [
  {
    id: 'home',
    path: '/',
    title: 'GVX TECH | Web Development & Digital Solutions',
    description:
      'GVX TECH delivers innovative web development, custom software, mobile apps, digital marketing and business automation solutions for businesses worldwide.',
    breadcrumbLabel: 'Home',
    schemaKind: 'website',
    priority: '1.0',
    changefreq: 'weekly',
  },
  {
    id: 'about',
    path: '/about/',
    title: 'About GVX TECH | Global Digital Technology Company',
    description:
      'Discover GVX TECH, a digital technology company creating innovative websites, custom software and intelligent digital solutions for businesses worldwide.',
    breadcrumbLabel: 'About',
    parentId: 'home',
    schemaKind: 'about',
    priority: '0.8',
    changefreq: 'monthly',
  },
  {
    id: 'services',
    path: '/services/',
    title: 'Services | Web, App, SEO & Custom Software | GVX TECH',
    description:
      'Explore GVX TECH services across website development, custom web applications, mobile apps, digital marketing, SEO, business automation and custom software.',
    breadcrumbLabel: 'Services',
    parentId: 'home',
    schemaKind: 'collection',
    faqs: [
      {
        question: 'What digital services does GVX TECH provide?',
        answer:
          'GVX TECH delivers end-to-end website development, custom web applications, Android and iOS mobile apps, digital marketing and technical SEO, business process automation, and custom software including CRM, inventory, and billing systems.',
      },
      {
        question: 'Can GVX TECH build custom software instead of using generic templates?',
        answer:
          'Yes. Every website, web portal, and internal business platform is designed and engineered around your exact operational workflows, conversion goals, and scalability requirements rather than forced into rigid templates.',
      },
      {
        question: 'How does GVX TECH manage projects from discovery to launch?',
        answer:
          'We follow a structured five-step process: Discover your business goals, Strategise architecture and UX direction, Develop the digital product in clean milestones, Launch after rigorous testing and SEO optimisation, and Grow as your business evolves.',
      },
      {
        question: 'Do your websites and web applications include technical SEO foundations?',
        answer:
          'Yes. Every website we build includes mobile-first responsiveness, semantic HTML heading hierarchy, clean canonical URLs, structured Schema.org data, XML sitemaps, and fast page performance from day one.',
      },
      {
        question: 'Does GVX TECH work with businesses globally and provide post-launch support?',
        answer:
          'Yes. GVX TECH partners with startups, small and medium businesses, clinics, hospitality brands, and established enterprises worldwide, offering ongoing technical support, updates, and long-term platform evolution.',
      },
    ],
    priority: '0.9',
    changefreq: 'weekly',
  },
  {
    id: 'website-development',
    path: '/website-development/',
    title: 'Website Development Company | Custom Web Design | GVX TECH',
    description:
      'Build a powerful online presence with GVX TECH. We create responsive business websites, custom web designs, landing pages and e-commerce experiences.',
    breadcrumbLabel: 'Website Development',
    parentId: 'services',
    schemaKind: 'service',
    serviceName: 'Website Development',
    serviceDescription:
      'Responsive business websites, custom web design, landing pages, and e-commerce experiences engineered to convert visitors into customers.',
    priority: '0.9',
    changefreq: 'monthly',
  },
  {
    id: 'web-app-development',
    path: '/web-app-development/',
    title: 'Custom Web Application Development Services | GVX TECH',
    description:
      'Transform your ideas into powerful web applications. GVX TECH builds scalable, secure and user-friendly web solutions tailored to your business.',
    breadcrumbLabel: 'Web Applications',
    parentId: 'services',
    schemaKind: 'service',
    serviceName: 'Custom Web Application Development',
    serviceDescription:
      'Custom-built web applications, portals, and dashboards that streamline workflows, manage operations, and simplify complex processes.',
    priority: '0.9',
    changefreq: 'monthly',
  },
  {
    id: 'mobile-app-development',
    path: '/mobile-app-development/',
    title: 'Mobile App Development Services | Android & iOS | GVX TECH',
    description:
      'Turn your app idea into reality with GVX TECH. We develop intuitive, scalable Android and iOS mobile applications for businesses and startups.',
    breadcrumbLabel: 'Mobile Applications',
    parentId: 'services',
    schemaKind: 'service',
    serviceName: 'Mobile Application Development',
    serviceDescription:
      'Intuitive Android and iOS mobile applications built for startups and growing enterprises.',
    priority: '0.9',
    changefreq: 'monthly',
  },
  {
    id: 'digital-marketing',
    path: '/digital-marketing/',
    title: 'Digital Marketing & SEO Services | GVX TECH',
    description:
      'Grow your brand online with GVX TECH. Discover SEO, digital marketing, search optimisation and performance-driven strategies to reach more customers.',
    breadcrumbLabel: 'Digital Marketing & SEO',
    parentId: 'services',
    schemaKind: 'service',
    serviceName: 'Digital Marketing & SEO Services',
    serviceDescription:
      'Technical SEO, search optimisation, content architecture, and conversion-focused digital marketing strategies.',
    priority: '0.8',
    changefreq: 'monthly',
  },
  {
    id: 'business-automation',
    path: '/business-automation/',
    title: 'Business Process Automation Solutions | GVX TECH',
    description:
      'Simplify business operations with intelligent automation. GVX TECH helps businesses streamline workflows, reduce manual tasks and improve productivity.',
    breadcrumbLabel: 'Business Automation',
    parentId: 'services',
    schemaKind: 'service',
    serviceName: 'Business Process Automation',
    serviceDescription:
      'Intelligent workflow automation, API integrations, CRM pipelines, and automated reporting systems.',
    priority: '0.8',
    changefreq: 'monthly',
  },
  {
    id: 'custom-software',
    path: '/custom-software/',
    title: 'Custom Software Development Company | GVX TECH',
    description:
      'Get custom software built around your business. GVX TECH develops CRM, ERP, inventory, billing and business management solutions.',
    breadcrumbLabel: 'Custom Business Software',
    parentId: 'services',
    schemaKind: 'service',
    serviceName: 'Custom Software Development',
    serviceDescription:
      'Tailored CRM, ERP, inventory, billing, and business management software designed around real operational requirements.',
    priority: '0.9',
    changefreq: 'monthly',
  },
  {
    id: 'industries',
    path: '/industries/',
    title: 'Industries We Serve | Digital Solutions | GVX TECH',
    description:
      'Technology built around your business. GVX TECH delivers websites, web apps, and custom software for healthcare, hospitality, travel, retail, and SMBs.',
    breadcrumbLabel: 'Industries',
    parentId: 'home',
    schemaKind: 'collection',
    priority: '0.9',
    changefreq: 'weekly',
  },
  {
    id: 'industries-healthcare',
    path: '/industries/healthcare/',
    title: 'Healthcare & Dental Clinic Web & Software | GVX TECH',
    description:
      'Custom websites, appointment scheduling, patient intake portals and workflow automation for healthcare and dental clinics by GVX TECH.',
    breadcrumbLabel: 'Healthcare & Dental Clinics',
    parentId: 'industries',
    schemaKind: 'industry',
    priority: '0.8',
    changefreq: 'monthly',
  },
  {
    id: 'industries-restaurants-bakeries',
    path: '/industries/restaurants-bakeries/',
    title: 'Restaurant, Café & Bakery Web & Systems | GVX TECH',
    description:
      'High-converting restaurant, café and bakery websites, table booking systems, online menus and direct order automation built by GVX TECH.',
    breadcrumbLabel: 'Restaurants, Cafés & Bakeries',
    parentId: 'industries',
    schemaKind: 'industry',
    priority: '0.8',
    changefreq: 'monthly',
  },
  {
    id: 'industries-travel-hospitality',
    path: '/industries/travel-hospitality/',
    title: 'Travel & Hospitality Web & Booking Platforms | GVX TECH',
    description:
      'Direct reservation engines, itinerary web apps and guest automation platforms engineered for travel and hospitality brands by GVX TECH.',
    breadcrumbLabel: 'Travel & Hospitality',
    parentId: 'industries',
    schemaKind: 'industry',
    priority: '0.8',
    changefreq: 'monthly',
  },
  {
    id: 'industries-retail-ecommerce',
    path: '/industries/retail-ecommerce/',
    title: 'Retail & E-Commerce Website Development Solutions | GVX TECH',
    description:
      'Scalable e-commerce website development, custom online storefronts and inventory management integrations built for retail businesses by GVX TECH.',
    breadcrumbLabel: 'Retail & E-commerce',
    parentId: 'industries',
    schemaKind: 'industry',
    priority: '0.8',
    changefreq: 'monthly',
  },
  {
    id: 'industries-small-business',
    path: '/industries/small-business/',
    title: 'Small & Medium Business Websites & Automation | GVX TECH',
    description:
      'Affordable, scalable websites, custom CRM tools and business automation solutions tailored for small and medium businesses worldwide.',
    breadcrumbLabel: 'Small & Medium Businesses',
    parentId: 'industries',
    schemaKind: 'industry',
    priority: '0.8',
    changefreq: 'monthly',
  },
  {
    id: 'industries-professional-services',
    path: '/industries/professional-services/',
    title: 'Professional Services Web & Portals | GVX TECH',
    description:
      'Modern authority websites, client onboarding portals and billing automation for consultancies, legal practices and service firms by GVX TECH.',
    breadcrumbLabel: 'Professional Services',
    parentId: 'industries',
    schemaKind: 'industry',
    priority: '0.8',
    changefreq: 'monthly',
  },
  {
    id: 'portfolio',
    path: '/portfolio/',
    title: 'Our Work | Web & Software Development Portfolio | GVX TECH',
    description:
      'Explore GVX TECH’s digital portfolio featuring modern websites, web applications, business software and creative digital experiences.',
    breadcrumbLabel: 'Portfolio',
    parentId: 'home',
    schemaKind: 'collection',
    priority: '0.9',
    changefreq: 'weekly',
  },
  {
    id: 'pricing',
    path: '/pricing/',
    title: 'Engagement Models & Project Pricing | GVX TECH',
    description:
      'Flexible engagement models for custom websites, web applications, mobile apps, SEO and software development tailored to your goals.',
    breadcrumbLabel: 'Pricing',
    parentId: 'home',
    schemaKind: 'collection',
    faqs: [
      {
        question: 'How does GVX TECH price website and software development projects?',
        answer:
          'Every project is scoped transparently around your specific goals, pages, integrations, and timeline across three engagement models: Website Launch, Custom Build (web, mobile, or software), and Ongoing Growth Partner.',
      },
      {
        question: 'Do I receive a fixed scope and milestone plan before development starts?',
        answer:
          'Yes. After an initial discovery conversation, we provide a clear written proposal detailing exact deliverables, sprint milestones, timeline, and transparent investment options before any engineering begins.',
      },
      {
        question: 'Can startups and small businesses start with an affordable phase and scale later?',
        answer:
          'Yes. We structure projects modularly so growing businesses can launch a fast, conversion-focused website or core MVP first and add custom portals, mobile apps, CRM modules, or workflow automation over time.',
      },
      {
        question: 'What is included in the Business Website & SEO Foundation package?',
        answer:
          'It includes custom responsive mobile-first design, service and industry conversion pages, clean semantic HTML, performance tuning, canonical URLs, XML sitemap setup, and Schema.org structured data.',
      },
      {
        question: 'Are ongoing maintenance, hosting guidance, and technical support available?',
        answer:
          'Yes. Through our Growth Partner engagement or post-launch support plans, GVX TECH provides continuous feature engineering, technical SEO improvements, automation expansion, and priority technical support.',
      },
    ],
    priority: '0.8',
    changefreq: 'monthly',
  },
  {
    id: 'contact',
    path: '/contact/',
    title: 'Contact GVX TECH | Start Your Digital Project',
    description:
      'Have a digital project in mind? Contact GVX TECH for website development, custom software, mobile applications and digital transformation solutions.',
    breadcrumbLabel: 'Contact',
    parentId: 'home',
    schemaKind: 'contact',
    priority: '0.9',
    changefreq: 'monthly',
  },
];

export const ROUTE_BY_ID: Record<PageId, RouteSeoConfig> = ROUTE_CONFIGS.reduce(
  (acc, route) => {
    acc[route.id] = route;
    return acc;
  },
  {} as Record<PageId, RouteSeoConfig>
);

export const ROUTE_BY_PATH: Record<string, RouteSeoConfig> = ROUTE_CONFIGS.reduce(
  (acc, route) => {
    acc[route.path] = route;
    if (route.path !== '/' && route.path.endsWith('/')) {
      acc[route.path.slice(0, -1)] = route;
    }
    return acc;
  },
  {} as Record<string, RouteSeoConfig>
);

export function getCanonicalUrl(routeId: PageId): string {
  const path = ROUTE_BY_ID[routeId]?.path ?? '/';
  return path === '/' ? `${SITE_ORIGIN}/` : `${SITE_ORIGIN}${path}`;
}

export function getBreadcrumbTrail(routeId: PageId): RouteSeoConfig[] {
  const trail: RouteSeoConfig[] = [];
  let current: RouteSeoConfig | undefined = ROUTE_BY_ID[routeId];
  const visited = new Set<PageId>();

  while (current && !visited.has(current.id)) {
    visited.add(current.id);
    trail.unshift(current);
    current = current.parentId ? ROUTE_BY_ID[current.parentId] : undefined;
  }

  return trail;
}
