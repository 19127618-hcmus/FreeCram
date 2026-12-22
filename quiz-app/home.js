// Start page: pick a lesson. Practice exams and study lessons are two separate parts of the site.
// Draws the bundled list (lessons.js) at once, then the one in the database if it is different.
(function () {
  "use strict";

  var el = window.UI.el;
  var icon = window.UI.icon;
  var root = document.getElementById("app");
  var list = el("main");
  var PARTS = [
    { kind: "exam", title: "Practice exams", text: "Do question sets and track your scores." },
    { kind: "study", title: "Learn", text: "Read and explore a topic. No questions, no scores." },
  ];

  function card(l) {
    return el("a", { class: "lesson-card " + l.kind, href: l.pageUrl || "exam.html?exam=" + encodeURIComponent(l.key) }, [
      el("span", { class: "lesson-top" }, [
        el("span", { class: "lesson-icon" }, [icon(l.kind === "study" ? "map" : "exam")]),
        el("span", { class: "lesson-code" }, [l.label]),
      ]),
      el("strong", {}, [l.title.replace(" (" + l.label + ")", "")]),
      el("span", { class: "lesson-text" }, [l.description]),
      el("span", { class: "lesson-go" }, [l.kind === "study" ? "Open the map" : "Start practicing", icon("right")]),
    ]);
  }

  function render(lessons) {
    list.innerHTML = "";
    PARTS.forEach(function (part) {
      var own = lessons.filter(function (l) { return l.kind === part.kind; });
      if (!own.length) return;
      list.appendChild(el("section", { class: "lesson-part" }, [
        el("h2", {}, [part.title]),
        el("p", {}, [part.text]),
        el("div", { class: "lesson-grid" }, own.map(card)),
      ]));
    });
  }

  function shown(lessons) {
    return JSON.stringify(lessons.map(function (l) {
      return [l.key, l.kind, l.title, l.label, l.description, l.pageUrl || ""];
    }));
  }

  // The light on the card borders follows the mouse. Adapted from Lucian UX/UI Prompt #228,
  // MIT License (c) 2026 Seokwoooo · https://lucianlabs.dev/uxui-prompt/#228
  list.addEventListener("pointermove", function (e) {
    if (e.pointerType !== "mouse") return;
    list.querySelectorAll(".lesson-card").forEach(function (c) {
      var r = c.getBoundingClientRect();
      c.style.setProperty("--cx", e.clientX - r.left + "px");
      c.style.setProperty("--cy", e.clientY - r.top + "px");
    });
  });

  root.appendChild(window.UI.renderHeader("", false));
  root.appendChild(el("div", { class: "hero" }, [
    el("h1", {}, ["Get ready for your Salesforce exam"]),
    el("p", {}, ["Practice full question sets, find your weak sections, and study the topics behind them."]),
  ]));
  root.appendChild(list);
  render(window.LESSONS);
  // getLessons is missing while a browser still has the previous cloud.js cached.
  if (window.CloudApi.enabled && window.CloudApi.getLessons) {
    window.CloudApi.getLessons().then(function (lessons) {
      if (lessons.length && shown(lessons) !== shown(window.LESSONS)) render(lessons);
    }).catch(function (err) { console.warn("Lessons: using the bundled list (" + err.message + ")"); });
  }
})();
