// Makes the site installable (sw.js) and adds the install button to the start page.
(function () {
  "use strict";

  if ("serviceWorker" in navigator) {
    // Next to this file, so that it also works from the pages in learn/.
    navigator.serviceWorker.register(new URL("sw.js", document.currentScript.src))
      .catch(function (err) { console.warn("Offline mode is not available (" + err.message + ")"); });
  }

  var hero = document.querySelector(".hero");
  var installed = window.matchMedia("(display-mode: standalone)").matches || navigator.standalone === true;
  if (!hero || installed) return;

  var el = window.UI.el;
  var askBrowser = null; // Chrome and Edge hand over their own install dialog; Safari has none
  var steps = el("p", { class: "install-steps", role: "status" });
  var button = el("button", { class: "secondary", onclick: function () {
    if (askBrowser) {
      askBrowser.prompt();
      askBrowser = null; // it can be used once; the browser sends a new one if it was dismissed
      box.hidden = true;
      return;
    }
    steps.textContent = steps.textContent ? "" :
      "Open the browser's Share menu (on some iPhones it is behind the ••• button), then choose “Add to Home Screen”.";
  } }, ["Install the app"]);
  var box = el("div", { class: "install" }, [button, steps]);
  box.hidden = true;
  hero.appendChild(box);

  var isIos = /iPhone|iPad|iPod/.test(navigator.userAgent) || (/Macintosh/.test(navigator.userAgent) && navigator.maxTouchPoints > 1);
  if (isIos) box.hidden = false;
  window.addEventListener("beforeinstallprompt", function (e) {
    e.preventDefault();
    askBrowser = e;
    box.hidden = false;
  });
  window.addEventListener("appinstalled", function () { box.hidden = true; });
})();
