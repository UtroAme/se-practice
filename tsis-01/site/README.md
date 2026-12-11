# Tomiris Zhazykbayeva — personal website

A one-page personal site (profile-card layout) built with plain HTML5, CSS3 and vanilla JavaScript. No frameworks, no build step, no external resources — ready to upload to any static host such as InfinityFree.

## What's inside

```
index.html        — markup, Russian text as default (readable without JS)
css/style.css     — dark theme, layout, responsive styles, animations
js/i18n.js        — texts for Kazakh (kk), Russian (ru), English (en)
js/main.js        — tabs (with URL hash + keyboard support), language switch, skill bar animation, e-mail links
README.md         — this file
AGENTS.md         — scope, conventions and acceptance criteria
```

## Open locally

Just open `index.html` in any modern browser (double-click it). No server or installation is needed.

## Upload to InfinityFree

1. In the InfinityFree control panel open the hosting account and find **Online File Manager** (or use FTP — FileZilla).
2. Go into the `htdocs` directory.
3. Delete the default `index2.html` / placeholder files so they don't conflict.
4. Upload **the contents** of this folder (not the folder itself): `index.html`, the `css/` folder, the `js/` folder, plus `README.md` and `AGENTS.md` if you want them.
5. Open your site — `index.html` will be served automatically as the home page.

## Notes

- Three languages: KK / RU / EN. Default is Russian; the chosen language is saved in `localStorage`.
- The active tab is stored in the URL hash (`#skills`, `#hobbies`, `#games`, `#projects`) and restored on load.
- E-mail addresses are assembled in JavaScript and never appear in the HTML source (anti-scraping).
- No tracking, no analytics, no forms.
