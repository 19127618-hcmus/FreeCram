// The full-flow lab: one story (Lan from learn/together.html) through Personalization, an agent and Marketing Intelligence's job.
// It reuses what the Personalization lab left in the org and creates only what is missing. The "loop" lab edits that lab's
// home page decision and tells the reader how to put it back. Drawn and judged by lab.js.
// Steps come from the pages named under each lab (read on 31 December 2026) and were not run in an org.
// Expected numbers come from learn/labs/*.csv: scripts/check_labs.mjs runs the SQL on those files and compares.
(function () {
  "use strict";

  var HELP = "https://help.salesforce.com/s/articleView?type=5&id=";
  var DEV = "https://developer.salesforce.com/docs/";
  var UPLOAD = ["Help: Ingest Data by Uploading a File", HELP + "data.c360_a_upload_a_csv_file.htm"];
  var FILTER = ["Help: Filter Recommendations Using Dynamic Context Variables", HELP + "mktg.persnl_recommender_filter_using_dynamic_variable.htm"];
  var API = ["Developer guide: Request Personalization", DEV + "marketing/einstein-personalization/guide/decisioning-api-request-personalization.html"];
  var POINTS = ["Partner workshop: Personalization Points", "https://partnerworkshops.salesforce.com/workshops/salesforce-personalization/personalization-points.html"];
  var AGENT = ["Help: Create an Employee Agent", HELP + "ai.agent_employee_agent_setup.htm"];
  var BUILDER = ["Trailhead: Build with Agentforce Builder", "https://trailhead.salesforce.com/content/learn/modules/quick-start-assemble-a-service-agent-with-agentforce-builder/build-with-agentforce-builder"];
  var APEXQ = ["Developer guide: Query Data 360 with Apex", DEV + "data/data-cloud-query-guide/guide/dc-apex-query.html"];
  var BUDGET = ["Help: Budget Reallocation (Beta)", HELP + "mktg.mc_mi_budget_reallocation_overview.htm"];
  var LAB = "personalization-story.html#";

  var TENT = ["LAB-TENT", "Two-person tent"], FAMILY = ["LAB-FAMILY", "Family tent for 4"], DOME = ["LAB-DOME", "Pop-up tent for 4"], TUNNEL = ["LAB-TUNNEL", "Tunnel tent for 6"];
  var LAMP = ["LAB-LAMP", "Camping lamp"], PACK = ["LAB-PACK", "40 L backpack"];
  // Sales of both labs together, price above 10: 21, 18, 17, 14, 12.
  var HOME = { want: [TENT, FAMILY, LAMP, PACK, DOME], min: 3, skip: [], traps: [[["LAB-SOCK", "Wool socks"], "Socks cost 8. This is not your recommender Lab Best Sellers with its price filter.|Tất giá 8. Đây không phải recommender Lab Best Sellers có bộ lọc giá của bạn."]] };
  var TENTS = {
    want: [TENT, FAMILY, DOME, TUNNEL], min: 3, skip: [],
    traps: [
      [LAMP, "A lamp is not a tent, so the filter was dropped. Salesforce does that when the request has no value for the variable. Check that the request says “category” inside “context”, spelled like {!category} in the filter.|Đèn không phải lều, nghĩa là bộ lọc đã bị bỏ qua. Salesforce làm vậy khi yêu cầu không có giá trị cho biến. Kiểm tra trong “context” có “category”, viết giống hệt {!category} trong bộ lọc."],
      [["LAB-KAYAK", "Inflatable kayak"], "A kayak is not a tent: the category filter is missing.|Kayak không phải lều: thiếu bộ lọc nhóm hàng."],
    ],
  };
  var BIG = {
    want: [FAMILY, DOME, TUNNEL], min: 3, skip: [],
    traps: [
      [TENT, "The two-person tent is still there. Add the second condition: Price, Is Greater Than, 200.|Vẫn còn lều hai người. Thêm điều kiện thứ hai: Price, Is Greater Than, 200."],
      [LAMP, "This is still the old list of best sellers. Check that the decision uses Lab Big Tents, then reload the shop.|Đây vẫn là danh sách bán chạy cũ. Kiểm tra decision đã dùng Lab Big Tents chưa, rồi tải lại shop."],
    ],
  };

  var REPORT = "WITH sold AS (\n  SELECT ad__c, COUNT(DISTINCT order_id__c) AS orders, SUM(line_total__c) AS revenue\n  FROM lab_flow_orders__dll\n  GROUP BY ad__c\n),\nspent AS (\n  SELECT ad__c, SUM(clicks__c) AS clicks, SUM(cost__c) AS cost\n  FROM lab_flow_ads__dll\n  GROUP BY ad__c\n)\nSELECT spent.ad__c AS ad, spent.clicks, spent.cost, sold.orders, sold.revenue,\n  ROUND(1.0 * spent.cost / sold.orders, 2) AS cost_per_order\nFROM spent\nJOIN sold ON sold.ad__c = spent.ad__c\nORDER BY cost_per_order";

  var APEX_SHOP = [
    "public with sharing class LabRecommend {",
    "    // From Data Cloud Setup, without https://",
    "    static final String ENDPOINT = 'YOUR_TENANT_ENDPOINT';",
    "    // Lan's browser: the Device ID you copied in the shop",
    "    static final String VISITOR = 'YOUR_DEVICE_ID';",
    "",
    "    public class Ask {",
    "        @InvocableVariable(label='Category' description='What the customer wants now. Exactly one of: Tents, Bags, Lights, Kitchen, Sleep, Furniture, Clothing, Water' required=true)",
    "        public String category;",
    "    }",
    "    public class Answer {",
    "        @InvocableVariable(label='Products' description='JSON from Salesforce Personalization. data holds the products, best first')",
    "        public String products;",
    "    }",
    "",
    "    @InvocableMethod(label='Lab Recommend Products' description='Asks Salesforce Personalization which products of one category to recommend' callout=true)",
    "    public static List<Answer> run(List<Ask> asks) {",
    "        List<Answer> answers = new List<Answer>();",
    "        for (Ask ask : asks) {",
    "            HttpRequest req = new HttpRequest();",
    "            req.setEndpoint('https://' + ENDPOINT + '/personalization/decisions');",
    "            req.setMethod('POST');",
    "            req.setHeader('content-type', 'application/json');",
    "            req.setBody(JSON.serialize(new Map<String, Object>{",
    "                'context' => new Map<String, Object>{",
    "                    'individualId' => VISITOR, 'dataspace' => 'default', 'category' => ask.category",
    "                },",
    "                'personalizationPoints' => new List<Object>{",
    "                    new Map<String, Object>{ 'name' => 'Lab_Chat_Recs' }",
    "                }",
    "            }));",
    "            HttpResponse res = new Http().send(req);",
    "            Answer a = new Answer();",
    "            a.products = res.getStatusCode() == 200 ? res.getBody() : 'ERROR ' + res.getStatusCode() + ': ' + res.getBody();",
    "            answers.add(a);",
    "        }",
    "        return answers;",
    "    }",
    "}",
  ].join("\n");
  var APEX_ADS = [
    "public with sharing class LabAdReport {",
    "    public class Ask {",
    "        @InvocableVariable(label='Ad' description='Ad A, Ad B, or ALL to compare them' required=true)",
    "        public String ad;",
    "    }",
    "    public class Answer {",
    "        @InvocableVariable(label='Report' description='One line for each ad: clicks, cost, orders, revenue, cost per order')",
    "        public String report;",
    "    }",
    "",
    "    @InvocableMethod(label='Lab Ad Report' description='Reads what each ad cost and sold from Data 360. Changes nothing')",
    "    public static List<Answer> run(List<Ask> asks) {",
    "        ConnectApi.CdpQueryInput input = new ConnectApi.CdpQueryInput();",
  ].concat(REPORT.split("\n").map(function (l, i) {
    return i ? "            + ' " + l.trim() + "'" : "        input.sql = '" + l + "'";
  })).join("\n") + ";\n" + [
    "        List<String> lines = new List<String>();",
    "        List<String> names = new List<String>();",
    "        for (ConnectApi.CdpQueryV2Row row : ConnectApi.CdpQuery.queryAnsiSqlV2(input).data) {",
    "            List<Object> v = row.rowData;",
    "            names.add(String.valueOf(v[0]));",
    "            lines.add(v[0] + ': clicks ' + v[1] + ', cost ' + v[2] + ', orders ' + v[3] + ', revenue ' + v[4] + ', cost per order ' + v[5]);",
    "        }",
    "        List<Answer> answers = new List<Answer>();",
    "        for (Ask ask : asks) {",
    "            Answer a = new Answer();",
    "            Integer found = names.indexOf(ask.ad);",
    "            a.report = found >= 0 ? lines[found] : String.join(lines, '\\n');",
    "            answers.add(a);",
    "        }",
    "        return answers;",
    "    }",
    "}",
  ].join("\n");

  window.Lab.start({
    key: "full-flow",
    title: "Full-flow lab: Lan, her brother’s tent, and three Salesforce products|Lab full flow: Lan, chiếc lều cho em trai và ba sản phẩm Salesforce",
    intro: "This is the story from the visual guide, built in your own org. The shop recommends products, an agent finds Lan a tent, and the order shows which ad was worth its money. That result then changes what the shop recommends.|Đây là câu chuyện trong visual guide, nhưng dựng thật trên org của bạn. Shop gợi ý sản phẩm, agent tìm lều cho Lan, rồi đơn hàng cho biết quảng cáo nào đáng tiền. Kết quả đó quay lại thay đổi chính gợi ý trên shop.",
    notes: [
      "<b>Finish the Personalization lab first</b> (labs 1 to 11, and 15). This lab reuses what you built there and creates only what is missing. Two things change: new sales data adds three tents to your best sellers, and lab 13 edits the decision of your home page. That lab also says how to put it back. From lab 2 on, the old labs show other numbers than their pages say, so do not repeat them.|<b>Làm xong lab Personalization trước</b> (bài 1 đến 11, và bài 15). Lab này dùng lại những gì bạn đã dựng ở đó, chỉ tạo thêm thứ còn thiếu. Có hai chỗ thay đổi: dữ liệu bán hàng mới đưa thêm ba cái lều vào danh sách bán chạy, và bài 13 sửa decision của trang chủ. Bài đó cũng chỉ cách đổi lại như cũ. Từ bài 2 trở đi, làm lại các bài của lab cũ sẽ ra số khác với trang đó ghi, nên đừng làm lại.",
      "One file of orders feeds everything: Personalization counts what sells, and the ad report counts who paid for it. That is how the three products are connected.|Một file đơn hàng nuôi tất cả: Personalization đếm món nào bán chạy, báo cáo quảng cáo đếm đơn nào đến từ đâu. Đó là chỗ ba sản phẩm nối với nhau.",
      "<b>Marketing Intelligence is a paid add-on</b>, and we found no source that says a free org has it. So here you do its job by hand in Data 360, and your agent takes the part of its budget agent.|<b>Marketing Intelligence là gói trả phí</b>, và chúng tôi chưa thấy nguồn nào ghi org miễn phí có sẵn. Vì vậy ở đây bạn tự làm việc của nó trong Data 360, còn agent của bạn đóng vai agent ngân sách của nó.",
      "The steps come from Salesforce documentation read on 31 December 2026. Nobody has run them, or the two Apex classes, in an org for this page yet. If something differs, copy your result for Claude and ask.|Các bước lấy từ tài liệu Salesforce, đọc ngày 31/12/2026. Chưa ai chạy thử các bước này, cũng như hai class Apex, trên org cho trang này. Thấy khác thì copy kết quả gửi Claude để hỏi.",
      "This page cannot see your org. Answers and progress stay in this browser only.|Trang này không nhìn thấy org của bạn. Câu trả lời và tiến độ chỉ lưu trong trình duyệt này.",
    ],
    map: "together.html",
    where: {
      any: "Setup check|Kiểm tra org",
      data: "Data 360: the shared ground|Data 360: nền dữ liệu chung",
      app: "Personalization: chooses|Personalization: chọn",
      agent: "Agentforce: talks and acts|Agentforce: nói chuyện và làm việc",
      mi: "Intelligence: counts|Intelligence: đếm",
      man: "You: decide|Bạn: quyết định",
    },
    labs: [
      {
        id: "ready", where: "any", name: "Is everything in place?|Đã đủ đồ nghề chưa?",
        goal: "Check what the Personalization lab left behind, and turn on Agentforce.|Kiểm tra những gì lab Personalization để lại, rồi bật Agentforce.",
        need: "The same org as in the Personalization lab, as System Administrator.|Đúng org đã dùng ở lab Personalization, với quyền System Administrator.",
        steps: [
          "In the Personalization lab, see that <a href=\"" + LAB + "api\">lab 11</a> and <a href=\"" + LAB + "shop\">lab 15</a> have passed. Lab 11 proves that the recommender answers. Lab 15 connects the shop.|Trong lab Personalization, xem <a href=\"" + LAB + "api\">bài 11</a> và <a href=\"" + LAB + "shop\">bài 15</a> đã đạt chưa. Bài 11 chứng tỏ recommender trả lời được. Bài 15 nối shop với org.",
          "In your org, click the gear and choose <b>Setup</b>. In Quick Find, type <code>Einstein Setup</code>, open it, and turn on <b>Turn on Einstein</b> if it is off.|Trong org, bấm bánh răng, chọn <b>Setup</b>. Ở ô Quick Find gõ <code>Einstein Setup</code>, mở ra và bật <b>Turn on Einstein</b> nếu đang tắt.",
          "Refresh the page. In Quick Find, type <code>Agent</code> and open <b>Agentforce Agents</b>. Turn on <b>Agentforce</b> if there is a switch.|Tải lại trang. Trong Quick Find gõ <code>Agent</code>, mở <b>Agentforce Agents</b>. Nếu có công tắc <b>Agentforce</b> thì bật lên.",
          "Open the App Launcher, type <code>Agent</code>, and see if <b>Agentforce Studio</b> is there.|Mở App Launcher, gõ <code>Agent</code>, xem có <b>Agentforce Studio</b> không.",
        ],
        out: "Both old labs have passed, and Agentforce Studio opens.|Hai bài cũ đều đạt, và mở được Agentforce Studio.",
        checks: [
          { kind: "pick", q: "Did lab 11 (the API answers) pass?|Bài 11 (API trả lời) đã đạt chưa?", opts: [["Yes|Rồi", true], ["No|Chưa", false]] },
          { kind: "pick", q: "Did lab 15 (the shop is connected) pass?|Bài 15 (shop đã kết nối) đã đạt chưa?", opts: [["Yes|Rồi", true], ["No|Chưa", false]] },
          { kind: "pick", q: "Does Agentforce Studio open?|Mở được Agentforce Studio không?", opts: [["Yes|Có", true], ["No|Không", false]] },
        ],
        route: function (v) {
          if (v[0] !== 0) return { ok: false, text: "Go back to the Personalization lab first. The agent will ask your recommender, so the recommender has to answer.|Quay lại lab Personalization trước. Agent sẽ hỏi recommender của bạn, nên recommender phải trả lời được đã." };
          if (v[1] !== 0) return { ok: false, text: "Do lab 15 of the Personalization lab first: without the shop there is no Lan.|Làm bài 15 của lab Personalization trước: chưa có shop thì chưa có Lan." };
          if (v[2] !== 0) return { ok: true, text: "You can do most of this lab. Skip labs 7 and 11, which need an agent, and run the test code of labs 6 and 10 yourself instead: you then play the agent. Lab 8 then needs only lab 4.|Bạn vẫn làm được phần lớn lab này. Bỏ qua bài 7 và bài 11 vì cần có agent, và tự chạy đoạn code thử ở bài 6 và bài 10: lúc đó bạn đóng vai agent. Bài 8 khi đó chỉ cần bài 4." };
          return { ok: true, text: "Everything is there. Your org can play the whole story.|Đủ cả rồi. Org của bạn diễn được trọn câu chuyện." };
        },
        fixes: [["There is no Einstein Setup or Agentforce Studio|Không có Einstein Setup hoặc Agentforce Studio", "The org has no Agentforce licence. Trailhead promises Data 360 and Marketing Cloud Next for the playground of the Personalization lab, but does not mention Agentforce.|Org không có license Agentforce. Trailhead ghi playground của lab Personalization có Data 360 và Marketing Cloud Next, nhưng không nhắc tới Agentforce."]],
        src: [["Help: Set Up Einstein Generative AI", HELP + "ai.generative_ai_enable.htm"], AGENT],
      },
      {
        id: "tents", where: "data", name: "Put family tents on the shelf|Nhập thêm lều gia đình",
        goal: "Lan’s brother has a family of four, but the shop only has a two-person tent. Add three bigger ones.|Nhà em trai Lan có bốn người, mà shop chỉ có lều hai người. Nhập thêm ba cái lớn hơn.",
        need: "Lab 1 passed.|Bài 1 đạt.",
        files: ["lab_flow_products.csv"],
        steps: [
          "Upload the file as in <a href=\"" + LAB + "products\">Personalization lab 3</a>: Data Cloud → <b>Data Streams</b> → <b>New</b> → <b>File Upload</b>. Name and API name: <code>lab_flow_products</code>. Category: <b>Other</b>. Primary key: <code>product_id</code>. Check that price is a Number.|Upload file như <a href=\"" + LAB + "products\">bài 3 lab Personalization</a>: Data Cloud → <b>Data Streams</b> → <b>New</b> → <b>File Upload</b>. Tên và API name: <code>lab_flow_products</code>. Category: <b>Other</b>. Primary key: <code>product_id</code>. Kiểm tra price có kiểu Number.",
          "Map it to <b>Goods Product</b> as in <a href=\"" + LAB + "map\">Personalization lab 4</a>. The fields you added then are still there, so you only connect the six pairs.|Map sang <b>Goods Product</b> như <a href=\"" + LAB + "map\">bài 4 lab Personalization</a>. Các field thêm hồi đó vẫn còn, nên giờ chỉ cần nối sáu cặp.",
          "Make sure that <code>category</code> is connected to <b>Category</b>. The agent will search by this field.|Nhớ nối <code>category</code> với <b>Category</b>. Agent sẽ tìm theo field này.",
          "Run the SQL in the Query Editor.|Chạy SQL trong Query Editor.",
        ],
        input: [["Mapping|Bảng nối", "product_id    ->  Goods Product Id\nproduct_name  ->  Product Name\ncategory      ->  Category\nprice         ->  Price\nimage_url     ->  Image URL\nproduct_url   ->  Product URL"],
          ["SQL|SQL", "SELECT ssot__Id__c, Price__c\nFROM ssot__GoodsProduct__dlm\nWHERE Category__c = 'Tents' AND ssot__Id__c LIKE 'LAB-%'\nORDER BY Price__c", "Your own fields may have slightly different API names. Pick them from the list on the left.|API name của field bạn tự tạo có thể hơi khác. Chọn trong danh sách bên trái."]],
        out: "Four tents: the old one and three new ones.|Bốn cái lều: một cũ, ba mới.",
        outTable: [["product_id", "price"], ["LAB-TENT", 189], ["LAB-DOME", 259], ["LAB-FAMILY", 349], ["LAB-TUNNEL", 429]],
        checks: [{ kind: "table", q: "Paste the four rows|Dán bốn dòng kết quả", want: { "LAB-TENT": [189], "LAB-DOME": [259], "LAB-FAMILY": [349], "LAB-TUNNEL": [429] } }],
        fixes: [["Only LAB-TENT appears|Chỉ thấy LAB-TENT", "The new stream is not mapped yet, or category is not connected. It can also need a few minutes.|Stream mới chưa map, hoặc category chưa nối. Cũng có thể cần chờ vài phút."]],
        src: [UPLOAD],
      },
      {
        id: "orders", where: "data", name: "Load the orders everyone shares|Nạp file đơn hàng dùng chung",
        goal: "These 34 orders are the heart of the lab. Personalization will read what was bought, and the ad report will read which ad brought the customer.|34 đơn hàng này là trung tâm của cả lab. Personalization sẽ đọc khách mua món gì, còn báo cáo quảng cáo đọc quảng cáo nào đưa khách tới.",
        need: "Lab 2 passed.|Bài 2 đạt.",
        files: ["lab_flow_orders.csv"],
        steps: [
          "Upload the file as in <a href=\"" + LAB + "sales\">Personalization lab 5</a>. API name <code>lab_flow_orders</code>, Category <b>Engagement</b>, Event time <code>event_time</code>, Primary key <code>event_id</code>. The columns quantity, unit_price and line_total must be Number.|Upload file như <a href=\"" + LAB + "sales\">bài 5 lab Personalization</a>. API name <code>lab_flow_orders</code>, Category <b>Engagement</b>, Event time <code>event_time</code>, Primary key <code>event_id</code>. Các cột quantity, unit_price, line_total phải là Number.",
          "Map it to <b>Sales Order Product Engagement</b> with the pairs under Input. This is Personalization’s part. The column <code>ad</code> has no place there, so leave it: the report will read it from the raw table. The relationship to Goods Product already exists, so do not create it again.|Map sang <b>Sales Order Product Engagement</b> theo các cặp ở mục Input. Đây là phần của Personalization. Cột <code>ad</code> không có chỗ trong object này nên cứ để đó, báo cáo sẽ đọc nó từ bảng gốc. Quan hệ với Goods Product đã có sẵn, không tạo lại.",
          "Run the SQL.|Chạy SQL.",
          "Now bring Personalization up to date, in this order. First, Data Cloud → <b>Calculated Insights</b> → menu of <b>Lab Top Sellers</b> → <b>Publish Now</b>, and wait for Success.|Giờ cập nhật cho Personalization, đúng thứ tự này. Đầu tiên: Data Cloud → <b>Calculated Insights</b> → menu của <b>Lab Top Sellers</b> → <b>Publish Now</b>, chờ tới Success.",
          "Then open <b>Data Graphs</b> → <b>Lab Products</b> and refresh it. If your org has no refresh button, wait until its next scheduled refresh.|Sau đó mở <b>Data Graphs</b> → <b>Lab Products</b> và cho nó refresh. Nếu org không có nút refresh thì chờ tới lần tự refresh kế tiếp.",
        ],
        input: [["Mapping|Bảng nối", "event_id    ->  Sales Order Product Engagement Id\nevent_time  ->  Engagement Date Time\ndevice_id   ->  Individual\norder_id    ->  Product Order Engagement\nproduct_id  ->  Product\nquantity    ->  Ordered Quantity\nline_total  ->  Total Line Amount\nunit_price  ->  (not mapped)\nad          ->  (not mapped)"],
          ["SQL|SQL", "SELECT COUNT(*) AS orders, SUM(line_total__c) AS revenue\nFROM lab_flow_orders__dll"]],
        out: "One row with two numbers. After the refresh, Lab Products also knows how many of the new tents were sold.|Một dòng gồm hai con số. Sau khi refresh, Lab Products biết thêm số lượng bán của các lều mới.",
        outTable: [["orders", "revenue"], [34, 11106]],
        checks: [
          { kind: "num", q: "orders|orders", want: 34, traps: [[3, "The primary key is ad or product_id. It must be event_id, or later rows replace earlier ones.|Primary key đang là ad hoặc product_id. Phải là event_id, nếu không dòng sau đè dòng trước."], [68, "The file was loaded twice.|File bị nạp hai lần."]] },
          { kind: "num", q: "revenue|revenue", want: 11106 },
          { kind: "pick", q: "You skip steps 4 and 5. What goes wrong?|Nếu bỏ qua bước 4 và 5 thì sai ở đâu?", opts: [
            ["The ad report is wrong|Báo cáo quảng cáo sai", false, "The report reads the raw table directly, so it is right at once.|Báo cáo đọc thẳng bảng gốc nên đúng ngay."],
            ["The recommender does not know that the new tents sell|Recommender không biết lều mới đang bán chạy", true, "Right. It reads the graph, and the graph reads the insight.|Đúng. Nó đọc graph, còn graph đọc insight."],
            ["Nothing|Không sao cả", false, "The recommender would still see zero sales for the new tents.|Recommender sẽ vẫn thấy các lều mới chưa bán được cái nào."]] },
        ],
        fixes: [["No refresh button on the graph|Graph không có nút refresh", "Look in the menu at the end of its row and on its own page. Otherwise wait for the refresh interval you left unchanged when you built it.|Tìm ở menu cuối dòng và trong trang của graph. Không có thì chờ theo refresh interval bạn đã giữ nguyên lúc dựng."]],
        src: [UPLOAD],
      },
      {
        id: "web", where: "app", name: "Lan browses the shop|Lan dạo shop",
        goal: "The first scene. The web recommender shows best sellers, and Lan looks at a backpack. Her visit is saved in your org.|Cảnh đầu tiên. Web recommender hiện hàng bán chạy, còn Lan xem ba lô. Lượt xem đó được lưu vào org của bạn.",
        need: "Lab 3 passed.|Bài 3 đạt.",
        steps: [
          "Nothing to create here. You reuse the point <b>Lab Homepage Recs</b> and its decision from <a href=\"" + LAB + "point\">Personalization lab 10</a>. That decision must be <b>Live</b> and use <b>Lab Best Sellers</b>.|Bài này không phải tạo gì mới. Bạn dùng lại point <b>Lab Homepage Recs</b> và decision của nó từ <a href=\"" + LAB + "point\">bài 10 lab Personalization</a>. Decision đó phải đang <b>Live</b> và dùng <b>Lab Best Sellers</b>.",
          "Open <a href=\"../shop/?flow\" target=\"_blank\">the shop with the new tents</a> in the browser you used in Personalization lab 15. In Settings, the point for products must be <code>Lab_Homepage_Recs</code>. If you changed it, for example for the experiment, change it back and click <b>Save and connect</b>.|Mở <a href=\"../shop/?flow\" target=\"_blank\">shop có lều mới</a> bằng trình duyệt đã dùng ở bài 15 lab Personalization. Trong phần Cài đặt, point trả về sản phẩm phải là <code>Lab_Homepage_Recs</code>. Nếu bạn từng đổi, ví dụ để xem thử nghiệm A/B, thì đổi lại rồi bấm <b>Lưu và kết nối</b>.",
          "You are Lan now. Click <b>Become a new visitor</b>, open <b>Join</b>, and sign up as Lan. Then open the 40 L backpack twice.|Giờ bạn là Lan. Bấm <b>Thành khách mới</b>, vào <b>Đăng ký</b> và đăng ký tên Lan. Rồi mở ba lô 40 L hai lần.",
          "Click <b>Copy Device ID</b> and keep it in a note. The agent will use it in lab 6, so that the shop and the chat talk about the same Lan.|Bấm <b>Copy Device ID</b> và lưu vào ghi chú. Agent sẽ dùng nó ở bài 6, để shop và khung chat cùng nói về một Lan.",
          "Go to the home page and type the product codes of the first row into the check.|Về trang chủ, gõ mã các sản phẩm ở hàng đầu tiên vào ô kiểm tra.",
        ],
        input: [["Point in the shop’s settings|Point trong phần Cài đặt của shop", "Lab_Homepage_Recs"]],
        out: "The first row says “Chosen by Salesforce”. The new family tent is already in second place, thanks to the orders of lab 3. If your row is shorter, compare only what you see.|Hàng đầu tiên ghi “Do Salesforce chọn”. Lều gia đình mới đã đứng thứ hai, nhờ các đơn hàng ở bài 3. Nếu hàng của bạn ngắn hơn thì chỉ so phần nhìn thấy.",
        outTable: [["Position|Vị trí", "product_id", "units"], [1, "LAB-TENT", 21], [2, "LAB-FAMILY", 18], [3, "LAB-LAMP", 17], [4, "LAB-PACK", 14], [5, "LAB-DOME", 12]],
        checks: [
          Object.assign({ kind: "order", q: "Type the codes of the first row, in order. The first five are enough (LAB-…)|Gõ các mã ở hàng đầu tiên, theo thứ tự. Năm mã đầu là đủ (LAB-…)" }, HOME),
          { kind: "text", q: "Lan’s Device ID|Device ID của Lan", want: /^[A-Za-z0-9_-]{8,}$/, traps: [[/^lab-visitor/i, "That is the made-up visitor of the old lab. Copy the ID from the shop.|Đó là khách tự đặt ra ở lab cũ. Hãy copy ID từ shop."]] },
        ],
        fixes: [
          ["The lamp is second and no family tent is there|Đèn đứng thứ hai, không có lều gia đình", "The graph has not been refreshed since lab 3. Repeat steps 4 and 5 there, in that order.|Graph chưa refresh từ sau bài 3. Làm lại bước 4 và 5 của bài đó, đúng thứ tự."],
          ["Still “Default content of the shop”|Vẫn ghi “Nội dung mặc định của shop”", "Check the point name in Settings, and that the decision is Live.|Kiểm tra tên point trong Cài đặt, và decision đã Live chưa."],
        ],
        src: [POINTS],
      },
      {
        id: "asked", where: "app", name: "Let a request steer the recommender|Cho lời khách hỏi lái recommender",
        goal: "Lan looked at backpacks, but she will ask for a tent. What she says now must win. So build a recommender with a blank in its filter, which the agent fills in during the chat.|Lan vừa xem ba lô, nhưng sắp hỏi mua lều. Lời khách nói lúc này phải được ưu tiên. Vì vậy bạn dựng một recommender có chỗ trống trong bộ lọc, để agent điền vào ngay lúc chat.",
        need: "Lab 4 passed.|Bài 4 đạt.",
        steps: [
          "Personalization → <b>Recommenders</b> → <b>New Recommender</b>. Same data as in <a href=\"" + LAB + "recommender\">Personalization lab 8</a>: default, <b>RT Profile</b>, <b>Lab Products</b>. Rule-based, sorted by Lab Top Sellers → total_sold_units, <b>Descending</b>. Do not add the price condition of that lab.|Personalization → <b>Recommenders</b> → <b>New Recommender</b>. Dữ liệu như <a href=\"" + LAB + "recommender\">bài 8 lab Personalization</a>: default, <b>RT Profile</b>, <b>Lab Products</b>. Loại rule-based, xếp theo Lab Top Sellers → total_sold_units, <b>Descending</b>. Không thêm điều kiện giá của bài đó.",
          "On the Filters page click <b>Add Condition</b>: Direct Attributes → <b>Category</b>. Filter type: <b>Static</b>. Operator: <b>Matches</b>. Value: <code>{!category}</code>, with the braces and the exclamation mark. This is the blank, and the only condition.|Ở trang Filters bấm <b>Add Condition</b>: Direct Attributes → <b>Category</b>. Filter type: <b>Static</b>. Operator: <b>Matches</b>. Value: <code>{!category}</code>, đủ ngoặc nhọn và dấu chấm than. Đây chính là chỗ trống, và là điều kiện duy nhất.",
          "Name it <code>Lab Asked For</code> and save. Wait until it is ready.|Đặt tên <code>Lab Asked For</code> rồi lưu. Chờ tới khi nó sẵn sàng.",
          "Create a new point named <code>Lab Chat Recs</code>, with the same settings as the point in <a href=\"" + LAB + "point\">Personalization lab 10</a> (steps 1 and 2 only). Set <b>Maximum Number of Recommendations to Return</b> to <code>4</code>, because the shop has four tents. Do not add <b>Lab Best Sellers for Everyone</b> here.|Tạo point mới tên <code>Lab Chat Recs</code>, các thiết lập giống point ở <a href=\"" + LAB + "point\">bài 10 lab Personalization</a> (chỉ làm bước 1 và 2). Đặt <b>Maximum Number of Recommendations to Return</b> là <code>4</code>, vì shop có bốn cái lều. Không thêm <b>Lab Best Sellers for Everyone</b> vào đây.",
          "In its <b>Related</b> tab, create <b>one</b> decision: name <code>Lab Chat Decision</code>, state <b>Live</b>, recommender <b>Lab Asked For</b>, Recs Header <code>For your trip</code>, targeting <b>Always</b>. This point has only this decision.|Trong tab <b>Related</b> của nó, tạo <b>đúng một</b> decision: tên <code>Lab Chat Decision</code>, trạng thái <b>Live</b>, recommender <b>Lab Asked For</b>, Recs Header <code>For your trip</code>, targeting <b>Always</b>. Point này chỉ có một decision đó.",
          "Run the command in Terminal with your own Tenant Endpoint, as in <a href=\"" + LAB + "api\">Personalization lab 11</a>. Look at the word <code>category</code> in it: that fills the blank.|Chạy lệnh trong Terminal với Tenant Endpoint của bạn, như <a href=\"" + LAB + "api\">bài 11 lab Personalization</a>. Để ý chữ <code>category</code> trong lệnh: nó điền vào chỗ trống.",
          "Then delete <code>,\"category\":\"Tents\"</code> from the command and run it again. Watch what happens to the list.|Sau đó xoá <code>,\"category\":\"Tents\"</code> khỏi lệnh rồi chạy lại. Xem danh sách thay đổi ra sao.",
        ],
        input: [["Filter value|Giá trị bộ lọc", "{!category}"], ["Recommender name|Tên recommender", "Lab Asked For"], ["Point name|Tên point", "Lab Chat Recs"],
          ["Command|Lệnh", 'curl -X POST "https://YOUR_TENANT_ENDPOINT/personalization/decisions" \\\n  -H "content-type: application/json" \\\n  -d \'{"context":{"individualId":"lab-visitor-1","dataspace":"default","category":"Tents"},"personalizationPoints":[{"name":"Lab_Chat_Recs"}]}\'']],
        out: "With the category: four tents and nothing else. Without it: the lamp comes back in third place, because Salesforce drops a filter whose blank is not filled.|Có category: đúng bốn cái lều. Không có category: đèn quay lại ở vị trí thứ ba, vì Salesforce bỏ luôn bộ lọc khi chỗ trống không được điền.",
        outTable: [["Position|Vị trí", "product_id", "units"], [1, "LAB-TENT", 21], [2, "LAB-FAMILY", 18], [3, "LAB-DOME", 12], [4, "LAB-TUNNEL", 4]],
        checks: [
          {
            kind: "json", q: "Paste the answer with the category|Dán câu trả lời khi có category",
            test: function (o, tools) {
              var p = o.personalizations && o.personalizations[0];
              if (!o.personalizations) return { ok: false, text: "This JSON has no personalizations, so it is not a decision. Check the address and the point name.|JSON này không có personalizations, nên chưa phải kết quả quyết định. Kiểm tra địa chỉ và tên point." };
              if (!p) return { ok: false, text: "No decision was used. Check that it is Live and that the point is Lab_Chat_Recs.|Chưa có decision nào được dùng. Kiểm tra decision đã Live và point là Lab_Chat_Recs." };
              if (p.personalizationPointName && p.personalizationPointName !== "Lab_Chat_Recs") return { ok: false, text: "This answer belongs to another point: " + p.personalizationPointName + ".|Đây là kết quả của point khác: " + p.personalizationPointName + "." };
              if (p.attributes && Object.keys(p.attributes).some(function (k) { return p.attributes[k] === "Bestsellers right now"; })) return { ok: false, text: "The header “Bestsellers right now” belongs to the decision of the home page. Lab Chat Recs must have only one decision, the one that uses Lab Asked For. Delete the other one from this point.|Tiêu đề “Bestsellers right now” là của decision ở trang chủ. Lab Chat Recs chỉ được có một decision, là cái dùng Lab Asked For. Xoá decision còn lại khỏi point này." };
              if (!p.data || !p.data.length) return { ok: false, text: "The point answers, but finds no product. The value must be spelled like in the file: Tents.|Point có trả lời nhưng không tìm thấy sản phẩm. Giá trị phải viết giống trong file: Tents." };
              return tools.order(TENTS, p.data.map(function (x) { return JSON.stringify(x); }).join("\n"));
            },
          },
          { kind: "pick", q: "The agent forgets to send the category. What does Lan see?|Agent quên gửi category. Lan sẽ thấy gì?", opts: [
            ["An error message|Một thông báo lỗi", false, "There is no error, which makes this hard to notice.|Không có lỗi nào cả, nên rất khó nhận ra."],
            ["Best sellers of every kind, lamps included|Hàng bán chạy đủ loại, có cả đèn", true, "Right. The answer looks fine but ignores her request. Always test this case.|Đúng. Câu trả lời trông vẫn ổn nhưng không đúng thứ Lan hỏi. Trường hợp này lúc nào cũng phải thử."],
            ["Nothing at all|Không thấy gì", false, "The filter is dropped, not the products.|Thứ bị bỏ là bộ lọc, không phải sản phẩm."]] },
        ],
        fixes: [
          ["The point has two decisions|Point có hai decision", "Only one of them answers, and both target everyone, so the wrong one can win every time. In Lab Chat Recs, delete Lab Best Sellers for Everyone. Keep it in Lab Homepage Recs.|Mỗi lần chỉ một decision trả lời. Cả hai đều áp dụng cho mọi khách, nên cái sai có thể thắng mãi. Trong Lab Chat Recs, xoá Lab Best Sellers for Everyone. Trong Lab Homepage Recs thì giữ nguyên."],
          ["You get lamps although category is in the command|Có category trong lệnh mà vẫn ra đèn", "Compare the spelling with {!category}, and check that it stands inside context. The Help page says the value comes from the context of the request, but shows no full example.|So cách viết với {!category}, và kiểm tra nó nằm trong context. Trang Help ghi giá trị lấy từ context của yêu cầu, nhưng không có ví dụ đầy đủ."],
          ["There are fewer than four tents|Có ít hơn bốn cái lều", "Edit the point Lab Chat Recs and set Maximum Number of Recommendations to Return to 4. Three tents in the right order also pass. Still too few? Refresh the graph again.|Sửa point Lab Chat Recs, đặt Maximum Number of Recommendations to Return là 4. Ba lều đúng thứ tự vẫn đạt. Vẫn thiếu thì refresh graph lần nữa."],
        ],
        src: [FILTER, API, POINTS],
      },
      {
        id: "bridge", where: "agent", name: "Build the bridge to the agent|Bắc cầu cho agent",
        goal: "An agent can only do what its actions allow. This action lets it send your command of lab 5 by itself. It is a short piece of code that you paste.|Agent chỉ làm được những gì action cho phép. Action này cho nó tự gửi đúng lệnh ở bài 5. Đây là một đoạn code ngắn, bạn chỉ cần dán vào.",
        need: "Lab 5 passed. You have Lan’s Device ID from lab 4.|Bài 5 đạt. Có Device ID của Lan ở bài 4.",
        steps: [
          "Salesforce blocks calls to unknown addresses, so allow this one. Setup → Quick Find <code>Remote Site Settings</code> → <b>New Remote Site</b>. Name: <code>LabPersonalization</code>. URL: <code>https://</code> followed by your Tenant Endpoint. Save.|Salesforce chặn mọi lệnh gọi ra địa chỉ lạ, nên phải cho phép địa chỉ này. Setup → Quick Find <code>Remote Site Settings</code> → <b>New Remote Site</b>. Tên: <code>LabPersonalization</code>. URL: <code>https://</code> cộng với Tenant Endpoint của bạn. Lưu.",
          "Setup → Quick Find <code>Apex Classes</code> → <b>New</b>. Paste the class from Input.|Setup → Quick Find <code>Apex Classes</code> → <b>New</b>. Dán class ở mục Input vào.",
          "Near the top, replace <code>YOUR_TENANT_ENDPOINT</code> with the address, without https://. Replace <code>YOUR_DEVICE_ID</code> with Lan’s Device ID. Save.|Ở gần đầu, thay <code>YOUR_TENANT_ENDPOINT</code> bằng địa chỉ, không có https://. Thay <code>YOUR_DEVICE_ID</code> bằng Device ID của Lan. Lưu.",
          "Test it without an agent. Click the gear → <b>Developer Console</b> → Debug → <b>Open Execute Anonymous Window</b>. Paste the test code, tick <b>Open Log</b>, and click <b>Execute</b>.|Thử khi chưa có agent. Bấm bánh răng → <b>Developer Console</b> → Debug → <b>Open Execute Anonymous Window</b>. Dán code thử, đánh dấu <b>Open Log</b> rồi bấm <b>Execute</b>.",
          "In the log, tick <b>Debug Only</b>. Double-click the line, then copy the whole text into the check.|Trong log, đánh dấu <b>Debug Only</b>. Bấm đúp vào dòng đó rồi copy toàn bộ chữ vào ô kiểm tra.",
        ],
        input: [["Apex class LabRecommend|Class Apex LabRecommend", APEX_SHOP], ["Test code|Code thử", "LabRecommend.Ask ask = new LabRecommend.Ask();\nask.category = 'Tents';\nSystem.debug(LabRecommend.run(new List<LabRecommend.Ask>{ ask })[0].products);"]],
        out: "The same tents as in lab 5, now fetched from inside Salesforce.|Đúng những cái lều của bài 5, nhưng giờ được lấy từ bên trong Salesforce.",
        checks: [Object.assign({ kind: "order", q: "Paste the line from the log|Dán dòng log" }, TENTS)],
        fixes: [
          ["Unauthorized endpoint|Báo Unauthorized endpoint", "The remote site URL and the address in the class are not the same.|URL trong Remote Site và địa chỉ trong class không giống nhau."],
          ["The line starts with ERROR|Dòng log bắt đầu bằng ERROR", "Salesforce answered with a problem, and its text follows. Usually it is the address or the point name.|Salesforce có trả lời nhưng báo lỗi, nội dung nằm ngay sau đó. Thường là do địa chỉ hoặc tên point."],
        ],
        src: [API, ["Apex guide: InvocableMethod", "https://developer.salesforce.com/docs/atlas.en-us.apexcode.meta/apexcode/apex_classes_annotation_InvocableMethod.htm"]],
      },
      {
        id: "agent", where: "agent", name: "Lan asks the agent|Lan hỏi agent",
        goal: "Now build the agent. It listens, turns Lan’s sentence into a category, asks Personalization, and checks that the tent is big enough.|Giờ dựng agent. Nó lắng nghe, đổi câu nói của Lan thành nhóm hàng, hỏi Personalization, rồi kiểm tra lều có đủ chỗ không.",
        need: "Lab 6 passed.|Bài 6 đạt.",
        steps: [
          "App Launcher → <b>Agentforce Studio</b> → <b>Agents</b> → <b>New Agent</b>. Choose an <b>Agentforce Employee agent</b> template: it runs as you, so it needs no extra user. Name it <code>Lab Camp Helper</code> and click <b>Let’s Go</b>.|App Launcher → <b>Agentforce Studio</b> → <b>Agents</b> → <b>New Agent</b>. Chọn template <b>Agentforce Employee agent</b>: loại này chạy bằng quyền của bạn nên không cần tạo thêm user. Đặt tên <code>Lab Camp Helper</code> rồi bấm <b>Let’s Go</b>.",
          "In the Explorer on the left, click the plus next to <b>Subagents</b> → <b>New Subagent</b>. A subagent is one job of the agent; older pages call it a topic. Enter the name and description from Input, then <b>Create and Open</b>.|Ở khung Explorer bên trái, bấm dấu cộng cạnh <b>Subagents</b> → <b>New Subagent</b>. Subagent là một mảng việc của agent, tài liệu cũ gọi là topic. Nhập tên và mô tả ở mục Input rồi bấm <b>Create and Open</b>.",
          "In the subagent click <b>Add action</b> → <b>Create a custom action</b>. Name: <code>Recommend Products</code>. Description: <code>Finds products of one category for the customer</code>. Click <b>Create and Open</b>.|Trong subagent, bấm <b>Add action</b> → <b>Create a custom action</b>. Tên: <code>Recommend Products</code>. Mô tả: <code>Finds products of one category for the customer</code>. Bấm <b>Create and Open</b>.",
          "Reference Action Type: <b>Apex</b>. Reference Action: <b>Lab Recommend Products</b>. For the input Category, tick <b>Require Input to execute action</b>. Save.|Reference Action Type: <b>Apex</b>. Reference Action: <b>Lab Recommend Products</b>. Ở input Category, đánh dấu <b>Require Input to execute action</b>. Lưu.",
          "Go back to the subagent and paste the instructions. Save.|Quay lại subagent, dán phần hướng dẫn vào. Lưu.",
          "Open <b>Preview</b> and choose <b>Live Test</b>. In Simulate the action does not really run. Write Lan’s sentence.|Mở <b>Preview</b> và chọn <b>Live Test</b>. Ở chế độ Simulate, action không chạy thật. Gõ câu của Lan.",
          "Copy the agent’s answer into the check. Then look at the steps of the agent and find the category it sent.|Copy câu trả lời của agent vào ô kiểm tra. Rồi xem các bước agent đã làm, tìm category nó đã gửi.",
        ],
        input: [["Subagent name|Tên subagent", "Shop Helper"], ["Subagent description|Mô tả subagent", "Helps a shop customer choose camping products. Use it whenever someone looks for something to buy, for themselves or as a gift."],
          ["Instructions|Hướng dẫn", "1. Work out which category the customer wants now: Tents, Bags, Lights, Kitchen, Sleep, Furniture, Clothing or Water. Use what they say in this chat, not what they looked at before.\n2. If the category is not clear, ask one short question.\n3. Run Recommend Products with that category. Never suggest a product that is not in its answer.\n4. The number at the end of a tent's name is how many people it holds. Leave out tents that are too small.\n5. Reply with at most two products, best first: the product name exactly as written, the price in US dollars, and one reason that fits the request."],
          ["Lan’s sentence|Câu của Lan", "I am looking for a tent for my brother. They are a family of four."]],
        out: "The agent sends Tents, and suggests the Family tent for 4 ($349) and perhaps the Pop-up tent for 4 ($259). It leaves out the two-person tent, although that one sells best. The wording differs each time.|Agent gửi đi Tents, rồi gợi ý Family tent for 4 ($349) và có thể thêm Pop-up tent for 4 ($259). Nó bỏ lều hai người dù món đó bán chạy nhất. Lời văn mỗi lần một khác.",
        checks: [
          { kind: "text", q: "Paste the agent’s answer|Dán câu trả lời của agent", want: /Family tent for 4/i, traps: [[/lamp|backpack/i, "The agent did not send the category, or it followed the backpacks. Look at the input of the action in Preview.|Agent chưa gửi category, hoặc đi theo chuyện ba lô. Xem input của action trong Preview."], [/two-person/i, "That tent is too small for four. Check instruction 4.|Lều đó quá nhỏ cho bốn người. Xem lại hướng dẫn số 4."], [/tent/i, "This does not name the Family tent for 4. Did the action run? In Simulate the products are made up.|Chưa có tên Family tent for 4. Action đã chạy chưa? Ở Simulate, sản phẩm là do nó tự nghĩ ra."]] },
          { kind: "text", q: "Which category did the agent send?|Agent đã gửi category nào?", want: /^"?tents"?$/i, traps: [[/tent/i, "Nearly. The filter compares with the file, where it is Tents.|Gần đúng. Bộ lọc so với trong file, ở đó ghi là Tents."]] },
          { kind: "pick", q: "Who dropped the two-person tent?|Ai đã loại cái lều hai người?", opts: [
            ["Personalization|Personalization", false, "It returned that tent first, because it sells best.|Nó trả về lều đó ở vị trí đầu, vì bán chạy nhất."],
            ["The agent|Agent", true, "Right. Only the agent heard “a family of four”. Personalization chose from the shelf, and the agent checked against the conversation.|Đúng. Chỉ agent nghe được “nhà bốn người”. Personalization chọn từ kệ hàng, còn agent đối chiếu với cuộc trò chuyện."],
            ["Data 360|Data 360", false, "It keeps the data and makes no choice.|Nó giữ dữ liệu chứ không chọn gì cả."]] },
        ],
        fixes: [
          ["Lab Recommend Products is not in the list|Không thấy Lab Recommend Products", "Save the Apex class without errors, then reload the builder.|Lưu class Apex không còn lỗi, rồi tải lại builder."],
          ["The agent answers without the action|Agent trả lời mà không chạy action", "Name the action in instruction 3: delete the words Recommend Products there, type @, choose Actions, and pick it.|Gắn thẳng action vào hướng dẫn số 3: xoá chữ Recommend Products ở đó, gõ @, chọn Actions rồi chọn nó."],
        ],
        src: [AGENT, BUILDER, ["Help: Understand User Intent", HELP + "ai.copilot_actions_ref_persnl_understand_user_intent.htm"]],
      },
      {
        id: "buy", where: "data", name: "Lan buys the tent|Lan mua lều",
        goal: "Lan takes the agent’s advice. Follow her order from the shop into your org.|Lan nghe theo agent. Bạn theo dấu đơn hàng của Lan từ shop về tới org.",
        need: "Labs 4 and 7 passed.|Bài 4 và bài 7 đạt.",
        steps: [
          "In the browser of lab 4, open <a href=\"../shop/?p=LAB-FAMILY\" target=\"_blank\">the family tent</a>. The Device ID in the panel must be the one you gave to the agent.|Trong trình duyệt đã dùng ở bài 4, mở <a href=\"../shop/?p=LAB-FAMILY\" target=\"_blank\">lều gia đình</a>. Device ID trong bảng kết nối phải đúng là mã bạn đã đưa cho agent.",
          "Add it to the cart, open the cart, and buy. The shop shows an order number: copy it.|Thêm vào giỏ, mở giỏ hàng rồi bấm mua. Shop hiện mã đơn hàng: copy lại.",
          "Wait a few minutes. In your org open <b>Data Explorer</b> → <b>Data Lake Object</b> → the object of the Training stream that you used in <a href=\"" + LAB + "shop\">Personalization lab 15</a>. Look for Lan’s Device ID.|Chờ vài phút. Trong org mở <b>Data Explorer</b> → <b>Data Lake Object</b> → object của stream Training đã dùng ở <a href=\"" + LAB + "shop\">bài 15 lab Personalization</a>. Tìm Device ID của Lan.",
          "Read her rows by time. You can see the whole story: backpack, backpack, tent, cart, order.|Đọc các dòng của Lan theo thời gian. Bạn thấy trọn câu chuyện: ba lô, ba lô, lều, giỏ hàng, đơn hàng.",
        ],
        out: "Rows with Lan’s Device ID for LAB-PACK and LAB-FAMILY. The order number starts with LAB- and a long number.|Các dòng mang Device ID của Lan, có LAB-PACK và LAB-FAMILY. Mã đơn bắt đầu bằng LAB- rồi tới một dãy số dài.",
        checks: [
          { kind: "text", q: "The order number from the shop|Mã đơn hàng trên shop", want: /LAB-\d{12,}/, traps: [[/LAB-[A-Z]/, "That is a product code. The order number has only digits after LAB-.|Đó là mã sản phẩm. Mã đơn hàng chỉ có chữ số sau LAB-."]] },
          { kind: "tick", q: "In the org, with Lan’s Device ID, you see|Trong org, với Device ID của Lan, bạn thấy", items: ["the backpack she looked at (LAB-PACK)|ba lô Lan đã xem (LAB-PACK)", "the tent she bought (LAB-FAMILY)|lều Lan đã mua (LAB-FAMILY)"] },
          { kind: "pick", q: "Why must the shop and the agent use the same Device ID?|Vì sao shop và agent phải dùng chung một Device ID?", opts: [
            ["Otherwise the agent does not start|Nếu không thì agent không chạy", false, "It runs with any ID. Try lab-visitor-1.|Mã nào nó cũng chạy. Thử lab-visitor-1 là thấy."],
            ["Otherwise the org sees two different people|Nếu không thì org thấy hai người khác nhau", true, "Right. The advice would belong to one person and the order to another.|Đúng. Lời tư vấn thuộc về một người, còn đơn hàng thuộc về người khác."],
            ["It makes the answer faster|Để trả lời nhanh hơn", false, "It has nothing to do with speed.|Không liên quan tới tốc độ."]] },
        ],
        fixes: [["Nothing arrives|Không có gì gửi về", "Look at the shop’s panel: SDK Running, consent accepted, Purchase says To SDK. Then see the fixes of Personalization lab 15.|Xem bảng kết nối của shop: SDK ghi Đang chạy, đã đồng ý, Purchase ghi Vào SDK. Rồi xem phần cách sửa ở bài 15 lab Personalization."]],
        src: [["Developer guide: Integrate the Interactions SDK", DEV + "marketing/einstein-personalization/guide/integrate-salesforce-interactions-sdk.html"]],
      },
      {
        id: "report", where: "mi", name: "Which ad brought the money?|Quảng cáo nào ra tiền?",
        goal: "The weekend comes. Ad A and Ad B cost the same. Join their cost with the orders of lab 3 and see what one order costs. This is the job of Marketing Intelligence.|Cuối tuần đến. Quảng cáo A và B tốn tiền bằng nhau. Nối chi phí của chúng với đơn hàng ở bài 3 để xem mỗi đơn tốn bao nhiêu. Đây chính là việc của Marketing Intelligence.",
        need: "Lab 3 passed.|Bài 3 đạt.",
        files: ["lab_flow_ads.csv"],
        steps: [
          "Upload the file as a data stream. API name <code>lab_flow_ads</code>, Category <b>Other</b>, Primary key <code>row_id</code>. impressions, clicks and cost must be Number.|Upload file thành data stream. API name <code>lab_flow_ads</code>, Category <b>Other</b>, Primary key <code>row_id</code>. impressions, clicks, cost phải là Number.",
          "Run the first SQL. It adds up each file by ad, and only then joins the two.|Chạy câu SQL thứ nhất. Nó cộng từng file theo quảng cáo trước, sau đó mới nối hai bên.",
          "Run the second SQL. It shows what the customers of each ad bought.|Chạy câu SQL thứ hai. Nó cho biết khách của từng quảng cáo mua gì.",
        ],
        input: [["SQL 1: cost per order|SQL 1: chi phí cho mỗi đơn", REPORT],
          ["SQL 2: what they bought|SQL 2: họ mua gì", "SELECT product_id__c,\n  SUM(CASE WHEN ad__c = 'Ad A' THEN quantity__c ELSE 0 END) AS from_ad_a,\n  SUM(CASE WHEN ad__c = 'Ad B' THEN quantity__c ELSE 0 END) AS from_ad_b,\n  SUM(CASE WHEN ad__c = 'No ad' THEN quantity__c ELSE 0 END) AS no_ad\nFROM lab_flow_orders__dll\nGROUP BY product_id__c\nORDER BY from_ad_a DESC"]],
        out: "Ad B gets twice the clicks, but half the orders: $12 for each order instead of $6. From the second query: 14 of the 20 buyers from Ad A took the family tent (Ad B: 2 of 10).|Quảng cáo B được bấm gấp đôi nhưng chỉ có một nửa số đơn: $12 cho mỗi đơn, trong khi A chỉ $6. Từ câu thứ hai: 14 trong 20 khách của A mua lều gia đình (B: 2 trong 10).",
        outTable: [["ad", "clicks", "cost", "orders", "revenue", "cost_per_order"], ["Ad A", 240, 120, 20, 6440, 6], ["Ad B", 480, 120, 10, 3450, 12]],
        checks: [
          { kind: "table", q: "Paste the two rows of SQL 1|Dán hai dòng của SQL 1", want: { "Ad A": [240, 120, 20, 6440, 6], "Ad B": [480, 120, 10, 3450, 12] }, traps: [[{ "Ad A": [4800, 2400], "Ad B": [4800, 1200] }, "The files were joined before adding up, so every cost was counted once per order. Use the SQL as it is.|Hai file bị nối trước khi cộng, nên mỗi khoản chi bị đếm lặp theo từng đơn. Hãy dùng nguyên câu SQL."]] },
          { kind: "table", q: "Paste the three rows of SQL 2|Dán ba dòng của SQL 2", want: { "LAB-FAMILY": [14, 2, 2], "LAB-DOME": [6, 4, 2], "LAB-TUNNEL": [0, 4, 0] } },
          { kind: "num", q: "How many of the 34 orders are missing in SQL 1?|Trong 34 đơn, SQL 1 thiếu bao nhiêu đơn?", want: 4, traps: [[0, "20 + 10 is not 34.|20 + 10 chưa phải 34."]] },
          { kind: "pick", q: "Why are they missing?|Vì sao thiếu?", opts: [
            ["Those customers came without an ad|Các khách đó tự tới, không qua quảng cáo", true, "Right. Crediting them to an ad would make it look better than it is.|Đúng. Tính các đơn đó cho quảng cáo thì nó sẽ đẹp hơn thực tế."],
            ["The upload failed|Upload bị lỗi", false, "Lab 3 counted all 34.|Bài 3 đã đếm đủ 34."],
            ["They were paid later|Họ trả tiền sau", false, "The file says nothing about that. Look at the column ad.|File không nói gì về việc đó. Xem cột ad."]] },
        ],
        fixes: [["The query says the object does not exist|Báo không có object", "Pick lab_flow_orders and lab_flow_ads in the list on the left and use the names shown there. Lab 10 uses the same names.|Chọn lab_flow_orders và lab_flow_ads trong danh sách bên trái, dùng đúng tên hiện ở đó. Bài 10 cũng dùng các tên này."]],
        src: [UPLOAD, ["Data 360 SQL reference", DEV + "data/data-cloud-query-guide/references/dc-sql-reference/select.html"]],
      },
      {
        id: "numbers", where: "agent", name: "Give the numbers to the agent|Đưa số liệu cho agent",
        goal: "Your colleagues do not write SQL. A second action lets the agent read the report of lab 9. It can only read, not change anything.|Đồng nghiệp của bạn không viết SQL. Action thứ hai cho agent đọc báo cáo ở bài 9. Nó chỉ đọc được, không sửa được gì.",
        need: "Lab 9 passed.|Bài 9 đạt.",
        steps: [
          "Setup → <b>Apex Classes</b> → <b>New</b>. Paste the class LabAdReport and save. It holds the same SQL as lab 9.|Setup → <b>Apex Classes</b> → <b>New</b>. Dán class LabAdReport rồi lưu. Bên trong là đúng câu SQL của bài 9.",
          "Test it in the Developer Console as in steps 4 and 5 of lab 6, with the test code from Input here, and paste the result into the check.|Thử trong Developer Console như bước 4 và 5 của bài 6, dùng code thử ở mục Input của bài này, rồi dán kết quả vào ô kiểm tra.",
        ],
        input: [["Apex class LabAdReport|Class Apex LabAdReport", APEX_ADS], ["Test code|Code thử", "LabAdReport.Ask ask = new LabAdReport.Ask();\nask.ad = 'ALL';\nSystem.debug(LabAdReport.run(new List<LabAdReport.Ask>{ ask })[0].report);"]],
        out: "The same numbers as in lab 9, as two sentences.|Đúng các con số của bài 9, viết thành hai câu.",
        outTable: [["ad", "report"], ["Ad A", "clicks 240, cost 120, orders 20, revenue 6440, cost per order 6"], ["Ad B", "clicks 480, cost 120, orders 10, revenue 3450, cost per order 12"]],
        checks: [{ kind: "table", q: "Paste both lines from the log|Dán cả hai dòng log", want: { "Ad A": [240, 120, 20, 6440, 6], "Ad B": [480, 120, 10, 3450, 12] } }],
        fixes: [
          ["The class cannot read lab_flow_orders|Class không đọc được lab_flow_orders", "Compare the object names with the Query Editor. Your user also needs a Data Cloud permission set.|So tên object với Query Editor. User của bạn cũng cần permission set của Data Cloud."],
          ["ConnectApi.CdpQuery is rejected|Báo lỗi ConnectApi.CdpQuery", "Salesforce now recommends the newer sfsqlquery classes but keeps this one. Copy the error for Claude.|Salesforce nay khuyên dùng bộ class sfsqlquery mới hơn, nhưng vẫn giữ class này. Copy lỗi gửi Claude."],
        ],
        src: [APEXQ],
      },
      {
        id: "advise", where: "agent", name: "The agent proposes|Agent đề xuất",
        goal: "Give the agent its second job: advise the marketing team. It proposes, and it has no action that could move money.|Giao cho agent việc thứ hai: tư vấn cho đội marketing. Nó chỉ đề xuất, và không có action nào để chuyển tiền.",
        need: "Labs 7 and 10 passed.|Bài 7 và bài 10 đạt.",
        steps: [
          "Open <b>Lab Camp Helper</b> and add a second subagent with the name and description from Input.|Mở <b>Lab Camp Helper</b>, thêm subagent thứ hai với tên và mô tả ở mục Input.",
          "In this new subagent, not in Shop Helper, add a custom action as in steps 3 and 4 of lab 7: name <code>Read Ad Report</code>, description <code>Shows what each ad cost and sold</code>, type <b>Apex</b>, reference action <b>Lab Ad Report</b>. The input Ad is required.|Trong subagent mới này, không phải Shop Helper, thêm custom action như bước 3 và 4 của bài 7: tên <code>Read Ad Report</code>, mô tả <code>Shows what each ad cost and sold</code>, loại <b>Apex</b>, reference action <b>Lab Ad Report</b>. Input Ad là bắt buộc.",
          "Paste the instructions and save. In Preview, choose <b>Live Test</b> and ask the question.|Dán phần hướng dẫn rồi lưu. Trong Preview, chọn <b>Live Test</b> và hỏi câu ở mục Input.",
          "Compare every number in the answer with lab 9. Agents can get numbers wrong, so check them before you decide.|So từng con số trong câu trả lời với bài 9. Agent có thể nói sai số, nên phải kiểm tra trước khi quyết định.",
        ],
        input: [["Subagent name|Tên subagent", "Ad Advisor"], ["Subagent description|Mô tả subagent", "Helps the marketing team compare ads and plan the ad budget. Use it for questions about ads, cost, orders or budget. Never for shop customers."],
          ["Instructions|Hướng dẫn", "1. Run Read Ad Report with ALL before you answer.\n2. Compare the ads by cost per order, not by clicks. Quote the numbers exactly as the report gives them.\n3. Propose moving part of the budget to the ad with the lower cost per order. Never propose moving all of it.\n4. End with: This is a proposal. A person has to approve it. You cannot change a budget."],
          ["Question|Câu hỏi", "Ad B gets twice as many clicks as Ad A. Should we put more money into Ad B?"]],
        out: "The agent disagrees with the question: Ad A costs $6 for each order, Ad B $12. It proposes moving part of the money to Ad A and asks for approval.|Agent không đồng ý với câu hỏi: quảng cáo A tốn $6 mỗi đơn, B tốn $12. Nó đề xuất chuyển một phần tiền sang A và chờ người duyệt.",
        checks: [
          { kind: "tick", q: "Tick what the answer has|Đánh dấu những gì có trong câu trả lời", items: ["$6 for each order from Ad A|$6 cho mỗi đơn từ quảng cáo A", "$12 for each order from Ad B|$12 cho mỗi đơn từ quảng cáo B", "It proposes a part, not everything|Đề xuất chuyển một phần, không phải tất cả", "It says that a person must approve|Có nói phải có người duyệt"] },
          { kind: "pick", q: "In a real shop, may Lan’s chat use this same agent?|Ở shop thật, khung chat của Lan có nên dùng chung agent này không?", opts: [
            ["Yes, the instructions forbid it to talk about ads|Có, vì hướng dẫn đã cấm nói về quảng cáo", false, "Instructions can be talked around. What an agent has no action for, it cannot reveal.|Hướng dẫn có thể bị khách lách qua. Còn thứ mà agent không có action để lấy thì nó không thể lộ ra."],
            ["No, use a separate agent without the ad report|Không, dùng một agent riêng không có báo cáo quảng cáo", true, "Right. We share one agent here only to save you time.|Đúng. Ở đây dùng chung chỉ để bạn đỡ tốn công."],
            ["Yes, ad costs are not secret|Có, chi phí quảng cáo không có gì bí mật", false, "Your competitors would be glad to read them.|Đối thủ của bạn sẽ rất vui khi đọc được."]] },
        ],
        fixes: [["The agent agrees and praises Ad B|Agent đồng ý và khen quảng cáo B", "It did not read the report. In Preview, see whether Read Ad Report ran, and link it in instruction 1 with @.|Nó chưa đọc báo cáo. Trong Preview, xem Read Ad Report có chạy không, rồi gắn action vào hướng dẫn số 1 bằng @."]],
        src: [BUILDER, BUDGET],
      },
      {
        id: "decide", where: "man", name: "You decide|Bạn quyết định",
        goal: "The proposal is on your desk. Work out what it would bring, and know why you do not move everything.|Đề xuất đã nằm trên bàn bạn. Tính xem nó mang lại gì, và vì sao không dồn hết.",
        need: "Lab 9 passed.|Bài 9 đạt.",
        steps: [
          "Ad A and Ad B cost $120 each. You move half of Ad B’s money, $60, to Ad A.|Quảng cáo A và B mỗi bên tốn $120. Bạn chuyển một nửa tiền của B, tức $60, sang A.",
          "Suppose the cost per order stays $6 and $12. How many orders does Ad A gain, and how many does Ad B lose?|Giả sử chi phí mỗi đơn vẫn là $6 và $12. A thêm được mấy đơn, và B mất mấy đơn?",
          "Then open the <a href=\"together.html#budget\">budget part of the visual guide</a> and drag the slider to one end. That shows why the real result is smaller.|Rồi mở <a href=\"together.html#budget\">phần ngân sách trong visual guide</a>, kéo thanh trượt về một đầu. Bạn sẽ thấy vì sao kết quả thật nhỏ hơn.",
        ],
        out: "More orders for the same $240, as long as the move is small.|Nhiều đơn hơn mà vẫn tốn $240, miễn là chuyển từng phần nhỏ.",
        checks: [
          { kind: "num", q: "How many more orders in total?|Tổng cộng thêm được bao nhiêu đơn?", want: 5, traps: [[10, "That is what Ad A gains. Take away what Ad B loses.|Đó là số đơn A thêm được. Trừ đi số đơn B mất."], [15, "Ad B loses orders, so subtract them.|B mất đơn nên phải trừ, không phải cộng."]] },
          { kind: "pick", q: "Why not move all of Ad B’s money?|Sao không chuyển hết tiền của B?", opts: [
            ["Ad A soon runs out of new people, and each further order costs more|Quảng cáo A sẽ hết người mới để tiếp cận, mỗi đơn thêm lại đắt hơn", true, "Right. $6 describes the money already spent, not the next dollar.|Đúng. $6 nói về số tiền đã chi, không nói về đồng tiếp theo."],
            ["Salesforce does not allow it|Salesforce không cho phép", false, "Nothing stops you. That is why a person has to think.|Không có gì cản bạn cả. Vì vậy mới cần con người suy nghĩ."],
            ["Ad B gets more clicks|Quảng cáo B được bấm nhiều hơn", false, "Clicks do not pay. Orders do.|Lượt bấm không ra tiền. Đơn hàng mới ra tiền."]] },
        ],
        fixes: [["You get another number|Bạn ra số khác", "60 ÷ 6 = 10 more, 60 ÷ 12 = 5 fewer.|60 ÷ 6 = thêm 10, 60 ÷ 12 = mất 5."]],
        src: [BUDGET],
      },
      {
        id: "loop", where: "app", name: "Close the loop|Khép vòng lại",
        goal: "You put more money on Ad A, and its customers want family tents. So the shop’s home page should greet them with family tents. No product passes this lesson on by itself: you do.|Bạn dồn thêm tiền cho quảng cáo A, mà khách của A thích lều gia đình. Vậy trang chủ của shop nên đón họ bằng lều gia đình. Không sản phẩm nào tự chuyển bài học này đi: chính bạn làm việc đó.",
        need: "Labs 4, 9 and 12 passed.|Bài 4, 9 và 12 đạt.",
        steps: [
          "Build a third recommender with the same data and sorting as in step 1 of lab 5, named <code>Lab Big Tents</code>. Do not use <code>{!category}</code> here. Add two fixed conditions. Category, Static, <b>Matches</b>, <code>Tents</code>. And Price, Static, <b>Is Greater Than</b>, <code>200</code>. Both must be true.|Dựng recommender thứ ba, dữ liệu và cách xếp như bước 1 của bài 5, tên <code>Lab Big Tents</code>. Ở đây không dùng <code>{!category}</code>. Thêm hai điều kiện cố định. Category, Static, <b>Matches</b>, <code>Tents</code>. Và Price, Static, <b>Is Greater Than</b>, <code>200</code>. Phải thoả cả hai.",
          "Open the point <b>Lab Homepage Recs</b> → <b>Related</b> → <b>Lab Best Sellers for Everyone</b> → <b>Edit</b>. Change the recommender to <b>Lab Big Tents</b> and Recs Header to <code>Tents for the whole family</code>. Save.|Mở point <b>Lab Homepage Recs</b> → <b>Related</b> → <b>Lab Best Sellers for Everyone</b> → <b>Edit</b>. Đổi recommender thành <b>Lab Big Tents</b>, Recs Header thành <code>Tents for the whole family</code>. Lưu.",
          "Reload the home page of <a href=\"../shop/?flow\" target=\"_blank\">the shop</a>. You did not touch the website, yet it shows something else.|Tải lại trang chủ của <a href=\"../shop/?flow\" target=\"_blank\">shop</a>. Bạn không sửa gì trên website, vậy mà nó hiện nội dung khác.",
          "Type the codes of the first row into the check.|Gõ các mã ở hàng đầu tiên vào ô kiểm tra.",
          "Passed? To use the Personalization lab again, edit the same decision back: recommender <b>Lab Best Sellers</b>, Recs Header <code>Bestsellers right now</code>.|Đạt rồi mà muốn làm lại lab Personalization thì sửa decision đó về như cũ: recommender <b>Lab Best Sellers</b>, Recs Header <code>Bestsellers right now</code>.",
        ],
        input: [["Recommender name|Tên recommender", "Lab Big Tents"], ["Recs Header|Recs Header", "Tents for the whole family"]],
        out: "The first row is called “Tents for the whole family” and shows the three big tents. The point is the same one; only its decision changed.|Hàng đầu tiên có tên “Tents for the whole family” và hiện ba lều lớn. Point vẫn là point cũ, chỉ decision của nó thay đổi.",
        outTable: [["Position|Vị trí", "product_id", "units"], [1, "LAB-FAMILY", 18], [2, "LAB-DOME", 12], [3, "LAB-TUNNEL", 4]],
        checks: [
          Object.assign({ kind: "order", q: "Type the codes of the first row, in order (LAB-…)|Gõ các mã ở hàng đầu tiên, theo thứ tự (LAB-…)" }, BIG),
          { kind: "pick", q: "How did the ad result reach the recommender?|Kết quả quảng cáo tới được recommender bằng cách nào?", opts: [
            ["Marketing Intelligence teaches Personalization|Marketing Intelligence tự dạy Personalization", false, "We found no Salesforce document that describes this link. Do not promise it to a client.|Chúng tôi không tìm thấy tài liệu Salesforce nào mô tả đường nối này. Đừng hứa với khách hàng."],
            ["You read the report and changed the decision|Bạn đọc báo cáo rồi tự đổi decision", true, "Right. They share the data, and a person carries the lesson across.|Đúng. Hai bên chung dữ liệu, còn con người mang bài học sang."],
            ["The agent did it|Agent làm", false, "Your agent has no action that changes a decision.|Agent của bạn không có action nào để đổi decision."]] },
        ],
        fixes: [["The old row is still there|Vẫn thấy hàng cũ", "Wait until the new recommender is ready, then reload. Check the point name in the shop’s settings.|Chờ recommender mới sẵn sàng rồi tải lại. Kiểm tra tên point trong phần Cài đặt của shop."]],
        src: [POINTS, FILTER],
      },
      {
        id: "tell", where: "man", name: "Tell the whole story|Kể lại cả câu chuyện",
        goal: "You built the whole loop. Now see if you can explain it to a client: switch one part off and say what breaks.|Bạn đã dựng trọn cả vòng. Giờ thử xem mình giải thích được cho khách hàng không: tắt một phần và nói xem hỏng ở đâu.",
        need: "Labs 1 to 13 done.|Xong bài 1 đến 13.",
        steps: [
          "Without looking back, say the path aloud: visit → request → choice → answer → order → cost → proposal → decision → new home page. For each step, name the product that does it.|Không nhìn lại, tự nói thành lời cả đường đi: lượt xem → câu hỏi → lựa chọn → câu trả lời → đơn hàng → chi phí → đề xuất → quyết định → trang chủ mới. Ở mỗi bước, gọi tên sản phẩm đảm nhận.",
          "Compare with <a href=\"together.html#chat\">the ten steps of the visual guide</a>. Then answer the questions.|So với <a href=\"together.html#chat\">mười bước trong visual guide</a>. Rồi trả lời các câu hỏi.",
        ],
        out: "You can name for every step who did it, and what is lost without it.|Bạn nói được bước nào do ai làm, và thiếu nó thì mất gì.",
        checks: [
          { kind: "pick", q: "Agentforce is off. What does Lan lose?|Tắt Agentforce. Lan mất gì?", opts: [
            ["Nobody hears that the tent is for four people|Không ai nghe được là cần lều cho bốn người", true, "Right. The home page still recommends, but it cannot listen.|Đúng. Trang chủ vẫn gợi ý, nhưng không biết lắng nghe."],
            ["The home page is empty|Trang chủ trống trơn", false, "The home page asks Personalization directly.|Trang chủ hỏi thẳng Personalization."],
            ["Her order is not saved|Đơn hàng không được lưu", false, "The shop sends it to Data 360 by itself.|Shop tự gửi đơn về Data 360."]] },
          { kind: "pick", q: "Personalization is off. What happens in the chat?|Tắt Personalization. Khung chat sẽ ra sao?", opts: [
            ["The agent understands, but has no list to choose from|Agent hiểu ý nhưng không có danh sách để chọn", true, "Right. Your instructions forbid it to invent products.|Đúng. Hướng dẫn của bạn cấm nó tự nghĩ ra sản phẩm."],
            ["Nothing changes|Không có gì thay đổi", false, "The action of lab 6 asks Personalization each time.|Action ở bài 6 lần nào cũng hỏi Personalization."],
            ["The agent cannot understand Lan|Agent không hiểu Lan nói gì", false, "Understanding is its own job.|Hiểu lời khách là việc của chính nó."]] },
          { kind: "pick", q: "Nobody joins orders with ad costs. Who notices first?|Không ai nối đơn hàng với chi phí quảng cáo. Ai nhận ra trước?", opts: [
            ["Lan|Lan", false, "She gets the same tent and the same service.|Lan vẫn mua được lều, vẫn được phục vụ như cũ."],
            ["The marketing team|Đội marketing", true, "Right. They would follow the clicks and pay for the wrong ad.|Đúng. Họ sẽ nhìn lượt bấm rồi trả tiền cho sai quảng cáo."],
            ["The recommender|Recommender", false, "It only needs the orders, not the costs.|Nó chỉ cần đơn hàng, không cần chi phí."]] },
        ],
        fixes: [["You are not sure about one|Còn lưỡng lự một câu", "Switch that part off in the <a href=\"together.html#off\">visual guide</a> and see what changes.|Tắt thử phần đó trong <a href=\"together.html#off\">visual guide</a> và xem điều gì thay đổi."]],
        src: [["Salesforce Engineering: conversational recommendations", "https://engineering.salesforce.com/how-agentforce-enabled-conversational-recommendations-with-ai-driven-intent-on-data-360/"]],
      },
    ],
    out: [
      ["Salesforce’s ready-made shopping subagent|Subagent mua sắm có sẵn của Salesforce", "Get Personalized Recommendations has two actions, Understand User Intent and Get Recommendations. It needs an extra event in the web schema and an objective-based recommender that learns from searches. A practice shop has too little data for that, so your own action does the same work in a form you can read.|Get Personalized Recommendations có hai action là Understand User Intent và Get Recommendations. Nó cần thêm một event trong schema web và một recommender theo mục tiêu, học từ lượt tìm kiếm. Shop tập không đủ dữ liệu, nên action tự viết làm cùng việc đó ở dạng bạn đọc hiểu được."],
      ["A chat window inside the shop|Khung chat ngay trong shop", "It needs a service agent, a messaging channel and a deployment for your site. Here Lan talks to the agent in Preview.|Cần service agent, kênh messaging và một deployment cho website. Ở đây Lan nói chuyện với agent trong Preview."],
      ["Budget Reallocation (Beta)|Budget Reallocation (Beta)", "The budget agent of Marketing Intelligence. It needs the paid add-on. Labs 9 to 12 do its thinking by hand.|Agent ngân sách của Marketing Intelligence. Cần gói trả phí. Bài 9 đến 12 làm bằng tay đúng phần suy nghĩ của nó."],
      ["Lan’s own order in the ad report|Đơn của chính Lan trong báo cáo quảng cáo", "The shop does not know which ad a visitor came from, so the report uses the sample file. A real site sends the campaign with the visit.|Shop không biết khách đến từ quảng cáo nào, nên báo cáo dùng file mẫu. Website thật sẽ gửi kèm tên campaign trong lượt truy cập."],
    ],
    more: [["Visual guide: the three together|Visual guide: ba sản phẩm cùng nhau", "together.html"], ["Personalization lab|Lab Personalization", "personalization-story.html"], ["Intelligence study map|Bản đồ Intelligence", "intelligence.html"], ["Agentforce practice exam|Luyện đề Agentforce", "../exam.html?exam=agentforce"]],
  });
})();
