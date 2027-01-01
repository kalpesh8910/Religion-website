/* Listen button on every mantra page. The phone's own Hindi voice reads the
   mantra text slowly, so a mantra added later gets its audio by itself.
   Put a mantra here only to change that:
   file: a recording to play instead (e.g. "audio/shiv-no-mantra.mp3").
   say:  the lines to speak, when the written text is not read well. */
window.SITE_MANTRA_AUDIO = {
  "shiv-no-mantra": {
    say: ["ओम् नमः शिवाय", "ओम् नमः शिवाय, हर हर भोले, नमः शिवाय"]
  },
  "hanumanji": {
    say: ["ओम् राम रामाय, रामचंद्राय, नमो हनुमंते", "भय भंजनाय, सुखम् कुरु, फट् स्वाहा"]
  }
};

(function () {
  "use strict";
  var W = {
    play: { gu: "મંત્ર સાંભળો", hi: "मंत्र सुनें", en: "Listen to the mantra" },
    stop: { gu: "બંધ કરો", hi: "बंद करें", en: "Stop" },
    hint: {
      gu: "અવાજ ન સંભળાય તો ફોનનો મીડિયા અવાજ વધારો.",
      hi: "आवाज़ न सुनाई दे तो फ़ोन की मीडिया आवाज़ बढ़ाएँ।",
      en: "If you hear nothing, turn up the media volume."
    },
    help: { gu: "અવાજ નથી આવતો?", hi: "आवाज़ नहीं आ रही?", en: "No sound?" },
    none: {
      gu: "આ ફોનમાં હિન્દી અવાજ ચાલ્યો નહીં. નીચે મુજબ એક વાર કરો:",
      hi: "इस फ़ोन में हिन्दी आवाज़ नहीं चली। एक बार ऐसा करें:",
      en: "The Hindi voice did not play on this phone. Do this once:"
    }
  };
  var STEPS = {
    gu: [
      "ફોનનો મીડિયા અવાજ વધારો. બ્લૂટૂથ જોડેલું હોય તો બંધ કરો.",
      "WhatsApp ની અંદર ખૂલ્યું હોય તો આ લિંક Chrome માં ખોલો.",
      "ફોનના સેટિંગમાં ઉપર શોધો: Text-to-speech.",
      "Preferred engine માં Google (Speech Services) પસંદ કરો. ન હોય તો Play Store માંથી \"Speech Recognition & Synthesis\" નાખો.",
      "તેની બાજુના ⚙ માં Install voice data, પછી Hindi ડાઉનલોડ કરો.",
      "Chrome કે ઍપ પૂરી બંધ કરી ફરી ખોલો."
    ],
    hi: [
      "फ़ोन की मीडिया आवाज़ बढ़ाएँ। ब्लूटूथ जुड़ा हो तो बंद करें।",
      "WhatsApp के अंदर खुला हो तो यह लिंक Chrome में खोलें।",
      "फ़ोन की सेटिंग में ऊपर खोजें: Text-to-speech.",
      "Preferred engine में Google (Speech Services) चुनें। न हो तो Play Store से \"Speech Recognition & Synthesis\" डालें।",
      "उसके पास ⚙ में Install voice data, फिर Hindi डाउनलोड करें।",
      "Chrome या ऐप पूरी बंद करके फिर खोलें।"
    ],
    en: [
      "Turn up the media volume. Turn Bluetooth off if it is connected.",
      "If this opened inside WhatsApp, open the link in Chrome.",
      "In the phone settings, search for Text-to-speech.",
      "Under Preferred engine choose Google (Speech Services). If it is missing, install \"Speech Recognition & Synthesis\" from the Play Store.",
      "Tap the gear beside it, then Install voice data, and download Hindi.",
      "Close Chrome or the app fully and open it again."
    ]
  };
  var PAUSE = 700; // between two lines
  var SETTLE = 250; // after a cancel, some phones also drop what is spoken straight away
  var WAIT = 4000; // no sound by then: try the next voice
  var LONGEST = 80; // letters spoken in one go
  var ICON =
    '<svg aria-hidden="true" width="22" height="22" viewBox="0 0 24 24" fill="currentColor"><path class="i-play" d="M8 5l11 7-11 7z"/><path class="i-stop" d="M7 7h10v10H7z"/></svg><span></span>';
  var run = 0, now = null; // now = { button, audio }

  function w(k) { var l = window.SITE_I18N.getLang(); return W[k][l] || W[k].en; }

  function paint(button, on) {
    button.classList.toggle("is-on", on);
    button.lastChild.textContent = w(on ? "stop" : "play");
  }

  function stop() {
    run++;
    if (now) {
      if (now.audio) now.audio.pause();
      paint(now.button, false);
      now = null;
    }
    hush();
  }

  // Cancel only when something is speaking or waiting
  var hushed = 0;
  function hush() {
    var synth = window.speechSynthesis;
    if (!synth || !(synth.speaking || synth.pending)) return;
    synth.cancel();
    hushed = Date.now();
  }

  // The box under the button: a hint, or the steps that bring the voice back
  function tell(button, open) {
    var box = button.nextSibling, steps = document.createElement("details");
    box.textContent = "";
    var p = document.createElement("p");
    p.textContent = w(open ? "none" : "hint");
    box.appendChild(p);
    var s = document.createElement("summary"), ol = document.createElement("ol");
    s.textContent = w("help");
    steps.open = open;
    steps.appendChild(s);
    (STEPS[window.SITE_I18N.getLang()] || STEPS.en).forEach(function (t) {
      var li = document.createElement("li");
      li.textContent = t;
      ol.appendChild(li);
    });
    steps.appendChild(ol);
    box.appendChild(steps);
  }

  function fail(button) {
    stop();
    tell(button, true);
  }

  // A very long line can be cut off by the phone's voice, so halve it at a space
  function halve(line) {
    if (line.length <= LONGEST) return [line];
    var at = line.lastIndexOf(" ", Math.ceil(line.length / 2));
    if (at < 1) return [line];
    return halve(line.slice(0, at)).concat(halve(line.slice(at + 1)));
  }

  // The written mantra as lines to speak: no headings, lists of names or signs
  function linesFrom(text) {
    var out = [];
    String(text || "")
      .replace(/[\u0A80-\u0AFF]/g, function (c) { return String.fromCharCode(c.charCodeAt(0) - 0x180); }) // Gujarati letters to Devanagari
      .split(/\n\s*\n/)
      .forEach(function (part) {
        if (/^[^\n]*:\s*(\n|$)/.test(part.trim())) return; // "seven rivers:" and its list
        part.split(/[\n।॥|]+/).forEach(function (line) {
          if (/^\s*[०-९0-9]+\s*[.)]/.test(line)) return; // "1. name of the mantra"
          line = line
            .replace(/ॐ/g, "ओम्")
            .replace(/:/g, "ः")
            .replace(/[ऽ()!]/g, "")
            .replace(/\s+/g, " ")
            .replace(/^[\s,.]+|[\s,.]+$/g, "");
          if (line) out = out.concat(halve(line));
        });
      });
    return out;
  }

  function toGujarati(t) {
    return t.replace(/[\u0900-\u0963\u0966-\u096F]/g, function (c) { return String.fromCharCode(c.charCodeAt(0) + 0x180); });
  }

  // What to try, in order: each Hindi voice kept on the phone, the other Hindi ones, "Hindi"
  // without naming a voice, then a Gujarati voice with the same words in Gujarati letters
  function ways() {
    var vs = window.speechSynthesis.getVoices() || [], out = [];
    function of(re) {
      return vs.filter(function (v) { return re.test(v.lang || ""); })
        .sort(function (a, b) { return (b.localService ? 1 : 0) - (a.localService ? 1 : 0); });
    }
    of(/^hi/i).slice(0, 3).forEach(function (v) { out.push({ voice: v, lang: v.lang }); });
    out.push({ lang: "hi-IN" });
    of(/^gu/i).slice(0, 2).forEach(function (v) { out.push({ voice: v, lang: v.lang, gu: true }); });
    return out;
  }

  function speak(lines, button) {
    var synth = window.speechSynthesis;
    if (!synth || !window.SpeechSynthesisUtterance) { fail(button); return; }
    var mine = run, tries = ways(), way = 0;
    function line(i) {
      if (mine !== run) return;
      if (i >= lines.length) { stop(); return; }
      var t = tries[way], over = false, started = 0;
      var u = now.speech = new SpeechSynthesisUtterance(t.gu ? toGujarati(lines[i]) : lines[i]);
      u.lang = t.lang.replace("_", "-");
      if (t.voice) u.voice = t.voice;
      u.rate = 0.7;
      u.pitch = 0.85;
      function next() { // this voice gave no sound: the same line with the next one
        if (over || mine !== run) return;
        over = true;
        clearTimeout(timer);
        way++;
        if (way >= tries.length) { fail(button); return; }
        hush();
        setTimeout(function () { line(i); }, SETTLE);
      }
      u.onstart = function () { started = Date.now(); };
      u.onerror = next;
      u.onend = function () {
        if (over || mine !== run) return;
        // A missing voice "finishes" at once without a sound
        if (started && lines[i].length > 8 && Date.now() - started < 250) { next(); return; }
        over = true;
        clearTimeout(timer);
        setTimeout(function () { line(i + 1); }, PAUSE);
      };
      var timer = setTimeout(function () { if (!started) next(); }, WAIT);
      if (synth.paused) synth.resume();
      synth.speak(u);
    }
    // Speak inside the tap itself when possible: some phones insist on it
    var rest = hushed + SETTLE - Date.now();
    if (rest > 0) setTimeout(function () { line(0); }, rest); else line(0);
  }

  function play(item, button) {
    stop();
    tell(button, false);
    now = { button: button };
    paint(button, true);
    if (item.file) {
      var mine = run;
      now.audio = new Audio(item.file);
      now.audio.onended = function () { if (mine === run) stop(); };
      now.audio.play().catch(function () {
        if (mine !== run) return;
        if (item.say.length) { now.audio = null; speak(item.say, button); } else fail(button);
      });
      return;
    }
    speak(item.say, button);
  }

  window.stopMantraAudio = stop;
  window.addMantraAudio = function (slug, card, text) {
    stop();
    var own = window.SITE_MANTRA_AUDIO[slug] || {};
    var item = { file: own.file, say: own.say || linesFrom(text) };
    var before = card.querySelector(".mantra-bilingual, .mantra-text");
    if (!before || (!item.file && !item.say.length)) return;
    var button = document.createElement("button");
    button.type = "button";
    button.className = "mantra-play";
    button.innerHTML = ICON;
    paint(button, false);
    button.addEventListener("click", function () {
      if (button.classList.contains("is-on")) stop(); else play(item, button);
    });
    var note = document.createElement("div");
    note.className = "mantra-play-note";
    note.setAttribute("role", "status");
    card.insertBefore(button, before);
    card.insertBefore(note, before);
  };

  // The list of voices loads late on some phones, so ask for it early
  if ("speechSynthesis" in window) window.speechSynthesis.getVoices();
  window.addEventListener("pagehide", stop);
})();
