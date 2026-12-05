import { ArrowRight, ArrowUpRight, Check, ExternalLink, Plus } from 'lucide-react';
import type { Metadata } from 'next';
import Image from 'next/image';
import Link from 'next/link';
import { notFound } from 'next/navigation';
import { BookDemoButton } from '@/components/BookDemoButton';
import { PageShell } from '@/components/PageShell';
import { Scoreboard } from '@/components/compare/Scoreboard';
import { ToolBadge } from '@/components/compare/ToolBadge';
import { ToolLogo } from '@/components/compare/ToolLogo';
import { authors } from '@/lib/authors';
import { comparisonLabel, comparisons, formatDate, getComparison, type SignupCta } from '@/lib/compare';
import { SITE_URL } from '@/lib/site-url';

export const dynamicParams = false;

export function generateStaticParams() {
  return comparisons.map(({ slug }) => ({ slug }));
}

export async function generateMetadata({ params }: PageProps<'/compare/[slug]'>): Promise<Metadata> {
  const { slug } = await params;
  const c = getComparison(slug);
  if (!c) return {};
  const title = `${c.title} | Veleads`;
  return {
    title,
    description: c.description,
    alternates: { canonical: `/compare/${slug}` },
    openGraph: {
      type: 'article',
      title,
      description: c.description,
      url: `/compare/${slug}`,
      publishedTime: c.published,
      modifiedTime: c.updated,
    },
    twitter: { title, description: c.description },
  };
}

