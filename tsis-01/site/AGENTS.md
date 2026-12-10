# AGENTS.md

## Scope

Static personal website for Tomiris Zhazykbayeva. Plain HTML5, CSS3 and vanilla JavaScript only. Deployed as-is to InfinityFree (static hosting).

**Hard constraints**

- No React, no Vite, no npm, no `package.json`, no build step.
- No CSS frameworks, no web fonts, no external libraries, CDNs or assets.
- No forms, no login, no tracking, no analytics.
- Do not invent facts about the person; content is fixed (see README).
- Do not reference any existing cartoon, anime or game character; the emblem is the original inline SVG in `index.html`.

## Files

```
index.html      — all markup; Russian text baked in so the page works without JS
css/style.css   — the only stylesheet
js/i18n.js      — one I18N object with kk / ru / en, identical keys in each
js/main.js      — tabs, language switch, skill bars, e-mail link assembly
```

Keep these four files plus README.md and AGENTS.md. New features go into the existing files; do not add frameworks, bundlers or new dependencies.

## Commands

No build or test tooling. Verify by opening `index.html` in a browser:

- Check all four tabs and all three languages.
- Reload with a tab and a language selected — both must be restored.
- Resize below 768 px and 360 px — one column, no horizontal scroll.

## Conventions

- i18n: every visible string exists in `js/i18n.js` under the same key for kk, ru and en; elements use `data-i18n="key"`. Kazakh texts use correct letters (ә, ғ, қ, ң, ө, ұ, ү, һ, і). Titles and `<meta name="description">` are updated per language too.
- Default language is Russian; the choice is saved in `localStorage` under the key `lang`.
- Active tab lives in the URL hash (`#skills`, `#hobbies`, `#games`, `#projects`) via `history.replaceState`.
- E-mail addresses are never written in `index.html`; `js/main.js` builds them from parts and creates the `mailto:` links.
- External links use `target="_blank" rel="noopener noreferrer"`.
- Semantic HTML: `header`, `nav`, `main`, `section`, `footer`; tabs use `role="tablist"` / `role="tab"` / `role="tabpanel"`, `aria-selected`, and arrow-key navigation. Visible focus outline on all interactive elements. Contrast at least 4.5:1.
- Dark palette: background `#1f2128`, cards `#2b2d35`, lilac `#b89ce6`, purple `#8a6bc9`, bar blue `#a9d4f5`. Rounded corners, subtle animations only (respect `prefers-reduced-motion`).

## Acceptance criteria

1. Opens from the file system with no server and no console errors.
2. Russian text visible with JavaScript disabled.
3. Switching to KK or EN translates every visible string, updates `<html lang>`, the `<title>` and the meta description, keeps the current tab open, and persists the choice across reloads.
4. Tabs: only one panel visible; hash matches the active tab; deep links (e.g. `index.html#games`) open the right tab; keyboard arrows move between tabs.
5. Skill bars fill to their percents (70/80/70/70/30) when the Skills tab opens.
6. E-mail addresses appear only after JavaScript runs — absent from `index.html` source.
7. Works at 360 px width with no horizontal scrolling.
8. All external links open in a new tab with `rel="noopener noreferrer"`.
9. Footer privacy statement is present in all three languages.
