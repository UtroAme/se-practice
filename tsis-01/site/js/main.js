(function () {
  "use strict";

  /* Fallback for NFR-05 if the server redirect does not run: never stay on plain HTTP on the public host. */
  if (location.protocol === "http:" && location.hostname !== "localhost" && location.hostname !== "127.0.0.1") {
    location.replace("https:" + location.href.slice(5));
    return;
  }

  var TAB_IDS = ["skills", "hobbies", "games", "projects"];
  var LANGS = ["kk", "ru", "en"];
  var DEFAULT_LANG = "ru";

  /* ---------- Tabs ---------- */

  /* Run fn for every element that matches selector inside root (document by default). */
  function each(selector, fn, root) {
    Array.prototype.forEach.call((root || document).querySelectorAll(selector), fn);
  }

  var tabs = Array.prototype.slice.call(document.querySelectorAll(".tab"));
  var panels = TAB_IDS.map(function (id) {
    return document.getElementById("panel-" + id);
  });

  function showTab(id, focusTab) {
    tabs.forEach(function (tab) {
      var active = tab.dataset.tab === id;
      tab.classList.toggle("is-active", active);
      tab.setAttribute("aria-selected", active ? "true" : "false");
      tab.tabIndex = active ? 0 : -1;
      if (active && focusTab) tab.focus();
    });
    panels.forEach(function (panel) {
      var active = panel.id === "panel-" + id;
      panel.hidden = !active;
      panel.classList.toggle("is-active", active);
      if (active) fillBars(panel);
    });
    if (history.replaceState) {
      history.replaceState(null, "", "#" + id);
    } else {
      location.hash = "#" + id;
    }
  }

  function tabFromHash() {
    var id = (location.hash || "").replace("#", "");
    if (TAB_IDS.indexOf(id) !== -1) {
      if (notice) notice.hidden = true;
      return id;
    }
    if (id) showNotice("msg_unknown_section"); /* the address named a section that does not exist */
    return TAB_IDS[0];
  }

  /* ---------- Notice (validation of the address) ---------- */

  var notice = document.getElementById("notice");
  var noticeTimer = null;

  function noticeText(key) {
    var lang = document.documentElement.lang;
    if (typeof I18N !== "undefined" && I18N[lang] && I18N[lang][key]) return I18N[lang][key];
    return "Раздел не найден — открыт раздел «Навыки».";
  }

  function showNotice(key) {
    if (!notice) return;
    notice.dataset.key = key;
    notice.textContent = noticeText(key);
    notice.hidden = false;
    clearTimeout(noticeTimer);
    noticeTimer = setTimeout(function () { notice.hidden = true; }, 6000);
  }

  tabs.forEach(function (tab, index) {
    tab.addEventListener("click", function () {
      showTab(tab.dataset.tab, false);
    });
    tab.addEventListener("keydown", function (e) {
      var next = null;
      if (e.key === "ArrowRight" || e.key === "ArrowDown") next = (index + 1) % tabs.length;
      else if (e.key === "ArrowLeft" || e.key === "ArrowUp") next = (index - 1 + tabs.length) % tabs.length;
      else if (e.key === "Home") next = 0;
      else if (e.key === "End") next = tabs.length - 1;
      if (next !== null) {
        e.preventDefault();
        showTab(tabs[next].dataset.tab, true);
      }
    });
  });

  /* ---------- Skill bars ---------- */

  function fillBars(panel) {
    if (!panel || panel.dataset.filled === "1") return;
    panel.dataset.filled = "1";
    each(".skill-fill", function (fill) {
      var skill = fill.closest(".skill");
      var value = parseInt(skill.dataset.skillValue, 10) || 0;
      /* Start at 0, then animate to the target width on the next frame. */
      window.requestAnimationFrame(function () {
        fill.style.width = value + "%";
      });
    }, panel);
  }

  /* ---------- Language ---------- */

  function t(dict, key) {
    return Object.prototype.hasOwnProperty.call(dict, key) ? dict[key] : null;
  }

  function applyLang(lang) {
    if (typeof I18N === "undefined") return; /* i18n.js failed to load: keep the Russian text from the HTML */
    var dict = I18N[lang];
    if (!dict) return;

    document.documentElement.lang = lang;
    document.title = t(dict, "doc_title") || document.title;

    var desc = document.querySelector('meta[name="description"]');
    if (desc && t(dict, "doc_description")) desc.setAttribute("content", dict.doc_description);

    each("[data-i18n]", function (el) {
      var text = t(dict, el.dataset.i18n);
      if (text !== null) el.textContent = text;
    });

    if (notice && !notice.hidden && notice.dataset.key) notice.textContent = noticeText(notice.dataset.key);

    var emblem = document.querySelector(".emblem");
    if (emblem && t(dict, "emblem_alt")) emblem.setAttribute("aria-label", dict.emblem_alt);

    var nav = document.querySelector(".tabs-bar");
    if (nav) nav.setAttribute("aria-label", dict.nav_label || "");

    var langGroup = document.querySelector(".lang-switch");
    if (langGroup) langGroup.setAttribute("aria-label", dict.lang_label || "");

    each(".lang-btn", function (btn) {
      var active = btn.dataset.lang === lang;
      btn.classList.toggle("is-active", active);
      btn.setAttribute("aria-pressed", active ? "true" : "false");
    });

    try {
      localStorage.setItem("lang", lang);
    } catch (e) { /* storage unavailable: keep the language until reload */ }
  }

  function savedLang() {
    try {
      var lang = localStorage.getItem("lang");
      if (LANGS.indexOf(lang) !== -1) return lang;
    } catch (e) { /* ignore */ }
    return null;
  }

  each(".lang-btn", function (btn) {
    btn.addEventListener("click", function () {
      applyLang(btn.dataset.lang);
    });
  });

  /* ---------- E-mail links (addresses never appear in the HTML) ---------- */

  function makeEmailItem(itemId, user, domain) {
    var item = document.getElementById(itemId);
    if (!item) return;
    var address = user + "@" + domain;
    var a = document.createElement("a");
    a.href = "mailto:" + address;
    a.textContent = address;
    item.appendChild(a);
  }

  makeEmailItem("email-main-item", "t_zhazykbayeva", "kbtu.kz");
  makeEmailItem("email-second-item", "Xorosh4elovek", "gmail.com");

  /* ---------- Init ---------- */

  applyLang(savedLang() || DEFAULT_LANG);
  showTab(tabFromHash(), false);

  window.addEventListener("hashchange", function () {
    showTab(tabFromHash(), false);
  });
})();
