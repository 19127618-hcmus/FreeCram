// The moving parts of learn/together.html. Every text is "English|Vietnamese".
(function () {
  "use strict";

  var LANG_KEY = "mcquiz_study_lang_v1"; // shared with the study maps
  var lang = "en";
  try { if (localStorage.getItem(LANG_KEY) === "vi") lang = "vi"; } catch (e) { /* ignore */ }
  var calm = window.matchMedia("(prefers-reduced-motion: reduce)");
  var $ = function (s, root) { return (root || document).querySelector(s); };
  var $$ = function (s, root) { return Array.from((root || document).querySelectorAll(s)); };
  function t(s) { var p = s.split("|"); return lang === "vi" && p.length > 1 ? p[1] : p[0]; }

  var ICON = {
    af: '<path d="M4 5h16v11H11l-4.500 4v-4H4z"/><path d="M8.500 10.500h.01M12 10.500h.01M15.500 10.500h.01"/>',
    p: '<path d="M4 4h7.500l8.500 8.500-7.500 7.500L4 11.500z"/><circle cx="8.200" cy="8.200" r="1.300"/>',
    mi: '<path d="M4 4v16h16"/><path d="M8.500 16v-4M12.500 16V7M16.500 16v-6"/>',
    d: '<ellipse cx="12" cy="6" rx="7.500" ry="3"/><path d="M4.500 6v12c0 1.700 3.400 3 7.500 3s7.500-1.300 7.500-3V6M4.500 12c0 1.700 3.400 3 7.500 3s7.500-1.300 7.500-3"/>',
    lan: '<circle cx="12" cy="8" r="4"/><path d="M4.500 20.500c.8-4 3.800-6 7.500-6s6.700 2 7.500 6"/>',
    ok: '<path d="M5 12.500l4.500 4.500L19 7.500"/>',
    tent: '<path d="M12 4.500L2.500 19.500h19zM12 11l-3.500 8.500M12 11l3.500 8.500"/>',
    pack: '<path d="M6 10a6 6 0 0 1 12 0v10.500H6zM9.500 4.500a2.500 2.500 0 0 1 5 0M9 14h6v6.500M9 14v6.500M9.500 9.500h5"/>',
    coat: '<path d="M9 4.500a3 3 0 0 1 6 0l5 4-2 4-1.500-1v9h-9v-9l-1.500 1-2-4zM12 7.500v13"/>',
    stove: '<path d="M4 11h16v8.500H4zM7 11V8.500h10V11"/><circle cx="12" cy="15.200" r="2"/><path d="M10 5.500c0-1.500 2-1.500 2-3M14 5.500c0-1 1-1.200 1-2.200"/>',
    lamp: '<path d="M9 6h6l1.500 12h-9zM8 21h8M10 6a2 2 0 0 1 4 0"/>',
    prev: '<path d="M14.500 6l-6 6 6 6"/>', next: '<path d="M9.500 6l6 6-6 6"/>',
    play: '<path d="M8 5.500v13l10.500-6.500z" fill="currentColor"/>', pause: '<path d="M9 6v12M15 6v12"/>',
  };
  function ic(name) { return '<svg class="ic" viewBox="0 0 24 24" aria-hidden="true">' + ICON[name] + "</svg>"; }
  var NAME = { af: "Agentforce", p: "Personalization", mi: "Marketing Intelligence", d: "Data 360", lan: "Lan" };
  var SHORT = { af: "Agentforce", p: "Personalization", mi: "Intelligence", d: "Data 360", lan: "Lan" };

  // Runs draw(seconds since the last frame) only while the element is on screen: at most 30 times a second, which keeps
  // a phone cool, or at the screen's own speed for as long as draw returns true. The timer matters: Safari does the work
  // of a whole frame for every requestAnimationFrame, even when nothing is drawn in it.
  function whileSeen(element, draw) {
    var seen = false, last = 0, asked = 0, wait = 0;
    function frame(now) {
      asked = 0;
      var fast = draw(Math.max(0, Math.min(0.05, (now - last) / 1000))); // the first frame can carry an earlier time
      last = now;
      if (fast) ask(); else { clearTimeout(wait); wait = setTimeout(ask, 22); }
    }
    function ask() { if (seen && !calm.matches && !asked) asked = requestAnimationFrame(frame); }
    new IntersectionObserver(function (e) {
      seen = e[e.length - 1].isIntersecting;
      last = performance.now();
      if (seen) draw(0);
      ask();
    }).observe(element);
    calm.addEventListener("change", ask);
  }

  /* ---- 1. The land: Data 360 is the ground, each product a peak, each link a trail. Drag to turn it ---- */
  // Places on the round island: the center is 0, 0 and the shore is about 1 away.
  var PEAKS = { af: [0, -0.62], mi: [-0.537, 0.31], p: [0.537, 0.31], d: [0, 0] };
  var TRAILS = {
    "af-p": { a: "af", b: "p", bend: [1.12, -0.645], text: "Asks, gets a choice|Hỏi, nhận gợi ý" },
    "mi-af": { a: "mi", b: "af", bend: [-1.12, -0.645], text: "Finds, proposes|Phát hiện, đề xuất" },
    "mi-p": { a: "mi", b: "p", bend: [0, 1.29], text: "No direct link|Không nối trực tiếp", dash: true },
  };
  var ABOUT = {
    af: ["Agentforce talks and acts|Agentforce nói chuyện và làm việc", "It understands what someone asks, then does something: answers, looks things up, drafts, proposes.|Nó hiểu người ta đang nhờ gì rồi bắt tay làm: trả lời, tra cứu, soạn nháp, đề xuất.",
      ["Gives the others|Đưa cho hai bên kia", "What the customer wants right now, in their own words.|Điều khách đang muốn ngay lúc này, từ chính lời khách nói."],
      ["Leaves to the others|Nhường cho hai bên kia", "Choosing the best product for this person, and comparing ad costs.|Việc chọn món hợp nhất với từng khách, và so chi phí quảng cáo."]],
    p: ["Personalization chooses|Personalization chọn", "For each person it picks the product, offer or banner that fits, on the website, in email and in chat.|Với từng khách, nó chọn sản phẩm, ưu đãi hoặc banner phù hợp, trên website, trong email và trong chat.",
      ["Gives the others|Đưa cho hai bên kia", "A short list for this customer. Every decision is also recorded in Data 360.|Danh sách ngắn cho đúng khách này. Mỗi lần chọn cũng được ghi vào Data 360."],
      ["Leaves to the others|Nhường cho hai bên kia", "Holding the conversation, and judging whether an ad was worth the money.|Việc trò chuyện, và việc đánh giá quảng cáo có đáng tiền không."]],
    mi: ["Marketing Intelligence counts|Marketing Intelligence đếm", "It joins the numbers from ads, emails and orders and shows what is worth the money.|Nó nối số liệu quảng cáo, email và đơn hàng, rồi cho thấy khoản nào đáng tiền.",
      ["Gives the others|Đưa cho hai bên kia", "Clean, comparable numbers that its agents and your team can act on.|Số liệu sạch, so sánh được, để các agent của nó và đội của bạn dựa vào mà làm."],
      ["Leaves to the others|Nhường cho hai bên kia", "Talking to customers and choosing what each one sees.|Việc nói chuyện với khách và chọn thứ mỗi khách nhìn thấy."]],
    d: ["Data 360 is the ground|Data 360 là mặt đất", "Customer records, products, orders and behavior are kept here. Personalization and Marketing Intelligence are built on it, and marketing agents need it.|Nơi giữ hồ sơ khách, sản phẩm, đơn hàng và hành vi. Personalization và Marketing Intelligence được xây trên nó, còn các agent marketing thì cần tới nó.",
      ["Why it comes first|Vì sao phải làm trước", "If one customer has three separate records here, all three products get that customer wrong.|Nếu một khách có ba hồ sơ rời nhau ở đây, cả ba sản phẩm đều hiểu sai khách đó."]],
    "af-p": ["Agentforce asks, Personalization chooses|Agentforce hỏi, Personalization chọn", "The closest of the three links. It works during the conversation.|Đường nối chặt nhất trong ba đường. Nó chạy ngay trong lúc trò chuyện.",
      ["Agentforce sends|Agentforce gửi sang", "Who the customer is, and what they want, turned from chat into tidy data.|Khách là ai và đang muốn gì, đã chuyển từ lời chat thành dữ liệu gọn gàng."],
      ["Personalization returns|Personalization trả về", "Products that fit. What the customer says now counts more than their history.|Các sản phẩm phù hợp. Lời khách nói lúc này được ưu tiên hơn lịch sử."]],
    "mi-af": ["Intelligence finds it, an agent proposes the fix|Intelligence phát hiện, agent đề xuất cách sửa", "Here the agent works for your team, not for the customer.|Ở đây agent làm việc cho đội của bạn, không phải cho khách.",
      ["Intelligence gives|Intelligence đưa", "The numbers of every ad channel in one place.|Số liệu của mọi kênh quảng cáo, gom về một chỗ."],
      ["The agent gives back|Agent trả lại", "A suggestion to move budget, or a corrected campaign name. A person approves the budget. Both agents are still Beta.|Đề xuất chuyển ngân sách, hoặc tên chiến dịch đã sửa. Ngân sách phải có người duyệt. Cả hai agent vẫn đang Beta."]],
    "mi-p": ["They meet through the data, and through you|Gặp nhau qua dữ liệu, và qua bạn", "We found no Salesforce document that describes a direct link between these two.|Chúng tôi không tìm thấy tài liệu Salesforce nào mô tả đường nối trực tiếp giữa hai bên này.",
      ["What really happens|Thực tế diễn ra thế nào", "Both use Data 360. A person reads the report, then changes the offer or the filter in Personalization.|Cả hai cùng dùng Data 360. Một người đọc báo cáo rồi tự đổi ưu đãi hoặc bộ lọc trong Personalization."],
      ["Do not promise|Đừng hứa với khách hàng", "“Intelligence teaches Personalization automatically.”|“Intelligence tự động dạy cho Personalization.”"]],
  };
  var ground = $("#ground"), canvas = $("canvas", ground), ctx = canvas.getContext("2d");
  var picked = "af-p", W = 0, H = 0, clock = 0, tint = {};
  var height = { af: 0.7, mi: 0.7, p: 0.7, d: 0.4 };
  var KEYS = ["af", "mi", "p", "d"];
  var GRID = 72, SPAN = 1.06, SIDE = GRID + 1, field = new Float32Array(SIDE * SIDE), owner = new Uint8Array(field.length);
  var edgeOne = new Int32Array(field.length * 2), edgeTwo = new Int32Array(field.length * 2);
  var loops = [], paths3d = {}, unseen = {}, settled = false;
  var photo = document.createElement("canvas"), photoOf = ""; // the land without its walkers, kept while it stands still
  var turnBy = 0.7, turnTo = 0, grab = null, dragged = false; // how far the island is turned, in radians

  function readColors() {
    var css = getComputedStyle(document.documentElement);
    KEYS.concat("bg").forEach(function (k) { tint[k] = css.getPropertyValue("--" + k).trim(); });
  }
  function wanted(k) {
    if (picked === k) return k === "d" ? 0.7 : 1.25; // a higher middle would cover the peak behind it
    return picked.split("-").indexOf(k) >= 0 ? 1.0 : k === "d" ? 0.42 : 0.62;
  }
  function survey() { // the height of the round island on a grid, and which peak is nearest
    for (var y = 0; y < SIDE; y++) for (var x = 0; x < SIDE; x++) {
      var u = (x / GRID * 2 - 1) * SPAN, v = (y / GRID * 2 - 1) * SPAN, sum = 0.12, best = 0, who = 3;
      for (var i = 0; i < 4; i++) {
        var at = PEAKS[KEYS[i]], dx = u - at[0], dy = v - at[1], h = height[KEYS[i]] * Math.exp(-(dx * dx + dy * dy) / 0.082);
        sum += h;
        if (h > best) { best = h; who = i; }
      }
      sum += 0.06 * Math.sin(u * 7 + 1.7 * Math.sin(v * 4)) + 0.05 * Math.cos(v * 6 + 2 * Math.sin(u * 3));
      var in_ = 1 - Math.sqrt(u * u + v * v) * (1 + 0.05 * Math.sin(3 * Math.atan2(v, u) + 1));
      field[y * SIDE + x] = in_ > 0 ? sum * (1 - Math.exp(-in_ * in_ / 0.012)) : 0;
      owner[y * SIDE + x] = who;
    }
  }
  function heightAt(u, v) {
    var x = Math.max(0, Math.min(GRID - 0.001, (u / SPAN + 1) / 2 * GRID)), y = Math.max(0, Math.min(GRID - 0.001, (v / SPAN + 1) / 2 * GRID));
    var i = Math.floor(x), j = Math.floor(y), a = x - i, b = y - j, n = j * SIDE + i;
    return (field[n] * (1 - a) + field[n + 1] * a) * (1 - b) + (field[n + SIDE] * (1 - a) + field[n + SIDE + 1] * a) * b;
  }
  // Marching squares, with the pieces joined into closed loops, so that each layer can be filled.
  // An edge of the grid is numbered 2n (to the right of point n) or 2n + 1 (down from point n).
  function contours() {
    loops = [];
    var one = edgeOne, two = edgeTwo;
    for (var n = 1; n <= 19; n++) {
      var level = n * 0.07, used = [];
      one.fill(-1); two.fill(-1);
      var join = function (p, q) {
        if (one[p] < 0) { one[p] = q; used.push(p); } else two[p] = q;
        if (one[q] < 0) { one[q] = p; used.push(q); } else two[q] = p;
      };
      for (var y = 0; y < GRID; y++) for (var x = 0; x < GRID; x++) {
        var i = y * SIDE + x, a = field[i] > level, b = field[i + 1] > level, c = field[i + SIDE + 1] > level, d = field[i + SIDE] > level;
        if (a === b && b === c && c === d) continue;
        var cut = [];
        if (a !== b) cut.push(2 * i);
        if (b !== c) cut.push(2 * (i + 1) + 1);
        if (c !== d) cut.push(2 * (i + SIDE));
        if (d !== a) cut.push(2 * i + 1);
        for (var k = 0; k + 1 < cut.length; k += 2) join(cut[k], cut[k + 1]);
      }
      used.forEach(function (start) {
        if (one[start] < 0) return;
        var pts = [], at = start, whose = -1;
        while (at >= 0 && one[at] >= 0) {
          var g = at >> 1, far = at & 1 ? g + SIDE : g + 1, s = (level - field[g]) / (field[far] - field[g]);
          pts.push(((g % SIDE + (at & 1 ? 0 : s)) / GRID * 2 - 1) * SPAN, ((Math.floor(g / SIDE) + (at & 1 ? s : 0)) / GRID * 2 - 1) * SPAN);
          whose = whose < 0 || whose === owner[g] ? owner[g] : 3; // a line around two peaks belongs to the ground
          var to = one[one[at]] >= 0 ? one[at] : two[at];
          one[at] = -1;
          at = to;
        }
        loops.push({ level: level, n: n, who: whose, pts: pts });
      });
    }
    Object.keys(TRAILS).forEach(function (id) {
      var tr = TRAILS[id], a = PEAKS[tr.a], b = PEAKS[tr.b], c = tr.bend, line = [];
      for (var i = 0; i <= 48; i++) {
        var s = i / 48, r = 1 - s, u = r * r * a[0] + 2 * r * s * c[0] + s * s * b[0], v = r * r * a[1] + 2 * r * s * c[1] + s * s * b[1];
        line.push([u, v, heightAt(u, v) + 0.03]);
      }
      paths3d[id] = line;
    });
  }
  var view = {};
  function look() {
    view.s = Math.min(W / 2, H * 0.74);
    view.tilt = Math.max(0.6, Math.min(0.9, (H / 2 - 25) / view.s));
    view.cos = Math.cos(turnBy); view.sin = Math.sin(turnBy);
  }
  function screen(u, v, z) {
    return [W / 2 + (u * view.cos - v * view.sin) * view.s, H * 0.56 + (u * view.sin + v * view.cos) * view.s * view.tilt - z * view.s * 0.36];
  }
  function along(id, s) {
    var line = paths3d[id], i = Math.min(47, Math.floor(s * 48)), f = s * 48 - i, a = line[i], b = line[i + 1];
    return screen(a[0] + (b[0] - a[0]) * f, a[1] + (b[1] - a[1]) * f, a[2] + (b[2] - a[2]) * f);
  }
  function hidden(at) { // is there higher ground between this point and the eye?
    for (var far = 0.05; far < 0.7; far += 0.05) {
      if (heightAt(at[0] + view.sin * far, at[1] + view.cos * far) > at[2] + 0.04 + far * view.tilt / 0.36) return true;
    }
    return false;
  }
  function layers() {
    loops.forEach(function (l) {
      ctx.beginPath();
      for (var i = 0; i < l.pts.length; i += 2) {
        var at = screen(l.pts[i], l.pts[i + 1], l.level);
        if (i) ctx.lineTo(at[0], at[1]); else ctx.moveTo(at[0], at[1]);
      }
      ctx.closePath();
      ctx.globalAlpha = 0.86; ctx.fillStyle = tint.bg; ctx.fill();
      ctx.fillStyle = ctx.strokeStyle = tint[KEYS[l.who]];
      ctx.globalAlpha = l.who === 3 ? 0.025 : 0.05; ctx.fill();
      ctx.globalAlpha = l.who === 3 ? 0.42 : Math.min(0.95, 0.3 + l.n * 0.045);
      ctx.lineWidth = l.n % 4 === 0 ? 1.8 : 1.1;
      ctx.stroke();
    });
    ctx.globalAlpha = 1;
  }
  function trails() {
    Object.keys(TRAILS).forEach(function (id) {
      var tr = TRAILS[id], on = picked === id, a = along(id, 0), b = along(id, 1), pen = false;
      var behind = unseen[id] = paths3d[id].map(hidden);
      ctx.beginPath();
      for (var j = 0; j <= 48; j++) {
        var q = along(id, j / 48);
        if (pen && !behind[j]) ctx.lineTo(q[0], q[1]); else ctx.moveTo(q[0], q[1]);
        pen = !behind[j];
      }
      ctx.lineJoin = "round";
      ctx.strokeStyle = tint.bg; ctx.lineWidth = 9; ctx.setLineDash([]); ctx.stroke();
      var paint = ctx.createLinearGradient(a[0], a[1], b[0], b[1]);
      paint.addColorStop(0, tint[tr.a]); paint.addColorStop(1, tint[tr.b]);
      ctx.strokeStyle = paint; ctx.lineWidth = on ? 4.5 : 2.5; ctx.setLineDash(tr.dash ? [7, 9] : []); ctx.stroke();
      ctx.setLineDash([]);
    });
  }
  function walkers() {
    Object.keys(TRAILS).forEach(function (id) {
      var tr = TRAILS[id], on = picked === id, behind = unseen[id];
      if (tr.dash) return; // nobody walks where there is no trail
      for (var i = 0; i < 6; i++) { // walkers in both directions, in the color of who sent them
        var back = i % 2, s = (clock * (on ? 0.22 : 0.1) + i / 6) % 1, p = along(id, back ? 1 - s : s);
        if (behind[Math.round((back ? 1 - s : s) * 48)]) continue;
        ctx.beginPath(); ctx.arc(p[0], p[1], on ? 6 : 4, 0, 7);
        ctx.fillStyle = tint[back ? tr.b : tr.a]; ctx.fill();
        ctx.lineWidth = 2; ctx.strokeStyle = tint.bg; ctx.stroke();
      }
    });
  }
  function drawLand(dt) { // returns true while the land itself moves
    if (!W) return false;
    clock += dt;
    var moved = !settled;
    KEYS.forEach(function (k) {
      var gap = wanted(k) - height[k];
      if (Math.abs(gap) < 0.002 || (!dt && !calm.matches)) return;
      height[k] = calm.matches ? wanted(k) : height[k] + gap * Math.min(1, dt * 5);
      moved = true;
    });
    if (!grab) turnBy = calm.matches ? turnTo : turnBy + (turnTo - turnBy) * Math.min(1, dt * 4.5);
    if (!grab && Math.abs(turnTo - turnBy) < 0.0005) turnBy = turnTo;
    if (moved) { survey(); contours(); settled = true; }
    // Drawing the land takes most of the work. Once it stands still, a photo of it is enough.
    var scene = [turnBy, W, H, canvas.width, picked, lang].concat(KEYS.map(function (k) { return tint[k]; }), tint.bg).join();
    var same = !moved && scene === photoOf;
    ctx.clearRect(0, 0, W, H);
    if (same) ctx.drawImage(photo, 0, 0, W, H);
    else {
      look();
      layers();
      trails();
      placeButtons();
      photoOf = "";
      if (!moved && !grab && turnBy === turnTo) {
        photo.width = canvas.width; photo.height = canvas.height;
        photo.getContext("2d").drawImage(canvas, 0, 0);
        photoOf = scene;
      }
    }
    walkers();
    return !same;
  }
  function placeButtons() {
    $$("button", ground).forEach(function (b) {
      var id = b.dataset.id, at, half = b.offsetWidth / 2;
      if (TRAILS[id]) { // on a side trail the label moves up to the far peak, clear of the near one
        var a = along(id, 0)[1], z = along(id, 1)[1];
        at = along(id, 0.5 + 0.17 * Math.max(-1, Math.min(1, (a - z) / (view.s * 0.3))));
      }
      else at = screen(PEAKS[id][0], PEAKS[id][1], heightAt(PEAKS[id][0], PEAKS[id][1]));
      var x = Math.max(half, Math.min(W - half, at[0]));
      b.style.transform = "translate(" + x.toFixed(1) + "px," + at[1].toFixed(1) + "px) translate(-50%,-50%)";
      b.style.zIndex = Math.round(at[1]);
    });
  }
  // The picked trail comes to the front; a picked peak comes to the front right, next to its text.
  function face(id) {
    if (id === "d") return;
    var goal = TRAILS[id] ? Math.PI / 2 - Math.atan2(TRAILS[id].bend[1], TRAILS[id].bend[0]) : Math.PI / 6 - Math.atan2(PEAKS[id][1], PEAKS[id][0]);
    turnTo = goal + Math.round((turnBy - goal) / (2 * Math.PI)) * 2 * Math.PI; // the short way round
  }
  ground.addEventListener("pointerdown", function (e) {
    dragged = false;
    if (e.button === 0) grab = { id: e.pointerId, x: e.clientX, from: turnBy, last: e.clientX, time: e.timeStamp, speed: 0 };
  });
  window.addEventListener("pointermove", function (e) {
    if (!grab || e.pointerId !== grab.id) return;
    if (!dragged && Math.abs(e.clientX - grab.x) < 7) return;
    dragged = true;
    ground.classList.add("held");
    grab.speed = (e.clientX - grab.last) / Math.max(1, e.timeStamp - grab.time);
    grab.last = e.clientX; grab.time = e.timeStamp;
    turnBy = grab.from - (e.clientX - grab.x) / (view.s * 0.8);
    if (calm.matches) drawLand(0);
  });
  function letGo(e) {
    if (!grab || e.pointerId !== grab.id) return;
    var throwBy = dragged ? -grab.speed * 160 / view.s : 0;
    grab = null;
    ground.classList.remove("held");
    if (!dragged) return;
    setTimeout(function () { dragged = false; }, 0); // after the click that ends the drag
    var best = Object.keys(TRAILS).map(function (id) { // the trail nearest to the front is picked
      var way = Math.atan2(TRAILS[id].bend[1], TRAILS[id].bend[0]) + turnBy + throwBy - Math.PI / 2;
      return [Math.abs(Math.atan2(Math.sin(way), Math.cos(way))), id];
    }).sort(function (a, b) { return a[0] - b[0]; })[0][1];
    pick(best);
  }
  window.addEventListener("pointerup", letGo);
  window.addEventListener("pointercancel", letGo);

  function renderLand() {
    $$("button", ground).forEach(function (b) { b.remove(); });
    function add(id, cls, html) {
      var b = document.createElement("button");
      b.className = cls + (picked === id ? " on" : "");
      b.innerHTML = html;
      b.dataset.id = id;
      b.setAttribute("aria-pressed", String(picked === id));
      b.onclick = function () { if (!dragged) pick(id); dragged = false; };
      ground.appendChild(b);
    }
    KEYS.forEach(function (k) { add(k, "peak " + k, '<span class="disc">' + ic(k) + "</span><b>" + NAME[k] + "</b>"); });
    Object.keys(TRAILS).forEach(function (k) { add(k, "trail", t(TRAILS[k].text)); });
    renderAbout();
    photoOf = ""; // the new labels need their places
    drawLand(0);
  }
  function renderAbout() {
    var a = ABOUT[picked];
    $("#about").innerHTML = "<h3>" + t(a[0]) + "</h3><p>" + t(a[1]) + "</p><dl>" + a.slice(2).map(function (x) {
      return "<div><dt>" + t(x[0]) + "</dt><dd>" + t(x[1]) + "</dd></div>";
    }).join("") + "</dl>";
  }
  function pick(id) {
    picked = id;
    face(id);
    $$("button", ground).forEach(function (b) {
      var on = b.dataset.id === id;
      b.classList.toggle("on", on);
      b.setAttribute("aria-pressed", String(on));
    });
    renderAbout();
    markSums();
    if (calm.matches) drawLand(0);
  }
  face(picked);
  turnBy = turnTo - 0.9; // it turns into place when the page opens
  new ResizeObserver(function () {
    W = ground.clientWidth; H = ground.clientHeight;
    var r = Math.min(2, window.devicePixelRatio || 1);
    canvas.width = W * r; canvas.height = H * r;
    ctx.setTransform(r, 0, 0, r, 0, 0);
    drawLand(0);
  }).observe(ground);
  if (document.fonts) document.fonts.addEventListener("loadingdone", function () { photoOf = ""; if (calm.matches) drawLand(0); }); // labels change width
  new MutationObserver(function () { readColors(); drawLand(0); }).observe(document.documentElement, { attributes: true, attributeFilter: ["data-theme"] });

  /* ---- Things on the screens, used by the chat and by the switches ---- */
  function goods(list, got) {
    return '<div class="goods">' + list.map(function (g, i) {
      return "<div" + (i === got ? ' class="got"' : "") + ">" + ic(g[0]) + "<span>" + t(g[1]) + "</span>" + (i === got ? "<em>" + t("In cart|Trong giỏ") + "</em>" : "") + "</div>";
    }).join("") + "</div>";
  }
  var TENTS = [["tent", "Family tent|Lều gia đình"], ["tent", "4-person tent|Lều 4 người"], ["tent", "Easy tent|Lều tự bung"]];
  var PACKS = [["pack", "Trail pack|Balo leo núi"], ["pack", "City pack|Balo đi phố"], ["pack", "Travel pack|Balo du lịch"]];
  var BEST = [["lamp", "Lamp|Đèn"], ["pack", "City pack|Balo đi phố"], ["tent", "Solo tent|Lều 1 người"]];
  function bub(who, text) { return '<p class="bub ' + who + '">' + t(text) + "</p>"; }
  var SHOP = '<p class="shop">Camping Shop</p>';
  var ASK = "A tent for my brother. They are a family of four.|Mình tìm lều cho em trai, nhà bốn người.";
  function bars() {
    return '<div class="bars">' + [["Ad A|QC A", 45, "$6"], ["Ad B|QC B", 90, "$12"]].map(function (b) {
      return "<div><span>" + t(b[0]) + '</span><i style="--w:' + b[1] + '%"></i><span>' + b[2] + "</span></div>";
    }).join("") + "</div>";
  }
  function offer() {
    return '<div class="offer"><b>' + t("Suggestion: move part of the budget from B to A|Đề xuất: chuyển một phần ngân sách từ B sang A") + "</b>" +
      t("Ad B costs twice as much for each order.|Quảng cáo B tốn gấp đôi cho mỗi đơn.") + "<small>" + t("Waiting for a person to approve|Đang chờ người duyệt") + "</small></div>";
  }
  var COST = "Ad cost for each order|Chi phí quảng cáo cho mỗi đơn";

  /* ---- 2. One chat, seen from the front and from behind ---- */
  var LANES = ["lan", "af", "p", "d", "mi"];
  var STEPS = [
    ["lan", "d", "Before the chat|Trước khi chat", "Lan looks at backpacks|Lan xem balo", "The website sends each view to Data 360. Her record now says: likes backpacks.|Website gửi từng lượt xem về Data 360. Hồ sơ của Lan giờ ghi: thích balo.", "Seen: backpacks|Đã xem: balo"],
    ["lan", "af", "In the chat|Trong lúc chat", "Lan asks for something else|Lan hỏi một món khác", "She opens the chat and asks for a tent, as a gift.|Lan mở khung chat, hỏi mua lều để tặng.", "“A tent for my brother”|“Lều cho em trai”"],
    ["af", "af", "In the chat|Trong lúc chat", "Agentforce picks out what matters|Agentforce lọc ra ý chính", "From her sentence it takes: tent, four people, a gift for someone else.|Từ câu của Lan, nó rút ra: lều, bốn người, mua tặng người khác.", "Tent, 4 people, gift|Lều, 4 người, quà tặng"],
    ["af", "p", "In the chat|Trong lúc chat", "It asks Personalization|Nó hỏi Personalization", "It passes on that intent and Lan’s customer code. It does not guess who she is.|Nó gửi kèm ý định đó và mã khách của Lan. Nó không đoán Lan là ai.", "Lan’s code + intent|Mã của Lan + ý định"],
    ["p", "d", "In the chat|Trong lúc chat", "Personalization looks things up|Personalization tra dữ liệu", "It reads Lan’s record and the product list from Data 360.|Nó đọc hồ sơ của Lan và danh sách sản phẩm trong Data 360.", "Record + products|Hồ sơ + sản phẩm"],
    ["p", "af", "In the chat|Trong lúc chat", "It sends back three tents|Nó trả về ba chiếc lều", "Lan likes backpacks, but this is a gift. What she says now counts more than her history.|Lan thích balo, nhưng lần này là mua tặng. Lời Lan nói lúc này được ưu tiên hơn lịch sử.", "3 tents|3 chiếc lều"],
    ["af", "lan", "In the chat|Trong lúc chat", "Agentforce answers with product cards|Agentforce trả lời kèm thẻ sản phẩm", "Lan sees one short reply. She does not notice that two products worked on it.|Lan chỉ thấy một câu trả lời ngắn, không hề biết có hai sản phẩm cùng làm.", "Reply + 3 cards|Trả lời + 3 thẻ"],
    ["lan", "d", "In the chat|Trong lúc chat", "Lan puts one in the cart|Lan bỏ một chiếc vào giỏ", "This goes back to Data 360, so the next choice starts from fresher data.|Việc này được ghi lại vào Data 360, nên lần chọn sau dựa trên dữ liệu mới hơn.", "In cart: 4-person tent|Vào giỏ: lều 4 người"],
    ["d", "mi", "Later that week|Cuối tuần đó", "Intelligence joins orders and ad costs|Intelligence nối đơn hàng với chi phí quảng cáo", "Not only Lan’s order, but everyone’s. Ad B turns out to cost twice as much for each order.|Không chỉ đơn của Lan mà của mọi khách. Hóa ra quảng cáo B tốn gấp đôi cho mỗi đơn.", "Orders + ad costs|Đơn + tiền quảng cáo"],
    ["mi", "af", "Later that week|Cuối tuần đó", "An agent proposes a change, a person decides|Agent đề xuất, con người quyết định", "Budget Reallocation (Beta) suggests moving money to ad A. Nothing moves until someone approves.|Budget Reallocation (Beta) gợi ý chuyển tiền sang quảng cáo A. Chưa ai duyệt thì chưa có gì thay đổi.", "Move money to A?|Chuyển tiền sang A?"],
  ];
  var step = 0, timer = 0; // the last text of a step is what travels along its arrow
  function drawStep() {
    var s = STEPS[step], w = $(".lanes").clientWidth, h = w <= 528 ? 240 : 330, gap = (h - 50) / STEPS.length;
    var X = function (k) { return (LANES.indexOf(k) + 0.5) * w / 5; };
    $(".now").innerHTML = "<span>" + t(s[2]) + "</span><b>" + t(s[3]) + "</b><p>" + t(s[4]) + "</p>";
    var svg = LANES.map(function (k) { return '<line class="pole" x1="' + X(k) + '" x2="' + X(k) + '" y1="4" y2="' + h + '"/>'; }).join("");
    for (var i = 0; i <= step; i++) {
      var a = X(STEPS[i][0]), b = X(STEPS[i][1]), y = 18 + i * gap, dir = b > a ? 1 : -1, d, tip;
      if (a === b) { d = "M" + a + " " + (y - 7) + "h20v14h-10"; tip = [a + 2, y + 7, -1]; }
      else { d = "M" + a + " " + y + "H" + (b - dir * 10); tip = [b - dir * 2, y, dir]; }
      svg += '<g class="' + STEPS[i][0] + (i === step ? " cur" : "") + '"><path class="msg" pathLength="1" d="' + d + '"/>' +
        '<path class="tip" d="M' + tip[0] + " " + tip[1] + "l" + -tip[2] * 11 + " -6v12z\"/></g>";
    }
    $(".lanes").innerHTML = '<div class="heads">' + LANES.map(function (k) {
      return '<div class="' + k + (s[0] === k || s[1] === k ? " on" : "") + '">' + ic(k) + "<span>" + SHORT[k] + "</span></div>";
    }).join("") + '</div><svg viewBox="0 0 ' + w + " " + h + '" preserveAspectRatio="none" aria-hidden="true">' + svg + "</svg>" +
      '<span class="load ' + s[0] + '">' + t(s[5]) + "</span>";
    var load = $(".load"), half = load.offsetWidth / 2, from = X(s[0]), rest = Math.max(half, Math.min(w - half, (from + X(s[1])) / 2));
    load.style.left = rest + "px";
    load.style.top = $(".heads").offsetHeight + 18 + step * gap + 9 + "px";
    load.style.setProperty("--from", from - rest + "px");
    $("#seek").value = step;
    $("#prev").disabled = step === 0;
    $("#next").disabled = step === STEPS.length - 1;
  }
  function drawPhone() {
    var team = step >= 8, html;
    if (team) html = '<p class="shop">' + t(COST) + "</p>" + bars() + (step === 9 ? offer() : "");
    else if (step === 0) html = SHOP + '<div class="big">' + ic("pack") + "<span>" + t("Trail backpack|Balo leo núi") + "</span></div>";
    else {
      html = SHOP + bub("me", ASK);
      if (step < 6) html += '<div class="bub bot dots" aria-hidden="true"><i></i><i></i><i></i></div>';
      else html += bub("bot", "For a family of four, these three fit well:|Nhà bốn người thì ba mẫu này hợp:") + goods(TENTS, step === 7 ? 1 : -1);
    }
    $("#chat figcaption").textContent = t(team ? "The marketing team’s screen|Màn hình của đội marketing" : "Lan’s phone|Điện thoại của Lan");
    var screen = $("#chat .screen");
    if (screen.dataset.html !== html) { screen.dataset.html = html; screen.innerHTML = html; }
  }
  function goStep(n) { step = Math.max(0, Math.min(STEPS.length - 1, n)); drawStep(); drawPhone(); markSums(); }
  function setPlaying(on) {
    clearInterval(timer);
    timer = on ? setInterval(function () {
      if (step === STEPS.length - 1) setPlaying(false); else goStep(step + 1);
    }, 4200) : 0;
    $("#play").innerHTML = ic(on ? "pause" : "play");
    $("#play").setAttribute("aria-label", t(on ? "Pause|Tạm dừng" : "Play|Chạy"));
  }
  $("#seek").max = STEPS.length - 1;
  $("#prev").onclick = function () { setPlaying(false); goStep(step - 1); };
  $("#next").onclick = function () { setPlaying(false); goStep(step + 1); };
  $("#seek").oninput = function () { setPlaying(false); goStep(Number(this.value)); };
  $("#play").onclick = function () {
    if (timer) return setPlaying(false);
    goStep(step === STEPS.length - 1 ? 0 : step + 1);
    setPlaying(true);
  };
  var lanesWidth = 0;
  new ResizeObserver(function () {
    var w = $(".lanes").clientWidth;
    if (w !== lanesWidth) { lanesWidth = w; drawStep(); }
  }).observe($(".lanes"));

  /* ---- 3. The shelf: be Lan, or someone else, and see what Personalization would pick ---- */
  // Points are made up: history (or best sellers for a new visitor) up to 40, words up to 60.
  // Once the customer says something, history counts for less.
  var ITEMS = [["tent4", "tent", "4-person tent|Lều 4 người"], ["tent1", "tent", "Solo tent|Lều 1 người"], ["packT", "pack", "Trail pack|Balo leo núi"],
    ["packC", "pack", "City pack|Balo đi phố"], ["coat", "coat", "Rain jacket|Áo mưa"], ["lamp", "lamp", "Camping lamp|Đèn cắm trại"], ["stove", "stove", "Small stove|Bếp nhỏ"]];
  var WHO = [
    ["Lan", "looked at backpacks all week|cả tuần xem balo", { packT: 40, packC: 34, coat: 14, tent1: 10, lamp: 8, stove: 6, tent4: 4 }],
    ["Minh", "camps with the family|hay cắm trại cùng gia đình", { tent4: 38, stove: 32, lamp: 30, coat: 14, packT: 10, packC: 4, tent1: 6 }],
    ["A new visitor|Khách mới", "no history yet|chưa có lịch sử", { lamp: 24, packC: 20, tent1: 17, packT: 13, coat: 11, tent4: 9, stove: 7 }],
  ];
  var SAYS = [
    ["Says nothing|Không nói gì", [], {}],
    ["“A tent for my brother, a family of four”|“Lều cho em trai mình, nhà bốn người”", ["tent|lều", "4 people|4 người", "a gift|quà tặng"], { tent4: 60, tent1: 30, lamp: 18, stove: 20 }],
    ["“I hike alone and it may rain”|“Mình leo núi một mình, có thể mưa”", ["hiking|leo núi", "alone|một mình", "rain|trời mưa"], { coat: 60, tent1: 46, packT: 44, lamp: 10, stove: 12 }],
    ["“Something small for a friend”|“Món gì nho nhỏ tặng bạn”", ["small|nhỏ gọn", "a gift|quà tặng"], { lamp: 56, stove: 50, coat: 14, packC: 16 }],
  ];
  var who = 0, says = 0, gone = {};
  function options(name, list, now) {
    return list.map(function (x, i) {
      return '<label><input type="radio" name="' + name + '" value="' + i + '"' + (i === now ? " checked" : "") + "><span>" + (name === "who" ? "<b>" + t(x[0]) + "</b> " + t(x[1]) : t(x[0])) + "</span></label>";
    }).join("");
  }
  function renderShelf() {
    $("#who").innerHTML = "<legend>" + t("Who is in the shop?|Ai đang ở trong shop?") + "</legend>" + options("who", WHO, who);
    $("#says").innerHTML = "<legend>" + t("What do they say right now?|Lúc này khách nói gì?") + "</legend>" + options("says", SAYS, says);
    $(".rank").innerHTML = ITEMS.map(function (x) {
      return '<button data-k="' + x[0] + '">' + ic(x[1]) + "<b>" + t(x[2]) + '</b><span class="score"><i class="old"></i><i class="new"></i></span><em></em></button>';
    }).join("");
    rankShelf();
  }
  function rankShelf() {
    var said = SAYS[says][2], talk = says > 0, old = {};
    ITEMS.forEach(function (x) { old[x[0]] = WHO[who][2][x[0]] * (talk ? 0.4 : 1); });
    var order = ITEMS.map(function (x) { return x[0]; }).sort(function (a, b) {
      return (gone[a] ? 1 : 0) - (gone[b] ? 1 : 0) || (old[b] + (said[b] || 0)) - (old[a] + (said[a] || 0));
    });
    var shown = [];
    order.forEach(function (k, i) {
      var row = $('.rank [data-k="' + k + '"]'), top = i < 3 && !gone[k];
      row.style.setProperty("--at", i);
      row.classList.toggle("top", top);
      row.classList.toggle("out", !!gone[k]);
      row.setAttribute("aria-pressed", String(!!gone[k]));
      $(".old", row).style.width = old[k] + "%";
      $(".new", row).style.width = (said[k] || 0) + "%";
      $("em", row).textContent = gone[k] ? t("Sold out|Hết hàng") : top ? t(talk ? "In the chat|Hiện trong chat" : "On the website|Hiện trên web") : "";
      if (top) shown.push(t(ITEMS.filter(function (x) { return x[0] === k; })[0][2]).toLowerCase());
    });
    $(".heard").innerHTML = "<span>" + t(talk ? "Agentforce understood|Agentforce hiểu là" : "Agentforce has heard nothing|Agentforce chưa nghe thấy gì") + "</span>" +
      SAYS[says][1].map(function (x) { return "<b>" + t(x) + "</b>"; }).join("");
    var why = talk
      ? "What the customer says now outweighs the past.|Lời khách nói lúc này nặng hơn quá khứ."
      : who === 2 ? "With no history and no words, all it can show is what sells best." + "|Không lịch sử, không lời nói, nó chỉ có thể đưa ra hàng bán chạy."
        : "With no words to go on, it follows the past.|Khách chưa nói gì thì nó dựa vào quá khứ.";
    $("#why").textContent = (shown.length ? t("Shown: |Hiện ra: ") + shown.join(", ") + ". " : t("Everything is sold out. |Hết sạch hàng rồi. ")) + (shown.length ? t(why) : "");
    markSums();
    $("#oldkey").textContent = t(who === 2 ? "Best sellers|Hàng bán chạy" : "History|Lịch sử");
  }
  $("#shelf").addEventListener("change", function (e) {
    if (e.target.name === "who") who = Number(e.target.value);
    if (e.target.name === "says") says = Number(e.target.value);
    rankShelf();
  });
  $(".rank").onclick = function (e) {
    var b = e.target.closest("button");
    if (b) { gone[b.dataset.k] = !gone[b.dataset.k]; rankShelf(); }
  };

  /* ---- 4. The budget: $1,000 between two ads. Made up: orders grow with the square root of the money ---- */
  var share = 50, seenFrom = 50, seenTo = 50, reply = "", glide = 0;
  function orders(part) { return [83.33 * Math.sqrt(part / 50), 41.67 * Math.sqrt((100 - part) / 50)]; }
  function total(part) { var o = orders(part); return Math.round(o[0]) + Math.round(o[1]); }
  function setShare(n) {
    share = Math.max(0, Math.min(100, Math.round(n)));
    seenFrom = Math.min(seenFrom, share); seenTo = Math.max(seenTo, share);
    drawBudget();
  }
  function renderBudget() {
    $("#split").setAttribute("aria-label", t("Share of the budget for ad A|Phần ngân sách cho quảng cáo A"));
    $(".fields").innerHTML = [0, 1].map(function (n) {
      return '<div class="' + (n ? "b" : "a") + '"><p><b>' + t(n ? "Ad B|Quảng cáo B" : "Ad A|Quảng cáo A") + '</b><span></span></p><div class="dotsof">' + "<i></i>".repeat(n ? 59 : 118) + "</div></div>";
    }).join("");
    drawBudget();
  }
  function drawBudget() {
    var o = orders(share), sum = total(share), diff = sum - total(50);
    var X = function (part) { return part * 6; }, Y = function (part) { var q = orders(part); return 210 - (q[0] + q[1] - 55) * 2.45; };
    var line = "";
    for (var x = seenFrom; x <= seenTo; x += 0.25) line += (line ? "L" : "M") + X(x) + " " + Y(Math.min(x, seenTo)).toFixed(1);
    $("#hill").innerHTML = '<path class="floor" d="M0 210H600"/><path class="start" d="M300 ' + Y(50) + 'V210"/><path class="walk" d="' + line + '"/>' +
      '<path class="drop" d="M' + X(share) + " " + Y(share) + 'V210"/><circle cx="' + X(share) + '" cy="' + Y(share) + '" r="11"/>';
    $("#split").value = share;
    $("#split").setAttribute("aria-valuetext", "A $" + share * 10 + ", B $" + (100 - share) * 10 + ", " + sum + t(" orders| đơn"));
    $("#sum").innerHTML = "<b>" + sum + "</b> " + t("orders for $1,000|đơn cho $1.000") + (diff ? ' <em class="' + (diff > 0 ? "yes" : "less") + '">' + (diff > 0 ? "+" : "−") + Math.abs(diff) + "</em>" : "");
    $$(".fields > div").forEach(function (f, n) {
      var money = (n ? 100 - share : share) * 10, count = Math.round(o[n]);
      $("span", f).textContent = "$" + money.toLocaleString(lang === "vi" ? "vi-VN" : "en-US") + " → " + count + t(" orders| đơn") + (count ? ", $" + (money / o[n]).toFixed(2).replace(".", lang === "vi" ? "," : ".") + t(" each| mỗi đơn") : "");
      $$("i", f).forEach(function (d, i) { d.classList.toggle("lit", i < count); });
    });
    var found = seenTo - seenFrom === 100;
    var word = share === 50 ? "This is where you start: half each. Drag the point to try another split.|Đây là điểm xuất phát: mỗi bên một nửa. Kéo điểm tròn để thử cách chia khác."
      : share < 50 ? "More money for the expensive ad, fewer orders than before.|Dồn tiền cho quảng cáo đắt hơn thì được ít đơn hơn lúc đầu."
        : share <= 90 ? (diff >= 6 ? "Close to the best split. Ad B still earns its small share.|Gần mức tốt nhất rồi. Quảng cáo B vẫn đáng giữ một phần nhỏ." : "Better than half each. Can you find more?|Tốt hơn chia đôi. Bạn tìm được mức cao hơn không?")
          : "Too much on one ad. It keeps reaching the same people, so each new order costs more.|Dồn quá nhiều vào một quảng cáo. Nó cứ gặp lại những người cũ, nên mỗi đơn mới lại đắt hơn.";
    $("#lesson").textContent = t(word) + (found ? " " + t("You have now seen the whole curve.|Bạn đã xem hết đường cong.") : "");
    var card = reply === "yes" ? ["Approved by you|Bạn đã duyệt", "The split is now 70/30. The agent only wrote the proposal. The decision was yours.|Giờ chia theo 70/30. Agent chỉ viết đề xuất. Người quyết định là bạn."]
      : reply === "no" ? ["Turned down by you|Bạn đã từ chối", "Nothing moved. You can still try your own split.|Không có gì thay đổi. Bạn vẫn có thể tự thử cách chia của mình."]
        : ["Suggestion: move $200 from B to A|Đề xuất: chuyển $200 từ B sang A", "Ad B costs twice as much for each order. Nothing moves until you answer.|Quảng cáo B tốn gấp đôi cho mỗi đơn. Bạn chưa trả lời thì chưa có gì thay đổi."];
    var html = "<b>" + t(card[0]) + "</b>" + t(card[1]) + '<div class="answer">' + (reply ? '<button data-r="">' + t("Ask again|Hỏi lại") + "</button>"
      : '<button class="main" data-r="yes">' + t("Approve|Duyệt") + '</button><button data-r="no">' + t("Turn down|Từ chối") + "</button>") + "</div>";
    markSums();
    var box = $("#ask");
    if (box.dataset.html !== html) { box.dataset.html = html; box.innerHTML = html; }
  }
  function glideTo(goal) {
    cancelAnimationFrame(glide);
    if (calm.matches) return setShare(goal);
    var from = share, began = performance.now();
    (function go(now) {
      var s = Math.max(0, Math.min(1, (now - began) / 900)), e = 1 - Math.pow(1 - s, 3);
      setShare(from + (goal - from) * e);
      if (s < 1) glide = requestAnimationFrame(go);
    })(began);
  }
  $("#ask").onclick = function (e) {
    var b = e.target.closest("button");
    if (!b) return;
    reply = b.dataset.r;
    drawBudget();
    glideTo(reply === "yes" ? 70 : 50);
    $("#ask button").focus({ preventScroll: true });
  };
  $("#split").oninput = function () { cancelAnimationFrame(glide); setShare(Number(this.value)); };
  $("#hill").addEventListener("pointerdown", function (e) { this.setPointerCapture(e.pointerId); cancelAnimationFrame(glide); this.dataset.held = "1"; slide(e); });
  $("#hill").addEventListener("pointermove", function (e) { if (this.dataset.held) slide(e); });
  ["pointerup", "pointercancel"].forEach(function (n) { $("#hill").addEventListener(n, function () { delete this.dataset.held; }); });
  function slide(e) { var r = $("#hill").getBoundingClientRect(); setShare(((e.clientX - r.left) / r.width * 640 - 20) / 6); }

  /* ---- 5. Two loops ---- */
  var LOOPS = [
    { r: 88, speed: 0.3, title: "The fast loop: one customer|Vòng nhanh: một khách", stops: [["af", "The customer asks, Agentforce understands|Khách hỏi, Agentforce hiểu ý"], ["p", "Personalization chooses|Personalization chọn"], ["d", "Data 360 records the reaction|Data 360 ghi lại phản ứng"]] },
    { r: 164, speed: 0.035, title: "The slow loop: the whole business|Vòng chậm: cả doanh nghiệp", stops: [["d", "Data 360 collects orders and ad costs|Data 360 gom đơn hàng và chi phí quảng cáo"], ["mi", "Intelligence compares|Intelligence so sánh"], ["af", "An agent proposes a change|Agent đề xuất thay đổi"], ["ok", "A person approves|Con người duyệt"]] },
  ];
  var turned = [0, 0], lit = [-1, -1], runners = $$("#wheel i"), wheel = 0; // wheel: how large the 400 units of the drawing are
  new ResizeObserver(function () { wheel = $("#wheel").clientWidth / 400; turn(0); }).observe($("#wheel"));
  function polar(r, part) { var a = part * 2 * Math.PI - Math.PI / 2; return [200 + r * Math.cos(a), 200 + r * Math.sin(a)]; }
  function renderLoops() {
    $("#rings").innerHTML = LOOPS.map(function (l, n) {
      return '<circle cx="200" cy="200" r="' + l.r + '" fill="none" stroke="var(--border-strong)" stroke-width="2"/>' +
        l.stops.map(function (s, i) {
          var at = polar(l.r, i / l.stops.length);
          return '<g data-l="' + n + '" data-s="' + i + '" class="' + s[0] + '" style="color:var(--c,var(--good))"><circle class="stop" cx="' + at[0] + '" cy="' + at[1] + '" r="27"/>' +
            '<svg class="ic" x="' + (at[0] - 13) + '" y="' + (at[1] - 13) + '" width="26" height="26" viewBox="0 0 24 24">' + ICON[s[0]] + "</svg></g>";
        }).join("");
    }).join("");
    $(".legend").innerHTML = LOOPS.map(function (l, n) {
      return "<div><h3>" + t(l.title) + "</h3><ol>" + l.stops.map(function (s, i) {
        return '<li><button data-l="' + n + '" data-s="' + i + '"><span class="' + s[0] + '" style="color:var(--c,var(--good))">' + ic(s[0]).replace('class="ic"', 'class="ic" style="color:inherit"') + "</span>" + t(s[1]) + "</button></li>";
      }).join("") + "</ol></div>";
    }).join("");
    lit = [-1, -1];
    turn(0);
    renderDays();
  }
  function turn(dt) {
    LOOPS.forEach(function (l, n) {
      turned[n] = (turned[n] + dt * l.speed) % 1;
      var at = polar(l.r, turned[n]), now = Math.floor(turned[n] * l.stops.length + 0.12) % l.stops.length;
      runners[n].style.transform = "translate(" + (at[0] * wheel).toFixed(1) + "px," + (at[1] * wheel).toFixed(1) + "px)";
      if (now === lit[n]) return;
      lit[n] = now;
      $$("li", $$(".legend ol")[n]).forEach(function (li, i) { li.classList.toggle("on", i === now); });
      $$('#rings g[data-l="' + n + '"]').forEach(function (g, i) { g.classList.toggle("on", i === now); });
    });
  }
  $(".spin").onclick = function (e) { // sends the runner to that stop
    var b = e.target.closest("[data-l]");
    if (!b) return;
    var n = Number(b.dataset.l);
    turned[n] = Number(b.dataset.s) / LOOPS[n].stops.length;
    turn(0);
  };
  function renderDays() {
    var n = Number($("#day").value), weeks = Math.floor(n / 7);
    var num = function (x) { return x.toLocaleString(lang === "vi" ? "vi-VN" : "en-US"); };
    $(".days label").textContent = t("After " + n + (n === 1 ? " day" : " days") + "|Sau " + n + " ngày");
    $(".fast b").textContent = t("Fast loop: " + num(n * 40) + " turns, at 40 chats a day|Vòng nhanh: " + num(n * 40) + " lượt, nếu mỗi ngày có 40 cuộc chat");
    $(".slow b").textContent = t("Slow loop: " + weeks + (weeks === 1 ? " turn" : " turns") + ", at one review a week|Vòng chậm: " + weeks + " lượt, nếu mỗi tuần xem lại một lần");
    $(".fast i").style.setProperty("--w", n / 28 * 100 + "%");
    $(".slow i").style.setProperty("--w", weeks * 25 + "%");
    $(".slow i").style.setProperty("--wk", 100 / Math.max(1, weeks) + "%");
  }
  $("#day").oninput = renderDays;

  /* ---- 6. Switches ---- */
  var on = { af: true, p: true, mi: true };
  var VERDICT = { // af p mi
    "111": "All three on: Lan is understood and gets a tent that fits. The team knows which ad brought her, and what to do next.|Bật cả ba: Lan được hiểu đúng ý và nhận được chiếc lều hợp. Đội marketing biết quảng cáo nào đưa Lan tới và nên làm gì tiếp.",
    "011": "Without Agentforce, Lan has no one to tell that it is a gift. The shop keeps showing backpacks. The team sees the costs but works out the next step alone.|Không có Agentforce, Lan không nói được với ai rằng mình mua quà. Shop cứ gợi ý balo. Đội marketing thấy chi phí nhưng phải tự nghĩ bước tiếp theo.",
    "101": "Without Personalization, the assistant is polite but general. It can talk about tents, yet nobody picks the right three for Lan.|Không có Personalization, trợ lý lịch sự nhưng chung chung. Nó nói được về lều, nhưng không ai chọn đúng ba chiếc cho Lan.",
    "110": "Without Intelligence, Lan notices nothing. The team does: they no longer see which ad is worth the money.|Không có Intelligence, Lan không thấy khác gì. Đội marketing thì có: họ không còn biết quảng cáo nào đáng tiền.",
    "100": "Only Agentforce: a helpful talker that gives general answers, and nobody checks the ad money.|Chỉ có Agentforce: một trợ lý nhiệt tình nhưng trả lời chung chung, và không ai kiểm tra tiền quảng cáo.",
    "010": "Only Personalization: the website suits Lan’s past, but does not hear what she wants today.|Chỉ có Personalization: website hợp với quá khứ của Lan, nhưng không nghe được hôm nay Lan muốn gì.",
    "001": "Only Intelligence: the team sees the costs clearly, while every customer sees the same shop.|Chỉ có Intelligence: đội marketing thấy rõ chi phí, còn khách nào cũng thấy một shop y như nhau.",
    "000": "All off: the same shop for everyone, and ad reports scattered over each platform.|Tắt hết: ai cũng thấy cùng một shop, còn báo cáo quảng cáo nằm rải rác ở từng nền tảng.",
  };
  function renderSwitches() {
    $(".switches").innerHTML = ["af", "p", "mi"].map(function (k) {
      return '<button role="switch" class="' + k + '" data-k="' + k + '" aria-checked="' + on[k] + '"><u></u>' + NAME[k] + "</button>";
    }).join("");
    renderViews();
  }
  function renderViews() {
    var lan = SHOP;
    if (on.af) lan += bub("me", ASK) + (on.p
      ? bub("bot", "For a family of four, these three fit well:|Nhà bốn người thì ba mẫu này hợp:") + goods(TENTS)
      : bub("bot", "We have many tents, for one to eight people. You can see them all on the Tents page.|Shop có nhiều loại lều, từ một đến tám người. Bạn xem tất cả ở trang Lều nhé."));
    else lan += '<div class="big">' + ic(on.p ? "pack" : "lamp") + "<span>" + t(on.p ? "Picked for you|Chọn cho bạn" : "Best sellers|Hàng bán chạy") + "</span></div>" + goods(on.p ? PACKS : BEST);
    $("#off .phone figcaption").textContent = t("What Lan sees|Lan thấy gì");
    $("#off .phone .screen").innerHTML = lan;
    var team = on.mi
      ? "<div><h4>" + t(COST) + "</h4>" + bars() + "</div>" + (on.af ? offer() : '<p class="gone">' + t("No suggestion. Someone has to read the chart and decide what to change.|Không có đề xuất. Phải có người đọc biểu đồ rồi tự quyết định thay đổi gì.") + "</p>")
      : '<p class="gone">' + t("Each ad platform shows its own numbers. Nobody sees the cost for each order in one place.|Mỗi nền tảng quảng cáo hiện số liệu riêng. Không ai thấy chi phí cho mỗi đơn ở cùng một chỗ.") + "</p>";
    if (on.p) team += "<div><h4>" + t("Which suggestions led to a sale|Gợi ý nào dẫn tới đơn hàng") + '</h4><p class="note">' + t("This report comes with Personalization itself. It is there even without Marketing Intelligence.|Báo cáo này có sẵn trong Personalization, không cần Marketing Intelligence vẫn có.") + "</p></div>";
    $("#off .desk figcaption").textContent = t("What the marketing team sees|Đội marketing thấy gì");
    $("#off .desk .screen").innerHTML = team;
    markSums();
    $("#verdict").textContent = t(VERDICT["" + +on.af + +on.p + +on.mi]);
  }
  $(".switches").onclick = function (e) {
    var b = e.target.closest("button");
    if (!b) return;
    on[b.dataset.k] = !on[b.dataset.k];
    b.setAttribute("aria-checked", String(on[b.dataset.k]));
    renderViews();
  };

  /* ---- 7. What goes in, what comes out ---- */
  var BOX = {
    docs: ["Company documents|Tài liệu công ty", "Agentforce reads them to answer in the company’s own terms.|Agentforce đọc để trả lời đúng theo quy định của công ty."],
    said: ["Words in the chat|Lời khách trong chat", "Agentforce turns them into intent and passes that on to Personalization.|Agentforce biến lời nói thành ý định, rồi chuyển cho Personalization."],
    web: ["Clicks and views|Lượt xem, lượt bấm", "Personalization learns each person’s taste from them.|Personalization dựa vào đây để biết sở thích từng khách."],
    sales: ["Orders|Đơn hàng", "Used twice: Personalization learns what sells, Intelligence sees what the ads brought in.|Được dùng hai lần: Personalization biết món nào bán được, Intelligence biết quảng cáo mang về gì."],
    ads: ["Ad platforms|Nền tảng quảng cáo", "Marketing Intelligence brings Google Ads, Meta and others into one report.|Marketing Intelligence gom Google Ads, Meta và các nền tảng khác vào một báo cáo."],
    af: ["Agentforce", "Takes in words, gives back answers and actions. Two of its results need a partner.|Nhận lời nói, trả ra câu trả lời và hành động. Hai trong số các kết quả của nó cần có bạn đồng hành."],
    p: ["Personalization", "Takes in behavior and intent, gives back a choice for one person.|Nhận hành vi và ý định, trả ra lựa chọn cho một khách."],
    mi: ["Intelligence", "Takes in costs and orders, gives back comparisons.|Nhận chi phí và đơn hàng, trả ra so sánh."],
    answer: ["Answers and tasks done|Câu trả lời, việc đã làm", "Agentforce can do this alone.|Agentforce tự làm được."],
    cards: ["The right products in chat|Đúng món ngay trong chat", "Teamwork: Agentforce understands and speaks, Personalization chooses.|Cần hai bên: Agentforce hiểu ý và trả lời, Personalization chọn món."],
    page: ["Website and email for each person|Website, email theo từng khách", "Personalization can do this alone, without any agent.|Personalization tự làm được, không cần agent."],
    budget: ["Budget suggestions|Đề xuất ngân sách", "Teamwork: Intelligence has the numbers, an agent turns them into a proposal. Beta, and a person approves.|Cần hai bên: Intelligence có số liệu, agent biến thành đề xuất. Đang Beta, và phải có người duyệt."],
    report: ["Reports on all channels|Báo cáo mọi kênh", "Marketing Intelligence can do this alone. People read it and decide.|Marketing Intelligence tự làm được. Con người đọc rồi quyết định."],
  };
  var COLUMNS = [["docs", "said", "web", "sales", "ads"], ["af", "p", "mi"], ["answer", "cards", "page", "budget", "report"]];
  var STREAMS = [["docs", "af"], ["said", "af"], ["web", "p"], ["sales", "p"], ["sales", "mi"], ["ads", "mi"],
    ["af", "answer"], ["af", "cards"], ["p", "cards"], ["p", "page"], ["af", "budget"], ["mi", "budget"], ["mi", "report"]];
  var river = $(".river"), chosen = null;
  function related(id) { // the box, its streams, and one step further through a product
    var hit = {}, near = [id];
    if (!id) return hit;
    STREAMS.forEach(function (s, i) { if (s[0] === id || s[1] === id) { hit[i] = 1; near.push(s[0], s[1]); } });
    near.forEach(function (n) { hit[n] = 1; });
    return hit;
  }
  function renderRiver() {
    $(".cols").innerHTML = COLUMNS.map(function (c, i) {
      return '<div class="' + (i === 1 ? "mid" : "") + '">' + c.map(function (k) { return '<button data-k="' + k + '" class="' + (i === 1 ? k : "") + '">' + t(BOX[k][0]) + "</button>"; }).join("") + "</div>";
    }).join("");
    drawRiver();
  }
  function drawRiver() {
    var o = river.getBoundingClientRect(), hit = related(chosen), used = {};
    function box(k) { return $('[data-k="' + k + '"]', river).getBoundingClientRect(); }
    function slot(k, side) { // streams at one side of a box share its height
      var all = STREAMS.filter(function (s) { return s[side] === k; }).length, b = box(k), key = k + side;
      used[key] = (used[key] || 0) + 1;
      return b.top - o.top + b.height * (used[key] - 0.5) / all;
    }
    var thick = o.width < 600 ? 12 : 20;
    $("svg", river).innerHTML = STREAMS.map(function (s, i) {
      var x1 = box(s[0]).right - o.left, x2 = box(s[1]).left - o.left, y1 = slot(s[0], 0), y2 = slot(s[1], 1), m = (x1 + x2) / 2;
      var product = COLUMNS[1].indexOf(s[0]) >= 0 ? s[0] : s[1];
      var d = '" d="M' + x1 + " " + y1 + "C" + m + " " + y1 + " " + m + " " + y2 + " " + x2 + " " + y2 + '"/>', lit = hit[i] ? "on" : "";
      return '<path class="' + lit + '" stroke="var(--' + product + ')" stroke-width="' + thick + d + '<path class="drops ' + lit + d;
    }).join("");
    markSums();
    river.classList.toggle("pick", !!chosen);
    $$("button", river).forEach(function (b) {
      b.classList.toggle("on", !!hit[b.dataset.k]);
      b.setAttribute("aria-pressed", String(b.dataset.k === chosen));
    });
    flowOn(0);
    $("#path").textContent = chosen ? t(BOX[chosen][1]) : t("All of this passes through Data 360 where it is customer data. The width of a stream has no meaning.|Phần nào là dữ liệu khách thì đều đi qua Data 360. Độ dày của dòng chảy không mang ý nghĩa gì.");
  }
  river.onclick = function (e) {
    var b = e.target.closest("button");
    chosen = b && b.dataset.k !== chosen ? b.dataset.k : null;
    drawRiver();
  };
  new ResizeObserver(drawRiver).observe(river);
  var flowed = 0;
  function flowOn(dt) { // not a CSS animation: that one runs at full speed, also when the river is far off the screen
    flowed = (flowed + dt * 21) % 34.1; // one gap between two drops
    $$(".drops", river).forEach(function (p, i) { p.style.strokeDashoffset = -((flowed + i * 7.9) % 34.1).toFixed(1); });
  }
  // The dots of someone typing stop when the chat is scrolled away.
  new IntersectionObserver(function (list) {
    list.forEach(function (x) { x.target.classList.toggle("away", !x.isIntersecting); });
  }).observe($("#chat .screen"));

  /* ---- 8. Who does it? ---- */
  var CREW = ["af", "p", "mi", "man"];
  var CASES = [
    [["af"], "“Where is my order?” Who looks it up and answers?|“Đơn của mình đâu rồi?” Ai tra cứu và trả lời?", "Agentforce understands the question, looks up the order and replies.|Agentforce hiểu câu hỏi, tra đơn hàng rồi trả lời."],
    [["p"], "Two people open the same home page and see different banners. Who chose them?|Hai người mở cùng một trang chủ mà thấy hai banner khác nhau. Ai chọn?", "Personalization chooses for each person. No agent is needed for this.|Personalization chọn theo từng khách. Việc này không cần agent."],
    [["mi"], "Which ad channel brings the cheapest orders? Who puts the numbers side by side?|Kênh quảng cáo nào mang về đơn rẻ nhất? Ai đặt các con số cạnh nhau?", "Marketing Intelligence joins the ad platforms and compares them.|Marketing Intelligence gom các nền tảng quảng cáo lại và so sánh."],
    [["af", "p"], "In the chat, a customer gets three products that suit them. Who worked on it?|Trong chat, khách nhận được ba món hợp với mình. Ai đã làm?", "Agentforce understood and replied. Personalization chose the three products.|Agentforce hiểu ý và trả lời. Personalization chọn ba món."],
    [["p"], "Which suggestion on the website led to a sale? Whose report shows it?|Gợi ý nào trên website dẫn tới đơn hàng? Báo cáo của ai cho thấy điều đó?", "A trap: this report is called Personalization Intelligence, and it belongs to Personalization.|Câu này có bẫy: báo cáo đó tên là Personalization Intelligence và thuộc về Personalization."],
    [["af", "mi"], "A proposal appears: move money from ad B to ad A. Who wrote it, with whose numbers?|Có một đề xuất: chuyển tiền từ quảng cáo B sang A. Ai viết, dựa trên số liệu của ai?", "Intelligence has the numbers, and an agent turns them into a proposal. It is still Beta.|Intelligence có số liệu, agent biến thành đề xuất. Tính năng này còn Beta."],
    [["man"], "The proposal is on the screen. Who lets the money move?|Đề xuất đã hiện trên màn hình. Ai cho phép chuyển tiền?", "A person approves. Until then, nothing changes.|Con người duyệt. Chưa duyệt thì chưa có gì thay đổi."],
    [["man"], "The ad report shows that students buy most. Who turns that into a new offer in Personalization?|Báo cáo quảng cáo cho thấy sinh viên mua nhiều nhất. Ai biến điều đó thành ưu đãi mới trong Personalization?", "We found no documented direct link between these two products, so a person carries the lesson across.|Chúng tôi không tìm thấy tài liệu nào mô tả đường nối trực tiếp giữa hai sản phẩm này, nên con người phải mang bài học sang."],
  ];
  var turnNo = 0, guess = [], checked = false, marks = [];
  function crewName(k) { return k === "man" ? t("A person|Con người") : NAME[k]; }
  function renderQuiz() {
    var c = CASES[turnNo], done = turnNo === CASES.length, score = marks.filter(Boolean).length;
    var html = '<div class="marks" role="img" aria-label="' + t(score + " right so far|Đúng " + score + " câu") + '">' + CASES.map(function (x, i) {
      return '<i class="' + (i < marks.length ? (marks[i] ? "hit" : "miss") : i === turnNo ? "here" : "") + '"></i>';
    }).join("") + "</div>";
    if (done) {
      html += '<p class="ques">' + t(score + " of 8 right|Đúng " + score + "/8 câu") + '</p><p class="tell">' +
        t(score === 8 ? "You can tell the three apart, and you know when a person has to step in.|Bạn đã phân biệt được ba sản phẩm, và biết lúc nào cần con người." : "Look again at these:|Bạn xem lại mấy câu này nhé:") + "</p>";
      if (score < 8) html += '<ul class="again">' + CASES.filter(function (x, i) { return !marks[i]; }).map(function (x) { return "<li>" + t(x[1]) + "<span>" + t(x[2]) + "</span></li>"; }).join("") + "</ul>";
      html += '<button class="main" data-go="again">' + t("Play again|Chơi lại") + "</button>";
    } else {
      html += '<p class="ques">' + t(c[1]) + '</p><div class="crew">' + CREW.map(function (k) {
        var mine = guess.indexOf(k) >= 0, right = c[0].indexOf(k) >= 0;
        return '<button data-k="' + k + '" class="' + k + (mine ? " mine" : "") + (checked ? (right ? " right" : mine ? " wrong" : " idle") : "") + '" aria-pressed="' + mine + '"' + (checked ? " disabled" : "") + ">" + ic(k === "man" ? "lan" : k) + "<span>" + crewName(k) + "</span></button>";
      }).join("") + '</div><p class="tell" aria-live="polite">' + (checked ? "<b>" + t(marks[turnNo] ? "Right. |Đúng rồi. " : "Not quite. |Chưa đúng. ") + "</b>" + t(c[2])
        : t(c[0].length > 1 ? "Pick two.|Chọn hai." : "Pick one.|Chọn một.")) + "</p>" +
        '<button class="main" data-go="' + (checked ? "next" : "check") + '"' + (checked || guess.length === c[0].length ? "" : " disabled") + ">" +
        t(!checked ? "Check|Kiểm tra" : turnNo === CASES.length - 1 ? "See the result|Xem kết quả" : "Next question|Câu tiếp") + "</button>";
    }
    $(".game").innerHTML = html;
  }
  $(".game").onclick = function (e) {
    var b = e.target.closest("button"), back;
    if (!b || b.disabled) return;
    if (b.dataset.k) {
      var k = b.dataset.k, at = guess.indexOf(k), most = CASES[turnNo][0].length;
      if (at >= 0) guess.splice(at, 1); else { guess.push(k); if (guess.length > most) guess.shift(); }
      back = '[data-k="' + k + '"]';
    } else if (b.dataset.go === "check") {
      checked = true;
      marks[turnNo] = guess.every(function (k) { return CASES[turnNo][0].indexOf(k) >= 0; });
      back = "[data-go]";
    } else {
      if (b.dataset.go === "again") { turnNo = 0; marks = []; } else turnNo++;
      guess = []; checked = false;
      back = turnNo === CASES.length ? "[data-go]" : ".crew button";
    }
    renderQuiz();
    $(".game " + back).focus({ preventScroll: true });
  };

  /* ---- The conclusion under each part: one sentence for the whole part, then its cases. ----
     A case is [name, result, show it, is it shown now]. Tapping one shows it in the part above. */
  function flipTo(af, p, mi) { on = { af: af, p: p, mi: mi }; renderSwitches(); }
  function shelfTo(a, b) { who = a; says = b; gone = {}; renderShelf(); }
  function budgetTo(n) { reply = ""; drawBudget(); glideTo(n); }
  function stepTo(n) { setPlaying(false); goStep(n); }
  function choose(k) { chosen = k; drawRiver(); }
  var SUMS = {
    map: ["Agentforce works directly with each of the other two. Personalization and Intelligence only meet through the data and through you.|Agentforce làm việc trực tiếp với từng bên còn lại. Personalization và Intelligence chỉ gặp nhau qua dữ liệu và qua bạn.", [
      ["Agentforce ↔ Personalization", "During the chat: one asks, the other chooses.|Ngay trong lúc chat: một bên hỏi, một bên chọn.", function () { pick("af-p"); }, function () { return picked === "af-p"; }],
      ["Intelligence ↔ Agentforce", "For your team: one finds the problem, the other proposes a fix. Still Beta.|Cho đội của bạn: một bên phát hiện, một bên đề xuất cách sửa. Còn Beta.", function () { pick("mi-af"); }, function () { return picked === "mi-af"; }],
      ["Intelligence ↔ Personalization", "No direct link that we could find. A person carries the lesson across.|Chưa tìm thấy đường nối trực tiếp. Con người mang bài học từ bên này sang bên kia.", function () { pick("mi-p"); }, function () { return picked === "mi-p"; }],
    ]],
    chat: ["Lan sees one short reply. Behind it, each product did only its own part, and Data 360 kept the notes.|Lan chỉ thấy một câu trả lời ngắn. Phía sau, mỗi sản phẩm làm đúng phần của mình, còn Data 360 ghi lại tất cả.", [
      ["Before the chat|Trước khi chat", "Data 360 learns what Lan looks at.|Data 360 ghi lại Lan xem gì.", function () { stepTo(0); }, function () { return step === 0; }],
      ["In the chat|Trong lúc chat", "Agentforce understands, Personalization chooses, Agentforce answers.|Agentforce hiểu ý, Personalization chọn, Agentforce trả lời.", function () { stepTo(5); }, function () { return step > 0 && step < 8; }],
      ["Later that week|Cuối tuần đó", "Intelligence compares, an agent proposes, a person decides.|Intelligence so sánh, agent đề xuất, con người quyết định.", function () { stepTo(9); }, function () { return step > 7; }],
    ]],
    shelf: ["What the customer says now beats the past. The past beats knowing nothing.|Lời khách nói lúc này thắng quá khứ. Có quá khứ thì vẫn hơn là không biết gì.", [
      ["History only|Chỉ có lịch sử", "Lan sees backpacks, like all week.|Lan thấy balo, như cả tuần nay.", function () { shelfTo(0, 0); }, function () { return who < 2 && says === 0; }],
      ["History and words|Có lịch sử, có lời nói", "Lan asks for a family tent, and the 4-person tent jumps to the top.|Lan hỏi lều cho cả nhà, lều 4 người nhảy lên đầu.", function () { shelfTo(0, 1); }, function () { return says > 0; }],
      ["Neither|Không có cả hai", "A new visitor sees best sellers.|Khách mới thấy hàng bán chạy.", function () { shelfTo(2, 0); }, function () { return who === 2 && says === 0; }],
    ]],
    budget: ["More for the better ad, but not everything. The agent proposes, and you answer for the decision.|Dồn thêm cho quảng cáo tốt hơn, nhưng đừng dồn hết. Agent đề xuất, còn bạn chịu trách nhiệm về quyết định.", [
      ["Half each|Chia đôi", total(50) + " orders|" + total(50) + " đơn", function () { budgetTo(50); }, function () { return share === 50; }],
      ["$700 for A, $300 for B|$700 cho A, $300 cho B", total(70) + " orders for the same money|" + total(70) + " đơn, vẫn số tiền đó", function () { budgetTo(70); }, function () { return share === 70; }],
      ["Everything on A|Dồn hết cho A", total(100) + " orders, fewer than half each|" + total(100) + " đơn, ít hơn cả chia đôi", function () { budgetTo(100); }, function () { return share === 100; }],
    ]],
    loops: ["The fast loop makes each conversation better. The slow loop makes the business better, and it waits for a person.|Vòng nhanh làm từng cuộc trò chuyện tốt hơn. Vòng chậm làm cả doanh nghiệp tốt hơn, và phải chờ con người.", [
      ["Fast: every chat|Nhanh: mỗi cuộc chat", "Agentforce → Personalization → Data 360. No approval needed.|Agentforce → Personalization → Data 360. Không cần ai duyệt."],
      ["Slow: about every week|Chậm: khoảng mỗi tuần", "Data 360 → Intelligence → agent → a person approves.|Data 360 → Intelligence → agent → con người duyệt."],
    ]],
    off: ["Lan feels it when Agentforce or Personalization is missing. Your team feels it when Intelligence is missing.|Thiếu Agentforce hoặc Personalization thì Lan nhận ra ngay. Thiếu Intelligence thì đội marketing mới là người thấy khó.", [
      ["All three on|Bật cả ba", "Lan gets the right tent, and the team knows what to do next.|Lan nhận đúng chiếc lều, đội marketing biết nên làm gì tiếp.", function () { flipTo(true, true, true); }, function () { return on.af && on.p && on.mi; }],
      ["Without Agentforce|Thiếu Agentforce", "Nobody hears that it is a gift.|Không ai nghe được là Lan mua quà.", function () { flipTo(false, true, true); }, function () { return !on.af && on.p && on.mi; }],
      ["Without Personalization|Thiếu Personalization", "A friendly reply, but nobody picks products for Lan.|Trả lời lịch sự, nhưng không ai chọn món cho Lan.", function () { flipTo(true, false, true); }, function () { return on.af && !on.p && on.mi; }],
      ["Without Intelligence|Thiếu Intelligence", "Lan notices nothing. The team cannot tell which ad is worth its money.|Lan không thấy khác gì. Đội marketing không biết quảng cáo nào đáng tiền.", function () { flipTo(true, true, false); }, function () { return on.af && on.p && !on.mi; }],
    ]],
    flow: ["Most results need only one product. Two of them need teamwork, and Agentforce is part of both.|Phần lớn kết quả chỉ cần một sản phẩm. Có hai kết quả cần phối hợp, và cả hai đều có Agentforce.", [
      ["The right products in chat|Đúng món ngay trong chat", "Agentforce and Personalization|Agentforce và Personalization", function () { choose("cards"); }, function () { return chosen === "cards"; }],
      ["Budget suggestions|Đề xuất ngân sách", "Agentforce and Intelligence|Agentforce và Intelligence", function () { choose("budget"); }, function () { return chosen === "budget"; }],
      ["Orders|Đơn hàng", "The one input that feeds both Personalization and Intelligence|Đầu vào duy nhất nuôi cả Personalization lẫn Intelligence", function () { choose("sales"); }, function () { return chosen === "sales"; }],
    ]],
  };
  function renderSums() {
    Object.keys(SUMS).forEach(function (k) {
      var box = $("#" + k + " .sum");
      if (!box) { box = document.createElement("div"); box.className = "sum"; $("#" + k).appendChild(box); }
      var live = !!SUMS[k][1][0][2];
      box.innerHTML = "<h3>" + t("What to remember|Kết luận") + '</h3><p class="take">' + t(SUMS[k][0]) + "</p>" + (live ? "<small>" + t("Tap a line to see it above.|Bấm một dòng để xem lại ở phần trên.") + "</small>" : "") +
        '<div class="cases">' + SUMS[k][1].map(function (c, i) {
          var text = "<b>" + t(c[0]) + "</b><span>" + t(c[1]) + "</span>";
          return live ? '<button data-case="' + i + '">' + text + "</button>" : "<div>" + text + "</div>";
        }).join("") + "</div>";
      box.onclick = function (e) {
        var b = e.target.closest("[data-case]");
        if (!b) return;
        SUMS[k][1][b.dataset.case][2]();
        markSums();
        var stage = $("#" + k + " .say").nextElementSibling; // on a phone it is often above the screen by now
        if (stage.getBoundingClientRect().top < 0) stage.scrollIntoView({ block: "start", behavior: calm.matches ? "auto" : "smooth" });
      };
    });
    markSums();
  }
  function markSums() {
    if (!$(".sum")) return; // the parts are drawn once before their conclusions
    Object.keys(SUMS).forEach(function (k) {
      $$("#" + k + " [data-case]").forEach(function (b, i) {
        var now = String(!!SUMS[k][1][i][3]());
        if (b.getAttribute("aria-pressed") !== now) b.setAttribute("aria-pressed", now);
      });
    });
  }

  /* ---- The whole page in five lines ---- */
  var RECAP = [
    ["af", "Agentforce", "Talks and acts. Without it, nobody hears what the customer wants today.|Nói chuyện và làm việc. Thiếu nó, không ai nghe được hôm nay khách muốn gì."],
    ["p", "Personalization", "Chooses for one person. Without it, everyone gets the same shelf.|Chọn cho từng người. Thiếu nó, ai cũng thấy cùng một kệ hàng."],
    ["mi", "Marketing Intelligence", "Counts and compares. Without it, nobody knows which ad is worth its money.|Đếm và so sánh. Thiếu nó, không ai biết quảng cáo nào đáng tiền."],
    ["d", "Data 360", "Holds the customer data they share. If a customer is split into three records here, all three get that customer wrong.|Giữ dữ liệu khách dùng chung. Một khách bị tách thành ba hồ sơ ở đây thì cả ba đều hiểu sai khách đó."],
    ["man", "You|Bạn", "Approve the budget, and carry lessons from Intelligence over to Personalization.|Duyệt ngân sách, và mang bài học từ Intelligence sang Personalization."],
  ];
  function renderRecap() {
    $(".recap").innerHTML = RECAP.map(function (x) { return '<li class="' + x[0] + '">' + ic(x[0] === "man" ? "lan" : x[0]) + "<b>" + t(x[1]) + "</b><p>" + t(x[2]) + "</p></li>"; }).join("");
  }

  /* ---- 9. Evidence ---- */
  var H = function (id) { return "https://help.salesforce.com/s/articleView?id=" + id + "&language=en_US&type=5"; };
  var SF = "https://www.salesforce.com/";
  var LINKS = [
    ["Agentforce ↔ Personalization", "yes", "Documented|Có tài liệu", "An agent action turns the conversation into intent, and Personalization uses it to choose. Showing product cards in chat takes a developer.|Một action của agent biến cuộc trò chuyện thành ý định, Personalization dùng nó để chọn. Muốn hiện thẻ sản phẩm trong chat thì cần lập trình viên.",
      [["Salesforce Engineering", "https://engineering.salesforce.com/how-agentforce-enabled-conversational-recommendations-with-ai-driven-intent-on-data-360/"], ["Product page|Trang sản phẩm", SF + "marketing/personalization/"], ["SFMC Tips #386", "https://medium.com/@marketingcloudtips/personalization-display-recommendation-cards-in-enhanced-web-chat-v2-dc301ea9f07b"]]],
    ["Marketing Intelligence ↔ Agentforce", "part", "Documented, Beta|Có tài liệu, đang Beta", "Budget Reallocation proposes budget changes and Data Guardian checks campaign names. Do not build anything important on a Beta.|Budget Reallocation đề xuất đổi ngân sách, Data Guardian kiểm tra tên chiến dịch. Đang Beta thì đừng dựng việc quan trọng trên đó.",
      [["Agents and Data Usage", H("mktg.mc_mi_agents_and_data_usage.htm")], ["Budget Reallocation", H("mktg.mc_mi_budget_reallocation_overview.htm")]]],
    ["Marketing Intelligence ↔ Personalization", "no", "Not found|Không tìm thấy", "Both run on Data 360, but the pages we read describe no direct exchange. A person carries the lesson from one to the other.|Cả hai chạy trên Data 360, nhưng các trang chúng tôi đọc không mô tả trao đổi trực tiếp nào. Con người mang bài học từ bên này sang bên kia.",
      [["What is Marketing Cloud?", "https://salesforce.com/marketing/agentforce-marketing-explained"]]],
  ];
  var TWINS = [["p", "Personalization Intelligence", "The reports inside Personalization: which suggestion led to a sale, how many requests were used.|Báo cáo nằm trong Personalization: gợi ý nào dẫn tới đơn hàng, đã dùng bao nhiêu request."],
    ["mi", "Marketing Intelligence", "A separate product that compares all channels, ads included.|Sản phẩm riêng, so sánh mọi kênh, có cả quảng cáo."]];
  var PRICES = [["af", "Agentforce", "By use: 20 Flex Credits for a standard action, and 100,000 credits cost $500|Theo mức dùng: 20 Flex Credits cho một action thông thường, 100.000 credit giá $500"],
    ["p", "Personalization", "From $8,000 a month per org|Từ $8.000 mỗi tháng, mỗi org"], ["mi", "Marketing Intelligence", "$10,000 a month per org|$10.000 mỗi tháng, mỗi org"],
    ["d", "Data 360", "Required for Personalization and Marketing Intelligence; uses credits|Bắt buộc với Personalization và Marketing Intelligence; tốn credit"]];
  function a(text, href) { return '<a href="' + href + '"' + (href.indexOf("http") ? "" : ' target="_blank" rel="noopener"') + ">" + t(text) + "</a>"; }
  function renderProof() {
    $(".links").innerHTML = LINKS.map(function (l) {
      return "<div><b>" + l[0] + '</b><strong class="' + l[1] + '">' + t(l[2]) + "</strong><div><p>" + t(l[3]) + "</p>" + l[4].map(function (s) { return a(s[0], s[1]); }).join("") + "</div></div>";
    }).join("");
    $(".twins").innerHTML = TWINS.map(function (x) { return '<div class="' + x[0] + '"><b>' + x[1] + "</b><p>" + t(x[2]) + "</p></div>"; }).join("");
    $(".price").innerHTML = "<table>" + PRICES.map(function (x) { return '<tr class="' + x[0] + '"><th scope="row">' + x[1] + "</th><td>" + t(x[2]) + "</td></tr>"; }).join("") + "</table><p>" +
      t("US list prices, December 2026. |Giá list tại Mỹ, tháng 12/2026. ") + a("Marketing", SF + "marketing/pricing/") + " · " + a("Analytics", SF + "marketing/analytics/pricing/") + " · " + a("Agentforce", SF + "agentforce/pricing/") + "</p>";
    $(".more").innerHTML = a("Personalization study map|Bản đồ Personalization", "personalization.html") + a("Intelligence study map|Bản đồ Intelligence", "intelligence.html") + a("Agentforce practice exam|Luyện đề Agentforce", "../exam.html?exam=agentforce");
  }

  /* ---- Language, start ---- */
  var fixed = $$("[data-vi]").map(function (e) { return [e, e.textContent, e.dataset.vi]; });
  function render() {
    document.documentElement.lang = lang;
    fixed.forEach(function (f) { f[0].textContent = lang === "vi" ? f[2] : f[1]; });
    $$("#lang span").forEach(function (s) { s.classList.toggle("on", s.lang === lang); });
    $("#lang").setAttribute("aria-label", t("Switch to Vietnamese|Chuyển sang tiếng Anh"));
    $("#home").setAttribute("aria-label", t("All lessons|Tất cả bài học"));
    $("#prev").innerHTML = ic("prev"); $("#prev").setAttribute("aria-label", t("Previous step|Bước trước"));
    $("#next").innerHTML = ic("next"); $("#next").setAttribute("aria-label", t("Next step|Bước sau"));
    $("#seek").setAttribute("aria-label", t("Step|Bước"));
    renderLand(); goStep(step); setPlaying(!!timer); renderShelf(); renderBudget(); renderLoops(); renderSwitches(); renderRiver(); renderQuiz(); renderProof(); renderSums(); renderRecap();
  }
  $("#lang").onclick = function () {
    lang = lang === "vi" ? "en" : "vi";
    try { localStorage.setItem(LANG_KEY, lang); } catch (e) { /* ignore */ }
    render();
  };
  $("#top").appendChild(window.UI.renderThemeSwitch());
  readColors();
  render();
  whileSeen(ground, drawLand);
  whileSeen($("#rings"), turn);
  whileSeen(river, flowOn);
})();
