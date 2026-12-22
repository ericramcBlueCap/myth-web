import { SITE, abs } from './site';

const ORG_ID = abs('/#organization');
const SITE_ID = abs('/#website');

const areaServed = [
  { '@type': 'Country', name: 'United States' },
  { '@type': 'Country', name: 'Mexico' },
  { '@type': 'Place', name: 'Latin America' },
];

export const organization = {
  '@type': 'Organization',
  '@id': ORG_ID,
  name: SITE.name,
  url: abs('/'),
  logo: { '@type': 'ImageObject', url: abs('/icon-512.png'), width: 512, height: 512 },
  description: SITE.description,
  areaServed,
  foundingLocation: { '@type': 'Country', name: 'United States' },
  knowsAbout: ['Insurance', 'Reinsurance', 'Knowledge bases', 'AI governance'],
  contactPoint: { '@type': 'ContactPoint', contactType: 'sales', email: SITE.email, areaServed: ['US', 'MX', 'Latin America'], availableLanguage: 'en' },
};

export const website = {
  '@type': 'WebSite',
  '@id': SITE_ID,
  name: SITE.name,
  alternateName: SITE.tagline,
  url: abs('/'),
  inLanguage: 'en',
  publisher: { '@id': ORG_ID },
};

export const service = {
  '@type': 'Service',
  '@id': abs('/knowledge-base/#service'),
  name: 'Myth Knowledge Base',
  serviceType: 'Knowledge base for insurance and reinsurance',
  url: abs('/knowledge-base/'),
  description: SITE.productDefinition,
  provider: { '@id': ORG_ID },
  audience: { '@type': 'BusinessAudience', audienceType: 'Insurers, reinsurers, insurance and reinsurance brokers and MGAs' },
  areaServed,
};

type PageInfo = { path: string; name: string; title: string; description: string };

export const webPage = (p: PageInfo, type = 'WebPage', extra: Record<string, unknown> = {}) => ({
  '@type': type,
  '@id': abs(`${p.path}#webpage`),
  url: abs(p.path),
  name: p.title,
  description: p.description,
  inLanguage: 'en',
  isPartOf: { '@id': SITE_ID },
  ...extra,
});

export const breadcrumbs = (p: PageInfo) => ({
  '@type': 'BreadcrumbList',
  itemListElement: [
    { '@type': 'ListItem', position: 1, name: 'Home', item: abs('/') },
    { '@type': 'ListItem', position: 2, name: p.name, item: abs(p.path) },
  ],
});
