import type { Metadata } from "next";
import { Mark } from "@/app/components/marks";
import { Navigation, OfferStudy } from "./vector-interactions";
import "./vector-home.css";

const title = "Vector Research by Alamo St Advisors";
const description = "Tools for compensation and total rewards teams, and research on how well AI performs the same professional work. Vector Research by Alamo St Advisors, led by JC Davis.";

export const metadata: Metadata = {
  title: { absolute: title },
  description,
  applicationName: "Vector Research",
  alternates: { canonical: "/" },
  openGraph: {
    title, description, siteName: "Vector Research", url: "/", type: "website",
    images: [{ url: "/vector-research.png", width: 1200, height: 630, alt: title }],
  },
  twitter: { card: "summary_large_image", title, description, images: ["/vector-research.png"] },
};

function Signature() {
  return (
    <a className="vr-signature" href="#top" aria-label="Vector Research by Alamo St Advisors, home">
      <Mark className="vr-mark" />
      <span>Vector Research<small>by Alamo St Advisors</small></span>
    </a>
  );
}

// One vanishing point for the firm's corridor and two mirrored families of curves.
function Observatory() {
  const depths = [1, .78, .61, .48, .38, .30, .24];
  const f = (x: number) => Math.round(x * 100) / 100;
  const arc = (s: number) => {
    const r = f(s * 99), spring = f(120 - 12 * s), base = f(120 + 67 * s);
    return "M" + f(330-r) + " " + base + "V" + spring + "a" + r + " " + r + " 0 0 1 " + f(r*2) + " 0V" + base;
  };
  return (
    <svg className="vr-arch" viewBox="0 0 660 204" fill="none" stroke="currentColor" aria-hidden="true">
      {[false, true].map(flip => (
        <g key={String(flip)} transform={flip ? "translate(660 0) scale(-1 1)" : undefined}>
          <path d="M10 187H330M231 187L312.18 132.06" opacity=".85" />
          {Array.from({length: 9}, (_, i) => (
            <path key={i} d={"M22 187 C126 187 " + (133+i*7) + " " + (64+i*11) + " 231 " + (64+i*11)}
              strokeWidth=".85" opacity={.62-i*.033} />
          ))}
          <path d="M112 187V132M173 187V82M231 187V35" strokeDasharray="2 4" opacity=".38" />
          <path d="M20 181V193M14 187H26M110 187V192M171 187V192M231 187V194" opacity=".7" />
          <g fill="var(--accent)" stroke="var(--paper)" strokeWidth="1.5">
            <circle cx="112" cy="151.1" r="3.6" />
            <circle cx="173" cy="86.1" r="3.6" />
            <circle cx="231" cy="108" r="3.6" />
          </g>
        </g>
      ))}
      {depths.map((s, i) => (
        <g key={s}>
          <path d={arc(s)} opacity={1 - i * .09} strokeWidth={i ? 1 : 1.35} />
          {i > 0 && <path d={"M"+f(330-99*s)+" "+f(120+67*s)+"h"+f(198*s)} opacity=".33" />}
        </g>
      ))}
      <path d={arc(.18)+"Z"} fill="var(--accent)" stroke="none" />
    </svg>
  );
}

const index = [
  ["01", "Vector Platform", "#platform"], ["02", "Vector Bench", "#bench"],
  ["03", "Vector Labs", "#labs"], ["04", "Vector Data", "#data"],
];

