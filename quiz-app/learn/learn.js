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

  // On phones the buttons at the bottom slide away while reading down (see learn.css).
  var pad = document.getElementById("pad");
  var lastTop = 0;
  document.getElementById("main").addEventListener("scroll", function (e) {
    var v = e.target;
    if (!v.classList.contains("v") || v !== v.parentNode.lastElementChild) return;
    var top = v.scrollTop;
    var atEnd = top + v.clientHeight > v.scrollHeight - 40;
    if (top < 40 || atEnd) pad.classList.remove("away");
    else if (Math.abs(top - lastTop) > 6) pad.classList.toggle("away", top > lastTop);
    else return;
    lastTop = top;
  }, true); // scroll does not bubble
  window.addEventListener("hashchange", function () { lastTop = 0; pad.classList.remove("away"); });

  // The link back to the start page follows the page's own language button.
  var lang = document.getElementById("lang");
  function nameLink() {
    var link = document.getElementById("all-lessons");
    var text = document.documentElement.lang === "vi" ? "Tất cả bài học" : "All lessons";
    link.setAttribute("aria-label", text);
    link.querySelector("span").textContent = text;
  }
  if (lang) lang.addEventListener("click", nameLink);
  nameLink();
})();
