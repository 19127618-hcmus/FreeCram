# Salesforce Personalization - Practice Exam (60 câu)

**Nguồn:** Đề tự soạn dựa trên tài liệu Salesforce và bản đồ kiến thức Personalization trong app (không phải câu hỏi thi thật; hiện không có cert riêng cho Salesforce Personalization).
**Cấu trúc:** theo bộ FreeCram AI-201 tháng 8/2026: một đáp án đúng, ba phương án, tiếng Anh kèm dịch và giải thích tiếng Việt.
**Cập nhật:** Dec 2026
**Tổng:** 60 câu

---

### **Question 1**
*Testing, Measurement and Limits · Khái niệm*

**Câu hỏi:**
*(Single choice)*
What does Attribution Intelligence help a business understand?

**Các phương án:**
* **A.** How personalized content contributes to results such as orders and revenue
* **B.** How many personalization requests are still available in the contract
* **C.** Which web events were blocked because consent was missing

**Đáp án đúng:** **A. How personalized content contributes to results such as orders and revenue**

**Giải thích:**
Option A is correct. Attribution links results such as orders to Personalization Points by using a model, for example first touch or last touch. Option B is a usage question, for which Digital Wallet is the place to look. Option C is a data collection question that is checked with debugging tools.

**Giải thích (Tiếng Việt):**
**Dịch đề bài:**
**Attribution Intelligence** giúp doanh nghiệp hiểu điều gì?

**Thuật ngữ trong đề:**
- attribution = ghi công cho điểm chạm nào đã góp phần tạo ra kết quả

**Vì sao chọn "Nội dung cá nhân hóa đóng góp thế nào vào đơn hàng và doanh thu":**
- Gắn kết quả với từng Point theo mô hình như **first touch** hoặc **last touch**.

**Vì sao loại các phương án khác:**
- "Còn bao nhiêu request trong hợp đồng": Xem ở **Digital Wallet**.
- "Web event nào bị chặn vì thiếu consent": Kiểm tra bằng công cụ debug.

**Ví dụ dễ hiểu:** Đội thắng 1-0, attribution trả lời ai góp công vào bàn thắng.

**Ghi nhớ khi thi:** Doanh thu nhờ gợi ý → **Attribution**.