export default function Home() {
  return (
    <div className="vr" id="top">
      <a href="#main" className="vr-skip">Skip to content</a>
      <Navigation><Signature /></Navigation>
      <main id="main">
        <section className="vr-hero vr-frame" aria-labelledby="vr-title">
          <Observatory />
          <div className="vr-label vr-rule">Compensation &amp; Total Rewards</div>
          <h1 id="vr-title">Professional judgment,<br /><em>put to the test.</em></h1>
          <p>Built for compensation and total rewards teams. An offer can fit the pay range and still need a second approval — we’re building tools that flag those exceptions and benchmarks that test whether AI catches them.</p>
          <div className="vr-ctas">
            <a href="#platform" className="vr-btn vr-primary">Try a pay decision <span aria-hidden="true">→</span></a>
            <a href="#bench" className="vr-btn">How we evaluate AI</a>
          </div>
          <nav aria-label="Vector Research areas" className="vr-index">
            {index.map(([n,name,href]) => <a key={name} href={href}><i>{n}</i>{name}</a>)}
          </nav>
        </section>
        <OfferStudy />
        <section className="vr-frame vr-section vr-duo" id="research" aria-label="Research and data">
          <article id="labs">
            <div className="vr-label"><i>03</i> Vector Labs</div>
            <h2>What makes a good decision?</h2>
            <p>Our Professional Competency Framework describes what each role has to do, what evidence the work should leave behind, and who can sign off.</p>
            <details>
              <summary>Explore the seven roles</summary>
              <p>A recruiter prepares an offer. A compensation analyst checks the job match and range. A compensation manager reviews exceptions. An HR business partner explains the decision.</p>
              <p>A Finance partner confirms funding, the head of Total Rewards sets policy, and the CHRO weighs the consequences for the organization.</p>
            </details>
          </article>
          <article id="data">
            <div className="vr-label"><i>04</i> Vector Data</div>
            <h2>Where did that number come from?</h2>
            <p>A market rate needs context. We trace the source, date, job definition, location, and permitted uses so a reviewer can judge whether it fits the decision.</p>
            <details>
              <summary>Inspect the example’s inputs</summary>
              <p>All figures in the offer example are invented for this page. The range and review limit describe a fictional employer’s policy. They carry no information about market pay or any individual.</p>
              <p>The midpoint is the average of the minimum and maximum. The position relative to midpoint uses annual base pay only.</p>
            </details>
          </article>
        </section>
        <section className="vr-advisory" id="advisory">
          <div className="vr-frame vr-section vr-duo">
            <div id="approach">
              <div className="vr-label">Independent advisory · Austin, Texas</div>
              <h2>Alamo St Advisors</h2>
              <p>Alamo St Advisors is led by JC Davis, its principal. We’re building Vector Research, a professional intelligence platform starting with compensation and total rewards. Our advisory practice helps product and data teams decide where to use AI, test its performance, and build working software — starting with one productized offer: a two-to-four-week AI needs assessment.</p>
              <a className="vr-btn vr-primary" href="/advisory">See the advisory offer <span aria-hidden="true">→</span></a>
            </div>
            <div className="vr-links" id="services">
              <a href="/advisory">Advisory: needs assessment, 2–4 weeks <span aria-hidden="true">→</span></a>
              <a href="/services/needs-assessments">Needs assessments in detail <span aria-hidden="true">→</span></a>
              <a href="/services/benchmarking">Benchmarking <span aria-hidden="true">→</span></a>
              <a href="/services/custom-solutions">Custom solutions <span aria-hidden="true">→</span></a>
              <details id="work">
                <summary>Selected work</summary>
                <p>Explore JC Davis’s work in embedding maps and data visualization with <a href="https://hoops.dumbmodel.com">Vector Hoops</a> and <a href="https://eye.jcamd.com">Embedding Atlas</a>.</p>
              </details>
              <details id="faq">
                <summary>Common questions</summary>
                <p><strong>Can I use Vector Research with employee data?</strong> This example uses fictional figures only. Please keep employee and employer information private.</p>
                <p><strong>Are benchmark scores available?</strong> The evaluation is in development. Independent practitioner review is still needed before we can report validated results.</p>
                <p><strong>How do advisory projects start?</strong> With the <a href="/advisory">two-to-four-week needs assessment</a>: we start with your decision, agree on a fixed scope, and hand over the work with documentation. <a href="/process">See the process</a>.</p>
              </details>
            </div>
          </div>
        </section>
      </main>
      <footer className="vr-frame vr-end">
        <Signature />
        <nav aria-label="Footer">
          <a href="/#platform">Platform</a><a href="/#bench">Bench</a><a href="/#research">Research</a>
          <a href="/advisory">Advisory</a><a href="/about">About</a><a href="/contact">Contact</a>
          <a href="https://app.alamost.com/">Sign in</a>
          <a href="https://app.alamost.com/sign-up">Create account</a>
        </nav>
        <p>© 2026 Alamo St Advisors · Austin, Texas<br />Advisory services cover AI strategy and technology only. We do not provide financial, investment, legal, or tax advice.</p>
      </footer>
    </div>
  );
}