export default async function ComparePage({ params }: PageProps<'/compare/[slug]'>) {
  const { slug } = await params;
  const c = getComparison(slug);
  if (!c) notFound();
  const { a, b } = c;
  const author = authors[c.author];
  const url = `${SITE_URL}/compare/${slug}`;
  const others = comparisons.filter((o) => o.slug !== slug);

  // Article, FAQ and breadcrumb structured data for search engines and AI assistants.
  const jsonLd = [
    {
      '@context': 'https://schema.org',
      '@type': 'Article',
      headline: c.title,
      description: c.description,
      datePublished: c.published,
      dateModified: c.updated,
      author: {
        '@type': 'Person',
        name: author.name,
        jobTitle: author.role,
        url: author.linkedin,
        sameAs: [author.linkedin],
        worksFor: { '@type': 'Organization', name: 'Veleads', url: SITE_URL },
      },
      publisher: { '@type': 'Organization', name: 'Veleads', url: SITE_URL, logo: `${SITE_URL}/icon.svg` },
      about: [
        { '@type': 'SoftwareApplication', name: a.name, url: a.url, applicationCategory: 'BusinessApplication' },
        { '@type': 'SoftwareApplication', name: b.name, url: b.url, applicationCategory: 'BusinessApplication' },
      ],
      mainEntityOfPage: url,
    },
    {
      '@context': 'https://schema.org',
      '@type': 'FAQPage',
      mainEntity: c.faqs.map((f) => ({ '@type': 'Question', name: f.q, acceptedAnswer: { '@type': 'Answer', text: f.a } })),
    },
    {
      '@context': 'https://schema.org',
      '@type': 'BreadcrumbList',
      itemListElement: [
        { '@type': 'ListItem', position: 1, name: 'Home', item: SITE_URL },
        { '@type': 'ListItem', position: 2, name: comparisonLabel(c), item: url },
      ],
    },
  ];

  return (
    <PageShell>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />

      {/* Face-off hero: the two tools on either side of a VS seal. */}
      <section className="pt-[72px]">
        <div className="panel relative isolate overflow-hidden bg-inverse-bg text-inverse-text">
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-0 -z-10 bg-[radial-gradient(45%_70%_at_0%_100%,rgba(91,91,246,0.55),transparent_70%),radial-gradient(45%_70%_at_100%_100%,rgba(94,234,212,0.35),transparent_70%)]"
          />
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-0 -z-10 bg-[linear-gradient(to_right,rgba(255,255,255,0.06)_1px,transparent_1px),linear-gradient(to_bottom,rgba(255,255,255,0.06)_1px,transparent_1px)] bg-[size:48px_48px] [mask-image:radial-gradient(ellipse_70%_60%_at_50%_40%,#000_20%,transparent_100%)]"
          />

          <div className="container-page flex flex-col items-center gap-6 pt-10 text-center md:pt-14">
            <span className="eyebrow text-accent">{c.category}</span>
            <h1 className="display-l max-w-[52rem]">
              {a.name} <span className="text-inverse-text-muted">vs</span> {b.name}
            </h1>
            <p className="lead max-w-[40rem] text-inverse-text-muted max-md:text-[1.0625rem] max-md:leading-relaxed">
              {c.summary}
            </p>
            {c.cta && (
              <div className="flex flex-col items-center gap-2">
                <SignupLink cta={c.cta} tool={c.cta.tool === 'a' ? a.name : b.name} />
                <span className="text-xs text-inverse-text-muted">{c.cta.pitch}</span>
              </div>
            )}
          </div>

          <div className="container-page relative mt-12 grid gap-3 pb-12 md:mt-16 md:grid-cols-2 md:gap-0 md:pb-16">
            {[
              { tool: a, side: 'a' as const },
              { tool: b, side: 'b' as const },
            ].map(({ tool, side }) => (
              <div
                key={side}
                className={`flex flex-col gap-5 rounded-xl border border-white/10 bg-white/[0.04] p-6 backdrop-blur-sm md:p-10 ${
                  side === 'a' ? 'md:mr-10 md:items-start md:text-left' : 'md:ml-10 md:items-end md:text-right'
                }`}
              >
                <div className={`flex flex-col items-start gap-3 ${side === 'b' ? 'md:items-end' : ''}`}>
                  <ToolLogo logo={tool.logo} className="h-11 w-auto md:h-14" />
                  <span className="text-inverse-text-muted">{tool.tagline}</span>
                </div>
                <div className="flex flex-col gap-1">
                  <span className="text-sm text-inverse-text-muted">Paid plans from</span>
                  <span className="stat">{tool.fromPrice}</span>
                  <span className="text-sm text-inverse-text-muted">{tool.fromNote}</span>
                </div>
              </div>
            ))}
            <span
              aria-hidden="true"
              className="absolute left-1/2 top-1/2 hidden h-24 w-24 -translate-x-1/2 -translate-y-1/2 items-center justify-center rounded-full bg-surface font-display text-3xl font-semibold text-text shadow-[0_0_0_10px_rgba(255,255,255,0.08),0_0_0_22px_rgba(255,255,255,0.04)] md:flex"
            >
              vs
            </span>
          </div>
        </div>
      </section>

      {/* The short answer */}
      <section aria-labelledby="verdict-title" className="py-16 md:py-24">
        <div className="container-page flex flex-col gap-10">
          <div data-reveal className="flex max-w-[50rem] flex-col gap-4">
            <span className="eyebrow text-text-muted">The short answer</span>
            <h2 id="verdict-title" className="heading-1">
              {c.verdict}
            </h2>
            <p className="text-sm text-text-muted">
              Facts checked against both pricing pages on <time dateTime={c.updated}>{formatDate(c.updated)}</time>.
            </p>
          </div>
          <div className="grid gap-3 md:grid-cols-2">
            {[
              { tool: a, side: 'a' as const, items: c.pickA },
              { tool: b, side: 'b' as const, items: c.pickB },
            ].map(({ tool, side, items }) => (
              <div
                key={side}
                data-reveal
                className={`flex flex-col gap-5 rounded-xl p-6 md:p-8 ${side === 'a' ? 'bg-brand-subtle' : 'bg-accent-subtle'}`}
              >
                <div className="flex items-center gap-3">
                  <ToolBadge logo={tool.logo} side={side} />
                  <h3 className="heading-3">Pick {tool.name} if…</h3>
                </div>
                <ul className="flex flex-col gap-3">
                  {items.map((item) => (
                    <li key={item} className="flex gap-3 text-text-secondary">
                      <Check
                        className={`mt-1 h-4 w-4 shrink-0 ${side === 'a' ? 'text-brand-text' : 'text-accent-text'}`}
                        strokeWidth={3}
                        aria-hidden="true"
                      />
                      {item}
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Round by round */}
      <section aria-labelledby="rounds-title" className="bg-bg py-16 md:py-24">
        <div className="container-page flex flex-col gap-10">
          <div data-reveal className="flex max-w-[44rem] flex-col gap-4">
            <span className="eyebrow text-text-muted">Round by round</span>
            <h2 id="rounds-title" className="heading-1">
              {c.rounds.length} rounds. <span className="text-brand-text">You pick what counts.</span>
            </h2>
            <p className="text-text-secondary">
              Each round leans one way. Switch off the ones that don’t matter to you and the score updates.
            </p>
          </div>
          <Scoreboard a={a} b={b} rounds={c.rounds} />
        </div>
      </section>

      {/* Pricing ladders */}
      <section aria-labelledby="pricing-title" className="py-16 md:py-24">
        <div className="container-page flex flex-col gap-10">
          <div data-reveal className="flex max-w-[44rem] flex-col gap-4">
            <span className="eyebrow text-text-muted">Pricing</span>
            <h2 id="pricing-title" className="heading-1">
              Two ways to charge <span className="text-brand-text">for the same job.</span>
            </h2>
          </div>
          <div className="grid gap-3 md:grid-cols-2">
            {[
              { tool: a, side: 'a' as const, plans: c.pricing.a, model: c.pricing.aModel },
              { tool: b, side: 'b' as const, plans: c.pricing.b, model: c.pricing.bModel },
            ].map(({ tool, side, plans, model }) => (
              <div key={side} data-reveal className="flex flex-col gap-5 rounded-xl border border-border p-6 md:p-8">
                <div className="flex items-center gap-3">
                  <ToolBadge logo={tool.logo} side={side} size="sm" />
                  <h3 className="heading-4">{tool.name}</h3>
                </div>
                <ol className="flex flex-col">
                  {plans.map((p, i) => (
                    <li key={p.name} className="relative flex gap-4 pb-5 last:pb-0">
                      {/* Step rail */}
                      <span className="flex flex-col items-center">
                        <span
                          className={`h-3 w-3 shrink-0 translate-y-1.5 rounded-full ${
                            side === 'a' ? 'bg-brand' : 'bg-accent-hover'
                          }`}
                          style={{ opacity: 0.4 + (0.6 * (i + 1)) / plans.length }}
                        />
                        {i < plans.length - 1 && <span className="mt-2.5 w-px flex-1 bg-border" />}
                      </span>
                      <div className="flex min-w-0 flex-1 flex-col gap-0.5">
                        <div className="flex items-baseline justify-between gap-3">
                          <span className="font-semibold">{p.name}</span>
                          <span className="font-display text-xl font-semibold tracking-tight">{p.price}</span>
                        </div>
                        <span className="text-sm text-text-muted">{p.note}</span>
                      </div>
                    </li>
                  ))}
                </ol>
                <p className="mt-auto rounded-lg bg-bg p-4 text-sm text-text-secondary">{model}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Spec sheet */}
      <section aria-labelledby="specs-title" className="pb-16 md:pb-24">
        <div className="container-page flex flex-col gap-8">
          <h2 id="specs-title" data-reveal className="heading-3">
            Side by side
          </h2>
          <div data-reveal className="overflow-x-auto rounded-xl border border-border">
            <table className="w-full min-w-[36rem] border-collapse text-left text-[0.9375rem]">
              <thead>
                <tr className="bg-bg">
                  <th scope="col" className="w-1/3 px-5 py-4 font-medium text-text-muted">
                    <span className="sr-only">Feature</span>
                  </th>
                  {[
                    { tool: a, side: 'a' as const },
                    { tool: b, side: 'b' as const },
                  ].map(({ tool, side }) => (
                    <th key={side} scope="col" className="px-5 py-4">
                      <span className="inline-flex items-center gap-2.5 font-semibold">
                        <ToolBadge logo={tool.logo} side={side} size="sm" /> {tool.name}
                      </span>
                    </th>
                  ))}
                </tr>
              </thead>
              <tbody>
                {c.specs.map((s) => (
                  <tr key={s.label} className="border-t border-border">
                    <th scope="row" className="px-5 py-4 font-medium text-text">
                      {s.label}
                    </th>
                    <td className="px-5 py-4 text-text-secondary">{s.a}</td>
                    <td className="px-5 py-4 text-text-secondary">{s.b}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      </section>

      {/* Our take */}
      <section aria-labelledby="take-title" className="pb-16 md:pb-24">
        <div className="container-page">
          <div
            data-reveal
            className="grid gap-8 rounded-xl bg-inverse-bg p-7 text-inverse-text md:grid-cols-[14rem_minmax(0,1fr)] md:gap-12 md:p-12"
          >
            <div className="flex flex-row items-center gap-4 md:flex-col md:items-start">
              <Image src={author.image} alt="" width={72} height={72} className="h-16 w-16 rounded-full md:h-[72px] md:w-[72px]" />
              <div className="flex flex-col">
                <span className="font-semibold">{author.name}</span>
                <span className="text-sm text-inverse-text-muted">{author.role}</span>
              </div>
            </div>
            <div className="flex flex-col gap-5">
              <h2 id="take-title" className="heading-3">
                Our take
              </h2>
              {c.take.map((p) => (
                <p key={p} className="text-inverse-text-muted md:text-lg md:leading-relaxed">
                  {p}
                </p>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* FAQ */}
      <section aria-labelledby="faq-title" className="pb-16 md:pb-24">
        <div className="container-page grid gap-8 md:grid-cols-[minmax(0,20rem)_minmax(0,1fr)] md:gap-16">
          <h2 id="faq-title" data-reveal className="heading-1">
            Questions people ask
          </h2>
          <div className="flex flex-col">
            {c.faqs.map((f) => (
              <details key={f.q} data-reveal className="group border-b border-border py-5 first:pt-0">
                <summary className="flex cursor-pointer list-none items-center justify-between gap-4 font-semibold [&::-webkit-details-marker]:hidden">
                  {f.q}
                  <Plus
                    className="h-5 w-5 shrink-0 text-brand-text transition-transform duration-300 group-open:rotate-45"
                    aria-hidden="true"
                  />
                </summary>
                <p className="mt-3 text-text-secondary">{f.a}</p>
              </details>
            ))}
          </div>
        </div>
      </section>

      {/* Sources and CTA */}
      <section className="pb-16 md:pb-28">
        <div className="container-page flex flex-col gap-6">
          <div data-reveal className="flex flex-col gap-3 text-sm text-text-muted">
            <span className="font-semibold text-text">Sources</span>
            <ul className="flex flex-wrap gap-x-6 gap-y-2">
              {c.sources.map((s) => (
                <li key={s.url}>
                  <a
                    href={s.url}
                    target="_blank"
                    rel="noopener nofollow"
                    className="inline-flex items-center gap-1.5 underline-offset-4 hover:text-text hover:underline"
                  >
                    {s.label} <ExternalLink className="h-3.5 w-3.5" aria-hidden="true" />
                  </a>
                </li>
              ))}
            </ul>
            <p>
              Prices are list prices in USD as published on {formatDate(c.updated)}.
            </p>
          </div>

          {c.cta && (
            <div
              data-reveal
              className="relative isolate flex flex-col items-start gap-5 overflow-hidden rounded-xl bg-brand p-7 text-white md:flex-row md:items-center md:justify-between md:p-10"
            >
              <div
                aria-hidden="true"
                className="pointer-events-none absolute inset-0 -z-10 bg-[radial-gradient(60%_120%_at_100%_0%,rgba(94,234,212,0.45),transparent_70%)]"
              />
              <div className="flex items-center gap-4">
                <ToolBadge logo={(c.cta.tool === 'a' ? a : b).logo} side={c.cta.tool} />
                <div className="flex flex-col gap-1">
                  <span className="heading-3">Ready to try {(c.cta.tool === 'a' ? a : b).name}?</span>
                  <p className="text-white/80">{c.cta.pitch}</p>
                </div>
              </div>
              <SignupLink cta={c.cta} tool={(c.cta.tool === 'a' ? a : b).name} className="shrink-0" />
            </div>
          )}
          {c.cta?.affiliate && (
            <p className="-mt-3 text-xs text-text-muted">
              Disclosure: some links on this page are affiliate links. If you sign up through them, Veleads may earn a
              commission at no extra cost to you. It doesn’t change the facts above, which come from each tool’s own pricing page.
            </p>
          )}

          <div
            data-reveal
            className="flex flex-col items-start gap-4 rounded-xl bg-inverse-bg p-7 text-inverse-text md:flex-row md:items-center md:justify-between md:p-10"
          >
            <div className="flex flex-col gap-2">
              <span className="heading-3">Rather skip the tool shopping?</span>
              <p className="text-inverse-text-muted">
                We run outbound for B2B founders, data and tools included. Book a 30-minute strategy call.
              </p>
            </div>
            <BookDemoButton variant="light" className="shrink-0" />
          </div>

          {others.length > 0 && (
            <nav aria-labelledby="more-title" data-reveal className="flex flex-col gap-3">
              <span id="more-title" className="text-sm font-semibold text-text">
                More tool comparisons
              </span>
              <ul className="grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
                {others.map((o) => (
                  <li key={o.slug}>
                    <Link
                      href={`/compare/${o.slug}`}
                      className="group flex h-full items-center justify-between gap-4 rounded-xl border border-border p-5 transition-colors hover:bg-bg"
                    >
                      <span className="flex items-center gap-3">
                        <span className="flex -space-x-2">
                          <ToolBadge logo={o.a.logo} side="a" size="sm" />
                          <ToolBadge logo={o.b.logo} side="b" size="sm" />
                        </span>
                        <span className="font-semibold text-text">{comparisonLabel(o)}</span>
                      </span>
                      <ArrowUpRight
                        className="h-5 w-5 shrink-0 text-brand-text transition-transform duration-300 ease-out-soft group-hover:rotate-45"
                        aria-hidden="true"
                      />
                    </Link>
                  </li>
                ))}
              </ul>
            </nav>
          )}
        </div>
      </section>
    </PageShell>
  );
}

/** Sign-up button for one of the tools. Affiliate links are marked sponsored so search engines don’t count them. */
function SignupLink({
  cta,
  tool,
  className = '',
}: {
  cta: SignupCta;
  tool: string;
  className?: string;
}) {
  return (
    <a
      href={cta.href}
      target="_blank"
      rel={cta.affiliate ? 'sponsored nofollow noopener' : 'nofollow noopener'}
      data-cta={`signup-${tool.toLowerCase()}`}
      className={`group inline-flex h-12 items-center gap-2 rounded-full bg-white px-6 font-semibold text-text transition-colors hover:bg-white/90 ${className}`}
    >
      {cta.label}
      <ArrowRight className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-0.5" aria-hidden="true" />
    </a>
  );
}
