// Loads the question bank from Supabase (fc_get_exams), then starts app.js.
// If the database can't be reached, falls back to the bundled copy in data.js.
(function () {
  "use strict";

  var TIMEOUT_MS = 15000;

  function loadScript(src) {
    return new Promise(function (resolve, reject) {
      var s = document.createElement("script");
      s.src = src;
      s.onload = resolve;
      s.onerror = function () { reject(new Error("failed to load " + src)); };
      document.body.appendChild(s);
    });
  }

  function fromCloud() {
    if (!window.CloudApi || !window.CloudApi.enabled) return Promise.reject(new Error("cloud disabled"));
    var timeout = new Promise(function (_, reject) {
      setTimeout(function () { reject(new Error("timed out")); }, TIMEOUT_MS);
    });
    return Promise.race([window.CloudApi.getExams(), timeout]).then(function (exams) {
      if (!exams || !Object.keys(exams).length) throw new Error("no exams in database");
      window.EXAMS = exams;
      window.EXAMS_SOURCE = "cloud";
    });
  }

  // An exam of lessons.js that the database doesn't serve is taken from data.js. All of them must be
  // there whichever one is open: app.js drops unfinished quizzes of exams it doesn't know.
  function addMissingExams() {
    var keys = window.LESSONS.filter(function (l) { return l.kind === "exam"; }).map(function (l) { return l.key; });
    var cloud = window.EXAMS;
    if (keys.every(function (k) { return cloud[k]; })) return;
    return loadScript("data.js").then(function () {
      window.EXAMS = Object.assign({}, window.EXAMS, cloud);
    });
  }

  fromCloud()
    .then(addMissingExams)
    .catch(function (err) {
      console.warn("Questions: using bundled data.js (" + err.message + ")");
      window.EXAMS_SOURCE = "bundled";
      return loadScript("data.js");
    })
    .then(function () { return loadScript("app.js?v=4"); })
    .catch(function (err) {
      document.getElementById("app").innerHTML =
        '<p class="boot-msg">Could not load the questions. Please reload the page.</p>';
      console.error(err);
    });
})();
