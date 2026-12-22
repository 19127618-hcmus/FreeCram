// Thin client for the fc_* Postgres functions in supabase/schema.sql (via Supabase's REST API).
(function () {
  "use strict";

  var cfg = window.FREECRAM_CLOUD || {};
  var baseUrl = (cfg.url || "").replace(/\/+$/, "");
  var key = cfg.anonKey || "";
  var enabled = !!(baseUrl && key);

  function rpc(fn, body) {
    var headers = { "Content-Type": "application/json", apikey: key };
    // Legacy anon keys are JWTs and also go in Authorization; new sb_publishable_ keys must not.
    if (key.indexOf("sb_") !== 0) headers.Authorization = "Bearer " + key;
    return fetch(baseUrl + "/rest/v1/rpc/" + fn, {
      method: "POST",
      headers: headers,
      body: JSON.stringify(body),
    }).then(function (res) {
      if (res.ok) return res.json();
      return res.text().then(function (text) {
        var msg = text, code = "";
        try { var body = JSON.parse(text); msg = body.message || text; code = body.code || ""; } catch (e) { /* keep raw text */ }
        var err = new Error(msg || ("HTTP " + res.status));
        err.status = res.status;
        err.code = code; // Postgres errcode, e.g. FC409: the save would lose answers
        throw err;
      });
    });
  }

  window.CloudApi = {
    enabled: enabled,
    // { examKey: { title, label, meta, decks: { deckKey: { label, questions } } } }
    getExams: function () {
      return rpc("fc_get_exams", {});
    },
    // { version, exams } with every question once (see boot.js), or { version } if it is the one sent
    getBank: function (version) {
      return rpc("fc_get_bank", { p_version: version || null });
    },
    // [{ key, kind, title, label, description, pageUrl }] for the start page
    getLessons: function () {
      return rpc("fc_get_lessons", {});
    },
    getUserData: function (username) {
      return rpc("fc_get_user_data", { p_username: username });
    },
    // Signing in: moves what was saved under this browser's device id to the username.
    claimDevice: function (deviceId, username) {
      return rpc("fc_claim_device", { p_device: deviceId, p_username: username });
    },
    pushAttempts: function (username, attempts) {
      return rpc("fc_push_attempts", { p_username: username, p_attempts: attempts });
    },
    putState: function (username, state, updatedAt) {
      return rpc("fc_put_state", { p_username: username, p_state: state, p_updated_at: updatedAt });
    },
    deleteAttempts: function (username, examKey, deckKey, before) {
      return rpc("fc_delete_attempts", {
        p_username: username, p_exam_key: examKey, p_deck_key: deckKey, p_before: before,
      });
    },
  };
})();
