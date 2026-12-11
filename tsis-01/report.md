# TSIS #01 — Report: Vibe-Coded Personal Website

**Name:** Tomiris Zhazykbayeva
**Group:** CSCI-2208
**Date:** 2026-12-10

Fill in every section. **Do not delete, rename or renumber the headings.** The checker and the
grader find your answers by them. You can add rows to any table, but never remove its header.

---

## 1. Setup

| | |
| --- | --- |
| Vibe-coding platform and plan (`free` and its name) | Bolt.new, free plan (free tokens only) |
| Assistant (tool) | Bolt (the built-in agent of Bolt.new) |
| Exact model (with its version, or `not displayed`) | not displayed (Bolt only shows the mode "Standard") |
| Stack (HTML/CSS/JS, PHP, React…, and any CSS framework) | HTML5, CSS3 and vanilla JavaScript, no CSS framework, no build step |
| Languages of the site (Kazakh, Russian, English; a mother tongue in place of one: say which) | Kazakh, Russian, English |
| Hosting (InfinityFree, the subdomain) | InfinityFree, free subdomain utroame-portfolio.infinityfree.io |

---

## 2. Task 1 — requirements baseline and Agile plan

### 2.1 Baseline

| | |
| --- | --- |
| Target audience | Friends, groupmates and people from the internet (for example players I meet in online games) |
| User goals | Learn about my interests and skills; find how to contact me to work together (help with 3D modeling, ideas for a game) or simply to play games together |
| Scope | A one-page personal profile site in Kazakh, Russian and English: a profile panel on the left (banner, emblem, name, age, KBTU, school, major, course, short description, contacts) and tabs on the right (skills, languages, hobbies, games I play now, project and plans), plus a privacy statement |
| Constraints | Free InfinityFree hosting (static files only); free Bolt.new tokens only, nothing bought; plain HTML/CSS/JS; three languages; deadline 11 December 2026, 23:59 |
| Risks | Not finishing on time; mistakes in the translations; if something breaks, fixing it takes extra time I do not have |
| Exclusions | My home address, my phone number, my photo, my student ID and my grades; no login and no user accounts |

### 2.2 Requirements

At least 8 functional requirements:

| ID | Functional requirement |
| --- | --- |
| FR-01 | The left profile panel shows a banner with my own emblem, my name, "3rd year, Information Systems, SITE, KBTU" |
| FR-02 | The profile panel shows a short description of me with my age (19) |
| FR-03 | The Skills tab shows my programming skills as percentage bars: Python 70 %, SQL 80 %, Java 70 %, Blender 70 %, C++ 30 % |
| FR-04 | The Skills tab shows the languages I speak with their level: Kazakh native, Russian conversational, English B1, Chinese A1 |
| FR-05 | The Hobbies tab shows my interests: 3D modeling in Blender, books, analysing the lore of games (FNAF), learning Chinese |
| FR-06 | The Games tab lists the games I play now as text (The Outlast Trials, Tomb Raider, Roblox, Teamfight Tactics) and links to my Steam profile steamcommunity.com/id/UtroAme |
| FR-07 | The Projects tab shows my data-mining project EdgeGuard IIoT IDS with a link to its GitHub repository, and my future plans (data analyst / data mining or game development) |
| FR-08 | The contacts are in the left panel, in place of Discord's "integrations": Telegram @UtroAme, GitHub UtroAme, my KBTU e-mail t_zhazykbayeva@kbtu.kz and my personal e-mail Xorosh4elovek@gmail.com |
| FR-09 | A KK / RU / EN switch in the navigation bar changes every text of the site and keeps the visitor on the same tab |
| FR-10 | A navigation bar on the right switches between the tabs Skills, Hobbies, Games, Projects |
| FR-11 | The page shows a short privacy statement in the footer: what is published and what is not |
| FR-12 | (could) The Hobbies tab links to my Blender models (Sketchfab or a Google Drive folder) |

At least 6 non-functional requirements. **Quality:** responsiveness, usability, accessibility,
privacy, security, performance, maintainability: all seven covered between them.

| ID | Quality | Non-functional requirement (measurable) |
| --- | --- | --- |
| NFR-01 | Responsiveness | The site works from 360 px to 1920 px wide with no horizontal scroll; below 768 px the left panel and the tabs stack in one column |
| NFR-02 | Usability | The contacts are visible on the first screen with 0 clicks on desktop, and the language switch is always visible in the navigation bar |
| NFR-03 | Accessibility | Lighthouse Accessibility score is 90 or more; every image has an `alt`; the tabs and the language switch work with the keyboard |
| NFR-04 | Privacy | No home address, phone number, photo, student ID or grades anywhere in `site/` (checker W3 passes) |
| NFR-05 | Security | The site is served only over HTTPS; it has no form and no login; e-mail addresses are not written as plain text in the HTML (they are assembled by JavaScript) so that simple bots cannot collect them |
| NFR-06 | Performance | The deployed page loads in 2 seconds or less and Lighthouse Performance is 90 or more; the whole site is under 1 MB |
| NFR-07 | Maintainability | All texts of the three languages are in one file (`site/js/i18n.js`), grouped by key, so a phrase is changed in one place; no page is copied per language |

### 2.3 User stories and acceptance criteria

At least 6 stories:

| ID | As a … I want … so that … |
| --- | --- |
| US-01 | As a foreign player I met in a game, I want to switch the site from Russian to English so that I can read about the person I play with |
| US-02 | As a friend, I want to open my 3D models from the site so that I can show them to other people |
| US-03 | As a groupmate, I want to find Tomiris's contacts quickly so that I can message her |
| US-04 | As a Kazakh-speaking visitor, I want to switch to Kazakh and stay on the same tab so that I do not lose my place |
| US-05 | As a visitor on a phone, I want the site to fit my screen so that I can read it without zooming |
| US-06 | As a gamer, I want to see what games Tomiris plays now and her Steam profile so that we can play together |
| US-07 | As a possible teammate, I want to see her project and plans so that I know if we can work together |

At least one criterion per story, in Given / When / Then:

