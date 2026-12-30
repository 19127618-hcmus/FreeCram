// Draws a lab page: exercises the reader does in their own Salesforce org, each with input, expected output and a check.
// The labs are in personalization-story.js and intelligence-story.js, which call Lab.start(course).
// course: key, title, intro, notes, map (study map to link to), where (labels of the places a lab can be done), labs, out, more.
// lab: id, name, where (key of course.where), goal, need, steps, input ([title, text to copy, optional explanation]),
//   files (names in labs/), out (text), outTable (rows), checks, fixes ([problem, what to do]), src ([name, address]),
//   route (optional: function(answers) -> { ok, text } that replaces the usual verdict).
// Every shown text is "English|Vietnamese", so no text may contain "|" itself.
//
// Kinds of check. Each judges what the reader typed; nothing here can see the org.
//   num:   want, traps ([wrong value, likely cause])
//   text:  want (RegExp), traps ([RegExp, likely cause])
//   pick:  opts ([answer, right?, why])
//   table: want ({ label: [numbers in order] }), traps ([{ same shape }, likely cause]), extra ([RegExp, likely cause])
//   order: want ([[id, name], ...] in order), min (how many are enough), skip (ids that may appear anywhere), traps ([id, cause])
//   json:  test(object, tools) -> { ok, text }
//   tick:  items
(function () {
  "use strict";

  var LANG_KEY = "mcquiz_study_lang_v1"; // shared with the study maps
  var lang = "en";
  try { if (localStorage.getItem(LANG_KEY) === "vi") lang = "vi"; } catch (e) { /* ignore */ }
  function t(s) { var p = s.split("|"); return lang === "vi" && p.length > 1 ? p[1] : p[0]; }
  function esc(s) { return String(s).replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;").replace(/"/g, "&quot;"); }
  function $(sel, root) { return (root || document).querySelector(sel); }
  function all(sel, root) { return Array.prototype.slice.call((root || document).querySelectorAll(sel)); }

  // ---------- Judging ----------

  // "1,250", "1.250", "1 250" and "1250.00" can all mean 1250: every reading of the text is tried.
  function readings(s) {
    s = String(s).replace(/[$%\s\u00a0"']/g, "");
    if (/^-?\d+(\.\d+)?e[+-]?\d+$/i.test(s)) return [Number(s)];
    if (!/^-?[\d.,]*\d[\d.,]*$/.test(s)) return [];
    var out = [Number(s.replace(/,/g, "")), Number(s.replace(/\./g, "").replace(",", "."))];
    if (/^-?\d{1,3}([.,]\d{3})+$/.test(s)) out.push(Number(s.replace(/[.,]/g, "")));
    return out.filter(function (n) { return !isNaN(n); });
  }
  function same(s, want) { return readings(s).some(function (n) { return Math.abs(n - want) < 0.006; }); }
  // Are these numbers in the text, in this order? Cells may be split by tabs, lines, bars, commas or spaces.
  function inOrder(text, numbers) {
    return [/[\t\n;|]+/, /[\t\n;|\s]+/, /[\t\n;|\s,]+/].some(function (cut) {
      var next = 0;
      text.split(cut).forEach(function (cell) { if (next < numbers.length && same(cell, numbers[next])) next++; });
      return next === numbers.length;
    });
  }
  function find(text, label) {
    var m = new RegExp("(^|[^A-Za-z0-9_-])" + label.replace(/[.*+?^${}()|[\]\\]/g, "\\$&") + "(?![A-Za-z0-9_-])", "i").exec(text);
    return m ? m.index + m[1].length : -1;
  }
  // The text after each label, up to the next label: works for rows as well as for one cell per line.
  function pieces(text, labels) {
    var at = labels.map(function (l) { return [l, find(text, l)]; }).filter(function (x) { return x[1] >= 0; })
      .sort(function (a, b) { return a[1] - b[1]; });
    var out = {};
    at.forEach(function (x, i) { out[x[0]] = text.slice(x[1] + x[0].length, at[i + 1] ? at[i + 1][1] : text.length); });
    return out;
  }
  function tableFits(text, want) {
    var got = pieces(text, Object.keys(want));
    return Object.keys(want).filter(function (l) { return got[l] === undefined || !inOrder(got[l], want[l]); });
  }

  function judgeOrder(c, text) {
    var names = c.want.concat(c.traps.map(function (x) { return x[0]; }), c.skip || []);
    var seen = names.map(function (n) {
      var at = [find(text, n[0]), find(text, n[1])].filter(function (x) { return x >= 0; });
      return [n[0], at.length ? Math.min.apply(null, at) : -1];
    }).filter(function (x) { return x[1] >= 0; }).sort(function (a, b) { return a[1] - b[1]; }).map(function (x) { return x[0]; });
    if (!seen.length) return { ok: false, text: t("None of the lab products are in this text.|Không thấy sản phẩm nào của bài lab trong nội dung này.") };
    var trap = c.traps.filter(function (x) { return seen.indexOf(x[0][0]) >= 0; })[0];
    if (trap) return { ok: false, text: t(trap[1]) };
    var skip = (c.skip || []).map(function (x) { return x[0]; });
    var got = seen.filter(function (x) { return skip.indexOf(x) < 0; });
    var right = c.want.map(function (x) { return x[0]; });
    if (got.length < c.min) return { ok: false, text: t("Only|Mới thấy") + " " + got.length + " " + t("products found, at least " + c.min + " are needed.|sản phẩm, cần ít nhất " + c.min + ".") };
    for (var i = 0; i < got.length; i++) {
      if (got[i] !== right[i]) return { ok: false, text: t("Position|Vị trí") + " " + (i + 1) + " " + t("should be|phải là") + " " + right[i] + ", " + t("yours is|của bạn là") + " " + got[i] + ". " + t("Check that the sort order is Descending.|Kiểm tra Sort Order đã là Descending chưa.") };
    }
    return { ok: true, text: got.length + " " + t("products, in the right order.|sản phẩm, đúng thứ tự.") };
  }

  // -> null when nothing was entered, otherwise { ok, text }
  function judge(c, v) {
    if (c.kind === "tick") {
      var left = c.items.length - c.items.filter(function (x, i) { return v && v[i]; }).length;
      if (left === c.items.length) return null;
      return { ok: !left, text: left ? left + " " + t("not ticked yet.|mục chưa đánh dấu.") : t("All ticked, by your own word.|Đủ các mục, theo xác nhận của bạn.") };
    }
    if (c.kind === "pick") {
      if (v == null) return null; // null: an empty place in the saved list
      return { ok: !!c.opts[v][1], text: t(c.opts[v][2] || "") };
    }
    v = (v || "").trim();
    if (!v) return null;
    var hit;
    if (c.kind === "num") {
      if (same(v, c.want)) return { ok: true, text: t("Matches.|Khớp.") };
      if (!readings(v).length) return { ok: false, text: t("Enter a number only.|Chỉ nhập một con số.") };
      hit = (c.traps || []).filter(function (x) { return same(v, x[0]); })[0];
      return { ok: false, text: hit ? t(hit[1]) : t("This is not the expected number. See the fixes below.|Chưa đúng con số cần có. Xem phần cách sửa bên dưới.") };
    }
    if (c.kind === "text") {
      if (c.want.test(v)) return { ok: true, text: t("Matches.|Khớp.") };
      hit = (c.traps || []).filter(function (x) { return x[0].test(v); })[0];
      return { ok: false, text: hit ? t(hit[1]) : t("This does not match. Compare it letter by letter with the expected output.|Chưa khớp. So từng chữ với kết quả cần có.") };
    }
    if (c.kind === "table") {
      hit = (c.traps || []).filter(function (x) { return !tableFits(v, x[0]).length; })[0];
      if (hit) return { ok: false, text: t(hit[1]) };
      hit = (c.extra || []).filter(function (x) { return x[0].test(v); })[0];
      if (hit) return { ok: false, text: t(hit[1]) };
      var bad = tableFits(v, c.want), total = Object.keys(c.want).length;
      return bad.length ? { ok: false, text: (total - bad.length) + "/" + total + " " + t("rows are right. Missing or different:|dòng đúng. Thiếu hoặc khác:") + " " + bad.join(", ") + "." }
        : { ok: true, text: t("All|Đúng cả") + " " + total + " " + t("rows are right.|dòng.") };
    }
    if (c.kind === "order") return judgeOrder(c, v);
    if (c.kind === "json") {
      var o;
      try { o = JSON.parse(v.slice(v.indexOf("{"), v.lastIndexOf("}") + 1)); } catch (e) {
        return { ok: false, text: t("This is not complete JSON. Copy everything from the first { to the last }.|Đây chưa phải JSON đầy đủ. Copy từ dấu { đầu tiên đến dấu } cuối cùng.") };
      }
      var r = c.test(o, { order: function (rule, text) { return judgeOrder(rule, text); }, t: t });
      return { ok: r.ok, text: t(r.text) };
    }
  }

  // ---------- Progress, kept in this browser only ----------

  var course, KEY, saved = {}; // saved: lab id -> { v: [answers], done, open (result is shown) }
  function load() { try { saved = JSON.parse(localStorage.getItem(KEY)) || {}; } catch (e) { saved = {}; } }
  function keep() { try { localStorage.setItem(KEY, JSON.stringify(saved)); } catch (e) { /* private mode: progress is lost on closing */ } }
  function stateOf(lab) { return saved[lab.id] || (saved[lab.id] = { v: [] }); }
  function isDone(lab) { return !!(saved[lab.id] && saved[lab.id].done); }
  function resultOf(lab) {
    var v = stateOf(lab).v, parts = lab.checks.map(function (c, i) { return judge(c, v[i]); });
    var empty = parts.filter(function (r) { return !r; }).length;
    var r = { parts: parts, empty: empty, ok: !empty && parts.every(function (x) { return x.ok; }) };
    if (lab.route && !empty) { var way = lab.route(v); r.ok = way.ok; r.text = t(way.text); }
    return r;
  }

  // ---------- Drawing ----------

  function codeHTML(title, code, about) {
    return '<div class="copy"><div><b>' + t(title) + '</b><button data-copy>' + t("Copy|Copy") + "</button></div><pre tabindex=\"0\"><code>" + esc(code) + "</code></pre></div>" +
      (about ? '<p class="small">' + t(about) + "</p>" : "");
  }

  function checkHTML(lab, i) {
    var c = lab.checks[i], v = stateOf(lab).v[i], id = lab.id + "-" + i, at = ' data-check="' + i + '"';
    if (c.kind === "tick") {
      return "<fieldset><legend>" + t(c.q) + "</legend>" + c.items.map(function (x, n) {
        return '<label class="tick"><input type="checkbox"' + at + ' data-n="' + n + '"' + (v && v[n] ? " checked" : "") + "><span>" + t(x) + "</span></label>";
      }).join("") + "</fieldset>";
    }
    if (c.kind === "pick") {
      return "<fieldset><legend>" + t(c.q) + "</legend>" + c.opts.map(function (o, n) {
        return '<label class="tick"><input type="radio" name="' + id + '"' + at + ' data-n="' + n + '"' + (v === n ? " checked" : "") + "><span>" + t(o[0]) + "</span></label>";
      }).join("") + "</fieldset>";
    }
    var big = c.kind === "table" || c.kind === "json" || c.kind === "order";
    return '<div class="field"><label for="' + id + '">' + t(c.q) + "</label>" + (big
      ? '<textarea id="' + id + '" rows="5" spellcheck="false" autocapitalize="off"' + at + ' placeholder="' + t("Paste the result here|Dán kết quả vào đây") + '">' + esc(v || "") + "</textarea>"
      : '<input id="' + id + '" type="text" autocomplete="off" autocapitalize="off" spellcheck="false"' + (c.kind === "num" ? ' inputmode="decimal"' : "") + at + ' value="' + esc(v || "") + '">') + "</div>";
  }

  function verdictHTML(lab) {
    if (!stateOf(lab).open) return "";
    var r = resultOf(lab);
    var head = r.empty && !lab.checks.some(function (c, i) { return r.parts[i] && !r.parts[i].ok; })
      ? t("Not finished: fill in every box.|Chưa xong: điền đủ các ô.")
      : r.ok ? t("Pass|Đạt") : t("Not yet|Chưa đạt");
    return '<div class="verdict ' + (r.ok ? "ok" : "no") + '"><b>' + head + "</b>" + (r.text ? "<p>" + r.text + "</p>" : "") +
      (r.text && r.ok ? "" : "<ul>" + r.parts.map(function (p, i) {
        return p && !p.text ? "" : '<li class="' + (!p ? "wait" : p.ok ? "ok" : "no") + '">' + (r.parts.length > 1 ? "<span>" + t(lab.checks[i].q) + "</span> " : "") + (p ? p.text : t("Empty.|Còn trống.")) + "</li>";
      }).join("") + "</ul>") + "</div>";
  }

  function labHTML(lab, n) {
    return '<section class="chap" id="' + lab.id + '"><p class="when" data-where="' + lab.where + '">' + t(course.where[lab.where]) + "</p><h2>" + (n + 1) + ". " + t(lab.name) + '</h2><p class="lead">' + t(lab.goal) + "</p>" +
      "<h3>" + t("Before you start|Cần có trước") + "</h3><p>" + t(lab.need) + "</p>" +
      "<h3>" + t("Steps|Các bước") + "</h3><ol>" + lab.steps.map(function (s) { return "<li>" + t(s) + "</li>"; }).join("") + "</ol>" +
      (lab.files || lab.input ? "<h3>Input</h3>" : "") +
      (lab.files ? '<p class="files">' + lab.files.map(function (f) { return '<a href="labs/' + f + '" download>' + f + "</a>"; }).join("") + "</p>" : "") +
      (lab.input || []).map(function (x) { return codeHTML(x[0], x[1], x[2]); }).join("") +
      "<h3>" + t("Expected output|Output cần thấy") + "</h3><p>" + t(lab.out) + "</p>" +
      (lab.outTable ? '<div class="wide"><table>' + lab.outTable.map(function (row, k) {
        return "<tr>" + row.map(function (x) { return k ? "<td>" + t(String(x)) + "</td>" : '<th scope="col">' + t(x) + "</th>"; }).join("") + "</tr>";
      }).join("") + "</table></div>" : "") +
      '<form class="ask" data-lab="' + lab.id + '"><h3>' + t("Check your work|Kiểm tra bài") + "</h3>" + lab.checks.map(function (c, i) { return checkHTML(lab, i); }).join("") +
      '<div class="acts"><button class="main">' + t("Check|Kiểm tra") + '</button><button type="button" data-chat>' + t("Copy my result for Claude|Copy kết quả để gửi Claude") + '</button><button type="button" data-clear>' + t("Clear|Làm lại") + "</button></div>" +
      '<div class="result" aria-live="polite">' + verdictHTML(lab) + "</div></form>" +
      "<h3>" + t("If it does not match|Nếu chưa đúng") + '</h3><dl class="fns">' + lab.fixes.map(function (f) { return "<div><dt>" + t(f[0]) + "</dt><dd>" + t(f[1]) + "</dd></div>"; }).join("") + "</dl>" +
      '<p class="small">' + t("Steps taken from:|Các bước lấy từ:") + " " + lab.src.map(function (s) { return '<a href="' + s[1] + '" target="_blank" rel="noopener">' + s[0] + "</a>"; }).join(", ") + "</p></section>";
  }

  function progressHTML() {
    var done = course.labs.filter(isDone).length, next = course.labs.filter(function (l) { return !isDone(l); })[0];
    return "<b>" + done + "/" + course.labs.length + " " + t("done|bài đạt") + '</b><progress max="' + course.labs.length + '" value="' + done + '"></progress>' +
      (next ? '<a href="#' + next.id + '">' + t(done ? "Continue:|Làm tiếp:" : "Start:|Bắt đầu:") + " " + t(next.name) + "</a>" : "<span>" + t("You finished every lab.|Bạn đã xong mọi bài.") + "</span>");
  }
  function drawProgress() {
    $(".progress").innerHTML = progressHTML();
    course.labs.forEach(function (l) {
      var a = $('nav a[href="#' + l.id + '"]');
      a.classList.toggle("done", isDone(l));
      $(".sr", a).textContent = isDone(l) ? t(" (passed)| (đạt)") : "";
    });
  }

  function render() {
    document.documentElement.lang = lang;
    all("#lang span").forEach(function (s) { s.classList.toggle("on", s.lang === lang); });
    $("#lang").setAttribute("aria-label", t("Switch to Vietnamese|Chuyển sang tiếng Anh"));
    $("#home span").textContent = t("All lessons|Tất cả bài học");
    $("#home").setAttribute("aria-label", t("All lessons|Tất cả bài học"));
    var links = course.labs.map(function (l) { return '<li><a href="#' + l.id + '"><span>' + t(l.name) + '<span class="sr"></span></span></a></li>'; }).join("") +
      '<li class="last"><a href="#out">' + t("What is not here|Phần không có ở đây") + "</a></li>";
    $("main").innerHTML = '<div class="say"><h1>' + t(course.title) + "</h1><p>" + t(course.intro) + '</p><ul class="notes">' + course.notes.map(function (x) { return "<li>" + t(x) + "</li>"; }).join("") + "</ul></div>" +
      '<div class="progress"></div>' +
      '<div class="body"><nav aria-label="' + t("Labs|Các bài") + '"><ol>' + links + "</ol></nav><div>" + course.labs.map(labHTML).join("") +
      '<section class="chap" id="out"><h2>' + t("What is not here, and why|Phần không có ở đây, và vì sao") + '</h2><dl class="fns">' +
      course.out.map(function (f) { return "<div><dt>" + t(f[0]) + "</dt><dd>" + t(f[1]) + "</dd></div>"; }).join("") + '</dl><p class="deep">' +
      course.more.map(function (m) { return '<a href="' + m[1] + '">' + t(m[0]) + "</a>"; }).join("") + "</p></section></div></div>";
    drawProgress();
    follow();
  }

  // Marks the lab being read in the list at the side.
  var watch;
  function follow() {
    if (watch) watch.disconnect();
    watch = new IntersectionObserver(function (seen) {
      seen.forEach(function (e) {
        if (!e.isIntersecting) return;
        all("nav a").forEach(function (a) {
          if (a.hash === "#" + e.target.id) a.setAttribute("aria-current", "true"); else a.removeAttribute("aria-current");
        });
      });
    }, { rootMargin: "-20% 0px -75% 0px" });
    all(".chap").forEach(function (s) { watch.observe(s); });
  }

  function copy(button, text) {
    var before = button.textContent;
    function say(s) { button.textContent = t(s); setTimeout(function () { button.textContent = before; }, 1600); }
    if (!navigator.clipboard) return say("Select and copy by hand|Hãy bôi đen để copy");
    navigator.clipboard.writeText(text).then(function () { say("Copied|Đã copy"); }, function () { say("Select and copy by hand|Hãy bôi đen để copy"); });
  }

  // What to paste into the chat, so that Claude can judge it against the expected output.
  function forChat(lab) {
    var v = stateOf(lab).v, r = resultOf(lab);
    return course.key + " / " + lab.id + ": " + t(lab.name) + "\n" + lab.checks.map(function (c, i) {
      var said = c.kind === "tick" ? c.items.map(function (x, n) { return (v[i] && v[i][n] ? "[x] " : "[ ] ") + t(x); }).join("\n")
        : c.kind === "pick" ? (v[i] == null ? "-" : t(c.opts[v[i]][0])) : v[i] || "-";
      return "\n" + t(c.q) + "\n" + said + "\n=> " + (!r.parts[i] ? "-" : (r.parts[i].ok ? "OK" : "X") + " " + r.parts[i].text);
    }).join("\n").replace(/<[^>]+>/g, "");
  }

  function labOf(node) {
    var form = node.closest("form[data-lab]");
    return form && course.labs.filter(function (l) { return l.id === form.dataset.lab; })[0];
  }

  window.Lab = {
    judge: judge, // also used by scripts/check_labs.mjs
    start: function (c) {
      course = c;
      KEY = "passforce_lab_v1_" + c.key;
      load();
      $("#lang").onclick = function () {
        // Stay at the same lab: the two languages do not have the same length.
        var here = all(".chap").filter(function (x) { return x.getBoundingClientRect().top < window.innerHeight / 2; }).pop();
        var top = here && here.getBoundingClientRect().top;
        lang = lang === "vi" ? "en" : "vi";
        try { localStorage.setItem(LANG_KEY, lang); } catch (e) { /* ignore */ }
        render();
        if (here) window.scrollBy({ top: document.getElementById(here.id).getBoundingClientRect().top - top, behavior: "instant" });
      };
      var main = $("main");
      main.addEventListener("input", function (e) {
        var x = e.target, lab = labOf(x);
        if (!lab) return;
        var s = stateOf(lab), i = Number(x.dataset.check);
        if (x.type === "checkbox") { s.v[i] = s.v[i] || {}; s.v[i][x.dataset.n] = x.checked; }
        else s.v[i] = x.type === "radio" ? Number(x.dataset.n) : x.value;
        s.open = s.done = false; // the old verdict was about the old answer
        $(".result", x.form).innerHTML = "";
        keep();
        drawProgress();
      });
      main.addEventListener("submit", function (e) {
        var lab = labOf(e.target), s = stateOf(lab);
        e.preventDefault();
        s.open = true;
        s.done = resultOf(lab).ok;
        $(".result", e.target).innerHTML = verdictHTML(lab);
        keep();
        drawProgress();
      });
      main.addEventListener("click", function (e) {
        var b = e.target.closest("button");
        if (!b) return;
        if (b.hasAttribute("data-copy")) return copy(b, $("code", b.closest(".copy")).textContent);
        if (b.hasAttribute("data-chat")) return copy(b, forChat(labOf(b)));
        if (b.hasAttribute("data-clear")) {
          var form = b.form;
          delete saved[labOf(b).id];
          keep();
          all("textarea, input[type=text]", form).forEach(function (x) { x.value = ""; });
          all("input[type=checkbox], input[type=radio]", form).forEach(function (x) { x.checked = false; });
          $(".result", form).innerHTML = "";
          drawProgress();
        }
      });
      $("#top").appendChild(window.UI.renderThemeSwitch());
      render();
      var target = location.hash && document.getElementById(location.hash.slice(1)); // the labs were not there when the browser looked
      if (target) target.scrollIntoView();
    },
  };
})();
