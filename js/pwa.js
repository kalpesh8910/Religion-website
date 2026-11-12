/* Religion & Mantras — PWA layer: service-worker registration, install
   prompt, and the app-style bottom tab bar (mobile). Vanilla JS, no deps. */
(function () {
  "use strict";

  /* ---- 1. Register the service worker ---------------------------------- */
  if ("serviceWorker" in navigator && location.protocol.indexOf("http") === 0) {
    window.addEventListener("load", function () {
      navigator.serviceWorker.register("service-worker.js").catch(function () {});
    });
  }

  /* ---- 2. Localized labels (own small map; no edits to i18n.js) --------- */
  var LABELS = {
    home:      { en: "Home",      gu: "હોમ",        hi: "होम" },
    mantras:   { en: "Mantras",   gu: "મંત્રો",      hi: "मंत्र" },
    daily:     { en: "Daily",     gu: "રોજનું",      hi: "रोज़" },
    knowledge: { en: "Knowledge", gu: "જ્ઞાન",       hi: "ज्ञान" },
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
    daily: '<rect x="3.5" y="4.5" width="17" height="16" rx="2"/><path d="M3.5 9h17M8 3v3M16 3v3"/>',
    knowledge: '<path d="m12 3 2.2 4.6L19 9l-3.6 3.2L16.4 17 12 14.6 7.6 17l1-4.8L5 9l4.8-1.4z"/>',
    profile: '<circle cx="12" cy="8" r="3.5"/><path d="M5.5 20a6.5 6.5 0 0 1 13 0"/>'
  };
  var TABS = [
    { href: "index.html", key: "home", icon: "home" },
    { href: "mantras.html", key: "mantras", icon: "mantras" },
    { href: "daily-karvanu.html", key: "daily", icon: "daily" },
    { href: "dharm-knowledge.html", key: "knowledge", icon: "knowledge" },
    { href: "profile.html", key: "profile", icon: "profile" }
  ];

  function currentFile() {
    var f = location.pathname.split("/").pop();
    return f || "index.html";
  }

  function buildTabBar() {
    if (document.querySelector(".app-tabbar")) return;
    var cur = currentFile();
    var nav = document.createElement("nav");
    nav.className = "app-tabbar";
    nav.setAttribute("aria-label", "App");
    var html = "";
    TABS.forEach(function (t) {
      var active = (t.href === cur || (cur === "index.html" && t.href === "index.html")) ? ' aria-current="page"' : "";
      html +=
        '<a class="app-tab" href="' + t.href + '"' + active + '>' +
        '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">' +
        ICON[t.icon] + "</svg>" +
        '<span class="app-tab-label" data-tabkey="' + t.key + '">' + L(t.key) + "</span>" +
        "</a>";
    });
    nav.innerHTML = html;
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