| ID | Story | Given | When | Then |
| --- | --- | --- | --- | --- |
| AC-01 | US-01 | the site is open in Russian | the visitor clicks EN | the navigation, headings, texts, buttons and the page title are in English and `<html lang="en">` |
| AC-02 | US-02 | the Hobbies tab is open | the visitor clicks the link to my 3D models | the models page (Sketchfab or Google Drive) opens in a new tab |
| AC-03 | US-03 | the page has just loaded on a desktop | the visitor looks at the left panel | Telegram, GitHub and both e-mails are visible without any click, and each opens the right app or page |
| AC-04 | US-04 | the Games tab is open in Russian | the visitor clicks KK | the Games tab stays open, all its text is in Kazakh and `<html lang="kk">` |
| AC-05 | US-05 | a phone screen 360 px wide | the visitor opens the site | the panels are in one column, there is no horizontal scroll and the tabs can be tapped |
| AC-06 | US-06 | the site is open | the visitor opens the Games tab | the games I play now are listed and the Steam link opens my Steam profile in a new tab |
| AC-07 | US-07 | the site is open | the visitor opens the Projects tab and clicks EdgeGuard | the GitHub repository UtroAme/edgeguard-iiot-ids opens in a new tab |

### 2.4 Backlog

**Priority:** `must`, `should` or `could`. **Iteration:** 1, 2, … (at least two).

| Item | Stories / requirements | Priority | Iteration | Status |
| --- | --- | --- | --- | --- |
| Base layout: left profile panel and right tabs | FR-01, FR-10, US-05, NFR-01 | must | 1 | planned |
| Profile text, age and contacts | FR-02, FR-08, US-03, NFR-02, NFR-05 | must | 1 | planned |
| Skills and languages | FR-03, FR-04 | must | 1 | planned |
| Hobbies | FR-05 | must | 1 | planned |
| KK / RU / EN switch with all texts in i18n.js | FR-09, US-01, US-04, NFR-07 | must | 1 | planned |
| Privacy statement | FR-11, NFR-04 | must | 1 | planned |
| Visual design: purple card style, emblem, animations | FR-01, NFR-03 | should | 2 | planned |
| Games tab and Steam link | FR-06, US-06 | should | 2 | planned |
| Project and plans | FR-07, US-07 | should | 2 | planned |
| Deployment on InfinityFree over HTTPS | NFR-05, NFR-06 | must | 2 | planned |
| Link to my Blender models | FR-12, US-02 | could | 2 | planned |

### 2.5 Checkpoints

The commit you pushed for each checkpoint, and what changed since the previous one. *Questions asked*
is optional: a question you asked me, and the answer, if any.

| Checkpoint | Date | Commit | Questions asked | What changed |
| --- | --- | --- | --- | --- |
| CP1 Requirements | 2026-12-10 | e0c3949 | none | Baseline, 12 FR, 7 NFR covering the seven qualities, 7 user stories with Given / When / Then criteria, backlog in 2 iterations, content inventory, privacy decisions, five risks, contact method |
| CP2 Design | 2026-12-10 | 3cea725 | none | Sitemap, desktop and mobile wireframes, use-case and component diagrams in PlantUML, architecture with the language switch, three design decisions; FR-06 now lists the games, FR-08 the two e-mail addresses |
| CP3 Prototype | 2026-12-10 | adfd7a0 | none | First AI output from Bolt committed unchanged (e81595f); clean-up of Vite leftovers and Bolt meta tags; §4.5 and §5 filled; the site uploaded to InfinityFree htdocs and opened over HTTPS at https://utroame-portfolio.infinityfree.io (first load in my Chrome showed a cached 403 from before the upload; it worked after the upload) |
| CP4 Quality | 2026-12-10 | 9af6749 | none | Agentic review R1–R12 with my decisions (7 accepted, 2 corrected, 3 rejected) and the fixes: translated name, badges and meta line, Kazakh typo and surname spelling, `div` instead of `header` around `main`, CSP, favicon request removed, i18n.js guard, nav label; §8 filled; executed tests, automated checks and translations table |
| CP5 Launch | 2026-12-11 | CP5_HASH | none | After CP4 (9af6749) and its follow-up 51c89ad (refactor, HTTPS redirect, T-16): screenshots in evidence/, the launch record §9, the reflection §10, AI_USAGE.md, submission.yml, release tag tsis-01-release |

---

## 3. Task 2 — content, privacy and ethics

### 3.1 Content inventory

Every page section, photograph, icon, certificate or external item. **kk / ru / en:** `yes` when that
language version exists (`n/a` for an image without text).

| Item | kk | ru | en | Source and owner | Licence or permission |
| --- | --- | --- | --- | --- | --- |
| Profile panel texts (name, age, course, school, major, description) | yes | yes | yes | Written by me (Tomiris); owner: me | My own content |
| Skills and languages | yes | yes | yes | My own self-assessment; owner: me | My own content |
| Hobbies and the list of games I play | yes | yes | yes | Written by me; game titles belong to their publishers and are used as names only | Titles as text only, no cover art or logos |
| Emblem and banner decoration (SVG and CSS) | n/a | n/a | n/a | Generated by Bolt.new for this site; owner: me | Original generated graphic, no third-party character |
| Contact icons (Telegram, GitHub, e-mail, Steam) | n/a | n/a | n/a | Recorded in §4.5 after generation | Licence recorded in §4.5 |
| EdgeGuard IIoT IDS project card | yes | yes | yes | My own GitHub repository UtroAme/edgeguard-iiot-ids; owner: me | My own project |
| Privacy statement | yes | yes | yes | Written by me; owner: me | My own content |
| Link to my Blender models (could) | yes | yes | yes | My own models on Sketchfab or Google Drive; owner: me | My own work |

### 3.2 Personal details

**Decision:** `public`, `private` (behind real authentication) or `omitted`. At least one `omitted`.

| Detail | Decision | Why |
| --- | --- | --- |
| Full name | public | The site is about me; people need to know who I am |
| Age (19) | public | Helps visitors understand who I am; it does not identify where I live |
| KBTU, SITE, Information Systems, 3rd year | public | It is my education, the brief asks for it |
| Telegram @UtroAme | public | My Telegram does not show my phone number or other private data |
| GitHub UtroAme | public | It shows my projects and is already public |
| KBTU e-mail and personal e-mail | public | A contact that shows no address or phone; assembled by JavaScript against bots |
| Steam profile | public | So people can play together with me |
| Home address | omitted | Private, not needed by any visitor |
| Phone number | omitted | Private; Telegram is enough to contact me |
| My photo | omitted | I do not want to publish it now |
| Student ID and grades | omitted | Private identifiers, forbidden by the brief |

