// A sample shop that sends real events to the reader's own Data 360 org.
// The reader pastes the script address of their website connection; it is kept in this browser only.
// The sitemap (what to send on which page) is here, so nothing has to be uploaded to the connection but the schema.
// Pages: ./ (home), ?p=LAB-TENT (product), ?cart, ?join. Each is a full page load, as on a plain website.
// Every shown text is "English|Vietnamese".
(function () {
  "use strict";

  // Same ids and prices as learn/labs/lab_products.csv (scripts/check_labs.mjs compares them).
  var PRODUCTS = [
    ["LAB-TENT", "Two-person tent|Lều hai người", 189], ["LAB-LAMP", "Camping lamp|Đèn cắm trại", 24],
    ["LAB-PACK", "40 L backpack|Ba lô 40 L", 95], ["LAB-STOVE", "Gas stove|Bếp ga", 45],
    ["LAB-MAT", "Sleeping mat|Đệm ngủ", 38], ["LAB-CHAIR", "Folding chair|Ghế xếp", 52],
    ["LAB-HAMMOCK", "Light hammock|Võng nhẹ", 40], ["LAB-SOCK", "Wool socks|Tất len", 8],
    ["LAB-MUG", "Steel mug|Cốc thép", 10], ["LAB-KAYAK", "Inflatable kayak|Kayak bơm hơi", 620],
  ];
  // Sold only in the full-flow lab (learn/labs/lab_flow_products.csv). ?flow puts them on the home page.
  var EXTRA = [
    ["LAB-FAMILY", "Family tent for 4|Lều gia đình 4 người", 349], ["LAB-DOME", "Pop-up tent for 4|Lều tự bung 4 người", 259],
    ["LAB-TUNNEL", "Tunnel tent for 6|Lều ống 6 người", 429],
  ];
  var LANG_KEY = "mcquiz_study_lang_v1"; // shared with the study pages
  var KEY = "passforce_shop_v1";
  var CURRENCY = "USD";

  function read(store, key, other) { try { return JSON.parse(store.getItem(key)) || other; } catch (e) { return other; } }
  function write(store, key, value) { try { store.setItem(key, JSON.stringify(value)); } catch (e) { /* private mode */ } }
  var lang = "en";
  try { if (localStorage.getItem(LANG_KEY) === "vi") lang = "vi"; } catch (e) { /* ignore */ }
  var conf = read(localStorage, KEY, {}); // script, recs, hello, consent ("in" | "out"), cart {id: n}
  conf.cart = conf.cart || {};
  var log = read(sessionStorage, KEY + "_log", []); // newest first: { at, name, data, sent }
  function save() { write(localStorage, KEY, conf); }

  function t(s) { var p = s.split("|"); return lang === "vi" && p.length > 1 ? p[1] : p[0]; }
  function esc(s) { return String(s).replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;").replace(/"/g, "&quot;"); }
  function $(s) { return document.querySelector(s); }
  function find(id) { return PRODUCTS.concat(EXTRA).filter(function (p) { return p[0] === id; })[0]; }
  function money(n) { return "$" + n; }

  var query = new URLSearchParams(location.search);
  if (query.has("flow") && !conf.flow) { conf.flow = true; save(); }
  var product = find(query.get("p"));
  var page = product ? "product" : query.has("cart") ? "cart" : query.has("join") ? "join" : "home";
  var said = "";       // confirmation shown on the page
  var sdk = null;      // SalesforceInteractions once it is ready
  var sdkState = conf.script ? "loading" : "none"; // none, loading, ready, error
  var requests = 0;    // calls from this page to Salesforce, the script itself not counted
  var recs = null, hello = "", recsState = ""; // what Personalization answered

  // ---------- Events ----------

  function viewEvent(p) {
    var x = { interaction: { name: "View Catalog Object", catalogObject: { type: "Product", id: p[0], attributes: { name: t(p[1].split("|")[0]), price: p[2] } } } };
    // Opened from a recommendation: say which one, so that Salesforce can count it.
    var from = read(sessionStorage, KEY + "_from", null);
    if (from && from.product === p[0]) x.interaction.personalization = { id: from.id, contentId: from.contentId };
    return x;
  }
  function line(id, n) { return { catalogObjectType: "Product", catalogObjectId: id, quantity: n, price: find(id)[2], currency: CURRENCY }; }

  function record(event) {
    var x = event.interaction || {}, u = event.user && event.user.attributes || {};
    var plain = {};
    ["interaction", "user", "consents"].forEach(function (k) { if (event[k]) plain[k] = event[k]; });
    log.unshift({ at: new Date().toTimeString().slice(0, 8), name: String(x.name || u.eventType || (event.consents ? "consent" : "event")), data: JSON.stringify(plain, null, 2), sent: !!sdk && conf.consent === "in" });
    log = log.slice(0, 30);
    write(sessionStorage, KEY + "_log", log);
    drawPanel();
  }
  function send(event) {
    if (sdk && conf.consent === "in") sdk.sendEvent(event); // record() is called by onActionEvent
    else record(event);
  }

  // ---------- The Salesforce SDK ----------

  // Accepts the address or the whole <script> tag. Only Salesforce's own CDN: this runs code on the page.
  function scriptFrom(text) {
    var m = String(text).match(/https:\/\/[^\s"'<>]+/);
    if (!m) return null;
    try {
      var u = new URL(m[0]);
      return /^cdn\.([a-z0-9-]+\.)*salesforce\.com$/.test(u.hostname) && !u.port && !u.username && /\.js$/.test(u.pathname) ? u.origin + u.pathname : null;
    } catch (e) { return null; }
  }
  function consentOf(way) {
    return { provider: "Lab Camp", purpose: sdk.ConsentPurpose.Tracking, status: way === "in" ? sdk.ConsentStatus.OptIn : sdk.ConsentStatus.OptOut };
  }
  function fail() { sdk = null; sdkState = "error"; drawPanel(); }

  function connect() {
    var url = scriptFrom(conf.script || "");
    if (!url) { sdkState = conf.script ? "error" : "none"; return; }
    var s = document.createElement("script");
    s.src = url;
    s.onerror = fail;
    s.onload = function () {
      if (!window.SalesforceInteractions) return fail();
      sdk = window.SalesforceInteractions;
      try {
        sdk.setLoggingLevel("debug"); // F12 → Console shows what the SDK does
        // vercel.app is shared by many sites, so the cookie must belong to this host.
        sdk.init({ cookieDomain: location.hostname, consents: conf.consent ? [consentOf(conf.consent)] : [], personalization: { dataspace: "default" } }).then(function () {
          sdk.initSitemap({
            global: { locale: lang === "vi" ? "vi_VN" : "en_US", onActionEvent: function (e) { record(e); return e; } },
            pageTypeDefault: { name: "default" },
            pageTypes: [
              { name: "home", isMatch: function () { return page === "home"; } },
              { name: "product", isMatch: function () { return page === "product"; }, interaction: product && viewEvent(product).interaction },
              { name: "cart", isMatch: function () { return page === "cart"; } },
              { name: "join", isMatch: function () { return page === "join"; } },
            ],
          });
          sdkState = "ready";
          drawPanel();
          personalize();
        }).catch(fail);
      } catch (e) { fail(); }
    };
    document.head.appendChild(s);
  }

  // Counts calls to Salesforce. The browser does not tell whether Salesforce accepted them.
  if (window.PerformanceObserver) {
    try {
      new PerformanceObserver(function (list) {
        list.getEntries().forEach(function (e) {
          var u = new URL(e.name, location.href);
          if (/(^|\.)salesforce\.com$/.test(u.hostname) && !/^cdn\./.test(u.hostname)) requests++;
        });
        drawPanel();
      }).observe({ type: "resource", buffered: true });
    } catch (e) { /* old browser: the counter stays at 0 */ }
  }

  function ask(point) {
    return sdk.Personalization.fetch([point]).then(function (r) { return r && r.personalizations && r.personalizations[0] || null; });
  }
  function headerOf(p) {
    var a = p.attributes || {}, k = Object.keys(a).filter(function (x) { return /header/i.test(x) && typeof a[x] === "string"; })[0];
    return k ? a[k] : "";
  }
  function personalize() {
    if (page !== "home" || conf.consent !== "in") return;
    if (!sdk.Personalization || !sdk.Personalization.fetch) { recsState = "none"; return drawPanel(); }
    recsState = "loading";
    drawPanel();
    ask(conf.recs || "Lab_Homepage_Recs").then(function (p) {
      var items = (p && p.data || []).map(function (x) {
        var id = (JSON.stringify(x).match(/LAB-[A-Z]+/) || [])[0];
        return find(id) && { product: id, id: p.personalizationId, contentId: x.personalizationContentId || p.personalizationId };
      }).filter(Boolean);
      recsState = items.length ? "live" : p ? "empty" : "nothing";
      if (items.length) recs = { header: headerOf(p), items: items };
      drawPage(); drawPanel();
    }).catch(function () { recsState = "error"; drawPanel(); });
    ask(conf.hello || "Lab_Welcome").then(function (p) {
      if (p) { hello = headerOf(p); drawPage(); }
    }).catch(function () { /* the greeting is optional: lab 12 */ });
  }

  // ---------- Drawing ----------

  function card(p, i) {
    return '<a class="card" href="?p=' + p[0] + '"' + (i == null ? "" : ' data-rec="' + i + '"') + '><img src="img/' + p[0] + '.svg" alt="" width="480" height="480"><b>' + t(p[1]) + "</b>" + (i == null ? "" : '<span class="sku">' + p[0] + "</span><br>") + '<span class="price">' + money(p[2]) + "</span></a>";
  }
  function drawTop() {
    var n = Object.keys(conf.cart).reduce(function (a, k) { return a + conf.cart[k]; }, 0);
    $("#top").innerHTML = '<a class="name" href="./">Lab Camp</a><a href="?cart">' + t("Cart|Giỏ hàng") + " (" + n + ')</a><a href="?join">' + t("Join|Đăng ký") + '</a><button id="open" type="button">Salesforce</button><button id="lang" type="button" aria-label="' + t("Switch to Vietnamese|Chuyển sang tiếng Anh") + '">' + (lang === "vi" ? "EN" : "VI") + "</button>";
  }
  var DRAW = {
    home: function () {
      var top = recs ? recs.items.map(function (x, i) { return card(find(x.product), i); }) : PRODUCTS.slice(-3).map(function (p) { return card(p); });
      return '<section class="hero"><h1>' + (hello ? esc(hello) : t("Ready to camp?|Sẵn sàng đi cắm trại?")) + "</h1><p>" + t("A practice shop: nothing is sold here. What you do is sent to your own Salesforce org.|Shop để thực hành, không bán gì thật. Mọi thứ bạn làm ở đây được gửi về org Salesforce của bạn.") + "</p></section>" +
        '<div class="head"><h2>' + (recs && recs.header ? esc(recs.header) : t("Picked for you|Gợi ý cho bạn")) + '</h2><span class="from' + (recs ? " live" : "") + '">' + (recs ? t("Chosen by Salesforce|Do Salesforce chọn") : t("Default content of the shop|Nội dung mặc định của shop")) + '</span></div><div class="grid">' + top.join("") + "</div>" +
        '<div class="head"><h2>' + t("All products|Tất cả sản phẩm") + '</h2></div><div class="grid">' + (conf.flow ? EXTRA.concat(PRODUCTS) : PRODUCTS).map(function (p) { return card(p); }).join("") + "</div>";
    },
    product: function () {
      return '<div class="product"><img src="img/' + product[0] + '.svg" alt="" width="480" height="480"><div><p class="sku">' + product[0] + "</p><h1>" + t(product[1]) + '</h1><p class="price">' + money(product[2]) + '</p><button class="main" type="button" data-do="add">' + t("Add to cart|Thêm vào giỏ") + '</button><p class="said" role="status">' + t(said) + "</p></div></div>";
    },
    cart: function () {
      var ids = Object.keys(conf.cart).filter(find);
      if (!ids.length) return "<h1>" + t("Cart|Giỏ hàng") + '</h1><p class="said" role="status">' + t(said) + '</p><p style="margin:16px 0">' + (said ? "" : t("The cart is empty.|Giỏ đang trống.")) + '</p><a class="button" href="./">' + t("See products|Xem sản phẩm") + "</a>";
      return "<h1>" + t("Cart|Giỏ hàng") + '</h1><div class="rows">' + ids.map(function (id) {
        return '<div class="row"><img src="img/' + id + '.svg" alt="" width="64" height="64"><div><b>' + t(find(id)[1]) + '</b><br><span class="price">' + conf.cart[id] + " × " + money(find(id)[2]) + '</span></div><button type="button" data-do="remove" data-id="' + id + '">' + t("Remove|Bỏ ra") + "</button></div>";
      }).join("") + '</div><p class="total"><span>' + t("Total|Tổng") + '</span><span class="price">' + money(total()) + '</span></p><button class="main" type="button" data-do="buy">' + t("Buy (nothing is charged)|Mua (không trừ tiền)") + "</button>";
    },
    join: function () {
      return "<h1>" + t("Join|Đăng ký") + '</h1><p class="note">' + t("Use a made-up person. This goes to your org as a known customer.|Dùng người tự đặt ra. Thông tin này về org của bạn như một khách đã biết tên.") + '</p><form id="join"><label>' + t("First name|Tên") + '<input name="first" value="Lan" required maxlength="40"></label><label>' + t("Last name|Họ") + '<input name="last" value="Lab" required maxlength="40"></label><label>Email<input name="email" type="email" value="lan.lab@example.com" required maxlength="80"></label><button class="main">' + t("Join|Đăng ký") + '</button></form><p class="said" role="status">' + t(said) + "</p>";
    },
  };
  function total() { return Object.keys(conf.cart).filter(find).reduce(function (a, id) { return a + conf.cart[id] * find(id)[2]; }, 0); }
  function drawPage() { drawTop(); $("main").innerHTML = DRAW[page](); }

  function device() { try { return sdk && conf.consent === "in" && sdk.getAnonymousId() || ""; } catch (e) { return ""; } }
  function drawPanel() {
    var S = { none: ["wait", "Not connected|Chưa kết nối"], loading: ["wait", "Loading…|Đang tải…"], ready: ["ok", "Running|Đang chạy"], error: ["bad", "Did not load. Check the address, turn off ad blockers for this page, then reload.|Không tải được. Kiểm tra lại link, tắt chặn quảng cáo cho trang này rồi tải lại."] }[sdkState];
    var C = conf.consent === "in" ? ["ok", "Accepted|Đã đồng ý"] : conf.consent === "out" ? ["bad", "Declined: nothing is sent|Đã từ chối: không gửi gì"] : ["wait", "Not answered: nothing is sent|Chưa trả lời: chưa gửi gì"];
    var R = { "": ["wait", "Only on the home page|Chỉ hỏi ở trang chủ"], none: ["bad", "This script has no Personalization module|Script này không có module Personalization"], loading: ["wait", "Asking…|Đang hỏi…"], live: ["ok", "Products received|Đã nhận sản phẩm"], empty: ["bad", "Answered, but with no products of this shop|Có trả lời nhưng không có sản phẩm nào của shop"], nothing: ["wait", "No decision yet (Personalization labs 8 to 10)|Chưa có decision (bài 8 đến 10 lab Personalization)"], error: ["bad", "The request failed. Check the point name (Personalization labs 8 to 10).|Yêu cầu bị lỗi. Kiểm tra tên point (bài 8 đến 10 lab Personalization)."] }[recsState];
    function row(name, x, raw) { return "<div><dt>" + t(name) + '</dt><dd class="' + x[0] + '">' + (raw ? esc(x[1]) : t(x[1])) + "</dd></div>"; }
    var id = device(), box = $("#panel");
    var opened = {}; // keep what the reader opened or is typing
    box.querySelectorAll("details[open]").forEach(function (d) { opened[d.dataset.key] = true; });
    if (box.contains(document.activeElement) && document.activeElement.tagName === "INPUT") return void (box.dataset.late = "1");
    box.innerHTML = "<h2>" + t("Connection to Salesforce|Kết nối Salesforce") + '</h2><dl class="state">' + row("SDK|SDK", S) + row("Consent|Đồng ý", C) +
      (sdkState === "ready" ? row("Calls|Lượt gọi", [requests ? "ok" : "wait", requests + " " + t("from this page to Salesforce|từ trang này tới Salesforce")], true) + (id ? row("Device ID|Device ID", ["", id], true) : "") + row("Suggestions|Gợi ý", R) : "") + "</dl>" +
      (conf.script ? '<div class="acts">' + (id ? '<button type="button" data-do="copy">' + t("Copy Device ID|Copy Device ID") + '</button><button type="button" data-do="visitor">' + t("Become a new visitor|Thành khách mới") + "</button>" : "") + '<button type="button" data-do="consent">' + t("Change consent|Đổi lựa chọn đồng ý") + '</button><button type="button" data-do="leave">' + t("Disconnect|Ngắt kết nối") + "</button></div>" : "") +
      '<details data-key="conf" class="conf"' + (!conf.script || sdkState === "error" || opened.conf ? " open" : "") + '><summary style="min-height:44px;margin-top:14px;font-weight:600;cursor:pointer">' + t("Settings|Cài đặt") + '</summary><form id="conf"><label>' + t("Script from your connection|Script lấy từ connection của bạn") + '<input name="script" autocomplete="off" autocapitalize="off" spellcheck="false" placeholder="https://cdn.c360a.salesforce.com/…" value="' + esc(conf.script || "") + '"></label><label>' + t("Point for products|Point trả về sản phẩm") + '<input name="recs" autocomplete="off" spellcheck="false" value="' + esc(conf.recs || "Lab_Homepage_Recs") + '"></label><label>' + t("Point for the greeting|Point trả về lời chào") + '<input name="hello" autocomplete="off" spellcheck="false" value="' + esc(conf.hello || "Lab_Welcome") + '"></label><p class="bad" role="alert"></p><button class="main">' + t("Save and connect|Lưu và kết nối") + '</button></form><p class="note">' + t("Data Cloud Setup → Websites &amp; Mobile Apps → your connection → bottom of the page. Kept in this browser only.|Data Cloud Setup → Websites &amp; Mobile Apps → mở connection → cuối trang. Chỉ lưu trong trình duyệt này.") + "</p></details>" +
      "<h3>" + t("Events, newest first|Sự kiện, mới nhất ở trên") + "</h3>" + (log.length ? '<ol class="log">' + log.map(function (x, i) {
        var key = x.at + x.name + (log.length - i);
        return '<li><details data-key="' + esc(key) + '"' + (opened[key] ? " open" : "") + '><summary><b>' + esc(x.name) + '</b><span class="' + (x.sent ? "ok" : "wait") + '">' + t(x.sent ? "To SDK|Vào SDK" : "Not sent|Chưa gửi") + "</span><time>" + esc(x.at) + '</time></summary><pre tabindex="0">' + esc(x.data) + "</pre></details></li>";
      }).join("") + "</ol>" : '<p class="note">' + t("Open a product to see the first event.|Mở một sản phẩm để thấy sự kiện đầu tiên.") + "</p>") +
      '<p class="note" style="margin-top:16px">' + t("“To SDK” means the SDK took the event. Whether it arrived is only visible in your org.|“Vào SDK” nghĩa là SDK đã nhận sự kiện. Đã tới nơi hay chưa thì phải xem trong org.") + (conf.flow ? ' <a href="../learn/full-flow.html#web">' + t("Back to the full-flow lab|Về lab full flow") : ' <a href="../learn/personalization-story.html#shop">' + t("Back to lab 15|Về bài lab 15")) + "</a></p>";
  }
  function drawConsent() {
    var box = $("#consent");
    box.hidden = !!conf.consent;
    box.innerHTML = "<p>" + t("May this shop send what you do here to the Salesforce org you connect?|Cho phép shop gửi những gì bạn làm ở đây về org Salesforce mà bạn kết nối?") + '</p><div class="acts"><button class="main" type="button" data-do="in">' + t("Accept|Đồng ý") + '</button><button type="button" data-do="out">' + t("Decline|Từ chối") + "</button></div>";
  }
  function draw() { document.documentElement.lang = lang; drawPage(); drawPanel(); drawConsent(); }

  // ---------- Actions ----------

  var DO = {
    add: function () {
      conf.cart[product[0]] = (conf.cart[product[0]] || 0) + 1;
      save();
      send({ interaction: { name: "Add To Cart", lineItem: line(product[0], 1) } });
      said = "Added to the cart.|Đã thêm vào giỏ.";
      drawPage();
    },
    remove: function (b) {
      var id = b.dataset.id, n = conf.cart[id];
      delete conf.cart[id];
      save();
      send({ interaction: { name: "Remove From Cart", lineItem: line(id, n) } });
      drawPage();
    },
    buy: function () {
      var ids = Object.keys(conf.cart).filter(find), id = "LAB-" + Date.now();
      send({ interaction: { name: "Purchase", order: { id: id, totalValue: total(), currency: CURRENCY, lineItems: ids.map(function (k) { return line(k, conf.cart[k]); }) } } });
      said = "Order " + id + " placed.|Đã đặt đơn " + id + ".";
      conf.cart = {};
      save();
      drawPage();
    },
    "in": function () { answer("in"); },
    out: function () { answer("out"); },
    consent: function () { $("#consent").hidden = false; $("#consent button").focus(); },
    leave: function () { delete conf.script; save(); location.reload(); },
    visitor: function () {
      sdk.resetAnonymousId();
      try { sessionStorage.removeItem(KEY + "_log"); sessionStorage.removeItem(KEY + "_from"); } catch (e) { /* ignore */ }
      location.href = "./";
    },
    copy: function (b) {
      var id = device();
      if (!navigator.clipboard) return;
      navigator.clipboard.writeText(id).then(function () { b.textContent = t("Copied|Đã copy"); }, function () { /* the id is on the page */ });
    },
  };
  function answer(way) {
    conf.consent = way;
    save();
    if (sdk) sdk.updateConsents(consentOf(way));
    drawConsent();
    drawPanel();
    // The page's own event was held back until now. A fresh load sends it, as for a visitor who agreed before.
    if (way === "in" && sdk) setTimeout(function () { location.reload(); }, 600);
  }

  document.addEventListener("click", function (e) {
    var rec = e.target.closest("[data-rec]"), card = e.target.closest(".card"), b = e.target.closest("button");
    if (card) write(sessionStorage, KEY + "_from", rec ? recs.items[rec.dataset.rec] : null);
    if (!b) return;
    if (b.id === "lang") {
      lang = lang === "vi" ? "en" : "vi";
      try { localStorage.setItem(LANG_KEY, lang); } catch (x) { /* ignore */ }
      draw();
    } else if (b.id === "open") $("#panel").scrollIntoView({ behavior: "smooth" });
    else if (DO[b.dataset.do]) DO[b.dataset.do](b);
  });
  document.addEventListener("focusout", function () {
    setTimeout(function () { if ($("#panel").dataset.late && !$("#panel").contains(document.activeElement)) { delete $("#panel").dataset.late; drawPanel(); } }, 0);
  });
  document.addEventListener("submit", function (e) {
    e.preventDefault();
    var f = e.target.elements;
    if (e.target.id === "conf") {
      var url = scriptFrom(f.script.value);
      if (!url) return void ($("#conf .bad").textContent = t("This is not a Salesforce script. It starts with https://cdn. and ends with .js|Đây không phải script của Salesforce. Link đúng bắt đầu bằng https://cdn. và kết thúc bằng .js"));
      conf.script = url;
      conf.recs = f.recs.value.trim();
      conf.hello = f.hello.value.trim();
      save();
      location.reload();
    } else if (e.target.id === "join") {
      send({ user: { attributes: { eventType: "contactPointEmail", email: f.email.value.trim() } } });
      send({ user: { attributes: { eventType: "identity", firstName: f.first.value.trim(), lastName: f.last.value.trim(), isAnonymous: 0 } } });
      said = "Sent. This visitor now has a name.|Đã gửi. Khách này giờ đã có tên.";
      drawPage();
    }
  });

  draw();
  connect();
  if (sdkState !== "loading" && product) record(viewEvent(product)); // not connected: show what would be sent
})();
