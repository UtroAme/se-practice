# Week 11 — Lab report

**Name:** Tomiris Zhazykbayeva 
**Group:** CSCI-2208
**Date:** 2026-11-29

Fill in every section. **Do not delete, rename or renumber the headings.** The checker and the
grader find your answers by them. You can add rows to any table, but never remove its header.

---

## 1. Setup

| | |
| --- | --- |
| Assistant I built the feature with (tool) | Bolt.new |
| Its exact model (with its version, or `not displayed`) | not displayed |
| Assistant I reviewed with (tool) | Qoder |
| Its exact model (with its version, or `not displayed`) | Qwen3.8-Flash |
| Starting point (`week-10` or `week-08`) | week-08 |
| Baseline commit — the checkpoint of Part 0 | 8623167 |
| Where I ran the tests (Bolt terminal / my computer / Codespace) | my computer |
| Vitest version (the `RUN  v…` line of a run) | 3.2.4 |

---

## 2. Task 1 — the baseline

### 2.1 The project's commands

Run each command in `week-11/app/` before any change. **Exists:** `yes` or `no`. **Result:**
`pass`, `fail`, `missing` or `not run`.

| Command | Exists | Result | Note |
| --- | --- | --- | --- |
| `npx vitest run` | yes | pass | 19 tests passed |
| `npm run build` | yes | fail | TypeScript errors in booking.test.ts |
| `npm run lint` | no | missing | lint script is missing in package.json |

### 2.2 The baseline test run

The **real** output of `npx vitest run` in `week-11/app/`, before any change:

```text
 RUN  v3.2.4 C:/Users/user/Desktop/kbtu/se-practice/week-11/app

 ✓ src/booking.test.ts (19 tests) 3ms
   ✓ canBook > AC1 - interval shape, start strictly after now, inside the day > T02 AC1: rejects a slot that starts exactly at now 1ms
   ✓ canBook > AC1 - interval shape, start strictly after now, inside the day > T03 AC1: rejects a zero-duration slot 0ms
   ✓ canBook > AC1 - interval shape, start strictly after now, inside the day > T04 AC1: rejects a reversed interval 0ms
   ✓ canBook > AC1 - interval shape, start strictly after now, inside the day > T05 AC1: rejects a slot ending past the end of the day 0ms
   ✓ canBook > AC1 - interval shape, start strictly after now, inside the day > X1 AC1: accepts a slot ending exactly at the end of the day 0ms
   ✓ canBook > AC2 - maximum slot length > T06 AC2: accepts exactly 120 minutes 0ms
   ✓ canBook > AC2 - maximum slot length > T07 AC2: rejects 121 minutes 0ms
   ✓ canBook > AC3 - blocked calendar > T13 AC3: rejects an otherwise bookable slot when blocked 0ms
   ✓ canBook > AC4 - overlap with existing bookings > T01 AC4: accepts a slot touching a booking on its end 0ms
   ✓ canBook > AC4 - overlap with existing bookings > T08 AC4: accepts a slot touching a booking on its start 0ms
   ✓ canBook > AC4 - overlap with existing bookings > T09 AC4: rejects a partial overlap 0ms
   ✓ canBook > AC4 - overlap with existing bookings > T10 AC4: rejects a slot that contains a booking 0ms
   ✓ canBook > AC4 - overlap with existing bookings > T11 AC4: rejects a slot inside a booking 0ms
   ✓ canBook > AC4 - overlap with existing bookings > T12 AC4: rejects a slot identical to a booking 0ms
   ✓ canBook > AC4 - overlap with existing bookings > T14 AC4: accepts a slot when there are no bookings 0ms
   ✓ canBook > AC4 - overlap with existing bookings > X2 AC4: accepts a slot boxed in by bookings on both sides 0ms
   ✓ canBook > AC5 - pure decision, booking data unchanged > AC5: returns true and leaves bookings untouched 0ms
   ✓ BUG-A: a request that touches existing bookings on both sides is Available 0ms
   ✓ BUG-B: canBook on an Available request does not change the bookings 0ms

 Test Files  1 passed (1)
      Tests  19 passed (19)
   Start at  13:40:55
   Duration  360ms (transform 33ms, setup 0ms, collect 33ms, tests 3ms, environment 0ms, prepare 132ms)
```

