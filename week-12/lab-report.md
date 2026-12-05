# Week 12 — Lab report

**Name:** Tomiris Zhazykbayeva
**Group:** CSCI-2208
**Date:** 2026-12-06

Fill in every section. **Do not delete, rename or renumber the headings.** The checker and the
grader find your answers by them. You can add rows to any table, but never remove its header.

---

## 1. Setup

| | |
| --- | --- |
| Starting point (`week-11`, `week-10`, `week-08` or `new`) | week-11 |
| Baseline commit — Part 1, step 5 | f7a7386 |
| Code-based stack (language, framework, test runner) | TypeScript, React 18 + Vite 5, Vitest 3 |
| Low-code builder | Google Sheets (formulas + data validation controls) |
| Assistant (tool) | Claude (claude.ai agent with a shell, Claude Code harness) |
| Its exact model (with its version, or `not displayed`) | Claude Opus 5.5 (claude-opus-5-5) |
| Where the code build ran (Bolt.new / my computer / Codespace) | Linux workspace of the assistant session (Node 22, `npx vite`), a clone of my repo |

---

## 2. Task 1 — the baseline

### 2.1 The frozen version

| | |
| --- | --- |
| Current version (commit hash) | f7a7386 (`week-12: baseline frozen`), app copied unchanged from week-11 c6c9b19 |
| The availability function (file and name) | `app/src/booking.ts`: `availabilityReason()` returns the reason code, `canBook()` returns `availabilityReason(...) === 'available'` |
| The booking data the page holds now | Room A-101: one booking 10:00-11:00 (B1); Room B-204: no bookings; current time field 09:00; room blocked = no |
| The behaviour I expect, in one sentence | For a start and an **end** time the page shows Available or Unavailable with a reason label (Overlap, Past time, ...) and never changes the bookings list; there is no B2 and no duration field yet. |

### 2.2 The existing checks

The command you ran and its **real** output, before any change. A project with no checks yet: write
`none:` and why, in the block.

```text
$ cd week-12/app && npx vitest run
RUN  v3.2.4 /home/claude/se-practice/week-12/app

 ✓ src/explain.test.ts (15 tests) 24ms
 ✓ src/booking.test.ts (19 tests) 4ms

 Test Files  2 passed (2)
      Tests  34 passed (34)
   Start at  03:34:40
   Duration  394ms (transform 56ms, setup 0ms, collect 77ms, tests 28ms, environment 0ms, prepare 88ms)
```

### 2.3 The baseline screenshot

<!-- What evidence/baseline.png shows. Write below this line -->
The Week 11 page before any change: Room A-101 selected, current time 09:00, start 11:00, end 12:00, "Check availability" pressed and the result "Available". The existing bookings list shows only 10:00–11:00 (B1). Inputs are start + end, not a duration, and the reason code is shown as a label only when the slot is unavailable.

---

## 3. Task 2 — the common contract, before any build

### 3.1 The user story

<!-- One story both builds share: As a ..., I want ..., so that ... -->
As a student, I want to enter a future start time and a duration for Room A-101 and see Available or Unavailable with a clear reason, so that I know whether I can book the room without changing anybody's existing booking.

### 3.2 SC1–SC6, for both builds

How each build will **show** the criterion: the field, the message, the rule.

