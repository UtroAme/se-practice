# AI Usage Disclosure — TSIS #01

Required by the course academic policy (Generative AI use level **D — AI-integrated**).
You are responsible for the accuracy, testing and integrity of everything you submit,
including anything an AI tool produced. Every claim on your website is yours.

| Tool / platform | Exact model / plan | Used for | Which files it touched |
| --- | --- | --- | --- |
| Bolt.new | not displayed (mode "Standard"), free plan | first version (Task 4) | site/index.html, site/css/style.css, site/js/i18n.js, site/js/main.js, site/README.md, site/AGENTS.md (commit e81595f) |
| Claude (claude.ai) | Claude Opus 5.5 (claude-opus-5-5), free plan | agentic review (Task 7) and the fixes I decided on (R1–R11), the refactoring of main.js, the HTTPS redirect, cache version numbers, running and recording the tests I observed | site/index.html, site/css/style.css, site/js/i18n.js, site/js/main.js, site/.htaccess |
| Claude (claude.ai) | Claude Opus 5.5 (claude-opus-5-5), free plan | translations (Task 5): proposed corrections of the Kazakh / Russian texts that I confirmed; translating my Russian answers and my reflection into English for the report | site/js/i18n.js, report.md, ai-evidence.md |
| Claude (claude.ai) | Claude Opus 5.5 (claude-opus-5-5), free plan | the Bolt prompt, design files (sitemap, wireframes, PlantUML diagrams) from my requirements, formatting the report tables for the checker | design/, report.md §4–§9 |

**I used only free plans and free tokens; I bought no subscription, host or domain:** yes

**Every fact about me on the website is true, and I checked every sentence the AI wrote about me:** yes

**No student ID, home address, phone number, grades or documents are published:** yes

**I have permission for every photo or detail about another person on the site:** yes (there is no other person on the site)

**I reviewed every translation myself; automated translation only assisted:** yes

**Every important finding of the agentic review was verified by me before I acted on it:** yes

**The requirements, the privacy decisions, the design decisions, the test verdicts, the review
decisions and the reflection are my own judgement, written by me:** yes — I gave them in Russian
and Claude translated them into English and put them into the report tables; three user stories
(US-04, US-05, US-07) and the "What I did about it" column of §3.3 were proposed by Claude and
accepted by me.

**Every prompt and response in ai-evidence.md is pasted unedited, and every test result in report.md
was observed:** yes — the only change is that code fences inside responses are written as `'''`
so the markdown blocks stay valid (noted in each exchange).

**No credentials of any kind (hosting, e-mail, platform, test accounts) are anywhere in `tsis-01/`:** yes

**Anything I accepted from the AI without fully understanding it:**
<!-- Name the file and the part. You will be asked to explain your code at the defence. -->

site/.htaccess — the rewrite rule with `X-Forwarded-Proto`: I know it sends http:// visitors to
https://, but not every detail of the Apache syntax.

Signed: Tomiris Zhazykbayeva
Date: 2026-12-11
