/**
 * Single source for the needs-assessment offer copy, rendered by both
 * the /advisory landing (the one productized advisory offer) and the
 * supporting detail page at /services/needs-assessments, so the two
 * surfaces cannot drift apart.
 */
export const NEEDS_DELIVERABLES: string[][] = [
  ["Opportunity map", "Every plausible use case scored against the business metric it would actually move — revenue, cost, risk, or time — ranked by impact and effort."],
  ["Data-readiness read", "An honest inventory of the data each opportunity would need, what you already have, what's missing, and what filling the gaps would cost."],
  ["Cost of being wrong", "For the top candidates: what a bad model does to your customers or your team, and whether the failure modes are survivable."],
  ["Buy, build, or skip", "A plain recommendation per opportunity — buy a vendor product, build it in-house, or skip it — with the reasoning written down so your team can argue with it."],
  ["First-step plan", "The smallest useful thing to do next, with the decision it answers and the evidence that would change it."],
];

export const NEEDS_NOT_INCLUDED: string[] = [
  "Model training or production builds — this is diagnosis, not construction.",
  "Vendor selection run as a paid referral. If a vendor product fits, you'll hear it; there's no commission riding on the answer.",
  "Financial, investment, legal, or tax advice — this is technical advisory only.",
];

export const ADVISORY_DISCLAIMER =
  "Advisory services cover AI strategy and technology only. We do not provide financial, investment, legal, or tax advice.";
