export const SITE = {
  url: 'https://www.myth.solutions',
  name: 'Myth',
  email: 'hello@myth.solutions',
  tagline: 'Myth: knowledge base for insurance and reinsurance',
  description:
    'Myth is a technology solutions company for the insurance and reinsurance industry. We connect your company’s systems and turn scattered data into clear, useful knowledge.',
  productDefinition:
    'Myth’s Knowledge Base connects an insurance or reinsurance company’s systems, spreadsheets and documents into one knowledge base that people and AI can query, with every answer citing its source.',
};

export const abs = (path: string) => new URL(path, SITE.url).href;

/** Indexable routes. `lastmod` feeds sitemap.xml: update it when a page's content changes. */
export const PAGES = {
  home: {
    path: '/',
    name: 'Home',
    title: 'Myth: knowledge base for insurance and reinsurance',
    description:
      'Connect all your systems and turn scattered data into answers your team can trust, with sources. Built for insurers, reinsurers, brokers and MGAs.',
    lastmod: '2026-12-22',
  },
  knowledgeBase: {
    path: '/knowledge-base/',
    name: 'Knowledge Base',
    title: 'Knowledge Base for Insurance and Reinsurance | Myth',
    description:
      'One knowledge base for all your systems. Ask in plain language, see it as a dashboard or automate routine work, with traceable answers and role-based access.',
    lastmod: '2026-12-22',
  },
  ourApproach: {
    path: '/our-approach/',
    name: 'Our approach',
    title: 'Our Approach: From the Impossible to the Real | Myth',
    description:
      'Four steps: tell us your myth, question the impossible, prove what’s possible, scale what works. You decide how far to go.',
    lastmod: '2026-12-22',
  },
  about: {
    path: '/about/',
    name: 'About',
    title: 'About Myth: Technology for Insurance and Reinsurance',
    description:
      'A technology company born in (re)insurance, with 110+ years of combined experience across business, technology, data and AI.',
    lastmod: '2026-12-22',
  },
  contact: {
    path: '/tell-us-your-myth/',
    name: 'Tell us your myth',
    title: 'Tell Us Your Myth | Myth',
    description:
      'Tell us the challenge you consider impossible. We review it, show you a demo on information like yours and recommend where to start.',
    lastmod: '2026-12-22',
  },
  faq: {
    path: '/faq/',
    name: 'FAQ',
    title: 'FAQ: Knowledge Base for Insurance and Reinsurance | Myth',
    description:
      'Answers about how Myth’s knowledge base works, security, AI and getting started.',
    lastmod: '2026-12-22',
  },
} as const;
