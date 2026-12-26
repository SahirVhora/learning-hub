(function () {
  "use strict";

  var THEME_KEY = "studyspark-color-scheme";
  var YEAR4_KEY = "studyspark-year4-progress";

  function detectRootPrefix() {
    var script = document.querySelector('script[src*="suite-shell.js"]');
    if (script && script.getAttribute("data-suite-root")) {
      return script.getAttribute("data-suite-root");
    }
    var p = window.location.pathname;
    if (p.indexOf("/word-workout/") !== -1 || p.indexOf("/worksheets/") !== -1 || p.indexOf("/year4/") !== -1) {
      return "../";
    }
    return "./";
  }

  function safeParse(raw, fallback) {
    try { return raw ? JSON.parse(raw) : fallback; } catch (err) { return fallback; }
  }

  function computeSummary() {
    var ls = window.localStorage;
    var core = safeParse(ls.getItem("studyspark.v1"), null);
    var drillAttempts = 0;
    var drillStreak = 0;
    if (core && Array.isArray(core.profiles) && core.profiles.length > 0) {
      var active = core.profiles.find(function (p) { return p && p.id === core.activeProfileId; }) || core.profiles[0];
      if (active) {
        if (Array.isArray(active.attempts)) drillAttempts = active.attempts.length;
        else if (active.stats && Number.isFinite(active.stats.totalAnswered)) drillAttempts = active.stats.totalAnswered;
        if (active.stats && Number.isFinite(active.stats.streakDays)) drillStreak = active.stats.streakDays;
        else if (Number.isFinite(active.streakDays)) drillStreak = active.streakDays;
      }
    }

    var wordsMastered = 0;
    var wordDays = 0;
    for (var i = 0; i < ls.length; i += 1) {
      var k = ls.key(i);
      if (k && k.indexOf("word-workout-") === 0) {
        var arr = safeParse(ls.getItem(k), []);
        if (Array.isArray(arr) && arr.length > 0) {
          wordDays += 1;
          wordsMastered += arr.length;
        }
      }
    }

    var wsProgress = safeParse(ls.getItem("ws-progress"), []);
    var worksheetsCompleted = Array.isArray(wsProgress) ? wsProgress.length : 0;
    var y4 = safeParse(ls.getItem(YEAR4_KEY), []);
    var year4Papers = Array.isArray(y4) ? y4.length : 0;

    return {
      xp: drillAttempts * 5 + wordsMastered * 10 + worksheetsCompleted * 25 + year4Papers * 30,
      streak: Math.max(drillStreak, wordDays),
    };
  }

  function getMeta() {
    return document.querySelector('meta[name="color-scheme"]');
  }

  function osDark() {
    return Boolean(window.matchMedia && window.matchMedia("(prefers-color-scheme: dark)").matches);
  }

  function applyTheme(stored) {
    var meta = getMeta();
    if (!meta) return;
    if (stored === "light" || stored === "dark") {
      meta.setAttribute("content", stored);
      document.documentElement.setAttribute("data-theme", stored);
    } else {
      meta.setAttribute("content", "light dark");
      document.documentElement.removeAttribute("data-theme");
    }
  }

  function initTheme() {
    var stored = null;
    try {
      var v = window.localStorage.getItem(THEME_KEY);
      if (v === "light" || v === "dark") stored = v;
    } catch (err) {}
    applyTheme(stored);
  }

  function toggleTheme() {
    var meta = getMeta();
    var content = meta ? meta.getAttribute("content") : "light dark";
    var rendered = content === "dark" || content === "light" ? content : (osDark() ? "dark" : "light");
    var target = rendered === "dark" ? "light" : "dark";
    var matchesOs = (target === "dark" && osDark()) || (target === "light" && !osDark());
    var nextStored = matchesOs ? null : target;
    try {
      if (nextStored) window.localStorage.setItem(THEME_KEY, nextStored);
      else window.localStorage.removeItem(THEME_KEY);
    } catch (err) {}
    applyTheme(nextStored);
  }

  function activeKey() {
    var p = window.location.pathname;
    if (p.indexOf("/word-workout/") !== -1) return "word-workout";
    if (p.indexOf("/worksheets/") !== -1) return "worksheets";
    if (p.indexOf("/year4/") !== -1) return "year4";
    if (p.indexOf("suite-pack.html") !== -1) return "suite-pack";
    return "index";
  }

  function refreshXpPill() {
    var el = document.getElementById("ss-xp-text");
    if (!el) return;
    try {
      var s = computeSummary();
      el.textContent = s.xp + " XP" + (s.streak > 0 ? " · " + s.streak + "d" : "");
    } catch (err) {
      el.textContent = "0 XP";
    }
  }

  function trackYear4Clicks() {
    if (activeKey() !== "year4") return;
    document.addEventListener("click", function (e) {
      var link = e.target && e.target.closest ? e.target.closest("a[href]") : null;
      if (!link) return;
      var href = link.getAttribute("href") || "";
      if (!/\.pdf(\?|#|$)/i.test(href)) return;
      try {
        var list = safeParse(window.localStorage.getItem(YEAR4_KEY), []);
        if (!Array.isArray(list)) list = [];
        if (list.indexOf(href) === -1) {
          list.push(href);
          window.localStorage.setItem(YEAR4_KEY, JSON.stringify(list));
          refreshXpPill();
        }
      } catch (err) {}
    });
  }

  function buildBar() {
    if (document.querySelector(".ss-suite-bar")) return;
    var root = detectRootPrefix();
    var current = activeKey();

    var items = [
      { key: "index", href: root + "index.html", label: "Today's Drill" },
      { key: "word-workout", href: root + "word-workout/index.html", label: "Word Workout" },
      { key: "worksheets", href: root + "worksheets/index.html", label: "Worksheets" },
      { key: "year4", href: root + "year4/index.html", label: "Year 4 Papers" },
      { key: "suite-pack", href: root + "suite-pack.html", label: "Weekly Pack (PDF)" },
    ];

    var bar = document.createElement("header");
    bar.className = "ss-suite-bar no-print";
    bar.setAttribute("role", "banner");

    var brand = document.createElement("a");
    brand.className = "ss-brand";
    brand.href = root + "index.html";
    brand.innerHTML = '<span class="ss-brand-bolt" aria-hidden="true">⚡</span><span>StudySpark Suite</span>';

    var nav = document.createElement("nav");
    nav.className = "ss-nav";
    nav.setAttribute("aria-label", "StudySpark Suite");
    items.forEach(function (item) {
      var a = document.createElement("a");
      a.href = item.href;
      a.textContent = item.label;
      if (item.key === current) a.setAttribute("aria-current", "page");
      nav.appendChild(a);
    });

    var actions = document.createElement("div");
    actions.className = "ss-actions";

    var xp = document.createElement("a");
    xp.className = "ss-xp-pill";
    xp.href = root + "suite-pack.html";
    xp.title = "View unified StudySpark progress and printable weekly pack";
    xp.innerHTML = '<span id="ss-xp-text">0 XP</span>';

    var themeBtn = document.createElement("button");
    themeBtn.type = "button";
    themeBtn.className = "ss-theme-btn";
    themeBtn.id = "ss-theme-toggle";
    themeBtn.innerHTML =
      '<span class="ss-icon-moon" aria-hidden="true">☾</span>' +
      '<span class="ss-icon-sun" aria-hidden="true">☀</span>' +
      '<span class="ss-sr-only ss-label-dark">Switch to dark theme</span>' +
      '<span class="ss-sr-only ss-label-light">Switch to light theme</span>';
    themeBtn.addEventListener("click", toggleTheme);

    actions.append(xp, themeBtn);
    bar.append(brand, nav, actions);
    document.body.prepend(bar);
    refreshXpPill();
  }

  function init() {
    initTheme();
    buildBar();
    trackYear4Clicks();
    window.addEventListener("storage", function (e) {
      if (e.key === THEME_KEY) initTheme();
      refreshXpPill();
    });
  }

  initTheme();
  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", init);
  } else {
    init();
  }
})();
