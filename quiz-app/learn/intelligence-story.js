// The Intelligence lab: fourteen exercises in the reader's own org. Drawn and judged by lab.js.
// Labs 2 to 11 do by hand, in Data 360, what Marketing Intelligence does. Labs 12 to 14 need the product itself.
// Steps come from the pages named under each lab (read on 30 December 2026) and were not run in an org.
// Expected numbers come from learn/labs/*.csv: scripts/check_labs.mjs runs the SQL on those files and compares.
(function () {
  "use strict";

  var HELP = "https://help.salesforce.com/s/articleView?type=5&id=";
  var MI = "https://trailhead.salesforce.com/content/learn/modules/ai-powered-analytics-with-marketing-intelligence/";
  var UPLOAD = ["Help: Ingest Data by Uploading a File", HELP + "data.c360_a_upload_a_csv_file.htm"];
  var QUERY = ["Trailhead: Data 360 SQL", "https://trailhead.salesforce.com/content/learn/modules/data-exploration-with-data-360-sql-queries/write-simple-data-360-sql-queries"];
  var SQL = ["Data 360 SQL reference", "https://developer.salesforce.com/docs/data/data-cloud-query-guide/references/dc-sql-reference/select.html"];
  var PERMS = ["Help: MI roles and permissions", HELP + "mktg.mc_mi_permissions.htm"];
  var ENRICH = ["Trailhead: Enrich Your Marketing Data", MI + "enrich-your-marketing-data"];
  var MODELS = ["Help: Attribution models", HELP + "mktg.mc_mi_mta_models.htm"];

  var TOUCH = "WITH touches AS (\n  SELECT t.order_id__c, t.channel__c, o.revenue__c,\n    ROW_NUMBER() OVER (PARTITION BY t.order_id__c ORDER BY t.touch_time__c ASC) AS from_start,\n    ROW_NUMBER() OVER (PARTITION BY t.order_id__c ORDER BY t.touch_time__c DESC) AS from_end,\n    COUNT(*) OVER (PARTITION BY t.order_id__c) AS touch_count\n  FROM lab_touches__dll t\n  JOIN lab_orders__dll o ON o.order_id__c = t.order_id__c\n)\n";
  var FIRST = { Facebook: [3400], Google: [2400], TikTok: [2200] };
  var LAST = { Email: [4700], Google: [3300] };
  var LINEAR = { Google: [3200], Email: [1800], Facebook: [1700], TikTok: [1300] };

  window.Lab.start({
    key: "intelligence",
    title: "Intelligence lab: find out which ads bring money|Lab Intelligence: tìm xem quảng cáo nào ra tiền",
    intro: "Fourteen exercises in a real Salesforce org. You load ad results, clean the channel names, work out who deserves credit for each sale, and decide where the budget goes. Each lab gives you the input, the output to expect, and a check.|Mười bốn bài làm trên org Salesforce thật. Bạn nạp kết quả quảng cáo, làm sạch tên kênh, tính xem kênh nào có công với từng đơn hàng, rồi quyết định dồn ngân sách vào đâu. Mỗi bài có input, output cần thấy và ô kiểm tra.",
    notes: [
      "<b>Marketing Intelligence is a paid add-on.</b> We found no source that says a free org includes it. So labs 2 to 11 do the same work by hand in Data 360, which a free Developer Edition has. Labs 12 to 14 are only for orgs with the add-on.|<b>Marketing Intelligence là gói trả phí.</b> Chúng tôi chưa thấy nguồn nào ghi org miễn phí có sẵn. Vì vậy bài 2 đến 11 làm đúng việc đó bằng tay trong Data 360, thứ mà Developer Edition miễn phí có. Bài 12 đến 14 chỉ dành cho org có gói này.",
      "This page cannot see your org. It only compares what you type or paste with the expected output.|Trang này không nhìn thấy org của bạn. Nó chỉ so thứ bạn nhập hoặc dán vào với output cần có.",
      "The steps come from Salesforce documentation read on 30 December 2026. Nobody has run them in an org for this page yet, so a button may have another name. The expected numbers were calculated from the sample files.|Các bước lấy từ tài liệu Salesforce, đọc ngày 30/12/2026. Chưa ai chạy thử trên org cho trang này, nên có thể có nút khác tên. Các con số cần có được tính từ chính file mẫu.",
      "Work on a computer. Answers and progress stay in this browser only.|Nên làm trên máy tính. Câu trả lời và tiến độ chỉ lưu trong trình duyệt này.",
    ],
    map: "intelligence.html",
    where: {
      any: "Setup check|Kiểm tra org",
      data: "Works in any org with Data 360|Làm được trên mọi org có Data 360",
      mi: "Only with the Marketing Intelligence add-on|Chỉ khi org có gói Marketing Intelligence",
    },
    labs: [
      {
        id: "ready", where: "any", name: "Is your org ready?|Org của bạn sẵn sàng chưa?",
        goal: "Find out which labs your org can run.|Xem org của bạn làm được những bài nào.",
        need: "A Salesforce org where you are System Administrator. Not your company’s live org.|Một org Salesforce mà bạn là System Administrator. Không dùng org đang chạy thật của công ty.",
        steps: [
          "Click the gear → <b>Data Cloud Setup</b>. If you see <b>Get Started</b>, click it and wait: it can take up to an hour.|Bấm bánh răng → <b>Data Cloud Setup</b>. Nếu thấy nút <b>Get Started</b> thì bấm rồi chờ: có thể mất tới một giờ.",
          "Gear → <b>Setup</b> → Quick Find: <b>Users</b> → your name → <b>Permission Set Assignments</b>. Add <b>Data Cloud Architect</b> if it is missing.|Bánh răng → <b>Setup</b> → Quick Find: <b>Users</b> → tên bạn → <b>Permission Set Assignments</b>. Thiếu <b>Data Cloud Architect</b> thì thêm vào.",
          "Still in Setup, type <code>Marketing Intelligence</code> in Quick Find. Note whether a page with that name appears.|Vẫn trong Setup, gõ <code>Marketing Intelligence</code> vào Quick Find. Ghi lại có trang tên đó không.",
          "Open the App Launcher → <b>Data Cloud</b> and look for <b>Data Streams</b> and <b>Query Editor</b>.|Mở App Launcher → <b>Data Cloud</b>, tìm <b>Data Streams</b> và <b>Query Editor</b>.",
        ],
        out: "You can open Data Streams and Query Editor in the Data Cloud app. That is enough for labs 2 to 11.|Mở được Data Streams và Query Editor trong app Data Cloud. Vậy là đủ cho bài 2 đến 11.",
        checks: [
          { kind: "pick", q: "Which org is this?|Đây là org nào?", opts: [["Developer Edition or Trailhead playground|Developer Edition hoặc playground Trailhead", true], ["Sandbox or partner demo org|Sandbox hoặc org demo của partner", true], ["My company’s live org|Org đang chạy thật của công ty", false]] },
          { kind: "pick", q: "Do Data Streams and Query Editor open?|Mở được Data Streams và Query Editor không?", opts: [["Yes, both|Có, cả hai", true], ["No|Không", false]] },
          { kind: "pick", q: "Does Setup have a Marketing Intelligence page?|Trong Setup có trang Marketing Intelligence không?", opts: [["Yes|Có", true], ["No|Không", true]] },
        ],
        route: function (v) {
          if (v[0] === 2) return { ok: false, text: "Stop here. These labs create data and objects. Use a Developer Edition or a playground instead.|Dừng ở đây. Các bài này tạo dữ liệu và object. Hãy dùng Developer Edition hoặc playground." };
          if (v[1] !== 0) return { ok: false, text: "Data 360 is not usable yet. Click Get Started in Data Cloud Setup and check the permission set. If there is no Data Cloud Setup at all, the org is too old: Salesforce does not add licences to existing developer orgs. Sign up for a new one at developer.salesforce.com/signup.|Data 360 chưa dùng được. Bấm Get Started trong Data Cloud Setup và kiểm tra permission set. Nếu không có cả mục Data Cloud Setup thì org đã quá cũ: Salesforce không thêm license vào org dev cũ. Đăng ký org mới tại developer.salesforce.com/signup." };
          if (v[2] !== 0) return { ok: true, text: "Do labs 2 to 11 in this order. Skip 12 to 14: this org has no Marketing Intelligence, and it cannot be switched on without the licence.|Làm bài 2 đến 11 theo thứ tự. Bỏ qua bài 12 đến 14: org này không có Marketing Intelligence, và không có license thì không bật được." };
          return { ok: true, text: "Every lab may work here. Do 2 to 11 first: the last three use the same files and numbers, so you will know what the product should show.|Org này có thể làm được mọi bài. Làm 2 đến 11 trước: ba bài cuối dùng lại đúng file và con số đó, nên bạn sẽ biết sản phẩm phải hiện ra gì." };
        },
        fixes: [["You have an agent, but no Data Cloud Setup|Đã có agent nhưng không thấy Data Cloud Setup", "Check that you are System Administrator. If you are, make a new org.|Kiểm tra bạn có phải System Administrator. Nếu đúng rồi thì tạo org mới."]],
        src: [PERMS, ["Help: New features in developer orgs", "https://help.salesforce.com/s/articleView?id=000382500&type=1"], ["Help: Developer Edition limits", HELP + "data.c360_a_limits_and_guidelines_dev_ed.htm"]],
      },
      {
        id: "ads", where: "data", name: "Load the ad results|Nạp kết quả quảng cáo",
        goal: "Bring three weeks of results from four channels into one place.|Đưa kết quả ba tuần của bốn kênh về một chỗ.",
        need: "Lab 1 passed.|Bài 1 đạt.",
        files: ["lab_ads.csv"],
        steps: [
          "Download the file below.|Tải file bên dưới.",
          "Data Cloud → <b>Data Streams</b> (it may sit under Connect &amp; Unify) → <b>New</b> → <b>File Upload</b> → <b>Next</b>. Choose the file.|Data Cloud → <b>Data Streams</b> (có thể nằm trong Connect &amp; Unify) → <b>New</b> → <b>File Upload</b> → <b>Next</b>. Chọn file.",
          "Object name and API name: <code>lab_ads</code>. Category: <b>Other</b>. Primary key: <code>row_id</code>.|Tên object và API name: <code>lab_ads</code>. Category: <b>Other</b>. Primary key: <code>row_id</code>.",
          "Open <b>Supported Fields</b>: impressions, clicks and cost must be Number. Then <b>Next</b> → <b>Deploy</b>.|Mở <b>Supported Fields</b>: impressions, clicks, cost phải là Number. Rồi <b>Next</b> → <b>Deploy</b>.",
          "Open <b>Query Editor</b> (under Explore &amp; Optimize, or More) → <b>New</b>. Name the workspace <code>Lab</code>, data space Default, save. Paste the SQL and click <b>Run Query</b>.|Mở <b>Query Editor</b> (trong Explore &amp; Optimize, hoặc More) → <b>New</b>. Đặt tên workspace <code>Lab</code>, data space Default, lưu. Dán SQL rồi bấm <b>Run Query</b>.",
        ],
        input: [["SQL|SQL", "SELECT COUNT(*) AS row_count, SUM(clicks__c) AS clicks, SUM(cost__c) AS cost\nFROM lab_ads__dll", "If the query says the object does not exist, pick it in the list on the left and use the name shown there.|Nếu báo không có object, chọn nó trong danh sách bên trái và dùng đúng tên hiện ở đó."]],
        out: "One row with three numbers.|Một dòng gồm ba con số.",
        outTable: [["row_count", "clicks", "cost"], [24, 6600, 3200]],
        checks: [
          { kind: "num", q: "row_count|row_count", want: 24, traps: [[0, "The file has not arrived yet. Wait until the data stream shows 24 records, then run again.|Dữ liệu chưa vào. Chờ data stream hiện 24 record rồi chạy lại."], [8, "Only 8 rows: the primary key is probably campaign_id. It must be row_id, or later rows replace earlier ones.|Chỉ còn 8 dòng: có lẽ primary key đang là campaign_id. Phải là row_id, nếu không dòng sau đè dòng trước."]] },
          { kind: "num", q: "clicks|clicks", want: 6600 },
          { kind: "num", q: "cost|cost", want: 3200, traps: [[6400, "Doubled: the file was loaded twice.|Gấp đôi: file bị nạp hai lần."]] },
        ],
        fixes: [["SUM gives a type error|SUM báo lỗi kiểu dữ liệu", "A number column came in as Text. Create the stream again and set the type under Supported Fields.|Có cột số đang là Text. Tạo lại stream và đặt kiểu trong Supported Fields."]],
        src: [UPLOAD, QUERY],
      },
      {
        id: "mess", where: "data", name: "See the mess|Nhìn ra chỗ lộn xộn",
        goal: "Every platform writes channel names its own way. Look at what that does to a report.|Mỗi nền tảng ghi tên kênh một kiểu. Xem điều đó làm hỏng báo cáo thế nào.",
        need: "Lab 2 passed.|Bài 2 đạt.",
        steps: ["Run the SQL.|Chạy SQL.", "Count the rows. Then find every spelling of Facebook and look at its cost.|Đếm số dòng. Rồi tìm mọi cách viết của Facebook và xem chi phí."],
        input: [["SQL|SQL", "SELECT channel__c, SUM(cost__c) AS cost\nFROM lab_ads__dll\nGROUP BY channel__c\nORDER BY cost DESC"]],
        out: "Four channels appear as eight rows. No row shows what Facebook really cost.|Bốn kênh hiện thành tám dòng. Không dòng nào cho biết Facebook thật sự tốn bao nhiêu.",
        checks: [
          { kind: "num", q: "How many rows?|Có bao nhiêu dòng?", want: 8, traps: [[4, "That is the number of real channels. Count the rows of the result.|Đó là số kênh thật. Hãy đếm số dòng của kết quả."], [24, "GROUP BY is missing.|Thiếu GROUP BY."]] },
          { kind: "num", q: "How many of them mean Facebook?|Trong đó mấy dòng là Facebook?", want: 3, traps: [[2, "One more: FB.|Còn một dòng nữa: FB."]] },
          { kind: "num", q: "Add them up: what did Facebook cost?|Cộng lại: Facebook tốn bao nhiêu?", want: 1000, traps: [[420, "That is one spelling only. Add all three.|Đó mới là một cách viết. Cộng cả ba."], [680, "FB is missing.|Thiếu dòng FB."]] },
        ],
        fixes: [["You see 4 rows|Bạn thấy 4 dòng", "Check that you group by channel__c of lab_ads, not by another field.|Kiểm tra đang GROUP BY channel__c của lab_ads, không phải field khác."]],
        src: [QUERY, ENRICH],
      },
      {
        id: "clean", where: "data", name: "Clean the channel names|Làm sạch tên kênh",
        goal: "Use a small table that says which spelling means which channel. Marketing Intelligence calls this data enrichment.|Dùng một bảng nhỏ ghi cách viết nào là kênh nào. Marketing Intelligence gọi việc này là data enrichment.",
        need: "Lab 3 passed.|Bài 3 đạt.",
        files: ["lab_channel_map.csv"],
        steps: [
          "Create a data stream with <b>File Upload</b> as in lab 2. API name: <code>lab_channel_map</code>. Category: <b>Other</b>. Primary key: <code>raw_channel</code>.|Tạo data stream bằng <b>File Upload</b> như bài 2. API name: <code>lab_channel_map</code>. Category: <b>Other</b>. Primary key: <code>raw_channel</code>.",
          "Run the SQL and paste the whole result into the check.|Chạy SQL rồi dán cả kết quả vào ô kiểm tra.",
        ],
        input: [["SQL|SQL", "SELECT m.clean_channel__c AS channel, SUM(a.impressions__c) AS impressions,\n  SUM(a.clicks__c) AS clicks, SUM(a.cost__c) AS cost\nFROM lab_ads__dll a\nJOIN lab_channel_map__dll m ON m.raw_channel__c = a.channel__c\nGROUP BY m.clean_channel__c\nORDER BY cost DESC"]],
        out: "Four rows. The costs add up to 3,200, the same as in lab 2, so nothing was lost.|Bốn dòng. Cộng chi phí ra 3.200, đúng bằng bài 2, nghĩa là không mất dòng nào.",
        outTable: [["channel", "impressions", "clicks", "cost"], ["TikTok", 260000, 2600, 1300], ["Facebook", 100000, 2000, 1000], ["Google", 20000, 1000, 800], ["Email", 5000, 1000, 100]],
        checks: [
          { kind: "table", q: "Paste the four rows|Dán bốn dòng kết quả", want: { TikTok: [260000, 2600, 1300], Facebook: [100000, 2000, 1000], Google: [20000, 1000, 800], Email: [5000, 1000, 100] } },
          { kind: "pick", q: "Tomorrow a file arrives with the channel “Face book”. What does this query do?|Ngày mai có file ghi kênh là “Face book”. Câu SQL này sẽ làm gì?", opts: [
            ["Count it as Facebook|Tính vào Facebook", false, "The names must be equal. Nothing guesses here.|Tên phải giống hệt. Ở đây không có gì tự đoán."],
            ["Drop those rows without a word|Lặng lẽ bỏ các dòng đó", true, "Right. That is why you compare the total cost each time.|Đúng. Vì vậy lần nào cũng phải so lại tổng chi phí."],
            ["Show an error|Báo lỗi", false, "A join does not complain about rows without a partner.|JOIN không báo gì khi có dòng không khớp."]] },
        ],
        fixes: [["A channel is too low|Có kênh bị thấp", "The map has fewer than 8 rows. Check that raw_channel is the primary key, not clean_channel.|Bảng map có ít hơn 8 dòng. Kiểm tra primary key là raw_channel, không phải clean_channel."]],
        src: [ENRICH, UPLOAD, SQL],
      },
      {
        id: "kpi", where: "data", name: "Click rate and cost per click|Tỷ lệ bấm và giá mỗi lượt bấm",
        goal: "CTR is clicks divided by impressions. CPC is cost divided by clicks. Calculate them from the sums, not as an average of daily rates.|CTR là lượt bấm chia lượt hiển thị. CPC là chi phí chia lượt bấm. Tính từ tổng, không lấy trung bình các tỷ lệ theo ngày.",
        need: "Lab 4 passed.|Bài 4 đạt.",
        steps: ["Run the SQL and paste the result.|Chạy SQL rồi dán kết quả."],
        input: [["SQL|SQL", "SELECT m.clean_channel__c AS channel,\n  ROUND(100.0 * SUM(a.clicks__c) / SUM(a.impressions__c), 2) AS ctr_percent,\n  ROUND(1.0 * SUM(a.cost__c) / SUM(a.clicks__c), 2) AS cpc\nFROM lab_ads__dll a\nJOIN lab_channel_map__dll m ON m.raw_channel__c = a.channel__c\nGROUP BY m.clean_channel__c\nORDER BY cpc"]],
        out: "Four rows with two rates.|Bốn dòng, mỗi dòng hai tỷ lệ.",
        outTable: [["channel", "ctr_percent", "cpc"], ["Email", 20, "0.10"], ["Facebook", 2, "0.50"], ["TikTok", 1, "0.50"], ["Google", 5, "0.80"]],
        checks: [
          { kind: "table", q: "Paste the four rows|Dán bốn dòng kết quả", want: { Email: [20, 0.1], Facebook: [2, 0.5], TikTok: [1, 0.5], Google: [5, 0.8] }, traps: [[{ Email: [0.2], Google: [0.05] }, "CTR is a fraction here. Multiply by 100.0 to get percent.|CTR đang là số thập phân. Nhân 100.0 để ra phần trăm."], [{ Email: [20, 0], Google: [5, 0] }, "CPC was cut to a whole number. Keep the 1.0 in the formula.|CPC bị cắt thành số nguyên. Giữ lại 1.0 trong công thức."]] },
          { kind: "pick", q: "Google has the most expensive click. Is it the worst channel?|Google có giá mỗi lượt bấm cao nhất. Vậy đó là kênh tệ nhất?", opts: [
            ["Yes|Đúng", false, "A click is not a sale. Labs 8 to 10 show what each channel sells.|Bấm chưa phải là mua. Bài 8 đến 10 cho thấy mỗi kênh bán được gì."],
            ["Not known yet|Chưa biết được", true, "Right. You still need the revenue.|Đúng. Bạn còn cần doanh thu."]] },
        ],
        fixes: [["Numbers have many decimals|Số có quá nhiều chữ số lẻ", "Keep ROUND in the query. The check compares two decimals.|Giữ ROUND trong câu lệnh. Ô kiểm tra so hai chữ số lẻ."]],
        src: [SQL],
      },
      {
        id: "names", where: "data", name: "Catch bad campaign names|Bắt tên campaign sai quy ước",
        goal: "The team agreed that every campaign name starts with VN. Find the ones that do not. Data Guardian (Beta) does this in Marketing Intelligence.|Cả nhóm thống nhất tên campaign nào cũng bắt đầu bằng VN. Tìm những tên không theo. Trong Marketing Intelligence, việc này do Data Guardian (Beta) làm.",
        need: "Lab 2 passed.|Bài 2 đạt.",
        steps: ["Run the SQL.|Chạy SQL.", "Paste the names and enter how much money sits under them.|Dán các tên đó và nhập số tiền đang nằm dưới các tên này."],
        input: [["SQL|SQL", "SELECT campaign_name__c, SUM(cost__c) AS cost\nFROM lab_ads__dll\nWHERE campaign_name__c NOT LIKE 'VN%'\nGROUP BY campaign_name__c\nORDER BY cost DESC"]],
        out: "Three campaigns break the rule. Someone who filters a report by VN misses their cost.|Ba campaign sai quy ước. Ai lọc báo cáo theo VN sẽ bỏ sót chi phí của chúng.",
        outTable: [["campaign_name", "cost"], ["Tet_TikTok_2701", 500], ["fb sale december", 400], ["newsletter 12", 40]],
        checks: [
          { kind: "table", q: "Paste the three rows|Dán ba dòng kết quả", want: { "Tet_TikTok_2701": [500], "fb sale december": [400], "newsletter 12": [40] }, extra: [[/VN_/, "Your list has names that start with VN. The rule needs NOT LIKE.|Danh sách có cả tên bắt đầu bằng VN. Điều kiện phải là NOT LIKE."]] },
          { kind: "num", q: "Total cost under wrong names|Tổng chi phí dưới các tên sai", want: 940, traps: [[2260, "That is the cost of the correct names.|Đó là chi phí của các tên đúng."]] },
        ],
        fixes: [["Zero rows|Không có dòng nào", "Check the capitals in VN and the percent sign after it.|Kiểm tra chữ hoa VN và dấu phần trăm phía sau."]],
        src: [SQL, ["Help: Data Guardian", HELP + "mktg.mc_mi_data_guardian.htm"]],
      },
      {
        id: "orders", where: "data", name: "Load sales and touches|Nạp đơn hàng và điểm chạm",
        goal: "A touch is one contact with an ad or email before buying. Load 12 orders and their 30 touches.|Điểm chạm là một lần khách gặp quảng cáo hoặc email trước khi mua. Nạp 12 đơn hàng và 30 điểm chạm của chúng.",
        need: "Lab 2 passed.|Bài 2 đạt.",
        files: ["lab_orders.csv", "lab_touches.csv"],
        steps: [
          "Create two data streams as in lab 2, category <b>Other</b> for both. API names: <code>lab_orders</code> (primary key order_id) and <code>lab_touches</code> (primary key touch_id).|Tạo hai data stream như bài 2, cả hai chọn category <b>Other</b>. API name: <code>lab_orders</code> (primary key order_id) và <code>lab_touches</code> (primary key touch_id).",
          "revenue must be Number. Leave touch_time as DateTime.|revenue phải là Number. touch_time để là DateTime.",
          "Run the SQL.|Chạy SQL.",
        ],
        input: [["SQL|SQL", "SELECT\n  (SELECT COUNT(*) FROM lab_orders__dll) AS orders,\n  (SELECT SUM(revenue__c) FROM lab_orders__dll) AS revenue,\n  (SELECT COUNT(*) FROM lab_touches__dll) AS touches"]],
        out: "One row with three numbers.|Một dòng gồm ba con số.",
        outTable: [["orders", "revenue", "touches"], [12, 8000, 30]],
        checks: [
          { kind: "num", q: "orders|orders", want: 12 },
          { kind: "num", q: "revenue|revenue", want: 8000, traps: [[16000, "Doubled: the file was loaded twice.|Gấp đôi: file bị nạp hai lần."]] },
          { kind: "num", q: "touches|touches", want: 30, traps: [[12, "The primary key is order_id. It must be touch_id, or only one touch per order survives.|Primary key đang là order_id. Phải là touch_id, nếu không mỗi đơn chỉ còn một điểm chạm."], [4, "The primary key is channel. It must be touch_id.|Primary key đang là channel. Phải là touch_id."]] },
        ],
        fixes: [["The query does not accept three SELECTs|Câu lệnh không nhận ba SELECT", "Run each inner SELECT alone and enter the three numbers.|Chạy riêng từng SELECT bên trong rồi nhập ba con số."]],
        src: [UPLOAD, SQL],
      },
      {
        id: "touch", where: "data", name: "First touch or last touch?|Tính cho lần chạm đầu hay cuối?",
        goal: "Give all credit for an order to the first touch, then to the last one. See how the winner changes.|Tính hết công cho lần chạm đầu, rồi tính hết cho lần chạm cuối. Xem kênh thắng đổi ra sao.",
        need: "Lab 7 passed.|Bài 7 đạt.",
        steps: ["Run the first SQL and paste the result.|Chạy SQL thứ nhất rồi dán kết quả.", "Run the second one. Only its last lines differ.|Chạy SQL thứ hai. Chỉ khác mấy dòng cuối."],
        input: [["SQL: first touch|SQL: lần chạm đầu", TOUCH + "SELECT channel__c, SUM(revenue__c) AS revenue\nFROM touches\nWHERE from_start = 1\nGROUP BY channel__c\nORDER BY revenue DESC"],
          ["SQL: last touch|SQL: lần chạm cuối", TOUCH + "SELECT channel__c, SUM(revenue__c) AS revenue\nFROM touches\nWHERE from_end = 1\nGROUP BY channel__c\nORDER BY revenue DESC"]],
        out: "Both results add up to 8,000. Channels without credit have no row at all.|Cả hai kết quả đều cộng ra 8.000. Kênh không có công thì không có dòng nào.",
        outTable: [["channel", "First touch|Chạm đầu", "Last touch|Chạm cuối"], ["Facebook", 3400, "-"], ["Google", 2400, 3300], ["TikTok", 2200, "-"], ["Email", "-", 4700]],
        checks: [
          { kind: "table", q: "Paste the first-touch result|Dán kết quả chạm đầu", want: FIRST, traps: [[LAST, "This is the last-touch result. It belongs in the next box.|Đây là kết quả chạm cuối. Dán nó vào ô dưới."]] },
          { kind: "table", q: "Paste the last-touch result|Dán kết quả chạm cuối", want: LAST, traps: [[FIRST, "This is the first-touch result. It belongs in the box above.|Đây là kết quả chạm đầu. Dán nó vào ô trên."]] },
          { kind: "pick", q: "The boss sees only last touch and wants to stop Facebook. What do you say?|Sếp chỉ xem chạm cuối và muốn tắt Facebook. Bạn nói gì?", opts: [
            ["Agree, it sells nothing|Đồng ý, nó không bán được gì", false, "It starts 3,400 of the 8,000. Last touch hides that.|Nó mở đầu cho 3.400 trong 8.000. Cách tính chạm cuối giấu mất điều đó."],
            ["Facebook finds the customers, Email closes the sale|Facebook tìm ra khách, Email chốt đơn", true, "Right. Stopping it would dry up later sales.|Đúng. Tắt nó đi thì về sau sẽ hụt khách."]] },
        ],
        fixes: [["Totals are not 8,000|Tổng không ra 8.000", "Check lab 7: 30 touches and 12 orders. Then check that touch_time is DateTime, so that it sorts by time.|Kiểm tra bài 7: 30 điểm chạm và 12 đơn. Rồi kiểm tra touch_time là DateTime để sắp đúng theo thời gian."]],
        src: [MODELS, ["Data 360 SQL: Window Functions", "https://developer.salesforce.com/docs/data/data-cloud-query-guide/references/dc-sql-reference/window.html"]],
      },
      {
        id: "linear", where: "data", name: "Share the credit|Chia công cho mọi lần chạm",
        goal: "The linear model splits each order evenly over its touches.|Mô hình linear chia đều mỗi đơn hàng cho các lần chạm của nó.",
        need: "Lab 8 passed.|Bài 8 đạt.",
        steps: ["Run the SQL and paste the result.|Chạy SQL rồi dán kết quả.", "Then calculate one order by hand for the U-shape model: 40% to the first touch, 40% to the last, and the rest shared by those between.|Rồi tự tính một đơn theo mô hình U-shape: 40% cho lần đầu, 40% cho lần cuối, phần còn lại chia đều cho các lần ở giữa."],
        input: [["SQL|SQL", TOUCH + "SELECT channel__c, ROUND(SUM(1.0 * revenue__c / touch_count), 2) AS revenue\nFROM touches\nGROUP BY channel__c\nORDER BY revenue DESC"], ["Order SO-10 for the U-shape question|Đơn SO-10 cho câu hỏi U-shape", "Facebook -> TikTok -> Google -> Email -> buys for 1200"]],
        out: "All four channels now have a share, and the sum is still 8,000.|Giờ cả bốn kênh đều có phần, và tổng vẫn là 8.000.",
        outTable: [["channel", "revenue"], ["Google", 3200], ["Email", 1800], ["Facebook", 1700], ["TikTok", 1300]],
        checks: [
          { kind: "table", q: "Paste the four rows|Dán bốn dòng kết quả", want: LINEAR, traps: [[{ Google: [7500], Email: [6000] }, "The revenue is counted in full for every touch. Divide it by touch_count.|Doanh thu đang tính trọn cho từng lần chạm. Phải chia cho touch_count."]] },
          { kind: "num", q: "U-shape: how much of SO-10 goes to TikTok?|U-shape: TikTok được bao nhiêu trong đơn SO-10?", want: 120, traps: [[240, "That is the whole middle part (20%). TikTok and Google share it.|Đó là cả phần giữa (20%). TikTok và Google chia đôi."], [300, "That is the linear share.|Đó là phần chia theo linear."], [480, "That is for the first or the last touch.|Đó là phần của lần chạm đầu hoặc cuối."]] },
        ],
        fixes: [["The sum is far above 8,000|Tổng vượt xa 8.000", "The division by touch_count is missing.|Thiếu phép chia cho touch_count."]],
        src: [MODELS],
      },
      {
        id: "budget", where: "data", name: "Move the budget|Chuyển ngân sách",
        goal: "ROAS is revenue divided by ad cost. Use it to decide where the next money goes.|ROAS là doanh thu chia chi phí quảng cáo. Dùng nó để quyết định rót tiền tiếp vào đâu.",
        need: "Labs 4 and 9 passed.|Bài 4 và bài 9 đạt.",
        steps: ["Run the SQL and paste the result.|Chạy SQL rồi dán kết quả.", "Move 20% of the TikTok cost to Google. If both ROAS stay the same, how much more revenue do you get? Take the amount moved, times the difference between the two ROAS.|Chuyển 20% chi phí TikTok sang Google. Nếu ROAS hai bên giữ nguyên thì thêm được bao nhiêu doanh thu? Lấy số tiền chuyển nhân với chênh lệch hai ROAS."],
        input: [["SQL|SQL", TOUCH.replace(/\n\)\n$/, "\n),\n") + "credit AS (\n  SELECT channel__c, SUM(1.0 * revenue__c / touch_count) AS revenue\n  FROM touches GROUP BY channel__c\n),\nspend AS (\n  SELECT m.clean_channel__c, SUM(a.cost__c) AS cost\n  FROM lab_ads__dll a\n  JOIN lab_channel_map__dll m ON m.raw_channel__c = a.channel__c\n  GROUP BY m.clean_channel__c\n)\nSELECT s.clean_channel__c AS channel, s.cost, ROUND(c.revenue / s.cost, 2) AS roas\nFROM spend s\nJOIN credit c ON c.channel__c = s.clean_channel__c\nORDER BY roas DESC"]],
        out: "TikTok gets back exactly what it costs. Google earns four times its cost.|TikTok chỉ thu về đúng số đã chi. Google thu về gấp bốn.",
        outTable: [["channel", "cost", "roas"], ["Email", 100, 18], ["Google", 800, 4], ["Facebook", 1000, 1.7], ["TikTok", 1300, 1]],
        checks: [
          { kind: "table", q: "Paste the four rows|Dán bốn dòng kết quả", want: { Email: [100, 18], Google: [800, 4], Facebook: [1000, 1.7], TikTok: [1300, 1] } },
          { kind: "num", q: "Extra revenue after the move|Doanh thu tăng thêm sau khi chuyển", want: 780, traps: [[1040, "That is what Google adds. Take away the 260 that TikTok no longer brings.|Đó là phần Google thêm vào. Trừ đi 260 mà TikTok không còn mang về."], [260, "That is the amount moved. Multiply it by the difference, 4 − 1.|Đó là số tiền chuyển. Nhân với chênh lệch 4 − 1."]] },
          { kind: "pick", q: "Email has a ROAS of 18. Why not give it all the money?|Email có ROAS 18. Sao không dồn hết tiền cho email?", opts: [
            ["You can only email people you already have|Chỉ gửi được cho người đã có trong danh sách", true, "Right. ROAS describes the money already spent, not the next million. Raise a budget in small steps.|Đúng. ROAS nói về số tiền đã chi, không nói về khoản sắp chi. Tăng ngân sách từng bước nhỏ."],
            ["Email is not a real channel|Email không phải kênh thật", false, "It is, and it closes many sales. The limit is the size of your list.|Có chứ, và nó chốt nhiều đơn. Giới hạn nằm ở số người trong danh sách."]] },
        ],
        fixes: [["A channel is missing|Thiếu một kênh", "Its name differs between the two files. Check labs 4 and 9.|Tên kênh giữa hai file không khớp. Kiểm tra bài 4 và bài 9."]],
        src: [SQL, ["Help: Budget Reallocation (Beta)", HELP + "mktg.mc_mi_budget_reallocation.htm"]],
      },
      {
        id: "report", where: "data", name: "Save it as an insight and a report|Lưu thành insight và báo cáo",
        goal: "A query is gone when you close the tab. A calculated insight stays, and a normal Salesforce report can read it.|Đóng tab là câu truy vấn mất. Calculated insight thì còn, và báo cáo Salesforce thường đọc được nó.",
        need: "Lab 2 passed.|Bài 2 đạt.",
        steps: [
          "Insights read model objects, not raw files. Open the data stream lab_ads → Data Mapping → <b>Start</b> → <b>Select Objects</b> → Custom Data Model → <b>New Custom Object</b>. API name: <code>lab_ads_model</code>, primary key row_id. Save. Check that every column is connected, then save the mapping.|Insight đọc data model object, không đọc file thô. Mở data stream lab_ads → Data Mapping → <b>Start</b> → <b>Select Objects</b> → Custom Data Model → <b>New Custom Object</b>. API name: <code>lab_ads_model</code>, primary key row_id. Lưu. Kiểm tra mọi cột đã nối rồi lưu mapping.",
          "<b>Calculated Insights</b> → <b>New</b> → <b>Create with SQL Expression</b>. Enter the name and the SQL. <b>Check Syntax</b> → <b>Activate</b> → <b>Enable</b>.|<b>Calculated Insights</b> → <b>New</b> → <b>Create with SQL Expression</b>. Nhập tên và SQL. <b>Check Syntax</b> → <b>Activate</b> → <b>Enable</b>.",
          "In the insight’s menu, click <b>Publish Now</b>. A Developer Edition ignores schedules. Wait for Last Run Status: Success.|Ở menu của insight, bấm <b>Publish Now</b>. Developer Edition không chạy theo lịch. Chờ Last Run Status là Success.",
          "In the same menu, click <b>Create Report</b>. Group by campaign, show total cost, then <b>Save &amp; Run</b>.|Cũng ở menu đó, bấm <b>Create Report</b>. Nhóm theo campaign, hiện tổng chi phí, rồi <b>Save &amp; Run</b>.",
        ],
        input: [["Insight name|Tên insight", "Lab Spend by Campaign"], ["SQL|SQL", "SELECT lab_ads_model__dlm.campaign_name__c AS campaign__c,\n  SUM(lab_ads_model__dlm.cost__c) AS total_cost__c\nFROM lab_ads_model__dlm\nGROUP BY lab_ads_model__dlm.campaign_name__c", "Pick the object and fields in the Fields tab if a name is not found. Every output name must end in __c, and ORDER BY is not allowed.|Nếu báo không thấy tên, chọn object và field trong tab Fields. Mọi tên đầu ra phải kết thúc bằng __c, và không dùng được ORDER BY."]],
        out: "A report with eight campaigns and a grand total of 3,200.|Báo cáo có tám campaign, tổng cộng 3.200.",
        outTable: [["campaign", "total_cost"], ["VN_TT_Video_2612", 800], ["VN_FB_Sale_2612", 600], ["VN_GG_Brand_2612", 500], ["Tet_TikTok_2701", 500], ["fb sale december", 400], ["VN_GG_Tents_2612", 300], ["VN_EM_Weekly_2612", 60], ["newsletter 12", 40]],
        checks: [
          { kind: "table", q: "Paste the rows of the report|Dán các dòng của báo cáo", want: { "VN_TT_Video_2612": [800], "VN_FB_Sale_2612": [600], "VN_GG_Brand_2612": [500], "Tet_TikTok_2701": [500], "fb sale december": [400], "VN_GG_Tents_2612": [300], "VN_EM_Weekly_2612": [60], "newsletter 12": [40] } },
          { kind: "num", q: "Grand total|Tổng cộng", want: 3200, traps: [[2260, "The three campaigns with wrong names are missing.|Thiếu ba campaign có tên sai quy ước."]] },
        ],
        fixes: [["The report is empty|Báo cáo trống", "The insight has not run yet. Click Publish Now and wait for Success.|Insight chưa chạy. Bấm Publish Now và chờ Success."]],
        src: [["Trailhead: create a calculated insight", "https://trailhead.salesforce.com/content/learn/modules/data-cloud-enrichments/configure-data-cloud-to-calculate-an-accounts-cases"], ["Help: Map Data Model Objects", HELP + "data.c360_a_map_custom_data_model_objects.htm"], ["SQL rules for insights (blog)", "https://www.simplysfdc.com/2026/10/data-360-calculated-insight-using-sql.html"]],
      },
      {
        id: "install", where: "mi", name: "Turn on Marketing Intelligence|Bật Marketing Intelligence",
        goal: "Install the app and its shared data model.|Cài app và mô hình dữ liệu dùng chung của nó.",
        need: "Lab 1 found a Marketing Intelligence page in Setup.|Bài 1 tìm thấy trang Marketing Intelligence trong Setup.",
        steps: [
          "Assign yourself the permission set group <b>MI Admin</b>.|Gán cho mình permission set group <b>MI Admin</b>.",
          "Setup → <b>Marketing Intelligence</b> → <b>Prerequisites</b>. Turn on Data 360, confirm Data Governance, turn on Tableau Next.|Setup → <b>Marketing Intelligence</b> → <b>Prerequisites</b>. Bật Data 360, xác nhận Data Governance, bật Tableau Next.",
          "<b>Installation Requirements</b>: choose the default data space for the Semantic Data Model and deploy it. Then turn on Marketing Intelligence. It installs in the background.|<b>Installation Requirements</b>: chọn data space default cho Semantic Data Model rồi deploy. Sau đó bật Marketing Intelligence. App tự cài ở phía sau.",
          "App Launcher → <b>Marketing Intelligence</b>.|App Launcher → <b>Marketing Intelligence</b>.",
        ],
        out: "The app opens and has a Data Management tab.|App mở được và có tab Data Management.",
        checks: [
          { kind: "tick", q: "Tick what you see|Đánh dấu những gì bạn thấy", items: ["Data 360, Data Governance and Tableau Next are done under Prerequisites|Data 360, Data Governance và Tableau Next đã xong ở Prerequisites", "The semantic model is deployed for the default data space|Semantic model đã deploy cho data space default", "The app opens and has a Data Management tab|App mở được và có tab Data Management"] },
          { kind: "num", q: "How many semantic models can one data space have?|Mỗi data space có tối đa mấy semantic model?", want: 1 },
        ],
        fixes: [["Tableau Next cannot be turned on|Không bật được Tableau Next", "It needs a licence too. Without it these last labs are not possible in this org.|Tableau Next cũng cần license. Không có thì org này không làm được ba bài cuối."]],
        src: [["Help: Set Up Marketing Intelligence", HELP + "mktg.mc_mi_setup.htm"], PERMS],
      },
      {
        id: "pipeline", where: "mi", name: "Load the same file with TotalConnect|Nạp lại file đó bằng TotalConnect",
        goal: "Let the product read lab_ads.csv and suggest the mapping. You already know the right totals.|Để sản phẩm tự đọc lab_ads.csv và gợi ý cách map. Bạn đã biết sẵn tổng đúng là bao nhiêu.",
        need: "Lab 12 passed.|Bài 12 đạt.",
        files: ["lab_ads.csv"],
        steps: [
          "Marketing Intelligence → <b>Data Management</b> → Data Pipelines → <b>Create New</b> → <b>TotalConnect</b> → <b>Next</b>. Data space: default. Upload the file.|Marketing Intelligence → <b>Data Management</b> → Data Pipelines → <b>Create New</b> → <b>TotalConnect</b> → <b>Next</b>. Data space: default. Upload file.",
          "Check the types: ad_date is Date; impressions, clicks and cost are Number. Click <b>Map Data</b>.|Kiểm tra kiểu: ad_date là Date; impressions, clicks, cost là Number. Bấm <b>Map Data</b>.",
          "The template must be Delivery. Check that cost goes to Media Spend, and that media_buy_id and campaign_id are mapped. Leave row_id out.|Template phải là Delivery. Kiểm tra cost nối vào Media Spend, media_buy_id và campaign_id đã được nối. Bỏ qua row_id.",
          "<b>Validate</b>, fix what it reports, then <b>Save and Deploy</b>.|<b>Validate</b>, sửa những gì nó báo, rồi <b>Save and Deploy</b>.",
          "When it is ready, open the pipeline’s menu → <b>Pivot Table</b>. Show impressions, clicks and media spend, then <b>Run</b>.|Khi xong, mở menu của pipeline → <b>Pivot Table</b>. Hiện impressions, clicks, media spend rồi <b>Run</b>.",
        ],
        out: "The grand totals match lab 2.|Dòng tổng cộng khớp với bài 2.",
        outTable: [["impressions", "clicks", "media spend"], [385000, 6600, 3200]],
        checks: [
          { kind: "num", q: "Total impressions|Tổng impressions", want: 385000 },
          { kind: "num", q: "Total clicks|Tổng clicks", want: 6600 },
          { kind: "num", q: "Total media spend|Tổng media spend", want: 3200, traps: [[0, "cost is not mapped to Media Spend.|cost chưa nối vào Media Spend."]] },
        ],
        fixes: [
          ["Missing MediaBuyId|Báo Missing MediaBuyId", "Connect media_buy_id by hand.|Tự nối media_buy_id."],
          ["Missing Date Field|Báo Missing Date Field", "Set ad_date to Date in the preview, then map it.|Đổi ad_date thành Date ở bước xem trước, rồi nối."],
        ],
        src: [["Help: TotalConnect", HELP + "mktg.mc_mi_totalconnect.htm"], ["Trailhead: Connect Your Data", MI + "connect-your-data-to-marketing-intelligence"], ["Help: Pivot Table", HELP + "mktg.mc_mi_pivot_tables_create.htm"]],
      },
      {
        id: "enrich", where: "mi", name: "Clean the names with an enrichment|Làm sạch tên bằng enrichment",
        goal: "Repeat lab 4 with the product’s own tool.|Làm lại bài 4 bằng công cụ có sẵn của sản phẩm.",
        need: "Lab 13 passed.|Bài 13 đạt.",
        files: ["lab_channel_map.csv"],
        steps: [
          "<b>Data Management</b> → <b>Data Enrichment</b> → <b>New Enrichment</b> → <b>Enrichment Source</b>. Data space: default. Name: <code>Lab Channels</code>. Dimension: the one that channel was mapped to in lab 13. <b>Next</b>.|<b>Data Management</b> → <b>Data Enrichment</b> → <b>New Enrichment</b> → <b>Enrichment Source</b>. Data space: default. Tên: <code>Lab Channels</code>. Dimension: chọn đúng field mà channel đã nối vào ở bài 13. <b>Next</b>.",
          "<b>Upload File</b> tab → choose the file → <b>Next</b>. Set <code>raw_channel</code> as the key.|Tab <b>Upload File</b> → chọn file → <b>Next</b>. Đặt <code>raw_channel</code> làm key.",
          "Preview, then <b>Create</b>.|Xem trước rồi bấm <b>Create</b>.",
          "Open the pivot table from lab 13 and group by <code>clean_channel</code>.|Mở lại pivot table của bài 13, nhóm theo <code>clean_channel</code>.",
        ],
        out: "The same four rows as in lab 4.|Đúng bốn dòng của bài 4.",
        outTable: [["clean_channel", "media spend"], ["TikTok", 1300], ["Facebook", 1000], ["Google", 800], ["Email", 100]],
        checks: [{ kind: "table", q: "Paste the four rows|Dán bốn dòng kết quả", want: { TikTok: [1300], Facebook: [1000], Google: [800], Email: [100] }, extra: [[/FaceBook|google_ads|(^|\W)FB(\W|$)/, "These are still the raw names. Group by clean_channel.|Vẫn là tên gốc. Hãy nhóm theo clean_channel."]] }],
        fixes: [["Some rows stay without a channel|Có dòng không có kênh", "The key is wrong, or a spelling is missing in the file.|Sai key, hoặc file thiếu một cách viết."]],
        src: [["Help: Enrichment with a File", HELP + "mktg.mc_mi_enrich_file.htm"], ENRICH],
      },
    ],
    out: [
      ["Ad platform connectors|Connector tới nền tảng quảng cáo", "They need Marketing Intelligence and a real Google Ads or Meta Ads account.|Cần Marketing Intelligence và tài khoản Google Ads hoặc Meta Ads thật."],
      ["Budget Reallocation and Data Guardian (Beta)|Budget Reallocation và Data Guardian (Beta)", "They need Marketing Intelligence. Labs 6 and 10 let you do the same thinking by hand.|Cần Marketing Intelligence. Bài 6 và bài 10 cho bạn tự làm bằng tay đúng việc đó."],
      ["Meridian|Meridian", "Needs at least 52 weeks of real data.|Cần ít nhất 52 tuần dữ liệu thật."],
      ["Send Time Optimization, Metrics Guard, Engagement Scoring|Send Time Optimization, Metrics Guard, Engagement Scoring", "They belong to Marketing Cloud Next and learn from real opens and clicks.|Thuộc Marketing Cloud Next và học từ lượt mở, lượt bấm thật."],
      ["Intelligent Context and Agent Memory|Intelligent Context và Agent Memory", "These are about documents and conversations for agents, not about ad results. The study map covers them.|Hai phần này nói về tài liệu và hội thoại cho agent, không phải kết quả quảng cáo. Xem trong bản đồ học."],
    ],
    more: [["Read the topics in the study map|Đọc lý thuyết trong bản đồ", "intelligence.html"], ["Practice exam: 60 questions|Luyện đề: 60 câu", "../exam.html?exam=intelligence-exam"], ["Personalization lab|Lab Personalization", "personalization-story.html"]],
  });
})();