📚 **Tài liệu:** [Help: Types of Salesforce Personalization Analytics](https://help.salesforce.com/s/articleView?id=mktg.persnl_analytics_types.htm&language=en_US&type=5) · [Partner Workshop · Personalization Attribution](https://partnerworkshops.salesforce.com/workshops/salesforce-personalization/personalization-attribution.html)

---

### **Question 2**
*Web Data, Signals and Affinity · Kịch bản*

**Câu hỏi:**
*(Single choice)*
After the Web SDK is installed, Event Monitor shows no events. There are no JavaScript errors, and the page type matches.
What should the consultant check first?

**Các phương án:**
* **A.** Whether the Experience Template has been activated
* **B.** Whether the Recommender has a fallback
* **C.** Whether the visitor has given consent to tracking

**Đáp án đúng:** **C. Whether the visitor has given consent to tracking**

**Giải thích:**
Option C is correct. You can check it with `getConsents()`. The SDK does not track before consent is given, so missing consent is a common reason for no events. Option B and Option A affect which content is returned or displayed. They do not stop events from being collected.

**Giải thích (Tiếng Việt):**
**Dịch đề bài:**
Đã cài Web SDK nhưng Event Monitor **không có event nào**. Không có lỗi JavaScript và page type khớp. Nên kiểm tra gì **trước tiên**?

**Thuật ngữ trong đề:**
- consent = sự đồng ý cho theo dõi

**Vì sao chọn "Khách đã đồng ý cho theo dõi chưa":**
- Kiểm tra bằng `getConsents()`.
- SDK **không theo dõi khi chưa có consent**, nên đây là chỗ hay gặp nhất.

**Vì sao loại các phương án khác:**
- "Experience Template đã activate chưa": Ảnh hưởng đến hiển thị.
- "Recommender có fallback chưa": Ảnh hưởng đến sản phẩm trả về, không ảnh hưởng đến việc thu event.

**Ví dụ dễ hiểu:** Chưa ký giấy đồng ý thì camera chưa được bật.

**Ghi nhớ khi thi:** Không có event → **kiểm tra consent trước**.

📚 **Tài liệu:** [SFMC Tips #363 · Check Debug](https://medium.com/@marketingcloudtips/personalization-check-debug-in-sitemap-builder-dc590d0c7bf1) · [SFMC Tips #354 · Getting Started with Sitemap Builder](https://medium.com/@marketingcloudtips/personalization-getting-started-with-sitemap-builder-14de4ce41e43)

---

### **Question 3**
*Data Graphs, Identity and Setup · Kịch bản*

**Câu hỏi:**
*(Single choice)*
An analyst at Cloud Kicks must view Personalization analytics. The analyst must not configure Recommenders, Points or Decisions.
Which permission set should the admin assign?

**Các phương án:**
* **A.** Personalization Intelligence User
* **B.** Data Cloud Architect with read access
* **C.** Personalization Admin

**Đáp án đúng:** **A. Personalization Intelligence User**

**Giải thích:**
Option A is correct. This permission set is for viewing analytics, so it follows the least-privilege principle. Option C gives full configuration access. Option B is for setting up and managing Data 360 and gives far more than the analyst needs.

**Giải thích (Tiếng Việt):**
**Dịch đề bài:**
Một analyst cần **xem số liệu** Personalization nhưng **không được cấu hình** Recommender, Point hay Decision. Nên gán permission set nào?

**Vì sao chọn "Personalization Intelligence User":**
- Dành cho việc **xem analytics**, đúng nguyên tắc cấp quyền tối thiểu.

**Vì sao loại các phương án khác:**
- "Data Cloud Architect": Quyền thiết lập Data 360, vượt xa nhu cầu.
- "Personalization Admin": Có toàn quyền cấu hình.

**Ví dụ dễ hiểu:** Người xem báo cáo thì không cần chìa khóa phòng máy.

**Ghi nhớ khi thi:** Chỉ xem số liệu → **Intelligence User**.

📚 **Tài liệu:** [SFMC Tips #176 · First Steps in Personalization Setup](https://medium.com/@marketingcloudtips/marketing-cloud-next-initial-setup-for-personalization-be47931cef01)

---

### **Question 4**
*Data Graphs, Identity and Setup · Khái niệm*

**Câu hỏi:**
*(Single choice)*
Which root Data Model Object (DMO) is used for a Profile Data Graph that must show one combined view of each customer?

**Các phương án:**
* **A.** Goods Product
* **B.** Website Engagement
* **C.** Unified Individual

**Đáp án đúng:** **C. Unified Individual**

**Giải thích:**
Option C is correct. Unified Individual is created by Identity Resolution and represents one person across sources, so it is the root for a combined customer view. Option A is a root for an Item Data Graph. Option B holds behavior and is added as a related object.

**Giải thích (Tiếng Việt):**
**Dịch đề bài:**
Profile Data Graph cần cho **một góc nhìn hợp nhất về mỗi khách hàng**. DMO gốc (root) là gì?

**Thuật ngữ trong đề:**
- DMO = đối tượng dữ liệu đã chuẩn hóa trong Data 360

**Vì sao chọn "Unified Individual":**
- Do Identity Resolution tạo ra, đại diện cho **một người gộp từ nhiều nguồn**.

**Vì sao loại các phương án khác:**
- "Goods Product": Là gốc của Item Data Graph.
- "Website Engagement": Chứa hành vi trên web, được nối vào graph như đối tượng liên quan.

**Ví dụ dễ hiểu:** Gốc cây là con người; hành vi và email là cành.

**Ghi nhớ khi thi:** Profile Data Graph → gốc **Unified Individual**.

📚 **Tài liệu:** [SFMC Tips #96 · How to Configure Data Graphs](https://medium.com/@marketingcloudtips/marketing-cloud-on-core-personalization-1af8d9aa9026) · [Help: Using Data Graphs With Personalization](https://help.salesforce.com/s/articleView?id=mktg.persnl_setup_data_graphs_using.htm&language=en_US&type=5) · [SFMC Tips #375 · Creating a Real-Time Profile Data Graph](https://medium.com/@marketingcloudtips/personalization-creating-a-real-time-profile-data-graph-cbc43611eee7)

---

### **Question 5**
*Web Data, Signals and Affinity · Khái niệm*

**Câu hỏi:**
*(Single choice)*
A Calculated Affinity produces `raw_affinity_score` and `affinity_score`. Which statement is correct?

**Các phương án:**
* **A.** `raw_affinity_score` is used in email, and `affinity_score` is used on the web
* **B.** `raw_affinity_score` has no upper limit, and `affinity_score` runs from 0 to 100
* **C.** `raw_affinity_score` counts products, and `affinity_score` counts customers

**Đáp án đúng:** **B. `raw_affinity_score` has no upper limit, and `affinity_score` runs from 0 to 100**

**Giải thích:**
Option B is correct. The raw score is the original total of points, while the other score is normalized. This makes the raw score more useful for finding the top category when several scaled scores are close or equal. Option C and Option A invent differences: both scores describe interest and neither is tied to a channel.

**Giải thích (Tiếng Việt):**
**Dịch đề bài:**
Calculated Affinity tạo ra `raw_affinity_score` và `affinity_score`. Câu nào đúng?

**Vì sao chọn "`raw_affinity_score` không có trần, còn `affinity_score` được quy về thang 0 đến 100":**
- Raw là **tổng điểm gốc**. Điểm kia đã được **quy đổi về 0–100**.
- Khi cần tìm danh mục đứng đầu, điểm raw giúp phân biệt rõ hơn.

**Vì sao loại các phương án khác:**
- "Raw dùng cho email, điểm kia dùng cho web": Không gắn với kênh nào.
- "Raw đếm sản phẩm, điểm kia đếm khách": Cả hai đều đo mức quan tâm.

**Ví dụ dễ hiểu:** Tổng điểm cả năm và điểm quy về thang 100.

**Ghi nhớ khi thi:** raw = **không giới hạn**; affinity_score = **0–100**.

📚 **Tài liệu:** [SFMC Tips #380 · Configuring Real-Time Calculated Affinity](https://medium.com/@marketingcloudtips/personalization-configuring-real-time-calculated-affinity-c832440d9fe6)

---

### **Question 6**
*Web Data, Signals and Affinity · Kịch bản*

**Câu hỏi:**
*(Single choice)*
NTO sends an Add to Cart event whenever a visitor clicks the button. Reports show more cart events than real carts, because some clicks fail when the product is out of stock.
What is the best way to improve accuracy?

**Các phương án:**
* **A.** Send the event after the site confirms that the item was added
* **B.** Lower the affinity weight of the Add to Cart signal by half
* **C.** Send the event on page load of every product detail page

**Đáp án đúng:** **A. Send the event after the site confirms that the item was added**

**Giải thích:**
Option A is correct. A click shows intent but does not prove that the action succeeded. Sending the event after confirmation records only real additions. Option C would add even more false events. Option B changes the effect on scores, but the data stays wrong.

**Giải thích (Tiếng Việt):**
**Dịch đề bài:**
NTO gửi event Add to Cart **mỗi khi khách bấm nút**. Báo cáo có nhiều event hơn số giỏ hàng thật, vì có lần bấm bị lỗi do **hết hàng**. Cách nào giúp số liệu đúng hơn?

**Thuật ngữ trong đề:**
- data layer = lớp dữ liệu mà website tự ghi ra để công cụ khác đọc

**Vì sao chọn "Gửi event sau khi web xác nhận đã thêm hàng":**
- Lấy từ **data layer hoặc application event**.
- Bấm nút **không chứng minh** là thêm thành công. Hãy đợi website xác nhận.

**Vì sao loại các phương án khác:**
- "Giảm trọng số affinity của Add to Cart": Dữ liệu vẫn sai, chỉ ảnh hưởng ít hơn.
- "Gửi event khi tải mỗi trang sản phẩm": Tạo thêm nhiều event sai.

**Ví dụ dễ hiểu:** Bấm chuông cửa không có nghĩa là đã vào nhà.

**Ghi nhớ khi thi:** Event quan trọng → gửi khi **hành động đã thành công**.

📚 **Tài liệu:** [SFMC Tips #361 · Link Events](https://medium.com/@marketingcloudtips/personalization-link-events-in-sitemap-builder-6715de0a7113)

---

### **Question 7**
*Decisions, Experiences and Channels · Kịch bản*

**Câu hỏi:**
*(Single choice)*
A Personalization Point has two Decisions. A customer matches the targeting rules of both.
Which content does the customer receive?

**Các phương án:**
* **A.** The content of the Decision that was edited most recently
* **B.** The content of both Decisions, shown one after the other
* **C.** The content of the matching Decision with the highest priority

**Đáp án đúng:** **C. The content of the matching Decision with the highest priority**

**Giải thích:**
Option C is correct. When several Decisions match, priority decides. The starting priority follows the order of creation, and it can be changed at any time. Option B is wrong because one Decision is chosen. Option A is wrong because the edit date does not set the priority.

**Giải thích (Tiếng Việt):**
**Dịch đề bài:**
Một Point có hai Decision và khách **khớp điều kiện của cả hai**. Khách nhận nội dung nào?

**Vì sao chọn "Nội dung của Decision khớp có ưu tiên cao nhất":**
- Ưu tiên ban đầu theo **thứ tự tạo**, và đổi được bất cứ lúc nào.

**Vì sao loại các phương án khác:**
- "Decision được sửa gần nhất": Ngày sửa không quyết định ưu tiên.
- "Cả hai, lần lượt": Chỉ một Decision được chọn.

**Ví dụ dễ hiểu:** Có hai vé hợp lệ thì dùng vé hạng cao hơn.

**Ghi nhớ khi thi:** Nhiều Decision khớp → **ưu tiên cao nhất thắng**.

📚 **Tài liệu:** [Help: Personalization Points in Salesforce Personalization](https://help.salesforce.com/s/articleView?id=mktg.persnl_personalization_point.htm&language=en_US&type=5) · [SFMC Tips #175 · Understanding the Basics of Personalization](https://medium.com/@marketingcloudtips/marketing-cloud-next-understanding-the-basics-of-personalization-8bc5141ab807)

---

### **Question 8**
*Foundations and Architecture · Kịch bản*

**Câu hỏi:**
*(Single choice)*
Universal Containers wants its website to greet known customers with their first name and loyalty tier. It needs no recommendations or banners. The team wants the option whose decisions do not count toward Salesforce Personalization credits.
Which Content Schema type should the consultant use?

**Các phương án:**
* **A.** Recommendations
* **B.** Profile Data
* **C.** Dynamic Content

**Đáp án đúng:** **B. Profile Data**

**Giải thích:**
Option B is correct. A Profile Data schema returns merge field data from the customer's profile, and Salesforce states that these decisions do not count toward Salesforce Personalization credit consumption. Option A is for items chosen by a Recommender. Option C is for rule-based content such as banners and popups, which is not needed here.

**Giải thích (Tiếng Việt):**
**Dịch đề bài:**
Universal Containers muốn website chào khách quen bằng **tên và hạng thành viên**. Không cần gợi ý hay banner. Đội muốn loại có decision **không tính vào credit** của Salesforce Personalization. Nên dùng loại Content Schema nào?

**Thuật ngữ trong đề:**
- loyalty tier = hạng thành viên

**Vì sao chọn "Profile Data":**
- Loại này chỉ trả về **dữ liệu trong hồ sơ khách**.
- Salesforce ghi rõ decision loại Profile Data **không tính vào mức tiêu thụ credit** của Salesforce Personalization.

**Vì sao loại các phương án khác:**
- "Recommendations": Dành cho danh sách sản phẩm do Recommender chọn.
- "Dynamic Content": Dành cho nội dung theo quy tắc như banner, popup. Đề không cần.

**Ví dụ dễ hiểu:** Chỉ cần đọc tên trên thẻ thành viên thì không phải nhờ người tư vấn chọn hàng.

**Ghi nhớ khi thi:** Chỉ lấy dữ liệu hồ sơ, không tính credit → **Profile Data**.

📚 **Tài liệu:** [Help: Content Schemas](https://help.salesforce.com/s/articleView?id=mktg.persnl_content_schema_using.htm&language=en_US&type=5)

---

### **Question 9**
*Data Graphs, Identity and Setup · Kịch bản*

**Câu hỏi:**
*(Single choice)*
Cloud Kicks wants to use an Objective-Based Recommender on its website. The team has built a standard Profile Data Graph that refreshes once a day and an Item Data Graph with products.
What must the consultant change?

**Các phương án:**
* **A.** Use a Real-Time Profile Data Graph
* **B.** Change the Item Data Graph to use Unified Individual as its root
* **C.** Shorten the refresh of the standard Profile Data Graph to every four hours

**Đáp án đúng:** **A. Use a Real-Time Profile Data Graph**

**Giải thích:**
Option A is correct. Objective-Based Recommenders require a Real-Time Profile Data Graph with engagement history. Option B is wrong because the Item Data Graph is rooted in the item, such as Goods Product. Option C still leaves a standard graph, which does not meet the requirement.

**Giải thích (Tiếng Việt):**
**Dịch đề bài:**
Cloud Kicks muốn dùng **Objective-Based Recommender** trên website. Hiện có Profile Data Graph loại **standard, làm mới mỗi ngày**, và Item Data Graph chứa sản phẩm. Phải thay đổi gì?

**Vì sao chọn "Dùng Real-Time Profile Data Graph":**
- Objective-Based **bắt buộc** có Real-Time Profile Data Graph kèm lịch sử tương tác.

**Vì sao loại các phương án khác:**
- "Đổi gốc của Item Data Graph sang Unified Individual": Gốc của Item Data Graph phải là sản phẩm, ví dụ Goods Product.
- "Rút lịch làm mới của graph standard xuống 4 giờ": Làm mới nhanh hơn vẫn là graph standard.

**Ví dụ dễ hiểu:** Muốn xem trực tiếp trận đấu thì phải mở kênh trực tiếp, không phải xem bản tin phát lại thường xuyên hơn.

**Ghi nhớ khi thi:** Objective-Based → **Real-Time Profile Data Graph**.

📚 **Tài liệu:** [Trailhead · Explore Salesforce Recommenders](https://trailhead.salesforce.com/content/learn/modules/salesforce-personalization-recommenders-with-agentforce-marketing/explore-salesforce-recommenders) · [SFMC Tips #175 · Understanding the Basics of Personalization](https://medium.com/@marketingcloudtips/marketing-cloud-next-understanding-the-basics-of-personalization-8bc5141ab807)

---

### **Question 10**
*Web Data, Signals and Affinity · Khái niệm*

**Câu hỏi:**
*(Single choice)*
What is the difference between Schema.json from Sitemap Builder and a Content Schema?

**Các phương án:**
* **A.** Schema.json describes the data a Decision returns; a Content Schema describes events sent from the website
* **B.** They are the same file, exported from two different screens
* **C.** Schema.json describes events sent from the website; a Content Schema describes the data a Decision returns

**Đáp án đúng:** **C. Schema.json describes events sent from the website; a Content Schema describes the data a Decision returns**

**Giải thích:**
Option C is correct. Schema.json belongs to data collection and is uploaded to the website connector. A Content Schema belongs to decisioning and is used by Points and Decisions. Option A reverses the two. Option B is wrong because they serve opposite directions of the data flow.

**Giải thích (Tiếng Việt):**
**Dịch đề bài:**
**Schema.json** của Sitemap Builder khác **Content Schema** ở điểm nào?

**Vì sao chọn "Schema.json mô tả event gửi từ website; Content Schema mô tả dữ liệu Decision trả về":**
- Schema.json là chiều **đi vào** (thu dữ liệu). Content Schema là chiều **đi ra** (trả nội dung).

**Vì sao loại các phương án khác:**
- "Ngược lại": Đảo vai trò của hai loại.
- "Là cùng một file": Hai thứ phục vụ hai chiều dữ liệu khác nhau.

**Ví dụ dễ hiểu:** Một bên là mẫu phiếu nhập kho, một bên là mẫu phiếu xuất kho.

**Ghi nhớ khi thi:** Schema.json = **vào**; Content Schema = **ra**.

📚 **Tài liệu:** [SFMC Tips #362 · Review the Schema](https://medium.com/@marketingcloudtips/personalization-review-the-schema-in-sitemap-builder-d40013183033) · [Help: Content Schemas](https://help.salesforce.com/s/articleView?id=mktg.persnl_content_schema_using.htm&language=en_US&type=5)

---

### **Question 11**
*Testing, Measurement and Limits · Kịch bản*

**Câu hỏi:**
*(Single choice)*
A consultant sets up an Experiment with a control cohort and one variation. The variation gets 40% of the participants, and part of the remaining percentage is left unallocated.
What happens to the unallocated part?

**Các phương án:**
* **A.** It is added to the control cohort
* **B.** Those customers see no content
* **C.** It is added to the variation

**Đáp án đúng:** **A. It is added to the control cohort**

**Giải thích:**
Option A is correct. Cohort percentages must total 100%, and any unallocated share goes to the control cohort. Option C is wrong because the variation keeps its set percentage. Option B is wrong because these customers are part of the control and still receive its content.

**Giải thích (Tiếng Việt):**
**Dịch đề bài:**
Experiment có nhóm đối chứng và một phương án. Phương án nhận **40%**, phần còn lại có một ít **chưa phân bổ**. Phần chưa phân bổ đi đâu?

**Thuật ngữ trong đề:**
- control cohort = nhóm đối chứng

**Vì sao chọn "Cộng vào nhóm đối chứng":**
- Tổng phải là **100%**, phần dư **tự về control**.

**Vì sao loại các phương án khác:**
- "Những khách đó không thấy nội dung": Họ thuộc nhóm đối chứng nên vẫn có nội dung.
- "Cộng vào phương án": Phương án giữ đúng tỷ lệ đã đặt.

**Ví dụ dễ hiểu:** Bánh chia còn dư thì để lại đĩa gốc.

**Ghi nhớ khi thi:** Phần chưa phân bổ → **control**.

📚 **Tài liệu:** [Help: Experiment Considerations](https://help.salesforce.com/s/articleView?id=mktg.persnl_exp_considerations.htm&language=en_US&type=5)

---

### **Question 12**
*Testing, Measurement and Limits · Kịch bản*

**Câu hỏi:**
*(Single choice)*
A popup calls a Decision through WPM on every product page. Custom JavaScript displays the popup only once every 24 hours per browser. The team expects credit use to fall by the same amount as the number of displays.
What should the consultant explain?

**Các phương án:**
* **A.** The JavaScript cap also cancels the Decision request for the next 24 hours
* **B.** The Decision is still requested on every page view
* **C.** Credits are used only when the customer clicks the popup

**Đáp án đúng:** **B. The Decision is still requested on every page view**

**Giải thích:**
Option B is correct. In this design the cap controls display only, and usage follows the decisions requested. To reduce requests, the experience must be called less often, for example on fewer pages. Option C is wrong because usage is not based on clicks. Option A is wrong because the script runs after WPM has already requested the Decision.

**Giải thích (Tiếng Việt):**
**Dịch đề bài:**
Popup gọi Decision qua WPM ở **mọi trang sản phẩm**. JavaScript riêng chỉ cho **hiện 24 giờ một lần** trên mỗi trình duyệt. Đội nghĩ **credit sẽ giảm tương ứng**. Nên giải thích thế nào?

**Vì sao chọn "Mỗi lần xem trang vẫn gọi Decision":**
- Giới hạn 24 giờ chỉ **chặn phần hiển thị**.
- Muốn giảm thì phải **gọi ít đi**, ví dụ đặt ở ít trang hơn.

**Vì sao loại các phương án khác:**
- "JavaScript cũng hủy request trong 24 giờ": Script chạy sau khi WPM đã gọi Decision.
- "Chỉ tốn credit khi khách bấm popup": Mức dùng không tính theo lượt bấm.

**Ví dụ dễ hiểu:** Gọi món rồi không ăn thì vẫn phải trả tiền.

**Ghi nhớ khi thi:** Credit theo **số decision được gọi**, không theo số lần hiện.

📚 **Tài liệu:** [SFMC Tips #389 · Display Popups Based on Affinity](https://medium.com/@marketingcloudtips/personalization-display-popups-based-on-affinity-bfee23947aa0) · [SFMC Tips #175 · Understanding the Basics of Personalization](https://medium.com/@marketingcloudtips/marketing-cloud-next-understanding-the-basics-of-personalization-8bc5141ab807)

---

### **Question 13**
*Web Data, Signals and Affinity · Kịch bản*

**Câu hỏi:**
*(Single choice)*
A consultant has created an Add to Cart signal. When the consultant sets up a Calculated Affinity, that signal is not in the list. No error message appears.
What is the most likely cause?

**Các phương án:**
* **A.** The affinity already has a score above 100 for that category
* **B.** A field that the signal uses is missing from the Profile Data Graph
* **C.** The website has no Experience Template for the cart page

**Đáp án đúng:** **B. A field that the signal uses is missing from the Profile Data Graph**

**Giải thích:**
Option B is correct. The fields used by the signal must be in the Profile Data Graph, and a missing field can hide the signal or its metric without an error. Option A is wrong because a score does not hide a signal. Option C is wrong because templates only display content.

**Giải thích (Tiếng Việt):**
**Dịch đề bài:**
Đã tạo signal Add to Cart, nhưng khi cấu hình **Calculated Affinity** thì **không thấy signal đó** trong danh sách và **không báo lỗi**. Nguyên nhân dễ xảy ra nhất?

**Vì sao chọn "Profile Data Graph thiếu một field mà signal dùng":**
- Các field của signal **phải có trong Profile Data Graph**. Thiếu thì signal không hiện, cũng không báo lỗi.

**Vì sao loại các phương án khác:**
- "Affinity đã vượt 100 điểm": Điểm số không làm ẩn signal.
- "Trang giỏ hàng chưa có Experience Template": Template chỉ lo hiển thị.

**Ví dụ dễ hiểu:** Thiếu một giấy tờ thì tên bạn không có trong danh sách, và cũng không ai báo.

**Ghi nhớ khi thi:** Không thấy signal hoặc metric → **kiểm tra field trong Profile Data Graph**.

📚 **Tài liệu:** [SFMC Tips #380 · Configuring Real-Time Calculated Affinity](https://medium.com/@marketingcloudtips/personalization-configuring-real-time-calculated-affinity-c832440d9fe6) · [SFMC Tips #393 · A/B Testing Popular Products and Customer Interests](https://medium.com/@marketingcloudtips/personalization-a-b-testing-popular-products-and-customer-interests-0daafb4e86b6)

---

### **Question 14**
*Recommenders · Kịch bản*

**Câu hỏi:**
*(Single choice)*
A consultant creates an Objective-Based Recommender in a test org. The Real-Time Profile Data Graph is ready, but only one engagement activity has been recorded.
What should the consultant do?

**Các phương án:**
* **A.** Collect more engagement data for the initial training
* **B.** Change the Experience Template to show fewer products
* **C.** Add more targeting rules to the Decision until the Recommender starts

**Đáp án đúng:** **A. Collect more engagement data for the initial training**

**Giải thích:**
Option A is correct. Salesforce requires at least three engagement activities before an Objective-Based Recommender can be trained. That is only the minimum, and good results need more. Option C limits which customers qualify and adds no training data. Option B changes the display only.

**Giải thích (Tiếng Việt):**
**Dịch đề bài:**
Tạo **Objective-Based Recommender** trong org thử nghiệm. Real-Time Profile Data Graph đã sẵn sàng nhưng mới có **một lượt tương tác**. Nên làm gì?

**Vì sao chọn "Thu thêm dữ liệu tương tác cho lần huấn luyện đầu":**
- Cần **ít nhất ba lượt tương tác** để huấn luyện.
- **3 là mức tối thiểu** để bắt đầu; muốn kết quả tốt cần nhiều hơn.

**Vì sao loại các phương án khác:**
- "Sửa Experience Template cho hiện ít sản phẩm hơn": Chỉ đổi giao diện.
- "Thêm targeting rule cho Decision": Chỉ thu hẹp nhóm khách, không thêm dữ liệu.

**Ví dụ dễ hiểu:** Muốn đoán gu ai đó thì phải thấy họ chọn vài lần đã.

**Ghi nhớ khi thi:** Objective-Based cần **ít nhất 3 engagement**.

📚 **Tài liệu:** [Trailhead · Explore Salesforce Recommenders](https://trailhead.salesforce.com/content/learn/modules/salesforce-personalization-recommenders-with-agentforce-marketing/explore-salesforce-recommenders)

---

### **Question 15**
*Foundations and Architecture · Kịch bản*

**Câu hỏi:**
*(Single choice)*
Northern Trail Outfitters (NTO) has used Marketing Cloud Personalization, formerly Interaction Studio, for years. It is now moving to Salesforce Personalization. The project manager assumes that the existing campaigns and Unified Customer Profiles will simply appear in the new app.
What should the consultant explain?

**Các phương án:**
* **A.** The campaigns appear automatically once both products are connected to the same website
* **B.** Only the profiles are shared; the campaigns must be exported from one product and imported into the other
* **C.** The two products have separate architectures, so the solution must be set up on Data 360

**Đáp án đúng:** **C. The two products have separate architectures, so the solution must be set up on Data 360**

**Giải thích:**
Option C is correct. Salesforce Personalization does not share an architecture with the legacy product. It relies on Data 360 Data Graphs, Personalization Points, Decisions and Recommenders, so the solution has to be designed again. Option A is wrong because using the same website does not link the two products. Option B is wrong because the legacy profile store is not shared either.

**Giải thích (Tiếng Việt):**
**Dịch đề bài:**
NTO dùng Marketing Cloud Personalization (tên cũ Interaction Studio) nhiều năm, nay chuyển sang **Salesforce Personalization**. Quản lý dự án nghĩ campaign và hồ sơ khách hàng cũ sẽ **tự xuất hiện** trong app mới. Consultant nên giải thích thế nào?

**Vì sao chọn "Hai sản phẩm có kiến trúc riêng, nên phải thiết lập trên Data 360":**
- App mới dùng **Data Graph, Point, Decision, Recommender**. Sản phẩm cũ có hồ sơ và campaign riêng.
- Vì vậy cần thiết kế lại, không phải bật lên là có.

**Vì sao loại các phương án khác:**
- "Campaign tự xuất hiện khi hai sản phẩm nối cùng một website": Dùng chung website không làm hai sản phẩm dùng chung cấu hình.
- "Hồ sơ dùng chung, chỉ cần export và import campaign": Kho hồ sơ của sản phẩm cũ cũng không dùng chung.

**Ví dụ dễ hiểu:** Chuyển từ nhà cũ sang nhà mới có bản vẽ khác: đồ đạc phải sắp xếp lại, không tự chạy sang.

**Ghi nhớ khi thi:** MCP (cũ) và Salesforce Personalization (mới): **khác kiến trúc**.

📚 **Tài liệu:** [SFMC Tips #175 · Understanding the Basics of Personalization](https://medium.com/@marketingcloudtips/marketing-cloud-next-understanding-the-basics-of-personalization-8bc5141ab807) · [Help: About Salesforce Personalization](https://help.salesforce.com/s/articleView?id=mktg.persnl_basics.htm&language=en_US&type=5)

---

### **Question 16**
*Web Data, Signals and Affinity · Kịch bản*

**Câu hỏi:**
*(Single choice)*
The Purchase event is linked to the page load of the order confirmation page. Some customers reload that page, and revenue is counted twice.
What should the consultant do?

**Các phương án:**
* **A.** Set the session length of the Real-Time Data Graph to zero
* **B.** Deduplicate the Purchase event by order ID
* **C.** Turn off the Purchase event and count checkout page views

**Đáp án đúng:** **B. Deduplicate the Purchase event by order ID**

**Giải thích:**
Option B is correct. Each reload sends the event again, and the order ID identifies events for the same order. Option C is wrong because a checkout view does not mean that an order was placed. Option A is wrong because session length does not stop repeated events.

**Giải thích (Tiếng Việt):**
**Dịch đề bài:**
Event Purchase gắn với lúc **tải trang xác nhận đơn**. Có khách **tải lại trang** nên doanh thu bị **tính hai lần**. Nên làm gì?

**Thuật ngữ trong đề:**
- deduplicate = loại bản trùng

**Vì sao chọn "Loại trùng event Purchase theo order ID":**
- Mỗi lần tải lại là một lần gửi. **Order ID** cho biết các event đó thuộc cùng một đơn.

**Vì sao loại các phương án khác:**
- "Đặt thời lượng phiên của graph bằng 0": Không ngăn được event gửi lặp.
- "Tắt Purchase, đếm lượt xem trang checkout": Xem trang checkout chưa chắc đã đặt hàng.

**Ví dụ dễ hiểu:** Một hóa đơn in hai bản vẫn chỉ là một lần mua, cứ nhìn số hóa đơn.

**Ghi nhớ khi thi:** Purchase trùng do tải lại → **lọc theo order ID**.

📚 **Tài liệu:** [SFMC Tips #361 · Link Events](https://medium.com/@marketingcloudtips/personalization-link-events-in-sitemap-builder-6715de0a7113)

---

### **Question 17**
*Recommenders · Khái niệm*

**Câu hỏi:**
*(Single choice)*
What does the Recommender simulator help a consultant do?

**Các phương án:**
* **A.** Compare two Recommenders with real visitors and report a winner
* **B.** Preview the items returned for a sample customer before going live
* **C.** Create test orders that train the model faster

**Đáp án đúng:** **B. Preview the items returned for a sample customer before going live**

**Giải thích:**
Option B is correct. The simulator shows results for a chosen profile and can reveal filters that are too strict or products that do not fit. Option C is wrong because simulation does not create engagement data. Option A describes an Experiment.

**Giải thích (Tiếng Việt):**
**Dịch đề bài:**
Trình **mô phỏng (simulator)** của Recommender giúp làm gì?

**Vì sao chọn "Xem trước sản phẩm trả về cho một khách mẫu trước khi chạy thật":**
- Giúp phát hiện **filter quá chặt** hoặc sản phẩm không hợp.

**Vì sao loại các phương án khác:**
- "So hai Recommender với khách thật rồi chọn bên thắng": Đó là **Experiment**.
- "Tạo đơn hàng thử để huấn luyện nhanh hơn": Mô phỏng không tạo dữ liệu tương tác.

**Ví dụ dễ hiểu:** Mặc thử trước gương, chưa phải bước ra sân khấu.

**Ghi nhớ khi thi:** Thử trước khi chạy → **Simulate**; so trên khách thật → **Experiment**.

📚 **Tài liệu:** [Trailhead · Build and Test Recommenders](https://trailhead.salesforce.com/content/learn/modules/salesforce-personalization-recommenders-with-agentforce-marketing/build-and-test-recommenders) · [SFMC Tips #382 · Configure API Recommendations Based on Affinity](https://medium.com/@marketingcloudtips/personalization-configure-api-recommendations-based-on-affinity-e4d28b2c96f5)

---

### **Question 18**
*Data Graphs, Identity and Setup · Kịch bản*

**Câu hỏi:**
*(Single choice)*
A marketer sends a daily email at 9:00 AM with merge fields from a standard Data Graph. The Data Graph refreshes every day at 11:00 AM. Customers complain that the email shows old information.
What should the consultant recommend?

**Các phương án:**
* **A.** Move the email to a new Personalization Point with a higher priority
* **B.** Add a fallback Recommender to the email
* **C.** Schedule the Data Graph refresh to finish before the flow sends the email

**Đáp án đúng:** **C. Schedule the Data Graph refresh to finish before the flow sends the email**

**Giải thích:**
Option C is correct. An email uses the data from the graph's latest refresh, so the 9:00 AM send reads data from the day before. Aligning the schedules fixes the cause. Option A and Option B change which content is chosen, not how fresh the data is.

**Giải thích (Tiếng Việt):**
**Dịch đề bài:**
Email gửi lúc **9 giờ sáng**, lấy merge field từ Data Graph loại standard. Graph làm mới lúc **11 giờ sáng**. Khách phàn nàn email hiện **thông tin cũ**. Nên làm gì?

**Vì sao chọn "Đặt lịch để graph làm mới xong trước khi flow gửi email":**
- Email dùng dữ liệu của **lần làm mới gần nhất**, nên lúc 9 giờ vẫn là dữ liệu hôm trước.

**Vì sao loại các phương án khác:**
- "Chuyển email sang Point mới có ưu tiên cao hơn": Ưu tiên quyết định chọn nội dung nào, không làm dữ liệu mới hơn.
- "Thêm fallback Recommender": Dùng khi thiếu sản phẩm gợi ý.

**Ví dụ dễ hiểu:** Báo in xong lúc 11 giờ mà phát lúc 9 giờ thì chỉ có báo hôm qua.

**Ghi nhớ khi thi:** Email cũ dữ liệu → xem **lịch làm mới graph và giờ chạy flow**.

📚 **Tài liệu:** [SFMC Tips #96 · How to Configure Data Graphs](https://medium.com/@marketingcloudtips/marketing-cloud-on-core-personalization-1af8d9aa9026)

---

### **Question 19**
*Recommenders · Kịch bản*

**Câu hỏi:**
*(Single choice)*
A news website wants to recommend the articles each reader is most likely to open. It does not sell products.
Which built-in objective should the consultant choose?

**Các phương án:**
* **A.** Maximize Revenue with Promotions
* **B.** Maximize Revenue
* **C.** Maximize Clicks

**Đáp án đúng:** **C. Maximize Clicks**

**Giải thích:**
Option C is correct. Maximize Clicks suits content such as articles, where a click is the desired result. Option B favors items that are likely to be bought and have high value, which does not apply here. Option A is for choosing the best offer for each person.

**Giải thích (Tiếng Việt):**
**Dịch đề bài:**
Website tin tức muốn gợi ý **bài viết mà mỗi độc giả dễ mở nhất**. Trang **không bán hàng**. Nên chọn mục tiêu có sẵn nào?

**Vì sao chọn "Maximize Clicks":**
- Hợp với bài viết, vì **lượt bấm** chính là kết quả mong muốn.

**Vì sao loại các phương án khác:**
- "Maximize Revenue with Promotions": Dùng để chọn ưu đãi tốt nhất cho từng người.
- "Maximize Revenue": Ưu tiên món dễ bán và giá trị cao. Trang không bán gì.

**Ví dụ dễ hiểu:** Tòa soạn đo số người đọc, không đo số tiền trong giỏ.

**Ghi nhớ khi thi:** Bài viết → **Maximize Clicks**; bán hàng → **Maximize Revenue**.

📚 **Tài liệu:** [Trailhead · Build and Test Recommenders](https://trailhead.salesforce.com/content/learn/modules/salesforce-personalization-recommenders-with-agentforce-marketing/build-and-test-recommenders) · [SFMC Tips #175 · Understanding the Basics of Personalization](https://medium.com/@marketingcloudtips/marketing-cloud-next-understanding-the-basics-of-personalization-8bc5141ab807)

---

### **Question 20**
*Foundations and Architecture · Khái niệm*

**Câu hỏi:**
*(Single choice)*
In Salesforce Personalization, which component filters and ranks the products that a customer sees?

**Các phương án:**
* **A.** Recommender
* **B.** Experience Template
* **C.** Personalization Point

**Đáp án đúng:** **A. Recommender**

**Giải thích:**
Option A is correct. A Recommender uses the Profile and Item Data Graphs to filter and rank items. Option B only turns the returned data into HTML. Option C receives the personalization request and holds the Decisions, but it does not rank products itself.

**Giải thích (Tiếng Việt):**
**Dịch đề bài:**
Trong Salesforce Personalization, thành phần nào **lọc và xếp hạng sản phẩm** mà khách hàng nhìn thấy?

**Vì sao chọn "Recommender":**
- Recommender đọc Profile Data Graph và Item Data Graph để **lọc rồi xếp thứ tự** sản phẩm.

**Vì sao loại các phương án khác:**
- "Experience Template": Chỉ biến dữ liệu trả về thành HTML, tức là lo phần nhìn.
- "Personalization Point": Là nơi nhận yêu cầu và chứa các Decision, không tự xếp hạng sản phẩm.

**Ví dụ dễ hiểu:** Point là quầy tiếp tân, Recommender là người chọn hàng, Template là người bày hàng.

**Ghi nhớ khi thi:** Xếp hạng sản phẩm → **Recommender**.

📚 **Tài liệu:** [SFMC Tips #175 · Understanding the Basics of Personalization](https://medium.com/@marketingcloudtips/marketing-cloud-next-understanding-the-basics-of-personalization-8bc5141ab807) · [Trailhead · Explore Salesforce Recommenders](https://trailhead.salesforce.com/content/learn/modules/salesforce-personalization-recommenders-with-agentforce-marketing/explore-salesforce-recommenders)

---

### **Question 21**
*Testing, Measurement and Limits · Kịch bản*

**Câu hỏi:**
*(Single choice)*
Cloud Kicks wants to know whether an affinity-based Recommender gets more clicks than its popular products list. Similar visitors should be split between the two options at the same time.
Which tool should the consultant use?

**Các phương án:**
* **A.** An Experiment on the Personalization Point
* **B.** Attribution Intelligence with a last-touch model
* **C.** Pipeline Intelligence

**Đáp án đúng:** **A. An Experiment on the Personalization Point**

**Giải thích:**
Option A is correct. An Experiment assigns visitors to cohorts and compares each variation with a control. Option B shows how recommendations contribute to a journey, but it does not create a controlled comparison. Option C reports request and decision volume.

**Giải thích (Tiếng Việt):**
**Dịch đề bài:**
Cloud Kicks muốn biết Recommender theo affinity có được **bấm nhiều hơn** danh sách sản phẩm phổ biến không. Khách tương tự nhau được **chia cho hai phương án cùng lúc**. Dùng công cụ nào?

**Vì sao chọn "Experiment trên Personalization Point":**
- Chia khách thành các **cohort** và so từng phương án với nhóm đối chứng.

**Vì sao loại các phương án khác:**
- "Attribution Intelligence với mô hình last-touch": Cho biết gợi ý đóng góp gì vào hành trình, không tạo so sánh có đối chứng.
- "Pipeline Intelligence": Báo cáo lượng request và decision.

**Ví dụ dễ hiểu:** Cho hai nhóm nếm hai công thức rồi so điểm.

**Ghi nhớ khi thi:** Phương án nào tốt hơn → **Experiment**.

📚 **Tài liệu:** [Help: Experimentation](https://help.salesforce.com/s/articleView?id=mktg.persnl_exp_web_experimentation.htm&language=en_US&type=5) · [SFMC Tips #393 · A/B Testing Popular Products and Customer Interests](https://medium.com/@marketingcloudtips/personalization-a-b-testing-popular-products-and-customer-interests-0daafb4e86b6)

---

### **Question 22**
*Recommenders · Kịch bản*

**Câu hỏi:**
*(Single choice)*
A new online store opens next week. It has very little customer behavior data and wants to show products in stock, sorted by a priority the merchandising team sets.
Which approach should the consultant recommend?

**Các phương án:**
* **A.** An Objective-Based Recommender that maximizes revenue
* **B.** An Experiment with two Objective-Based Recommenders
* **C.** A Rule-Based Recommender with an in-stock filter

**Đáp án đúng:** **C. A Rule-Based Recommender with an in-stock filter**

**Giải thích:**
Option C is correct. Rule-Based needs no training or engagement history, and it can follow the team's priority. Option A needs engagement data and would choose by predicted value instead of the team's order. Option B has the same data problem twice.

**Giải thích (Tiếng Việt):**
**Dịch đề bài:**
Cửa hàng online mới mở **tuần sau**, **rất ít dữ liệu hành vi**. Muốn hiện sản phẩm còn hàng, xếp theo **mức ưu tiên do đội bán hàng đặt**. Nên chọn cách nào?

**Vì sao chọn "Rule-Based Recommender kèm filter còn hàng":**
- **Không cần huấn luyện**, chạy được ngay và theo đúng thứ tự đội bán hàng muốn.

**Vì sao loại các phương án khác:**
- "Objective-Based tối đa doanh thu": Cần dữ liệu tương tác, và tự chọn theo dự đoán chứ không theo thứ tự của đội.
- "Experiment với hai Objective-Based": Vẫn thiếu dữ liệu, lại thiếu gấp đôi.

**Ví dụ dễ hiểu:** Nhân viên mới chưa biết khách thì cứ bán theo danh sách ưu tiên.

**Ghi nhớ khi thi:** Ít dữ liệu, cần chạy nhanh, có thứ tự sẵn → **Rule-Based**.

📚 **Tài liệu:** [Trailhead · Explore Salesforce Recommenders](https://trailhead.salesforce.com/content/learn/modules/salesforce-personalization-recommenders-with-agentforce-marketing/explore-salesforce-recommenders)

---

### **Question 23**
*Web Data, Signals and Affinity · Kịch bản*

**Câu hỏi:**
*(Single choice)*
A sitemap reads the product price with a CSS selector that contains `nth-child(3)`. After a small page redesign, price data stops arriving.
What should the consultant recommend?

**Các phương án:**
* **A.** Change the resolver's output type from Number to Text
* **B.** Read the price from a stable `data-*` attribute or element ID
* **C.** Send the price in the Identity event together with the email

**Đáp án đúng:** **B. Read the price from a stable `data-*` attribute or element ID**

**Giải thích:**
Option B is correct. A position-based selector breaks when elements move, while a stable attribute or ID survives design changes. Option A changes the format of the value but does not help the resolver find it. Option C is wrong because an Identity event describes the person, not a product.

**Giải thích (Tiếng Việt):**
**Dịch đề bài:**
Sitemap đọc giá sản phẩm bằng CSS selector có `nth-child(3)`. Sau khi trang **sửa giao diện nhẹ**, dữ liệu giá không về nữa. Nên khuyên gì?

**Thuật ngữ trong đề:**
- resolver = cách lấy một giá trị từ trang

**Vì sao chọn "Đọc giá từ thuộc tính `data-*` hoặc ID ổn định":**
- `nth-child` phụ thuộc **vị trí** của phần tử nên giao diện đổi là hỏng. Thuộc tính hoặc ID ổn định thì không.

**Vì sao loại các phương án khác:**
- "Đổi kiểu dữ liệu từ Number sang Text": Chỉ đổi định dạng, không giúp tìm ra giá.
- "Gửi giá trong Identity event": Identity event mô tả con người, không phải sản phẩm.

**Ví dụ dễ hiểu:** Tìm bạn theo tên chắc hơn là "người ngồi ghế thứ ba".

**Ghi nhớ khi thi:** Tránh `nth-child` → dùng **`data-*` hoặc ID**.

📚 **Tài liệu:** [SFMC Tips #356 · Configuring Resolvers in Sitemap Builder](https://medium.com/@marketingcloudtips/personalization-configuring-resolvers-in-sitemap-builder-35ff82e9fd00)

---

### **Question 24**
*Data Graphs, Identity and Setup · Kịch bản*

**Câu hỏi:**
*(Single choice)*
A developer sends the visitor's email from the website with the Web SDK. The events arrive in Data 360, but the web profile and the CRM contact with the same email are still separate.
What explains this?

**Các phương án:**
* **A.** The Recommender has not finished processing the visitor's email address
* **B.** The data must also be mapped, and Identity Resolution must run
* **C.** Profiles are unified only when the visitor makes a purchase on the website

**Đáp án đúng:** **B. The data must also be mapped, and Identity Resolution must run**

**Giải thích:**
Option B is correct. The Web SDK only delivers the data. Mapping to Contact Point Email and a matching Identity Resolution rule are what join the profiles. Option C invents a purchase condition. Option A is wrong because Recommenders select items and play no part in identity.

**Giải thích (Tiếng Việt):**
**Dịch đề bài:**
Developer gửi **email của khách từ website** bằng Web SDK. Dữ liệu đã vào Data 360, nhưng hồ sơ web và contact CRM có cùng email **vẫn tách rời**. Vì sao?

**Vì sao chọn "Dữ liệu còn phải được map, và Identity Resolution phải chạy":**
- Web SDK chỉ **chuyển dữ liệu**.
- Cần map vào Contact Point Email rồi để **Identity Resolution** gộp.

**Vì sao loại các phương án khác:**
- "Recommender chưa xử lý xong email": Recommender chọn sản phẩm, không liên quan đến định danh.
- "Chỉ gộp khi khách mua hàng": Không có điều kiện này.

**Ví dụ dễ hiểu:** Nộp hồ sơ vào văn phòng chưa có nghĩa là đã có người ghép hai hồ sơ làm một.

**Ghi nhớ khi thi:** Gửi định danh → **map → Identity Resolution** mới gộp.

📚 **Tài liệu:** [SFMC Tips #357 · Configuring Profile Attributes](https://medium.com/@marketingcloudtips/personalization-configuring-profile-attributes-in-sitemap-builder-a0d7d695d96f) · [SFMC Tips #372 · Unifying CRM and Web Profiles Using Customer ID](https://medium.com/@marketingcloudtips/personalization-unifying-crm-and-web-profiles-using-customer-id-a3cb5eaba3aa)

---

### **Question 25**
*Decisions, Experiences and Channels · Kịch bản*

**Câu hỏi:**
*(Single choice)*
A website shows one banner in three languages. The request contains a locale that is configured in the sitemap, and the customer's profile contains a different locale.
Which language does Salesforce Personalization use?

**Các phương án:**
* **A.** The locale in the customer's profile
* **B.** The default version, because the two locales conflict
* **C.** The locale in the request

**Đáp án đúng:** **C. The locale in the request**

**Giải thích:**
Option C is correct. The request locale is checked first, then the locale in the customer profile, and then the default value. Option A is used only when the request has no locale. Option B is the last choice and is not triggered by a conflict.

**Giải thích (Tiếng Việt):**
**Dịch đề bài:**
Website có một banner với **ba ngôn ngữ**. Request có **locale cấu hình trong sitemap**, còn hồ sơ khách ghi **locale khác**. Hệ thống dùng ngôn ngữ nào?

**Thuật ngữ trong đề:**
- locale = mã ngôn ngữ và vùng, ví dụ en_US

**Vì sao chọn "Locale trong request":**
- Thứ tự xét: **request → hồ sơ khách → mặc định**.

**Vì sao loại các phương án khác:**
- "Locale trong hồ sơ khách": Chỉ dùng khi request không có locale.
- "Bản mặc định, vì hai locale xung đột": Mặc định là lựa chọn cuối, không phải cách xử lý xung đột.

**Ví dụ dễ hiểu:** Khách đang nói tiếng Pháp thì trả lời tiếng Pháp, dù hồ sơ ghi tiếng Anh.

**Ghi nhớ khi thi:** Ngôn ngữ: **request > hồ sơ > mặc định**.

📚 **Tài liệu:** [Help: Using Localization for Personalization](https://help.salesforce.com/s/articleView?id=mktg.persnl_setup_localization_using.htm&language=en_US&type=5)

---

### **Question 26**
*Foundations and Architecture · Khái niệm*

**Câu hỏi:**
*(Single choice)*
A customer opens a page that has a product recommendation. Which sequence describes what happens?

**Các phương án:**
* **A.** The Recommender calls the page, the page chooses a Decision, and the Item Data Graph displays the products
* **B.** The Point receives the request, a Decision is chosen, the Recommender selects products, the template displays them
* **C.** The template chooses the products, the Recommender displays them, and the Personalization Point stores the result

**Đáp án đúng:** **B. The Point receives the request, a Decision is chosen, the Recommender selects products, the template displays them**

**Giải thích:**
Option B is correct. The request goes to the Point, which reads the customer's Profile Data Graph and evaluates its Decisions. The chosen Decision uses a Recommender to pick items from the Item Data Graph, and a template or JavaScript displays the response. Option C and Option A swap the roles of selection, data and display.

**Giải thích (Tiếng Việt):**
**Dịch đề bài:**
Khách mở một trang có khu gợi ý sản phẩm. **Trình tự nào đúng**?

**Vì sao chọn "Point nhận yêu cầu → chọn Decision → Recommender chọn sản phẩm → Template hiển thị":**
- Đây là đúng thứ tự: **hỏi → quyết định → chọn hàng → hiển thị**.
- Point đọc Profile Data Graph để biết khách là ai trước khi xét các Decision.

**Vì sao loại các phương án khác:**
- "Recommender gọi trang, trang chọn Decision, Item Data Graph hiển thị": Trang là bên gửi yêu cầu. Data Graph chỉ chứa dữ liệu.
- "Template chọn sản phẩm, Recommender hiển thị, Point lưu kết quả": Đảo vai trò của Template và Recommender.

**Ví dụ dễ hiểu:** Khách gọi món, quản lý chọn thực đơn phù hợp, bếp nấu, phục vụ bưng ra.

**Ghi nhớ khi thi:** **Point → Decision → Recommender → Template**.

📚 **Tài liệu:** [SFMC Tips #175 · Understanding the Basics of Personalization](https://medium.com/@marketingcloudtips/marketing-cloud-next-understanding-the-basics-of-personalization-8bc5141ab807) · [Help: How Salesforce Personalization Works](https://help.salesforce.com/s/articleView?id=mktg.persnl_basics_how_it_works.htm&language=en_US&type=5) · [Trailhead · Explore Salesforce Recommenders](https://trailhead.salesforce.com/content/learn/modules/salesforce-personalization-recommenders-with-agentforce-marketing/explore-salesforce-recommenders)

---

### **Question 27**
*Recommenders · Kịch bản*

**Câu hỏi:**
*(Single choice)*
A retailer adds 200 new products that no customer has viewed yet. It wants a machine learning Recommender to be able to suggest them as soon as possible.
What should the consultant advise?

**Các phương án:**
* **A.** Wait until every new product has been bought at least three times
* **B.** Leave the descriptions empty so the model treats all new products equally
* **C.** Provide complete, detailed descriptions of the new products

**Đáp án đúng:** **C. Provide complete, detailed descriptions of the new products**

**Giải thích:**
Option C is correct. When there is no behavior data, cold start strategies use the meaning of item descriptions, so fuller descriptions give better matches. Option A is wrong because new items can be recommended without purchases. Option B removes the information the model needs.

**Giải thích (Tiếng Việt):**
**Dịch đề bài:**
Nhà bán lẻ thêm **200 sản phẩm mới chưa ai xem**. Muốn Recommender dùng machine learning **gợi ý được chúng càng sớm càng tốt**. Nên khuyên gì?

**Thuật ngữ trong đề:**
- cold start = lúc chưa có dữ liệu hành vi

**Vì sao chọn "Viết mô tả đầy đủ, chi tiết cho sản phẩm mới":**
- Chưa có hành vi thì mô hình dựa vào **ý nghĩa của phần mô tả**.

**Vì sao loại các phương án khác:**
- "Đợi mỗi sản phẩm mới được mua ít nhất ba lần": Sản phẩm mới gợi ý được ngay. Con số 3 dễ gây nhầm với mức tối thiểu để huấn luyện.
- "Để trống mô tả cho công bằng": Lấy đi đúng thông tin mô hình cần.

**Ví dụ dễ hiểu:** Sách mới chưa ai đọc thì thủ thư giới thiệu dựa vào phần tóm tắt.

**Ghi nhớ khi thi:** Cold start → **mô tả sản phẩm càng đủ càng tốt**.

📚 **Tài liệu:** [Help: Cold Start Strategies for Recommendations](https://help.salesforce.com/s/articleView?id=mktg.persnl_recommender_dlpr_cold_start.htm&language=en_US&type=5)

---

### **Question 28**
*Testing, Measurement and Limits · Kịch bản*

**Câu hỏi:**
*(Single choice)*
A design for one Personalization Point needs 40 different Decisions, one for each store region.
What should the consultant advise?

**Các phương án:**
* **A.** Keep the design, because a Point has no limit on Decisions
* **B.** Keep the design, but give all 40 Decisions the same priority
* **C.** Redesign it, because one Point supports at most 25 Decisions

**Đáp án đúng:** **C. Redesign it, because one Point supports at most 25 Decisions**

**Giải thích:**
Option C is correct. Salesforce lists a limit of 25 Decisions per Point. The regions could be grouped, handled with merge fields, or split across Points. Option A ignores the documented limit. Option B is wrong because priority does not change the limit.

**Giải thích (Tiếng Việt):**
**Dịch đề bài:**
Thiết kế cho **một Point** cần **40 Decision**, mỗi vùng cửa hàng một cái. Nên khuyên gì?

**Vì sao chọn "Thiết kế lại, vì mỗi Point tối đa 25 Decision":**
- Có thể **gom vùng**, dùng **merge field**, hoặc **tách ra nhiều Point**.

**Vì sao loại các phương án khác:**
- "Giữ nguyên, vì Point không giới hạn số Decision": Sai với giới hạn Salesforce công bố.
- "Giữ nguyên, cho 40 Decision cùng ưu tiên": Ưu tiên không làm tăng giới hạn.

**Ví dụ dễ hiểu:** Xe 25 chỗ không chở được 40 người, dù ai cũng có vé hạng nhất.

**Ghi nhớ khi thi:** **25 Decision mỗi Point**.

📚 **Tài liệu:** [Help: Limits for Salesforce Personalization](https://help.salesforce.com/s/articleView?id=mktg.persnl_basics_limits.htm&language=en_US&type=5)

---

### **Question 29**
*Foundations and Architecture · Kịch bản*

**Câu hỏi:**
*(Single choice)*
A company wants to use Salesforce Personalization only in email and Agentforce. Its expected volume fits within 1 million credits, and it has no plan for high-volume web or mobile use.
Which license fits this need best?

**Các phương án:**
* **A.** Personalization License
* **B.** Personalization Card
* **C.** A Data 360 license on its own

**Đáp án đúng:** **B. Personalization Card**

**Giải thích:**
Option B is correct. The Personalization Card is meant for email, Agentforce, Sales, Service and Loyalty, and includes 1 million credits. Option A is the full version for high-volume web and mobile apps with 50 million credits, more than this company needs. Option C is required as the base, but it does not provide this entitlement by itself.

**Giải thích (Tiếng Việt):**
**Dịch đề bài:**
Một công ty chỉ dùng Salesforce Personalization cho **email và Agentforce**, lượng dùng nằm trong **1 triệu credit**, không có kế hoạch cho web hay app lưu lượng lớn. Loại license nào hợp nhất?

**Vì sao chọn "Personalization Card":**
- Dành cho **email, Agentforce, Sales, Service, Loyalty**, kèm 1 triệu credit.

**Vì sao loại các phương án khác:**
- "Personalization License": Bản đầy đủ cho web và app lưu lượng lớn, kèm 50 triệu credit. Thừa so với nhu cầu.
- "Chỉ license Data 360": Data 360 là nền bắt buộc phải có, nhưng riêng nó chưa đủ quyền dùng ở đây.

**Ví dụ dễ hiểu:** Đi làm gần nhà thì mua vé tháng xe buýt, không cần thuê cả chiếc xe.

**Ghi nhớ khi thi:** Email, Agentforce, lượng nhỏ → **Card**; web, app lưu lượng lớn → **License**.

📚 **Tài liệu:** [Help: Standard Editions and Licenses](https://help.salesforce.com/s/articleView?id=mktg.persnl_basics_standard_editions_and_licenses.htm&language=en_US&type=5)

---

### **Question 30**
*Recommenders · Kịch bản*

**Câu hỏi:**
*(Single choice)*
NTO wants a Rule-Based Recommender that lists its best-selling products first. Units sold per product are calculated in a Calculated Insight.
What should the consultant do?

**Các phương án:**
* **A.** Add the insight to the Item Data Graph and sort by units sold in descending order
* **B.** Add the insight to the Experience Template and sort by product name
* **C.** Create a targeting rule that shows the Decision only to customers with purchases

**Đáp án đúng:** **A. Add the insight to the Item Data Graph and sort by units sold in descending order**

**Giải thích:**
Option A is correct. The Recommender sorts items with fields and insights in the Item Data Graph, so the insight must be there first. Option B is wrong because a template formats results and does not rank the catalog. Option C limits who sees the content, not the order of the products.

**Giải thích (Tiếng Việt):**
**Dịch đề bài:**
NTO muốn Rule-Based Recommender xếp **hàng bán chạy lên đầu**. Số lượng bán theo sản phẩm đã có trong một **Calculated Insight**. Nên làm gì?

**Thuật ngữ trong đề:**
- Calculated Insight = chỉ số tính sẵn trong Data 360

**Vì sao chọn "Thêm insight vào Item Data Graph và sắp theo số lượng bán giảm dần":**
- Recommender chỉ sắp được theo thứ **có trong Item Data Graph**.

**Vì sao loại các phương án khác:**
- "Thêm insight vào Experience Template và sắp theo tên": Template chỉ trình bày kết quả.
- "Tạo targeting rule chỉ cho khách đã mua": Chỉ giới hạn ai được xem, không đổi thứ tự.

**Ví dụ dễ hiểu:** Muốn xếp hạng thì bảng điểm phải nằm trong hồ sơ từng sản phẩm.

**Ghi nhớ khi thi:** Top Sellers = **Insight → Item Data Graph → sắp giảm dần**.

📚 **Tài liệu:** [Partner Workshop · Recommenders](https://partnerworkshops.salesforce.com/workshops/salesforce-personalization/recommenders.html) · [Trailhead · Build and Test Recommenders](https://trailhead.salesforce.com/content/learn/modules/salesforce-personalization-recommenders-with-agentforce-marketing/build-and-test-recommenders)

---

### **Question 31**
*Data Graphs, Identity and Setup · Khái niệm*

**Câu hỏi:**
*(Single choice)*
Which statement correctly compares a Profile Data Graph with an Item Data Graph?

**Các phương án:**
* **A.** The Profile Data Graph describes customers; the Item Data Graph describes what can be recommended
* **B.** Both hold the same data, but the Item Data Graph is used only for reports
* **C.** The Profile Data Graph holds product prices; the Item Data Graph holds customer emails

**Đáp án đúng:** **A. The Profile Data Graph describes customers; the Item Data Graph describes what can be recommended**

**Giải thích:**
Option A is correct. The Profile Data Graph answers "recommend to whom", and the Item Data Graph answers "recommend what". A Recommender needs both. Option C reverses the two. Option B is wrong because the Item Data Graph is the source of the recommended items.

**Giải thích (Tiếng Việt):**
**Dịch đề bài:**
So sánh nào giữa **Profile Data Graph** và **Item Data Graph** là đúng?

**Vì sao chọn "Profile mô tả khách hàng; Item mô tả sản phẩm hoặc nội dung có thể gợi ý":**
- Profile trả lời **"gợi ý cho ai"**.
- Item trả lời **"gợi ý cái gì"**. Recommender cần cả hai.

**Vì sao loại các phương án khác:**
- "Hai graph chứa cùng dữ liệu, Item chỉ dùng cho báo cáo": Item Data Graph là nguồn sản phẩm để gợi ý.
- "Profile chứa giá sản phẩm; Item chứa email khách": Ngược hoàn toàn.

**Ví dụ dễ hiểu:** Người bán giỏi cần biết hai thứ: khách là ai và trong kho có gì.

**Ghi nhớ khi thi:** Profile = **ai**; Item = **cái gì**.

📚 **Tài liệu:** [Help: Using Data Graphs With Personalization](https://help.salesforce.com/s/articleView?id=mktg.persnl_setup_data_graphs_using.htm&language=en_US&type=5) · [SFMC Tips #175 · Understanding the Basics of Personalization](https://medium.com/@marketingcloudtips/marketing-cloud-next-understanding-the-basics-of-personalization-8bc5141ab807)

---

### **Question 32**
*Testing, Measurement and Limits · Kịch bản*

**Câu hỏi:**
*(Single choice)*
An operations manager wants to monitor the number of personalization requests, decisions and unique customers for each period.
Which tool should the consultant recommend?

**Các phương án:**
* **A.** The Recommender simulator
* **B.** Pipeline Intelligence
* **C.** Attribution Intelligence

**Đáp án đúng:** **B. Pipeline Intelligence**

**Giải thích:**
Option B is correct. Pipeline Intelligence is used for operational monitoring of volume. Option C connects content with business results such as revenue. Option A previews results for one sample customer and gives no totals.

**Giải thích (Tiếng Việt):**
**Dịch đề bài:**
Quản lý vận hành muốn theo dõi **số request, số decision và số khách** theo từng giai đoạn. Nên dùng công cụ nào?

**Vì sao chọn "Pipeline Intelligence":**
- Dùng để **theo dõi vận hành**, xem hệ thống chạy bao nhiêu.

**Vì sao loại các phương án khác:**
- "Trình mô phỏng Recommender": Chỉ xem trước cho một khách mẫu, không có số tổng.
- "Attribution Intelligence": Nối nội dung với kết quả kinh doanh như doanh thu.

**Ví dụ dễ hiểu:** Đồng hồ nước cho biết dùng bao nhiêu nước, không cho biết nấu ăn có ngon không.

**Ghi nhớ khi thi:** Lượng dùng → **Pipeline**; doanh thu → **Attribution**.

📚 **Tài liệu:** [Help: Types of Salesforce Personalization Analytics](https://help.salesforce.com/s/articleView?id=mktg.persnl_analytics_types.htm&language=en_US&type=5)

---

### **Question 33**
*Data Graphs, Identity and Setup · Kịch bản*

**Câu hỏi:**
*(Single choice)*
An admin is creating a Profile Data Graph. Unified Individual is not in the list of DMOs that can be chosen as the root.
What is the most likely cause?

**Các phương án:**
* **A.** The Web SDK has not been installed on the website
* **B.** Identity Resolution has not been run
* **C.** No Item Data Graph exists in the data space

**Đáp án đúng:** **B. Identity Resolution has not been run**

**Giải thích:**
Option B is correct. Unified Individual exists only after an Identity Resolution ruleset has run. Option C is wrong because the two graphs are created independently. Option A is wrong because unified profiles can come from CRM data alone, without a website.

**Giải thích (Tiếng Việt):**
**Dịch đề bài:**
Admin đang tạo Profile Data Graph nhưng **không thấy Unified Individual** trong danh sách DMO gốc. Nguyên nhân dễ xảy ra nhất là gì?

**Vì sao chọn "Chưa chạy Identity Resolution":**
- Unified Individual chỉ có **sau khi ruleset Identity Resolution chạy**.

**Vì sao loại các phương án khác:**
- "Chưa cài Web SDK": Dữ liệu CRM cũng đủ để tạo hồ sơ hợp nhất, không cần website.
- "Chưa có Item Data Graph": Hai loại graph tạo độc lập với nhau.

**Ví dụ dễ hiểu:** Chưa gộp danh sách thì chưa thể có danh sách gộp để chọn.

**Ghi nhớ khi thi:** Thiếu Unified Individual → **chạy Identity Resolution**.

📚 **Tài liệu:** [SFMC Tips #96 · How to Configure Data Graphs](https://medium.com/@marketingcloudtips/marketing-cloud-on-core-personalization-1af8d9aa9026)

---

### **Question 34**
*Data Graphs, Identity and Setup · Kịch bản*

**Câu hỏi:**
*(Single choice)*
NTO shows recommendations on its website. The product name appears, but the price is always missing. The price field has been added to the Content Schema, and the Goods Product DMO contains prices.
What should the consultant check next?

**Các phương án:**
* **A.** Whether the price field is included in the Item Data Graph
* **B.** Whether the customer has a price affinity score
* **C.** Whether the Decision has the highest priority on the Point

**Đáp án đúng:** **A. Whether the price field is included in the Item Data Graph**

**Giải thích:**
Option A is correct. For a Recommendations schema, the returned fields must be in both the Content Schema and the Item Data Graph. Option B is wrong because affinity is a customer interest score and does not supply product fields. Option C is wrong because the product name already appears, so the Decision is being used.

**Giải thích (Tiếng Việt):**
**Dịch đề bài:**
NTO hiển thị gợi ý trên web: **có tên sản phẩm nhưng luôn thiếu giá**. Field giá đã có trong Content Schema và DMO Goods Product có dữ liệu giá. Nên kiểm tra gì tiếp?

**Vì sao chọn "Field giá đã có trong Item Data Graph chưa":**
- Field trả về phải có ở **cả hai nơi**: Content Schema và Item Data Graph.

**Vì sao loại các phương án khác:**
- "Khách có affinity về giá chưa": Affinity là điểm quan tâm của khách, không cung cấp field sản phẩm.
- "Decision có ưu tiên cao nhất không": Tên sản phẩm đã hiện, nghĩa là Decision đang chạy.

**Ví dụ dễ hiểu:** Thực đơn có in cột giá, nhưng kho không gửi giá lên thì cột đó vẫn trống.

**Ghi nhớ khi thi:** Field gợi ý phải có trong **Schema và Item Data Graph**.

📚 **Tài liệu:** [SFMC Tips #383 · Display API Recommendations on the Home Page](https://medium.com/@marketingcloudtips/personalization-display-api-recommendations-on-the-home-page-2cab00551011) · [SFMC Tips #377 · Import Product Data and Create an Item Data Graph](https://medium.com/@marketingcloudtips/personalization-import-product-data-and-create-an-item-data-graph-2121d4dfa9b2)

---

### **Question 35**
*Data Graphs, Identity and Setup · Kịch bản*

**Câu hỏi:**
*(Single choice)*
Universal Containers has CRM contacts and anonymous web visitors in Data 360. After a visitor enters a customer ID, the website sends that ID as a Party Identification event. The CRM contacts also have the customer ID mapped to Party Identification.
How should the consultant join the web and CRM profiles?

**Các phương án:**
* **A.** Create an Identity Resolution match rule on Party Identification
* **B.** Add both profiles to the same Item Data Graph and refresh the graph
* **C.** Create a targeting rule on the Personalization Point that compares the two customer IDs

**Đáp án đúng:** **A. Create an Identity Resolution match rule on Party Identification**

**Giải thích:**
Option A is correct. The customer ID is the bridge between the two sources, and a Party Identification match rule joins them when number, type and name match. Option C decides which content is shown and does not merge profiles. Option B is wrong because an Item Data Graph holds products, not identities.

**Giải thích (Tiếng Việt):**
**Dịch đề bài:**
Universal Containers có contact từ CRM và khách ẩn danh từ web. Khi khách nhập **customer ID**, web gửi ID đó dưới dạng Party Identification. CRM cũng đã map customer ID vào Party Identification. Làm sao **gộp hồ sơ web và CRM**?

**Thuật ngữ trong đề:**
- Party Identification = DMO chứa các mã định danh của một người

**Vì sao chọn "Tạo match rule của Identity Resolution trên Party Identification":**
- Customer ID là **cầu nối** giữa hai nguồn.
- Loại (type) và tên (name) của mã phải **giống nhau ở cả hai nguồn** thì mới khớp.

**Vì sao loại các phương án khác:**
- "Đưa hai hồ sơ vào cùng một Item Data Graph": Item Data Graph chứa sản phẩm.
- "Tạo targeting rule trên Point để so hai customer ID": Targeting rule chọn nội dung, không gộp hồ sơ.

**Ví dụ dễ hiểu:** Hai quyển sổ ghi cùng số căn cước thì biết là một người.

**Ghi nhớ khi thi:** Gộp web và CRM bằng mã khách → **match rule Party Identification**.

📚 **Tài liệu:** [SFMC Tips #372 · Unifying CRM and Web Profiles Using Customer ID](https://medium.com/@marketingcloudtips/personalization-unifying-crm-and-web-profiles-using-customer-id-a3cb5eaba3aa)

---

### **Question 36**
*Recommenders · Kịch bản*

**Câu hỏi:**
*(Single choice)*
On a product detail page, NTO wants to show only products from the same category as the product being viewed.
Which filter type should the consultant use?

**Các phương án:**
* **A.** Static filter
* **B.** Decision Context filter
* **C.** Profile Data Graph filter

**Đáp án đúng:** **B. Decision Context filter**

**Giải thích:**
Option B is correct. A Decision Context filter compares candidates with the current context, here the viewed product. Option A compares with a fixed value, so it would show the same category on every page. Option C compares with the customer's profile, such as past purchases, and not with the current page.

**Giải thích (Tiếng Việt):**
**Dịch đề bài:**
Ở trang chi tiết, NTO chỉ muốn hiện sản phẩm **cùng danh mục với sản phẩm đang xem**. Dùng loại filter nào?

**Vì sao chọn "Decision Context filter":**
- So với **bối cảnh hiện tại**, ở đây là sản phẩm đang xem.

**Vì sao loại các phương án khác:**
- "Static filter": So với giá trị cố định, nên trang nào cũng ra cùng một danh mục.
- "Profile Data Graph filter": So với hồ sơ khách, ví dụ hàng đã mua.

**Ví dụ dễ hiểu:** "Lấy cho tôi món giống cái đang cầm trên tay."

**Ghi nhớ khi thi:** Theo sản phẩm đang xem → **Decision Context**.

📚 **Tài liệu:** [Trailhead · Explore Salesforce Recommenders](https://trailhead.salesforce.com/content/learn/modules/salesforce-personalization-recommenders-with-agentforce-marketing/explore-salesforce-recommenders) · [SFMC Tips #175 · Understanding the Basics of Personalization](https://medium.com/@marketingcloudtips/marketing-cloud-next-understanding-the-basics-of-personalization-8bc5141ab807)

---

### **Question 37**
*Foundations and Architecture · Khái niệm*

**Câu hỏi:**
*(Single choice)*
What is the difference between a Content Schema and an Experience Template?

**Các phương án:**
* **A.** The Content Schema defines the page layout; the Experience Template defines which customers qualify
* **B.** The Content Schema is used only for email; the Experience Template is used only for Agentforce
* **C.** The Content Schema defines the returned fields; the Experience Template defines their display

**Đáp án đúng:** **C. The Content Schema defines the returned fields; the Experience Template defines their display**

**Giải thích:**
Option C is correct. A Content Schema, formerly called Response Template, sets the inputs of a Decision and the structure of the returned data. It does not depend on a channel. An Experience Template turns that data into a visible design. Option A is wrong because layout belongs to the template and eligibility belongs to Targeting Rules. Option B invents channel limits.

**Giải thích (Tiếng Việt):**
**Dịch đề bài:**
**Content Schema** khác **Experience Template** ở điểm nào?

**Vì sao chọn "Schema quy định các field trả về; Template quy định cách hiển thị":**
- Content Schema (tên cũ: Response Template) là **khuôn dữ liệu**, dùng lại được cho nhiều kênh.
- Experience Template là **khuôn giao diện**.

**Vì sao loại các phương án khác:**
- "Schema quy định bố cục trang; Template quy định khách nào đủ điều kiện": Bố cục là việc của Template. Khách nào đủ điều kiện là việc của Targeting Rule.
- "Schema chỉ cho email; Template chỉ cho Agentforce": Không có giới hạn kênh như vậy.

**Ví dụ dễ hiểu:** Schema là danh sách nguyên liệu, Template là cách bày món ra đĩa.

**Ghi nhớ khi thi:** Schema = **dữ liệu gì**; Template = **trông thế nào**.

📚 **Tài liệu:** [Help: Content Schemas](https://help.salesforce.com/s/articleView?id=mktg.persnl_content_schema_using.htm&language=en_US&type=5) · [SFMC Tips #381 · Switch Hero Banners Using Affinity](https://medium.com/@marketingcloudtips/personalization-switch-hero-banners-using-affinity-6aec8cf0fca4)

---

### **Question 38**
*Recommenders · Kịch bản*

**Câu hỏi:**
*(Single choice)*
A customer who usually buys running shoes tells an Agentforce agent, "I need a gift for my mother, who loves gardening." The company wants recommendations to follow this request instead of the customer's history.
Which capability fits best?

**Các phương án:**
* **A.** A Profile Data Graph filter on the customer's top category
* **B.** A Rule-Based Recommender sorted by recently viewed products
* **C.** Conversational intent-based recommendations

**Đáp án đúng:** **C. Conversational intent-based recommendations**

**Giải thích:**
Option C is correct. The agent extracts intent from what the customer says, and current intent takes priority over past behavior. Option B and Option A both rely on the customer's own history, so they would lead back to running shoes.

**Giải thích (Tiếng Việt):**
**Dịch đề bài:**
Khách hay mua giày chạy nói với agent: "Tôi cần **quà cho mẹ, mẹ thích làm vườn**." Công ty muốn gợi ý theo **yêu cầu này, không theo lịch sử**. Tính năng nào hợp nhất?

**Vì sao chọn "Gợi ý theo ý định trong hội thoại":**
- Agentforce lấy ý định từ lời khách nói, và **ý định hiện tại được ưu tiên hơn lịch sử**.

**Vì sao loại các phương án khác:**
- "Profile filter theo danh mục khách thích nhất": Cũng là sở thích của người mua, không phải của mẹ.
- "Rule-Based sắp theo sản phẩm vừa xem": Dựa vào lịch sử, lại ra giày chạy.

**Ví dụ dễ hiểu:** Người bán giỏi nghe bạn mua quà cho ai, không chỉ nhìn đồ bạn đang mang.

**Ghi nhớ khi thi:** Mua quà, ý định trong chat → **conversational intent**.

📚 **Tài liệu:** [Help: Conversational Intent-Based Recommenders](https://help.salesforce.com/s/articleView?id=mktg.persnl_recommender_dlpr_conversational.htm&language=en_US&type=5)

---

### **Question 39**
*Recommenders · Kịch bản*

**Câu hỏi:**
*(Single choice)*
A page must always show four products. With a strict category filter, the main Recommender sometimes finds only two.
What should the consultant configure?

**Các phương án:**
* **A.** A longer lookback period on the affinity
* **B.** A fallback Recommender
* **C.** A second Decision with a lower priority

**Đáp án đúng:** **B. A fallback Recommender**

**Giải thích:**
Option B is correct. A fallback Recommender fills the remaining places when the main one returns too few items. Option C is wrong because a lower-priority Decision is for customers who do not match the first Decision, so it does not fill gaps in one result. Option A changes scores, not the number of products in the category.

**Giải thích (Tiếng Việt):**
**Dịch đề bài:**
Trang phải **luôn hiện đủ bốn sản phẩm**, nhưng filter danh mục chặt nên Recommender chính có lúc chỉ tìm được **hai**. Nên cấu hình gì?

**Vì sao chọn "Fallback Recommender":**
- **Lấp phần còn thiếu** khi Recommender chính trả về quá ít.

**Vì sao loại các phương án khác:**
- "Kéo dài lookback của affinity": Chỉ đổi điểm số, không tăng số sản phẩm.
- "Decision thứ hai ưu tiên thấp hơn": Dành cho khách không khớp Decision đầu, không lấp chỗ trống trong cùng một kết quả. Đây là bẫy hay gặp.

**Ví dụ dễ hiểu:** Thiếu hai cầu thủ thì gọi dự bị vào cho đủ đội.

**Ghi nhớ khi thi:** Thiếu sản phẩm → **fallback Recommender**; khách chưa có dữ liệu → **fallback Decision**.

📚 **Tài liệu:** [SFMC Tips #382 · Configure API Recommendations Based on Affinity](https://medium.com/@marketingcloudtips/personalization-configure-api-recommendations-based-on-affinity-e4d28b2c96f5) · [SFMC Tips #384 · Configure WPM Recommendations Based on Affinity](https://medium.com/@marketingcloudtips/personalization-configure-wpm-recommendations-based-on-affinity-4d4e82a0d8d2) · [SFMC Tips #175 · Understanding the Basics of Personalization](https://medium.com/@marketingcloudtips/marketing-cloud-next-understanding-the-basics-of-personalization-8bc5141ab807)

---

### **Question 40**
*Foundations and Architecture · Khái niệm*

**Câu hỏi:**
*(Single choice)*
What is a Personalization Point?

**Các phương án:**
* **A.** A fixed position on a web page that is defined with a CSS selector
* **B.** The unit that receives personalization requests and holds the Decisions
* **C.** A score that shows how interested a customer is in each product category

**Đáp án đúng:** **B. The unit that receives personalization requests and holds the Decisions**

**Giải thích:**
Option B is correct. A channel calls the Point, and the Point evaluates its Decisions against the customer's profile. Option A is wrong because the position on the page is set separately, for example in Web Personalization Manager. Option C describes an affinity score.

**Giải thích (Tiếng Việt):**
**Dịch đề bài:**
**Personalization Point** là gì?

**Vì sao chọn "Đơn vị nhận yêu cầu cá nhân hóa và chứa các Decision":**
- Kênh nào cần nội dung thì **gọi vào Point**. Point xét các Decision rồi trả kết quả.

**Vì sao loại các phương án khác:**
- "Một vị trí cố định trên trang, xác định bằng CSS selector": Vị trí trên trang được đặt riêng, ví dụ trong WPM. Chữ "Point" dễ làm bạn chọn nhầm.
- "Điểm số cho biết khách quan tâm một danh mục đến đâu": Đó là **affinity score**.

**Ví dụ dễ hiểu:** Point giống số tổng đài: nhiều nơi cùng gọi vào, không phải là chỗ đặt điện thoại.

**Ghi nhớ khi thi:** Point = **nơi nhận yêu cầu**, không phải vị trí hiển thị.

📚 **Tài liệu:** [Help: Personalization Points in Salesforce Personalization](https://help.salesforce.com/s/articleView?id=mktg.persnl_personalization_point.htm&language=en_US&type=5) · [SFMC Tips #175 · Understanding the Basics of Personalization](https://medium.com/@marketingcloudtips/marketing-cloud-next-understanding-the-basics-of-personalization-8bc5141ab807)

---

### **Question 41**
*Decisions, Experiences and Channels · Kịch bản*

**Câu hỏi:**
*(Single choice)*
A company wants its marketers to change content in the mobile app without a new code release for every campaign.
How should the work be divided?

**Các phương án:**
* **A.** Marketers write new native code for each campaign; developers approve it
* **B.** Developers build components once; marketers create and publish experiences
* **C.** Developers publish each campaign with WPM on the company website

**Đáp án đúng:** **B. Developers build components once; marketers create and publish experiences**

**Giải thích:**
Option B is correct. In mobile personalization, developers prepare reusable components and content zones, and marketers publish without code. Option A creates the dependency on code that the company wants to avoid. Option C is wrong because WPM manages website experiences, not the native app interface.

**Giải thích (Tiếng Việt):**
**Dịch đề bài:**
Công ty muốn marketer **đổi nội dung trong app di động** mà **không phải phát hành code mới** cho mỗi campaign. Nên chia việc thế nào?

**Vì sao chọn "Developer dựng component và content zone một lần; marketer tạo và xuất bản trải nghiệm":**
- Sau lần dựng đầu, marketer **không cần code**.

**Vì sao loại các phương án khác:**
- "Marketer viết code native cho mỗi campaign": Đúng cái công ty muốn tránh.
- "Developer xuất bản campaign bằng WPM trên website": WPM lo trang web, không phải giao diện app.

**Ví dụ dễ hiểu:** Thợ đóng khung tranh một lần, sau đó ai cũng thay được tranh.

**Ghi nhớ khi thi:** Mobile: **dev dựng một lần, marketer xuất bản nhiều lần**.

📚 **Tài liệu:** [Help: Mobile Personalization Experiences](https://help.salesforce.com/s/articleView?id=mktg.persnl_experience_mobile_personalization.htm&language=en_US&type=5)

---

### **Question 42**
*Decisions, Experiences and Channels · Kịch bản*

**Câu hỏi:**
*(Single choice)*
A banner appears correctly in the WPM preview, but visitors do not see it on the live website.
What should the consultant check first?

**Các phương án:**
* **A.** Whether the experience state is set to Enabled and saved
* **B.** Whether the customer is included in an attribution model
* **C.** Whether the Item Data Graph has been refreshed since the preview

**Đáp án đúng:** **A. Whether the experience state is set to Enabled and saved**

**Giải thích:**
Option A is correct. A disabled experience can be previewed but is not published to visitors. Option C is unlikely because the preview already shows the right content. Option B is used for measurement and has no effect on display.

**Giải thích (Tiếng Việt):**
**Dịch đề bài:**
Banner hiện đúng trong **Preview của WPM** nhưng khách **không thấy trên trang thật**. Kiểm tra gì trước tiên?

**Vì sao chọn "Trải nghiệm đã đặt Enabled và lưu chưa":**
- **Disabled** vẫn xem trước được nhưng **chưa xuất bản**.

**Vì sao loại các phương án khác:**
- "Khách có attribution model chưa": Chỉ dùng để đo lường.
- "Item Data Graph đã làm mới chưa": Preview đã ra đúng nội dung nên ít khả năng do dữ liệu.

**Ví dụ dễ hiểu:** Bài đã soạn xong, xem thử đẹp, nhưng chưa bấm đăng.

**Ghi nhớ khi thi:** Preview có, live không → **Enabled chưa?**

📚 **Tài liệu:** [SFMC Tips #381 · Switch Hero Banners Using Affinity](https://medium.com/@marketingcloudtips/personalization-switch-hero-banners-using-affinity-6aec8cf0fca4) · [Partner Workshop · Web Personalization Experiences](https://partnerworkshops.salesforce.com/workshops/salesforce-personalization/personalization-experiences.html)

---

### **Question 43**
*Recommenders · Kịch bản*

**Câu hỏi:**
*(Single choice)*
Customers complain that Cloud Kicks keeps recommending shoes they already bought.
What should the consultant add to the Recommender?

**Các phương án:**
* **A.** An exclude filter based on purchases in the Profile Data Graph
* **B.** An include filter with a fixed price range for all the products
* **C.** A fallback Recommender that returns the current top sellers

**Đáp án đúng:** **A. An exclude filter based on purchases in the Profile Data Graph**

**Giải thích:**
Option A is correct. A Profile Data Graph filter compares each item with that customer's own history, so purchased products can be excluded. Option B does not know what the customer bought. Option C only fills empty places, and its top sellers could also be products the customer already owns.

**Giải thích (Tiếng Việt):**
**Dịch đề bài:**
Khách phàn nàn Cloud Kicks **cứ gợi ý giày họ đã mua**. Nên thêm gì vào Recommender?

**Vì sao chọn "Filter loại trừ dùng dữ liệu mua hàng trong Profile Data Graph":**
- Filter này so từng sản phẩm với **lịch sử của chính khách đó**.

**Vì sao loại các phương án khác:**
- "Filter bao gồm theo một mức giá cố định": Không biết khách đã mua gì.
- "Fallback Recommender trả về hàng bán chạy": Chỉ lấp chỗ trống, vẫn có thể ra món đã mua.

**Ví dụ dễ hiểu:** Người bán nhớ bạn đã mua đôi này rồi nên không mời lại.

**Ghi nhớ khi thi:** Loại hàng đã mua → **Exclude + Profile Data Graph filter**.

📚 **Tài liệu:** [Trailhead · Explore Salesforce Recommenders](https://trailhead.salesforce.com/content/learn/modules/salesforce-personalization-recommenders-with-agentforce-marketing/explore-salesforce-recommenders) · [SFMC Tips #175 · Understanding the Basics of Personalization](https://medium.com/@marketingcloudtips/marketing-cloud-next-understanding-the-basics-of-personalization-8bc5141ab807)

---

### **Question 44**
*Decisions, Experiences and Channels · Kịch bản*

**Câu hỏi:**
*(Single choice)*
A company wants personalized offers on its in-store kiosks. The kiosks run a custom application that WPM cannot manage.
What should the consultant recommend, and what must the team remember?

**Các phương án:**
* **A.** Call the Decisioning API, and record impressions and clicks in the custom application
* **B.** Call the Decisioning API; impressions and clicks are always recorded automatically
* **C.** Use an Email Repeater and embed the email in the kiosk application

**Đáp án đúng:** **A. Call the Decisioning API, and record impressions and clicks in the custom application**

**Giải thích:**
Option A is correct. The Decisioning API serves channels without WPM and gives full control over the display. The trade-off is that the team must track impressions and clicks itself. Option B is true for the standard web templates, not for a custom display. Option C is not a valid way to serve a real-time kiosk.

**Giải thích (Tiếng Việt):**
**Dịch đề bài:**
Công ty muốn hiện ưu đãi cá nhân hóa trên **kiosk tại cửa hàng**, chạy **app riêng** mà WPM không quản lý được. Nên khuyên gì, và phải nhớ điều gì?

**Thuật ngữ trong đề:**
- impression = lượt nội dung được hiển thị

**Vì sao chọn "Gọi Decisioning API, và tự ghi impression, click trong app":**
- API dành cho kênh **không có WPM**, toàn quyền hiển thị.
- Đổi lại, đội phải **tự theo dõi** lượt hiện và lượt bấm.

**Vì sao loại các phương án khác:**
- "Gọi Decisioning API, impression và click luôn tự ghi": Chỉ đúng với template web tiêu chuẩn.
- "Dùng Repeater của email rồi nhúng vào kiosk": Không phải cách phục vụ kiosk thời gian thực.

**Ví dụ dễ hiểu:** Tự nấu ăn ở nhà thì được nêm theo ý mình, nhưng phải tự rửa bát.

**Ghi nhớ khi thi:** Kênh riêng → **Decisioning API + tự ghi tương tác**.

📚 **Tài liệu:** [SFMC Tips #175 · Understanding the Basics of Personalization](https://medium.com/@marketingcloudtips/marketing-cloud-next-understanding-the-basics-of-personalization-8bc5141ab807) · [SFMC Tips #383 · Display API Recommendations on the Home Page](https://medium.com/@marketingcloudtips/personalization-display-api-recommendations-on-the-home-page-2cab00551011)

---

### **Question 45**
*Web Data, Signals and Affinity · Kịch bản*

**Câu hỏi:**
*(Single choice)*
Cloud Kicks wants a category affinity in which a purchase shows much stronger interest than a product view. A return should reduce the interest.
How should the consultant configure the Calculated Affinity?

**Các phương án:**
* **A.** Give all three signals the same weight and sort the products by price
* **B.** Create a separate Profile Data Graph for each of the three signals
* **C.** High positive weight for purchase, low positive for view, negative for return

**Đáp án đúng:** **C. High positive weight for purchase, low positive for view, negative for return**

**Giải thích:**
Option C is correct. An affinity adds or subtracts points per signal and groups them by a dimension such as category. Option A would treat a view, a purchase and a return the same way. Option B is unnecessary because one affinity can combine several signals from one graph.

**Giải thích (Tiếng Việt):**
**Dịch đề bài:**
Cloud Kicks muốn tính affinity theo danh mục: **mua hàng** phải thể hiện quan tâm mạnh hơn nhiều so với **xem sản phẩm**, còn **trả hàng** thì làm giảm. Cấu hình thế nào?

**Vì sao chọn "Mua: trọng số dương cao; xem: dương thấp; trả hàng: âm":**
- Affinity **cộng hoặc trừ điểm** theo từng signal rồi gộp theo danh mục.

**Vì sao loại các phương án khác:**
- "Ba signal cùng trọng số và sắp sản phẩm theo giá": Như vậy trả hàng cũng được cộng như mua.
- "Tạo ba Profile Data Graph cho ba signal": Một affinity gộp được nhiều signal trong cùng một graph.

**Ví dụ dễ hiểu:** Thích món nào thì gọi lại (cộng nhiều), nhìn thực đơn (cộng ít), trả món (trừ điểm).

**Ghi nhớ khi thi:** Affinity = **hành vi × trọng số**, có thể âm.

📚 **Tài liệu:** [SFMC Tips #380 · Configuring Real-Time Calculated Affinity](https://medium.com/@marketingcloudtips/personalization-configuring-real-time-calculated-affinity-c832440d9fe6)

---

### **Question 46**
*Data Graphs, Identity and Setup · Kịch bản*

**Câu hỏi:**
*(Single choice)*
A consultant tests identity on a new device. The Real-Time Data Graph shows the CRM ID and the new device ID in one profile. A query on the unified link DMO does not show the new device yet.
What is the best explanation?

**Các phương án:**
* **A.** The new device ID was rejected because it belongs to an anonymous visitor
* **B.** The DMO is updated only by the next standard Identity Resolution run
* **C.** Real-time Identity Resolution failed, so the ruleset must be deleted and created again

**Đáp án đúng:** **B. The DMO is updated only by the next standard Identity Resolution run**

**Giải thích:**
Option B is correct. Real-time and standard Identity Resolution run side by side. The real-time result appears in the real-time graph first, and the DMO is updated by the next standard run. Option C is wrong because the graph already shows a successful match. Option A is wrong because the device ID is in the unified profile.

**Giải thích (Tiếng Việt):**
**Dịch đề bài:**
Consultant thử định danh trên thiết bị mới. **Real-Time Data Graph đã có** CRM ID và device ID mới trong một hồ sơ, nhưng truy vấn DMO liên kết **chưa thấy** thiết bị mới. Giải thích nào đúng nhất?

**Vì sao chọn "DMO chỉ được cập nhật ở lần chạy Identity Resolution tiêu chuẩn kế tiếp":**
- Hai loại Identity Resolution **chạy song song**. Kết quả thời gian thực hiện ở graph trước.

**Vì sao loại các phương án khác:**
- "Device ID bị từ chối vì là khách ẩn danh": ID đó đã nằm trong hồ sơ gộp.
- "Identity Resolution thời gian thực bị lỗi, phải tạo lại ruleset": Graph đã khớp, tức là đang chạy đúng.

**Ví dụ dễ hiểu:** Bảng điện tử báo ngay, còn sổ cái đến cuối ngày mới ghi.

**Ghi nhớ khi thi:** Real-time thấy ở **graph trước**, DMO **đợi lần chạy chuẩn**.

📚 **Tài liệu:** [SFMC Tips #376 · How to Verify Real-Time Identity Resolution](https://medium.com/@marketingcloudtips/personalization-how-to-verify-real-time-identity-resolution-724b359ca3a5)

---

### **Question 47**
*Recommenders · Kịch bản*

**Câu hỏi:**
*(Single choice)*
A Recommender has a static filter with the dynamic variable `{!Top_Category}`. On the live page, products from every category appear.
What is the most likely cause?

**Các phương án:**
* **A.** The Item Data Graph contains only one category of products
* **B.** The request does not pass the variable, so the filter is skipped
* **C.** The Decision is still in Draft state and has not been set to Live

**Đáp án đúng:** **B. The request does not pass the variable, so the filter is skipped**

**Giải thích:**
Option B is correct. When a dynamic variable is missing or misnamed in the request, the filter is skipped and all categories can appear. Option A would produce one category, not all. Option C is wrong because a Draft Decision would not deliver these recommendations to the live page.

**Giải thích (Tiếng Việt):**
**Dịch đề bài:**
Recommender có static filter dùng biến động `{!Top_Category}`. Trên trang thật lại hiện sản phẩm của **mọi danh mục**. Nguyên nhân dễ xảy ra nhất?

**Vì sao chọn "Request không truyền biến, nên filter bị bỏ qua":**
- Biến **thiếu hoặc sai tên** thì filter không chạy, và mọi danh mục đều lọt qua.

**Vì sao loại các phương án khác:**
- "Item Data Graph chỉ có một danh mục": Nếu vậy chỉ ra một danh mục, ngược với hiện tượng.
- "Decision còn ở trạng thái Draft": Draft thì sẽ không trả gợi ý này ra trang thật.

**Ví dụ dễ hiểu:** Dặn "chỉ lấy loại ___" mà bỏ trống thì người ta mang ra tất cả.

**Ghi nhớ khi thi:** Ra mọi danh mục → **biến động chưa được truyền**.

📚 **Tài liệu:** [SFMC Tips #175 · Understanding the Basics of Personalization](https://medium.com/@marketingcloudtips/marketing-cloud-next-understanding-the-basics-of-personalization-8bc5141ab807) · [SFMC Tips #383 · Display API Recommendations on the Home Page](https://medium.com/@marketingcloudtips/personalization-display-api-recommendations-on-the-home-page-2cab00551011)

---

### **Question 48**
*Recommenders · Khái niệm*

**Câu hỏi:**
*(Single choice)*
What is the main difference between a Rule-Based and an Objective-Based Recommender?

**Các phương án:**
* **A.** Rule-Based follows criteria set by the business; Objective-Based learns toward a goal
* **B.** Rule-Based always shows the same items to everyone; Objective-Based cannot use filters
* **C.** Rule-Based works only in email; Objective-Based works only on the web

**Đáp án đúng:** **A. Rule-Based follows criteria set by the business; Objective-Based learns toward a goal**

**Giải thích:**
Option A is correct. Rule-Based sorts by rules or insights such as Top Sellers, while Objective-Based learns from engagement. Option C is wrong because neither type is bound to one channel. Option B is wrong because profile filters can change Rule-Based results for each customer, and both types support filters.

**Giải thích (Tiếng Việt):**
**Dịch đề bài:**
Khác biệt chính giữa **Rule-Based** và **Objective-Based Recommender** là gì?

**Vì sao chọn "Rule-Based theo tiêu chí doanh nghiệp đặt; Objective-Based học để đạt mục tiêu":**
- Rule-Based xếp theo **quy tắc hoặc insight** (ví dụ Top Sellers).
- Objective-Based **học từ hành vi** của khách.

**Vì sao loại các phương án khác:**
- "Rule-Based luôn hiện giống nhau cho mọi người, Objective-Based không dùng filter được": Rule-Based vẫn khác nhau theo khách nếu có **profile filter**; cả hai loại đều có filter.
- "Rule-Based chỉ cho email, Objective-Based chỉ cho web": Không loại nào bị bó vào một kênh.

**Ví dụ dễ hiểu:** Rule-Based là bán theo danh sách sếp đưa; Objective-Based là người bán tự học gu của khách.

**Ghi nhớ khi thi:** Quy tắc → **Rule-Based**; học theo mục tiêu → **Objective-Based**.

📚 **Tài liệu:** [Trailhead · Explore Salesforce Recommenders](https://trailhead.salesforce.com/content/learn/modules/salesforce-personalization-recommenders-with-agentforce-marketing/explore-salesforce-recommenders) · [SFMC Tips #175 · Understanding the Basics of Personalization](https://medium.com/@marketingcloudtips/marketing-cloud-next-understanding-the-basics-of-personalization-8bc5141ab807)

---

### **Question 49**
*Decisions, Experiences and Channels · Kịch bản*

**Câu hỏi:**
*(Single choice)*
Cloud Kicks has a Decision for customers with a category affinity. New visitors have no affinity and see an empty area.
What should the consultant add?

**Các phương án:**
* **A.** A fallback Recommender inside the existing affinity Decision
* **B.** An Always Decision at the lowest priority that shows popular products
* **C.** An Always rule on the affinity Decision, placed at the highest priority

**Đáp án đúng:** **B. An Always Decision at the lowest priority that shows popular products**

**Giải thích:**
Option B is correct. New visitors do not match the first Decision, so another Decision must catch them. Placing it last keeps the affinity Decision first for known interests. Option A is not reached because these visitors never enter that Decision. Option C would send every visitor to the affinity content, even without a score.

**Giải thích (Tiếng Việt):**
**Dịch đề bài:**
Cloud Kicks có Decision cho khách **đã có affinity**. **Khách mới chưa có affinity** nên thấy khu vực **trống**. Nên thêm gì?

**Vì sao chọn "Một Decision điều kiện Always, ưu tiên thấp nhất, hiện sản phẩm phổ biến":**
- Khách mới **không khớp Decision đầu** nên cần một Decision khác đón họ. Đặt cuối để không giành chỗ của Decision affinity.

**Vì sao loại các phương án khác:**
- "Fallback Recommender trong Decision affinity": Khách mới không vào được Decision đó nên không dùng tới.
- "Đặt Always cho Decision affinity và để ưu tiên cao nhất": Ai cũng vào đó, kể cả người chưa có điểm.

**Ví dụ dễ hiểu:** Quầy VIP ở trước, cuối dãy vẫn phải có quầy cho mọi người.

**Ghi nhớ khi thi:** Khách chưa có dữ liệu → **Decision Always đặt cuối**.

📚 **Tài liệu:** [SFMC Tips #384 · Configure WPM Recommendations Based on Affinity](https://medium.com/@marketingcloudtips/personalization-configure-wpm-recommendations-based-on-affinity-4d4e82a0d8d2) · [SFMC Tips #175 · Understanding the Basics of Personalization](https://medium.com/@marketingcloudtips/marketing-cloud-next-understanding-the-basics-of-personalization-8bc5141ab807)

---

### **Question 50**
*Decisions, Experiences and Channels · Kịch bản*

**Câu hỏi:**
*(Single choice)*
Every night, NTO must prepare a personalized offer for each member of a large segment. The results are then sent to Marketing Cloud Engagement.
Which feature should the consultant use?

**Các phương án:**
* **A.** A WPM experience that is shown on exit intent
* **B.** Batch Personalization, with a DMO activation to Marketing Cloud Engagement
* **C.** A real-time request from each customer's browser to a Personalization Point

**Đáp án đúng:** **B. Batch Personalization, with a DMO activation to Marketing Cloud Engagement**

**Giải thích:**
Option B is correct. Batch Personalization creates decisions for a whole segment and stores them in an output DMO. The consultant then creates a DMO activation to send them to the destination. Option A and Option C work only while a customer is on the website, so they cannot prepare results for the full segment overnight.

**Giải thích (Tiếng Việt):**
**Dịch đề bài:**
Mỗi đêm NTO phải chuẩn bị ưu đãi riêng cho **từng người trong một segment lớn**, rồi gửi kết quả sang **Marketing Cloud Engagement**. Dùng tính năng nào?

**Thuật ngữ trong đề:**
- activation = đẩy dữ liệu từ Data 360 sang hệ thống khác

**Vì sao chọn "Batch Personalization, kèm DMO activation sang Marketing Cloud Engagement":**
- Tạo quyết định **cho cả segment**, lưu vào **output DMO**.
- Phải tự tạo DMO activation để gửi đi.

**Vì sao loại các phương án khác:**
- "Trải nghiệm WPM hiện khi khách định rời trang": Chỉ chạy lúc khách đang ở trên web.
- "Request thời gian thực từ trình duyệt từng khách": Khách không mở web ban đêm thì không có kết quả.

**Ví dụ dễ hiểu:** Nấu sẵn suất ăn cho cả đoàn, thay vì đợi từng người gọi món.

**Ghi nhớ khi thi:** Cả segment, theo lịch → **Batch Personalization + DMO activation**.

📚 **Tài liệu:** [Help: Create a Batch Personalization](https://help.salesforce.com/s/articleView?id=mktg.persnl_batch_create_batch_persnl.htm&language=en_US&type=5)

---

### **Question 51**
*Decisions, Experiences and Channels · Khái niệm*

**Câu hỏi:**
*(Single choice)*
A Decision uses the Always rule and contains a merge field for the customer's favorite category. What do different customers see?

**Các phương án:**
* **A.** Only customers who have a favorite category in the profile qualify
* **B.** Every customer qualifies, and all of them see the same content
* **C.** Every customer qualifies, but each one can see a different value

**Đáp án đúng:** **C. Every customer qualifies, but each one can see a different value**

**Giải thích:**
Option C is correct. Always controls eligibility only. The merge field still reads each customer's own profile. Option B confuses eligibility with content. Option A is wrong because Always has no condition, so customers without a value also qualify and need default text.

**Giải thích (Tiếng Việt):**
**Dịch đề bài:**
Một Decision dùng điều kiện **Always** và có merge field **danh mục yêu thích**. Các khách khác nhau sẽ thấy gì?

**Vì sao chọn "Ai cũng đủ điều kiện, nhưng mỗi người có thể thấy giá trị khác nhau":**
- Always chỉ quyết định **ai được vào**. Merge field vẫn đọc **hồ sơ của từng người**.

**Vì sao loại các phương án khác:**
- "Chỉ khách có danh mục yêu thích mới đủ điều kiện": Always không có điều kiện. Khách chưa có giá trị thì cần default text.
- "Mọi khách thấy nội dung giống hệt nhau": Nhầm điều kiện vào với nội dung.

**Ví dụ dễ hiểu:** Ai cũng nhận được thiệp, nhưng tên trên thiệp mỗi người một khác.

**Ghi nhớ khi thi:** Always = **ai cũng vào**, không phải **ai cũng thấy giống nhau**.

📚 **Tài liệu:** [SFMC Tips #175 · Understanding the Basics of Personalization](https://medium.com/@marketingcloudtips/marketing-cloud-next-understanding-the-basics-of-personalization-8bc5141ab807)

---

### **Question 52**
*Decisions, Experiences and Channels · Kịch bản*

**Câu hỏi:**
*(Single choice)*
In Marketing Cloud Next, a marketer uses the same dynamic content conditions in three blocks of an email. When a condition changes, all three blocks must stay in sync.
How should the marketer reuse the Personalization Point?

**Các phương án:**
* **A.** Link the Point in all three blocks
* **B.** Create a separate Point for each block and give all three the same name
* **C.** Copy the Point into each block

**Đáp án đúng:** **A. Link the Point in all three blocks**

**Giải thích:**
Option A is correct. Linked blocks share the conditions, so one change applies to all of them. The content of each block remains separate. Option C creates independent versions that no longer sync. Option B is wrong because a shared name does not connect Points and only causes confusion.

**Giải thích (Tiếng Việt):**
**Dịch đề bài:**
Trong MCN, marketer dùng **cùng bộ điều kiện dynamic content cho ba khối** trong một email. Khi sửa điều kiện, **cả ba phải đổi theo**. Nên dùng lại Point thế nào?

**Vì sao chọn "Link Point ở cả ba khối":**
- Các khối link **dùng chung điều kiện**, sửa một lần là đổi hết. Nội dung từng khối vẫn riêng.

**Vì sao loại các phương án khác:**
- "Tạo ba Point riêng nhưng đặt cùng tên": Trùng tên không nối các Point với nhau, chỉ gây rối.
- "Copy Point vào từng khối": Tạo bản độc lập, không đồng bộ nữa.

**Ví dụ dễ hiểu:** Chia sẻ link tài liệu thì ai cũng thấy bản mới; gửi file copy thì không.

**Ghi nhớ khi thi:** Cần đồng bộ → **Link**; cần tách riêng → **Copy**.

📚 **Tài liệu:** [SFMC Tips #174 · How to Set Up Dynamic Content (Email & Landing Pages)](https://medium.com/@marketingcloudtips/marketing-cloud-next-how-to-set-up-dynamic-content-3c8ba2c53036)

---

### **Question 53**
*Testing, Measurement and Limits · Kịch bản*

**Câu hỏi:**
*(Single choice)*
In an Experiment, option A shows ten popular products with the old design. Option B shows five affinity-based products with a new design. Option B gets more clicks, and the manager says that affinity caused the improvement.
What should the consultant point out?

**Các phương án:**
* **A.** Several things changed at once, so the result cannot be credited to affinity alone
* **B.** The Experiment is invalid, because both options must use the same Recommender
* **C.** The result is certain, because an Experiment always proves the cause of each change

**Đáp án đúng:** **A. Several things changed at once, so the result cannot be credited to affinity alone**

**Giải thích:**
Option A is correct. The options also differ in the number of products and the design, and either could explain the clicks. A clearer test changes one factor at a time. Option C is wrong because an Experiment compares whole options, not each difference inside them. Option B is wrong because comparing Recommenders is a normal use of an Experiment.

**Giải thích (Tiếng Việt):**
**Dịch đề bài:**
Trong Experiment, A hiện **10 sản phẩm phổ biến, thiết kế cũ**; B hiện **5 sản phẩm theo affinity, thiết kế mới**. B được bấm nhiều hơn, quản lý kết luận là **nhờ affinity**. Consultant nên chỉ ra điều gì?

**Vì sao chọn "Nhiều thứ thay đổi cùng lúc, nên không thể quy hết cho affinity":**
- Hai bên còn khác **số sản phẩm** và **thiết kế**.
- Muốn rõ thì mỗi lần chỉ đổi **một yếu tố**.

**Vì sao loại các phương án khác:**
- "Experiment không hợp lệ, vì hai bên phải dùng cùng Recommender": So hai Recommender là cách dùng bình thường.
- "Kết quả chắc chắn, vì Experiment luôn chứng minh nguyên nhân của từng thay đổi": Experiment so cả phương án, không tách từng khác biệt bên trong.

**Ví dụ dễ hiểu:** Vừa đổi giày vừa đổi đường chạy, chạy nhanh hơn thì chưa biết nhờ cái nào.

**Ghi nhớ khi thi:** A/B test → **mỗi lần đổi một thứ**.

📚 **Tài liệu:** [SFMC Tips #393 · A/B Testing Popular Products and Customer Interests](https://medium.com/@marketingcloudtips/personalization-a-b-testing-popular-products-and-customer-interests-0daafb4e86b6) · [Help: Experimentation](https://help.salesforce.com/s/articleView?id=mktg.persnl_exp_web_experimentation.htm&language=en_US&type=5)

---

### **Question 54**
*Data Graphs, Identity and Setup · Khái niệm*

**Câu hỏi:**
*(Single choice)*
During initial setup, an org plans to use Salesforce Personalization in two data spaces. What must the admin do with the Foundational Data?

**Các phương án:**
* **A.** Deploy it once to the default data space, which covers all others
* **B.** Skip it, because the Foundational Data is needed only for Agentforce
* **C.** Deploy it to each data space that will be used

**Đáp án đúng:** **C. Deploy it to each data space that will be used**

**Giải thích:**
Option C is correct. The foundational setup creates the DMOs and Calculated Insights that Personalization needs, such as Personalization Point, Decision and Log, and it is deployed per data space. Option A would leave the second data space without them. Option B is wrong because these objects support all channels.

**Giải thích (Tiếng Việt):**
**Dịch đề bài:**
Khi thiết lập ban đầu, org định dùng Salesforce Personalization ở **hai data space**. Admin phải làm gì với **Foundational Data**?

**Thuật ngữ trong đề:**
- data space = vùng tách dữ liệu trong Data 360

**Vì sao chọn "Deploy vào từng data space sẽ dùng":**
- Bước này tạo các **DMO và Calculated Insight nền** (Point, Decision, Log…), và phải làm **riêng cho từng data space**.

**Vì sao loại các phương án khác:**
- "Deploy một lần vào data space mặc định": Data space thứ hai sẽ thiếu các đối tượng nền.
- "Bỏ qua vì chỉ cần cho Agentforce": Mọi kênh đều cần.

**Ví dụ dễ hiểu:** Mở hai chi nhánh thì chi nhánh nào cũng phải lắp điện nước.

**Ghi nhớ khi thi:** Foundational Data → **từng data space**.

📚 **Tài liệu:** [SFMC Tips #176 · First Steps in Personalization Setup](https://medium.com/@marketingcloudtips/marketing-cloud-next-initial-setup-for-personalization-be47931cef01)

---

### **Question 55**
*Decisions, Experiences and Channels · Kịch bản*

**Câu hỏi:**
*(Single choice)*
A marketer adds a Repeater to a Marketing Cloud Next email. The required Recommender has finished processing, but it cannot be selected. The org has Advanced Edition and Personalization credits.
What is the most likely cause?

**Các phương án:**
* **A.** The email has no landing page linked to it in the same campaign
* **B.** The Recommender can be used only outside a Repeater component
* **C.** The Recommender and the email use different Profile Data Graphs

**Đáp án đúng:** **C. The Recommender and the email use different Profile Data Graphs**

**Giải thích:**
Option C is correct. In email, a Recommender must share the email's Data Graph to be available. Option A is not a requirement. Option B is the opposite of the rule, because in email a Recommender works inside a Repeater.

**Giải thích (Tiếng Việt):**
**Dịch đề bài:**
Marketer thêm **Repeater** vào email MCN. Recommender đã xử lý xong nhưng **không chọn được**. Org có bản Advanced và credit Personalization. Nguyên nhân dễ xảy ra nhất?

**Thuật ngữ trong đề:**
- Repeater = khối lặp qua một danh sách

**Vì sao chọn "Recommender và email dùng hai Profile Data Graph khác nhau":**
- Trong email, hai bên **phải dùng chung Data Graph**.

**Vì sao loại các phương án khác:**
- "Email chưa nối với landing page": Không phải yêu cầu.
- "Recommender chỉ dùng được ngoài Repeater": Ngược lại, trong email Recommender chạy **bên trong** Repeater.

**Ví dụ dễ hiểu:** Hai người nói chuyện được khi dùng chung một ngôn ngữ.

**Ghi nhớ khi thi:** Email + Recommender → **cùng Data Graph, đặt trong Repeater**.

📚 **Tài liệu:** [SFMC Tips #177 · Repeater Component and Recommender](https://medium.com/@marketingcloudtips/marketing-cloud-next-repeater-component-and-recommender-fb41b9c72ad0) · [SFMC Tips #387 · Using Real-Time Data Graph in Emails](https://medium.com/@marketingcloudtips/personalization-using-real-time-data-graph-in-emails-89155331874e)

---

### **Question 56**
*Foundations and Architecture · Khái niệm*

**Câu hỏi:**
*(Single choice)*
What best describes Salesforce Personalization?

**Các phương án:**
* **A.** A real-time decisioning app on Data 360 that serves several channels
* **B.** An email-only feature of Marketing Cloud Next that inserts merge fields into messages at send time
* **C.** The new name of Marketing Cloud Personalization (Interaction Studio), with the same profiles and campaigns

**Đáp án đúng:** **A. A real-time decisioning app on Data 360 that serves several channels**

**Giải thích:**
Option A is correct. Salesforce Personalization runs on Data 360, uses its Data Graphs, and serves decisions to web, mobile app, email, Agentforce and the API. Option B describes only a small part of content personalization in Marketing Cloud Next. Option C is a common mix-up: the legacy product has its own architecture and is not the same product renamed.

**Giải thích (Tiếng Việt):**
**Dịch đề bài:**
Câu nào mô tả đúng nhất về **Salesforce Personalization**?

**Thuật ngữ trong đề:**
- decisioning = ra quyết định hiển thị nội dung nào cho ai

**Vì sao chọn "Một app ra quyết định thời gian thực trên Data 360, phục vụ nhiều kênh":**
- Sản phẩm này đọc dữ liệu từ **Data Graph trong Data 360**.
- Kết quả dùng được cho web, app, email, Agentforce và API.

**Vì sao loại các phương án khác:**
- "Tính năng chỉ dành cho email, chèn merge field lúc gửi": Đây chỉ là một phần nhỏ của việc cá nhân hóa nội dung trong MCN. Từ khóa sai: **"email-only"**.
- "Tên mới của Marketing Cloud Personalization (Interaction Studio)": Hai sản phẩm có kiến trúc khác nhau, không phải đổi tên.

**Ví dụ dễ hiểu:** Như một người tư vấn đứng sau mọi quầy: khách ghé quầy nào thì quầy đó hỏi người này nên đưa gì.

**Ghi nhớ khi thi:** Salesforce Personalization = **chạy trên Data 360, đa kênh, thời gian thực**.

📚 **Tài liệu:** [Help: About Salesforce Personalization](https://help.salesforce.com/s/articleView?id=mktg.persnl_basics.htm&language=en_US&type=5) · [Help: How Salesforce Personalization Works](https://help.salesforce.com/s/articleView?id=mktg.persnl_basics_how_it_works.htm&language=en_US&type=5) · [SFMC Tips #175 · Understanding the Basics of Personalization](https://medium.com/@marketingcloudtips/marketing-cloud-next-understanding-the-basics-of-personalization-8bc5141ab807)

---

### **Question 57**
*Web Data, Signals and Affinity · Khái niệm*

**Câu hỏi:**
*(Single choice)*
Which statement about an Engagement Signal is correct?

**Các phương án:**
* **A.** It defines which ingested behavior Personalization uses
* **B.** It is a message sent to the customer after an engagement
* **C.** It is the JavaScript call that sends a click from the website to Data 360

**Đáp án đúng:** **A. It defines which ingested behavior Personalization uses**

**Giải thích:**
Option A is correct. A signal can be used for training, affinity and measurement. It is defined on top of engagement data that already exists in Data 360, and it identifies the user, time, item and event. Option C describes a web event. Option B confuses the signal with an outgoing message.

**Giải thích (Tiếng Việt):**
**Dịch đề bài:**
Câu nào đúng về **Engagement Signal**?

**Vì sao chọn "Xác định hành vi nào trong dữ liệu đã thu sẽ được Personalization dùng":**
- Signal được định nghĩa **trên dữ liệu đã có** trong Data 360.
- Nó cần bốn thứ: **người dùng, thời điểm, sản phẩm, event**.

**Vì sao loại các phương án khác:**
- "Tin nhắn gửi cho khách sau khi tương tác": Signal không phải là tin nhắn.
- "Lệnh JavaScript gửi cú bấm từ website": Đó là web event.

**Ví dụ dễ hiểu:** Camera quay mọi thứ (event), còn signal là đoạn phim bạn chọn ra để phân tích.

**Ghi nhớ khi thi:** Event = **web gửi gì**; Signal = **Personalization dùng gì**.

📚 **Tài liệu:** [SFMC Tips #379 · Setting Up Engagement Signals](https://medium.com/@marketingcloudtips/personalization-setting-up-engagement-signals-62963c4508c3) · [Partner Workshop · Recommenders](https://partnerworkshops.salesforce.com/workshops/salesforce-personalization/recommenders.html)

---

### **Question 58**
*Web Data, Signals and Affinity · Khái niệm*

**Câu hỏi:**
*(Single choice)*
In Salesforce Personalization, what is the purpose of a sitemap?

**Các phương án:**
* **A.** To store the HTML of each personalized banner
* **B.** To help search engines find and index every page of the website
* **C.** To tell the Web SDK how to recognize pages, products and actions

**Đáp án đúng:** **C. To tell the Web SDK how to recognize pages, products and actions**

**Giải thích:**
Option C is correct. A sitemap is a set of rules that maps the website to data the Web SDK can send. Option B describes an SEO sitemap, which has the same name but another purpose. Option A is the job of an Experience Template.

**Giải thích (Tiếng Việt):**
**Dịch đề bài:**
Trong Salesforce Personalization, **sitemap** dùng để làm gì?

**Vì sao chọn "Cho Web SDK biết cách nhận ra trang, sản phẩm và hành động":**
- Sitemap là **bộ quy tắc đọc website**: đây là trang gì, sản phẩm nào, khách vừa làm gì.

**Vì sao loại các phương án khác:**
- "Lưu HTML của từng banner": Đó là việc của Experience Template.
- "Giúp công cụ tìm kiếm index website": Đó là sitemap của SEO, chỉ trùng tên.

**Ví dụ dễ hiểu:** Như bản chú thích giúp người mới đọc được sơ đồ cửa hàng.

**Ghi nhớ khi thi:** Sitemap ở đây = **quy tắc đọc trang**, không phải SEO.

📚 **Tài liệu:** [SFMC Tips #354 · Getting Started with Sitemap Builder](https://medium.com/@marketingcloudtips/personalization-getting-started-with-sitemap-builder-14de4ce41e43) · [Developer Guide · Get Started with Site Mapping](https://developer.salesforce.com/docs/marketing/personalization/guide/sitemapping-getting-started.html)

---

### **Question 59**
*Decisions, Experiences and Channels · Kịch bản*

**Câu hỏi:**
*(Single choice)*
A marketer opens Web Personalization Manager (WPM) to create an experience. An existing Personalization Point does not appear in the list. The Web SDK works, and the marketer has the right permissions.
What should the consultant check?

**Các phương án:**
* **A.** Whether the Point is connected to a Marketing Cloud Next email
* **B.** Whether the Point has at least one completed Experiment
* **C.** Whether the Point uses a real-time graph in the same data space

**Đáp án đúng:** **C. Whether the Point uses a real-time graph in the same data space**

**Giải thích:**
Option C is correct. WPM lists only Points that use a real-time graph in the matching data space. Option B is wrong because an Experiment is optional. Option A is wrong because web experiences do not depend on an email.

**Giải thích (Tiếng Việt):**
**Dịch đề bài:**
Marketer mở **WPM** để tạo trải nghiệm nhưng **không thấy Point đã có** trong danh sách. Web SDK chạy tốt và đủ quyền. Nên kiểm tra gì?

**Vì sao chọn "Point có dùng Profile Data Graph thời gian thực, cùng data space không":**
- WPM **chỉ liệt kê** Point có real-time graph trong cùng data space.

**Vì sao loại các phương án khác:**
- "Point đã nối với email MCN chưa": Trải nghiệm web không phụ thuộc email.
- "Point đã có Experiment hoàn tất chưa": Experiment không bắt buộc.

**Ví dụ dễ hiểu:** Danh bạ chỉ hiện số cùng tổng đài đang trực tuyến.

**Ghi nhớ khi thi:** WPM không thấy Point → **real-time graph + đúng data space**.

📚 **Tài liệu:** [Partner Workshop · Web Personalization Experiences](https://partnerworkshops.salesforce.com/workshops/salesforce-personalization/personalization-experiences.html)

---

### **Question 60**
*Foundations and Architecture · Kịch bản*

**Câu hỏi:**
*(Single choice)*
Cloud Kicks shows recommended shoes on its home page. The brand team wants larger images and a new button color. The products and their order must stay the same.
What should the consultant change?

**Các phương án:**
* **A.** The Item Data Graph
* **B.** The Recommender's sort criteria
* **C.** The Experience Template

**Đáp án đúng:** **C. The Experience Template**

**Giải thích:**
Option C is correct. The template controls the HTML and design, so it can change without touching product selection. Option B would change the order of the products, which the brand team wants to keep. Option A holds product data and does not control button color or image size on the page.

**Giải thích (Tiếng Việt):**
**Dịch đề bài:**
Cloud Kicks hiển thị giày gợi ý ở trang chủ. Đội thương hiệu muốn **ảnh to hơn và đổi màu nút**, nhưng **sản phẩm và thứ tự phải giữ nguyên**. Cần sửa gì?

**Vì sao chọn "Experience Template":**
- Template quyết định HTML và thiết kế, nên sửa được mà **không đụng vào cách chọn sản phẩm**.

**Vì sao loại các phương án khác:**
- "Item Data Graph": Nơi chứa dữ liệu sản phẩm, không quyết định màu nút hay cỡ ảnh.
- "Tiêu chí sắp xếp của Recommender": Sửa chỗ này sẽ đổi thứ tự sản phẩm, trái yêu cầu.

**Ví dụ dễ hiểu:** Muốn đổi khung tranh thì thay khung, không cần vẽ lại tranh.

**Ghi nhớ khi thi:** Chỉ đổi giao diện → **Experience Template**.

📚 **Tài liệu:** [SFMC Tips #381 · Switch Hero Banners Using Affinity](https://medium.com/@marketingcloudtips/personalization-switch-hero-banners-using-affinity-6aec8cf0fca4) · [SFMC Tips #175 · Understanding the Basics of Personalization](https://medium.com/@marketingcloudtips/marketing-cloud-next-understanding-the-basics-of-personalization-8bc5141ab807)