No other person is on the site, so no permission was needed.

### 3.3 Privacy and ethical risks

| Risk | What could go wrong on my site | What I did about it |
| --- | --- | --- |
| Oversharing | My address, phone or photo could appear, or a contact could reveal my phone number | They are excluded (§3.2); Telegram shows only my username; the checker W3 looks for phone numbers and IDs |
| Copyright | Game cover art, game characters or a copied template could be used without permission | Game titles as text only; my own emblem instead of any character; every reused part named with its licence in §4.5 |
| False claims | The AI could invent awards, projects or skills I do not have, or raise my skill levels | Skill percentages are my own estimate, languages use CEFR levels; I read every sentence and remove anything that is not true |
| Bias in generated text | AI text and translations could sound generic, exaggerated or unnatural in Kazakh or Russian | I review the Kazakh and Russian texts myself and remove generic praise; the English is checked in the user test |
| Account security | My InfinityFree, GitHub or Bolt account could be stolen and the site changed | Strong unique passwords, 2FA on GitHub, no password or key committed to the repository |

### 3.4 Contact method

<!-- The method, and why it exposes no unnecessary personal data. Write below this line -->

Contact links in the left panel: Telegram (@UtroAme), GitHub (UtroAme), my KBTU e-mail and my
personal e-mail. There is no contact form, so the site collects and stores no data from visitors.
My Telegram shows only my username, not my phone number, and the e-mail addresses contain no address
or phone. The e-mails are assembled by JavaScript so simple bots that read the HTML cannot collect
them.

---

## 4. Task 3 — software design and UML

### 4.1 Sitemap and wireframes

```text
index.html  (one page, kk / ru / en)
├── Left panel (always visible)
│   ├── Banner + emblem
│   ├── Name, badges (3rd year, IS), KBTU · SITE, age
│   ├── About me
│   └── Contacts: Telegram, GitHub, KBTU e-mail, personal e-mail, Steam
├── Navigation bar: Skills | Hobbies | Games | Projects  +  KK | RU | EN
├── Tabs (one visible at a time, address #skills, #hobbies, #games, #projects)
│   ├── #skills    programming skills (bars) + languages (levels)
│   ├── #hobbies   Blender, books, game lore (FNAF), Chinese, link to 3D models
│   ├── #games     games I play now + Steam link
│   └── #projects  EdgeGuard IIoT IDS (GitHub) + future plans
└── Footer: privacy statement
```

| Wireframe | File in `design/` |
| --- | --- |
| Desktop | design/wireframe-desktop.svg |
| Mobile | design/wireframe-mobile.svg |

### 4.2 Diagrams

| Diagram | Kind | File in `design/` |
| --- | --- | --- |
| Behaviour | use-case | design/use-case.puml |
| Structure | component | design/component.puml |

### 4.3 Architecture

| | |
| --- | --- |
| Page or component structure | One static page `index.html` with a left profile panel and four tab sections; `css/style.css` for the layout and theme; `js/i18n.js` holds the texts of the three languages; `js/main.js` switches tabs and languages and assembles the e-mail links |
| Navigation | A tab bar (Skills, Hobbies, Games, Projects); the active tab is kept in the URL hash (`#games`), so it can be linked and survives a reload; links to other sites open in a new tab |
| Language switching | Every text element has a `data-i18n` key; clicking KK / RU / EN replaces the texts from `i18n.js`, sets `<html lang>` and the page `<title>` and `<meta name="description">`; the active tab is not touched, so the visitor stays where they were; the choice is saved in `localStorage` |
| Storage | No server and no database: static files on InfinityFree; only the chosen language is stored in the visitor's own browser (`localStorage`) |

### 4.4 Design decisions

At least two.

| # | Decision | Alternative considered | Trade-off |
| --- | --- | --- | --- |
| 1 | One page with tabs, like a Discord profile | A separate HTML page for every section | Switching is instant and the language switch keeps the tab easily, but one file grows and each section needs a hash in the URL to be linkable |
| 2 | All texts of three languages in one file `js/i18n.js` | Three copies of the page (`index-kk.html`, `index-ru.html`, `index-en.html`) | A phrase is changed in one place and the structure is the same in every language, but the texts need JavaScript; without JavaScript the visitor sees only the default language written in the HTML |
| 3 | E-mail addresses assembled by JavaScript instead of a captcha | A captcha, or plain `mailto:` links | No form needs protecting, so a captcha would add nothing; simple bots cannot read the addresses, but a bot that runs JavaScript still can, and visitors without JavaScript do not see the e-mails (Telegram and GitHub still work) |

### 4.5 Reused components

A template, a CSS framework, an icon set, a font, a library. Write `none` in the first cell if there
is none.

| Component | Where it is used | Licence |
| --- | --- | --- |
| Telegram and GitHub logo glyphs (inline SVG paths written by Bolt) | Contact links in the left panel, the GitHub link in the Projects tab | Trademarks of Telegram and GitHub, used only to label links to my own profiles; no other template, CSS framework, icon library, web font or JavaScript library: system fonts and own CSS |

---

## 5. Task 4 — vibe-coded implementation

### 5.1 The first version

**First usable output, committed unchanged:** e81595f

The exact initial prompt (Bolt.new, 2026-12-10; written from §2 and §4 with the help of Claude, see `ai-evidence.md`):

