# Safe Flat

[![CI](https://github.com/giulianoferreiraweb-ai/safe-flat/actions/workflows/ci.yml/badge.svg)](https://github.com/giulianoferreiraweb-ai/safe-flat/actions/workflows/ci.yml)

Checking a flat offer in Germany before paying anything. It looks at the deposit, the agent fee, the rent limit and the classic scam signs, and says: do not pay, ask first, or nothing strange found.

[Case study on Behance](https://www.behance.net/gallery/260280889/Safe-Flat-Checking-flat-offers-in-Germany-UXUI)

## How it is built

**Each check is a finding.** `checks()` returns a list of findings, each with a level: `stop` or `warn`. `verdict()` only looks at the levels. Adding a new check doesn't touch the verdict, and the verdict has its own tests.

**The law, as numbers.** The deposit is at most three months of cold rent and can be paid in three parts. Under rent control a new contract may be at most 10% above the local rent, unless the flat was first rented after October 2014. Each of these is a small function with a test.

**A scam hides the plan.** When the verdict is "do not pay", the deposit plan disappears. Showing how to pay in three parts next to a fake offer would be the wrong message.

**Money in cents, dates at noon,** like the other apps. The three deposit parts are whole cents, with any leftover cent in the last one, and a start on 31 January pays the next part on 28 February, not 3 March.

## What the tests caught

axe flagged the missing `main` landmark, no `h1` and skipped heading levels. Fixed, and the browser tests check the "do not pay" screen too, not only the first one.

## Tests

- `src/rules.test.ts` — the rules, with real cases.
- `src/App.test.tsx` — the screen: language switch, the main flow, and an axe check.
- `e2e/flow.spec.ts` — in Chromium, desktop and phone: the main flow with the keyboard only, axe including colour contrast, and nothing overflowing sideways.

## Run it

```bash
npm ci
npm run dev        # http://localhost:5173
npm test           # rules and components
npm run test:e2e   # browser tests, desktop and phone
```

The browser tests need Chromium once: `npx playwright install chromium`.

## Stack

React 19, TypeScript (strict), Vite. Vitest and Testing Library for unit and component tests, Playwright for the browser, axe-core for accessibility. GitHub Actions runs type check, tests, build and the browser tests on every push.
