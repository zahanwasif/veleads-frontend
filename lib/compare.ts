import type { LogoId } from '@/components/compare/logos';
import type { AuthorId } from './authors';

// Head-to-head tool comparisons shown at /compare and /compare/<slug>.
// To publish a new one, add an entry to `comparisons` below. The index, the detail page,
// the sitemap and the social card all read from here. Re-check prices on the tools' own
// pricing pages before you bump `updated`, and keep every claim tied to a source.

export type Tool = {
  name: string;
  /** Which official logo to show, from components/compare/logos.tsx. */
  logo: LogoId;
  /** What the tool is, in a few words. */
  tagline: string;
  url: string;
  /** Cheapest paid plan, shown big in the hero. */
  fromPrice: string;
  fromNote: string;
};

/** Which way a round leans: -2 strongly to tool A, 0 even, 2 strongly to tool B. */
export type Lean = -2 | -1 | 0 | 1 | 2;

export type Round = {
  id: string;
  title: string;
  /** Short label for the "what matters to you" chips. */
  chip: string;
  lean: Lean;
  a: string;
  b: string;
  verdict: string;
};

export type Plan = { name: string; price: string; note: string };

export type Comparison = {
  slug: string;
  a: Tool;
  b: Tool;
  /** Shown on the index, e.g. "Enrichment & GTM data". */
  category: string;
  /** Search and social title, without the "| Veleads" suffix. */
  title: string;
  /** Search and social description, under 160 characters. */
  description: string;
  /** One or two sentences under the hero. */
  summary: string;
  /** The answer in one line. */
  verdict: string;
  author: AuthorId;
  published: string;
  /** When the facts were last checked against the sources. Used for the sitemap lastmod. */
  updated: string;
  pickA: string[];
  pickB: string[];
  rounds: Round[];
  pricing: { a: Plan[]; b: Plan[]; aModel: string; bModel: string };
  specs: { label: string; a: string; b: string }[];
  take: string[];
  faqs: { q: string; a: string }[];
  sources: { label: string; url: string }[];
};

const clay: Tool = {
  name: 'Clay',
  logo: 'clay',
  tagline: 'Data enrichment and GTM workflow platform',
  url: 'https://www.clay.com',
  fromPrice: '$167',
  fromNote: 'a month on Launch, billed yearly ($185 monthly)',
};

const loopster: Tool = {
  name: 'Loopster',
  logo: 'loopster',
  tagline: 'GTM orchestration with contact data included',
  url: 'https://loopster.ai',
  fromPrice: '$179',
  fromNote: 'a month on Launch, flat',
};

