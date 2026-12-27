import type { Metadata, Viewport } from "next";
import "./drafting-board-tokens.css";
import "./globals.css";

const DESCRIPTION =
  "Vector Research by Alamo St Advisors — tools for compensation and total rewards teams, plus independent AI advisory for product and data teams. Austin, Texas.";

export const metadata: Metadata = {
  title: {
    default: "Vector Research by Alamo St Advisors",
    template: "%s — Alamo St Advisors",
  },
  description: DESCRIPTION,
  metadataBase: new URL("https://www.alamost.com"),
  applicationName: "Alamo St Advisors",
  authors: [{ name: "JC Davis", url: "https://jcamd.com" }],
  formatDetection: { telephone: false, address: false, email: false },
  icons: {
    icon: [
      { url: "/favicon.ico", sizes: "any" },
      { url: "/icon.svg", type: "image/svg+xml" },
    ],
    apple: "/apple-icon.png",
  },
  openGraph: {
    siteName: "Alamo St Advisors",
    title: "Vector Research by Alamo St Advisors",
    description: DESCRIPTION,
    type: "website",
    url: "https://www.alamost.com",
    images: [
      {
        url: "/og.png",
        width: 1200,
        height: 630,
        alt: "Vector Research by Alamo St Advisors",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "Vector Research by Alamo St Advisors",
    description: DESCRIPTION,
    images: ["/og.png"],
  },
};

export const viewport: Viewport = {
  themeColor: [
    { media: "(prefers-color-scheme: light)", color: "#f1ece2" },
    { media: "(prefers-color-scheme: dark)", color: "#14120f" },
  ],
  colorScheme: "light dark",
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  // Synced to the live positioning: Vector Research is the flagship
  // product for compensation / total rewards teams; the advisory
  // practice (one productized needs assessment at /advisory) is the
  // subordinate lane. No price/offer is stated — none is published.
  const jsonLd = {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "WebSite",
        "@id": "https://www.alamost.com/#website",
        name: "Vector Research by Alamo St Advisors",
        url: "https://www.alamost.com",
        description: DESCRIPTION,
        publisher: { "@id": "https://www.alamost.com/#firm" },
      },
      {
        "@type": "ProfessionalService",
        "@id": "https://www.alamost.com/#firm",
        name: "Alamo St Advisors",
        url: "https://www.alamost.com",
        description: DESCRIPTION,
        areaServed: "Worldwide",
        address: {
          "@type": "PostalAddress",
          addressLocality: "Austin",
          addressRegion: "TX",
          addressCountry: "US",
        },
        founder: {
          "@type": "Person",
          name: "JC Davis",
          url: "https://jcamd.com",
        },
        sameAs: ["https://github.com/jcdavis131"],
      },
      {
        "@type": "Service",
        "@id": "https://www.alamost.com/advisory#service",
        name: "AI needs assessment",
        serviceType: "AI strategy advisory",
        url: "https://www.alamost.com/advisory",
        description:
          "A two-to-four-week needs assessment for product and data teams: where machine learning or agentic systems can move a business metric, and where they cannot, before anyone commits to building anything.",
        provider: { "@id": "https://www.alamost.com/#firm" },
        areaServed: "Worldwide",
      },
    ],
  };
  return (
    <html lang="en">
      <body>
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
        />
        {children}
      </body>
    </html>
  );
}
