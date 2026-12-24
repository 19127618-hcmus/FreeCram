# Braze và Salesforce: thị trường, định hướng và lộ trình cert

**Ngày kiểm tra nguồn:** 23/12/2026
**Mục đích:** hiểu Braze, hiểu vì sao Salesforce mua, và chọn cert nên thi trước.

**Cách đọc độ tin cậy**

| Nhãn | Nghĩa |
|---|---|
| [CT] | Nguồn chính thức: Salesforce, Braze, hồ sơ SEC |
| [BC] | Báo chí, blog, Medium, cộng đồng. Có thể là ý kiến hoặc có lợi ích thương mại |
| [SL] | Suy luận của người viết báo cáo này, chưa ai công bố |

Số trong ngoặc vuông, ví dụ [3], là số thứ tự ở mục 10 (Nguồn).

---

## 1. Kết luận chính

1. **Thương vụ chưa xong.** Salesforce ký thỏa thuận mua Braze ngày 19/10/2026 và công bố ngày 20/10. Cổ đông Braze bỏ phiếu ngày 12/01/2027. Dự kiến hoàn tất trong năm tài chính 2028 của Salesforce (02/2027 đến 01/2028). [CT: 1, 3]
2. **Chưa có lộ trình sản phẩm chung.** Braze nói với khách hàng rằng chưa có quyết định nào về tích hợp sau khi hoàn tất. Mọi bài viết "Braze sẽ thay Marketing Cloud" đều là phỏng đoán. [CT: 4]
3. **Hệ thống cert của Salesforce đang đổi ngay lúc này, không cần chờ Braze.** Marketing Cloud Next Consultant đã có, bốn cert marketing cũ sắp khai tử, và một cert "Agentforce Marketing" được hẹn ra mắt cuối 2026. [CT: 6, 7]
4. **Nên thi trước: Marketing Cloud Next Consultant (MC-Con-201).** Sau đó là Data 360 Consultant và Agentforce Specialist. Đây là hướng Salesforce đang đầu tư, và vẫn có giá trị dù Braze được tích hợp kiểu nào. [SL]
5. **Braze Certified Practitioner là khoản đặt cược rẻ để đi trước.** Phí 50 USD, 30 câu, lộ trình học mở công khai, hiệu lực 3 năm. [CT: 9, 10]

---

## 2. Braze là gì

Braze là **nền tảng tương tác khách hàng** (customer engagement platform), chủ yếu cho công ty B2C. Nền tảng nhận sự kiện hành vi theo thời gian thực từ app và web, rồi quyết định gửi gì, cho ai, qua kênh nào. Các kênh gồm push, in-app, email, SMS, WhatsApp và web. [CT: 1]

Braze ra đời năm 2011 với tên Appboy, thiết kế từ đầu quanh SDK cho mobile app. Marketing Cloud Engagement (MCE) thì phát triển từ ExactTarget, vốn là nền tảng email với data extension, SQL và xử lý theo lịch. Đây là khác biệt gốc giữa hai sản phẩm. [BC: 14]

Braze **không phải CDP**. Nhiều khách giữ dữ liệu gốc trong kho riêng (Snowflake, Databricks, BigQuery) và dùng Braze để kích hoạt. [BC: 14, 18]

### 2.1 Số liệu kinh doanh (quý 3 năm tài chính 2027, kết thúc 31/10/2026) [CT: 5]

| Chỉ số | Giá trị | Cùng kỳ năm trước |
|---|---|---|
| Doanh thu quý | 236,7 triệu USD (+24%) | 190,8 triệu USD |
| Số khách hàng | 2.852 | 2.528 |
| Khách có ARR từ 500.000 USD | 375 | 303 |
| Tỷ lệ giữ chân doanh thu (NRR) | 111% | 108% |
| Lỗ hoạt động GAAP | 28,6 triệu USD | 37,5 triệu USD |
| Lãi hoạt động non-GAAP | 19,0 triệu USD | 5,1 triệu USD |

Con số "khoảng 2.770 khách" trong thông cáo thương vụ là số cũ hơn. Khách tiêu biểu: Canva, Dairy Queen, Equinox, Instacart, Urban Outfitters, Venmo. [CT: 1]

### 2.2 Thuật ngữ cần biết, đối chiếu với Salesforce

