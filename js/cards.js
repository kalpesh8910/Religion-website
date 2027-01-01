/* Greeting card page: pick a card, add a name, send the picture on WhatsApp. */
(function () {
  "use strict";
  var WIDE = 1080, HIGH = 1350;
  var W = {
    pick: { gu: "કાર્ડ પસંદ કરો", hi: "कार्ड चुनें", en: "Choose a card" },
    name: { gu: "કાર્ડ પર તમારું નામ", hi: "कार्ड पर आपका नाम", en: "Your name on the card" },
    name_hint: { gu: "નામ ન લખવું હોય તો ખાલી રાખો.", hi: "नाम न लिखना हो तो खाली छोड़ दें।", en: "Leave it empty to send without a name." },
    send: { gu: "WhatsApp પર મોકલો", hi: "WhatsApp पर भेजें", en: "Send on WhatsApp" },
    save: { gu: "ફોટો સેવ કરો", hi: "फ़ोटो सेव करें", en: "Save the picture" },
    how: { gu: "જે યાદી ખૂલે તેમાંથી WhatsApp પસંદ કરો.", hi: "जो सूची खुले उसमें से WhatsApp चुनें।", en: "Choose WhatsApp in the list that opens." },
    saved: { gu: "ફોટો ફોનમાં સેવ થયો. હવે WhatsApp ખોલી ગેલેરીમાંથી મોકલો.", hi: "फ़ोटो फ़ोन में सेव हो गई। अब WhatsApp खोलकर गैलरी से भेजें।", en: "The picture is saved. Open WhatsApp and send it from your gallery." },
    failed: { gu: "કાર્ડ બની શક્યું નહીં. ઇન્ટરનેટ જોઈ ફરી પ્રયત્ન કરો.", hi: "कार्ड नहीं बन सका। इंटरनेट देखकर फिर कोशिश करें।", en: "The card could not be made. Check the internet and try again." },
    any: { gu: "ગમે ત્યારે", hi: "कभी भी", en: "Any day" }
  };
  var MON = {
    gu: ["જાન્યુઆરી", "ફેબ્રુઆરી", "માર્ચ", "એપ્રિલ", "મે", "જૂન", "જુલાઈ", "ઑગસ્ટ", "સપ્ટેમ્બર", "ઑક્ટોબર", "નવેમ્બર", "ડિસેમ્બર"],
    hi: ["जनवरी", "फ़रवरी", "मार्च", "अप्रैल", "मई", "जून", "जुलाई", "अगस्त", "सितंबर", "अक्टूबर", "नवंबर", "दिसंबर"],
    en: ["January", "February", "March", "April", "May", "June", "July", "August", "September", "October", "November", "December"]
  };
  var cards = window.SITE_CARDS, now, canvas, input, note, file, run = 0;
  function $(id) { return document.getElementById(id); }
  function lang() { return window.SITE_I18N.getLang(); }
  function w(k) { return W[k][lang()] || W[k].en; }
  function words(c) { return c[lang()] || c.en; }
  function face() { return lang() === "hi" ? '"Mukta", "Noto Sans Devanagari", sans-serif' : '"Mukta Vaani", "Noto Sans Gujarati", sans-serif'; }

  // Coming festivals first, then the ones already past this year
  function ordered() {
    var d = new Date(), today = ("0" + (d.getMonth() + 1)).slice(-2) + "-" + ("0" + d.getDate()).slice(-2);
    if (d.getFullYear() !== 2027) return cards;
    var dated = cards.filter(function (c) { return c.date; });
    return dated.filter(function (c) { return c.date >= today; })
      .concat(cards.filter(function (c) { return !c.date; }))
      .concat(dated.filter(function (c) { return c.date < today; }));
  }
  function when(c) {
    if (!c.date) return w("any");
    if (new Date().getFullYear() !== 2027) return "";
    var base = { gu: 0x0AE6, hi: 0x0966 }[lang()];
    return String(+c.date.slice(3)).replace(/\d/g, function (x) { return base ? String.fromCharCode(base + +x) : x; }) + " " + (MON[lang()] || MON.en)[+c.date.slice(0, 2) - 1];
  }

  function picture(src) {
    return new Promise(function (ok, no) {
      var i = new Image();
      i.onload = function () { ok(i); };
      i.onerror = no;
      i.src = src;
    });
  }
  function fit(x, text, weight, size, width) {
    do { x.font = weight + " " + size + "px " + face(); size -= 2; } while (x.measureText(text).width > width && size > 24);
  }
  function wrap(x, text, width) {
    var lines = [""];
    text.split(" ").forEach(function (word) {
      var longer = (lines[lines.length - 1] + " " + word).trim();
      if (x.measureText(longer).width <= width || !lines[lines.length - 1]) lines[lines.length - 1] = longer;
      else lines.push(word);
    });
    return lines;
  }
  // Lines of about the same length, so that no word is left alone at the end
  function even(x, text, width) {
    var lines = wrap(x, text, width), next;
    while (width > 300 && (next = wrap(x, text, width -= 20)).length === lines.length) lines = next;
    return lines;
  }

  function draw() {
    var mine = ++run, t = words(now), name = input.value.replace(/\s+/g, " ").trim(), card = now;
    file = null;
    $("card-send").disabled = $("card-save").disabled = true;
    canvas.setAttribute("aria-label", t[0] + ". " + t[1] + (name ? " " + name : ""));
    var sample = t.join("") + name;
    var fonts = document.fonts && document.fonts.load
      ? Promise.race([Promise.all([document.fonts.load("800 90px " + face(), sample), document.fonts.load("600 44px " + face(), sample)]), new Promise(function (ok) { setTimeout(ok, 4000); })]).catch(function () {})
      : Promise.resolve();
    return Promise.all([picture(card.art), fonts]).then(function (got) {
      if (mine !== run) return;
      var x = canvas.getContext("2d");
      x.clearRect(0, 0, WIDE, HIGH);
      x.drawImage(got[0], 0, 0, WIDE, HIGH);
      x.textAlign = "center";
      x.textBaseline = "alphabetic";
      x.fillStyle = "#a3164a";
      fit(x, t[0], 800, 96, 960);
      x.fillText(t[0], WIDE / 2, 935);
      x.fillStyle = "#2b0a1a";
      x.font = "600 45px " + face();
      var lines = even(x, t[1], 920), y = 1022;
      if (lines.length > 3) { x.font = "600 39px " + face(); lines = even(x, t[1], 940); }
      lines.forEach(function (line) { x.fillText(line, WIDE / 2, y); y += 62; });
      if (name) {
        x.fillStyle = "#1f6b4a";
        fit(x, name, 700, 50, 900);
        x.fillText(name, WIDE / 2, Math.max(y + 12, 1222));
      }
      x.fillStyle = "#a3164a";
      x.fillRect(0, 1272, WIDE, 78);
      x.fillStyle = "#ffffff";
      x.font = "700 38px " + face();
      x.fillText({ gu: "જય ગિરનારી", hi: "जय गिरनारी" }[lang()] || "Jay Girnari", 210, 1325);
      x.fillText("girnarimantra.in", 830, 1325);
      return new Promise(function (ok) { canvas.toBlob(ok, "image/jpeg", 0.92); }).then(function (blob) {
        if (mine !== run || !blob) return;
        file = new File([blob], card.id + ".jpg", { type: "image/jpeg" });
        $("card-send").disabled = $("card-save").disabled = false;
      });
    }).catch(function () { if (mine === run) note.textContent = w("failed"); });
  }

  function save() {
    var a = document.createElement("a");
    a.href = URL.createObjectURL(file);
    a.download = file.name;
    document.body.appendChild(a);
    a.click();
    a.remove();
    setTimeout(function () { URL.revokeObjectURL(a.href); }, 10000);
    note.textContent = w("saved");
  }
  function send() {
    var pack = { files: [file], text: words(now)[0] + "\nhttps://girnarimantra.in/shubhechha.html#" + now.id };
    if (!navigator.canShare || !navigator.canShare(pack)) { save(); return; }
    navigator.share(pack).catch(function (e) { if (e && e.name !== "AbortError") save(); });
  }

  function choose(card, scroll) {
    now = card;
    note.textContent = w("how");
    Array.prototype.forEach.call($("card-list").children, function (b) { b.setAttribute("aria-pressed", b.value === card.id ? "true" : "false"); });
    draw();
    if (scroll) $("card-maker").scrollIntoView({ block: "start" });
  }
  function list() {
    var box = $("card-list");
    box.textContent = "";
    ordered().forEach(function (c) {
      var b = document.createElement("button"), i = new Image(), s = document.createElement("b"), d = document.createElement("span");
      b.type = "button";
      b.value = c.id;
      i.loading = "lazy";
      i.alt = "";
      i.src = c.art;
      s.textContent = words(c)[0];
      d.textContent = when(c);
      b.append(i, s, d);
      b.addEventListener("click", function () { history.replaceState(null, "", "#" + c.id); choose(c, true); });
      box.appendChild(b);
    });
  }
  function label() {
    $("card-pick").textContent = w("pick");
    $("card-name-label").textContent = w("name");
    $("card-name-hint").textContent = w("name_hint");
    $("card-send-text").textContent = w("send");
    $("card-save").textContent = w("save");
  }
  function fromHash() {
    var id = decodeURIComponent(location.hash.slice(1));
    return cards.filter(function (c) { return c.id === id; })[0];
  }

  document.addEventListener("DOMContentLoaded", function () {
    canvas = $("card-canvas");
    if (!canvas || !window.SITE_I18N) return;
    input = $("card-name");
    note = $("card-note");
    try { var kept = localStorage.getItem("religionCardName"); input.value = kept === null ? localStorage.getItem("religionVisitorName") || "" : kept; } catch (e) {}
    var wait;
    input.addEventListener("input", function () {
      try { localStorage.setItem("religionCardName", input.value); } catch (e) {}
      clearTimeout(wait);
      wait = setTimeout(draw, 300);
    });
    $("card-send").addEventListener("click", function () { if (file) send(); });
    $("card-save").addEventListener("click", function () { if (file) save(); });
    label();
    list();
    choose(fromHash() || ordered()[0]);
    window.addEventListener("hashchange", function () { var c = fromHash(); if (c) choose(c, true); });
    new MutationObserver(function () { label(); list(); choose(now); }).observe(document.documentElement, { attributes: true, attributeFilter: ["lang"] });
  });
})();
