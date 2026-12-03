# SIS #05 — Report

**Name:** Tomiris Zhazykbayeva
**Group:** CSCI-2208
**Date:** 2026-12-03

Fill in every section. **Do not delete, rename or renumber the headings.** The checker and the
grader find your answers by them. You can add rows to any table, but never remove its header.

---

## 1. Setup and the project

| | |
| --- | --- |
| Project (name, and what it does in one line) | Smart Campus Room Availability — checks whether a campus room can be booked for a time slot and explains the decision |
| Language and stack | TypeScript; React 18, Vite 5, Vitest 3; Node.js |
| Where it comes from (my own / Smart Campus / other: say what) | Smart Campus (the app from my `week-11/app`, copied unchanged) |
| Baseline commit — the project brought in unchanged (§3 of the README) | `3965e3e` |
| Assistant (tool) | Claude (claude.ai) |
| Exact model (with its version, or `not displayed`) | Claude Opus 5.5 |
| Where I ran the commands (my computer / Codespace / Bolt terminal / …) | my computer |


---

## 2. Task 1 — baseline and context

### 2.1 Repository map

Real paths in `project/`.

| Part | Where (paths) and what it does |
| --- | --- |
| Entry points | `index.html` loads `src/main.tsx`, which mounts `<App />` from `src/App.tsx` |
| Modules | `src/booking.ts` — booking rules (`availabilityReason` returns one of six reason codes, `canBook` returns true/false); `src/explain.ts` — explanation contract, input/output validation, `mockAdapter`, deterministic fallback, timeout; `src/App.tsx` — the UI form, result and explanation, hard-coded `ROOMS`; `src/index.css` — styles |
| Dependencies (and where they are declared) | `package.json`: `react`, `react-dom`; dev: `vite`, `vitest`, `typescript`, `@vitejs/plugin-react`, `@types/react`, `@types/react-dom`; exact versions locked in `package-lock.json` |
| Tests | `src/booking.test.ts` (19 tests for `canBook`), `src/explain.test.ts` (15 tests for `explainAvailability`), run with Vitest |
| Build / run scripts | `package.json` scripts: `npm run dev` (Vite dev server), `npm run build` (`tsc && vite build`), `npm test` (`vitest run`), `npm run preview` |


### 2.2 Commands

At least three. **Kind:** `test`, `lint`, `type`, `build` or `run`. **Exists:** `yes` / `no`.
**Result:** `pass`, `fail`, `missing` or `not run` (say why in the note).

| Command | Kind | Exists | Result | Note |
| --- | --- | --- | --- | --- |
| `npm test` | test | yes | pass | 2 test files, 34 tests passed |
| `npx tsc --noEmit` | type | yes | pass | no type errors |
| `npm run lint` | lint | no | missing | `Missing script: "lint"`; no ESLint config in the project |
| `npm run build` | build | yes | pass | Vite built `dist/` |
| `npm run dev` | run | yes | pass | app opens at http://localhost:5173 |

### 2.3 Baseline output

The **real** output of the baseline test run (or of running the program, if there were no tests):

```text
npm test  

> smart-campus-availability@0.0.0 test
> vitest run


 RUN  v3.2.4 C:/Users/user/Desktop/kbtu/se-practice/sis-05/project

 ✓ src/booking.test.ts (19 tests) 4ms
 ✓ src/explain.test.ts (15 tests) 33ms

 Test Files  2 passed (2)
      Tests  34 passed (34)
   Start at  13:17:30
   Duration  531ms (transform 85ms, setup 0ms, collect 96ms, tests 37ms, environment 0ms, prepare 311ms)
```

### 2.4 Weaknesses and missing checks

At least three. **Evidence:** a file and line, or a command and its output. **Kind:** `fact` (you saw
it) or `assumption` (not yet shown).

