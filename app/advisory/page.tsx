import type { Metadata } from "next";
import Header from "@/app/components/header";
import Footer from "@/app/components/footer";
import { Arrow, Closing, PageHero, SectionHead } from "@/app/components/ui";
import {
  ADVISORY_DISCLAIMER,
  NEEDS_DELIVERABLES,
  NEEDS_NOT_INCLUDED,
} from "@/app/components/advisory-content";

export const metadata: Metadata = {
  title: "Advisory — AI needs assessment",
  alternates: { canonical: "/advisory" },
  description:
    "One productized advisory offer from Alamo St Advisors: a two-to-four-week AI needs assessment for product and data teams, led by JC Davis. Where AI can move a business metric, and where it can't — before anyone commits to building anything.",
};

/**
 * The one flagship advisory offer (Default A: Vector Research leads the
 * homepage; advisory is the subordinate productized lane). Deliverables,
 * shape, and boundaries are the existing needs-assessment service copy —
 * nothing here invents an offer, a price, a client, or a metric.
 *
 * Price and meeting-booking placeholders below are DRAFT-ONLY and are
 * deliberately not live-looking: they must be replaced with Cameron's
 * number/link, or removed, before this page is merged or deployed.
 */
export default function AdvisoryPage() {
  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "Service",
    "@id": "https://www.alamost.com/advisory#service",
    name: "AI needs assessment",
    serviceType: "AI strategy advisory",
    provider: {
      "@type": "ProfessionalService",
      name: "Alamo St Advisors",
      url: "https://www.alamost.com",
      address: {
        "@type": "PostalAddress",
        addressLocality: "Austin",
        addressRegion: "TX",
        addressCountry: "US",
      },
      founder: { "@type": "Person", name: "JC Davis", url: "https://jcamd.com" },
    },
    areaServed: "Worldwide",
    url: "https://www.alamost.com/advisory",
    description: metadata.description,
    // No offers/price: none is published yet.
  };

  return (
    <div>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
      />
      <Header />
      <main id="main">
        <PageHero
          label="Advisory · Alamo St Advisors"
          title="AI needs assessment, in two to four weeks."
        >
          <p className="lead">
            One offer, for product and data teams: a clear-eyed look at where
            machine learning or agentic systems can actually move one of your
            business metrics — and where they can&rsquo;t — before anyone
            commits to building anything. Led by JC Davis, principal of Alamo
            St Advisors in Austin, Texas.
          </p>
          <div className="mt-10 flex flex-col items-center justify-center gap-3 sm:flex-row">
            <a href="/contact" className="btn btn-primary w-full sm:w-auto">
              Start a conversation <Arrow />
            </a>
            <a href="#deliverables" className="btn btn-quiet w-full sm:w-auto">
              See the deliverables
            </a>
          </div>
        </PageHero>

        {/* Draft placeholders — not live, not a price, not a booking link. */}
        <section aria-labelledby="draft-placeholders" className="section pt-12 sm:pt-16">
          <div className="frame">
            <div className="mx-auto max-w-3xl border border-dashed border-[var(--accent)] bg-[var(--paper-2)] px-6 py-8 text-center sm:px-10">
              <p className="label label-accent">Draft placeholders — not live</p>
              <h2 id="draft-placeholders" className="display t-item mt-4">
                Price and booking are not published yet
              </h2>
              <p className="body mt-4">
                <strong>Price: NEEDS CAMERON NUMBER.</strong> No price, range,
                or &ldquo;starts at&rdquo; figure is published on this page,
                and none should be inferred from it.
              </p>
              <p className="body mt-3">
                <strong>Book a meeting: NEEDS CAMERON LINK.</strong> No
                calendar or booking link is wired up here. Until one is, the
                working contact path is the{" "}
                <a href="/contact" className="text-[var(--accent)]">
                  contact page
                </a>
                .
              </p>
            </div>
          </div>
        </section>

        {/* Deliverables — same copy as /services/needs-assessments. */}
        <section aria-labelledby="deliverables-title" className="section pt-0 sm:pt-0">
          <div className="frame">
            <SectionHead
              id="deliverables-title"
              label="Deliverables"
              title="What you get"
              lede="The output is a document your leadership can read in twenty minutes and your engineers can argue with for a month."
            />
            <ol
              id="deliverables"
              className="reveal mx-auto mt-14 max-w-5xl border-t border-[var(--line)] sm:mt-16"
            >
              {NEEDS_DELIVERABLES.map(([t, b], k) => (
                <li
                  key={t}
                  className="grid gap-3 border-b border-[var(--line)] py-8 sm:grid-cols-12 sm:gap-8 sm:py-10"
                >
                  <span className="num text-lg sm:col-span-2">
                    {String(k + 1).padStart(2, "0")}
                  </span>
                  <h3 className="display t-item sm:col-span-4">{t}</h3>
                  <p className="body sm:col-span-6">{b}</p>
                </li>
              ))}
            </ol>
          </div>
        </section>

        {/* Shape / fit — existing service-page copy. */}
        <section className="band section">
          <div className="frame">
            <div className="reveal mx-auto grid max-w-5xl gap-14 md:grid-cols-[1fr_1px_1fr] md:gap-16">
              <div className="text-center md:text-left">
                <p className="label label-accent">Shape · 2–4 weeks</p>
                <h2 className="display t-item mt-4">How it runs</h2>
                <p className="body mt-5">
                  Two to four weeks, not quarters. Week one is conversations
                  and data access: the decision you&rsquo;re stuck on, the
                  team that would own the outcome, and a look at what you
                  actually have in the warehouse. The rest is analysis and
                  writing.
                </p>
              </div>
              <span aria-hidden="true" className="hidden bg-[var(--line)] md:block" />
              <div className="text-center md:text-left">
                <p className="label label-accent">Fit</p>
                <h2 className="display t-item mt-4">Who it&rsquo;s for</h2>
                <p className="body mt-5">
                  Teams with real AI curiosity and real data, but no clear
                  picture of where the leverage is — or a leadership team that
                  needs one trusted voice to separate the plausible from the
                  theater before the budget gets spent.
                </p>
              </div>
            </div>
          </div>
        </section>

        {/* Boundaries */}
        <section aria-labelledby="not-included" className="section">
          <div className="frame">
            <SectionHead id="not-included" label="Boundaries" title="What&rsquo;s explicitly not included" />
            <ul className="reveal mx-auto mt-12 max-w-[var(--measure)] space-y-5">
              {NEEDS_NOT_INCLUDED.map((x) => (
                <li key={x} className="grid grid-cols-[1.75rem_1fr] gap-2">
                  <span aria-hidden="true" className="mt-[0.8em] h-px w-4 bg-[var(--accent)]" />
                  <span className="body">{x}</span>
                </li>
              ))}
            </ul>
            <p className="body mx-auto mt-10 max-w-[var(--measure)] text-center text-[length:var(--step--1)]">
              {ADVISORY_DISCLAIMER}
            </p>
          </div>
        </section>

        {/* Proof of method: Vector Research, with its honest status. */}
        <section aria-labelledby="proof" className="hair-t section">
          <div className="frame">
            <SectionHead
              id="proof"
              label="Proof of method"
              title="Vector Research is how we work, in public"
              lede="The same discipline this assessment applies to your decision — flag the exception, check the figures, name the reviewer, state what is not yet proven — is the product on our homepage."
            />
            <div className="reveal mx-auto mt-14 grid max-w-5xl gap-10 text-center sm:mt-16 md:grid-cols-3 md:text-left">
              <div>
                <h3 className="display t-item">Try the decision</h3>
                <p className="body mt-3">
                  An interactive pay-decision example for compensation and
                  total rewards teams. All figures in it are fictional and
                  labelled as such.
                </p>
                <a href="/#platform" className="link mt-4 min-h-[44px]">
                  Vector Platform <Arrow />
                </a>
              </div>
              <div>
                <h3 className="display t-item">See the evaluation</h3>
                <p className="body mt-3">
                  Vector Bench tests whether AI catches the same exception.
                  It is in development, and independent practitioner review is
                  still pending — no validated scores are claimed.
                </p>
                <a href="/#bench" className="link mt-4 min-h-[44px]">
                  Vector Bench <Arrow />
                </a>
              </div>
              <div>
                <h3 className="display t-item">Meet the principal</h3>
                <p className="body mt-3">
                  JC Davis leads Alamo St Advisors and builds Vector Research.
                  Public work you can inspect before any conversation.
                </p>
                <a href="/about" className="link mt-4 min-h-[44px]">
                  About JC Davis <Arrow />
                </a>
              </div>
            </div>

            <p className="body mx-auto mt-16 max-w-[var(--measure)] text-center">
              Supporting detail on the wider practice:{" "}
              <a href="/services/needs-assessments" className="text-[var(--accent)]">
                needs assessments
              </a>
              ,{" "}
              <a href="/services/benchmarking" className="text-[var(--accent)]">
                benchmarking workflows
              </a>
              , and{" "}
              <a href="/services/custom-solutions" className="text-[var(--accent)]">
                custom solutions
              </a>
              . The assessment above is the place to start.
            </p>
          </div>
        </section>

        <Closing
          title="Tell us the decision you're stuck on."
          body="A short note about your team, your data, and the decision is the best way to start. You'll hear from JC Davis, not a sales team."
        />
      </main>
      <Footer />
    </div>
  );
}
