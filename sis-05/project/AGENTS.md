# AGENTS.md — Smart Campus Room Availability

Instructions for any coding agent (Claude, Bolt.new, Copilot, Cursor) working in this folder.
Read the whole file before you change anything.

## Purpose

A small React page that tells a student whether a campus room can be booked for a time slot,
and shows a short explanation of the decision. The booking rules decide; the explanation only
explains. The explanation must never change the decision.

## Architecture

| Path | Responsibility |
| --- | --- |
| `index.html`, `src/main.tsx` | entry point; mounts `<App />` |
| `src/App.tsx` | UI only: form state, calls `availabilityReason` / `canBook`, then `explainAvailability` |
| `src/booking.ts` | the booking rules: `availabilityReason` (six reason codes) and `canBook` (`=== 'available'`) |
| `src/explain.ts` | the explanation contract, `validateInput`, `validateOutput`, `mockAdapter`, `fallbackExplanation`, `explainAvailability` with a timeout |
| `src/*.test.ts` | Vitest tests, one file per module |

Data flow: form input → `availabilityReason` / `canBook` → `{ isAvailable, reasonCode }` →
`explainAvailability` (adapter, or fallback on error/timeout/invalid output) → shown on the page.

## Setup

Requires Node.js 20.19+ or 22.12+ (Vite 7) and npm.

```bash
npm ci          # install exactly what package-lock.json pins
npm run dev     # start the dev server at http://localhost:5173
```

## Safe commands

These are the only commands you may run without asking. Every one exists in this project.

| Purpose | Command |
| --- | --- |
| install (from the lockfile) | `npm ci` |
| test | `npm test` |
| type check | `npx tsc --noEmit` |
| build | `npm run build` |
| run locally | `npm run dev` |
| preview the build | `npm run preview` |
| dependency audit (read-only) | `npm audit` |

There is **no linter configured** yet; `npx tsc --noEmit` is the static check. Do not add one
without asking (it is a dependency change).

## Coding conventions

- TypeScript strict; no `any`; prefer `type` aliases as the existing code does.
- Times are integers in minutes from midnight, `0..1440`; strings in the UI are `"HH:MM"`.
- Business rules live in `src/booking.ts` only. `src/App.tsx` must not re-implement a rule.
- `explain.ts` never throws for bad input: it returns `{ ok: false, error }`.
- The six reason codes are fixed: `invalid_time`, `past_time`, `too_long`, `room_blocked`,
  `overlap`, `available`. Do not rename or add codes.
- Keep changes small: one concern per commit, with a message `sis-05: <what>`.

## Test expectations

A change is done only when all of these pass:

1. `npm test` — every existing test passes; no test is deleted, skipped or weakened.
2. `npx tsc --noEmit` — no type errors.
3. `npm run build` — builds without errors.
4. The CI workflow `.github/workflows/sis-05-ci.yml` is green for the pushed commit.

A bug fix comes with a test that fails before the fix, named with its risk ID
(for example `test('R1 …')`). Never report a test result you did not actually run.

## Forbidden actions

- **Never commit secrets**: no API keys, tokens, passwords, `.env` files or personal data.
- **Never deploy to production** or publish anything (no `npm publish`, no hosting deploy).
- **Never run destructive commands**: no `rm -rf`, `git reset --hard`, `git push --force`,
  `git clean -fd`, or deleting tests or branches.
- **Never change dependencies without review**: do not run `npm install <pkg>`, `npm update`,
  `npm audit fix` or edit `package.json` / `package-lock.json` without a human approving the diff.
- Never merge to `main`; a human reviews and merges every pull request.
- During a review or any task described as read-only, **never commit, push or create files**;
  report what you would change instead. A human checks `git log` after every agent session.
