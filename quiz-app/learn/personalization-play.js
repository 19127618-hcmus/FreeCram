// The parts of the Personalization study map that people can play with. The frame around them is in play.js;
// personalization/personalization-zoom-map-full.html says where each one stands. Every text is "English|Vietnamese".
(function () {
  "use strict";

  var P = window.Play, t = P.t, num = P.num, each = P.each, put = P.put, pick = P.pick, flip = P.flip, slide = P.slide, out = P.out, act = P.act, SAY = P.SAY,
    ic = P.ic, disc = P.disc, desk = P.desk, phone = P.phone, bub = P.bub, goods = P.goods, player = P.player, flips = P.flips;
  var PARTS = {};

  var TYPES = { pack: "Backpacks|Balo", tent: "Tents|Lều", shoe: "Shoes|Giày" };
  var KINDS = Object.keys(TYPES);
  var GOODS = {
    pack: ["Trail backpack|Balo leo núi", "City backpack|Balo đi phố", "Travel backpack|Balo du lịch", "Mini backpack|Balo mini"],
    tent: ["Family tent|Lều gia đình", "4-person tent|Lều 4 người", "Solo tent|Lều 1 người", "Easy tent|Lều tự bung"],
    shoe: ["Hiking shoes|Giày leo núi", "Trail shoes|Giày chạy địa hình", "Sandals|Dép quai hậu", "Rain boots|Ủng đi mưa"],
  };
  var MIX = [["tent", GOODS.tent[0]], ["pack", GOODS.pack[1]], ["shoe", GOODS.shoe[0]], ["coat", "Rain jacket|Áo mưa"]];
  function row(kind, n) { return kind ? GOODS[kind].slice(0, n || 4).map(function (g) { return [kind, g]; }) : MIX.slice(0, n || 4); }
  function best(points) { // the kind with the most points; nothing when there are none
    var top = KINDS.slice().sort(function (a, b) { return points[b] - points[a]; })[0];
    return points[top] > 0 ? top : "";
  }
  // Bars made of single actions: each piece is one thing the customer did, as wide as its points.
  var DID = ["view|xem", "cart|giỏ hàng", "purchase|mua"], TINT = ["d", "mi", "p"], SIGN = ["eye", "cart", "bag"];
  function scores() {
    return '<div class="pl-scores">' + KINDS.map(function (k) { return "<div>" + ic(k) + "<span>" + t(TYPES[k]) + "</span><u></u><b></b></div>"; }).join("") + '</div><p class="pl-key on">' +
      DID.map(function (d, i) { return '<span class="k-' + TINT[i] + '"><i></i>' + t(d) + "</span>"; }).join("") + "</p>";
  }
  function paintScores(r, actions, worth, full) { // actions: [kind, 0 view / 1 cart / 2 purchase]
    var sum = { pack: 0, tent: 0, shoe: 0 };
    actions.forEach(function (a) { sum[a[0]] += worth[a[1]]; });
    full = Math.max(full, sum.pack, sum.tent, sum.shoe);
    each(r, ".pl-scores > div", function (e, i) {
      e.classList.toggle("best", KINDS[i] === best(sum));
      put(e, "u", actions.filter(function (a) { return a[0] === KINDS[i] && worth[a[1]]; }).sort(function (a, b) { return a[1] - b[1]; }).map(function (a) { return '<i class="k-' + TINT[a[1]] + '" style="width:' + worth[a[1]] / full * 100 + '%"></i>'; }).join(""));
      e.querySelector("b").textContent = sum[KINDS[i]];
    });
    return sum;
  }
  function trail(actions) { // what the customer did, in order
    return actions.map(function (a) { return '<i class="k-' + TINT[a[1]] + '">' + ic(SIGN[a[1]]) + ic(a[0]) + "</i>"; }).join("");
  }

  /* ---- How it works: be the customer ---- */
  var MOVES = [["pack", 0, "View a backpack|Xem một balo"], ["pack", 1, "Put a backpack in the cart|Thêm balo vào giỏ"], ["tent", 0, "View a tent|Xem một lều"], ["tent", 2, "Buy a tent|Mua lều"], ["shoe", 0, "View shoes|Xem giày"]];
  PARTS.visit = {
    title: "Be the customer|Thử làm khách",
    hint: "You are new in this shop. Do something, then watch your home page. A simplified example.|Bạn là khách mới của shop. Làm gì đó rồi xem trang chủ của bạn đổi ra sao. Ví dụ đã được đơn giản hóa.",
    state: { did: [] }, // numbers of MOVES, in order
    sum: {
      say: "The shop never asks what you like. It reads what you do, and actions close to buying count most.|Shop không hỏi bạn thích gì. Nó nhìn vào việc bạn làm, việc nào càng gần lúc mua thì càng nặng điểm.",
      cases: [
        ["No action yet|Chưa làm gì", "You see what is popular with everyone.|Bạn thấy món đang được nhiều người xem.", { did: [] }],
        ["One backpack viewed|Xem một balo", "One view is enough for a page of backpacks.|Chỉ một lượt xem, trang đã đổi sang balo.", { did: [0] }],
        ["Four backpacks viewed, one tent bought|Xem bốn balo, mua một lều", "Tents win 5 to 4. One purchase weighs more than four views.|Lều thắng 5–4. Một lần mua nặng hơn bốn lượt xem.", { did: [0, 0, 0, 0, 3] }],
      ],
    },
    html: function () {
      return '<div class="pl-moves">' + MOVES.map(function (m, i) { return '<button data-do="move" data-arg="' + i + '" class="k-' + TINT[m[1]] + '"><span>' + ic(SIGN[m[1]]) + ic(m[0]) + "</span>" + t(m[2]) + "</button>"; }).join("") + '<button data-do="reset"><span>' + ic("lan") + "</span>" + t("New customer|Khách mới") +
        '</button></div><div class="pl-two wide spaced"><div class="pl-stack"><h3>' + t("What the shop noted|Shop đã ghi nhận") + "</h3>" + scores() + "</div>" + phone("Your home page|Trang chủ của bạn", "scr short") + "</div>" + SAY;
    },
    paint: function (r, s) {
      var sum = paintScores(r, s.did.map(function (i) { return MOVES[i]; }), [1, 3, 5], 12), top = best(sum);
      put(r, ".scr", '<p class="shop">Camping Shop</p><b class="head">' + (top ? t("Picked for you: |Chọn cho bạn: ") + t(TYPES[top]).toLowerCase() : t("Popular right now|Đang được xem nhiều")) + "</b>" + goods(row(top)));
      put(r, ".pl-say", t(!s.did.length ? "Nothing is known about you yet, so you see what is popular with everyone.|Shop chưa biết gì về bạn, nên bạn thấy những món đang được nhiều người xem."
        : s.did.length === 1 ? "One action was enough to change the page. A view gives 1 point, a cart 3, a purchase 5.|Chỉ một hành động là trang đã đổi. Xem được 1 điểm, thêm vào giỏ 3 điểm, mua 5 điểm."
          : "The longest bar decides. Try to make the page switch to something else.|Thanh dài nhất quyết định. Thử làm cho trang đổi sang loại khác xem."));
    },
    acts: {
      move: function (s, i) { s.did.push(i); },
      reset: function (s) { s.did = []; },
    },
  };

  /* ---- Setup: the six steps in order ---- */
  var SETUP = [
    ["Give permissions|Cấp quyền", ""],
    ["Connect the website|Kết nối website", "Someone needs the right permission before anything can be connected.|Phải có người được cấp đúng quyền thì mới kết nối được."],
    ["Load the products|Đưa sản phẩm vào", "Permissions come first, then the website: behavior takes time to collect, so start that early.|Cấp quyền trước, rồi tới website: hành vi của khách cần thời gian để gom, nên bắt đầu sớm."],
    ["Score interests|Chấm điểm sở thích", "Scores need behavior from the website and a product list to count for.|Muốn chấm điểm phải có hành vi từ website và danh sách sản phẩm."],
    ["Set the rules|Đặt quy tắc", "A rule such as “likes tents” has nothing to look at until interests are scored.|Quy tắc như “thích lều” chưa có gì để xét khi sở thích chưa được chấm điểm."],
    ["Put it on the page|Đưa lên trang", "The page would ask what to show, and nobody has set the answer yet.|Trang sẽ hỏi nên hiện gì, mà chưa ai đặt câu trả lời."],
  ];
  var SETICON = ["key", "web", "box", "star", "rule", "phone"], STAGE = ["d", "d", "mi", "mi", "p", "p"]; // two steps for each stage of the conclusion
  var MIXED = [3, 0, 5, 2, 4, 1];
  PARTS.setup = {
    title: "Put the steps in order|Xếp đúng thứ tự",
    hint: "Fill the path: tap what you would do first, then next. The order is the one of this lesson.|Lấp đầy con đường: bấm việc bạn sẽ làm trước, rồi tới việc tiếp theo. Thứ tự theo bài học này.",
    state: { done: 0, wrong: -1 },
    sum: {
      when: function (s) { return s.done === 6; },
      say: "Each step needs the one before it. If the page shows the wrong thing, go back through the steps in this order.|Bước sau cần bước trước. Trang hiện sai thì cứ lần ngược lại theo thứ tự này.",
      cases: [
        ["Steps 1–2|Bước 1–2", "Collect: permissions, then behavior from the website|Thu thập: cấp quyền, rồi lấy hành vi từ website"],
        ["Steps 3–4|Bước 3–4", "Understand: products, then interests|Hiểu khách: sản phẩm, rồi tới sở thích"],
        ["Steps 5–6|Bước 5–6", "Show: the rules, then the page|Hiển thị: quy tắc, rồi đưa lên trang"],
      ],
    },
    html: function () {
      return '<ol class="pl-path">' + SETUP.map(function (x, i) { return '<li class="k-' + STAGE[i] + '"><i></i><span></span></li>'; }).join("") + '</ol><div class="pl-names">' + MIXED.map(function (i) { return '<button class="k-' + STAGE[i] + '" data-do="tap" data-arg="' + i + '">' + ic(SETICON[i]) + "<span>" + t(SETUP[i][0]) + "</span></button>"; }).join("") + "</div>" + SAY + '<div class="pl-row">' + act("reset", "Start again|Làm lại") + "</div>";
    },
    paint: function (r, s) {
      each(r, ".pl-path li", function (e, i) {
        e.classList.toggle("yes", i < s.done);
        e.classList.toggle("now", i === s.done);
        put(e, "i", i < s.done ? ic(SETICON[i]) : String(i + 1));
        e.querySelector("span").textContent = i < s.done ? t(SETUP[i][0]) : "";
      });
      r.querySelector(".pl-names").hidden = s.done === 6;
      r.querySelector(".pl-row").hidden = !s.done;
      each(r, ".pl-names button", function (b, n) {
        var i = MIXED[n];
        b.disabled = i < s.done;
        b.className = "k-" + STAGE[i] + (i < s.done ? " idle" : i === s.wrong ? " wrong" : "");
      });
      put(r, ".pl-say", s.wrong >= 0 ? "<b>" + t("Not yet.|Chưa tới lượt.") + "</b> " + t(SETUP[s.wrong][1])
        : s.done === 6 ? t("The path is complete. From now on you pay for how much the system is used.|Con đường đã thông. Từ giờ bạn trả tiền theo mức sử dụng.")
          : s.done ? t(s.done + " of 6 done. What comes next?|Xong " + s.done + "/6 bước. Tiếp theo là gì?") : t("What comes first?|Việc đầu tiên là gì?"));
    },
    acts: {
      tap: function (s, i) { if (i === s.done) { s.done++; s.wrong = -1; } else s.wrong = i; },
      reset: function (s) { s.done = 0; s.wrong = -1; },
    },
  };

  /* ---- Identity: three traces, one person ---- */
  PARTS.join = {
    title: "How many people is this?|Đây là mấy người?",
    hint: "Lan leaves three traces. The system cannot know they belong together until Lan enters customer number 1025.|Lan để lại ba dấu vết. Hệ thống không thể biết đó là cùng một người cho tới khi Lan nhập mã khách hàng 1025.",
    state: { laptop: false, phone: false },
    sum: {
      say: "Without a shared key, one customer counts as several strangers. A login or a customer number joins them.|Không có mã chung thì một khách bị tính thành nhiều người lạ. Đăng nhập hoặc nhập mã khách hàng sẽ nối họ lại.",
      cases: [
        ["No number entered|Chưa nhập mã", "3 “people”. Emails to Lan can only talk about shoes.|3 “người”. Email gửi Lan chỉ nói được về giày.", { laptop: false, phone: false }],
        ["On one device|Nhập trên một máy", "2 “people”. Part of Lan’s behavior is still missing.|2 “người”. Vẫn thiếu một phần hành vi của Lan.", { laptop: true, phone: false }, function (s) { return s.laptop !== s.phone; }],
        ["On both devices|Nhập trên cả hai máy", "1 person. Shoes, backpacks and the tent all belong to Lan.|1 người. Giày, balo và lều đều thuộc về Lan.", { laptop: true, phone: true }],
      ],
    },
    html: function () {
      var trace = function (icon, name, what) { return "<div>" + ic(icon) + "<b>" + t(name) + "</b><small>" + t(what) + "</small></div>"; };
      return flips([flip("laptop", "Enters 1025 on the laptop|Nhập mã 1025 trên laptop", "", "af"), flip("phone", "Enters 1025 on the phone|Nhập mã 1025 trên điện thoại", "", "mi")]) +
        '<div class="pl-join"><div class="from">' + trace("laptop", "Laptop|Laptop", "Viewed 2 backpacks|Xem 2 balo") + trace("bag", "In the shop|Tại cửa hàng", "Bought shoes|Đã mua giày") + trace("phone", "Phone|Điện thoại", "Tent in the cart|Lều trong giỏ") +
        '</div><svg viewBox="0 0 300 60" preserveAspectRatio="none" aria-hidden="true"><path class="k-af"/><path class="k-p" d="M150 0V60"/><path class="k-mi"/></svg><div class="to"><div class="k-af"><i class="pl-disc">?</i><b>' + t("Stranger A17|Người lạ A17") + '</b></div><div class="k-p"><i class="pl-disc">' + ic("lan") + '</i><b>Lan, 1025</b></div><div class="k-mi"><i class="pl-disc">?</i><b>' + t("Stranger B52|Người lạ B52") + '</b></div></div></div>' + desk("What an email to Lan can talk about|Email gửi Lan nói được về", "scr low") + SAY;
    },
    paint: function (r, s) {
      var count = 3 - s.laptop - s.phone, way = function (x, joined) { var to = joined ? 150 : x; return "M" + x + " 0C" + x + " 34 " + to + " 26 " + to + " 60"; };
      r.querySelector("path.k-af").setAttribute("d", way(50, s.laptop));
      r.querySelector("path.k-mi").setAttribute("d", way(250, s.phone));
      r.querySelector(".to .k-af").classList.toggle("gone", s.laptop);
      r.querySelector(".to .k-mi").classList.toggle("gone", s.phone);
      put(r, ".scr", goods([s.laptop ? ["pack", "Backpacks viewed|Balo đã xem"] : null, ["shoe", "Shoes bought|Giày đã mua"], s.phone ? ["tent", "Tent in the cart|Lều trong giỏ"] : null]));
      put(r, ".pl-say", "<b>" + t(count === 1 ? "One person.|Một người." : count + " “people”.|" + count + " “người”.") + "</b> " + t(count === 3 ? "The backpacks and the tent belong to strangers, so nobody can remind Lan of them.|Balo và lều thuộc về hai người lạ, nên không ai nhắc được Lan về chúng."
        : count === 2 ? "One more trace is joined, but the other browser still looks like a stranger.|Đã nối thêm một dấu vết, nhưng trình duyệt còn lại vẫn như người lạ."
          : "Now the website, email and chat all know the same Lan. This is Identity Resolution.|Giờ website, email và chat đều biết cùng một Lan. Đây là Identity Resolution."));
    },
  };

  /* ---- Sitemap: teach the tool to read a page ---- */
  var SPOTS = ["who", "name", "old", "price", "add", "review"];
  var LESSON = [
    ["name", "Where is the product name?|Tên sản phẩm ở đâu?", "Product|Sản phẩm", "Trail backpack|Balo leo núi"],
    ["price", "Which price does the customer pay?|Khách trả giá nào?", "Price|Giá", "$90"],
    ["who", "What tells you who is here?|Đâu là chỗ cho biết ai đang xem?", "Person|Khách", "lan@example.com"],
    ["add", "Which button shows real interest?|Nút nào cho thấy khách quan tâm thật?", "Action|Hành động", "Add to cart|Thêm vào giỏ"],
  ];
  PARTS.teach = {
    title: "Teach it to read this page|Dạy công cụ đọc trang này",
    hint: "To the tool, a page is only text and boxes. Show it where to look.|Với công cụ, trang web chỉ là chữ và ô. Hãy chỉ cho nó biết phải nhìn vào đâu.",
    state: { at: 0, miss: -1 },
    sum: {
      when: function (s) { return s.at === LESSON.length; },
      say: "The Sitemap tells the tool where to look. Four answers are enough to understand a click.|Sitemap chỉ cho công cụ biết phải nhìn vào đâu. Bốn câu trả lời là đủ để hiểu một lần bấm.",
      cases: [
        ["Who|Ai", "The email address, not just “a visitor”|Địa chỉ email, không chỉ là “một người xem”"],
        ["What|Món gì", "The product name and the price that is really paid, not the old one|Tên sản phẩm và giá phải trả thật, không phải giá cũ"],
        ["Which action|Hành động nào", "“Add to cart” says more than “Read reviews”|“Thêm vào giỏ” nói lên nhiều hơn “Xem đánh giá”"],
      ],
    },
    html: function () {
      var spot = function (k, text) { return '<button class="' + k + '" data-do="tap" data-arg="' + SPOTS.indexOf(k) + '">' + text + "</button>"; };
      return '<div class="pl-marks">' + LESSON.map(function () { return "<i></i>"; }).join("") + '</div><p class="pl-ask short" aria-live="polite"></p><div class="pl-two wide"><figure class="pl-phone"><figcaption>' + t("The page Lan sees|Trang Lan nhìn thấy") + '</figcaption><div class="scr site">' + spot("who", "lan@example.com") + '<div class="photo">' + ic("pack") + "</div>" + spot("name", t("Trail backpack|Balo leo núi")) + "<div>" + spot("old", "$110") + spot("price", "$90") + "</div><div>" + spot("add", t("Add to cart|Thêm vào giỏ")) + spot("review", t("Read reviews|Xem đánh giá")) +
        "</div></div></figure>" + desk("The report Salesforce gets|Báo cáo Salesforce nhận được", "pl-lines") + "</div>" + SAY + '<div class="pl-row">' + act("reset", "Start again|Làm lại") + "</div>";
    },
    paint: function (r, s) {
      var end = s.at === LESSON.length, look = ["box", "coins", "lan", "cart"];
      each(r, ".pl-marks i", function (e, i) { e.className = i < s.at ? "hit" : i === s.at ? "here" : ""; });
      put(r, ".pl-ask", t(end ? "It can read this page now.|Giờ công cụ đọc được trang này rồi." : LESSON[s.at][1]));
      each(r, ".site button", function (b) {
        var k = SPOTS[b.dataset.arg];
        b.className = k + (LESSON.slice(0, s.at).some(function (l) { return l[0] === k; }) ? " known" : "") + (s.miss >= 0 && SPOTS[s.miss] === k ? " miss" : "");
      });
      put(r, ".pl-lines", LESSON.map(function (l, i) { return '<div class="' + (i < s.at ? "yes" : "zero") + '"><span>' + ic(look[i]) + t(l[2]) + "</span><b>" + (i < s.at ? t(l[3]) : "?") + "</b></div>"; }).join(""));
      r.querySelector(".pl-row").hidden = !s.at;
      put(r, ".pl-say", t(s.miss >= 0 ? "Not that one. If you teach it the wrong part, every report from the site is wrong too.|Không phải chỗ đó. Dạy sai chỗ thì mọi báo cáo từ website cũng sai theo."
        : end ? "Lan pressed “Add to cart” for a trail backpack at $90. Every product page built the same way can now be read like this.|Lan bấm “Thêm vào giỏ” cho balo leo núi, giá $90. Mọi trang sản phẩm có cùng cấu trúc giờ đều đọc được như vậy."
          : s.at ? "Right. The report has one more line.|Đúng rồi. Báo cáo có thêm một dòng." : "Tap the answer on the page.|Bấm vào câu trả lời ngay trên trang."));
    },
    acts: {
      tap: function (s, i) { if (s.at === LESSON.length) return; s.miss = SPOTS[i] !== LESSON[s.at][0] ? i : -1; if (s.miss < 0) s.at++; },
      reset: function (s) { s.at = 0; s.miss = -1; },
    },
  };

  /* ---- Affinity: choose the points. Lan's actions are those of the example on the same page ---- */
  var LANDID = [["tent", 0], ["tent", 2], ["pack", 0], ["pack", 0], ["pack", 1], ["shoe", 0]];
  PARTS.points = {
    title: "Decide what counts|Việc nào đáng nhiều điểm?",
    hint: "Six things Lan did in the shop. Change what each one is worth and see what Lan “likes”.|Sáu việc Lan đã làm trong shop. Đổi giá trị của từng việc và xem Lan “thích” gì.",
    state: { view: 1, cart: 3, buy: 5 },
    sum: {
      say: "The points are your opinion about what matters. The same customer looks different when you change them.|Điểm số là quan điểm của bạn về điều gì quan trọng. Đổi điểm thì cùng một khách sẽ trông khác đi.",
      cases: [
        ["Buying counts most|Mua được điểm cao nhất", "View 1, cart 3, buy 5: tents lead, 6 to 5.|Xem 1, giỏ 3, mua 5: lều dẫn đầu, 6–5.", { view: 1, cart: 3, buy: 5 }],
        ["Everything counts the same|Việc nào cũng như nhau", "1 point each: backpacks lead, 3 to 2, just because there were more actions.|Mỗi việc 1 điểm: balo dẫn đầu, 3–2, chỉ vì Lan bấm nhiều hơn.", { view: 1, cart: 1, buy: 1 }],
        ["A purchase counts nothing|Mua không được tính", "Backpacks lead clearly. Useful when nobody needs the same thing twice.|Balo dẫn đầu rõ rệt. Hợp với món chẳng ai cần mua lần hai.", { view: 1, cart: 3, buy: 0 }],
      ],
    },
    html: function () {
      var worth = function (key, i, label) { return '<div class="k-' + TINT[i] + '">' + disc(SIGN[i], TINT[i]) + slide(key, label, 0, 10) + "</div>"; };
      return '<div class="pl-trail">' + trail(LANDID) + '</div><div class="pl-two wide spaced"><div class="pl-worth">' + worth("view", 0, "View|Xem") + worth("cart", 1, "Add to cart|Thêm vào giỏ") + worth("buy", 2, "Buy|Mua") + '</div><div class="pl-stack"><div>' + scores() + "</div>" + desk("So Lan sees|Vậy nên Lan thấy", "scr low") + "</div></div>" + SAY;
    },
    paint: function (r, s) {
      ["view", "cart", "buy"].forEach(function (k) { out(r, k, t(s[k] + (s[k] === 1 ? " point" : " points") + "|" + s[k] + " điểm")); });
      var sum = paintScores(r, LANDID, [s.view, s.cart, s.buy], 15), tie = sum.tent === sum.pack;
      put(r, ".scr", goods(!best(sum) ? row("", 3) : tie ? [["tent", GOODS.tent[0]], ["pack", GOODS.pack[0]], ["tent", GOODS.tent[1]]] : row(best(sum), 3)));
      put(r, ".pl-say", t(!best(sum) ? "Nothing counts, so the system knows nothing about Lan and shows what is popular.|Không việc nào được tính, nên hệ thống không biết gì về Lan và đưa ra món phổ biến."
        : tie ? "A tie. Small changes in the points now decide what Lan sees.|Bằng điểm. Lúc này chỉ cần đổi điểm một chút là Lan thấy thứ khác."
          : sum.tent > sum.pack ? "Tents lead: the purchase weighs most. But does someone who just bought a tent need another one?|Lều dẫn đầu vì việc mua được tính nặng nhất. Nhưng người vừa mua lều có cần thêm lều nữa không?"
            : "Backpacks lead: here the cart and the views outweigh the purchase. Same customer, different answer.|Balo dẫn đầu: giỏ hàng và lượt xem nặng hơn việc mua. Vẫn là Lan, nhưng câu trả lời đã khác."));
    },
  };

  /* ---- Recommender: filter, rank, fill up ---- */
  var STOCK = [ // kind, name, views, price, in stock, already bought by Lan
    ["pack", GOODS.pack[1], 200, 60, true, true], ["shoe", GOODS.shoe[0], 170, 95, true, false], ["tent", GOODS.tent[0], 150, 240, true, false], ["pack", GOODS.pack[0], 120, 90, true, false],
    ["tent", GOODS.tent[2], 90, 120, true, false], ["pack", GOODS.pack[2], 80, 110, false, false], ["coat", "Rain jacket|Áo mưa", 60, 70, true, false], ["pack", GOODS.pack[3], 45, 40, true, false],
  ];
  PARTS.recommend = {
    title: "Build a Recommender|Tự lắp một Recommender",
    hint: "Lan likes backpacks and already owns the city backpack. The page shows the first four. The shop is made up.|Lan thích balo và đã có chiếc balo đi phố. Trang chỉ hiện bốn món đầu. Shop chỉ để minh họa.",
    state: { type: false, stock: false, owned: false, fill: false, by: 0 },
    sum: {
      say: "Filter first, then sort, then fill the gaps. Every filter makes the row better and also shorter.|Lọc trước, xếp sau, rồi lấp chỗ trống. Mỗi bộ lọc làm hàng hợp hơn, nhưng cũng ngắn đi.",
      cases: [
        ["No filters|Không lọc gì", "Most viewed in the shop, including the backpack Lan already has.|Món xem nhiều nhất shop, có cả chiếc balo Lan đã mua.", { type: false, stock: false, owned: false, fill: false, by: 0 }],
        ["Only backpacks|Chỉ lấy balo", "The right kind, but one is sold out and one is already Lan’s.|Đúng loại, nhưng một món đã hết và một món Lan đã có.", { type: true, stock: false, owned: false, fill: false, by: 0 }],
        ["All three filters|Bật cả ba bộ lọc", "Two good products and two empty places.|Hai món hợp và hai chỗ trống.", { type: true, stock: true, owned: true, fill: false, by: 0 }],
        ["Three filters and Fallback|Ba bộ lọc và Fallback", "Four products, all of which Lan can buy.|Đủ bốn món, món nào Lan cũng mua được.", { type: true, stock: true, owned: true, fill: true, by: 0 }],
      ],
    },
    html: function () {
      return flips([flip("type", "Only backpacks|Chỉ lấy balo", "", "p"), flip("stock", "Only what is in stock|Chỉ lấy hàng còn", "", "p"), flip("owned", "Leave out what Lan bought|Bỏ món Lan đã mua", "", "p"), flip("fill", "Fill empty places|Lấp chỗ trống", "Fallback", "af")]) + pick("by", "Order|Xếp theo", ["Most viewed|Xem nhiều nhất", "Lowest price|Giá thấp nhất"]) +
        '<div class="pl-rank">' + STOCK.map(function (p) { return "<div>" + ic(p[0]) + "<b>" + t(p[1]) + "</b><u><i></i></u><span></span><em></em></div>"; }).join("") + "</div>" + SAY;
    },
    paint: function (r, s) {
      var sort = function (a, b) { return s.by ? a[3] - b[3] : b[2] - a[2]; }, seen = function (a, b) { return b[2] - a[2]; };
      var why = function (p) { return s.type && p[0] !== "pack" ? "Not a backpack|Không phải balo" : s.stock && !p[4] ? "Sold out|Hết hàng" : s.owned && p[5] ? "Lan has it|Lan đã có" : ""; };
      var fit = STOCK.filter(function (p) { return !why(p); }).sort(sort), kept = fit.slice(0, 4), later = fit.slice(4), rest = STOCK.filter(why).sort(sort);
      var spare = s.fill ? rest.filter(function (p) { return p[4] && !p[5]; }).sort(seen).slice(0, 4 - kept.length) : [];
      var list = kept.concat(spare), order = list.concat(later, rest.filter(function (p) { return spare.indexOf(p) < 0; }));
      each(r, ".pl-rank > div", function (e, i) {
        var p = STOCK[i], bad = !p[4] ? "Sold out!|Hết hàng!" : p[5] ? "Lan has it!|Lan đã có!" : "", up = kept.indexOf(p) >= 0, extra = spare.indexOf(p) >= 0;
        e.style.setProperty("--at", order.indexOf(p));
        e.className = up ? (bad ? "top bad" : "top") : extra ? "top extra" : why(p) ? "gone" : "";
        e.querySelector("i").style.width = (s.by ? p[3] / 240 : p[2] / 200) * 100 + "%";
        e.querySelector("span").textContent = s.by ? "$" + p[3] : num(p[2]);
        e.querySelector("em").textContent = t(up ? bad || "On the page|Hiện trên trang" : extra ? "Fallback" : why(p));
      });
      var sold = list.some(function (p) { return !p[4]; }), own = list.some(function (p) { return p[5]; }), off = kept.some(function (p) { return p[0] !== "pack"; });
      put(r, ".pl-say", "<b>" + t(list.length + " of 4 places filled.|Lấp được " + list.length + "/4 chỗ.") + "</b> " + t(sold ? "One of these is sold out: the travel backpack. A click on it leads nowhere.|Có một món đã hết hàng: balo du lịch. Bấm vào cũng không mua được."
        : own ? "Lan already owns the city backpack, and still gets to see it.|Lan đã có balo đi phố mà vẫn bị gợi ý lại."
          : off ? "Everything here can be bought, but the row is not about backpacks yet.|Món nào cũng mua được, nhưng chưa tập trung vào balo."
            : list.length < 4 ? "Good choices, but the filters left empty places. This is what Fallback is for.|Chọn đúng rồi, nhưng lọc xong còn chỗ trống. Đây là lúc cần Fallback."
              : "A full row that suits Lan. Fallback added the last ones.|Đủ món và hợp với Lan. Những món cuối là nhờ Fallback."));
    },
  };

  /* ---- Decisions: the order matters ---- */
  var RULES = [["Likes backpacks|Thích balo", "Popular backpacks|Balo được xem nhiều", "pack"], ["Likes tents|Thích lều", "Popular tents|Lều được xem nhiều", "tent"], ["Everyone else|Tất cả khách còn lại", "Popular in the whole shop|Món phổ biến của cả shop", ""]];
  PARTS.rules = {
    title: "Move the rules around|Đổi thứ tự các quy định",
    hint: "The system reads from the top and stops at the first rule that fits. Move a rule up with its arrow.|Hệ thống đọc từ trên xuống và dừng ở quy định đầu tiên phù hợp. Bấm mũi tên để đưa một quy định lên.",
    state: { who: 1, order: [0, 1, 2], rest: true },
    sum: {
      say: "Put the most specific rule first and “everyone else” last. Never leave out the last one.|Quy định cụ thể đặt trên, “tất cả khách còn lại” đặt cuối. Đừng bao giờ bỏ quy định cuối đó.",
      cases: [
        ["Specific first|Cụ thể đặt trên", "The tent fan sees tents.|Người thích lều thấy lều.", { who: 1, order: [0, 1, 2], rest: true }],
        ["“Everyone else” on top|“Tất cả khách còn lại” ở trên cùng", "The tent fan gets the general row. The better rule is never reached.|Người thích lều chỉ thấy hàng chung. Quy định hợp hơn không bao giờ được đọc tới.", { who: 1, order: [2, 0, 1], rest: true }],
        ["No “everyone else”|Bỏ “tất cả khách còn lại”", "A new customer sees an empty space.|Khách mới thấy một khoảng trống.", { who: 2, order: [0, 1, 2], rest: false }],
      ],
    },
    html: function () {
      return pick("who", "Who opens the page?|Ai mở trang?", [["pack", "Backpack fan|Thích balo"], ["tent", "Tent fan|Thích lều"], ["lan", "New here|Khách mới"]]) + '<div class="pl-two wide spaced"><div><div class="pl-rules">' + RULES.map(function (x, i) {
        return "<div>" + disc(x[2] || "lan", ["p", "mi", "d"][i]) + "<div><b>" + t(x[0]) + "</b><small></small></div>" + '<button data-do="up" data-arg="' + i + '" aria-label="' + t("Move up: |Đưa lên: ") + t(x[0]) + '">' + ic("up") + "</button></div>";
      }).join("") + "</div>" + flip("rest", "Keep the rule “everyone else”|Giữ quy định “tất cả khách còn lại”", "", "d") + "</div>" + phone("The page this customer sees|Trang khách này thấy", "scr short") + "</div>" + SAY;
    },
    paint: function (r, s) {
      var live = s.order.filter(function (i) { return i < 2 || s.rest; });
      var used = live.filter(function (i) { return i === 2 || i === s.who; })[0], stop = live.indexOf(used);
      each(r, ".pl-rules > div", function (e, i) {
        var at = live.indexOf(i), read = used === undefined || at <= stop;
        e.style.setProperty("--at", s.order.indexOf(i) - i);
        e.className = at < 0 ? "gone" : i === used ? "used" : read ? "passed" : "skipped";
        e.querySelector("small").textContent = t(at < 0 ? "Left out|Đã bỏ" : i === used ? "✓ Fits, stop here|✓ Phù hợp, dừng ở đây" : read ? "✕ Does not fit, read on|✕ Không hợp, đọc tiếp" : "Never read|Không được đọc tới");
        e.querySelector("button").disabled = s.order.indexOf(i) === 0;
      });
      put(r, ".scr", '<p class="shop">Camping Shop</p>' + (used === undefined ? goods([null, null, null, null]) : '<b class="head">' + t(RULES[used][1]) + "</b>" + goods(row(RULES[used][2]))));
      put(r, ".pl-say", t(used === undefined ? "No rule fits, so this customer sees an empty space.|Không quy định nào phù hợp, nên khách này chỉ thấy một khoảng trống."
        : used === 2 && s.who < 2 ? "“Everyone else” fits everybody. Placed too high, it hides the better rule below it.|“Tất cả khách còn lại” khớp với mọi người. Đặt quá cao thì nó che mất quy định hợp hơn ở dưới."
          : used === 2 ? "A new customer has no scores yet, and still sees something good.|Khách mới chưa có điểm nào mà vẫn thấy thứ đáng xem."
            : "The rule made for this customer is found in time.|Quy định dành cho khách này được tìm thấy đúng lúc."));
    },
    acts: { up: function (s, i) { var at = s.order.indexOf(i); if (at) { s.order.splice(at, 1); s.order.splice(at - 1, 0, i); } } },
  };

  /* ---- Website: the popup that does not annoy ---- */
  PARTS.popup = {
    title: "When does the popup appear?|Khi nào popup hiện ra?",
    hint: "Scroll the page for the customer. The popup needs both conditions, as in the example further down.|Cuộn trang giúp khách. Popup cần đủ cả hai điều kiện, giống ví dụ ở phía dưới.",
    state: { down: 10, ago: 30, likes: 0 },
    sum: {
      say: "Conditions decide whether it appears. What the customer likes decides what is inside.|Điều kiện quyết định popup có hiện hay không. Sở thích của khách quyết định bên trong có gì.",
      cases: [
        ["Just arrived|Mới vào trang", "Nothing appears. The customer has not read anything yet.|Không hiện gì. Khách còn chưa đọc được gì.", { down: 10, ago: 30 }, function (s) { return s.down < 50 && s.ago >= 24; }],
        ["Saw it 5 hours ago|Vừa thấy 5 giờ trước", "It stays away, however far the customer scrolls.|Popup không hiện, dù khách cuộn tới đâu.", { down: 80, ago: 5 }, function (s) { return s.ago < 24; }],
        ["Half the page, a day later|Đọc nửa trang, đã qua một ngày", "Now it appears, with something this customer likes.|Lúc này popup mới hiện, với thứ khách thích.", { down: 60, ago: 30 }, function (s) { return s.down >= 50 && s.ago >= 24; }],
      ],
    },
    html: function () {
      var gate = function (icon) { return '<div class="gate"><i class="pl-disc">' + ic(icon) + "</i><span></span></div>"; };
      return '<div class="pl-two">' + phone("The customer’s phone|Điện thoại của khách", "pl-window") + '<div class="pl-stack"><div>' + slide("down", "Scrolled down|Đã cuộn", 0, 100, 5) + gate("eye") + "</div><div>" + slide("ago", "Last shown|Lần hiện trước", 0, 48) + gate("old") + "</div>" + pick("likes", "The customer likes|Khách thích", [["tent", "Tents|Lều"], ["pack", "Backpacks|Balo"]]) + "</div></div>" + SAY;
    },
    paint: function (r, s) {
      var far = s.down >= 50, rested = s.ago >= 24, show = far && rested, checks = [["Half the page or more|Từ nửa trang trở lên", far], ["At least 24 hours since last time|Cách lần trước ít nhất 24 giờ", rested]];
      out(r, "down", s.down + "%");
      out(r, "ago", t(s.ago + (s.ago === 1 ? " hour" : " hours") + " ago|" + s.ago + " giờ trước"));
      each(r, ".gate", function (e, i) { e.classList.toggle("yes", checks[i][1]); e.querySelector("span").textContent = t(checks[i][0]) + (checks[i][1] ? " ✓" : ""); });
      put(r, ".pl-window", '<div class="page"><p class="shop">Camping Shop</p><div class="hero">' + ic("coat") + "<b>" + t("New season|Mùa mới") + "</b></div>" + goods(row("", 3)) + '<div class="hero">' + ic("shoe") + "<b>" + t("Shoes for the mountains|Giày đi núi") + "</b></div>" + goods(row("shoe", 3)) + '<div class="hero">' + ic("pack") + "<b>" + t("City life|Đi phố") + "</b></div>" + goods(row("pack", 3)) + '</div><div class="pop"></div>');
      r.querySelector(".page").style.transform = "translateY(" + -s.down * 0.55 + "%)";
      r.querySelector(".pop").classList.toggle("on", show);
      put(r, ".pop", ic(s.likes ? "pack" : "tent") + "<b>" + t(s.likes ? "New backpacks|Balo mới" : "Set up a tent in 2 minutes|Dựng lều trong 2 phút") + "</b><small>" + t(s.likes ? "Picture|Hình ảnh" : "Video|Video") + "</small>");
      put(r, ".pl-say", t(show ? "Both conditions are met. What is inside depends on what the customer likes.|Đủ cả hai điều kiện. Nội dung bên trong tùy vào sở thích của khách."
        : !far && !rested ? "Too early on the page, and too soon after the last time. The customer reads in peace.|Mới vào trang, lại vừa thấy popup gần đây. Cứ để khách yên tâm đọc."
          : !far ? "The customer has only just started reading. Keep scrolling.|Khách mới bắt đầu đọc. Cuộn thêm chút nữa." : "Seen less than 24 hours ago, so it stays away.|Khách vừa thấy chưa tới 24 giờ, nên popup không hiện."));
    },
  };

  /* ---- Email: one email, three readers ---- */
  var READER = [["Lan", "pack", "likes backpacks|thích balo"], ["Minh", "tent", "likes tents|thích lều"], ["Hoa", "", "new|khách mới"]];
  PARTS.email = {
    title: "One email, three readers|Một email, ba người đọc",
    hint: "You write the email once. Switch the three levels on one by one and compare the phones.|Bạn chỉ soạn email một lần. Bật từng mức một và so ba chiếc điện thoại.",
    state: { name: false, banner: false, list: false },
    sum: {
      say: "The three levels do different jobs, and all of them need a regular version for people you do not know yet.|Ba mức làm ba việc khác nhau, và mức nào cũng cần bản thông thường cho người bạn chưa biết gì.",
      cases: [
        ["All levels off|Tắt cả ba mức", "Three identical emails.|Ba email giống hệt nhau.", { name: false, banner: false, list: false }],
        ["Only the name|Chỉ điền tên", "A friendlier greeting, but still the same offer for everyone.|Lời chào thân hơn, nhưng món mời mua vẫn y như nhau.", { name: true, banner: false, list: false }],
        ["All three on|Bật cả ba mức", "Backpacks for Lan, tents for Minh. Hoa is new and gets the regular version.|Lan nhận balo, Minh nhận lều. Hoa là khách mới nên nhận bản thông thường.", { name: true, banner: true, list: true }],
      ],
    },
    html: function () {
      return flips([flip("name", "Fill in the name|Điền tên", "Merge field", "af"), flip("banner", "Swap the banner|Đổi banner", "Dynamic Content", "p"), flip("list", "Pick the products|Chọn sản phẩm", "Repeater + Recommender", "mi")]) + '<div class="pl-trio">' + READER.map(function (x) {
        return '<figure class="pl-phone"><figcaption>' + x[0] + "<small>" + t(x[2]) + '</small></figcaption><div class="scr"><p class="hi"></p><div class="hero"></div><div class="list"></div></div></figure>';
      }).join("") + "</div>" + SAY;
    },
    paint: function (r, s) {
      var on = +s.name + +s.banner + +s.list;
      each(r, ".pl-trio figure", function (e, i) {
        var x = READER[i], b = s.banner ? x[1] : "";
        put(e, ".hi", t(s.name ? "Hi, " + x[0] + "!|Chào " + x[0] + "!" : "Dear customer,|Chào quý khách,"));
        put(e, ".hero", ic(b || "coat") + "<b>" + t(b === "pack" ? "Backpacks for every trip|Balo cho mọi chuyến đi" : b === "tent" ? "Sleep outdoors this weekend|Cuối tuần này ngủ lều nhé" : "New season in the shop|Mùa mới tại shop") + "</b>");
        put(e, ".list", goods(row(s.list ? x[1] : "", 3)));
        e.querySelector(".hi").classList.toggle("own", s.name);
        e.querySelector(".hero").classList.toggle("own", !!b);
        e.querySelector(".list").classList.toggle("own", s.list && !!x[1]);
      });
      put(r, ".pl-say", t(!on ? "Everybody gets the same email.|Ai cũng nhận cùng một email."
        : !s.banner && !s.list ? "Only the greeting differs. The offer is still the same for everyone.|Chỉ lời chào là khác. Món mời mua vẫn như nhau."
          : on === 3 ? "Lan and Minh each get their own version. Hoa has no scores yet, so the regular version you prepared fills in.|Lan và Minh mỗi người một phiên bản riêng. Hoa chưa có điểm sở thích, nên bản thông thường bạn soạn sẵn sẽ thay vào."
            : "The colored parts follow the reader. Hoa is new and still gets the regular version.|Phần có viền màu đổi theo người đọc. Hoa là khách mới nên vẫn nhận bản thông thường."));
    },
  };

  /* ---- Agentforce: what the assistant gets from Personalization ---- */
  PARTS.chat = {
    title: "Ask the assistant|Hỏi trợ lý",
    hint: "Lan has looked at backpacks all week. See what reaches Personalization. A simplified example.|Cả tuần nay Lan xem balo. Xem điều gì tới được Personalization. Ví dụ đã được đơn giản hóa.",
    state: { says: 0, code: true },
    sum: {
      say: "The assistant needs two things: the code that says who is asking, and the words that say what they want.|Trợ lý cần hai thứ: mã cho biết ai đang hỏi, và lời nói cho biết họ muốn gì.",
      cases: [
        ["Code, but no wish|Có mã, chưa nói muốn gì", "The history decides: backpacks.|Lịch sử quyết định: balo.", { says: 0, code: true }],
        ["Code and a wish|Có mã, có nói muốn gì", "The words win over the history: tents.|Lời nói thắng lịch sử: lều.", { says: 1, code: true }],
        ["No code|Không có mã", "A polite question, but no products.|Chỉ có câu hỏi lịch sự, không có sản phẩm.", { code: false }],
      ],
    },
    html: function () {
      return '<div class="pl-two wide"><div class="pl-stack">' + pick("says", "Lan asks|Lan hỏi", ["“What do you suggest?”|“Shop gợi ý món nào?”", "“A tent for my brother”|“Lều tặng em trai”"], true) + flip("code", "The website passes on the browser code|Website gửi kèm mã trình duyệt", "", "af") +
        '<div class="pl-chain"><div class="k-lan">' + disc("lan") + '<span>Lan</span></div><u></u><div class="k-af">' + disc("af") + "<span>Agentforce</span></div><u></u><div class=\"k-p\">" + disc("p") + "<span>Personalization</span></div></div></div>" + phone("Lan’s phone|Điện thoại của Lan") + "</div>" + SAY;
    },
    paint: function (r, s) {
      var links = [t(s.says ? "tent, gift|lều, quà" : "no wish yet|chưa rõ ý"), s.code ? t(s.says ? "code + tent|mã + lều" : "code|mã") : t("no code|không có mã")];
      each(r, ".pl-chain u", function (e, i) { e.className = i && !s.code ? "cut" : ""; put(r, ".pl-chain u:nth-of-type(" + (i + 1) + ")", "<b>" + links[i] + "</b>"); });
      r.querySelector(".pl-chain .k-p").classList.toggle("gone", !s.code);
      put(r, ".scr", '<p class="shop">Camping Shop</p>' + bub(s.says ? "I’m looking for a tent for my brother.|Mình tìm lều tặng em trai." : "What do you suggest for me?|Shop gợi ý cho mình món nào?") + bub(!s.code ? (s.says ? "Happy to help! How many people is the tent for?|Dạ được ạ! Lều cho mấy người dùng vậy bạn?" : "What are you looking for today?|Hôm nay bạn đang tìm gì ạ?") : s.says ? "These tents make a good gift:|Mấy mẫu lều này hợp để tặng:" : "You looked at backpacks recently. These are popular:|Gần đây bạn hay xem balo. Đây là các mẫu được xem nhiều:", true) + (s.code ? goods(row(s.says ? "tent" : "pack", 3)) : ""));
      put(r, ".pl-say", t(!s.code ? "Without the code, Personalization does not know who is asking, and no products appear. The assistant is not allowed to guess.|Không có mã, Personalization không biết ai đang hỏi, nên không có sản phẩm nào hiện ra. Trợ lý không được đoán."
        : s.says ? "What Lan says now counts more than a week of backpacks.|Lời Lan nói lúc này được ưu tiên hơn cả tuần xem balo."
          : "Lan did not say what for, so the history decides.|Lan không nói cần gì, nên lịch sử xem hàng quyết định."));
    },
  };

  /* ---- Measuring: do not stop too early. The same made-up customers every time ---- */
  var CLICKS = (function () {
    var seed = 44, a = [0], b = [0];
    function dice() { seed = (seed * 48271) % 2147483647; return seed / 2147483647; }
    for (var i = 0; i < 4000; i++) { a.push(a[i] + (dice() < 0.05 ? 1 : 0)); b.push(b[i] + (dice() < 0.065 ? 1 : 0)); }
    return [a, b];
  })();
  PARTS.ab = {
    title: "When can you stop the test?|Khi nào thì dừng được?",
    hint: "Half the customers see version A, half see version B. Press play and let people come in. The numbers are made up.|Một nửa khách thấy bản A, một nửa thấy bản B. Bấm chạy để khách lần lượt vào. Con số chỉ để minh họa.",
    state: { n: 1 },
    auto: { key: "n", first: 1, last: 40, ms: 180 },
    sum: {
      say: "The leader at the start can lose at the end. Decide the number of people first, then look at the winner.|Bản dẫn trước lúc đầu có thể thua lúc cuối. Hãy chốt số người trước, rồi mới xem bản nào thắng.",
      cases: [
        ["600 people each|Mỗi bản 600 người", "A leads. If you stop here, you pick the wrong version.|A dẫn trước. Dừng ở đây là chọn nhầm bản.", { n: 6 }, function (s) { return s.n < 7; }],
        ["1,500 people each|Mỗi bản 1.500 người", "B leads now, but it may still be luck.|B đã vượt lên, nhưng vẫn có thể do may rủi.", { n: 15 }, function (s) { return s.n > 6 && s.n < 27; }],
        ["3,000 people each|Mỗi bản 3.000 người", "B leads, and the gap is too large to be likely by chance.|B dẫn trước, và khoảng cách đủ lớn để khó là do may rủi.", { n: 30 }, function (s) { return s.n > 26; }],
      ],
    },
    html: function () {
      return '<div class="pl-duel"><div class="k-af"><i class="pl-disc">A</i><b></b><small></small></div><div class="k-p"><i class="pl-disc">B</i><b></b><small></small></div></div><svg class="pl-race" viewBox="0 0 600 230" aria-hidden="true"><path class="floor" d="M0 228H600"/><path class="band k-af"/><path class="band k-p"/><path class="run k-af"/><path class="run k-p"/><circle class="k-af" r="9"/><circle class="k-p" r="9"/></svg><p class="pl-key on"><i class="soft"></i>' +
        t("where the true rate may still be|tỷ lệ thật có thể còn nằm trong vùng này") + '</p><p class="pl-count"><b></b> ' + t("people for each version|người mỗi bản") + "</p>" + player("n", 1, 40, "People for each version, in hundreds|Số người mỗi bản, tính bằng trăm") + SAY;
    },
    paint: function (r, s) {
      var rates = function (k) { return CLICKS.map(function (c) { return c[k * 100] / (k * 100); }); };
      var half = function (k) { var x = rates(k), both = (x[0] + x[1]) / 2; return 0.98 * Math.sqrt(2 * both * (1 - both) / (k * 100)); }; // the bands part exactly when the gap is significant
      var X = function (k) { return 12 + (k - 1) / 39 * 576; }, Y = function (rate) { return Math.max(4, Math.min(226, 226 - (rate - 0.02) * 2700)).toFixed(1); };
      var now = rates(s.n), gap = Math.abs(now[1] - now[0]), sure = gap > 2 * half(s.n), lead = now[0] === now[1] ? "" : now[0] > now[1] ? "A" : "B";
      [0, 1].forEach(function (v) {
        var run = "", top = "", low = "";
        for (var k = 1; k <= s.n; k++) {
          var y = rates(k)[v], h = half(k);
          run += (k > 1 ? "L" : "M") + X(k) + " " + Y(y);
          top += (k > 1 ? "L" : "M") + X(k) + " " + Y(y + h);
          low = "L" + X(k) + " " + Y(y - h) + low;
        }
        r.querySelectorAll(".run")[v].setAttribute("d", run);
        r.querySelectorAll(".band")[v].setAttribute("d", top + low + "Z");
        var c = r.querySelectorAll("circle")[v], e = r.querySelectorAll(".pl-duel > div")[v];
        c.setAttribute("cx", X(s.n)); c.setAttribute("cy", Y(now[v]));
        e.querySelector("b").textContent = num(now[v] * 100, 1) + "%";
        e.querySelector("small").textContent = lead === "AB"[v] ? t(sure ? "Winner|Thắng" : "Ahead for now|Tạm dẫn trước") : "";
        e.classList.toggle("best", sure && lead === "AB"[v]);
      });
      r.querySelector(".pl-count b").textContent = num(s.n * 100);
      put(r, ".pl-say", t(!lead ? "Exactly equal so far. Keep going.|Đến giờ vẫn ngang nhau. Cứ chạy tiếp." : sure ? "The two bands no longer overlap: " + lead + " is ahead, and luck is now an unlikely reason.|Hai vùng màu không còn chồng lên nhau: bản " + lead + " dẫn trước, và khó còn là do may rủi."
        : "The bands still overlap: " + lead + " is ahead, but this can still be luck. Do not stop yet.|Hai vùng màu còn chồng lên nhau: bản " + lead + " đang dẫn trước, nhưng vẫn có thể do may rủi. Khoan dừng."));
    },
  };

  /* ---- Attribution: who gets the credit ---- */
  var TOUCH = [[1, "Website|Website"], [4, "Email|Email"]], WINDOWS = [3, 7, 14];
  PARTS.credit = {
    title: "Who gets the credit?|Tính công cho ai?",
    hint: "Lan clicks a suggestion on the website on day 1 and one in an email on day 4. Then Lan buys.|Ngày 1 Lan bấm một gợi ý trên website, ngày 4 bấm một gợi ý trong email. Sau đó Lan mua hàng.",
    state: { buy: 6, days: 1, model: 0 },
    sum: {
      say: "The sale stays the same, the report changes. Compare two reports only if they count in the same way.|Đơn hàng vẫn vậy, chỉ báo cáo thay đổi. Chỉ so hai báo cáo khi chúng dùng cùng một cách tính.",
      cases: [
        ["First Touch, 7 days|First Touch, 7 ngày", "Lan buys on day 6: the website gets the credit.|Lan mua ngày 6: website được tính công.", { buy: 6, days: 1, model: 0 }],
        ["Last Touch, 7 days|Last Touch, 7 ngày", "The same purchase: now it is the email.|Vẫn đơn đó: giờ tới lượt email.", { buy: 6, days: 1, model: 1 }],
        ["Only 3 days, bought late|Chỉ 3 ngày, mua muộn", "Lan buys on day 12: nobody gets the credit.|Lan mua ngày 12: không ai được tính công.", { buy: 12, days: 0 }, function (s) { return s.buy - WINDOWS[s.days] > 4; }],
      ],
    },
    html: function () {
      return '<div class="pl-line"><u></u>' + TOUCH.map(function (x, i) { return '<span class="k-' + (i ? "p" : "af") + '" style="left:' + (x[0] - 1) / 13 * 100 + '%">' + disc(i ? "mail" : "web", i ? "p" : "af") + "<b>" + t(x[1]) + "</b><small>" + t("day " + x[0] + "|ngày " + x[0]) + "</small></span>"; }).join("") + '<span class="buy">' + disc("bag", "ok") + "<b>" + t("Buys|Mua") + '</b><small></small></span></div><div class="pl-two wide"><div class="pl-ctl">' + slide("buy", "Lan buys on|Lan mua vào", 6, 14) + pick("days", "Days that still count|Số ngày vẫn được tính", WINDOWS.map(String)) + pick("model", "Credit goes to|Tính công cho", ["First Touch", "Last Touch"]) +
        "</div>" + desk("What the report says|Báo cáo ghi", "pl-lines") + "</div>" + SAY;
    },
    paint: function (r, s) {
      var span = WINDOWS[s.days], from = Math.max(1, s.buy - span), ok = TOUCH.filter(function (x) { return x[0] >= from; }), win = ok[s.model ? ok.length - 1 : 0];
      out(r, "buy", t("day " + s.buy + "|ngày " + s.buy));
      var bar = r.querySelector(".pl-line u"), buy = r.querySelector(".buy");
      bar.style.left = (from - 1) / 13 * 100 + "%";
      bar.style.width = (s.buy - from) / 13 * 100 + "%";
      buy.style.left = (s.buy - 1) / 13 * 100 + "%";
      buy.querySelector("small").textContent = t("day " + s.buy + "|ngày " + s.buy);
      each(r, ".pl-line span:not(.buy)", function (e, i) { e.className = "k-" + (i ? "p" : "af") + (TOUCH[i] === win ? " win" : ok.indexOf(TOUCH[i]) < 0 ? " late" : ""); });
      put(r, ".pl-lines", TOUCH.map(function (x, i) { return '<div class="k-' + (i ? "p" : "af") + (x === win ? " yes" : " zero") + '"><span>' + ic(i ? "mail" : "web") + t(x[1]) + "</span><b>" + t(x === win ? "1 order|1 đơn" : "0 orders|0 đơn") + "</b></div>"; }).join("") +
        '<div class="' + (win ? "zero" : "yes") + '"><span>' + ic("no") + t("No suggestion|Không gợi ý nào") + "</span><b>" + t(win ? "0 orders|0 đơn" : "1 order|1 đơn") + "</b></div>");
      put(r, ".pl-say", !win ? t("Both clicks are too long ago. The report says no suggestion helped, although Lan clicked two.|Cả hai lần bấm đều quá lâu. Báo cáo ghi là không gợi ý nào có công, dù Lan đã bấm hai lần.")
        : t(ok.length === 1 ? "Only one click is still inside the colored period, so both models agree.|Chỉ còn một lần bấm nằm trong khoảng tô màu, nên chọn cách nào cũng ra kết quả như nhau."
          : "Both clicks count, so the model decides. The sale is the same, only the report changes.|Cả hai lần bấm đều được tính, nên cách tính quyết định. Đơn hàng vẫn vậy, chỉ báo cáo là khác."));
    },
  };

  P.start(PARTS);
})();