### 2.3 What I located

| What | Where (file, and the function or component name) |
| --- | --- |
| The availability function | src/booking.ts, canBook |
| The UI component | src/App.tsx |
| The repository instructions | none (from week-08) |

---

## 3. Task 2 — the feature, defined before the code

### 3.1 The user story

<!-- The deck's sentence, exactly. -->
As a student, I want a short explanation of room availability so I understand the decision.

### 3.2 The contract

One row per field. **Validation** is what you reject, and how.

| Field | Direction | Type / format | Validation |
| --- | --- | --- | --- |
| `roomLabel` | input | string | 1–60 characters after trimming. Reject if empty or too long. |
| `start` | input | string "HH:MM" | Must be a valid time format (HH:MM). Reject if not a valid time or if it is in the past. |
| `end` | input | string "HH:MM" | Must be a valid time format (HH:MM). Reject if not valid or if it is before or equal to `start`. |
| `isAvailable` | input | boolean | Must exactly match the deterministic `canBook` result. Reject if it contradicts the checker. |
| `reasonCode` | input | enum string | Must be one of the six exact codes from `booking.ts`: `available`, `invalid_time`, `past_time`, `too_long`, `room_blocked`, `overlap`. |
| `explanation` | output | string | Not empty, ≤ 280 characters, ≤ 2 sentences, agrees with `isAvailable`, names no time not in the request. Reject and use fallback if invalid. |

### 3.3 Acceptance criteria and failure behaviour

F1–F5 (README §3.4), then what the student sees in each failure:
F1 Existing availability and overlap rules remain unchanged.
F2 The explanation agrees with the deterministic result; no invented booking details.
F3 Empty, malformed or overly long input is rejected.
F4 API timeout, error or unavailable key produces a safe fallback.
F5 A user can distinguish generated explanation from confirmed booking status.

<!-- Write below this line -->

| Failure | What the student sees |
| --- | --- |
| Invalid input (empty, malformed, too long) | An error message saying the input is invalid (validation happens before the adapter is called). |
| The model times out | The safe fallback text explaining the deterministic reason (e.g., "Unavailable: overlaps with another booking"). |
| The model fails (error, no key) | The same safe fallback text. |
| The model's answer contradicts the decision, or invents a detail | The explanation is discarded and replaced by the safe fallback text. |

### 3.4 The flow

A written flow with arrows (`->`), or a diagram in a code block. Name your checker function and the
adapter, and say which one decides availability.

```text
student input -> validation -> canBook / availabilityReason -> { isAvailable, reasonCode }
                                                                     |
              UI <- validated explanation <- adapter (mock or server-side model)
```

---

## 4. Task 3 — build it with an AI assistant

### 4.1 The implementation prompt and the answer

What you sent, exactly (the deck's prompt, and the contract if you sent it):

```text
Act as a software engineer. Extend the existing Smart Campus checker with an optional explanation feature. Preserve all booking rules and tests. The deterministic checker must remain authoritative. First, implement a mock adapter, validate inputs and outputs, handle failures gracefully, and describe each changed file. Do not add login, a database, real personal data, or client-side API secrets.
```

The assistant's answer, pasted unedited (its description of each changed file is enough if the code
is long):

