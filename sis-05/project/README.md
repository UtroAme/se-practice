# Smart Campus Room Availability

A small single-page web app that checks whether a campus room can be booked for a time slot,
and shows a short explanation of the decision.

The decision is made by deterministic rules in `src/booking.ts`. The explanation in
`src/explain.ts` comes from a mock adapter (no network, no API key) and never changes the decision.

## Stack

TypeScript, React 18, Vite 7, Vitest 5. Node.js 20.19+ or 22.12+.

## Setup

```bash
npm ci
```

## Commands

| Command | What it does |
| --- | --- |
| `npm run dev` | start the dev server (http://localhost:5173) |
| `npm test` | run the Vitest suite once |
| `npx tsc --noEmit` | type check without building |
| `npm run build` | type check and build into `dist/` |
| `npm run preview` | serve the built `dist/` |
| `npm audit` | check dependencies for known vulnerabilities |

## Files

| Path | Role |
| --- | --- |
| `index.html`, `src/main.tsx` | entry point, mounts the React app |
| `src/App.tsx` | the page: form, result, explanation, existing bookings |
| `src/booking.ts` | booking rules: `availabilityReason`, `canBook` |
| `src/explain.ts` | explanation contract, validation, mock adapter, fallback |
| `src/*.test.ts` | Vitest tests |

## Booking rules

Times are minutes from midnight (0–1440). A request is available when the interval is valid
and inside the day, starts after the current time, lasts at most 120 minutes, the room is not
blocked, and it does not overlap an existing booking (touching at an edge is allowed).

## CI

`.github/workflows/sis-05-ci.yml` (repository root) runs `npm ci`, `npm test`, `npx tsc --noEmit`,
`npm run build` and `npm audit --audit-level=high` on every push that touches `sis-05/`.
