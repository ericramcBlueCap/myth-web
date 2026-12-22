// From docs/faq-draft.md. Questions marked [CONFIRM] there are left out until the owner approves them:
// "Where is my data processed?", "Is this a long data project?", "Where does Myth operate?".
export const FAQ: { group: string; items: [question: string, answer: string][] }[] = [
  {
    group: 'About the Knowledge Base',
    items: [
      ['What is Myth’s Knowledge Base?', 'It is one knowledge base for all of an insurance or reinsurance company’s systems. We connect each system and organize what is in it, so your team and your AI can reach it, and every answer points back to its source.'],
      ['What data can it connect?', 'Systems (core platform, ERP and CRM, databases), spreadsheets (bordereaux, reports and exports, Excel files) and documents (contracts and wordings, email, presentations and PDFs, meeting transcripts).'],
      ['How does my team use it?', 'Three ways: ask in plain language in a chat, get it as dashboards, reports and PDFs, or let it run on its own with reminders, reports and reconciliations. You decide how far to automate.'],
      ['Which teams benefit?', 'Underwriting, commercial, legal, compliance, finance, technology and people teams, because the questions that matter cross several systems.'],
    ],
  },
  {
    group: 'Trust, security and AI',
    items: [
      ['Can I trace where an answer came from?', 'Yes. Every answer cites the information it came from, across your systems.'],
      ['Who can see what?', 'People and AI agents only see the information their role allows.'],
      ['Do I have to use a specific AI model?', 'No. It works with the AI you choose, including your own model.'],
      ['Is there an audit trail?', 'There is a log of every query, and we help you set up your AI governance.'],
    ],
  },
  {
    group: 'Getting started',
    items: [
      ['How do we start?', 'Tell us the challenge you consider impossible. We question what is taken for granted in your systems, data and constraints, security and governance included, and recommend where to start.'],
      ['Do I have to connect everything at once?', 'No. You choose which systems to connect first and how far to automate.'],
      ['What happens after I get in touch?', 'We review your challenge, your information and how your team works; we show you a demo that answers real questions about information like yours; and we choose together where to start.'],
    ],
  },
  {
    group: 'Company',
    items: [
      ['Who is Myth for?', 'Insurers, reinsurers, insurance and reinsurance brokers and MGAs.'],
      ['Who is behind Myth?', 'A team with 110+ years of combined experience across business and transformation, technology, data and AI in insurance and reinsurance.'],
    ],
  },
];
