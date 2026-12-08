import type { Metadata } from "next";
import Link from "next/link";
import { sortedCategories } from "@/lib/content";
import { auth, signIn } from "@/auth";
import { ListingForm } from "@/components/forms/listing-form";
import { GateCta } from "@/components/listing/gate-cta";
import { ListingPageView } from "@/components/listing/page-view";
import { siteConfig } from "@/lib/site";
import {
  HomepageTrendingMock,
  ProductPageMock,
  CategoryPlacementMock,
  BacklinkSeoMock,
  AiCitationMock,
  NewsletterMock,
} from "@/components/listing/visuals";

export const metadata: Metadata = {
  title: "List your product",
  description:
    "Building is easy; distribution is hard. List your AI product on aitoolslist.ai to reach high-intent buyers, improve search visibility and get discovered by AI assistants and LLMs. One-time fee at submission, full refund if we can't approve it.",
  alternates: { canonical: "/submit-tool" },
};

const PRICE = siteConfig.listingPrice;

const VISUALS = {
  homepage: HomepageTrendingMock,
  product: ProductPageMock,
  category: CategoryPlacementMock,
  seo: BacklinkSeoMock,
  citation: AiCitationMock,
  newsletter: NewsletterMock,
} as const;

const benefits: {
  eyebrow: string;
  title: string;
  body: string;
  points: string[];
  visual: keyof typeof VISUALS;
}[] = [
  {
    eyebrow: "Homepage spotlight",
    title: "Featured on the homepage, in Trending now",
    body: "Your product appears as a sponsored card in the Trending now strip on our homepage, high on the first page visitors and AI crawlers see, and clearly marked Sponsored.",
    points: [
      "A sponsored card in the homepage Trending now section",
      "Seen by visitors the moment they land",
      "Transparently labelled Sponsored, kept out of editorial rankings",
    ],
    visual: "homepage",
  },
  {
    eyebrow: "Your own page",
    title: "A dedicated product page that works for you",
    body: "A clean, structured listing that showcases your product: key features, a clear description, pricing and a prominent link to your website.",
    points: [
      "Features, description and pricing, laid out clearly",
      "A prominent, clickable link straight to your site",
      "Built on the same rich template as our verified picks",
    ],
    visual: "product",
  },
  {
    eyebrow: "Premium placement",
    title: "Top placement in your category",
    body: "Premium visibility at the top of the most relevant category page, ahead of hundreds of competing AI tools.",
    points: [
      "Featured at the very top of your category",
      "Seen first by buyers browsing by use case",
      "Pinned above the competing tools in your space",
    ],
    visual: "category",
  },
  {
    eyebrow: "SEO",
    title: "A high-quality backlink that compounds",
    body: "Build your product's online presence with a contextual backlink from your dedicated page, and support your organic search visibility.",
    points: [
      "A contextual backlink from your product page",
      "Discoverability through relevant category associations",
      "Another indexed entry point for search engines",
      "A stronger overall backlink profile",
    ],
    visual: "seo",
  },
  {
    eyebrow: "AI discovery",
    title: "Get found and cited by AI search and LLMs",
    body: "Make your product easier for AI-powered discovery systems to find, understand and reference.",
    points: [
      "A structured, publicly accessible product profile",
      "Presence across relevant AI tool categories",
      "A real chance to be cited by ChatGPT, Claude, Perplexity and Gemini",
    ],
    visual: "citation",
  },
  {
    eyebrow: "Newsletter",
    title: "Featured to an audience hunting for new tools",
    body: "Put your product in front of our newsletter readers: AI builders, founders and buyers actively discovering and adopting new tools.",
    points: [
      "Featured in our weekly newsletter",
      "Reach enthusiasts, professionals and potential buyers",
      "Drive extra discovery, referral traffic and sign-ups",
    ],
    visual: "newsletter",
  },
];

// Condensed value list shown right next to the form (so buyers see what they
// get at the moment of decision, not only after scrolling the full benefits).
const included: string[] = [
  "A sponsored card in the homepage “Trending now” strip",
  "A dedicated product page on our verified-pick template",
  "Top placement at the head of your category",
  "A high-quality, contextual backlink that compounds",
  "Built to be found & cited by ChatGPT, Claude, Perplexity & Gemini",
  "A feature in our weekly new-tools newsletter",
];

const trustChips: string[] = [
  "One-time · no subscription",
  "Full refund if not approved",
  "Permanent listing",
  "Human review in 3 business days",
];