| ID | Criterion (the deck's) | Code-based build | Low-code build |
| --- | --- | --- | --- |
| SC1 | Start time must be in the future. | `now` time input (09:00) and `start` time input; rule 2 in `booking.ts` returns `past_time` when start <= now; message "Choose a start time later than now." | `now` cell and `start` cell on the Check sheet; the formula returns `past_time` when start <= now; message cell "Choose a start time later than now." |
| SC2 | Duration must be greater than zero and at most 120 minutes. | `durationMinutes` number input; `validation.ts` returns `invalid_time` for empty, non-whole, <= 0 or end after 24:00; rule 3 returns `too_long` above 120 | `durationMinutes` cell with number data validation; the formula returns `invalid_time` for non-whole, <= 0 or end after 24:00 and `too_long` above 120 |
| SC3 | Overlapping bookings are unavailable. | rule 5 loops over B1 and B2: `start < b.end && end > b.start` returns `overlap`; message names the booking ("Overlaps the booking 10:00-11:00.") | COUNTIFS over the Bookings sheet with start < end and end > start returns `overlap`; message names the first overlapping booking |
| SC4 | Blocked room is unavailable. | `roomBlocked` checkbox (yes/no); rule 4 returns `room_blocked`, message "Room A-101 is blocked." | `roomBlocked` cell with a yes/no dropdown; the formula returns `room_blocked`, message "Room A-101 is blocked." |
| SC5 | Display a clear decision without changing existing bookings. | result panel shows Available/Unavailable, `isAvailable`, `reasonCode` and the message; the bookings list B1, B2 is a `const` array that a check only reads | output cells `isAvailable`, `reasonCode`, `message` are formulas; B1, B2 live on a separate Bookings sheet that the formulas only read (no form, no appended rows) |
| SC6 | Invalid input receives understandable feedback. | invalid input (empty, `abc`, `-5`, 0, end after 24:00) gives `invalid_time` and "Enter a duration from 1 to 120 minutes." as plain text, never an exception | invalid duration gives `invalid_time` and the same sentence in the message cell; data validation also warns on non-numbers |

### 3.3 Inputs and outputs

| Field | Type and allowed values | Code-based control or value | Low-code control or value |
| --- | --- | --- | --- |
| `start` | time `HH:MM`, the same day | `<input type="time">` labelled Start (11:30 default) | cell `Check!B2`, time format HH:MM |
| `durationMinutes` | whole number of minutes (valid: 1-120) | `<input type="number" step="1">` labelled Duration (minutes) | cell `Check!B3`, number |
| `roomBlocked` | yes / no | checkbox "Room blocked" (unchecked = no) | cell `Check!B4`, dropdown yes / no (data validation) |
| `now` | time `HH:MM` (09:00 in the tests) | `<input type="time">` labelled Current time, default 09:00 | cell `Check!B5`, time 09:00 |
| `bookings` | fixed list B1 10:00-11:00, B2 14:00-15:00, never changed | `const BOOKINGS` in `booking.ts`, listed read-only under the form | sheet `Bookings` rows 2-3 (id, start, end), read by formulas only |
| `isAvailable` | true / false | shown as `isAvailable: true/false` in the result panel | cell `Check!B8`, formula, TRUE/FALSE |
| `reasonCode` | one of the six codes of README 3.3 | shown as `reasonCode: <code>` in the result panel | cell `Check!B9`, formula returning the code text |
| `message` | a sentence for the student | plain-text paragraph in the result panel (React text node, no innerHTML) | cell `Check!B10`, formula building the sentence |

---

## 4. Task 3 — the code-based build

### 4.1 Three parts

| Part | File in `app/` (and function) | What it does |
| --- | --- | --- |
| Validation | `src/validation.ts` — `validateRequest()` (with `toMinutes()`, `fmt()`) | Rule 1: turns the raw start, duration text and current time into minutes; returns `invalid_time` and a message for a non-HH:MM time, a duration that is not a whole number, 0 or less, or an end after 24:00. No booking rules. |
| Availability calculation | `src/availability.ts` — `checkAvailability()`, `BOOKINGS`; reuses `src/booking.ts` — `availabilityReason()` unchanged | Holds the frozen B1/B2 data, runs validation and then rules 2-6 in the order of README 3.3 (past_time, too_long, room_blocked, overlap, available), and returns `{ isAvailable, reasonCode, message }`. Pure functions, no DOM. |
| UI display | `src/App.tsx` — `App()`, styles in `src/index.css` | The form (current time, start, duration, room blocked), the result panel with Available/Unavailable, the message, `isAvailable` and `reasonCode` as React text nodes, and the read-only bookings list. |

### 4.2 How to run it

```text
cd week-12/app
npm ci
npm run dev          # opens http://localhost:5173
npx vitest run       # 3 files, 61 tests (19 old canBook, 15 old explain, 27 new contract)
npx tsc --noEmit     # type check
```

### 4.3 The implementation prompt and the answer

What you sent, exactly (the deck's prompt with `[environment]` replaced, and the contract if you sent
it):

```text
Contract given first: the whole of week-12/README.md section 3 (3.1 fixed data, 3.2 inputs and outputs, 3.3 rules and the six reason codes, 3.4 SC1-SC6, 3.5 T1-T8), pasted as context.

Then the deck's prompt:
Act as a software engineering assistant. Implement the Smart Campus availability contract in my Smart Campus project in week-12/app (React 18 + TypeScript, Vite, Vitest). Keep all six acceptance criteria unchanged. Use fictional data only. Separate deterministic booking rules from presentation. Explain limitations and provide tests. Do not invent successful test results.
```

The assistant's answer, pasted unedited (its description of each changed file is enough if the code
is long):

