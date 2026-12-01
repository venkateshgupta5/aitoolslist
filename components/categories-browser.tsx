"use client";

import { useEffect, useRef, useState } from "react";
import Link from "next/link";
import Image from "next/image";
import { CategoryIcon } from "@/components/category-icon";

export type CatCard = {
  categoryName: string;
  categorySlug: string;
  segmentSlug: string;
  coverage: string;
  accentClass: string;
  toolName: string | null;
  toolLogo?: string;
  status: "verified" | "preview" | "none";
};

export type SegmentNav = { slug: string; name: string; count: number };

// Map the content accent classes to hex so thumbnails get soft, per-category tints.
const accentHex: Record<string, string> = {
  "bg-indigo-600": "#4f46e5",
  "bg-sky-600": "#0284c7",
  "bg-teal-600": "#0d9488",
  "bg-violet-600": "#7c3aed",
  "bg-rose-600": "#e11d48",
  "bg-amber-600": "#d97706",
  "bg-emerald-600": "#059669",
  "bg-blue-600": "#2563eb",
  "bg-fuchsia-600": "#c026d3",
  "bg-cyan-600": "#0891b2",
  "bg-orange-600": "#ea580c",
  "bg-green-600": "#16a34a",
  "bg-purple-600": "#9333ea",
};