```text
Build my personal website as plain static files: index.html, css/style.css, js/i18n.js, js/main.js. Use only HTML5, CSS3 and vanilla JavaScript. No React, no Vite, no npm, no package.json, no build step, no CSS framework, no web fonts, no external libraries: it is uploaded as-is to InfinityFree free hosting.

ABOUT ME (use only these facts, invent nothing):
- Name: Tomiris Zhazykbayeva, 19 years old
- 3rd-year student, Information Systems (IS), School of Information Technology and Engineering (SITE), KBTU
- Short description: I study Information Systems and I am choosing between data analysis (data mining) and game development.
- Skills (bars with percent): Python 70, SQL 80, Java 70, Blender 70, C++ 30
- Languages (show the level, no percent): Kazakh - native, Russian - conversational, English - B1, Chinese - A1
- Hobbies: 3D modeling in Blender; books; analysing the lore of games (FNAF); learning Chinese
- Games I play now (text only, no images or logos): The Outlast Trials, Tomb Raider, Roblox, Teamfight Tactics. Steam: https://steamcommunity.com/id/UtroAme/
- Project: EdgeGuard IIoT IDS, a data-mining project, https://github.com/UtroAme/edgeguard-iiot-ids
- Future plans: data analyst (data mining) or game development (3D modeling in Blender, Chinese)
- Contacts: Telegram https://t.me/UtroAme, GitHub https://github.com/UtroAme, e-mail t_zhazykbayeva@kbtu.kz, e-mail Xorosh4elovek@gmail.com
- Privacy statement in the footer: the site shows only what I chose to publish; no address, phone number, photo, student ID or grades; the site collects no data, only the chosen language is saved in the browser.

LAYOUT (like a profile card in a chat app):
- Desktop: two columns. LEFT panel: a banner with a soft purple gradient and large faint circles, a round emblem overlapping the banner's bottom edge, my name, pill badges "3rd year" and "IS", the line "KBTU · SITE · 19", the short description, then "Contacts" with an icon and a link for each contact. RIGHT side: a navigation bar with tabs Skills | Hobbies | Games | Projects and a KK | RU | EN switch, and under it the content of the active tab. Footer with the privacy statement.
- Below 768 px: one column (left panel first, then tabs). Must work at 360 px with no horizontal scroll.
- Tabs: only one tab visible at a time; the active tab is stored in the URL hash (#skills, #hobbies, #games, #projects) and restored on load.

STYLE: dark theme (background about #1f2128, cards #2b2d35), lilac and purple accents (#b89ce6, #8a6bc9), light-blue progress bars (#a9d4f5), rounded corners, small soft animations (bars filling in, tabs fading). The emblem is an ORIGINAL inline SVG: a six-pointed star inside a circle with a small 3D cube in its centre (for Blender). Do not draw or reference any existing cartoon, anime or game character.

THREE LANGUAGES (kk, ru, en):
- Every visible text, the tab names, the buttons, aria-labels, the <title> and <meta name="description"> are in js/i18n.js as one object { kk: {...}, ru: {...}, en: {...} } with the same keys. Elements have data-i18n="key".
- Clicking KK / RU / EN replaces the texts, sets <html lang> to kk, ru or en, keeps the current tab open, and saves the choice in localStorage. Default language: Russian. The HTML itself contains the Russian text so the page is readable without JavaScript.
- Use correct Kazakh letters (ә, ғ, қ, ң, ө, ұ, ү, һ, і). Add <meta charset="UTF-8">.

ACCESSIBILITY AND SECURITY:
- Semantic HTML: header, nav, main, section, footer; tabs with role="tablist", role="tab", aria-selected, keyboard arrows work; visible focus; contrast at least 4.5:1; every image or SVG has alt text or aria-label.
- External links: target="_blank" rel="noopener noreferrer".
- The two e-mail addresses must NOT appear as plain text in index.html: main.js assembles them from parts and creates the mailto links.
- No forms, no login, no tracking, no analytics.

Also create README.md (what it is, how to open it locally, how to upload to InfinityFree htdocs) and AGENTS.md (scope, commands, conventions, acceptance criteria).
```

### 5.2 Clean-up of the generated code

What you looked for, and what you found and removed. `none found` is a result when you say how you
looked.

| Looked for | What I found and removed |
| --- | --- |
| Unused code | I listed every file Bolt produced and compared it with the four files of the design (§4.3). Removed the leftovers of Bolt's Vite starter: `package-lock.json` (project "vite-starter"), the Vite `.gitignore`, the empty `public/` folder and the template's `.gitkeep` |
| Placeholder text | Searched all files for lorem, John, Doe, TODO, example, bolt, placeholder. Found two meta tags `og:image` / `twitter:image` pointing to Bolt's default picture `bolt.new/static/og_default.png` (and the `twitter:card` tag with them): removed |
| Fabricated claims | Read every sentence in the three languages against my facts in the prompt: no award, project or skill was added; the skill percentages and language levels are mine; the one sentence Bolt added, the description of EdgeGuard (an intrusion detection system for the Industrial Internet of Things), matches the repository's README |
| Exposed secrets | Searched for keys, tokens and passwords and ran the checker (W2): none found; the site has no API, no form and no account |
| Unnecessary packages | `package-lock.json` declared `vite` as a dependency although the site has no build step: removed; the site loads nothing from a CDN or another server |

---

## 6. Task 5 — the three-language experience

### 6.1 Essential elements in every language

At least eight rows. **Kind:** `navigation`, `button`, `validation`, `metadata` or `content`: the
first four each at least once. Use the columns of your three languages.

