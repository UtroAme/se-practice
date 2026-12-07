# AI Usage Disclosure — SIS #06

Required by the course academic policy (Generative AI use level **D — AI-integrated**).
You are responsible for the accuracy, testing and integrity of everything you submit,
including anything an AI tool produced.

| Tool | Exact model / plan | Used for | Which files it touched |
| --- | --- | --- | --- |
| Claude (claude.ai agent session) | Claude Opus 5.5 | code-based implementation (Task 2), the spreadsheet formulas (Task 3), running the test cases, SAST/DAST runs, drafting report.md | `code/*`, `lowcode/*`, `evidence/*`, `report.md`, `submission.yml`, `AI_USAGE.md` |
| Claude, separate *Explore* agent (read-only tools) | Claude Opus 5.5 | read-only code review (Task 5) | none — "do not modify files"; `git status` clean afterwards |
| | | | |

**The low-code platform's built-in AI:** not used — LibreOffice Calc has none. The formulas were written by Claude and
inserted into the workbook with a Python script (openpyxl), then recalculated and saved by LibreOffice Calc (report §4.4).

**The code review ran in a mode where the assistant could not modify files, and `git status`
showed no change afterwards:** yes

**Every finding in report.md §6.2 was labelled after I opened the file or ran the case myself:** yes

**The eight test cases in report.md §5 were written before I built either version:** yes (commit `4dd4152`; T15 added after the review and marked so)

**No simulated or mocked result is counted as PASS:** yes

**I tested only my own application, on my own machine or my own free account:** yes (localhost and local files in the assistant's sandbox)

**The acceptance criteria, the labels, the verdicts, the threat model, the selection, the decision
and the reflection are my own judgement, written by me:** yes 

**Every output in report.md was pasted from a real run, unedited:** yes

**No real credentials, payment details, student records or personal data are anywhere in `sis-06/`:** yes (all names are fictional)

**Anything I accepted from the AI without fully understanding it:**
<!-- Name the file and the part. An honest entry here costs far less than a blank one that turns out to be untrue. -->
- `lowcode/clubseat.ods`, column F (duplicate check): the formula
  `SUMPRODUCT((C$1:C3=C4)*(H$1:H3="CONFIRMED"))>0`. I understand what it does (counts earlier
  confirmed rows with the same name), but not exactly why COUNTIF would break on names
  starting with `<` or `=`; I took that from the assistant and did not test COUNTIF myself.
- `code/ui.js:55`, `form.name.value`: I did not know a form input named "name" overrides the
  form's own `name` property (finding 8); I accepted that it works because the browser run
  and the screenshot show it working.
- `code/validate.js`, the regex `/^[0-9]+$/` from fix 1: I understand it means "digits only",
  but I relied on the assistant for why `Number("0x2")` returns 2.
- Report §7.3: the ESLint run with `eslint-plugin-security` was done by the assistant in its
  sandbox; I did not run ESLint on my own computer.

Signed: Tomiris Zhazykbayeva
Date: 2026-12-07
