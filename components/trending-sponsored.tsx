"use client";

import { useRef } from "react";
import Link from "next/link";
import { ToolLogo } from "@/components/tool-logo";

export type TrendingItem = {
  name: string;
  tagline: string;
  href: string;
  logo?: string;
  categoryName: string;
  categorySlug: string;
};

// Per-card accent hue — drives the top bar, trending pill, sparkline and hover CTA.
// Kept in the blue → cyan → indigo → violet family to sit on the design system.
const accents = ["#008bdc", "#0ea5b7", "#6366f1", "#8b5cf6", "#0284c7"];

// A gentle upward sparkline, signalling "trending" without a fake metric.
function Sparkline({ color }: { color: string }) {
  const id = `spark-${color.replace("#", "")}`;
  return (
    <svg
      className="pointer-events-none absolute inset-x-0 bottom-0 h-16 w-full opacity-70"
      viewBox="0 0 320 64"
      preserveAspectRatio="none"
      aria-hidden
    >
      <defs>
        <linearGradient id={id} x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor={color} stopOpacity="0.16" />
          <stop offset="100%" stopColor={color} stopOpacity="0" />
        </linearGradient>
        <linearGradient id={`${id}-fade`} x1="0" y1="0" x2="1" y2="0">
          <stop offset="0%" stopColor={color} stopOpacity="0" />
          <stop offset="55%" stopColor={color} stopOpacity="0.55" />
          <stop offset="100%" stopColor={color} stopOpacity="0.9" />
        </linearGradient>
      </defs>
      <path d="M0 52 L46 46 L92 50 L138 36 L184 40 L230 24 L276 28 L320 8 L320 64 L0 64 Z" fill={`url(#${id})`} />
      <path
        d="M0 52 L46 46 L92 50 L138 36 L184 40 L230 24 L276 28 L320 8"
        fill="none"
        stroke={`url(#${id}-fade)`}
        strokeWidth="2"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  );
}