| Element | Kind | Kazakh | Russian | English |
| --- | --- | --- | --- | --- |
| Tab "Skills" | navigation | Дағдылар | Навыки | Skills |
| Tab "Projects" | navigation | Жобалар | Проекты | Projects |
| Navigation label (aria-label) | navigation | Сайт бөлімдері | Разделы сайта | Site sections |
| Language switch label (aria-label of KK / RU / EN) | button | Тілді таңдау | Выбор языка | Language selection |
| Link button to the EdgeGuard repository | button | GitHub-та ашу | Открыть на GitHub | Open on GitHub |
| Link button to my Steam profile | button | Менің Steam профилім | Мой профиль в Steam | My Steam profile |
| Message for an unknown section in the address (#abc) | validation | Мұндай бөлім жоқ — «Дағдылар» бөлімі ашылды. | Раздел не найден — открыт раздел «Навыки». | Section not found — the Skills section is open. |
| Page title (`<title>`) | metadata | Томирис Жазыкбаева — ҚБТУ АТжИМ студенті | Томирис Жазыкбаева — студентка КБТУ ШИТИИ | Tomiris Zhazykbayeva — KBTU SITE student |
| Page description (`<meta name="description">`) | metadata | Томирис Жазыкбаеваның жеке сайты: ақпараттық жүйелер мамандығының 3 курс студенті (ҚБТУ, АТжИМ)… | Личный сайт Томирис Жазыкбаевой: студентка 3 курса информационных систем (КБТУ, ШИТИИ)… | Personal website of Tomiris Zhazykbayeva: 3rd-year Information Systems student (KBTU, SITE)… |
| Emblem text alternative (aria-label) | metadata | Эмблема: ортасында кубы бар дөңгелектегі алты бұрышты жұлдыз | Эмблема: шестиконечная звезда в круге с кубом в центре | Emblem: six-pointed star in a circle with a cube in the centre |
| Profile line | content | ҚБТУ · АТжИМ · 19 жас | КБТУ · ШИТИИ · 19 лет | KBTU · SITE · 19 years old |
| Contacts heading | content | Байланыстар | Контакты | Contacts |
| Hobby: game lore | content | Ойындардың лорын талдау (FNAF) | Анализ лора игр (FNAF) | Analysing game lore (FNAF) |

### 6.2 Review and encoding

| | |
| --- | --- |
| How I reviewed the translations (and which tools assisted) | Bolt.new wrote the first Kazakh and English texts and Claude translated my report answers; I read every Kazakh and Russian string in `js/i18n.js` myself (Kazakh is my native language) and fixed: the typo «дерлерді» → «деректерді», my surname «Жазықбаева» → «Жазыкбаева» (it does not change in Kazakh), the school name SITE → ШИТИИ (ru) and АТжИМ (kk), KBTU → КБТУ / ҚБТУ, the major badge ИС / АЖ; the English was checked in the user test (§7.4) |
| How the switch keeps the visitor on the same page | The language buttons only replace the texts of elements with `data-i18n` and never change the URL hash, so the open tab stays (T-04); the choice is saved in `localStorage` and restored after a reload (T-05) |
| `lang` attribute per language | `<html lang="kk">`, `<html lang="ru">`, `<html lang="en">`, set by `applyLang` on every switch; the HTML file itself starts with `lang="ru"` (T-03, T-04) |
| UTF-8 and Kazakh letters checked on the deployed site | `<meta charset="UTF-8">`; on https://utroame-portfolio.infinityfree.io `document.characterSet` is UTF-8 and ә ғ қ ң ө ұ ү і are displayed correctly (T-12) |

---

## 7. Task 6 — testing, security and quality

### 7.1 Traceability

Every acceptance criterion from §2.3. **Result:** `PASS` or `FAIL`.

| Criterion | Requirement(s) | Test(s) | Result |
| --- | --- | --- | --- |
| AC-01 | FR-09, NFR-07 | T-03 | PASS |
| AC-02 | FR-12 | T-07 | FAIL |
| AC-03 | FR-08, NFR-02, NFR-05 | T-08, T-09 | PASS |
| AC-04 | FR-09, FR-10 | T-04, T-05 | PASS |
| AC-05 | NFR-01 | T-06 | PASS |
| AC-06 | FR-06 | T-01, T-08 | PASS |
| AC-07 | FR-07 | T-01, T-08 | PASS |

### 7.2 Executed tests

At least 12. **Category:** navigation, language switching, responsive layout, links, forms,
accessibility, browser compatibility, error handling, deployed-site: all nine at least once.
**Result:** `PASS` or `FAIL`, as observed.

| ID | Category | Steps | Expected | Observed | Result | Environment |
| --- | --- | --- | --- | --- | --- | --- |
| T-01 | navigation | Click the tabs Hobbies, Games, Projects, Skills one after another | Only the clicked panel is visible, its tab is selected and the address hash changes | Each click showed exactly one panel (panel-hobbies, panel-games, panel-projects, panel-skills), `aria-selected` moved to the clicked tab, the hash became #hobbies, #games, #projects, #skills | PASS | Deployed https://utroame-portfolio.infinityfree.io, Chromium (Claude desktop built-in browser), Windows, 2026-12-11 |
| T-02 | navigation | Open /#projects, then /#does-not-exist | #projects opens the Projects tab; an unknown hash opens Skills | #projects opened Projects; #does-not-exist opened Skills and the address became #skills | PASS | Deployed https://utroame-portfolio.infinityfree.io, Chromium (Claude desktop built-in browser), Windows, 2026-12-11 |
| T-03 | language switching | On the Skills tab click RU, then EN | Every text in English, `<html lang="en">`, English title, description and navigation label | No Cyrillic letter left on the page; lang=en; title "Tomiris Zhazykbayeva — KBTU SITE student"; description and nav label "Site sections" in English; profile "Tomiris Zhazykbayeva, 3rd year, IS, KBTU · SITE · 19 years old" | PASS | Deployed https://utroame-portfolio.infinityfree.io, Chromium (Claude desktop built-in browser), Windows, 2026-12-11 |
| T-04 | language switching | Open the Games tab in Russian, click KK | The Games tab stays open, its text is in Kazakh, `<html lang="kk">` | Games stayed open (#games), lang=kk, "Қазір ойнайтын ойындар", profile line in Kazakh | PASS | Deployed https://utroame-portfolio.infinityfree.io, Chromium (Claude desktop built-in browser), Windows, 2026-12-11 |
| T-05 | language switching | After choosing KK, reload the page | The language and the tab are kept | After reload the page was in Kazakh on the Games tab; localStorage held lang=kk | PASS | Deployed https://utroame-portfolio.infinityfree.io, Chromium (Claude desktop built-in browser), Windows, 2026-12-11 |
| T-06 | responsive layout | Set the viewport to 360 × 800 and open the Skills tab | One column, no horizontal scroll, tabs and language switch usable | The left panel is above the tabs, the page is exactly 360 px wide (no horizontal scroll), the four tabs and KK / RU / EN fit on screen | PASS | Deployed https://utroame-portfolio.infinityfree.io, Chromium (Claude desktop built-in browser), Windows, 2026-12-11, viewport 360 × 800 |
| T-07 | links | Look for the link to my 3D models | A link opens my models on Sketchfab or Google Drive | There is no such link: the models are not uploaded yet (it should be in the Projects tab) | FAIL | Deployed https://utroame-portfolio.infinityfree.io, Chromium (Claude desktop built-in browser), Windows, 2026-12-11 |
| T-08 | links | Check every external link: Telegram, GitHub, Steam, EdgeGuard | Correct address, opens in a new tab with rel="noopener noreferrer" | t.me/UtroAme, github.com/UtroAme, steamcommunity.com/id/UtroAme, github.com/UtroAme/edgeguard-iiot-ids; all with target=_blank and rel="noopener noreferrer" | PASS | Deployed https://utroame-portfolio.infinityfree.io, Chromium (Claude desktop built-in browser), Windows, 2026-12-11 |
| T-09 | forms | The site has no form: check the contact e-mail links instead and the HTML the server sends | No form or input; working mailto links; no address in the HTML source | 0 forms and 0 inputs; mailto:t_zhazykbayeva@kbtu.kz and mailto:Xorosh4elovek@gmail.com built by JavaScript; the HTML from the server contains neither address | PASS | Deployed https://utroame-portfolio.infinityfree.io, Chromium (Claude desktop built-in browser), Windows, 2026-12-11 |
| T-10 | accessibility | Focus the Skills tab and press the right arrow key | The next tab opens and has a visible focus ring; every image and SVG has a text alternative | Focus and selection moved to Hobbies (#hobbies) with a 2 px solid outline; 0 images without alt, every SVG has aria-label or aria-hidden | PASS | Deployed https://utroame-portfolio.infinityfree.io, Chromium (Claude desktop built-in browser), Windows, 2026-12-11 |
| T-11 | error handling | Block js/i18n.js, open #games, click Projects | The page stays readable in Russian and the tabs still work | Russian text shown, Projects opened (#projects), no JavaScript error | PASS | Local copy of site/ served by Python http.server, headless Chromium (Playwright), 2026-12-11 |
| T-12 | deployed-site | Open the public URL and read the protocol, encoding, Kazakh text and console | HTTPS, UTF-8, Kazakh letters correct, no console error | https:, UTF-8, ә ғ қ ң ө ұ ү і displayed correctly, no console error (no CSP violation, no favicon 404) | PASS | Deployed https://utroame-portfolio.infinityfree.io, Chromium (Claude desktop built-in browser), Windows, 2026-12-11 |
| T-13 | deployed-site | Open the public URL after uploading the CP4 files (16:47) | The new files are loaded | The browser kept the old js/i18n.js and js/main.js from its cache: the Kazakh typo was still shown (defect, see §7.2 T-15) | FAIL | Deployed https://utroame-portfolio.infinityfree.io, Chromium (Claude desktop built-in browser), Windows, 2026-12-11 |
| T-15 | deployed-site | After adding ?v= to the CSS and JS links and uploading index.html, reload the public URL | The new files are loaded | The page loads js/i18n.js?v=2 and js/main.js?v=2; the Kazakh surname and «деректерді» are correct; 36 keys per language | PASS | Deployed https://utroame-portfolio.infinityfree.io, Chromium (Claude desktop built-in browser), Windows, 2026-12-11 |
| T-14 | browser compatibility | On my phone open the public URL, switch the languages and the tabs, open the links | The layout fits the phone, the switch and the tabs work, the links open | One column, the badges, profile line "КБТУ · ШИТИИ · 19 лет", contacts and tabs are shown correctly; the languages, tabs and links worked | PASS | Deployed site, iPhone, Safari (WebKit), iOS, 2026-12-11 17:28 |
| T-16 | deployed-site | Open http://utroame-portfolio.infinityfree.io/index.html?check=redirect#projects (plain HTTP) | The visitor ends on https:// and the Projects tab | The address became https://utroame-portfolio.infinityfree.io/index.html?check=redirect#projects, isSecureContext true, the Projects tab open | PASS | Deployed site, Chromium (Claude desktop built-in browser), 2026-12-11 17:52 |

### 7.3 Automated checks

The tool, what it checked, and its real output or score.

| Tool | What it checked | Result |
| --- | --- | --- |
| Lighthouse (Chrome DevTools), desktop, 2026-12-11 17:08 | The deployed site | Performance 100, Accessibility 96, Best Practices 100, SEO not computed (Lighthouse warns the URL was redirected to ?i=2 by the InfinityFree bot check) |
| Lighthouse (Chrome DevTools), mobile, 2026-12-11 | The deployed site | Performance 81 (Total Blocking Time 750 ms), Accessibility 96, Best Practices 100, SEO not computed (same redirect); NFR-06 "Performance 90 or more" is not met on mobile, the page still loads in 1.6 s (LCP); the failed audit "Background and foreground colors do not have a sufficient contrast ratio" listed `span.pill` (fixed: badge text #d9c8f5, 6.5:1) and, on the re-run, `button.lang-btn.is-active` (fixed: #7656b8, 5.5:1) |
| W3C Nu Html Checker (vnu 26.12.10), file upload of site/index.html | HTML validity | 0 errors, 3 warnings: the Content-Security-Policy meta tag "blocks" css/style.css, js/i18n.js and js/main.js. This happens only on the uploaded copy, which has no origin for `'self'`; on the deployed site the three files load and the console has no CSP error (T-12, T-15). Checking by URL failed: "500 Server closed connection without sending any data back" (InfinityFree bot check) |
| W3C CSS Validator (jigsaw), file upload of site/css/style.css | CSS validity | "Поздравляем! Ошибок не обнаружено", CSS3 + SVG, 1 warning. Checking by URL gave no result: the validator received the bot-check page and found no stylesheet |

```text
Lighthouse desktop: Performance 100 | Accessibility 96 | Best Practices 100 | SEO — (redirected to ?i=2)
  FCP 0.4 s, LCP 0.4 s, TBT 40 ms, CLS 0.027
Lighthouse mobile:  Performance 81 | Accessibility 96 | Best Practices 100 | SEO — (redirected to ?i=1)
  FCP 1.4 s, LCP 1.6 s, TBT 750 ms, CLS 0
  Failed: Background and foreground colors do not have a sufficient contrast ratio — span.pill (2 elements)
  After the badge fix, re-run: Failed: … contrast ratio — button.lang-btn.is-active (then fixed: #7656b8)
W3C Nu Html Checker, index.html (file upload), vnu 26.12.10:
  Warning: Resource violates Content Security Policy (meta tag): external stylesheet css/style.css?v=3 blocked by style-src directive. From line 10
  Warning: Resource violates Content Security Policy (meta tag): external script js/i18n.js?v=3 blocked by script-src directive. From line 177
  Warning: Resource violates Content Security Policy (meta tag): external script js/main.js?v=3 blocked by script-src directive. From line 178
  Document checking completed. (0 errors)
W3C Nu Html Checker by URL: 500 Server closed connection without sending any data back
W3C CSS Validator, style.css (file upload): Поздравляем! Ошибок не обнаружено. CSS3 + SVG. Предупреждения (1)
```

### 7.4 Manual user test

With at least one other person. Their role, not their name.

| Tester (role) | What they tried | What they found | What I corrected |
| --- | --- | --- | --- |
| A friend, on their own device, 2026-12-11 | Opened the site from the link I sent, looked through the profile, the tabs and the languages | The browser showed "Not secure" next to the address; everything else worked. The cause: the link opened the site over plain http://, and InfinityFree did not redirect it to https:// (I reproduced it: http://utroame-portfolio.infinityfree.io stayed on http) | Added site/.htaccess with a 301 redirect from HTTP to HTTPS and, as a fallback, a check at the top of js/main.js that moves a visitor from http: to https:; re-checked after upload (T-16) |

### 7.5 Security and dependability

| Area | Status | Evidence |
| --- | --- | --- |
| HTTPS | Done | The public URL opens over https: (T-12); InfinityFree certificate for utroame-portfolio.infinityfree.io |
| Input validation | Not needed: no input | The site has no form and no input field (T-09); the only value read from the visitor is the URL hash, which is checked against the four tab ids, anything else opens Skills (T-02) |
| Secret handling | No secret in the site | No API, key or password; checker W2 passes; hosting and GitHub passwords are only in my password manager |
| Authentication (`none`, or the threat model) | none | A public one-page profile with nothing private behind it; threats are scraping of the e-mails (assembled by JavaScript, NFR-05) and injected scripts (Content-Security-Policy `default-src 'self'`) |
| Graceful failure | Done | If i18n.js does not load, the page stays in Russian and the tabs still work (T-11); an unknown hash opens Skills (T-02); stale cached files fixed with ?v= (T-13, T-15) |
| Backup of source files | Done | All source files are in GitHub, UtroAme/se-practice, branch tsis-01; the hosting copy can be re-uploaded from site/ |

---

## 8. Task 7 — AI workflow and agentic review

### 8.1 Context engineering

What the assistant received, instead of a vague prompt.

| Context | How I gave it |
| --- | --- |
| Requirements | The Bolt prompt (§5.1) carried every fact of FR-01…FR-12 and the NFR targets (360 px, contrast, keyboard tabs, e-mails not in the HTML); the review prompt (§8.2) pointed to report.md §2 by IDs FR, NFR and AC |
| Repository map | The Bolt prompt named the four files and what each holds (index.html, css/style.css, js/i18n.js, js/main.js); the review prompt named the same four files in tsis-01/site |
| Constraints | Plain HTML/CSS/JS, no framework, no npm, no build step, no web fonts or CDNs, InfinityFree static hosting, no forms, no login, no tracking, no invented facts, no existing characters |
| Relevant files | For the review: the four site files and tsis-01/report.md (the requirements); for planning: tsis-01/README.md, the report template and tests/check_tsis.py |

### 8.2 The agentic review

The prompt you sent the reviewing agent, exactly. It reviews the code against your requirements,
security, accessibility and maintainability.

```text
Tool: Claude (claude.ai), model Claude Opus 5.5. Sent on 2026-12-10 after the clean-up commit fd470d9:

Review the code in tsis-01/site (index.html, css/style.css, js/i18n.js, js/main.js) against my requirements in tsis-01/report.md §2 (FR-01–FR-12, NFR-01–NFR-07, AC-01–AC-07), and for security, accessibility (WCAG 2.1 AA) and maintainability. For each finding give the file and line, the requirement it breaks, its severity, and a concrete fix. Do not change the files yet.
```

### 8.3 Suggestions and decisions

At least 3 `accepted`, 1 `corrected` (accepted after you fixed it) and 1 `rejected`.

| # | Suggestion | Decision | Reason | Evidence |
| --- | --- | --- | --- | --- |
| 1 | R1 (High, FR-09, AC-01): the name, the badges "3 курс" / "ИС" and the line "КБТУ · SITE · 19 лет" had no `data-i18n` and stayed Russian in EN and KK | accepted | It broke my own AC-01: after EN the profile still had Russian text | Keys `name`, `badge_year`, `badge_major`, `meta_line` added to kk / ru / en in site/js/i18n.js; after EN the panel shows "Tomiris Zhazykbayeva, 3rd year, IS, KBTU · SITE · 19 years old" (T-03) |
| 2 | R2 (Medium, FR-09): Kazakh typo «дерлерді» instead of «деректерді» in `about` and `plans_text` | accepted | Kazakh is my native language: it is a real mistake | Both strings fixed in site/js/i18n.js; I reread the whole `kk` object (§6.2) |
| 3 | R3 (Medium, NFR-03, NFR-07): `<main>` inside `<header class="profile-card">`, invalid HTML | accepted | The W3C validator rejects it and screen readers get wrong landmarks | site/index.html: the wrapper is now `<div class="profile-card">`; W3C result in §7.3 |
| 4 | R6 (Medium, graceful failure): if i18n.js fails, `applyLang` throws and the hash listener is never attached | accepted | A missing file must not break the tabs | site/js/main.js: `if (typeof I18N === "undefined") return;` in `applyLang`; tested by blocking i18n.js (T-11) |
| 5 | R7 (Low, NFR-03): the same label on `nav` and `tablist`, and only one translated | accepted | The label was read twice and stayed Russian | `aria-label` removed from the tablist; `applyLang` now translates the `nav` label |
| 6 | R8 (Low, NFR-05): add a Content-Security-Policy and remove the inline `style="width:0%"` on the bars | accepted | The site loads nothing external, so a strict policy costs nothing | `<meta http-equiv="Content-Security-Policy" content="default-src 'self'; style-src 'self'; img-src 'self' data:">`; 5 inline styles removed; no CSP error in the console (T-12) |
| 7 | R9 (Low, error handling): favicon.ico 404 — add an SVG favicon of the emblem | corrected | I do not want an extra icon file; I only want the 404 gone | `<link rel="icon" href="data:,">`: the browser no longer requests /favicon.ico, no 404 in the console |
| 8 | R11 (Low, FR-08): the Telegram link did not show the username | corrected | The same was true of GitHub, so I show the username on both, not only on Telegram | Link texts "Telegram @UtroAme" and "GitHub UtroAme" in site/index.html |
| 9 | R12 (Info, FR-12, AC-02): no link to my 3D models | accepted | Correct, but the models are not uploaded yet | Kept as a known FAIL: AC-02 and T-07 FAIL, explained in §9.3; the link is added when the models are online |
| 10 | R4 (Medium, NFR-03): the active language button has white on #8a6bc9, contrast 4.18:1 | corrected | First I rejected it: 4.18:1 is close to 4.5:1 and the text is short and bold; I said I would re-check with Lighthouse. Lighthouse mobile then listed `button.lang-btn.is-active` as failing, so I fixed it, with a different colour than the review proposed | site/css/style.css `.lang-btn.is-active` background #7656b8, white text 5.5:1; Lighthouse result in §7.3 |
| 11 | R5 (Medium, false claims): call EdgeGuard a team project | rejected | In the end I did the EdgeGuard project alone, and the text on the site only says "a data-mining project", it claims nothing more | site/js/i18n.js `project_desc` unchanged |
| 12 | R10 (Low): with JavaScript off the two e-mail rows are empty; show them in `<noscript>` | rejected | Very few visitors turn JavaScript off; Telegram and GitHub still work without it; writing the e-mails in `<noscript>` would put them back into the HTML for bots (NFR-05) | site/index.html unchanged |

--- | --- | --- | --- | --- |
| 1 | | | | |
| 2 | | | | |
| 3 | | | | |
| 4 | | | | |
| 5 | | | | |

---

## 9. Task 8 — deployment and launch

### 9.1 Launch record

| | |
| --- | --- |
| Public URL (https://…) | https://utroame-portfolio.infinityfree.io |
| Final commit | 51c89ad (site/ has not changed since; the files on InfinityFree are the files of this commit) |
| Release tag | tsis-01-release |
| Launch date | 2026-12-11 |
| Hosting limitations | InfinityFree free plan: a JavaScript bot check sends tools to ?i=1 / ?i=2, so the W3C validators cannot fetch the site by URL and Lighthouse cannot compute SEO; plain http:// was not redirected (fixed with .htaccess and a check in main.js); browsers keep old CSS and JS, so the links carry ?v= and every update needs a new number |
| Known limitations | No link to my 3D models yet (FR-12, AC-02, T-07 FAIL); mobile Lighthouse Performance 81 instead of 90 (NFR-06); with JavaScript off the e-mails are not shown and the page stays in Russian (my decision R10); my own skill percentages are self-estimates |

### 9.2 Checks on the deployed site

**Result:** `PASS` or `FAIL`, on the public URL.

| Check | Result | Note |
| --- | --- | --- |
| Every language | PASS | KK, RU and EN switch every text, the title, the description and `lang` on the public URL, and keep the tab (T-03, T-04, T-05) |
| Every navigation path | PASS | All four tabs, direct links #skills, #hobbies, #games, #projects, an unknown hash, http:// → https:// (T-01, T-02, T-16) |
| Every asset (images, fonts, styles) | PASS | css/style.css, js/i18n.js, js/main.js load with ?v=; the emblem and icons are inline SVG; no web font; no 404 and no console error (T-12, T-15) |
| Every form | PASS | The site has no form; the contact links (Telegram, GitHub, two mailto links) work (T-08, T-09) |
| Mobile layout | PASS | 360 px in Chromium and an iPhone in Safari: one column, no horizontal scroll (T-06, T-14) |

### 9.3 Checks I am keeping as FAIL or ERROR

Use the same IDs as `known_fails` in `submission.yml`. Write `none` if the run is clean.

| Check | Why it stays |
| --- | --- |
| none | The checker run is clean. The tests I keep as FAIL in §7.2 are T-07 (no link to my 3D models yet, FR-12 is `could`) and T-13 (the stale cache, fixed and re-tested in T-15) |

--- | --- |
| | |

---

## 10. Reflection

<!-- 400-600 words, in your own words, without the assistant: what changed from the first prompt to
     launch, what you verified, the remaining limitations, and the next improvement.
     Worthless: "Vibe coding was fun and the AI built my website quickly."
     Worth everything: "The first output had one HTML file per language, three copies of every
     section; T-04 failed when I changed my major in one of them. Moving the texts into
     lang/kk.json, ru.json and en.json made ..." -->

<!-- Write your reflection below this line -->

What changed from the first prompt to launch: at first sight the first version from Bolt was quite good. Of course I would have worked more on the style, but I do not have much time. I would also have added a project with my Blender models, but for the same reason I declined it. There were problems with the translation: the information "KBTU SITE IS" did not change in the other languages, and there was also a problem with Kazakh: even though the Kazakh words were simple, Bolt still managed to make a mistake. In the back end there were parts that were duplicated.

Next, the review. R5: the repository says the project was done in a team, although it is my personal work; the commits confirm it, and my teammates also went off to retakes. R10: I did not really want my information to be collected by bots. I realise that I have already given my data to an AI chat, but still, so that other collectors do not get it.

Before every commit I had to check by hand the whole part and the interface of the site, so that everything worked and the translation was correct (yes, there may still be mistakes, but I tried to keep them to a minimum). The Lighthouse tests on desktop were full marks, and on a mobile device the site basically did everything well too: the page loaded in 1.6 seconds, within my 2 seconds; only the Performance score was 81 instead of my 90 (because of the anti-bot check). The W3C test by http did not work either, because it was sent to a 500 error, that is, because of the security. What turned out to be unexpected was the opening of the site by my friend. It turned out that the site opens over http, which is quite unsafe even if the site has no injections. This was fixed: now it redirects to https.

Unfortunately I do not have enough time to build the part about 3D modeling; maybe I will finish it in the future.

I was also annoyed by how the free hosting works: the problem that W3C could not see it, and most of all how the site cache and its versions work. I had to update index.html several times just to update the site and check it.

About working with AI: I understand that my work will be checked by another person and by AI, so I am afraid of the human factor and of mistakes; for that reason I use AI for rephrasing and for checking. Of course I have to check both myself and the work of the AI three times.

If I started again, I would take the http and https issue into account from the start, and I would also make the style myself and upload it as a vector image, so that the AI does not just read a picture and the site is exactly the way I want.

