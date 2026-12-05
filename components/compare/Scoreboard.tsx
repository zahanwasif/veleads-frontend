'use client';

import { useState } from 'react';
import type { Round, Tool } from '@/lib/compare';
import { ToolBadge } from './ToolBadge';

const LEAN_STEPS = [-2, -1, 0, 1, 2] as const;

function leanLabel(score: number, a: string, b: string) {
  if (Math.abs(score) < 0.25) return 'Too close to call';
  const tool = score < 0 ? a : b;
  return Math.abs(score) >= 1 ? `Strongly ${tool}` : `Leans ${tool}`;
}

// Round-by-round scorecard. Visitors switch rounds off that don't matter to them,
// and the tug-of-war bar at the top re-scores the matchup from the rounds left on.
export function Scoreboard({ a, b, rounds }: { a: Tool; b: Tool; rounds: Round[] }) {
  const [on, setOn] = useState<Set<string>>(() => new Set(rounds.map((r) => r.id)));
  const active = rounds.filter((r) => on.has(r.id));
  const score = active.length ? active.reduce((sum, r) => sum + r.lean, 0) / active.length : 0;
  const winsA = active.filter((r) => r.lean < 0).length;
  const winsB = active.filter((r) => r.lean > 0).length;
  // -2..2 mapped to 4%..96% of the bar.
  const needle = 50 + (score / 2) * 46;

  const toggle = (id: string) =>
    setOn((prev) => {
      const next = new Set(prev);
      if (next.has(id)) next.delete(id);
      else next.add(id);
      return next;
    });

  return (
    <div className="flex flex-col gap-6">
      {/* Tug of war */}
      <div data-reveal className="rounded-xl bg-inverse-bg p-6 text-inverse-text md:p-8">
        <div className="flex items-center justify-between gap-4">
          <div className="flex items-center gap-3">
            <ToolBadge monogram={a.monogram} side="a" />
            <div className="flex flex-col">
              <span className="font-semibold">{a.name}</span>
              <span className="text-sm text-inverse-text-muted">
                {winsA} {winsA === 1 ? 'round' : 'rounds'}
              </span>
            </div>
          </div>
          <div className="flex flex-row-reverse items-center gap-3 text-right">
            <ToolBadge monogram={b.monogram} side="b" />
            <div className="flex flex-col">
              <span className="font-semibold">{b.name}</span>
              <span className="text-sm text-inverse-text-muted">
                {winsB} {winsB === 1 ? 'round' : 'rounds'}
              </span>
            </div>
          </div>
        </div>

        <div className="relative mt-6 h-3 rounded-full bg-[linear-gradient(to_right,var(--color-brand),rgba(255,255,255,0.12)_50%,var(--color-accent))]">
          <span aria-hidden="true" className="absolute left-1/2 top-1/2 h-6 w-px -translate-y-1/2 bg-white/30" />
          <span
            aria-hidden="true"
            className="absolute top-1/2 h-7 w-7 -translate-x-1/2 -translate-y-1/2 rounded-full border-4 border-inverse-bg bg-white shadow-[0_0_0_4px_rgba(255,255,255,0.15)] transition-[left] duration-500 ease-out-soft"
            style={{ left: `${needle}%` }}
          />
        </div>
        <p className="mt-5 text-center font-display text-2xl font-semibold tracking-tight" aria-live="polite">
          {active.length ? leanLabel(score, a.name, b.name) : 'Pick at least one thing that matters'}
        </p>

        <fieldset className="mt-6 border-t border-white/10 pt-6">
          <legend className="sr-only">What matters to you</legend>
          <p className="mb-3 text-sm text-inverse-text-muted">What matters to you? Switch off what doesn’t.</p>
          <div className="flex flex-wrap gap-2">
            {rounds.map((r) => {
              const pressed = on.has(r.id);
              return (
                <button
                  key={r.id}
                  type="button"
                  aria-pressed={pressed}
                  onClick={() => toggle(r.id)}
                  className={`rounded-full border px-3.5 py-1.5 text-sm font-medium transition-colors ${
                    pressed
                      ? 'border-white/0 bg-white text-text'
                      : 'border-white/20 bg-transparent text-inverse-text-muted line-through decoration-white/40 hover:text-inverse-text'
                  }`}
                >
                  {r.chip}
                </button>
              );
            })}
          </div>
        </fieldset>
      </div>

      {/* Rounds. On desktop a header names each column; on mobile each answer carries its badge. */}
      <div aria-hidden="true" className="hidden grid-cols-[minmax(0,1fr)_13rem_minmax(0,1fr)] gap-6 px-6 md:grid">
        <span className="flex items-center gap-2 px-3 text-sm font-semibold">
          <ToolBadge monogram={a.monogram} side="a" size="sm" /> {a.name}
        </span>
        <span />
        <span className="flex items-center gap-2 px-3 text-sm font-semibold">
          <ToolBadge monogram={b.monogram} side="b" size="sm" /> {b.name}
        </span>
      </div>
      <ol className="flex flex-col gap-3">
        {rounds.map((r, i) => {
          const isOn = on.has(r.id);
          const aWins = r.lean < 0;
          const bWins = r.lean > 0;
          return (
            <li
              key={r.id}
              data-reveal
              className={`grid gap-4 rounded-xl border border-border bg-surface p-5 transition-opacity duration-300 md:grid-cols-[minmax(0,1fr)_13rem_minmax(0,1fr)] md:items-center md:gap-6 md:p-6 ${
                isOn ? '' : 'opacity-40'
              }`}
            >
              <div className={`order-2 flex gap-3 rounded-lg p-3 md:order-1 ${aWins ? 'bg-brand-subtle' : ''}`}>
                <ToolBadge monogram={a.monogram} side="a" size="sm" className="md:hidden" />
                <p className="text-[0.9375rem] leading-relaxed text-text-secondary">
                  <span className="sr-only">{a.name}: </span>
                  {r.a}
                </p>
              </div>

              <div className="order-1 flex flex-col items-center gap-3 text-center md:order-2">
                <span className="text-xs font-semibold uppercase tracking-[1.4px] text-text-muted">
                  Round {String(i + 1).padStart(2, '0')}
                </span>
                <h3 className="heading-4 leading-tight">{r.title}</h3>
                <div
                  className="flex items-center gap-1.5"
                  role="img"
                  aria-label={r.lean === 0 ? 'Even' : `${Math.abs(r.lean) === 2 ? 'Clear win' : 'Edge'} for ${aWins ? a.name : b.name}`}
                >
                  {LEAN_STEPS.map((step) => {
                    const hit = step === r.lean;
                    const tone = step < 0 ? 'bg-brand' : step > 0 ? 'bg-accent-hover' : 'bg-text-muted';
                    return (
                      <span
                        key={step}
                        className={`rounded-full transition-all ${
                          hit ? `h-3.5 w-3.5 ${tone}` : 'h-2 w-2 bg-border'
                        }`}
                      />
                    );
                  })}
                </div>
                <p className="text-sm font-medium text-text">{r.verdict}</p>
              </div>

              <div className={`order-3 flex gap-3 rounded-lg p-3 ${bWins ? 'bg-accent-subtle' : ''}`}>
                <ToolBadge monogram={b.monogram} side="b" size="sm" className="md:hidden" />
                <p className="text-[0.9375rem] leading-relaxed text-text-secondary">
                  <span className="sr-only">{b.name}: </span>
                  {r.b}
                </p>
              </div>
            </li>
          );
        })}
      </ol>
    </div>
  );
}
