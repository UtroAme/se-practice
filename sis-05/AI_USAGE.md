# AI Usage Disclosure — SIS #05

Required by the course academic policy (Generative AI use level **D — AI-integrated**).
You are responsible for the accuracy, testing and integrity of everything you submit,
including anything an AI tool produced.

| Tool | Exact model / plan | Used for | Which files it touched |
| --- | --- | --- | --- |
| Bolt.new | <!-- model shown in Bolt, or not displayed --> | read-only risk review (Task 4) | none intended — "do not modify files"; but commit `89adfbd` (empty root `package-lock.json`) appeared during the session, reverted in `605f1c9` (see report §5.1, R4) |
| Claude (claude.ai) | Claude Opus 5.5 | guidance step by step; repository map; project `README.md`; `AGENTS.md`; the Task 3 refactoring patch | `project/README.md`, `project/AGENTS.md`, `project/src/time.ts`, `project/src/time.test.ts`, imports in `App.tsx`, `explain.ts`, `booking.ts` (as patches I applied after reading the diff) |
| Claude (claude.ai) | Claude Opus 5.5 | Task 7 mitigations R2 and R6; audit evidence (§7.1); safeguard rows (§9.1); drafts of §11 and this file; English wording of my own notes | `project/src/deps.test.ts`, `project/tsconfig.json`, `project/package.json`, `project/package-lock.json` (via `npm install`), `.github/workflows/sis-05-ci.yml`, `project/README.md`, `project/AGENTS.md` |

**The risk review ran in a mode where the assistant could not modify files, and `git status` showed
no change afterwards:** no — Bolt was in Plan/Discuss mode and `git status` was clean, but a commit I did not make (`89adfbd`) was pushed during the Bolt session; I reverted it and recorded it as R4.

**Every finding in report.md §5.2 was labelled after I opened the file or ran the command myself:** yes

**Every change to `project/` was reviewed by me as a diff before I accepted it:** yes
<!-- Name anything you accepted without reading. -->
The regenerated `package-lock.json` (Task 7) was not read line by line; I checked it with `npm audit`, the R2 tests and `npm ci` from a clean copy.

**`AGENTS.md`: the assistant loaded it by itself / I pasted it / I did not use it with an assistant:**
Claude (claude.ai) does not load repository files by itself; the file was written in the same conversation, so its text was already in Claude's context. Bolt.new read it from the imported branch during the review.

**The weaknesses, the labels, the scores, the decisions and the reflection are my own judgement,
written by me:** yes — Claude translated my notes into English for §2.4, §4.1–4.3 and §5.2; the content and the labels are mine.

**Every output in report.md was pasted from a real run, unedited:** yes

**No real credentials, confidential data or personal data are anywhere in `sis-05/`:** yes

**Anything I accepted from the AI without fully understanding it:**
<!-- Name the file and the part. An honest entry here costs far less than a blank one that turns out to be untrue. -->
the exact dependency tree in package-lock.json

Signed: Tomiris Zhazykbayeva
Date: 2026-12-04
