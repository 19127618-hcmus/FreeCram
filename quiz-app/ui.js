// Shared by every page: DOM helper, header and theme menu.
(function () {
  "use strict";

  function el(tag, attrs, children) {
    var e = document.createElement(tag);
    attrs = attrs || {};
    Object.keys(attrs).forEach(function (k) {
      var v = attrs[k];
      if (v === null || v === undefined || v === false) return; // omit unset/false attrs entirely
      if (k === "class") e.className = v;
      else if (k === "html") e.innerHTML = v;
      else if (k.indexOf("on") === 0) e.addEventListener(k.slice(2), v);
      else if (k === "checked") e.checked = true;
      else if (k === "disabled") e.disabled = true;
      else e.setAttribute(k, v);
    });
    (children || []).forEach(function (c) {
      if (typeof c === "string") e.appendChild(document.createTextNode(c));
      else if (c) e.appendChild(c);
    });
    return e;
  }

  function themeIcon(shapes) {
    return '<svg viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor" stroke-width="1.8" ' +
      'stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">' + shapes + "</svg>";
  }

  var ICONS = {
    practice: '<path d="M4 20h4L19 9l-4-4L4 16z"/><path d="M13 7l4 4"/>',
    chart: '<path d="M5 20v-7M12 20V4M19 20v-10"/>',
    flame: '<path d="M12 3c1 4 6 5.5 6 11a6 6 0 0 1-12 0c0-2.5 1.5-4 2.5-5 .3 1.6 1 2.5 2 3 .7-3-.5-6 1.5-9z"/>',
    trophy: '<path d="M8 4h8v6a4 4 0 0 1-8 0zM8 6H4.5c0 3 1.5 4.5 3.7 4.7M16 6h3.5c0 3-1.5 4.5-3.7 4.7M12 14v4M8.5 20h7"/>',
    layers: '<path d="M12 4l8 4-8 4-8-4zM4 12.5l8 4 8-4"/>',
    bolt: '<path d="M13 3L5 13.5h6L10.5 21 19 10.5h-6z"/>',
    user: '<circle cx="12" cy="8" r="4"/><path d="M4.5 20c1-4 4-5.5 7.5-5.5s6.5 1.5 7.5 5.5"/>',
    play: '<path d="M8 5.5v13l10.5-6.5z" fill="currentColor"/>',
    pause: '<path d="M9 5.5v13M15 5.5v13"/>',
    check: '<path d="M5 12.5l4.5 4.5L19 7.5"/>',
    x: '<path d="M6.5 6.5l11 11M17.5 6.5l-11 11"/>',
    star: '<path d="M12 3.8l2.5 5.2 5.7.8-4.1 4 1 5.7-5.1-2.7-5.1 2.7 1-5.7-4.1-4 5.7-.8z"/>',
    retry: '<path d="M4.5 12a7.5 7.5 0 1 0 2.3-5.4L4.5 9M4.5 4.5V9H9"/>',
    left: '<path d="M19 12H5M11 6l-6 6 6 6"/>',
    right: '<path d="M5 12h14M13 6l6 6-6 6"/>',
    book: '<path d="M5 5.5A2.5 2.5 0 0 1 7.5 3H19v15H7.5A2.5 2.5 0 0 0 5 20.5zM5 20.5A2.5 2.5 0 0 0 7.5 21H19"/>',
    sparkle: '<path d="M12 4c.8 5 3 7.2 8 8-5 .8-7.2 3-8 8-.8-5-3-7.2-8-8 5-.8 7.2-3 8-8z"/>',
    map: '<path d="M9 4.5L3.5 7v12.5L9 17l6 2.5 5.5-2.5V4.5L15 7zM9 4.5V17M15 7v12.5"/>',
    exam: '<rect x="5" y="4.5" width="14" height="16" rx="2.5"/><path d="M9 3h6v3H9zM9 13l2.2 2.2L15.5 11"/>',
  };
  function icon(name) { return el("span", { class: "icon", html: themeIcon(ICONS[name]) }); }

  // The next two parts are adapted from Lucian UX/UI Prompt #416 (tabs) and #099 (activity rings).
  // MIT License (c) 2026 Seokwoooo · https://lucianlabs.dev/uxui-prompt/

  // Puts a sliding thumb behind the .active button of a group. Every render builds a new group, so
  // the last position is remembered by key and the thumb starts from there.
  var thumbAt = {};
  function slidingThumb(key, group) {
    var thumb = el("span", { class: "seg-thumb", "aria-hidden": "true" });
    var first = true;
    group.classList.add("seg");
    group.insertBefore(thumb, group.firstChild);
    function put(at) {
      thumb.style.left = at.left + "px";
      thumb.style.right = at.right + "px";
    }
    // Fires once when the group gets its size, before it is painted, then on every resize.
    new ResizeObserver(function (_, observer) {
      if (!group.isConnected) { observer.disconnect(); return; } // replaced by the next render
      var active = group.querySelector("button.active");
      if (!active) return;
      var at = { left: active.offsetLeft, right: group.clientWidth - active.offsetLeft - active.offsetWidth };
      var from = thumbAt[key];
      thumb.style.transition = "none";
      if (first && from && from.left !== at.left) {
        put(from);
        void thumb.offsetWidth;
        // The leading edge moves first, the other one catches up.
        var toRight = at.left > from.left;
        thumb.style.transition = "left " + (toRight ? ".45s" : ".28s") + " var(--ease), right " + (toRight ? ".28s" : ".45s") + " var(--ease)";
      }
      put(at);
      first = false;
      thumbAt[key] = at;
    }).observe(group);
    return group;
  }

  // The light that follows the mouse: sets its place on every element of root that matches selector.
  // At most once per frame, and all positions are read before any is written (one layout, not one each).
  function followMouse(root, selector) {
    var x, y, waiting = false;
    root.addEventListener("pointermove", function (e) {
      if (e.pointerType !== "mouse") return;
      x = e.clientX; y = e.clientY;
      if (waiting) return;
      waiting = true;
      requestAnimationFrame(function () {
        waiting = false;
        var all = Array.from(root.querySelectorAll(selector));
        var at = all.map(function (t) { return t.getBoundingClientRect(); });
        all.forEach(function (t, i) {
          t.style.setProperty("--cx", x - at[i].left + "px");
          t.style.setProperty("--cy", y - at[i].top + "px");
        });
      });
    });
  }

  // A score as a ring; cls is good | warn | bad.
  function ring(pct, cls) {
    return el("div", {
      class: "ring " + cls,
      html: '<svg viewBox="0 0 120 120" aria-hidden="true"><circle class="ring-track" cx="60" cy="60" r="52"/>' +
        (pct > 0 ? '<circle class="ring-value" cx="60" cy="60" r="52" pathLength="100" stroke-dasharray="' + pct + ' 100"/>' : "") +
        "</svg><strong>" + pct + "<small>%</small></strong>",
    });
  }
  var THEMES = [
    { key: "light", label: "Light", icon: themeIcon('<circle cx="12" cy="12" r="4"/><path d="M12 2.5v2M12 19.5v2M2.5 12h2M19.5 12h2M5.3 5.3l1.4 1.4M17.3 17.3l1.4 1.4M5.3 18.7l1.4-1.4M17.3 6.7l1.4-1.4"/>') },
    { key: "dark", label: "Dark", icon: themeIcon('<path d="M20.5 14A8.5 8.5 0 1 1 10 3.5 6.8 6.8 0 0 0 20.5 14z"/>') },
    { key: "system", label: "System", icon: themeIcon('<rect x="3" y="4" width="18" height="12.5" rx="2"/><path d="M8.5 20.5h7M12 16.5v4"/>') },
  ];

  // One icon; the choices open on hover, or on click / tap where there is no mouse.
  // Changes the colours in place, without render(), so nothing on the current screen is reset.
  function renderThemeSwitch() {
    var hovering = false;
    var trigger = el("button", {
      class: "theme-trigger", "aria-haspopup": "true",
      onclick: function () { setOpen(hovering || !wrap.classList.contains("open")); },
    });
    var items = THEMES.map(function (t) {
      return el("button", {
        "data-choice": t.key,
        onclick: function () { window.Theme.set(t.key); mark(); trigger.focus(); setOpen(false); },
      }, [el("span", { html: t.icon }), t.label]);
    });
    var wrap = el("div", {
      class: "theme-switch",
      onpointerenter: function (e) { if (e.pointerType === "mouse") { hovering = true; setOpen(true); } },
      onpointerleave: function (e) { if (e.pointerType === "mouse") { hovering = false; setOpen(false); } },
      onkeydown: function (e) { if (e.key === "Escape") { trigger.focus(); setOpen(false); } },
      onfocusout: function (e) { if (e.relatedTarget && !wrap.contains(e.relatedTarget)) setOpen(false); },
    }, [
      trigger,
      el("div", { class: "theme-menu" }, [el("div", { class: "theme-list", role: "group", "aria-label": "Theme" }, items)]),
    ]);
    function setOpen(open) {
      wrap.classList.toggle("open", open);
      trigger.setAttribute("aria-expanded", String(open));
    }
    function mark() {
      THEMES.forEach(function (t, i) {
        var active = t.key === window.Theme.get();
        items[i].className = active ? "active" : "";
        items[i].setAttribute("aria-pressed", String(active));
        if (!active) return;
        trigger.innerHTML = t.icon;
        trigger.setAttribute("aria-label", "Theme: " + t.label);
      });
    }
    mark();
    setOpen(false);
    return wrap;
  }

  // A tap anywhere else closes the theme menu.
  document.addEventListener("pointerdown", function (e) {
    var open = document.querySelector(".theme-switch.open");
    if (!open || open.contains(e.target)) return;
    open.classList.remove("open");
    open.querySelector(".theme-trigger").setAttribute("aria-expanded", "false");
  });

  // Logo + page title (if any) on the left, the theme menu (and anything in extra) on the right.
  // backToLessons turns the logo into a link to the lesson picker.
  function renderHeader(title, backToLessons, extra) {
    var brand = [
      el("img", { class: "brand-logo", src: "icons/icon.svg", alt: "", width: "40", height: "40" }),
      el("div", { class: "brand-text" }, [
        backToLessons
          ? el("a", { class: "back-link", href: "index.html" }, [icon("left"), "All lessons"])
          : el("div", { class: "brand-name", html: "Pass<span>Force</span>" }),
        title ? el("h1", {}, [title]) : null,
      ]),
    ];
    return el("header", { class: "top" }, [el("div", { class: "brand-row" }, brand)].concat(extra || [], [renderThemeSwitch()]));
  }

  window.UI = { el: el, icon: icon, ring: ring, slidingThumb: slidingThumb, followMouse: followMouse, renderHeader: renderHeader, renderThemeSwitch: renderThemeSwitch };
})();
