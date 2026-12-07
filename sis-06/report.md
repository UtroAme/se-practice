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
| Input validation | | |
| Core logic | | |
| User-facing output | | |

### 3.2 Build and run

The commands, exactly as in `code/README.md`:

```text
(paste here)
```

### 3.3 Demonstration

<!-- Name the screenshot(s) in evidence/ (code-....png) and say what each shows. Write below this line -->

### 3.4 AI prompts, edits and my own decisions

**Kind:** `prompt` (what you asked), `edit` (a substantive change to the AI's output) or `decision`
(a choice you made yourself). At least three rows, at least one `prompt` and one `decision`.

| # | Kind | What | Why |
| --- | --- | --- | --- |
| 1 | | | |
| 2 | | | |
| 3 | | | |

---

## 4. Task 3 — low-code implementation

### 4.1 Platform

| | |
| --- | --- |
| Platform | |
| Plan (`free` and its name) | |
| Built-in AI used? (`no` / `yes`: what it generated) | |
| Export in `lowcode/` (the file names, or `none`: see `lowcode/README.md`) | |

### 4.2 Configuration

How each part of the contract (§2.3) is configured in the builder.

| Part | How I configured it |
| --- | --- |
| Inputs | |
| Rules | |
| Outputs | |
| Sample data | |
| Expressions | |

### 4.3 Restrictions and workarounds

| Restriction | Workaround |
| --- | --- |
| | |

### 4.4 Incomplete, mocked or simulated

<!-- Everything in the low-code version that is incomplete, mocked or simulated, clearly labelled.
     "None" only if it is true. Write below this line -->

---

## 5. Task 4 — common test suite

At least eight cases, T1–T8, written **before** either version was built. **Category:** `normal`,
`boundary`, `invalid`, `repeated`, `error`, every one at least once. **Verdict:** `PASS`, `FAIL`,
`SIMULATED` or `NOT RUN`. A simulated result is never `PASS`.

| ID | Category | Input | Expected | Code-based observed | Code verdict | Low-code observed | Low-code verdict |
| --- | --- | --- | --- | --- | --- | --- | --- |
| T1 | normal | 20 left; name `Aigerim`, seats `2` | CONFIRMED · `Reserved 2 seat(s) for Aigerim. Seats left: 18` · 18 left | | | | |
| T2 | normal | Aigerim holds 2 (18 left); `Dana`, `3` | CONFIRMED · `Reserved 3 seat(s) for Dana. Seats left: 15` · 15 left | | | | |
| T3 | boundary | 20 left; `Dana`, `5` (one past the maximum) | REJECTED · `Choose 1 to 4 seats` · 20 left | | | | |
| T4 | boundary | 20 left; `Dana`, `0` (one below the minimum) | REJECTED · `Choose 1 to 4 seats` · 20 left | | | | |
| T5 | invalid | 20 left; name empty, `2` | REJECTED · `Enter a name of 2 to 30 characters` · 20 left | | | | |
| T6 | invalid | 20 left; `Arman`, `2.5` | REJECTED · `Choose 1 to 4 seats` · 20 left | | | | |
| T7 | invalid | 20 left; `Arman`, `two` | REJECTED · `Choose 1 to 4 seats` · 20 left | | | | |
| T8 | repeated | Aigerim holds 2 (18 left); `Aigerim`, `1` (second submission) | REJECTED · `Aigerim already has a reservation` · 18 left | | | | |
| T9 | repeated | Aigerim holds 2 (18 left); `␠AIGERIM␠`, `2` (other case, spaces) | REJECTED · `AIGERIM already has a reservation` · 18 left | | | | |
| T10 | error | Org1–Org5 hold 4+4+4+4+2 (2 left); `Bolat`, `3` | REJECTED · `Only 2 seat(s) left` · 2 left | | | | |
| T11 | error | Org1–Org5 hold 4 each (0 left); `Bolat`, `1` | REJECTED · `The event is full` · 0 left | | | | |
| T12 | boundary | 20 left; a name of 31 letters `A`, `1` | REJECTED · `Enter a name of 2 to 30 characters` · 20 left | | | | |
| T13 | boundary | Org1–Org4 hold 4 each (4 left); `Bolat`, `4` (exactly the seats left) | CONFIRMED · `Reserved 4 seat(s) for Bolat. Seats left: 0` · 0 left | | | | |
| T14 | boundary | 20 left; `Al` (2 characters, shortest allowed), `1` | CONFIRMED · `Reserved 1 seat(s) for Al. Seats left: 19` · 19 left | | | | |

---

## 6. Task 5 — agentic code review

### 6.1 The review

How you made sure the assistant made no automatic changes, and what it was given:

<!-- Write below this line -->

What you sent, exactly:

```text
(paste here)
```

The answer, pasted unedited:

```text
(paste here)
```

### 6.2 The findings, investigated

At least **five**. **Area:** `correctness`, `security`, `maintainability`, `testing` or
`failure handling`. **Label:** `confirmed`, `plausible` or `unsupported`. A confirmed finding's
evidence names a file in `code/` or a test case (T1…).

| # | Finding (short) | Area | What I opened or ran | Label | Evidence or why not |
| --- | --- | --- | --- | --- | --- |
| 1 | | | | | |
| 2 | | | | | |
| 3 | | | | | |
| 4 | | | | | |
| 5 | | | | | |

### 6.3 The first fix

**Finding:** #?

**What I changed, and why:**

The diff (`git diff`), or `not feasible` and why:

```text
(paste here)
```

The re-test (the real output, or the T-cases run again and their results):

```text
(paste here)
```

### 6.4 The second fix

**Finding:** #?

**What I changed, and why:**

The diff (`git diff`), or `not feasible` and why:

```text
(paste here)
```

The re-test (the real output, or the T-cases run again and their results):

```text
(paste here)
```

---

## 7. Task 6 — security assessment

### 7.1 Threat model

| Element | For this application |
| --- | --- |
| Assets | |
| Trust boundaries | |
| Attack surfaces | |
| Likely misuse | |

### 7.2 Inspection

**Result:** `ok`, `issue` or `n/a`.

| Area | What I inspected | Result | Evidence |
| --- | --- | --- | --- |
| Input / output handling | | | |
| Injection or XSS | | | |
| Permissions | | | |
| Public sharing | | | |
| Secrets | | | |

### 7.3 SAST, DAST and SCA

| Kind | What it is, in my words | What I applied to this project | Result |
| --- | --- | --- | --- |
| SAST | | | |
| DAST | | | |
| SCA | | | |

### 7.4 Agent tool permissions and prompt-injection exposure

<!-- At least 30 words: what the coding assistant could read, run and change, and where text a
     user types could reach a model as instructions. Write below this line -->

---

## 8. Task 7 — compare the approaches

### 8.1 Time, in minutes

| Phase | Code-based | Low-code |
| --- | --- | --- |
| Setup | | |
| Implementation | | |
| Debugging | | |
| Testing | | |

### 8.2 Comparison matrix

Evidence, not opinions. **Test pass count** as `N/M`, exactly as your §5 table counts it.

| Criterion | Code-based | Low-code | Evidence |
| --- | --- | --- | --- |
| Test pass count | | | |
| Customization | | | |
| Maintainability | | | |
| Security controls | | | |
| Portability / versioning | | | |
| Cost | | | |

### 8.3 My selection

**Selected:** code-based / low-code

<!-- At least 40 words: why, for THIS feature, from the evidence above. Write below this line -->

---

## 9. Task 8 — final engineering decision

### 9.1 Summary

| | |
| --- | --- |
| Confirmed defects | |
| Fixes | |
| Remaining limitations | |
| Residual security risks | |

### 9.2 Release decision

**Decision:** Ready / Ready with conditions / Not ready

<!-- Keep one answer above. Ready is not allowed while a code-based case in section 5 is FAIL.
     Then at least 30 words: why, naming the findings or test cases it rests on. -->

<!-- Write your justification below this line -->

---

## 10. Reflection

<!-- 150-200 words, in your own words, without the assistant: how useful the AI was, which of its
     suggestions were wrong, and what you verified yourself.
     Worthless: "The AI was very helpful and saved me a lot of time."
     Worth everything: "Claude (claude-sonnet-5-5) found that seats=2.5 was accepted (finding 1,
     confirmed by T5). It also claimed the counter could go negative; T7 showed it cannot." -->

<!-- Write your reflection below this line -->

**Next improvement:**

---

## 11. AI evidence appendix

At least **two** complete exchanges.

### 11.1 Exchange 1

| | |
| --- | --- |
| Tool and date | |
| Exact model | |
| Prompt (summary) | |
| Output I used | |
| Problems I found in it | |
| Changes I made | |
| Verification sources | |

### 11.2 Exchange 2

| | |
| --- | --- |
| Tool and date | |
| Exact model | |
| Prompt (summary) | |
| Output I used | |
| Problems I found in it | |
| Changes I made | |
| Verification sources | |

### 11.3 Checks I am keeping as FAIL or ERROR

Use the same IDs as `known_fails` in `submission.yml`. Write `none` if the run is clean.

| Check | Why it stays |
| --- | --- |
| | |