Cột Braze lấy từ tài liệu Braze [CT: 11]. Cột MCE và MCN là đối chiếu gần đúng để dễ học, **không phải bảng tương đương chính thức** [SL, có tham khảo 17].

| Braze | Công dụng | Gần nhất ở MCE | Gần nhất ở MC Next |
|---|---|---|---|
| Canvas | Dựng hành trình nhiều bước, nhiều kênh | Journey Builder | Flow |
| Segment | Nhóm người dùng theo thuộc tính và hành vi | Data extension, filter, SQL | Segment trong Data 360 |
| Liquid | Ngôn ngữ template để cá nhân hóa | AMPscript | Handlebars, merge field |
| Connected Content | Gọi API lúc gửi để lấy nội dung | HTTPGet trong AMPscript, SSJS | Chưa xác minh |
| Catalogs | Bảng dữ liệu sản phẩm để tra lúc gửi | Data extension + Lookup | Dữ liệu trong Data 360 |
| Content Cards | Thẻ nội dung nằm trong app | App Inbox (MobilePush) | Chưa xác minh |
| Currents | Xuất sự kiện liên tục ra hệ thống khác | Data extract, Data Views | Dữ liệu tương tác trong Data 360 |
| BrazeAI Decisioning Studio | AI chọn ưu đãi, kênh, thời điểm cho từng người | Einstein (một phần) | Personalization, Agentforce (một phần) |

### 2.3 Hướng AI của Braze

Braze mua OfferFit năm 2025 (325 triệu USD) và đổi thành BrazeAI Decisioning Studio, dùng reinforcement learning. [BC: 14]

Tại Forge 2026 (28–30/09/2026) có bốn công bố. Trạng thái theo báo cáo quý ngày 08/12/2026 [CT: 5]:

| Sản phẩm | Làm gì | Trạng thái |
|---|---|---|
| Decisioning Studio Go | Marketer tự bật AI ra quyết định 1:1 cho email định kỳ | GA |
| Agentic Standards | AI kiểm tra campaign theo quy tắc thương hiệu, tuân thủ | GA |
| Operator Connect | Điều khiển Braze từ Claude, ChatGPT, Copilot | Early access |
| Conversational Agents | Hội thoại hai chiều trên WhatsApp, SMS, RCS, web | Beta |

### 2.4 Hiện diện ở Việt Nam và Đông Nam Á

- Marketplace của Braze có đối tác triển khai tại Việt Nam là **AKA Digital**. [CT, chỉ đọc qua kết quả tìm kiếm: 12]
- Khách trong khu vực được nhắc tên gồm Minor Food và Boots Thailand. [CT, chỉ đọc qua kết quả tìm kiếm: 5]
- Chưa tìm được số liệu tuyển dụng Braze tại Việt Nam. Đây là khoảng trống nên kiểm tra trước khi đầu tư nhiều vào cert Braze.

---

## 3. Thương vụ

### 3.1 Điều khoản

| Hạng mục | Chi tiết | Nguồn |
|---|---|---|
| Giá | 47,50 USD/cổ phiếu, tiền mặt | [CT: 1, 3] |
| Giá trị doanh nghiệp | Khoảng 5,66 tỷ USD | [CT: 1] |
| Premium | Khoảng 58% so với giá đóng cửa 19/10 (30,04 USD) | [CT: 3] |
| Hạn chót | 19/10/2027, có thể gia hạn hai lần, mỗi lần 90 ngày | [CT: 3] |
| Salesforce trả nếu không qua được cơ quan quản lý | 300 triệu USD | [CT: 3] |
| Braze trả nếu chọn đề nghị tốt hơn | 191,39 triệu USD | [CT: 3] |

### 3.2 Dòng thời gian

| Ngày | Sự kiện |
|---|---|
| 12/2025 | Salesforce nhờ một thành viên hội đồng quản trị Braze giới thiệu với CEO Bill Magnuson |
| 08/04/2026 | Salesforce bày tỏ ý muốn mua |
| 14/07/2026 | Đề nghị đầu tiên: 35 USD/cổ phiếu |
| 04/08 đến 22/08/2026 | Tăng lên 41, rồi 44, rồi 47,50 USD |
| 19–20/10/2026 | Ký và công bố |
| 12/11/2026 | Nộp hồ sơ chống độc quyền Mỹ (HSR) |
| 16/12/2026 (khoảng) | Rút và nộp lại hồ sơ HSR, tính lại 30 ngày chờ |
| Giữa 01/2027 | Hết 30 ngày chờ mới, nếu không bị yêu cầu bổ sung [SL, tự tính] |
| **12/01/2027** | **Cổ đông Braze bỏ phiếu** |
| 19/01/2027 | Hạn góp ý cho cơ quan cạnh tranh Úc (ACCC) |
| 02/2027 đến 01/2028 | Khoảng thời gian dự kiến hoàn tất |

