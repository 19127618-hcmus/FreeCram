(function () {
  "use strict";

  var el = window.UI.el, icon = window.UI.icon;

  // ---- Exams: data.js defines window.EXAMS = { examKey: { title, label, decks, meta } } ----
  var EXAMS = window.EXAMS || {
    "default": { title: "Exam Prep", label: "Exam Prep", decks: window.DECKS || {}, meta: window.EXAM_META },
  };
  var EXAM_STORAGE_KEY = "mcquiz_exam_v1";
  var currentExam = null;
  var DECKS = {};
  var EXAM_META = { blueprint: [], examInfo: {} };

  // ---- Speed mode: every question of an exam, without repeats, cut into sets of QUICK_SIZE ----
  // The speed sets are normal decks with their own keys (q15_...), so their history, wrong answers
  // and stats never mix with the full sets. Which of the two kinds is shown depends on setMode.
  var SET_MODE_STORAGE_KEY = "mcquiz_setmode_v1";
  var QUICK_SIZE = 15;
  var QUICK_PREFIX = "q" + QUICK_SIZE + "_"; // the size is in the key: other sizes hold other questions
  var QUICK_NAME = "Speed " + QUICK_SIZE;
  // Same question as another one, only worded differently ("examKey:deckKey:questionId").
  var QUICK_SKIP = { "agentforce:exam1:23": true }; // = freecram3 #52
  var setMode = "full"; // full | quick
  try { if (localStorage.getItem(SET_MODE_STORAGE_KEY) === "quick") setMode = "quick"; } catch (e) { /* ignore */ }

  var NEW_TITLE = "This question is not in any other set";

  function isQuickKey(deckKey) { return String(deckKey).indexOf(QUICK_PREFIX) === 0; }
  // Speed sets of a size no longer in use (the first version had 10 questions) belong to neither mode.
  function isRetiredKey(deckKey) { return /^q\d+_/.test(deckKey) && !isQuickKey(deckKey); }
  function inSetMode(deckKey) { return !isRetiredKey(deckKey) && isQuickKey(deckKey) === (setMode === "quick"); }

  // "Đề 1 - Agentforce Specialist (60 câu)" -> "Đề 1"
  function shortDeckLabel(label) {
    return String(label).replace(/\s*\([^)]*\)\s*$/, "").replace(/\s+-\s+.*$/, "");
  }

  // Question ids are only unique inside their own deck, and a mixed set draws from several decks.
  function quickId(deckKey, qid) {
    var h = 5381, str = deckKey + ":" + qid;
    for (var i = 0; i < str.length; i++) h = ((h * 33) ^ str.charCodeAt(i)) >>> 0;
    return h;
  }

  // ["Set 1", "Set 2", "Other"] -> "Set 1, 2 + Other"
  function joinSources(names) {
    var groups = [];
    names.forEach(function (name) {
      var m = /^(.*\S)\s+(\d+)$/.exec(name), last = groups[groups.length - 1];
      if (m && last && last.base === m[1]) last.text += ", " + m[2];
      else groups.push({ base: m ? m[1] : null, text: name });
    });
    return groups.map(function (g) { return g.text; }).join(" + ");
  }

  function buildQuickDecks(examKey, decks) {
    function isFree(key) { return /^freecram/.test(key); }
    // Left out: it repeats other decks, and adding it would reshuffle the mixed sets people have done.
    var keys = Object.keys(decks).filter(function (k) { return k !== "anh_le"; });
    var ordered = keys.filter(isFree).concat(keys.filter(function (k) { return !isFree(k); }));
    var seen = {}, free = [], other = [], leftovers = [], out = {};

    ordered.forEach(function (key) {
      var source = shortDeckLabel(decks[key].label);
      var fresh = [];
      decks[key].questions.forEach(function (q, i) {
        var text = String(q.question).toLowerCase().replace(/[^\p{L}\p{N}]+/gu, " ").trim();
        if (seen[text]) return;
        seen[text] = true;
        if (QUICK_SKIP[examKey + ":" + key + ":" + q.id]) return;
        var copy = Object.assign({}, q);
        copy.id = quickId(key, q.id);
        copy.source = source + " · Q" + (i + 1);
        copy.origin = { deck: key, id: q.id };
        fresh.push({ q: copy, source: source, free: isFree(key) });
      });
      var parts = Math.floor(fresh.length / QUICK_SIZE);
      for (var p = 0; p < parts; p++) {
        (isFree(key) ? free : other).push({
          key: QUICK_PREFIX + key + "_" + (p + 1),
          from: source + " (part " + (p + 1) + "/" + parts + ")",
          items: fresh.slice(p * QUICK_SIZE, (p + 1) * QUICK_SIZE),
        });
      }
      leftovers = leftovers.concat(fresh.slice(parts * QUICK_SIZE));
    });

    // What is left of each deck goes into mixed sets; a tiny last one joins the set before it.
    var chunks = [];
    for (var i = 0; i < leftovers.length; i += QUICK_SIZE) chunks.push(leftovers.slice(i, i + QUICK_SIZE));
    if (chunks.length > 1 && chunks[chunks.length - 1].length < QUICK_SIZE / 2) {
      var tail = chunks.pop();
      chunks.push(chunks.pop().concat(tail));
    }
    chunks.forEach(function (items, n) {
      var names = [];
      items.forEach(function (it) { if (names.indexOf(it.source) < 0) names.push(it.source); });
      (items[0].free ? free : other).push({
        key: QUICK_PREFIX + "mix_" + (n + 1), from: "Mix: " + joinSources(names), items: items,
      });
    });

    free.concat(other).forEach(function (set, n) {
      out[set.key] = {
        label: "Speed " + (n + 1) + " · " + set.from,
        questions: set.items.map(function (it) { return it.q; }),
      };
    });
    return out;
  }

  Object.keys(EXAMS).forEach(function (examKey) {
    var exam = EXAMS[examKey];
    // meta.newQuestions: { deckKey: [ids of the questions no other deck has] }
    var added = (exam.meta && exam.meta.newQuestions) || {};
    Object.keys(added).forEach(function (key) {
      var deck = (exam.decks || {})[key];
      if (deck) deck.questions.forEach(function (q) { q.isNew = added[key].indexOf(q.id) >= 0; });
    });
    exam.decks = Object.assign({}, exam.decks, buildQuickDecks(examKey, exam.decks || {}));
  });

  function decksInMode(examKey) {
    var all = EXAMS[examKey].decks, out = {};
    Object.keys(all).forEach(function (key) { if (inSetMode(key)) out[key] = all[key]; });
    return out;
  }

  function switchSetMode(mode) {
    if (mode === setMode) return;
    setMode = mode;
    try { localStorage.setItem(SET_MODE_STORAGE_KEY, mode); } catch (e) { /* ignore */ }
    DECKS = decksInMode(currentExam);
    state.selectedDeck = null;
    state.heatSel = null;
    if (state.screen === "results") state.screen = "home";
    render();
  }

  function setExam(examKey) {
    if (!EXAMS[examKey]) examKey = Object.keys(EXAMS)[0];
    currentExam = examKey;
    DECKS = decksInMode(examKey);
    EXAM_META = EXAMS[examKey].meta || { blueprint: [], examInfo: {} };
    try { localStorage.setItem(EXAM_STORAGE_KEY, examKey); } catch (e) { /* ignore */ }
    // Keep the address on the exam that is open (it may come from the last visit).
    var url = "exam.html?exam=" + encodeURIComponent(examKey);
    if (location.search !== url.slice(url.indexOf("?"))) history.replaceState(null, "", url);
    document.title = (EXAMS[examKey].title || examKey) + " · PassForce";
  }

  (function initExam() {
    var saved = new URLSearchParams(location.search).get("exam");
    try { if (!saved) saved = localStorage.getItem(EXAM_STORAGE_KEY); } catch (e) { /* ignore */ }
    setExam(saved);
  })();

  var root = document.getElementById("app");
  var timerInterval = null;
  var IDLE_PAUSE_MS = 10 * 60 * 1000; // practice mode: pause the quiz after 10 minutes without any input
  var lastActivityAt = Date.now();
  var WRONG_STORAGE_KEY = "mcquiz_wrong_v1";
  var INPROGRESS_STORAGE_KEY = "mcquiz_inprogress_v1"; // old single save, migrated into the v2 map
  var SAVES_STORAGE_KEY = "mcquiz_inprogress_v2"; // slotKey -> unfinished quiz snapshot
  var SAVE_MAX_AGE_MS = 30 * 24 * 3600 * 1000; // unfinished quizzes are dropped after 30 days
  var SAVE_EMPTY_MAX_AGE_MS = 24 * 3600 * 1000; // ...or after 1 day if no question was answered
  var SAVE_MAX_COUNT = 20; // keep at most this many unfinished quizzes per set mode (newest first)
  var HISTORY_STORAGE_KEY = "mcquiz_history_v1";
  var HISTORY_KEEP_ANSWERS = 30; // once synced, only the newest attempts keep per-question answers locally
  var TOPIC_STATS_STORAGE_KEY = "mcquiz_topicstats_v1";
  var QSTATS_STORAGE_KEY = "mcquiz_qstats_v1"; // "examKey:deckKey" -> qid -> per-question answer stats
  var QSTATS_INIT_STORAGE_KEY = "mcquiz_qstats_init_v1"; // set once the stats were rebuilt from old history
  var QSTATS_HISTORY_LEN = 10; // how many past results each question remembers
  // Cloud sync (see cloud.js / supabase/schema.sql)
  var USER_STORAGE_KEY = "mcquiz_user_v1"; // username signed in on this browser
  var DEVICE_STORAGE_KEY = "mcquiz_device_v1"; // random id this browser saves under while not signed in
  var LINKED_STORAGE_KEY = "mcquiz_linked_user_v1"; // username this browser's data was merged into
  var STATE_TS_STORAGE_KEY = "mcquiz_state_ts_v1"; // no longer used, only removed on sign-out
  var BASE_STORAGE_KEY = "mcquiz_sync_base_v1"; // the cloud state this browser last synced with
  var PENDING_STORAGE_KEY = "mcquiz_pending_attempts_v1"; // history ids not yet uploaded
  var MARKS_STORAGE_KEY = "mcquiz_marks_v1"; // "examKey:deckKey" -> qid -> true, questions the user marked
  var CLEARED_STORAGE_KEY = "mcquiz_cleared_v1"; // "examKey:deckKey" -> history cleared up to this time

  var state = {
    screen: "home",
    selectedDeck: null,
    numQuestions: 20,
    shuffleQuestions: false,
    shuffleOptions: false,
    hideExplanation: false, // practice mode: when true, only show correct/incorrect, not the explanation text
    mode: "practice", // practice | exam
    questions: [],
    current: 0,
    answers: {}, // index -> selected letter
    locked: {}, // index -> true once answered (practice mode)
    timerAccMs: 0, // answering time counted so far, excluding the running segment
    timerRunStart: null, // Date.now() when the running segment started, or null while the clock is stopped
    paused: false, // true after IDLE_PAUSE_MS without any input (practice mode)
    finishedMs: null, // elapsed ms captured when the quiz was submitted
    isWrongReview: false, // true when this run was started from the "Wrong-Answer Review" bank
    runKind: "", // "" (normal) | "review" (wrong-answer bank) | "retry" (retry wrong answers of a result) | "weak" (every question ever missed) | "marked" (marked questions)
    slotKey: null, // where this run's unfinished state is saved: examKey:deckKey[:runKind]
    runId: null, // tells this run apart from an earlier run of the same set in the same slot
    navOpen: false, // the question list of the quiz is unfolded
    heatSel: null, // heatmap: { deck, qid } of the question whose details are open
  };

  // Exams use the same deck keys (practice1, q15_mix_1): what is stored per deck needs both.
  function examDeckKey(examKey, deckKey) { return examKey + ":" + deckKey; }

  // ---- Persistent "wrong answers" bank, stored in localStorage: "examKey:deckKey" -> qid -> true ----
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

  function wrongIdsForDeck(deckKey) {
    return Object.keys(loadWrongStore()[examDeckKey(currentExam, deckKey)] || {}).map(Number);
  }

  function wrongCountForDeck(deckKey) {
    return wrongIdsForDeck(deckKey).length;
  }

  function clearWrongForDeck(deckKey) {
    var store = loadWrongStore();
    delete store[examDeckKey(currentExam, deckKey)];
    saveWrongStore(store);
  }

  // ---- Questions the user marked ----
  // A speed-set question is stored under the full set it comes from, so both modes share the mark.
  function markRef(deckKey, q) {
    return { key: currentExam + ":" + (q.origin ? q.origin.deck : deckKey), id: q.origin ? q.origin.id : q.id };
  }

  function loadMarks() { return loadJson(MARKS_STORAGE_KEY, {}); }

  function saveMarks(store) {
    saveJson(MARKS_STORAGE_KEY, store);
    touchState();
  }

  function isMarked(deckKey, q, store) {
    var ref = markRef(deckKey, q);
    return !!((store || loadMarks())[ref.key] || {})[ref.id];
  }

  function setMarked(deckKey, questions, on) {
    var store = loadMarks();
    questions.forEach(function (q) {
      var ref = markRef(deckKey, q);
      if (on) {
        (store[ref.key] = store[ref.key] || {})[ref.id] = true;
      } else if (store[ref.key]) {
        delete store[ref.key][ref.id];
        if (Object.keys(store[ref.key]).length === 0) delete store[ref.key];
      }
    });
    saveMarks(store);
  }

  function markedQuestions(deckKey) {
    var store = loadMarks();
    return DECKS[deckKey].questions.filter(function (q) { return isMarked(deckKey, q, store); });
  }

  // Updates itself when clicked; onToggle is for whatever else on the page shows the mark.
  function markButton(deckKey, q, onToggle) {
    var btn = el("button", {
      class: "mark-btn",
      onclick: function () {
        setMarked(deckKey, [q], !isMarked(deckKey, q));
        show();
        if (onToggle) onToggle();
      },
    });
    function show() {
      var on = isMarked(deckKey, q);
      btn.textContent = "";
      btn.appendChild(icon("star"));
      btn.appendChild(el("span", { class: "mark-label" }, [on ? "Marked" : "Mark"])); // hidden in the quiz on phones
      btn.setAttribute("aria-label", on ? "Marked" : "Mark this question");
      btn.classList.toggle("on", on);
      btn.setAttribute("aria-pressed", String(on));
      btn.title = on ? "Remove the mark" : "Mark this question to find it again later (in a quiz: M key)";
    }
    show();
    return btn;
  }

  function cellStar() { return el("span", { class: "cell-star", "aria-hidden": "true" }, ["★"]); }

  function recordQuizResults() {
    if (!state.selectedDeck) return;
    var key = examDeckKey(currentExam, state.selectedDeck);
    var store = loadWrongStore(), wrong = store[key] || {};
    state.questions.forEach(function (q, idx) {
      if (state.answers[idx] === q.answer) delete wrong[q.id];
      else wrong[q.id] = true;
    });
    if (Object.keys(wrong).length) store[key] = wrong;
    else delete store[key];
    saveWrongStore(store);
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
    var key = examDeckKey(currentExam, state.selectedDeck);
    var store = loadTopicStats();
    if (!store[key]) store[key] = {};
    state.questions.forEach(function (q, idx) {
      if (!q.examSection) return;
      var isCorrect = state.answers[idx] === q.answer;
      if (!store[key][q.examSection]) store[key][q.examSection] = { correct: 0, total: 0 };
      store[key][q.examSection].total++;
      if (isCorrect) store[key][q.examSection].correct++;
    });
    saveTopicStats(store);
  }

  function topicStatsForDeck(deckKey) {
    return loadTopicStats()[examDeckKey(currentExam, deckKey)] || {};
  }

  function clearTopicStatsForDeck(deckKey) {
    var store = loadTopicStats();
    delete store[examDeckKey(currentExam, deckKey)];
    saveTopicStats(store);
  }

  // ---- Per-question answer stats, across ALL attempts ever made (drives the heatmap) ----
  // { "examKey:deckKey": { qid: { n: times answered, w: times wrong, h: "1001" (last results, newest
  //   last, 1 = correct), a: last answer ("" = blank), t: when it was last answered (epoch ms) } } }
  function loadQStats() { return loadJson(QSTATS_STORAGE_KEY, {}); }

  function saveQStats(store) {
    saveJson(QSTATS_STORAGE_KEY, store);
    touchState();
  }

  function addQResult(store, key, qid, chosen, isCorrect, ts) {
    if (!store[key]) store[key] = {};
    var st = store[key][qid] || { n: 0, w: 0, h: "", a: "", t: 0 };
    st.n++;
    if (!isCorrect) st.w++;
    st.h = (st.h + (isCorrect ? "1" : "0")).slice(-QSTATS_HISTORY_LEN);
    st.a = chosen || "";
    st.t = ts;
    store[key][qid] = st;
  }

  function recordQStats() {
    if (!state.selectedDeck) return;
    var store = loadQStats();
    var key = examDeckKey(currentExam, state.selectedDeck);
    var now = Date.now();
    state.questions.forEach(function (q, idx) {
      var chosen = state.answers[idx] || "";
      addQResult(store, key, q.id, chosen, chosen === q.answer, now);
    });
    saveQStats(store);
  }

  function qstatsForDeck(deckKey) {
    return loadQStats()[examDeckKey(currentExam, deckKey)] || {};
  }

  function clearQStatsForDeck(deckKey) {
    var store = loadQStats();
    delete store[examDeckKey(currentExam, deckKey)];
    saveQStats(store);
  }

  // Once per browser: rebuild the stats from the answers already kept in the local history.
  function initQStats() {
    if (loadJson(QSTATS_INIT_STORAGE_KEY, false)) return;
    var store = loadQStats();
    loadHistory().forEach(function (r) {
      (r.answers || []).forEach(function (a) {
        addQResult(store, examDeckKey(r.examKey, r.deckKey), a.q, a.a, !!a.c, r.finishedAt || 0);
      });
    });
    saveJson(QSTATS_STORAGE_KEY, store);
    saveJson(QSTATS_INIT_STORAGE_KEY, true);
    if (Object.keys(store).length > 0) touchState();
  }

  // The wrong-answer bank and the section scores were once stored by deck key alone, so exams with
  // the same deck key shared them. Returns the state document with both stored per exam.
  // attempts: the history that belongs to the document.
  function scopeByExam(doc, attempts) {
    function oldKeys(map) {
      return Object.keys(map || {}).filter(function (k) { return k.indexOf(":") < 0 && ownersOf(k).length > 0; });
    }
    function ownersOf(deckKey) {
      return Object.keys(EXAMS).filter(function (e) { return EXAMS[e].decks[deckKey]; });
    }
    function deckHas(examKey, deckKey, test) { return EXAMS[examKey].decks[deckKey].questions.some(test); }

    var wrongKeys = oldKeys(doc.wrong), topicKeys = oldKeys(doc.topicStats);
    if (!wrongKeys.length && !topicKeys.length) return doc;
    var out = Object.assign({}, doc);

    out.wrong = Object.assign({}, doc.wrong);
    wrongKeys.forEach(function (deckKey) {
      var owners = ownersOf(deckKey);
      delete out.wrong[deckKey];
      Object.keys(doc.wrong[deckKey]).forEach(function (qid) {
        var to = owners;
        if (owners.length > 1) {
          // The per-question stats were always per exam: they tell where the last answer was wrong.
          var last = function (e) {
            var st = ((doc.qstats || {})[examDeckKey(e, deckKey)] || {})[qid];
            return st ? String(st.h).slice(-1) : "";
          };
          var having = owners.filter(function (e) {
            return deckHas(e, deckKey, function (q) { return String(q.id) === qid; });
          });
          to = having.filter(function (e) { return last(e) === "0"; });
          if (!to.length) to = having.filter(function (e) { return last(e) === ""; });
        }
        to.forEach(function (e) {
          var key = examDeckKey(e, deckKey);
          out.wrong[key] = Object.assign({}, out.wrong[key]);
          out.wrong[key][qid] = true;
        });
      });
    });

    out.topicStats = Object.assign({}, doc.topicStats);
    topicKeys.forEach(function (deckKey) {
      var owners = ownersOf(deckKey);
      delete out.topicStats[deckKey];
      Object.keys(doc.topicStats[deckKey]).forEach(function (sec) {
        var having = owners.length === 1 ? owners : owners.filter(function (e) {
          return deckHas(e, deckKey, function (q) { return q.examSection === sec; });
        });
        having.forEach(function (e) {
          var key = examDeckKey(e, deckKey);
          var stats = out.topicStats[key] = Object.assign({}, out.topicStats[key]);
          var sum = { correct: 0, total: 0 };
          function add(x) { if (x) { sum.correct += x.correct || 0; sum.total += x.total || 0; } }
          if (having.length === 1) {
            add(stats[sec]);
            add(doc.topicStats[deckKey][sec]);
          } else { // a section name that several of the exams use: count again from the history
            attempts.forEach(function (r) {
              if (r.examKey === e && r.deckKey === deckKey) add((r.sections || {})[sec]);
            });
          }
          if (sum.total) stats[sec] = sum;
          if (!Object.keys(stats).length) delete out.topicStats[key];
        });
      });
    });
    return out;
  }

  // At start-up. The sync base changes the same way, or the next sync would take this for new answers.
  function initScopedStores() {
    var history = loadHistory();
    var doc = { wrong: loadWrongStore(), topicStats: loadTopicStats(), qstats: loadQStats() };
    var scoped = scopeByExam(doc, history);
    if (scoped !== doc) {
      saveJson(WRONG_STORAGE_KEY, scoped.wrong);
      saveJson(TOPIC_STATS_STORAGE_KEY, scoped.topicStats);
    }
    var base = loadJson(BASE_STORAGE_KEY, null);
    if (base) {
      var scopedBase = scopeByExam(base, history);
      if (scopedBase !== base) saveJson(BASE_STORAGE_KEY, scopedBase);
    }
  }

  function mergeQStats(a, b) {
    var out = {};
    [a, b].forEach(function (src) {
      Object.keys(src || {}).forEach(function (k) {
        out[k] = out[k] || {};
        Object.keys(src[k] || {}).forEach(function (qid) {
          var x = src[k][qid], y = out[k][qid];
          if (!y) { out[k][qid] = { n: x.n || 0, w: x.w || 0, h: x.h || "", a: x.a || "", t: x.t || 0 }; return; }
          var newer = (x.t || 0) > (y.t || 0) ? x : y;
          out[k][qid] = { n: (y.n || 0) + (x.n || 0), w: (y.w || 0) + (x.w || 0),
                          h: newer.h || "", a: newer.a || "", t: newer.t || 0 };
        });
      });
    });
    return out;
  }

  // ---- Unfinished quizzes: one save per question set (and run kind), so switching sets keeps both ----
  function slotKeyFor(examKey, deckKey, runKind) {
    return examKey + ":" + deckKey + (runKind ? ":" + runKind : "");
  }

  function answeredCount(snap) {
    return Object.keys((snap && snap.answers) || {}).length;
  }

  // Drop saves that are too old, empty and stale, for sets that no longer exist, or over the cap.
  function cleanupSaves(map, now) {
    var keep = {};
    Object.keys(map).forEach(function (slot) {
      var snap = map[slot];
      if (!snap || !snap.questions || !snap.questions.length) return;
      var exam = EXAMS[snap.examKey];
      if (!exam || !exam.decks || !exam.decks[snap.deckKey]) return;
      var age = now - (snap.savedAt || 0);
      if (age > SAVE_MAX_AGE_MS) return;
      if (answeredCount(snap) === 0 && age > SAVE_EMPTY_MAX_AGE_MS) return;
      keep[slot] = snap;
    });
    var slots = Object.keys(keep).sort(function (a, b) { return (keep[b].savedAt || 0) - (keep[a].savedAt || 0); });
    [true, false].forEach(function (quick) {
      slots.filter(function (slot) { return isQuickKey(keep[slot].deckKey) === quick; })
        .slice(SAVE_MAX_COUNT).forEach(function (slot) { delete keep[slot]; });
    });
    return keep;
  }

  function loadSaves() {
    var map = loadJson(SAVES_STORAGE_KEY, {});
    // Migrate the old single save (v1) into the map.
    var old = loadJson(INPROGRESS_STORAGE_KEY, null);
    if (old) {
      if (!old.examKey || !EXAMS[old.examKey]) old.examKey = examOwningDeck(old.deckKey);
      if (old.examKey) {
        old.runKind = old.isWrongReview ? "review" : "";
        var slot = slotKeyFor(old.examKey, old.deckKey, old.runKind);
        if (!map[slot] || (map[slot].savedAt || 0) < (old.savedAt || 0)) map[slot] = old;
        saveJson(SAVES_STORAGE_KEY, map);
      }
      try { localStorage.removeItem(INPROGRESS_STORAGE_KEY); } catch (e) { /* ignore */ }
    }
    Object.keys(map).forEach(function (slot) { map[slot].slotKey = slot; });
    return map;
  }

  // Only the id and the option order of each question: the texts are in the loaded decks (see
  // refreshQuestions). With them, 20 saves could fill the browser's storage and saving would stop.
  function writeSaves(map) {
    var out = {};
    Object.keys(map).forEach(function (slot) {
      out[slot] = Object.assign({}, map[slot], { questions: (map[slot].questions || []).map(function (q) {
        return { id: q.id, options: (q.options || []).map(function (o) { return { letter: o.letter }; }) };
      }) });
    });
    saveJson(SAVES_STORAGE_KEY, out);
  }

  // Runs at start-up and after cloud data arrives.
  function runSavesCleanup() {
    var map = loadSaves();
    var cleaned = cleanupSaves(map, Date.now());
    var removed = Object.keys(cleaned).length !== Object.keys(map).length;
    // Saves written by an older version still hold the texts.
    var full = Object.keys(cleaned).some(function (slot) { return cleaned[slot].questions[0].question !== undefined; });
    if (removed || full) writeSaves(cleaned);
    if (removed) touchState();
  }

  // The saves shown on screen: those of the open exam, in the current set mode.
  function isShownSave(snap) { return snap.examKey === currentExam && inSetMode(snap.deckKey); }

  function savesList() {
    var map = loadSaves();
    return Object.keys(map)
      .map(function (slot) { return map[slot]; })
      .filter(isShownSave)
      .sort(function (a, b) { return (b.savedAt || 0) - (a.savedAt || 0); });
  }

  function saveInProgress() {
    if (!state.slotKey) return;
    var map = loadSaves();
    map[state.slotKey] = {
      slotKey: state.slotKey,
      runId: state.runId,
      examKey: currentExam,
      deckKey: state.selectedDeck,
      runKind: state.runKind,
      mode: state.mode,
      isWrongReview: state.isWrongReview,
      questions: state.questions,
      current: state.current,
      answers: state.answers,
      locked: state.locked,
      elapsedMs: currentElapsedMs(),
      savedAt: Date.now(),
    };
    writeSaves(map);
    touchState(3000); // called on every answer: batch uploads
  }

  function loadInProgress(slot) {
    return loadSaves()[slot] || null;
  }

  function clearInProgress(slot) {
    var map = loadSaves();
    if (!slot || !map[slot]) return;
    delete map[slot];
    writeSaves(map);
    touchState();
  }

  // Only the saves on screen: other exams and the other set mode keep theirs.
  function clearAllSaves() {
    var map = loadSaves();
    Object.keys(map).forEach(function (slot) { if (isShownSave(map[slot])) delete map[slot]; });
    writeSaves(map);
    touchState();
  }

  // Puts the texts of the loaded deck into the questions of a saved run, keeping the saved option
  // order. Null if the deck no longer has one of them.
  function refreshQuestions(saved, deck) {
    var byId = {};
    deck.questions.forEach(function (q) { byId[q.id] = q; });
    if (!saved.every(function (sq) { return byId[sq.id]; })) return null;
    return saved.map(function (sq) {
      var q = byId[sq.id];
      var byLetter = {};
      q.options.forEach(function (o) { byLetter[o.letter] = o; });
      var options = (sq.options || []).map(function (o) { return byLetter[o.letter]; }).filter(Boolean);
      if (options.length !== q.options.length) options = q.options.slice();
      return quizQuestion(q, options);
    });
  }

  function resumeInProgress(slot) {
    var snap = loadInProgress(slot);
    var questions = snap && DECKS[snap.deckKey] ? refreshQuestions(snap.questions, DECKS[snap.deckKey]) : null;
    if (!questions) { clearInProgress(slot); render(); return; }
    state.selectedDeck = snap.deckKey;
    state.mode = snap.mode || "practice";
    state.isWrongReview = !!snap.isWrongReview;
    state.runKind = snap.runKind || (snap.isWrongReview ? "review" : "");
    state.slotKey = slot;
    state.runId = snap.runId || null;
    state.questions = questions;
    state.current = snap.current || 0;
    state.answers = snap.answers || {};
    state.locked = snap.locked || {};
    state.screen = "quiz";
    state.navOpen = navOpenAtStart();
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
    // Every attempt is kept. Once an attempt is in the cloud, its per-question answers are only
    // kept locally for the newest few, so the browser's storage does not fill up.
    var owner = currentUser();
    if (owner && localStorage.getItem(LINKED_STORAGE_KEY) === owner) {
      var pending = loadJson(PENDING_STORAGE_KEY, []);
      for (var i = 0; i < list.length - HISTORY_KEEP_ANSWERS; i++) {
        if (list[i].answers && pending.indexOf(list[i].id) < 0) delete list[i].answers;
      }
    }
    try {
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
      sections: sectionScores(state.questions, state.answers),
    });
    saveHistory(list);
    addPending([id]);
    scheduleSync(200);
  }

  // {sectionKey: {correct, total}} for one run; questions without a section go under "_other".
  function sectionScores(questions, answers) {
    var out = {};
    questions.forEach(function (q, idx) {
      var key = q.examSection || "_other";
      if (!out[key]) out[key] = { correct: 0, total: 0 };
      out[key].total++;
      if (answers[idx] === q.answer) out[key].correct++;
    });
    return out;
  }

  function historyForExam(examKey) {
    return loadHistory().filter(function (r) { return r.examKey === examKey && inSetMode(r.deckKey); });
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

  // ==== Cloud sync (Supabase, username or device id) ====
  // Not signed in: everything is saved under a random device id. Signing in moves it to the username.
  // The database deletes whatever belongs to someone who has not used the app for 1 month.
  // History records are merged by id (never lost). The rest (wrong-answer bank, stats, unfinished
  // quizzes, "cleared" markers) is one document per user. Each browser remembers the cloud copy it
  // last synced with (the base) and only adds what changed here since then, so a browser holding
  // old data can never overwrite what another device did.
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
  var staleRejects = 0; // saves the server refused in a row because they would lose answers
  var syncStatus = { kind: "idle", at: null, message: "" };

  function cloudEnabled() { return !!(window.CloudApi && window.CloudApi.enabled); }

  // The username signed in here, or null.
  function signedInUser() {
    if (!cloudEnabled()) return null;
    try { return localStorage.getItem(USER_STORAGE_KEY) || null; } catch (e) { return null; }
  }

  function isDeviceId(u) { return /^dev_[0-9a-f]{28}$/.test(u || ""); }

  // Null when the browser blocks storage: an id that changes on every visit is no use.
  function deviceId() {
    try {
      var id = localStorage.getItem(DEVICE_STORAGE_KEY);
      if (!isDeviceId(id)) {
        localStorage.setItem(DEVICE_STORAGE_KEY, "dev_" + newId().replace(/-/g, "").slice(4));
        id = localStorage.getItem(DEVICE_STORAGE_KEY);
      }
      return id;
    } catch (e) {
      return null;
    }
  }

  // Who the cloud copy belongs to: the username, or this browser's device id.
  function currentUser() {
    if (!cloudEnabled()) return null;
    return signedInUser() || deviceId();
  }

  // Nothing worth a row in the database: a visitor who has not answered or marked anything.
  function nothingToSync() {
    var local = localSyncedState();
    return loadHistory().length === 0 &&
      Object.keys(local).every(function (k) { return Object.keys(local[k] || {}).length === 0; });
  }

  // First sync after signing in: take over what the database holds under this browser's device id.
  function claimDevice(user) {
    if (isDeviceId(user) || localStorage.getItem(LINKED_STORAGE_KEY) === user) return Promise.resolve();
    var device = localStorage.getItem(DEVICE_STORAGE_KEY);
    return isDeviceId(device) ? CloudApi.claimDevice(device, user) : Promise.resolve();
  }

  function normalizeUsername(name) { return String(name || "").trim().toLowerCase(); }
  function validUsername(u) { return /^[a-z0-9._-]{3,32}$/.test(u); }

  // Call after any local change to the synced state document.
  function touchState(delay) {
    if (applyingRemote) return;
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

  function compactSaves(map) {
    var out = {};
    Object.keys(map).forEach(function (slot) {
      var c = compactSnapshot(map[slot]);
      if (c) out[slot] = c;
    });
    return out;
  }

  function expandSaves(map) {
    var out = {};
    Object.keys(map || {}).forEach(function (slot) {
      var full = expandSnapshot(map[slot]);
      if (full) { full.slotKey = slot; out[slot] = full; }
    });
    return out;
  }

  // Saves from a state document; documents written before v2 hold a single "inProgress".
  function remoteSaves(doc) {
    doc = doc || {};
    if (doc.saves) return doc.saves;
    var old = doc.inProgress;
    if (!old || !old.questions) return {};
    var examKey = old.examKey && EXAMS[old.examKey] ? old.examKey : examOwningDeck(old.deckKey);
    if (!examKey) return {};
    var slot = slotKeyFor(examKey, old.deckKey, old.isWrongReview ? "review" : "");
    var out = {};
    out[slot] = old;
    return out;
  }

  function localSyncedState() {
    return {
      wrong: loadWrongStore(),
      topicStats: loadTopicStats(),
      qstats: loadQStats(),
      marks: loadMarks(),
      saves: compactSaves(loadSaves()),
      cleared: loadJson(CLEARED_STORAGE_KEY, {}),
    };
  }

  function applySyncedState(remote) {
    remote = remote || {};
    applyingRemote = true;
    try {
      saveWrongStore(remote.wrong || {});
      saveTopicStats(remote.topicStats || {});
      saveQStats(remote.qstats || {});
      saveMarks(remote.marks || {});
      writeSaves(cleanupSaves(expandSaves(remoteSaves(remote)), Date.now()));
      saveJson(CLEARED_STORAGE_KEY, remote.cleared || {});
      saveHistory(filterCleared(loadHistory(), remote.cleared || {}));
    } finally {
      applyingRemote = false;
    }
  }

  // First sign-in on a browser: combine what it has locally with what the account already has.
  function mergeStates(a, b) {
    b = b || {};
    // { deck: { qid: true } } maps: everything that is in either one
    function union(x, y) {
      var out = {};
      [x, y].forEach(function (m) {
        Object.keys(m || {}).forEach(function (d) { out[d] = Object.assign(out[d] || {}, m[d]); });
      });
      return out;
    }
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
    var saves = {};
    [a.saves, remoteSaves(b)].forEach(function (m) {
      Object.keys(m || {}).forEach(function (slot) {
        if (!saves[slot] || (m[slot].savedAt || 0) > (saves[slot].savedAt || 0)) saves[slot] = m[slot];
      });
    });
    return { wrong: union(a.wrong, b.wrong), topicStats: topicStats, qstats: mergeQStats(a.qstats, b.qstats),
             marks: union(a.marks, b.marks), saves: saves, cleared: cleared };
  }

  // JSON with sorted keys (the database does not keep key order), to compare two values.
  function canonical(v) {
    if (Array.isArray(v)) return "[" + v.map(canonical).join(",") + "]";
    if (v && typeof v === "object") {
      return "{" + Object.keys(v).sort().map(function (k) { return JSON.stringify(k) + ":" + canonical(v[k]); }).join(",") + "}";
    }
    return JSON.stringify(v === undefined ? null : v);
  }

  function same(a, b) { return canonical(a) === canonical(b); }

  // Three-way merge of { key: value } maps: a key only one side changed takes that side's value;
  // a key both sides changed goes to both(base, local, remote). undefined = key not there.
  function merge3(base, local, remote, both) {
    base = base || {}; local = local || {}; remote = remote || {};
    var keys = {}, out = {};
    [base, local, remote].forEach(function (m) { Object.keys(m).forEach(function (k) { keys[k] = true; }); });
    Object.keys(keys).forEach(function (k) {
      var b = base[k], l = local[k], r = remote[k];
      var v = same(l, b) || same(l, r) ? r : same(r, b) ? l : both(b, l, r);
      if (v !== undefined) out[k] = v;
    });
    return out;
  }

  // Also used for the marked questions, which have the same shape.
  function mergeWrongDeck(b, l, r) {
    var out = merge3(b, l, r, function (x, y) { return y; });
    return Object.keys(out).length ? out : undefined;
  }

  function mergeTopicDeck(b, l, r) {
    var out = merge3(b, l, r, function (x, y, z) {
      x = x || { correct: 0, total: 0 }; y = y || { correct: 0, total: 0 }; z = z || { correct: 0, total: 0 };
      var total = y.total + z.total - x.total;
      return total > 0 ? { correct: Math.max(0, y.correct + z.correct - x.correct), total: total } : undefined;
    });
    return Object.keys(out).length ? out : undefined;
  }

  function mergeQStatsDeck(b, l, r) {
    var out = merge3(b, l, r, function (x, y, z) {
      if (!y || !z) return y || z; // cleared on one side, answered again on the other
      x = x || { n: 0, w: 0 };
      var older = y.t <= z.t ? y : z, newer = older === y ? z : y;
      var added = newer.n - x.n; // answers only the newer side has
      if (added <= 0 || older.n <= x.n) return newer; // one side was cleared since the base
      return { n: y.n + z.n - x.n, w: Math.max(0, y.w + z.w - x.w),
               h: (older.h + newer.h.slice(-added)).slice(-QSTATS_HISTORY_LEN), a: newer.a, t: newer.t };
    });
    return Object.keys(out).length ? out : undefined;
  }

  function mergeSave(b, l, r) {
    // Finished or discarded on one side: only keep the run if the other side answered more since.
    // (An open quiz tab re-saves itself all the time without any new answer.)
    if (!l || !r) {
      var left = l || r;
      return b && same(left.answers, b.answers) ? undefined : left;
    }
    // Changed on both sides. A side whose answers are still the base's only re-saved itself
    // (an open tab, the timer, a resume after idle): the side that answered wins.
    var lSame = b && same(l.answers, b.answers), rSame = b && same(r.answers, b.answers);
    if (lSame && !rSame) return r;
    if (rSame && !lSame) return l;
    if (!same(l.questions, r.questions)) return (l.savedAt || 0) > (r.savedAt || 0) ? l : r; // two different runs
    return unionRun(l, r);
  }

  // Is the unfinished save on both sides one run? Runs saved before run ids: the same questions.
  // The server (fc_put_state) uses the same rule to refuse a save that loses answers.
  function sameRun(l, r) {
    if (l.runId || r.runId) return l.runId === r.runId;
    return same(l.questions, r.questions);
  }

  // One run answered on two devices: keep every answer, the newer one where both answered.
  function unionRun(l, r) {
    var newer = (l.savedAt || 0) > (r.savedAt || 0) ? l : r, older = newer === l ? r : l;
    var out = {};
    Object.keys(newer).forEach(function (k) { out[k] = newer[k]; });
    out.answers = Object.assign({}, older.answers, newer.answers);
    out.locked = Object.assign({}, older.locked, newer.locked);
    out.elapsedMs = Math.max(l.elapsedMs || 0, r.elapsedMs || 0);
    if (Object.keys(out.answers).length > Object.keys(newer.answers || {}).length) {
      out.current = Object.keys(older.answers || {}).length > Object.keys(newer.answers || {}).length ? older.current : newer.current;
    }
    return out;
  }

  // A run never loses answers: an old copy of a run (e.g. from a tab left open on another device)
  // must not replace the answers made since, whichever side the merge picked.
  function keepRunAnswers(merged, local, remote) {
    Object.keys(merged).forEach(function (slot) {
      var l = local[slot], r = remote[slot];
      if (l && r && sameRun(l, r)) merged[slot] = unionRun(l, r);
    });
    return merged;
  }

  // The quiz open in this tab: if the synced copy of its run holds answers made on another
  // device, continue from that copy, or the next save here would put the old answers back.
  function adoptSyncedRun(saves) {
    if (state.screen !== "quiz" || !state.slotKey) return false;
    var snap = (saves || {})[state.slotKey];
    if (!snap || same(snap.answers, state.answers)) return false;
    if (!same(snap.questions, compactSnapshot({ questions: state.questions }).questions)) return false;
    state.answers = Object.assign({}, snap.answers);
    state.locked = Object.assign({}, snap.locked);
    if (typeof snap.current === "number" && snap.current < state.questions.length) state.current = snap.current;
    foldRunningSegment(Date.now());
    state.timerAccMs = Math.max(state.timerAccMs, snap.elapsedMs || 0);
    return true;
  }

  function mergeWithBase(base, local, remote) {
    return {
      wrong: merge3(base.wrong, local.wrong, remote.wrong, mergeWrongDeck),
      topicStats: merge3(base.topicStats, local.topicStats, remote.topicStats, mergeTopicDeck),
      // a device still running an older version may save no qstats or marks: keep the ones we know
      qstats: merge3(base.qstats, local.qstats, remote.qstats || base.qstats, mergeQStatsDeck),
      marks: merge3(base.marks, local.marks, remote.marks || base.marks, mergeWrongDeck),
      saves: keepRunAnswers(merge3(base.saves, local.saves, remoteSaves(remote), mergeSave), local.saves || {}, remoteSaves(remote)),
      cleared: merge3(base.cleared, local.cleared, remote.cleared, function (b, l, r) { return Math.max(l || 0, r || 0); }),
    };
  }

  // A browser that synced before bases existed cannot tell its own changes from old data, so
  // what it holds now counts as already synced: the cloud copy wins once.
  function initSyncBase() {
    var user = currentUser();
    if (!user || localStorage.getItem(LINKED_STORAGE_KEY) !== user) return;
    if (!loadJson(BASE_STORAGE_KEY, null)) saveJson(BASE_STORAGE_KEY, localSyncedState());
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
    if (isDeviceId(user) && localStorage.getItem(LINKED_STORAGE_KEY) !== user && nothingToSync()) return Promise.resolve();
    var changed = false;
    setSyncStatus("syncing");
    syncRunning = claimDevice(user)
      .then(function () { return pushPending(user); })
      .then(function () { return CloudApi.getUserData(user); })
      .then(function (remote) {
        if (currentUser() !== user) return; // signed out meanwhile
        var remoteTs = Number(remote.updated_at) || 0;
        var remoteAttempts = remote.attempts || [];

        var storedState = remote.state || {};
        // Written by an older version of the app, perhaps: see scopeByExam.
        var remoteState = scopeByExam(storedState, filterCleared(remoteAttempts, storedState.cleared || {}));
        var local = localSyncedState();
        // No state document although this browser synced before: it was deleted after 1 month without
        // activity. Upload what is here again instead of taking it for "deleted on another device".
        var firstLink = localStorage.getItem(LINKED_STORAGE_KEY) !== user || !remote.state;
        var base = loadJson(BASE_STORAGE_KEY, null) || {};
        var merged = firstLink ? mergeStates(local, remoteState) : mergeWithBase(base, local, remoteState);

        // The quiz open here was finished on another device and nothing was answered here since:
        // leave it, or this tab would keep saving it again as unfinished.
        var slot = state.slotKey, baseSave = (base.saves || {})[slot];
        if (state.screen === "quiz" && baseSave && !merged.saves[slot] && same(baseSave.answers, state.answers) &&
            remoteAttempts.some(function (r) {
              return r.examKey === baseSave.examKey && r.deckKey === baseSave.deckKey &&
                !!r.isWrongReview === !!baseSave.isWrongReview && r.finishedAt > (baseSave.savedAt || 0);
            })) {
          stopTimer();
          state.screen = "home";
          changed = true;
        }

        // Safe during a running quiz too: the run itself lives in memory, only storage changes.
        if (!same(merged, local)) { applySyncedState(merged); changed = true; }
        var adopted = adoptSyncedRun(merged.saves);
        if (mergeRemoteAttempts(remoteAttempts, merged.cleared)) changed = true;
        saveJson(BASE_STORAGE_KEY, remoteState);

        var upload = Promise.resolve();
        if (firstLink) {
          var remoteIds = {};
          remoteAttempts.forEach(function (r) { remoteIds[r.id] = true; });
          saveJson(PENDING_STORAGE_KEY, loadHistory()
            .filter(function (r) { return !remoteIds[r.id]; })
            .map(function (r) { return r.id; }));
          localStorage.setItem(LINKED_STORAGE_KEY, user);
          changed = true;
          upload = pushPending(user);
        }
        if (adopted) render(); // shows the other device's answers (and saves the run with them)
        if (same(merged, storedState)) return upload;
        var ts = Math.max(Date.now(), remoteTs + 1);
        return upload.then(function () { return CloudApi.putState(user, merged, ts); }).then(function (res) {
          if (currentUser() !== user) return;
          staleRejects = 0;
          if (Number(res && res.updated_at) === ts) saveJson(BASE_STORAGE_KEY, merged);
          else syncQueued = true; // another device saved in between: merge again
        }, function (err) {
          // The cloud has answers this device does not: fetch them, merge and save again.
          if (!err || err.code !== "FC409") throw err;
          if (++staleRejects > 3) { staleRejects = 0; throw err; } // stop here; the next sync tries again
          syncQueued = true;
        });
      })
      .then(function () {
        setSyncStatus("ok");
        if (changed && state.screen !== "quiz") renderKeepingUsername();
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

  // A background sync must not wipe a username that is being typed.
  function renderKeepingUsername() {
    var old = document.getElementById("account-name");
    var focused = old && document.activeElement === old;
    render();
    var input = document.getElementById("account-name");
    if (!old || !input) return;
    input.value = old.value;
    if (focused) input.focus();
  }

  function signIn(name) {
    var user = normalizeUsername(name);
    if (!validUsername(user) || isDeviceId(user)) {
      alert("Username must be 3-32 characters: letters, numbers, dot, dash or underscore.");
      return;
    }
    try { localStorage.setItem(USER_STORAGE_KEY, user); } catch (e) { /* ignore */ }
    render();
    syncNow();
  }

  function signOut() {
    if (!signedInUser()) return;
    syncNow().then(function () {
      var unsynced = syncStatus.kind !== "ok" || loadJson(PENDING_STORAGE_KEY, []).length > 0;
      if (unsynced && !confirm("Could not sync the latest changes. Sign out anyway? They will be lost from this browser.")) return;
      // The data lives in the cloud now: clear this browser so another username starts clean.
      [HISTORY_STORAGE_KEY, WRONG_STORAGE_KEY, TOPIC_STATS_STORAGE_KEY, QSTATS_STORAGE_KEY, MARKS_STORAGE_KEY, INPROGRESS_STORAGE_KEY, SAVES_STORAGE_KEY,
        CLEARED_STORAGE_KEY, PENDING_STORAGE_KEY, STATE_TS_STORAGE_KEY, BASE_STORAGE_KEY, LINKED_STORAGE_KEY, USER_STORAGE_KEY]
        .forEach(function (k) { try { localStorage.removeItem(k); } catch (e) { /* ignore */ } });
      syncStatus = { kind: "idle", at: null, message: "" };
      state.screen = "home";
      render();
    });
  }

  function renderSetModeSwitch() {
    return window.UI.slidingThumb("setmode", el("div", { class: "set-switch " + setMode, role: "group", "aria-label": "Question set size" }, [
      { key: "full", icon: "layers", label: "60 questions" },
      { key: "quick", icon: "bolt", label: QUICK_NAME },
    ].map(function (m) {
      return el("button", {
        class: m.key === setMode ? "active" : "",
        "aria-pressed": String(m.key === setMode),
        onclick: function () { switchSetMode(m.key); },
      }, [icon(m.icon), m.label]);
    })));
  }

  function renderAccountBar() {
    if (!cloudEnabled()) return null;
    var user = signedInUser();
    if (!user) {
      var input = el("input", {
        type: "text",
        id: "account-name",
        placeholder: "username",
        title: "Your history is saved for this browser. Sign in to use it on other devices too. History is deleted after 1 month without activity.",
        maxlength: "32",
        autocomplete: "username",
        autocapitalize: "off",
        spellcheck: "false",
        onkeydown: function (e) { if (e.key === "Enter") signIn(input.value); },
      });
      return el("div", { class: "account-bar" }, [
        el("span", { class: "sync-status " + syncStatus.kind, id: "sync-status" }, [syncStatusText()]),
        input,
        el("button", { class: "secondary", onclick: function () { signIn(input.value); } }, ["Sign in"]),
      ]);
    }
    return el("div", { class: "account-bar" }, [
      el("span", { class: "account-user" }, [icon("user"), user]),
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

  // The quiz clock shows at most 99:59:59, so its fixed-width box never has to grow.
  var TIMER_MAX_MS = (99 * 3600 + 59 * 60 + 59) * 1000;
  function formatTimerTime(ms) { return formatTime(Math.min(ms, TIMER_MAX_MS)); }

  // The clock only counts answering time: in practice mode it stops while the explanation of an
  // answered question is shown, and it stops while the quiz is paused for inactivity.
  function startTimer(initialElapsedMs) {
    stopTimer();
    state.timerAccMs = initialElapsedMs || 0;
    state.timerRunStart = null;
    state.finishedMs = null;
    state.paused = false;
    lastActivityAt = Date.now();
    timerInterval = setInterval(timerTick, 1000);
    syncTimerRunning();
  }

  function timerShouldRun() {
    if (state.screen !== "quiz" || state.paused) return false;
    if (state.mode === "practice" && state.locked[state.current]) return false;
    return true;
  }

  function foldRunningSegment(until) {
    if (state.timerRunStart === null) return;
    state.timerAccMs += Math.max(0, until - state.timerRunStart);
    state.timerRunStart = null;
  }

  // Start or stop the clock to match what is on screen; called on every render.
  function syncTimerRunning() {
    if (!timerInterval || state.finishedMs !== null) return; // no quiz running
    var run = timerShouldRun();
    if (run && state.timerRunStart === null) state.timerRunStart = Date.now();
    else if (!run) foldRunningSegment(Date.now());
  }

  function timerTick() {
    var now = Date.now();
    if (state.mode === "practice" && state.timerRunStart !== null && now - lastActivityAt >= IDLE_PAUSE_MS) {
      // Idle: the time since the last input is not counted.
      foldRunningSegment(Math.max(lastActivityAt, state.timerRunStart));
      state.paused = true;
      render();
      return;
    }
    var elText = document.getElementById("quiz-timer");
    if (elText) elText.textContent = formatTimerTime(currentElapsedMs());
  }

  function resumeFromPause() {
    state.paused = false;
    lastActivityAt = Date.now();
    render();
  }

  function stopTimer() {
    foldRunningSegment(Date.now());
    if (timerInterval) { clearInterval(timerInterval); timerInterval = null; }
  }

  function currentElapsedMs() {
    if (state.finishedMs !== null) return state.finishedMs;
    return state.timerAccMs + (state.timerRunStart !== null ? Date.now() - state.timerRunStart : 0);
  }

  ["pointerdown", "pointermove", "keydown", "wheel", "touchstart", "scroll"].forEach(function (type) {
    window.addEventListener(type, function () { lastActivityAt = Date.now(); }, { passive: true, capture: true });
  });

  // Minimal markdown-ish renderer: **bold**, bullet lines starting with * / -, line breaks
  // The parts of a Vietnamese explanation, by the start of their heading. style.css gives each its colours.
  var EXPLANATION_PARTS = [
    [/^\*\*(Dịch đề bài|Câu hỏi đang hỏi gì|Nói ngắn gọn)/, "ask"],
    [/^\*\*Vì sao chọn/, "right"],
    [/^\*\*Vì sao loại/, "wrong"],
    [/^\*\*Ghi nhớ khi thi/, "memo"],
    [/^(\*\*(Thuật ngữ trong đề|Ví dụ dễ hiểu|Lưu ý)|📚|✅|⚠️|Nguồn:)/, ""],
  ];

  function renderMd(text) {
    if (!text) return "";
    var part = "";
    function setPart(next) {
      if (next === part) return;
      if (part) html += "</div>";
      if (next) html += '<div class="ex-' + next + '">';
      part = next;
    }
    var lines = text.split("\n");
    var html = "";
    var inList = false;
    lines.forEach(function (line) {
      var trimmed = line.trim();
      var isBullet = /^[*\-]\s+/.test(trimmed);
      var isViDivider = /^\*\*Giải thích \(Tiếng Việt\):?\*\*$/.test(trimmed);
      if (isBullet) {
        if (!inList) { html += "<ul>"; inList = true; }
        var item = inlineMd(trimmed.replace(/^[*\-]\s+/, ""));
        // In "why the others are wrong", set the option apart from the reason.
        if (part === "wrong") item = item.replace(/^((?:[^<]|<\/?(?:code|strong)>){2,220}?): /, '<span class="ex-option">$1:</span> ');
        html += "<li>" + item + "</li>";
      } else {
        if (inList) { html += "</ul>"; inList = false; }
        EXPLANATION_PARTS.some(function (p) { return p[0].test(trimmed) && (setPart(p[1]), true); });
        if (isViDivider) {
          html += '<div class="lang-divider">🇻🇳 Tiếng Việt</div>';
        } else if (trimmed !== "") {
          // A heading of the question part is not a keyword, so it gets no marker.
          html += "<p>" + inlineMd(trimmed).replace(/^<strong>((?:Dịch đề bài|Câu hỏi đang hỏi gì|Nói ngắn gọn):)<\/strong>/,
            '<span class="ex-head"><strong>$1</strong></span>') + "</p>";
        }
        // blank lines are skipped: paragraph spacing comes from CSS margin on <p>, not an extra <br>
      }
    });
    if (inList) html += "</ul>";
    setPart("");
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

  var drawnScreen = null;
  function render() {
    syncTimerRunning();
    // Auto-save on every change while a quiz is running, so closing the tab never loses progress.
    if (state.screen === "quiz") saveInProgress();
    root.innerHTML = "";
    // Slide the content in on a new screen only, not on every answer.
    root.classList.toggle("enter", state.screen !== drawnScreen);
    drawnScreen = state.screen;
    // The page only gets wide to make room for the open question list.
    root.classList.toggle("wide", state.screen === "quiz" && state.navOpen && !state.paused);
    var inQuiz = state.screen === "quiz";
    var header = window.UI.renderHeader(EXAMS[currentExam].title || currentExam, !inQuiz, inQuiz ? [] : [renderAccountBar()]);
    if (["home", "overview", "heatmap", "overall"].indexOf(state.screen) >= 0) header.appendChild(renderNavTabs());
    root.appendChild(header);
    if (state.screen === "home") renderHome();
    else if (state.screen === "overview") renderOverview();
    else if (state.screen === "heatmap") renderHeatmap();
    else if (state.screen === "overall") renderOverall();
    else if (state.screen === "quiz") renderQuiz();
    else if (state.screen === "results") renderResults();
  }

  function deckKeys() {
    return Object.keys(DECKS);
  }

  function renderHistoryCard() {
    var decksWithHistory = deckKeys().filter(function (key) { return historyForDeck(key).length > 0; });
    if (decksWithHistory.length === 0) return null;

    var card = el("div", { class: "card history-card" });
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
                clearQStatsForDeck(key);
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
      if (topicChart) row.appendChild(el("details", {}, [el("summary", {}, ["Score by topic"]), topicChart]));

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

  // ---- Heatmap: one square per question, coloured by how often it was answered wrong ----
  function heatLevel(st) {
    if (!st || !st.n) return "h-none";
    var r = st.w / st.n;
    return r === 0 ? "h-good" : r <= 0.34 ? "h-1" : r <= 0.67 ? "h-2" : "h-3";
  }

  function lastWasWrong(st) { return !!(st && st.h && st.h.charAt(st.h.length - 1) === "0"); }

  function everMissedIds(deckKey) {
    var stats = qstatsForDeck(deckKey);
    return Object.keys(stats).filter(function (qid) { return stats[qid].w > 0; }).map(Number);
  }

  function isNewQuestion(q) { return !!q.isNew; }
  function newLegendItem() {
    return el("span", { class: "heat-legend-item", title: NEW_TITLE }, [el("span", { class: "heat-swatch h-none is-new" }), "Bar: new question"]);
  }

  function renderHeatLegend() {
    var items = [
      ["h-none", "Not done yet"], ["h-good", "Never wrong"], ["h-1", "Wrong ≤ 1/3 of the time"],
      ["h-2", "Wrong ≤ 2/3"], ["h-3", "Wrong most of the time"],
    ];
    var legend = el("div", { class: "heat-legend" }, items.map(function (it) {
      return el("span", { class: "heat-legend-item" }, [el("span", { class: "heat-swatch " + it[0] }), it[1]]);
    }));
    legend.appendChild(el("span", { class: "heat-legend-item" }, [
      el("span", { class: "heat-swatch h-good last-wrong" }), "Dot: wrong last time",
    ]));
    legend.appendChild(el("span", { class: "heat-legend-item" }, [el("span", { class: "legend-star" }, ["★"]), "Marked"]));
    if (deckKeys().some(function (key) { return DECKS[key].questions.some(isNewQuestion); })) legend.appendChild(newLegendItem());
    return legend;
  }

  function renderHeatDetail(deckKey, q, num, st) {
    var box = el("div", { class: "heat-detail" });
    box.appendChild(el("div", { class: "heat-detail-head" }, [
      el("strong", {}, ["Question " + num]),
      markButton(deckKey, q, render),
      el("button", { class: "ghost", onclick: function () { state.heatSel = null; render(); } }, ["Close"]),
    ]));
    if (st && st.n) {
      box.appendChild(el("div", { class: "count" }, [
        "Answered " + st.n + (st.n === 1 ? " time" : " times") + " · wrong " + st.w + " (" +
          Math.round((st.w / st.n) * 100) + "%) · last on " + formatDate(st.t),
      ]));
      var dots = el("div", { class: "heat-history", title: "Last " + st.h.length + " results, oldest → newest" });
      st.h.split("").forEach(function (c) {
        dots.appendChild(el("span", { class: "heat-dot " + (c === "1" ? "good" : "bad") }, [c === "1" ? "✓" : "✗"]));
      });
      box.appendChild(dots);
    } else {
      box.appendChild(el("div", { class: "count" }, ["Not answered yet."]));
    }
    box.appendChild(el("div", { class: "question-text", html: renderMd(q.question) }));
    if (st && st.n) {
      var last = st.a;
      var lastOpt = (q.options || []).filter(function (o) { return o.letter === last; })[0];
      var ok = last === q.answer;
      box.appendChild(el("div", { class: ok ? "correct-ans" : "your-ans" }, [
        "Your last answer: " + (last ? last + ". " + (lastOpt ? lastOpt.text : "") : "(blank)") + (ok ? " ✓" : ""),
      ]));
    }
    box.appendChild(el("div", { class: "correct-ans" }, ["Correct answer: " + q.answer + ". " + (q.answerText || "")]));
    if (q.explanation) box.appendChild(el("div", { class: "explanation", html: renderMd(q.explanation) }));
    return box;
  }

  function renderHeatmap() {
    var keys = deckKeys();
    var totalQ = 0, done = 0, missed = 0;
    keys.forEach(function (key) {
      var stats = qstatsForDeck(key);
      DECKS[key].questions.forEach(function (q) {
        totalQ++;
        var st = stats[q.id];
        if (st && st.n) { done++; if (st.w > 0) missed++; }
      });
    });

    var intro = el("div", { class: "card" });
    intro.appendChild(el("h2", { class: "section-title" }, ["Question Heatmap"]));
    intro.appendChild(el("div", { class: "count" }, [
      done + " / " + totalQ + " questions answered at least once · " + missed +
        " answered wrong at least once. Click a square to see your answers and the explanation.",
    ]));
    intro.appendChild(renderHeatLegend());
    root.appendChild(intro);

    var cards = el("div", { class: "heat-cards" + (setMode === "quick" ? " two" : "") });
    root.appendChild(cards);
    keys.forEach(function (key) {
      var deck = DECKS[key];
      var stats = qstatsForDeck(key);
      var deckDone = 0;
      deck.questions.forEach(function (q) { if (stats[q.id] && stats[q.id].n) deckDone++; });
      var everMissed = everMissedIds(key).filter(function (id) {
        return deck.questions.some(function (q) { return q.id === id; });
      }).length;
      var toReview = wrongCountForDeck(key);
      var marks = loadMarks(), marked = markedQuestions(key).length;

      var card = el("div", { class: "card heat-card" });
      card.appendChild(el("div", { class: "heat-head" }, [
        el("div", { class: "meta" }, [
          el("div", { class: "name" }, [deck.label]),
          el("div", { class: "count" }, [
            deckDone + " / " + deck.questions.length + " done · " + everMissed + " ever missed · " +
              toReview + " wrong last time",
          ]),
        ]),
        el("div", { class: "heat-actions" }, [
          el("button", {
            class: "secondary", disabled: toReview ? null : "disabled",
            onclick: function () { startWrongReview(key); },
          }, ["Review wrong last time (" + toReview + ")"]),
          el("button", {
            class: "secondary", disabled: everMissed ? null : "disabled",
            onclick: function () { startWeakReview(key); },
          }, ["Review all ever missed (" + everMissed + ")"]),
          el("button", {
            class: "secondary", disabled: marked ? null : "disabled",
            onclick: function () { startMarkedReview(key); },
          }, [icon("star"), "Review marked (" + marked + ")"]),
        ]),
      ]));

      var grid = el("div", { class: "heat-grid" });
      var sel = null;
      deck.questions.forEach(function (q, i) {
        var st = stats[q.id];
        var starred = isMarked(key, q, marks);
        var isSel = state.heatSel && state.heatSel.deck === key && state.heatSel.qid === q.id;
        if (isSel) sel = { q: q, num: i + 1, st: st };
        grid.appendChild(el("button", {
          class: "heat-cell " + heatLevel(st) + (lastWasWrong(st) ? " last-wrong" : "") + (q.isNew ? " is-new" : "") + (isSel ? " selected" : ""),
          title: "Q" + (i + 1) + (q.isNew ? " · new question" : "") + (st && st.n ? " · wrong " + st.w + "/" + st.n : " · not done yet") + (starred ? " · marked" : ""),
          onclick: function () {
            state.heatSel = isSel ? null : { deck: key, qid: q.id };
            render();
          },
        }, [String(i + 1), starred ? cellStar() : null]));
      });
      card.appendChild(grid);
      if (sel) card.appendChild(renderHeatDetail(key, sel.q, sel.num, sel.st));

      // The questions missed most often, worst first.
      var worst = deck.questions
        .map(function (q, i) { return { q: q, num: i + 1, st: stats[q.id] }; })
        .filter(function (x) { return x.st && x.st.w > 0; })
        .sort(function (a, b) { return (b.st.w / b.st.n) - (a.st.w / a.st.n) || b.st.w - a.st.w; })
        .slice(0, 5);
      if (worst.length) {
        var list = el("div", { class: "heat-worst" }, [el("div", { class: "topic-dist-title" }, ["Missed most often"])]);
        worst.forEach(function (x) {
          list.appendChild(el("button", {
            class: "heat-worst-row",
            onclick: function () { state.heatSel = { deck: key, qid: x.q.id }; render(); },
          }, [
            el("span", { class: "heat-swatch " + heatLevel(x.st) }),
            el("span", { class: "heat-worst-num" }, ["Q" + x.num]),
            el("span", { class: "heat-worst-text" }, [String(x.q.question || "").replace(/[*_`#>\[\]]/g, "").slice(0, 110)]),
            el("span", { class: "heat-worst-rate" }, [x.st.w + "/" + x.st.n + " wrong"]),
          ]));
        });
        card.appendChild(list);
      }
      if (sel) card.classList.add("open");
      cards.appendChild(card);
    });
  }

  function renderNavTabs() {
    var tabs = [
      { key: "home", icon: "practice", label: "Practice" },
      { key: "overview", icon: "chart", label: "Overview" },
      { key: "heatmap", icon: "flame", label: "Heatmap" },
      { key: "overall", icon: "trophy", label: "Overall" },
    ];
    var nav = el("nav", { class: "nav-tabs" }, tabs.map(function (t) {
      return el("button", {
        class: "nav-tab" + (state.screen === t.key ? " active" : ""),
        "aria-current": state.screen === t.key ? "page" : null,
        onclick: function () { state.screen = t.key; render(); window.scrollTo(0, 0); },
      }, [icon(t.icon), t.label]);
    }));
    window.UI.slidingThumb("nav", nav);
    return el("div", { class: "nav-row-top" }, [nav, renderSetModeSwitch()]);
  }

  function pctOf(st) { return st && st.total > 0 ? Math.round((st.correct / st.total) * 100) : null; }
  function scoreClass(pct) { return pct === null ? "empty" : pct >= 80 ? "good" : pct >= 60 ? "warn" : "bad"; }

  function addScores(into, from) {
    Object.keys(from || {}).forEach(function (k) {
      if (!into[k]) into[k] = { correct: 0, total: 0 };
      into[k].correct += from[k].correct || 0;
      into[k].total += from[k].total || 0;
    });
    return into;
  }

  // Overview of everything done for the current exam: totals, strengths/weaknesses, trend, per set.
  function emptyState(title, text) {
    return el("div", { class: "empty" }, [
      el("div", { class: "empty-icon" }, [icon("exam")]),
      el("h2", {}, [title]),
      el("p", { class: "count" }, [text]),
      el("button", { class: "primary", onclick: function () { state.screen = "home"; render(); window.scrollTo(0, 0); } }, ["Choose a set"]),
    ]);
  }

  function renderOverview() {
    var records = historyForExam(currentExam); // oldest -> newest
    var blueprint = EXAM_META.blueprint || [];
    var info = EXAM_META.examInfo || {};
    var passPct = info.passingScorePct || null;

    if (records.length === 0) {
      root.appendChild(el("div", { class: "card" }, [
        emptyState("No finished attempts yet", "Finish a quiz and your results show up here."),
      ]));
      return;
    }

    // All-time per section: cumulative topic stats (they include attempts from before per-attempt sections).
    var allTime = {};
    deckKeys().forEach(function (key) { addScores(allTime, topicStatsForDeck(key)); });
    // Recent per section: the last 10 attempts that recorded section scores.
    var withSections = records.filter(function (r) { return r.sections; });
    var recentRuns = withSections.slice(-10);
    var recent = {};
    recentRuns.forEach(function (r) { addScores(recent, r.sections); });

    var totalQuestions = 0, totalCorrect = 0, totalMs = 0;
    records.forEach(function (r) { totalQuestions += r.total; totalCorrect += r.correct; totalMs += r.elapsedMs || 0; });
    var last10 = records.slice(-10);
    var avgLast10 = Math.round(last10.reduce(function (a, r) { return a + r.pct; }, 0) / last10.length);
    var best = Math.max.apply(null, records.map(function (r) { return r.pct; }));

    // Readiness: all-time section accuracy weighted by the real exam's section weights.
    var weighted = 0, covered = 0;
    blueprint.forEach(function (sec) {
      var p = pctOf(allTime[sec.key]);
      if (p !== null) { weighted += p * sec.weight; covered += sec.weight; }
    });
    var readiness = covered > 0 ? Math.round(weighted / covered) : null;

    // KPIs
    function kpi(label, value, sub, cls) {
      return el("div", { class: "kpi" }, [
        el("div", { class: "kpi-label" }, [label]),
        el("div", { class: "kpi-value " + (cls || "") }, [value]),
        sub ? el("div", { class: "kpi-sub" }, [sub]) : null,
      ]);
    }
    var kpiCard = el("div", { class: "card" }, [
      el("h2", { class: "section-title" }, ["Overview"]),
      el("div", { class: "kpi-grid" }, [
        kpi("Readiness (weighted)", readiness === null ? "–" : readiness + "%",
          passPct ? "pass mark " + passPct + "%" : null,
          readiness === null ? "" : passPct && readiness >= passPct ? "good" : "bad"),
        kpi("Average, last " + last10.length, avgLast10 + "%", "best " + best + "%", scoreClass(avgLast10)),
        kpi("Finished attempts", String(records.length), (Object.keys(EXAMS).length > 1 ? "this exam" : null)),
        kpi("Questions answered", String(totalQuestions),
          Math.round((totalCorrect / Math.max(1, totalQuestions)) * 100) + "% correct overall"),
        kpi("Study time", formatTime(totalMs), null),
      ]),
    ]);
    root.appendChild(kpiCard);

    // Strengths & weaknesses
    var rows = blueprint.map(function (sec) {
      var all = pctOf(allTime[sec.key]);
      var rec = pctOf(recent[sec.key]);
      return {
        sec: sec, all: all, rec: rec,
        allSt: allTime[sec.key], recSt: recent[sec.key],
        // how many exam points this section is costing you: weight x share answered wrong
        priority: all === null ? sec.weight : sec.weight * (100 - all) / 100,
      };
    });
    var scored = rows.filter(function (r) { return r.all !== null; });
    var strongest = scored.slice().sort(function (a, b) { return b.all - a.all; })[0];
    var weakest = scored.slice().sort(function (a, b) { return a.all - b.all; })[0];

    var secCard = el("div", { class: "card" });
    secCard.appendChild(el("h2", { class: "section-title" }, ["Strengths & Weaknesses by Section"]));
    var chart = el("div", { class: "chart" });
    rows.forEach(function (r) {
      var trend = null;
      if (r.rec !== null && r.all !== null && r.rec !== r.all) {
        var up = r.rec > r.all;
        trend = el("span", { class: "trend " + (up ? "up" : "down") },
          [(up ? "▲ " : "▼ ") + "last 10: " + r.rec + "%"]);
      }
      var tag = null;
      if (scored.length > 1 && r === strongest) tag = el("span", { class: "tag-mini good" }, ["Strongest"]);
      if (scored.length > 1 && r === weakest) tag = el("span", { class: "tag-mini bad" }, ["Weakest"]);
      chart.appendChild(
        el("div", { class: "chart-row" }, [
          el("div", { class: "chart-label" }, [
            r.sec.label, tag,
            el("span", { class: "chart-weight" }, [r.sec.weight + "% of exam"]),
          ]),
          el("div", { class: "chart-bar-track" }, [
            el("div", { class: "chart-bar " + scoreClass(r.all), style: "width:" + (r.all || 0) + "%" }),
            passPct ? el("div", { class: "chart-pass-mark", style: "left:" + passPct + "%", title: "Pass mark " + passPct + "%" }) : null,
          ]),
          el("div", { class: "chart-value" }, [
            r.all === null ? "No data yet" : r.all + "% (" + r.allSt.correct + "/" + r.allSt.total + ")",
            trend,
          ]),
        ])
      );
    });
    secCard.appendChild(chart);

    var focus = rows
      .filter(function (r) { return r.all === null || r.all < 80; })
      .sort(function (a, b) { return b.priority - a.priority; })
      .slice(0, 2);
    if (focus.length) {
      secCard.appendChild(el("div", { class: "weighted-score" }, [
        "Focus next on: ",
        el("strong", {}, [focus.map(function (r) { return r.sec.label; }).join(" and ")]),
        " (biggest share of exam points still being lost).",
      ]));
    }
    secCard.appendChild(el("div", { class: "chart-hint" }, [
      "Bars: all attempts for this exam. ▲/▼ compares your last 10 attempts with the all-time score. " +
        "The line marks the pass score.",
    ]));
    root.appendChild(secCard);

    // Score trend
    var trendCard = el("div", { class: "card" });
    trendCard.appendChild(el("h2", { class: "section-title" }, ["Score Trend (last " + Math.min(30, records.length) + " attempts)"]));
    var spark = el("div", { class: "sparkline tall" });
    records.slice(-30).forEach(function (r) {
      var deck = DECKS[r.deckKey];
      spark.appendChild(el("div", {
        class: "spark-bar " + scoreClass(r.pct),
        style: "height:" + Math.max(6, r.pct) + "%",
        title: formatDate(r.finishedAt) + " · " + (deck ? deck.label : r.deckKey) + " · " + r.pct + "% (" + r.correct + "/" + r.total + ")",
      }));
    });
    trendCard.appendChild(spark);
    root.appendChild(trendCard);

    // Per question set
    var setCard = el("div", { class: "card" });
    setCard.appendChild(el("h2", { class: "section-title" }, ["By Question Set"]));
    var table = el("table", { class: "summary-table" });
    table.appendChild(el("thead", {}, [el("tr", {}, ["Set", "Attempts", "Best", "Latest", "Average", "To review", "Last taken"]
      .map(function (h) { return el("th", {}, [h]); }))]));
    var tbody = el("tbody");
    deckKeys().forEach(function (key) {
      var recs = records.filter(function (r) { return r.deckKey === key; });
      var unfinished = loadInProgress(slotKeyFor(currentExam, key, ""));
      if (recs.length === 0 && !unfinished) return;
      var cells;
      if (recs.length) {
        var latest = recs[recs.length - 1];
        var avg = Math.round(recs.reduce(function (a, r) { return a + r.pct; }, 0) / recs.length);
        var bestPct = Math.max.apply(null, recs.map(function (r) { return r.pct; }));
        cells = [String(recs.length),
          el("span", { class: "pct " + scoreClass(bestPct) }, [bestPct + "%"]),
          el("span", { class: "pct " + scoreClass(latest.pct) }, [latest.pct + "%"]),
          avg + "%", String(wrongCountForDeck(key) || "–"), formatDate(latest.finishedAt)];
      } else {
        cells = ["0", "–", "–", "–", String(wrongCountForDeck(key) || "–"), "–"];
      }
      tbody.appendChild(el("tr", {}, [
        el("td", {}, [DECKS[key].label, unfinished ? el("span", { class: "tag-mini warn" }, ["unfinished"]) : null]),
      ].concat(cells.map(function (c) { return el("td", {}, [c]); }))));
    });
    table.appendChild(tbody);
    setCard.appendChild(el("div", { class: "table-wrap" }, [table]));
    root.appendChild(setCard);

    // Recent attempts with their own section breakdown
    var recentCard = el("div", { class: "card" });
    recentCard.appendChild(el("h2", { class: "section-title" }, ["Recent Attempts"]));
    var list = el("div", { class: "attempt-list" });
    records.slice(-15).reverse().forEach(function (r) {
      var deck = DECKS[r.deckKey];
      var secs = blueprint.filter(function (sec) { return r.sections && r.sections[sec.key]; }).map(function (sec) {
        var p = pctOf(r.sections[sec.key]);
        return el("span", { class: "sec-chip " + scoreClass(p), title: sec.label + ": " + r.sections[sec.key].correct + "/" + r.sections[sec.key].total }, [
          sec.label + " " + p + "%",
        ]);
      });
      list.appendChild(el("div", { class: "attempt-row" }, [
        el("div", { class: "attempt-head" }, [
          el("span", { class: "pct " + scoreClass(r.pct) }, [r.pct + "%"]),
          el("span", { class: "name" }, [(deck ? deck.label : r.deckKey) + (r.isWrongReview ? " · Review" : "")]),
          el("span", { class: "count" }, [
            r.correct + "/" + r.total + " · " + (r.mode === "exam" ? "Exam" : "Practice") + " · " +
              formatTime(r.elapsedMs || 0) + " · " + formatDate(r.finishedAt),
          ]),
        ]),
        secs.length ? el("div", { class: "sec-chips" }, secs) : null,
      ]));
    });
    recentCard.appendChild(list);
    root.appendChild(recentCard);

    var historyCard = renderHistoryCard();
    if (historyCard) root.appendChild(historyCard);
  }

  // Section scores of one attempt; null for old attempts that kept neither scores nor answers.
  function attemptSections(r) {
    if (r.sections || !r.answers) return r.sections || null;
    var out = {};
    r.answers.forEach(function (a) {
      var st = out[a.s || "_other"] = out[a.s || "_other"] || { correct: 0, total: 0 };
      st.total++;
      if (a.c) st.correct++;
    });
    return out;
  }

  // Both set modes together: the average of every set done so far, and one chart by exam section.
  function renderOverall() {
    var decks = EXAMS[currentExam].decks;
    var passPct = (EXAM_META.examInfo || {}).passingScorePct || null;
    var scores = {}; // deckKey -> [pct, ...]
    var sections = {}, skipped = 0;
    loadHistory().forEach(function (r) {
      if (r.examKey !== currentExam || r.isWrongReview || !decks[r.deckKey]) return;
      (scores[r.deckKey] = scores[r.deckKey] || []).push(r.pct);
      var secs = attemptSections(r);
      if (secs) addScores(sections, secs);
      else skipped++;
    });
    function mean(list) { return list.reduce(function (a, b) { return a + b; }, 0) / list.length; }
    var done = Object.keys(scores);

    var card = el("div", { class: "card" }, [el("h2", { class: "section-title" }, ["Overall · 60 questions + " + QUICK_NAME])]);
    root.appendChild(card);
    if (done.length === 0) {
      card.innerHTML = "";
      card.appendChild(emptyState("No finished sets yet", "Finish one in either mode and your scores show up here."));
      return;
    }
    var overall = Math.round(mean(done.map(function (key) { return mean(scores[key]); })));
    card.appendChild(el("div", { class: "overall-avg" }, [
      window.UI.ring(overall, scoreClass(overall)),
      " average of " + done.length + (done.length === 1 ? " set" : " sets"),
    ]));
    card.appendChild(el("div", { class: "chart one-line" }, (EXAM_META.blueprint || []).map(function (sec) {
      var st = sections[sec.key], pct = pctOf(st);
      return el("div", { class: "chart-row" }, [
        el("div", { class: "chart-label" }, [sec.label, el("span", { class: "chart-weight" }, [sec.weight + "% of exam"])]),
        el("div", { class: "chart-bar-track" }, [
          el("div", { class: "chart-bar " + scoreClass(pct), style: "width:" + (pct || 0) + "%" }),
          passPct ? el("div", { class: "chart-pass-mark", style: "left:" + passPct + "%", title: "Pass mark " + passPct + "%" }) : null,
        ]),
        el("div", { class: "chart-value" }, [pct === null ? "No data yet" : pct + "% (" + st.correct + "/" + st.total + ")"]),
      ]);
    })));
    card.appendChild(el("div", { class: "chart-hint" }, [
      "Bars: correct answers per exam section, all attempts in both modes. Wrong-answer reviews are not counted." +
        (passPct ? " The line marks the pass score (" + passPct + "%)." : "") +
        (skipped ? " " + skipped + " old attempt" + (skipped === 1 ? " has" : "s have") + " no section data and only count in the average." : ""),
    ]));
  }

  function savedProgressDeck(snap) {
    if (!snap) return null;
    var exam = EXAMS[snap.examKey || currentExam];
    return exam && exam.decks ? exam.decks[snap.deckKey] || null : null;
  }

  function runKindLabel(kind) {
    return kind === "review" ? " · Wrong-Answer Review" : kind === "retry" ? " · Retry wrong answers" :
      kind === "weak" ? " · Every question ever missed" : kind === "marked" ? " · Marked questions" : "";
  }

  function renderSavesCard() {
    var saves = savesList().filter(function (snap) { return savedProgressDeck(snap); });
    if (saves.length === 0) return null;
    var card = el("div", { class: "card resume-card" });
    card.appendChild(
      el("div", { class: "card-head" }, [
        el("h2", {
          class: "section-title",
          title: "Saves are removed automatically after 30 days (after 1 day if nothing was answered), and only the newest " +
            SAVE_MAX_COUNT + " across all exams are kept.",
        }, ["Unfinished Quizzes (" + saves.length + ")"]),
        saves.length > 1
          ? el("button", {
              class: "ghost",
              onclick: function () {
                if (confirm("Discard all " + saves.length + " unfinished quizzes?")) { clearAllSaves(); render(); }
              },
            }, ["Discard all"])
          : null,
      ])
    );
    var list = el("div", { class: "save-list" });
    saves.forEach(function (snap) {
      var deck = savedProgressDeck(snap);
      var total = snap.questions.length;
      var answered = answeredCount(snap);
      list.appendChild(
        el("div", { class: "save-row" }, [
          el("div", { class: "meta" }, [
            el("div", { class: "name" }, [
              deck.label + runKindLabel(snap.runKind || (snap.isWrongReview ? "review" : "")),
            ]),
            el("div", { class: "count" }, [
              answered + "/" + total + " answered · at question " + ((snap.current || 0) + 1) +
                " · " + (snap.mode === "exam" ? "Exam" : "Practice") +
                " · " + formatTime(snap.elapsedMs || 0) + " spent · saved " + formatDate(snap.savedAt),
            ]),
            el("div", { class: "save-progress" }, [
              el("div", { style: "width:" + Math.round((answered / Math.max(1, total)) * 100) + "%" }),
            ]),
          ]),
          el("button", { class: "secondary", onclick: function () { resumeInProgress(snap.slotKey); } }, ["Resume"]),
          el("button", { class: "ghost", onclick: function () { clearInProgress(snap.slotKey); render(); } }, ["Discard"]),
        ])
      );
    });
    card.appendChild(list);
    return card;
  }

  // Finished runs of each set in the current exam, without wrong-answer reviews: deckKey -> [record]
  function runsByDeck() {
    var out = {};
    historyForExam(currentExam).forEach(function (r) {
      if (!r.isWrongReview) (out[r.deckKey] = out[r.deckKey] || []).push(r);
    });
    return out;
  }

  // The sets in groups, so a long list stays easy to scan.
  function deckGroups() {
    var groups = [];
    deckKeys().forEach(function (key) {
      var name = /freecram/i.test(DECKS[key].label) ? "FreeCram" : /master/i.test(key) ? "Master" : "Practice exams";
      var g = groups.filter(function (x) { return x.name === name; })[0];
      if (!g) groups.push(g = { name: name, keys: [] });
      g.keys.push(key);
    });
    return groups;
  }

  // One set as a small tile. Speed sets start right away; full sets are selected first.
  function renderDeckTile(key, runs, saves) {
    var deck = DECKS[key], quick = isQuickKey(key), total = deck.questions.length;
    var cutAt = deck.label.indexOf(" · ");
    var name = quick ? deck.label.slice(0, cutAt) : shortDeckLabel(deck.label);
    var latest = runs[key] && runs[key][runs[key].length - 1];
    var snap = saves[slotKeyFor(currentExam, key, "")];
    var wrong = wrongCountForDeck(key);
    var info = [];
    if (!quick || total !== QUICK_SIZE) info.push(total + " questions");
    var added = deck.questions.filter(isNewQuestion).length;
    if (added) info.push(added + " new");
    if (wrong) info.push(wrong + " to review");
    var selected = !quick && state.selectedDeck === key;
    return el("button", {
      class: "deck-tile" + (selected ? " selected" : "") + (latest ? " done" : ""),
      title: deck.label,
      "aria-pressed": quick ? null : String(selected),
      onclick: function () {
        if (quick) { startQuickSet(key); window.scrollTo(0, 0); return; }
        state.selectedDeck = key;
        // each set is a full exam, so default to all of its questions (still editable in the start bar)
        state.numQuestions = total;
        render();
      },
    }, [
      el("span", { class: "tile-head" }, [
        el("span", { class: "name" }, [name]),
        snap ? el("span", { class: "tile-badge" }, [answeredCount(snap) + "/" + snap.questions.length]) : null,
        latest ? el("span", { class: "pct " + scoreClass(latest.pct), title: "Latest score" }, [latest.pct + "%"]) : null,
      ]),
      quick ? el("span", { class: "tile-sub" }, [deck.label.slice(cutAt + 3)]) : null,
      info.length ? el("span", { class: "tile-sub" }, [info.join(" · ")]) : null,
    ]);
  }

  function renderSettingsBar() {
    function toggle(field, label) {
      return el("label", { class: "toggle" }, [
        el("input", {
          type: "checkbox",
          checked: state[field] ? "checked" : null,
          onchange: function (e) { state[field] = e.target.checked; },
        }),
        label,
      ]);
    }
    return el("div", { class: "settings-bar" }, [
      window.UI.slidingThumb("mode", el("div", { class: "set-switch full", role: "group", "aria-label": "Answer mode" }, [
        { key: "practice", title: "Practice", desc: "See the answer & explanation right after each question" },
        { key: "exam", title: "Exam", desc: "See results only after submitting" },
      ].map(function (m) {
        return el("button", {
          class: state.mode === m.key ? "active" : "",
          title: m.desc,
          "aria-pressed": String(state.mode === m.key),
          onclick: function () { state.mode = m.key; render(); },
        }, [m.title]);
      }))),
      toggle("shuffleQuestions", "Shuffle questions"),
      toggle("shuffleOptions", "Shuffle answers"),
      state.mode === "practice" ? toggle("hideExplanation", "Hide explanation") : null,
    ]);
  }

  // Full sets: stays at the bottom of the window once a set is selected.
  function renderStartBar() {
    var deck = DECKS[state.selectedDeck];
    return el("div", { class: "start-bar" }, [
      el("div", { class: "name" }, [shortDeckLabel(deck.label)]),
      el("label", { class: "start-count" }, [
        el("input", {
          type: "number",
          min: "1",
          max: String(deck.questions.length),
          value: String(state.numQuestions),
          "aria-label": "Number of questions",
          oninput: function (e) {
            var v = parseInt(e.target.value, 10);
            if (!isNaN(v)) state.numQuestions = v;
          },
        }),
        "/ " + deck.questions.length,
      ]),
      el("button", { class: "primary", onclick: startQuiz }, [icon("play"), "Start quiz"]),
    ]);
  }

  // One chip per set that has questions to review: click to start, ✕ to empty the list.
  function renderReviewCard(title, what, countOf, start, clear) {
    var keys = deckKeys().filter(function (key) { return countOf(key) > 0; });
    if (keys.length === 0) return null;
    return el("div", { class: "card" }, [
      el("h2", { class: "section-title" }, [title]),
      el("div", { class: "review-chips" }, keys.map(function (key) {
        var label = DECKS[key].label;
        var name = isQuickKey(key) ? label.split(" · ")[0] : shortDeckLabel(label);
        return el("div", { class: "review-chip" }, [
          el("button", { title: "Review the " + what + " of " + label, onclick: function () { start(key); window.scrollTo(0, 0); } }, [
            name, el("strong", {}, [String(countOf(key))]),
          ]),
          el("button", {
            class: "chip-clear",
            "aria-label": "Clear the " + what + " of " + label,
            title: "Clear",
            onclick: function () {
              if (confirm("Clear the " + what + " of " + label + "?")) { clear(key); render(); }
            },
          }, [icon("x")]),
        ]);
      })),
    ]);
  }

  function renderWrongCard() {
    return renderReviewCard("Wrong-Answer Review", "wrong answers", wrongCountForDeck, startWrongReview, clearWrongForDeck);
  }

  function renderMarkedCard() {
    return renderReviewCard("Marked Questions", "marked questions",
      function (key) { return markedQuestions(key).length; }, startMarkedReview,
      function (key) { setMarked(key, markedQuestions(key), false); });
  }

  function renderHome() {
    var quick = setMode === "quick";
    var runs = runsByDeck(), saves = loadSaves();
    [renderSavesCard(), quick ? renderQuickStart(runs) : null].forEach(function (c) {
      if (c) root.appendChild(c);
    });

    var card = el("div", { class: "card" }, [renderSettingsBar()]);
    deckGroups().forEach(function (g) {
      var done = g.keys.filter(function (key) { return runs[key]; }).length;
      card.appendChild(el("h2", { class: "section-title group-title" }, [
        g.name, el("span", {}, [done + "/" + g.keys.length + " done"]),
      ]));
      card.appendChild(el("div", { class: "deck-grid" + (quick ? " quick" : "") }, g.keys.map(function (key) {
        return renderDeckTile(key, runs, saves);
      })));
    });
    root.appendChild(card);

    [renderMarkedCard(), renderWrongCard()].forEach(function (c) { if (c) root.appendChild(c); });

    var info = EXAM_META.examInfo || {};
    if (info.totalQuestions) {
      root.appendChild(
        el("footer", { class: "hint" }, [
          (info.unofficial ? "Not an official exam. Suggested: " : "Real exam: ") + info.totalQuestions + " multiple-choice questions" +
            (info.unscoredQuestions ? " (plus up to " + info.unscoredQuestions + " unscored questions)" : "") +
            ", " + info.durationMinutes + " minutes, minimum passing score " + info.passingScorePct + "%.",
        ])
      );
    }
    if (!quick && DECKS[state.selectedDeck]) root.appendChild(renderStartBar());
  }

  // The first speed set not finished yet, in list order; null when all are done.
  function nextQuickKey(runs) {
    return deckKeys().filter(function (key) { return !runs[key]; })[0] || null;
  }

  // Continues the set's unfinished attempt if there is one.
  function startQuickSet(key) {
    var slot = slotKeyFor(currentExam, key, "");
    if (loadInProgress(slot)) { resumeInProgress(slot); return; }
    state.selectedDeck = key;
    startQuiz();
  }

  function renderQuickStart(runs) {
    var keys = deckKeys();
    var next = nextQuickKey(runs);
    var done = keys.filter(function (key) { return runs[key]; }).length;
    return el("div", { class: "card quick-start" }, [
      el("div", { class: "meta" }, [
        el("div", {}, [el("strong", {}, [icon("bolt"), done + " / " + keys.length + " sets done"])]),
        el("div", { class: "save-progress" }, [
          el("div", { style: "width:" + Math.round((done / Math.max(1, keys.length)) * 100) + "%" }),
        ]),
      ]),
      next
        ? el("button", { class: "primary", onclick: function () { startQuickSet(next); window.scrollTo(0, 0); } }, [icon("play"), DECKS[next].label])
        : el("div", { class: "count" }, ["All done. Pick any set to do it again."]),
    ]);
  }

  function startQuiz() {
    if (!state.selectedDeck) return;
    var existing = loadInProgress(slotKeyFor(currentExam, state.selectedDeck, ""));
    if (existing && answeredCount(existing) > 0 &&
        !confirm("This set has an unfinished attempt (" + answeredCount(existing) + "/" + existing.questions.length +
          " answered). Start a new attempt and discard it?")) return;
    var deck = DECKS[state.selectedDeck];
    var pool = deck.questions.slice();
    if (state.shuffleQuestions) pool = shuffle(pool);
    var n = setMode === "quick" ? pool.length : Math.max(1, Math.min(state.numQuestions || pool.length, pool.length));
    pool = pool.slice(0, n);
    state.isWrongReview = false;
    buildQuizFromPool(pool, "");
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
    buildQuizFromPool(pool, "review");
  }

  // Every question of the set that was ever answered wrong, worst first.
  function startWeakReview(deckKey) {
    var deck = DECKS[deckKey];
    if (!deck) return;
    var stats = qstatsForDeck(deckKey);
    var pool = deck.questions.filter(function (q) { return stats[q.id] && stats[q.id].w > 0; });
    if (pool.length === 0) return;
    pool.sort(function (a, b) {
      var x = stats[a.id], y = stats[b.id];
      return (y.w / y.n) - (x.w / x.n) || y.w - x.w;
    });
    if (state.shuffleQuestions) pool = shuffle(pool);
    var existing = loadInProgress(slotKeyFor(currentExam, deckKey, "weak"));
    if (existing && answeredCount(existing) > 0 &&
        !confirm("You have an unfinished review of these questions (" + answeredCount(existing) + "/" +
          existing.questions.length + " answered). Start over and discard it?")) return;
    state.selectedDeck = deckKey;
    state.isWrongReview = true;
    buildQuizFromPool(pool, "weak");
  }

  function startMarkedReview(deckKey) {
    var pool = DECKS[deckKey] ? markedQuestions(deckKey) : [];
    if (pool.length === 0) return;
    if (state.shuffleQuestions) pool = shuffle(pool);
    var existing = loadInProgress(slotKeyFor(currentExam, deckKey, "marked"));
    if (existing && answeredCount(existing) > 0 &&
        !confirm("You have an unfinished review of the marked questions (" + answeredCount(existing) + "/" +
          existing.questions.length + " answered). Start over and discard it?")) return;
    state.selectedDeck = deckKey;
    state.isWrongReview = true; // only some questions: must not count as a score for the whole set
    buildQuizFromPool(pool, "marked");
  }

  function quizQuestion(q, options) {
    return {
      id: q.id,
      section: q.section,
      source: q.source, // speed sets only: which full set the question comes from
      origin: q.origin, // speed sets only: { deck, id } of the question in that full set
      isNew: !!q.isNew,
      examSection: q.examSection,
      question: q.question,
      explanation: q.explanation,
      answer: q.answer,
      answerText: q.answerText,
      options: options,
    };
  }

  function buildQuizFromPool(pool, runKind) {
    state.runKind = runKind || "";
    state.slotKey = slotKeyFor(currentExam, state.selectedDeck, state.runKind);
    state.runId = newId();
    state.questions = pool.map(function (q) {
      return quizQuestion(q, state.shuffleOptions ? shuffle(q.options) : q.options.slice());
    });
    state.current = 0;
    state.answers = {};
    state.locked = {};
    state.screen = "quiz";
    state.navOpen = navOpenAtStart();
    startTimer();
    render();
  }

  function renderQuiz() {
    var idx = state.current;
    var total = state.questions.length;
    var q = state.questions[idx];

    var card = el("div", { class: "card" });

    var progressWrap = el("div", { class: "progress-wrap" }, [
      el("button", { class: "exit-btn", title: "Exit and save progress", onclick: exitAndSaveQuiz }, [icon("x"), "Exit"]),
      el("div", { class: "progress-text" }, ["Question " + (idx + 1) + " / " + total]),
      state.paused ? null : markButton(state.selectedDeck, q, function () {
        render();
        root.querySelector(".mark-btn").focus({ preventScroll: true });
      }),
      el("div", {
        class: "timer" + (state.timerRunStart === null ? " stopped" : ""),
        id: "quiz-timer",
        title: state.timerRunStart === null ? "Timer stopped (it only counts while you are choosing an answer)" : "Answering time",
      }, [formatTimerTime(currentElapsedMs())]),
    ]);
    card.appendChild(progressWrap);
    card.appendChild(el("div", { class: "save-progress quiz-progress", "aria-hidden": "true" }, [
      el("div", { style: "width:" + ((idx + 1) / total) * 100 + "%" }),
    ]));

    if (state.paused) {
      card.appendChild(el("div", { class: "pause-panel" }, [
        el("div", { class: "pause-icon" }, [icon("pause")]),
        el("h2", { class: "section-title" }, ["Paused"]),
        el("p", { class: "count" }, ["No activity for 10 minutes, so the quiz was paused. The idle time is not counted."]),
        el("button", { class: "primary", onclick: resumeFromPause }, [icon("play"), "Resume"]),
      ]));
      root.appendChild(card);
      return;
    }

    if (state.isWrongReview) {
      card.appendChild(el("span", { class: "tag warn" }, [icon(state.runKind === "marked" ? "star" : "retry"), state.runKind === "marked" ? "Marked Questions" : "Wrong-Answer Review"]));
    }
    if (q.section) {
      card.appendChild(el("span", { class: "tag" }, [q.section]));
    }
    if (q.source) card.appendChild(el("span", { class: "tag source" }, [icon("book"), q.source]));
    if (q.isNew) card.appendChild(el("span", { class: "tag new", title: NEW_TITLE }, [icon("sparkle"), "New question"]));

    card.appendChild(el("div", { class: "question-text", html: renderMd(q.question) }));

    var isLocked = !!state.locked[idx];
    var selected = state.answers[idx];

    var optionsWrap = el("div", { class: "options" });
    var canAnswer = !(state.mode === "practice" && isLocked);
    q.options.forEach(function (opt) {
      var cls = "option", mark = null;
      if (selected === opt.letter) cls += " selected";
      if (state.mode === "practice" && isLocked) {
        cls += " disabled";
        if (opt.letter === q.answer) { cls += " correct"; mark = "check"; }
        else if (opt.letter === selected) { cls += " incorrect"; mark = "x"; }
      }
      optionsWrap.appendChild(
        el(
          "div",
          {
            class: cls,
            // not a <button>: the text of an answer must stay selectable
            role: "button",
            tabindex: canAnswer ? "0" : null,
            "aria-pressed": String(selected === opt.letter),
            "aria-disabled": canAnswer ? null : "true",
            onclick: function () { selectOption(idx, opt.letter); },
            onkeydown: function (e) {
              if ((e.key !== "Enter" && e.key !== " ") || !canAnswer) return;
              e.preventDefault();
              selectOption(idx, opt.letter);
              root.querySelector(".nav-row .primary").focus({ preventScroll: true });
            },
          },
          [
            el("div", { class: "letter" }, [opt.letter]),
            el("div", { class: "option-text", html: inlineMd(opt.text) }),
            mark ? icon(mark) : null,
          ]
        )
      );
    });
    card.appendChild(optionsWrap);

    if (state.mode === "practice" && isLocked) {
      var isCorrect = selected === q.answer;
      var explanationChildren = [
        el("span", { class: "label" }, [
          icon(isCorrect ? "check" : "x"),
          el("span", {}, [isCorrect ? "Correct" : "Incorrect. The correct answer is " + q.answer + ". " + q.answerText]),
        ]),
      ];
      if (!state.hideExplanation) {
        explanationChildren.push(el("div", { html: renderMd(q.explanation) }));
      }
      card.appendChild(el("div", { class: "explanation verdict " + (isCorrect ? "good" : "bad") }, explanationChildren));
    }

    var nav = el("div", { class: "nav-row" }, [
      el(
        "button",
        {
          class: "secondary",
          disabled: idx === 0 ? "disabled" : null,
          onclick: goPrev,
        },
        [icon("left"), "Previous"]
      ),
      el("div", { class: "spacer" }),
      nextButton(idx, total),
    ]);
    root.appendChild(el("div", { class: "quiz-layout" + (state.navOpen ? " open" : "") }, [
      el("div", { class: "quiz-main" }, [card, nav]),
      renderQuestionNav(),
    ]));
    placeQuestionNav();
  }

  function isAnswered(idx) { return !!state.answers[idx]; }

  // Exam mode only tells whether a question has an answer, never whether it is right.
  function questionStatus(idx) {
    if (!isAnswered(idx)) return { cls: "h-none", label: "Not answered" };
    if (state.mode !== "practice") return { cls: "q-done", label: "Answered" };
    return state.answers[idx] === state.questions[idx].answer
      ? { cls: "h-good", label: "Correct" }
      : { cls: "h-3", label: "Wrong" };
  }

  // Wide screens show the open list beside the question, so it stays open and is remembered for the
  // next quiz. On small screens it covers the question, so it folds again after each pick.
  var NAV_OPEN_STORAGE_KEY = "mcquiz_navopen_v1";
  function isWideScreen() { return window.matchMedia("(min-width: 901px)").matches; }
  function navOpenAtStart() {
    try { return isWideScreen() && localStorage.getItem(NAV_OPEN_STORAGE_KEY) === "1"; } catch (e) { return false; }
  }
  function toggleQuestionNav() {
    state.navOpen = !state.navOpen;
    if (isWideScreen()) {
      try { localStorage.setItem(NAV_OPEN_STORAGE_KEY, state.navOpen ? "1" : "0"); } catch (e) { /* ignore */ }
    }
    render();
    root.querySelector(".q-nav-toggle").focus({ preventScroll: true });
  }

  // The question list of the running quiz: one square per question, click to go there.
  function renderQuestionNav() {
    var total = state.questions.length;
    var marks = loadMarks(), markedCount = 0;
    var counts = {}, order = state.mode === "practice"
      ? [["h-good", "Correct"], ["h-3", "Wrong"], ["h-none", "Not answered"]]
      : [["q-done", "Answered"], ["h-none", "Not answered"]];
    var grid = el("div", { class: "heat-grid q-nav-grid" }, state.questions.map(function (q, i) {
      var st = questionStatus(i), isCurrent = i === state.current;
      counts[st.cls] = (counts[st.cls] || 0) + 1;
      var starred = isMarked(state.selectedDeck, q, marks);
      if (starred) markedCount++;
      var label = "Question " + (i + 1) + ": " + st.label + (q.isNew ? " · new question" : "") + (starred ? " · marked" : "");
      return el("button", {
        class: "heat-cell " + st.cls + (q.isNew ? " is-new" : "") + (isCurrent ? " selected" : ""),
        title: label,
        "aria-label": label,
        "aria-current": isCurrent ? "true" : null,
        onclick: function () { goToQuestion(i); },
      }, [String(i + 1), starred ? cellStar() : null]);
    }));
    return el("div", { class: "card q-nav" + (state.navOpen ? " open" : "") }, [
      el("button", {
        class: "q-nav-toggle",
        "aria-expanded": state.navOpen ? "true" : "false",
        onclick: toggleQuestionNav,
      }, [
        el("span", {}, ["Questions"]),
        el("span", { class: "q-nav-count" }, [(total - (counts["h-none"] || 0)) + " / " + total + " answered"]),
      ]),
      el("div", { class: "heat-legend" }, order.map(function (it) {
        return el("span", { class: "heat-legend-item" }, [
          el("span", { class: "heat-swatch " + it[0] }), it[1] + ": " + (counts[it[0]] || 0),
        ]);
      }).concat(state.questions.some(isNewQuestion) ? [newLegendItem()] : []).concat(markedCount
        ? [el("span", { class: "heat-legend-item" }, [el("span", { class: "legend-star" }, ["★"]), "Marked: " + markedCount])] : [])),
      grid,
    ]);
  }

  // Every render builds a new list: put its scroll position back, and after a move to another
  // question scroll just enough to show that question.
  var navView = { runId: null, idx: -1, top: 0 };
  function placeQuestionNav() {
    var grid = root.querySelector(".q-nav-grid"), cell = grid.querySelector(".selected");
    if (navView.runId !== state.runId) navView = { runId: state.runId, idx: -1, top: 0 };
    grid.scrollTop = navView.top;
    if (cell.offsetParent && navView.idx !== state.current) {
      var box = grid.getBoundingClientRect(), at = cell.getBoundingClientRect(), margin = 8;
      if (at.top < box.top + margin) grid.scrollTop -= box.top + margin - at.top;
      else if (at.bottom > box.bottom - margin) grid.scrollTop += at.bottom - box.bottom + margin;
      navView.idx = state.current;
      navView.top = grid.scrollTop;
    }
    grid.addEventListener("scroll", function () { if (grid.isConnected) navView.top = grid.scrollTop; });
  }

  function goToQuestion(idx) {
    state.current = idx;
    if (!isWideScreen()) state.navOpen = false;
    render();
    window.scrollTo(0, 0);
    var cell = root.querySelector(".q-nav-grid .selected");
    if (cell) cell.focus({ preventScroll: true }); // keyboard users keep their place in the list
  }

  function goPrev() {
    if (state.current === 0) return;
    state.current -= 1;
    render();
  }

  function goNext() {
    var idx = state.current;
    var total = state.questions.length;
    if (idx === total - 1) submitQuiz();
    else { state.current += 1; render(); }
  }

  function nextButton(idx, total) {
    var isLast = idx === total - 1;
    return el(
      "button",
      {
        class: "primary",
        onclick: goNext,
      },
      isLast ? ["Submit", icon("check")] : ["Next", icon("right")]
    );
  }

  function selectOption(idx, letter) {
    if (state.mode === "practice" && state.locked[idx]) return;
    state.answers[idx] = letter;
    if (state.mode === "practice") state.locked[idx] = true;
    render();
  }

  // Questions can be skipped from the list, and a blank one is recorded as wrong: ask first.
  function submitQuiz() {
    var blank = state.questions.filter(function (q, i) { return !isAnswered(i); }).length;
    if (blank && !confirm(blank + (blank === 1 ? " question is" : " questions are") +
      " not answered and will count as wrong. Submit anyway?")) return;
    finishQuiz();
  }

  function finishQuiz() {
    state.finishedMs = currentElapsedMs();
    stopTimer();
    recordQuizResults();
    recordHistory();
    recordTopicStats();
    recordQStats();
    clearInProgress(state.slotKey);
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
    var chart = el("div", { class: "chart one-line" });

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

    var passPct = (EXAM_META.examInfo || {}).passingScorePct || null;

    var hero = el("div", { class: "card score-hero" }, [
      window.UI.ring(pct, scoreClass),
      el("div", { class: "score-side" }, [
        el("h2", {}, [!passPct ? "Quiz finished" : pct >= passPct ? "Above the " + passPct + "% pass mark" : "Below the " + passPct + "% pass mark"]),
        el("dl", { class: "score-stats" }, [
          ["Correct", correct + " / " + total], ["Wrong or blank", String(total - correct)], ["Time spent", formatTime(currentElapsedMs())],
        ].map(function (s) { return el("div", {}, [el("dt", {}, [s[0]]), el("dd", {}, [s[1]])]); })),
      ]),
    ]);
    root.appendChild(hero);

    var next = setMode === "quick" ? nextQuickKey(runsByDeck()) : null;
    var actions = el("div", { class: "row" }, [
      next ? el("button", { class: "primary", onclick: function () { startQuickSet(next); window.scrollTo(0, 0); } },
        [icon("play"), "Next: " + DECKS[next].label]) : null,
      el("button", { class: "secondary", onclick: goHome }, [icon("left"), "Choose another set"]),
      el("button", { class: "secondary", onclick: function () { state.screen = "overview"; render(); window.scrollTo(0, 0); } }, [icon("chart"), "Overview"]),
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
            "Question " + (idx + 1) + (q.source ? " · " + q.source : ""),
            q.isNew ? el("span", { class: "tag-mini new", title: NEW_TITLE }, ["New"]) : null,
            markButton(state.selectedDeck, q),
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
        // Only the explanations of missed questions are open, so the list stays short.
        if (q.explanation) item.appendChild(el("details", { open: isCorrect ? null : "" }, [
          el("summary", {}, ["Explanation"]),
          el("div", { class: "explanation", html: renderMd(q.explanation) }),
        ]));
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
    state.runKind = "retry";
    state.isWrongReview = true; // only the missed questions: must not count as a score for the whole set
    state.slotKey = slotKeyFor(currentExam, state.selectedDeck, "retry");
    state.runId = newId();
    state.questions = wrong;
    state.current = 0;
    state.answers = {};
    state.locked = {};
    state.screen = "quiz";
    state.navOpen = navOpenAtStart();
    startTimer();
    render();
  }

  document.addEventListener("keydown", function (e) {
    if (state.screen !== "quiz") return;
    if (state.paused) {
      if (e.key === "Enter" || e.key === " ") { e.preventDefault(); resumeFromPause(); }
      return;
    }
    var tag = e.target && e.target.tagName;
    if (tag === "INPUT" || tag === "TEXTAREA") return;
    if (e.key === "ArrowRight") {
      e.preventDefault();
      goNext();
    } else if (e.key === "ArrowLeft") {
      e.preventDefault();
      goPrev();
    } else if (e.key.toLowerCase() === "m" && !e.ctrlKey && !e.metaKey && !e.altKey && !e.repeat) {
      e.preventDefault();
      root.querySelector(".mark-btn").click();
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

  runSavesCleanup();
  initQStats();
  initScopedStores();
  initSyncBase();
  render();
  if (currentUser()) syncNow();
})();
