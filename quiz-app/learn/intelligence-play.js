// The parts of the Intelligence study map that people can play with. The frame around them is in play.js;
// intelligence/pages.js says where each one stands. Every text is "English|Vietnamese".
(function () {
  "use strict";

  var P = window.Play, t = P.t, vi = P.vi, num = P.num, each = P.each, put = P.put, pick = P.pick, flip = P.flip, slide = P.slide, out = P.out, act = P.act, SAY = P.SAY;
  var PARTS = {};

  /* ---- How it works: one campaign, step by step ---- */
  var LANES = ["You|Bạn", "Agent|Agent", "Einstein|Einstein", "Data 360|Data 360", "Reports|Báo cáo"];
  function bars(list) {
    return '<div class="pl-mini">' + list.map(function (b) { return "<span>" + t(b[0]) + '</span><i style="width:' + b[1] + '%"></i>'; }).join("") + "</div>";
  }
  var MAIL = "<b>" + "{Your tent is waiting|Chiếc lều đang chờ bạn}" + "</b><p>{You looked at our tents this month. Here are three for the weekend.|Tháng này bạn đã xem lều của shop. Đây là ba mẫu cho cuối tuần.}</p>";
  function fillIn(s) { return s.replace(/\{([^}]*)\}/g, function (_, x) { return t(x); }); }
  var STEPS = [ // from, to, title, explanation, what travels, what the screen shows
    [3, 4, "Look at the last campaign|Xem chiến dịch lần trước", "The reports read the results from Data 360. Many people opened the tent email, few ordered.|Báo cáo đọc kết quả từ Data 360. Nhiều người mở email về lều, ít người đặt mua.", "Results|Kết quả",
      function () { return bars([["Opened|Đã mở", 78], ["Clicked|Đã bấm", 34], ["Ordered|Đặt mua", 6]]); }],
    [0, 1, "You set the goal|Bạn đặt mục tiêu", "You tell the agent what you want, in your own words.|Bạn nói với agent điều mình muốn, bằng lời của bạn.", "“More tent orders”|“Thêm đơn hàng lều”",
      function () { return '<p class="pl-bub">' + t("I want more tent orders this month.|Tháng này mình muốn có thêm đơn hàng lều.") + "</p>"; }],
    [1, 3, "The agent looks for people|Agent tìm khách", "It turns the description into a group of customers in Data 360.|Nó biến lời mô tả thành một nhóm khách trong Data 360.", "Viewed, not bought|Đã xem, chưa mua",
      function () { return "<b>" + t("Group of customers|Nhóm khách") + "</b><p>" + t("People who viewed a tent this month but did not buy|Khách đã xem lều trong tháng này nhưng chưa mua") + "</p>"; }],
    [1, 0, "It shows you a draft|Nó đưa bạn bản nháp", "The draft follows your brand guide. Nothing has been sent yet.|Bản nháp theo tài liệu thương hiệu của bạn. Chưa có gì được gửi đi.", "Draft|Bản nháp",
      function () { return fillIn(MAIL) + "<em>" + t("Waiting for you|Đang chờ bạn") + "</em>"; }],
    [0, 1, "You approve|Bạn duyệt", "You change one sentence, then say yes. This step stays with a person.|Bạn sửa một câu rồi đồng ý. Bước này luôn thuộc về con người.", "Approved|Đã duyệt",
      function () { return fillIn(MAIL) + '<em class="ok">' + t("Approved by you|Bạn đã duyệt") + "</em>"; }],
    [3, 2, "Einstein picks the hour|Einstein chọn giờ gửi", "From past opens it works out when each person usually reads.|Dựa vào các lần mở trước, nó tính ra lúc mỗi người hay đọc.", "Past opens|Các lần mở trước",
      function () { return "<b>Lan</b><p>" + t("8 in the evening|8 giờ tối") + "</p><b>Minh</b><p>" + t("7 in the morning|7 giờ sáng") + "</p>"; }],
    [3, 4, "New results arrive|Có kết quả mới", "Opens and orders come back to Data 360, and the reports are updated.|Lượt mở và đơn hàng quay về Data 360, báo cáo được cập nhật.", "New results|Kết quả mới",
      function () { return bars([["Opened|Đã mở", 82], ["Clicked|Đã bấm", 48], ["Ordered|Đặt mua", 17]]); }],
    [1, 0, "The agent sums it up|Agent tóm tắt lại", "A few sentences instead of a dashboard. The next campaign starts from here.|Vài câu thay cho cả dashboard. Chiến dịch sau bắt đầu từ đây.", "Summary|Tóm tắt",
      function () { return '<p class="pl-bub them">' + t("More orders than last time. The new text brought more clicks.|Nhiều đơn hơn lần trước. Nội dung mới mang về nhiều lượt bấm hơn.") + "</p>"; }],
  ];
  PARTS.campaign = {
    title: "Walk through it yourself|Tự đi qua từng bước",
    hint: "The arrows show who passes what to whom. The shop and its numbers are made up.|Mũi tên cho thấy ai chuyển gì cho ai. Shop và con số chỉ để minh họa.",
    state: { step: 0 },
    sum: {
      say: "The tools pass the work along, but a person decides twice: at the start and before anything is sent.|Các công cụ chuyền việc cho nhau, nhưng con người quyết định ở hai chỗ: lúc bắt đầu và trước khi gửi đi.",
      cases: [
        ["You set the goal|Bạn đặt mục tiêu", "Without it, the agent does not know what to work towards.|Không có mục tiêu thì agent không biết phải làm vì điều gì.", { step: 1 }],
        ["You approve the draft|Bạn duyệt bản nháp", "Until then nothing reaches a customer.|Chưa duyệt thì chưa khách nào nhận được gì.", { step: 4 }],
        ["The results come back|Kết quả quay về", "They are the starting point of the next campaign, so it is a circle, not a line.|Chiến dịch sau bắt đầu từ đây, nên đây là một vòng lặp chứ không phải đường thẳng.", { step: 6 }],
      ],
    },
    html: function () {
      return '<div class="pl-now" aria-live="polite"></div><div class="pl-two"><div class="pl-screen"></div><div class="pl-lanes"><div class="pl-heads">' +
        LANES.map(function (l) { return "<span>" + t(l) + "</span>"; }).join("") + '</div><div class="pl-arrows">' + STEPS.map(function (s, i) {
          var a = Math.min(s[0], s[1]), n = Math.abs(s[0] - s[1]);
          return '<button data-key="step" data-to="' + i + '" aria-label="' + (i + 1) + ". " + t(s[2]) + '"><i class="' + (s[1] > s[0] ? "right" : "left") + '" style="left:' + (a + 0.5) * 20 + "%;width:" + n * 20 + '%"></i><span style="left:' + (a + (n + 1) / 2) * 20 + '%">' + t(s[4]) + "</span></button>";
        }).join("") + '</div></div></div><div class="pl-row">' + act("back", "Back|Lùi") + act("next", "Next step|Bước tiếp", true) + "</div>";
    },
    paint: function (r, s) {
      var at = STEPS[s.step];
      put(r, ".pl-now", "<small>" + (s.step + 1) + " / " + STEPS.length + "</small><b>" + t(at[2]) + "</b><p>" + t(at[3]) + "</p>");
      put(r, ".pl-screen", at[5]());
      each(r, ".pl-heads span", function (e, i) { e.classList.toggle("on", at[0] === i || at[1] === i); });
      each(r, ".pl-arrows button", function (e, i) { e.classList.toggle("done", i < s.step); });
      r.querySelector('[data-do="back"]').disabled = !s.step;
      r.querySelector('[data-do="next"]').textContent = t(s.step === STEPS.length - 1 ? "Start again|Chạy lại" : "Next step|Bước tiếp");
    },
    acts: {
      back: function (s) { s.step = Math.max(0, s.step - 1); },
      next: function (s) { s.step = (s.step + 1) % STEPS.length; },
    },
  };

  /* ---- What Intelligence can do: switch a part off ---- */
  var JOBS = [
    ["reports", "Reports|Báo cáo", "“Did the tent email bring orders?”|“Email về lều có ra đơn không?”",
      "Yes, and you can see which email brought them.|Có, và bạn thấy được email nào mang đơn về.", "Nobody can say. You see what was sent, not what it brought.|Không ai trả lời được. Bạn biết đã gửi gì, không biết nó mang lại gì."],
    ["guess", "Predictions|Dự đoán", "“When should Lan get it?”|“Nên gửi cho Lan lúc nào?”",
      "At 8 in the evening, when Lan usually reads.|Lúc 8 giờ tối, khi Lan hay đọc.", "At the same hour as everyone else, whether it suits Lan or not.|Cùng giờ với mọi người, dù có hợp với Lan hay không."],
    ["context", "Context for the AI|Ngữ cảnh cho AI", "“Does the AI text sound like us?”|“AI viết có đúng giọng của mình không?”",
      "Yes. The AI finds the right passage in your brand guide.|Có. AI tìm được đúng đoạn trong tài liệu thương hiệu.", "It writes well, but like any other shop.|Viết trôi chảy, nhưng giống mọi shop khác."],
    ["money", "Budget suggestions|Gợi ý ngân sách", "“Which ad should get more money?”|“Nên thêm tiền cho quảng cáo nào?”",
      "It suggests moving some from ad B to ad A. You decide. (Beta)|Nó đề xuất chuyển bớt từ quảng cáo B sang A. Bạn quyết định. (Beta)", "Someone has to compare the ads by hand.|Phải có người ngồi so từng quảng cáo."],
  ];
  PARTS.off = {
    title: "Switch a part off|Thử tắt bớt một phần",
    hint: "Four questions from a normal working day. See which ones stay without an answer.|Bốn câu hỏi trong một ngày làm việc bình thường. Xem câu nào không còn lời đáp.",
    state: { reports: true, guess: true, context: true, money: true },
    sum: {
      say: "The four parts do not replace each other. Start with the one whose question you cannot answer today.|Bốn phần không thay thế nhau. Hãy bắt đầu từ phần trả lời được câu hỏi mà hôm nay bạn còn bí.",
      cases: [
        ["All four on|Bật cả bốn", "You see what happened, choose the hour, keep your voice and move the budget.|Bạn biết chuyện đã xảy ra, chọn được giờ gửi, giữ đúng giọng và chia lại ngân sách.", { reports: true, guess: true, context: true, money: true }],
        ["Only reports|Chỉ có báo cáo", "You know what worked, but every next step is up to you.|Bạn biết cái gì hiệu quả, nhưng bước tiếp theo phải tự nghĩ.", { reports: true, guess: false, context: false, money: false }],
        ["Everything but reports|Có đủ, trừ báo cáo", "Emails go out at a good hour and in your voice, but nobody can say whether they brought orders.|Email đi đúng giờ, đúng giọng, nhưng không ai biết có ra đơn hay không.", { reports: false, guess: true, context: true, money: true }],
        ["All four off|Tắt cả bốn", "Campaigns still go out. Every decision is a guess.|Chiến dịch vẫn gửi được, nhưng quyết định nào cũng là đoán.", { reports: false, guess: false, context: false, money: false }],
      ],
    },
    html: function () {
      return '<div class="pl-jobs">' + JOBS.map(function (j) { return "<div>" + flip(j[0], j[1]) + "<div><b>" + t(j[2]) + "</b><p></p></div></div>"; }).join("") + "</div>" + SAY;
    },
    paint: function (r, s) {
      var left = 0;
      each(r, ".pl-jobs > div", function (e, i) {
        var on = s[JOBS[i][0]];
        left += on ? 1 : 0;
        e.classList.toggle("off", !on);
        e.querySelector("p").textContent = t(JOBS[i][on ? 3 : 4]);
      });
      var gone = JOBS.filter(function (j) { return !s[j[0]]; });
      put(r, ".pl-say", left === 4 ? t("Nothing is missing: all four questions have an answer.|Không thiếu gì: cả bốn câu hỏi đều có lời đáp.")
        : "<b>" + t("Missing: |Đang thiếu: ") + gone.map(function (j) { return t(j[1]).toLowerCase().replace(/\bai\b/, "AI"); }).join(", ") + ".</b> " +
          t(left ? "The parts still on cannot step in: each answers its own question.|Những phần còn bật không làm thay được: mỗi phần chỉ trả lời câu hỏi của nó." : "No question has an answer now.|Giờ không câu nào có lời đáp."));
    },
  };

  /* ---- Foundations: which name is it? ---- */
  var NAMES = ["Marketing Performance Intelligence", "Marketing Intelligence", "Marketing Cloud Intelligence", "Einstein", "Intelligent Context", "Agent Memory (Data 360)"];
  var ASKED = [
    ["You only send emails and want to see which ones bring orders.|Bạn chỉ gửi email và muốn biết email nào ra đơn.", 0, "Your own channels, and it is already included.|Đây là kênh của riêng bạn, và báo cáo này đã có sẵn."],
    ["You want Google Ads, Meta Ads and orders in one report.|Bạn muốn xem Google Ads, Meta Ads và đơn hàng trong một báo cáo.", 1, "Only this one adds ads on the new platform. It is bought separately.|Trên nền tảng mới, chỉ sản phẩm này có thêm quảng cáo. Phải mua riêng."],
    ["An old article talks about Datorama. What is it called now?|Một bài viết cũ nhắc tới Datorama. Giờ nó tên là gì?", 2, "One extra word, “Cloud”, and it is the older platform.|Thêm một chữ “Cloud” là thành nền tảng đời trước."],
    ["Each customer should get the email at a different hour.|Mỗi khách nên nhận email vào một giờ khác nhau.", 3, "Predictions about one person carry this name.|Các dự đoán về từng người mang tên này."],
    ["The assistant quotes the wrong page of your brand guide.|Trợ lý trích nhầm trang trong tài liệu thương hiệu.", 4, "Here you test how documents are read.|Đây là nơi thử xem tài liệu được đọc ra sao."],
    ["A customer has to repeat everything they said last week.|Khách phải kể lại mọi điều đã nói tuần trước.", 5, "Documents belong to Intelligent Context, conversations belong here.|Tài liệu thì thuộc Intelligent Context, còn hội thoại thuộc về đây."],
  ];
  PARTS.names = {
    title: "Which name is it?|Đó là tên nào?",
    hint: "Six situations, six names that sound alike.|Sáu tình huống, sáu cái tên nghe na ná nhau.",
    state: { at: 0, mine: -1, hits: 0, missed: [] },
    sum: {
      when: function (s) { return s.at === ASKED.length; },
      say: "Look at the job, not at the word “Intelligence”.|Hãy nhìn vào việc nó làm, đừng nhìn vào chữ “Intelligence”.",
      cases: [
        [NAMES[0], "Reports on your own channels, already included|Báo cáo cho kênh của riêng bạn, có sẵn"],
        [NAMES[1], "Reports that also cover ads, bought separately|Báo cáo có cả quảng cáo, mua riêng"],
        [NAMES[2], "The older platform, once called Datorama|Nền tảng đời trước, từng tên là Datorama"],
        [NAMES[3], "Predictions about one person|Dự đoán về từng người"],
        [NAMES[4], "Reads your documents|Đọc tài liệu của bạn"],
        [NAMES[5], "Remembers conversations|Nhớ các cuộc hội thoại"],
      ],
      again: function (s, i) { return s.missed.indexOf(i) >= 0; },
    },
    html: function () {
      return '<div class="pl-marks">' + ASKED.map(function () { return "<i></i>"; }).join("") + '</div><p class="pl-ask" aria-live="polite"></p><div class="pl-names">' + NAMES.map(function (n, i) {
        return '<button data-key="mine" data-to="' + i + '">' + n + "</button>";
      }).join("") + "</div>" + SAY + '<div class="pl-row">' + act("next", "Next|Tiếp", true) + "</div>";
    },
    paint: function (r, s) {
      var end = s.at === ASKED.length, q = ASKED[s.at], told = !end && s.mine >= 0;
      each(r, ".pl-marks i", function (e, i) { e.className = i < s.at || (i === s.at && told) ? "done" : i === s.at ? "here" : ""; });
      put(r, ".pl-ask", end ? t("You got " + s.hits + " of " + ASKED.length + ".|Bạn đúng " + s.hits + "/" + ASKED.length + " câu.") : t(q[0]));
      r.querySelector(".pl-names").hidden = end;
      each(r, ".pl-names button", function (e, i) {
        e.disabled = told;
        e.className = !told ? "" : i === q[1] ? "right" : i === s.mine ? "wrong" : "idle";
      });
      put(r, ".pl-say", end ? t(s.hits === ASKED.length ? "The names will not trip you up any more.|Mấy cái tên này không làm khó bạn được nữa." : "The names you missed are marked below.|Những tên bạn chọn nhầm được đánh dấu bên dưới.")
        : told ? "<b>" + (s.mine === q[1] ? t("Right.|Đúng rồi.") : t("It is |Đáp án là ") + NAMES[q[1]] + ".") + "</b> " + t(q[2]) : "");
      var next = r.querySelector('[data-do="next"]');
      next.disabled = !end && !told;
      next.textContent = t(end ? "Play again|Chơi lại" : "Next|Tiếp");
    },
    changed: function (s, key) { if (key === "mine") { if (s.mine === ASKED[s.at][1]) s.hits++; else s.missed.push(ASKED[s.at][1]); } },
    acts: { next: function (s) { if (s.at === ASKED.length) { s.at = 0; s.hits = 0; s.missed = []; } else s.at++; s.mine = -1; } },
  };

  /* ---- Marketing Intelligence: from four reports to one ---- */
  var ADS = [["Google", "tent_SUMMER_26", 400, 50], ["Meta", "Summer Tents!", 600, 100], ["TikTok", "TENT-smr-v2", 200, 10]];
  PARTS.tidy = {
    title: "Turn three reports into one|Biến ba báo cáo thành một",
    hint: "One tent campaign ran on three platforms. Which one brings the cheapest orders? The numbers are made up.|Một chiến dịch lều chạy trên ba nền tảng. Nơi nào cho đơn hàng rẻ nhất? Con số chỉ để minh họa.",
    state: { stage: 0 },
    sum: {
      say: "A cheap bill is not a cheap order. You only see the difference once the reports are joined.|Hóa đơn rẻ chưa chắc đơn hàng rẻ. Chỉ khi nối các báo cáo lại bạn mới thấy điều đó.",
      cases: [
        ["Separate reports|Báo cáo để riêng", "You see three bills. TikTok looks cheapest, with $200.|Bạn chỉ thấy ba hóa đơn. TikTok trông rẻ nhất, chỉ $200.", { stage: 0 }],
        ["One shared name|Đặt chung một tên", "The money can be added up, but you still do not know what it brought.|Cộng được tổng tiền, nhưng chưa biết tiền đó mang về gì.", { stage: 2 }],
        ["Joined with orders|Nối với đơn hàng", "Meta wins with $6 an order. TikTok is last with $20.|Meta tốt nhất, $6 mỗi đơn. TikTok đứng cuối, $20 mỗi đơn.", { stage: 4 }],
      ],
    },
    html: function () {
      return pick("stage", "Step|Bước", ["Before|Lúc đầu", "Collect|Thu thập", "Tidy up|Dọn dẹp", "Join|Nối lại", "Read|Đọc"]) + '<div class="pl-ads"><div class="head"><span>' + t("Platform|Nền tảng") + "</span><span>" + t("Campaign name|Tên chiến dịch") + "</span><span>" + t("Spent|Đã chi") + "</span><span>" + t("Orders|Đơn hàng") + "</span><span>" + t("Per order|Mỗi đơn") + "</span></div>" +
        ADS.map(function (a) { return "<div><b>" + a[0] + '</b><span class="name"></span><span>$' + a[2] + '</span><span class="ord"></span><span class="cost"><i></i><em></em></span></div>'; }).join("") + "</div>" + SAY;
    },
    paint: function (r, s) {
      var table = r.querySelector(".pl-ads"), order = s.stage === 4 ? [1, 0, 2] : [0, 1, 2]; // cheapest first
      table.dataset.stage = s.stage;
      each(r, ".pl-ads > div:not(.head)", function (e, i) {
        var a = ADS[i], cost = a[2] / a[3];
        e.style.setProperty("--at", order.indexOf(i) - i);
        e.classList.toggle("best", s.stage === 4 && i === 1);
        put(e, ".name", s.stage > 1 ? "<mark>" + t("Summer tents|Lều mùa hè") + "</mark>" : a[1]);
        put(e, ".ord", s.stage > 2 ? "<mark>" + a[3] + "</mark>" : "?");
        e.querySelector("em").textContent = s.stage > 3 ? "$" + num(cost) : "?";
        e.querySelector("i").style.width = s.stage > 3 ? cost / 20 * 100 + "%" : 0;
      });
      put(r, ".pl-say", t(["Three platforms, three separate reports. Nobody sees them together.|Ba nền tảng, ba báo cáo riêng. Không ai xem được chung một chỗ.",
        "All three are in one place now, but they still look like three different campaigns.|Cả ba đã về một chỗ, nhưng trông vẫn như ba chiến dịch khác nhau.",
        "One campaign, one name. Now the money can be added up: $1,200.|Một chiến dịch, một tên. Giờ mới cộng tiền được: $1.200.",
        "Orders from the shop stand next to the ads: 160 in total.|Đơn hàng của shop đứng cạnh quảng cáo: tổng cộng 160 đơn.",
        "Meta was the most expensive bill, yet it brings the cheapest orders: $6 each. TikTok had the smallest bill and the dearest orders.|Meta tốn nhiều tiền nhất nhưng lại cho đơn rẻ nhất: $6 mỗi đơn. TikTok tốn ít nhất mà đơn lại đắt nhất."][s.stage]));
    },
  };

  /* ---- Ads and budgets: $1,000 between two ads. Same made-up curve as learn/together.js ---- */
  function orders(part) { return [83.33 * Math.sqrt(part / 50), 41.67 * Math.sqrt((100 - part) / 50)]; }
  function total(part) { var o = orders(part); return Math.round(o[0]) + Math.round(o[1]); }
  PARTS.budget = {
    title: "You approve the budget|Bạn là người duyệt ngân sách",
    hint: "$1,000 for two ads. Answer the suggestion, or drag to find a better split. The numbers are made up.|Có $1.000 cho hai quảng cáo. Trả lời đề xuất, hoặc kéo để tìm cách chia tốt hơn. Con số chỉ để minh họa.",
    state: { share: 50, reply: "" },
    sum: {
      say: "Give the better ad more, but not everything. The agent can suggest a split; you answer for it.|Dồn thêm cho quảng cáo tốt hơn, nhưng đừng dồn hết. Agent có thể đề xuất, còn bạn là người chịu trách nhiệm.",
      cases: [
        ["Half each|Chia đôi", total(50) + " orders. Easy, but money is left on the weaker ad.|" + total(50) + " đơn. Dễ làm, nhưng quảng cáo yếu hơn đang giữ nhiều tiền quá.", { share: 50, reply: "" }, function (s) { return s.share === 50; }],
        ["$700 for A, $300 for B|$700 cho A, $300 cho B", total(70) + " orders, for the same $1,000.|" + total(70) + " đơn, vẫn với $1.000 đó.", { share: 70, reply: "" }, function (s) { return s.share === 70; }],
        ["Everything on A|Dồn hết cho A", total(100) + " orders, fewer than half each.|" + total(100) + " đơn, còn ít hơn cả chia đôi.", { share: 100, reply: "" }, function (s) { return s.share === 100; }],
      ],
    },
    html: function () {
      var line = "";
      for (var x = 0; x <= 100; x++) { var o = orders(x); line += (x ? "L" : "M") + x * 6 + " " + (190 - (o[0] + o[1] - 55) * 2.2).toFixed(1); }
      return '<div class="pl-two wide"><div><p class="pl-big"></p><svg class="pl-hill" viewBox="-14 0 628 200" aria-hidden="true"><path class="floor" d="M0 190H600"/><path class="line" d="' + line + '"/><path class="drop"/><circle r="11"/></svg>' +
        slide("share", "Money for ad A|Tiền cho quảng cáo A", 0, 100) + '<div class="pl-pair"></div></div><div class="pl-offer"></div></div>' + SAY;
    },
    paint: function (r, s) {
      var o = orders(s.share), sum = total(s.share), diff = sum - total(50), y = 190 - (o[0] + o[1] - 55) * 2.2;
      put(r, ".pl-big", "<b>" + sum + "</b> " + t("orders|đơn hàng") + (diff ? " <em>" + (diff > 0 ? "+" : "−") + Math.abs(diff) + "</em>" : ""));
      r.querySelector(".drop").setAttribute("d", "M" + s.share * 6 + " " + y + "V190");
      r.querySelector("circle").setAttribute("cx", s.share * 6);
      r.querySelector("circle").setAttribute("cy", y);
      out(r, "share", "$" + num(s.share * 10));
      put(r, ".pl-pair", [0, 1].map(function (n) {
        var money = (n ? 100 - s.share : s.share) * 10, count = Math.round(o[n]);
        return "<div><b>" + t(n ? "Ad B|Quảng cáo B" : "Ad A|Quảng cáo A") + "</b><span>$" + num(money) + " → " + count + t(" orders| đơn") + (count ? ", $" + num(money / o[n], 1) + t(" each| mỗi đơn") : "") + "</span></div>";
      }).join(""));
      put(r, ".pl-offer", s.reply === "yes" ? "<b>" + t("Approved by you|Bạn đã duyệt") + "</b><p>" + t("The agent wrote the suggestion. The decision was yours.|Agent viết đề xuất. Người quyết định là bạn.") + "</p>" + act("again", "Ask again|Hỏi lại")
        : s.reply === "no" ? "<b>" + t("Turned down by you|Bạn đã từ chối") + "</b><p>" + t("Nothing moved. You can still try your own split.|Không có gì thay đổi. Bạn vẫn có thể tự chia thử.") + "</p>" + act("again", "Ask again|Hỏi lại")
          : "<b>" + t("Suggestion: move $200 from B to A|Đề xuất: chuyển $200 từ B sang A") + "</b><p>" + t("Ad B costs twice as much for each order.|Quảng cáo B tốn gấp đôi cho mỗi đơn.") + '</p><div class="pl-row">' + act("yes", "Approve|Duyệt", true) + act("no", "Turn down|Từ chối") + "</div>");
      put(r, ".pl-say", t(s.share === 50 ? "Half each: this is where you start.|Mỗi bên một nửa: đây là điểm xuất phát."
        : s.share < 50 ? "More money for the expensive ad, fewer orders than before.|Dồn tiền cho quảng cáo đắt hơn thì được ít đơn hơn lúc đầu."
          : s.share < 70 ? "Better than half each. There is still a bit more to find.|Tốt hơn chia đôi. Vẫn còn tìm được thêm một chút."
            : s.share <= 90 ? "Close to the best split. Even the weaker ad still earns a small share.|Gần mức tốt nhất. Quảng cáo yếu hơn vẫn đáng giữ một phần nhỏ."
              : "Too much on one ad. It keeps reaching the same people, so new orders get dearer.|Dồn quá nhiều vào một quảng cáo. Nó cứ gặp lại người cũ, nên đơn mới ngày càng đắt."));
    },
    acts: {
      yes: function (s) { s.reply = "yes"; s.share = 70; },
      no: function (s) { s.reply = "no"; s.share = 50; },
      again: function (s) { s.reply = ""; s.share = 50; },
    },
  };

  /* ---- Einstein: one hour for everyone, or an hour for each ---- */
  var READERS = [["Minh", 7], ["Mai", 9], ["Hoa", 12], ["Lan", 20], ["Tuấn", 22]]; // reads within an hour of this time
  function hour(h) { return vi() ? h + " giờ" : (h % 12 || 12) + (h < 12 ? " am" : " pm"); }
  PARTS.hour = {
    title: "Find the best hour|Tìm giờ gửi tốt nhất",
    hint: "The colored part is when each person usually reads. Drag to choose one hour for all five. The people are made up.|Phần tô màu là lúc mỗi người hay đọc email. Kéo để chọn một giờ chung cho cả năm người. Ví dụ minh họa.",
    state: { at: 10, einstein: false },
    sum: {
      say: "People read at different times, so one shared hour always misses someone. An hour for each person solves that.|Mỗi người đọc một giờ khác nhau, nên giờ chung nào cũng lỡ mất vài người. Chọn giờ riêng cho từng người thì không.",
      cases: [
        ["8 in the morning for all|8 giờ sáng cho tất cả", "2 of 5 read it: the early ones.|2/5 người đọc: những người hay đọc buổi sáng.", { at: 8, einstein: false }],
        ["9 in the evening for all|9 giờ tối cho tất cả", "2 of 5 again, only different people.|Vẫn 2/5, chỉ là hai người khác.", { at: 21, einstein: false }],
        ["Einstein chooses for each|Einstein chọn cho từng người", "5 of 5 here. It needs past opens, so it knows little about new customers.|5/5 trong ví dụ này. Einstein cần các lần mở trước, nên với khách mới nó biết rất ít.", { einstein: true }],
      ],
    },
    html: function () {
      return slide("at", "Send to everyone at|Gửi cho mọi người lúc", 0, 23) + '<div class="pl-day">' + READERS.map(function (p) {
        return "<div><b>" + p[0] + '</b><span><i style="left:' + (p[1] - 1) / 24 * 100 + '%"></i><u></u></span><em></em></div>';
      }).join("") + '<p><span>' + hour(0) + "</span><span>" + hour(6) + "</span><span>" + hour(12) + "</span><span>" + hour(18) + "</span><span>" + (vi() ? "24 giờ" : "12 am") + "</span></p></div>" + flip("einstein", "Let Einstein choose for each person|Để Einstein chọn cho từng người", "Send Time Optimization") + SAY;
    },
    paint: function (r, s) {
      var good = 0;
      each(r, ".pl-day > div", function (e, i) {
        var h = s.einstein ? READERS[i][1] : s.at, ok = Math.abs(h - READERS[i][1]) <= 1;
        good += ok ? 1 : 0;
        e.classList.toggle("ok", ok);
        e.querySelector("u").style.left = (h + 0.5) / 24 * 100 + "%";
        e.querySelector("em").textContent = ok ? t("Reads it|Đọc ngay") : t("Sinks|Bị chìm");
      });
      r.querySelector("input").disabled = s.einstein;
      out(r, "at", s.einstein ? t("each at their own hour|mỗi người một giờ") : hour(s.at));
      put(r, ".pl-say", "<b>" + t(good + " of 5 read it soon.|" + good + "/5 người đọc ngay.") + "</b> " + t(s.einstein ? "No single hour could do this. Einstein needs past opens to learn each habit.|Không có giờ chung nào làm được vậy. Einstein cần các lần mở trước để biết thói quen từng người."
        : good === 2 ? "That is the most one shared hour can reach here.|Đây là mức cao nhất mà một giờ chung đạt được ở ví dụ này."
          : "Try other hours. Can you get all five?|Thử giờ khác xem. Bạn có làm cả năm người đọc được không?"));
    },
  };

  /* ---- Intelligent Context: how to cut a page into passages ---- */
  var PAGE = ["We address customers by first name.|Mình gọi khách bằng tên.", "Exception: after a complaint, we use Mr or Ms and the family name.|Ngoại lệ: khi khách khiếu nại, gọi đầy đủ họ tên và “quý khách”.",
    "Tents can be returned within 30 days.|Lều được đổi trả trong 30 ngày.", "Exception: a tent that has been used cannot be returned.|Ngoại lệ: lều đã qua sử dụng thì không được trả.",
    "Our colors are green and sand.|Màu của shop là xanh lá và màu cát.", "Never put the logo on a photo.|Không đặt logo lên ảnh."];
  var SIZES = [1, 2, 3, 6];
  var DOCQ = [ // the line that sounds most like the question is found first; the next line belongs to it
    ["“How do we address a customer who complained?”|“Gọi khách vừa khiếu nại thế nào?”", 0, "“By first name.”|“Gọi bằng tên.”", "“With Mr or Ms and the family name.”|“Gọi đầy đủ họ tên và ‘quý khách’.”"],
    ["“Can a used tent be returned?”|“Lều đã dùng có trả được không?”", 2, "“Yes, within 30 days.”|“Được, trong 30 ngày.”", "“No, a used tent cannot be returned.”|“Không, lều đã dùng thì không trả được.”"],
  ];
  PARTS.cut = {
    title: "Cut the page, then ask|Chia đoạn rồi hỏi thử",
    hint: "The assistant does not get the whole document, only the passage that fits the question best. A simplified example.|Trợ lý không nhận cả tài liệu, chỉ nhận đoạn hợp với câu hỏi nhất. Ví dụ đã được đơn giản hóa.",
    state: { size: 0, q: 0 },
    sum: {
      say: "Keep a rule and its exception in the same passage. Not too short, not the whole document.|Giữ quy tắc và ngoại lệ trong cùng một đoạn. Đừng cắt quá ngắn, cũng đừng để nguyên cả tài liệu.",
      cases: [
        ["1 line|1 dòng", "Both answers are wrong: the exceptions are cut off.|Sai cả hai câu: ngoại lệ bị cắt rời.", { size: 0 }],
        ["2 lines|2 dòng", "Both are right, and the passages stay short.|Đúng cả hai câu, đoạn vẫn ngắn.", { size: 1 }],
        ["3 lines|3 dòng", "Right for the complaint, wrong for the used tent. The cut falls in a bad place.|Đúng câu khiếu nại, sai câu lều đã dùng, vì cắt trúng chỗ xấu.", { size: 2, q: 1 }, function (s) { return s.size === 2; }],
        ["The whole page|Cả trang", "Both are right, but everything has to be read each time.|Đúng cả hai câu, nhưng lần nào cũng phải đọc hết.", { size: 3 }],
      ],
    },
    html: function () {
      return '<div class="pl-ctl">' + pick("size", "Lines in one passage|Số dòng mỗi đoạn", SIZES.map(String)) + pick("q", "Question|Câu hỏi", DOCQ.map(function (q) { return q[0]; })) + '</div><div class="pl-two wide"><div class="pl-page">' + PAGE.map(function (l) { return "<p>" + t(l) + "</p>"; }).join("") + '</div><div class="pl-answer"></div></div>' + SAY;
    },
    paint: function (r, s) {
      var n = SIZES[s.size], q = DOCQ[s.q], from = Math.floor(q[1] / n) * n, whole = q[1] + 1 < from + n;
      each(r, ".pl-page p", function (e, i) {
        e.classList.toggle("first", i % n === 0);
        e.classList.toggle("last", i % n === n - 1 || i === PAGE.length - 1);
        e.classList.toggle("found", i >= from && i < from + n);
      });
      put(r, ".pl-answer", '<p class="pl-bub">' + t(q[0]) + '</p><p class="pl-bub them">' + t(q[whole ? 3 : 2]) + '</p><em class="' + (whole ? "ok" : "bad") + '">' + t(whole ? "Correct|Đúng" : "Wrong|Sai") + "</em>");
      put(r, ".pl-say", t(!whole ? "The rule was found, but its exception sits in another passage. The assistant sounds sure and is wrong.|Quy tắc thì tìm thấy, nhưng ngoại lệ lại nằm ở đoạn khác. Trợ lý trả lời chắc nịch mà vẫn sai."
        : n === 6 ? "Correct, but it had to read the whole page for one line. With long documents this gets slow and blurry.|Đúng, nhưng phải đọc cả trang chỉ vì một dòng. Tài liệu dài thì cách này chậm và dễ loãng."
          : n === 3 ? "Correct this time. Now try the other question with the same cut.|Lần này đúng. Giờ thử câu hỏi còn lại với cùng cách chia này."
            : "The rule and its exception stay together, so the answer is right for both questions.|Quy tắc và ngoại lệ nằm cùng một đoạn, nên cả hai câu hỏi đều được trả lời đúng."));
    },
  };

  /* ---- Agent Memory: what the assistant says when Lan comes back ---- */
  PARTS.memory = {
    title: "Lan comes back|Lan quay lại",
    hint: "Last time Lan asked for a light tent for a family of four. Decide what is remembered, and how long Lan was away. The speed of forgetting is made up.|Lần trước Lan hỏi một chiếc lều nhẹ cho nhà bốn người. Bạn chọn điều được nhớ và Lan đã vắng bao lâu. Tốc độ quên chỉ để minh họa.",
    state: { sum: true, fact: true, pref: true, weeks: 1 },
    sum: {
      say: "Memory saves the customer from repeating themselves. What nobody confirms is allowed to fade.|Trí nhớ giúp khách khỏi phải kể lại. Điều gì không được nhắc lại thì được phép phai dần.",
      cases: [
        ["Back after 1 week|Quay lại sau 1 tuần", "It knows the topic, the family of four and the taste for light things.|Nhớ chủ đề, nhớ nhà bốn người, nhớ cả gu thích đồ nhẹ.", { sum: true, fact: true, pref: true, weeks: 1 }, function (s) { return s.sum && s.fact && s.pref && s.weeks < 8; }],
        ["Back after 12 weeks|Quay lại sau 12 tuần", "Topic and family are still there. The preference has faded.|Vẫn nhớ chủ đề và gia đình. Sở thích thì đã phai.", { sum: true, fact: true, pref: true, weeks: 12 }, function (s) { return s.sum && s.fact && s.pref && s.weeks > 7; }],
        ["Nothing remembered|Không nhớ gì", "Lan has to start again and gets annoyed.|Lan phải kể lại từ đầu và thấy phiền.", { sum: false, fact: false, pref: false }],
      ],
    },
    html: function () {
      return '<div class="pl-two"><div class="pl-screen tall"></div><div class="pl-stack">' + flip("sum", "Summary|Tóm tắt", "“Asked about tents”|“Đã hỏi về lều”") + flip("fact", "Fact|Sự thật", "“Family of four”|“Nhà bốn người”") + flip("pref", "Preference|Sở thích", "“Likes light equipment”|“Thích đồ nhẹ”") +
        '<div class="pl-fade"><i></i></div>' + slide("weeks", "Time away|Thời gian vắng", 1, 12) + "</div></div>" + SAY;
    },
    paint: function (r, s) {
      var left = s.pref ? Math.max(0, 1 - (s.weeks - 1) / 10) : 0, likes = left > 0.35;
      out(r, "weeks", t(s.weeks + (s.weeks === 1 ? " week" : " weeks") + "|" + s.weeks + " tuần"));
      r.querySelector(".pl-fade i").style.width = left * 100 + "%";
      r.querySelector('[data-flip="pref"]').classList.toggle("faint", s.pref && !likes);
      var says = s.sum && s.fact ? "Welcome back! Still looking for a tent for the four of you?|Chào bạn quay lại! Bạn vẫn đang tìm lều cho nhà bốn người ạ?"
        : s.sum ? "Welcome back! Still looking for a tent?|Chào bạn quay lại! Bạn vẫn đang tìm lều ạ?"
          : s.fact ? "Hello! Are you shopping for the four of you?|Chào bạn! Bạn mua đồ cho nhà bốn người ạ?" : "Hello! How can I help you?|Chào bạn! Mình giúp gì được cho bạn?";
      put(r, ".pl-screen", '<p class="pl-bub">' + t("Hi, it’s me again.|Chào shop, lại là mình đây.") + '</p><p class="pl-bub them">' + t(says) + (likes ? " " + t("I’ll start with the light ones.|Mình giới thiệu đồ nhẹ trước nhé.") : "") + "</p>" +
        (!s.sum && !s.fact ? '<p class="pl-bub">' + t("I told you last time…|Lần trước mình nói rồi mà…") + "</p>" : ""));
      put(r, ".pl-say", t(s.pref && !likes ? "The preference has faded because nobody confirmed it. That is on purpose: tastes change.|Sở thích đã mờ đi vì không được nhắc lại. Đó là chủ ý: gu của khách có thể đổi."
        : !s.sum && !s.fact && !s.pref ? "Nothing is remembered, so Lan starts from zero.|Không nhớ gì cả, Lan phải kể lại từ đầu."
          : "Each piece of memory adds one thing to the greeting. Lan does not have to repeat it.|Mỗi mẩu trí nhớ thêm một ý vào lời chào. Lan không phải nhắc lại."));
    },
  };

  /* ---- Cost: put a bill together. Prices are the list prices on the same page ---- */
  PARTS.bill = {
    title: "Put your own bill together|Tự ghép hóa đơn của bạn",
    hint: "US list prices of December 2026 for one Salesforce org, before any discount.|Giá list tại Mỹ, tháng 12/2026, cho một org Salesforce, chưa tính giảm giá.",
    state: { edition: 0, mi: false, acts: 5000, mb: 50 },
    sum: {
      say: "Two things decide the bill: whether you buy Marketing Intelligence, and how much the agents do.|Hai thứ quyết định hóa đơn: có mua Marketing Intelligence không, và agent làm nhiều hay ít.",
      cases: [
        ["A small start|Bắt đầu nhỏ", "Growth and 5,000 actions: $2,000 a month.|Growth và 5.000 hành động: $2.000 mỗi tháng.", { edition: 0, mi: false, acts: 5000 }],
        ["Busy agents|Agent làm nhiều", "Growth and 50,000 actions: $6,500. Most of it is use.|Growth và 50.000 hành động: $6.500. Phần lớn là tiền sử dụng.", { edition: 0, mi: false, acts: 50000 }],
        ["With ad reports|Thêm báo cáo quảng cáo", "Growth, 5,000 actions and Marketing Intelligence: $12,000.|Growth, 5.000 hành động và Marketing Intelligence: $12.000.", { edition: 0, mi: true, acts: 5000 }],
      ],
    },
    html: function () {
      return '<div class="pl-two wide"><div class="pl-stack">' + pick("edition", "Marketing Cloud Next", ["Growth", "Advanced"]) + flip("mi", "Marketing Intelligence", "Reports that also cover ads|Báo cáo có cả quảng cáo") +
        slide("acts", "Agent actions a month|Số hành động của agent mỗi tháng", 0, 50000, 1000) + slide("mb", "Documents read|Tài liệu cần đọc", 0, 500, 10) + '</div><div><p class="pl-big"></p><div class="pl-stackbar"><i></i><i></i><i></i></div><dl class="pl-lines"></dl></div></div>' + SAY;
    },
    paint: function (r, s) {
      var parts = [s.edition ? 3250 : 1500, s.mi ? 10000 : 0, s.acts * 0.1], sum = parts[0] + parts[1] + parts[2];
      out(r, "acts", num(s.acts));
      out(r, "mb", num(s.mb) + " MB");
      put(r, ".pl-big", "<b>$" + num(sum) + "</b> " + t("a month|mỗi tháng"));
      each(r, ".pl-stackbar i", function (e, i) { e.style.width = parts[i] / 18250 * 100 + "%"; }); // 18,250 is the most this bill can reach
      put(r, ".pl-lines", [["Marketing Cloud Next " + (s.edition ? "Advanced" : "Growth"), "$" + num(parts[0])], ["Marketing Intelligence", "$" + num(parts[1])], [t("Agent actions, 20 credits each|Hành động của agent, 20 credit mỗi lần"), "$" + num(parts[2])]].map(function (l, i) {
        return '<div><dt><i class="k' + i + '"></i>' + l[0] + "</dt><dd>" + l[1] + "</dd></div>";
      }).join("") + "<div><dt>" + t("Reading the documents once, not in the sum|Đọc tài liệu một lượt, chưa cộng vào tổng") + "</dt><dd>" + num(s.mb * 600) + " credit" + (vi() ? "" : "s") + "</dd></div>");
      put(r, ".pl-say", t(s.mi && parts[2] < 10000 ? "Marketing Intelligence is by far the biggest line. It pays off mainly with a lot of ad spending.|Marketing Intelligence chiếm phần lớn nhất. Gói này chủ yếu đáng tiền khi bạn chi nhiều cho quảng cáo."
        : parts[2] > parts[0] ? "The agents now cost more than the package itself. Watch how many actions they take.|Tiền cho agent giờ đã hơn cả tiền gói. Hãy để ý số hành động của agent."
          : "The package is a fixed price. The rest grows with use, so start small and look at the credits.|Gói có giá cố định. Phần còn lại tăng theo mức dùng, nên hãy bắt đầu nhỏ và theo dõi credit."));
    },
  };

  P.start(PARTS);
})();
