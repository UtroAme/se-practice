# TSIS #01 — AI Evidence

At least **six** meaningful exchanges, together covering **planning, implementation, testing,
debugging, refactoring and review**. For each: the exact prompt and the **complete** response, pasted
unedited (a very long response may be cut only where you write `[... N lines of code omitted: the
file site/… as committed in <hash>]`), and your own evaluation.

Copy the block below for every further exchange: `## Exchange 7`, `## Exchange 8`, …

---

## Exchange 1

| | |
| --- | --- |
| Phase (planning / implementation / testing / debugging / refactoring / review) | implementation |
| Tool and model | Bolt.new (free plan), model not displayed (mode "Standard") |
| Date | 2026-12-10 |
| Context given (files, requirements, constraints) | The facts about me from report §2 (FR-01…FR-12), the layout from design/wireframe-*.svg, the architecture from §4.3 (four files, i18n.js, data-i18n, URL hash, localStorage), the constraints (no framework, no build, InfinityFree), the accessibility and security NFRs |

### Prompt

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

### Response

```text
I'll build the static site as requested — plain HTML/CSS/JS, no frameworks — then clean up the leftover Vite scaffold files and add the README and AGENTS docs.

Your personal website is ready — plain static files only, nothing to install or build. Upload the folder contents (`index.html`, `css/`, `js/`) to InfinityFree's `htdocs` and it will work as-is; the README walks through those steps.

What you get:

- **Profile card layout** — left panel with the purple gradient banner, faint circles, an original six-pointed-star-with-cube SVG emblem, your name, "3rd year" and "IS" pills, the "КБТУ · SITE · 19" line, your short description, and contacts (Telegram, GitHub, and both e-mails as clickable links). Right side holds the Skills | Hobbies | Games | Projects tabs plus the KK/RU/EN switch.
- **Three languages** — Kazakh (with correct special letters), Russian (the default, also written directly in the HTML so the page is readable even with JavaScript off), and English. The chosen language is remembered in the browser, and the page title and description translate too.
- **Tabs** — only one tab shows at a time, the open tab is stored in the address (e.g. `#games`) and restored on reload, and keyboard arrows work between tabs.
- **Details** — dark theme with lilac accents, light-blue skill bars that fill in when the Skills tab opens, hobby/game/project sections with your Steam and EdgeGuard GitHub links, and the privacy statement in the footer in all three languages. E-mail addresses are never visible in the page source, so scrapers can't harvest them.
- **Docs** — README.md (how to open locally, how to upload to InfinityFree) and AGENTS.md (scope, rules, and acceptance criteria).

I removed all the old Vite scaffold files, so the folder is clean. One note: I verified the structure and code by review but couldn't open a browser here, so give it a quick click-through in the preview — especially the language switch and tab deep links.

[... the generated files are omitted: site/index.html, site/css/style.css, site/js/i18n.js, site/js/main.js, site/README.md, site/AGENTS.md as committed in e81595f]
```

### My evaluation

<!-- What was right, what was wrong, what you used, what you changed, how you verified it. Write below this line -->

EVAL_TODO

---

## Exchange 2

| | |
| --- | --- |
| Phase (planning / implementation / testing / debugging / refactoring / review) | planning |
| Tool and model | Claude (claude.ai), model Claude Opus 5.5 (claude-opus-5-5) |
| Date | 2026-12-10 |
| Context given (files, requirements, constraints) | The assignment tsis-01/README.md, the empty report.md template and tests/check_tsis.py; my answers to its questions about audience, goals, risks, features, NFR numbers, stories, backlog and privacy (written in Russian) |

### Prompt

```text
в болт модель не указана просто надпись стандартный
теперь про основу 