export const comparisons: Comparison[] = [
  {
    slug: 'clay-vs-loopster',
    a: clay,
    b: loopster,
    category: 'Enrichment & GTM data',
    title: 'Clay vs Loopster: pricing, data and which to pick',
    description:
      'Clay vs Loopster compared round by round: pricing model, contact data, integrations, agency use and enterprise controls. Checked December 2026.',
    summary:
      'Both let you build lead lists in a table, enrich them and run AI research on every row. The real difference is how you pay for data, and who each tool is built for.',
    verdict:
      'Loopster if you want one flat bill with contact data included. Clay if you need the deepest provider marketplace and enterprise controls.',
    author: 'abdullah-liaqat',
    published: '2026-12-05',
    updated: '2026-12-05',
    pickA: [
      'You have a RevOps or GTM engineering team and live inside your CRM',
      'You want 150+ data and AI providers under one contract',
      'You need SSO, SCIM, role-based access or a dedicated success manager',
      'You want email sequences in the same tool as your lists',
    ],
    pickB: [
      'You want the same bill every month, no matter how many rows you run',
      'You burn through enrichment credits on emails and phone numbers',
      'You run outbound for several clients and want a workspace each',
      'You build with the API or MCP and need CRM and webhooks on the entry plan',
    ],
    rounds: [
      {
        id: 'pricing',
        title: 'How you pay',
        chip: 'Predictable bill',
        lean: 2,
        a: 'Two meters: data credits for the data you buy, and actions for platform usage. Launch starts at $167 a month billed yearly, Growth at $446. Extra credits cost 30% more.',
        b: 'One flat monthly price: $179, $449 or $1,299. Premium vendor lookups and AI come out of a wallet in real dollars that never expires.',
        verdict: 'Loopster’s bill doesn’t move with volume. Clay’s does.',
      },
      {
        id: 'data',
        title: 'Emails and phone numbers',
        chip: 'Cheap contact data',
        lean: 2,
        a: 'Emails and phones bought through Clay use data credits. Phone enrichment needs a paid plan.',
        b: 'Work and personal emails from its own 750M+ contact database are free and unlimited on every plan, under a fair-use policy. Mobile phones are free from Scale up.',
        verdict: 'If most of your spend is finding emails, Loopster removes that line item.',
      },
      {
        id: 'breadth',
        title: 'Provider marketplace',
        chip: 'Data coverage',
        lean: -1,
        a: '150+ data and AI providers, run as multi-provider waterfalls. Bring your own API keys on any plan.',
        b: '50+ premium vendors in waterfalls, sold at the vendor’s price with no margin. Its own database is checked first. Bring your own keys too.',
        verdict: 'Clay has the bigger shelf. Loopster says the same lookups cost less.',
      },
      {
        id: 'ai',
        title: 'AI research and workflows',
        chip: 'AI agents',
        lean: -1,
        a: 'Claygent researches the web for any custom data point. Reusable functions, scheduled runs, signals, a global agent and an MCP server.',
        b: 'Loopgents research, qualify and write for each row. Functions pack steps into one reusable column. MCP-first, with signals and job postings.',
        verdict: 'Close. Clay is more mature, with far more templates and how-tos.',
      },
      {
        id: 'integrations',
        title: 'CRM, API and webhooks',
        chip: 'Integrations',
        lean: 1,
        a: 'CRM sync, HTTP API calls and webhook signals start on Growth. Data warehouses are Enterprise.',
        b: 'API, MCP, CRMs, webhooks and HTTP calls on every plan, from Launch.',
        verdict: 'Loopster gives you the plumbing on the cheapest plan.',
      },
      {
        id: 'scale',
        title: 'Big lists',
        chip: 'Volume',
        lean: 1,
        a: 'Enriching more than 50K records at once is an Enterprise feature.',
        b: '50K rows per table on Launch, 200K on Scale, unlimited on Unlimited.',
        verdict: 'Loopster handles bigger tables before you talk to sales.',
      },
      {
        id: 'agency',
        title: 'Running many clients',
        chip: 'Agency use',
        lean: 1,
        a: 'Unlimited seats and tables. User groups and credit budgets to split usage are Enterprise features.',
        b: 'The Unlimited plan gives every client its own workspace, data and permissions under one subscription.',
        verdict: 'Loopster was built with agencies in mind, and it shows.',
      },
      {
        id: 'outreach',
        title: 'Sending emails',
        chip: 'Built-in sending',
        lean: -1,
        a: 'Clay’s own email sequencer from Launch, plus integrations with sending tools. Growth can buy domains and mailboxes for it.',
        b: 'No built-in sequencer. Push leads to sending tools such as Smartlead and Instantly.',
        verdict: 'Clay can send. With Loopster you keep a separate sending tool.',
      },
      {
        id: 'enterprise',
        title: 'Security and support',
        chip: 'Enterprise controls',
        lean: -2,
        a: 'Enterprise adds SSO, SCIM, role-based access, IP allowlists, a custom DPA and a dedicated growth strategist.',
        b: 'Priority support from Scale. Enterprise-grade admin controls aren’t listed on its pricing page.',
        verdict: 'For procurement and IT, Clay is the safer answer.',
      },
      {
        id: 'trial',
        title: 'Trying it out',
        chip: 'Free start',
        lean: 0,
        a: 'A free plan with 500 actions and 100 data credits a month, tables up to 200 rows, plus a 14-day trial of paid features.',
        b: '1,000 free records with no card and no time limit. Add a card and you get $10 of wallet balance.',
        verdict: 'Both are easy to test before you pay.',
      },
    ],
    pricing: {
      a: [
        { name: 'Free', price: '$0', note: '500 actions and 100 data credits a month' },
        { name: 'Launch', price: '$167/mo', note: 'Billed yearly, $185 monthly. 15K actions, 2.5K data credits a month' },
        { name: 'Growth', price: '$446/mo', note: 'Billed yearly, $495 monthly. 40K actions, 6K data credits a month' },
        { name: 'Enterprise', price: 'Custom', note: 'SSO, SCIM, RBAC, dedicated strategist' },
      ],
      b: [
        { name: 'Free start', price: '$0', note: '1,000 records, no card, no time limit' },
        { name: 'Launch', price: '$179/mo', note: 'Unlimited emails, 50K rows per table, $25 wallet' },
        { name: 'Scale', price: '$449/mo', note: 'Adds unlimited mobile phones, 200K rows, $80 wallet' },
        { name: 'Unlimited', price: '$1,299/mo', note: 'Unlimited rows and client workspaces, $200 wallet' },
      ],
      aModel: 'Plans scale up with more actions and data credits. Unused credits roll over up to a cap, actions reset each cycle.',
      bModel: 'No seat or row charges. Only premium vendor lookups and AI cost extra, paid from a dollar wallet.',
    },
    specs: [
      { label: 'Pricing model', a: 'Data credits + actions', b: 'Flat monthly fee + wallet' },
      { label: 'Cheapest paid plan', a: '$167/mo yearly, $185 monthly', b: '$179/mo' },
      { label: 'Own contact database', a: 'No, buys from providers', b: '750M+ contacts, 75M+ companies' },
      { label: 'Email enrichment', a: 'Uses data credits', b: 'Free and unlimited (fair use)' },
      { label: 'Phone enrichment', a: 'Paid plans, uses data credits', b: 'Free from Scale, wallet on Launch' },
      { label: 'Data providers', a: '150+', b: '50+, sold at cost' },
      { label: 'AI agent', a: 'Claygent', b: 'Loopgents' },
      { label: 'Signals', a: 'Job changes, news, social from Launch; web intent from Growth', b: 'Job changes, funding, hires, news, intent; pay per signal found' },
      { label: 'CRM sync and webhooks', a: 'Growth and up', b: 'Every plan' },
      { label: 'Built-in email sending', a: 'Yes, Clay Sequencer', b: 'No, integrates with sending tools' },
      { label: 'Seats', a: 'Unlimited', b: 'Unlimited' },
      { label: 'SSO / SCIM', a: 'Enterprise', b: 'Not listed' },
      { label: 'Free option', a: 'Free plan + 14-day trial', b: '1,000 free records' },
    ],
    take: [
      'For a founder-led team starting outbound, the biggest cost in a tool like this is usually finding emails, and that’s exactly what Loopster stops charging for. One flat price is also easier to plan around when you don’t know yet how many leads a month you’ll need.',
      'Clay is still the deeper platform. If you already have someone who lives in it, a CRM full of data to sync, or an IT team that wants SSO, switching costs you more than it saves.',
      'You also don’t have to pick one. Loopster integrates with Clay, so some teams pull cheap contact data from Loopster and keep their existing Clay workflows.',
    ],
    faqs: [
      {
        q: 'Is Loopster a good Clay alternative?',
        a: 'Yes, if your main use is building lead lists and finding emails and phones. It covers the same table, enrichment and AI research workflow, with contact data included in a flat price. Clay goes further on provider choice, built-in sending and enterprise controls.',
      },
      {
        q: 'Which is cheaper, Clay or Loopster?',
        a: 'The entry plans are close: $167 a month for Clay Launch billed yearly ($185 monthly), $179 for Loopster Launch. The gap opens with volume. Clay charges data credits for the emails and phones you buy and actions for each row, while Loopster’s price stays flat and its own contact data is free.',
      },
      {
        q: 'Is Loopster’s data really unlimited?',
        a: 'Emails and lead data from Loopster’s own database are unlimited on every plan, and mobile phones on Scale and Unlimited. A fair-use policy blocks abuse such as bulk-exporting the database. Data from premium vendors is paid from your wallet.',
      },
      {
        q: 'Can I use Clay and Loopster together?',
        a: 'Yes. Loopster has a Clay integration, so you can keep your Clay workflows and use Loopster for contact data.',
      },
      {
        q: 'Can either tool send cold emails?',
        a: 'Clay has its own email sequencer from the Launch plan and integrates with sending tools. Loopster doesn’t send emails itself; you push leads to a tool such as Smartlead or Instantly.',
      },
    ],
    sources: [
      { label: 'Clay pricing and plan comparison', url: 'https://www.clay.com/pricing' },
      { label: 'Loopster pricing, FAQ and Clay comparison', url: 'https://loopster.ai/pricing' },
    ],
  },
];

export function getComparison(slug: string) {
  return comparisons.find((c) => c.slug === slug);
}

/** Newest first, by the date the facts were last checked. */
export function listComparisons() {
  return [...comparisons].sort((x, y) => y.updated.localeCompare(x.updated));
}

export const formatDate = (iso: string) =>
  new Date(iso).toLocaleDateString('en-GB', { day: 'numeric', month: 'long', year: 'numeric', timeZone: 'UTC' });
