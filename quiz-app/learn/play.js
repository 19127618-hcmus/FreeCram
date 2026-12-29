// The frame of the parts people can play with in the study maps: <map-play name="hour"></map-play>.
// The parts themselves are in intelligence-play.js and personalization-play.js, which call Play.start(parts).
// A part: title, hint, state, html() draws it once, paint(root, state) shows the state, acts for its buttons,
// and sum, the conclusion under it: say (one sentence for the whole part) and cases, each [name, result, state, fits].
// A case with a state can be tapped to see it in the part; fits(state) tells if the part shows it, where comparing is not enough.
// when(state): a quiz keeps its conclusion until it is done. again(state, i): marks a case to look at again.
(function () {
  "use strict";

  var vi = function () { return document.documentElement.lang === "vi"; };
  function t(s) { var p = s.split("|"); return vi() && p.length > 1 ? p[1] : p[0]; }
  function num(n, digits) { return n.toLocaleString(vi() ? "vi-VN" : "en-US", { minimumFractionDigits: digits || 0, maximumFractionDigits: digits || 0 }); }
  function each(root, sel, f) { Array.prototype.forEach.call(root.querySelectorAll(sel), f); }
  function put(root, sel, html) { // writes only what changed, so that focus and animations survive
    var e = root.querySelector(sel);
    if (e.dataset.html !== html) { e.dataset.html = html; e.innerHTML = html; }
  }

  /* ---- Controls. They change the state of their part, then the part is painted again ---- */
  function pick(key, label, options) {
    return '<div class="pl-pick" role="group" aria-label="' + t(label) + '"><b>' + t(label) + "</b><div>" + options.map(function (o, i) {
      return '<button data-key="' + key + '" data-to="' + i + '">' + t(o) + "</button>";
    }).join("") + "</div></div>";
  }
  function flip(key, label, note) {
    return '<button class="pl-flip" role="switch" data-flip="' + key + '"><u></u><span><b>' + t(label) + "</b>" + (note ? "<small>" + t(note) + "</small>" : "") + "</span></button>";
  }
  function slide(key, label, min, max, step) {
    return '<label class="pl-slide"><span><b>' + t(label) + '</b> <output data-out="' + key + '"></output></span><input type="range" data-key="' + key + '" min="' + min + '" max="' + max + '" step="' + (step || 1) + '"></label>';
  }
  function out(root, key, text) {
    root.querySelector('[data-out="' + key + '"]').textContent = text;
    root.querySelector('input[data-key="' + key + '"]').setAttribute("aria-valuetext", text);
  }
  function act(name, label, main, arg) { return '<button class="pl-btn' + (main ? " main" : "") + '" data-do="' + name + '"' + (arg === undefined ? "" : ' data-arg="' + arg + '"') + ">" + t(label) + "</button>"; }
  var SAY = '<p class="pl-say" aria-live="polite"></p>';

  /* ---- The conclusion ---- */
  function sumHTML(sum) {
    var live = sum.cases[0][2];
    return '<div class="pl-sum"><h3>' + t("What to remember|Kết luận") + '</h3><p class="pl-take">' + t(sum.say) + "</p>" +
      (live ? "<small>" + t("Tap a line to see it above.|Bấm một dòng để xem lại ở phần trên.") + "</small>" : "") + '<div class="pl-cases">' + sum.cases.map(function (c, i) {
        var text = "<b>" + t(c[0]) + "</b><span>" + t(c[1]) + "</span>";
        return live ? '<button data-case="' + i + '">' + text + "</button>" : "<div>" + text + "</div>";
      }).join("") + "</div></div>";
  }
  function copy(x) { return JSON.parse(JSON.stringify(x)); }
  function fits(c, s) {
    return c[3] ? c[3](s) : Object.keys(c[2]).every(function (k) { return JSON.stringify(c[2][k]) === JSON.stringify(s[k]); });
  }

  var PARTS = {};

  /* ---- The element itself ---- */
  class Play extends HTMLElement {
    connectedCallback() {
      // A turning page is made of many copies of the page (see turn() in the engine): those stay pictures.
      if (this.closest("#book") || !PARTS[this.getAttribute("name")]) return;
      var part = this.part_ = PARTS[this.getAttribute("name")];
      this.innerHTML = '<section class="pl"><h2>' + t(part.title) + '</h2><p class="pl-hint">' + t(part.hint) + "</p>" + part.html() + sumHTML(part.sum) + "</section>";
      this.paint();
      if (this.heard) return;
      this.heard = true;
      this.addEventListener("click", this.clicked);
      this.addEventListener("input", function (e) { this.set(e.target.dataset.key, Number(e.target.value)); });
      // The arrow keys move a slider here, they do not turn the page.
      this.addEventListener("keydown", function (e) { if (e.target.matches("input") && e.key !== "Escape") e.stopPropagation(); });
    }
    clicked(e) {
      var b = e.target.closest("button");
      if (!b) return;
      if (b.dataset.key) this.set(b.dataset.key, Number(b.dataset.to));
      else if (b.dataset.flip) this.set(b.dataset.flip, !this.part_.state[b.dataset.flip]);
      else if (b.dataset.case) {
        Object.assign(this.part_.state, copy(this.part_.sum.cases[b.dataset.case][2]));
        this.paint();
        // On a phone the part is often above the screen by now: bring it back, so that the change is seen.
        var calm = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
        if (this.getBoundingClientRect().top < 40) this.scrollIntoView({ block: "start", behavior: calm ? "auto" : "smooth" });
      }
      else if (b.dataset.do) {
        this.part_.acts[b.dataset.do](this.part_.state, Number(b.dataset.arg));
        this.paint();
      }
      // The pressed button may be gone or switched off now: keep the keyboard in this part.
      if (!b.isConnected || b.disabled) { var next = this.querySelector(".pl-offer button, .pl-btn.main:enabled"); if (next) next.focus({ preventScroll: true }); }
    }
    set(key, value) {
      var s = this.part_.state;
      s[key] = value;
      if (this.part_.changed) this.part_.changed(s, key);
      this.paint();
    }
    paint() {
      var s = this.part_.state;
      each(this, "button[data-key]", function (b) { b.setAttribute("aria-pressed", String(s[b.dataset.key] === Number(b.dataset.to))); });
      each(this, "[data-flip]", function (b) { b.setAttribute("aria-checked", String(s[b.dataset.flip])); });
      each(this, "input[data-key]", function (i) { i.value = s[i.dataset.key]; });
      this.part_.paint(this, s);
      var sum = this.part_.sum;
      this.querySelector(".pl-sum").hidden = !!sum.when && !sum.when(s);
      each(this, "[data-case]", function (b, i) { b.setAttribute("aria-pressed", String(fits(sum.cases[i], s))); });
      if (sum.again) each(this, ".pl-cases > div", function (e, i) { e.classList.toggle("again", sum.again(s, i)); });
    }
  }
  window.Play = {
    t: t, vi: vi, num: num, each: each, put: put, pick: pick, flip: flip, slide: slide, out: out, act: act, SAY: SAY,
    start: function (parts) { PARTS = parts; customElements.define("map-play", Play); }, // draws those already on the page too
  };
})();
