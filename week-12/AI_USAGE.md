# AI Usage Disclosure — Week 12

Required by the course academic policy (Generative AI use level **D — AI-integrated**).
You are responsible for the accuracy, testing and integrity of everything you submit,
including anything an AI tool produced.

| Tool | Exact model / plan | Used for | Which files it touched |
| --- | --- | --- | --- |
| Claude (claude.ai agent with a shell, Claude Code harness) | Claude Opus 5.5 (claude-opus-5-5) | the code-based build, with the deck's implementation prompt (Task 3) | `app/src/validation.ts`, `app/src/availability.ts`, `app/src/availability.test.ts`, `app/src/App.tsx`, `app/src/index.css` |
| Google Sheets built-in AI (Gemini) | not used | the low-code build: the builder's own AI, if you used it (Task 4) | none. The sheet's formulas were written by Claude (same session) and entered into my sheet through the desktop app's browser; files in `lowcode/` |
| Claude | Claude Opus 5.5 (claude-opus-5-5) | the comparison, with the deck's comparison prompt (Part 8) | none — a chat |

**Every file the assistant changed in Task 3 was reviewed by me before I accepted it (§4.4):** yes
<!-- Name anything you accepted without reading. -->

**The contract and T1–T8's expected results were committed before either build:** yes

**No booking rule was changed to make one build pass:** yes

**No simulated, mocked or hand-typed result is counted as a PASS in §6:** yes

**I tested only my own builds and my own account in §8:** yes

**I labelled every claim in §9.3 after checking it myself:** yes

**I used another assistant as well (to explain an error, to draft text in lab-report.md, …):** yes
<!-- If "yes": which one, the exact model, and for which section. -->
The same Claude Opus 5.5 session also ran the tests (vitest, the page in a headless browser, the sheet in the desktop app's browser), took the screenshots and drafted lab-report.md §1–§9 and submission.yml. §10 (the reflection) is written by me. I asked Claude only to check it against the report: it pointed out one sentence that did not match §9.3 (removed) and asked me to re-run the 10:30 / 60 / blocked case on my sheet and `git diff f7a7386 -- week-12/app/src/booking.ts` myself before claiming them, which I did; the last clause was adjusted to say the code side was checked by its unit test.

**Every terminal output in lab-report.md was pasted from a real run, unedited:** yes

**Anything I accepted from the AI without fully understanding it:**
<!-- Name the file and the part. An honest entry here costs far less than a blank one that turns out to be untrue. -->
`lowcode/check-sheet.tsv`, cell B12: the IFERROR(IFS(...FILTER...)) message formula; I checked its output on T1–T8 and the 24:00 case but did not study how IFS evaluates FILTER when there is no overlap.

Signed: Tomiris Zhazykbayeva
Date: 2026-12-06
