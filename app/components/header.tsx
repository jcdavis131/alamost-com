import { Mark } from "@/app/components/marks";
import MobileMenu from "@/app/components/mobile-menu";
import { SITE_NAV } from "@/app/components/site-nav";

const NAV_LEFT = SITE_NAV.slice(0, 3);
const NAV_RIGHT = SITE_NAV.slice(3);

export default function Header() {
  return (
    <>
      <a href="#main" className="skip">
        Skip to content
      </a>
      <header
        role="banner"
        className="sticky top-0 z-50 border-b border-[var(--line)] bg-[color-mix(in_srgb,var(--paper)_88%,transparent)] backdrop-blur-md"
      >
        <div className="frame grid h-[4.5rem] grid-cols-[1fr_auto_1fr] items-center gap-2 sm:gap-4">
          <nav aria-label="Primary" className="hidden items-center gap-7 lg:flex xl:gap-9">
            {NAV_LEFT.map((l) => (
              <a key={l.href} href={l.href} className="nav-link">
                {l.label}
              </a>
            ))}
          </nav>
          <div className="lg:hidden">
            <MobileMenu links={[...SITE_NAV]} />
          </div>

          <a
            href="/"
            className="group flex min-h-[44px] items-center gap-2.5 sm:gap-3 text-[var(--ink)] no-underline"
            aria-label="Alamo St Advisors — home"
          >
            <Mark className="h-7 w-6 transition-transform duration-700 [transition-timing-function:var(--ease)] group-hover:-translate-y-px" />
            <span className="display whitespace-nowrap text-[1.0625rem] leading-none sm:text-[1.1875rem] tracking-[-0.005em]">
              Alamo St Advisors
            </span>
          </a>

          <nav aria-label="Secondary" className="hidden items-center justify-end gap-7 lg:flex xl:gap-9">
            {NAV_RIGHT.map((l) => (
              <a
                key={l.href}
                href={l.href}
                className={`nav-link${l.label === "Sign in" ? " !text-[var(--accent)]" : ""}`}
                {...(l.label === "Sign in"
                  ? { "aria-label": "Sign in to Vector Research", title: "Sign in with a passkey" }
                  : {})}
              >
                {l.label}
                {l.label === "Sign in" ? <span aria-hidden="true">&nbsp;↗</span> : null}
              </a>
            ))}
          </nav>
          <div className="flex justify-end lg:hidden">
            <a
              href="https://app.alamost.com/"
              className="nav-link !text-[var(--accent)]"
              aria-label="Sign in to Vector Research"
              title="Sign in with a passkey"
            >
              Sign in <span aria-hidden="true">↗</span>
            </a>
          </div>
        </div>
      </header>
    </>
  );
}
