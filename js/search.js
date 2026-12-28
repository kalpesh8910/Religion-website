/* Search for the Mantras and Rishi Vansh lists.
   Works with Gujarati, Hindi or English letters, and also points to matches on the other page. */
(function () {
  "use strict";

  var W = {
    ph_m: { gu: "મંત્ર શોધો, જેમ કે શિવ", hi: "मंत्र खोजें, जैसे शिव", en: "Search a mantra, e.g. Shiv" },
    ph_r: { gu: "નામ શોધો, જેમ કે શનિ", hi: "नाम खोजें, जैसे शनि", en: "Search a name, e.g. Shani" },
    none: { gu: "કંઈ મળ્યું નહીં. બીજો શબ્દ લખી જુઓ.", hi: "कुछ नहीं मिला। दूसरा शब्द लिखकर देखें।", en: "Nothing found. Try another word." },
    in_r: { gu: "ઋષિ વંશમાં", hi: "ऋषि वंश में", en: "In sage lineages" },
    in_m: { gu: "મંત્રોમાં", hi: "मंत्रों में", en: "In mantras" }
  };
  function lang() { return window.SITE_I18N.getLang(); }
  function w(k) { return W[k][lang()] || W[k].en; }

  // Same-sounding spellings become one: શિવ/શીવ, ઋષિ/રુષિ, Shiv/Shiva, हनुमान/હનુમાન
  function norm(s) {
    return String(s || "")
      .replace(/[\u0901-\u0963]/g, function (c) { return String.fromCharCode(c.charCodeAt(0) + 0x180); })
      .toLowerCase().normalize("NFD").replace(/[\u0300-\u036f]/g, "")
      .replace(/ઋ|રૂ|રુ/g, "રુ").replace(/[\u0abc\u0acd\u200c\u200d]/g, "")
      .replace(/ી/g, "િ").replace(/ૂ/g, "ુ").replace(/ઈ/g, "ઇ").replace(/ઊ/g, "ઉ")
      .replace(/[શષ]/g, "સ").replace(/ણ/g, "ન").replace(/ળ/g, "લ")
      .replace(/x/g, "ks").replace(/([kgctdpbs])h/g, "$1").replace(/ee/g, "i").replace(/oo/g, "u").replace(/w/g, "v")
      .replace(/a/g, "") // English spellings differ mostly in the a: gayatri/gaytri, shiv/shiva
      .replace(/(.)\1+/g, "$1")
      .replace(/[^a-z0-9\u0a80-\u0aff]+/g, " ").trim();
  }

  function index(items, nameKey) {
    var used = {};
    return items.map(function (x, i) {
      var slug = String(x.id || "");
      if (used[slug]) slug += "-" + i;
      used[slug] = true;
      var title = [x[nameKey], x[nameKey + "_gu"], x[nameKey + "_hi"]].join(" ");
      return { item: x, slug: slug, title: " " + norm(title), all: " " + norm(JSON.stringify(Object.keys(x).map(function (k) { return x[k]; }))) };
    });
  }

  // 2 = in the name, 1 = in the text, 0 = no
  function score(e, words) {
    // English letters match from the start of a word, as they are short without the a
    if (words.every(function (q) { return e.title.indexOf((/^[a-z]/.test(q) ? " " : "") + q) !== -1; })) return 2;
    return words.every(function (q) { return e.all.indexOf(" " + q) !== -1; }) ? 1 : 0;
  }

  document.addEventListener("DOMContentLoaded", function () {
    if (!window.SITE_I18N) return;
    var rishi = !!document.getElementById("rishi-list");
    var list = document.getElementById(rishi ? "rishi-list" : "mantra-list");
    if (!list) return;
    var data = window.SITE_DATA || {};
    var M = index(data.mantras || [], "title");
    var R = index(data.rishiVansh || [], "name");
    var own = rishi ? R : M;
    var bySlug = {};
    own.forEach(function (e) { bySlug[e.slug] = e; });

    var box = document.createElement("div");
    box.className = "find";
    box.innerHTML =
      '<svg aria-hidden="true" width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round"><circle cx="11" cy="11" r="7"/><path d="M20 20l-4-4"/></svg><input type="search" id="find-input" autocomplete="off" enterkeyhint="search">';
    var input = box.lastChild;
    var none = document.createElement("p");
    none.className = "find-none";
    none.setAttribute("role", "status");
    var other = document.createElement("div");
    other.className = "find-other";
    var panel = list.parentNode;
    panel.insertBefore(box, panel.firstChild);
    list.insertAdjacentElement("afterend", none);
    none.insertAdjacentElement("afterend", other);

    function run() {
      var q = norm(input.value);
      var words = q ? q.split(" ") : [];
      var hits = 0;
      Array.prototype.forEach.call(list.children, function (li) {
        var a = li.querySelector("a[href]");
        var e = a && bySlug[decodeURIComponent(a.getAttribute("href").replace(/^#/, ""))];
        var s = !words.length || !e ? 2 : score(e, words);
        li.style.display = s ? "" : "none";
        li.style.order = s === 1 ? 1 : "";
        if (s) hits++;
      });
      other.textContent = "";
      var found = !words.length ? [] : (rishi ? M : R)
        .map(function (e) { return { e: e, s: score(e, words) }; })
        .filter(function (x) { return x.s; })
        .sort(function (a, b) { return b.s - a.s; })
        .slice(0, 6);
      if (found.length) {
        var h = document.createElement("h2");
        h.textContent = w(rishi ? "in_m" : "in_r");
        other.appendChild(h);
        found.forEach(function (x) {
          var it = x.e.item, key = rishi ? "title" : "name";
          var a = document.createElement("a");
          a.href = (rishi ? "mantras.html#" : "rishi-vansh.html#") + x.e.slug;
          a.textContent = it[key + "_" + lang()] || it[key];
          other.appendChild(a);
        });
      }
      none.textContent = words.length && !hits && !found.length ? w("none") : "";
    }

    function words() {
      input.placeholder = w(rishi ? "ph_r" : "ph_m");
      input.setAttribute("aria-label", input.placeholder);
      run();
    }
    words();
    input.addEventListener("input", run);
    input.addEventListener("keydown", function (e) { if (e.key === "Enter") input.blur(); });
    new MutationObserver(run).observe(list, { childList: true });
    new MutationObserver(words).observe(document.documentElement, { attributes: true, attributeFilter: ["lang"] });
  });
})();
