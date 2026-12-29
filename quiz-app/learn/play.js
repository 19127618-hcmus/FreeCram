// The frame of the parts people can play with in the study maps: <map-play name="hour"></map-play>.
// The parts themselves are in intelligence-play.js and personalization-play.js, which call Play.start(parts).
// A part: title, hint, state, html() draws it once, paint(root, state) shows the state, acts for its buttons,
// and sum, the conclusion under it: say (one sentence for the whole part) and cases, each [name, result, state, fits].
// A case with a state can be tapped to see it in the part; fits(state) tells if the part shows it, where comparing is not enough.
// auto: a part that can run by itself: { key, last, first, ms }, with player() among its controls.
// when(state): a quiz keeps its conclusion until it is done. again(state, i): marks a case to look at again.
(function () {
  "use strict";

  var vi = function () { return document.documentElement.lang === "vi"; };
  function t(s) { var p = s.split("|"); return vi() && p.length > 1 ? p[1] : p[0]; }
  function num(n, digits) { return n.toLocaleString(vi() ? "vi-VN" : "en-US", { minimumFractionDigits: digits || 0, maximumFractionDigits: digits || 0 }); }
  function each(root, sel, f) { Array.prototype.forEach.call(root.querySelectorAll(sel), f); }
  function put(root, sel, html) { // writes only what changed, so that focus and animations survive
    var e = root.querySelector(sel);
    if (e.html_ !== html) { e.html_ = html; e.innerHTML = html; }
  }

  /* ---- Things to look at: drawings, phones, screens, products ---- */
  var ICON = {
    lan: '<circle cx="12" cy="8" r="4"/><path d="M4.500 20.500c.8-4 3.800-6 7.500-6s6.700 2 7.500 6"/>',
    af: '<path d="M4 5h16v11H11l-4.500 4v-4H4z"/><path d="M8.500 10.500h.01M12 10.500h.01M15.500 10.500h.01"/>',
    ein: '<path d="M12 3.500l2.200 5.800 5.800 2.200-5.800 2.200L12 19.500l-2.200-5.800L4 11.500l5.800-2.200zM19 17v4M17 19h4"/>',
    d: '<ellipse cx="12" cy="6" rx="7.500" ry="3"/><path d="M4.500 6v12c0 1.700 3.400 3 7.500 3s7.500-1.300 7.500-3V6M4.500 12c0 1.700 3.400 3 7.500 3s7.500-1.300 7.500-3"/>',
    mi: '<path d="M4 4v16h16"/><path d="M8.500 16v-4M12.500 16V7M16.500 16v-6"/>',
    p: '<path d="M4 4h7.500l8.500 8.500-7.500 7.500L4 11.500z"/><circle cx="8.200" cy="8.200" r="1.300"/>',
    mail: '<path d="M3.500 5.500h17v13h-17zM3.500 7l8.500 6.500L20.500 7"/>',
    old: '<circle cx="12" cy="12" r="8.500"/><path d="M12 7v5.200l3.500 2"/>',
    doc: '<path d="M6 3.500h8l4.500 4.500v12.500H6zM14 3.500V8h4.500M9 12.500h6.500M9 16h6.500"/>',
    memo: '<path d="M4 4.500h16v10.500l-5 5H4zM15 20v-5h5M8 9h8M8 12.500h5"/>',
    coins: '<ellipse cx="12" cy="7" rx="7" ry="3"/><path d="M5 7v5c0 1.700 3.100 3 7 3s7-1.300 7-3V7M5 12v5c0 1.700 3.100 3 7 3s7-1.300 7-3v-5"/>',
    key: '<circle cx="8" cy="15.500" r="4"/><path d="M11 12.500l8-8M16 7.500l3 3"/>',
    web: '<path d="M3.500 5h17v14h-17zM3.500 9h17M6.500 7h.01M9 7h.01"/>',
    box: '<path d="M4 8l8-4 8 4v8.500l-8 4-8-4zM4 8l8 4 8-4M12 12v8.500"/>',
    star: '<path d="M12 4l2.500 5.200 5.700.7-4.200 3.900 1.100 5.700L12 16.700l-5.100 2.800L8 13.800 3.800 9.900l5.700-.7z"/>',
    rule: '<path d="M4 6h9M4 12h9M4 18h9M16.500 6l1.500 1.500L20.500 5M16.500 12l1.500 1.500 2.500-2.500M16.500 18l1.500 1.500 2.500-2.500"/>',
    laptop: '<path d="M5 5.500h14v10H5zM2.500 19h19"/>',
    phone: '<path d="M7.500 3h9v18h-9zM11 18h2"/>',
    bag: '<path d="M5 8.500h14l1 12H4zM9 11V7a3 3 0 0 1 6 0v4"/>',
    cart: '<path d="M3 4.500h2.500l2.500 11h9.500l2-8H6.500"/><circle cx="9" cy="19" r="1.400"/><circle cx="16.500" cy="19" r="1.400"/>',
    eye: '<path d="M2.500 12c2.500-4.300 5.700-6.500 9.500-6.500s7 2.200 9.500 6.500c-2.500 4.300-5.700 6.500-9.500 6.500S5 16.300 2.500 12z"/><circle cx="12" cy="12" r="3"/>',
    cut: '<circle cx="6" cy="6.500" r="2.500"/><circle cx="6" cy="17.500" r="2.500"/><path d="M8 8l12 9M8 16l12-9"/>',
    ok: '<path d="M5 12.500l4.500 4.500L19 7.500"/>', no: '<path d="M6.500 6.500l11 11M17.500 6.500l-11 11"/>',
    pack: '<path d="M6 10a6 6 0 0 1 12 0v10.500H6zM9.500 4.500a2.500 2.500 0 0 1 5 0M9 14h6v6.500M9 14v6.500M9.500 9.500h5"/>',
    tent: '<path d="M12 4.500L2.500 19.500h19zM12 11l-3.500 8.500M12 11l3.500 8.500"/>',
    shoe: '<path d="M3 7v10h18v-2c0-2-2-3-5-3.500L11 7c-2 2-5 2-8 0zM3 14h7M12 11l1.500-2"/>',
    coat: '<path d="M9 4.500a3 3 0 0 1 6 0l5 4-2 4-1.500-1v9h-9v-9l-1.500 1-2-4zM12 7.500v13"/>',
    prev: '<path d="M14.500 6l-6 6 6 6"/>', next: '<path d="M9.500 6l6 6-6 6"/>',
    play: '<path d="M8 5.500l10 6.500-10 6.500z" fill="currentColor"/>', pause: '<path d="M8.500 6v12M15.500 6v12" stroke-width="3"/>',
    up: '<path d="M12 19V5.500M6 11l6-6 6 6"/>',
  };
  function ic(k) { return '<svg class="pl-ic" viewBox="0 0 24 24" aria-hidden="true">' + ICON[k] + "</svg>"; }
  function disc(k, color) { return '<i class="pl-disc k-' + (color || k) + '">' + ic(k) + "</i>"; }
  function phone(caption, name) { return '<figure class="pl-phone"><figcaption>' + t(caption) + '</figcaption><div class="' + (name || "scr") + '"></div></figure>'; }
  function desk(caption, name) { return '<figure class="pl-desk"><figcaption>' + t(caption) + '</figcaption><div class="' + (name || "scr") + '"></div></figure>'; }
  function bub(text, them) { return '<p class="pl-bub' + (them ? " them" : "") + '">' + t(text) + "</p>"; }
  function goods(list) { // [drawing, name, look]; nothing where a place stays empty
    return '<div class="pl-goods">' + list.map(function (g) {
      return g ? '<div class="' + (g[2] || "") + '">' + ic(g[0]) + "<span>" + t(g[1]) + "</span></div>" : '<div class="gap"></div>';
    }).join("") + "</div>";
  }

  /* ---- Controls. They change the state of their part, then the part is painted again ---- */
  // An option is a text, or [drawing, text]. list: one under the other, for whole sentences.
  function pick(key, label, options, list) {
    return '<div class="pl-pick' + (list ? " list" : "") + '" role="group" aria-label="' + t(label) + '"><b>' + t(label) + "</b><div>" + options.map(function (o, i) {
      return '<button data-key="' + key + '" data-to="' + i + '">' + (typeof o === "string" ? t(o) : ic(o[0]) + "<span>" + t(o[1]) + "</span>") + "</button>";
    }).join("") + "</div></div>";
  }
  function flip(key, label, note, color) {
    return '<button class="pl-flip' + (color ? " k-" + color : "") + '" role="switch" data-flip="' + key + '"><u></u><span><b>' + t(label) + "</b>" + (note ? "<small>" + t(note) + "</small>" : "") + "</span></button>";
  }
  function flips(list) { return '<div class="pl-flips">' + list.join("") + "</div>"; }
  function player(key, first, last, label) {
    return '<div class="pl-player"><button data-nav="-1" aria-label="' + t("Back|Lùi") + '">' + ic("prev") + '</button><button class="main" data-play></button><button data-nav="1" aria-label="' + t("Forward|Tới") + '">' + ic("next") +
      '</button><input type="range" data-key="' + key + '" min="' + first + '" max="' + last + '" aria-label="' + t(label || "Step|Bước") + '"></div>';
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
      this.addEventListener("input", function (e) { this.run(false); this.set(e.target.dataset.key, Number(e.target.value)); });
      // The arrow keys move a slider here, they do not turn the page.
      this.addEventListener("keydown", function (e) { if (e.target.matches("input") && e.key !== "Escape") e.stopPropagation(); });
    }
    disconnectedCallback() { clearInterval(this.timer); this.timer = 0; }
    run(on) { // goes through the part step by step, until it is done or someone touches it
      if (!on && !this.timer) return;
      clearInterval(this.timer);
      this.timer = 0;
      var a = this.part_.auto, s = this.part_.state, me = this;
      if (on) {
        this.timer = setInterval(function () { if (s[a.key] >= a.last) me.run(false); else me.set(a.key, s[a.key] + 1); }, a.ms);
        this.set(a.key, s[a.key] >= a.last ? a.first : s[a.key] + 1);
      } else this.paint();
    }
    clicked(e) {
      var b = e.target.closest("button");
      if (!b) return;
      if (b.dataset.play !== undefined) return this.run(!this.timer);
      this.run(false);
      if (b.dataset.nav) { var k = this.part_.auto.key; return this.set(k, this.part_.state[k] + Number(b.dataset.nav)); }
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
      var a = this.part_.auto;
      if (a) {
        put(this, "[data-play]", ic(this.timer ? "pause" : "play"));
        this.querySelector("[data-play]").setAttribute("aria-label", t(this.timer ? "Pause|Tạm dừng" : "Play|Chạy"));
        this.querySelector('[data-nav="-1"]').disabled = s[a.key] <= a.first;
        this.querySelector('[data-nav="1"]').disabled = s[a.key] >= a.last;
      }
      this.part_.paint(this, s);
      var sum = this.part_.sum;
      this.querySelector(".pl-sum").hidden = !!sum.when && !sum.when(s);
      each(this, "[data-case]", function (b, i) { b.setAttribute("aria-pressed", String(fits(sum.cases[i], s))); });
      if (sum.again) each(this, ".pl-cases > div", function (e, i) { e.classList.toggle("again", sum.again(s, i)); });
    }
  }
  window.Play = {
    t: t, vi: vi, num: num, each: each, put: put, ic: ic, disc: disc, phone: phone, desk: desk, bub: bub, goods: goods, pick: pick, flip: flip, flips: flips, player: player, slide: slide, out: out, act: act, SAY: SAY,
    start: function (parts) { PARTS = parts; customElements.define("map-play", Play); }, // draws those already on the page too
  };
})();