```text
I'll start by exploring the existing project structure to understand the current Smart Campus checker.

I have a clear picture of the project. Now let me check the package config, the CSS, and the feature checker to know exactly what to build.

Now I have the full picture. The task is to add an optional "Explain availability" feature to the Smart Campus checker. Let me set up my plan and implement it.

All 34 tests pass and the build compiles. Here's a summary of what I built and each changed file.

## What changed

**`app/src/booking.ts`** — Added the six reason codes (`invalid_time`, `past_time`, `too_long`, `room_blocked`, `overlap`, `available`) via a new `availabilityReason` function, plus the `Interval` and `BookingRequest` types. `canBook` now delegates to `availabilityReason` so the rules live in one place, but its observable behaviour is unchanged — all 19 original booking tests still pass.

**`app/src/explain.ts`** (new) — The explanation module: the input/output contract, `validateInput` (rejects empty, malformed, overly long, and out-of-order times), `validateOutput` (rejects empty, >280 chars, more than two sentences, contradictions of availability, and invented times), `mockAdapter` (builds a sentence from the reason code, no network or key), `fallbackExplanation` (the deterministic fallback), `explainAvailability` (validates, calls the adapter with a `setTimeout` timeout, validates the result, and returns the fallback on timeout, error, or invalid output — never changing `isAvailable`), and `SYSTEM_INSTRUCTION` (the prompt a real server-side model would receive).

**`app/src/explain.test.ts`** (new) — 15 tests covering E1–E9 (available, overlap, blocked, invalid time, past time, empty input, long input, timeout, simulated failure) plus F1/F2 and validation checks. Each failure case uses a fake adapter written in the test file.

**`app/src/App.tsx`** — Added an "Explain availability" button, a "Simulate API failure" checkbox (to demonstrate the fallback), and a clearly separated explanation panel labelled *"Generated explanation (mock/fallback), not a booking decision"* (F5). The deterministic check still decides availability; the explanation only describes it.

**`app/src/index.css`** — Styled the explanation block and its *generated* label so it's visually distinct from the status line.

No login, database, real personal data, or client-side API secrets were added. The mock adapter is the only adapter in `src/` — a real model would live server-side and is not included.
```

### 4.2 Every changed file, decided

**Decision:** `accept`, `modify` or `reject`.

| File | What the assistant changed | Decision | Why |
| --- | --- | --- | --- |
| `app/src/booking.ts` | Added `availabilityReason`, exported types, delegated `canBook`. | accept | The behavior of `canBook` is unchanged, old tests pass, and it fixes the missing TS types export. |
| `app/src/explain.ts` | Created the explain module with mock adapter, timeout, fallback, validation. | accept | Meets all contract requirements (X1-X3), no provider SDKs or secrets. |
| `app/src/explain.test.ts` | Added 15 tests covering E1-E9 and timeouts. | accept | Fulfills the test requirements (S2) and covers all required failure cases. |
| `app/src/App.tsx` | Added button, failure checkbox, and "generated" label. | accept | Fulfills F5 and provides an easy way to test the fallback on the UI. |
| `app/src/index.css` | Added styles for the explanation block. | accept | Necessary for the UI distinction required by F5. |

### 4.3 The adapter

| | |
| --- | --- |
| The mock adapter (its name in `explain.ts`) | `mockAdapter` |
| The timeout (milliseconds) | 2000 |
| A real-model adapter too? (`no`, or `yes` and where it runs, and where its key lives) | no |

---

## 5. Task 4 — prompt engineering

### 5.1 Three instructions

```text
A: (paste here)
```

```text
B: (paste here)
```

```text
C: (paste here)
```

### 5.2 The three inputs and the answers

The same three JSON inputs (`available`, `overlap`, `room_blocked`), sent after each prompt in a fresh
chat, and the answers, unedited:

```text
(paste here)
```

### 5.3 The comparison

**Clarity** and **consistency:** 1 (poor) to 3 (good). **Agrees with the facts:** `yes` or `no`.
**Invented:** what it made up (a time, a booking, a person), or `nothing`.

| Prompt | Clarity | Consistency | Agrees with the facts | Invented |
| --- | --- | --- | --- | --- |
| A | | | | |
| B | | | | |
| C | | | | |

### 5.4 The one I chose

**Chosen:** A / B / C

<!-- Why, from the table above. Then confirm it is in explain.ts as SYSTEM_INSTRUCTION. -->

---

## 6. Task 5 — tests

### 6.1 The test cases

**Verdict:** `pass`, `fail` or `not run`. **How:** the Vitest test title, or `manual` and what you did.

