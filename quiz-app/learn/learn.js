// Adds the site's theme menu to a study page, and the light that follows the mouse on its tiles.
(function () {
  "use strict";

  var themeSwitch = window.UI.renderThemeSwitch();
  // Keys used in the menu are not for the map, where Esc zooms out.
  themeSwitch.addEventListener("keydown", function (e) { e.stopPropagation(); });
  document.getElementById("top").appendChild(themeSwitch);

  document.getElementById("main").addEventListener("pointermove", function (e) {
    if (e.pointerType !== "mouse") return;
    this.querySelectorAll(".tile, .sec").forEach(function (t) {
      var r = t.getBoundingClientRect();
      t.style.setProperty("--cx", e.clientX - r.left + "px");
      t.style.setProperty("--cy", e.clientY - r.top + "px");
    });
  });
})();
