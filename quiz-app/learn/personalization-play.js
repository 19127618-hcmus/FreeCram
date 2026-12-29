// The parts of the Personalization study map that people can play with. The frame around them is in play.js;
// personalization/personalization-zoom-map-full.html says where each one stands. Every text is "English|Vietnamese".
(function () {
  "use strict";

  var P = window.Play, t = P.t, num = P.num, each = P.each, put = P.put, pick = P.pick, flip = P.flip, slide = P.slide, out = P.out, act = P.act, SAY = P.SAY;
  var PARTS = {};

  var DRAW = {
    pack: '<path d="M9 7a3 3 0 0 1 6 0M6 21V11a4 4 0 0 1 4-4h4a4 4 0 0 1 4 4v10zM9 21v-6h6v6M9 11h6"/>',
    tent: '<path d="M12 4 2.500 20h19zM12 11l-4 9M12 11l4 9"/>',
    shoe: '<path d="M3 7v10h18v-2c0-2-2-3-5-3.500L11 7c-2 2-5 2-8 0zM3 14h7M12 11l1.500-2"/>',
    coat: '<path d="M9 4 4 7l-1 9h3v4h12v-4h3l-1-9-5-3-3 3zM12 7v13"/>',
  };
  function ic(k) { return '<svg class="pl-ic" viewBox="0 0 24 24" aria-hidden="true">' + DRAW[k] + "</svg>"; }
  var TYPES = { pack: "Backpacks|Balo", tent: "Tents|Lều", shoe: "Shoes|Giày" };
  var KINDS = Object.keys(TYPES);
  var GOODS = {
    pack: ["Trail backpack|Balo leo núi", "City backpack|Balo đi phố", "Travel backpack|Balo du lịch", "Mini backpack|Balo mini"],
    tent: ["Family tent|Lều gia đình", "4-person tent|Lều 4 người", "Solo tent|Lều 1 người", "Easy tent|Lều tự bung"],
    shoe: ["Hiking shoes|Giày leo núi", "Trail shoes|Giày chạy địa hình", "Sandals|Dép quai hậu", "Rain boots|Ủng đi mưa"],
  };
  var MIX = [["tent", GOODS.tent[0]], ["pack", GOODS.pack[1]], ["shoe", GOODS.shoe[0]], ["coat", "Rain jacket|Áo mưa"]];
  function row(kind, n) { return kind ? GOODS[kind].slice(0, n || 4).map(function (g) { return [kind, g]; }) : MIX.slice(0, n || 4); }
  function goods(list) {
    return '<div class="pl-goods">' + list.map(function (g) {
      return g ? '<div class="' + (g[2] || "") + '">' + ic(g[0]) + "<span>" + t(g[1]) + "</span></div>" : '<div class="gap"></div>';
    }).join("") + "</div>";
  }
  function best(points) { // the kind with the most points; nothing when there are none
    var top = KINDS.slice().sort(function (a, b) { return points[b] - points[a]; })[0];
    return points[top] > 0 ? top : "";
  }
  function scores() {
    return '<div class="pl-scores">' + KINDS.map(function (k) { return "<div><span>" + t(TYPES[k]) + "</span><u><i></i></u><b></b></div>"; }).join("") + "</div>";
  }
  function paintScores(r, points, full) {
    each(r, ".pl-scores > div", function (e, i) {
      e.classList.toggle("best", KINDS[i] === best(points));
      e.querySelector("i").style.width = Math.min(100, points[KINDS[i]] / full * 100) + "%";
      e.querySelector("b").textContent = points[KINDS[i]];
    });
  }

  /* ---- How it works: be the customer ---- */
  var MOVES = [["pack", 1, "View a backpack|Xem một balo"], ["pack", 3, "Put a backpack in the cart|Thêm balo vào giỏ"], ["tent", 1, "View a tent|Xem một lều"], ["tent", 5, "Buy a tent|Mua lều"], ["shoe", 1, "View shoes|Xem giày"]];
  PARTS.visit = {
    title: "Be the customer|Thử làm khách",
    hint: "You are new in this shop. Do something, then watch what the shop thinks you like and what your home page shows. A simplified example.|Bạn là khách mới của shop. Làm gì đó rồi xem shop đoán bạn thích gì và trang chủ của bạn đổi ra sao. Ví dụ đã được đơn giản hóa.",
    state: { pack: 0, tent: 0, shoe: 0, did: 0 },
    sum: {
      say: "The shop never asks what you like. It reads what you do, and actions close to buying count most.|Shop không hỏi bạn thích gì. Nó nhìn vào việc bạn làm, việc nào càng gần lúc mua thì càng nặng điểm.",
      cases: [
        ["No action yet|Chưa làm gì", "You see what is popular with everyone.|Bạn thấy món đang được nhiều người xem.", { pack: 0, tent: 0, shoe: 0, did: 0 }],
        ["One backpack viewed|Xem một balo", "One view is enough for a page of backpacks.|Chỉ một lượt xem, trang đã đổi sang balo.", { pack: 1, tent: 0, shoe: 0, did: 1 }],
        ["Four backpacks viewed, one tent bought|Xem bốn balo, mua một lều", "Tents win 5 to 4. One purchase weighs more than four views.|Lều thắng 5–4. Một lần mua nặng hơn bốn lượt xem.", { pack: 4, tent: 5, shoe: 0, did: 5 }],
      ],
    },
    html: function () {
      return '<div class="pl-row flush">' + MOVES.map(function (m, i) { return act("move", m[2], false, i); }).join("") + '</div><div class="pl-two wide spaced"><div><h3>' + t("What the shop noted|Shop đã ghi nhận") + "</h3>" + scores() + '</div><div><h3>' + t("Your home page|Trang chủ của bạn") + '</h3><div class="pl-shop"></div></div></div>' + SAY + '<div class="pl-row">' + act("reset", "Start as a new customer|Làm lại từ khách mới") + "</div>";
    },
    paint: function (r, s) {
      var top = best(s);
      paintScores(r, s, Math.max(12, s.pack, s.tent, s.shoe));
      put(r, ".pl-shop", "<b>" + (top ? t("Picked for you: |Chọn cho bạn: ") + t(TYPES[top]).toLowerCase() : t("Popular right now|Đang được xem nhiều")) + "</b>" + goods(row(top)));
      put(r, ".pl-say", t(!s.did ? "Nothing is known about you yet, so you see what is popular with everyone.|Shop chưa biết gì về bạn, nên bạn thấy những món đang được nhiều người xem."
        : s.did === 1 ? "One action was enough to change the page. A view gives 1 point, a cart 3, a purchase 5.|Chỉ một hành động là trang đã đổi. Xem được 1 điểm, thêm vào giỏ 3 điểm, mua 5 điểm."
          : "The highest score decides. Try to make the page switch to something else.|Điểm cao nhất quyết định. Thử làm cho trang đổi sang loại khác xem."));
    },
    acts: {
      move: function (s, i) { s[MOVES[i][0]] += MOVES[i][1]; s.did++; },
      reset: function (s) { s.pack = s.tent = s.shoe = s.did = 0; },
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
  var MIXED = [3, 0, 5, 2, 4, 1];
  PARTS.setup = {
    title: "Put the steps in order|Xếp đúng thứ tự",
    hint: "Tap what you would do first, then next. The order is the one of this lesson.|Bấm việc bạn sẽ làm trước, rồi tới việc tiếp theo. Thứ tự theo bài học này.",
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
      return '<div class="pl-names">' + MIXED.map(function (i) { return '<button data-do="tap" data-arg="' + i + '"><em></em>' + t(SETUP[i][0]) + "</button>"; }).join("") + "</div>" + SAY + '<div class="pl-row">' + act("reset", "Start again|Làm lại") + "</div>";
    },
    paint: function (r, s) {
      each(r, ".pl-names button", function (b, n) {
        var i = MIXED[n];
        b.disabled = i < s.done;
        b.className = i < s.done ? "right" : i === s.wrong ? "wrong" : "";
        b.querySelector("em").textContent = i < s.done ? i + 1 + ". " : "";
      });
      put(r, ".pl-say", s.wrong >= 0 ? "<b>" + t("Not yet.|Chưa tới lượt.") + "</b> " + t(SETUP[s.wrong][1])
        : s.done === 6 ? t("All six in order. From now on you pay for how much the system is used.|Đủ sáu bước đúng thứ tự. Từ giờ bạn trả tiền theo mức sử dụng.")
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
    hint: "The system holds three records. All three are Lan, but it cannot know that until Lan enters customer number 1025.|Hệ thống đang giữ ba hồ sơ. Cả ba đều là Lan, nhưng nó không thể biết cho tới khi Lan nhập mã khách hàng 1025.",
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
      return '<div class="pl-pairs">' + flip("laptop", "Lan enters 1025 on the laptop|Lan nhập mã 1025 trên laptop") + flip("phone", "Lan enters 1025 on the phone|Lan nhập mã 1025 trên điện thoại") + '</div><div class="pl-people"></div>' + SAY;
    },
    paint: function (r, s) {
      var lan = ["Bought shoes last year|Năm ngoái đã mua giày"], cards = [];
      var laptop = "Viewed 2 backpacks|Đã xem 2 balo", phone = "Put a tent in the cart|Đã thêm lều vào giỏ";
      if (s.laptop) lan.push(laptop); else cards.push(["Browser A17|Trình duyệt A17", [laptop]]);
      if (s.phone) lan.push(phone); else cards.push(["Browser B52|Trình duyệt B52", [phone]]);
      cards.unshift(["Lan, 1025", lan]);
      put(r, ".pl-people", cards.map(function (c, i) {
        return '<div class="' + (i ? "" : "known") + '"><b>' + t(c[0]) + "</b><ul>" + c[1].map(function (x) { return "<li>" + t(x) + "</li>"; }).join("") + "</ul></div>";
      }).join(""));
      put(r, ".pl-say", "<b>" + t(cards.length === 1 ? "One person.|Một người." : cards.length + " “people”.|" + cards.length + " “người”.") + "</b> " + t(cards.length === 3 ? "An email to Lan could only talk about shoes. The backpacks and the tent belong to strangers.|Email gửi Lan chỉ nói được về giày. Balo và lều thuộc về hai người lạ."
        : cards.length === 2 ? "One more trace is joined, but the other browser still looks like a stranger.|Đã nối thêm một dấu vết, nhưng trình duyệt còn lại vẫn như người lạ."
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
    title: "Teach it to read this page|Dạy nó đọc trang này",
    hint: "To the tool, a page is only text and boxes. Tap the right part of the page to answer.|Với công cụ, trang web chỉ là chữ và ô. Bấm vào đúng chỗ trên trang để trả lời.",
    state: { at: 0, miss: false },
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
      var part = function (k, text) { return '<button class="' + k + '" data-do="tap" data-arg="' + SPOTS.indexOf(k) + '">' + text + "</button>"; };
      return '<p class="pl-ask short" aria-live="polite"></p><div class="pl-two wide"><div class="pl-site">' + part("who", "lan@example.com") + '<div class="photo">' + ic("pack") + "</div>" + part("name", t("Trail backpack|Balo leo núi")) + "<div>" + part("old", "$110") + part("price", "$90") + "</div><div>" + part("add", t("Add to cart|Thêm vào giỏ")) + part("review", t("Read reviews|Xem đánh giá")) + '</div></div><dl class="pl-lines"></dl></div>' + SAY + '<div class="pl-row">' + act("reset", "Start again|Làm lại") + "</div>";
    },
    paint: function (r, s) {
      var end = s.at === LESSON.length;
      put(r, ".pl-ask", t(end ? "It can read this page now.|Giờ nó đọc được trang này rồi." : LESSON[s.at][1]));
      each(r, ".pl-site button", function (b) { b.classList.toggle("known", LESSON.slice(0, s.at).some(function (l) { return b.classList.contains(l[0]); })); });
      put(r, ".pl-lines", LESSON.map(function (l, i) { return "<div><dt>" + t(l[2]) + "</dt><dd>" + (i < s.at ? t(l[3]) : "?") + "</dd></div>"; }).join(""));
      put(r, ".pl-say", t(s.miss ? "Not that one. If you teach it the wrong part, every report from the site is wrong too.|Không phải chỗ đó. Dạy sai chỗ thì mọi báo cáo từ website cũng sai theo."
        : end ? "The report to Salesforce: Lan pressed “Add to cart” for a trail backpack at $90. It works on every product page built the same way.|Báo về Salesforce: Lan bấm “Thêm vào giỏ” cho balo leo núi, giá $90. Mọi trang sản phẩm có cùng cấu trúc đều đọc được như vậy."
          : s.at ? "Right. The report fills up on the other side.|Đúng rồi. Báo cáo đang được điền dần." : "The report is still empty.|Báo cáo còn trống."));
    },
    acts: {
      tap: function (s, i) { if (s.at === LESSON.length) return; s.miss = SPOTS[i] !== LESSON[s.at][0]; if (!s.miss) s.at++; },
      reset: function (s) { s.at = 0; s.miss = false; },
    },
  };

  /* ---- Affinity: choose the points. Lan's actions are those of the example on the same page ---- */
  PARTS.points = {
    title: "Decide what counts|Bạn quyết định cái gì đáng điểm",
    hint: "Lan viewed and bought 1 tent, viewed 2 backpacks and put 1 in the cart, and viewed 1 pair of shoes. Change the points and see what Lan “likes”.|Lan xem rồi mua 1 lều, xem 2 balo và thêm 1 chiếc vào giỏ, xem 1 đôi giày. Đổi số điểm và xem Lan “thích” gì.",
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
      return '<div class="pl-two wide"><div class="pl-stack">' + slide("view", "View|Xem", 0, 10) + slide("cart", "Add to cart|Thêm vào giỏ", 0, 10) + slide("buy", "Buy|Mua", 0, 10) + "</div><div>" + scores() + "</div></div>" + SAY;
    },
    paint: function (r, s) {
      var sum = { tent: s.view + s.buy, pack: 2 * s.view + s.cart, shoe: s.view };
      ["view", "cart", "buy"].forEach(function (k) { out(r, k, t(s[k] + (s[k] === 1 ? " point" : " points") + "|" + s[k] + " điểm")); });
      paintScores(r, sum, 30);
      put(r, ".pl-say", t(!best(sum) ? "Nothing counts, so the system knows nothing about Lan.|Không hành động nào được tính, nên hệ thống không biết gì về Lan."
        : sum.tent === sum.pack ? "A tie. Small changes in the points now decide what Lan sees.|Bằng điểm. Lúc này chỉ cần đổi điểm một chút là Lan thấy thứ khác."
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
    hint: "Lan likes backpacks and already owns the city backpack. The page has room for four products. The shop is made up.|Lan thích balo và đã có chiếc balo đi phố. Trang có chỗ cho bốn sản phẩm. Shop chỉ để minh họa.",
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
      return '<div class="pl-pairs">' + flip("type", "Only backpacks|Chỉ lấy balo") + flip("stock", "Only what is in stock|Chỉ lấy hàng còn") + flip("owned", "Leave out what Lan bought|Bỏ món Lan đã mua") + flip("fill", "Fill empty places|Lấp chỗ trống", "Fallback") + "</div>" + pick("by", "Order|Xếp theo", ["Most viewed|Xem nhiều nhất", "Lowest price|Giá thấp nhất"]) + '<div class="pl-shop spaced"></div>' + SAY;
    },
    paint: function (r, s) {
      var sort = function (a, b) { return s.by ? a[3] - b[3] : b[2] - a[2]; };
      var kept = STOCK.filter(function (p) { return (!s.type || p[0] === "pack") && (!s.stock || p[4]) && (!s.owned || !p[5]); }).sort(sort).slice(0, 4);
      var spare = s.fill ? STOCK.filter(function (p) { return kept.indexOf(p) < 0 && p[4] && !p[5]; }).sort(function (a, b) { return b[2] - a[2]; }).slice(0, 4 - kept.length) : [];
      var list = kept.concat(spare), shown = list.map(function (p, i) { return [p[0], p[1], i >= kept.length ? "fill" : ""]; });
      while (shown.length < 4) shown.push(null);
      put(r, ".pl-shop", goods(shown));
      var bad = list.filter(function (p) { return !p[4]; }).length, own = list.filter(function (p) { return p[5]; }).length, off = kept.filter(function (p) { return p[0] !== "pack"; }).length;
      put(r, ".pl-say", t(bad ? "One of these is sold out: the travel backpack. A click on it leads nowhere.|Có một món đã hết hàng: balo du lịch. Bấm vào cũng không mua được."
        : own ? "Lan already owns the city backpack, and still gets to see it.|Lan đã có balo đi phố mà vẫn bị gợi ý lại."
          : off ? "Everything here can be bought, but the row is not about backpacks yet.|Món nào cũng mua được, nhưng hàng này chưa tập trung vào balo."
            : list.length < 4 ? "Good choices, but the filters left empty places. This is what Fallback is for.|Chọn đúng rồi, nhưng lọc xong còn chỗ trống. Đây là lúc cần Fallback."
              : "A full row that suits Lan. The dashed ones come from the backup.|Một hàng đầy đủ và hợp với Lan. Món viền nét đứt là từ phần dự phòng."));
    },
  };

  /* ---- Decisions: the order matters ---- */
  var RULES = [["Likes backpacks|Thích balo", "Popular backpacks|Balo được xem nhiều", "pack"], ["Likes tents|Thích lều", "Popular tents|Lều được xem nhiều", "tent"], ["Everyone else|Tất cả khách còn lại", "Popular in the whole shop|Món phổ biến của cả shop", ""]];
  PARTS.rules = {
    title: "Move the rules around|Đổi thứ tự các quy định",
    hint: "The system reads from the top and stops at the first rule that fits.|Hệ thống đọc từ trên xuống và dừng ở quy định đầu tiên phù hợp.",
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
      return pick("who", "Who opens the page?|Ai mở trang?", ["Likes backpacks|Người thích balo", "Likes tents|Người thích lều", "New customer|Khách mới"]) + '<div class="pl-rules">' + RULES.map(function (x, i) {
        return "<div><span></span><div><b>" + t(x[0]) + "</b><small>" + t(x[1]) + '</small></div><button data-do="up" data-arg="' + i + '" aria-label="' + t("Move up: |Đưa lên: ") + t(x[0]) + '">↑</button></div>';
      }).join("") + "</div>" + flip("rest", "Keep the rule “everyone else”|Giữ quy định “tất cả khách còn lại”") + '<div class="pl-shop spaced"></div>' + SAY;
    },
    paint: function (r, s) {
      var live = s.order.filter(function (i) { return i < 2 || s.rest; });
      var used = live.filter(function (i) { return i === 2 || i === s.who; })[0], stop = live.indexOf(used);
      each(r, ".pl-rules > div", function (e, i) {
        var at = live.indexOf(i);
        e.style.setProperty("--at", s.order.indexOf(i) - i);
        e.className = at < 0 ? "gone" : i === used ? "used" : used !== undefined && at > stop ? "skipped" : "";
        e.querySelector("span").textContent = at < 0 ? "–" : at + 1;
        e.querySelector("button").disabled = s.order.indexOf(i) === 0;
      });
      put(r, ".pl-shop", used === undefined ? goods([null, null, null, null]) : goods(row(RULES[used][2])));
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
    hint: "Scroll the customer down the page. The conditions are those of the example further down.|Cuộn trang giúp khách. Điều kiện giống ví dụ ở phía dưới.",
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
      return '<div class="pl-two"><div class="pl-window"><div class="page">' + "<i></i><b></b><b></b><b></b><i></i><b></b><b></b><b></b><i></i>" + '</div><div class="pop"></div></div><div class="pl-stack">' + slide("down", "Scrolled down|Đã cuộn", 0, 100, 5) + slide("ago", "Last shown|Lần hiện trước", 0, 48) + pick("likes", "The customer likes|Khách thích", ["Tents|Lều", "Backpacks|Balo"]) + '<ul class="pl-checks"><li></li><li></li></ul></div></div>' + SAY;
    },
    paint: function (r, s) {
      var far = s.down >= 50, rested = s.ago >= 24, show = far && rested, checks = [["Half the page or more|Từ nửa trang trở lên", far], ["At least 24 hours since last time|Cách lần trước ít nhất 24 giờ", rested]];
      out(r, "down", s.down + "%");
      out(r, "ago", t(s.ago + (s.ago === 1 ? " hour" : " hours") + " ago|" + s.ago + " giờ trước"));
      each(r, ".pl-checks li", function (e, i) { e.className = checks[i][1] ? "yes" : ""; e.textContent = (checks[i][1] ? "✓ " : "✕ ") + t(checks[i][0]); });
      r.querySelector(".page").style.transform = "translateY(" + -s.down / 2 + "%)";
      r.querySelector(".pop").classList.toggle("on", show);
      put(r, ".pop", ic(s.likes ? "pack" : "tent") + "<b>" + t(s.likes ? "New backpacks|Balo mới" : "Set up a tent in 2 minutes|Dựng lều trong 2 phút") + "</b><small>" + t(s.likes ? "Picture|Hình ảnh" : "Video|Video") + "</small>");
      put(r, ".pl-say", t(show ? "Both conditions are met. What is inside depends on what the customer likes.|Đủ cả hai điều kiện. Nội dung bên trong tùy vào sở thích của khách."
        : !far && !rested ? "Too early on the page, and too soon after the last time. The customer reads in peace.|Mới vào trang, lại vừa thấy popup gần đây. Cứ để khách yên tâm đọc."
          : !far ? "The customer has only just started reading. Keep scrolling.|Khách mới bắt đầu đọc. Cuộn thêm chút nữa." : "Seen less than 24 hours ago, so it stays away.|Khách vừa thấy chưa tới 24 giờ, nên popup không hiện."));
    },
  };

  /* ---- Email: one email, three readers ---- */
  var READER = [["Lan", "pack"], ["Minh", "tent"], ["Hoa", ""]];
  PARTS.email = {
    title: "One email, three readers|Một email, ba người đọc",
    hint: "Lan likes backpacks, Minh likes tents, Hoa is new. Switch the three levels on one by one, then change the reader.|Lan thích balo, Minh thích lều, Hoa là khách mới. Bật từng mức một, rồi đổi người đọc.",
    state: { who: 0, name: false, banner: false, list: false },
    sum: {
      say: "The three levels do different jobs, and all of them need a regular version for people you do not know yet.|Ba mức làm ba việc khác nhau, và mức nào cũng cần bản thông thường cho người bạn chưa biết gì.",
      cases: [
        ["All levels off|Tắt cả ba mức", "The same email for everyone.|Ai cũng nhận cùng một email.", { name: false, banner: false, list: false }],
        ["All levels on, for Lan|Bật cả ba, gửi Lan", "Lan’s name, a backpack banner, backpacks.|Tên Lan, banner balo, sản phẩm balo.", { who: 0, name: true, banner: true, list: true }],
        ["All levels on, for Minh|Bật cả ba, gửi Minh", "The same email you wrote, now with tents.|Vẫn email bạn đã soạn, giờ là lều.", { who: 1, name: true, banner: true, list: true }],
        ["All levels on, for Hoa|Bật cả ba, gửi Hoa", "Hoa is new and gets the regular banner and popular products.|Hoa là khách mới nên nhận banner thông thường và món phổ biến.", { who: 2, name: true, banner: true, list: true }],
      ],
    },
    html: function () {
      return '<div class="pl-two wide"><div class="pl-stack">' + pick("who", "Reader|Người đọc", READER.map(function (x) { return x[0]; })) + flip("name", "Fill in the name|Điền tên", "Merge field") + flip("banner", "Swap the banner|Đổi banner", "Dynamic Content") + flip("list", "Pick the products|Chọn sản phẩm", "Repeater + Recommender") + '</div><div class="pl-letter"></div></div>' + SAY;
    },
    paint: function (r, s) {
      var x = READER[s.who], on = +s.name + +s.banner + +s.list, b = s.banner ? x[1] : "";
      put(r, ".pl-letter", "<p>" + t(s.name ? "Hi, " + x[0] + "!|Chào " + x[0] + "!" : "Dear customer,|Quý khách thân mến,") + '</p><div class="banner">' + ic(b || "coat") + "<b>" + t(b === "pack" ? "Backpacks for every trip|Balo cho mọi chuyến đi" : b === "tent" ? "Sleep outdoors this weekend|Cuối tuần này ngủ lều nhé" : "New season in the shop|Mùa mới tại shop") + "</b></div>" + goods(row(s.list ? x[1] : "", 3)));
      put(r, ".pl-say", t(!on ? "Everybody gets the same email. Change the reader: nothing moves.|Ai cũng nhận cùng một email. Đổi người đọc thử xem: không có gì thay đổi."
        : s.who === 2 && (s.banner || s.list) ? "Hoa has no scores yet, so without a regular version this email would be empty. Always prepare one.|Hoa chưa có điểm sở thích, nên nếu thiếu bản thông thường thì email sẽ trống. Hãy luôn soạn sẵn một bản như vậy."
          : on === 3 ? "You wrote it once, and each reader gets their own version.|Bạn chỉ soạn một lần, mỗi người nhận một phiên bản riêng."
            : "Change the reader and see which parts of the email follow.|Đổi người đọc và xem phần nào của email đổi theo."));
    },
  };

  /* ---- Agentforce: what the assistant gets from Personalization ---- */
  PARTS.chat = {
    title: "Ask the assistant|Hỏi trợ lý",
    hint: "Lan has looked at backpacks all week. A simplified example.|Cả tuần nay Lan xem balo. Ví dụ đã được đơn giản hóa.",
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
      return '<div class="pl-two wide"><div class="pl-stack">' + pick("says", "Lan asks|Lan hỏi", ["What do you suggest?|Shop gợi ý món nào?", "A tent for my brother|Lều tặng em trai"]) + flip("code", "The website passes on the browser code|Website gửi kèm mã trình duyệt") + '</div><div class="pl-screen tall"></div></div>' + SAY;
    },
    paint: function (r, s) {
      put(r, ".pl-screen", '<p class="pl-bub">' + t(s.says ? "I’m looking for a tent for my brother.|Mình tìm lều tặng em trai." : "What do you suggest for me?|Shop gợi ý cho mình món nào?") + '</p><p class="pl-bub them">' + t(!s.code ? (s.says ? "Happy to help! How many people is the tent for?|Dạ được ạ! Lều cho mấy người dùng vậy bạn?" : "What are you looking for today?|Hôm nay bạn đang tìm gì ạ?") : s.says ? "These tents make a good gift:|Mấy mẫu lều này hợp để tặng:" : "You looked at backpacks recently. These are popular:|Gần đây bạn hay xem balo. Đây là các mẫu được xem nhiều:") + "</p>" + (s.code ? goods(row(s.says ? "tent" : "pack", 3)) : ""));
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
    hint: "Half the customers see version A, half see version B. Let more people take part and watch the leader. The numbers are made up.|Một nửa khách thấy bản A, một nửa thấy bản B. Cho thêm người tham gia và xem bản nào dẫn trước. Con số chỉ để minh họa.",
    state: { n: 1 },
    sum: {
      say: "The leader at the start can lose at the end. Decide the number of people first, then look at the winner.|Bản dẫn trước lúc đầu có thể thua lúc cuối. Hãy chốt số người trước, rồi mới xem bản nào thắng.",
      cases: [
        ["600 people each|Mỗi bản 600 người", "A leads. If you stop here, you pick the wrong version.|A dẫn trước. Dừng ở đây là chọn nhầm bản.", { n: 6 }, function (s) { return s.n < 7; }],
        ["1,500 people each|Mỗi bản 1.500 người", "B leads now, but it may still be luck.|B đã vượt lên, nhưng vẫn có thể do may rủi.", { n: 15 }, function (s) { return s.n > 6 && s.n < 27; }],
        ["3,000 people each|Mỗi bản 3.000 người", "B leads, and the gap is too large to be likely by chance.|B dẫn trước, và khoảng cách đủ lớn để khó là do may rủi.", { n: 30 }, function (s) { return s.n > 26; }],
      ],
    },
    html: function () {
      return slide("n", "People for each version|Số người mỗi bản", 1, 40) + '<div class="pl-scores ab"><div><span>A</span><u><i></i></u><b></b></div><div><span>B</span><u><i></i></u><b></b></div></div>' + SAY;
    },
    paint: function (r, s) {
      var n = s.n * 100, rate = CLICKS.map(function (c) { return c[n] / n; }), both = (rate[0] + rate[1]) / 2;
      var sure = Math.abs(rate[1] - rate[0]) / Math.sqrt(2 * both * (1 - both) / n) > 1.96, lead = rate[0] === rate[1] ? "" : rate[0] > rate[1] ? "A" : "B";
      out(r, "n", num(n));
      each(r, ".pl-scores > div", function (e, i) {
        e.classList.toggle("best", sure && lead === "AB"[i]);
        e.querySelector("i").style.width = rate[i] * 1000 + "%";
        e.querySelector("b").textContent = num(rate[i] * 100, 1) + "%";
      });
      put(r, ".pl-say", t(!lead ? "Exactly equal so far. Keep going.|Đến giờ vẫn ngang nhau. Cứ chạy tiếp." : sure ? lead + " is ahead, and the gap is now too large to be likely by chance. In real life, choose the number of people before you start.|Bản " + lead + " dẫn trước, và khoảng cách đã đủ lớn để khó là do may rủi. Khi làm thật, hãy chốt số người trước khi bắt đầu."
        : lead + " is ahead, but a gap this small can still be luck. Do not stop yet.|Bản " + lead + " đang dẫn trước, nhưng khoảng cách này vẫn có thể do may rủi. Khoan dừng."));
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
      return '<div class="pl-ctl">' + slide("buy", "Lan buys on|Lan mua vào", 4, 14) + pick("days", "Days that still count|Số ngày vẫn được tính", WINDOWS.map(String)) + pick("model", "Credit goes to|Tính công cho", ["First Touch", "Last Touch"]) + '</div><div class="pl-line"><u></u>' + TOUCH.map(function (x) { return '<span style="left:' + (x[0] - 1) / 13 * 100 + '%"><i></i><b>' + t(x[1]) + "</b></span>"; }).join("") + '<span class="buy"><i></i><b>' + t("Buys|Mua") + "</b></span></div>" + SAY;
    },
    paint: function (r, s) {
      var span = WINDOWS[s.days], from = Math.max(1, s.buy - span), ok = TOUCH.filter(function (x) { return x[0] >= from; }), win = ok[s.model ? ok.length - 1 : 0];
      out(r, "buy", t("day " + s.buy + "|ngày " + s.buy));
      var bar = r.querySelector(".pl-line u");
      bar.style.left = (from - 1) / 13 * 100 + "%";
      bar.style.width = (s.buy - from) / 13 * 100 + "%";
      r.querySelector(".buy").style.left = (s.buy - 1) / 13 * 100 + "%";
      each(r, ".pl-line span:not(.buy)", function (e, i) { e.className = TOUCH[i] === win ? "win" : ok.indexOf(TOUCH[i]) < 0 ? "late" : ""; });
      put(r, ".pl-say", !win ? t("Both clicks are too long ago. The report says no suggestion helped, although Lan clicked two.|Cả hai lần bấm đều quá lâu. Báo cáo ghi là không gợi ý nào có công, dù Lan đã bấm hai lần.")
        : "<b>" + t(win[1]) + ".</b> " + t(ok.length === 1 ? "Only this click is still inside the colored period, so both models agree.|Chỉ còn lần bấm này nằm trong khoảng tô màu, nên chọn cách nào cũng ra kết quả như nhau."
          : "Both clicks count, so the model decides. The sale is the same, only the report changes.|Cả hai lần bấm đều được tính, nên cách tính quyết định. Đơn hàng vẫn vậy, chỉ báo cáo là khác."));
    },
  };

  P.start(PARTS);
})();