| ID | Case | Expected | Observed | Verdict | How |
| --- | --- | --- | --- | --- | --- |
| E1 | available | `available`; explanation says available | `available`; explanation agrees | pass | `E1: available slot yields an affirmative explanation` |
| E2 | overlap | `overlap`; explanation says unavailable, mentions the overlap | `overlap`; explanation agrees | pass | `E2: overlap yields a negative explanation` |
| E3 | blocked room | `room_blocked` | `room_blocked`; explanation agrees | pass | `E3: blocked room yields a negative explanation` |
| E4 | invalid time | `invalid_time` | `invalid_time`; input rejected | pass | `E4: invalid time yields an invalid_time reason` |
| E5 | past time | `past_time` | `past_time`; input rejected | pass | `E5: past time yields a past_time reason` |
| E6 | empty input | rejected before the adapter is called | Rejected | pass | `E6: empty room label is rejected` |
| E7 | long input | rejected | Rejected | pass | `E7: overly long room label is rejected` |
| E8 | timeout | the fallback, within the timeout | Fallback returned | pass | `E8: an adapter that never answers times out into the fallback` |
| E9 | simulated API failure | the fallback | Fallback returned | pass | `E9: an adapter that throws produces the fallback` |
| UI | the UI never changes the deterministic decision | `isAvailable` remains from `canBook` | Checked on page; status doesn't change | pass | manual — clicked Explain and checked the status line |

### 6.2 The run after the feature

The real output of `npx vitest run` with `explain.test.ts` in place (before the review fixes):

```text
(paste here)
```

### 6.3 Screenshots

| File | What it shows |
| --- | --- |
| `evidence/explain-available.png` | |
| `evidence/explain-fallback.png` | |

---

## 7. Task 6 — the agentic code review

### 7.1 The reviewer and its context

Where it ran, how you made sure it could not edit, and what you gave it (the diff, README,
`AGENTS.md`, the criteria):

<!-- Write below this line -->

### 7.2 The review prompt and the answer

What you sent, exactly (the deck's prompt):

```text
(paste here)
```

The reviewer's answer, pasted unedited:

```text
(paste here)
```

### 7.3 The findings, verified

At least **three**; at least **two** `confirmed`. **Category:** `correctness`, `security`,
`maintainability`, `performance` or `tests`. **Severity:** `high`, `medium` or `low`. **Found by:**
`reviewer`, `me` or `both`.

| ID | Finding (short) | Category | Severity | File | How I verified it | Label | Found by |
| --- | --- | --- | --- | --- | --- | --- | --- |
| V1 | | | | | | | |
| V2 | | | | | | | |
| V3 | | | | | | | |

### 7.4 My own inspection, and the linter

What you checked by hand that the reviewer did not, and which of these findings a linter would have
caught and which it could not:

<!-- Write below this line -->

---

## 8. Task 7 — repair and regression-test

### 8.1 The first fix

**Finding:** V?

**Why it is necessary:**

**What I rejected from the assistant's proposal, and why:**

The diff (`git diff`):

```text
(paste here)
```

### 8.2 The second fix

**Finding:** V?

**Why it is necessary:**

**What I rejected from the assistant's proposal, and why:**

The diff (`git diff`):

```text
(paste here)
```

### 8.3 The final run

The real output of the **full** suite after both fixes: the old booking tests and the feature tests
together. Every test must pass.

```text
(paste here)
```

### 8.4 Ready for demonstration?

**Ready:** yes / no

**What remains unresolved:**

<!-- Write below this line -->

---

## 9. Checks I am keeping as FAIL or ERROR

Use the same IDs as `known_fails` in `submission.yml`. Write `none` if the run is clean.

| Check | Why it stays |
| --- | --- |
| | |

---

## 10. Reflection

<!-- 80-150 words, in your own words, without the assistant: what the AI generated, what you
     verified, and what you changed. Name at least one finding ID (V1...) and one test ID (E1...).
     Worthless: "AI helped me build the feature faster and the review was useful."
     Worth everything: "Bolt wrote explain.ts and put a fetch to the OpenAI API in App.tsx with a
     VITE_ key; I rejected that file and kept the mock (X4). The reviewer's V3, 'prompt injection
     through roomLabel', was unsupported: the label comes from a fixed list. E8 failed at first
     because the timeout was never armed; V1 was confirmed by a test that failed before the fix." -->

<!-- Write your reflection below this line -->
