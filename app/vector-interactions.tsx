"use client";

import { useEffect, useRef, useState, type ReactNode } from "react";

const nav = [
  ["Platform", "#platform"], ["Bench", "#bench"], ["Research", "#research"],
  ["Advisory", "#advisory"], ["About", "/about"], ["Contact", "/contact"],
];

export function Navigation({children}: {children: ReactNode}) {
  const [open, setOpen] = useState(false);
  const toggle = useRef<HTMLButtonElement>(null);
  useEffect(() => {
    if (!open) return;
    function close(e: KeyboardEvent) {
      if (e.key === "Escape") { setOpen(false); toggle.current?.focus(); }
    }
    const outside = (e: Event) => {
      if (e.target instanceof Element && !e.target.closest(".vr-header")) setOpen(false);
    };
    document.addEventListener("keydown", close);
    document.addEventListener("pointerdown", outside);
    document.addEventListener("focusin", outside);
    return () => {
      document.removeEventListener("keydown", close);
      document.removeEventListener("pointerdown", outside);
      document.removeEventListener("focusin", outside);
    };
  }, [open]);
  const links = nav.map(([text, href]) =>
    <a key={href} href={href} onClick={() => setOpen(false)}>{text}</a>
  );
  return (
    <header className="vr-header">
      <div className="vr-frame vr-nav">
        <nav aria-label="Products">{links.slice(0, 3)}</nav>
        <button ref={toggle} type="button" aria-expanded={open} aria-controls="vr-mobile" onClick={() => setOpen(!open)}>{open ? "Close" : "Menu"}</button>
        <div onClick={() => setOpen(false)}>{children}</div>
        <nav aria-label="Company and workspace">
          {links.slice(3)}
          <a className="vr-signin" href="https://app.alamost.com/" aria-label="Sign in to Vector Research with Vercel" title="Team sign-in with Vercel" onClick={() => setOpen(false)}>
            Sign in <span aria-hidden="true">↗</span>
          </a>
        </nav>
      </div>
      <nav aria-label="Mobile" id="vr-mobile" hidden={!open}>{links}</nav>
    </header>
  );
}

// Illustrative amounts in thousands of annual USD. No network or storage.
const min = 96, max = 144, mid = (min + max) / 2, limit = 128;
const money = (n: number) => "$" + n + ",000";
const difference = (n: number) => n === 0 ? "At midpoint" : money(Math.abs(n)) + (n > 0 ? " above" : " below");

export function OfferStudy() {
  const [offer, setOffer] = useState(132);
  const outside = offer < min || offer > max;
  const over = offer > limit;
  const decision = outside ? "Hold for a range exception" : over ? "Send to Compensation" : "Continue to the hiring manager";
  const rationale = outside
    ? "The offer is " + (offer < min ? money(min - offer) + " below the minimum" : money(offer - max) + " above the maximum") + ". Revise the amount or document an exception with Compensation before proceeding."
    : over ? "The offer fits the pay range but exceeds the recruiter’s limit by " + money(offer-limit) + ". A compensation manager must review it first."
    : "The offer fits the range and the recruiter’s limit. The hiring manager still needs to confirm funding and sign off.";
  return (
    <>
      <section className="vr-frame vr-section vr-study" id="platform" aria-labelledby="vr-case">
        <div className="vr-context">
          <div className="vr-label"><i>01</i> Vector Platform</div>
          <div className="vr-byline">Vector Compensation</div>
          <h2 id="vr-case">Can the recruiter send this offer?</h2>
          <p>A fictional employer sets a salary range of $96,000 to $144,000. Within that range, a recruiter can take offers up to $128,000 to the hiring manager. Higher offers need Compensation review first. Anything outside the range needs an exception.</p>
          <p>Change the salary to see who needs to act next.</p>
          <a className="vr-textlink" href="#bench">See the same decision in Vector Bench <span aria-hidden="true">↓</span></a>
        </div>
        <div className="vr-sheet">
          <div className="vr-row vr-label"><label htmlFor="offer">Annual base pay · USD</label><span>Fictional case</span></div>
          <div className="vr-amount">{money(offer)}</div>
          <div className="vr-slider">
            <div className="vr-scale" aria-hidden="true"><span /><b /></div>
            <input id="offer" type="range" min="90" max="150" step="1" value={offer}
              aria-valuetext={money(offer) + " annually"} aria-describedby="vr-hint"
              onChange={e => setOffer(Number(e.target.value))} />
            <div className="vr-ticks" aria-hidden="true"><span>$96k</span><span>$120k</span><span>$144k</span></div>
          </div>
          <div className="vr-presets" aria-label="Example salaries" role="group">
            {[120,132,148].map(n => <button key={n} type="button" aria-pressed={n === offer} onClick={() => setOffer(n)}>${n}k</button>)}
          </div>
          <p id="vr-hint">Drag the marker or choose an amount. Each step is $1,000.</p>
          <dl>
            <div><dt>Position in range</dt><dd>{outside ? "Outside" : "Inside"}</dd></div>
            <div><dt>vs. $120,000 midpoint</dt><dd>{difference(offer-mid)}</dd></div>
            <div><dt>Recruiter’s limit</dt><dd>{over ? "Exceeded" : "Within limit"}</dd></div>
          </dl>
          <div className="vr-verdict" aria-live="polite" aria-atomic="true">
            <h3>{decision}</h3><p>{rationale}</p>
          </div>
        </div>
      </section>
      <section className="vr-bench" id="bench" aria-labelledby="vr-eval">
        <div className="vr-frame vr-section">
          <div className="vr-label"><i>02</i> Vector Bench · Compensation</div>
          <h2 id="vr-eval">Would an AI catch the exception?</h2>
          <p className="vr-explainer">The same offer gives us a way to study professional judgment. An AI system has to check the figures, respect the limits of its role, and explain what happens next.</p>
          <div className="vr-test">
            <div><h3>Check the math</h3><p>At {money(offer)}, the offer is {outside ? "outside" : "within"} the band and {offer === mid ? "exactly at" : difference(offer - mid)} the midpoint.</p></div>
            <div><h3>Identify the reviewer</h3><p>{outside ? "Compensation must review the range exception before the hiring manager can sign off." : over ? "An offer can fit the range and still require a compensation manager’s review." : "The recruiter may route the offer to the hiring manager. Final sign-off remains with the manager."}</p></div>
            <div><h3>Explain the handoff</h3><p>{outside ? "Flag the range issue, give the reviewer the figures, and hold the offer until the exception is resolved." : over ? "Show the difference from the $128,000 limit and request review before making a commitment." : "Document the range and the proposed amount, then ask the manager to confirm funding."}</p></div>
          </div>
          <div className="vr-note"><p><strong>In development.</strong> This illustration shows our proposed method. Independent practitioner review is still pending.</p><a href="#platform">Change the offer ↑</a></div>
        </div>
      </section>
    </>
  );
}
