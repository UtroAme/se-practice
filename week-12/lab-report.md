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
| Builder | Google Sheets (web), spreadsheet "week-12 Smart Campus low-code (Room A-101, fictional)" with sheets `Check` and `Bookings` |
| Plan (must be a free one: say so) | free personal Google account (no Workspace subscription, nothing bought) |
| Built-in AI used (`no`, or `yes` and for what) | no — the Gemini button in Sheets was not used; the formulas were written by the Task 3 assistant (Claude) and entered into the sheet in my signed-in browser |
| Export (what is in `lowcode/`) | `bookings.csv` (the Bookings sheet as CSV from the builder's gviz CSV output), `check-sheet.tsv` (layout + formulas as entered), `formulas-as-stored.txt` (formulas read back from the formula bar), `README.md` |

### 5.2 The configuration

| | |
| --- | --- |
| Start-time control | cell `Check!B2`, a time value typed as HH:MM (11:30) |
| Duration control | cell `Check!B3`, a number of minutes (no validation rule on the cell; the formula rejects anything that is not a whole number) |
| Room-status control | cell `Check!B4`, data-validation dropdown with the items `no` / `yes` |
| Current-time control | cell `Check!B5`, a time value, 09:00 for every test (the sheet does not use NOW()) |
| Bookings data (where B1 and B2 live) | separate sheet `Bookings`, rows 2-3: id, start, end, startMin, endMin, label. Requests are never written there: the check is formulas only, no form and no appended rows |
| Availability workflow (the rules, in order) | one nested IF in `Check!B11`: 1 not a number / not whole / <= 0 / end > 1440 → `invalid_time`; 2 startMin <= nowMin → `past_time`; 3 > 120 → `too_long`; 4 roomBlocked = yes → `room_blocked`; 5 COUNTIFS(startMin < booking.end, endMin > booking.start) > 0 → `overlap`; 6 `available`. `B10` = B11 = "available", `B12` builds the message |
| Expressions or scripts (paste each one) | B7 `=IFERROR(TO_PURE_NUMBER(ROUND(B2*1440));"")` · B8 `=IF(AND(ISNUMBER(B3);ISNUMBER(B7));B7+B3;"")` · B10 `=B11="available"` · B11 `=IF(OR(NOT(ISNUMBER(B3));B7="");"invalid_time";IF(OR(B3<>INT(B3);B3<=0;B7+B3>1440);"invalid_time";IF(B7<=ROUND(B5*1440);"past_time";IF(B3>120;"too_long";IF(LOWER(B4)="yes";"room_blocked";IF(COUNTIFS(Bookings!D2:D3;"<"&B8;Bookings!E2:E3;">"&B7)>0;"overlap";"available"))))))` · B12 `=IFERROR(IFS(B11="invalid_time";"Enter a duration from 1 to 120 minutes.";...;B11="overlap";"Overlaps the booking "&INDEX(FILTER(Bookings!F2:F3;Bookings!D2:D3<B8;Bookings!E2:E3>B7);1)&".";B11="available";"Room A-101 is available "&TEXT(B2;"hh:mm")&"-"&TEXT(B8/1440;"hh:mm")&".");"Check the inputs.")` · Bookings D/E `=TO_PURE_NUMBER(ROUND(B2*1440))`, F `=TEXT(B2;"hh:mm")&"-"&TEXT(C2;"hh:mm")`. Full text in `lowcode/check-sheet.tsv` |

### 5.3 What the builder cannot implement

One row per requirement it could not meet, and what you did instead. If it met them all, one row:
`none`, and how you know.

| Requirement | What I did instead |
| --- | --- |
| Field names spelled exactly (`durationMinutes`, `isAvailable` …) as names of controls | A sheet has cell addresses, not named controls; I put the exact field name in column A next to each cell. Named ranges were possible but not needed for the tests. |
| Separate validation, rules and display parts (deck slide 25) | Not possible as separate files: validation, rules and the message are three formula cells (B11 rules incl. validation, B12 message) on one sheet. I kept the bookings on their own sheet so the data is apart from the logic. |
| Reject a non-number in the duration control at input time | Data validation on B3 would only warn or reject typing, the formula is the real check; I left B3 without a rule and let B11 return `invalid_time` (tested with abc, -5, 1,5 and the `<img …>` string). |
| A message showing 24:00 for a booking that ends at midnight | TEXT(1440/1440;"hh:mm") prints 00:00, so 23:00 + 60 min reads "23:00-00:00". The decision (`available`) is right; the wording defect stays open (counted in §7.2). |
| Unit tests / automated test run | Sheets has no test runner on the free plan; T1-T8 were run by pasting the inputs into B2:B5 and reading the outputs, with a screenshot of each case. |

### 5.4 Incomplete, mocked or simulated

<!-- Name every part of the low-code build that is not real. "None" only if true. Write below this line -->
Nothing in the decision is mocked: every output in the screenshots is computed by the sheet's formulas from the four input cells. What is *not real* in the wider sense: the room and the bookings are fictional fixed data (B1, B2), the "current time" is a typed 09:00, not the clock, and no booking is ever created or stored — the sheet only answers Available/Unavailable. The test runs were driven by pasting values into the input cells, not by an automated test suite.

---

## 6. Task 5 — the identical tests

**Input** and **Expected** come from README §3.5, copied **before** either build. **Verdict:**
`PASS`, `FAIL`, `SIMULATED` or `NOT RUN`.

| ID | Input | Expected | Code-based observed | Code verdict | Low-code observed | Low-code verdict |
| --- | --- | --- | --- | --- | --- | --- |
| T1 | 11:30, 60 min, now 09:00, blocked no | Available · `available` | Available · `available` · isAvailable true · "Room A-101 is available 11:30-12:30." | PASS | Available · `available` · isAvailable TRUE · "Room A-101 is available 11:30-12:30." (lowcode-t1-available.png) | PASS |
| T2 | 10:30, 60 min, now 09:00, blocked no | Unavailable · `overlap` | Unavailable · `overlap` · "Overlaps the booking 10:00-11:00." | PASS | Unavailable · `overlap` · FALSE · "Overlaps the booking 10:00-11:00." (lowcode-t2-overlap.png) | PASS |
| T3 | 11:30, 60 min, blocked = yes | Unavailable · `room_blocked` | Unavailable · `room_blocked` · "Room A-101 is blocked." | PASS | Unavailable · `room_blocked` · FALSE · "Room A-101 is blocked." (lowcode-t3-room-blocked.png) | PASS |
| T4 | 11:30, 0 min | validation error · `invalid_time` | Unavailable · `invalid_time` · "Enter a duration from 1 to 120 minutes." | PASS | Unavailable · `invalid_time` · FALSE · "Enter a duration from 1 to 120 minutes." (lowcode-t4-invalid-time.png) | PASS |
| T5 | 11:30, 121 min | validation error · `too_long` | Unavailable · `too_long` · "A booking can last at most 120 minutes." | PASS | Unavailable · `too_long` · FALSE · "A booking can last at most 120 minutes." (lowcode-t5-too-long.png) | PASS |
| T6 | 08:00, 30 min | validation error · `past_time` | Unavailable · `past_time` · "Choose a start time later than now." | PASS | Unavailable · `past_time` · FALSE · "Choose a start time later than now." (lowcode-t6-past-time.png) | PASS |
| T7 | 13:00, 60 min (ends when B2 starts) | Available · `available` | Available · `available` · "Room A-101 is available 13:00-14:00." | PASS | Available · `available` · TRUE · "Room A-101 is available 13:00-14:00." (lowcode-t7-adjacent.png) | PASS |
| T8 | run T1–T7, then look at the bookings | still exactly B1 and B2 · `unchanged` | `unchanged`: the bookings list after T1-T7 is still "B1 10:00–11:00; B2 14:00–15:00" (before == after: True); vitest T8 also checks the frozen array | PASS | `unchanged`: the Bookings sheet after T1-T7 still holds exactly B1 10:00-11:00 and B2 14:00-15:00, no new rows (lowcode-t8-bookings.jpg) | PASS |

---

## 7. Task 6 — the engineering effort

### 7.1 Minutes per phase

Whole minutes, timed as you went.

| Phase | Code-based | Low-code |
| --- | --- | --- |
| Setup | 1 | 6 |
| Implementation | 1 | 2 |
| Debugging | 1 | 1 |
| Testing | 1 | 2 |

Timed from timestamps logged while working (`date` in the shell, and the browser tool's timestamps),
rounded to whole minutes, at least 1. These are the wall-clock minutes of the assistant session doing
the work, not of a person typing. Low-code setup includes ~5 minutes waiting for me to sign in to
Google in the browser; low-code debugging was the cell typing that did not register (fixed by pasting
whole blocks); code debugging was the checkbox CSS and moving the draft out of `booking.ts`.

### 7.2 Results

| | Code-based | Low-code |
| --- | --- | --- |
| Acceptance tests passed (`N/8`, as in §6) | 8/8 | 8/8 |
| Unresolved defects (a number) | 1 | 1 |

Code: `npm audit` reports 5 advisories (2 moderate, 1 high, 2 critical) in dev dependencies vite/esbuild and vitest/tinypool, not upgraded (vite 8 is a breaking change). Low-code: the message for a booking that ends at 24:00 reads "23:00-00:00" (`evidence/lowcode-defect-end-2400.png`); the decision itself is correct.

### 7.3 Review, export and version control

| | Code-based | Low-code |
| --- | --- | --- |
| How a change is reviewed | a git diff in a pull request (`week-12 → main`), line by line, plus `npx vitest run` on the branch | no diff view of formulas: File → Version history shows who edited which cells and lets me restore a version, but a reviewer has to open each cell to read the formula |
| How it is exported | it is already plain files (`app/src/*.ts`, `package.json`); `npm run build` gives a static site that runs anywhere | File → Download (xlsx, ods, csv per sheet, pdf); CSV loses the formulas, xlsx keeps them; I exported the data as CSV and copied the formulas into `lowcode/` |
| How it is version-controlled | git: every change is a commit with a message (baseline, contract, code build), branchable and revertible | Google's own version history inside Drive, not git; the `lowcode/` files in the repo are a snapshot I have to refresh by hand after every change |

### 7.4 Measured or impression

**Kind:** `measured` or `impression`. At least one of each.

| Statement | Kind |
| --- | --- |
| Both builds passed T1-T8: code 8/8, low-code 8/8 (§6). | measured |
| Setup took 6 minutes for the low-code build against 1 for the code build; most of the 6 was signing in to Google. | measured |
| The low-code build had 1 unresolved defect (24:00 shown as 00:00) that the code build does not have, because its `fmt()` prints 24:00. | measured |
| The spreadsheet is easier to show to a non-programmer: every input and output is a visible cell. | impression |
| The nested IF in one cell will be harder to change safely than `availability.ts`, because there is no diff and no unit test around it. | impression |

---

## 8. Task 7 — the security review

**Result:** `ok`, `issue` or `n/a` (with the reason in the evidence).

| Area | What I inspected or tried | Code-based | Low-code | Evidence |
| --- | --- | --- | --- | --- |
| Input validation and output handling | Typed duration `abc`, `-5`, `1.5`/`1,5` and `<img src=x onerror=alert(1)>` into both builds; searched `app/src` for `innerHTML` / `dangerouslySetInnerHTML` | ok | ok | Code: all four give `invalid_time` and the plain message, React renders text nodes, `grep` finds no innerHTML, no dialog fired (`ui_tests` run, availability.test.ts hostile cases). Sheet: same `invalid_time`; the `<img …>` string is shown as cell text, Sheets never renders cell text as HTML (lowcode-dast-*.png) |
| Permissions and public sharing | Code: who can change the repo and the page; Sheet: the Share dialog | ok | ok | Code: the app has no login and no write path; the repo is mine, changes go through a PR. Sheet: "Restricted — only people with access can open", one user (owner); not "anyone with the link" (lowcode-sharing-restricted.png, cropped so my e-mail is not in the repo) |
| Secrets | Searched `app/` and `lowcode/` for keys/tokens (the checker's A2 pattern + `grep -riE for key, token, secret`); looked at every screenshot | ok | ok | No API key, token or `.env` anywhere; the Explain feature uses the mock adapter only. The sheet has no Apps Script and no connector, so nothing client-side holds a secret; screenshots show only fictional data |
| Connector access | Code: what the page fetches; Sheet: every formula in both sheets (§5.2) for IMPORT* functions, and what was added to the file since it was created empty | n/a | ok | Code n/a: the page connects to no data source at all (fixed `BOOKINGS` const, no fetch). Sheet ok: the file was created empty for this lab and only the formulas of §5.2 were added; none is IMPORTRANGE/IMPORTDATA/IMPORTXML, no Apps Script or data connector was attached; it reads only its own Bookings sheet, with my rights as owner |
| Dependency and platform updates (SCA) | `npm audit` in `week-12/app`; for Sheets: who patches the platform | issue | n/a | Code issue: 5 advisories (2 moderate, 1 high, 2 critical) in dev-only packages vite ≤6.4.3/esbuild, vitest/@vitest/mocker/tinypool; they affect the dev server and test runner, not the built page; left open (vite 8 is breaking). Sheet n/a: no dependencies I can audit; Google patches the platform, I can neither see nor control its versions |
| Safe manual runtime checks (DAST) | The hostile inputs above, typed into my own running builds only: localhost:5173 and my own private sheet | ok | ok | Code: `ui_tests` output — abc, -5, `<img …>` → `invalid_time`, `img_in_panel=0`, `dialogs fired: []`. Sheet: same three → `invalid_time`, no script ran (lowcode-dast-abc/minus5/xss.png). No scan of Google's or anyone else's servers |

**Only my own builds and my own account were tested:** yes

---

## 9. Comparison and recommendation

### 9.1 The comparison matrix

Evidence, not opinions. *Functional tests* is `N/8`, as in §6. *Build and repair time* is
implementation + debugging from §7.1, in minutes.

| Criterion | Code-based | Low-code | Evidence |
| --- | --- | --- | --- |
| Functional tests | 8/8 | 8/8 | §6: every case observed on the running page / the sheet, screenshots `code-*.png`, `lowcode-t1…t8` |
| Build and repair time | 2 min | 3 min | §7.1 implementation + debugging: code 1 + 1, low-code 2 + 1 (assistant wall-clock minutes) |
| Customization | full: any layout, the result panel, 24:00 shown correctly, phone layout tested at 390 px | limited to cells, formats and dropdowns; the 24:00 message defect comes from TEXT() and has no clean fix inside one cell | `code-narrow.png`; `lowcode-defect-end-2400.png`; §5.3 |
| Security controls | text-only rendering, input validation in `validation.ts`; open SCA issue in dev deps | private sharing (Restricted), no connectors, no scripts; platform patching is Google's and not auditable | §8 rows 1-6, `npm audit` output, `lowcode-sharing-restricted.png` |
| Versioning / portability | git history and PR diff; plain TypeScript runs anywhere Node runs | Drive version history only; xlsx/csv download, the formulas use Sheets-only functions (FILTER, TO_PURE_NUMBER, IFS) and a Russian-locale display | §7.3; `lowcode/formulas-as-stored.txt` |
| Ongoing cost | 0 money; hosting a static page is free; cost is developer time to keep deps updated (5 advisories now) | 0 money on a free personal account; cost is that every change is manual and re-testing is manual (no test runner) | §5.1 free plan; §7.2 defects; §8 SCA row |

### 9.2 The comparison prompt and the answer

What you sent, exactly (the deck's prompt, then what you attached or pasted):

```text
Compare these code-based and low-code implementations against the same requirements and test evidence. Assess correctness, maintainability, portability, cost, and security. Identify unsupported assumptions. For each risk, provide the observable evidence needed to verify it. Do not treat a platform as secure merely because it is low-code.

Attached (pasted below the prompt in the same message): lab-report.md §3 (user story, SC1-SC6 for both builds, inputs and outputs), §6 (the T1-T8 table with both observed columns), §7 (minutes per phase, 8/8 and 8/8, 1 and 1 unresolved defects, review/export/versioning table, measured vs impression), and §8 (the six security rows).
```

The answer, unedited:

```text
Assistant: Claude Opus 5.5, a fresh message in the same assistant session (not the Sheets Gemini). Answer as received:

Correctness. Both builds report 8/8 on T1-T8 with reason codes, so on the shared cases they are equivalent. The evidence differs in strength: the code build has 27 automated tests, including rule order (invalid_time before past_time, room_blocked before overlap) and edges such as start = now and an end exactly at 24:00, while the low-code build was checked only on the eight cases plus three hostile inputs. Rule order in the sheet is therefore verified only where T1-T8 happen to exercise it. The low-code build also has a known wording defect at 24:00. Risk: an untested combination (e.g. blocked room and overlap together) behaves differently in the sheet. Evidence needed: run start 10:30, 60, blocked = yes on both builds and confirm room_blocked on both.

Maintainability. The code build separates validation, rules and display into three files and keeps booking.ts unchanged; a change is reviewed as a diff. The sheet puts all six rules in one nested IF in one cell, with no diff and no test runner, so a future edit can silently break T7 (adjacent) by changing < to <=. Evidence needed: change a rule in each build and observe whether anything fails automatically (vitest does; the sheet will not).

Portability. The TypeScript build runs anywhere with Node and builds to a static page. The sheet depends on Google-specific functions (FILTER, IFS, TO_PURE_NUMBER) and on the locale: with a Russian locale the separator is ";" and the stored names are Russian. Evidence needed: download the file as .xlsx, open it in LibreOffice or Excel, and rerun T1-T8.

Cost. Both are free in money. The minutes in §7 are small for both and come from an assistant, not from a human; they do not support a general claim that either approach is faster, and the 6-minute low-code setup is mostly sign-in. Unsupported assumption: that these minutes predict effort for a larger feature. Evidence needed: time a second change (for example adding a third booking) on both builds.

Security. The sheet is not secure because it is low-code; it is acceptable here because sharing is Restricted, it has no scripts or connectors, and it holds only fictional data. Those are settings that can change with one click. Risk: the sheet is later shared as "anyone with the link" and the bookings become editable, which would break T8. Evidence needed: the Share dialog showing Restricted at submission time, and Version history showing no edits to Bookings after the tests. On the code side, output handling is safe (text nodes, no innerHTML), but npm audit shows critical advisories in dev dependencies; the claim that they do not affect the built page is plausible but needs evidence: run npm run build and npm audit --omit=dev, and confirm the production bundle contains none of the flagged packages. Unsupported assumptions in the report: that Google patches the platform promptly (no evidence available to you), and that no one else can see the sheet (true only while the sharing setting stays Restricted).

Overall: equal on the eight cases; the code build is stronger on maintainability, portability and testability; the low-code build is quicker to show and inspect for a non-programmer but its correctness rests on fewer tests.
```

### 9.3 Its claims, checked

**Label:** `confirmed`, `plausible` or `unsupported`.

| Claim (from the answer) | What I checked | Label |
| --- | --- | --- |
| A combination outside T1-T8 (start 10:30, 60, blocked = yes) could behave differently in the sheet; both should return `room_blocked`. | Ran it on the sheet: FALSE · `room_blocked` · "Room A-101 is blocked." (`evidence/lowcode-claim-blocked-and-overlap.png`). Code: the vitest case "room_blocked before overlap" passes. Same result on both, so the feared risk did not happen. | confirmed |
| Changing `<` to `<=` in the overlap rule silently breaks T7; vitest catches it, the sheet would not. | Mutated `booking.ts` to `start <= b.end && end >= b.start` and ran `npx vitest run`: 9 failed / 52 passed, including "T7 adjacent 13:00 60" and the old touching-booking tests; restored the file (`git diff f7a7386 -- app/src/booking.ts` empty). The sheet has no test runner, so the same edit in B11 would only show if someone re-ran T7. | confirmed |
| The npm audit advisories do not affect the built page (dev dependencies only). | `npm audit --omit=dev` → "found 0 vulnerabilities": react and react-dom are clean; all 5 advisories are in vite/esbuild/vitest/tinypool. I did not inspect the built bundle itself. | confirmed |
| The xlsx download may not run in Excel/LibreOffice because of FILTER, IFS and TO_PURE_NUMBER. | Not tested: I did not download the file or open it in another program. FILTER/IFS exist in newer Excel, TO_PURE_NUMBER is Sheets-only, so it is likely but not shown. | plausible |
| The 6-minute low-code setup is mostly sign-in, so the minutes do not show that low-code is slower. | My time log: the sheet page opened at 03:38, I signed in at 03:43, the empty sheet existed at 03:44; about 5 of the 6 minutes were the login. | confirmed |

### 9.4 My recommendation

**Recommended:** code-based

<!-- At least 40 words, citing your own numbers from §6, §7 and §8. Write below this line -->
For this feature I recommend the code-based build. Both builds passed T1-T8 (8/8 and 8/8), so correctness on the shared cases does not decide it. The code build has 61 automated tests that caught a `<=` mutation in 9 tests, including T7, while the sheet has no test runner and every re-test is manual. The sheet has an open defect (24:00 shown as 00:00) that the code build does not, its six rules live in one nested IF with no diff, and its versioning is Drive history instead of git (§7.3). Build and repair time was 2 against 3 minutes, and low-code setup was 6 against 1, mostly sign-in, so speed does not favour low-code here. Security is comparable (§8: sheet Restricted with no connectors; code renders text only), but the code build has one open SCA issue: 5 advisories in dev dependencies, 0 in production. That needs a vite/vitest upgrade, which I list as the next step.

### 9.5 Checks I am keeping as FAIL or ERROR

Use the same IDs as `known_fails` in `submission.yml`. Write `none` if the run is clean.

| Check | Why it stays |
| --- | --- |
| none | The last run at the commit in `submission.yml` is clean (18/18) on a fresh checkout. A run inside my working copy also shows A2 FAIL only because of the local, git-ignored `app/node_modules/` from `npm ci`; it is not committed. |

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
The code assistant efficiently generated the required code, but its initial implementation incorrectly appended the checkAvailability function to booking.ts, violating the "DO NOT EDIT" file header. I rejected this draft, extracted the logic into a separate availability.ts module, and verified that booking.ts remained byte-identical to the baseline. While both builds successfully passed T1–T8 (8/8), the low-code implementation introduced a visible formatting defect where 24:00 was displayed as 00:00 due to TEXT() limitations. I manually verified the assistant's edge case warning by testing a combination of an overlap and a blocked room (start 10:30, duration 60, blocked) on the sheet, and the code build's unit test for the same rule order passed; both returned room_blocked, showing that the rule order remained consistent across both environments despite the sheet lacking automated testing.

