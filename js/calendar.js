/* The 2027 calendar: a month at a time, with the tithi and festivals of each day.
   Gujarati follows the amanta months, Hindi the purnimanta ones. */
(function () {
  "use strict";
  var YEAR = 2027;
  var MON = {
    gu: ["જાન્યુઆરી", "ફેબ્રુઆરી", "માર્ચ", "એપ્રિલ", "મે", "જૂન", "જુલાઈ", "ઑગસ્ટ", "સપ્ટેમ્બર", "ઑક્ટોબર", "નવેમ્બર", "ડિસેમ્બર"],
    hi: ["जनवरी", "फ़रवरी", "मार्च", "अप्रैल", "मई", "जून", "जुलाई", "अगस्त", "सितंबर", "अक्टूबर", "नवंबर", "दिसंबर"],
    en: ["January", "February", "March", "April", "May", "June", "July", "August", "September", "October", "November", "December"]
  };
  var MAS = {
    gu: ["કારતક", "માગશર", "પોષ", "મહા", "ફાગણ", "ચૈત્ર", "વૈશાખ", "જેઠ", "અષાઢ", "શ્રાવણ", "ભાદરવો", "આસો"],
    hi: ["कार्तिक", "मार्गशीर्ष", "पौष", "माघ", "फाल्गुन", "चैत्र", "वैशाख", "ज्येष्ठ", "आषाढ़", "श्रावण", "भाद्रपद", "आश्विन"],
    en: ["Kartak", "Magshar", "Posh", "Maha", "Fagan", "Chaitra", "Vaishakh", "Jeth", "Ashadh", "Shravan", "Bhadarvo", "Aso"]
  };
  var TITHI = {
    gu: ["એકમ", "બીજ", "ત્રીજ", "ચોથ", "પાંચમ", "છઠ", "સાતમ", "આઠમ", "નોમ", "દસમ", "અગિયારસ", "બારસ", "તેરસ", "ચૌદસ", "પૂનમ", "અમાસ"],
    hi: ["प्रतिपदा", "द्वितीया", "तृतीया", "चतुर्थी", "पंचमी", "षष्ठी", "सप्तमी", "अष्टमी", "नवमी", "दशमी", "एकादशी", "द्वादशी", "त्रयोदशी", "चतुर्दशी", "पूर्णिमा", "अमावस्या"],
    en: ["Ekam", "Bij", "Trij", "Choth", "Pancham", "Chhath", "Satam", "Atham", "Nom", "Dasam", "Agiyaras", "Baras", "Teras", "Chaudas", "Poonam", "Amas"]
  };
  var DAY = {
    gu: ["રવિ", "સોમ", "મંગળ", "બુધ", "ગુરુ", "શુક્ર", "શનિ"],
    hi: ["रवि", "सोम", "मंगल", "बुध", "गुरु", "शुक्र", "शनि"],
    en: ["Sun", "Mon", "Tue", "Wed", "Thu", "Fri", "Sat"]
  };
  var W = {
    title: { gu: "કેલેન્ડર", hi: "कैलेंडर", en: "Calendar" },
    sud: { gu: "સુદ", hi: "शुक्ल", en: "Sud" },
    vad: { gu: "વદ", hi: "कृष्ण", en: "Vad" },
    sudS: { gu: "સુદ", hi: "शु.", en: "S" },
    vadS: { gu: "વદ", hi: "कृ.", en: "V" },
    samvat: { gu: "વિ.સં.", hi: "वि.सं.", en: "VS" },
    today: { gu: "આજે", hi: "आज", en: "Today" },
    prev: { gu: "પાછલો મહિનો", hi: "पिछला महीना", en: "Previous month" },
    next: { gu: "આગલો મહિનો", hi: "अगला महीना", en: "Next month" },
    rise: { gu: "સૂર્યોદય", hi: "सूर्योदय", en: "Sunrise" },
    set: { gu: "સૂર્યાસ્ત", hi: "सूर्यास्त", en: "Sunset" },
    holiday: { gu: "રજા", hi: "छुट्टी", en: "Holiday" },
    fest: { gu: "તહેવાર", hi: "त्योहार", en: "Festival" },
    ekadashi: { gu: "અગિયારસ", hi: "एकादशी", en: "Ekadashi" },
    list: { gu: "મહિનાના તહેવાર અને વ્રત", hi: "महीने के त्योहार और व्रत", en: "Festivals and fasts this month" },
    about: {
      gu: "તિથિ અમદાવાદના સૂર્યોદય મુજબ છે. રજા ગુજરાત સરકારની યાદી મુજબ છે. ઉપવાસ અને મુહૂર્ત માટે તમારા સંપ્રદાય કે પંડિતજીને પૂછી લેવું.",
      hi: "तिथि अहमदाबाद के सूर्योदय के अनुसार है। छुट्टियाँ गुजरात सरकार की सूची के अनुसार हैं। व्रत और मुहूर्त के लिए अपने संप्रदाय या पंडित जी से पूछ लें।",
      en: "Tithis are at sunrise in Ahmedabad. Holidays follow the Gujarat government list. For fasts and muhurats, please check with your own tradition or priest."
    }
  };
  var data = window.SITE_CALENDAR_2027, box, month, chosen;

  function lang() { return window.SITE_I18N.getLang(); }
  function w(k) { return W[k][lang()] || W[k].en; }
  function pick(t) { return t[lang()] || t.en; }
  function num(n) {
    var base = { gu: 0x0AE6, hi: 0x0966 }[lang()];
    return String(n).replace(/\d/g, function (d) { return base ? String.fromCharCode(base + +d) : d; });
  }
  function two(n) { return (n < 10 ? "0" : "") + n; }
  function index(m, d) { return Math.round((Date.UTC(YEAR, m, d) - Date.UTC(YEAR, 0, 1)) / 864e5); }
  function length(m) { return new Date(YEAR, m + 1, 0).getDate(); }
  function event(m, d) {
    var e = data.events[two(m + 1) + "-" + two(d)];
    var name = e && e[{ gu: 1, hi: 2 }[lang()] || 3];
    return name ? { type: e[0], name: name, note: e[4] && e[4][{ gu: 0, hi: 1, en: 2 }[lang()]] } : null;
  }
  // Hindi names the dark half after the month that follows
  function masOf(x) { return pick(MAS)[(x[1] + (lang() === "hi" && x[0] > 15 ? 1 : 0)) % 12]; }
  // The Gujarati year changes after Diwali, the Hindi one at Chaitra
  function samvat(m, d) { return num(index(m, d) >= (lang() === "hi" ? index(3, 7) : index(9, 30)) ? 2084 : 2083); }
  function tithiName(t) { return pick(TITHI)[t === 30 ? 15 : (t - 1) % 15]; }
  function tithiFull(t) { return t === 15 || t === 30 ? tithiName(t) : w(t < 15 ? "sud" : "vad") + " " + tithiName(t); }
  function tithiShort(t) { return t === 15 || t === 30 ? (lang() === "hi" ? (t === 15 ? "पूनम" : "अमावस") : tithiName(t)) : w(t < 15 ? "sudS" : "vadS") + " " + num((t - 1) % 15 + 1); }
  function clock(min) {
    var h = Math.floor(min / 60) % 24, s = num((h % 12 || 12) + ":" + two(min % 60));
    if (lang() === "en") return s + (h < 12 ? " am" : " pm");
    var part = h < 4 ? ["રાત્રે", "रात"] : h < 12 ? ["સવારે", "सुबह"] : h < 16 ? ["બપોરે", "दोपहर"] : h < 20 ? ["સાંજે", "शाम"] : ["રાત્રે", "रात"];
    return part[lang() === "hi" ? 1 : 0] + " " + s;
  }
  function until(min) {
    var next = min >= 1440 && (min % 1440 >= 240 || lang() === "en") ? { gu: "બીજા દિવસે ", hi: "अगले दिन ", en: "next day " }[lang()] || "" : "";
    var c = next + clock(min);
    return lang() === "gu" ? c + " સુધી" : lang() === "hi" ? c + " तक" : "until " + c;
  }
  function el(tag, cls, text) {
    var n = document.createElement(tag);
    if (cls) n.className = cls;
    if (text != null) n.textContent = text;
    return n;
  }
  function today() {
    var t = new Date();
    return t.getFullYear() === YEAR ? { m: t.getMonth(), d: t.getDate() } : null;
  }

  function button(cls, label, text, go) {
    var b = el("button", cls, text);
    b.type = "button";
    if (label) b.setAttribute("aria-label", label);
    b.addEventListener("click", go);
    return b;
  }

  function show(m, d) {
    month = m;
    chosen = d;
    draw();
  }
  function turn(step) {
    var t = today(), m = month + step;
    show(m, t && t.m === m ? t.d : 1);
    var again = box.querySelector(step < 0 ? ".cal-prev" : ".cal-next");
    if (again.disabled) again = box.querySelector(step < 0 ? ".cal-next" : ".cal-prev");
    again.focus({ preventScroll: true });
  }

  function detail() {
    var x = data.days[index(month, chosen)], e = event(month, chosen), t = today();
    var p = el("div", "cal-detail");
    p.setAttribute("aria-live", "polite");
    var head = num(chosen) + " " + pick(MON)[month] + ", " + pick(DAY)[new Date(YEAR, month, chosen).getDay()];
    p.appendChild(el("h3", "", head + (t && t.m === month && t.d === chosen ? " · " + w("today") : "")));
    if (e) {
      p.appendChild(el("p", "cal-event", e.name + (e.type === "h" ? " · " + w("holiday") : "")));
      if (e.note) p.appendChild(el("p", "cal-note", e.note));
    }
    p.appendChild(el("p", "cal-tithi-line", masOf(x) + " " + tithiFull(x[0]) + (x[2] ? ", " + until(x[2]) : "")));
    if (x[3]) p.appendChild(el("p", "", tithiFull(x[0] % 30 + 1) + ", " + until(x[3])));
    p.appendChild(el("p", "cal-sun", w("samvat") + " " + samvat(month, chosen) + " · " + w("rise") + " " + num(Math.floor(x[4] / 60) + ":" + two(x[4] % 60)) + " · " + w("set") + " " + num((Math.floor(x[5] / 60) - 12) + ":" + two(x[5] % 60))));
    return p;
  }

  function draw() {
    box.textContent = "";
    box.appendChild(el("h2", "cal-title", w("title") + " " + num(YEAR)));

    var bar = el("div", "cal-bar");
    var prev = button("cal-prev", w("prev"), "‹", function () { turn(-1); });
    var next = button("cal-next", w("next"), "›", function () { turn(1); });
    prev.disabled = month === 0;
    next.disabled = month === 11;
    var name = el("div", "cal-month");
    name.appendChild(el("strong", "", pick(MON)[month]));
    var seen = [];
    for (var i = 1; i <= length(month); i++) {
      var mas = masOf(data.days[index(month, i)]);
      if (seen[seen.length - 1] !== mas) seen.push(mas);
    }
    name.appendChild(el("span", "", seen.join(" – ")));
    bar.appendChild(prev);
    bar.appendChild(name);
    bar.appendChild(next);
    box.appendChild(bar);

    var grid = el("div", "cal-grid"), t = today();
    pick(DAY).forEach(function (n, k) { grid.appendChild(el("span", "cal-day" + (k ? "" : " is-sun"), n)); });
    var first = new Date(YEAR, month, 1).getDay();
    for (var d = 1; d <= length(month); d++) grid.appendChild(cell(d, d === 1 ? first : -1, t));
    box.appendChild(grid);

    var key = el("p", "cal-key");
    [["h", "holiday"], ["f", "fest"], ["e", "ekadashi"]].forEach(function (k) { key.appendChild(el("span", "is-" + k[0], w(k[1]))); });
    if (t && (t.m !== month || t.d !== chosen)) {
      key.appendChild(button("cal-today", "", w("today"), function () { show(t.m, t.d); }));
    }
    box.appendChild(key);
    box.appendChild(detail());

    var list = el("ul", "cal-list"), any = false;
    for (d = 1; d <= length(month); d++) {
      var e = event(month, d);
      if (!e) continue;
      any = true;
      var li = el("li", "is-" + e.type);
      li.appendChild(el("b", "", num(d)));
      li.appendChild(el("span", "", pick(DAY)[new Date(YEAR, month, d).getDay()]));
      li.appendChild(el("span", "cal-name", e.name));
      list.appendChild(li);
    }
    if (any) {
      box.appendChild(el("h3", "cal-list-title", w("list")));
      box.appendChild(list);
    }
    box.appendChild(el("p", "cal-about", w("about")));
  }

  function cell(d, column, t) {
    var x = data.days[index(month, d)], e = event(month, d);
    var b = button("cal-cell", "", "", function () {
      show(month, d);
      box.querySelector(".cal-cell.is-chosen").focus({ preventScroll: true });
    });
    if (column >= 0) b.style.gridColumnStart = column + 1;
    if (new Date(YEAR, month, d).getDay() === 0) b.classList.add("is-sun");
    if (e) b.classList.add("is-" + e.type);
    if (t && t.m === month && t.d === d) b.classList.add("is-today");
    b.classList.toggle("is-chosen", d === chosen);
    b.setAttribute("aria-pressed", d === chosen ? "true" : "false");
    b.setAttribute("aria-label", num(d) + " " + pick(MON)[month] + ", " + masOf(x) + " " + tithiFull(x[0]) + (e ? ", " + e.name : ""));
    b.appendChild(el("span", "cal-num", num(d)));
    b.appendChild(el("span", "cal-tithi" + (x[0] === 15 ? " is-full" : x[0] === 30 ? " is-new" : ""), tithiShort(x[0])));
    return b;
  }

  document.addEventListener("DOMContentLoaded", function () {
    box = document.getElementById("calendar-2027");
    if (!box || !data || !window.SITE_I18N) return;
    var t = today(), last = t && t.m + "-" + t.d;
    show(t ? t.m : 0, t ? t.d : 1);
    new MutationObserver(draw).observe(document.documentElement, { attributes: true, attributeFilter: ["lang"] });
    // Left open overnight: move on to the new day
    document.addEventListener("visibilitychange", function () {
      var n = today(), key = n && n.m + "-" + n.d;
      if (!document.hidden && key && key !== last) { last = key; show(n.m, n.d); }
    });
  });
})();