| # | Weakness or missing check | Evidence | Kind |
| --- | --- | --- | --- |
| 1 | The same time logic is written in several places: `"HH:MM"` → minutes conversion and the "start before end, inside the day" check. If one copy is changed, the other may not be, and the UI and the rules would disagree | `toMinutes` is defined in `src/App.tsx` line 15 and again in `src/explain.ts` line 46; the start/end check is in `src/booking.ts` line 27, `src/explain.ts` line 61 and `src/App.tsx` line 66 | fact |
| 2 | Part of the code has no tests: the UI logic in `src/App.tsx` (time conversion, the `"24:00"` end-of-day case, the error messages) is never tested | only `src/booking.test.ts` and `src/explain.test.ts` exist; no test file imports `App.tsx` | fact |
| 3 | Vulnerable dependencies: `npm audit` reports known vulnerabilities in the test and build tools (vitest, tinypool, esbuild via vite) | `npm audit` → `5 vulnerabilities (2 moderate, 1 high, 2 critical)`; `tinypool <=2.1.1 Severity: critical` | fact |

### 2.5 Acceptance criteria

Three to five things that must still be true after every change, and how you check each one.

| ID | Must remain true | How I check it (a test, a command, a step) |
| --- | --- | --- |
| AC1 | The booking rules give the same answers as now: a slot must be valid and inside the day, start after the current time, last at most 120 minutes, not be in a blocked room and not overlap a booking (touching at an edge is allowed); `canBook` never changes the bookings list | `npm test` — all 19 tests in `src/booking.test.ts` pass (T01–T14, X1–X2, AC5, BUG-A, BUG-B) |
| AC2 | `canBook` returns `true` only when `availabilityReason` returns `'available'` | `npm test` — test `F1` in `src/explain.test.ts` passes |
| AC3 | The explanation never changes the decision; when the adapter fails, times out or returns invalid text, the deterministic fallback is shown | `npm test` — tests `E1`–`E3`, `E8`, `E9` and the `F2` tests in `src/explain.test.ts` pass |
| AC4 | Invalid input (blank or 60+ character room label, bad time, unknown reason code) is rejected with an error, never thrown | `npm test` — tests `E4`, `E6`, `E7` and the `validateInput` tests in `src/explain.test.ts` pass |
| AC5 | The project type-checks and builds | `npx tsc --noEmit` reports no errors and `npm run build` finishes with `✓ built` |

---

## 3. Task 2 — agent instructions

### 3.1 The file and how the assistant reads it

| | |
| --- | --- |
| File (`project/AGENTS.md` or `project/CLAUDE.md`) | `project/AGENTS.md` |
| Created or improved? | Created (the project had no agent instructions before) |
| Does the assistant load it by itself? (`yes` / `no, I pasted it` / `not sure, I pasted it`) | no, I pasted it |

### 3.2 What it covers

Where each topic is in the file (the heading, or the line).

| Topic | Where in the file |
| --- | --- |
| Purpose | `## Purpose` |
| Architecture | `## Architecture` (table of paths + data flow) |
| Setup | `## Setup` (`npm ci`, `npm run dev`) |
| Safe commands | `## Safe commands` (`npm ci`, `npm test`, `npx tsc --noEmit`, `npm run build`, `npm run dev`, `npm run preview`) |
| Coding conventions | `## Coding conventions` |
| Test expectations | `## Test expectations` |
| Forbidden actions | `## Forbidden actions` (secrets, production deploy, destructive commands, unreviewed dependency changes, merge to main) |

---

## 4. Task 3 — a focused pattern decision

### 4.1 The maintainability problem

<!-- One problem: the file and lines, and why it makes the code harder to change. Write below this line -->

Time handling is duplicated in three files. `toMinutes` ("HH:MM" → minutes) is written twice: in `src/App.tsx` line 15 and in `src/explain.ts` line 46. The "start before end, inside the day" check is written three times: `src/booking.ts` line 27, `src/explain.ts` line 61 and `src/App.tsx` line 66 (where it is even weaker: only `s < e`). If the time format changes — for example, adding a time zone, or switching the input from 24-hour to AM/PM — every copy must be changed by hand. If one copy is missed, the UI, the explanation and the booking rules start to disagree, and the tests break or, worse, pass for one copy while another is wrong.

### 4.2 The pattern I evaluated