```text
Summary of the assistant's answer (Claude Opus 5.5), per changed file:

- src/validation.ts (new): validateRequest(raw) implements rule 1 only. A start or current time that is not HH:MM, a duration that is not a whole number (abc, 1.5, 1e2, empty), 0 or less, or an end after 24:00 returns { ok: false, reasonCode: 'invalid_time', message }. Otherwise it returns start, end = start + duration, now in minutes.
- src/availability.ts (new): BOOKINGS = frozen B1 10:00-11:00 and B2 14:00-15:00. checkAvailability() calls validateRequest, then the existing availabilityReason() from booking.ts for rules 2-6 in the README order, and builds the message ("Overlaps the booking 10:00-11:00.", "Room A-101 is available 11:30-12:30." ...). It copies the bookings before reading them, so a check never changes them.
- src/booking.ts: not changed. Its header says DO NOT EDIT, and availabilityReason already has the six codes in the right order with the overlap rule start < b.end && end > b.start, so the new code reuses it instead of copying the rules.
- src/App.tsx: replaces the start/end inputs with start + duration, removes Room B-204 (the contract has one room), shows Available/Unavailable, the message, isAvailable and reasonCode as text nodes. The Week 11 Explain button is kept and now gets the end computed from the duration.
- src/index.css: styles for the result panel; at <= 480 px inputs and buttons take the full width.
- src/availability.test.ts (new): T1-T8, rule-order tests (invalid_time before past_time, past_time before too_long, too_long before room_blocked, room_blocked before overlap), edges (start = now, 120 min, end exactly 24:00, start at 11:00 right after B1) and hostile durations (abc, -5, 1.5, <img src=x onerror=alert(1)> ...).

Test results, from the real run: npx vitest run -> 3 files, 61 passed (19 + 15 old, 27 new). npx tsc --noEmit -> no errors.

Limitations: the date is implicit (same day only); times are minutes in the browser, no time zone; the bookings are a constant, there is no storage and no booking is ever created; the Explain feature still uses the mock adapter of Week 11; npm audit reports advisories in dev dependencies (vite/esbuild, vitest/tinypool) that I did not upgrade, because vite 8 is a breaking change.
```

### 4.4 Every changed file, decided

**Decision:** `accept`, `modify` or `reject`.

| File | What the assistant changed | Decision | Why |
| --- | --- | --- | --- |
| `app/src/validation.ts` (new) | rule 1 as a separate validation module | accept | Matches rule 1 of README 3.3 exactly; checked by T4 and the hostile-input tests (abc, -5, 1.5 give `invalid_time`). |
| `app/src/availability.ts` (new) | B1 + B2, `checkAvailability()`, messages | accept | Reuses the unchanged `availabilityReason()`, keeps the README order; T1-T8 pass on the page. B2 added as the README asks. |
| `app/src/booking.ts` | first draft appended `checkAvailability` to this file | reject | The file header says DO NOT EDIT; the code was moved to `availability.ts`, `booking.ts` stays byte-identical to the baseline (`git diff f7a7386 -- app/src/booking.ts` is empty). |
| `app/src/App.tsx` | start + duration form, result panel, one room | accept | Shows `isAvailable`, `reasonCode` and the message as text (no innerHTML); Room B-204 removed because the contract has one room. |
| `app/src/index.css` | result panel styles, narrow layout | modify | The first version gave the checkbox `min-width: 8rem`, so "Room blocked" floated away from its box; changed the selector to `input:not([type="checkbox"])`. |
| `app/src/availability.test.ts` (new) | 27 tests: T1-T8, rule order, edges, hostile inputs | accept | Expected values copied from README 3.5, not from the code's output; all pass in the real run. |

### 4.5 Desktop and narrow screens

<!-- What evidence/code-desktop.png and evidence/code-narrow.png show, and anything you changed so the
     page works at phone width. Write below this line -->
`code-desktop.png` (1280 px) shows T1 checked: current time 09:00, start 11:30, duration 60, result panel "Available", "Room A-101 is available 11:30-12:30.", `isAvailable true`, `reasonCode available`, and the bookings B1 10:00–11:00 and B2 14:00–15:00. `code-narrow.png` is the same page at 390 px (phone width): the inputs stack in one column at full width, the buttons are full width and nothing is cut off. For phone width I added a `max-width: 480px` rule and fixed the checkbox that the first CSS version stretched.

---

## 5. Task 4 — the low-code build

### 5.1 The builder

| | |
| --- | --- |
| Builder | |
| Plan (must be a free one: say so) | |
| Built-in AI used (`no`, or `yes` and for what) | |
| Export (what is in `lowcode/`) | |

### 5.2 The configuration

| | |
| --- | --- |
| Start-time control | |
| Duration control | |
| Room-status control | |
| Current-time control | |
| Bookings data (where B1 and B2 live) | |
| Availability workflow (the rules, in order) | |
| Expressions or scripts (paste each one) | |

