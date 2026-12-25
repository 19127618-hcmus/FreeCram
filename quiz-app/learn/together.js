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
    lamp: '<path d="M9 6h6l1.500 12h-9zM8 21h8M10 6a2 2 0 0 1 4 0"/>',
    prev: '<path d="M14.500 6l-6 6 6 6"/>', next: '<path d="M9.500 6l6 6-6 6"/>',
    play: '<path d="M8 5.500v13l10.500-6.500z" fill="currentColor"/>', pause: '<path d="M9 6v12M15 6v12"/>',
  };
  function ic(name) { return '<svg class="ic" viewBox="0 0 24 24" aria-hidden="true">' + ICON[name] + "</svg>"; }
  var NAME = { af: "Agentforce", p: "Personalization", mi: "Marketing Intelligence", d: "Data 360", lan: "Lan" };
  var SHORT = { af: "Agentforce", p: "Personalization", mi: "Intelligence", d: "Data 360", lan: "Lan" };

  // Runs draw(seconds since the last frame) only while the element is on screen.
  function whileSeen(element, draw) {
    var seen = false, last = 0, asked = 0;
    function frame(now) {
      asked = 0;
      draw(Math.min(0.05, (now - last) / 1000));
      last = now;
      ask();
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

  /* ---- 1. The land: Data 360 is the ground, each product a peak, each link a trail ---- */
  var PEAKS = { af: [0.5, 0.15], mi: [0.18, 0.66], p: [0.82, 0.66], d: [0.5, 0.52] };
  var TRAILS = {
    "af-p": { a: "af", b: "p", bend: [0.8, 0.25], chip: [0.76, 0.37], text: "Asks, gets a choice|Hỏi, nhận gợi ý" },
    "mi-af": { a: "mi", b: "af", bend: [0.2, 0.25], chip: [0.24, 0.37], text: "Finds, proposes|Phát hiện, đề xuất" },
    "mi-p": { a: "mi", b: "p", bend: [0.5, 1.12], chip: [0.5, 0.89], text: "No direct link|Không nối trực tiếp", dash: true },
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
  var COLS = 84, ROWS = 56, field = new Float32Array((COLS + 1) * (ROWS + 1)), owner = new Uint8Array(field.length);
  var KEYS = ["af", "mi", "p", "d"];

  function readColors() {
    var css = getComputedStyle(document.documentElement);
    KEYS.concat("bg").forEach(function (k) { tint[k] = css.getPropertyValue("--" + k).trim(); });
  }
  function wanted(k) {
    if (picked === k) return 1.25;
    return picked.split("-").indexOf(k) >= 0 ? 1.0 : k === "d" ? 0.42 : 0.62;
  }
  function shore(x) { return 1 - Math.exp(-x * x / 0.006); }
  function survey() { // the height of the ground on a grid, and which peak is nearest
    for (var y = 0; y <= ROWS; y++) for (var x = 0; x <= COLS; x++) {
      var u = x / COLS, v = y / ROWS, sum = 0, best = 0, who = 3;
      for (var i = 0; i < 4; i++) {
        var at = PEAKS[KEYS[i]], dx = (u - at[0]) * 1.15, dy = v - at[1];
        var h = height[KEYS[i]] * Math.exp(-(dx * dx + dy * dy) / 0.034);
        sum += h;
        if (h > best) { best = h; who = i; }
      }
      var edge = shore(u) * shore(1 - u) * shore(v) * shore(1 - v); // the lines close before the edge
      sum += 0.07 * Math.sin(u * 13 + 1.7 * Math.sin(v * 7)) + 0.06 * Math.cos(v * 11 + 2 * Math.sin(u * 6)) + 0.1;
      field[y * (COLS + 1) + x] = sum * edge;
      owner[y * (COLS + 1) + x] = who;
    }
  }
  function contours() { // marching squares
    var sx = W / COLS, sy = H / ROWS, w = COLS + 1;
    for (var n = 1; n <= 13; n++) {
      var level = n * 0.095;
      var paths = [new Path2D(), new Path2D(), new Path2D(), new Path2D()];
      for (var y = 0; y < ROWS; y++) for (var x = 0; x < COLS; x++) {
        var i = y * w + x, a = field[i] - level, b = field[i + 1] - level, c = field[i + w + 1] - level, d = field[i + w] - level;
        var pts = [];
        if (a * b < 0) pts.push(x + a / (a - b), y);
        if (b * c < 0) pts.push(x + 1, y + b / (b - c));
        if (d * c < 0) pts.push(x + d / (d - c), y + 1);
        if (a * d < 0) pts.push(x, y + a / (a - d));
        for (var k = 0; k + 3 < pts.length; k += 4) {
          paths[owner[i]].moveTo(pts[k] * sx, pts[k + 1] * sy);
          paths[owner[i]].lineTo(pts[k + 2] * sx, pts[k + 3] * sy);
        }
      }
      paths.forEach(function (path, who) {
        ctx.strokeStyle = n < 4 ? tint.d : tint[KEYS[who]];
        ctx.globalAlpha = n < 4 ? 0.3 : Math.min(0.75, 0.22 + n * 0.045);
        ctx.lineWidth = n % 4 === 0 ? 1.7 : 1;
        ctx.stroke(path);
      });
    }
    ctx.globalAlpha = 1;
  }
  function along(tr, s) {
    var a = PEAKS[tr.a], b = PEAKS[tr.b], c = tr.bend, r = 1 - s;
    return [(r * r * a[0] + 2 * r * s * c[0] + s * s * b[0]) * W, (r * r * a[1] + 2 * r * s * c[1] + s * s * b[1]) * H];
  }
  function trails() {
    Object.keys(TRAILS).forEach(function (id) {
      var tr = TRAILS[id], on = picked === id, a = along(tr, 0), b = along(tr, 1);
      ctx.beginPath();
      ctx.moveTo(a[0], a[1]);
      ctx.quadraticCurveTo(tr.bend[0] * W, tr.bend[1] * H, b[0], b[1]);
      ctx.strokeStyle = tint.bg; ctx.lineWidth = 12; ctx.setLineDash([]); ctx.stroke();
      var paint = ctx.createLinearGradient(a[0], a[1], b[0], b[1]);
      paint.addColorStop(0, tint[tr.a]); paint.addColorStop(1, tint[tr.b]);
      ctx.strokeStyle = paint; ctx.lineWidth = on ? 4.5 : 2.5; ctx.setLineDash(tr.dash ? [7, 9] : []); ctx.stroke();
      ctx.setLineDash([]);
      if (tr.dash) return; // nobody walks where there is no trail
      for (var i = 0; i < 6; i++) { // walkers in both directions, in the color of who sent them
        var back = i % 2, s = (clock * (on ? 0.22 : 0.1) + i / 6) % 1, p = along(tr, back ? 1 - s : s);
        ctx.beginPath(); ctx.arc(p[0], p[1], on ? 6 : 4, 0, 7);
        ctx.fillStyle = tint[back ? tr.b : tr.a]; ctx.fill();
        ctx.lineWidth = 2; ctx.strokeStyle = tint.bg; ctx.stroke();
      }
    });
  }
  function drawLand(dt) {
    if (!W) return;
    clock += dt;
    KEYS.forEach(function (k) {
      height[k] = dt ? height[k] + (wanted(k) - height[k]) * Math.min(1, dt * 5) : calm.matches ? wanted(k) : height[k];
    });
    survey();
    ctx.clearRect(0, 0, W, H);
    contours();
    trails();
  }
  function place(element, at) { element.style.left = at[0] * 100 + "%"; element.style.top = at[1] * 100 + "%"; }
  function renderLand() {
    $$("button", ground).forEach(function (b) { b.remove(); });
    function add(id, cls, html, at) {
      var b = document.createElement("button");
      b.className = cls + (picked === id ? " on" : "");
      b.innerHTML = html;
      b.dataset.id = id;
      b.setAttribute("aria-pressed", String(picked === id));
      place(b, at);
      b.onclick = function () { pick(id); };
      ground.appendChild(b);
    }
    ["af", "mi", "p", "d"].forEach(function (k) {
      add(k, "peak " + k, '<span class="disc">' + ic(k) + "</span><b>" + NAME[k] + "</b>", PEAKS[k]);
    });
    Object.keys(TRAILS).forEach(function (k) { add(k, "trail", t(TRAILS[k].text), TRAILS[k].chip); });
    renderAbout();
  }
  function renderAbout() {
    var a = ABOUT[picked];
    $("#about").innerHTML = "<h3>" + t(a[0]) + "</h3><p>" + t(a[1]) + "</p><dl>" + a.slice(2).map(function (x) {
      return "<div><dt>" + t(x[0]) + "</dt><dd>" + t(x[1]) + "</dd></div>";
    }).join("") + "</dl>";
  }
  function pick(id) {
    picked = id;
    $$("button", ground).forEach(function (b) {
      var on = b.dataset.id === id;
      b.classList.toggle("on", on);
      b.setAttribute("aria-pressed", String(on));
    });
    renderAbout();
    if (calm.matches) drawLand(0);
  }
  new ResizeObserver(function () {
    W = ground.clientWidth; H = ground.clientHeight;
    var r = Math.min(2, window.devicePixelRatio || 1);
    canvas.width = W * r; canvas.height = H * r;
    ctx.setTransform(r, 0, 0, r, 0, 0);
    drawLand(0);
  }).observe(ground);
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
    ["lan", "d", "Before the chat|Trước khi chat", "Lan looks at backpacks|Lan xem balo", "The website sends each view to Data 360. Her record now says: likes backpacks.|Website gửi từng lượt xem về Data 360. Hồ sơ của Lan giờ ghi: thích balo."],
    ["lan", "af", "In the chat|Trong lúc chat", "Lan asks for something else|Lan hỏi một món khác", "She opens the chat and asks for a tent, as a gift.|Lan mở khung chat, hỏi mua lều để tặng."],
    ["af", "af", "In the chat|Trong lúc chat", "Agentforce picks out what matters|Agentforce lọc ra ý chính", "From her sentence it takes: tent, four people, a gift for someone else.|Từ câu của Lan, nó rút ra: lều, bốn người, mua tặng người khác."],
    ["af", "p", "In the chat|Trong lúc chat", "It asks Personalization|Nó hỏi Personalization", "It passes on that intent and Lan’s customer code. It does not guess who she is.|Nó gửi kèm ý định đó và mã khách của Lan. Nó không đoán Lan là ai."],
    ["p", "d", "In the chat|Trong lúc chat", "Personalization looks things up|Personalization tra dữ liệu", "It reads Lan’s record and the product list from Data 360.|Nó đọc hồ sơ của Lan và danh sách sản phẩm trong Data 360."],
    ["p", "af", "In the chat|Trong lúc chat", "It sends back three tents|Nó trả về ba chiếc lều", "Lan likes backpacks, but this is a gift. What she says now counts more than her history.|Lan thích balo, nhưng lần này là mua tặng. Lời Lan nói lúc này được ưu tiên hơn lịch sử."],
    ["af", "lan", "In the chat|Trong lúc chat", "Agentforce answers with product cards|Agentforce trả lời kèm thẻ sản phẩm", "Lan sees one short reply. She does not notice that two products worked on it.|Lan chỉ thấy một câu trả lời ngắn, không hề biết có hai sản phẩm cùng làm."],
    ["lan", "d", "In the chat|Trong lúc chat", "Lan puts one in the cart|Lan bỏ một chiếc vào giỏ", "This goes back to Data 360, so the next choice starts from fresher data.|Việc này được ghi lại vào Data 360, nên lần chọn sau dựa trên dữ liệu mới hơn."],
    ["d", "mi", "Later that week|Cuối tuần đó", "Intelligence joins orders and ad costs|Intelligence nối đơn hàng với chi phí quảng cáo", "Not only Lan’s order, but everyone’s. Ad B turns out to cost twice as much for each order.|Không chỉ đơn của Lan mà của mọi khách. Hóa ra quảng cáo B tốn gấp đôi cho mỗi đơn."],
    ["mi", "af", "Later that week|Cuối tuần đó", "An agent proposes a change, a person decides|Agent đề xuất, con người quyết định", "Budget Reallocation (Beta) suggests moving money to ad A. Nothing moves until someone approves.|Budget Reallocation (Beta) gợi ý chuyển tiền sang quảng cáo A. Chưa ai duyệt thì chưa có gì thay đổi."],
  ];
  var step = 0, timer = 0;
  function drawStep() {
    var s = STEPS[step], w = $(".lanes").clientWidth, h = w <= 528 ? 240 : 330, gap = (h - 24) / STEPS.length;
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
    }).join("") + '</div><svg viewBox="0 0 ' + w + " " + h + '" preserveAspectRatio="none" aria-hidden="true">' + svg + "</svg>";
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
  function goStep(n) { step = Math.max(0, Math.min(STEPS.length - 1, n)); drawStep(); drawPhone(); }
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

  /* ---- 3. Two loops ---- */
  var LOOPS = [
    { r: 88, speed: 0.3, title: "The fast loop: one customer|Vòng nhanh: một khách", stops: [["af", "The customer asks, Agentforce understands|Khách hỏi, Agentforce hiểu ý"], ["p", "Personalization chooses|Personalization chọn"], ["d", "Data 360 records the reaction|Data 360 ghi lại phản ứng"]] },
    { r: 164, speed: 0.035, title: "The slow loop: the whole business|Vòng chậm: cả doanh nghiệp", stops: [["d", "Data 360 collects orders and ad costs|Data 360 gom đơn hàng và chi phí quảng cáo"], ["mi", "Intelligence compares|Intelligence so sánh"], ["af", "An agent proposes a change|Agent đề xuất thay đổi"], ["ok", "A person approves|Con người duyệt"]] },
  ];
  var turned = [0, 0], lit = [-1, -1];
  function polar(r, part) { var a = part * 2 * Math.PI - Math.PI / 2; return [200 + r * Math.cos(a), 200 + r * Math.sin(a)]; }
  function renderLoops() {
    $("#rings").innerHTML = LOOPS.map(function (l, n) {
      return '<circle cx="200" cy="200" r="' + l.r + '" fill="none" stroke="var(--border-strong)" stroke-width="2"/>' +
        l.stops.map(function (s, i) {
          var at = polar(l.r, i / l.stops.length);
          return '<g class="' + s[0] + '" style="color:var(--c,var(--good))"><circle class="stop" cx="' + at[0] + '" cy="' + at[1] + '" r="27"/>' +
            '<svg class="ic" x="' + (at[0] - 13) + '" y="' + (at[1] - 13) + '" width="26" height="26" viewBox="0 0 24 24">' + ICON[s[0]] + "</svg></g>";
        }).join("") + '<circle id="run' + n + '" r="8" fill="var(--text)" stroke="var(--bg)" stroke-width="3"/>';
    }).join("");
    $(".legend").innerHTML = LOOPS.map(function (l) {
      return "<div><h3>" + t(l.title) + "</h3><ol>" + l.stops.map(function (s) {
        return '<li><span class="' + s[0] + '" style="color:var(--c,var(--good))">' + ic(s[0]).replace('class="ic"', 'class="ic" style="color:inherit"') + "</span>" + t(s[1]) + "</li>";
      }).join("") + "</ol></div>";
    }).join("");
    lit = [-1, -1];
    turn(0);
    renderDays();
  }
  function turn(dt) {
    LOOPS.forEach(function (l, n) {
      turned[n] = (turned[n] + dt * l.speed) % 1;
      var at = polar(l.r, turned[n]), run = $("#run" + n), now = Math.floor(turned[n] * l.stops.length + 0.12) % l.stops.length;
      run.setAttribute("cx", at[0]); run.setAttribute("cy", at[1]);
      if (now === lit[n]) return;
      lit[n] = now;
      $$("li", $$(".legend ol")[n]).forEach(function (li, i) { li.classList.toggle("on", i === now); });
    });
  }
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

  /* ---- 4. Switches ---- */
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
    $("#verdict").textContent = t(VERDICT["" + +on.af + +on.p + +on.mi]);
  }
  $(".switches").onclick = function (e) {
    var b = e.target.closest("button");
    if (!b) return;
    on[b.dataset.k] = !on[b.dataset.k];
    b.setAttribute("aria-checked", String(on[b.dataset.k]));
    renderViews();
  };

  /* ---- 5. What goes in, what comes out ---- */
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
      return '<path class="' + (hit[i] ? "on" : "") + '" stroke="var(--' + product + ')" stroke-width="' + thick + '" d="M' + x1 + " " + y1 + "C" + m + " " + y1 + " " + m + " " + y2 + " " + x2 + " " + y2 + '"/>';
    }).join("");
    river.classList.toggle("pick", !!chosen);
    $$("button", river).forEach(function (b) {
      b.classList.toggle("on", !!hit[b.dataset.k]);
      b.setAttribute("aria-pressed", String(b.dataset.k === chosen));
    });
    $("#path").textContent = chosen ? t(BOX[chosen][1]) : t("All of this passes through Data 360 where it is customer data. The width of a stream has no meaning.|Phần nào là dữ liệu khách thì đều đi qua Data 360. Độ dày của dòng chảy không mang ý nghĩa gì.");
  }
  river.onclick = function (e) {
    var b = e.target.closest("button");
    chosen = b && b.dataset.k !== chosen ? b.dataset.k : null;
    drawRiver();
  };
  new ResizeObserver(drawRiver).observe(river);

  /* ---- 6. Evidence ---- */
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
    renderLand(); goStep(step); setPlaying(!!timer); renderLoops(); renderSwitches(); renderRiver(); renderProof();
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
})();