1. думаю для друзей, одногрупников и людей из интернета
2. узнать информацию об интересах и в случаи интеграции(к примеру там помочь моделированием или написанием идеи для игры) либо же просто там общие игры поиграть вместе
3. думаю этого достаточно
4. боюсь не успеть и ошибки в переводе и главное если что то пойдет не так придется потратить больше времени что бы исправить ошибку
5. точно не будет личного адреса номера телефона моего фото 
2.2 скорее всего будет формат как в дискорде просто без украшений слева беннер фото инфа и с права уже навыки хобби как отдельные в Navbar и давай еще добавим игры которые я щас играю 
6. незнаю подбери сам
7.  не больше двух секунд чем меньше тем лучше
8. 90-100
9. ну как говорилось лицный адрес, номер телефона
10. насчет безопасности мб капчу какую нибудь что бы боты не собирали информацию, но логи как будто будет лишнее если это чисто сайт с биографией
11. 0 как говорилось с левой стороны как в дс вместо итеграции будет контактные данные.
12. можно и в одном файле если там не будет кашой
2.3 Истории | иностранец из игры зайдет и мб переключит с русского на англ, друг зайдет что бы показать мои модели, одногрупнику понадобиться контакная информация и он зайдет что бы его получить и можешь еще предложить если будут идеи
2.4 из функции обязательно создать базу тоесть контакты интересы скилы, желательно оформление и и расширить NavBar с играми которые играю и с стим акком и другими играми. если успею пизнуть портфолио с блендером (если не успею просто прикреплю сслыку на ScetchFab хотя я не смогла загрузить туда модель или же загрузу на гугл диск)
3 приватность окей давай тогда личную почту еще оставлю и почему тг потомучто там не указан мой номер и нету какой либо информации что давала бы приимущество
акк в InfinityFree создан и Draft PR тоже
[attached: a screenshot of my Discord profile, as an example of the layout]
```

### Response

```text
[tool calls: wrote tsis-01/report.md sections 1–3 in English from my answers and ran tests/check_tsis.py — the file as committed in e0c3949]
[formatting note: the code fences inside the response are written as ''' instead of three backticks so that this markdown block stays valid; nothing else is changed]

Записала в твою папку `report.md` разделы §1–§3, переведённые на английский. Чекер на §1–§3 даёт: L1, L2, L3 и L5 PASS. L4 пока FAIL, и это нормально: таблица §2.5 ждёт хэши коммитов, а их ещё нет.

**Пробеги глазами, что я добавила сама.** Это предложения, а не твои слова, так что если не согласна, скажи:
- **NFR-01:** ширина 360 px. Ты просила подобрать: это самый узкий распространённый телефон.
- **NFR-05:** вместо капчи на статичном сайте почта не лежит в HTML открытым текстом, а собирается через JavaScript. Капча защищает формы, а у нас формы нет. Простые боты, которые читают HTML, адрес не увидят.
- **US-04, US-05, US-07:** истории, которые ты просила предложить (казахоязычный гость, гость с телефона, будущий напарник по проекту).
- **§3.3 риски:** колонку «что я сделала» я составила из того, что мы обсуждали. Например, игры только названиями, без обложек: обложки защищены авторским правом.
- **Аватарка с Discord-скриншота:** на сайт не берём, она нарисованная, а у нас и так «без фото».

**Нужно от тебя, на это есть время до CP3:**
1. Адрес поддомена InfinityFree. Сейчас в §1 стоит заглушка `SUBDOMAIN_TODO`.
2. Личная почта, если её показывать.
3. Ссылка на Steam-профиль.
4. Какие игры показать. Со скриншота я вижу Shadow of the Tomb Raider, The Outlast Trials, Sons of the Forest, Resident Evil 5, Tomb Raider, Rise of the Tomb Raider, Bayonetta, NieR:Automata, Devil May Cry 5. Это все или «играю сейчас» — только часть?

Когда проверишь, коммить CP1:
'''
cd C:\Users\user\Desktop\kbtu\se-practice
git add tsis-01/report.md
git commit -m "tsis-01: CP1 requirements baseline, stories, content and privacy"
git push
git rev-parse --short HEAD
'''
Последняя команда выведет хэш, пришли его мне. Я впишу его в §2.5 вместе со следующим чекпоинтом и сразу сделаю CP2: sitemap, вайрфреймы для десктопа и телефона и две PlantUML-диаграммы.
```

### My evaluation

<!-- Write below this line -->

EVAL_TODO

---

## Exchange 3

| | |
| --- | --- |
| Phase (planning / implementation / testing / debugging / refactoring / review) | |
| Tool and model | |
| Date | |
| Context given (files, requirements, constraints) | |

### Prompt

```text
(paste here)
```

### Response

```text
(paste here)
```

### My evaluation

<!-- Write below this line -->

---

## Exchange 4

| | |
| --- | --- |
| Phase (planning / implementation / testing / debugging / refactoring / review) | |
| Tool and model | |
| Date | |
| Context given (files, requirements, constraints) | |

### Prompt

```text
(paste here)
```

### Response

```text
(paste here)
```

### My evaluation

<!-- Write below this line -->

---

## Exchange 5

| | |
| --- | --- |
| Phase (planning / implementation / testing / debugging / refactoring / review) | |
| Tool and model | |
| Date | |
| Context given (files, requirements, constraints) | |

### Prompt

```text
(paste here)
```

### Response

```text
(paste here)
```

### My evaluation

<!-- Write below this line -->

---

## Exchange 6

| | |
| --- | --- |
| Phase (planning / implementation / testing / debugging / refactoring / review) | |
| Tool and model | |
| Date | |
| Context given (files, requirements, constraints) | |

### Prompt

```text
(paste here)
```

### Response

```text
(paste here)
```

### My evaluation

<!-- Write below this line -->
