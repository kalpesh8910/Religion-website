/* WhatsApp sharing: adds a share button to every mantra, sage and card.
   The message is read from what is on screen, so new content gets it by itself. */
(function () {
  "use strict";

  // Which language block to send when a page shows several
  var ORDER = { gu: ["gu", "hi", "en"], hi: ["hi", "en", "gu"], en: ["en", "hi", "gu"] };
  var DESKTOP_MAX = 6000; // a longer web address can be refused

  function t(k) { return window.SITE_I18N.t(k); }
  function lang() { return window.SITE_I18N.getLang(); }
  function tidy(s) {
    return String(s || "").replace(/[ \t\u00a0]+/g, " ").replace(/ *\n */g, "\n").replace(/\n{3,}/g, "\n\n").trim();
  }

  function blockLang(block) {
    var el = block.querySelector("[lang]");
    return el ? el.getAttribute("lang") : "";
  }

  function pickBlocks(group) {
    var blocks = Array.prototype.slice.call(group.children);
    var order = ORDER[lang()] || ORDER.en;
    for (var i = 0; i < order.length; i++) {
      var hit = blocks.filter(function (b) { return blockLang(b) === order[i]; });
      if (hit.length) return order[i] === "gu" && lang() === "gu" ? hit.slice(-1) : hit.slice(0, 1);
    }
    return blocks;
  }

  function read(el, out) {
    Array.prototype.forEach.call(el.children, function (c) {
      if (c.matches(".wa-share, h2, .meta")) return;
      if (c.matches(".mantra-bilingual")) { pickBlocks(c).forEach(function (b) { read(b, out); }); return; }
      if (c.matches(".mantra-lang-heading")) return;
      if (c.matches("ul, ol")) {
        out.push(Array.prototype.map.call(c.children, function (li) { return "• " + tidy(li.innerText); }).join("\n"));
        return;
      }
      if (c.matches(".rishi-relations")) {
        out.push(Array.prototype.map.call(c.children, function (r) {
          return tidy(Array.prototype.map.call(r.children, function (s) { return s.innerText; }).join(" ")).replace(" : ", ": ");
        }).join("\n"));
        return;
      }
      if (c.matches("h3, h4")) { out.push("*" + tidy(c.innerText) + "*"); return; }
      if (c.matches("div, section") && c.querySelector("ul, h3, h4")) { read(c, out); return; }
      var s = tidy(c.innerText);
      if (s) out.push(s);
    });
  }

  function pageUrl(hash) {
    return location.origin + location.pathname + (hash ? "#" + hash : "");
  }

  function messageFor(btn) {
    var home = btn.closest(".home-page");
    if (home) {
      var bits = [".home-banner-title", ".home-banner-welcome"].map(function (q) {
        var e = home.querySelector(q);
        return e ? tidy(e.innerText) : "";
      });
      return { body: "*" + bits[0] + "*\n" + bits[1], url: location.origin + "/" };
    }
    var card = btn.closest(".card");
    var h = card.querySelector("h2, h3");
    var out = [];
    if (h) out.push("*" + tidy(h.innerText).replace(/:$/, "") + "*");
    read(card, out);
    var hash = card.id && card.id.indexOf("-detail-content") === -1 ? card.id : location.hash.replace(/^#/, "");
    return { body: out.filter(Boolean).join("\n\n"), url: pageUrl(hash) };
  }

  function toast(msg) {
    var el = document.createElement("div");
    el.className = "wa-toast";
    el.setAttribute("role", "status");
    el.textContent = msg;
    document.body.appendChild(el);
    setTimeout(function () { el.remove(); }, 4000);
  }

  function send(btn) {
    var m = messageFor(btn);
    var tail = "\n\n🙏 " + t("share_more") + "\n" + m.url;
    var mobile = /Android|iPhone|iPad|iPod/i.test(navigator.userAgent) ||
      (navigator.platform === "MacIntel" && navigator.maxTouchPoints > 1);
    if (mobile) {
      location.href = "whatsapp://send?text=" + encodeURIComponent(m.body + tail);
      setTimeout(function () {
        if (!document.hidden && document.hasFocus()) toast(t("share_no_app"));
      }, 2500);
      return;
    }
    var lines = m.body.split("\n");
    var body = m.body;
    while (encodeURIComponent(body + tail).length > DESKTOP_MAX && lines.length > 1) {
      lines.pop();
      body = lines.join("\n") + "\n…";
    }
    window.open("https://wa.me/?text=" + encodeURIComponent(body + tail), "_blank", "noopener");
  }

  function makeButton() {
    var b = document.createElement("button");
    b.type = "button";
    b.className = "wa-share";
    b.innerHTML =
      '<svg aria-hidden="true" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.1" stroke-linecap="round" stroke-linejoin="round"><path d="M14 5l7 6.5-7 6.5v-4C8 14 5 15.5 3 19c0-6 4-10 11-10z"/></svg><span data-i18n="share_whatsapp"></span>';
    b.lastChild.textContent = t("share_whatsapp");
    b.addEventListener("click", function () { send(b); });
    return b;
  }

  // An address of its own for each card, so the link opens at that card
  function cardId(card, h) {
    if (card.id) return;
    var k = h.getAttribute("data-i18n");
    if (k) card.id = k.replace(/_(title|h2)$/, "").replace(/_/g, "-");
  }

  function addButtons() {
    document.querySelectorAll("main .card").forEach(function (card) {
      var h = card.querySelector("h2, h3");
      if (!h || card.querySelector(".wa-share")) return;
      if (card.classList.contains("mantra-detail-card")) {
        (card.querySelector(".meta") || h).insertAdjacentElement("afterend", makeButton());
      } else {
        cardId(card, h);
        card.appendChild(makeButton());
      }
    });
    var home = document.querySelector(".home-page");
    if (home && !home.querySelector(".wa-share")) home.appendChild(makeButton());
  }

  document.addEventListener("DOMContentLoaded", function () {
    if (!window.SITE_I18N) return;
    addButtons();
    var main = document.querySelector("main");
    if (main) new MutationObserver(addButtons).observe(main, { childList: true, subtree: true });
    var id = decodeURIComponent(location.hash.replace(/^#/, ""));
    var target = id && document.getElementById(id);
    if (target && target.classList.contains("card")) {
      window.addEventListener("load", function () { target.scrollIntoView(); });
    }
  });
})();