Nguồn: [CT: 3] cho các mốc đàm phán và bỏ phiếu, [BC: 13] cho HSR nộp lại, [BC: 21] cho Úc (chỉ đọc được đoạn tóm tắt).

Rút và nộp lại HSR cho cơ quan quản lý thêm thời gian xem xét. Bản thân việc này không có nghĩa thương vụ bị chặn. [SL]

### 3.3 Hai bên nói gì về tương lai [CT: 1, 4]

- Braze sẽ bổ trợ cả bốn tầng kiến trúc của Salesforce: Data 360, Customer 360, Agentforce và SIForce.
- Braze được kỳ vọng tăng khả năng cá nhân hóa đa kênh của Marketing Cloud.
- Bill Magnuson tiếp tục làm CEO Braze và nói sẽ "continue building as Braze".
- Cam kết hướng "open, composable". Hợp đồng khách hàng hiện tại giữ nguyên.
- **Chưa nói:** Braze nằm ở đâu cạnh MCE và MC Next, giá, gói sản phẩm, chương trình cert.

---

## 4. Vì sao Salesforce mua

**Lấp chỗ thiếu về thời gian thực và mobile.** Đây là nhận định lặp lại nhiều nhất. Andrea Veggiani (Medium) cho rằng Salesforce kết luận việc tự xây lại Marketing Cloud sẽ không đến kịp phân khúc B2C mobile-first, nên mua sản phẩm dẫn đầu thì nhanh và ít rủi ro hơn. [BC: 14]

**Mảng marketing chậm lại.** Salesforce Ben và TechTarget đều nhắc doanh thu Marketing Cloud yếu đi. Báo cáo này không tìm được con số chính thức: phần 10-Q đọc được không tách riêng doanh thu marketing. [BC: 15, 16, 19]

**Cho AI agent một kênh hành động.** Agentforce suy luận được, nhưng cần một lớp gửi tin phản ứng ngay với tín hiệu của khách. [BC: 14, 20]

**Loại một đối thủ mạnh.** HackerNoon và một số người trong cộng đồng nhìn thương vụ theo hướng này. [BC: 22]

### Bức tranh mua sắm 2026

Theo cách đọc của Veggiani [BC: 14]:

| Công ty | Giá | Vai trò |
|---|---|---|
| Contentful | Khoảng 1,5 tỷ USD | Nội dung có cấu trúc cho agent dùng |
| Fin (trước là Intercom) | Khoảng 3,6 tỷ USD, xong ngày 10/09 | Hội thoại chăm sóc khách hàng |
| Listen Labs | Khoảng 2 tỷ USD (theo báo chí) | Hiểu vì sao khách hành xử như vậy |
| Braze | 5,66 tỷ USD, đang chờ | Thực thi tương tác thời gian thực |

Ghép lại: **Data 360 giữ dữ liệu, Agentforce ra quyết định, Contentful cấp nội dung, Braze và Fin nói chuyện với khách.** Đây là khung nhớ tốt để hiểu hướng đi của Salesforce.

---

## 5. Thị trường

- **Gartner Magic Quadrant, Multichannel Marketing Hubs 2026.** Leaders gồm Braze, Salesforce và Adobe. Braze nói mình đứng cao nhất về khả năng thực thi và xa nhất về tầm nhìn. [CT của Braze: 23]
- **Forrester Wave, Cross-Channel Marketing Hubs Q4 2026.** Leaders gồm Adobe, Salesforce, SAS và Braze. Braze có điểm cao nhất ở hạng mục Strategy. [CT của Braze: 24]

Hai mục trên lấy từ trang của nhà cung cấp, chưa đọc báo cáo gốc vì phải trả phí.

| Nhóm | Tên | Tác động dự kiến |
|---|---|---|
| Suite lớn | Adobe (AEP + Journey Optimizer) | Đối thủ chính của Salesforce + Braze ở khách lớn |
| CEP độc lập | Iterable, MoEngage, Insider One, Bloomreach, Klaviyo, CleverTap | Có thể bán điểm "độc lập, không thuộc suite nào" |