const terms = [
  ["Price", `One-time ${PRICE} (USD). No subscription, no renewal fees.`],
  ["Listing duration", "Permanent, stays live for as long as aitoolslist.ai operates and your product is active."],
  ["Payment timing", "Collected at submission, via secure checkout on this page."],
  ["Review", "A human review within 3 business days of submission."],
  ["Go live", "Within 2 business days of approval."],
  ["If not a fit", "Full refund. We share the reason where we can."],
  ["Edits", "One structured edit round included; minor text/URL updates anytime by email, free."],
];

const faqs = [
  ["Is the payment one-time or recurring?", "One-time. There is no subscription and no renewal fee, and your listing stays live for as long as aitoolslist.ai operates and your product remains active."],
  ["Do I pay before or after review?", "At submission. You complete the one-time payment through secure checkout when you submit; we then review within 3 business days. If we can't approve your product, you're fully refunded."],
  ["Does paying guarantee rankings or traffic?", "No. Your listing is clearly marked Sponsored, never appears as an independent verified pick, and never influences our rankings. We provide a high-quality, discoverable page; outcomes depend on your product and market."],
  ["Will my page be found by search engines and AI assistants?", "It's built to be: a crawlable, indexable page with a descriptive title, meta description, canonical URL and SoftwareApplication structured data, in the predictable shape search engines and AI assistants can read and cite. We can't promise rankings."],
  ["Can I update my listing later?", "Yes. One structured edit round is included, and minor updates (description tweaks, URL changes) are free anytime, just email us."],
];