export function TrendingSponsored({ items }: { items: TrendingItem[] }) {
  const trackRef = useRef<HTMLDivElement>(null);

  const scrollBy = (dir: 1 | -1) => {
    const track = trackRef.current;
    if (!track) return;
    const card = track.querySelector<HTMLElement>("[data-card]");
    const amount = card ? card.offsetWidth + 20 : track.clientWidth * 0.9;
    track.scrollBy({ left: dir * amount, behavior: "smooth" });
  };

  return (
    <section
      aria-label="Featured this week"
      className="mx-auto max-w-6xl px-4 pt-14 sm:px-6 sm:pt-16"
    >
      {/* Premium panel — gives the featured picks their own prominent band */}
      <div className="relative overflow-hidden rounded-3xl border border-brand-200/70 bg-gradient-to-br from-brand-100/80 via-indigo-50/60 to-violet-100/70 px-5 py-8 shadow-md ring-1 ring-inset ring-white/40 sm:px-8 sm:py-10">
        {/* soft decorative glows */}
        <span aria-hidden className="pointer-events-none absolute -right-20 -top-24 h-72 w-72 rounded-full bg-brand-400/25 blur-3xl" />
        <span aria-hidden className="pointer-events-none absolute -bottom-24 left-12 h-72 w-72 rounded-full bg-violet-400/20 blur-3xl" />

        {/* Header */}
        <div className="relative flex flex-wrap items-end justify-between gap-4">
          <div>
            <div className="flex flex-wrap items-center gap-x-3 gap-y-2">
              <span className="flex h-9 w-9 items-center justify-center rounded-xl bg-gradient-to-br from-brand-500 to-violet-500 text-white shadow-md shadow-brand-500/30">
                <svg width="17" height="17" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" aria-hidden>
                  <path d="M3 17 9 11l4 4 8-8" />
                  <path d="M17 7h4v4" />
                </svg>
              </span>
              <h2 className="font-display text-2xl font-bold tracking-tight text-ink-900 sm:text-[30px]">
                Featured this week
              </h2>
              <span className="rounded-full border border-brand-200 bg-white/80 px-2.5 py-0.5 text-[11px] font-semibold uppercase tracking-wide text-brand-600">
                Editorial
              </span>
            </div>
            <p className="mt-2 max-w-xl text-sm text-ink-500">
              Hand-picked standouts across our top categories — researched, verified and refreshed every Monday.
            </p>
          </div>

          {/* Arrow controls */}
          <div className="hidden shrink-0 items-center gap-2 sm:flex">
            <button
              type="button"
              onClick={() => scrollBy(-1)}
              aria-label="Previous"
              className="flex h-10 w-10 items-center justify-center rounded-full border border-brand-200 bg-white text-ink-700 shadow-sm transition-colors hover:border-brand-400 hover:text-brand-600"
            >
              <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" aria-hidden>
                <path d="m15 18-6-6 6-6" />
              </svg>
            </button>
            <button
              type="button"
              onClick={() => scrollBy(1)}
              aria-label="Next"
              className="flex h-10 w-10 items-center justify-center rounded-full border border-brand-200 bg-white text-ink-700 shadow-sm transition-colors hover:border-brand-400 hover:text-brand-600"
            >
              <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" aria-hidden>
                <path d="m9 18 6-6-6-6" />
              </svg>
            </button>
          </div>
        </div>

        {/* Scrollable track */}
        <div
          ref={trackRef}
          className="relative mt-7 flex snap-x snap-mandatory gap-5 overflow-x-auto pb-1 [scrollbar-width:none] [&::-webkit-scrollbar]:hidden"
        >
          {items.map((item, i) => {
            const accent = accents[i % accents.length];
            return (
              <Link
                key={item.href}
                href={item.href}
                data-card
                style={{ "--accent": accent } as React.CSSProperties}
                className="group relative flex min-h-[244px] w-[290px] shrink-0 snap-start flex-col overflow-hidden rounded-2xl border border-ink-200/70 bg-white p-5 shadow-sm transition-all duration-300 hover:-translate-y-1.5 hover:border-[var(--accent)] hover:shadow-xl sm:w-[330px]"
              >
                {/* Accent top bar */}
                <span
                  className="pointer-events-none absolute inset-x-0 top-0 h-1.5"
                  style={{ background: `linear-gradient(90deg, ${accent}, color-mix(in srgb, ${accent} 15%, transparent))` }}
                  aria-hidden
                />

                <Sparkline color={accent} />

                {/* Rank watermark */}
                <span
                  className="font-display pointer-events-none absolute right-4 top-3 text-6xl font-extrabold leading-none"
                  style={{ color: `color-mix(in srgb, ${accent} 10%, transparent)` }}
                  aria-hidden
                >
                  {String(i + 1).padStart(2, "0")}
                </span>

                {/* Top: logo + featured pill */}
                <div className="relative flex items-center gap-3">
                  <span className="flex h-14 w-14 shrink-0 items-center justify-center rounded-2xl border border-ink-200/70 bg-white p-2 shadow-sm">
                    <ToolLogo name={item.name} logo={item.logo} categorySlug={item.categorySlug} size={38} className="rounded-xl" />
                  </span>
                  <span
                    className="inline-flex items-center gap-1 rounded-full px-2.5 py-1 text-[11px] font-bold uppercase tracking-wide"
                    style={{
                      color: accent,
                      backgroundColor: `color-mix(in srgb, ${accent} 12%, white)`,
                    }}
                  >
                    <svg width="11" height="11" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round" aria-hidden>
                      <path d="M7 17 17 7" />
                      <path d="M8 7h9v9" />
                    </svg>
                    Featured
                  </span>
                </div>

                {/* Name + tagline */}
                <div className="relative mt-4 flex-1">
                  <h3 className="font-display text-xl font-bold leading-snug tracking-tight text-ink-900 group-hover:text-[var(--accent)]">
                    {item.name}
                  </h3>
                  <p className="mt-1.5 line-clamp-2 text-sm leading-relaxed text-ink-600">
                    {item.tagline}
                  </p>
                </div>

                {/* Footer: category + CTA pill */}
                <div className="relative mt-4 flex items-center justify-between gap-3 border-t border-ink-100 pt-3">
                  <span className="truncate text-[11px] font-semibold uppercase tracking-wide text-ink-400">
                    {item.categoryName}
                  </span>
                  <span
                    className="inline-flex shrink-0 items-center gap-1 rounded-full border border-ink-200 px-3 py-1.5 text-xs font-semibold text-ink-700 transition-colors duration-300 group-hover:border-transparent group-hover:bg-[var(--accent)] group-hover:text-white"
                  >
                    Explore
                    <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round" className="transition-transform group-hover:translate-x-0.5" aria-hidden>
                      <path d="M5 12h14" />
                      <path d="m13 6 6 6-6 6" />
                    </svg>
                  </span>
                </div>
              </Link>
            );
          })}
        </div>

        <p className="relative mt-4 text-xs text-ink-400">
          Editorial selections, not paid placements. Refreshed every Monday.
        </p>
      </div>
    </section>
  );
}
