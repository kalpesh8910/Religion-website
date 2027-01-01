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
    none: {
      gu: "આ ફોનમાં અવાજ ચાલ્યો નહીં. ફોનના સેટિંગમાં Text-to-speech માં હિન્દી ભાષા ડાઉનલોડ કરી ફરી પ્રયત્ન કરો.",
      hi: "इस फ़ोन में आवाज़ नहीं चली। फ़ोन की सेटिंग में Text-to-speech में हिन्दी भाषा डाउनलोड करके फिर कोशिश करें।",
      en: "The voice did not play on this phone. Download Hindi under Text-to-speech in the phone settings and try again."
    }
  };
  var PAUSE = 700; // between two lines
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
    if ("speechSynthesis" in window) window.speechSynthesis.cancel();
  }

  function fail(button) {
    stop();
    button.nextSibling.textContent = w("none");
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

  function hindiVoice() {
    var vs = window.speechSynthesis.getVoices() || [];
    return vs.filter(function (v) { return /^hi/i.test(v.lang || ""); })[0] || null;
  }

  function speak(lines, button) {
    if (!("speechSynthesis" in window) || !window.SpeechSynthesisUtterance) { fail(button); return; }
    var mine = run, voice = hindiVoice();
    (function line(i) {
      if (mine !== run) return;
      if (i >= lines.length) { stop(); return; }
      var u = now.speech = new SpeechSynthesisUtterance(lines[i]);
      var started = false;
      u.lang = "hi-IN";
      if (voice) u.voice = voice;
      u.rate = 0.7;
      u.pitch = 0.85;
      u.onstart = function () { started = true; };
      u.onend = function () { if (mine === run) setTimeout(function () { line(i + 1); }, PAUSE); };
      u.onerror = function () { if (mine === run) fail(button); };
      window.speechSynthesis.speak(u);
      setTimeout(function () { if (mine === run && !started && now && now.speech === u) fail(button); }, 5000);
    })(0);
  }

  function play(item, button) {
    stop();
    button.nextSibling.textContent = "";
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
    var note = document.createElement("p");
    note.className = "mantra-play-note";
    note.setAttribute("role", "status");
    card.insertBefore(button, before);
    card.insertBefore(note, before);
  };

  // The list of voices loads late on some phones, so ask for it early
  if ("speechSynthesis" in window) window.speechSynthesis.getVoices();
  window.addEventListener("pagehide", stop);
})();