export default async function SubmitToolPage() {
  const categories = sortedCategories();
  const session = await auth();
  const user = session?.user;

  return (
    <div className="pb-4">
      <ListingPageView />

      {/* ── HERO + APPLY (value on the left, form on the right) ───────── */}
      <section id="apply" className="hero-dark relative scroll-mt-20 overflow-hidden">
        <div className="pointer-events-none absolute inset-0 hero-grid-lines" aria-hidden />
        <div className="glow-orb pointer-events-none absolute -left-24 -top-24 h-80 w-80 bg-brand-500/40" aria-hidden />
        <div className="relative mx-auto grid max-w-6xl items-start gap-10 px-4 py-12 sm:px-6 sm:py-16 lg:grid-cols-[1fr_0.92fr] lg:gap-14">
          {/* LEFT: the pitch + what you get */}
          <div>
            <p className="text-[11px] font-semibold uppercase tracking-wide text-brand-400">List your product</p>
            <h1 className="font-display mt-2 text-balance text-3xl font-semibold leading-[1.1] tracking-tight text-white sm:text-[2.6rem]">
              Building is easy. Distribution is the{" "}
              <span className="italic text-brand-400">hard part.</span>
            </h1>
            <p className="mt-4 max-w-xl text-[15px] leading-relaxed text-white/65">
              Get in front of high-intent buyers, strengthen your search visibility, and get
              discovered and cited by AI search engines and LLMs — from one permanent listing.
            </p>

            <ul className="mt-7 space-y-3">
              {included.map((item) => (
                <li key={item} className="flex items-start gap-3 text-[15px] text-white/85">
                  <svg className="mt-0.5 h-5 w-5 shrink-0 text-brand-400" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.6" strokeLinecap="round" strokeLinejoin="round" aria-hidden>
                    <path d="M20 6 9 17l-5-5" />
                  </svg>
                  {item}
                </li>
              ))}
            </ul>

            <div className="mt-8 flex flex-wrap items-center gap-x-5 gap-y-2">
              <span className="font-display text-2xl font-semibold text-white">{PRICE}</span>
              {trustChips.map((c) => (
                <span key={c} className="inline-flex items-center gap-1.5 text-xs text-white/60">
                  <span className="h-1.5 w-1.5 rounded-full bg-brand-400" />
                  {c}
                </span>
              ))}
            </div>

            <p className="mt-6 text-sm text-white/45">
              Want the detail first?{" "}
              <a href="#benefits" className="font-medium text-white/80 underline-offset-4 hover:text-white hover:underline">See everything included ↓</a>
              {"  ·  "}
              <Link href="/tools/weaviate" className="font-medium text-white/80 underline-offset-4 hover:text-white hover:underline">See an example listing →</Link>
            </p>
          </div>

          {/* RIGHT: the form (signed in) or the sign-in gate */}
          <div className="rounded-2xl border border-ink-200/70 bg-white p-6 shadow-2xl shadow-black/30 sm:p-7">
            {user ? (
              <>
                <h2 className="font-display text-xl font-semibold tracking-tight text-ink-900">
                  Submit your product
                </h2>
                <p className="mt-1 text-sm text-ink-500">
                  Takes ~2 minutes · signed in as {user.email}
                </p>
                <div className="mt-5">
                  <ListingForm
                    categories={categories}
                    defaultName={user.name ?? ""}
                    defaultEmail={user.email ?? ""}
                    price={PRICE}
                  />
                </div>
              </>
            ) : (
              <div className="text-center">
                <h2 className="font-display text-xl font-semibold tracking-tight text-ink-900">
                  Start your listing
                </h2>
                <p className="mx-auto mt-2 max-w-sm text-sm text-ink-600">
                  Sign in to prefill your details, keep your submission secure, and edit it later.
                  No charge until you reach checkout — full refund if we can&apos;t approve it.
                </p>
                <form
                  action={async () => {
                    "use server";
                    await signIn("google", { redirectTo: "/submit-tool#apply" });
                  }}
                  className="mt-5"
                >
                  <button className="inline-flex w-full items-center justify-center gap-2 rounded-xl bg-brand-600 px-7 py-3.5 text-sm font-semibold text-white transition-colors hover:bg-brand-700">
                    <svg className="h-4 w-4" viewBox="0 0 24 24" aria-hidden>
                      <path fill="#FFC107" d="M43.6 20.5H42V20H24v8h11.3C33.7 32.9 29.3 36 24 36c-6.6 0-12-5.4-12-12s5.4-12 12-12c3.1 0 5.9 1.2 8 3.1l5.7-5.7C34.3 6.1 29.4 4 24 4 12.9 4 4 12.9 4 24s8.9 20 20 20 20-8.9 20-20c0-1.3-.1-2.3-.4-3.5z" />
                      <path fill="#FF3D00" d="M6.3 14.7l6.6 4.8C14.7 15.1 19 12 24 12c3.1 0 5.9 1.2 8 3.1l5.7-5.7C34.3 6.1 29.4 4 24 4 16.3 4 9.7 8.3 6.3 14.7z" />
                      <path fill="#4CAF50" d="M24 44c5.2 0 10-2 13.6-5.2l-6.3-5.3C29.2 35 26.7 36 24 36c-5.3 0-9.7-3.1-11.3-7.9l-6.5 5C9.6 39.6 16.2 44 24 44z" />
                      <path fill="#1976D2" d="M43.6 20.5H42V20H24v8h11.3c-.8 2.2-2.2 4.1-4 5.5l6.3 5.3C41.9 36 44 30.5 44 24c0-1.3-.1-2.3-.4-3.5z" />
                    </svg>
                    Continue with Google
                  </button>
                </form>
                <p className="mt-4 text-xs text-ink-400">
                  We only use this to secure your submission and send your listing URL.
                </p>
              </div>
            )}
          </div>
        </div>
      </section>

      {/* ── BENEFITS ─────────────────────────────────────────────────── */}
      <section id="benefits" className="mx-auto max-w-6xl scroll-mt-20 px-4 py-16 sm:px-6 sm:py-20">
        <div className="max-w-2xl">
          <h2 className="font-display text-3xl font-semibold tracking-tight text-ink-900 sm:text-4xl">
            Everything a listing gets you
          </h2>
          <p className="mt-2 text-ink-600">
            One permanent listing, working across search, AI assistants and our own audience.
          </p>
        </div>

        <div className="mt-14 space-y-16 sm:space-y-20">
          {benefits.map((b, i) => {
            const Visual = VISUALS[b.visual];
            const reverse = i % 2 === 1;
            return (
              <div key={b.title} className="grid items-center gap-8 lg:grid-cols-2 lg:gap-14">
                <div className={reverse ? "lg:order-2" : ""}>
                  <p className="text-[11px] font-semibold uppercase tracking-wide text-brand-600">{b.eyebrow}</p>
                  <h3 className="font-display mt-1.5 text-2xl font-semibold tracking-tight text-ink-900">{b.title}</h3>
                  <p className="mt-3 text-[15px] leading-relaxed text-ink-600">{b.body}</p>
                  <ul className="mt-5 space-y-2.5">
                    {b.points.map((p) => (
                      <li key={p} className="flex items-start gap-2.5 text-[15px] text-ink-700">
                        <svg className="mt-0.5 h-4 w-4 shrink-0 text-brand-500" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.6" strokeLinecap="round" strokeLinejoin="round" aria-hidden>
                          <path d="M20 6 9 17l-5-5" />
                        </svg>
                        {p}
                      </li>
                    ))}
                  </ul>
                </div>
                <div className={reverse ? "lg:order-1" : ""}>
                  <Visual />
                </div>
              </div>
            );
          })}
        </div>
      </section>

      {/* ── PRICING (price lives here, not the header) ──────────────── */}
      <section className="border-y border-ink-200/70 bg-white">
        <div className="mx-auto max-w-4xl px-4 py-16 sm:px-6">
          <div className="rounded-3xl border border-ink-200/80 bg-paper p-8 sm:p-10">
            <div className="flex flex-col items-start justify-between gap-6 sm:flex-row sm:items-end">
              <div>
                <h2 className="font-display text-2xl font-semibold tracking-tight text-ink-900 sm:text-3xl">One clear price. No surprises.</h2>
                <p className="mt-2 max-w-lg text-ink-600">
                  A one-time fee for a permanent listing across your category page, search and AI
                  discovery. Paid at submission, with a full refund if we can&apos;t approve your product.
                </p>
              </div>
              <div className="shrink-0">
                <p className="flex items-baseline gap-2">
                  <span className="font-display text-4xl font-semibold tracking-tight text-ink-900">{PRICE}</span>
                  <span className="text-sm text-ink-500">one-time</span>
                </p>
              </div>
            </div>

            <dl className="mt-8 divide-y divide-ink-100 overflow-hidden rounded-2xl border border-ink-200/80 bg-white">
              {terms.map(([k, v]) => (
                <div key={k} className="grid gap-1 px-5 py-3.5 sm:grid-cols-[170px_1fr] sm:gap-4">
                  <dt className="text-sm font-semibold text-ink-800">{k}</dt>
                  <dd className="text-sm text-ink-600">{v}</dd>
                </div>
              ))}
            </dl>

            <p className="mt-5 text-xs leading-relaxed text-ink-500">
              Payment purchases the listing service, subject to approval. It does not guarantee
              search rankings, traffic, leads or sales, and your listing is always clearly labelled
              Sponsored.
            </p>

            <div className="mt-6">
              <GateCta where="pricing" className="inline-flex rounded-xl bg-brand-600 px-7 py-3.5 text-sm font-semibold text-white transition-colors hover:bg-brand-700">
                List your product →
              </GateCta>
            </div>
          </div>
        </div>
      </section>

      {/* ── HOW IT WORKS ────────────────────────────────────────────── */}
      <section className="mx-auto max-w-6xl px-4 py-14 sm:px-6">
        <h2 className="font-display text-2xl font-semibold tracking-tight text-ink-900 sm:text-3xl">How it works</h2>
        <p className="mt-2 text-ink-600">Submit and pay in one step; full refund if we can&apos;t approve it.</p>
        <ol className="mt-8 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {[
            ["Submit & pay", "Sign in, tell us about your product, and complete the one-time payment in secure checkout."],
            ["We review", "A human review for relevance, accuracy and quality, within 3 business days."],
            ["Approved", "If it's a fit, we publish it. If not, you're fully refunded."],
            ["Go live", "Your permanent listing goes live and we send you the URL."],
          ].map(([title, body], i) => (
            <li key={title} className="rounded-2xl border border-ink-200/80 bg-white p-5">
              <div className="flex h-8 w-8 items-center justify-center rounded-full bg-ink-900 text-sm font-bold text-white">{i + 1}</div>
              <h3 className="mt-3 text-sm font-bold text-ink-900">{title}</h3>
              <p className="mt-1 text-xs leading-relaxed text-ink-600">{body}</p>
            </li>
          ))}
        </ol>
      </section>

      {/* ── FAQ ─────────────────────────────────────────────────────── */}
      <section className="mx-auto max-w-3xl px-4 py-14 sm:px-6">
        <h2 className="font-display text-2xl font-semibold tracking-tight text-ink-900 sm:text-3xl">Frequently asked questions</h2>
        <div className="mt-8 divide-y divide-ink-200/70">
          {faqs.map(([q, a]) => (
            <details key={q} className="group py-4">
              <summary className="flex cursor-pointer list-none items-center justify-between gap-4 text-[15px] font-semibold text-ink-900">
                {q}
                <span className="text-ink-400 transition-transform group-open:rotate-180">▾</span>
              </summary>
              <p className="mt-2 text-sm leading-relaxed text-ink-600">{a}</p>
            </details>
          ))}
        </div>

        <div className="mt-10 rounded-2xl bg-ink-950 p-7 text-center">
          <p className="mx-auto max-w-xl text-white">
            When a buyer asks an AI assistant which tool to use, should your product be in the
            answer, or should that discovery go to a more visible competitor?
          </p>
          <div className="mt-5">
            <GateCta where="faq" className="inline-flex rounded-xl bg-white px-6 py-3 text-sm font-semibold text-ink-900 hover:bg-ink-100">
              List your product →
            </GateCta>
          </div>
          <p className="mt-3 text-xs text-ink-400">One-time fee · refunded if not approved</p>
        </div>

        <p className="mt-6 text-center text-sm text-ink-500">
          Prefer to look first?{" "}
          <Link href="/tools/weaviate" className="font-medium text-brand-600 hover:text-brand-700">See an example listing →</Link>
        </p>
      </section>
    </div>
  );
}
