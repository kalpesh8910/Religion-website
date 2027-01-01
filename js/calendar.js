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
    chog: { gu: "ચોઘડિયાં", hi: "चौघड़िया", en: "Choghadiya" },
    dayPart: { gu: "દિવસ", hi: "दिन", en: "Day" },
    nightPart: { gu: "રાત", hi: "रात", en: "Night" },
    now: { gu: "અત્યારે", hi: "अभी", en: "Now" },
    chogKey: { gu: "✓ શુભ ચોઘડિયાં", hi: "✓ शुभ चौघड़िया", en: "✓ good choghadiya" },
    nextUp: { gu: "હવે પછી", hi: "आगे", en: "Coming up" },
    tomorrow: { gu: "કાલે", hi: "कल", en: "tomorrow" },
    card: { gu: "શુભેચ્છા કાર્ડ મોકલો", hi: "शुभकामना कार्ड भेजें", en: "Send a greeting card" },
    list: { gu: "મહિનાના તહેવાર અને વ્રત", hi: "महीने के त्योहार और व्रत", en: "Festivals and fasts this month" },
    about: {
      gu: "તિથિ અને ચોઘડિયાં અમદાવાદના સમય મુજબ છે. રજા ગુજરાત સરકારની યાદી મુજબ છે. ઉપવાસ અને મુહૂર્ત માટે તમારા સંપ્રદાય કે પંડિતજીને પૂછી લેવું.",
      hi: "तिथि और चौघड़िया अहमदाबाद के समय के अनुसार हैं। छुट्टियाँ गुजरात सरकार की सूची के अनुसार हैं। व्रत और मुहूर्त के लिए अपने संप्रदाय या पंडित जी से पूछ लें।",
      en: "Tithis and choghadiya are for Ahmedabad. Holidays follow the Gujarat government list. For fasts and muhurats, please check with your own tradition or priest."
    }
  };
  // Each part is one eighth of the day or of the night, in a fixed round from the weekday's first
  var CHOG = {
    gu: { u: "ઉદ્વેગ", c: "ચલ", l: "લાભ", a: "અમૃત", k: "કાળ", s: "શુભ", r: "રોગ" },
    hi: { u: "उद्वेग", c: "चर", l: "लाभ", a: "अमृत", k: "काल", s: "शुभ", r: "रोग" },
    en: { u: "Udveg", c: "Char", l: "Labh", a: "Amrut", k: "Kaal", s: "Shubh", r: "Rog" }
  };
  var ROUND = { day: "uclaksr", night: "sacrklu" };
  var FIRST = { day: "uarlsck", night: "sckuarl" }; // Sunday first
  var SITE = "https://girnarimantra.in/calendar.html";
  var data = window.SITE_CALENDAR_2027, box, month, chosen, chogOpen = false;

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

  function parts(i, half) {
    var x = data.days[i], next = data.days[i + 1] || x;
    var from = half === "day" ? x[4] : x[5], to = half === "day" ? x[5] : 1440 + next[4];
    var week = new Date(YEAR, 0, 1 + i).getDay(), at = ROUND[half].indexOf(FIRST[half].charAt(week)), out = [];
    for (var n = 0; n < 8; n++) {
      out.push({ key: ROUND[half].charAt((at + n) % 7), from: Math.round(from + (to - from) * n / 8), to: Math.round(from + (to - from) * (n + 1) / 8) });
    }
    return out;
  }
  // The part running now; before sunrise it still belongs to last night
  function running() {
    var t = today();
    if (!t) return null;
    var d = new Date(), min = d.getHours() * 60 + d.getMinutes(), i = index(t.m, t.d);
    if (min < data.days[i][4]) { i--; min += 1440; }
    if (i < 0) return null;
    return parts(i, "day").concat(parts(i, "night")).filter(function (p) { return min >= p.from && min < p.to; })[0] || null;
  }
  function good(k) { return "las".indexOf(k) >= 0; }
  function hm(min) { min = Math.round(min) % 1440; var h = Math.floor(min / 60); return num((h % 12 || 12) + ":" + two(min % 60)); }

  function choghadiya() {
    var t = today(), isToday = t && t.m === month && t.d === chosen, live = isToday ? running() : null;
    var d = el("details", "cal-chog"), s = el("summary", "", w("chog"));
    d.open = chogOpen;
    d.addEventListener("toggle", function () { chogOpen = d.open; });
    if (live) s.appendChild(el("span", good(live.key) ? "is-good" : "", w("now") + ": " + pick(CHOG)[live.key] + ", " + until(live.to % 1440)));
    d.appendChild(s);
    var two_ = el("div", "cal-chog-halves");
    ["day", "night"].forEach(function (half) {
      var col = el("div");
      col.appendChild(el("h3", "", w(half + "Part")));
      var ul = el("ul");
      parts(index(month, chosen), half).forEach(function (p) {
        var li = el("li", (good(p.key) ? "is-good" : "") + (live && live.from === p.from && live.key === p.key ? " is-live" : ""));
        li.appendChild(el("b", "", pick(CHOG)[p.key] + (good(p.key) ? " ✓" : "")));
        li.appendChild(el("span", "", hm(p.from) + " – " + hm(p.to)));
        ul.appendChild(li);
      });
      col.appendChild(ul);
      two_.appendChild(col);
    });
    d.appendChild(two_);
    d.appendChild(el("p", "cal-note", w("chogKey")));
    return d;
  }

  function dayMessage() {
    var x = data.days[index(month, chosen)], e = event(month, chosen), out = [];
    out.push("*" + num(chosen) + " " + pick(MON)[month] + " " + num(YEAR) + ", " + pick(DAY)[new Date(YEAR, month, chosen).getDay()] + "*");
    if (e) out.push("*" + e.name + "*");
    out.push(masOf(x) + " " + tithiFull(x[0]) + (x[2] ? ", " + until(x[2]) : ""));
    out.push(w("rise") + " " + hm(x[4]) + " · " + w("set") + " " + hm(x[5]));
    return out.join("\n") + "\n\n" + SITE;
  }
  function monthMessage() {
    var out = ["*" + pick(MON)[month] + " " + num(YEAR) + ": " + w("list") + "*", ""];
    for (var d = 1; d <= length(month); d++) {
      var e = event(month, d);
      if (e) out.push(num(d) + " " + pick(DAY)[new Date(YEAR, month, d).getDay()] + ": " + e.name);
    }
    return out.join("\n") + "\n\n" + SITE;
  }

  // Home page: today's tithi and the next festival or fast
  function drawHome(card) {
    var t = today();
    card.hidden = !t;
    if (!t) return;
    card.textContent = "";
    var link = el("a", "day-link");
    link.href = "calendar.html";
    card.appendChild(link);
    var i = index(t.m, t.d), x = data.days[i], e = event(t.m, t.d);
    link.appendChild(el("p", "day-date", w("today") + " · " + num(t.d) + " " + pick(MON)[t.m] + ", " + pick(DAY)[new Date(YEAR, t.m, t.d).getDay()]));
    link.appendChild(el("h2", "day-tithi", masOf(x) + " " + tithiFull(x[0])));
    if (e) link.appendChild(el("p", "day-event", e.name));
    link.appendChild(el("p", "day-sun", w("rise") + " " + hm(x[4]) + " · " + w("set") + " " + hm(x[5])));
    for (var k = i + 1; k < data.days.length; k++) {
      var d = new Date(YEAR, 0, 1 + k), n = event(d.getMonth(), d.getDate());
      if (!n) continue;
      var far = k - i === 1 ? w("tomorrow") : num(d.getDate()) + " " + pick(MON)[d.getMonth()] + ", " + pick(DAY)[d.getDay()];
      var p = el("p", "day-next");
      p.appendChild(el("span", "", w("nextUp") + " · " + far));
      p.appendChild(el("b", "", n.name));
      link.appendChild(p);
      break;
    }
    for (k = i; k <= i + 2 && k < data.days.length && window.cardFor; k++) {
      var on = new Date(YEAR, 0, 1 + k), greet = window.cardFor(on.getMonth(), on.getDate(), k === i ? data.days[k][0] : 0);
      if (!greet) continue;
      card.appendChild(cardLink(greet, (greet[lang()] || greet.en)[0] + " · " + w("card")));
      break;
    }
  }

  function cardLink(card, text) {
    var a = el("a", "card-link"), i = new Image();
    i.src = card.art;
    i.alt = "";
    a.href = "shubhechha.html#" + card.id;
    a.appendChild(i);
    a.appendChild(el("span", "", text));
    return a;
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
    p.appendChild(el("h2", "", head + (t && t.m === month && t.d === chosen ? " · " + w("today") : "")));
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
    box.appendChild(el("h1", "cal-title", w("title") + " " + num(YEAR)));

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
    var info = detail();
    if (window.makeShareButton) info.appendChild(window.makeShareButton(dayMessage));
    var greet = window.cardFor && window.cardFor(month, chosen, data.days[index(month, chosen)][0]);
    if (greet) info.appendChild(cardLink(greet, w("card")));
    box.appendChild(info);
    box.appendChild(choghadiya());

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
      box.appendChild(el("h2", "cal-list-title", w("list")));
      box.appendChild(list);
      if (window.makeShareButton) box.appendChild(window.makeShareButton(monthMessage));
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
    if (!data || !window.SITE_I18N) return;
    var card = document.getElementById("day-card");
    if (card) {
      drawHome(card);
      new MutationObserver(function () { drawHome(card); }).observe(document.documentElement, { attributes: true, attributeFilter: ["lang"] });
      document.addEventListener("visibilitychange", function () { if (!document.hidden) drawHome(card); });
    }
    box = document.getElementById("calendar-2027");
    if (!box) return;
    var t = today(), last = t && t.m + "-" + t.d;
    show(t ? t.m : 0, t ? t.d : 1);
    new MutationObserver(draw).observe(document.documentElement, { attributes: true, attributeFilter: ["lang"] });
    // Left open overnight: move on to the new day
    document.addEventListener("visibilitychange", function () {
      var n = today(), key = n && n.m + "-" + n.d;
      if (!document.hidden && key && key !== last) { last = key; show(n.m, n.d); }
      else if (!document.hidden) draw(); // the choghadiya running now
    });
  });
})();
