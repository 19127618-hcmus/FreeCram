// Draws a scenario page: a story in chapters that uses every function of a product once.
// The stories are in personalization-story.js and intelligence-story.js, which call Story.start(story).
// story: title, intro, note, map (the study map to link to), chapters, more. Every text is "English|Vietnamese".
// chapter: name, when, say (what happens), steps, fns ([function, what it does here]), before, after,
// ask ({ q, opts: [[answer, why]], right: number of the right one }), topic (the id of its topic in the study map).
(function () {
  "use strict";

  var LANG_KEY = "mcquiz_study_lang_v1"; // shared with the study maps
  var lang = "en";
  try { if (localStorage.getItem(LANG_KEY) === "vi") lang = "vi"; } catch (e) { /* ignore */ }
  function t(s) { var p = s.split("|"); return lang === "vi" && p.length > 1 ? p[1] : p[0]; }
  function $(sel, root) { return (root || document).querySelector(sel); }
  function all(sel, root) { return Array.prototype.slice.call((root || document).querySelectorAll(sel)); }

  var story, picked = {}; // picked: chapter number -> number of the chosen answer

  function askHTML(c, i) {
    var done = picked[i] !== undefined;
    return "<h3>" + t("Your turn|Đến lượt bạn") + "</h3><p>" + t(c.ask.q) + '</p><div class="opts">' + c.ask.opts.map(function (o, n) {
      var look = !done ? "" : n === c.ask.right ? "right" : n === picked[i] ? "wrong" : "idle";
      return '<button data-ask="' + i + '" data-opt="' + n + '" class="' + look + '" aria-pressed="' + (picked[i] === n) + '">' + t(o[0]) + "</button>";
    }).join("") + '</div><p class="why" aria-live="polite">' + (!done ? "" : "<b>" + (picked[i] === c.ask.right ? t("Right.|Đúng.") : t("Not quite.|Chưa đúng.")) + "</b> " + t(c.ask.opts[picked[i]][1]) +
      (picked[i] === c.ask.right ? "" : " " + t(c.ask.opts[c.ask.right][1]))) + "</p>";
  }

  function chapterHTML(c, i) {
    return '<section class="chap" id="c' + (i + 1) + '"><p class="when">' + t(c.when) + "</p><h2>" + (i + 1) + ". " + t(c.name) + '</h2><p class="lead">' + t(c.say) + "</p>" +
      "<h3>" + t("What you do|Bạn làm gì") + "</h3><ol>" + c.steps.map(function (s) { return "<li>" + t(s) + "</li>"; }).join("") + "</ol>" +
      "<h3>" + t("Functions used here|Chức năng dùng ở đây") + '</h3><dl class="fns">' + c.fns.map(function (f) { return "<div><dt>" + t(f[0]) + "</dt><dd>" + t(f[1]) + "</dd></div>"; }).join("") + "</dl>" +
      '<div class="change"><div><b>' + t("Before|Trước") + "</b><p>" + t(c.before) + '</p></div><div class="now"><b>' + t("After|Sau") + "</b><p>" + t(c.after) + "</p></div></div>" +
      '<div class="ask">' + askHTML(c, i) + "</div>" +
      '<p class="deep"><a href="' + story.map + "#" + c.topic + '">' + t("Read this topic in the study map|Đọc kỹ chủ đề này trong bản đồ") + "</a></p></section>";
  }

  function render() {
    document.documentElement.lang = lang;
    all("#lang span").forEach(function (s) { s.classList.toggle("on", s.lang === lang); });
    $("#lang").setAttribute("aria-label", t("Switch to Vietnamese|Chuyển sang tiếng Anh"));
    $("#home span").textContent = t("All lessons|Tất cả bài học");
    $("#home").setAttribute("aria-label", t("All lessons|Tất cả bài học"));
    var links = story.chapters.map(function (c, i) { return '<li><a href="#c' + (i + 1) + '">' + t(c.name) + "</a></li>"; }).join("") + '<li class="last"><a href="#all">' + t("All functions|Bảng chức năng") + "</a></li>";
    $("main").innerHTML = '<div class="say"><h1>' + t(story.title) + "</h1><p>" + t(story.intro) + '</p><p class="note">' + t(story.note) + "</p></div>" +
      '<div class="body"><nav aria-label="' + t("Chapters|Các chương") + '"><ol>' + links + "</ol></nav><div>" + story.chapters.map(chapterHTML).join("") +
      '<section id="all"><h2>' + t("All functions in one table|Tất cả chức năng trong một bảng") + '</h2><p class="lead">' +
      t("Cover the right side and say what each one does. Not sure? Tap the chapter to go back.|Che cột bên phải rồi tự nói từng chức năng làm gì. Quên thì bấm tên chương để quay lại.") + "</p>" +
      story.chapters.map(function (c, i) {
        return '<div class="group"><a href="#c' + (i + 1) + '">' + (i + 1) + ". " + t(c.name) + '</a><dl class="fns">' + c.fns.map(function (f) { return "<div><dt>" + t(f[0]) + "</dt><dd>" + t(f[1]) + "</dd></div>"; }).join("") + "</dl></div>";
      }).join("") + '<p class="deep">' + story.more.map(function (m) { return '<a href="' + m[1] + '">' + t(m[0]) + "</a>"; }).join("") + "</p></section></div></div>";
    follow();
  }

  // Marks the chapter being read in the list at the side.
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
    all(".chap, #all").forEach(function (s) { watch.observe(s); });
  }

  window.Story = {
    start: function (s) {
      story = s;
      $("#lang").onclick = function () {
        // Stay at the same chapter: the two languages do not have the same length.
        var here = all(".chap, #all").filter(function (x) { return x.getBoundingClientRect().top < window.innerHeight / 2; }).pop();
        var top = here && here.getBoundingClientRect().top;
        lang = lang === "vi" ? "en" : "vi";
        try { localStorage.setItem(LANG_KEY, lang); } catch (e) { /* ignore */ }
        render();
        if (here) window.scrollBy({ top: document.getElementById(here.id).getBoundingClientRect().top - top, behavior: "instant" });
      };
      $("main").addEventListener("click", function (e) {
        var b = e.target.closest("[data-ask]");
        if (!b) return;
        var i = Number(b.dataset.ask), n = Number(b.dataset.opt), box = b.closest(".ask");
        picked[i] = n;
        // Only what changed, so that the focus stays and the answer is read aloud.
        var fresh = document.createElement("div");
        fresh.innerHTML = askHTML(story.chapters[i], i);
        all("button", box).forEach(function (x, k) { var y = all("button", fresh)[k]; x.className = y.className; x.setAttribute("aria-pressed", y.getAttribute("aria-pressed")); });
        $(".why", box).innerHTML = $(".why", fresh).innerHTML;
      });
      $("#top").appendChild(window.UI.renderThemeSwitch());
      render();
      var target = location.hash && document.getElementById(location.hash.slice(1)); // the chapters were not there when the browser looked
      if (target) target.scrollIntoView();
    },
  };
})();
