// Light / dark / system theme. Loaded in <head>, before the page is drawn, so it never flashes
// the wrong colours. The choice belongs to this browser: it is not synced and survives sign-out.
(function () {
  "use strict";

  var STORAGE_KEY = "mcquiz_theme_v1";
  var BAR_COLORS = { dark: "#0f1115", light: "#f4f6fa" }; // same as --bg in style.css
  var systemLight = window.matchMedia("(prefers-color-scheme: light)");
  var choice = "dark"; // dark | light | system
  try {
    var saved = localStorage.getItem(STORAGE_KEY);
    if (saved === "light" || saved === "system") choice = saved;
  } catch (e) { /* ignore */ }

  function apply() {
    var theme = choice === "system" ? (systemLight.matches ? "light" : "dark") : choice;
    document.documentElement.setAttribute("data-theme", theme);
    document.querySelector('meta[name="theme-color"]').setAttribute("content", BAR_COLORS[theme]);
  }

  systemLight.addEventListener("change", apply);
  apply();

  window.Theme = {
    get: function () { return choice; },
    set: function (next) {
      choice = next;
      try { localStorage.setItem(STORAGE_KEY, next); } catch (e) { /* ignore */ }
      apply();
    },
  };
})();
