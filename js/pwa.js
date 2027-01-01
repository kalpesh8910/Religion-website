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
    all:       { en: "All sections", gu: "બધા વિભાગ", hi: "सभी विभाग" },
    home:      { en: "Home",      gu: "હોમ",        hi: "होम" },
    mantras:   { en: "Mantras",   gu: "મંત્રો",      hi: "मंत्र" },
    rishi:     { en: "Sages",     gu: "ઋષિ",        hi: "ऋषि" },
    daily:     { en: "Daily",     gu: "રોજનું",      hi: "रोज़" },
    aarti:     { en: "Aarti",     gu: "આરતી",       hi: "आरती" },
    cards:     { en: "Cards",     gu: "શુભેચ્છા",   hi: "शुभकामना" },
    calendar:  { en: "Calendar",  gu: "કેલેન્ડર",   hi: "कैलेंडर" },
    asan:      { en: "Asan",      gu: "આસન",        hi: "आसन" },
    upayo:     { en: "Upayo",     gu: "ઉપાય",       hi: "उपाय" },
    vahivato:  { en: "Vahivato",  gu: "વહીવટ",       hi: "वहीवट" },
    knowledge: { en: "Knowledge", gu: "જ્ઞાન",       hi: "ज्ञान" },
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

  /* ---- 3. Sections: tiles on the home page, a way back elsewhere -------- */
  var ICON = {
    all: '<rect x="4" y="4" width="6.5" height="6.5" rx="1.5"/><rect x="13.5" y="4" width="6.5" height="6.5" rx="1.5"/><rect x="4" y="13.5" width="6.5" height="6.5" rx="1.5"/><rect x="13.5" y="13.5" width="6.5" height="6.5" rx="1.5"/>'
  };
  // Every section, as picture tiles on the home page. A new page only needs a line here
  // (and its name in LABELS).
  var SECTIONS = [
    { href: "mantras.html", key: "mantras", img: "mantra/shiv-no-mantra" },
    { href: "aarti.html", key: "aarti", img: "mantra/deep-jyoti-mantra" },
    { href: "calendar.html", key: "calendar", img: "mantra/surya-mantra" },
    { href: "shubhechha.html", key: "cards", img: "card/icon" },
    { href: "daily-karvanu.html", key: "daily", img: "mantra/karadarshan-mantra" },
    { href: "rishi-vansh.html", key: "rishi", img: "rishi/durvasa-rishi" },
    { href: "dharm-knowledge.html", key: "knowledge", img: "mantra/saraswati-dhyana-mantra" },
    { href: "itihas.html", key: "itihas", img: "itihas/harsiddhi" },
    { href: "dharm-vahivato.html", key: "vahivato", img: "mantra/swastik-mangalam-mantra" },
    { href: "upayo.html", key: "upayo", img: "mantra/tulsi-mantra-shiv-sakhi" },
    { href: "asan-fulo.html", key: "asan", img: "mantra/asan-gananayaka-mantra" }
  ];

  function currentFile() {
    var f = (location.pathname.split("/").pop() || "index.html").replace(/\.html$/, "");
    return f || "index";
  }

  function label(key) {
    return '<span class="app-tab-label" data-tabkey="' + key + '">' + L(key) + "</span>";
  }

  /* Home: the tiles. Every other page: one button at the bottom that leads back to them. */
  function buildNavigation() {
    var tiles = document.getElementById("vibhag");
    if (tiles) {
      tiles.innerHTML = SECTIONS.map(function (s) {
        return '<a href="' + s.href + '"><img src="images/' + s.img + '.svg" alt="" width="120" height="120" decoding="async">' + label(s.key) + "</a>";
      }).join("");
      if (location.hash === "#vibhag") tiles.scrollIntoView({ behavior: "instant" });
      return;
    }
    if (currentFile() === "index" || document.querySelector(".app-tabbar")) return;
    var nav = document.createElement("nav");
    nav.className = "app-tabbar";
    nav.setAttribute("aria-label", "App");
    nav.innerHTML = '<a class="all-sections" href="index.html#vibhag"><svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">' + ICON.all + "</svg>" + label("all") + "</a>";
    document.body.appendChild(nav);
    document.body.classList.add("has-tabbar");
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
    buildNavigation();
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
