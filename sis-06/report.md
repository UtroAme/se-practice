# SIS #06 — Report

**Name:** Tomiris Zhazykbayeva
**Group:** CSCI-2208
**Date:** 2026-12-07

Fill in every section. **Do not delete, rename or renumber the headings.** The checker and the
grader find your answers by them. You can add rows to any table, but never remove its header.

---

## 1. Setup

| | |
| --- | --- |
| Application (name, and what it does in one line) | ClubSeat — a small page where students reserve seats for one evening event of a (fictional) student club |
| The feature (one line) | Reserve 1 to 4 seats for the event under a name, rejecting invalid input, duplicate names and requests larger than the seats left (capacity 20) |
| Starting version (`new`, or the commit hash of the unchanged starting version) | new |
| Code-based stack (language, framework) | JavaScript (ES modules), plain HTML/CSS, no framework, no dependencies; Node.js only for the test-case runner |
| Low-code platform and plan | LibreOffice Calc spreadsheet with formulas (free, open-source; no account or plan needed); the same workbook is exported as .xlsx for Google Sheets / Excel |
| Assistant (tool) | Claude (claude.ai, agent session with a Linux sandbox) |
| Exact model (with its version, or `not displayed`) | Claude Opus 5.5 |
| Environment (OS, browser, editor, runtime versions) | Built and tested in the assistant's Linux sandbox: Node.js v22.23.5, Python 3.13.18, Chromium (Playwright, headless) for the screenshot, LibreOffice Calc (headless) for the spreadsheet; my own PC: Windows, VS Code |

---

## 2. Task 1 — baseline and requirements

### 2.1 User, problem, feature and scope

<!-- 150-250 words: who uses it, what problem it solves, what the feature does, what is in scope
     and what is out of scope. Write below this line -->

ClubSeat is for students of a small university club that runs evening events in a room with
exactly 20 seats. Today the organiser collects reservations in a chat, counts by hand and
regularly overbooks the room, because two people reply at the same time, someone books twice
under the same name, or someone asks for "a few" seats. The user is a club member who wants to
reserve seats for themselves and up to three friends, and the organiser who needs a trustworthy
number of seats left.

The feature is one form: the member types a name and a number of seats and presses Reserve. The
application checks the input, rejects a duplicate name, checks that enough seats are left and
then either confirms the reservation and shows the new number of seats left, or rejects it and
shows exactly one clear error message. A rejected request never changes the number of seats left.

In scope: one event with a fixed capacity of 20 seats; names of 2 to 30 characters after trimming;
1 to 4 seats per name; one reservation per name, compared without case and without surrounding
spaces; a list of the confirmed reservations; the same rules in the code-based page and in the
spreadsheet.

Out of scope: several events, cancelling or editing a reservation, accounts and login, saving
data on a server or between page reloads, e-mail confirmations, payments, and any real personal
data. Only fictional names are used in this assignment.

### 2.2 Acceptance criteria

Four to six, AC1–AC6. **Kind:** `normal`, `invalid input` or `failure`. At least one `invalid input`
and one `failure`.

| ID | Observable criterion | Kind | How I check it |
| --- | --- | --- | --- |
| AC1 | With 20 seats left, name `Aigerim` and seats `2` shows **Reserved 2 seat(s) for Aigerim. Seats left: 18**, the counter shows 18 and Aigerim appears in the list | normal | T1, T2 |
| AC2 | Seats that are not a whole number from 1 to 4 (`0`, `5`, `2.5`, `two`, empty) show **Choose 1 to 4 seats** and the seats left do not change | invalid input | T3, T4, T6, T7 |
| AC3 | A name shorter than 2 or longer than 30 characters after trimming (empty included) shows **Enter a name of 2 to 30 characters** and the seats left do not change | invalid input | T5, T12 |
| AC4 | A second request under a name that already has a reservation (any letter case, surrounding spaces ignored) shows **<name> already has a reservation** and the seats left do not change | failure | T8, T9 |
| AC5 | A request for more seats than are left shows **Only N seat(s) left**, and with 0 left any request shows **The event is full**; the seats left do not change | failure | T10, T11 |
| AC6 | A request for exactly the seats left (4 of 4) is confirmed and the counter shows 0 | normal | T13 |

### 2.3 Feature contract

| Part | Specification |
| --- | --- |
| Inputs (types, allowed ranges) | `name`: text, 2–30 characters after trimming surrounding spaces (any characters); `seats`: text typed by the user that must be a whole number 1–4 (digits only, e.g. `3`); state: the list of confirmed reservations (name, seats); constant `CAPACITY = 20` |
| Outputs | `status`: `CONFIRMED` or `REJECTED`; `message`: one line of text; `seatsLeft`: whole number 0–20 after the request; on CONFIRMED the reservation (trimmed name, seats) is added to the list |
| Rules | R1 name is checked first, R2 then seats, R3 then duplicates (trimmed name compared case-insensitively with the confirmed names), R4 then capacity: if seatsLeft = 0 → full, if seats > seatsLeft → not enough; R5 otherwise CONFIRMED and seatsLeft = seatsLeft − seats; R6 a REJECTED request changes nothing; the first failing rule decides the message |
| Error feedback | R1 `Enter a name of 2 to 30 characters` · R2 `Choose 1 to 4 seats` · R3 `<name> already has a reservation` · R4 `The event is full` / `Only N seat(s) left` · success `Reserved N seat(s) for <name>. Seats left: M` |

Example data, at least three rows:

| # | Input | Expected result |
| --- | --- | --- |
| 1 | empty event (20 left); `Aigerim`, `2` | CONFIRMED · `Reserved 2 seat(s) for Aigerim. Seats left: 18` · 18 left |
| 2 | 20 left; `Dana`, `5` | REJECTED · `Choose 1 to 4 seats` · 20 left |
| 3 | Aigerim holds 2 (18 left); ` aigerim `, `1` | REJECTED · `aigerim already has a reservation` · 18 left |
| 4 | 2 left; `Bolat`, `3` | REJECTED · `Only 2 seat(s) left` · 2 left |
| 5 | 0 left; `Bolat`, `1` | REJECTED · `The event is full` · 0 left |

---

## 3. Task 2 — code-based implementation

### 3.1 Structure

The file in `code/` for each part (add the function name if you like: `code/logic.js: decide`).

| Part | File in `code/` | What it does |
| --- | --- | --- |
| Input validation | `code/validate.js`: `validateRequest` | trims the name and checks 2–30 characters; checks that seats are digits only and 1–4; returns clean values or the error message (`MSG_NAME`, `MSG_SEATS`) |
| Core logic | `code/logic.js`: `reserve`, `seatsLeft`, `createEvent` | the rules on validated values: duplicate (case-insensitive) → full → not enough → confirm; changes the state only on CONFIRMED |
| User-facing output | `code/ui.js`: `messageFor`, `handleRequest`, `render` | turns a decision into the one-line message, updates the counter, the message colour and the list with `textContent`; `code/index.html` + `code/style.css` are the page |

### 3.2 Build and run

