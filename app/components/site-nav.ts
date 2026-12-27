/**
 * The one site navigation, used by every header and footer (homepage
 * Vector chrome and interior pages alike). Order is fixed:
 * Platform · Bench · Research · Advisory · About · Contact · Sign in.
 * Platform/Bench/Research are homepage sections, so interior pages
 * link to them as /#… anchors.
 */
export const SITE_NAV = [
  { href: "/#platform", label: "Platform" },
  { href: "/#bench", label: "Bench" },
  { href: "/#research", label: "Research" },
  { href: "/advisory", label: "Advisory" },
  { href: "/about", label: "About" },
  { href: "/contact", label: "Contact" },
  { href: "https://app.alamost.com/", label: "Sign in" },
] as const;

/** Account creation, kept distinct from the nav proper (footer only). */
export const CREATE_ACCOUNT = {
  href: "https://app.alamost.com/sign-up",
  label: "Create account",
} as const;
