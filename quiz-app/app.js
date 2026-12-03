(function () {
  "use strict";

  // ---- Exams: data.js defines window.EXAMS = { examKey: { title, label, decks, meta } } ----
  var EXAMS = window.EXAMS || {
    "default": { title: "Exam Prep", label: "Exam Prep", decks: window.DECKS || {}, meta: window.EXAM_META },
  };
  var EXAM_STORAGE_KEY = "mcquiz_exam_v1";
  var currentExam = null;
  var DECKS = {};
  var EXAM_META = { blueprint: [], examInfo: {} };

  function setExam(examKey) {
    if (!EXAMS[examKey]) examKey = Object.keys(EXAMS)[0];
    currentExam = examKey;
    DECKS = EXAMS[examKey].decks || {};
    EXAM_META = EXAMS[examKey].meta || { blueprint: [], examInfo: {} };
    try { localStorage.setItem(EXAM_STORAGE_KEY, examKey); } catch (e) { /* ignore */ }
  }

  (function initExam() {
    var saved = null;
    try { saved = localStorage.getItem(EXAM_STORAGE_KEY); } catch (e) { /* ignore */ }
    setExam(saved);
  })();

  var root = document.getElementById("app");
  var timerInterval = null;
  var WRONG_STORAGE_KEY = "mcquiz_wrong_v1";
  var INPROGRESS_STORAGE_KEY = "mcquiz_inprogress_v1";
  var HISTORY_STORAGE_KEY = "mcquiz_history_v1";
  var HISTORY_MAX_RECORDS = 500;
  var TOPIC_STATS_STORAGE_KEY = "mcquiz_topicstats_v1";
  // Cloud sync (see cloud.js / supabase/schema.sql)
  var USER_STORAGE_KEY = "mcquiz_user_v1"; // username signed in on this browser
  var LINKED_STORAGE_KEY = "mcquiz_linked_user_v1"; // username this browser's data was merged into
  var STATE_TS_STORAGE_KEY = "mcquiz_state_ts_v1"; // epoch ms of the last local change to the synced state
  var PENDING_STORAGE_KEY = "mcquiz_pending_attempts_v1"; // history ids not yet uploaded
  var CLEARED_STORAGE_KEY = "mcquiz_cleared_v1"; // "examKey:deckKey" -> history cleared up to this time

  var state = {
    screen: "home",
    selectedDeck: null,
    numQuestions: 20,
    shuffleQuestions: true,
    shuffleOptions: true,
    hideExplanation: false, // practice mode: when true, only show correct/incorrect, not the explanation text
    mode: "practice", // practice | exam
    questions: [],
    current: 0,
    answers: {}, // index -> selected letter
    locked: {}, // index -> true once answered (practice mode)
    startTime: null, // Date.now() when the current quiz run started
    finishedMs: null, // elapsed ms captured when the quiz was submitted
    isWrongReview: false, // true when this run was started from the "Wrong-Answer Review" bank
  };

  // ---- Persistent "wrong answers" bank, grouped by deck, stored in localStorage ----
  function loadWrongStore() {
    try {
      var raw = localStorage.getItem(WRONG_STORAGE_KEY);
      return raw ? JSON.parse(raw) : {};
    } catch (e) {
      return {};
    }
  }

  function saveWrongStore(store) {
    try {
      localStorage.setItem(WRONG_STORAGE_KEY, JSON.stringify(store));
    } catch (e) {
      // ignore write errors (e.g. private browsing storage limits)
    }
    touchState();
  }

  function markWrong(deckKey, qid) {
    var store = loadWrongStore();
    if (!store[deckKey]) store[deckKey] = {};
    store[deckKey][qid] = true;
    saveWrongStore(store);
  }

  function markCorrect(deckKey, qid) {
    var store = loadWrongStore();
    if (store[deckKey] && store[deckKey][qid]) {
      delete store[deckKey][qid];
      if (Object.keys(store[deckKey]).length === 0) delete store[deckKey];
      saveWrongStore(store);
    }
  }

  function wrongIdsForDeck(deckKey) {
    var store = loadWrongStore();
    return store[deckKey] ? Object.keys(store[deckKey]).map(Number) : [];
  }

  function wrongCountForDeck(deckKey) {
    return wrongIdsForDeck(deckKey).length;
  }

  function clearWrongForDeck(deckKey) {
    var store = loadWrongStore();
    delete store[deckKey];
    saveWrongStore(store);
  }

  function recordQuizResults() {
    if (!state.selectedDeck) return;
    var deckKey = state.selectedDeck;
    state.questions.forEach(function (q, idx) {
      var isCorrect = state.answers[idx] === q.answer;
      if (isCorrect) markCorrect(deckKey, q.id);
      else markWrong(deckKey, q.id);
    });
  }

  // ---- Cumulative score distribution per topic (exam section), across ALL attempts ever made ----
  function loadTopicStats() {
    try {
      var raw = localStorage.getItem(TOPIC_STATS_STORAGE_KEY);
      return raw ? JSON.parse(raw) : {};
    } catch (e) {
      return {};
    }
  }

  function saveTopicStats(store) {
    try {
      localStorage.setItem(TOPIC_STATS_STORAGE_KEY, JSON.stringify(store));
    } catch (e) {
      // ignore write errors
    }
    touchState();
  }

  function recordTopicStats() {
    if (!state.selectedDeck) return;
    var deckKey = state.selectedDeck;
    var store = loadTopicStats();
    if (!store[deckKey]) store[deckKey] = {};
    state.questions.forEach(function (q, idx) {
      if (!q.examSection) return;
      var isCorrect = state.answers[idx] === q.answer;
      if (!store[deckKey][q.examSection]) store[deckKey][q.examSection] = { correct: 0, total: 0 };
      store[deckKey][q.examSection].total++;
      if (isCorrect) store[deckKey][q.examSection].correct++;
    });
    saveTopicStats(store);
  }

  function topicStatsForDeck(deckKey) {
    var store = loadTopicStats();
    return store[deckKey] || {};
  }

  function clearTopicStatsForDeck(deckKey) {
    var store = loadTopicStats();
    delete store[deckKey];
    saveTopicStats(store);
  }

  // ---- Save / resume an in-progress quiz run, so it survives closing the browser ----
  function saveInProgress() {
    var snapshot = {
      examKey: currentExam,
      deckKey: state.selectedDeck,
      mode: state.mode,
      isWrongReview: state.isWrongReview,
      questions: state.questions,
      current: state.current,
      answers: state.answers,
      locked: state.locked,
      elapsedMs: currentElapsedMs(),
      savedAt: Date.now(),
    };
    writeInProgress(snapshot);
    touchState(3000); // called on every answer: batch uploads
  }

  function writeInProgress(snapshot) {
    try {
      if (snapshot) localStorage.setItem(INPROGRESS_STORAGE_KEY, JSON.stringify(snapshot));
      else localStorage.removeItem(INPROGRESS_STORAGE_KEY);
    } catch (e) {
      // ignore write errors
    }
  }

  function loadInProgress() {
    try {
      var raw = localStorage.getItem(INPROGRESS_STORAGE_KEY);
      var snap = raw ? JSON.parse(raw) : null;
      // Saves made before multi-exam support have no examKey: find the exam that owns the deck.
      if (snap && (!snap.examKey || !EXAMS[snap.examKey])) {
        snap.examKey = examOwningDeck(snap.deckKey);
      }
      return snap;
    } catch (e) {
      return null;
    }
  }

  function clearInProgress() {
    var had = false;
    try { had = localStorage.getItem(INPROGRESS_STORAGE_KEY) !== null; } catch (e) { /* ignore */ }
    writeInProgress(null);
    if (had) touchState();
  }

  function resumeInProgress() {
    var snap = loadInProgress();
    if (snap && snap.examKey && EXAMS[snap.examKey]) setExam(snap.examKey);
    if (!snap || !DECKS[snap.deckKey]) { clearInProgress(); render(); return; }
    state.selectedDeck = snap.deckKey;
    state.mode = snap.mode || "practice";
    state.isWrongReview = !!snap.isWrongReview;
    state.questions = snap.questions;
    state.current = snap.current || 0;
    state.answers = snap.answers || {};
    state.locked = snap.locked || {};
    state.screen = "quiz";
    startTimer(snap.elapsedMs || 0);
    render();
  }

  function exitAndSaveQuiz() {
    saveInProgress();
    stopTimer();
    state.screen = "home";
    render();
  }

  // ---- Score history, so progress over time can be tracked per deck ----
  function examOwningDeck(deckKey) {
    return Object.keys(EXAMS).filter(function (k) {
      return EXAMS[k].decks && EXAMS[k].decks[deckKey];
    })[0] || null;
  }

  function newId() {
    if (window.crypto && crypto.randomUUID) return crypto.randomUUID();
    return "xxxxxxxx-xxxx-4xxx-yxxx-xxxxxxxxxxxx".replace(/[xy]/g, function (c) {
      var r = (Math.random() * 16) | 0;
      return (c === "x" ? r : (r & 0x3) | 0x8).toString(16);
    });
  }

  function loadHistory() {
    var list;
    try {
      var raw = localStorage.getItem(HISTORY_STORAGE_KEY);
      list = raw ? JSON.parse(raw) : [];
    } catch (e) {
      return [];
    }
    // Records saved before cloud sync have no id / examKey: give them one, once.
    var migrated = false;
    list.forEach(function (r) {
      if (!r.id) { r.id = newId(); migrated = true; }
      if (!r.examKey) { r.examKey = examOwningDeck(r.deckKey) || currentExam; migrated = true; }
    });
    if (migrated) saveHistory(list);
    return list;
  }

  function saveHistory(list) {
    try {
      if (list.length > HISTORY_MAX_RECORDS) list = list.slice(list.length - HISTORY_MAX_RECORDS);
      localStorage.setItem(HISTORY_STORAGE_KEY, JSON.stringify(list));
    } catch (e) {
      // ignore write errors
    }
  }

  function recordHistory() {
    if (!state.selectedDeck) return;
    var total = state.questions.length;
    if (total === 0) return;
    var correct = 0;
    state.questions.forEach(function (q, idx) {
      if (state.answers[idx] === q.answer) correct++;
    });
    var list = loadHistory();
    var id = newId();
    list.push({
      id: id,
      examKey: currentExam,
      deckKey: state.selectedDeck,
      mode: state.mode,
      isWrongReview: state.isWrongReview,
      correct: correct,
      total: total,
      pct: Math.round((correct / total) * 100),
      elapsedMs: currentElapsedMs(),
      finishedAt: Date.now(),
      answers: state.questions.map(function (q, idx) {
        var chosen = state.answers[idx] || null;
        return { q: q.id, s: q.examSection || null, a: chosen, c: chosen === q.answer };
      }),
    });
    saveHistory(list);
    addPending([id]);
    scheduleSync(200);
  }

  function historyForDeck(deckKey) {
    return loadHistory().filter(function (r) { return r.deckKey === deckKey && r.examKey === currentExam; });
  }

  function clearHistoryForDeck(deckKey) {
    var now = Date.now();
    var list = loadHistory().filter(function (r) { return !(r.deckKey === deckKey && r.examKey === currentExam); });
    saveHistory(list);
    var cleared = loadJson(CLEARED_STORAGE_KEY, {});
    cleared[currentExam + ":" + deckKey] = now;
    saveJson(CLEARED_STORAGE_KEY, cleared);
    touchState();
    var user = currentUser();
    if (user && window.CloudApi && CloudApi.enabled) {
      // Best effort: the "cleared" marker in the synced state hides them everywhere anyway.
      CloudApi.deleteAttempts(user, currentExam, deckKey, now).catch(function () { /* ignore */ });
    }
  }

  function formatDate(ts) {
    var d = new Date(ts);
    function pad(n) { return n < 10 ? "0" + n : "" + n; }
    return pad(d.getDate()) + "/" + pad(d.getMonth() + 1) + " " + pad(d.getHours()) + ":" + pad(d.getMinutes());
  }

  // ==== Cloud sync (Supabase, username-only) ====
  // History records are merged by id (never lost). The rest (wrong-answer bank, topic stats,
  // in-progress quiz, "cleared" markers) is one document per user: the most recent change wins.
  function loadJson(key, fallback) {
    try {
      var raw = localStorage.getItem(key);
      return raw ? JSON.parse(raw) : fallback;
    } catch (e) {
      return fallback;
    }
  }

  function saveJson(key, value) {
    try { localStorage.setItem(key, JSON.stringify(value)); } catch (e) { /* ignore */ }
  }

  var applyingRemote = false; // true while writing data that came from the cloud
  var syncTimer = null;
  var syncRunning = null; // promise of the sync in flight
  var syncQueued = false;
  var syncStatus = { kind: "idle", at: null, message: "" };

  function cloudEnabled() { return !!(window.CloudApi && window.CloudApi.enabled); }

  function currentUser() {
    if (!cloudEnabled()) return null;
    try { return localStorage.getItem(USER_STORAGE_KEY) || null; } catch (e) { return null; }
  }

  function normalizeUsername(name) { return String(name || "").trim().toLowerCase(); }
  function validUsername(u) { return /^[a-z0-9._-]{3,32}$/.test(u); }

  function stateTs() {
    try { return Number(localStorage.getItem(STATE_TS_STORAGE_KEY)) || 0; } catch (e) { return 0; }
  }

  function setStateTs(ts) {
    try { localStorage.setItem(STATE_TS_STORAGE_KEY, String(ts)); } catch (e) { /* ignore */ }
  }

  // Call after any local change to the synced state document.
  function touchState(delay) {
    if (applyingRemote) return;
    setStateTs(Math.max(Date.now(), stateTs() + 1));
    scheduleSync(delay === undefined ? 1500 : delay);
  }

  function scheduleSync(delay) {
    if (!currentUser()) return;
    if (syncTimer) clearTimeout(syncTimer);
    syncTimer = setTimeout(function () { syncTimer = null; syncNow(); }, delay || 0);
  }

  function addPending(ids) {
    var pending = loadJson(PENDING_STORAGE_KEY, []);
    ids.forEach(function (id) { if (pending.indexOf(id) < 0) pending.push(id); });
    saveJson(PENDING_STORAGE_KEY, pending);
  }

  function filterCleared(list, cleared) {
    return list.filter(function (r) {
      var at = cleared[r.examKey + ":" + r.deckKey];
      return !(at && r.finishedAt <= at);
    });
  }

  // The in-progress quiz holds full question text; the cloud copy keeps only ids + option order.
  function compactSnapshot(snap) {
    if (!snap || !snap.questions) return null;
    var c = {};
    Object.keys(snap).forEach(function (k) { c[k] = snap[k]; });
    c.questions = snap.questions.map(function (q) {
      return { id: q.id, o: (q.options || []).map(function (o) { return o.letter; }) };
    });
    c.compact = true;
    return c;
  }

  function expandSnapshot(snap) {
    if (!snap || !snap.questions) return null;
    if (!snap.compact) return snap;
    var examKey = snap.examKey && EXAMS[snap.examKey] ? snap.examKey : examOwningDeck(snap.deckKey);
    var deck = examKey && EXAMS[examKey].decks ? EXAMS[examKey].decks[snap.deckKey] : null;
    if (!deck) return null;
    var byId = {};
    deck.questions.forEach(function (q) { byId[q.id] = q; });
    var questions = [];
    for (var i = 0; i < snap.questions.length; i++) {
      var cq = snap.questions[i];
      var q = byId[cq.id];
      if (!q) return null; // the question set changed since: drop the saved run
      var byLetter = {};
      q.options.forEach(function (o) { byLetter[o.letter] = o; });
      var options = (cq.o || []).map(function (l) { return byLetter[l]; }).filter(Boolean);
      if (options.length !== q.options.length) options = q.options.slice();
      questions.push(quizQuestion(q, options));
    }
    var full = {};
    Object.keys(snap).forEach(function (k) { full[k] = snap[k]; });
    delete full.compact;
    full.examKey = examKey;
    full.questions = questions;
    return full;
  }

  function localSyncedState() {
    return {
      wrong: loadWrongStore(),
      topicStats: loadTopicStats(),
      inProgress: compactSnapshot(loadInProgress()),
      cleared: loadJson(CLEARED_STORAGE_KEY, {}),
    };
  }

  function applySyncedState(remote) {
    remote = remote || {};
    applyingRemote = true;
    try {
      saveWrongStore(remote.wrong || {});
      saveTopicStats(remote.topicStats || {});
      writeInProgress(expandSnapshot(remote.inProgress));
      saveJson(CLEARED_STORAGE_KEY, remote.cleared || {});
      saveHistory(filterCleared(loadHistory(), remote.cleared || {}));
    } finally {
      applyingRemote = false;
    }
  }

  // First sign-in on a browser: combine what it has locally with what the account already has.
  function mergeStates(a, b) {
    b = b || {};
    var wrong = {};
    [a.wrong, b.wrong].forEach(function (w) {
      Object.keys(w || {}).forEach(function (d) {
        wrong[d] = wrong[d] || {};
        Object.keys(w[d] || {}).forEach(function (qid) { wrong[d][qid] = true; });
      });
    });
    var topicStats = {};
    [a.topicStats, b.topicStats].forEach(function (t) {
      Object.keys(t || {}).forEach(function (d) {
        topicStats[d] = topicStats[d] || {};
        Object.keys(t[d] || {}).forEach(function (sec) {
          var acc = topicStats[d][sec] = topicStats[d][sec] || { correct: 0, total: 0 };
          acc.correct += t[d][sec].correct || 0;
          acc.total += t[d][sec].total || 0;
        });
      });
    });
    var cleared = {};
    [a.cleared, b.cleared].forEach(function (c) {
      Object.keys(c || {}).forEach(function (k) { cleared[k] = Math.max(cleared[k] || 0, c[k]); });
    });
    var ipA = a.inProgress, ipB = b.inProgress;
    var inProgress = !ipA ? ipB || null : !ipB ? ipA : ((ipB.savedAt || 0) > (ipA.savedAt || 0) ? ipB : ipA);
    return { wrong: wrong, topicStats: topicStats, inProgress: inProgress, cleared: cleared };
  }

  function mergeRemoteAttempts(remoteList, cleared) {
    var list = loadHistory();
    var have = {};
    list.forEach(function (r) { have[r.id] = true; });
    var added = false;
    remoteList.forEach(function (r) {
      if (!have[r.id]) { list.push(r); have[r.id] = true; added = true; }
    });
    if (!added) return false;
    list = filterCleared(list, cleared);
    list.sort(function (x, y) { return x.finishedAt - y.finishedAt; });
    saveHistory(list);
    return true;
  }

  function pushPending(user) {
    var ids = loadJson(PENDING_STORAGE_KEY, []);
    if (ids.length === 0) return Promise.resolve();
    var idSet = {};
    ids.forEach(function (id) { idSet[id] = true; });
    var records = loadHistory().filter(function (r) { return idSet[r.id]; });
    var upload = records.length ? CloudApi.pushAttempts(user, records) : Promise.resolve();
    return upload.then(function () {
      saveJson(PENDING_STORAGE_KEY, loadJson(PENDING_STORAGE_KEY, []).filter(function (id) { return !idSet[id]; }));
    });
  }

  function syncNow() {
    var user = currentUser();
    if (!user) return Promise.resolve();
    if (syncRunning) { syncQueued = true; return syncRunning; }
    var changed = false;
    setSyncStatus("syncing");
    syncRunning = pushPending(user)
      .then(function () { return CloudApi.getUserData(user); })
      .then(function (remote) {
        if (currentUser() !== user) return; // signed out meanwhile
        var remoteTs = Number(remote.updated_at) || 0;
        var remoteAttempts = remote.attempts || [];

        if (localStorage.getItem(LINKED_STORAGE_KEY) !== user) {
          var remoteIds = {};
          remoteAttempts.forEach(function (r) { remoteIds[r.id] = true; });
          var merged = mergeStates(localSyncedState(), remote.state);
          applySyncedState(merged);
          mergeRemoteAttempts(remoteAttempts, merged.cleared);
          saveJson(PENDING_STORAGE_KEY, loadHistory()
            .filter(function (r) { return !remoteIds[r.id]; })
            .map(function (r) { return r.id; }));
          localStorage.setItem(LINKED_STORAGE_KEY, user);
          var ts = Math.max(Date.now(), remoteTs + 1);
          setStateTs(ts);
          changed = true;
          return pushPending(user).then(function () {
            return CloudApi.putState(user, localSyncedState(), ts);
          });
        }

        var remoteNewer = remoteTs > stateTs();
        var cleared = remoteNewer && remote.state ? remote.state.cleared || {} : loadJson(CLEARED_STORAGE_KEY, {});
        if (mergeRemoteAttempts(remoteAttempts, cleared)) changed = true;
        var localTs = stateTs();
        if (remoteTs > localTs) {
          if (state.screen === "quiz") return; // never swap data under a running quiz
          applySyncedState(remote.state);
          setStateTs(remoteTs);
          changed = true;
        } else if (localTs > remoteTs) {
          return CloudApi.putState(user, localSyncedState(), localTs).then(function (res) {
            var storedTs = Number(res && res.updated_at) || 0;
            if (storedTs > localTs && state.screen !== "quiz") { // another device saved something newer
              applySyncedState(res.state);
              setStateTs(storedTs);
              changed = true;
            }
          });
        }
      })
      .then(function () {
        setSyncStatus("ok");
        if (changed && state.screen !== "quiz") render();
      }, function (err) {
        setSyncStatus(navigator.onLine === false ? "offline" : "error", err && err.message);
      })
      .then(function () {
        syncRunning = null;
        if (syncQueued) { syncQueued = false; syncNow(); }
      });
    return syncRunning;
  }

  function setSyncStatus(kind, message) {
    syncStatus = { kind: kind, at: kind === "ok" ? Date.now() : syncStatus.at, message: message || "" };
    var node = document.getElementById("sync-status");
    if (node) {
      node.textContent = syncStatusText();
      node.className = "sync-status " + kind;
    }
  }

  function syncStatusText() {
    if (syncStatus.kind === "syncing") return "Syncing…";
    if (syncStatus.kind === "offline") return "Offline · will sync later";
    if (syncStatus.kind === "error") return "Sync failed" + (syncStatus.message ? ": " + syncStatus.message : "");
    if (syncStatus.kind === "ok") return "Synced " + formatDate(syncStatus.at);
    return "";
  }

  function signIn(name) {
    var user = normalizeUsername(name);
    if (!validUsername(user)) {
      alert("Username must be 3-32 characters: letters, numbers, dot, dash or underscore.");
      return;
    }
    try { localStorage.setItem(USER_STORAGE_KEY, user); } catch (e) { /* ignore */ }
    render();
    syncNow();
  }

  function signOut() {
    if (!currentUser()) return;
    syncNow().then(function () {
      var unsynced = syncStatus.kind !== "ok" || loadJson(PENDING_STORAGE_KEY, []).length > 0;
      if (unsynced && !confirm("Could not sync the latest changes. Sign out anyway? They will be lost from this browser.")) return;
      // The data lives in the cloud now: clear this browser so another username starts clean.
      [HISTORY_STORAGE_KEY, WRONG_STORAGE_KEY, TOPIC_STATS_STORAGE_KEY, INPROGRESS_STORAGE_KEY,
        CLEARED_STORAGE_KEY, PENDING_STORAGE_KEY, STATE_TS_STORAGE_KEY, LINKED_STORAGE_KEY, USER_STORAGE_KEY]
        .forEach(function (k) { try { localStorage.removeItem(k); } catch (e) { /* ignore */ } });
      syncStatus = { kind: "idle", at: null, message: "" };
      state.screen = "home";
      render();
    });
  }

  function renderAccountBar() {
    if (!cloudEnabled()) return null;
    var user = currentUser();
    if (!user) {
      var input = el("input", {
        type: "text",
        placeholder: "username",
        maxlength: "32",
        autocomplete: "username",
        autocapitalize: "off",
        spellcheck: "false",
        onkeydown: function (e) { if (e.key === "Enter") signIn(input.value); },
      });
      return el("div", { class: "account-bar" }, [
        el("span", { class: "account-hint" }, ["Sign in to save your history to the cloud:"]),
        input,
        el("button", { class: "secondary", onclick: function () { signIn(input.value); } }, ["Sign in"]),
      ]);
    }
    return el("div", { class: "account-bar" }, [
      el("span", { class: "account-user" }, ["👤 " + user]),
      el("span", { class: "sync-status " + syncStatus.kind, id: "sync-status" }, [syncStatusText()]),
      el("button", { class: "ghost", onclick: function () { syncNow(); } }, ["Sync now"]),
      el("button", { class: "ghost", onclick: signOut }, ["Sign out"]),
    ]);
  }

  function formatTime(ms) {
    var totalSec = Math.max(0, Math.floor(ms / 1000));
    var h = Math.floor(totalSec / 3600);
    var m = Math.floor((totalSec % 3600) / 60);
    var s = totalSec % 60;
    function pad(n) { return n < 10 ? "0" + n : "" + n; }
    return h > 0 ? (h + ":" + pad(m) + ":" + pad(s)) : (pad(m) + ":" + pad(s));
  }

  function startTimer(initialElapsedMs) {
    stopTimer();
    state.startTime = Date.now() - (initialElapsedMs || 0);
    state.finishedMs = null;
    timerInterval = setInterval(function () {
      var elText = document.getElementById("quiz-timer");
      if (elText) elText.textContent = formatTime(Date.now() - state.startTime);
    }, 1000);
  }

  function stopTimer() {
    if (timerInterval) { clearInterval(timerInterval); timerInterval = null; }
  }

  function currentElapsedMs() {
    if (state.finishedMs !== null) return state.finishedMs;
    if (state.startTime) return Date.now() - state.startTime;
    return 0;
  }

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

  // Minimal markdown-ish renderer: **bold**, bullet lines starting with * / -, line breaks
  function renderMd(text) {
    if (!text) return "";
    var lines = text.split("\n");
    var html = "";
    var inList = false;
    lines.forEach(function (line) {
      var trimmed = line.trim();
      var isBullet = /^[*\-]\s+/.test(trimmed);
      var isViDivider = /^\*\*Giải thích \(Tiếng Việt\):?\*\*$/.test(trimmed);
      if (isBullet) {
        if (!inList) { html += "<ul>"; inList = true; }
        html += "<li>" + inlineMd(trimmed.replace(/^[*\-]\s+/, "")) + "</li>";
      } else {
        if (inList) { html += "</ul>"; inList = false; }
        if (isViDivider) {
          html += '<div class="lang-divider">🇻🇳 Tiếng Việt</div>';
        } else if (trimmed !== "") {
          html += "<p>" + inlineMd(trimmed) + "</p>";
        }
        // blank lines are skipped: paragraph spacing comes from CSS margin on <p>, not an extra <br>
      }
    });
    if (inList) html += "</ul>";
    return html;
  }

  function inlineMd(s) {
    var escaped = s
      .replace(/&/g, "&amp;")
      .replace(/</g, "&lt;")
      .replace(/>/g, "&gt;");
    escaped = escaped.replace(/\*\*(.+?)\*\*/g, "<strong>$1</strong>");
    escaped = escaped.replace(/`([^`]+)`/g, "<code>$1</code>");
    // [text](https://url) -> link opening in a new tab (only http/https URLs)
    escaped = escaped.replace(/\[([^\]]+)\]\((https?:\/\/[^)\s"]+)\)/g,
      '<a href="$2" target="_blank" rel="noopener noreferrer">$1</a>');
    return escaped;
  }

  function shuffle(arr) {
    var a = arr.slice();
    for (var i = a.length - 1; i > 0; i--) {
      var j = Math.floor(Math.random() * (i + 1));
      var tmp = a[i]; a[i] = a[j]; a[j] = tmp;
    }
    return a;
  }

  function render() {
    // Auto-save on every change while a quiz is running, so closing the tab never loses progress.
    if (state.screen === "quiz") saveInProgress();
    root.innerHTML = "";
    root.appendChild(
      el("header", { class: "top" }, [
        el("h1", {}, [(EXAMS[currentExam].title || currentExam) + " · Local Exam Prep"]),
        el("div", { class: "sub" }, [
          state.screen === "home" ? "Choose a question set to begin" : ""
        ]),
        state.screen !== "quiz" ? renderAccountBar() : null,
      ])
    );
    if (state.screen === "home") renderHome();
    else if (state.screen === "quiz") renderQuiz();
    else if (state.screen === "results") renderResults();
  }

  function deckKeys() {
    return Object.keys(DECKS);
  }

  function renderHistoryCard() {
    var decksWithHistory = deckKeys().filter(function (key) { return historyForDeck(key).length > 0; });
    if (decksWithHistory.length === 0) return null;

    var card = el("div", { class: "card" });
    card.appendChild(el("h2", { class: "section-title" }, ["Study History"]));

    decksWithHistory.forEach(function (key) {
      var deck = DECKS[key];
      var records = historyForDeck(key); // oldest -> newest
      var best = Math.max.apply(null, records.map(function (r) { return r.pct; }));
      var latest = records[records.length - 1];
      var recent = records.slice(-20);

      var row = el("div", { class: "history-row" });
      row.appendChild(
        el("div", { class: "history-head" }, [
          el("div", { class: "name" }, [deck.label]),
          el(
            "button",
            {
              class: "ghost",
              onclick: function () {
                clearHistoryForDeck(key);
                clearTopicStatsForDeck(key);
                render();
              },
            },
            ["Clear history"]
          ),
        ])
      );
      row.appendChild(
        el("div", { class: "count" }, [
          records.length + " attempts · Best " + best + "% · Latest " + latest.pct + "% (" +
            latest.correct + "/" + latest.total + ")",
        ])
      );

      var sparkline = el("div", { class: "sparkline" });
      recent.forEach(function (r) {
        var barClass = r.pct >= 80 ? "good" : r.pct >= 60 ? "warn" : "bad";
        sparkline.appendChild(
          el("div", {
            class: "spark-bar " + barClass,
            style: "height:" + Math.max(6, r.pct) + "%",
            title: formatDate(r.finishedAt) + " · " + r.pct + "% (" + r.correct + "/" + r.total + ")",
          })
        );
      });
      row.appendChild(sparkline);

      var topicChart = renderTopicDistribution(key);
      if (topicChart) row.appendChild(topicChart);

      card.appendChild(row);
    });

    return card;
  }

  function renderTopicDistribution(deckKey) {
    var blueprint = EXAM_META.blueprint || [];
    var stats = topicStatsForDeck(deckKey);
    var anyData = blueprint.some(function (s) { return stats[s.key] && stats[s.key].total > 0; });
    if (!anyData) return null;

    var wrap = el("div", { class: "topic-dist" });
    wrap.appendChild(el("div", { class: "topic-dist-title" }, ["Score distribution by topic (cumulative across all attempts)"]));
    var chart = el("div", { class: "chart" });

    blueprint.forEach(function (s) {
      var st = stats[s.key];
      var hasData = st && st.total > 0;
      var pct = hasData ? Math.round((st.correct / st.total) * 100) : 0;
      var barClass = !hasData ? "empty" : pct >= 80 ? "good" : pct >= 60 ? "warn" : "bad";
      chart.appendChild(
        el("div", { class: "chart-row" }, [
          el("div", { class: "chart-label" }, [
            s.label,
            el("span", { class: "chart-weight" }, [s.weight + "% of exam"]),
          ]),
          el("div", { class: "chart-bar-track" }, [
            el("div", { class: "chart-bar " + barClass, style: "width:" + (hasData ? pct : 0) + "%" }),
          ]),
          el("div", { class: "chart-value" }, [
            hasData ? (pct + "% (" + st.correct + "/" + st.total + ")") : "No data yet",
          ]),
        ])
      );
    });

    wrap.appendChild(chart);
    return wrap;
  }

  function renderExamSwitcher() {
    var keys = Object.keys(EXAMS);
    if (keys.length < 2) return null;
    var card = el("div", { class: "card" });
    card.appendChild(el("h2", { class: "section-title" }, ["Exam"]));
    var tabs = el("div", { class: "exam-tabs" });
    keys.forEach(function (key) {
      var exam = EXAMS[key];
      var count = Object.keys(exam.decks || {}).length;
      tabs.appendChild(
        el(
          "button",
          {
            class: "exam-tab" + (key === currentExam ? " active" : ""),
            onclick: function () {
              if (key === currentExam) return;
              setExam(key);
              state.selectedDeck = null;
              render();
            },
          },
          [exam.label || key, el("span", { class: "exam-tab-sub" }, [count + " sets"])]
        )
      );
    });
    card.appendChild(tabs);
    return card;
  }

  function savedProgressDeck(snap) {
    if (!snap) return null;
    var exam = EXAMS[snap.examKey || currentExam];
    return exam && exam.decks ? exam.decks[snap.deckKey] || null : null;
  }

  function renderHome() {
    var switcher = renderExamSwitcher();
    if (switcher) root.appendChild(switcher);

    var savedProgress = loadInProgress();
    if (savedProgress && savedProgressDeck(savedProgress)) {
      var savedDeck = savedProgressDeck(savedProgress);
      var savedExam = EXAMS[savedProgress.examKey || currentExam];
      var savedTotal = savedProgress.questions ? savedProgress.questions.length : 0;
      var resumeCard = el("div", { class: "card resume-card" }, [
        el("h2", { class: "section-title" }, ["Quiz In Progress"]),
        el("div", { class: "name" }, [
          (savedExam && savedExam.label ? savedExam.label + " · " : "") +
            savedDeck.label + (savedProgress.isWrongReview ? " · Wrong-Answer Review" : ""),
        ]),
        el("div", { class: "count" }, [
          "Question " + ((savedProgress.current || 0) + 1) + " / " + savedTotal +
            " · " + (savedProgress.mode === "exam" ? "Exam" : "Practice") +
            " · Time spent " + formatTime(savedProgress.elapsedMs || 0),
        ]),
        el("div", { class: "row" }, [
          el("button", { class: "primary", style: "width:auto;margin-top:0;", onclick: resumeInProgress }, ["Resume quiz"]),
          el("button", { class: "secondary", onclick: function () { clearInProgress(); render(); } }, ["Discard this attempt"]),
        ]),
      ]);
      root.appendChild(resumeCard);
    }

    var card = el("div", { class: "card" });
    card.appendChild(el("h2", { class: "section-title" }, ["Question Sets"]));

    var list = el("div", { class: "deck-list" });
    deckKeys().forEach(function (key) {
      var deck = DECKS[key];
      var opt = el(
        "label",
        {
          class: "deck-option" + (state.selectedDeck === key ? " selected" : ""),
        },
        [
          el("input", {
            type: "radio",
            name: "deck",
            checked: state.selectedDeck === key ? "checked" : null,
            onclick: function () {
              state.selectedDeck = key;
              // each set is a full exam, so default to all of its questions (still editable in Settings)
              state.numQuestions = deck.questions.length;
              render();
            },
          }),
          el("div", { class: "meta" }, [
            el("div", { class: "name" }, [deck.label]),
            el("div", { class: "count" }, [
              deck.questions.length + " questions" +
                (wrongCountForDeck(key) > 0 ? " · " + wrongCountForDeck(key) + " to review" : ""),
            ]),
          ]),
        ]
      );
      list.appendChild(opt);
    });
    card.appendChild(list);
    root.appendChild(card);

    var wrongDecks = deckKeys().filter(function (key) { return wrongCountForDeck(key) > 0; });
    if (wrongDecks.length > 0) {
      var wrongCard = el("div", { class: "card" });
      wrongCard.appendChild(el("h2", { class: "section-title" }, ["Wrong-Answer Review"]));
      var wrongList = el("div", { class: "deck-list" });
      wrongDecks.forEach(function (key) {
        var deck = DECKS[key];
        var count = wrongCountForDeck(key);
        wrongList.appendChild(
          el("div", { class: "deck-option wrong-bank-row" }, [
            el("div", { class: "meta" }, [
              el("div", { class: "name" }, [deck.label]),
              el("div", { class: "count" }, [count + " to review"]),
            ]),
            el(
              "button",
              {
                class: "secondary",
                onclick: function () { startWrongReview(key); },
              },
              ["Review now"]
            ),
            el(
              "button",
              {
                class: "ghost",
                onclick: function () { clearWrongForDeck(key); render(); },
              },
              ["Clear"]
            ),
          ])
        );
      });
      wrongCard.appendChild(wrongList);
      root.appendChild(wrongCard);
    }

    var settingsCard = el("div", { class: "card" });
    settingsCard.appendChild(el("h2", { class: "section-title" }, ["Settings"]));

    var maxQ = state.selectedDeck ? DECKS[state.selectedDeck].questions.length : 999;

    var row = el("div", { class: "row" }, [
      el("div", { class: "field" }, [
        el("label", {}, ["Number of questions"]),
        el("input", {
          type: "number",
          min: "1",
          max: String(maxQ),
          value: String(state.numQuestions),
          oninput: function (e) {
            var v = parseInt(e.target.value, 10);
            if (!isNaN(v)) state.numQuestions = v;
          },
        }),
      ]),
      el("label", { class: "toggle" }, [
        el("input", {
          type: "checkbox",
          checked: state.shuffleQuestions ? "checked" : null,
          onchange: function (e) { state.shuffleQuestions = e.target.checked; },
        }),
        "Shuffle question order",
      ]),
      el("label", { class: "toggle" }, [
        el("input", {
          type: "checkbox",
          checked: state.shuffleOptions ? "checked" : null,
          onchange: function (e) { state.shuffleOptions = e.target.checked; },
        }),
        "Shuffle answer order",
      ]),
      el("label", { class: "toggle" }, [
        el("input", {
          type: "checkbox",
          checked: state.hideExplanation ? "checked" : null,
          onchange: function (e) { state.hideExplanation = e.target.checked; },
        }),
        "Hide explanation (Practice mode)",
      ]),
    ]);
    settingsCard.appendChild(row);

    var modeRow = el("div", { class: "mode-options" });
    [
      { key: "practice", title: "Practice", desc: "See the answer & explanation right after each question" },
      { key: "exam", title: "Exam", desc: "See results only after submitting" },
    ].forEach(function (m) {
      modeRow.appendChild(
        el(
          "div",
          {
            class: "mode-btn" + (state.mode === m.key ? " active" : ""),
            onclick: function () { state.mode = m.key; render(); },
          },
          [m.title, el("span", { class: "desc" }, [m.desc])]
        )
      );
    });
    settingsCard.appendChild(modeRow);

    var startBtn = el(
      "button",
      {
        class: "primary",
        disabled: state.selectedDeck ? null : "disabled",
        onclick: startQuiz,
      },
      ["Start quiz"]
    );
    settingsCard.appendChild(startBtn);

    root.appendChild(settingsCard);

    var info = EXAM_META.examInfo || {};
    if (info.totalQuestions) {
      root.appendChild(
        el("footer", { class: "hint" }, [
          "Real exam: " + info.totalQuestions + " multiple-choice questions" +
            (info.unscoredQuestions ? " (plus up to " + info.unscoredQuestions + " unscored questions)" : "") +
            ", " + info.durationMinutes + " minutes, minimum passing score " + info.passingScorePct + "%.",
        ])
      );
    }

    var historyCard = renderHistoryCard();
    if (historyCard) root.appendChild(historyCard);
  }

  function startQuiz() {
    if (!state.selectedDeck) return;
    var deck = DECKS[state.selectedDeck];
    var pool = deck.questions.slice();
    if (state.shuffleQuestions) pool = shuffle(pool);
    var n = Math.max(1, Math.min(state.numQuestions || pool.length, pool.length));
    pool = pool.slice(0, n);
    state.isWrongReview = false;
    buildQuizFromPool(pool);
  }

  function startWrongReview(deckKey) {
    var deck = DECKS[deckKey];
    if (!deck) return;
    var ids = wrongIdsForDeck(deckKey);
    if (ids.length === 0) return;
    var idSet = {};
    ids.forEach(function (id) { idSet[id] = true; });
    var pool = deck.questions.filter(function (q) { return idSet[q.id]; });
    if (state.shuffleQuestions) pool = shuffle(pool);
    state.selectedDeck = deckKey;
    state.isWrongReview = true;
    buildQuizFromPool(pool);
  }

  function quizQuestion(q, options) {
    return {
      id: q.id,
      section: q.section,
      examSection: q.examSection,
      question: q.question,
      explanation: q.explanation,
      answer: q.answer,
      answerText: q.answerText,
      options: options,
    };
  }

  function buildQuizFromPool(pool) {
    state.questions = pool.map(function (q) {
      return quizQuestion(q, state.shuffleOptions ? shuffle(q.options) : q.options.slice());
    });
    state.current = 0;
    state.answers = {};
    state.locked = {};
    state.screen = "quiz";
    startTimer();
    render();
  }

  function renderQuiz() {
    var idx = state.current;
    var total = state.questions.length;
    var q = state.questions[idx];

    var card = el("div", { class: "card" });

    var progressWrap = el("div", { class: "progress-wrap" }, [
      el("button", { class: "exit-btn", title: "Exit and save progress", onclick: exitAndSaveQuiz }, ["✕ Exit"]),
      el("div", { class: "progress-bar" }, [
        el("div", { style: "width:" + Math.round(((idx) / total) * 100) + "%" }),
      ]),
      el("div", { class: "progress-text" }, [(idx + 1) + " / " + total]),
      el("div", { class: "timer", id: "quiz-timer" }, [formatTime(currentElapsedMs())]),
    ]);
    card.appendChild(progressWrap);

    if (state.isWrongReview) {
      card.appendChild(el("span", { class: "tag warn" }, ["🔁 Wrong-Answer Review"]));
    }
    if (q.section) {
      card.appendChild(el("span", { class: "tag" }, [q.section]));
    }

    card.appendChild(el("div", { class: "question-text", html: renderMd(q.question) }));

    var isLocked = !!state.locked[idx];
    var selected = state.answers[idx];

    var optionsWrap = el("div", { class: "options" });
    q.options.forEach(function (opt) {
      var cls = "option";
      if (selected === opt.letter) cls += " selected";
      if (state.mode === "practice" && isLocked) {
        cls += " disabled";
        if (opt.letter === q.answer) cls += " correct";
        else if (opt.letter === selected) cls += " incorrect";
      }
      optionsWrap.appendChild(
        el(
          "div",
          {
            class: cls,
            onclick: function () { selectOption(idx, opt.letter); },
          },
          [
            el("div", { class: "letter" }, [opt.letter]),
            el("div", { html: inlineMd(opt.text) }),
          ]
        )
      );
    });
    card.appendChild(optionsWrap);

    if (state.mode === "practice" && isLocked) {
      var isCorrect = selected === q.answer;
      var explanationChildren = [
        el("span", { class: "label" }, [
          isCorrect ? "✔ Correct" : "✘ Incorrect — the correct answer is " + q.answer + ". " + q.answerText,
        ]),
      ];
      if (!state.hideExplanation) {
        explanationChildren.push(el("div", { html: renderMd(q.explanation) }));
      }
      card.appendChild(el("div", { class: "explanation" }, explanationChildren));
    }

    root.appendChild(card);

    var nav = el("div", { class: "nav-row" }, [
      el(
        "button",
        {
          class: "secondary",
          disabled: idx === 0 ? "disabled" : null,
          onclick: goPrev,
        },
        ["← Previous"]
      ),
      el("div", { class: "spacer" }),
      nextButton(idx, total, q),
    ]);
    root.appendChild(nav);
  }

  function canGoNext(idx) {
    if (state.mode === "practice" && !state.locked[idx]) return false;
    return true;
  }

  function goPrev() {
    if (state.current === 0) return;
    state.current -= 1;
    render();
  }

  function goNext() {
    var idx = state.current;
    var total = state.questions.length;
    if (!canGoNext(idx)) return;
    if (idx === total - 1) finishQuiz();
    else { state.current += 1; render(); }
  }

  function nextButton(idx, total, q) {
    var isLast = idx === total - 1;
    var label = isLast ? "Submit" : "Next →";
    var disabled = !canGoNext(idx);
    return el(
      "button",
      {
        class: "primary",
        style: "width:auto;margin-top:0;padding:12px 22px;",
        disabled: disabled ? "disabled" : null,
        onclick: goNext,
      },
      [label]
    );
  }

  function selectOption(idx, letter) {
    if (state.mode === "practice" && state.locked[idx]) return;
    state.answers[idx] = letter;
    if (state.mode === "practice") state.locked[idx] = true;
    render();
  }

  function finishQuiz() {
    state.finishedMs = currentElapsedMs();
    stopTimer();
    recordQuizResults();
    recordHistory();
    recordTopicStats();
    clearInProgress();
    state.screen = "results";
    render();
  }

  function goHome() {
    stopTimer();
    state.screen = "home";
    render();
  }

  function renderSectionChart() {
    var blueprint = EXAM_META.blueprint || [];
    var stats = {}; // key -> {correct, total, label, weight}
    var unclassified = { correct: 0, total: 0 };

    blueprint.forEach(function (s) {
      stats[s.key] = { correct: 0, total: 0, label: s.label, weight: s.weight };
    });

    state.questions.forEach(function (q, idx) {
      var isCorrect = state.answers[idx] === q.answer;
      var bucket = q.examSection && stats[q.examSection] ? stats[q.examSection] : unclassified;
      bucket.total++;
      if (isCorrect) bucket.correct++;
    });

    var card = el("div", { class: "card" });
    card.appendChild(el("h2", { class: "section-title" }, ["Results by Exam Section (Exam Outline)"]));

    var weightedSum = 0;
    var weightCovered = 0;
    var chart = el("div", { class: "chart" });

    blueprint.forEach(function (s) {
      var st = stats[s.key];
      var hasData = st.total > 0;
      var pct = hasData ? Math.round((st.correct / st.total) * 100) : 0;
      if (hasData) {
        weightedSum += (st.correct / st.total) * s.weight;
        weightCovered += s.weight;
      }
      var barClass = !hasData ? "empty" : pct >= 80 ? "good" : pct >= 60 ? "warn" : "bad";
      chart.appendChild(
        el("div", { class: "chart-row" }, [
          el("div", { class: "chart-label" }, [
            s.label,
            el("span", { class: "chart-weight" }, [s.weight + "% of exam"]),
          ]),
          el("div", { class: "chart-bar-track" }, [
            el("div", { class: "chart-bar " + barClass, style: "width:" + (hasData ? pct : 0) + "%" }),
          ]),
          el("div", { class: "chart-value" }, [
            hasData ? (pct + "% (" + st.correct + "/" + st.total + ")") : "No questions",
          ]),
        ])
      );
    });

    if (unclassified.total > 0) {
      var uPct = Math.round((unclassified.correct / unclassified.total) * 100);
      var uClass = uPct >= 80 ? "good" : uPct >= 60 ? "warn" : "bad";
      chart.appendChild(
        el("div", { class: "chart-row" }, [
          el("div", { class: "chart-label" }, ["Unclassified"]),
          el("div", { class: "chart-bar-track" }, [
            el("div", { class: "chart-bar " + uClass, style: "width:" + uPct + "%" }),
          ]),
          el("div", { class: "chart-value" }, [
            uPct + "% (" + unclassified.correct + "/" + unclassified.total + ")",
          ]),
        ])
      );
    }

    card.appendChild(chart);

    if (weightCovered > 0) {
      var weighted = Math.round((weightedSum / weightCovered) * 100);
      var passScore = EXAM_META.examInfo && EXAM_META.examInfo.passingScorePct;
      var note = el("div", { class: "weighted-score" }, [
        "Weighted score estimate (based on real exam weighting): ",
        el("strong", {}, [weighted + "%"]),
        passScore ? " (real exam requires at least " + passScore + "%)" : "",
      ]);
      card.appendChild(note);
      card.appendChild(
        el("div", { class: "chart-hint" }, [
          "Only calculated from sections that had questions in this attempt, weighted by each section's real exam percentage.",
        ])
      );
    }

    return card;
  }

  function renderResults() {
    var total = state.questions.length;
    var correct = 0;
    state.questions.forEach(function (q, idx) {
      if (state.answers[idx] === q.answer) correct++;
    });
    var pct = Math.round((correct / total) * 100);
    var scoreClass = pct >= 80 ? "good" : pct >= 60 ? "warn" : "bad";

    var hero = el("div", { class: "card score-hero" }, [
      el("div", { class: "score-num " + scoreClass }, [pct + "%"]),
      el("div", { class: "score-sub" }, [correct + " / " + total + " correct"]),
      el("div", { class: "score-sub" }, ["Time spent: " + formatTime(currentElapsedMs())]),
    ]);
    root.appendChild(hero);

    var actions = el("div", { class: "row" }, [
      el("button", { class: "secondary", onclick: goHome }, ["← Choose another set"]),
      el("button", { class: "secondary", onclick: function () { startQuiz(); } }, ["Retake this set"]),
      el(
        "button",
        {
          class: "secondary",
          onclick: retryWrongOnly,
        },
        ["Retry wrong answers"]
      ),
    ]);
    root.appendChild(actions);

    root.appendChild(renderSectionChart());

    var reviewCard = el("div", { class: "card" });
    reviewCard.appendChild(el("h2", { class: "section-title" }, ["Detailed Review (Grouped by Topic)"]));

    var blueprint = EXAM_META.blueprint || [];
    var groups = []; // { label, weight, entries: [{q, idx}] }
    var groupByKey = {};
    blueprint.forEach(function (s) {
      var g = { label: s.label, weight: s.weight, entries: [] };
      groupByKey[s.key] = g;
      groups.push(g);
    });
    var unclassifiedGroup = { label: "Unclassified", weight: null, entries: [] };

    state.questions.forEach(function (q, idx) {
      var g = (q.examSection && groupByKey[q.examSection]) || unclassifiedGroup;
      g.entries.push({ q: q, idx: idx });
    });
    if (unclassifiedGroup.entries.length > 0) groups.push(unclassifiedGroup);

    groups.forEach(function (group) {
      if (group.entries.length === 0) return;
      var groupCorrect = group.entries.filter(function (e) { return state.answers[e.idx] === e.q.answer; }).length;
      reviewCard.appendChild(
        el("div", { class: "review-group-head" }, [
          group.label + (group.weight ? " (" + group.weight + "% of exam)" : ""),
          el("span", { class: "review-group-score" }, [groupCorrect + " / " + group.entries.length + " correct"]),
        ])
      );

      group.entries.forEach(function (entry) {
        var q = entry.q;
        var idx = entry.idx;
        var ans = state.answers[idx];
        var isCorrect = ans === q.answer;
        var item = el("div", { class: "review-item" });
        item.appendChild(
          el("div", { class: "qhead" }, [
            el("span", { class: "badge " + (isCorrect ? "good" : "bad") }, [
              isCorrect ? "Correct" : "Incorrect",
            ]),
            "Question " + (idx + 1),
          ])
        );
        item.appendChild(el("div", { class: "question-text", html: renderMd(q.question) }));
        if (!isCorrect) {
          item.appendChild(
            el("div", { class: "your-ans" }, [
              "Your answer: " + (ans ? ans : "(blank)"),
            ])
          );
        }
        item.appendChild(
          el("div", { class: "correct-ans" }, [
            "Correct answer: " + q.answer + ". " + q.answerText,
          ])
        );
        item.appendChild(el("div", { class: "explanation", html: renderMd(q.explanation) }));
        reviewCard.appendChild(item);
      });
    });

    root.appendChild(reviewCard);
  }

  function retryWrongOnly() {
    var wrong = state.questions.filter(function (q, idx) {
      return state.answers[idx] !== q.answer;
    });
    if (wrong.length === 0) { goHome(); return; }
    state.questions = wrong;
    state.current = 0;
    state.answers = {};
    state.locked = {};
    state.screen = "quiz";
    startTimer();
    render();
  }

  document.addEventListener("keydown", function (e) {
    if (state.screen !== "quiz") return;
    var tag = e.target && e.target.tagName;
    if (tag === "INPUT" || tag === "TEXTAREA") return;
    if (e.key === "ArrowRight") {
      e.preventDefault();
      goNext();
    } else if (e.key === "ArrowLeft") {
      e.preventDefault();
      goPrev();
    } else if (e.key >= "1" && e.key <= "4") {
      var idx = state.current;
      var q = state.questions[idx];
      var opt = q && q.options[Number(e.key) - 1];
      if (opt) {
        e.preventDefault();
        selectOption(idx, opt.letter);
      }
    }
  });

  // Keep the elapsed time current when the tab is hidden or closed.
  function saveIfInQuiz() { if (state.screen === "quiz") saveInProgress(); }
  window.addEventListener("pagehide", saveIfInQuiz);
  document.addEventListener("visibilitychange", function () {
    if (document.visibilityState === "hidden") saveIfInQuiz();
    else scheduleSync(0); // back to the tab: pick up what other devices did
  });
  window.addEventListener("online", function () { scheduleSync(0); });

  render();
  if (currentUser()) syncNow();
})();