export function CategoriesBrowser({
  segments,
  cards,
}: {
  segments: SegmentNav[];
  cards: CatCard[];
}) {
  const [active, setActive] = useState<string>("all");
  const rootRef = useRef<HTMLDivElement>(null);

  const nav: SegmentNav[] = [
    { slug: "all", name: "All categories", count: cards.length },
    ...segments,
  ];

  // Allow deep-linking to a segment via /categories#<segment-slug> (e.g. from
  // the footer). Pre-select the segment and bring the grid into view.
  useEffect(() => {
    const applyHash = () => {
      const slug = window.location.hash.replace("#", "");
      if (slug && segments.some((s) => s.slug === slug)) {
        setActive(slug);
        requestAnimationFrame(() => {
          const el = rootRef.current;
          if (!el) return;
          const top = el.getBoundingClientRect().top + window.scrollY - 88;
          window.scrollTo({ top, behavior: "smooth" });
        });
      }
    };
    applyHash();
    window.addEventListener("hashchange", applyHash);
    return () => window.removeEventListener("hashchange", applyHash);
  }, [segments]);
  const activeNav = nav.find((n) => n.slug === active) ?? nav[0];
  const visible =
    active === "all" ? cards : cards.filter((c) => c.segmentSlug === active);

  // Filtering to a segment with few cards can leave the viewport parked on the
  // footer. Keep the results in view: if the user is scrolled past the top of
  // the browser, bring it back up (never yank the page downward).
  const selectSegment = (slug: string) => {
    setActive(slug);
    requestAnimationFrame(() => {
      const el = rootRef.current;
      if (!el) return;
      const top = el.getBoundingClientRect().top + window.scrollY - 88;
      if (window.scrollY > top) window.scrollTo({ top, behavior: "smooth" });
    });
  };

  // Quick-scan chips: jump to a category's card and briefly highlight it.
  const [flash, setFlash] = useState<string | null>(null);
  const flashTimer = useRef<ReturnType<typeof setTimeout> | null>(null);
  const jumpToCard = (slug: string) => {
    const el = document.getElementById(`cat-card-${slug}`);
    if (!el) return;
    el.scrollIntoView({ behavior: "smooth", block: "center" });
    setFlash(slug);
    if (flashTimer.current) clearTimeout(flashTimer.current);
    flashTimer.current = setTimeout(() => setFlash(null), 1600);
  };

  return (
    <div ref={rootRef} className="mt-10 grid grid-cols-1 gap-8 lg:grid-cols-[256px_minmax(0,1fr)]">
      {/* ── Sidebar ─────────────────────────────────────────────── */}
      <aside className="min-w-0 lg:sticky lg:top-20 lg:self-start">
        <h2 className="px-3 text-lg font-bold tracking-tight text-ink-900">
          Categories
        </h2>

        {/* Mobile: horizontal scroll chips */}
        <div className="mt-3 flex gap-2 overflow-x-auto pb-1 lg:hidden [scrollbar-width:none] [&::-webkit-scrollbar]:hidden">
          {nav.map((n) => (
            <button
              key={n.slug}
              type="button"
              onClick={() => selectSegment(n.slug)}
              className={`shrink-0 rounded-full border px-3.5 py-1.5 text-sm font-medium transition-colors ${
                active === n.slug
                  ? "border-brand-500 bg-brand-50 text-brand-700"
                  : "border-ink-200 bg-white text-ink-700 hover:border-brand-300"
              }`}
            >
              {n.name}
            </button>
          ))}
        </div>

        {/* Desktop: vertical list */}
        <nav className="mt-3 hidden lg:block">
          {nav.map((n) => {
            const isActive = active === n.slug;
            return (
              <button
                key={n.slug}
                type="button"
                onClick={() => selectSegment(n.slug)}
                aria-current={isActive ? "true" : undefined}
                className={`group flex w-full items-center justify-between gap-2 border-l-2 px-3 py-3 text-left text-[15px] transition-colors ${
                  isActive
                    ? "border-brand-500 bg-brand-50/70 font-semibold text-brand-700"
                    : "border-transparent font-medium text-ink-700 hover:bg-ink-50 hover:text-ink-900"
                }`}
              >
                <span className="truncate">{n.name}</span>
                <span className="flex items-center gap-1.5">
                  <span className={`text-xs ${isActive ? "text-brand-500" : "text-ink-400"}`}>
                    {n.count}
                  </span>
                  <svg
                    width="16"
                    height="16"
                    viewBox="0 0 24 24"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="2.2"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    className={`transition-opacity ${isActive ? "text-brand-500 opacity-100" : "text-ink-300 opacity-0 group-hover:opacity-100"}`}
                    aria-hidden
                  >
                    <path d="m9 18 6-6-6-6" />
                  </svg>
                </span>
              </button>
            );
          })}
        </nav>
      </aside>

      {/* ── Main: card grid ─────────────────────────────────────── */}
      <div className="min-w-0">
        <div className="flex items-baseline gap-2">
          <h2 className="text-xl font-bold tracking-tight text-ink-900 sm:text-2xl">
            {activeNav.slug === "all" ? "All AI categories" : activeNav.name}
          </h2>
          <span className="text-lg font-semibold text-ink-400">
            ({visible.length})
          </span>
        </div>

        {/* Quick-scan chips — jump straight to a category's card (shown when a
            segment is selected; all chips visible, no scrolling). */}
        {active !== "all" && (
          <div className="mt-4 flex flex-wrap gap-2">
            {visible.map((c) => (
              <button
                key={c.categorySlug}
                type="button"
                onClick={() => jumpToCard(c.categorySlug)}
                className="rounded-full border border-ink-200 bg-white px-3 py-1.5 text-xs font-medium text-ink-700 transition-colors hover:border-brand-300 hover:bg-brand-50/60 hover:text-brand-700"
              >
                {c.categoryName}
              </button>
            ))}
          </div>
        )}

        <div className="mt-5 grid grid-cols-1 gap-3.5 sm:grid-cols-2 xl:grid-cols-3">
          {visible.map((c) => {
            const hex = accentHex[c.accentClass] ?? "#2563eb";
            return (
              <Link
                key={c.categorySlug}
                id={`cat-card-${c.categorySlug}`}
                href={`/categories/${c.categorySlug}`}
                className={`group relative flex flex-col rounded-xl border bg-white p-4 card-ring transition-all duration-200 hover:-translate-y-0.5 hover:border-brand-300 hover:shadow-md ${
                  flash === c.categorySlug
                    ? "border-brand-400 ring-2 ring-brand-500/30"
                    : "border-ink-200/80"
                }`}
              >
                {/* Status indicator (corner) */}
                {c.status === "verified" ? (
                  <span title="Verified pick" aria-label="Verified pick" className="absolute right-3 top-3 text-emerald-600">
                    <svg width="16" height="16" viewBox="0 0 24 24" fill="currentColor" aria-hidden>
                      <path d="M12 2a10 10 0 1 0 0 20 10 10 0 0 0 0-20Zm-1.1 14.3-3.7-3.7 1.4-1.4 2.3 2.3 4.8-4.8 1.4 1.4-6.2 6.2Z" />
                    </svg>
                  </span>
                ) : c.status === "preview" ? (
                  <span title="Preview pick" aria-label="Preview pick" className="absolute right-3.5 top-4 h-1.5 w-1.5 rounded-full bg-brand-400" />
                ) : null}

                {/* Header: compact logo + title */}
                <div className="flex items-start gap-3 pr-5">
                  <span
                    className="flex h-10 w-10 shrink-0 items-center justify-center overflow-hidden rounded-lg p-1.5 ring-1 ring-ink-200/70"
                    style={{ background: `color-mix(in srgb, ${hex} 7%, white)` }}
                  >
                    {c.toolLogo ? (
                      <Image
                        src={c.toolLogo}
                        alt={`${c.toolName ?? c.categoryName} logo`}
                        width={80}
                        height={80}
                        className="h-full w-full object-contain"
                      />
                    ) : (
                      <span
                        className="flex h-full w-full items-center justify-center rounded-md text-white"
                        style={{ background: hex }}
                      >
                        <CategoryIcon slug={c.categorySlug} className="h-5 w-5" />
                      </span>
                    )}
                  </span>

                  <div className="min-w-0 flex-1">
                    <h3 className="line-clamp-2 text-[15px] font-semibold leading-snug text-ink-900 group-hover:text-brand-700">
                      {c.categoryName}
                    </h3>
                    <p className="mt-1 line-clamp-1 text-[13px] leading-relaxed text-ink-500">
                      {c.coverage}
                    </p>
                  </div>
                </div>

                {/* Footer: top pick + arrow */}
                <div className="mt-auto flex items-center justify-between gap-2 border-t border-ink-100 pt-3">
                  <span className="min-w-0 truncate text-xs text-ink-500">
                    {c.toolName ? (
                      <>
                        Top pick{" "}
                        <span className="font-semibold text-ink-800">{c.toolName}</span>
                      </>
                    ) : c.status === "preview" ? (
                      <span className="font-medium text-brand-600">Preview pick</span>
                    ) : (
                      <span className="text-ink-400">Pick coming soon</span>
                    )}
                  </span>
                  <svg
                    width="15"
                    height="15"
                    viewBox="0 0 24 24"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="2.4"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    className="shrink-0 text-ink-300 transition-all group-hover:translate-x-0.5 group-hover:text-brand-600"
                    aria-hidden
                  >
                    <path d="m9 18 6-6-6-6" />
                  </svg>
                </div>
              </Link>
            );
          })}
        </div>
      </div>
    </div>
  );
}
