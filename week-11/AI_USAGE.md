# AI Usage Disclosure — Week 11

Required by the course academic policy (Generative AI use level **D — AI-integrated**).
You are responsible for the accuracy, testing and integrity of everything you submit,
including anything an AI tool produced.

| Tool | Exact model / plan | Used for | Which files it touched |
| --- | --- | --- | --- |
| Bolt.new | not displayed | the feature: mock adapter, explain.ts, the button (Task 3) | `app/src/explain.ts`, `app/src/explain.test.ts`, `app/src/booking.ts`, `app/src/App.tsx`, `app/src/index.css` |
| Qoder | Qwen3.8-Flash | the three prompts compared (Task 4) | none — a fresh chat per prompt |
| Qoder | Qwen3.8-Flash | read-only agentic review (Task 6) | none — "Do not edit files" |
| Bolt.new | not displayed | the two fixes (Task 7) | `app/src/explain.ts`, `app/src/App.tsx` |

**Every file the assistant changed in Task 3 was reviewed by me before I accepted it (§4.2):** yes 
<!-- Name anything you accepted without reading. -->

**No API key, token or provider call is anywhere in `app/src/`:** yes

**The review in Task 6 ran in a mode where the assistant could not edit, and `git status` showed no
change afterwards:** yes 
<!-- If it edited anything, say what and how you undid it. -->

**I labelled every finding in §7.3 after verifying it myself:** yes

**I used another assistant as well (to explain an error, to draft text in lab-report.md, …):** yes
<!-- If "yes": which one, the exact model, and for which section. -->
I used an AI assistant to help format and draft the text in `lab-report.md` and `AI_USAGE.md` (Sections 3, 5, 7, 8, and 10), but I verified all facts, ran the tests myself, and double-checked the code.

**Every terminal output in lab-report.md was pasted from a real run, unedited:** yes

**I can explain how explainAvailability handles a timeout and a contradicting answer, without the
assistant:** yes 

**Anything I accepted from the AI without fully understanding it:**
<!-- Name the file and the part. An honest entry here costs far less than a blank one that turns out to be untrue. -->
none

Signed: Tomiris Zhazykbayeva
Date: 2026-11-29