Nguồn cột cuối: [BC: 14].

---

## 6. MCE, MC Next và Braze sẽ ra sao

### 6.1 Điều chắc chắn

- Trang giá MCE của Salesforce ghi **không có kế hoạch End-of-Life, End-of-Sale hay End-of-Roadmap cho MCE**. [CT: 8]
- Khách MCE dùng được MC Next bằng cách gia hạn lên bản "+": Pro+ 2.000 USD, Corporate+ 5.500 USD, Enterprise+ 30.000 USD mỗi org mỗi tháng. [CT: 8]
- MC Next bán riêng: Growth 1.500 USD, Advanced 3.250 USD mỗi org mỗi tháng. [CT: 8]
- Đề thi MCE Consultant mới (Winter '27) kiểm tra việc phân biệt MCE với MCE+ và khi nào nên tư vấn MCE+. Salesforce đang dẫn người làm MCE sang nền tảng mới. [CT: 7b]

Genetrix theo dõi 78 tính năng MCE và chấm MC Next đạt **79%** mức tương đương (cập nhật 15/10/2026). Genetrix bán dịch vụ migration và tự đặt cách chấm điểm. [BC: 17b]

### 6.2 Ba kịch bản [SL]

| Kịch bản | Dấu hiệu nhận biết | Kiến thức có giá trị nhất |
|---|---|---|
| **A. Braze là lớp B2C thời gian thực, MC Next lo phần gắn với CRM** (khả năng cao nhất) | Có connector chính thức Braze với Data 360, Braze giữ tên riêng | Data 360 + MC Next + Braze |
| **B. Braze thành đích đến cho khách MCE** | Có công cụ chuyển MCE sang Braze, giá đổi license | MCE + Braze |
| **C. Braze chạy gần như độc lập nhiều năm** | Ít tin tích hợp, bán riêng | MC Next và Braze là hai nghề khác nhau |

Kịch bản A khớp với kỳ vọng của Veggiani [BC: 14]. Kịch bản B khớp với thảo luận của Salesforce Marketer Group Prague: Braze có thể quan trọng với tương lai của MCE hơn là với MC Next [BC: 20b].

**Điểm chung của cả ba:** Data 360, định danh khách hàng, sự kiện và consent luôn cần. Đó là lý do lộ trình ở mục 8 bắt đầu từ đó.

---

## 7. Cộng đồng nói gì

| Nguồn | Ý chính | Lưu ý |
|---|---|---|
| **Andrea Veggiani, Medium** [14] | Kho dữ liệu của khách Braze sẽ bị kéo dần về Data 360. Câu hỏi lớn là ai quyết định hệ thống nào được gửi tin khi Agentforce, Fin, Marketing Cloud và Braze cùng gửi được | Kiến trúc sư martech, từng làm với nhiều nền tảng |
| **Salesforce Ben** [15] | Kỹ năng MCE chưa lỗi thời, nhưng chỉ biết một nền tảng là rủi ro. Nên học event tracking, định danh, API, Data 360, SQL. Có cả cert Salesforce và Braze *có thể* được trả cao hơn | Phần lương là phỏng đoán. Trang có bán nội dung luyện cert |
| **Marketer Group Prague** [20b] | Lo cộng đồng tách thành hai nhóm. Khuyên học khái niệm trước, nền tảng sau. Khách nên gia hạn từng năm | Người tham gia làm tư vấn triển khai |
| **Falk Gottlob, Substack** [25] | Braze nên là "hệ thần kinh" thời gian thực, không phải thêm một studio. Tích hợp sẽ khó | Tự nhận từng dẫn dắt đội nền tảng Marketing Cloud |
| **Core dna** [18] | Thương vụ là lời thừa nhận Marketing Cloud khó dùng | CEO bán sản phẩm cạnh tranh |
| **HackerNoon** [22] | Khách bỏ Salesforce sang Braze nay bị kéo trở lại | Có nhãn nội dung hỗ trợ bởi AI |
| **Glassdoor** [26] | "That's the end of Braze" | Chủ đề chỉ có một bình luận |

**Thiếu:** không đọc được Reddit vì trang chặn công cụ. Cũng không tìm thấy chủ đề đáng kể trên Trailblazer Community hay Hacker News. Vì vậy phần này nghiêng về người viết blog và tư vấn, chưa đại diện cho người dùng hằng ngày.

---

## 8. Cert: hiện trạng và lộ trình đề xuất

### 8.1 Cert Salesforce liên quan

| Cert | Trạng thái | Thông số | Nguồn |
|---|---|---|---|
| **Marketing Cloud Next Consultant** (MC-Con-201) | Đang mở | 60 câu, 105 phút, đậu 72%, 200 USD, không cần cert trước, theo Summer '26 | [CT: 7a] |
| **Marketing Cloud Engagement Consultant** | Đang mở, đề theo Winter '27 | 60 câu, 105 phút, đậu 71%, 200 USD, **cần MCE Administrator trước** | [CT: 7b] |
| **Marketing Cloud Engagement Specialist** (trước là Email Specialist) | Đang mở, đề làm mới 15/12/2026 | Đậu 71%, thêm Agentforce Campaign Creation | [CT, chỉ đọc qua kết quả tìm kiếm: 7c] |
| **AIforce Foundations** | **Mới, thi được từ 21/12/2026** | 40 câu, 70 phút, đậu 65%, **39 USD đến 31/03/2027**, thi lại miễn phí | [CT: 7d] |
| **Agentforce Marketing** | Hẹn "late 2026", **chưa thấy mở** | Chưa công bố | [CT: 6] |
| Account Engagement Consultant | Hết hạn thi 31/08/2026, khai tử 01/02/2027 | Không thi được nữa | [CT: 6] |
| MC Personalization, Intelligence, Advanced Cross Channel (Accredited Professional) | Hết hạn thi 31/08/2026, khai tử 01/02/2027 | Không thi được nữa | [CT: 6] |

Salesforce nói đang xem xét đưa kỹ năng của bốn cert ở hai dòng cuối vào **Agentforce Marketing**. Nếu làm đúng như vậy, đề có thể bao gồm nội dung kiểu Account Engagement, cross-channel, Intelligence và Personalization. [SL từ CT: 6]

### 8.2 Tỷ trọng đề MC Next Consultant [CT: 7a]

| Phần | Tỷ trọng |
|---|---|
| Campaign Design, Flow Orchestration & Content | 30% |
| Data Modeling, Identity Resolution & Segmentation | 25% |
| Platform Setup & Governance | 13% |
| Consent | 13% |
| Agentforce & AI Innovation | 11% |
| Analytics & Performance Insights | 8% |

Hai phần đầu chiếm **55%**. Salesforce khuyên có thêm Platform Administrator, Data 360 Consultant, Agentforce Specialist và Account Engagement Specialist, nhưng không bắt buộc.

### 8.3 Cert Braze [CT: 9]

| Cấp | Cert | Phí | Thời gian |
|---|---|---|---|
| 1 | **Practitioner**, AI Fundamentals, Email Deliverability Fundamentals, Retail Marketing Specialist, Financial Services Marketing Specialist | 50 USD | 60 phút |
| 2 | Marketing Specialist, **Technical Marketing Specialist**, Developer, BrazeAI Engagement Specialist | 100 USD | 90 phút |
| 3 | Marketing Strategy Expert, Technical Marketing Expert | 150 USD | 90 phút |
| Badge | Customer Engagement, Liquid Essentials, Data Essentials, Web/iOS/Android SDK | 25 USD | 30 phút |

Quy định cần nhớ:

- Thi online qua Certiverse, có giám sát. Phải thi trong 7 ngày sau khi đăng ký.
- Hiệu lực 3 năm, gia hạn miễn phí.
- Trượt thì chờ 14 ngày, tối đa 3 lần trong 365 ngày, mỗi lần trả đủ phí.
- Chỉ lộ trình học **Practitioner** và **Customer Engagement** mở công khai. Các lộ trình khác không mở cho người ngoài.
- Chưa có đề tiếng Việt.
- Practitioner: 30 câu, đậu 70%. [CT, chỉ đọc qua kết quả tìm kiếm: 10]

Một số trang bên thứ ba ghi sai (ví dụ "miễn phí", "hiệu lực 2 năm"). Dùng trang chính thức ở trên.

### 8.4 Thứ tự đề xuất [SL]

| Thứ tự | Việc | Lý do |
|---|---|---|
| **1** | **MC Next Consultant** | Đúng hướng Salesforce, đang mở, app đã có bộ câu hỏi MC-Con-201 |
| **2** | **Data 360 Consultant** | Data 360 xuất hiện trong mọi kịch bản. Phần dữ liệu cũng chiếm 25% đề MC Next |
| **3** | **Agentforce Specialist** | Salesforce khuyên có. App đã có bộ AI-201 |
| **4** | **Braze Practitioner** | Rẻ, đi trước đa số người làm Salesforce. Thi được bất cứ lúc nào |
| **5** | **Agentforce Marketing** | Thi sớm khi mở, nhưng đợi exam guide rồi mới ôn |
| Tùy chọn | AIforce Foundations | Chỉ 39 USD đến 31/03/2027. Nội dung là MCP, Slack, Coworker, AI Skills, không phải marketing |
| Tùy chọn | MCE Consultant | Chỉ khi đang làm với khách MCE, vì cần MCE Administrator trước |

**Chưa nên:** đầu tư vào cert Braze cấp 2–3 trước khi thương vụ hoàn tất, trừ khi đã có dự án Braze. Tên và nội dung cert có thể đổi sau sáp nhập.

---

## 9. Theo dõi tiếp

| Khi nào | Xem gì | Nếu xảy ra thì |
|---|---|---|
| 12/01/2027 | Kết quả bỏ phiếu cổ đông Braze | Được duyệt thì rủi ro còn lại là cơ quan quản lý |
| Giữa 01/2027 | HSR: thông qua hay bị yêu cầu bổ sung | Bị yêu cầu bổ sung thì thương vụ có thể kéo dài nhiều tháng |
| Hằng tuần | Exam guide của Agentforce Marketing trên Salesforce Help | Có đề cương thì soạn bài học và đề mới |
| 01/02/2027 | 24 cert bị khai tử | Kiểm tra app không còn giới thiệu cert cũ |
| Sau khi hoàn tất | Lộ trình chung, tên sản phẩm, giá | Cập nhật kịch bản ở mục 6.2 |

### Gợi ý cho app luyện thi [SL]

- **Bài Personalization và Intelligence:** giữ lại. Kỹ năng của hai cert cũ đang được xem xét đưa vào Agentforce Marketing. Lưu ý cert cũ kiểm tra sản phẩm đời trước, khác Salesforce Personalization và Marketing Intelligence mới, nên phải chờ đề cương để biết khớp đến đâu.
- **MC-Con-201:** rà bộ câu hỏi theo tỷ trọng ở mục 8.2 để tìm phần còn mỏng.
- **Braze Practitioner:** nếu làm, nên là bài học nhập môn tự soạn, có bảng đối chiếu thuật ngữ như mục 2.2.

### Câu hỏi còn mở

1. Agentforce Marketing có kịp ra mắt trong 2026 không, và ở cấp nào (Specialist hay Consultant)?
2. Cert Braze có chuyển sang Trailhead sau sáp nhập không? Chưa có nguồn nào nói.
3. Nhu cầu tuyển người biết Braze tại Việt Nam lớn đến đâu?

---

## 10. Nguồn

Tất cả mở ngày 23/12/2026. Dấu (*) nghĩa là chỉ đọc được bản tóm tắt hoặc một phần.

**Chính thức**

1. [Thông cáo báo chí thương vụ, 20/10/2026 (SEC)](https://www.sec.gov/Archives/edgar/data/0001108524/000119312526425881/d516983dex991.htm)
2. [Slide cho nhà đầu tư, 20/10/2026 (SEC)](https://www.sec.gov/Archives/edgar/data/0001108524/000119312526425881/d516983dex992.htm)
3. [Tài liệu bỏ phiếu cổ đông Braze, DEFM14A, 30/11/2026 (SEC)](https://www.sec.gov/Archives/edgar/data/0001676238/000114036126045933/ny20084397x2_defm14a.htm) (*)
4. Thông báo của Braze cho khách hàng, đối tác, nhân viên (SEC): [bản 1](https://www.sec.gov/Archives/edgar/data/0001676238/000095010326015917/dp255270_defa14a.htm), [bản 2](https://www.sec.gov/Archives/edgar/data/0001676238/000095010326017185/dp256588_defa14a.htm) (*)
5. [Kết quả quý 3 năm tài chính 2027 của Braze, 08/12/2026 (SEC)](https://www.sec.gov/Archives/edgar/data/1676238/000167623826000047/a20261031-brazeincxq327ear.htm)
6. [Salesforce: Certification Retirements](https://help.salesforce.com/s/articleView?id=005388958&language=en_US&type=1)
7. Exam guide của Salesforce:
   - 7a. [Marketing Cloud Next Consultant](https://help.salesforce.com/s/articleView?id=005387657&language=en_US&type=1)
   - 7b. [Marketing Cloud Engagement Consultant](https://help.salesforce.com/s/articleView?id=005298946&language=en_US&type=1)
   - 7c. [Marketing Cloud Engagement Specialist](https://help.salesforce.com/s/articleView?language=en_US&id=005466761&type=1) (*), [thông báo đổi tên](https://help.salesforce.com/s/articleView?id=005298915&language=en_US&type=1)
   - 7d. [AIforce Foundations](https://help.salesforce.com/s/articleView?id=005465418&type=1)
8. Giá Marketing Cloud: [Engagement](https://www.salesforce.com/marketing/engagement/pricing/), [tổng hợp](https://www.salesforce.com/marketing/pricing/)
9. [Braze Certification](https://learning.braze.com/page/certification)
10. [Braze Certified Practitioner Bootcamp](https://learning.braze.com/page/braze-certified-practitioner-bootcamp) (*)
11. [Braze: Terms to Know](https://www.braze.com/docs/user_guide/get_started/terms_to_know) (*), [Connected Content](https://www.braze.com/resources/articles/braze-connected-content) (*), [Currents FAQ](https://www.braze.com/docs/user_guide/data/distribution/braze_currents/faq) (*)
12. [Braze Partner Marketplace](https://marketplace.braze.com/) (*)

**Báo chí, Medium, blog, cộng đồng**

13. [Investing.com: Salesforce nộp lại HSR, 16/12/2026](https://za.investing.com/news/stock-market-news/salesforce-to-refile-hsr-notification-for-pending-braze-acquisition-93CH-4630210)
14. [Andrea Veggiani, Medium: What It Means for CEP Architecture, 23/10/2026](https://medium.com/@aveggiani/salesforce-buys-braze-what-it-means-for-cep-architecture-3abcc36ece25)
15. [Salesforce Ben: What Happens to Marketing Cloud, 30/10/2026](https://www.salesforceben.com/what-happens-to-salesforce-marketing-cloud-after-the-braze-acquisition/)
16. [Salesforce Ben: tin thương vụ, 20/10/2026](https://www.salesforceben.com/salesforce-acquires-ai-marketing-giant-braze-for-5-66b/)
17. [Value Gravity: so sánh MCE, MC Next, Braze](https://valuegravity.io/insights/salesforce-braze-acquisition-marketing-cloud.html); 17b. [Genetrix: MCE-to-MCN tracker](https://genetrix.tech/mce-to-mcn-tracker/) (*)
18. [Core dna: What Salesforce Buying Braze Says About Marketing Cloud](https://www.coredna.com/blogs/salesforce-marketing-cloud-acquisitions)
19. [TechTarget, 21/10/2026](https://www.techtarget.com/news/Salesforce-bets-566B-on-Braze-to-sharpen-Marketing-Cloud/846322/)
20. [Nidish, 30/10/2026](https://nidish.com/salesforce-braze-acquisition/); 20b. [Marketer Group Prague: What Happens Next?](https://digitalmarketingoncloud.com/community/salesforce-braze-what-happens-next/)
21. [MLex: ACCC xem xét thương vụ](https://mlex.com/mlex/mergers-acquisitions/articles/2570686) (*)
22. [HackerNoon, 09/11/2026](https://hackernoon.com/salesforce-pays-$566b-for-braze-buying-the-rival-that-outran-marketing-cloud)
23. [Braze: Gartner Magic Quadrant 2026](https://www.braze.com/resources/articles/braze-named-leader-2026-gartner-magic-quadrant) (*)
24. [Braze: Forrester Wave Q4 2026](https://www.braze.com/resources/articles/forrester-ccmh-wave-q4-2026) (*)
25. [Falk Gottlob, Substack: Salesforce Just Bought the Signal](https://fgottlob.substack.com/p/salesforce-just-bought-the-signal) (*)
26. [Glassdoor: That's the end of Braze](https://www.glassdoor.com/Community/jobs-in-marketing/thats-the-end-of-braze-does-salesforce-have-to-control-everything) (*)