<!-- Strategy, Adapter, or another you can name; what it would change for this problem. Write below this line -->

**Strategy** is for interchangeable algorithms behind one interface (for example, several pricing rules chosen at runtime). Our problem is not several algorithms but one piece of logic copied in several places, so Strategy would only add classes and would not remove a single copy.

**Adapter** fits better: a small module that converts between the UI's format (`"HH:MM"` strings from `<input type="time">`) and the format the booking rules use (minutes from midnight), plus the one shared interval check. All three files then use this one adapter instead of their own conversions. Honestly, this is a light form of Adapter — mostly extracting the shared code into one place — but it targets exactly the located problem.

### 4.3 My decision, before and after

**Decision:** applied

<!-- Why, and the structure before and after (functions, modules, or a diagram in a code block). Write below this line -->

I applied one focused refactoring: a new module `src/time.ts` with `toMinutes`, `fmt` and `isValidInterval`. `App.tsx`, `explain.ts` and `booking.ts` now import from it, and their own copies were deleted (3 files: 13 lines removed, 7 added). A future format change (time zone, AM/PM) now happens in one file. No rule changed: `availabilityReason` returns the same codes for the same input, and all old tests pass unchanged. I also added `src/time.test.ts` (3 tests) for the new module.

```text
BEFORE
  App.tsx     : toMinutes(), fmt(), check "s < e"
  explain.ts  : toMinutes(), check "0 <= sm < em <= 1440"
  booking.ts  : check "0 <= start < end <= 1440"

AFTER
  time.ts     : toMinutes(), fmt(), isValidInterval()   <- one source
  App.tsx     ─┐
  explain.ts  ─┼─ import from time.ts
  booking.ts  ─┘
```

### 4.4 The acceptance criteria still hold

The real output of the same checks, run after the decision:

```text
> smart-campus-availability@0.0.0 test
> vitest run


 RUN  v3.2.4 C:/Users/user/Desktop/kbtu/se-practice/sis-05/project

 ✓ src/time.test.ts (3 tests) 2ms
 ✓ src/booking.test.ts (19 tests) 4ms
 ✓ src/explain.test.ts (15 tests) 25ms

 Test Files  3 passed (3)
      Tests  37 passed (37)
   Start at  19:56:05
   Duration  426ms (transform 122ms, setup 0ms, collect 148ms, tests 31ms, environment 0ms, prepare 440ms)
```

---

## 5. Task 4 — read-only AI risk review

### 5.1 The review

How you made sure the assistant could not modify files, and what it was given:

<!-- Write below this line -->

What you sent, exactly:

```text
(paste here)
```

The answer, pasted unedited:

```text
(paste here)
```

### 5.2 The findings, investigated

At least **five**, across at least **three** categories: `correctness`, `maintainability`, `security`,
`dependency`, `agent operations`. **Label:** `confirmed`, `plausible` or `unsupported`.

| # | Finding (short) | Category | What I opened or ran | Label | Evidence or why not |
| --- | --- | --- | --- | --- | --- |
| 1 | | | | | |
| 2 | | | | | |
| 3 | | | | | |
| 4 | | | | | |
| 5 | | | | | |

---

## 6. Task 5 — risk register

### 6.1 The register

At least five risks, at least two `confirmed`. **Component:** a path in `project/`, or
`missing: <check>`. **Score = L × I.**

| ID | Category | Cause → event → consequence | Component | Evidence | Status | L | I | Score | Mitigation | Owner | Verification plan |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| R1 | | | | | | | | | | | |
| R2 | | | | | | | | | | | |
| R3 | | | | | | | | | | | |
| R4 | | | | | | | | | | | |
| R5 | | | | | | | | | | | |

### 6.2 The top two for action

Two confirmed risks, highest score first, each with the evidence that justifies its score.

1. **R?** —
2. **R?** —

---

## 7. Task 6 — agent-readiness audit

### 7.1 The rows

`yes` or `no`, and the evidence (README §10).

