import { ArrowUpRight } from 'lucide-react';
import type { Metadata } from 'next';
import Link from 'next/link';
import { BookDemoButton } from '@/components/BookDemoButton';
import { PageShell } from '@/components/PageShell';
import { ToolBadge } from '@/components/compare/ToolBadge';
import { formatDate, listComparisons } from '@/lib/compare';

const title = 'Sales tool comparisons | Veleads';
const description =
  'Honest, round-by-round comparisons of the outbound and lead data tools B2B teams ask us about, with prices checked against each tool’s own site.';

export const metadata: Metadata = {
  title,
  description,
  alternates: { canonical: '/compare' },
  openGraph: { title, description, url: '/compare' },
  twitter: { title, description },
};

export default function CompareIndexPage() {
  const all = listComparisons();
  return (
    <PageShell>
      {/* Dark matchup board: every comparison is a row with the two tools facing off. */}
      <section className="pt-[72px]">
        <div className="panel relative isolate overflow-hidden bg-inverse-bg text-inverse-text">
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-0 -z-10 bg-[radial-gradient(50%_60%_at_15%_0%,rgba(91,91,246,0.5),transparent_70%),radial-gradient(40%_50%_at_95%_100%,rgba(94,234,212,0.25),transparent_70%)]"
          />
          <div className="container-page grid gap-10 py-16 md:grid-cols-[minmax(0,1fr)_minmax(0,22rem)] md:items-end md:py-24">
            <div className="flex flex-col gap-6">
              <span className="eyebrow text-accent">Compare</span>
              <h1 className="display-l max-w-[40rem]">
                Two tools enter. <span className="text-accent">You pick the winner.</span>
              </h1>
            </div>
            <p className="lead text-inverse-text-muted max-md:text-[1.0625rem] max-md:leading-relaxed">
              The outbound and data tools founders ask us about, compared round by round. Prices checked against each
              tool’s own site.
            </p>
          </div>

          <div className="container-page pb-12 md:pb-16">
            <ul className="flex flex-col gap-3">
              {all.map((c, i) => (
                <li key={c.slug}>
                  <Link
                    href={`/compare/${c.slug}`}
                    className="group grid items-center gap-5 rounded-xl border border-white/10 bg-white/[0.04] p-5 transition-colors duration-300 hover:border-white/25 hover:bg-white/[0.08] md:grid-cols-[3rem_minmax(0,1fr)_auto_minmax(0,1fr)_12rem_2.5rem] md:gap-6 md:p-7"
                  >
                    <span className="font-display text-sm font-semibold text-inverse-text-muted">
                      {String(i + 1).padStart(2, '0')}
                    </span>
                    <span className="flex items-center gap-4">
                      <ToolBadge monogram={c.a.monogram} side="a" />
                      <span className="flex flex-col">
                        <span className="heading-3">{c.a.name}</span>
                        <span className="text-sm text-inverse-text-muted">from {c.a.fromPrice}/mo</span>
                      </span>
                    </span>
                    <span
                      aria-hidden="true"
                      className="flex h-11 w-11 items-center justify-center rounded-full bg-surface font-display text-sm font-semibold text-text transition-transform duration-500 ease-out-soft group-hover:rotate-[360deg] max-md:hidden"
                    >
                      vs
                    </span>
                    <span className="sr-only">versus</span>
                    <span className="flex items-center gap-4 md:flex-row-reverse md:text-right">
                      <ToolBadge monogram={c.b.monogram} side="b" />
                      <span className="flex flex-col">
                        <span className="heading-3">{c.b.name}</span>
                        <span className="text-sm text-inverse-text-muted">from {c.b.fromPrice}/mo</span>
                      </span>
                    </span>
                    <span className="flex flex-col gap-1 text-sm md:text-right">
                      <span className="font-medium text-inverse-text">{c.category}</span>
                      <span className="text-inverse-text-muted">
                        Checked <time dateTime={c.updated}>{formatDate(c.updated)}</time>
                      </span>
                    </span>
                    <ArrowUpRight
                      className="h-6 w-6 text-accent transition-transform duration-300 ease-out-soft group-hover:rotate-45 max-md:hidden"
                      aria-hidden="true"
                    />
                  </Link>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </section>

      <section className="py-16 md:py-24">
        <div className="container-page grid gap-6 md:grid-cols-3">
          {[
            {
              n: '01',
              t: 'Checked at the source',
              b: 'Every price and plan limit comes from the tool’s own pricing page, with the date we checked it.',
            },
            {
              n: '02',
              t: 'Scored round by round',
              b: 'Each comparison is split into rounds. Switch off what you don’t care about and the score updates.',
            },
            {
              n: '03',
              t: 'A straight answer',
              b: 'Every page opens with who should pick which tool, so you can stop reading there if you like.',
            },
          ].map((x) => (
            <div key={x.n} data-reveal className="flex flex-col gap-3 border-t-2 border-text pt-5">
              <span className="font-display text-sm font-semibold text-brand-text">{x.n}</span>
              <h2 className="heading-4">{x.t}</h2>
              <p className="text-text-secondary">{x.b}</p>
            </div>
          ))}
        </div>

        <div className="container-page mt-14">
          <div
            data-reveal
            className="flex flex-col items-start gap-4 rounded-xl bg-bg p-7 md:flex-row md:items-center md:justify-between md:p-10"
          >
            <div className="flex flex-col gap-2">
              <span className="heading-3">Rather skip the tool shopping?</span>
              <p className="text-text-secondary">
                We run outbound for B2B founders, data and tools included. Book a 30-minute strategy call.
              </p>
            </div>
            <BookDemoButton variant="dark" className="shrink-0" />
          </div>
        </div>
      </section>
    </PageShell>
  );
}