### 5.3 What the builder cannot implement

One row per requirement it could not meet, and what you did instead. If it met them all, one row:
`none`, and how you know.

| Requirement | What I did instead |
| --- | --- |
| | |

### 5.4 Incomplete, mocked or simulated

<!-- Name every part of the low-code build that is not real. "None" only if true. Write below this line -->

---

## 6. Task 5 — the identical tests

**Input** and **Expected** come from README §3.5, copied **before** either build. **Verdict:**
`PASS`, `FAIL`, `SIMULATED` or `NOT RUN`.

| ID | Input | Expected | Code-based observed | Code verdict | Low-code observed | Low-code verdict |
| --- | --- | --- | --- | --- | --- | --- |
| T1 | 11:30, 60 min, now 09:00, blocked no | Available · `available` | | | | |
| T2 | 10:30, 60 min, now 09:00, blocked no | Unavailable · `overlap` | | | | |
| T3 | 11:30, 60 min, blocked = yes | Unavailable · `room_blocked` | | | | |
| T4 | 11:30, 0 min | validation error · `invalid_time` | | | | |
| T5 | 11:30, 121 min | validation error · `too_long` | | | | |
| T6 | 08:00, 30 min | validation error · `past_time` | | | | |
| T7 | 13:00, 60 min (ends when B2 starts) | Available · `available` | | | | |
| T8 | run T1–T7, then look at the bookings | still exactly B1 and B2 · `unchanged` | | | | |

---

## 7. Task 6 — the engineering effort

### 7.1 Minutes per phase

Whole minutes, timed as you went.

| Phase | Code-based | Low-code |
| --- | --- | --- |
| Setup | | |
| Implementation | | |
| Debugging | | |
| Testing | | |

### 7.2 Results

| | Code-based | Low-code |
| --- | --- | --- |
| Acceptance tests passed (`N/8`, as in §6) | | |
| Unresolved defects (a number) | | |

### 7.3 Review, export and version control

| | Code-based | Low-code |
| --- | --- | --- |
| How a change is reviewed | | |
| How it is exported | | |
| How it is version-controlled | | |

### 7.4 Measured or impression

**Kind:** `measured` or `impression`. At least one of each.

| Statement | Kind |
| --- | --- |
| | |
| | |

---

## 8. Task 7 — the security review

**Result:** `ok`, `issue` or `n/a` (with the reason in the evidence).

| Area | What I inspected or tried | Code-based | Low-code | Evidence |
| --- | --- | --- | --- | --- |
| Input validation and output handling | | | | |
| Permissions and public sharing | | | | |
| Secrets | | | | |
| Connector access | | | | |
| Dependency and platform updates (SCA) | | | | |
| Safe manual runtime checks (DAST) | | | | |

**Only my own builds and my own account were tested:** yes / no

---

## 9. Comparison and recommendation

### 9.1 The comparison matrix

Evidence, not opinions. *Functional tests* is `N/8`, as in §6. *Build and repair time* is
implementation + debugging from §7.1, in minutes.

| Criterion | Code-based | Low-code | Evidence |
| --- | --- | --- | --- |
| Functional tests | | | |
| Build and repair time | | | |
| Customization | | | |
| Security controls | | | |
| Versioning / portability | | | |
| Ongoing cost | | | |

### 9.2 The comparison prompt and the answer

What you sent, exactly (the deck's prompt, then what you attached or pasted):

```text
(paste here)
```

The answer, unedited:

```text
(paste here)
```

### 9.3 Its claims, checked

**Label:** `confirmed`, `plausible` or `unsupported`.

| Claim (from the answer) | What I checked | Label |
| --- | --- | --- |
| | | |
| | | |
| | | |

### 9.4 My recommendation

**Recommended:** code-based / low-code

<!-- At least 40 words, citing your own numbers from §6, §7 and §8. Write below this line -->

### 9.5 Checks I am keeping as FAIL or ERROR

Use the same IDs as `known_fails` in `submission.yml`. Write `none` if the run is clean.

| Check | Why it stays |
| --- | --- |
| | |

---

## 10. Reflection

<!-- 80-150 words, in your own words, without the assistant: what the AI produced, what it got
     wrong, and what you verified yourself. Name at least one test case (T1...).
     Worthless: "Low-code was easier but code is more flexible. AI helped a lot."
     Worth everything: "The builder's AI wrote the overlap rule with <=, so T7 (13:00, 60 min) came
     back Unavailable; I fixed the expression to <. The comparison answer said the builder 'encrypts
     all data', which I marked unsupported: nothing on the free plan's settings page says so. Setup
     took 34 minutes against 6." -->

<!-- Write your reflection below this line -->
