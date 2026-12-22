import { PAGES, SITE, abs } from '../data/site';
import { FAQ } from '../data/faq';

export const GET = () =>
  new Response(
    `# ${SITE.tagline}

> ${SITE.productDefinition}

${SITE.description}

- For: insurers, reinsurers, insurance and reinsurance brokers and MGAs.
- Markets: United States, Mexico and Latin America.
- Contact: ${SITE.email}

## Pages

${Object.values(PAGES).map((p) => `- [${p.name}](${abs(p.path)}): ${p.description}`).join('\n')}

## Questions and answers

${FAQ.flatMap((g) => g.items).map(([q, a]) => `### ${q}\n\n${a}`).join('\n\n')}
`,
    { headers: { 'Content-Type': 'text/plain; charset=utf-8' } },
  );
