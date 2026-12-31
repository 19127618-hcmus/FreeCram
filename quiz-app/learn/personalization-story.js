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
      [["LAB-FAMILY", "Family tent for 4"], "Your org already has the data of the full-flow lab, which adds this tent to the best sellers. That is not a mistake: this lab’s list only fits before the full-flow lab.|Org của bạn đã có dữ liệu của lab full flow, nên lều này lọt vào hàng bán chạy. Đây không phải lỗi: danh sách của bài này chỉ đúng khi chưa làm lab full flow."],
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
      "How to do a lab: follow the steps in order, copy what you need from Input, compare with Expected output, then fill in the check. An arrow → means: click the next item.|Cách làm mỗi bài: làm lần lượt các bước, copy thứ cần dùng ở mục Input, so với Output cần thấy, rồi điền ô kiểm tra. Mũi tên → nghĩa là bấm tiếp vào mục sau.",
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
          "Click the <b>App Launcher</b> (the nine dots, top left). Type <code>Data Cloud</code> and see if an app with that name appears. Then do the same with <code>Personalization</code>.|Bấm <b>App Launcher</b> (biểu tượng chín chấm, góc trên bên trái). Gõ <code>Data Cloud</code>, xem có app tên đó không. Rồi gõ <code>Personalization</code> và xem tương tự.",
          "Click the gear at the top right and choose <b>Data Cloud Setup</b>. This is the settings page of Data 360, and you will come back to it often.|Bấm bánh răng ở góc trên bên phải, chọn <b>Data Cloud Setup</b>. Đây là trang cài đặt của Data 360, bạn sẽ còn quay lại nhiều lần.",
          "Do you see a <b>Get Started</b> button? Then Data 360 is still off. Click the button and wait: it can take up to an hour. No button means it is already on.|Có thấy nút <b>Get Started</b> không? Nếu có thì Data 360 chưa bật. Bấm nút đó rồi chờ, có thể mất tới một giờ. Không có nút nghĩa là đã bật rồi.",
          "On the Home page of Data Cloud Setup, find <b>Your Home Org Details</b>. Copy the <b>Home Org ID</b> and keep it in a note: lab 2 asks for it.|Ở trang Home của Data Cloud Setup, tìm mục <b>Your Home Org Details</b>. Copy <b>Home Org ID</b> và lưu vào ghi chú, vì bài 2 sẽ hỏi tới.",
          "No Personalization app? Get a free practice org: open the first Trailhead link at the end of this lab, log in, and click <b>Create Playground</b>. That org comes with Data 360 and Marketing Cloud Next. Then start this lab again there.|Không có app Personalization? Hãy lấy một org tập miễn phí: mở link Trailhead đầu tiên ở cuối bài này, đăng nhập, bấm <b>Create Playground</b>. Org đó có sẵn Data 360 và Marketing Cloud Next. Rồi làm lại bài này trên org mới.",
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
        goal: "To suggest products, Personalization needs one record per visitor that it can read at once. That record is called a profile graph. Building it by hand is long, so here you install a ready-made kit from Trailhead.|Muốn gợi ý sản phẩm, Personalization cần mỗi khách một hồ sơ đọc được ngay. Hồ sơ đó gọi là profile graph. Tự dựng thì lâu, nên ở bài này bạn cài bộ kit làm sẵn của Trailhead.",
        need: "Lab 1 passed, with the Personalization app.|Bài 1 đạt, org có app Personalization.",
        steps: [
          "Click the gear and choose <b>Data Cloud Setup</b>. In the <b>Quick Find</b> search box on the left, type <code>Websites</code> and open <b>Websites &amp; Mobile Apps</b>.|Bấm bánh răng, chọn <b>Data Cloud Setup</b>. Ở ô tìm kiếm <b>Quick Find</b> bên trái, gõ <code>Websites</code> rồi mở <b>Websites &amp; Mobile Apps</b>.",
          "Click <b>New Connection</b>. Name it <code>Training</code>, choose <b>A Custom Website</b>, and save. This connection stands for your website. The kit asks for it in step 7.|Bấm <b>New Connection</b>. Đặt tên <code>Training</code>, chọn <b>A Custom Website</b> rồi lưu. Connection này đại diện cho website của bạn. Bộ kit sẽ hỏi tới nó ở bước 7.",
          "Now make the link that installs the kit. Look at the address bar of your org and copy only the part up to <code>.com</code>. Right after it, paste the path from Input below. The result looks like this, with your own org instead of <code>abc-123</code>: <code>https://abc-123.lightning.force.com/packagingSetupUI/ipLanding.app?apvId=04ta500000E4MUv</code>|Giờ ghép link để cài bộ kit. Nhìn thanh địa chỉ của org, chỉ copy phần đầu tới hết <code>.com</code>. Dán ngay sau đó đường dẫn ở mục Input bên dưới. Kết quả trông như sau, trong đó <code>abc-123</code> là org của bạn: <code>https://abc-123.lightning.force.com/packagingSetupUI/ipLanding.app?apvId=04ta500000E4MUv</code>",
          "Open a new tab in the same browser, paste the link, and press Enter. A page for installing a package opens.|Mở tab mới trong cùng trình duyệt, dán link vào rồi nhấn Enter. Trang cài package sẽ hiện ra.",
          "On that page, choose <b>Rename conflicting components in package</b> and <b>Install for All Users</b>. Click <b>Install</b>, wait until it finishes, then click <b>Done</b>.|Trên trang đó, chọn <b>Rename conflicting components in package</b> và <b>Install for All Users</b>. Bấm <b>Install</b>, chờ cài xong rồi bấm <b>Done</b>.",
          "The kit is now in your org, but it has not built anything yet. Go back to <b>Data Cloud Setup</b>, type <code>Data Kits</code> in Quick Find, and open it. Open the kit <b>sprecsv2</b> and click <b>Data Kit Deploy</b>.|Bộ kit đã nằm trong org nhưng chưa dựng gì cả. Quay lại <b>Data Cloud Setup</b>, gõ <code>Data Kits</code> vào Quick Find rồi mở mục đó. Mở kit <b>sprecsv2</b> và bấm <b>Data Kit Deploy</b>.",
          "The kit asks where its data comes from. For <b>web2</b>, choose the connector <b>Training</b> from step 2. For <b>crm1</b>, enter the Home Org ID you saved in lab 1.|Bộ kit hỏi lấy dữ liệu từ đâu. Ở <b>web2</b>, chọn connector <b>Training</b> đã tạo ở bước 2. Ở <b>crm1</b>, nhập Home Org ID đã lưu ở bài 1.",
          "Check the primary object of each graph: <b>Training_Products2</b> must use <b>Product</b>, and <b>RT_Profile1</b> must use <b>Unified Individual thr</b>. Then click <b>Deploy</b>. Trailhead says this takes 10 to 15 minutes.|Kiểm tra object chính của từng graph: <b>Training_Products2</b> phải dùng <b>Product</b>, <b>RT_Profile1</b> phải dùng <b>Unified Individual thr</b>. Rồi bấm <b>Deploy</b>. Trailhead ghi bước này mất 10 đến 15 phút.",
          "Refresh the page and open the <b>Deployment History</b> tab. You are done when every line says Successful.|Tải lại trang và mở tab <b>Deployment History</b>. Khi mọi dòng đều ghi Successful là xong.",
        ],
        input: [["Connection name|Tên connection", "Training"], ["Path to add after .com|Đường dẫn thêm sau .com", "/packagingSetupUI/ipLanding.app?apvId=04ta500000E4MUv"]],
        out: "Every line in Deployment History says Successful. In the Personalization app, the Data Graphs tab lists RT Profile and Training Products. You can already connect the sample shop: lab 15.|Mọi dòng trong Deployment History ghi Successful. Trong app Personalization, tab Data Graphs có RT Profile và Training Products. Lúc này đã nối được shop mẫu: xem bài 15.",
        checks: [
          { kind: "tick", q: "Tick what you see in the org|Đánh dấu những gì bạn thấy trong org", items: ["Every line in Deployment History is Successful|Mọi dòng trong Deployment History là Successful", "Data Graphs lists RT Profile|Data Graphs có RT Profile", "Data Graphs lists Training Products|Data Graphs có Training Products"] },
          { kind: "text", q: "The name of the graph that holds visitors|Tên graph chứa hồ sơ khách", want: /^rt[ _]profile1?$/i, traps: [[/training/i, "That one holds products. The visitors are in the other graph.|Cái đó chứa sản phẩm. Khách nằm ở graph còn lại."]] },
        ],
        fixes: [
          ["The link does not open the install page|Link không mở ra trang cài package", "Compare your link with the example in step 3: one slash after .com, no space, and the whole code at the end. Use the browser where you are logged in to the org.|So link của bạn với ví dụ ở bước 3: sau .com chỉ có một dấu gạch chéo, không có dấu cách, và đủ cả mã ở cuối. Dùng đúng trình duyệt đang đăng nhập org."],
          ["The connector list is empty when deploying|Danh sách connector trống khi deploy", "The connection from step 2 is missing or has another name. Create it, then start the deployment again.|Connection ở bước 2 chưa có hoặc khác tên. Tạo lại rồi deploy lần nữa."],
          ["A line says Failed|Có dòng Failed", "Open it to read the reason. The usual one is a wrong org ID for crm1.|Mở dòng đó đọc lý do. Hay gặp nhất là sai org ID ở crm1."],
        ],
        src: [BUILD],
      },
      {
        id: "products", where: "data", name: "Load ten products|Nạp mười sản phẩm",
        goal: "Bring a product list into Data 360. The table that holds your file as it is, is called a data lake object, or DLO.|Đưa danh sách sản phẩm vào Data 360. Bảng chứa nguyên dữ liệu trong file của bạn gọi là data lake object, viết tắt là DLO.",
        need: "Data 360 on, and the permission set Data Cloud Architect.|Data 360 đã bật, có permission set Data Cloud Architect.",
        files: ["lab_products.csv"],
        steps: [
          "Download the file <code>lab_products.csv</code> under Input. It holds ten camping products with their prices.|Tải file <code>lab_products.csv</code> ở mục Input. File có mười sản phẩm cắm trại kèm giá.",
          "Open the App Launcher and choose <b>Data Cloud</b>. Go to the <b>Data Streams</b> tab. If you do not see it, look under <b>Connect &amp; Unify</b>.|Mở App Launcher, chọn <b>Data Cloud</b>. Vào tab <b>Data Streams</b>. Nếu không thấy, tìm trong <b>Connect &amp; Unify</b>.",
          "Click <b>New</b>, choose <b>File Upload</b>, click <b>Next</b>, and select the file you just downloaded.|Bấm <b>New</b>, chọn <b>File Upload</b>, bấm <b>Next</b> rồi chọn file vừa tải.",
          "Enter <code>lab_products</code> as both the object name and the API name. For Category choose <b>Other</b>. For Primary key choose <code>product_id</code>: this column tells the products apart.|Nhập <code>lab_products</code> cho cả tên object và API name. Category chọn <b>Other</b>. Primary key chọn <code>product_id</code>, vì cột này phân biệt từng sản phẩm.",
          "Open <b>Supported Fields</b> and make sure that <code>price</code> is a Number, or you cannot add prices up later. Then click <b>Next</b> and <b>Deploy</b>.|Mở <b>Supported Fields</b>, kiểm tra <code>price</code> có kiểu Number, nếu không thì sau này không cộng giá được. Rồi bấm <b>Next</b> và <b>Deploy</b>.",
          "Now check that the data arrived. Open <b>Query Editor</b> (under Explore &amp; Optimize, or under More) and click <b>New</b>. Name the workspace <code>Lab</code>, keep the data space Default, and save.|Giờ kiểm tra dữ liệu đã vào chưa. Mở <b>Query Editor</b> (trong Explore &amp; Optimize, hoặc trong More) và bấm <b>New</b>. Đặt tên workspace là <code>Lab</code>, giữ data space Default rồi lưu.",
          "Copy the SQL under Input, paste it there, and click <b>Run Query</b>. Type the two numbers you get into the check.|Copy câu SQL ở mục Input, dán vào đó rồi bấm <b>Run Query</b>. Nhập hai con số nhận được vào ô kiểm tra.",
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
        goal: "Personalization cannot use your raw table. It reads standard objects, called data model objects or DMO. Here you tell Data 360 which of your columns goes into which field of the standard object Goods Product. This is called mapping.|Personalization không dùng được bảng dữ liệu thô. Nó chỉ đọc các object chuẩn, gọi là data model object hay DMO. Ở bài này bạn chỉ cho Data 360 biết cột nào của mình ứng với field nào trong object chuẩn Goods Product. Việc đó gọi là mapping.",
        need: "Lab 3 passed.|Bài 3 đạt.",
        steps: [
          "In <b>Data Streams</b>, open <b>lab_products</b>. Find the <b>Data Mapping</b> card and click <b>Start</b>.|Trong <b>Data Streams</b>, mở <b>lab_products</b>. Tìm thẻ <b>Data Mapping</b> và bấm <b>Start</b>.",
          "Click <b>Select Objects</b>, search for <b>Goods Product</b>, add it, and click <b>Done</b>. Your columns are now on the left, and the fields of Goods Product are on the right.|Bấm <b>Select Objects</b>, tìm <b>Goods Product</b>, thêm vào rồi bấm <b>Done</b>. Lúc này bên trái là cột của bạn, bên phải là field của Goods Product.",
          "Goods Product has no place for some of your columns, so add the missing fields. Open <b>Unmapped</b>, click <b>Add New Field</b>, and create: Category (Text), Image URL (Text), Price (Number), Product URL (Text). Skip any that are already there.|Goods Product chưa có chỗ cho vài cột của bạn, nên cần thêm field. Mở <b>Unmapped</b>, bấm <b>Add New Field</b> và tạo: Category (Text), Image URL (Text), Price (Number), Product URL (Text). Field nào có sẵn thì bỏ qua.",
          "Connect the six pairs listed under Input. For each one, click your column on the left, then its field on the right. A line appears between them.|Nối sáu cặp trong bảng ở mục Input. Với mỗi cặp, bấm cột bên trái rồi bấm field tương ứng bên phải. Giữa hai bên sẽ hiện một đường nối.",
          "Click <b>Save &amp; Close</b>. Open the Query Editor as in lab 3, run the SQL under Input, and type the numbers into the check.|Bấm <b>Save &amp; Close</b>. Mở Query Editor như bài 3, chạy câu SQL ở mục Input rồi nhập các con số vào ô kiểm tra.",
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
          "Download <code>lab_sales.csv</code> under Input. Each of its lines is one product in one order.|Tải <code>lab_sales.csv</code> ở mục Input. Mỗi dòng trong file là một sản phẩm trong một đơn hàng.",
          "Upload it as in lab 3: <b>Data Streams</b>, <b>New</b>, <b>File Upload</b>. This time enter: API name <code>lab_sales</code>, Category <b>Engagement</b> (things that happened at a moment in time), Event time <code>event_time</code>, Primary key <code>event_id</code>.|Upload như bài 3: <b>Data Streams</b>, <b>New</b>, <b>File Upload</b>. Lần này nhập: API name <code>lab_sales</code>, Category <b>Engagement</b> (loại dành cho những việc xảy ra tại một thời điểm), Event time <code>event_time</code>, Primary key <code>event_id</code>.",
          "Make sure that <code>quantity</code>, <code>unit_price</code> and <code>line_total</code> are Number. Then click <b>Deploy</b>.|Kiểm tra <code>quantity</code>, <code>unit_price</code> và <code>line_total</code> đều có kiểu Number. Rồi bấm <b>Deploy</b>.",
          "Map it as in lab 4: open the stream, click <b>Start</b> in the Data Mapping card, then <b>Select Objects</b>. Choose <b>Sales Order Product Engagement</b>. Connect the pairs listed under Input and save.|Mapping như bài 4: mở stream, bấm <b>Start</b> ở thẻ Data Mapping, rồi <b>Select Objects</b>. Chọn <b>Sales Order Product Engagement</b>. Nối các cặp ở mục Input rồi lưu.",
          "Now link sales to products. Open the <b>Data Model</b> tab, then <b>Sales Order Product Engagement</b>, then <b>Relationships</b>. If a line already links Product to Goods Product, go to step 7.|Giờ nối lượt bán với sản phẩm. Mở tab <b>Data Model</b>, vào <b>Sales Order Product Engagement</b>, rồi <b>Relationships</b>. Nếu đã có dòng nối Product với Goods Product thì sang bước 7.",
          "Click <b>Edit</b>, then <b>New Relationship</b>. Field: <b>Product</b>. Type: <b>N:1</b>, because many sales can belong to one product. Related object: <b>Goods Product</b>. Related field: <b>Goods Product Id</b>. Save.|Bấm <b>Edit</b>, rồi <b>New Relationship</b>. Field: <b>Product</b>. Kiểu quan hệ: <b>N:1</b>, vì nhiều lượt bán có thể thuộc về một sản phẩm. Related object: <b>Goods Product</b>. Related field: <b>Goods Product Id</b>. Lưu.",
          "In the Query Editor, run the SQL under Input. Copy the whole result and paste it into the check.|Trong Query Editor, chạy câu SQL ở mục Input. Copy cả bảng kết quả rồi dán vào ô kiểm tra.",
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
        goal: "In lab 5 you added up the units sold with a query. Now save that sum in Data 360 as a calculated insight, so that the recommender can sort products by it.|Ở bài 5 bạn đã dùng câu query để cộng số lượng bán. Giờ lưu phép tính đó vào Data 360 dưới dạng calculated insight, để recommender dùng nó xếp thứ tự sản phẩm.",
        need: "Lab 5 passed.|Bài 5 đạt.",
        steps: [
          "In the Data Cloud app, open <b>Calculated Insights</b> and click <b>New</b>. Choose <b>Create with SQL Expression</b>, then <b>Next</b>.|Trong app Data Cloud, mở <b>Calculated Insights</b> và bấm <b>New</b>. Chọn <b>Create with SQL Expression</b>, rồi <b>Next</b>.",
          "Enter the name <code>Lab Top Sellers</code>. Under Input, copy “SQL of the insight”, paste it, and click <b>Check Syntax</b>.|Nhập tên <code>Lab Top Sellers</code>. Ở mục Input, copy “SQL của insight”, dán vào rồi bấm <b>Check Syntax</b>.",
          "If there is no error, click <b>Activate</b>, then <b>Enable</b>.|Nếu không báo lỗi, bấm <b>Activate</b>, rồi <b>Enable</b>.",
          "Start the calculation yourself: open the menu of the insight and click <b>Publish Now</b>. A Developer Edition does not run insights on a schedule.|Tự cho nó chạy: mở menu của insight và bấm <b>Publish Now</b>. Developer Edition không tự chạy insight theo lịch.",
          "Wait until the status is <b>Active</b> and Last Run Status is <b>Success</b>.|Chờ tới khi status là <b>Active</b> và Last Run Status là <b>Success</b>.",
          "Open the Query Editor, run “SQL to read the result” from Input, and paste the rows into the check.|Mở Query Editor, chạy “SQL đọc kết quả” ở mục Input rồi dán các dòng nhận được vào ô kiểm tra.",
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
        goal: "Put each product and its sales number together in one record, so that they can be read fast. Such a bundle is called a data graph. The recommender will pick products from this one.|Gộp mỗi sản phẩm và số lượng bán của nó vào một bản ghi để đọc cho nhanh. Bản gộp này gọi là data graph. Recommender sẽ chọn sản phẩm từ đây.",
        need: "Labs 4 and 6 passed.|Bài 4 và bài 6 đạt.",
        steps: [
          "In the Data Cloud app, open <b>Data Graphs</b> and click <b>New</b>. Choose <b>Start from Scratch</b>, then <b>Standard Data Graph</b>.|Trong app Data Cloud, mở <b>Data Graphs</b> và bấm <b>New</b>. Chọn <b>Start from Scratch</b>, rồi <b>Standard Data Graph</b>.",
          "Enter the name <code>Lab Products</code>. For Primary Data Model Object, choose <b>Goods Product</b>: the graph gets one record per product.|Nhập tên <code>Lab Products</code>. Ở Primary Data Model Object, chọn <b>Goods Product</b>: mỗi sản phẩm sẽ có một bản ghi trong graph.",
          "Select these fields: Category, Image URL, Price, Product Name, Product URL. The recommender only knows the fields you select here.|Chọn các field: Category, Image URL, Price, Product Name, Product URL. Recommender chỉ biết những field bạn chọn ở đây.",
          "Add the sales numbers: in the object tree, click the plus sign next to Goods Product and choose <b>Lab Top Sellers</b>, the insight from lab 6.|Thêm số lượng bán: trên cây object, bấm dấu cộng cạnh Goods Product và chọn <b>Lab Top Sellers</b>, tức insight ở bài 6.",
          "Click <b>Save and Build</b>. Leave the refresh interval as it is and click <b>Save and Build</b> again. Wait until the build has finished.|Bấm <b>Save and Build</b>. Giữ nguyên refresh interval rồi bấm <b>Save and Build</b> lần nữa. Chờ tới khi build xong.",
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
        goal: "A recommender is the rule that picks products. Yours shows the best sellers first and leaves out anything that costs 10 or less.|Recommender là bộ quy tắc chọn sản phẩm. Cái bạn sắp làm sẽ xếp hàng bán chạy lên đầu và bỏ các món giá từ 10 trở xuống.",
        need: "Labs 2 and 7 passed.|Bài 2 và bài 7 đạt.",
        steps: [
          "Open the App Launcher and choose <b>Personalization</b>. Go to <b>Recommenders</b> and click <b>New Recommender</b>.|Mở App Launcher, chọn <b>Personalization</b>. Vào <b>Recommenders</b> và bấm <b>New Recommender</b>.",
          "Tell it which data to use. Data Space: default. Profile Data Graph (the visitors): <b>RT Profile</b>. Item Data Graph (the products): <b>Lab Products</b>. Then continue.|Chọn dữ liệu cho nó. Data Space: default. Profile Data Graph (khách): <b>RT Profile</b>. Item Data Graph (sản phẩm): <b>Lab Products</b>. Rồi bấm tiếp tục.",
          "Choose <b>Rule-Based Recommendations</b>. To sort by units sold, open Data Graph Resource and choose Calculated Insights → Lab Top Sellers → total_sold_units. Set Sort Order to <b>Descending</b>, so the highest number comes first.|Chọn <b>Rule-Based Recommendations</b>. Để xếp theo số lượng bán, mở Data Graph Resource và chọn Calculated Insights → Lab Top Sellers → total_sold_units. Đặt Sort Order là <b>Descending</b> để số lớn đứng đầu.",
          "Now leave out the cheap items. Click <b>Add Condition</b> and choose Direct Attributes → Price. Filter type: <b>Static</b>. Operator: <b>Is Greater Than</b>. Value: <code>10</code>.|Giờ loại các món rẻ. Bấm <b>Add Condition</b>, chọn Direct Attributes → Price. Filter type: <b>Static</b>. Operator: <b>Is Greater Than</b>. Value: <code>10</code>.",
          "Enter the name <code>Lab Best Sellers</code> and save. Wait until the recommender is ready.|Nhập tên <code>Lab Best Sellers</code> rồi lưu. Chờ tới khi recommender sẵn sàng.",
          "Try it: in the list, open the menu at the end of its row and click <b>Simulate</b>. Choose any person, then copy the products you see into the check.|Chạy thử: trong danh sách, mở menu ở cuối dòng của nó và bấm <b>Simulate</b>. Chọn một người bất kỳ, rồi chép các sản phẩm hiện ra vào ô kiểm tra.",
          "No person to choose? Go on with the next labs. Lab 11 tests the same list in another way. When it passes, come back and paste the list here.|Không có ai để chọn? Cứ làm các bài sau. Bài 11 kiểm tra đúng danh sách này bằng cách khác. Đạt bài 11 rồi thì quay lại dán danh sách vào đây.",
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
        goal: "Decide which details of a product the website receives, for example its name, price and picture. This list is called a content schema.|Chọn những thông tin của sản phẩm mà website sẽ nhận, ví dụ tên, giá, ảnh. Danh sách này gọi là content schema.",
        need: "Lab 7 passed.|Bài 7 đạt.",
        steps: [
          "In the Personalization app, open <b>Content Schemas</b> and click <b>New</b>. Choose <b>Manual Setup</b>, then <b>Next</b>.|Trong app Personalization, mở <b>Content Schemas</b> và bấm <b>New</b>. Chọn <b>Manual Setup</b>, rồi <b>Next</b>.",
          "Data Space: default. Personalization Type: <b>Recommendations</b>. Name: <code>Lab Recs</code>.|Data Space: default. Personalization Type: <b>Recommendations</b>. Tên: <code>Lab Recs</code>.",
          "Click <b>Add Attribute</b> and enter the label <code>Recs Header</code>. This is the title above the products; you write its text in lab 10. Then click <b>Next</b>.|Bấm <b>Add Attribute</b> và nhập nhãn <code>Recs Header</code>. Đây là dòng tiêu đề phía trên các sản phẩm, nội dung sẽ viết ở bài 10. Rồi bấm <b>Next</b>.",
          "If it asks for an object, choose <b>Goods Product</b>. Move Product Name, Price, Image URL and Product URL into the <b>Selected DMO Fields</b> list. Save.|Nếu được hỏi object thì chọn <b>Goods Product</b>. Chuyển Product Name, Price, Image URL và Product URL sang danh sách <b>Selected DMO Fields</b>. Lưu.",
          "Open the schema you just saved, copy its <b>API name</b>, and paste it into the check.|Mở schema vừa lưu, copy <b>API name</b> của nó rồi dán vào ô kiểm tra.",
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
        goal: "A personalization point is a named place on your website, for example “the row of products on the home page”. A decision says what to show in that place. Here you create one of each.|Personalization point là một vị trí có tên trên website, ví dụ “hàng sản phẩm ở trang chủ”. Decision quyết định hiện gì ở vị trí đó. Bài này bạn tạo mỗi thứ một cái.",
        need: "Labs 8 and 9 done.|Bài 8 và bài 9 xong.",
        steps: [
          "In the Personalization app, open <b>Personalization Points</b> and click <b>New</b>. Choose <b>Manual Setup</b>.|Trong app Personalization, mở <b>Personalization Points</b> và bấm <b>New</b>. Chọn <b>Manual Setup</b>.",
          "Fill in the point. Data Space: default. Profile Data Graph: Real-Time → <b>RT Profile</b>. Name: <code>Lab Homepage Recs</code>. Type: <b>Recommendations</b>. Content Schema: <b>Lab Recs</b>. Leave <b>Authentication Required</b> unticked, or lab 11 cannot ask it. Save.|Điền thông tin của point. Data Space: default. Profile Data Graph: Real-Time → <b>RT Profile</b>. Tên: <code>Lab Homepage Recs</code>. Type: <b>Recommendations</b>. Content Schema: <b>Lab Recs</b>. Không đánh dấu <b>Authentication Required</b>, nếu không bài 11 sẽ không hỏi được. Lưu.",
          "The place exists now, but it is empty. Open the point, go to the <b>Related</b> tab, find Personalization Decisions, and click <b>New</b>.|Giờ đã có vị trí nhưng còn trống. Mở point, vào tab <b>Related</b>, tìm mục Personalization Decisions rồi bấm <b>New</b>.",
          "Name the decision <code>Lab Best Sellers for Everyone</code>. If you see Decision State, set it to <b>Live</b>: drafts are never shown.|Đặt tên decision là <code>Lab Best Sellers for Everyone</code>. Nếu có mục Decision State thì chọn <b>Live</b>, vì bản nháp không bao giờ được hiện.",
          "Recommender: <b>Lab Best Sellers</b>. Recs Header: <code>Bestsellers right now</code>. Targeting: <b>Always (No Conditions)</b>, so every visitor sees it. Save.|Recommender: <b>Lab Best Sellers</b>. Recs Header: <code>Bestsellers right now</code>. Targeting: <b>Always (No Conditions)</b>, để khách nào cũng thấy. Lưu.",
          "Copy the <b>API name</b> of the point (not of the decision) into the check.|Copy <b>API name</b> của point (không phải của decision) vào ô kiểm tra.",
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
        goal: "Ask Salesforce “what should I show here?”, exactly as a website would, and read the answer. If it is right, everything from lab 2 to lab 10 works together.|Hỏi Salesforce “chỗ này nên hiện gì?”, đúng như cách một website hỏi, rồi đọc câu trả lời. Trả lời đúng nghĩa là mọi thứ từ bài 2 tới bài 10 đã chạy được với nhau.",
        need: "Lab 10 passed. Terminal on a Mac, or Postman.|Bài 10 đạt. Có Terminal trên Mac, hoặc Postman.",
        steps: [
          "Find the address to ask. Click the gear, choose <b>Data Cloud Setup</b>, and on the Home page look under <b>Your Home Org Details</b>. Copy the <b>Tenant Endpoint</b>.|Lấy địa chỉ để gửi câu hỏi. Bấm bánh răng, chọn <b>Data Cloud Setup</b>, ở trang Home xem mục <b>Your Home Org Details</b>. Copy <b>Tenant Endpoint</b>.",
          "Copy the command under Input into a note. Replace <code>YOUR_TENANT_ENDPOINT</code> with the address you copied. The command already starts with <code>https://</code>, so if your address has it too, delete one of them.|Copy lệnh ở mục Input vào một ghi chú. Thay chữ <code>YOUR_TENANT_ENDPOINT</code> bằng địa chỉ vừa copy. Trong lệnh đã có sẵn <code>https://</code>, nên nếu địa chỉ của bạn cũng có thì xóa bớt một cái.",
          "On a Mac, open the <b>Terminal</b> app, paste the finished command, and press Enter. The answer is a long text that starts with <code>{</code>.|Trên Mac, mở app <b>Terminal</b>, dán lệnh đã sửa vào rồi nhấn Enter. Câu trả lời là một đoạn chữ dài bắt đầu bằng <code>{</code>.",
          "If you prefer Postman: choose the method POST and enter the address from the command. Then open Body → raw → JSON and paste only the part between the two single quotes after <code>-d</code>.|Nếu quen dùng Postman: chọn method POST và nhập địa chỉ có trong lệnh. Rồi mở Body → raw → JSON, chỉ dán phần nằm giữa hai dấu nháy đơn sau <code>-d</code>.",
          "Copy the whole answer and paste it into the check.|Copy toàn bộ câu trả lời rồi dán vào ô kiểm tra.",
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
        goal: "Greet visitors by first name, and use another word when you do not know the name. Without that word, a stranger would read “Hi ,”.|Chào khách bằng tên, và dùng một từ khác khi chưa biết tên. Nếu không có từ đó, khách lạ sẽ thấy “Hi ,”.",
        need: "Lab 11 passed.|Bài 11 đạt.",
        steps: [
          "Create a content schema as in lab 9, but choose the type <b>Dynamic Content</b>. Name it <code>Lab Banner</code> and add one attribute: <code>Header</code>.|Tạo content schema như bài 9, nhưng chọn type <b>Dynamic Content</b>. Đặt tên <code>Lab Banner</code> và thêm một attribute: <code>Header</code>.",
          "Create a point as in steps 1 and 2 of lab 10, without the decision of that lab. Name: <code>Lab Welcome</code>. Profile Data Graph: <b>RT Profile</b>. Type: <b>Dynamic Content</b>. Content Schema: <b>Lab Banner</b>.|Tạo point như bước 1 và 2 của bài 10, không thêm decision của bài đó. Tên: <code>Lab Welcome</code>. Profile Data Graph: <b>RT Profile</b>. Type: <b>Dynamic Content</b>. Content Schema: <b>Lab Banner</b>.",
          "In this point, create one decision, named <code>Lab Hello</code>, and set it to <b>Live</b>. In the Header field, paste the Header text from Input.|Trong point này, tạo đúng một decision, tên <code>Lab Hello</code>, và đặt trạng thái <b>Live</b>. Ở ô Header, dán câu Header có ở mục Input.",
          "<code>[first name]</code> is only a placeholder. Select it with the mouse, brackets included, and click <b>Add Merge Field</b>. For Attribute, choose Direct Attributes → First Name. For Default Text, enter <code>camper</code>: strangers see this word.|<code>[first name]</code> chỉ là chữ giữ chỗ. Bôi đen nó, gồm cả hai dấu ngoặc, rồi bấm <b>Add Merge Field</b>. Attribute chọn Direct Attributes → First Name. Default Text nhập <code>camper</code>: khách lạ sẽ thấy từ này.",
          "Set Targeting to <b>Always (No Conditions)</b> and save.|Đặt Targeting là <b>Always (No Conditions)</b> rồi lưu.",
          "Run the command under Input as in lab 11, with your own Tenant Endpoint. Paste the answer into the check.|Chạy lệnh ở mục Input như bài 11, nhớ thay Tenant Endpoint của bạn. Dán câu trả lời vào ô kiểm tra.",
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
        goal: "Which title works better? Show some visitors title A and others title B, above the same products. Salesforce splits the visitors for you.|Tiêu đề nào hay hơn? Cho một phần khách xem tiêu đề A, phần còn lại xem tiêu đề B, sản phẩm thì giống nhau. Salesforce tự chia khách cho bạn.",
        need: "Lab 11 passed.|Bài 11 đạt.",
        steps: [
          "Create a point as in steps 1 and 2 of lab 10. Name: <code>Lab Recs Test</code>. Type: <b>Recommendations</b>. Content Schema: <b>Lab Recs</b>. This time do not add a decision, because the experiment takes its place.|Tạo point như bước 1 và 2 của bài 10. Tên: <code>Lab Recs Test</code>. Type: <b>Recommendations</b>. Content Schema: <b>Lab Recs</b>. Lần này không thêm decision, vì experiment sẽ thay chỗ nó.",
          "Open the point, go to <b>Related</b>, find Experiment, and click <b>New</b>. Name it <code>Lab Header Test</code>. For the primary metric, the number that picks the winner, choose the purchase revenue metric of the kit.|Mở point, vào <b>Related</b>, tìm mục Experiment rồi bấm <b>New</b>. Đặt tên <code>Lab Header Test</code>. Primary metric là con số dùng để chọn bên thắng: chọn chỉ số doanh thu mua hàng có trong kit.",
          "Click <b>Next</b> and leave targeting as it is, until you reach the cohorts. A cohort is a group of visitors.|Bấm <b>Next</b>, giữ nguyên phần targeting, tới khi thấy phần cohort. Cohort là một nhóm khách.",
          "Cohort 1 (Control): recommender <b>Lab Best Sellers</b>, header <code>Bestsellers right now</code>. Cohort 2: the same recommender, header <code>Popular with campers</code>, percentage <code>50</code>. Save.|Cohort 1 (Control): recommender <b>Lab Best Sellers</b>, tiêu đề <code>Bestsellers right now</code>. Cohort 2: cùng recommender đó, tiêu đề <code>Popular with campers</code>, tỷ lệ <code>50</code>. Lưu.",
          "Open the menu at the end of the experiment’s row and click <b>Start</b>.|Mở menu ở cuối dòng của experiment và bấm <b>Start</b>.",
          "Run the command under Input as in lab 11, with your own Tenant Endpoint. Then change <code>lab-visitor-1</code> to <code>lab-visitor-2</code>, <code>lab-visitor-3</code> and so on: each number is another visitor. Stop when you have seen both titles.|Chạy lệnh ở mục Input như bài 11, nhớ thay Tenant Endpoint của bạn. Rồi đổi <code>lab-visitor-1</code> thành <code>lab-visitor-2</code>, <code>lab-visitor-3</code>…, mỗi số là một khách khác. Dừng khi đã gặp đủ hai tiêu đề.",
          "Paste one answer with each title into the check.|Dán vào ô kiểm tra mỗi tiêu đề một câu trả lời.",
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
        goal: "This page cannot see your org, but Trailhead can look into your playground. Build the two recommenders it asks for and let it check them. One of the two learns by itself.|Trang này không nhìn được vào org của bạn, còn Trailhead thì xem được playground. Dựng hai recommender mà Trailhead yêu cầu rồi để họ chấm. Một trong hai cái có khả năng tự học.",
        need: "Lab 2 passed, in a Trailhead playground.|Bài 2 đạt, trên playground Trailhead.",
        steps: [
          "Open the first Trailhead link at the end of this lab. You already did its setup in lab 2, so scroll to <b>Update Data Graph</b> and continue from there.|Mở link Trailhead đầu tiên ở cuối bài này. Phần chuẩn bị của họ bạn đã làm ở bài 2, nên kéo tới mục <b>Update Data Graph</b> và làm tiếp từ đó.",
          "Build <b>Cloud Kicks Top Sellers</b>. The steps are like those in lab 8, but use exactly the names and values on the Trailhead page.|Dựng <b>Cloud Kicks Top Sellers</b>. Các bước giống bài 8, nhưng dùng đúng tên và giá trị ghi trên trang Trailhead.",
          "Build <b>Cloud Kicks Maximize Revenue</b>. Here you do not write a rule. You choose a goal, and a model learns from views, carts and purchases what to suggest.|Dựng <b>Cloud Kicks Maximize Revenue</b>. Với loại này bạn không viết quy tắc. Bạn chọn mục tiêu, còn model tự học từ lượt xem, giỏ hàng và lượt mua để biết nên gợi ý gì.",
          "On the Trailhead page, click <b>Check Challenge</b>. If something is wrong, it tells you what.|Trên trang Trailhead, bấm <b>Check Challenge</b>. Nếu có chỗ sai, họ sẽ báo sai ở đâu.",
          "Open the second Trailhead link, follow its steps, and click <b>Check Challenge</b> there too.|Mở link Trailhead thứ hai, làm theo các bước ở đó rồi cũng bấm <b>Check Challenge</b>.",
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
        goal: "This page comes with a small sample shop. Connect it to your org, click around as a customer, and see your own clicks arrive as data.|Trang này có sẵn một shop mẫu nhỏ. Bạn nối shop với org của mình, bấm xem hàng như một người khách, rồi xem chính các cú bấm đó biến thành dữ liệu.",
        need: "Lab 2 passed. You can do this lab right after it.|Bài 2 đạt. Làm bài này ngay sau bài 2 cũng được.",
        steps: [
          "In your org, open <b>Data Cloud Setup</b>, then <b>Websites &amp; Mobile Apps</b>, then the connection <b>Training</b> from lab 2.|Trong org, mở <b>Data Cloud Setup</b>, vào <b>Websites &amp; Mobile Apps</b>, rồi mở connection <b>Training</b> đã tạo ở bài 2.",
          "Look at the <b>Schema</b> panel. The schema lists the events your org accepts. If you see events such as catalog and cart, change nothing. If it is empty, save <a href=\"https://partnerworkshops.salesforce.com/data/web-connector-schema.json\" target=\"_blank\" rel=\"noopener\">Salesforce’s schema file</a> to your computer and upload it there.|Xem khung <b>Schema</b>. Schema là danh sách các sự kiện mà org chịu nhận. Nếu đã có các event như catalog, cart thì để nguyên. Nếu trống thì lưu <a href=\"https://partnerworkshops.salesforce.com/data/web-connector-schema.json\" target=\"_blank\" rel=\"noopener\">file schema của Salesforce</a> về máy rồi upload vào đó.",
          "You may also see a place for a sitemap. Leave it empty: the shop already has its own.|Bạn có thể thấy cả chỗ upload sitemap. Cứ để trống, vì shop đã có sẵn sitemap riêng.",
          "At the bottom of the same page, copy the script address. It may be called Script URL or CDN URL. The shop uses it to talk to your org.|Ở cuối trang đó, copy link script. Nó có thể ghi là Script URL hoặc CDN URL. Shop dùng link này để gửi dữ liệu về org của bạn.",
          "Open <a href=\"../shop/\" target=\"_blank\">the sample shop</a>. In Settings, paste the address and click <b>Save and connect</b>. When the shop asks for your consent, accept: otherwise nothing is sent.|Mở <a href=\"../shop/\" target=\"_blank\">shop mẫu</a>. Trong phần Cài đặt, dán link vào và bấm <b>Lưu và kết nối</b>. Khi shop hỏi xin phép, bấm Đồng ý, nếu không thì không có gì được gửi đi.",
          "Now act as a customer. Open the tent, add it to the cart, open the cart, and buy. Then open <b>Join</b> and sign up as a made-up person.|Giờ đóng vai khách. Mở cái lều, thêm vào giỏ, mở giỏ hàng rồi bấm mua. Sau đó vào <b>Đăng ký</b> và đăng ký bằng một người tự đặt ra.",
          "In the shop, click <b>Copy Device ID</b>. This code stands for your browser, and with it you can find your own clicks.|Trong shop, bấm <b>Copy Device ID</b>. Mã này đại diện cho trình duyệt của bạn, nhờ nó bạn tìm được đúng các cú bấm của mình.",
          "Go back to your org. In the <b>Data Cloud</b> app, open <b>Data Streams</b>, then the behavioral events stream of Training. Note the name of the data lake object it writes to.|Quay lại org. Trong app <b>Data Cloud</b>, mở <b>Data Streams</b>, rồi mở stream behavioral events của Training. Ghi lại tên data lake object mà stream này ghi vào.",
          "Open <b>Data Explorer</b>, choose <b>Data Lake Object</b>, then that object. Look for the rows with your Device ID. New events need a few minutes to arrive.|Mở <b>Data Explorer</b>, chọn <b>Data Lake Object</b>, rồi chọn object đó. Tìm các dòng có Device ID của bạn. Sự kiện mới cần vài phút mới tới.",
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
        goal: "Until now you asked Salesforce by hand. Now the home page of the shop asks by itself and shows your best sellers.|Tới giờ bạn vẫn tự tay hỏi Salesforce. Ở bài này trang chủ của shop sẽ tự hỏi và hiện hàng bán chạy của bạn.",
        need: "Labs 11 and 15 passed. Lab 12 adds the greeting.|Bài 11 và bài 15 đạt. Có thêm bài 12 thì hiện cả lời chào.",
        steps: [
          "Open <a href=\"../shop/\" target=\"_blank\">the shop</a> in the browser you used in lab 15, so that it is still connected.|Mở <a href=\"../shop/\" target=\"_blank\">shop</a> bằng đúng trình duyệt đã dùng ở bài 15, để shop vẫn còn kết nối.",
          "In Settings, look at the two point names. They must be the same as the API names in your org, letter for letter. Both are listed under Input.|Trong phần Cài đặt, xem hai tên point. Chúng phải giống API name trong org, đúng từng chữ. Cả hai tên có ở mục Input.",
          "Go to the home page. When your org answers, the label above the first row of products changes to <b>Chosen by Salesforce</b>. Type the codes of that row into the check.|Về trang chủ. Khi org trả lời, nhãn phía trên hàng sản phẩm đầu tiên đổi thành <b>Do Salesforce chọn</b>. Gõ các mã sản phẩm ở hàng đó vào ô kiểm tra.",
          "Open a product from that row. In the shop’s event list, its View Catalog Object event now has a personalization id. This is how Salesforce knows that a suggestion was clicked.|Mở một sản phẩm ở hàng đó. Trong danh sách sự kiện của shop, View Catalog Object giờ có thêm mã personalization. Nhờ mã này Salesforce biết khách đã bấm vào gợi ý.",
          "If you did lab 13, see the experiment live: in Settings, change the point for products to <code>Lab_Recs_Test</code> and click <b>Save and connect</b>. Then click <b>Become a new visitor</b> a few times and watch the title change.|Nếu đã làm bài 13, bạn xem được thử nghiệm chạy thật: trong phần Cài đặt, đổi point trả về sản phẩm thành <code>Lab_Recs_Test</code> và bấm <b>Lưu và kết nối</b>. Rồi bấm <b>Thành khách mới</b> vài lần và xem tiêu đề đổi.",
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
    more: [["Read the topics in the study map|Đọc lý thuyết trong bản đồ", "personalization.html"], ["Practice exam: 60 questions|Luyện đề: 60 câu", "../exam.html?exam=personalization-exam"], ["Full-flow lab|Lab full flow", "full-flow.html"]],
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
