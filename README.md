# alamost.com — Vector Research by Alamo St Advisors

The company site for **Alamo St Advisors**, led by JC Davis in Austin, Texas.
The homepage flagship is **Vector Research**: tools for compensation and
total rewards teams, and research on how well AI performs the same
professional work. The advisory practice is the subordinate lane.

No clients are named, no claims are invented, and no price is published —
everything on the site is real, and anything not yet proven is labelled
as such on the page (fictional demo figures; Vector Bench in development;
independent practitioner review still pending).

## Routes

| Route | What it is |
|---|---|
| `/` | Vector Research homepage: pay-decision demo (fictional figures), Platform / Bench / Labs / Data, advisory lane, principal |
| `/advisory` | The one productized advisory offer: a two-to-four-week AI needs assessment for product and data teams |
| `/services/needs-assessments` | Supporting detail for the advisory offer |
| `/services/benchmarking` | Supporting detail: evaluation harnesses on your own data (3–6 weeks) |
| `/services/custom-solutions` | Supporting detail: working prototypes, built to hand off |
| `/about` | JC Davis, principal, and public work |
| `/process` | How engagements run |
| `/playbook/agentic-operations` | Agentic AI security playbook |
| `/contact` | How to start a conversation (currently via GitHub) |

Sign-in and account creation live in the separate app at
`app.alamost.com` (linked from the nav/footer; not part of this repo).

One navigation everywhere — Platform · Bench · Research · Advisory ·
About · Contact · Sign in — defined once in `app/components/site-nav.ts`
and used by the homepage chrome and every interior header/footer.

## Draft placeholders (do not deploy as-is)

`/advisory` carries two clearly marked draft placeholders, because the
numbers/accounts behind them do not exist yet:

- **Price: NEEDS CAMERON NUMBER** — no price, range, or "starts at"
  figure is published anywhere on the site.
- **Book a meeting: NEEDS CAMERON LINK** — no calendar/booking link is
  wired up; the working contact path is `/contact`.

Replace them with real values (or remove the placeholder block) before
merging/deploying a branch that contains them. They are deliberately
styled not to look live.

## Design

Drafting Board: paper by day, night-board by night
(`prefers-color-scheme`), one oxblood accent, system font stacks only —
no webfonts, no tracking. Tokens live in
`app/drafting-board-tokens.css`, the shared source of truth (copied
verbatim to jcamd.com per the site-revamp SPEC; change tokens there
first). Interior pages use Tailwind utilities over the tokens; the
Vector homepage uses `app/vector-home.css` over the same tokens.

## Stack

Next.js 15.5.28 (app router) + React 19 + Tailwind 3.4. Zero runtime
dependencies beyond Next/React. Pages are prerendered static output.
Node 24.x (see `engines` in `package.json`).

## Develop

```bash
npm install
npm run dev
npm run build   # production build check
```

## Deploy

Push to `main` — Vercel builds and deploys automatically. Merges and
deploys happen only on Cameron's explicit word naming that action;
revamp work lands as a branch + draft PR first.

## Compliance notes

- Firm name always in full: **Alamo St Advisors**. Public name: **JC Davis**.
- Advisory disclaimer on advisory surfaces: AI strategy and technology
  only — not financial, investment, legal, or tax advice.
- Demo figures are fictional and labelled; no individual or market pay
  claims are made. Benchmark scores are not published until the bench
  is validated and independent practitioner review lands.
