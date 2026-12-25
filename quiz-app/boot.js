// Loads the question bank from Supabase (fc_get_bank), then starts app.js.
// The bank is kept in the browser: the next visit only asks if there is a newer one.
// If the database can't be reached, uses the kept bank, or else the bundled copy in data.js.
(function () {
  "use strict";

  var TIMEOUT_MS = 15000;
  var TIMEOUT_KEPT_MS = 4000; // with a kept bank there is no need to wait long
  var BANK_CACHE = "passforce-bank-v1"; // sw.js must not delete it
  var BANK_KEY = "bank.json"; // not a real file

  function loadScript(src) {
    return new Promise(function (resolve, reject) {
      var s = document.createElement("script");
      s.src = src;
      s.onload = resolve;
      s.onerror = function () { reject(new Error("failed to load " + src)); };
      document.body.appendChild(s);
    });
  }

  // The bank holds every question once. app.js wants them written out per deck: the copies share
  // their texts, so a question that is in five decks takes its memory only once.
  function writeOut(exams) {
    Object.keys(exams).forEach(function (key) {
      var exam = exams[key], bank = exam.questions;
      if (!bank) return; // already written out (fc_get_exams, or a data.js saved before this format)
      Object.keys(exam.decks).forEach(function (k) {
        var deck = exam.decks[k];
        deck.questions = deck.questions.map(function (x) { return Object.assign({ id: x[0] }, bank[x[1]]); });
      });
      delete exam.questions;
    });
    return exams;
  }

  // The kept bank as a Response with its version in a header, or null.
  function keptBank() {
    if (!window.caches) return Promise.resolve(null);
    return caches.open(BANK_CACHE)
      .then(function (cache) { return cache.match(BANK_KEY); })
      .then(function (res) { return res || null; }, function () { return null; });
  }

  function keepBank(bank) {
    if (!window.caches) return;
    var res = new Response(JSON.stringify(bank.exams), { headers: { "Content-Type": "application/json", "X-Version": bank.version } });
    caches.open(BANK_CACHE).then(function (cache) { return cache.put(BANK_KEY, res); }).catch(function () { /* storage full */ });
  }

  function withTimeout(promise, ms) {
    return Promise.race([promise, new Promise(function (_, reject) {
      setTimeout(function () { reject(new Error("timed out")); }, ms);
    })]);
  }

  function fetchExams(kept) {
    return window.CloudApi.getBank(kept && kept.headers.get("X-Version")).then(function (bank) {
      if (!bank.exams) return kept.json();
      if (Object.keys(bank.exams).length) keepBank(bank); // before writeOut changes it
      return bank.exams;
    }, function (err) {
      if (err.status !== 404) throw err;
      return window.CloudApi.getExams(); // the database does not have fc_get_bank yet
    });
  }

  function fromCloud() {
    if (!window.CloudApi || !window.CloudApi.enabled) return Promise.reject(new Error("cloud disabled"));
    return keptBank().then(function (kept) {
      return withTimeout(fetchExams(kept), kept ? TIMEOUT_KEPT_MS : TIMEOUT_MS).catch(function (err) {
        if (!kept || kept.bodyUsed) throw err;
        console.warn("Questions: using the ones kept in this browser (" + err.message + ")");
        return kept.json();
      });
    }).then(function (exams) {
      if (!exams || !Object.keys(exams).length) throw new Error("no exams in database");
      window.EXAMS = writeOut(exams);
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
      window.EXAMS = Object.assign({}, writeOut(window.EXAMS), cloud);
    });
  }

  fromCloud()
    .then(addMissingExams)
    .catch(function (err) {
      console.warn("Questions: using bundled data.js (" + err.message + ")");
      window.EXAMS_SOURCE = "bundled";
      return loadScript("data.js").then(function () { writeOut(window.EXAMS); });
    })
    .then(function () { return loadScript("app.js?v=7"); })
    .catch(function (err) {
      document.getElementById("app").innerHTML =
        '<p class="boot-msg">Could not load the questions. Please reload the page.</p>';
      console.error(err);
    });
})();
