import type { LogoId } from '@/components/compare/logos';
import type { AuthorId } from './authors';

// Head-to-head tool comparisons shown at /compare/<slug>. There is no index page: the header
// dropdown and the footer's "Tools comparison" column list every entry below, in this order.
// To publish a new one, add an entry to `comparisons`. The detail page, the menus, the sitemap
// and the social card all read from here. Re-check prices on the tools' own pricing pages
// before you bump `updated`, and keep every claim tied to a source.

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

/** A sign-up button for one of the two tools. Affiliate links get rel="sponsored nofollow". */
export type SignupCta = {
  tool: 'a' | 'b';
  label: string;
  href: string;
  /** One line above the button in the closing CTA block. */
  pitch: string;
  /** True when Veleads may earn a commission, which adds a disclosure line. */
  affiliate: boolean;
};

export type Comparison = {
  slug: string;
  a: Tool;
  b: Tool;
  /** Short topic, e.g. "Enrichment & GTM data". */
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
  cta?: SignupCta;
};

/** Loopster sign-up, through Veleads' affiliate link. */
export const LOOPSTER_SIGNUP_URL = 'https://tolt.link/82khvrt';

const clay: Tool = {
  name: 'Clay',
  logo: 'clay',
  tagline: 'Data enrichment and GTM workflow platform',
  url: 'https://www.clay.com',
  fromPrice: '$185',
  fromNote: 'a month on Launch, or $167 a month billed yearly',
};

const loopster: Tool = {
  name: 'Loopster',
  logo: 'loopster',
  tagline: 'GTM orchestration with contact data included',
  url: 'https://loopster.ai',
  fromPrice: '$179',
  fromNote: 'a month on Launch, flat, with unlimited emails',
};

const freckle: Tool = {
  name: 'Freckle',
  logo: 'freckle',
  tagline: 'GTM data workflows priced on outputs',
  url: 'https://www.freckle.io',
  fromPrice: '$99',
  fromNote: 'a month on Build, 15% off billed yearly',
};

const apollo: Tool = {
  name: 'Apollo',
  logo: 'apollo',
  tagline: 'Contact database with built-in sequences',
  url: 'https://www.apollo.io',
  fromPrice: '$49',
  fromNote: 'a seat a month on Basic, billed yearly',
};

const zoominfo: Tool = {
  name: 'ZoomInfo',
  logo: 'zoominfo',
  tagline: 'Enterprise B2B data and intent platform',
  url: 'https://www.zoominfo.com',
  fromPrice: '$3K',
  fromNote: 'a year for Teams packages, by quote',
};

const prospeo: Tool = {
  name: 'Prospeo',
  logo: 'prospeo',
  tagline: 'Email and mobile finder with a B2B database',
  url: 'https://prospeo.io',
  fromPrice: '$49',
  fromNote: 'a user a month on Starter, or $37 a month billed yearly',
};

const SRC = {
  clay: { label: 'Clay pricing and plan comparison', url: 'https://www.clay.com/pricing' },
  loopster: { label: 'Loopster pricing, FAQ and Clay comparison', url: 'https://loopster.ai/pricing' },
  freckle: { label: 'Freckle pricing and FAQ', url: 'https://www.freckle.io/pricing' },
  apollo: { label: 'Apollo pricing and plan comparison', url: 'https://www.apollo.io/pricing' },
  zoominfo: { label: 'ZoomInfo pricing and packages', url: 'https://www.zoominfo.com/pricing' },
  prospeo: { label: 'Prospeo pricing and credit costs', url: 'https://prospeo.io/pricing' },
};

const clayPlans: Plan[] = [
  { name: 'Free', price: '$0', note: '500 actions and 100 data credits a month' },
  { name: 'Launch', price: '$185/mo', note: '$167/mo billed yearly. 15K actions, 2.5K data credits a month' },
  { name: 'Growth', price: '$495/mo', note: '$446/mo billed yearly. 40K actions, 6K data credits a month' },
  { name: 'Enterprise', price: 'Custom', note: 'SSO, SCIM, RBAC, dedicated strategist' },
];
const clayModel =
  'Plans scale up with more actions and data credits. Unused credits roll over up to a cap, actions reset each cycle.';

const apolloPlans: Plan[] = [
  { name: 'Free', price: '$0', note: 'Limited credits for one seat, basic filters' },
  { name: 'Basic', price: '$49/seat', note: 'A month billed yearly. 30K credits a year per seat' },
  { name: 'Professional', price: '$79/seat', note: 'A month billed yearly. 48K credits a year, 14-day trial' },
  { name: 'Organization', price: 'Custom', note: 'Advanced controls and higher limits' },
];
const apolloModel =
  'Priced per seat, with a credit allowance per seat. An email costs 1 credit and a mobile number 8. Monthly billing costs more than yearly.';

