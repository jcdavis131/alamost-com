import { Mark } from "@/app/components/marks";
import { CREATE_ACCOUNT, SITE_NAV } from "@/app/components/site-nav";

export default function Footer() {
  return (
    <footer className="hair-t">
      <div className="frame flex flex-col items-center py-16 text-center sm:py-20">
        <a
          href="/"
          className="flex min-h-[44px] flex-col items-center justify-center text-[var(--ink)] no-underline"
          aria-label="Alamo St Advisors — home"
        >
          <Mark className="h-9 w-8" />
          <span className="display mt-5 text-2xl">Alamo St Advisors</span>
        </a>
        <p className="label mt-3">Vector Research · Independent AI advisory · Austin, Texas</p>

        <nav aria-label="Footer" className="no-print mt-8">
          <ul className="flex flex-wrap justify-center gap-x-8">
            {[...SITE_NAV, CREATE_ACCOUNT].map((l) => (
              <li key={l.href}>
                <a href={l.href} className="nav-link">
                  {l.label}
                </a>
              </li>
            ))}
          </ul>
        </nav>

        <span className="axis mt-8" aria-hidden="true" />

        <p className="mx-auto mt-8 max-w-md text-[length:var(--step--1)] leading-relaxed text-[var(--ink-2)]">
          Advisory services cover AI strategy and technology only. We do not
          provide financial, investment, legal, or tax advice.
        </p>
        <p className="label mt-4 [font-variant-numeric:tabular-nums]">
          © 2026 Alamo St Advisors
        </p>
      </div>
    </footer>
  );
}