| Row | What | yes / no | Evidence |
| --- | --- | --- | --- |
| 1a | Tests, one command | | |
| 1b | Lint or type check | | |
| 1c | Build or run from a clean copy | | |
| 1d | Pinned dependencies | | |
| 2a | README accurate | | |
| 2b | Reproducible setup | | |
| 2c | `AGENTS.md` with safe commands and forbidden actions | | |
| 3a | CI | | |
| 3b | Logging an agent can read | | |
| 3c | Security safeguards | | |
| 3d | Review gate before merge | | |

### 7.2 The level and the missing evidence

**Level:** (0, 1, 2 or 3 — by the 80% rule)

**Missing evidence for the next level:**

<!-- Name the rows and what would have to exist. -->
-

---

## 8. Task 7 — two mitigations and verification

### 8.1 The first mitigation

**Risk:** R?

**What I changed, and what I rejected from the assistant's proposal:**

The test that fails before the fix (or why a test is not feasible):

```text
(paste here)
```

The diff (`git diff`):

```text
(paste here)
```

### 8.2 The second mitigation

**Risk:** R?

**What I changed, and what I rejected from the assistant's proposal:**

The test that fails before the fix (or why a test is not feasible):

```text
(paste here)
```

The diff (`git diff`):

```text
(paste here)
```

### 8.3 The final checks

The real output of the final test run (and any other check you ran):

```text
(paste here)
```

Tests and checks I did not run, and why:

<!-- Write below this line. "None" only if it is true. -->

### 8.4 Updated scores and what remains

| ID | L before | I before | Score before | L after | I after | Score after | Evidence |
| --- | --- | --- | --- | --- | --- | --- | --- |
| | | | | | | | |
| | | | | | | | |

**Remaining limitations and trade-offs:**

<!-- Write below this line -->

---

## 9. Tasks 8–9 — background-agent safeguards and the release decision

### 9.1 A hypothetical background-agent task

| Safeguard | For this project |
| --- | --- |
| The task | |
| Isolation (branch or worktree) | |
| Allowed files | |
| Commands | |
| Time limit | |
| Prohibited operations | |
| Required artifacts | |
| Human approval, failure and rollback | |

### 9.2 Release decision

**Decision:** GO / CONDITIONAL / NO-GO

<!-- Keep one word above. GO is not allowed while any confirmed risk still scores 6 or more.
     Then 80-150 words: the test evidence, the register, the readiness level. Name at least two
     risk IDs. -->

<!-- Write your justification below this line -->

---

## 10. AI reflection

<!-- 200-300 words, in your own words, without the assistant. Answer all four:
     1. Which assistant and model did you use, and what context did it receive?
     2. One useful AI suggestion, and one inaccurate, weak or unverified one.
     3. What did you personally check, and how did the tests change your decisions?
     4. Did AGENTS.md improve the process? What should improve next?
     Worthless: "The AI was very helpful and saved me a lot of time."
     Worth everything: "Claude (claude-sonnet-5-5) got the README, AGENTS.md and the diff. Its R1,
     eval on the shares field, was right: test_R1 failed before the fix. Its claim that the tests
     were flaky was unsupported: ten runs, ten passes." -->

<!-- Write your reflection below this line -->

---

## 11. AI evidence appendix

At least **three** complete exchanges.

### 11.1 Exchange 1

| | |
| --- | --- |
| Tool and date | |
| Exact model | |
| Prompt (summary) | |
| Output I used | |
| Problems I found in it | |
| Changes I made | |
| How I verified it | |

### 11.2 Exchange 2

| | |
| --- | --- |
| Tool and date | |
| Exact model | |
| Prompt (summary) | |
| Output I used | |
| Problems I found in it | |
| Changes I made | |
| How I verified it | |

### 11.3 Exchange 3

| | |
| --- | --- |
| Tool and date | |
| Exact model | |
| Prompt (summary) | |
| Output I used | |
| Problems I found in it | |
| Changes I made | |
| How I verified it | |

### 11.4 Checks I am keeping as FAIL or ERROR

Use the same IDs as `known_fails` in `submission.yml`. Write `none` if the run is clean.

| Check | Why it stays |
| --- | --- |
| | |