export const comparisons: Comparison[] = [
  // ─── Loopster vs Clay ───────────────────────────────────────────────────────
  {
    slug: 'loopster-vs-clay',
    a: loopster,
    b: clay,
    category: 'Enrichment & GTM data',
    title: 'Loopster vs Clay: the flat-price Clay alternative',
    description:
      'Loopster vs Clay compared round by round: pricing, free contact data, integrations, agency use and enterprise controls. Checked December 2026.',
    summary:
      'Both let you build lead lists in a table, enrich them and run AI research on every row. Loopster does it for one flat price with emails included, so your bill stops growing with every lead.',
    verdict:
      'Loopster for most outbound teams and agencies: one flat bill, free unlimited emails, CRM and API on every plan. Clay if you need its provider marketplace and enterprise controls.',
    author: 'abdullah-liaqat',
    published: '2026-12-05',
    updated: '2026-12-05',
    pickA: [
      'You want the same bill every month, no matter how many rows you run',
      'Most of your enrichment spend goes on finding emails and phone numbers',
      'You run outbound for several clients and want a workspace each',
      'You want API, MCP, CRM sync and webhooks on the entry plan',
    ],
    pickB: [
      'You need 150+ data and AI providers under one contract',
      'You want email sequences in the same tool as your lists',
      'You need SSO, SCIM, role-based access or a dedicated success manager',
    ],
    rounds: [
      {
        id: 'pricing',
        title: 'How you pay',
        chip: 'Predictable bill',
        lean: -2,
        a: 'One flat monthly price: $179, $449 or $1,299. No seat or row charges. Premium vendor lookups and AI come out of a wallet in real dollars that never expires.',
        b: 'Two meters: data credits for the data you buy, and actions for platform usage. Launch is $185 a month ($167 billed yearly), Growth $495 ($446 billed yearly). Extra credits cost 30% more.',
        verdict: 'Loopster’s bill stays the same as you grow. Clay’s goes up with every row.',
      },
      {
        id: 'data',
        title: 'Emails and phone numbers',
        chip: 'Cheap contact data',
        lean: -2,
        a: 'Work and personal emails from its own 750M+ contact database are free and unlimited on every plan, under a fair-use policy. Mobile phones are free from Scale up.',
        b: 'Emails and phones bought through Clay use data credits. Phone enrichment needs a paid plan.',
        verdict: 'Finding emails is the biggest cost for most outbound teams. Loopster makes it free.',
      },
      {
        id: 'integrations',
        title: 'CRM, API and webhooks',
        chip: 'Integrations',
        lean: -1,
        a: 'API, MCP, CRMs, webhooks and HTTP calls on every plan, from Launch.',
        b: 'CRM sync, HTTP API calls and webhook signals start on Growth. Data warehouses are Enterprise.',
        verdict: 'Loopster gives you the plumbing on the cheapest plan.',
      },
      {
        id: 'scale',
        title: 'Big lists',
        chip: 'Volume',
        lean: -1,
        a: '50K rows per table on Launch, 200K on Scale, unlimited on Unlimited.',
        b: 'Enriching more than 50K records at once is an Enterprise feature.',
        verdict: 'Loopster handles big tables without a sales call.',
      },
      {
        id: 'agency',
        title: 'Running many clients',
        chip: 'Agency use',
        lean: -2,
        a: 'The Unlimited plan gives every client its own workspace, data and permissions under one subscription.',
        b: 'Unlimited seats and tables. User groups and credit budgets to split usage are Enterprise features.',
        verdict: 'Loopster was built for agencies. On Clay, the same setup means Enterprise.',
      },
      {
        id: 'ai',
        title: 'AI research and workflows',
        chip: 'AI agents',
        lean: 0,
        a: 'Loopgents research, qualify and write for each row. Functions pack steps into one reusable column. MCP-first, with signals and job postings.',
        b: 'Claygent researches the web for any custom data point. Reusable functions, scheduled runs, signals, a global agent and an MCP server.',
        verdict: 'Even. Both do per-row AI research; Clay has more templates, Loopster is MCP-first.',
      },
      {
        id: 'breadth',
        title: 'Provider marketplace',
        chip: 'Data coverage',
        lean: 1,
        a: '50+ premium vendors in waterfalls, sold at the vendor’s price with no margin. Its own database is checked first. Bring your own keys too.',
        b: '150+ data and AI providers, run as multi-provider waterfalls. Bring your own API keys on any plan.',
        verdict: 'Clay has the bigger shelf. Loopster checks its free database first, so you buy less.',
      },
      {
        id: 'outreach',
        title: 'Sending emails',
        chip: 'Built-in sending',
        lean: 1,
        a: 'No built-in sequencer. Push leads to sending tools such as Smartlead and Instantly.',
        b: 'Clay’s own email sequencer from Launch, plus integrations with sending tools. Growth can buy domains and mailboxes for it.',
        verdict: 'Clay can send. With Loopster you keep the sending tool you already use.',
      },
      {
        id: 'enterprise',
        title: 'Security and support',
        chip: 'Enterprise controls',
        lean: 2,
        a: 'Priority support from Scale. Enterprise-grade admin controls aren’t listed on its pricing page.',
        b: 'Enterprise adds SSO, SCIM, role-based access, IP allowlists, a custom DPA and a dedicated growth strategist.',
        verdict: 'For procurement and IT, Clay is the safer answer.',
      },
      {
        id: 'trial',
        title: 'Trying it out',
        chip: 'Free start',
        lean: -1,
        a: '1,000 free records with no card and no time limit. Add a card and you get $10 of wallet balance.',
        b: 'A free plan with 500 actions and 100 data credits a month, tables up to 200 rows, plus a 14-day trial of paid features.',
        verdict: 'Both are free to test. Loopster’s 1,000 records go further on a real list.',
      },
    ],
    pricing: {
      a: [
        { name: 'Free start', price: '$0', note: '1,000 records, no card, no time limit' },
        { name: 'Launch', price: '$179/mo', note: 'Unlimited emails, 50K rows per table, $25 wallet' },
        { name: 'Scale', price: '$449/mo', note: 'Adds unlimited mobile phones, 200K rows, $80 wallet' },
        { name: 'Unlimited', price: '$1,299/mo', note: 'Unlimited rows and client workspaces, $200 wallet' },
      ],
      b: clayPlans,
      aModel: 'No seat or row charges. Only premium vendor lookups and AI cost extra, paid from a dollar wallet.',
      bModel: clayModel,
    },
    specs: [
      { label: 'Pricing model', a: 'Flat monthly fee + wallet', b: 'Data credits + actions' },
      { label: 'Cheapest paid plan', a: '$179/mo', b: '$185/mo, or $167/mo billed yearly' },
      { label: 'Own contact database', a: '750M+ contacts, 75M+ companies', b: 'No, buys from providers' },
      { label: 'Email enrichment', a: 'Free and unlimited (fair use)', b: 'Uses data credits' },
      { label: 'Phone enrichment', a: 'Free from Scale, wallet on Launch', b: 'Paid plans, uses data credits' },
      { label: 'Data providers', a: '50+, sold at cost', b: '150+' },
      { label: 'AI agent', a: 'Loopgents', b: 'Claygent' },
      { label: 'Signals', a: 'Job changes, funding, hires, news, intent; pay per signal found', b: 'Job changes, news, social from Launch; web intent from Growth' },
      { label: 'CRM sync and webhooks', a: 'Every plan', b: 'Growth and up' },
      { label: 'Client workspaces', a: 'Unlimited plan', b: 'Enterprise (user groups)' },
      { label: 'Built-in email sending', a: 'No, integrates with sending tools', b: 'Yes, Clay Sequencer' },
      { label: 'Seats', a: 'Unlimited', b: 'Unlimited' },
      { label: 'SSO / SCIM', a: 'Not listed', b: 'Enterprise' },
      { label: 'Free option', a: '1,000 free records', b: 'Free plan + 14-day trial' },
    ],
    take: [
      'For a founder-led team or an agency running outbound, the biggest cost in a tool like this is finding emails, and that’s exactly what Loopster stops charging for. One flat price is also far easier to plan around when you don’t know yet how many leads a month you’ll need.',
      'Loopster also puts the API, CRM sync and webhooks on its cheapest plan, and gives agencies a workspace per client without an enterprise contract. That’s where most small teams outgrow Clay’s entry plan.',
      'Clay is still the deeper platform for big RevOps teams. If IT needs SSO and SCIM, or you want sending inside the same tool, it’s the safer pick. And you don’t have to choose: Loopster integrates with Clay, so you can pull free contact data from Loopster and keep your existing Clay workflows.',
    ],
    faqs: [
      {
        q: 'Is Loopster a good Clay alternative?',
        a: 'Yes. It covers the same table, enrichment and AI research workflow, with emails from its own database included in a flat price. Clay goes further on provider choice, built-in sending and enterprise controls.',
      },
      {
        q: 'Which is cheaper, Loopster or Clay?',
        a: 'The entry plans are close: $179 a month for Loopster Launch, $185 for Clay Launch ($167 a month billed yearly). The gap opens with volume. Loopster’s price stays flat and its own contact data is free, while Clay charges data credits for the emails and phones you buy and actions for each row.',
      },
      {
        q: 'Is Loopster’s data really unlimited?',
        a: 'Emails and lead data from Loopster’s own database are unlimited on every plan, and mobile phones on Scale and Unlimited. A fair-use policy blocks abuse such as bulk-exporting the database. Data from premium vendors is paid from your wallet.',
      },
      {
        q: 'Can I use Loopster and Clay together?',
        a: 'Yes. Loopster has a Clay integration, so you can keep your Clay workflows and use Loopster for contact data.',
      },
      {
        q: 'Can either tool send cold emails?',
        a: 'Clay has its own email sequencer from the Launch plan and integrates with sending tools. Loopster doesn’t send emails itself; you push leads to a tool such as Smartlead or Instantly.',
      },
    ],
    sources: [SRC.loopster, SRC.clay],
    cta: {
      tool: 'a',
      label: 'Try Loopster free',
      href: LOOPSTER_SIGNUP_URL,
      pitch: 'Start with 1,000 free records. No card, no time limit.',
      affiliate: true,
    },
  },

  // ─── Clay vs Freckle ────────────────────────────────────────────────────────
  {
    slug: 'clay-vs-freckle',
    a: clay,
    b: freckle,
    category: 'Enrichment & GTM data',
    title: 'Clay vs Freckle: pricing, providers and which to pick',
    description:
      'Clay vs Freckle compared: credits vs output pricing, data providers, AI research, sending and ad audiences. Checked December 2026.',
    summary:
      'Both enrich lead lists in a table with waterfalls across many data providers. Clay is the bigger platform. Freckle is cheaper to start and only charges for the data it returns.',
    verdict:
      'Clay if you want the widest provider shelf, built-in sending and enterprise controls. Freckle if you want a cheaper entry, pricing on outputs only, and a CLI for coding agents.',
    author: 'abdullah-liaqat',
    published: '2026-12-05',
    updated: '2026-12-05',
    pickA: [
      'You want 150+ data and AI providers in one place',
      'You want email sequences in the same tool as your lists',
      'You need SSO, SCIM or role-based access',
      'Your team wants lots of templates and community how-tos',
    ],
    pickB: [
      'You want a paid plan under $100 a month',
      'You only want to pay for the data you actually get back',
      'You build GTM workflows from a coding agent or the command line',
      'You want enriched lists pushed to ad audiences',
    ],
    rounds: [
      {
        id: 'pricing',
        title: 'How you pay',
        chip: 'Predictable bill',
        lean: 1,
        a: 'Data credits for the data you buy, plus actions for platform usage. Launch is $185 a month ($167 billed yearly), Growth $495 ($446 billed yearly).',
        b: 'Credits only, charged on the outputs you get back, with no action credits. Build starts at $99 a month, 15% less billed yearly.',
        verdict: 'Freckle is cheaper to start and has one meter instead of two.',
      },
      {
        id: 'breadth',
        title: 'Provider marketplace',
        chip: 'Data coverage',
        lean: -1,
        a: '150+ data and AI providers in multi-provider waterfalls. Bring your own keys on any plan.',
        b: '40+ data providers in waterfalls. Bring your own keys from Build.',
        verdict: 'Clay has the bigger shelf.',
      },
      {
        id: 'ai',
        title: 'AI research and workflows',
        chip: 'AI agents',
        lean: -1,
        a: 'Claygent researches the web for any data point. Functions, scheduled runs, signals, a global agent and an MCP server.',
        b: 'AI research columns in tables, plus a CLI so a coding agent can build and run workflows.',
        verdict: 'Clay is more mature. Freckle suits teams who work from a terminal.',
      },
      {
        id: 'rows',
        title: 'Table size',
        chip: 'Volume',
        lean: 1,
        a: 'Free tables stop at 200 rows. Enriching more than 50K records at once is Enterprise.',
        b: 'Free tables stop at 500 rows. Build and up have unlimited rows.',
        verdict: 'Freckle lifts row limits on its entry paid plan.',
      },
      {
        id: 'integrations',
        title: 'CRM and API',
        chip: 'Integrations',
        lean: 1,
        a: 'CRM sync, HTTP API calls and webhooks start on Growth ($495/mo, or $446/mo billed yearly).',
        b: 'HTTP API and CRM integrations from Build ($99/mo).',
        verdict: 'Freckle gets you CRM and API for less.',
      },
      {
        id: 'ads',
        title: 'Ads and competitor intel',
        chip: 'Ad audiences',
        lean: 1,
        a: 'Pushes data to ad platforms through integrations; no dedicated audience product on the pricing page.',
        b: 'Scale ($699/mo) adds ad audience syncing and feeds of who visits competitors’ sites.',
        verdict: 'Freckle has a clearer path from lists to paid ads.',
      },
      {
        id: 'outreach',
        title: 'Sending emails',
        chip: 'Built-in sending',
        lean: -2,
        a: 'Clay’s own email sequencer from Launch, plus sending-tool integrations.',
        b: 'No built-in sequencer. Export or sync leads to your sending tool.',
        verdict: 'Clay can send. Freckle can’t.',
      },
      {
        id: 'enterprise',
        title: 'Security and support',
        chip: 'Enterprise controls',
        lean: -1,
        a: 'Enterprise adds SSO, SCIM, role-based access, IP allowlists and a dedicated strategist.',
        b: 'Priority support on Scale. Enterprise plans are custom, above 500K credits.',
        verdict: 'Clay lists more enterprise controls.',
      },
      {
        id: 'trial',
        title: 'Trying it out',
        chip: 'Free start',
        lean: 0,
        a: 'Free plan with 500 actions and 100 data credits a month, plus a 14-day trial of paid features.',
        b: 'Free plan with 250 credits and tables up to 500 rows.',
        verdict: 'Both are free to test.',
      },
    ],
    pricing: {
      a: clayPlans,
      b: [
        { name: 'Free', price: '$0', note: '250 credits, tables up to 500 rows' },
        { name: 'Build', price: 'From $99/mo', note: 'Unlimited rows, HTTP API, own keys, CRM' },
        { name: 'Scale', price: 'From $699/mo', note: 'Ad audiences, competitor visitor feeds, priority support' },
        { name: 'Enterprise', price: 'Custom', note: 'Over 500K credits' },
      ],
      aModel: clayModel,
      bModel: 'Credits are charged on enriched outputs, not actions. Credits scale with the tier you pick; yearly billing saves 15%.',
    },
    specs: [
      { label: 'Pricing model', a: 'Data credits + actions', b: 'Credits on outputs only' },
      { label: 'Cheapest paid plan', a: '$185/mo, or $167/mo billed yearly', b: 'From $99/mo' },
      { label: 'Data providers', a: '150+', b: '40+' },
      { label: 'Bring your own keys', a: 'Every plan', b: 'Build and up' },
      { label: 'CRM sync', a: 'Growth and up', b: 'Build and up' },
      { label: 'Row limits', a: '200 on Free; 50K+ bulk runs on Enterprise', b: '500 on Free; unlimited from Build' },
      { label: 'Built-in email sending', a: 'Yes, Clay Sequencer', b: 'No' },
      { label: 'Ad audiences', a: 'Through integrations', b: 'Scale plan' },
      { label: 'CLI for coding agents', a: 'MCP server', b: 'Yes' },
      { label: 'SSO / SCIM', a: 'Enterprise', b: 'Not listed' },
    ],
    take: [
      'Clay is the safer default for a RevOps team that wants everything in one platform: the most providers, sending, and enterprise controls.',
      'Freckle makes sense when budget matters and you want to pay only for results. Getting CRM and API access at $99 a month instead of Growth pricing is a real saving for a small team.',
      'If cheap contact data is the main goal, also look at Loopster, which includes unlimited emails from its own database in a flat price.',
    ],
    faqs: [
      {
        q: 'Is Freckle cheaper than Clay?',
        a: 'To start, yes. Freckle’s Build plan begins at $99 a month and charges only for the outputs you get back. Clay Launch is $185 a month ($167 billed yearly) and meters both data credits and actions.',
      },
      {
        q: 'Does Freckle have more data providers than Clay?',
        a: 'No. Freckle lists 40+ providers; Clay lists 150+.',
      },
      {
        q: 'Can Freckle send emails?',
        a: 'No. You sync or export leads to a sending tool. Clay has its own sequencer from the Launch plan.',
      },
    ],
    sources: [SRC.clay, SRC.freckle],
  },

  // ─── Apollo vs ZoomInfo ─────────────────────────────────────────────────────
  {
    slug: 'apollo-vs-zoominfo',
    a: apollo,
    b: zoominfo,
    category: 'B2B contact data',
    title: 'Apollo vs ZoomInfo: pricing, data and which to pick',
    description:
      'Apollo vs ZoomInfo compared: public vs quoted pricing, data depth, intent, sequences, seats and enterprise controls. Checked December 2026.',
    summary:
      'Both sell B2B contact and company data. Apollo is self-serve with published prices and sequences built in. ZoomInfo is a sales-led enterprise platform with deeper data and intent.',
    verdict:
      'Apollo for startups and small teams who want data and sending in one cheap tool. ZoomInfo for larger sales orgs that need data depth, intent and enterprise controls.',
    author: 'abdullah-liaqat',
    published: '2026-12-05',
    updated: '2026-12-05',
    pickA: [
      'You want to see the price and start today without a sales call',
      'You want sequences, a dialer and data in one tool',
      'You have a small team and a small budget',
      'You want a free plan to test with',
    ],
    pickB: [
      'You run a large sales team and want unlimited seats',
      'You need buyer intent and website visitor data included',
      'You want call recording and conversation intelligence in the package',
      'IT needs SCIM and enterprise data controls',
    ],
    rounds: [
      {
        id: 'pricing',
        title: 'How you pay',
        chip: 'Transparent price',
        lean: -2,
        a: 'Published prices: Basic $49 and Professional $79 per seat a month billed yearly, each with a credit allowance. Free plan available.',
        b: 'Quote only. Teams packages start at $3K a year; Enterprise is custom. Credit packages or unmetered access.',
        verdict: 'Apollo is cheaper and you know the price up front.',
      },
      {
        id: 'data',
        title: 'Data depth',
        chip: 'Data quality',
        lean: 1,
        a: 'Large self-serve contact and company database. An email costs 1 credit and a mobile number 8.',
        b: 'Enterprise database where you pay once per record and get 12 months of free updates.',
        verdict: 'ZoomInfo is built for teams that need depth and freshness at scale.',
      },
      {
        id: 'intent',
        title: 'Intent and signals',
        chip: 'Buyer intent',
        lean: 2,
        a: 'Buying-intent and signal filters on paid plans.',
        b: 'Intent data and WebSights website visitor identification are included in its packages.',
        verdict: 'ZoomInfo’s intent and visitor data go further.',
      },
      {
        id: 'outreach',
        title: 'Sending and calling',
        chip: 'Built-in sending',
        lean: -2,
        a: 'Unlimited sequences, a deliverability suite and a built-in US dialer.',
        b: 'Engagement tools are sold as part of its platform packages; most teams pair it with a separate sequencer.',
        verdict: 'Apollo puts data and outreach in one self-serve tool.',
      },
      {
        id: 'seats',
        title: 'Seats',
        chip: 'Big teams',
        lean: 1,
        a: 'Priced per seat, so cost grows with each rep.',
        b: 'Unlimited seats on its packages.',
        verdict: 'ZoomInfo scales better for large teams.',
      },
      {
        id: 'conversation',
        title: 'Call recording',
        chip: 'Conversation intel',
        lean: 1,
        a: 'Call recording and AI notes on paid plans.',
        b: 'Chorus conversation intelligence is included.',
        verdict: 'ZoomInfo bundles a mature call recording product.',
      },
      {
        id: 'enterprise',
        title: 'Security and admin',
        chip: 'Enterprise controls',
        lean: 1,
        a: 'Organization plan adds advanced admin controls and higher limits.',
        b: 'SCIM and Data Passport on Enterprise.',
        verdict: 'ZoomInfo has the deeper enterprise controls.',
      },
      {
        id: 'ai',
        title: 'AI and agents',
        chip: 'AI agents',
        lean: 0,
        a: 'AI research and writing in the platform, plus an MCP server.',
        b: 'AI copilot features across its platform packages.',
        verdict: 'Both ship AI assistants; neither is a clear winner.',
      },
      {
        id: 'trial',
        title: 'Trying it out',
        chip: 'Free start',
        lean: -1,
        a: 'Free plan, plus a 14-day trial of Professional.',
        b: 'Free trial after a sales conversation.',
        verdict: 'You can start on Apollo in minutes.',
      },
    ],
    pricing: {
      a: apolloPlans,
      b: [
        { name: 'Free trial', price: '$0', note: 'Request through sales' },
        { name: 'Teams', price: 'From $3K/yr', note: 'Quote. Unlimited seats, intent and WebSights' },
        { name: 'Enterprise', price: 'Custom', note: 'Adds SCIM and Data Passport' },
      ],
      aModel: apolloModel,
      bModel: 'Sold by quote. Pay once per record with 12 months of free updates, through a credit package or unmetered access.',
    },
    specs: [
      { label: 'Pricing', a: 'Published, per seat', b: 'Quote only' },
      { label: 'Cheapest paid plan', a: '$49/seat/mo yearly', b: 'From $3K/yr' },
      { label: 'Seats', a: 'Per seat', b: 'Unlimited' },
      { label: 'Email / mobile cost', a: '1 / 8 credits', b: 'One charge per record, 12 months of updates' },
      { label: 'Sequences', a: 'Unlimited, built in', b: 'Platform packages' },
      { label: 'Dialer', a: 'Built in (US)', b: 'Platform packages' },
      { label: 'Intent data', a: 'Paid plans', b: 'Included' },
      { label: 'Website visitors', a: 'Paid plans', b: 'WebSights included' },
      { label: 'Conversation intelligence', a: 'Call recording', b: 'Chorus included' },
      { label: 'SCIM', a: 'Not listed on pricing page', b: 'Enterprise' },
      { label: 'Free option', a: 'Free plan + 14-day trial', b: 'Free trial via sales' },
    ],
    take: [
      'For most teams under about 20 reps, Apollo is the practical choice: you can start today, the price is public, and sending is included.',
      'ZoomInfo earns its price when you have many reps, need intent and visitor data, and want one vendor for data and conversation intelligence. Unlimited seats change the math for big teams.',
      'If you mainly need emails for a list you’ve already built, a dedicated finder or a flat-price tool like Loopster can cost far less than either.',
    ],
    faqs: [
      {
        q: 'Is Apollo cheaper than ZoomInfo?',
        a: 'For small teams, yes. Apollo starts at $49 per seat a month billed yearly and has a free plan. ZoomInfo is sold by quote, with Teams packages from about $3K a year.',
      },
      {
        q: 'Does ZoomInfo have better data than Apollo?',
        a: 'ZoomInfo is built for depth and freshness at enterprise scale, and includes intent and website visitor data. Apollo’s database is large and self-serve. Test both on your own target accounts before you buy.',
      },
      {
        q: 'Can Apollo replace ZoomInfo?',
        a: 'For many startups and mid-size teams, yes, especially if you want sequences in the same tool. Large teams that rely on intent data, unlimited seats or Chorus usually stay on ZoomInfo.',
      },
    ],
    sources: [SRC.apollo, SRC.zoominfo],
  },

  // ─── Prospeo vs Apollo ──────────────────────────────────────────────────────
  {
    slug: 'prospeo-vs-apollo',
    a: prospeo,
    b: apollo,
    category: 'B2B contact data',
    title: 'Prospeo vs Apollo: email finding, pricing and which to pick',
    description:
      'Prospeo vs Apollo compared: email and mobile finding, credit costs, data freshness, sequences and free plans. Checked December 2026.',
    summary:
      'Both find emails and phone numbers from a B2B database. Prospeo focuses on finding contact data and only charges when it finds an email. Apollo adds sequences and a dialer on top.',
    verdict:
      'Prospeo if you just need emails and mobiles for lists you build elsewhere. Apollo if you want data and outreach in one platform.',
    author: 'abdullah-liaqat',
    published: '2026-12-05',
    updated: '2026-12-05',
    pickA: [
      'You only want to pay for emails that are actually found',
      'You send from a separate tool such as Smartlead or Instantly',
      'You want weekly refreshed data',
      'You want the cheapest entry plan',
    ],
    pickB: [
      'You want sequences, a dialer and data in one place',
      'You need several reps on one shared platform',
      'You want cheaper mobile numbers per credit',
    ],
    rounds: [
      {
        id: 'pricing',
        title: 'Entry price',
        chip: 'Low cost',
        lean: -1,
        a: 'Starter is $49 per user a month ($37 billed yearly), with 24K credits a year.',
        b: 'Basic is $49 per seat a month billed yearly, with 30K credits a year.',
        verdict: 'Prospeo is cheaper to start; Apollo gives a few more credits.',
      },
      {
        id: 'email',
        title: 'Finding emails',
        chip: 'Email finding',
        lean: -1,
        a: 'An email costs 1 credit, and you’re only charged when one is found.',
        b: 'An email costs 1 credit.',
        verdict: 'Prospeo’s pay-on-find rule means fewer wasted credits.',
      },
      {
        id: 'mobile',
        title: 'Mobile numbers',
        chip: 'Phone numbers',
        lean: 1,
        a: 'A mobile number costs 10 credits.',
        b: 'A mobile number costs 8 credits.',
        verdict: 'Apollo is a little cheaper per mobile.',
      },
      {
        id: 'freshness',
        title: 'Data freshness',
        chip: 'Data quality',
        lean: -1,
        a: 'Data is refreshed weekly. 41 search filters.',
        b: 'Large database with many filters, including intent signals on paid plans.',
        verdict: 'Prospeo leans on freshness; Apollo on breadth of filters.',
      },
      {
        id: 'outreach',
        title: 'Sending and calling',
        chip: 'Built-in sending',
        lean: 2,
        a: 'No sequencer. Export or sync to your sending tool.',
        b: 'Unlimited sequences, a deliverability suite and a built-in US dialer.',
        verdict: 'Apollo is a full outreach platform. Prospeo is a data tool.',
      },
      {
        id: 'integrations',
        title: 'CRM and AI tools',
        chip: 'Integrations',
        lean: 0,
        a: 'HubSpot and Salesforce from Growth. MCP server for AI agents.',
        b: 'CRM integrations and an MCP server.',
        verdict: 'Both connect to your CRM and to AI agents.',
      },
      {
        id: 'credits',
        title: 'Credit rules',
        chip: 'Predictable bill',
        lean: 0,
        a: 'Credits don’t roll over. Extra credits cost $10 per 1,000.',
        b: 'Credits come per seat each year. Monthly billing costs more than yearly.',
        verdict: 'Read the credit rules on both before you pick a plan size.',
      },
      {
        id: 'trial',
        title: 'Trying it out',
        chip: 'Free start',
        lean: 0,
        a: 'Free plan with 100 credits a month.',
        b: 'Free plan with limited credits, plus a 14-day trial of Professional.',
        verdict: 'Both are free to test.',
      },
    ],
    pricing: {
      a: [
        { name: 'Free', price: '$0', note: '100 credits a month' },
        { name: 'Starter', price: '$49/user', note: '$37 a month billed yearly. 24K credits a year' },
        { name: 'Growth', price: '$99/user', note: '$74 a month billed yearly. 60K credits, HubSpot and Salesforce' },
        { name: 'Pro', price: '$249/user', note: '$187 a month billed yearly. 180K credits a year' },
      ],
      b: apolloPlans,
      aModel: 'An email costs 1 credit, only when found; a mobile costs 10. Credits don’t roll over; extra credits are $10 per 1,000.',
      bModel: apolloModel,
    },
    specs: [
      { label: 'Cheapest paid plan', a: '$49/user/mo, or $37 billed yearly', b: '$49/seat/mo billed yearly' },
      { label: 'Email cost', a: '1 credit, only when found', b: '1 credit' },
      { label: 'Mobile cost', a: '10 credits', b: '8 credits' },
      { label: 'Data refresh', a: 'Weekly', b: 'Not stated on pricing page' },
      { label: 'Search filters', a: '41', b: 'Many, plus intent' },
      { label: 'Sequences', a: 'No', b: 'Unlimited' },
      { label: 'Dialer', a: 'No', b: 'Built in (US)' },
      { label: 'CRM', a: 'HubSpot, Salesforce from Growth', b: 'CRM integrations' },
      { label: 'MCP server', a: 'Yes', b: 'Yes' },
      { label: 'Free option', a: '100 credits a month', b: 'Free plan + 14-day trial' },
    ],
    take: [
      'If you already send from Smartlead, Instantly or similar, Prospeo is the leaner buy: you pay less and only for emails it finds.',
      'If you want one tool to find people and email or call them, Apollo does both and the extra cost buys you the sequencer.',
      'For whole workflows (lists, enrichment and AI research in a table) with emails included, Loopster is worth a look too.',
    ],
    faqs: [
      {
        q: 'Is Prospeo cheaper than Apollo?',
        a: 'At entry level, yes: $37 per user a month billed yearly versus $49 per seat for Apollo Basic. Apollo includes a few more credits and adds sequences and a dialer.',
      },
      {
        q: 'Does Prospeo charge for emails it can’t find?',
        a: 'No. Prospeo only charges the 1 email credit when it finds an email.',
      },
      {
        q: 'Can Prospeo send cold emails?',
        a: 'No. Prospeo finds contact data; you send from another tool. Apollo has sequences built in.',
      },
    ],
    sources: [SRC.prospeo, SRC.apollo],
  },
];

/** Old slugs that now live elsewhere. next.config.ts turns these into 301 redirects. */
export const COMPARE_REDIRECTS: Record<string, string> = {
  'clay-vs-loopster': 'loopster-vs-clay',
};

export function getComparison(slug: string) {
  return comparisons.find((c) => c.slug === slug);
}

/** In menu order, as listed in `comparisons`. */
export function listComparisons() {
  return comparisons;
}

/** "Loopster vs Clay" */
export const comparisonLabel = (c: Pick<Comparison, 'a' | 'b'>) => `${c.a.name} vs ${c.b.name}`;

export const formatDate = (iso: string) =>
  new Date(iso).toLocaleDateString('en-GB', { day: 'numeric', month: 'long', year: 'numeric', timeZone: 'UTC' });
