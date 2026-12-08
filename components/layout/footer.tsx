import Link from "next/link";
import { siteConfig } from "@/lib/site";
import { segments, categories } from "@/lib/content";
import { BrandGlyph } from "@/components/brand-glyph";

export function Footer() {
  const segs = [...segments].sort((a, b) => a.order - b.order);
  const year = new Date().getFullYear();

  return (
    <footer className="border-t border-ink-200/70 bg-white">
      <div className="mx-auto max-w-6xl px-4 py-12 sm:px-6">
        <div className="grid gap-10 md:grid-cols-[1.5fr_1fr_1fr]">
          <div>
            <div className="flex items-center gap-2">
              <span className="flex h-8 w-8 items-center justify-center rounded-lg bg-brand-600 text-white">
                <BrandGlyph className="h-[18px] w-[18px]" />
              </span>
              <span className="text-[15px] font-bold tracking-tight text-ink-900">
                aitoolslist<span className="text-brand-600">.ai</span>
              </span>
            </div>
            <p className="mt-4 max-w-xs text-sm leading-relaxed text-ink-500">
              Find the right AI tool. Independently researched, verified and
              updated every week.
            </p>
          </div>

          <div>
            <h3 className="text-xs font-semibold uppercase tracking-wide text-ink-400">
              Browse by segment
            </h3>
            <ul className="mt-4 space-y-2.5">
              {segs.map((s) => (
                <li key={s.slug}>
                  <Link
                    href={`/categories#${s.slug}`}
                    className="text-sm text-ink-600 hover:text-ink-900"
                  >
                    {s.name}
                  </Link>
                </li>
              ))}
              <li>
                <Link
                  href="/categories"
                  className="text-sm font-semibold text-brand-600 hover:text-brand-700"
                >
                  All {categories.length} categories →
                </Link>
              </li>
            </ul>
          </div>

          <div>
            <h3 className="text-xs font-semibold uppercase tracking-wide text-ink-400">
              Company
            </h3>
            <ul className="mt-4 space-y-2.5">
              <li>
                <Link href="/about" className="text-sm text-ink-600 hover:text-ink-900">
                  About
                </Link>
              </li>
              <li>
                <Link href="/methodology" className="text-sm text-ink-600 hover:text-ink-900">
                  Research methodology
                </Link>
              </li>
              <li>
                <Link href="/methodology" className="text-sm text-ink-600 hover:text-ink-900">
                  Editorial independence
                </Link>
              </li>
              <li>
                <Link href="/submit-tool" className="text-sm text-ink-600 hover:text-ink-900">
                  List your product · {siteConfig.listingPrice}
                </Link>
              </li>
              <li>
                <Link href="/editions" className="text-sm text-ink-600 hover:text-ink-900">
                  Rankings
                </Link>
              </li>
              <li>
                <a href="/sitemap.xml" className="text-sm text-ink-600 hover:text-ink-900">
                  Sitemap
                </a>
              </li>
            </ul>
          </div>
        </div>

        <div className="mt-10 flex flex-wrap gap-x-5 gap-y-2 border-t border-ink-200/70 pt-6 text-xs">
          {[
            ["/about", "About"],
            ["/contact", "Contact"],
            ["/listing-guidelines", "Listing guidelines"],
            ["/terms", "Terms of service"],
            ["/privacy", "Privacy policy"],
            ["/refund-policy", "Refund policy"],
            ["/editorial-policy", "Editorial policy"],
          ].map(([href, label]) => (
            <Link key={href} href={href} className="text-ink-500 hover:text-ink-900">
              {label}
            </Link>
          ))}
        </div>

        <div className="mt-6 flex flex-col items-start justify-between gap-3 border-t border-ink-200/70 pt-6 text-xs text-ink-400 sm:flex-row sm:items-center">
          <p>© {year} {siteConfig.name}. All rights reserved.</p>
          <p>Research-driven AI discovery. Not another unfiltered directory.</p>
        </div>
      </div>
    </footer>
  );
}
