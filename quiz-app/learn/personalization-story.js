// The Personalization lab: sixteen exercises in the reader's own org. Drawn and judged by lab.js.
// Steps come from the pages named under each lab (read on 30 December 2026) and were not run in an org.
// Expected numbers come from learn/labs/*.csv: scripts/check_labs.mjs runs the SQL on those files and compares.
(function () {
  "use strict";

  var TH = "https://trailhead.salesforce.com/content/learn/modules/salesforce-personalization-recommenders-with-agentforce-marketing/";
  var WS = "https://partnerworkshops.salesforce.com/workshops/salesforce-personalization/";
  var HELP = "https://help.salesforce.com/s/articleView?type=5&id=";
  var BUILD = ["Trailhead: Build and Test Recommenders", TH + "build-and-test-recommenders"];
  var USE = ["Trailhead: Use Recommenders", TH + "use-recommenders-to-deliver-personalized-experiences"];
  var SETUP = ["Partner workshop: Setup", WS + "setup-personalization.html"];
  var POINTS = ["Partner workshop: Personalization Points", WS + "personalization-points.html"];
  var SCHEMAS = ["Partner workshop: Content Schemas", WS + "content-schemas.html"];
  var UPLOAD = ["Help: Ingest Data by Uploading a File", HELP + "data.c360_a_upload_a_csv_file.htm"];
  var QUERY = ["Trailhead: Data 360 SQL", "https://trailhead.salesforce.com/content/learn/modules/data-exploration-with-data-360-sql-queries/write-simple-data-360-sql-queries"];
  var API = ["Developer guide: Request Personalization", "https://developer.salesforce.com/docs/marketing/einstein-personalization/guide/decisioning-api-request-personalization.html"];

  // Best sellers with a price above 10, best first. Socks (8) and mugs (10) must be filtered out.
  var RANKED = [["LAB-TENT", "Two-person tent"], ["LAB-LAMP", "Camping lamp"], ["LAB-PACK", "40 L backpack"], ["LAB-STOVE", "Gas stove"], ["LAB-MAT", "Sleeping mat"], ["LAB-CHAIR", "Folding chair"], ["LAB-HAMMOCK", "Light hammock"]];
  var ORDER = {
    want: RANKED, min: 3, skip: [["LAB-KAYAK", "Inflatable kayak"]],
    traps: [
      [["LAB-SOCK", "Wool socks"], "LAB-SOCK costs 8, so the price filter is not working. Open the recommender and check: Price, Is Greater Than, 10.|LAB-SOCK giá 8 mà vẫn có mặt, nghĩa là bộ lọc giá chưa chạy. Mở recommender và kiểm tra: Price, Is Greater Than, 10."],
      [["LAB-MUG", "Steel mug"], "LAB-MUG costs exactly 10. The operator must be Is Greater Than, not Is Greater Than Or Equal To.|LAB-MUG giá đúng 10. Toán tử phải là Is Greater Than, không phải Is Greater Than Or Equal To."],
    ],
  };
  var SOLD = { "LAB-SOCK": [30], "LAB-TENT": [21], "LAB-MUG": [19], "LAB-LAMP": [17], "LAB-PACK": [14], "LAB-STOVE": [11], "LAB-MAT": [8], "LAB-CHAIR": [5], "LAB-HAMMOCK": [3] };
  var SOLD_ROWS = [["product_id", "units"]].concat(Object.keys(SOLD).map(function (k) { return [k, SOLD[k][0]]; }));

  function request(point) {
    return 'curl -X POST "https://YOUR_TENANT_ENDPOINT/personalization/decisions" \\\n  -H "content-type: application/json" \\\n  -d \'{"context":{"individualId":"lab-visitor-1","dataspace":"default"},"personalizationPoints":[{"name":"' + point + '"}]}\'';
  }
  // Common to every answer of the Decisioning API -> an error, or null.
  function apiProblem(o, point) {
    var p = o.personalizations && o.personalizations[0];
    if (!o.personalizations) return "This JSON has no personalizations, so it is not a decision. An error message usually means a wrong address or a wrong point name.|JSON này không có personalizations, nên chưa phải kết quả quyết định. Nếu là thông báo lỗi thì thường do sai địa chỉ hoặc sai tên point.";
    if (!p) return "personalizations is empty: no decision or experiment applied. Check that the decision is Live, or that the experiment is started, and that the point name is " + point + ".|personalizations đang rỗng: chưa có decision hay experiment nào được dùng. Kiểm tra decision đã Live hoặc experiment đã Start, và tên point là " + point + ".";
    if (p.personalizationPointName && p.personalizationPointName !== point) return "This answer belongs to the point " + p.personalizationPointName + ", not " + point + ".|Kết quả này là của point " + p.personalizationPointName + ", không phải " + point + ".";
    return null;
  }

  window.Lab.start({
    key: "personalization",
    title: "Personalization lab: recommend camping gear in your own org|Lab Personalization: tự làm gợi ý sản phẩm trên org của bạn",
    intro: "Sixteen exercises in a real Salesforce org. You load ten products and their sales, build a “best sellers” recommender, then call the API and see it answer. Each lab gives you the input, the output to expect, and a check.|Mười sáu bài làm trên org Salesforce thật. Bạn nạp mười sản phẩm và lượt bán, dựng bộ gợi ý “bán chạy nhất”, rồi gọi API và xem nó trả lời. Mỗi bài có input, output cần thấy và ô kiểm tra.",
    notes: [
      "This page cannot see your org. It only compares what you type or paste with the expected output.|Trang này không nhìn thấy org của bạn. Nó chỉ so thứ bạn nhập hoặc dán vào với output cần có.",
      "The steps come from Salesforce documentation read on 30 December 2026. Nobody has run them in an org for this page yet, so a button may have another name. If so, copy your result for Claude and ask.|Các bước lấy từ tài liệu Salesforce, đọc ngày 30/12/2026. Chưa ai chạy thử trên org cho trang này, nên có thể có nút khác tên. Gặp vậy thì copy kết quả gửi Claude để hỏi.",
      "Data Cloud is the old name of Data 360. Many menus still say Data Cloud.|Data Cloud là tên cũ của Data 360. Nhiều menu vẫn ghi Data Cloud.",
      "Work on a computer. Answers and progress stay in this browser only.|Nên làm trên máy tính. Câu trả lời và tiến độ chỉ lưu trong trình duyệt này.",
    ],
    map: "personalization.html",
    where: {
      any: "Setup check|Kiểm tra org",
      data: "Works in any org with Data 360|Làm được trên mọi org có Data 360",
      app: "Needs the Personalization app|Cần có app Personalization",
    },
    labs: [
      {
        id: "ready", where: "any", name: "Is your org ready?|Org của bạn sẵn sàng chưa?",
        goal: "Find out what your org has, so that you do not spend an evening on a feature that is not there.|Xem org có những gì, để không mất cả buổi tối cho một tính năng vốn không có.",
        need: "A Salesforce org where you are System Administrator. Not your company’s live org.|Một org Salesforce mà bạn là System Administrator. Không dùng org đang chạy thật của công ty.",
        steps: [
          "Click the App Launcher (nine dots, top left). Search for <code>Data Cloud</code>, then for <code>Personalization</code>. Note which ones appear as apps.|Bấm App Launcher (chín chấm, góc trên trái). Tìm <code>Data Cloud</code>, rồi tìm <code>Personalization</code>. Ghi lại cái nào hiện ra dưới dạng app.",
          "Click the gear at the top right and choose <b>Data Cloud Setup</b>.|Bấm bánh răng góc trên phải, chọn <b>Data Cloud Setup</b>.",
          "If you see <b>Get Started</b>, click it and wait: turning on Data 360 can take up to an hour.|Nếu thấy nút <b>Get Started</b>, bấm rồi chờ: bật Data 360 có thể mất tới một giờ.",
          "When it is on, the Home page shows <b>Your Home Org Details</b>. Copy the <b>Home Org ID</b>.|Khi đã bật, trang Home có mục <b>Your Home Org Details</b>. Copy <b>Home Org ID</b>.",
          "No Personalization app? Open the Trailhead unit linked below, log in, and click <b>Create Playground</b>. This free org has Data 360 and Marketing Cloud Next, and Trailhead uses it to build recommenders. Then do this lab again there.|Không có app Personalization? Mở bài Trailhead ở link bên dưới, đăng nhập, bấm <b>Create Playground</b>. Org miễn phí này có Data 360 và Marketing Cloud Next, và chính Trailhead dùng nó để dựng recommender. Sau đó làm lại bài này trên org đó.",
        ],
        out: "In a ready org: both apps appear, and the Home Org ID has 15 or 18 characters and starts with 00D.|Ở org đã sẵn sàng: thấy cả hai app, và Home Org ID dài 15 hoặc 18 ký tự, bắt đầu bằng 00D.",
        checks: [
          { kind: "pick", q: "Which org is this?|Đây là org nào?", opts: [["Trailhead playground with Data 360 and Marketing Cloud Next|Playground Trailhead có Data 360 và Marketing Cloud Next", true], ["Developer Edition|Developer Edition", true], ["Sandbox or partner demo org|Sandbox hoặc org demo của partner", true], ["My company’s live org|Org đang chạy thật của công ty", false]] },
          { kind: "pick", q: "Is the Data Cloud app there and Data 360 turned on?|Có app Data Cloud và Data 360 đã bật chưa?", opts: [["Yes|Có", true], ["No|Không", false]] },
          { kind: "pick", q: "Is there a Personalization app?|Có app Personalization không?", opts: [["Yes|Có", true], ["No|Không", false]] },
          { kind: "text", q: "Home Org ID (enter - if you have none)|Home Org ID (chưa có thì nhập dấu -)", want: /^00D[A-Za-z0-9]{12}([A-Za-z0-9]{3})?$/, traps: [[/^00D/, "Starts right, but the length is wrong: it must be 15 or 18 characters.|Đầu đúng nhưng sai độ dài: phải là 15 hoặc 18 ký tự."]] },
        ],
        route: function (v) {
          if (v[0] === 3) return { ok: false, text: "Stop here. These labs create data, objects and packages. Use a playground or a Developer Edition instead.|Dừng ở đây. Các bài này tạo dữ liệu, object và cài package. Hãy dùng playground hoặc Developer Edition." };
          if (v[1] !== 0) return { ok: false, text: "This org cannot run the labs yet. If Data Cloud Setup has a Get Started button, click it. If there is no Data Cloud Setup at all, the org is older than the feature: Salesforce does not add licences to existing developer orgs. Create the Trailhead playground from step 5.|Org này chưa làm lab được. Nếu Data Cloud Setup có nút Get Started thì bấm. Nếu không có cả mục Data Cloud Setup thì org tạo trước khi có tính năng này: Salesforce không thêm license vào org dev cũ. Hãy tạo playground Trailhead ở bước 5." };
          if (!/^00D[A-Za-z0-9]{12}([A-Za-z0-9]{3})?$/.test(v[3].trim())) return { ok: false, text: "The Home Org ID is not right yet: 15 or 18 characters, starting with 00D. You need it in lab 2.|Home Org ID chưa đúng: dài 15 hoặc 18 ký tự, bắt đầu bằng 00D. Bài 2 cần dùng nó." };
          if (v[2] !== 0) return { ok: false, text: "This org has Data 360 but not Personalization. You can do the green labs 3 to 7 here for practice. The blue ones will not work. The simplest way is to create the playground from step 5 and do everything there, because the blue labs use what the green ones build.|Org này có Data 360 nhưng không có Personalization. Bạn làm được các bài màu xanh lá từ 3 đến 7 để tập. Các bài màu xanh dương sẽ không chạy. Gọn nhất là tạo playground ở bước 5 rồi làm hết ở đó, vì các bài xanh dương dùng lại thứ mà bài xanh lá tạo ra." };
          return { ok: true, text: "This org can run every lab. In a playground, look up its expiry date on Trailhead now: one blog reports three days.|Org này làm được mọi bài. Nếu là playground, xem ngay ngày hết hạn trên Trailhead: có blog ghi chỉ dùng được ba ngày." };
        },
        fixes: [
          ["You have an agent and prompt templates, but no Data Cloud Setup|Đã có agent và prompt template nhưng không thấy Data Cloud Setup", "Check that you are System Administrator. If you are, make a new org: old developer orgs never receive new licences.|Kiểm tra bạn có phải System Administrator. Nếu đúng rồi thì tạo org mới: org dev cũ không bao giờ được thêm license mới."],
          ["Personalization is missing in a Developer Edition|Developer Edition không có Personalization", "Salesforce lists Developer among the supported editions, but the app needs its own licence. No page we read promises it in a normal Developer Edition.|Salesforce có ghi Developer trong các edition hỗ trợ, nhưng app cần license riêng. Không trang nào chúng tôi đọc hứa Developer Edition thường có sẵn."],
        ],
        src: [BUILD, ["Help: Editions and Licenses", HELP + "mktg.persnl_basics_standard_editions_and_licenses.htm"], ["Help: New features in developer orgs", "https://help.salesforce.com/s/articleView?id=000382500&type=1"], ["SFMC Tips #301 (blog)", "https://medium.com/@marketingcloudtips/marketing-cloud-next-a-free-developer-edition-available-to-everyone-9afcac83f318"]],
      },
      {
        id: "kit", where: "app", name: "Install the training kit|Cài bộ khung có sẵn",
        goal: "Personalization needs a profile graph: one record per visitor that can be read at once. Trailhead gives a kit that builds it, so you do not have to.|Personalization cần một profile graph: mỗi khách một hồ sơ, đọc được ngay. Trailhead có sẵn bộ kit dựng nó, bạn khỏi làm tay.",
        need: "Lab 1 passed, with the Personalization app.|Bài 1 đạt, org có app Personalization.",
        steps: [
          "Gear → <b>Data Cloud Setup</b> → Quick Find: <b>Websites &amp; Mobile Apps</b> → <b>New Connection</b>. Enter the name from the input, choose <b>A Custom Website</b>, save.|Bánh răng → <b>Data Cloud Setup</b> → Quick Find: <b>Websites &amp; Mobile Apps</b> → <b>New Connection</b>. Nhập tên ở phần input, chọn <b>A Custom Website</b>, lưu.",
          "Open a new tab. Take your org address up to <code>.com</code> and add the path from the input. Press Enter.|Mở tab mới. Lấy địa chỉ org của bạn tới <code>.com</code>, dán thêm đường dẫn ở phần input. Nhấn Enter.",
          "Choose <b>Rename conflicting components in package</b> and <b>Install for All Users</b>, then <b>Install</b>. When it finishes, click <b>Done</b>.|Chọn <b>Rename conflicting components in package</b> và <b>Install for All Users</b>, rồi <b>Install</b>. Xong thì bấm <b>Done</b>.",
          "Data Cloud Setup → Quick Find: <b>Data Kits</b> → <b>sprecsv2</b> → <b>Data Kit Deploy</b>.|Data Cloud Setup → Quick Find: <b>Data Kits</b> → <b>sprecsv2</b> → <b>Data Kit Deploy</b>.",
          "Select <b>web2</b> with the connector <b>Training</b>. For <b>crm1</b>, enter your Home Org ID from lab 1.|Chọn <b>web2</b> với connector <b>Training</b>. Ở <b>crm1</b>, nhập Home Org ID của bài 1.",
          "Check the primary objects: <b>Training_Products2</b> uses Product, <b>RT_Profile1</b> uses Unified Individual thr. Click <b>Deploy</b>. Trailhead says it takes 10 to 15 minutes.|Kiểm tra object chính: <b>Training_Products2</b> dùng Product, <b>RT_Profile1</b> dùng Unified Individual thr. Bấm <b>Deploy</b>. Trailhead ghi mất 10 đến 15 phút.",
          "Refresh, open the <b>Deployment History</b> tab, and wait until every line says Successful.|Tải lại trang, mở tab <b>Deployment History</b>, chờ tới khi mọi dòng đều ghi Successful.",
        ],
        input: [["Connection name|Tên connection", "Training"], ["Path to add after .com|Đường dẫn thêm sau .com", "/packagingSetupUI/ipLanding.app?apvId=04ta500000E4MUv"]],
        out: "Every line in Deployment History says Successful. In the Personalization app, the Data Graphs tab lists RT Profile and Training Products. You can already connect the sample shop: lab 15.|Mọi dòng trong Deployment History ghi Successful. Trong app Personalization, tab Data Graphs có RT Profile và Training Products. Lúc này đã nối được shop mẫu: xem bài 15.",
        checks: [
          { kind: "tick", q: "Tick what you see in the org|Đánh dấu những gì bạn thấy trong org", items: ["Every line in Deployment History is Successful|Mọi dòng trong Deployment History là Successful", "Data Graphs lists RT Profile|Data Graphs có RT Profile", "Data Graphs lists Training Products|Data Graphs có Training Products"] },
          { kind: "text", q: "The name of the graph that holds visitors|Tên graph chứa hồ sơ khách", want: /^rt[ _]profile1?$/i, traps: [[/training/i, "That one holds products. The visitors are in the other graph.|Cái đó chứa sản phẩm. Khách nằm ở graph còn lại."]] },
        ],
        fixes: [
          ["The connector list is empty when deploying|Danh sách connector trống khi deploy", "The connection from step 1 is missing or has another name. Create it, then start the deployment again.|Connection ở bước 1 chưa có hoặc khác tên. Tạo lại rồi deploy lần nữa."],
          ["A line says Failed|Có dòng Failed", "Open it to read the reason. The usual one is a wrong org ID for crm1.|Mở dòng đó đọc lý do. Hay gặp nhất là sai org ID ở crm1."],
        ],
        src: [BUILD],
      },
      {
        id: "products", where: "data", name: "Load ten products|Nạp mười sản phẩm",
        goal: "Bring a product list into Data 360. A raw file becomes a data lake object, or DLO.|Đưa danh sách sản phẩm vào Data 360. File thô sẽ thành một data lake object, gọi tắt là DLO.",
        need: "Data 360 on, and the permission set Data Cloud Architect.|Data 360 đã bật, có permission set Data Cloud Architect.",
        files: ["lab_products.csv"],
        steps: [
          "Download the file below.|Tải file bên dưới.",
          "App Launcher → <b>Data Cloud</b> → <b>Data Streams</b> (it may sit under Connect &amp; Unify) → <b>New</b> → <b>File Upload</b> → <b>Next</b>. Choose the file.|App Launcher → <b>Data Cloud</b> → <b>Data Streams</b> (có thể nằm trong Connect &amp; Unify) → <b>New</b> → <b>File Upload</b> → <b>Next</b>. Chọn file.",
          "Object name and API name: use the input. Category: <b>Other</b>. Primary key: <code>product_id</code>.|Tên object và API name: lấy ở phần input. Category: <b>Other</b>. Primary key: <code>product_id</code>.",
          "Open <b>Supported Fields</b> and check that <code>price</code> is Number. Then <b>Next</b> → <b>Deploy</b>.|Mở <b>Supported Fields</b>, kiểm tra <code>price</code> là Number. Rồi <b>Next</b> → <b>Deploy</b>.",
          "Open <b>Query Editor</b> (under Explore &amp; Optimize, or More) → <b>New</b>. Name the workspace <code>Lab</code>, data space Default, save. Paste the SQL and click <b>Run Query</b>.|Mở <b>Query Editor</b> (trong Explore &amp; Optimize, hoặc More) → <b>New</b>. Đặt tên workspace <code>Lab</code>, data space Default, lưu. Dán SQL rồi bấm <b>Run Query</b>.",
        ],
        input: [["Object name and API name|Tên object và API name", "lab_products"], ["SQL|SQL", "SELECT COUNT(*) AS products, SUM(price__c) AS total_price\nFROM lab_products__dll", "If the query says the object does not exist, pick it in the list on the left and use the name shown there.|Nếu báo không có object, chọn nó trong danh sách bên trái và dùng đúng tên hiện ở đó."]],
        out: "One row with two numbers.|Một dòng gồm hai con số.",
        outTable: [["products", "total_price"], [10, 1121]],
        checks: [
          { kind: "num", q: "products|products", want: 10, traps: [[0, "The file has not arrived yet. Wait until the data stream shows 10 records, then run again.|Dữ liệu chưa vào. Chờ data stream hiện 10 record rồi chạy lại."], [11, "The header row was read as data. Upload again.|Dòng tiêu đề bị đọc thành dữ liệu. Upload lại."], [20, "The file is in there twice. Delete the stream and upload it once.|File bị nạp hai lần. Xóa stream rồi upload một lần."]] },
          { kind: "num", q: "total_price|total_price", want: 1121, traps: [[2242, "Doubled: the file was loaded twice.|Gấp đôi: file bị nạp hai lần."]] },
        ],
        fixes: [
          ["SUM gives a type error|SUM báo lỗi kiểu dữ liệu", "price came in as Text. Create the stream again and set it to Number under Supported Fields.|price đang là Text. Tạo lại stream và đặt Number trong Supported Fields."],
          ["No File Upload tile|Không có ô File Upload", "Check that you have the permission set Data Cloud Architect.|Kiểm tra bạn có permission set Data Cloud Architect chưa."],
        ],
        src: [UPLOAD, QUERY],
      },
      {
        id: "map", where: "data", name: "Map them to the standard model|Map sang mô hình chuẩn",
        goal: "Personalization reads data model objects (DMO), not raw files. Connect your columns to the standard object Goods Product.|Personalization đọc data model object (DMO), không đọc file thô. Nối các cột của bạn vào object chuẩn Goods Product.",
        need: "Lab 3 passed.|Bài 3 đạt.",
        steps: [
          "Open the data stream lab_products. In the Data Mapping card, click <b>Start</b> → <b>Select Objects</b>. Find <b>Goods Product</b> and add it → <b>Done</b>.|Mở data stream lab_products. Ở thẻ Data Mapping, bấm <b>Start</b> → <b>Select Objects</b>. Tìm <b>Goods Product</b>, thêm vào → <b>Done</b>.",
          "Goods Product has no field for some columns. Open <b>Unmapped</b> → <b>Add New Field</b> and create: Category (Text), Image URL (Text), Price (Number), Product URL (Text). Skip any that exist already.|Goods Product thiếu field cho vài cột. Mở <b>Unmapped</b> → <b>Add New Field</b> và tạo: Category (Text), Image URL (Text), Price (Number), Product URL (Text). Cái nào có rồi thì bỏ qua.",
          "Connect the columns as in the input: click one on the left, then its partner on the right.|Nối các cột như phần input: bấm cột bên trái, rồi field tương ứng bên phải.",
          "<b>Save &amp; Close</b>. Run the SQL in the Query Editor.|<b>Save &amp; Close</b>. Chạy SQL trong Query Editor.",
        ],
        input: [["Mapping|Bảng nối", "product_id    ->  Goods Product Id\nproduct_name  ->  Product Name\ncategory      ->  Category\nprice         ->  Price\nimage_url     ->  Image URL\nproduct_url   ->  Product URL"],
          ["SQL|SQL", "SELECT COUNT(*) AS products, SUM(Price__c) AS total_price\nFROM ssot__GoodsProduct__dlm\nWHERE ssot__Id__c LIKE 'LAB-%'", "Your own field may have a slightly different API name. Pick it from the list on the left if Price__c is not found.|API name của field bạn tạo có thể hơi khác. Nếu không thấy Price__c thì chọn trong danh sách bên trái."]],
        out: "The same two numbers as in lab 3, now read from the standard object.|Đúng hai con số của bài 3, nhưng giờ đọc từ object chuẩn.",
        outTable: [["products", "total_price"], [10, 1121]],
        checks: [
          { kind: "num", q: "products|products", want: 10, traps: [[0, "Either the mapping was not saved, or product_id is not connected to Goods Product Id. It can also need a few minutes.|Mapping chưa lưu, hoặc product_id chưa nối với Goods Product Id. Cũng có thể cần chờ vài phút."]] },
          { kind: "num", q: "total_price|total_price", want: 1121, traps: [[0, "The products are there, but price is not connected.|Sản phẩm đã có nhưng price chưa được nối."]] },
          { kind: "text", q: "Which field is the primary key of Goods Product? Enter its API name|Field nào là khóa chính của Goods Product? Nhập API name", want: /^ssot__id__c$/i, traps: [[/product_id/i, "That is your column in the file. The question is about the standard object; look at the WHERE line.|Đó là cột trong file của bạn. Câu hỏi nói về object chuẩn; xem dòng WHERE."]] },
        ],
        fixes: [["You cannot connect price|Không nối được price", "The two sides have different types. Both must be Number.|Hai bên khác kiểu dữ liệu. Cả hai phải là Number."]],
        src: [SETUP, ["DMO reference: Goods Product", "https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/guide/c360dm-si-goodsproductdmo-dmo.html"]],
      },
      {
        id: "sales", where: "data", name: "Load what was sold|Nạp dữ liệu bán hàng",
        goal: "Add 26 sales lines and tell Data 360 that each line belongs to a product.|Thêm 26 dòng bán hàng và cho Data 360 biết mỗi dòng thuộc sản phẩm nào.",
        need: "Lab 4 passed.|Bài 4 đạt.",
        files: ["lab_sales.csv"],
        steps: [
          "Create a data stream with <b>File Upload</b> as in lab 3. API name: <code>lab_sales</code>. Category: <b>Engagement</b>. Event time: <code>event_time</code>. Primary key: <code>event_id</code>. Quantity and the two amounts are Number. <b>Deploy</b>.|Tạo data stream bằng <b>File Upload</b> như bài 3. API name: <code>lab_sales</code>. Category: <b>Engagement</b>. Event time: <code>event_time</code>. Primary key: <code>event_id</code>. Số lượng và hai cột tiền là Number. <b>Deploy</b>.",
          "Data Mapping → <b>Start</b> → <b>Select Objects</b> → <b>Sales Order Product Engagement</b>. Connect the columns as in the input. Save.|Data Mapping → <b>Start</b> → <b>Select Objects</b> → <b>Sales Order Product Engagement</b>. Nối các cột như phần input. Lưu.",
          "<b>Data Model</b> tab → Sales Order Product Engagement → <b>Relationships</b> → <b>Edit</b> → <b>New Relationship</b>: field <b>Product</b>, <b>N:1</b>, related object <b>Goods Product</b>, related field <b>Goods Product Id</b>. Save. Skip this if it exists.|Tab <b>Data Model</b> → Sales Order Product Engagement → <b>Relationships</b> → <b>Edit</b> → <b>New Relationship</b>: field <b>Product</b>, <b>N:1</b>, related object <b>Goods Product</b>, related field <b>Goods Product Id</b>. Lưu. Nếu có sẵn thì bỏ qua.",
          "Run the SQL and paste the whole result into the check.|Chạy SQL rồi dán cả kết quả vào ô kiểm tra.",
        ],
        input: [["Mapping|Bảng nối", "event_id    ->  Sales Order Product Engagement Id\nevent_time  ->  Engagement Date Time\ndevice_id   ->  Individual\norder_id    ->  Product Order Engagement\nproduct_id  ->  Product\nquantity    ->  Ordered Quantity\nline_total  ->  Total Line Amount\nunit_price  ->  (not mapped)"],
          ["SQL|SQL", "SELECT ssot__ProductId__c AS product_id, SUM(ssot__OrderedQuantity__c) AS units\nFROM ssot__SalesOrderProductEngagement__dlm\nWHERE ssot__ProductId__c LIKE 'LAB-%'\nGROUP BY ssot__ProductId__c\nORDER BY units DESC"]],
        out: "Nine rows. The kayak is missing because nobody bought one.|Chín dòng. Không có kayak vì chưa ai mua.",
        outTable: SOLD_ROWS,
        checks: [{ kind: "table", q: "Paste the nine rows|Dán chín dòng kết quả", want: SOLD, traps: [[{ "LAB-SOCK": [3], "LAB-TENT": [3], "LAB-MUG": [3] }, "These are numbers of lines, not units. Use SUM of the quantity, not COUNT.|Đây là số dòng, không phải số lượng. Dùng SUM của quantity, không dùng COUNT."], [{ "LAB-SOCK": [60], "LAB-TENT": [42] }, "Everything is doubled: the file was loaded twice.|Mọi số đều gấp đôi: file bị nạp hai lần."]] }],
        fixes: [
          ["No rows|Không có dòng nào", "Check that product_id is connected to Product, then wait a few minutes.|Kiểm tra product_id đã nối với Product, rồi chờ vài phút."],
          ["Event time cannot be chosen|Không chọn được event time", "event_time came in as Text. Set it to DateTime under Supported Fields.|event_time đang là Text. Đổi thành DateTime trong Supported Fields."],
        ],
        src: [SETUP, ["DMO reference: Sales Order Product Engagement", "https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/guide/c360dm-si-salesorderproductengagementdmo-dmo.html"]],
      },
      {
        id: "insight", where: "data", name: "Calculate the best sellers|Tính sản phẩm bán chạy",
        goal: "Save the sum as a calculated insight. The recommender will sort by it.|Lưu phép tính đó thành calculated insight. Recommender sẽ sắp xếp theo nó.",
        need: "Lab 5 passed.|Bài 5 đạt.",
        steps: [
          "Data Cloud → <b>Calculated Insights</b> → <b>New</b> → <b>Create with SQL Expression</b> → <b>Next</b>.|Data Cloud → <b>Calculated Insights</b> → <b>New</b> → <b>Create with SQL Expression</b> → <b>Next</b>.",
          "Enter the name, paste the first SQL, click <b>Check Syntax</b>. Then <b>Activate</b> → <b>Enable</b>.|Nhập tên, dán SQL thứ nhất, bấm <b>Check Syntax</b>. Rồi <b>Activate</b> → <b>Enable</b>.",
          "A Developer Edition ignores schedules. Open the insight’s menu and click <b>Publish Now</b>.|Developer Edition không chạy theo lịch. Mở menu của insight và bấm <b>Publish Now</b>.",
          "Wait until the status is Active and Last Run Status is Success. Run the second SQL in the Query Editor.|Chờ tới khi status là Active và Last Run Status là Success. Chạy SQL thứ hai trong Query Editor.",
        ],
        input: [["Insight name|Tên insight", "Lab Top Sellers"],
          ["SQL of the insight|SQL của insight", "SELECT ssot__GoodsProduct__dlm.ssot__Id__c AS goods_product_id__c,\n  SUM(ssot__SalesOrderProductEngagement__dlm.ssot__OrderedQuantity__c) AS total_sold_units__c\nFROM ssot__GoodsProduct__dlm\nJOIN ssot__SalesOrderProductEngagement__dlm\n  ON ssot__SalesOrderProductEngagement__dlm.ssot__ProductId__c = ssot__GoodsProduct__dlm.ssot__Id__c\nGROUP BY ssot__GoodsProduct__dlm.ssot__Id__c", "The product id must be the primary key of Goods Product. Otherwise the insight cannot be added to the graph in lab 7. A warning about key qualifiers is fine here: the data has one source.|Mã sản phẩm phải là khóa chính của Goods Product, nếu không thì bài 7 không thêm insight vào graph được. Cảnh báo về key qualifier ở đây không sao, vì dữ liệu chỉ có một nguồn."],
          ["SQL to read the result|SQL đọc kết quả", "SELECT goods_product_id__c, total_sold_units__c\nFROM Lab_Top_Sellers__cio\nWHERE goods_product_id__c LIKE 'LAB-%'\nORDER BY total_sold_units__c DESC"]],
        out: "The same nine rows as in lab 5, now from the insight.|Đúng chín dòng của bài 5, nhưng giờ lấy từ insight.",
        outTable: SOLD_ROWS,
        checks: [
          { kind: "table", q: "Paste the rows of the insight|Dán các dòng của insight", want: SOLD, traps: [[{ "LAB-SOCK": [60], "LAB-TENT": [42] }, "Doubled: a product or a sale exists twice.|Gấp đôi: có sản phẩm hoặc lượt bán bị trùng."]] },
          { kind: "tick", q: "On the insight’s page|Trên trang của insight", items: ["Status is Active|Status là Active", "Last Run Status is Success|Last Run Status là Success"] },
        ],
        fixes: [
          ["ORDER BY is rejected|Báo lỗi ORDER BY", "Insights do not allow it. Sort when you read the result, not inside the insight.|Insight không cho dùng. Sắp xếp lúc đọc kết quả, không đặt trong insight."],
          ["A name is rejected|Báo lỗi tên cột", "Every column of an insight must end in __c.|Mọi cột trong insight phải kết thúc bằng __c."],
          ["Zero rows|Không có dòng nào", "It has not been published yet, or it ran before lab 5 was finished. Click Publish Now again.|Chưa publish, hoặc đã chạy trước khi bài 5 xong. Bấm Publish Now lần nữa."],
        ],
        src: [["Trailhead: create a calculated insight", "https://trailhead.salesforce.com/content/learn/modules/data-cloud-enrichments/configure-data-cloud-to-calculate-an-accounts-cases"], ["SFMC Tips #177 (blog)", "https://medium.com/@marketingcloudtips/marketing-cloud-next-repeater-component-and-recommender-fb41b9c72ad0"], ["Help: Developer Edition limits", HELP + "data.c360_a_limits_and_guidelines_dev_ed.htm"]],
      },
      {
        id: "graph", where: "data", name: "Build the item graph|Dựng item graph",
        goal: "A data graph packs a product and its sales number into one record that can be read fast.|Data graph gói sản phẩm và số lượng bán vào một bản ghi, đọc rất nhanh.",
        need: "Labs 4 and 6 passed.|Bài 4 và bài 6 đạt.",
        steps: [
          "Data Cloud → <b>Data Graphs</b> → <b>New</b> → <b>Start from Scratch</b> → <b>Standard Data Graph</b>.|Data Cloud → <b>Data Graphs</b> → <b>New</b> → <b>Start from Scratch</b> → <b>Standard Data Graph</b>.",
          "Enter the name. Primary Data Model Object: <b>Goods Product</b>.|Nhập tên. Primary Data Model Object: <b>Goods Product</b>.",
          "Select the fields Category, Image URL, Price, Product Name, Product URL.|Chọn các field Category, Image URL, Price, Product Name, Product URL.",
          "In the tree, click the plus next to Goods Product and choose <b>Lab Top Sellers</b>.|Trên cây object, bấm dấu cộng cạnh Goods Product và chọn <b>Lab Top Sellers</b>.",
          "<b>Save and Build</b>, keep the refresh interval, <b>Save and Build</b> again. Wait until it is built.|<b>Save and Build</b>, giữ nguyên refresh interval, rồi <b>Save and Build</b> lần nữa. Chờ dựng xong.",
        ],
        input: [["Graph name|Tên graph", "Lab Products"]],
        out: "The graph Lab Products is built. Its tree has two parts: Goods Product with your fields, and Lab Top Sellers with total_sold_units.|Graph Lab Products dựng xong. Cây có hai phần: Goods Product với các field của bạn, và Lab Top Sellers với total_sold_units.",
        checks: [
          { kind: "tick", q: "Tick what you see|Đánh dấu những gì bạn thấy", items: ["The last build succeeded|Lần build cuối thành công", "Price is among the selected fields|Price nằm trong các field đã chọn", "Lab Top Sellers sits under Goods Product|Lab Top Sellers nằm dưới Goods Product"] },
          { kind: "pick", q: "You forget Price in this graph. What happens in the next lab?|Nếu quên chọn Price ở graph này, bài sau sẽ ra sao?", opts: [
            ["Nothing, the recommender reads the object itself|Không sao, recommender đọc thẳng từ object", false, "It reads the graph, not the object.|Recommender đọc graph, không đọc object."],
            ["You cannot filter on price|Không lọc theo giá được", true, "Right: a recommender only knows fields chosen in the graph.|Đúng: recommender chỉ biết những field đã chọn trong graph."],
            ["Every product gets price 0|Mọi sản phẩm có giá 0", false, "The field would not be there at all.|Field đó sẽ không có mặt luôn."]] },
        ],
        fixes: [["Lab Top Sellers is not offered|Không thấy Lab Top Sellers để chọn", "The insight must be Active and must use the Goods Product Id as its dimension. See lab 6.|Insight phải Active và dùng Goods Product Id làm dimension. Xem lại bài 6."]],
        src: [["Partner workshop: Item Data Graphs", WS + "item-data-graphs.html"]],
      },
      {
        id: "recommender", where: "app", name: "Build the recommender|Dựng recommender",
        goal: "Show the best sellers, but leave out cheap items: price above 10.|Gợi ý hàng bán chạy, nhưng bỏ món rẻ: chỉ lấy giá trên 10.",
        need: "Labs 2 and 7 passed.|Bài 2 và bài 7 đạt.",
        steps: [
          "App Launcher → <b>Personalization</b> → <b>Recommenders</b> → <b>New Recommender</b>.|App Launcher → <b>Personalization</b> → <b>Recommenders</b> → <b>New Recommender</b>.",
          "Data Space: default. Profile Data Graph: <b>RT Profile</b>. Item Data Graph: <b>Lab Products</b>. Continue.|Data Space: default. Profile Data Graph: <b>RT Profile</b>. Item Data Graph: <b>Lab Products</b>. Bấm Continue.",
          "Choose <b>Rule-Based Recommendations</b>. Data Graph Resource: Calculated Insights → Lab Top Sellers → total_sold_units. Sort Order: <b>Descending</b>.|Chọn <b>Rule-Based Recommendations</b>. Data Graph Resource: Calculated Insights → Lab Top Sellers → total_sold_units. Sort Order: <b>Descending</b>.",
          "<b>Add Condition</b>: Direct Attributes → Price, filter type <b>Static</b>, operator <b>Is Greater Than</b>, value <code>10</code>.|<b>Add Condition</b>: Direct Attributes → Price, filter type <b>Static</b>, operator <b>Is Greater Than</b>, value <code>10</code>.",
          "Enter the name and save. Wait until the recommender is ready.|Nhập tên và lưu. Chờ recommender sẵn sàng.",
          "In the row menu, click <b>Simulate</b>, choose any person, and read the list. No person to choose? Go on: lab 11 tests the same list through the API. When it passes, come back and paste the list here.|Ở menu của dòng, bấm <b>Simulate</b>, chọn một người bất kỳ và xem danh sách. Không có ai để chọn? Cứ làm tiếp: bài 11 kiểm tra đúng danh sách này qua API. Đạt bài 11 rồi thì quay lại dán danh sách vào đây.",
        ],
        input: [["Recommender name|Tên recommender", "Lab Best Sellers"]],
        out: "Products in this order. Socks (30 sold) and mugs (19 sold) are missing because of the price. The kayak may appear at the end or not at all.|Sản phẩm theo đúng thứ tự này. Tất (bán 30) và cốc (bán 19) không có mặt vì giá. Kayak có thể nằm cuối hoặc không có.",
        outTable: [["Position|Vị trí", "product_id", "units"], [1, "LAB-TENT", 21], [2, "LAB-LAMP", 17], [3, "LAB-PACK", 14], [4, "LAB-STOVE", 11], [5, "LAB-MAT", 8], [6, "LAB-CHAIR", 5], [7, "LAB-HAMMOCK", 3]],
        checks: [Object.assign({ kind: "order", q: "Paste the list, best first (ids or names, at least three)|Dán danh sách từ đầu xuống (mã hoặc tên, ít nhất ba)" }, ORDER)],
        fixes: [
          ["The list is empty|Danh sách trống", "Check that the graph was built after the insight ran. Then remove the filter for a moment: if products appear, the filter is the cause.|Kiểm tra graph có được build sau khi insight chạy không. Rồi thử bỏ bộ lọc: nếu sản phẩm hiện ra thì lỗi nằm ở bộ lọc."],
          ["Total sold units is not offered|Không chọn được số lượng bán", "The insight is not in the graph. Go back to lab 7, step 4.|Insight chưa nằm trong graph. Quay lại bài 7, bước 4."],
        ],
        src: [BUILD, ["Partner workshop: Recommenders", WS + "recommenders.html"]],
      },
      {
        id: "schema", where: "app", name: "Decide what comes back|Chọn thông tin trả về",
        goal: "A content schema lists the fields a website receives, for example name, price and picture. Nothing else leaves Salesforce.|Content schema liệt kê các field mà website nhận được, ví dụ tên, giá, ảnh. Ngoài ra không có gì rời khỏi Salesforce.",
        need: "Lab 7 passed.|Bài 7 đạt.",
        steps: [
          "Personalization → <b>Content Schemas</b> → <b>New</b> → <b>Manual Setup</b> → <b>Next</b>.|Personalization → <b>Content Schemas</b> → <b>New</b> → <b>Manual Setup</b> → <b>Next</b>.",
          "Data Space: default. Personalization Type: <b>Recommendations</b>. Name: the first input.|Data Space: default. Personalization Type: <b>Recommendations</b>. Tên: input thứ nhất.",
          "<b>Add Attribute</b> with the label from the second input. Next.|<b>Add Attribute</b>, nhãn là input thứ hai. Bấm Next.",
          "If it asks for an object, choose <b>Goods Product</b>. Move Product Name, Price, Image URL and Product URL to <b>Selected DMO Fields</b>. Save.|Nếu được hỏi object thì chọn <b>Goods Product</b>. Chuyển Product Name, Price, Image URL, Product URL sang <b>Selected DMO Fields</b>. Lưu.",
        ],
        input: [["Schema name|Tên schema", "Lab Recs"], ["Attribute label|Nhãn attribute", "Recs Header"]],
        out: "The schema Lab Recs shows the object Goods Product, one attribute and four chosen fields, plus the product id.|Schema Lab Recs có object Goods Product, một attribute và bốn field đã chọn, cộng thêm mã sản phẩm.",
        checks: [
          { kind: "tick", q: "Tick what you see|Đánh dấu những gì bạn thấy", items: ["Personalization Type is Recommendations|Personalization Type là Recommendations", "The attribute Recs Header is there|Có attribute Recs Header", "Product Name, Price, Image URL and Product URL are selected|Đã chọn Product Name, Price, Image URL, Product URL"] },
          { kind: "text", q: "API name of the schema|API name của schema", want: /^Lab_Recs$/, traps: [[/^lab[ _]recs$/i, "Nearly. Copy it exactly as shown: API names use an underscore, and capitals matter here.|Gần đúng. Copy y nguyên trên màn hình: API name dùng dấu gạch dưới, và ở đây phân biệt chữ hoa."]] },
        ],
        fixes: [["Price is not in the list|Không thấy Price trong danh sách", "The field must be mapped (lab 4) and chosen in the graph (lab 7).|Field phải được map (bài 4) và được chọn trong graph (bài 7)."]],
        src: [SCHEMAS, USE],
      },
      {
        id: "point", where: "app", name: "Create a point and a decision|Tạo point và decision",
        goal: "A personalization point is the place a website asks about. A decision says what to answer there.|Personalization point là chỗ website hỏi tới. Decision quyết định trả lời gì ở chỗ đó.",
        need: "Labs 8 and 9 done.|Bài 8 và bài 9 xong.",
        steps: [
          "Personalization → <b>Personalization Points</b> → <b>New</b> → <b>Manual Setup</b>.|Personalization → <b>Personalization Points</b> → <b>New</b> → <b>Manual Setup</b>.",
          "Data Space: default. Profile Data Graph: Real-Time → <b>RT Profile</b>. Name: first input. Type: <b>Recommendations</b>. Content Schema: <b>Lab Recs</b>. Save.|Data Space: default. Profile Data Graph: Real-Time → <b>RT Profile</b>. Tên: input thứ nhất. Type: <b>Recommendations</b>. Content Schema: <b>Lab Recs</b>. Lưu.",
          "Open the point → <b>Related</b> → Personalization Decisions → <b>New</b>. Name: second input. Decision State: <b>Live</b>, if shown.|Mở point → <b>Related</b> → Personalization Decisions → <b>New</b>. Tên: input thứ hai. Decision State: <b>Live</b>, nếu có mục này.",
          "Recommender: <b>Lab Best Sellers</b>. Recs Header: third input. Targeting: <b>Always (No Conditions)</b>. Save.|Recommender: <b>Lab Best Sellers</b>. Recs Header: input thứ ba. Targeting: <b>Always (No Conditions)</b>. Lưu.",
        ],
        input: [["Point name|Tên point", "Lab Homepage Recs"], ["Decision name|Tên decision", "Lab Best Sellers for Everyone"], ["Recs Header|Recs Header", "Bestsellers right now"]],
        out: "The point has the API name Lab_Homepage_Recs and one decision that is Live.|Point có API name Lab_Homepage_Recs và một decision đang Live.",
        checks: [
          { kind: "text", q: "API name of the point|API name của point", want: /^Lab_Homepage_Recs$/, traps: [[/^lab[ _]homepage[ _]recs$/i, "Copy it exactly as shown in the org, with underscores.|Copy y nguyên trong org, có dấu gạch dưới."]] },
          { kind: "pick", q: "What is the state of the decision?|Decision đang ở trạng thái nào?", opts: [["Live|Live", true, "Good: only Live decisions are used.|Tốt: chỉ decision Live mới được dùng."], ["Draft|Draft", false, "The API skips drafts. Change it to Live.|API bỏ qua bản Draft. Đổi sang Live."]] },
        ],
        fixes: [["Lab Best Sellers is not offered|Không thấy Lab Best Sellers", "The recommender is not ready yet, or it uses another profile graph than the point.|Recommender chưa sẵn sàng, hoặc dùng profile graph khác với point."]],
        src: [USE, POINTS],
      },
      {
        id: "api", where: "app", name: "Ask like a website does|Gọi thử như một website",
        goal: "Send the same request a website sends, and read the answer. This is the real proof that labs 2 to 10 work together.|Gửi đúng yêu cầu mà website sẽ gửi, rồi đọc câu trả lời. Đây mới là bằng chứng bài 2 đến bài 10 chạy được với nhau.",
        need: "Lab 10 passed. Terminal on a Mac, or Postman.|Bài 10 đạt. Có Terminal trên Mac, hoặc Postman.",
        steps: [
          "Gear → Data Cloud Setup → Home → Your Home Org Details. Copy the <b>Tenant Endpoint</b>.|Bánh răng → Data Cloud Setup → Home → Your Home Org Details. Copy <b>Tenant Endpoint</b>.",
          "Copy the command, replace <code>YOUR_TENANT_ENDPOINT</code>, and run it in Terminal. The address must have https:// once only.|Copy lệnh, thay <code>YOUR_TENANT_ENDPOINT</code>, rồi chạy trong Terminal. Địa chỉ chỉ có một lần https://.",
          "In Postman: method POST, the same address, Body → raw → JSON, and paste the part between the single quotes.|Dùng Postman: method POST, cùng địa chỉ, Body → raw → JSON, dán phần nằm giữa hai dấu nháy đơn.",
          "Paste the whole answer into the check.|Dán toàn bộ câu trả lời vào ô kiểm tra.",
        ],
        input: [["Command|Lệnh", request("Lab_Homepage_Recs"), "lab-visitor-1 is a made-up visitor. That is fine: the decision has no conditions, so everyone gets it.|lab-visitor-1 là khách tự đặt ra. Không sao: decision không có điều kiện nên ai cũng nhận được."]],
        out: "JSON whose personalizations list has the point Lab_Homepage_Recs, the header “Bestsellers right now”, and products in the order of lab 8: tent, lamp, backpack…|JSON có danh sách personalizations với point Lab_Homepage_Recs, tiêu đề “Bestsellers right now”, và sản phẩm theo thứ tự ở bài 8: lều, đèn, ba lô…",
        checks: [{
          kind: "json", q: "Paste the JSON answer|Dán JSON trả về",
          test: function (o, tools) {
            var problem = apiProblem(o, "Lab_Homepage_Recs");
            if (problem) return { ok: false, text: problem };
            var p = o.personalizations[0];
            if (!p.data || !p.data.length) return { ok: false, text: "The decision was found, but it has no products. Look at the recommender: is it ready, and does Simulate show a list?|Đã tìm thấy decision nhưng không có sản phẩm. Xem lại recommender: đã sẵn sàng chưa, Simulate có ra danh sách không?" };
            var r = tools.order(ORDER, p.data.map(function (x) { return JSON.stringify(x); }).join("\n"));
            if (!r.ok) return r;
            if (!/bestsellers right now/i.test(JSON.stringify(p.attributes || {}))) return { ok: false, text: "The products are right, but the header is missing. Open the decision and fill in Recs Header.|Sản phẩm đúng rồi nhưng thiếu tiêu đề. Mở decision và điền Recs Header." };
            return { ok: true, text: "Right point, right header, and " + p.data.length + " products in the right order.|Đúng point, đúng tiêu đề, và " + p.data.length + " sản phẩm đúng thứ tự." };
          },
        }],
        fixes: [
          ["Could not resolve host|Báo Could not resolve host", "The address is wrong. Copy the Tenant Endpoint again, without a space or a second https://.|Sai địa chỉ. Copy lại Tenant Endpoint, không thừa dấu cách hay https:// thứ hai."],
          ["401 or 403|Lỗi 401 hoặc 403", "The point may require signed-in requests. Look at its authentication settings.|Point có thể đang bắt buộc xác thực. Xem phần authentication của point."],
        ],
        src: [POINTS, API],
      },
      {
        id: "greeting", where: "app", name: "Greet a visitor you do not know|Chào một khách chưa quen",
        goal: "Use a person’s first name, and a safe word when there is none. Without that word, strangers would read “Hi ,”.|Chào bằng tên khách, và có từ thay thế khi chưa biết tên. Thiếu từ đó, khách lạ sẽ thấy “Hi ,”.",
        need: "Lab 11 passed.|Bài 11 đạt.",
        steps: [
          "Create a content schema as in lab 9, but with type <b>Dynamic Content</b>. Name: <code>Lab Banner</code>. Add one attribute: <code>Header</code>.|Tạo content schema như bài 9, nhưng type là <b>Dynamic Content</b>. Tên: <code>Lab Banner</code>. Thêm một attribute: <code>Header</code>.",
          "Create a point: name <code>Lab Welcome</code>, graph RT Profile, type <b>Dynamic Content</b>, schema <b>Lab Banner</b>.|Tạo point: tên <code>Lab Welcome</code>, graph RT Profile, type <b>Dynamic Content</b>, schema <b>Lab Banner</b>.",
          "Add a decision <code>Lab Hello</code>, state Live. Paste the header from the input.|Thêm decision <code>Lab Hello</code>, trạng thái Live. Dán tiêu đề ở phần input.",
          "Select the text <code>[first name]</code>, click <b>Add Merge Field</b>. Attribute: Direct Attributes → First Name. Default Text: <code>camper</code>.|Bôi đen <code>[first name]</code>, bấm <b>Add Merge Field</b>. Attribute: Direct Attributes → First Name. Default Text: <code>camper</code>.",
          "Targeting: Always. Save, then run the command as in lab 11.|Targeting: Always. Lưu, rồi chạy lệnh như bài 11.",
        ],
        input: [["Header|Header", "Hi [first name], ready to camp?"], ["Command|Lệnh", request("Lab_Welcome")]],
        out: "lab-visitor-1 has no first name, so the answer contains: Hi camper, ready to camp?|lab-visitor-1 không có tên, nên câu trả lời chứa: Hi camper, ready to camp?",
        checks: [{
          kind: "json", q: "Paste the JSON answer|Dán JSON trả về",
          test: function (o) {
            var problem = apiProblem(o, "Lab_Welcome");
            if (problem) return { ok: false, text: problem };
            var all = JSON.stringify(o.personalizations[0]);
            if (/Hi camper, ready to camp\?/.test(all)) return { ok: true, text: "The unknown visitor gets the default word.|Khách lạ nhận được từ thay thế." };
            if (/\[first name\]/i.test(all)) return { ok: false, text: "The placeholder is still plain text. Select it and use Add Merge Field.|[first name] vẫn chỉ là chữ gõ tay. Bôi đen nó rồi dùng Add Merge Field." };
            if (/Hi\s*,/.test(all)) return { ok: false, text: "The name is empty: Default Text was not filled in.|Tên bị trống: chưa điền Default Text." };
            return { ok: false, text: "The header “Hi camper, ready to camp?” is not in this answer. Compare the Header text and the Default Text.|Không thấy “Hi camper, ready to camp?” trong câu trả lời. So lại Header và Default Text." };
          },
        }],
        fixes: [["First Name is not offered|Không có First Name để chọn", "The kit’s graph may not include it. Take another text field of the person instead; the default word still shows.|Graph của kit có thể không có field này. Chọn một field chữ khác của khách; từ thay thế vẫn hiện."]],
        src: [POINTS, SCHEMAS],
      },
      {
        id: "experiment", where: "app", name: "Run an experiment|Chạy thử nghiệm A/B",
        goal: "Show two headers for the same products and let Salesforce split the visitors.|Hiện hai tiêu đề cho cùng một danh sách và để Salesforce chia khách.",
        need: "Lab 11 passed.|Bài 11 đạt.",
        steps: [
          "Create a point as in lab 10: name <code>Lab Recs Test</code>, type Recommendations, schema <b>Lab Recs</b>. Do not add a decision.|Tạo point như bài 10: tên <code>Lab Recs Test</code>, type Recommendations, schema <b>Lab Recs</b>. Không thêm decision.",
          "Open it → <b>Related</b> → Experiment → <b>New</b>. Name: <code>Lab Header Test</code>. Primary metric: the purchase revenue metric of the kit. Click Next past targeting.|Mở point → <b>Related</b> → Experiment → <b>New</b>. Tên: <code>Lab Header Test</code>. Primary metric: chỉ số doanh thu mua hàng có trong kit. Bấm Next qua phần targeting.",
          "Cohort 1 (Control): recommender Lab Best Sellers, header A. Cohort 2: the same recommender, header B, percentage <code>50</code>. Save.|Cohort 1 (Control): recommender Lab Best Sellers, tiêu đề A. Cohort 2: cùng recommender, tiêu đề B, tỷ lệ <code>50</code>. Lưu.",
          "In the row menu, click <b>Start</b>. Then run the command. Change lab-visitor-1 to -2, -3 and so on until you have seen both headers.|Ở menu của dòng, bấm <b>Start</b>. Rồi chạy lệnh. Đổi lab-visitor-1 thành -2, -3… tới khi gặp đủ hai tiêu đề.",
        ],
        input: [["Header A|Tiêu đề A", "Bestsellers right now"], ["Header B|Tiêu đề B", "Popular with campers"], ["Command|Lệnh", request("Lab_Recs_Test")]],
        out: "Each answer has the same products and one of the two headers. About half of the visitors get each one, so a few tries may all give the same header.|Mỗi câu trả lời có cùng danh sách và một trong hai tiêu đề. Khoảng một nửa khách nhận mỗi loại, nên thử vài lần vẫn có thể ra cùng một tiêu đề.",
        checks: [
          headerCheck("Paste an answer with header A|Dán một câu trả lời có tiêu đề A", /bestsellers right now/i, "Bestsellers right now"),
          headerCheck("Paste an answer with header B|Dán một câu trả lời có tiêu đề B", /popular with campers/i, "Popular with campers"),
          { kind: "pick", q: "After 300 visitors, B is ahead. Do you stop?|Sau 300 khách, B đang dẫn. Dừng luôn không?", opts: [
            ["Yes, B wins|Dừng, B thắng", false, "Too early: Salesforce needs at least 1,000 people in a cohort before it picks a winner.|Quá sớm: Salesforce cần ít nhất 1.000 người mỗi cohort mới chọn bên thắng."],
            ["No, wait for at least 1,000 people in each cohort|Chưa, chờ ít nhất 1.000 người mỗi cohort", true, "Right. A small lead with few people is often luck.|Đúng. Ít người mà hơn nhau một chút thường chỉ là may rủi."]] },
        ],
        fixes: [["The answer is empty|Câu trả lời trống", "Only started experiments count. Check the state.|Chỉ experiment đã Start mới được tính. Kiểm tra trạng thái."], ["No revenue metric|Không có chỉ số doanh thu", "Any metric of the kit will do here. You are testing the split, not the winner.|Chọn chỉ số nào của kit cũng được. Bài này thử cách chia khách, không chọn bên thắng."]],
        src: [POINTS],
      },
      {
        id: "badge", where: "app", name: "Let Trailhead look into your org|Để Trailhead kiểm tra thẳng org",
        goal: "Trailhead can see your playground, this page cannot. Build its two recommenders, including one that learns by itself, and let it check them.|Trailhead nhìn được vào playground, trang này thì không. Dựng hai recommender của họ, trong đó có một cái tự học, rồi để Trailhead chấm.",
        need: "Lab 2 passed, in a Trailhead playground.|Bài 2 đạt, trên playground Trailhead.",
        steps: [
          "Open the first Trailhead unit below. Your kit from lab 2 is its setup, so continue at <b>Update Data Graph</b>.|Mở bài Trailhead thứ nhất bên dưới. Kit ở bài 2 chính là phần chuẩn bị của họ, nên làm tiếp từ <b>Update Data Graph</b>.",
          "Build <b>Cloud Kicks Top Sellers</b> with exactly the values on that page. You know every step from lab 8.|Dựng <b>Cloud Kicks Top Sellers</b> đúng các giá trị trên trang đó. Bạn đã làm mọi bước này ở bài 8.",
          "Build <b>Cloud Kicks Maximize Revenue</b>. It is objective-based: you choose the goal, and a model learns from views, carts and purchases.|Dựng <b>Cloud Kicks Maximize Revenue</b>. Loại này theo mục tiêu: bạn chọn đích, model học từ lượt xem, giỏ hàng và lượt mua.",
          "Click <b>Check Challenge</b> on Trailhead. Then do the same with the second unit.|Bấm <b>Check Challenge</b> trên Trailhead. Rồi làm tương tự với bài thứ hai.",
        ],
        out: "Trailhead gives 500 points for each of the two units.|Trailhead cho 500 điểm mỗi bài.",
        checks: [
          { kind: "tick", q: "What Trailhead says|Trailhead báo gì", items: ["Build and Test Recommenders: passed|Build and Test Recommenders: đạt", "Use Recommenders to Deliver Personalized Experiences: passed|Use Recommenders to Deliver Personalized Experiences: đạt"] },
          { kind: "pick", q: "A new shop has no visits and no sales yet. Which kind do you start with?|Shop mới mở, chưa có lượt xem hay đơn nào. Bắt đầu bằng loại nào?", opts: [
            ["Objective-based|Theo mục tiêu", false, "It has nothing to learn from yet.|Chưa có dữ liệu gì để học."],
            ["Rule-based|Theo quy tắc", true, "Right: it needs no training. Switch when there is enough history.|Đúng: loại này không cần huấn luyện. Khi đủ dữ liệu thì chuyển."]] },
        ],
        fixes: [["Trailhead does not accept a step|Trailhead không chấp nhận", "It compares names exactly. Check for extra spaces and the data graph Training Products.|Trailhead so tên chính xác từng chữ. Kiểm tra dấu cách thừa và data graph Training Products."]],
        src: [BUILD, USE],
      },
      {
        id: "shop", where: "app", name: "Send real visits from a website|Gửi lượt xem thật từ một website",
        goal: "Connect our sample shop to your org, then watch your own clicks arrive as data.|Nối shop mẫu của trang này với org của bạn, rồi xem chính cú bấm của bạn biến thành dữ liệu.",
        need: "Lab 2 passed. You can do this lab right after it.|Bài 2 đạt. Làm bài này ngay sau bài 2 cũng được.",
        steps: [
          "Data Cloud Setup → <b>Websites &amp; Mobile Apps</b> → <b>Training</b>. Look at the Schema panel. If it already lists events such as catalog and cart, leave it. If it is empty, save <a href=\"https://partnerworkshops.salesforce.com/data/web-connector-schema.json\" target=\"_blank\" rel=\"noopener\">Salesforce’s schema file</a> to your computer and upload it there.|Data Cloud Setup → <b>Websites &amp; Mobile Apps</b> → <b>Training</b>. Xem khung Schema. Nếu đã có các event như catalog, cart thì để nguyên. Nếu trống thì lưu <a href=\"https://partnerworkshops.salesforce.com/data/web-connector-schema.json\" target=\"_blank\" rel=\"noopener\">file schema của Salesforce</a> về máy rồi upload vào đó.",
          "Do not upload a sitemap: the shop already has its own.|Đừng upload sitemap: shop đã có sẵn sitemap riêng.",
          "At the bottom of that page, copy the script address (it may be called Script URL or CDN URL).|Ở cuối trang đó, copy link script (có thể ghi là Script URL hoặc CDN URL).",
          "Open <a href=\"../shop/\" target=\"_blank\">the sample shop</a>. In Settings, paste the address and click <b>Save and connect</b>. Accept the consent question.|Mở <a href=\"../shop/\" target=\"_blank\">shop mẫu</a>. Trong phần Cài đặt, dán link vào và bấm <b>Lưu và kết nối</b>. Bấm Đồng ý khi được hỏi.",
          "Open the tent, add it to the cart, open the cart and buy. Then use <b>Join</b> with the made-up person.|Mở cái lều, thêm vào giỏ, mở giỏ và bấm mua. Rồi vào <b>Đăng ký</b> với người tự đặt ra.",
          "Copy the Device ID in the shop. In your org: App Launcher → <b>Data Cloud</b> → <b>Data Streams</b>, and note the object behind the Training behavioral events stream. Then <b>Data Explorer</b> → Data Lake Object → that object, and look for your Device ID. New events need some minutes.|Copy Device ID trong shop. Trong org: App Launcher → <b>Data Cloud</b> → <b>Data Streams</b>, xem stream behavioral events của Training ghi vào object nào. Rồi <b>Data Explorer</b> → Data Lake Object → chọn object đó và tìm Device ID của bạn. Sự kiện mới cần vài phút mới tới.",
        ],
        out: "In the shop: SDK is Running, Calls is above 0, and the events View Catalog Object, Add To Cart and Purchase say To SDK. In the org: rows with your Device ID, one of them for LAB-TENT.|Trong shop: SDK ghi Đang chạy, Lượt gọi lớn hơn 0, các sự kiện View Catalog Object, Add To Cart, Purchase ghi Vào SDK. Trong org: có các dòng mang Device ID của bạn, trong đó có dòng của LAB-TENT.",
        checks: [
          { kind: "tick", q: "Tick what you see in the shop|Đánh dấu những gì bạn thấy trong shop", items: ["SDK is Running|SDK ghi Đang chạy", "Calls is above 0|Lượt gọi lớn hơn 0", "Purchase says To SDK|Purchase ghi Vào SDK"] },
          { kind: "text", q: "From the org: paste the row, or the product ID, of the tent you viewed|Từ org: dán dòng dữ liệu, hoặc mã sản phẩm, của cái lều bạn đã xem", want: /LAB-TENT/, traps: [[/LAB-/, "That is another product. Look for the row of the tent.|Đó là sản phẩm khác. Tìm dòng của cái lều."]] },
          { kind: "pick", q: "A visitor declines the consent question. What reaches your org?|Một khách bấm Từ chối. Org của bạn nhận được gì?", opts: [
            ["Everything, but without a name|Mọi thứ, chỉ thiếu tên", false, "No: without consent the SDK does not send what they do.|Không: chưa đồng ý thì SDK không gửi hành vi của họ."],
            ["None of their clicks|Không cú bấm nào của họ", true, "Right: the SDK waits for an opt-in before it collects.|Đúng: SDK chờ khách đồng ý rồi mới thu thập."]] },
        ],
        fixes: [
          ["SDK did not load|SDK không tải được", "Copy the address again. An ad blocker often stops this script: turn it off for this page.|Copy lại link. Trình chặn quảng cáo hay chặn script này: tắt nó cho trang shop."],
          ["Events say To SDK, but nothing arrives|Sự kiện ghi Vào SDK nhưng org không có gì", "Usually the schema is missing, so the SDK drops the event. Press F12, open Console, and read the lines of the SDK. Also check that the data stream is Active.|Hay gặp nhất là thiếu schema nên SDK bỏ sự kiện. Bấm F12, mở Console và đọc các dòng của SDK. Kiểm tra thêm data stream có Active không."],
          ["You find no Device ID column|Không thấy cột Device ID", "Add it with the column settings of Data Explorer. Or sort by the newest date.|Thêm cột đó trong phần chọn cột của Data Explorer. Hoặc sắp xếp theo ngày mới nhất."],
        ],
        src: [["Developer guide: Integrate the Interactions SDK", "https://developer.salesforce.com/docs/marketing/einstein-personalization/guide/integrate-salesforce-interactions-sdk.html"], ["Partner workshop: Web Schemas", WS + "web-schemas.html"], ["Developer guide: Consent", "https://developer.salesforce.com/docs/data/salesforce-interactions-sdk/guide/c360a-api-consent.html"]],
      },
      {
        id: "onsite", where: "app", name: "Show your recommender on the shop|Cho recommender hiện trên shop",
        goal: "Let the home page of the shop ask your org what to show.|Để trang chủ của shop hỏi org của bạn nên hiện gì.",
        need: "Labs 11 and 15 passed. Lab 12 adds the greeting.|Bài 11 và bài 15 đạt. Có thêm bài 12 thì hiện cả lời chào.",
        steps: [
          "Open <a href=\"../shop/\" target=\"_blank\">the shop</a>. In Settings, check the two point names. They must match the API names in your org.|Mở <a href=\"../shop/\" target=\"_blank\">shop</a>. Trong phần Cài đặt, xem hai tên point. Chúng phải trùng API name trong org.",
          "Go to the home page. The label above the first products must change to <b>Chosen by Salesforce</b>.|Về trang chủ. Nhãn phía trên hàng sản phẩm đầu tiên phải đổi thành <b>Do Salesforce chọn</b>.",
          "Open one of these products from that first row. Its View Catalog Object event now carries a personalization id: this is how Salesforce knows the suggestion worked.|Mở một sản phẩm từ hàng đầu tiên đó. Sự kiện View Catalog Object giờ có thêm mã personalization: nhờ vậy Salesforce biết gợi ý có hiệu quả.",
          "Try the point of lab 13, <code>Lab_Recs_Test</code>. Click <b>Become a new visitor</b> a few times and watch the header change.|Thử point của bài 13, <code>Lab_Recs_Test</code>. Bấm <b>Thành khách mới</b> vài lần và xem tiêu đề đổi.",
        ],
        input: [["Point for products|Point trả về sản phẩm", "Lab_Homepage_Recs"], ["Point for the greeting|Point trả về lời chào", "Lab_Welcome"]],
        out: "The first row has the header “Bestsellers right now” and products in the order of lab 8: tent, lamp, backpack…|Hàng đầu tiên có tiêu đề “Bestsellers right now” và sản phẩm theo thứ tự bài 8: lều, đèn, ba lô…",
        checks: [
          Object.assign({ kind: "order", q: "Type the codes of the first row, in order (LAB-…)|Gõ các mã ở hàng đầu tiên, theo thứ tự (LAB-…)" }, ORDER),
          { kind: "pick", q: "Your org does not answer. What should a visitor see?|Org của bạn không trả lời. Khách nên thấy gì?", opts: [
            ["An empty space|Một khoảng trống", false, "Then every fault at Salesforce breaks your page.|Vậy thì Salesforce trục trặc là trang của bạn hỏng theo."],
            ["The shop’s default products|Sản phẩm mặc định của shop", true, "Right: disconnect the shop and you will see exactly this.|Đúng: ngắt kết nối shop là bạn thấy ngay điều này."]] },
        ],
        fixes: [
          ["Still “Default content of the shop”|Vẫn ghi “Nội dung mặc định của shop”", "Read the line Suggestions in the panel. If it says no decision, run lab 11 again: when the API answers there, the point name in the shop is the difference.|Đọc dòng Gợi ý trong bảng kết nối. Nếu ghi chưa có decision thì chạy lại bài 11: ở đó API có trả lời thì chỗ sai là tên point trong shop."],
          ["This script has no Personalization module|Script này không có module Personalization", "The org has no Personalization, or the connection was made before it was turned on. Copy the script address again.|Org chưa có Personalization, hoặc connection tạo trước khi bật nó. Copy lại link script."],
        ],
        src: [["Developer guide: Request Personalization Through the Sitemap", "https://developer.salesforce.com/docs/marketing/einstein-personalization/guide/request-personalization-through-sitemap.html"], ["Developer guide: Track Engagement", "https://developer.salesforce.com/docs/marketing/einstein-personalization/guide/track-personalization-engagement.html"]],
      },
    ],
    out: [
      ["Editing a page with Web Personalization Manager|Sửa trang bằng Web Personalization Manager", "Here the shop itself places the answer. The partner workshop shows how a marketer does it by clicking.|Ở đây shop tự đặt kết quả vào trang. Partner workshop có hướng dẫn cách marketer làm bằng thao tác bấm."],
      ["Mobile app|App di động", "Needs an app with the SDK.|Cần một app có gắn SDK."],
      ["Email with recommendations|Email có gợi ý", "Works in Marketing Cloud Next Advanced, after a sending address is set up. Not covered here.|Có trong Marketing Cloud Next Advanced, sau khi đã cài địa chỉ gửi. Chưa có trong lab này."],
      ["Results and revenue reports|Báo cáo kết quả và doanh thu", "They stay empty without real visitors.|Không có khách thật thì báo cáo trống."],
    ],
    more: [["Read the topics in the study map|Đọc lý thuyết trong bản đồ", "personalization.html"], ["Practice exam: 60 questions|Luyện đề: 60 câu", "../exam.html?exam=personalization-exam"], ["Intelligence lab|Lab Intelligence", "intelligence-story.html"]],
  });

  function headerCheck(q, header, name) {
    return { kind: "json", q: q, test: function (o) {
      var problem = apiProblem(o, "Lab_Recs_Test");
      if (problem) return { ok: false, text: problem };
      var p = o.personalizations[0];
      if (!header.test(JSON.stringify(p.attributes || {}))) return { ok: false, text: "This answer does not have the header “" + name + "”. Try another visitor number.|Câu trả lời này không có tiêu đề “" + name + "”. Thử số khách khác." };
      if (!p.data || !p.data.length) return { ok: false, text: "The header is right, but there are no products. Check the recommender in this cohort.|Tiêu đề đúng nhưng không có sản phẩm. Kiểm tra recommender của cohort này." };
      return { ok: true, text: "This visitor saw “" + name + "”.|Khách này thấy “" + name + "”." };
    } };
  }
})();