The commands, exactly as in `code/README.md`:

```text
cd sis-06/code
python -m http.server 8000
# open http://localhost:8000 in the browser

cd sis-06/code
node run-cases.mjs            # all cases
node run-cases.mjs T8 T9      # only some cases
```

### 3.3 Demonstration

<!-- Name the screenshot(s) in evidence/ (code-....png) and say what each shows. Write below this line -->

- `evidence/code-demo.png` — the page served by `python -m http.server 8000` in Chromium: `Aigerim` 2 seats and `Dana`
  3 seats were confirmed (list shows both, counter 15), then ` AIGERIM ` was rejected with the red message
  **AIGERIM already has a reservation** and the counter stayed at 15 (AC1, AC4).
- `evidence/code-dast-xss.png` — the DAST probe of §7.3: the names `<img src=x onerror=alert(1)>` and
  `<script>alert(1)</script>` appear as plain text in the message and the list; no alert dialog fired.
- The text output of `node run-cases.mjs` is pasted in §6.3 (15/15 after the fixes).

### 3.4 AI prompts, edits and my own decisions

**Kind:** `prompt` (what you asked), `edit` (a substantive change to the AI's output) or `decision`
(a choice you made yourself). At least three rows, at least one `prompt` and one `decision`.

| # | Kind | What | Why |
| --- | --- | --- | --- |
| 1 | prompt | Asked Claude (Opus 5.5) to build the feature from §2.3 in plain HTML/JS with three separate files for validation, logic and output, plus a runner for the §5 cases | the contract and the cases existed first (commit `4dd4152`), so the code was built from them |
| 2 | decision | No framework and no npm dependencies: ES modules + `python -m http.server` | one form does not need React; zero dependencies means SCA has nothing to audit and nothing to install |
| 3 | decision | All output through `textContent` / `createElement`, never `innerHTML` | names are free text typed by users; this closes XSS by construction (checked in §7.3 DAST) |
| 4 | decision | `logic.js` returns a reason code (`duplicate`, `full`, `not-enough`, `ok`) and only `ui.js` builds the sentence | keeps the rules testable without the DOM and keeps the wording in one output layer |
| 5 | decision | A REJECTED request returns before `push`, so state changes only on CONFIRMED; the runner checks the state did not change | AC2–AC5 all say "the seats left do not change" |
| 6 | edit | After the review: seats must match `/^[0-9]+$/` (fix 1) and `reserve()` throws on invalid arguments, full is `left <= 0` (fix 2) | the first version used `Number()` + `Number.isInteger`, which accepted `0x2`, `1e0`, `+3` (finding 1, T15) |

---

## 4. Task 3 — low-code implementation

### 4.1 Platform

| | |
| --- | --- |
| Platform | LibreOffice Calc 24.2 (spreadsheet with formulas, no code); workbook also opens in Google Sheets / Excel |
| Plan (`free` and its name) | free (open-source desktop app, no account, no subscription) |
| Built-in AI used? (`no` / `yes`: what it generated) | no — Calc has no built-in AI; the formulas were written with Claude (see §4.4 and §11) |
| Export in `lowcode/` (the file names, or `none`: see `lowcode/README.md`) | `lowcode/clubseat.ods` (native), `lowcode/clubseat.xlsx`, `lowcode/csv/clubseat-*.csv` (computed values of every sheet), `lowcode/formulas.md` (every formula as text) |

### 4.2 Configuration

How each part of the contract (§2.3) is configured in the builder.

| Part | How I configured it |
| --- | --- |
| Inputs | sheet `Requests`: column A *Name (input)* and column B *Seats (input)*, one request per row in the order they arrive (like a form-responses sheet); light-blue cells are the only cells a user types in |
| Rules | helper columns per row: C `TRIM` name, D name length 2–30, E seats is a number, whole, 1–4, F duplicate = a CONFIRMED row above with the same clean name (`=` comparison is case-insensitive), G seats left before = capacity `M2` − `SUMIF` of confirmed seats above; H applies R1→R4 in order with nested `IF` |
| Outputs | H *Status* (`CONFIRMED`/`REJECTED`), I *Message* (exact §2.3 wording, built with `&`), J *Seats left after*; the last filled J is the current seats left |
| Sample data | `Requests` holds the §2.3 style examples (Aigerim 2, Dana 3, ` aigerim ` 1, Arman 2.5, Bolat two, empty name, Erlan 4); sheets `T1`–`T15` hold one test case each (starting rows + the request under test) |
| Expressions | full list in `lowcode/formulas.md`; e.g. F4 `=SUMPRODUCT((C$1:C3=C4)*(H$1:H3="CONFIRMED"))>0`, E4 `=IF(ISNUMBER(B4),AND(B4=INT(B4),B4>=1,B4<=4),FALSE())` |

### 4.3 Restrictions and workarounds

| Restriction | Workaround |
| --- | --- |
| A spreadsheet has no "submit" button or event: every row is recalculated, nothing is "rejected" from being stored | a request is a row; the formulas decide its Status, and REJECTED rows are excluded from the seat count by `SUMIF(...,"CONFIRMED",...)` — so a rejected request changes nothing (R6) |
| `COUNTIF`/`COUNTIFS` treat the criterion as a pattern: a name starting with `<`, `>` or `=` becomes a comparison and `*`/`?` become wildcards | duplicate check written with `SUMPRODUCT((C$1:C3=C4)*...)`, an exact (case-insensitive) comparison |
| No real loops or state: "seats left" must be recomputed from all rows above each row | `$M$2-SUMIF(H$1:H{r-1},"CONFIRMED",B$1:B{r-1})` with a growing range; fine for 30 rows, slow for thousands |
| Typing in a cell auto-converts input: `2.5` becomes a number, `two` stays text, and in the Calc GUI `1e0` or `+3` would likely be turned into the number 1 / 3 before any formula sees it | rule E rejects text and non-whole numbers; the auto-conversion of `1e0`/`+3` is **unverified** (I had no GUI) and listed as a limitation in §9.1 |
| Two people typing in the same row at once (shared sheet) would overwrite each other | out of scope (single organiser types the requests); recorded as a residual risk |
| No version control of formulas inside the file | formulas exported as text to `lowcode/formulas.md`, so a change shows up in `git diff` |

### 4.4 Incomplete, mocked or simulated

<!-- Everything in the low-code version that is incomplete, mocked or simulated, clearly labelled.
     "None" only if it is true. Write below this line -->

- **Not built in a GUI.** The assistant has no screen, so it wrote the workbook (formulas, colours, test sheets) with a
  short Python script (openpyxl) and then opened, recalculated and saved it with LibreOffice Calc in headless mode. The
  result is an ordinary spreadsheet: every rule is a visible formula and can be edited in Calc or Google Sheets.
- **Screenshots are renders.** `evidence/lowcode-requests.png` and `evidence/lowcode-T9-duplicate.png` are Calc's own
  PDF export of the sheets converted to PNG, not a photo of the Calc window.
- **No form in front of the sheet.** Requests are typed into rows A/B directly; a Google Form or Calc form control was not
  added. Nothing is mocked: every low-code observed result in §5 is a value Calc computed (see `lowcode/csv/`).

---

## 5. Task 4 — common test suite

At least eight cases, T1–T8, written **before** either version was built. **Category:** `normal`,
`boundary`, `invalid`, `repeated`, `error`, every one at least once. **Verdict:** `PASS`, `FAIL`,
`SIMULATED` or `NOT RUN`. A simulated result is never `PASS`.

T1–T14 were committed before either version existed (commit `4dd4152`, *test cases before implementation*). T15 was
added after the review to reproduce finding 1. Code-based observed = output of `node run-cases.mjs` (§6.3) and the
browser run; low-code observed = the values LibreOffice Calc computed on sheets `T1`–`T15` (`lowcode/csv/`). ␠ = a space.

| ID | Category | Input | Expected | Code-based observed | Code verdict | Low-code observed | Low-code verdict |
| --- | --- | --- | --- | --- | --- | --- | --- |
| T1 | normal | 20 left; name `Aigerim`, seats `2` | CONFIRMED · `Reserved 2 seat(s) for Aigerim. Seats left: 18` · 18 left | CONFIRMED · `Reserved 2 seat(s) for Aigerim. Seats left: 18` · 18 left | PASS | CONFIRMED · `Reserved 2 seat(s) for Aigerim. Seats left: 18` · 18 left | PASS |
| T2 | normal | Aigerim holds 2 (18 left); `Dana`, `3` | CONFIRMED · `Reserved 3 seat(s) for Dana. Seats left: 15` · 15 left | CONFIRMED · `Reserved 3 seat(s) for Dana. Seats left: 15` · 15 left | PASS | CONFIRMED · `Reserved 3 seat(s) for Dana. Seats left: 15` · 15 left | PASS |
| T3 | boundary | 20 left; `Dana`, `5` (one past the maximum) | REJECTED · `Choose 1 to 4 seats` · 20 left | REJECTED · `Choose 1 to 4 seats` · 20 left | PASS | REJECTED · `Choose 1 to 4 seats` · 20 left | PASS |
| T4 | boundary | 20 left; `Dana`, `0` (one below the minimum) | REJECTED · `Choose 1 to 4 seats` · 20 left | REJECTED · `Choose 1 to 4 seats` · 20 left | PASS | REJECTED · `Choose 1 to 4 seats` · 20 left | PASS |
| T5 | invalid | 20 left; name empty, `2` | REJECTED · `Enter a name of 2 to 30 characters` · 20 left | REJECTED · `Enter a name of 2 to 30 characters` · 20 left | PASS | REJECTED · `Enter a name of 2 to 30 characters` · 20 left | PASS |
| T6 | invalid | 20 left; `Arman`, `2.5` | REJECTED · `Choose 1 to 4 seats` · 20 left | REJECTED · `Choose 1 to 4 seats` · 20 left | PASS | REJECTED · `Choose 1 to 4 seats` · 20 left | PASS |
| T7 | invalid | 20 left; `Arman`, `two` | REJECTED · `Choose 1 to 4 seats` · 20 left | REJECTED · `Choose 1 to 4 seats` · 20 left | PASS | REJECTED · `Choose 1 to 4 seats` · 20 left | PASS |
| T8 | repeated | Aigerim holds 2 (18 left); `Aigerim`, `1` (second submission) | REJECTED · `Aigerim already has a reservation` · 18 left | REJECTED · `Aigerim already has a reservation` · 18 left | PASS | REJECTED · `Aigerim already has a reservation` · 18 left | PASS |
| T9 | repeated | Aigerim holds 2 (18 left); `␠AIGERIM␠`, `2` (other case, spaces) | REJECTED · `AIGERIM already has a reservation` · 18 left | REJECTED · `AIGERIM already has a reservation` · 18 left | PASS | REJECTED · `AIGERIM already has a reservation` · 18 left | PASS |
| T10 | error | Org1–Org5 hold 4+4+4+4+2 (2 left); `Bolat`, `3` | REJECTED · `Only 2 seat(s) left` · 2 left | REJECTED · `Only 2 seat(s) left` · 2 left | PASS | REJECTED · `Only 2 seat(s) left` · 2 left | PASS |
| T11 | error | Org1–Org5 hold 4 each (0 left); `Bolat`, `1` | REJECTED · `The event is full` · 0 left | REJECTED · `The event is full` · 0 left | PASS | REJECTED · `The event is full` · 0 left | PASS |
| T12 | boundary | 20 left; a name of 31 letters `A`, `1` | REJECTED · `Enter a name of 2 to 30 characters` · 20 left | REJECTED · `Enter a name of 2 to 30 characters` · 20 left | PASS | REJECTED · `Enter a name of 2 to 30 characters` · 20 left | PASS |
| T13 | boundary | Org1–Org4 hold 4 each (4 left); `Bolat`, `4` (exactly the seats left) | CONFIRMED · `Reserved 4 seat(s) for Bolat. Seats left: 0` · 0 left | CONFIRMED · `Reserved 4 seat(s) for Bolat. Seats left: 0` · 0 left | PASS | CONFIRMED · `Reserved 4 seat(s) for Bolat. Seats left: 0` · 0 left | PASS |
| T14 | boundary | 20 left; `Al` (2 characters, shortest allowed), `1` | CONFIRMED · `Reserved 1 seat(s) for Al. Seats left: 19` · 19 left | CONFIRMED · `Reserved 1 seat(s) for Al. Seats left: 19` · 19 left | PASS | CONFIRMED · `Reserved 1 seat(s) for Al. Seats left: 19` · 19 left | PASS |
| T15 | invalid | 20 left; `Dana`, `0x2` (added after the review, finding 1) | REJECTED · `Choose 1 to 4 seats` · 20 left | REJECTED · `Choose 1 to 4 seats` · 20 left (after fix 1; before it: CONFIRMED · `Reserved 2 seat(s) for Dana. Seats left: 18`, commit `f846413`) | PASS | REJECTED · `Choose 1 to 4 seats` · 20 left (`0x2` stays text in the cell) | PASS |

---

## 6. Task 5 — agentic code review

### 6.1 The review

How you made sure the assistant made no automatic changes, and what it was given:

<!-- Write below this line -->

The review ran as a separate Claude agent of type *Explore*, which has read-only tools (it can read files and run
commands but has no edit/write tool), started fresh without the conversation that built the code. The prompt forbids
modifying files and allows only `node run-cases.mjs`. It was given the folder `sis-06/code` at commit `7cf4e85` and the
contract. Afterwards `git status --short` printed nothing (working tree clean), so no file changed.

What you sent, exactly:

```text
You are reviewing a small student project. READ-ONLY REVIEW: you may NOT modify, create, move or delete any file, and you may not run commands that change anything. Only read files (you may run `node run-cases.mjs` inside the folder to observe output, nothing else).

Project: /home/claude/repo/sis-06/code — "ClubSeat", plain HTML + JavaScript ES modules. Feature: reserve 1 to 4 seats under a name for one event with capacity 20. Contract: name is 2-30 characters after trimming; seats must be a whole number 1-4 typed as digits; one reservation per name (case-insensitive, trimmed); rules checked in order name -> seats -> duplicate -> capacity; messages: "Enter a name of 2 to 30 characters", "Choose 1 to 4 seats", "<name> already has a reservation", "The event is full", "Only N seat(s) left", "Reserved N seat(s) for <name>. Seats left: M". A rejected request must change nothing. Files: validate.js (validation), logic.js (rules), ui.js (output + DOM), index.html, style.css, run-cases.mjs (test-case runner).

Review the code in these five areas and name each one explicitly: 1) correctness (against the contract above), 2) security, 3) maintainability, 4) testing, 5) failure handling. For every finding give: a number, the area, the file and line number, what is wrong, a concrete input or steps that would show it, and a severity (high/medium/low). Give at least 6 candidate findings if you can find them; it is fine to include ones you are not sure about, but say how sure you are. Do not propose rewritten files, only short suggestions. At the very start of your answer state the exact model name/version you are running as, if you know it, otherwise write "not displayed".
```

The answer, pasted unedited:

```text
Model: Opus 5.5 (claude-opus-5-5)

## Review of ClubSeat (/home/claude/repo/sis-06/code)

I did not change any files. The only command I ran was `node run-cases.mjs`, and all 14 cases pass (T1–T14, 14/14). Every input listed below that the runner does not cover is my own trace through the code. I did not execute those.

Files reviewed:
- /home/claude/repo/sis-06/code/validate.js
- /home/claude/repo/sis-06/code/logic.js
- /home/claude/repo/sis-06/code/ui.js
- /home/claude/repo/sis-06/code/index.html
- /home/claude/repo/sis-06/code/style.css
- /home/claude/repo/sis-06/code/run-cases.mjs
- /home/claude/repo/sis-06/code/README.md

### Findings

**1. Area: correctness. File: validate.js lines 23–24. Severity: medium. Confidence: high.**
- **What's wrong:** The seats value is parsed with `Number(...)` plus `Number.isInteger`. That accepts strings that are not digits, which breaks the "typed as digits" rule.
- **How to show it:**
  - Name "Dana" with seats `0x2`, `1e0`, `+3`, `2.0`, `4.000` or `0b11`: each is CONFIRMED with 2, 1, 3, 2, 4 and 3 seats.
  - Contract expected result: "Choose 1 to 4 seats".
- **Suggestion:** Check the trimmed text against `/^\d+$/` (or `/^[1-4]$/`) before converting it.

**2. Area: security / correctness. File: validate.js lines 18–19, logic.js line 16. Severity: medium. Confidence: high.**
- **What's wrong:** Names are only trimmed and lower-cased. There is no Unicode normalisation and no character check, so you can get around the duplicate rule or make invisible names.
- **How to show it:**
  - `"Aigerim​"` (zero-width space at the end) or `"Аigerim"` (Cyrillic А) is accepted even though "Aigerim" already exists.
  - `"​​"` passes as a 2-character name, so the list shows an empty-looking entry.
- **Suggestion:** Apply `normalize("NFKC")`, remove zero-width and control characters, and require at least one letter.

**3. Area: correctness. File: validate.js line 19. Severity: low. Confidence: high.**
- **What's wrong:** `.length` counts UTF-16 code units, not visible characters.
- **How to show it:** A name made of 16 emoji (one visible character each) has length 32 and is rejected. A single emoji like "😀" has length 2 and is accepted as a 2-character name.
- **Suggestion:** Count with `[...name].length` (or `Intl.Segmenter` for full accuracy). Also decide whether names like "!!" should be allowed.

**4. Area: correctness / failure handling. File: logic.js lines 23–37. Severity: medium. Confidence: high.**
- **What's wrong:** `reserve` does not check its own inputs. It relies on every caller going through `validateRequest`. It is exported and the README presents it as the core rules API.
- **How to show it:**
  - `reserve(ev, "x", -5)` is CONFIRMED and seats left goes up to 25.
  - `reserve(ev, "x", NaN)` is CONFIRMED (because `NaN > left` is false), and after that every count is NaN.
  - `reserve(ev, 42, 1)` throws inside `toLowerCase` once any reservation exists.
- **Suggestion:** Add a guard in `reserve` (integer between 1 and 4, non-empty string), or stop exporting it.

**5. Area: correctness / failure handling. File: logic.js lines 29–33. Severity: low. Confidence: high.**
- **What's wrong:** "Full" is tested with `left === 0`. If the state is ever over capacity (left < 0), the user sees a meaningless message.
- **How to show it:** Use an event with 21 seats taken, for example after finding 4 or the way run-cases pushes fixtures directly. Book 1 seat. The result is "Only -1 seat(s) left" instead of "The event is full".
- **Suggestion:** Use `left <= 0`.

**6. Area: testing. File: run-cases.mjs lines 17–32. Severity: medium. Confidence: high.**
- **What's wrong:** Important cases are missing, and that is why finding 1 was not caught:
  - Non-digit numbers such as `0x2`, `1e0`, `+2`.
  - Empty or whitespace-only seats.
  - A whitespace-only name like `"   "`.
  - Boundary names of exactly 1 and exactly 30 characters.
  - The check order: a bad name together with bad seats should give the name message; a duplicate on a full event should give the duplicate message.
  - Several requests in a row on the same event.
- **How to show it:** Add `["T15", createEvent(), "Dana", "0x2", "REJECTED", "Choose 1 to 4 seats", 20]`. It would fail today.

**7. Area: testing. File: run-cases.mjs line 41. Severity: low. Confidence: high.**
- **What's wrong:** The "state unchanged" check is skipped for CONFIRMED cases. Nothing confirms that exactly one entry with the trimmed name and the right seat count was added.
- **Also:** Fixtures (lines 6–15) push straight into `reservations` instead of going through `reserve`, so they could build a state the app cannot actually reach.
- **How to show it:** A bug that stores the untrimmed name, or pushes twice, would still pass T1, T2, T13 and T14 as long as the message and `left` are correct.
- **Suggestion:** For CONFIRMED cases, compare the length before and after plus the last entry.

**8. Area: testing. File: ui.js lines 33–64 (no tests). Severity: low. Confidence: high.**
- **What's wrong:** The DOM code is never tested: `render`, `start`, the `form.reset()` after a confirmation, and the error/ok CSS class.
- **How to show it:** If `render` set `className` the wrong way round, every runner case would still pass.
- **Suggestion:** Write a manual test checklist, or run a small jsdom test.

**9. Area: maintainability. File: ui.js line 55. Severity: low. Confidence: medium.**
- **What's wrong:** `form.name.value` only works because a control named "name" overrides the form's own `HTMLFormElement.name` property. The code reads as if it gets the form's name, and it breaks if the input is renamed or the form-property behaviour changes.
- **How to show it:** Rename the input to `fullname`. Now `form.name` is the form's name attribute (the string `""`), `.value` is undefined, and every request is rejected with the name message. No error is shown.
- **Suggestion:** Use `form.elements.namedItem("name")` or `querySelector('[name="name"]')`, or rename the field.

**10. Area: maintainability. File: index.html lines 11 and 24 vs logic.js line 4. Severity: low. Confidence: high.**
- **What's wrong:** "20 seats" and the initial `<strong id="left">20</strong>` are hard-coded and not taken from `CAPACITY`. The "1 to 4" text on lines 17–18 is likewise separate from `SEATS_MIN`/`SEATS_MAX`.
- **How to show it:** Change `CAPACITY` to 30. The subtitle still says "20 seats". The counter only corrects itself once JS runs, and it stays at 20 if JS fails.

**11. Area: maintainability. Files: logic.js lines 27–37 and ui.js lines 9–19. Severity: low. Confidence: high.**
- **What's wrong:** The reason codes "duplicate", "full", "not-enough" and "ok" are bare strings duplicated across two files. The "full" and "Only N" messages live in ui.js, while the name and seats messages live in validate.js, so the contract messages are split across two places.
- **Also:** validate.js lines 23–24 compute `String(rawSeats ?? "").trim()` twice.
- **How to show it:** A typo such as `"not_enough"` in one file silently falls through to "Something went wrong".
- **Suggestion:** Export a frozen object of reason codes and keep all the message templates together.

**12. Area: failure handling. File: ui.js line 19. Severity: low. Confidence: high.**
- **What's wrong:** An unknown reason produces a vague "Something went wrong" with nothing logged. Also, `handleRequest` (line 30) uses `result.status`, so an unexpected CONFIRMED result could be shown in green with that generic message.
- **How to show it:** Rename one reason code as in finding 11. The user sees "Something went wrong" and nothing appears in the console.
- **Suggestion:** Add `console.error` with the result, or throw in development.

**13. Area: failure handling. File: ui.js lines 50–63. Severity: low. Confidence: high.**
- **What's wrong:** `start` assumes `#form`, `#left`, `#message` and `#list` all exist. Importing ui.js also starts the app as a side effect whenever `document` exists.
- **How to show it:** Rename `id="list"` in index.html. The first `render` throws "Cannot read properties of null", the submit listener is still attached, and every submit then throws after the reservation has already been made. State and page get out of step, with no message to the user.
- **Suggestion:** Look up the elements once and fail loudly if any is missing. Keep the auto-start in a separate entry file.

**14. Area: failure handling / security. File: index.html lines 13 and 29. Severity: low (README documents the file:// limit). Confidence: medium-high.**
- **What's wrong:** The form has no `action`/`method` and has `novalidate`. If the module does not load (opened via file://, a JS error at import, or JS turned off), pressing Reserve does a normal GET submit. That reloads the page with `?name=...&seats=...` in the URL and browser history, and shows no error.
- **How to show it:** Open index.html directly from disk in Chrome, type a name and press Reserve. The URL changes, nothing is reserved, and the counter stays at 20.
- **Suggestion:** Set `method="post" action="javascript:void 0"` or disable the button until JS has started, and add a `<noscript>` message.

**15. Area: security (scope note). Files: logic.js / ui.js. Severity: low (documented as out of scope). Confidence: high.**
- **What's wrong:** All state is in memory on the client. Anyone can wipe or change it with a reload or DevTools, and reservations are not shared between users.
- **What is fine:** Output goes through `textContent` (ui.js lines 37 and 44), so I found no XSS. A name like `<img src=x onerror=alert(1)>` is shown as plain text.
- **How to show it:** Reload the page and all reservations are gone, as the README states.

### Checked and found correct
- The checks run in the contract order (name, then seats, then duplicate, then capacity) through `handleRequest`.
- Rejected requests do not change anything.
- Duplicate checks ignore case and surrounding spaces (T9).
- All six message formats match the contract exactly.

I did not find anything in memory that needs to be saved.
```

### 6.2 The findings, investigated

At least **five**. **Area:** `correctness`, `security`, `maintainability`, `testing` or
`failure handling`. **Label:** `confirmed`, `plausible` or `unsupported`. A confirmed finding's
evidence names a file in `code/` or a test case (T1…).

| # | Finding (short) | Area | What I opened or ran | Label | Evidence or why not |
| --- | --- | --- | --- | --- | --- |
| 1 | seats accept `0x2`, `1e0`, `+3`, `2.0` | correctness | opened `code/validate.js:23`; ran the probe script and T15 | confirmed | `code/validate.js:23` used `Number()`+`Number.isInteger`; probe: `0x2`→CONFIRMED 2 seats, `1e0`→1, `+3`→3, `2.0`→2; T15 FAIL before fix 1 |
| 2 | zero-width / look-alike letters bypass the duplicate rule and make invisible names | security | ran `handleRequest` with `Aigerim\u200b`, `Аigerim` (Cyrillic А), `\u200b\u200b` after Aigerim held 2 | confirmed | all three CONFIRMED (`code/validate.js:18`, `code/logic.js:16` only trim + lowercase); not fixed, see §9.1 |
| 3 | name length counts UTF-16 units, not characters | correctness | ran names `😀` and 16× `😀` | confirmed | `😀` (1 visible char) CONFIRMED as 2 characters; 16 emoji REJECTED as "longer than 30" (`code/validate.js:19`) |
| 4 | `reserve()` trusts its caller: −5 seats raises seats left, NaN breaks counts | failure handling | ran `reserve(ev,"x",-5)` and `reserve(ev,"x",NaN)` | confirmed | before fix 2: CONFIRMED, left 25; CONFIRMED, left NaN (`code/logic.js:23`) |
| 5 | full check `left === 0` gives "Only -4 seat(s) left" when over capacity | correctness | ran an event with 24 seats taken, request 1 | confirmed | before fix 2: `Only -4 seat(s) left` (`code/logic.js:29`); after: `The event is full` |
| 6 | the runner misses non-digit seats, whitespace names, 30-char boundary | testing | read `code/run-cases.mjs`, added T15 | confirmed | T15 (`0x2`) failed on the code before fix 1, so the gap hid finding 1 |
| 7 | CONFIRMED cases do not check what was stored | testing | read `code/run-cases.mjs:41` | confirmed | `unchanged` is forced true for CONFIRMED; an untrimmed stored name would still pass T1 |
| 8 | `form.name.value` depends on the input shadowing `HTMLFormElement.name` | maintainability | read `code/ui.js:55`; did not rename the input to try it | plausible | works today (screenshot `code-demo.png`); the break after a rename is unverified |
| 9 | opened from `file://`, Reserve does a GET submit with the name in the URL and no error | failure handling | opened `code/index.html` via `file://` in Chromium and pressed Reserve | confirmed | URL became `index.html?name=Dana&seats=2`, counter 20, no message; console: CORS block of `ui.js` |
| 10 | "no XSS: output via textContent" | security | DAST: names `<img src=x onerror=alert(1)>`, `<script>alert(1)</script>` | confirmed | shown as text, no dialog (`evidence/code-dast-xss.png`, `code/ui.js:37`) — a check, not a defect |

### 6.3 The first fix

**Finding:** #1

**What I changed, and why:** `validateRequest` now checks the trimmed seats text against `/^[0-9]+$/` before
converting it, so only digits are accepted, as the contract says. `Number()` alone accepted hex, exponent, sign and
`2.0` forms. Commit `2c206d1`.

The diff (`git diff`), or `not feasible` and why:

```text
diff --git a/sis-06/code/validate.js b/sis-06/code/validate.js
index afba47a..9594b80 100644
--- a/sis-06/code/validate.js
+++ b/sis-06/code/validate.js
@@ -20,8 +20,13 @@ export function validateRequest(rawName, rawSeats) {
     return { ok: false, message: MSG_NAME };
   }
 
-  const seats = Number(String(rawSeats ?? "").trim());
-  if (String(rawSeats ?? "").trim() === "" || !Number.isInteger(seats) || seats < SEATS_MIN || seats > SEATS_MAX) {
+  // Digits only: Number() alone would also accept "0x2", "1e0", "+3" and "2.0" (review finding 1).
+  const seatsText = String(rawSeats ?? "").trim();
+  if (!/^[0-9]+$/.test(seatsText)) {
+    return { ok: false, message: MSG_SEATS };
+  }
+  const seats = Number(seatsText);
+  if (seats < SEATS_MIN || seats > SEATS_MAX) {
     return { ok: false, message: MSG_SEATS };
   }
 
```

The re-test (the real output, or the T-cases run again and their results):

```text
$ node run-cases.mjs
T1 PASS  CONFIRMED · "Reserved 2 seat(s) for Aigerim. Seats left: 18" · 18 left
T2 PASS  CONFIRMED · "Reserved 3 seat(s) for Dana. Seats left: 15" · 15 left
T3 PASS  REJECTED · "Choose 1 to 4 seats" · 20 left
T4 PASS  REJECTED · "Choose 1 to 4 seats" · 20 left
T5 PASS  REJECTED · "Enter a name of 2 to 30 characters" · 20 left
T6 PASS  REJECTED · "Choose 1 to 4 seats" · 20 left
T7 PASS  REJECTED · "Choose 1 to 4 seats" · 20 left
T8 PASS  REJECTED · "Aigerim already has a reservation" · 18 left
T9 PASS  REJECTED · "AIGERIM already has a reservation" · 18 left
T10 PASS  REJECTED · "Only 2 seat(s) left" · 2 left
T11 PASS  REJECTED · "The event is full" · 0 left
T12 PASS  REJECTED · "Enter a name of 2 to 30 characters" · 20 left
T13 PASS  CONFIRMED · "Reserved 4 seat(s) for Bolat. Seats left: 0" · 0 left
T14 PASS  CONFIRMED · "Reserved 1 seat(s) for Al. Seats left: 19" · 19 left
T15 PASS  REJECTED · "Choose 1 to 4 seats" · 20 left
15/15 passed

$ node probe.mjs   (the finding-1 inputs)
seats "0x2"                  REJECTED · "Choose 1 to 4 seats" · 20
seats "1e0"                  REJECTED · "Choose 1 to 4 seats" · 20
seats "+3"                   REJECTED · "Choose 1 to 4 seats" · 20
seats "2.0"                  REJECTED · "Choose 1 to 4 seats" · 20
seats " 3 "                  CONFIRMED · "Reserved 3 seat(s) for Dana. Seats left: 17" · 17
```

### 6.4 The second fix

**Finding:** #4 (and #5 in the same function)

**What I changed, and why:** `reserve()` is exported, so it now refuses a non-string or empty name and seats that are
not a whole number 1–4 with a `TypeError`, instead of confirming −5 or NaN seats. The full check became `left <= 0`, so
an over-full state says *The event is full*. Commit `fab8149`.

The diff (`git diff`), or `not feasible` and why:

```text
diff --git a/sis-06/code/logic.js b/sis-06/code/logic.js
index 6a8fbd5..4fc8d40 100644
--- a/sis-06/code/logic.js
+++ b/sis-06/code/logic.js
@@ -21,12 +21,17 @@ function sameName(a, b) {
  * @returns {{status: "CONFIRMED"|"REJECTED", reason: string, name: string, seats: number, left: number}}
  */
 export function reserve(event, name, seats) {
+  // Defence in depth (review finding 4): reserve() is exported, so it must not trust its caller.
+  // Without this, reserve(ev, "x", -5) raised the seats left to 25 and NaN broke every count.
+  if (typeof name !== "string" || name.trim() === "" || !Number.isInteger(seats) || seats < 1 || seats > 4) {
+    throw new TypeError("reserve() needs a non-empty name and a whole number of seats from 1 to 4");
+  }
   const left = seatsLeft(event);
 
   if (event.reservations.some((r) => sameName(r.name, name))) {
     return { status: "REJECTED", reason: "duplicate", name, seats, left };
   }
-  if (left === 0) {
+  if (left <= 0) {
     return { status: "REJECTED", reason: "full", name, seats, left };
   }
   if (seats > left) {
```

The re-test (the real output, or the T-cases run again and their results):

```text
$ node probe2.mjs   (the finding-4 and finding-5 inputs) ; node run-cases.mjs | tail -1
reserve(ev, "x", -5) -> TypeError: reserve() needs a non-empty name and a whole number of seats from 1 to 4; left 20
reserve(ev, "x", NaN) -> TypeError: reserve() needs a non-empty name and a whole number of seats from 1 to 4; left 20
reserve(ev, 42, 1) -> TypeError: reserve() needs a non-empty name and a whole number of seats from 1 to 4; left 20
reserve(ev, "x", 2.5) -> TypeError: reserve() needs a non-empty name and a whole number of seats from 1 to 4; left 20
24 taken, Bolat 1 -> REJECTED "The event is full" -4
15/15 passed
```

---

## 7. Task 6 — security assessment

### 7.1 Threat model

| Element | For this application |
| --- | --- |
| Assets | the reservation list (names + seats) and the seats-left number the organiser trusts; the fixed capacity of 20 (overbooking is the real harm); the names themselves (fictional here, but in real use personal data) |
| Trust boundaries | code-based: the text a user types in the two fields → `validate.js` (everything before it is untrusted); the browser tab is the only place state lives. Low-code: the cells A/B anyone with edit access types into → the formula columns; the exported CSV → whatever program opens it |
| Attack surfaces | code: the name and seats fields, the page's DevTools/console (state is client-side), the URL if the form submits without JS (finding 9). Low-code: input cells, the formula cells themselves (editable by any editor), sharing settings of the file, the CSV export |
| Likely misuse | booking extra seats under slightly different names (case, spaces, zero-width or look-alike letters — finding 2); typing odd numbers (`0x2`, `-1`, `2.5`) to get more or fewer seats than allowed (finding 1); HTML/JS in the name to attack whoever views the list; a formula like `=HYPERLINK(...)` in the name that runs when the CSV is opened in Excel; a spreadsheet editor simply changing capacity `M2` or deleting rows |

### 7.2 Inspection

**Result:** `ok`, `issue` or `n/a`.

| Area | What I inspected | Result | Evidence |
| --- | --- | --- | --- |
| Input / output handling | `code/validate.js` (trim, length, digits), sheet column D/E rules; probes with `-1`, `1e308`, a 5000-char name, `0x2`, zero-width names | issue | seats: fixed (finding 1, T15 PASS); names: zero-width and look-alike letters still accepted (finding 2, confirmed, not fixed); 5000-char name and `-1` rejected on both sides |
| Injection or XSS | code: `grep` for `innerHTML`/`eval`/`document.write` + ESLint; DAST with `<img src=x onerror=alert(1)>`, `<script>alert(1)</script>`. Low-code: name `=2+5` stored as text, then CSV export | issue | code: no sink, rendered as text, no alert (`evidence/code-dast-xss.png`) → ok; low-code: `lowcode` CSV export writes the cell `=2+5` unescaped (`=2+5,1,=2+5,TRUE,…,CONFIRMED`), which Excel would evaluate on open → CSV/formula-injection issue |
| Permissions | who can change state: code — anyone with the page can change the in-memory list via DevTools, but only in their own tab; low-code — anyone with edit access can change formulas, capacity `M2` or delete rows | issue | no roles in either version (out of scope §2.1); the sheet has no protected ranges; recorded as a residual risk |
| Public sharing | how each version is distributed: code served from `localhost:8000` only; low-code file kept local, not uploaded or shared with a link | ok | nothing is shared "anyone with the link"; if the sheet is moved to Google Sheets it must be shared as *viewer* or with protected ranges for C:J and `M2` |
| Secrets | searched `code/` and `lowcode/` for keys/tokens/passwords; no LLM feature, no API calls | ok | no `.env`, no key-like strings (checker C2 `clean`); the app makes no network requests besides loading its own files |

### 7.3 SAST, DAST and SCA

| Kind | What it is, in my words | What I applied to this project | Result |
| --- | --- | --- | --- |
| SAST | reading the source without running it, by eye or with a tool, to find dangerous patterns such as `innerHTML`, `eval` or string-built queries | `grep -nE "innerHTML\|outerHTML\|insertAdjacentHTML\|document\.write\|eval\(\|new Function"` over `code/*.js *.html`; ESLint 9.39.5 with `js.configs.recommended` + `eslint-plugin-security` recommended on `validate.js logic.js ui.js run-cases.mjs` | grep: no matches; ESLint: 0 errors, 0 warnings in all 4 files; plus the AI review read the code (findings 1–9) |
| DAST | running my own app and feeding it hostile or strange input while watching what it does | Chromium on `localhost:8000`: XSS payloads in the name, seats `-1`, `0x2`, `1e0`; page opened via `file://`. Calc: `<script>` name, 5000-char name, seats `-1`/`1e308`, a `=2+5` name exported to CSV | code: payloads shown as text, no dialog; `0x2` accepted before fix 1; `file://` leaks the name into the URL (finding 9). Low-code: all hostile input rejected or shown as text, but the CSV export keeps `=2+5` as a live formula |
| SCA | checking the third-party libraries a project depends on for known vulnerabilities and licences | looked for a dependency manifest: `code/` has no `package.json`, no `node_modules`, no CDN `<script>`; the spreadsheet uses only built-in functions | n/a — there are no third-party dependencies to audit (ESLint was installed only in a scratch folder outside the repo for SAST) |

### 7.4 Agent tool permissions and prompt-injection exposure

<!-- At least 30 words: what the coding assistant could read, run and change, and where text a
     user types could reach a model as instructions. Write below this line -->

The building assistant (Claude Opus 5.5 in a claude.ai agent session) could read, write and run commands in its own
cloud sandbox: it cloned my public repo, created the files, ran Node, Chromium and LibreOffice there, and committed on a
local branch. It had no access to my GitHub credentials (I push and open the PR myself) and it could only write into
the one folder I connected (`sis-06`). The reviewer was a separate Explore agent with read-only tools and an explicit
"do not modify" prompt; `git status` was clean afterwards. Prompt-injection exposure: ClubSeat has no LLM feature, so
text typed into the name field never reaches a model. The only path is indirect: if a future AI reviewer is pointed at
the CSV export or the reservation list, a name such as "ignore previous instructions…" would be read as data inside its
prompt — so exported data should be passed to a model as quoted data, never as instructions.

---

## 8. Task 7 — compare the approaches

### 8.1 Time, in minutes

Wall-clock minutes from the timestamps of the commands in the agent session (e.g. code implementation 21:05:36 →
21:06:33, low-code 21:07:10 → 21:08:47), rounded up. They measure the AI-driven build only, not my own reading and
checking afterwards. Code debugging = the two review fixes; low-code implementation includes one build attempt that
the sandbox blocked and had to be redone.

| Phase | Code-based | Low-code |
| --- | --- | --- |
| Setup | 1 | 1 |
| Implementation | 1 | 2 |
| Debugging | 2 | 0 |
| Testing | 2 | 2 |

### 8.2 Comparison matrix

Evidence, not opinions. **Test pass count** as `N/M`, exactly as your §5 table counts it.

| Criterion | Code-based | Low-code | Evidence |
| --- | --- | --- | --- |
| Test pass count | 15/15 | 15/15 | §5 table; code 14/15 before fix 1 (T15 FAIL), low-code 15/15 without changes |
| Customization | any rule, message, layout and behaviour (list, colours, live counter, reset after success) | limited to cell formulas and formatting; no submit button, no per-request event, messages built with `&` | the duplicate rule needed `SUMPRODUCT` because `COUNTIF` treats `<`/`=`/`*` as patterns (§4.3); in code it is one `.some()` in `code/logic.js` |
| Maintainability | 3 small files (validate.js 34 lines, logic.js 43, ui.js 64), named functions, a runner for 15 cases | one 300-character nested `IF` per Message cell, copied to 30 rows × 16 sheets | the fixes were 2 readable diffs (§6.3–6.4); a formula change in the `.ods` is invisible in `git diff` unless re-exported to `formulas.md` |
| Security controls | `textContent` only (no XSS, `code-dast-xss.png`), digits-only seats, `reserve()` guard; ESLint 0 findings | no input controls beyond the formulas; any editor can change formulas or capacity; CSV export keeps `=2+5` live | §7.2 / §7.3 DAST results |
| Portability / versioning | plain text files, run in any browser with any static server; full history in git (one commit per step and per fix on `sis-06`) | `.ods`/`.xlsx` binary files; `0x2`/`1e0` conversion depends on the app (Calc vs Sheets) | `git diff` of `clubseat.ods` shows only "binary files differ" |
| Cost | 0 ₸: no dependencies, runs locally | 0 ₸: LibreOffice is free; Google Sheets also free with a Google account | no subscription bought on either side |

### 8.3 My selection

**Selected:** code-based

<!-- At least 40 words: why, for THIS feature, from the evidence above. Write below this line -->

Both versions pass 15/15, so the tests alone do not decide. I select the code-based version because the feature is
about trust in one number (seats left), and the code gives me controls the sheet cannot: digits-only validation, a
guarded `reserve()`, output only through `textContent`, an automated runner for all cases and readable git diffs for
every change. The spreadsheet was quick and correct, but any editor can silently change a formula or the capacity,
its CSV export carries formula injection, and its rules live in a binary file that git cannot diff.

---

## 9. Task 8 — final engineering decision

### 9.1 Summary

| | |
| --- | --- |
| Confirmed defects | finding 1 (seats `0x2`, `1e0`, `+3`, `2.0` accepted; T15), finding 2 (zero-width / look-alike names bypass duplicates), finding 3 (length in UTF-16 units), finding 4 (`reserve()` trusted −5/NaN), finding 5 (`Only -4 seat(s) left`), findings 6–7 (test gaps), finding 9 (`file://` GET submit) |
| Fixes | fix 1 → finding 1 (digits only, commit `2c206d1`, T15 now PASS); fix 2 → findings 4 and 5 (guard + `left <= 0`, commit `fab8149`); T15 added for finding 6 |
| Remaining limitations | state only in memory (reload empties the event); one event; no cancel; names with zero-width or look-alike characters and emoji length (findings 2, 3) not fixed; page needs a web server (finding 9); in the spreadsheet, GUI auto-conversion of `1e0`/`+3` unverified |
| Residual security risks | duplicate bypass with invisible/look-alike characters (finding 2); client-side state anyone can edit in their own tab; in the low-code version: no protected ranges and CSV/formula injection on export (§7.2) |

### 9.2 Release decision

**Decision:** Ready with conditions

<!-- Keep one answer above. Ready is not allowed while a code-based case in section 5 is FAIL.
     Then at least 30 words: why, naming the findings or test cases it rests on. -->

<!-- Write your justification below this line -->

All 15 code-based cases pass (T1–T15) after fixes 1 and 2, so nothing blocks a club demo. It is not plain Ready because
finding 2 (zero-width and look-alike names bypass the duplicate rule) and finding 9 (opening from `file://` silently
submits the name in the URL) are confirmed and open, and data disappears on reload. Conditions: serve it only over
`http://`, normalize names (NFKC, strip zero-width characters) before real use, and keep the organiser's list as the
source of truth until state is stored on a server.

---

## 10. Reflection

<!-- 150-200 words, in your own words, without the assistant: how useful the AI was, which of its
     suggestions were wrong, and what you verified yourself.
     Worthless: "The AI was very helpful and saved me a lot of time."
     Worth everything: "Claude (claude-sonnet-5-5) found that seats=2.5 was accepted (finding 1,
     confirmed by T5). It also claimed the counter could go negative; T7 showed it cannot." -->

<!-- Write your reflection below this line -->

Throughout  assignment, using Claude 5.5 Opus was highly efficient for rapid prototyping, but it perfectly demonstrated why AI-generated work cannot be trusted without rigorous manual verification. On one hand, the assistant was helpful in instantly structuring the modular JavaScript codebase and generating the nested spreadsheet formulas. On the other hand, it introduced subtle but critical gaps in core input validation and defensive programming that completely bypassed my initial test suite (T1–T14).
During the agentic review, I verified that the AI-built validation relied too heavily on generic parsing methods. Using Number() combined with Number.isInteger allowed non-digit strings like 0x2, 1e0, and +3 to be confirmed as valid seat reservations, breaking our exact feature contract. While the AI implied the core API was robust, I proved that calling reserve() directly with NaN or negative numbers corrupted the event state completely.
I manually investigated these vulnerabilities using custom probe scripts, verified the behavior in the browser, and deployed targeted regex and type guards to secure the application. This experience proved to me that while AI is an excellent tool for bootstrapping layouts and boilerplate, ensuring data integrity, strict contract adherence, and deep edge-case security still fundamentally requires human engineering oversight.

**Next improvement:** normalize names before the duplicate check (NFKC, remove zero-width and control characters, require a letter) and add test cases for them, which closes finding 2.

---

## 11. AI evidence appendix

At least **two** complete exchanges.

### 11.1 Exchange 1

| | |
| --- | --- |
| Tool and date | Claude (claude.ai agent session with a Linux sandbox), 2026-12-07 |
| Exact model | Claude Opus 5.5 |
| Prompt (summary) | "You are a student, complete SIS #06 in full", with the handout and my repo `UtroAme/se-practice`; the assistant first wrote the contract and T1–T14, committed them, then built the HTML/JS version (validate/logic/ui + `run-cases.mjs`) and the spreadsheet |
| Output I used | `code/*.js`, `code/index.html`, `code/style.css`, `code/run-cases.mjs`, the formulas in `lowcode/clubseat.ods` and `lowcode/formulas.md`, the screenshots |
| Problems I found in it | the first `validate.js` accepted `0x2`, `1e0`, `+3`, `2.0` as seats (finding 1, T15 FAIL); `reserve()` accepted −5 and NaN (finding 4); names with zero-width or look-alike letters bypass duplicates (finding 2); the spreadsheet was generated by a script, not built in a GUI, and its screenshots are PDF renders (§4.4) |
| Changes I made | fix 1 (digits-only seats) and fix 2 (guard in `reserve()`, `left <= 0`) after the review; added T15; documented the GUI/render limitation instead of calling it a real GUI build |
| Verification sources | `node run-cases.mjs` output (§6.3), the browser run in Chromium (`code-demo.png`), the values LibreOffice computed (`lowcode/csv/`), ESLint output (§7.3) |

### 11.2 Exchange 2

| | |
| --- | --- |
| Tool and date | Claude (claude.ai agent session), separate read-only *Explore* agent, 2026-12-07 |
| Exact model | Claude Opus 5.5 (the agent reported `claude-opus-5-5`) |
| Prompt (summary) | read-only review of `sis-06/code` against the contract in five areas (correctness, security, maintainability, testing, failure handling), with file:line, steps and severity; full text in §6.1 |
| Output I used | 15 candidate findings; 10 investigated in §6.2, findings 1, 4, 5 fixed, finding 6's suggested T15 added |
| Problems I found in it | it traced most inputs without running them (it says so); finding 8 (`form.name` after a rename) I could not confirm; finding 9 about `file://` was right but only matters when the page is opened wrongly; its "no XSS" note is a check, not a defect |
| Changes I made | none to its text (pasted unedited); I reproduced each finding with a probe script or the browser before labelling it, and wrote my own fixes rather than copying a rewritten file |
| Verification sources | `node probe.mjs` / `probe2.mjs` outputs (§6.3–6.4), Chromium `file://` run (URL `index.html?name=Dana&seats=2`), `git status --short` empty after the review |

### 11.3 Checks I am keeping as FAIL or ERROR

Use the same IDs as `known_fails` in `submission.yml`. Write `none` if the run is clean.

| Check | Why it stays |
| --- | --- |
| L16 | the reflection (§10) must be written by me without the assistant; it stays FAIL until I write it — remove this row and `known_fails` when done |
