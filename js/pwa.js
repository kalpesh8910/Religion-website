/* Religion & Mantras — PWA layer: service-worker registration, install
   prompt, and the app-style bottom tab bar (mobile). Vanilla JS, no deps. */
(function () {
  "use strict";

  /* ---- 1. Register the service worker ---------------------------------- */
  if ("serviceWorker" in navigator && location.protocol.indexOf("http") === 0) {
    window.addEventListener("load", function () {
      navigator.serviceWorker.register("service-worker.js", { updateViaCache: "none" }).catch(function () {});
    });
  }

  /* ---- 2. Localized labels (own small map; no edits to i18n.js) --------- */
  var LABELS = {
    home:      { en: "Home",      gu: "હોમ",        hi: "होम" },
    mantras:   { en: "Mantras",   gu: "મંત્રો",      hi: "मंत्र" },
    rishi:     { en: "Sages",     gu: "ઋષિ",        hi: "ऋषि" },
    daily:     { en: "Daily",     gu: "રોજનું",      hi: "रोज़" },
    aarti:     { en: "Aarti",     gu: "આરતી",       hi: "आरती" },
    calendar:  { en: "Calendar",  gu: "કેલેન્ડર",   hi: "कैलेंडर" },
    asan:      { en: "Asan",      gu: "આસન",        hi: "आसन" },
    upayo:     { en: "Upayo",     gu: "ઉપાય",       hi: "उपाय" },
    vahivato:  { en: "Vahivato",  gu: "વહીવટ",       hi: "वहीवट" },
    knowledge: { en: "Knowledge", gu: "જ્ઞાન",       hi: "ज्ञान" },
    more:      { en: "More",      gu: "વધુ",        hi: "और" },
    more_title: { en: "More pages", gu: "બીજા વિભાગ", hi: "अन्य विभाग" },
    close:     { en: "Close",     gu: "બંધ કરો",     hi: "बंद करें" },
    itihas:    { en: "History",   gu: "ઇતિહાસ",      hi: "इतिहास" },
    profile:   { en: "Profile",   gu: "પ્રોફાઇલ",    hi: "प्रोफ़ाइल" },
    install:   { en: "Install app", gu: "એપ ઇન્સ્ટોલ કરો", hi: "ऐप इंस्टॉल करें" },
    install_hint: {
      en: "Add Religion & Mantras to your home screen.",
      gu: "Religion & Mantras ને તમારા હોમ સ્ક્રીન પર ઉમેરો.",
      hi: "Religion & Mantras को अपनी होम स्क्रीन पर जोड़ें."
    },
    later:     { en: "Not now",   gu: "પછી",         hi: "बाद में" }
  };

  function lang() {
    try { if (window.SITE_I18N && SITE_I18N.getLang) return SITE_I18N.getLang(); } catch (e) {}
    return "en";
  }
  function L(key) {
    var row = LABELS[key] || {};
    return row[lang()] || row.en || key;
  }

  /* ---- 3. Bottom tab bar ------------------------------------------------ */
  var ICON = {
    home: '<path d="M3 11.5 12 4l9 7.5"/><path d="M5 10v10h14V10"/>',
    mantras: '<path d="M4 5a2 2 0 0 1 2-2h12v16H6a2 2 0 0 0-2 2z"/><path d="M8 7h7M8 11h7"/>',
    rishi: '<circle cx="9" cy="8" r="3"/><path d="M3.5 19a5.5 5.5 0 0 1 11 0"/><circle cx="17.5" cy="9.5" r="2.2"/><path d="M15.2 18.6a4 4 0 0 1 5.8-2.3"/>',
    daily: '<path d="M3 19h18M6.5 15.5a5.5 5.5 0 0 1 11 0M12 3.5v3M4.6 7.6l1.8 1.8M19.4 7.6l-1.8 1.8M2.5 15.5h1M20.5 15.5h1"/>',
    aarti: '<path d="M12 2.8v2.4M6.5 17c1.2-1.4 1.5-3 1.5-5.6a4 4 0 0 1 8 0c0 2.6.3 4.2 1.5 5.6zM4.8 17h14.4M10.4 19.5a1.7 1.7 0 0 0 3.2 0"/>',
    calendar: '<rect x="3.5" y="4.5" width="17" height="16" rx="2"/><path d="M3.5 9h17M8 3v3M16 3v3"/>',
    asan: '<circle cx="12" cy="12" r="2.3"/><path d="M12 3.2c1.9 1.3 2.7 3.5 2 5.6M12 20.8c-1.9-1.3-2.7-3.5-2-5.6M3.2 12c1.3-1.9 3.5-2.7 5.6-2M20.8 12c-1.3 1.9-3.5 2.7-5.6 2"/>',
    upayo: '<path d="M9.5 17.5h5M10.5 20.5h3"/><path d="M12 3.5a5.5 5.5 0 0 0-3.4 9.8c.6.5 1 1.2 1.1 2h4.6c.1-.8.5-1.5 1.1-2A5.5 5.5 0 0 0 12 3.5z"/>',
    vahivato: '<path d="M12 3c1.6 2 2.4 3.6 2.4 5a2.4 2.4 0 0 1-4.8 0c0-1.4.8-3 2.4-5z"/><path d="M5 14h14l-1.5 4.5a2 2 0 0 1-1.9 1.5H8.4a2 2 0 0 1-1.9-1.5z"/><path d="M12 10.4V14"/>',
    knowledge: '<path d="m12 3 2.2 4.6L19 9l-3.6 3.2L16.4 17 12 14.6 7.6 17l1-4.8L5 9l4.8-1.4z"/>',
    more: '<rect x="4" y="4" width="6.5" height="6.5" rx="1.5"/><rect x="13.5" y="4" width="6.5" height="6.5" rx="1.5"/><rect x="4" y="13.5" width="6.5" height="6.5" rx="1.5"/><rect x="13.5" y="13.5" width="6.5" height="6.5" rx="1.5"/>',
    itihas: '<path d="M7 4h11a2 2 0 0 1 2 2v1h-4M7 4a2 2 0 0 0-2 2v11M7 4a2 2 0 0 1 2 2v12a2 2 0 0 0 2 2h3a2 2 0 0 0 2-2V6"/><path d="M5 17H3v1a2 2 0 0 0 2 2h6M11.5 9h2M11.5 13h2"/>',
    profile: '<circle cx="12" cy="8" r="3.5"/><path d="M5.5 20a6.5 6.5 0 0 1 13 0"/>'
  };
  // Four main tabs stay in the bar; "More" opens the rest, so a new page only needs a line in MORE
  var TABS = [
    { href: "index.html", key: "home", icon: "home" },
    { href: "mantras.html", key: "mantras", icon: "mantras" },
    { href: "aarti.html", key: "aarti", icon: "aarti" },
    { href: "calendar.html", key: "calendar", icon: "calendar" }
  ];
  var MORE = [
    { href: "daily-karvanu.html", key: "daily", icon: "daily" },
    { href: "rishi-vansh.html", key: "rishi", icon: "rishi" },
    { href: "dharm-knowledge.html", key: "knowledge", icon: "knowledge" },
    { href: "itihas.html", key: "itihas", icon: "itihas" },
    { href: "dharm-vahivato.html", key: "vahivato", icon: "vahivato" },
    { href: "upayo.html", key: "upayo", icon: "upayo" },
    { href: "asan-fulo.html", key: "asan", icon: "asan" }
  ];

  function currentFile() {
    var f = (location.pathname.split("/").pop() || "index.html").replace(/\.html$/, "");
    return f || "index";
  }

  function buildTabBar() {
    if (document.querySelector(".app-tabbar")) return;
    var cur = currentFile();
    var nav = document.createElement("nav");
    nav.className = "app-tabbar";
    nav.setAttribute("aria-label", "App");
    function isHere(t) { return t.href.replace(/\.html$/, "") === cur; }
    function inside(t) {
      return '<svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">' +
        ICON[t.icon] + "</svg>" +
        '<span class="app-tab-label" data-tabkey="' + t.key + '">' + L(t.key) + "</span>";
    }
    function link(cls, t) {
      return '<a class="' + cls + '" href="' + t.href + '"' + (isHere(t) ? ' aria-current="page"' : "") + ">" + inside(t) + "</a>";
    }
    var html = TABS.map(function (t) { return link("app-tab", t); }).join("") +
      '<button type="button" class="app-tab' + (MORE.some(isHere) ? " is-here" : "") + '" id="app-more" aria-haspopup="dialog" aria-expanded="false">' +
      inside({ key: "more", icon: "more" }) + "</button>";
    nav.innerHTML = html;
    document.body.appendChild(nav);
    document.body.classList.add("has-tabbar");

    var sheet = document.createElement("dialog");
    sheet.className = "more-sheet";
    sheet.setAttribute("aria-labelledby", "more-sheet-title");
    sheet.innerHTML = '<div class="more-sheet-in"><div class="more-sheet-head"><h2 id="more-sheet-title" class="app-tab-label" data-tabkey="more_title">' + L("more_title") + "</h2>" +
      '<button type="button" class="more-sheet-close"><span class="app-tab-label" data-tabkey="close">' + L("close") + "</span></button></div>" +
      '<div class="more-grid">' + MORE.map(function (t) { return link("more-tile", t); }).join("") + "</div></div>";
    document.body.appendChild(sheet);
    var more = nav.querySelector("#app-more");
    more.addEventListener("click", function () { sheet.showModal(); more.setAttribute("aria-expanded", "true"); });
    sheet.addEventListener("close", function () { more.setAttribute("aria-expanded", "false"); });
    // The close button, or a tap outside the sheet
    sheet.addEventListener("click", function (e) {
      if (e.target === sheet || e.target.closest(".more-sheet-close")) sheet.close();
    });

    /* Explicit "more tabs" chevron — tap to scroll the bar. */
    var cue = document.createElement("button");
    cue.type = "button";
    cue.className = "tabbar-scroll-cue";
    cue.setAttribute("aria-label", "Show more tabs");
    cue.innerHTML = '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M9 5l7 7-7 7"/></svg>';
    cue.addEventListener("click", function () {
      nav.scrollBy({ left: Math.round(nav.clientWidth * 0.7), behavior: "smooth" });
    });
    document.body.appendChild(cue);

    nav.addEventListener("scroll", updateTabScrollHint, { passive: true });
    window.addEventListener("resize", updateTabScrollHint);
    requestAnimationFrame(updateTabScrollHint);
  }

  /* Fade + chevron on whichever edge has more tabs off-screen. */
  function updateTabScrollHint() {
    var bar = document.querySelector(".app-tabbar");
    if (!bar) return;
    var max = bar.scrollWidth - bar.clientWidth;
    var moreRight = bar.scrollLeft < max - 2;
    bar.classList.toggle("tabbar-more-left", bar.scrollLeft > 2);
    bar.classList.toggle("tabbar-more-right", moreRight);
    var cue = document.querySelector(".tabbar-scroll-cue");
    if (cue) cue.classList.toggle("is-visible", moreRight);
  }

  function refreshTabLabels() {
    document.querySelectorAll(".app-tab-label[data-tabkey]").forEach(function (el) {
      el.textContent = L(el.getAttribute("data-tabkey"));
    });
    var b = document.getElementById("pwa-install-btn");
    if (b) b.textContent = L("install");
    var h = document.getElementById("pwa-install-hint");
    if (h) h.textContent = L("install_hint");
    var l = document.getElementById("pwa-install-later");
    if (l) l.textContent = L("later");
    requestAnimationFrame(updateTabScrollHint);
  }

  /* ---- 4. Install prompt (Add to Home Screen) -------------------------- */
  var deferredPrompt = null;

  function buildInstallBanner() {
    if (document.getElementById("pwa-install")) return;
    var bar = document.createElement("div");
    bar.id = "pwa-install";
    bar.className = "pwa-install";
    bar.setAttribute("role", "dialog");
    bar.setAttribute("aria-label", "Install app");
    bar.innerHTML =
      '<div class="pwa-install-inner">' +
      '<img class="pwa-install-icon" src="icon/icon-192.png" alt="" width="40" height="40">' +
      '<p class="pwa-install-text" id="pwa-install-hint">' + L("install_hint") + "</p>" +
      '<div class="pwa-install-actions">' +
      '<button type="button" class="pwa-install-later" id="pwa-install-later">' + L("later") + "</button>" +
      '<button type="button" class="pwa-install-btn" id="pwa-install-btn">' + L("install") + "</button>" +
      "</div></div>";
    document.body.appendChild(bar);

    document.getElementById("pwa-install-later").addEventListener("click", function () {
      bar.classList.remove("is-visible");
      try { sessionStorage.setItem("pwaInstallDismissed", "1"); } catch (e) {}
    });
    document.getElementById("pwa-install-btn").addEventListener("click", function () {
      if (!deferredPrompt) return;
      deferredPrompt.prompt();
      deferredPrompt.userChoice.finally(function () {
        deferredPrompt = null;
        bar.classList.remove("is-visible");
      });
    });
  }

  function maybeShowInstall() {
    var dismissed = false;
    try { dismissed = sessionStorage.getItem("pwaInstallDismissed") === "1"; } catch (e) {}
    if (dismissed || !deferredPrompt) return;
    buildInstallBanner();
    var bar = document.getElementById("pwa-install");
    if (bar) requestAnimationFrame(function () { bar.classList.add("is-visible"); });
  }

  window.addEventListener("beforeinstallprompt", function (e) {
    e.preventDefault();
    deferredPrompt = e;
    maybeShowInstall();
  });
  window.addEventListener("appinstalled", function () {
    deferredPrompt = null;
    var bar = document.getElementById("pwa-install");
    if (bar) bar.classList.remove("is-visible");
  });

  /* ---- 5. Boot --------------------------------------------------------- */
  function boot() {
    buildTabBar();
    var sel = document.getElementById("site-lang");
    if (sel) sel.addEventListener("change", function () { setTimeout(refreshTabLabels, 0); });
    if (deferredPrompt) maybeShowInstall();
  }
  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", boot);
  } else {
    boot();
  }
})();
