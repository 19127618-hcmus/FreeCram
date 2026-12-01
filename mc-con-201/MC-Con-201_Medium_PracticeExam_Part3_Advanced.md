# Marketing Cloud Next Consultant - Practice Exam (Part 3: Advanced)

**Nguồn câu hỏi:** Nobuyuki Watanabe (`@marketingcloudtips`) - Medium (`https://medium.com/@marketingcloudtips/marketing-cloud-next-consultant-practice-exam-part-3-advanced-c26421686e2a`)

**Ghi chú:** Đây là bộ đề luyện tập độ khó "Advanced" (60 câu, độ khó tối đa trong chuỗi 3 phần) do tác giả tự biên soạn, không phải câu hỏi thi thật. Câu hỏi và các phương án được giữ gần với bản gốc (là các phát biểu kỹ thuật/tình huống ngắn), nhưng **phần giải thích được viết lại hoàn toàn bằng lời văn riêng** thay vì trích dẫn nguyên văn bài viết gốc.

---

## Platform Setup and Governance


### **Question 1**
**Câu hỏi:**
A global company is planning to implement Marketing Cloud Next.
During the initial discovery session, the following information is shared:
*   Contact and Lead records exist in the CRM, and some records represent the same person.
*   Ecommerce purchase data is stored in an external system.
*   Different marketing teams manage campaigns in each region.
*   Customers can have multiple email addresses.
*   Email subscription consent is also managed in the existing system.
*   The company plans to use SMS in addition to email in the future.
The company wants to first ingest all data into Data 360 and then determine the detailed configuration.
What should the consultant **prioritize clarifying during discovery before beginning the implementation design**?

**Các phương án:**
* **A.** Ingest all data sources and review the Unified Individual results before determining the requirements.
* **B.** Clarify how customers should be identified and unified, how consent should be managed, and how data and operations should be separated by region.
* **C.** Deploy the Email Channel Data Kit first and conduct discovery only for requirements that cannot be addressed with the standard configuration.
* **D.** Create common campaigns and a Marketing Workspace for all regions first, and then determine whether Business Units are necessary.

**Đáp án đúng:** **B. Clarify how customers should be identified and unified, how consent should be managed, and how data and operations should be separated by region.**

**Giải thích:**
Before configuring anything, discovery must clarify issues that can deeply affect the architecture: how customers should be identified and unified (given duplicate Contact/Lead records and multiple emails), how consent should be managed (currently sitting in the legacy system), and how data and operations should be separated by region. Ingesting everything into Data 360 first and figuring out the detailed configuration afterward tends to force rework of Identity Resolution, the data model, and the Business Unit design later on.

**Giải thích (Tiếng Việt):**
Trước khi cấu hình bất cứ thứ gì, discovery cần làm rõ các vấn đề có thể ảnh hưởng sâu đến kiến trúc: cách xác định/hợp nhất khách hàng (do có Contact/Lead trùng và nhiều email), cách quản lý consent (đang nằm ở hệ thống cũ), và cách tách biệt dữ liệu/vận hành theo vùng. Nạp hết dữ liệu vào Data 360 rồi mới tính cấu hình chi tiết dễ dẫn đến phải làm lại identity resolution, mô hình dữ liệu và thiết kế Business Unit sau này.

---

### **Question 2**
**Câu hỏi:**
A company uses Marketing Cloud Next Advanced Edition and has the following three Business Units:
*   Business Unit A: Japan
*   Business Unit B: United States
*   Business Unit C: Legacy Brand
The company is discontinuing the legacy brand and plans to deactivate Business Unit C.
The administrator confirms the following:
*   Campaigns associated with Business Unit C still have active flows.
*   Business Unit C uses Marketing Performance Intelligence.
*   Business Units A and B will remain active.
*   After deactivating Business Unit C, the company wants to reassign its Data Space to Business Unit A.
What should the consultant explain?

**Các phương án:**
* **A.** Business Unit C can be deactivated by deactivating only the active flows, and its Data Space can then be reused by Business Unit A.
* **B.** Business Unit C can be deactivated by uninstalling only Marketing Performance Intelligence, and its associated flows are automatically deactivated.
* **C.** The active flows must be deactivated and Marketing Performance Intelligence must be uninstalled before deactivating Business Unit C, and its Data Space cannot be reused by another Business Unit.
* **D.** Because Business Unit C is not the last Business Unit, it can be deactivated immediately, and its associated flows and Data Space are automatically migrated to Business Unit A.

**Đáp án đúng:** **C. The active flows must be deactivated and Marketing Performance Intelligence must be uninstalled before deactivating Business Unit C, and its Data Space cannot be reused by another Business Unit.**

**Giải thích:**
To deactivate a Business Unit, any active flows must be deactivated and Marketing Performance Intelligence must be uninstalled first. This action cannot be undone, and the Data Space associated with a deactivated Business Unit cannot be reused by another Business Unit.

**Giải thích (Tiếng Việt):**
Muốn deactivate một Business Unit, phải deactivate các flow đang active và uninstall Marketing Performance Intelligence trước. Đây là hành động không thể hoàn tác, và Data Space gắn với Business Unit đã bị deactivate không thể tái sử dụng cho Business Unit khác.

---

### **Question 3**
**Câu hỏi:**
A company uses Business Unit A and Business Unit B.
The marketing DLO for Business Unit A already has the following filter:
**Country = “Japan” AND CustomerType = “Member”**
To ensure data separation between Business Units, the administrator runs **Add DLO Filters** from Business Unit Settings to automatically add a Business Unit filter using BusinessUnitId.
The administrator expects the Business Unit condition to be added to the existing filter.
What actually happens?

**Các phương án:**
* **A.** BusinessUnitId is automatically added to the existing filter using an AND condition.
* **B.** BusinessUnitId is automatically added to the existing filter using an OR condition.
* **C.** Because the existing filter uses an AND condition, the DLO is skipped when automatically adding the Business Unit filter.
* **D.** The existing filter is deleted and replaced with only the BusinessUnitId condition.

**Đáp án đúng:** **C. Because the existing filter uses an AND condition, the DLO is skipped when automatically adding the Business Unit filter.**

**Giải thích:**
Add DLO Filters only automatically appends the Business Unit condition (using BusinessUnitId) to an existing filter as an OR condition. If the DLO already has a filter using AND, the system skips that DLO instead of inserting the additional condition, because inserting an OR clause into an AND expression could distort the original logic.

**Giải thích (Tiếng Việt):**
Add DLO Filters chỉ tự động thêm điều kiện Business Unit (bằng BusinessUnitId) vào filter hiện có theo dạng OR. Nếu DLO đã có filter dùng AND, hệ thống sẽ bỏ qua (skip) DLO đó thay vì chèn thêm điều kiện, vì việc chèn OR vào giữa một biểu thức AND có thể làm sai lệch logic gốc.

---

### **Question 4**
**Câu hỏi:**
A company is performing the initial setup of Marketing Cloud Next.
The current situation is as follows:
*   The company uses Email.
*   The company does not use the SMS or WhatsApp add-ons.
*   The administrator started installing Data Kits from the setup page.
*   Errors occurred for some of the Data Kits displayed for installation.
The administrator thinks that the errors may have occurred because the company does not use SMS or WhatsApp.
What should the consultant explain?

**Các phương án:**
* **A.** Even if SMS and WhatsApp are not used, their Data Kits must be manually added before running the installation again.
* **B.** Data Kits associated with add-ons that are not used are not displayed for installation. Retry the installation for the Data Kits that show errors, and contact Salesforce Support if the errors persist.
* **C.** Explicitly exclude the SMS and WhatsApp Data Kits, and then complete the initial installation by selecting only the Email Data Kit.
* **D.** Once an error occurs during Data Kit installation, the installation cannot be retried, so the administrator must restart the Data 360 setup.

**Đáp án đúng:** **B. Data Kits associated with add-ons that are not used are not displayed for installation. Retry the installation for the Data Kits that show errors, and contact Salesforce Support if the errors persist.**

**Giải thích:**
The setup page only shows Data Kits that correspond to add-ons the company actually uses — if SMS/WhatsApp are not used, those Data Kits simply won't appear for installation; it isn't an error. For Data Kits that do show errors during installation, the recommended approach is to retry the installation, and if the error persists, contact Salesforce Support.

**Giải thích (Tiếng Việt):**
Trang cài đặt chỉ hiển thị các Data Kit tương ứng với add-on công ty thực sự dùng — không dùng SMS/WhatsApp thì các Data Kit đó sẽ không xuất hiện để cài, chứ không phải do lỗi. Với các Data Kit bị lỗi khi cài, hướng xử lý là thử cài lại, nếu vẫn lỗi thì liên hệ Salesforce Support.

---

### **Question 5**
**Câu hỏi:**
A company has registered marketing.example.com as a sending domain in Marketing Cloud Next.
The DNS records have not yet been published, and domain verification has not been completed.
Meanwhile, the marketing team has the following requests:
*   Create news@marketing.example.com as an additional From Address.
*   Configure Reply Mail Management.
*   Use a branded domain for tracking links in emails.
What should the consultant explain about the correct order of configuration?

**Các phương án:**
* **A.** All three can be configured before the sending domain is authenticated, as long as DNS verification is completed before emails are actually sent.
* **B.** Only Reply Mail Management can be configured before authentication. The additional From Address and branded tracking domain must be configured after authentication.
* **C.** First complete the DNS configuration and verification of the sending domain. After that, additional From Addresses and Reply Mail Management can be configured, and a fully authenticated sending domain is also required for the branded tracking domain.
* **D.** Configure the branded tracking domain first, and its verification results will automatically authenticate the sending domain.

**Đáp án đúng:** **C. First complete the DNS configuration and verification of the sending domain. After that, additional From Addresses and Reply Mail Management can be configured, and a fully authenticated sending domain is also required for the branded tracking domain.**

**Giải thích:**
The required order is: authenticate the sending domain first (configure DNS and verify it). Only after the domain is authenticated can additional Verified From Addresses be created and Reply Mail Management be configured; the branded tracking domain additionally requires the sending domain to be fully authenticated (plus its own SSL/DNS).

**Giải thích (Tiếng Việt):**
Thứ tự bắt buộc là: xác thực domain gửi thư (cấu hình DNS và verify) trước tiên. Sau khi domain đã authenticated mới có thể tạo thêm Verified From Address và cấu hình Reply Mail Management; riêng branded tracking domain còn đòi hỏi domain gửi phải được xác thực đầy đủ (cộng với SSL/DNS riêng).

---

### **Question 6**
**Câu hỏi:**
A company has enabled Reply Mail Management.
All emails are sent from the same authenticated domain.
The following replies are received:
**Reply A**
“Please remove me from future emails” appears around the 120th character from the beginning of the message body.
**Reply B**
“unsubscribe” appears around the 250th character from the beginning of the message body.
**Reply C**
An out-of-office response to an email sent from Campaign X.
The marketer believes that Reply Mail Management unsubscribe detection is configured separately for each campaign and wants to change the configuration only for Campaign X.
What should the consultant explain?

**Các phương án:**
* **A.** Reply Mail Management operates at the campaign level and searches the entire reply body for unsubscribe keywords.
* **B.** Reply Mail Management applies at the authenticated domain level and can process an unsubscribe when a matching keyword appears within the first 200 characters of the message body. Automatic replies such as out-of-office messages can also be excluded.
* **C.** Reply Mail Management operates at the Business Unit level, and only “unsubscribe” is recognized as an unsubscribe keyword.
* **D.** Reply Mail Management operates at the From Address level, so each From Address requires a separate configuration even when using the same authenticated domain.

**Đáp án đúng:** **B. Reply Mail Management applies at the authenticated domain level and can process an unsubscribe when a matching keyword appears within the first 200 characters of the message body. Automatic replies such as out-of-office messages can also be excluded.**

**Giải thích:**
Reply Mail Management is configured at the authenticated domain level and applies to every email sent from that domain — not per campaign, Business Unit, or From Address. The system only scans roughly the first 200 characters of the reply body for unsubscribe keywords (unsubscribe, opt-out, remove, stop, etc.), and can exclude automatic replies such as out-of-office messages.

**Giải thích (Tiếng Việt):**
Reply Mail Management được cấu hình ở cấp domain đã xác thực (authenticated domain), áp dụng cho mọi email gửi từ domain đó — không phải theo từng campaign, Business Unit hay From Address. Hệ thống chỉ quét khoảng 200 ký tự đầu của nội dung reply để tìm từ khóa hủy đăng ký (unsubscribe, opt-out, remove, stop...), và có thể loại trừ các phản hồi tự động như out-of-office.

---

### **Question 7**
**Câu hỏi:**
A company’s Marketing Cloud Next sending volume has increased over time, and it is currently in the Dedicated state with multiple dedicated IP addresses assigned.
After a large campaign ends, the company’s sending volume decreases significantly.
The administrator believes that once dedicated IP addresses are assigned, they remain assigned for the duration of the contract and any unnecessary IP addresses must be manually removed.
What should the consultant explain?

**Các phương án:**
* **A.** Correct. After reaching the Dedicated state, Salesforce never changes the number of assigned IP addresses.
* **B.** Incorrect. Salesforce dynamically assigns and reclaims IP addresses based on sending patterns over the previous 30 days.
* **C.** Incorrect. If sending volume decreases while in the Dedicated state, all dedicated IP addresses are always removed after 30 days and the account returns to General.
* **D.** Correct. However, dedicated IP addresses are automatically removed when a Business Unit is deactivated.

**Đáp án đúng:** **B. Incorrect. Salesforce dynamically assigns and reclaims IP addresses based on sending patterns over the previous 30 days.**

**Giải thích:**
Dedicated IPs are not a "assign once and keep forever" arrangement. Salesforce continuously adjusts (adding/reclaiming) IPs based on actual sending volume over the previous 30 days, so the number of dedicated IPs rises and falls with demand rather than staying fixed for the life of the contract. (Note: this "30-day" figure is different from the gradual warm-up period used when moving from shared to dedicated IPs — don't confuse the two concepts.)

**Giải thích (Tiếng Việt):**
Dedicated IP không phải kiểu 'gán một lần rồi giữ mãi'. Salesforce liên tục điều chỉnh (thêm/thu hồi) IP dựa trên khối lượng gửi thực tế trong 30 ngày gần nhất, nên số IP dành riêng sẽ tăng giảm theo nhu cầu chứ không cố định suốt hợp đồng. (Lưu ý con số '30 ngày' này khác với khoảng thời gian chuyển tiếp dần từ shared IP sang dedicated IP — đừng nhầm hai khái niệm.)

---

### **Question 8**
**Câu hỏi:**
A company uses Business Unit A and Business Unit B and has enabled Common Assets.
A marketer in Business Unit A **shares a personalized email to Common Assets**.
The email contains multiple Merge Fields that use data sources from Business Unit A.
A marketer in Business Unit B wants to copy the email from Common Assets into their own CMS workspace and use it.
What should the consultant explain?

**Các phương án:**
* **A.** The Merge Fields retain the data source configuration from Business Unit A when copied, so the email can be published without any additional configuration.
* **B.** The Merge Fields are removed, so personalization cannot be used in Business Unit B.
* **C.** When content shared through Common Assets is copied to another workspace, the Merge Fields must be resolved using appropriate data sources before the content can be published.
* **D.** Emails containing Merge Fields cannot be shared through Common Assets, so all Merge Fields must be removed in Business Unit A before the email can be shared.

**Đáp án đúng:** **C. When content shared through Common Assets is copied to another workspace, the Merge Fields must be resolved using appropriate data sources before the content can be published.**

**Giải thích:**
Common Assets shares content across Business Units, but it does not automatically share the data source behind the Merge Fields. When Business Unit B copies content from Common Assets, the Merge Fields need to be re-resolved to an appropriate data source that Business Unit B actually has access to before the content can be published.

**Giải thích (Tiếng Việt):**
Common Assets chia sẻ nội dung giữa các Business Unit, nhưng không tự động chia sẻ luôn nguồn dữ liệu (data source) đứng sau các Merge Field. Khi Business Unit B copy nội dung từ Common Assets, các Merge Field cần được trỏ lại (resolve) tới nguồn dữ liệu phù hợp mà Business Unit B thực sự có quyền dùng, trước khi có thể publish.

---

## Consent Management


### **Question 9**
**Câu hỏi:**
A company stores the following consent information for Customer A:
*   old@example.com
*   Newsletter: OPT_IN
*   Product Updates: OPT_OUT
*   Customer A changes their email address in the CRM to new@example.com.
*   No Communication Subscription Consent exists yet for new@example.com.
The marketer believes that because Customer A has already opted in to the Newsletter, the company can send the Newsletter to new@example.com.
Based on the Marketing Cloud Next consent model, what should the company do?

**Các phương án:**
* **A.** Because the Individual is the same, the Newsletter OPT_IN is automatically applied to the new email address.
* **B.** If the Unified Individual is the same, the Newsletter OPT_IN is transferred to the new email address after Identity Resolution.
* **C.** Because consent is managed at the Contact Point level, do not send the Newsletter to new@example.com until explicit opt-in consent is obtained for that address.
* **D.** Because the Newsletter consent for old@example.com is OPT_IN, automatically create a consent record for new@example.com using the same Consent Date.

**Đáp án đúng:** **C. Because consent is managed at the Contact Point level, do not send the Newsletter to new@example.com until explicit opt-in consent is obtained for that address.**

**Giải thích:**
Consent in Marketing Cloud Next is managed at the Contact Point level (e.g., a specific email address), not at the Individual/person level, and defaults to an "implicit opt-out" model. Therefore, an opt-in on the old email address does not automatically carry over to the new email address, even once both addresses have been identified as the same person through Identity Resolution — explicit opt-in is required for the new address.

**Giải thích (Tiếng Việt):**
Consent trong Marketing Cloud Next được quản lý ở cấp Contact Point (ví dụ một địa chỉ email cụ thể), không phải ở cấp Individual/con người, và mặc định theo mô hình 'implicit opt-out'. Vì vậy, việc opt-in trên địa chỉ email cũ không tự động áp dụng cho địa chỉ email mới, kể cả khi hai địa chỉ đã được xác định là cùng một người qua Identity Resolution — phải có opt-in tường minh cho địa chỉ mới.

---

### **Question 10**
**Câu hỏi:**
A company is migrating email consent from a legacy marketing system to Marketing Cloud Next.
An existing Communication Subscription Consent record for the Newsletter contains the following information:
*   Email: customer@example.com
*   Consent Status: OPT_IN
*   Consent Date: 2026–06–15 10:00
Using a CSV file, the administrator imports the following records for the same Newsletter and email address in this order:
1.   Consent Date: 2026–06–10 09:00
2.   Consent Date: 2026–06–20 09:00
What happens?

**Các phương án:**
* **A.** Both records are added to the history, and the current Consent Date becomes 2026–06–20.
* **B.** Record 1 updates the existing record, and then Record 2 updates it again.
* **C.** Record 1 is ignored, and Record 2 updates the existing record.
* **D.** Both records are ignored because consent already exists for the same email address.

**Đáp án đúng:** **C. Record 1 is ignored, and Record 2 updates the existing record.**

**Giải thích:**
When importing a CSV, if a consent record already exists for the same email/subscription, the system only updates it when the new record's Consent Date is **later** than the existing one; a record with an older date is ignored, regardless of import order. This is a safeguard so that newer consent data isn't overwritten by older data coming from a legacy system. To review the change history (rather than just the current status), you can query the ConsentAuditTrail DLO.

**Giải thích (Tiếng Việt):**
Khi import CSV, nếu bản ghi consent cho cùng email/subscription đã tồn tại, hệ thống chỉ cập nhật khi Consent Date của bản ghi mới **muộn hơn** bản ghi hiện có; bản ghi có ngày cũ hơn sẽ bị bỏ qua, bất kể thứ tự import. Đây là cơ chế bảo vệ để dữ liệu consent mới không bị dữ liệu cũ từ hệ thống legacy ghi đè. Muốn xem lại lịch sử thay đổi (chứ không chỉ trạng thái hiện tại), có thể tra DLO ConsentAuditTrail.

---

### **Question 11**
**Câu hỏi:**
A company is building a process to automatically reflect customer consent in Marketing Cloud Next.
The requirements are as follows:
1.   Create consent based on data changes in Data 360.
2.   Process consent using a flow triggered by a Marketing Cloud Next event.
3.   Process consent using a flow that can be invoked from an external system when needed.
4.   Process consent using a record-triggered flow when a Contact record is updated.
Which combination is supported for consent processing in Marketing Cloud Next?

**Các phương án:**
* **A.** 1, 2, and 3 only
* **B.** 1, 2, and 4 only
* **C.** 1 and 2 only
* **D.** 1, 2, 3, and 4

**Đáp án đúng:** **A. 1, 2, and 3 only**

**Giải thích:**
Currently only three flow types are supported for recording consent: Data Cloud-Triggered Flow, Event-Triggered Flow, and On-Demand Flow. Record-Triggered Flow is **not** supported for consent processing.

**Giải thích (Tiếng Việt):**
Hiện tại chỉ có 3 loại flow được hỗ trợ để ghi nhận consent: Data Cloud-Triggered Flow, Event-Triggered Flow, và On-Demand Flow. Record-Triggered Flow **không** được hỗ trợ cho việc xử lý consent.

---

### **Question 12**
**Câu hỏi:**
A company allows customers to change their email subscription preferences from a member page on its website.
The current configuration is as follows:
*   Subscription preferences changed on the member page are stored on the CRM Contact record.
*   Marketing Cloud Next consent information is managed in Data 360.
*   Eligibility to send marketing emails is determined using Communication Subscription Consent.
*   When a customer unsubscribes from the member page, the company wants the change to be reflected in Marketing Cloud Next as quickly as possible.
The administrator proposes creating a **Record-Triggered Flow** based on the Contact subscription preference field and directly updating Marketing Cloud Next consent from that flow.
What should the consultant recommend?

**Các phương án:**
* **A.** Execute Consent Request from the Contact Record-Triggered Flow to directly update Communication Subscription Consent.
* **B.** Change the design so that CRM subscription preferences are referenced directly at send time instead of using Communication Subscription Consent.
* **C.** Do not use a Record-Triggered Flow for this implementation. Instead, use **Create Consent** in a Data Cloud-Triggered Flow to reflect the consent change.
* **D.** Map the Contact subscription preference field to Communication Subscription Consent so that changing the CRM field automatically synchronizes the consent status.

**Đáp án đúng:** **C. Do not use a Record-Triggered Flow for this implementation. Instead, use Create Consent in a Data Cloud-Triggered Flow to reflect the consent change.**

**Giải thích:**
Since Record-Triggered Flow is not a supported way to write consent, and Data 360 needs to be the authoritative consent data source (single source of truth), the correct approach is to let the CRM change flow into Data 360 first, then use a Data Cloud-Triggered Flow to call the Create Consent action — rather than wiring the CRM field directly into consent processing logic or using a Record-Triggered Flow.

**Giải thích (Tiếng Việt):**
Vì Record-Triggered Flow không phải cách được hỗ trợ để ghi consent, và Data 360 cần là nguồn dữ liệu consent chuẩn (single source of truth), cách làm đúng là để thay đổi từ CRM phản ánh vào Data 360 trước, rồi dùng Data Cloud-Triggered Flow gọi hành động Create Consent — thay vì nối thẳng field CRM vào logic xử lý consent hay dùng Record-Triggered Flow.

---

### **Question 13**
**Câu hỏi:**
A company plans to send the following four types of messages from Marketing Cloud Next:
1.   A promotional email for a new product
2.   A transactional email confirming an order
3.   A transactional SMS providing a shipping update
4.   A WhatsApp message providing an order status update
The company believes that explicit opt-in in Marketing Cloud Next is not required for transactional messages, regardless of the channel.
What should the consultant explain?

**Các phương án:**
* **A.** Correct. Transactional messages do not require opt-in regardless of the channel.
* **B.** Incorrect. Email, SMS, and WhatsApp always require explicit opt-in, regardless of whether the message is promotional or transactional.
* **C.** Incorrect. The opt-in requirement for transactional email can be configured at the org level, but SMS and WhatsApp always require explicit opt-in regardless of whether the message is promotional or transactional.
* **D.** Incorrect. Only SMS requires opt-in for transactional messages, while Email and WhatsApp do not.

**Đáp án đúng:** **C. The opt-in requirement for transactional email can be configured at the org level, but SMS and WhatsApp always require explicit opt-in regardless of whether the message is promotional or transactional.**

**Giải thích:**
The opt-in requirement depends on both the channel and the message type. For email, whether transactional messages require opt-in can be configured at the org level; but for SMS and WhatsApp, explicit opt-in is always required regardless of whether the message is promotional or transactional — there is no exception that says "transactional messages don't need opt-in."

**Giải thích (Tiếng Việt):**
Yêu cầu opt-in phụ thuộc vào cả kênh lẫn loại tin nhắn. Với email, tin giao dịch (transactional) có thể được cấu hình yêu cầu opt-in hay không tùy theo org; nhưng với SMS và WhatsApp, opt-in tường minh luôn bắt buộc dù là tin quảng cáo hay tin giao dịch — không có ngoại lệ 'vì là giao dịch nên khỏi cần opt-in'.

---

### **Question 14**
**Câu hỏi:**
A company has used a Communication Subscription called “Weekly Deals” for several years but no longer plans to use this subscription.
The subscription contains a large amount of opt-in and opt-out information accumulated over several years.
To clean up the preference center, the administrator wants to delete Weekly Deals and recreate it later if a similar subscription is needed.
What is the most appropriate approach based on consent management best practices?

**Các phương án:**
* **A.** Delete Weekly Deals and restore the historical consent information from ConsentAuditTrail if needed.
* **B.** Delete Weekly Deals after exporting only the Communication Subscription Consent records to a CSV file for retention.
* **C.** Do not delete Weekly Deals. Keep the subscription and hide it from the preference center so that customers can no longer select it.
* **D.** Change all consent records for Weekly Deals to OPT_OUT and then delete the subscription.

**Đáp án đúng:** **C. Do not delete Weekly Deals. Keep the subscription and hide it from the preference center so that customers can no longer select it.**

**Giải thích:**
Deleting a Communication Subscription also deletes the entire consent history tied to it, which is detrimental for future audit/compliance purposes. The recommended approach when a subscription is no longer needed is to hide it from the preference center rather than deleting it outright.

**Giải thích (Tiếng Việt):**
Xóa một Communication Subscription sẽ xóa luôn toàn bộ lịch sử consent gắn với nó, gây bất lợi cho việc audit/tuân thủ sau này. Cách làm được khuyến nghị khi không còn dùng một subscription là ẩn nó khỏi preference center, chứ không xóa hẳn.

---

### **Question 15**
**Câu hỏi:**
A company uses consent banners for web tracking.
The configuration includes:
*   Marketing Cloud Next Landing Page A
*   Marketing Cloud Next Landing Page B
*   External Website X
*   External Website Y
The legal team has the following requirements:
*   Use a common consent banner across Marketing Cloud Next landing pages.
*   Use different consent banners for External Websites X and Y.
*   When the banner text is updated, reflect the change on the Marketing Cloud Next landing pages.
What should the consultant explain?

**Các phương án:**
* **A.** The same consent banner must be used across all Marketing Cloud Next landing pages and external websites.
* **B.** Marketing Cloud Next landing pages use the same banner, while external websites can use different banners. After changing the banner, republish the marketing landing page site in Experience Cloud.
* **C.** Marketing Cloud Next consent banners cannot be used on external websites, so a separate CMP must always be implemented.
* **D.** Saving a banner change in Content Builder immediately updates all published landing pages.

**Đáp án đúng:** **B. Marketing Cloud Next landing pages use the same banner, while external websites can use different banners. After changing the banner, republish the marketing landing page site in Experience Cloud.**

**Giải thích:**
Marketing Cloud Next landing pages share the same consent banner, while external websites can each use their own separate banner. An easily overlooked point: editing the banner content in Content Builder does not automatically update an already-published landing page — you must republish that landing page site in Experience Cloud for the change to appear.

**Giải thích (Tiếng Việt):**
Các landing page của Marketing Cloud Next dùng chung một consent banner, còn website ngoài (external site) có thể mỗi trang dùng banner riêng. Một điểm dễ bị bỏ sót: sửa nội dung banner trong Content Builder không tự động cập nhật landing page đã publish — phải republish lại site landing page đó trong Experience Cloud thì thay đổi mới hiển thị.

---

### **Question 16**
**Câu hỏi:**
A company is implementing Marketing Cloud Next web tracking on an external ecommerce website.
The administrator adds the embed code inside the site’s `<head>` tag.
Anonymous User A then performs the following actions:
*   Views a product page
*   Clicks a link to view product details
*   Submits a form
The administrator explains that when the user submits the form, the user’s name and email address are directly stored on all previous web activities.
Which statement best describes Marketing Cloud Next web tracking?

**Các phương án:**
* **A.** Correct. When the form is submitted, the user’s name and email address are written to all previous anonymous events.
* **B.** Incorrect. Web tracking does not store personally identifiable information directly on each activity. Instead, activities are associated with an anonymous ID.
* **C.** Incorrect. Only form submissions are tracked. Page views and link clicks are not stored.
* **D.** Correct. However, PII is copied to each event only when the Identity Resolution ruleset is manually run.

**Đáp án đúng:** **B. Web tracking does not store personally identifiable information directly on each activity. Instead, activities are associated with an anonymous ID. The mechanism that later associates those activities with a known individual is Identity Stitching.**

**Giải thích:**
Web tracking never writes personally identifiable information (PII) directly onto each tracked event; every activity is only associated with an anonymous ID. Linking those anonymous activities to a known individual (once identifying data becomes available, e.g., from a form submission) is handled afterward by the Identity Stitching mechanism, not by retroactively writing PII back onto past events.

**Giải thích (Tiếng Việt):**
Web tracking không bao giờ ghi thẳng thông tin cá nhân (PII) vào từng sự kiện theo dõi được; mỗi hoạt động chỉ được gắn với một anonymous ID. Việc liên kết các hoạt động ẩn danh đó với một cá nhân đã biết (khi có dữ liệu định danh, ví dụ từ form submit) là do cơ chế Identity Stitching xử lý sau đó, chứ không phải ghi PII ngược lại các sự kiện cũ.

---

## Data Modeling, Identity Resolution, and Segmentation


### **Question 17**
**Câu hỏi:**
A company uses the LoyaltyTier field from a CRM Contact for dynamic content in emails.
The administrator changes a customer’s LoyaltyTier in CRM from Gold to Platinum. The following conditions are then confirmed:
*   Ingestion from CRM to the DLO is complete.
*   LoyaltyTier = Platinum is visible on the DMO.
*   Identity Resolution completed successfully after the update.
*   The segment correctly evaluates the customer as Platinum.
*   However, the email dynamic content still evaluates the customer as Gold.
What should the consultant check **next**?

**Các phương án:**
* **A.** The CRM connector Data Stream
* **B.** The Identity Resolution match rules
* **C.** The refresh status of the Data Graph used by the email
* **D.** The segment publishing schedule

**Đáp án đúng:** **C. The refresh status of the Data Graph used by the email**

**Giải thích:**
Once the new value has reached the DMO and even the segment (which also reads from the DMO layer) reflects the correct new value, the next thing to check is the Data Graph the email is using — a Data Graph has its own refresh schedule, independent of the DMO. The DMO being updated does not mean the Data Graph built on top of it has refreshed to catch up.

**Giải thích (Tiếng Việt):**
Khi giá trị mới đã đi tới tận DMO và ngay cả segment (vốn cũng đọc từ tầng DMO) đã nhận đúng giá trị mới, bước cần kiểm tra tiếp theo là Data Graph mà email đang dùng — Data Graph có lịch làm mới (refresh) riêng, độc lập với DMO. DMO đã cập nhật không đồng nghĩa Data Graph liên kết với nó cũng đã refresh theo kịp.

---

### **Question 18**
**Câu hỏi:**
A company uses Identity Resolution to unify customers from CRM and a loyalty system.
The current match rule is configured as follows:
**Rule 1**
*   Normalized Email matches
*   Last Name matches
The administrator believes that too few customers are being unified and proposes adding Phone Number as another matching criterion **within Rule 1**.
Another administrator proposes creating a new **Rule 2** that matches only on Phone Number and adding it to the ruleset.
What is the most likely result of each change?

**Các phương án:**
* **A.** Both changes add matching criteria, so both will decrease the consolidation rate.
* **B.** Adding Phone Number to Rule 1 can decrease the consolidation rate, while adding Rule 2 can increase the consolidation rate.
* **C.** Adding Phone Number to Rule 1 increases the consolidation rate, while adding Rule 2 decreases it.
* **D.** All match rules are evaluated using OR logic, so both changes increase the consolidation rate.

**Đáp án đúng:** **B. Adding Phone Number to Rule 1 can decrease the consolidation rate, while adding Rule 2 can increase the consolidation rate.**

**Giải thích:**
Within a single Match Rule, criteria are combined with AND, so adding Phone Number to the existing Email+LastName rule makes the condition stricter and can reduce the number of records that get consolidated. Conversely, adding an entirely new Rule to the same ruleset combines with the existing rules via OR, opening up a new matching path, which typically increases the consolidation rate.

**Giải thích (Tiếng Việt):**
Trong cùng một Match Rule, các tiêu chí kết hợp theo AND, nên thêm Phone Number vào rule Email+LastName sẵn có sẽ làm điều kiện khắt khe hơn, có thể làm giảm số lượng hồ sơ được hợp nhất. Ngược lại, thêm hẳn một Rule mới vào cùng ruleset sẽ kết hợp theo OR với các rule cũ, mở thêm một đường khớp mới, nên thường làm tăng tỷ lệ hợp nhất.

---

### **Question 19**
**Câu hỏi:**
A company uses the Party Identification DMO to configure Identity Resolution for customers ingested from CRM and two external systems.
The CRM Contact contains the following information:
**CRM**
*   Email: taro@example.com
*   Party Identification Type: Member
*   Identification Name: Loyalty ID
*   Identification Number: A001234
The external systems contain the following records:
**External Record X**
*   Email: taro.old@example.com
*   Party Identification Type: Member
*   Identification Name: Loyalty ID
*   Identification Number: A001234
**External Record Y**
*   Email: taro@example.com
*   Party Identification Type: Member
*   Identification Name: Loyalty ID
*   Identification Number: B009999
The Identity Resolution Ruleset contains the following two Match Rules:
**Rule 1**
*   Normalized Email matches
*   Party Identification matches
These two criteria are configured **within the same Match Rule**.
**Rule 2**
*   Party Identification matches
Rule 1 and Rule 2 are configured as **separate Match Rules within the same Ruleset**.
Which external record can match the CRM Contact with this configuration?

**Các phương án:**
* **A.** Both X and Y match because X matches Party Identification and Y matches Email.
* **B.** Only X matches. It does not satisfy Rule 1, but it satisfies Rule 2 because all three Party Identification fields match.
* **C.** Only Y matches because its Normalized Email matches and therefore satisfies Rule 1.
* **D.** Neither X nor Y matches because all Match Rules within the Ruleset must be satisfied.

**Đáp án đúng:** **B. Only X matches. It does not satisfy Rule 1, but it satisfies Rule 2 because all three Party Identification fields match.**

**Giải thích:**
It's the same AND-within-a-rule, OR-across-rules logic. Record X does not match Rule 1 (different email) but does match Rule 2 (which only requires Party Identification to match, and all three fields — Type/Name/Number — line up), so X is matched. Record Y has a matching email but a different Party Identification Number, so it fails both Rule 1 (which needs both email and Party ID) and Rule 2 (which needs Party ID to match) — so Y does not match.

**Giải thích (Tiếng Việt):**
Vẫn là logic AND trong một rule, OR giữa các rule trong ruleset. Bản ghi X không khớp Rule 1 (khác email) nhưng khớp Rule 2 (chỉ cần Party Identification khớp, và cả 3 trường Type/Name/Number đều trùng), nên X được match. Bản ghi Y có email khớp nhưng Party Identification Number khác, nên vừa trượt Rule 1 (cần cả email lẫn Party ID) vừa trượt Rule 2 (cần Party ID khớp) — do đó Y không match.

---

### **Question 20**
**Câu hỏi:**
A company uses Identity Resolution to consolidate customer data from multiple sources into a Unified Profile.
The reconciliation rules are configured as follows:
**Address**
*   Reconciliation Rule: **Source Priority**
*   Priority: CRM → Loyalty → Ecommerce
*   **Ignore Empty Values: Disabled**
**Phone Number**
*   Reconciliation Rule: **Last Updated**
*   **Ignore Empty Values: Enabled**
The records identified as belonging to the same person contain the following values:
**CRM**
*   Address: Empty
*   Address Last Updated: 2026/08/12
*   Phone Number: 090–1111–1111
*   Phone Number Last Updated: 2026/07/01
**Loyalty**
*   Address: Tokyo
*   Address Last Updated: 2026/08/05
*   Phone Number: 090–2222–2222
*   Phone Number Last Updated: 2026/07/25
**Ecommerce**
*   Address: Osaka
*   Address Last Updated: 2026/08/01
*   Phone Number: Empty
*   Phone Number Last Updated: 2026/08/15
The administrator believes that empty values are always ignored, so the Unified Profile will use Tokyo from Loyalty for the address and 090–2222–2222 from Loyalty for the phone number.
Which combination is actually selected for the Unified Profile?

**Các phương án:**
* **A.** Address: Empty / Phone Number: 090–2222–2222
* **B.** Address: Tokyo / Phone Number: 090–2222–2222
* **C.** Address: Empty / Phone Number: Empty
* **D.** Address: Osaka / Phone Number: 090–1111–1111

**Đáp án đúng:** **A. Address: Empty / Phone Number: 090–2222–2222**

**Giải thích:**
Reconciliation is calculated separately for each attribute, according to that attribute's own rule and Ignore Empty Values setting — it isn't a blanket rule that "empty values are always ignored." For Address (Source Priority, Ignore Empty Values disabled): since CRM is the highest-priority source and empty values are not excluded, the resulting Address will be empty even though Loyalty has the value Tokyo. For Phone (Last Updated, Ignore Empty Values enabled): the most recently updated value is the empty one from Ecommerce, but since empty values are excluded, the system picks the next most recently updated non-empty value, which is the phone number from Loyalty.

**Giải thích (Tiếng Việt):**
Reconciliation được tính riêng cho từng thuộc tính, theo đúng rule và cấu hình Ignore Empty Values của thuộc tính đó — không áp dụng chung một cách máy móc là 'giá trị rỗng luôn bị bỏ qua'. Với Address (Source Priority, Ignore Empty Values tắt): vì CRM là nguồn ưu tiên cao nhất và giá trị rỗng không bị loại, kết quả Address sẽ là rỗng dù Loyalty có giá trị Tokyo. Với Phone (Last Updated, Ignore Empty Values bật): giá trị cập nhật mới nhất là giá trị rỗng từ Ecommerce, nhưng vì rỗng bị loại nên hệ thống chọn giá trị không rỗng mới nhất tiếp theo, tức số điện thoại từ Loyalty.

---

### **Question 21**
**Câu hỏi:**
A company uses Identity Resolution to unify customers from CRM and multiple external systems.
Currently, one Match Rule contains the following two criteria:
**Rule 1**
*   Normalized Email matches
*   Normalized Phone matches
After going live, the company discovers that many customers have matching email addresses but outdated phone numbers that do not match. As a result, the number of Unified Individuals is higher than expected.
To broaden the matching criteria, the administrator is considering the following change:
**Rule 1**
*   Normalized Email matches
*   Normalized Phone matches
**Rule 2**
*   Normalized Email matches
The administrator believes:
“Because Rule 1 hasn’t changed, adding Rule 2 won’t change the existing matching criteria and will have little impact on the consolidation rate.”
What should the consultant explain?

**Các phương án:**
* **A.** Correct. Only the first Match Rule in a Ruleset is used for record consolidation, so Rule 2 is used only to review records that didn’t match Rule 1.
* **B.** Incorrect. Email and Phone within Rule 1 are evaluated using OR logic, so records could already match on Email alone before Rule 2 was added.
* **C.** Incorrect. Multiple criteria within one Rule are evaluated using AND logic, while multiple Rules within a Ruleset are evaluated using OR logic. Adding Rule 2 allows records to match on Email alone and can increase the consolidation rate.
* **D.** Incorrect. Adding Rule 2 disables Rule 1, and all records are then evaluated using only Normalized Email.

**Đáp án đúng:** **C. Multiple criteria within one Rule are evaluated using AND logic, while multiple Rules within a Ruleset are evaluated using OR logic. Adding Rule 2 allows records to match on Email alone and can increase the consolidation rate.**

**Giải thích:**
Same AND/OR mechanism as in question 18: Rule 1 (Email AND Phone) is unchanged, but adding Rule 2, which only requires Email, turns the overall logic into (Email AND Phone) OR Email — opening a new matching path and potentially increasing the consolidation rate significantly, contrary to the assumption that "since Rule 1 hasn't changed, the result won't change."

**Giải thích (Tiếng Việt):**
Cùng cơ chế AND/OR như câu 18: Rule 1 (Email AND Phone) không đổi, nhưng thêm Rule 2 chỉ cần Email sẽ biến logic tổng thể thành (Email AND Phone) OR Email — mở thêm đường khớp mới và có thể làm tăng đáng kể tỷ lệ hợp nhất, ngược lại với giả định rằng 'Rule 1 không đổi thì kết quả không đổi'.

---

### **Question 22**
**Câu hỏi:**
The FavoriteBrand field on a CRM Contact is updated.
The field is:
*   Ingested into the DLO
*   Not mapped to the DMO
*   Not used in the Identity Resolution match rules
The administrator confirms that the Contact’s SystemModStamp has been updated and assumes that the Contact will therefore be included in incremental processing during the next Identity Resolution run.
What should the consultant explain?

**Các phương án:**
* **A.** If SystemModStamp is updated, changes to any field in the DLO trigger Identity Resolution processing.
* **B.** Because FavoriteBrand exists in the DLO, the Contact is included in Identity Resolution processing.
* **C.** Only fields mapped to the DMO are considered for change detection, so a change to FavoriteBrand alone does not cause the Contact to be processed by Identity Resolution.
* **D.** Fields that are not used in match rules are never detected as changes, even if they are mapped to the DMO.

**Đáp án đúng:** **C. Only fields mapped to the DMO are considered for change detection, so a change to FavoriteBrand alone does not cause the Contact to be processed by Identity Resolution.**

**Giải thích:**
Identity Resolution's incremental change-detection mechanism only cares about fields that have been mapped to the DMO. A field that exists only in the DLO (not yet mapped to the DMO) being updated — even though it changes SystemModStamp — is not enough to cause that record to be reprocessed in the next Identity Resolution run.

**Giải thích (Tiếng Việt):**
Cơ chế phát hiện thay đổi tăng dần (incremental) của Identity Resolution chỉ quan tâm tới các trường đã được map vào DMO. Một trường chỉ tồn tại ở DLO (chưa map lên DMO) bị cập nhật, dù làm SystemModStamp thay đổi, cũng không đủ để khiến bản ghi đó được đưa vào xử lý lại trong lần chạy Identity Resolution tiếp theo.

---

### **Question 23**
**Câu hỏi:**
A retail company wants to create a segment of customers who meet the following criteria:
Within the past 90 days, the same order item record has
Category = Shoes
**AND**
Color = Red
The marketer uses related attributes and configures:
*   Container 1: Category = Shoes
*   Container 2: Color = Red
The two Containers are joined using AND logic.
During testing, customers who purchased “blue shoes” and “a red shirt” as separate items are also included.
What should the marketer change to meet the requirement?

**Các phương án:**
* **A.** Join the two Containers using OR logic.
* **B.** Place Category and Color in the same Container.
* **C.** Use a Waterfall Segment.
* **D.** Use a Calculated Insight with a purchase count of at least 1.

**Đáp án đúng:** **B. Place Category and Color in the same Container.**

**Giải thích:**
With related attributes, the Container boundary determines whether conditions must occur together on the same related record. Placing conditions in two different Containers allows them to be satisfied by two different records (e.g., one order for shoes, a separate order for something red); to require that the same record satisfy both conditions, they must be placed together in a single Container.

**Giải thích (Tiếng Việt):**
Với related attribute, ranh giới Container quyết định các điều kiện có phải cùng xảy ra trên một bản ghi liên quan hay không. Đặt điều kiện ở hai Container khác nhau cho phép chúng được thỏa mãn bởi hai bản ghi khác nhau (ví dụ một đơn mua giày, một đơn khác mua đồ đỏ); muốn bắt buộc cùng một bản ghi phải thỏa cả hai điều kiện thì phải gộp chúng vào chung một Container.

---

### **Question 24**
**Câu hỏi:**
A company is planning a campaign that updates its target audience every hour based on customer behavior that occurred yesterday.
The segment must also include conditions based on related-record history from the past 30 days.
The marketer recommends Rapid Publish because it can update the audience every hour.
What problem should the consultant point out?

**Các phương án:**
* **A.** Rapid Publish does not support related attributes.
* **B.** Rapid Publish cannot use Unified Individuals.
* **C.** Rapid Publish can use only the most recent 7 days of data, so it cannot satisfy the 30-day requirement.
* **D.** Rapid Publish can update only once every 24 hours.

**Đáp án đúng:** **C. Rapid Publish can use only the most recent 7 days of data, so it cannot satisfy the 30-day requirement.**

**Giải thích:**
Rapid Publish trades historical depth for speed: although it can publish every hour, it only sees the most recent 7 days of data, so it cannot satisfy a requirement that needs 30 days of related-record history. Standard Publish is the opposite — it can see much more history (90 days by default, up to 24 months) but publishes at a lower frequency.

**Giải thích (Tiếng Việt):**
Rapid Publish đánh đổi độ sâu lịch sử để lấy tốc độ: dù có thể publish mỗi giờ, nó chỉ nhìn được dữ liệu 7 ngày gần nhất, nên không đáp ứng được yêu cầu cần lịch sử 30 ngày của related record. Standard Publish thì ngược lại — nhìn được lịch sử dài hơn nhiều (mặc định 90 ngày, tối đa 24 tháng) nhưng publish với tần suất thấp hơn.

---

### **Question 25**
**Câu hỏi:**
A company publishes a standard segment **every 12 hours**.
For an important campaign, the company also enables **Publish Before This Flow Runs** so that the latest audience is retrieved immediately before the flow begins.
The segment uses **Unified Individual attributes generated through Identity Resolution** as criteria.
A CRM Contact is updated **5 minutes before** the flow begins. The segment is successfully published immediately before the flow runs, but the segment still uses the **previous attribute value** when the flow starts.
What is the most likely cause?

**Các phương án:**
* **A.** Publish Before This Flow Runs cannot be used together with a 12-hour publishing schedule.
* **B.** Even if the segment is published immediately before the flow runs, the latest Unified Individual attribute values may not be evaluated if upstream processing such as Identity Resolution has not yet completed.
* **C.** Enabling Publish Before This Flow Runs automatically synchronizes CRM Contact changes when the flow starts, so another cause must be investigated.
* **D.** Publishing immediately before the flow runs reevaluates only direct attributes, not related attributes.

**Đáp án đúng:** **B. Even if the segment is published immediately before the flow runs, the latest Unified Individual attribute values may not be evaluated if upstream processing such as Identity Resolution has not yet completed.**

**Giải thích:**
The "Publish Before This Flow Runs" option only determines when the segment is re-evaluated relative to when the flow starts — it does not force upstream processing layers (such as Identity Resolution) to refresh immediately. A CRM change still has to flow through ingestion and Identity Resolution before it's reflected on the Unified Individual; if that process hasn't finished by the time the flow starts, republishing the segment (even if triggered at the right time) will still use the old value.

**Giải thích (Tiếng Việt):**
Tùy chọn 'Publish Before This Flow Runs' chỉ quyết định thời điểm segment được đánh giá lại so với lúc flow bắt đầu, chứ không ép các tầng xử lý phía trên (như Identity Resolution) phải refresh ngay lập tức. Một thay đổi ở CRM vẫn phải đi qua ingest và Identity Resolution rồi mới phản ánh lên Unified Individual; nếu quá trình đó chưa xong khi flow bắt đầu, việc publish lại segment (dù được kích hoạt đúng lúc) vẫn sẽ dùng giá trị cũ.

---

### **Question 26**
**Câu hỏi:**
A retail company wants to target customers who meet **all** of the following conditions:
*   The Unified Individual’s membership tier is Gold.
*   Related order data contains a purchase within the past 30 days.
*   The customer’s precalculated purchase amount over the past 12 months is at least ¥100,000.
The marketer also wants to add a **Streaming Insight**, created to aggregate website page views, as another condition in the same segment.
What should the consultant explain?

**Các phương án:**
* **A.** All four can be used as conditions in a standard segment.
* **B.** Direct attributes and related attributes can be used, but Calculated Insights and Streaming Insights cannot.
* **C.** Direct attributes, related attributes, and Calculated Insights can be used, but Streaming Insights cannot be used as segment criteria.
* **D.** If related attributes are used, Calculated Insights cannot be used in the same segment.

**Đáp án đúng:** **C. Direct attributes, related attributes, and Calculated Insights can be used, but Streaming Insights cannot be used as segment criteria.**

**Giải thích:**
A segment can combine direct attributes, related attributes, and Calculated Insights together, but Streaming Insight currently **cannot** be used as a segment criterion.

**Giải thích (Tiếng Việt):**
Segment có thể kết hợp direct attribute, related attribute và Calculated Insight cùng lúc, nhưng Streaming Insight hiện **không** thể dùng làm điều kiện segment.

---

### **Question 27**
**Câu hỏi:**
A company is building a Data Graph starting from Unified Individual and wants to use attributes from the Individual DMO in an email.
The administrator tries to relate Unified Individual directly to Individual but cannot create the expected relationship.
Another administrator is also attempting to relate Einstein-related DMOs through Individual in the same way.
What should the consultant verify?

**Các phương án:**
* **A.** Unified Individual connects directly to Individual, and Einstein DMOs must always connect through Individual.
* **B.** Unified Individual connects to Individual through Unified Link Individual, and for Einstein-related DMOs, the relationship with Contact Point Email should also be reviewed.
* **C.** A Calculated Insight is required between Unified Individual and Individual.
* **D.** Einstein DMOs cannot be used in Data Graphs.

**Đáp án đúng:** **B. Unified Individual connects to Individual through Unified Link Individual, and for Einstein-related DMOs, the relationship with Contact Point Email should also be reviewed.**

**Giải thích:**
The standard path from Unified Individual to Individual must go through the intermediary object Unified Link Individual — there is no direct relationship. Einstein-generated DMOs, on the other hand, are keyed by email address, so their relationship path usually goes through Contact Point Email rather than through Individual.

**Giải thích (Tiếng Việt):**
Đường liên kết chuẩn từ Unified Individual tới Individual phải đi qua đối tượng trung gian Unified Link Individual, không có quan hệ trực tiếp. Riêng các DMO do Einstein sinh ra lại được xác định theo địa chỉ email, nên đường liên kết của chúng thường đi qua Contact Point Email chứ không phải qua Individual.

---

### **Question 28**
**Câu hỏi:**
A company already has a Data Graph in production.
The Data Graph contains:
*   Unified Individual
*   Individual
*   Orders
*   Products
*   Numerous attributes
To improve performance and maintainability, the company wants to remove the currently unused Products object and 10 unused attributes from the Data Graph.
What is the most appropriate approach?

**Các phương án:**
* **A.** Remove Products and the unnecessary attributes from the editor and rebuild the Data Graph.
* **B.** Unmap the Products DMO, which automatically removes it from the Data Graph.
* **C.** Objects and attributes cannot be removed from a Data Graph after it has been built, so recreate the Data Graph with the required structure.
* **D.** Exclude Products using a Data Space Filter.

**Đáp án đúng:** **C. Objects and attributes cannot be removed from a Data Graph after it has been built, so recreate the Data Graph with the required structure.**

**Giải thích:**
A Data Graph does not allow objects or attributes to be removed after it has been built — the only way to remove unused parts is to delete the Data Graph and recreate it from scratch with the required structure. This is also why you should avoid adding "just in case we need it later" items to a Data Graph at design time.

**Giải thích (Tiếng Việt):**
Data Graph không cho phép gỡ bớt object hay attribute sau khi đã build — muốn loại bỏ phần không dùng thì chỉ có cách xóa Data Graph và tạo lại từ đầu với đúng cấu trúc cần thiết. Đây cũng là lý do nên tránh thêm 'phòng khi sau này cần' vào Data Graph ngay từ lúc thiết kế.

---

### **Question 29**
**Câu hỏi:**
A company uses Marketing Cloud Next to nurture Prospects created from web forms.
Later, some of those Prospects are converted to Leads.
The environment also uses the **Lead to Contact Identity Resolution rule**, and the marketer assumes:
“Converted Prospects disappear from the list view, and Identity Resolution unifies records belonging to the same person, so they should also be automatically excluded from segments based on Prospect criteria.”
However, when a segment is created using Prospect-based criteria, records originating from converted Prospects are still evaluated, resulting in a larger audience than expected.
What best explains this result?

**Các phương án:**
* **A.** When Identity Resolution consolidates records into a Unified Individual, the original Prospect record is automatically deleted, but the old record continues to be temporarily evaluated until the next segment publication.
* **B.** Identity Resolution matches records belonging to the same person and generates a Unified Individual, but it does not automatically remove the original source records or exclude converted Prospects from segments. Converted Prospects must be explicitly excluded using segment criteria.
* **C.** When the Lead to Contact rule is used, all attributes from converted Prospects are moved to the Lead, so both Lead and Prospect records are evaluated in segments that use Prospect attributes.
* **D.** When a Prospect is converted to a Lead, the Prospect record in Data 360 is deleted. Therefore, this behavior occurs only for segments created before Identity Resolution is rerun.

**Đáp án đúng:** **B. Identity Resolution matches records belonging to the same person and generates a Unified Individual, but it does not automatically remove the original source records or exclude converted Prospects from segments. Converted Prospects must be explicitly excluded using segment criteria.**

**Giải thích:**
Converting a Prospect to a Lead, Identity Resolution consolidating records, and whether a record is included in a segment are three independent mechanisms. A converted Prospect does not mean the original record in Data 360 is deleted; Identity Resolution determining that two records belong to the same person also does not automatically delete the source record or exclude a converted Prospect from a segment based on Prospect criteria — the segment must explicitly add an exclusion condition itself.

**Giải thích (Tiếng Việt):**
Việc chuyển đổi Prospect sang Lead, việc Identity Resolution hợp nhất hồ sơ, và việc một bản ghi có nằm trong segment hay không là ba cơ chế độc lập với nhau. Prospect được convert không có nghĩa bản ghi gốc trong Data 360 bị xóa; Identity Resolution xác định hai bản ghi là cùng một người cũng không tự động xóa bản ghi nguồn hay loại Prospect đã convert ra khỏi segment dựa trên tiêu chí Prospect — segment phải tự thêm điều kiện loại trừ tường minh.

---

### **Question 30**
**Câu hỏi:**
A company ingests product data from an external purchasing system into Data 360 separately from its CRM.
The marketing team plans to use standard Salesforce retail capabilities, such as abandoned cart use cases, in the future.
The data architect proposes storing all product and order data in custom DMOs because creating custom DMOs containing only the fields currently needed would result in a simpler structure.
What design should the Marketing Cloud Next consultant recommend?

**Các phương án:**
* **A.** Use custom DMOs because they always have lower processing costs than standard DMOs.
* **B.** Do not map the data to DMOs because retail features can reference DLOs directly.
* **C.** Determine whether the Salesforce features planned for future use require mappings to specific standard DMOs and fields, and prioritize standard DMOs where possible.
* **D.** The only difference between standard and custom DMOs is their names, so either option provides the same functionality.

**Đáp án đúng:** **C. Determine whether the Salesforce features planned for future use require mappings to specific standard DMOs and fields, and prioritize standard DMOs where possible.**

**Giải thích:**
Although creating a custom DMO may seem simpler since it only needs exactly the fields currently required, some standard Salesforce retail features (such as an abandoned-cart trigger) depend on the data sitting in the correct standard DMOs/fields. It's therefore important to check up front whether the features planned for future use require mapping into standard DMOs, rather than defaulting to a custom DMO for simplicity.

**Giải thích (Tiếng Việt):**
Dù tạo custom DMO có vẻ đơn giản hơn vì chỉ cần đúng những trường đang cần, một số tính năng bán lẻ chuẩn của Salesforce (như trigger giỏ hàng bị bỏ dở) lại phụ thuộc vào việc dữ liệu nằm đúng trong các DMO/field chuẩn. Vì vậy nên kiểm tra trước xem các tính năng dự kiến dùng trong tương lai có đòi hỏi mapping vào DMO chuẩn hay không, thay vì mặc định chọn custom DMO cho gọn.

---

### **Question 31**
**Câu hỏi:**
A company uses only the customer’s **name** from Data 360 in Marketing Cloud Next emails.
The name can be retrieved from Unified Individual, and the company does not plan to use related data such as order or loyalty information.
The administrator believes that a Data Graph is always required when using Data 360 values in Marketing Cloud Next and plans to create a new Data Graph containing:
**Unified Individual → Unified Link Individual → Individual**
What is the most appropriate way to meet the requirement?

**Các phương án:**
* **A.** Always create a Data Graph.
* **B.** Copy the name to a Calculated Insight and reference it from the email.
* **C.** Use the Unified Individual Data Provider.
* **D.** Copy the name to an Actionable List and use it from there.

**Đáp án đúng:** **C. Use the Unified Individual Data Provider.**

**Giải thích:**
Not every personalization need requires a Data Graph — a Data Graph is only truly necessary when you need to pull data from related objects, multi-level attributes, dynamic content, or flow logic. For a simple need like retrieving a single direct attribute (name) from Unified Individual, using the existing Unified Individual Data Provider is sufficient, with no need to build a new Data Graph.

**Giải thích (Tiếng Việt):**
Không phải mọi nhu cầu cá nhân hóa đều bắt buộc phải có Data Graph — Data Graph chỉ thực sự cần khi phải kéo dữ liệu từ object liên quan, thuộc tính nhiều tầng, dynamic content, hay logic trong flow. Với nhu cầu đơn giản là chỉ lấy một thuộc tính trực tiếp (tên) từ Unified Individual, dùng ngay Unified Individual Data Provider có sẵn là đủ, không cần dựng thêm Data Graph mới.

---

## Campaign Design, Flow Orchestration, and Content


### **Question 32**
**Câu hỏi:**
A company plans to deliver the following three offers within the same campaign:
*   **Offer A: VIP customers**
*   **Offer B: Dormant customers**
*   **Offer C: General customers**
Because each customer must receive **only one offer**, the company configures a Waterfall Segment with the following priority:
**1. VIP → 2. Dormant Customers → 3. General Customers**
Customer X qualifies for all three source segments when each segment is evaluated independently:
*   VIP → Qualifies
*   Dormant Customers → Qualifies
*   General Customers → Qualifies
The marketer explains that the Waterfall Segment assigns Customer X to VIP and also removes Customer X from the original Dormant Customers and General Customers segments.
Which statement is most accurate?

**Các phương án:**
* **A.** Correct. A Waterfall Segment removes records assigned to a higher-priority segment from the original lower-priority segments.
* **B.** Incorrect. Customer X is assigned to the highest-priority VIP group in the Waterfall Segment, but membership in the original source segments is not changed.
* **C.** Incorrect. Because Customer X qualifies for all three segments, the Waterfall Segment assigns Customer X to all three.
* **D.** Incorrect. A Waterfall Segment assigns customers starting with the lowest-priority segment, so Customer X is assigned to General Customers.

**Đáp án đúng:** **B. Customer X is assigned to the highest-priority VIP group in the Waterfall Segment, but membership in the original source segments is not changed.**

**Giải thích:**
A Waterfall Segment only determines which output group a customer who qualifies for multiple segments falls into, based on priority order — it does not remove that customer from the underlying original segments. Customer X qualifies for all three source segments, so they are only placed into the VIP output (highest priority), but if you look directly at the Dormant or General segments, X is still there.

**Giải thích (Tiếng Việt):**
Waterfall Segment chỉ quyết định một khách hàng đủ điều kiện ở nhiều segment sẽ rơi vào nhóm output nào theo thứ tự ưu tiên — nó không xóa khách hàng đó khỏi các segment gốc bên dưới. Khách hàng X đủ điều kiện cho cả ba segment nguồn nên chỉ được xếp vào output VIP (ưu tiên cao nhất), nhưng nếu xem trực tiếp segment Dormant hay General thì X vẫn nằm trong đó.

---

### **Question 33**
**Câu hỏi:**
A company is building a system to send emergency notifications to customers in areas affected by natural disasters.
The requirements are as follows:
*   An external disaster management system calls a Salesforce flow.
*   The affected **postal code** is passed when the flow is invoked.
*   The affected area changes for each disaster, so the company does not want to create predefined segments for each area.
*   When the flow starts, the current customer data in Data 360 must be evaluated against the postal code provided at runtime.
*   The same mechanism must be reusable with different postal codes.
The marketer proposes starting an Audience Flow from the external system and using the postal code provided at runtime to filter an existing segment.
What design should the consultant recommend?

**Các phương án:**
* **A.** Use an Audience Flow and dynamically add the postal code received from the external system to an existing segment at runtime.
* **B.** Precreate a standard segment for each postal code and have the external system specify the appropriate Segment ID when starting the Audience Flow.
* **C.** Use a Broadcast Flow and pass the postal code as a runtime input to evaluate Dynamic Segment conditions and determine the audience after the flow starts.
* **D.** Use an Automation Event-Triggered Flow to store the postal code received from the external system as an event and then search for a published segment that matches that value.

**Đáp án đúng:** **C. Use a Broadcast Flow and pass the postal code as a runtime input to evaluate Dynamic Segment conditions and determine the audience after the flow starts.**

**Giải thích:**
The key point is whether the recipient audience is known before the flow runs, or only determined dynamically after the flow starts, based on a runtime value. Since the affected area's postal code changes with each disaster and pre-built segments can't be created for every case, the appropriate solution is a Broadcast Flow combined with a Dynamic Segment evaluated against the postal code passed in at runtime — an Audience Flow, by contrast, assumes the audience (segment/list/campaign member) is already determined before the flow starts.

**Giải thích (Tiếng Việt):**
Điểm mấu chốt là xác định đối tượng nhận tin đã biết trước khi flow chạy, hay chỉ được xác định động sau khi flow bắt đầu dựa trên giá trị runtime. Vì mã bưu điện vùng bị ảnh hưởng thay đổi theo từng thảm họa và không thể dựng sẵn segment cho từng trường hợp, giải pháp phù hợp là Broadcast Flow kết hợp Dynamic Segment đánh giá theo mã bưu điện truyền vào lúc chạy — còn Audience Flow giả định đối tượng (segment/list/campaign member) đã được xác định sẵn từ trước khi flow bắt đầu.

---

### **Question 34**
**Câu hỏi:**
A company sends an order confirmation email immediately after an order is completed on its ecommerce site.
When the ecommerce system calls Salesforce, it can provide customer identification information along with the following values:
*   Order ID
*   Order Date
*   Total Amount
*   Shipping Method
In the future, the company plans to ingest order data into Data 360 and use order events for marketing use cases.
However, the current requirements are:
*   Send the order confirmation without waiting for order data to be ingested into Data 360.
*   Start processing when the ecommerce system completes the order.
*   Use the order information passed directly from the ecommerce system in the email.
*   There is no need to identify the recipient through a segment.
Which design most directly meets the current requirements?

**Các phương án:**
* **A.** Ingest the order data into Data 360 and start an Automation Event-Triggered Flow when the order event is detected.
* **B.** Have the ecommerce system invoke an On-Demand Flow and pass the order information as input values for the confirmation email.
* **C.** Create a Dynamic Segment from the order data and identify the customer who placed the order after starting a Broadcast Flow.
* **D.** Add the customer to a standard segment and immediately run an Audience Flow that retrieves the order information from segment attributes.

**Đáp án đúng:** **B. Have the ecommerce system invoke an On-Demand Flow and pass the order information as input values for the confirmation email.**

**Giải thích:**
An On-Demand Flow allows an external system to call directly into Salesforce and pass runtime data immediately — this fits here because the requirement is an instant response using data supplied by the ecommerce system, without waiting for order data to first be ingested into Data 360 (that scenario would call for an event-triggered flow, once the design actually moves in that direction in the future).

**Giải thích (Tiếng Việt):**
On-Demand Flow cho phép hệ thống bên ngoài gọi thẳng vào Salesforce và truyền dữ liệu runtime ngay lập tức — phù hợp ở đây vì yêu cầu là phản hồi tức thì bằng dữ liệu do hệ thống ecommerce cung cấp, mà không cần đợi dữ liệu đơn hàng được nạp vào Data 360 trước (việc đó mới cần đến event-triggered flow, khi thiết kế thực sự đi theo hướng đó trong tương lai).

---

### **Question 35**
**Câu hỏi:**
A company randomly distributes customers across three paths.
The configuration is:
*   Path A: 50%
*   Path B: 30%
*   Path C: 20%
*   Manual
*   Subset testing: Not used
The results for the first 10 customers are:
*   Path A: 7 customers
*   Path B: 2 customers
*   Path C: 1 customer
The marketer believes this indicates a configuration error.
What should the consultant explain?

**Các phương án:**
* **A.** Path Percentage guarantees an exact distribution of customers, so the configuration is incorrect.
* **B.** Path Experiment cannot be used with only 10 customers.
* **C.** The percentages are probabilistic targets, so individual assignment results do not have to exactly match the configured percentages.
* **D.** Manual requires all paths to use equal percentages.

**Đáp án đúng:** **C. The percentages are probabilistic targets, so individual assignment results do not have to exactly match the configured percentages.**

**Giải thích:**
Path Percentage splitting is probabilistic (each individual is assigned a path roughly based on a hash of their individual ID combined with the experiment ID), not an exact split. With a small sample like 10 customers, the observed result can deviate quite a bit from the configured percentages even though the system logic is working correctly.

**Giải thích (Tiếng Việt):**
Việc chia phần trăm theo Path Percentage mang tính xác suất (mỗi cá nhân được gán path gần như dựa trên hash của ID cá nhân kết hợp ID thử nghiệm), không phải một tỷ lệ chia chính xác tuyệt đối. Với mẫu nhỏ như 10 khách hàng, kết quả quan sát được có thể lệch khá xa so với tỷ lệ cấu hình dù logic hệ thống vẫn hoạt động đúng.

---

### **Question 36**
**Câu hỏi:**
A company uses **Automated** Path Experiment.
The configuration is:
*   Path A
*   Path B
*   Path C
*   Performance Metric: Email Link Clicks
*   Test Group: 20%
*   Duration: 48 hours
After 48 hours, even the path with the highest probability of outperforming all other paths has only **92% confidence**.
What happens next?

**Các phương án:**
* **A.** The path with the highest number of clicks is selected as the winner.
* **B.** The test duration is automatically extended until 100% confidence is reached.
* **C.** The configured Fallback Behavior is applied.
* **D.** The remaining 80% of the audience is distributed equally across all three paths.

**Đáp án đúng:** **C. The configured Fallback Behavior is applied.**

**Giải thích:**
Automated Path Experiment uses Bayesian-style confidence and requires at least 95% confidence that a path is genuinely outperforming the other paths before declaring a winner once the run time ends. Failing to reach that threshold (only 92% here) causes the configured Fallback Behavior to be applied, instead of simply picking the path with the highest click count.

**Giải thích (Tiếng Việt):**
Automated Path Experiment dùng độ tin cậy kiểu Bayesian và yêu cầu tối thiểu 95% độ tin cậy rằng một path thực sự vượt trội hơn các path còn lại thì mới công bố path thắng khi hết thời gian chạy. Không đạt ngưỡng đó (chỉ 92% ở đây) sẽ khiến Fallback Behavior đã cấu hình được áp dụng, thay vì đơn giản chọn path có số click cao nhất.

---

### **Question 37**
**Câu hỏi:**
A marketing team wants to use a Path Experiment to test 20% of its audience and then have a marketer determine the winner after reviewing both the experiment results and external in-store sales data.
The campaign runs every week.
The marketer proposes the following configuration:
*   Manual
*   Test a subset of your audience: Enabled
*   Run every week
What is the problem with this design?

**Các phương án:**
* **A.** Manual does not allow external data to be considered when choosing the winner.
* **B.** Manual does not support subset testing.
* **C.** Subset testing is limited to flows configured to run only once.
* **D.** Path Experiment cannot be used in scheduled flows.

**Đáp án đúng:** **C. Subset testing is limited to flows configured to run only once.**

**Giải thích:**
Subset testing (testing on a small portion of the audience first, then letting a user choose the winning path) only works with flows configured to run once — it is not compatible with a flow that runs repeatedly on a schedule, such as weekly.

**Giải thích (Tiếng Việt):**
Subset testing (thử trên một phần nhỏ đối tượng trước, để người dùng chọn path thắng) chỉ hoạt động với flow được cấu hình chạy một lần — không tương thích với flow chạy lặp lại theo lịch, ví dụ chạy hàng tuần.

---

### **Question 38**
**Câu hỏi:**
A Path Experiment is already active.
During the experiment, external sales data clearly shows that Path B is performing better than the other paths.
The marketer wants both customers who enter the experiment in the future and customers who are currently waiting to be sent to Path B.
What is the most appropriate action?

**Các phương án:**
* **A.** Stop the flow and create a new version with Path B set to 100%.
* **B.** Manually designate Path B as the Winning Path.
* **C.** Delete Paths A and C and reactivate the flow.
* **D.** Change the Test Group percentage to 100%.

**Đáp án đúng:** **B. Manually designate Path B as the Winning Path.**

**Giải thích:**
You can manually designate a Winning Path in the middle of an active experiment, without even needing to save a new flow version, and doing so routes both future audience members and those currently waiting in the experiment to that path.

**Giải thích (Tiếng Việt):**
Có thể chỉ định thủ công một Winning Path ngay giữa lúc thử nghiệm đang chạy, kể cả không cần lưu một phiên bản flow mới, và việc này sẽ điều hướng cả đối tượng mới lẫn những người đang chờ trong thử nghiệm về path đó.

---

### **Question 39**
**Câu hỏi:**
A company has multiple email addresses associated with customers unified through Identity Resolution.
For Activation, the company wants to select email addresses using the following priority:
1.   CRM
2.   Marketing Cloud Engagement
3.   Other sources
The administrator configures the **Source Priority Order** accordingly.
For the target Unified Individual, multiple Contact Point Email records from CRM, Marketing Cloud Engagement, and S3 are correctly associated.
The Data Graph used for Activation contains:
**Unified Individual**
→ **Unified Link Individual**
→ **Individual**
→ **Contact Point Email**
Identity Resolution and the Data Graph have both refreshed successfully. However, when Activation runs, the CRM email address is not consistently prioritized.
What should the consultant check **first**?

**Các phương án:**
* **A.** Whether the Reconciliation Rule for Email on Unified Individual is configured as Source Priority.
* **B.** Whether Contact Point Email in the Data Graph includes the Data Source used to identify the source of each email address.
* **C.** Whether the CRM Contact Point Email is selected as the Primary Email for the Unified Individual.
* **D.** Whether the S3 Contact Point Email has been excluded from the Identity Resolution Match Rule.

**Đáp án đúng:** **B. Whether Contact Point Email in the Data Graph includes the Data Source used to identify the source of each email address.**

**Giải thích:**
This is a situation where it's easy to confuse two different "source priority" concepts. Since multiple Contact Point Email records are correctly associated with the Unified Individual, and both Identity Resolution and the Data Graph have refreshed successfully, the most likely cause is that the Contact Point Email node in the Data Graph is missing the Data Source field — without that field, Activation has no way to know which email came from CRM, Marketing Cloud Engagement, or S3, so it cannot correctly apply the Source Priority Order.

**Giải thích (Tiếng Việt):**
Đây là tình huống dễ nhầm giữa hai khái niệm 'ưu tiên nguồn' khác nhau. Vì nhiều Contact Point Email đã được gắn đúng vào Unified Individual, và cả Identity Resolution lẫn Data Graph đều đã refresh thành công, khả năng cao là node Contact Point Email trong Data Graph thiếu trường Data Source — thiếu trường này thì Activation không có cách nào biết email nào đến từ CRM, từ Marketing Cloud Engagement, hay từ S3 để áp dụng đúng Source Priority Order.

---

### **Question 40**
**Câu hỏi:**
A company wants to use **only CRM Business Email addresses** as the destination email addresses for Activation.
Some customers do not have a CRM Business Email but have email addresses from other sources or with other Contact Point Types.
The company’s requirement is:
If no email address meets the specified criteria, do not fall back to another email address. It is acceptable to exclude that customer from the Activation.
Which Source Priority Order configuration best meets this requirement?

**Các phương án:**
* **A.** Set CRM Business Email as the highest priority and then configure Any as the fallback.
* **B.** Do not use Any, and limit the configuration to CRM Business Email only.
* **C.** Configure the Reconciliation Rule as Source Priority and set CRM as the highest-priority source.
* **D.** Change the representative email address on Unified Individual to the CRM value.

**Đáp án đúng:** **B. Do not use Any, and limit the configuration to CRM Business Email only.**

**Giải thích:**
To enforce using only CRM Business Email with no fallback, the Source Priority Order should list only that exact Data Source + Contact Point Type pair, and deliberately omit the "Any" option — if Any were added, the system could select a different email when no CRM Business Email exists, which would violate the requirement to accept excluding that customer from the Activation entirely.

**Giải thích (Tiếng Việt):**
Để bắt buộc chỉ dùng CRM Business Email và không có fallback, Source Priority Order chỉ nên liệt kê đúng cặp Data Source + Contact Point Type đó, và cố tình bỏ tùy chọn 'Any' — nếu thêm Any, hệ thống có thể chọn một email khác khi không có CRM Business Email, trái với yêu cầu là chấp nhận loại hẳn khách hàng đó ra khỏi Activation.

---

### **Question 41**
**Câu hỏi:**
A marketing team changes both an image and a CTA button in the same email based on customer interests.
Currently, the image and button are linked to the same Personalization Point.
The requirements have changed:
*   The team wants to retain the existing targeting rules.
*   Going forward, the rules for the image and button must be editable independently.
What is the most appropriate action?

**Các phương án:**
* **A.** Unlink the Personalization Point.
* **B.** Move the image and button to separate Workspaces.
* **C.** Delete the Default Variation.
* **D.** Duplicate the Data Graph.

**Đáp án đúng:** **A. Unlink the Personalization Point.**

**Giải thích:**
Components linked to the same Personalization Point share the same variations, targeting rules, and priority. When you unlink them, the Personalization Point is duplicated (each component keeps a copy of the current rules/priority), so each side can then be edited independently going forward.

**Giải thích (Tiếng Việt):**
Các thành phần được link chung một Personalization Point sẽ dùng chung variation, targeting rule và priority. Khi unlink, Personalization Point được nhân đôi (mỗi thành phần giữ một bản sao các rule/priority hiện có), từ đó mỗi bên có thể được chỉnh sửa độc lập về sau.

---

### **Question 42**
**Câu hỏi:**
An email contains the following three variations based on customer attributes:
*   Variation A: Loyalty Tier = Gold
*   Variation B: Purchased in Last 30 Days = True
*   Variation C: Region = Tokyo
A customer meets all three conditions.
The marketer believes that all three matching content variations will be displayed.
What actually happens?

**Các phương án:**
* **A.** All three variations are displayed.
* **B.** Only the most recently created variation is displayed.
* **C.** One variation is displayed based on the configured priority.
* **D.** The Default Variation is displayed whenever multiple conditions match.

**Đáp án đúng:** **C. One variation is displayed based on the configured priority.**

**Giải thích:**
When a recipient qualifies for multiple Dynamic Content variations, only **one** variation is displayed — chosen based on the configured priority order, rather than showing every variation that matches. The Default Variation is only used for the case where the recipient doesn't match any variation at all.

**Giải thích (Tiếng Việt):**
Khi một người nhận đủ điều kiện cho nhiều variation của Dynamic Content, chỉ **một** variation được hiển thị — lựa chọn dựa trên thứ tự ưu tiên đã cấu hình, chứ không hiển thị tất cả các variation khớp điều kiện. Default Variation chỉ dùng cho trường hợp người nhận không khớp bất kỳ variation nào.

---

### **Question 43**
**Câu hỏi:**
A company wants to display personalized product recommendations in emails using a Salesforce Personalization Recommender.
The Recommender has been successfully trained. The email also uses a Data Graph to personalize customer data.
However, when the marketer tries to use the existing Recommender in the email, it does not work as expected.
What should the consultant check **first**?

**Các phương án:**
* **A.** Whether the Recommender was trained using the same Data Graph that is used by the email.
* **B.** Whether the Data Graph used by the email was republished after the Recommender was trained.
* **C.** Whether the product data referenced by the Recommender is associated with every Unified Individual included in the email’s Data Graph.
* **D.** Whether the Data Graph used by the email was created after the Recommender finished training.

**Đáp án đúng:** **A. Whether the Recommender was trained using the same Data Graph that is used by the email.**

**Giải thích:**
A Recommender being successfully trained and an email having a Data Graph configured is not enough on its own — the Recommender must be trained on the **exact same** Data Graph that the email is using. When a Recommender works fine on its own but doesn't behave correctly in a specific email, the first thing to check is whether both sides are actually using the same Data Graph.

**Giải thích (Tiếng Việt):**
Recommender đã train thành công và email có cấu hình Data Graph vẫn chưa đủ — Recommender bắt buộc phải được train trên **đúng** Data Graph mà email đang sử dụng. Khi một Recommender đã hoạt động tốt riêng lẻ nhưng không chạy đúng trong một email cụ thể, điều đầu tiên cần kiểm tra là liệu hai bên có đang dùng chung một Data Graph hay không.

---

### **Question 44**
**Câu hỏi:**
An order confirmation email needs to display the following information retrieved from an external API:
*   Order Number
*   Total Amount
*   Shipping Information
*   Multiple Order Items
The number of order items varies by customer.
The marketer wants to pass this **structured order data** directly from a Flow to the email.
Which data source is most appropriate?

**Các phương án:**
* **A.** Unified Individual
* **B.** Offer
* **C.** Apex Class
* **D.** Activation

**Đáp án đúng:** **C. Apex Class**

**Giải thích:**
An Apex Class data source is well-suited to passing complex, structured data — such as a variable-length list of order line items — directly from flow logic into content, something that profile-oriented data providers or activation-based sources don't handle well.

**Giải thích (Tiếng Việt):**
Apex Class data source phù hợp để truyền dữ liệu có cấu trúc phức tạp — như danh sách sản phẩm trong đơn hàng với số lượng dòng thay đổi tùy khách hàng — trực tiếp từ logic flow vào nội dung, việc mà các data provider hướng theo hồ sơ khách hàng hay activation không đáp ứng tốt.

---

### **Question 45**
**Câu hỏi:**
A company sends an email when an order completion event occurs.
The email uses an Event Data Source to display information such as the order number and purchase amount.
After the email is published, the development team asks to switch the email to a different order event.
What is the most appropriate approach?

**Các phương án:**
* **A.** Directly replace the Event Data Source in the published email.
* **B.** Delete the Event Data Source and replace it with Unified Individual.
* **C.** Account for the fact that an Event Data Source cannot be deleted or replaced after the content is published, and use separate content for the new event.
* **D.** Add a second Event Data Source and give it a higher priority than the original event.

**Đáp án đúng:** **C. Account for the fact that an Event Data Source cannot be deleted or replaced after the content is published, and use separate content for the new event.**

**Giải thích:**
A piece of content can only be attached to a single Event Data Source, and once the content has been published, that Event Data Source can no longer be deleted or replaced. To switch to a different triggering event, separate content must be created — the published content cannot be edited directly.

**Giải thích (Tiếng Việt):**
Một nội dung chỉ có thể gắn một Event Data Source duy nhất, và một khi nội dung đã publish thì Event Data Source đó không thể xóa hay thay thế. Muốn chuyển sang một sự kiện kích hoạt khác, phải tạo nội dung riêng chứ không thể sửa trực tiếp nội dung đã publish.

---

### **Question 46**
**Câu hỏi:**
A company is creating product promotion content in Marketing Cloud Next.
The personalization requirements are:
*   Display a **single attribute value**, such as the customer’s name or membership tier, within the content.
*   Change the **entire hero banner** based on the customer’s membership tier.
*   Display multiple products associated with the customer using the **same repeating layout**.
*   If conditional processing becomes difficult to implement with standard components, use template-based personalization supported by Marketing Cloud Next.
Which combination of features should the consultant recommend?

**Các phương án:**
* **A.** Use Merge Fields for attribute values, Dynamic Content for changing the banner, Repeater for displaying multiple products, and Handlebars for template-based processing when needed.
* **B.** Use Dynamic Content for attribute values, Repeater for changing the banner, Merge Fields for displaying multiple products, and Handlebars for conditional processing.
* **C.** Use Merge Fields for both attribute values and banners, Dynamic Content for displaying multiple products, and Repeater for conditional processing.
* **D.** Implement everything with Handlebars because Handlebars is recommended as a replacement for Merge Fields, Dynamic Content, and Repeater.

**Đáp án đúng:** **A. Use Merge Fields for attribute values, Dynamic Content for changing the banner, Repeater for displaying multiple products, and Handlebars for template-based processing when needed.**

**Giải thích:**
Match the feature to the actual need: use a Merge Field for a single attribute value (name, membership tier); use Dynamic Content to swap out an entire content block/banner based on a targeting rule; use a Repeater to loop through a variable-length list of related records (such as products) using the same layout; and Handlebars is the option for processing that needs more flexibility than the standard components can provide.

**Giải thích (Tiếng Việt):**
Chọn đúng tính năng theo đúng nhu cầu: một giá trị thuộc tính đơn (tên, hạng thành viên) dùng Merge Field; thay đổi cả một khối nội dung/banner theo targeting rule dùng Dynamic Content; lặp lại một danh sách bản ghi liên quan có số lượng thay đổi (như sản phẩm) theo cùng một layout dùng Repeater; còn Handlebars là lựa chọn cho các xử lý cần linh hoạt hơn mà các thành phần chuẩn không đáp ứng được.

---

### **Question 47**
**Câu hỏi:**
A company wants to reuse an existing email template for another campaign.
The current email uses attributes from its configured data source in multiple Merge Fields.
The new campaign will use the same design but needs to retrieve customer attributes from a different data source.
The marketer assumes that changing the current data source will automatically remap the existing Merge Fields to fields with the same names in the new data source.
What should the consultant explain?

**Các phương án:**
* **A.** Changing the data source automatically remaps existing Merge Fields to attributes with the same API reference names.
* **B.** Delete the existing Merge Fields, change the data source, and then recreate the Merge Fields using the new data source.
* **C.** Unpublish the email first, and then change only the data source while retaining the existing Merge Fields.
* **D.** Add the new data source, and the existing Merge Fields will automatically search both data sources at runtime and use the available values.

**Đáp án đúng:** **B. Delete the existing Merge Fields, change the data source, and then recreate the Merge Fields using the new data source.**

**Giải thích:**
A Merge Field is permanently bound to a specific attribute at the time it's created — changing the email's data source does not automatically re-point existing Merge Fields to a same-named attribute in the new source. You must delete the old Merge Fields, change the data source, and then recreate the Merge Fields against the new source; unpublishing the email beforehand does not change this requirement.

**Giải thích (Tiếng Việt):**
Merge Field được gắn cố định với một thuộc tính cụ thể ngay từ khi tạo — đổi data source của email không tự động trỏ lại các Merge Field hiện có sang thuộc tính cùng tên ở nguồn mới. Phải xóa Merge Field cũ, đổi data source, rồi tạo lại Merge Field dựa trên nguồn mới; việc unpublish email trước đó không thay đổi được yêu cầu này.

---

### **Question 48**
**Câu hỏi:**
A team wants to delete a Marketing Workspace after a campaign has ended.
The Workspace is not the default Marketing Workspace, but it currently has:
*   Published content
*   Content-sharing relationships with another Workspace
What must the team do before deleting the Marketing Workspace?

**Các phương án:**
* **A.** Unpublish all content and remove the Workspace from both source and target sharing relationships.
* **B.** Unpublish all content. The sharing relationships are automatically removed when the Workspace is deleted.
* **C.** Remove only the sharing relationships. Published content is automatically unpublished when the Workspace is deleted.
* **D.** Delete all content and brands in the Workspace, and then make the Workspace the default.

**Đáp án đúng:** **A. Unpublish all content and remove the Workspace from both source and target sharing relationships.**

**Giải thích:**
A non-default Marketing Workspace cannot be deleted while it still has published content or sharing relationships (either as source or target) with another workspace — both conditions must be cleared (unpublish all content, remove it from every sharing relationship) before it can be deleted. The org's default workspace, however, can never be deleted under any circumstances.

**Giải thích (Tiếng Việt):**
Một Marketing Workspace không phải mặc định (non-default) không thể xóa khi vẫn còn nội dung đã publish hoặc còn quan hệ chia sẻ (dù là nguồn hay đích) với workspace khác — cả hai điều kiện đều phải được dọn sạch (unpublish toàn bộ nội dung, gỡ khỏi mọi quan hệ chia sẻ) trước khi xóa được. Riêng workspace mặc định của org thì không thể xóa trong bất kỳ trường hợp nào.

---

### **Question 49**
**Câu hỏi:**
A company is ending a landing page campaign.
After the campaign ends, customers who visit the existing URL should automatically be redirected to a new campaign page.
The marketer plans to unpublish the landing page first and then configure a URL Redirect.
What is the most appropriate approach?

**Các phương án:**
* **A.** The proposed sequence is correct.
* **B.** After unpublishing the page, edit the URL Alias and change it to the new page’s URL.
* **C.** Before unpublishing the page, deactivate the URL Alias and configure a URL Redirect.
* **D.** Move the existing published URL to the new landing page.

**Đáp án đúng:** **C. Before unpublishing the page, deactivate the URL Alias and configure a URL Redirect.**

**Giải thích:**
Unpublishing a landing page immediately deactivates its URL/URL Alias with no accompanying redirect mechanism. To route visitors to a different page, you must deactivate the URL Alias and configure a URL Redirect **before** unpublishing; doing it in the reverse order creates a window where visitors hit an error page or a generic page.

**Giải thích (Tiếng Việt):**
Unpublish một landing page sẽ lập tức làm URL/URL Alias của nó ngừng hoạt động mà không có cơ chế chuyển hướng nào đi kèm. Muốn đưa khách truy cập sang trang khác, phải deactivate URL Alias và cấu hình URL Redirect **trước khi** unpublish; làm ngược lại sẽ tạo ra khoảng thời gian khách truy cập gặp trang lỗi/trang chung chung.

---

## Agentforce and AI Innovation


### **Question 50**
**Câu hỏi:**
A company uses Marketing Cloud Next Growth Edition.
The marketing team has the following four requirements:
1.   Predict the time when each customer is most likely to open an email.
2.   Exclude false clicks caused by bots or security scans from analytics.
3.   Predict the optimal messaging frequency for each customer to avoid message fatigue.
4.   Use Agentforce to assist with campaign creation.
Which combination can be supported with the current Growth Edition **without purchasing additional licenses or changing editions**?

**Các phương án:**
* **A.** 1, 2, and 4
* **B.** 1, 3, and 4
* **C.** 2, 3, and 4
* **D.** 1, 2, 3, and 4

**Đáp án đúng:** **A. 1, 2, and 4**

**Giải thích:**
Growth Edition already includes Einstein Send Time Optimization, Einstein Metrics Guard, and Agentforce Campaign Creation, but Einstein Engagement Frequency is only available in Advanced Edition. So of the four requirements, only predicting email open time, filtering out bot-driven fake clicks, and Agentforce-assisted campaign creation are available immediately with Growth; optimizing send frequency is not.

**Giải thích (Tiếng Việt):**
Growth Edition đã bao gồm Einstein Send Time Optimization, Einstein Metrics Guard, và Agentforce Campaign Creation, nhưng Einstein Engagement Frequency chỉ có ở Advanced Edition. Vì vậy trong 4 yêu cầu, chỉ có dự đoán thời điểm mở email, lọc click giả từ bot, và hỗ trợ tạo campaign bằng Agentforce là dùng được ngay với Growth; riêng tối ưu tần suất gửi tin thì không.

---

### **Question 51**
**Câu hỏi:**
A company used Campaign Creation Agent to create a campaign.
Agentforce created the audience, content, and flow, and marketers later adjusted these assets for ongoing use.
After some time, the marketer decides that the campaign brief is no longer needed and wants to delete it. However, the company still wants to continue using the segments and content that have already been created.
What is the most appropriate explanation of the impact of deleting the brief?

**Các phương án:**
* **A.** The segments and content created by Agentforce are automatically deleted together with the brief.
* **B.** The segments and content can remain, but because the information in the brief is lost, Agentforce can no longer provide appropriate support for those assets.
* **C.** The segments and content remain, and Agentforce automatically reconstructs the brief from those assets, so there is no impact on future use.
* **D.** The brief is used only during campaign creation, so deleting it after the campaign has been created has no impact on Agentforce.

**Đáp án đúng:** **B. The segments and content can remain, but because the information in the brief is lost, Agentforce can no longer provide appropriate support for those assets.**

**Giải thích:**
A campaign brief is not just one-time input used to create assets — Agentforce also uses it as ongoing context to support the campaign afterward. Deleting the brief doesn't remove the segments or content that were created from it, but it does cause Agentforce to lose the context it needs to keep providing effective support for those assets.

**Giải thích (Tiếng Việt):**
Brief của campaign không chỉ là dữ liệu đầu vào một lần để tạo tài sản — Agentforce còn dùng nó làm ngữ cảnh liên tục để hỗ trợ campaign về sau. Xóa brief không làm mất segment hay nội dung đã được tạo ra từ đó, nhưng sẽ làm Agentforce mất đi ngữ cảnh cần thiết để tiếp tục hỗ trợ hiệu quả cho các tài sản này.

---

### **Question 52**
**Câu hỏi:**
A company has implemented Campaign Creation Agent.
The Marketing Cloud Next administrator confirms that Agentforce has been configured correctly, but marketer A does not see the Agentforce icon at the top of the screen.
Marketer B in the same org can see the icon.
Both users work in the same Business Unit and Marketing Workspace.
What should the consultant check **first**?

**Các phương án:**
* **A.** Whether marketer A has the Marketing Cloud Manager permission set and is registered as a member of the Business Unit.
* **B.** Whether marketer A has been granted access to the agent required to use Campaign Creation Agent.
* **C.** Whether marketer A has the Content Manager role in the Marketing Workspace.
* **D.** Whether marketer A has been added to the Business Unit as Marketer-Standard and can activate campaign flows.

**Đáp án đúng:** **B. Whether marketer A has been granted access to the agent required to use Campaign Creation Agent.**

**Giải thích:**
Campaign Creation Agent is an Employee Agent, meaning access is granted on a per-user basis, on top of the org-level Agentforce/Marketing Cloud Next configuration. Two users can be in the same Business Unit, same Marketing Workspace, and have the same permission set, yet still differ simply because one has been granted access to the agent and the other hasn't — this is the first thing to check when only one user can't see the Agentforce icon.

**Giải thích (Tiếng Việt):**
Campaign Creation Agent là một Employee Agent, nghĩa là quyền truy cập được cấp riêng cho từng người dùng, nằm trên cả cấu hình Agentforce/Marketing Cloud Next ở cấp org. Hai người dùng dù cùng Business Unit, cùng Marketing Workspace, cùng bộ quyền vẫn có thể khác nhau đơn giản vì một người đã được cấp quyền dùng agent còn người kia thì chưa — đây là điều cần kiểm tra đầu tiên khi chỉ một người không thấy icon Agentforce.

---

### **Question 53**
**Câu hỏi:**
A company sends a benefits email to customers when their loyalty tier changes to Gold.
Currently, the email contains a link to a product page, but the company wants to change the experience so that:
*   An email is sent when the customer changes to Gold.
*   Customers can reply directly to the email with questions about products or benefits.
*   After the reply, the conversation continues in a personalized way using purchase and return history.
*   The conversation can lead to next actions such as product recommendations or reservations.
The marketer believes that Agentforce should handle everything starting with the initial email.
Which design is most appropriate for Conversational Marketing?

**Các phương án:**
* **A.** Have Agentforce continuously monitor loyalty tier changes and send the email directly when it identifies a customer who becomes Gold.
* **B.** Use a Flow to send the initial email, and when the customer replies, hand the conversation over to Agentforce, which uses customer context from Data 360 to continue the conversation.
* **C.** Use a Flow to send the email and process replies using Flow decision logic. Use Data 360 only to personalize the initial email.
* **D.** Pass the Gold customer segment from Data 360 to Agentforce and have Agentforce directly manage both email delivery and the subsequent conversation.

**Đáp án đúng:** **B. Use a Flow to send the initial email, and when the customer replies, hand the conversation over to Agentforce, which uses customer context from Data 360 to continue the conversation.**

**Giải thích:**
Conversational Marketing divides the work between Flow and Agentforce instead of handing everything to Agentforce: a Flow sends the initial email based on an event (such as a tier change to Gold), and only once the customer replies is the conversation handed over to Agentforce — at that point Agentforce uses context from Data 360 (purchase and return history) to keep the conversation personalized and drive toward next actions such as product recommendations or reservations.

**Giải thích (Tiếng Việt):**
Conversational Marketing chia việc giữa Flow và Agentforce thay vì giao hết cho Agentforce: Flow gửi email khởi đầu dựa trên sự kiện (ví dụ hạng thành viên đổi thành Gold), và chỉ khi khách hàng phản hồi thì cuộc trò chuyện mới được chuyển cho Agentforce — lúc này Agentforce mới dùng ngữ cảnh từ Data 360 (lịch sử mua hàng, trả hàng) để duy trì trò chuyện cá nhân hóa và hướng tới các hành động tiếp theo như gợi ý sản phẩm hay đặt chỗ.

---

### **Question 54**
**Câu hỏi:**
A company uses Agentforce to answer customer questions about its products.
The legal and brand teams have the following requirements:
1.   Customer phone numbers and addresses must not be passed directly to an external LLM.
2.   AI responses should be grounded in internal product information and FAQs to reduce the risk of generating fabricated product information.
3.   Inappropriate or harmful generated content must be detected and blocked.
4.   The LLM provider must not retain prompts or responses.
Which combination of Einstein Trust Layer features correctly addresses these requirements?

**Các phương án:**
* **A.** 1 = Dynamic Grounding / 2 = Data Masking / 3 = Zero Data Retention / 4 = Toxicity Scorer
* **B.** 1 = Data Masking / 2 = Dynamic Grounding / 3 = Toxicity Scorer / 4 = Zero Data Retention
* **C.** 1 = Zero Data Retention / 2 = Toxicity Scorer / 3 = Dynamic Grounding / 4 = Data Masking
* **D.** 1 = Toxicity Scorer / 2 = Custom Guardrails / 3 = Data Masking / 4 = Dynamic Grounding

**Đáp án đúng:** **B. 1 = Data Masking / 2 = Dynamic Grounding / 3 = Toxicity Scorer / 4 = Zero Data Retention**

**Giải thích:**
Each Einstein Trust Layer feature addresses a distinct risk: Data Masking obscures/anonymizes PII before data reaches an external LLM; Dynamic Grounding feeds trusted internal data into the prompt to reduce fabricated information; Toxicity Scorer screens generated content to block harmful output; Zero Data Retention ensures the LLM provider does not retain prompts or responses.

**Giải thích (Tiếng Việt):**
Mỗi tính năng của Einstein Trust Layer giải quyết một rủi ro riêng: Data Masking che/ẩn danh PII trước khi dữ liệu tới LLM bên ngoài; Dynamic Grounding đưa dữ liệu nội bộ đáng tin cậy vào prompt để giảm hiện tượng bịa thông tin; Toxicity Scorer rà soát nội dung sinh ra để chặn nội dung có hại; Zero Data Retention đảm bảo nhà cung cấp LLM không lưu lại prompt hay câu trả lời.

---

### **Question 55**
**Câu hỏi:**
A company uses Agentforce for conversational marketing through email.
A customer replies to an email with the following question:
“I am past the return deadline for a product I purchased last month. Can I still receive a refund? I was given a special refund in a similar situation before.”
Agentforce can retrieve the following information about the customer from Data 360:
*   Purchase history
*   Previous return history
*   A previous exception in which a refund was issued
The company’s standard policy does not allow refunds after the return deadline, and no rule has been defined that allows Agentforce to independently approve exceptions.
What is the most appropriate action?

**Các phương án:**
* **A.** Because the previous exception exists in Data 360, use Dynamic Grounding to issue the same refund this time.
* **B.** Even though the previous exception can be identified from customer data, do not treat it as authorization for the current exception. Escalate the case for human judgment using Human-in-the-Loop.
* **C.** Add the customer’s previous return history to Custom Guardrails so that Agentforce can determine whether the refund should be approved.
* **D.** If Toxicity Scorer confirms that the customer’s message is acceptable, allow Agentforce to determine the refund based on the previous exception.

**Đáp án đúng:** **B. Even though the previous exception can be identified from customer data, do not treat it as authorization for the current exception. Escalate the case for human judgment using Human-in-the-Loop.**

**Giải thích:**
Agentforce being able to see that an exception happened before in Data 360 does not mean it is authorized to grant the same exception again on its own. Because the refund request falls outside standard policy and no rule authorizes the agent to decide this case independently, the correct handling is to use Human-in-the-Loop to escalate it for human judgment, rather than letting Agentforce infer approval from a historical fact.

**Giải thích (Tiếng Việt):**
Agentforce có thể nhìn thấy một ngoại lệ đã từng xảy ra trong Data 360 không có nghĩa là nó được phép tự ý cấp lại ngoại lệ tương tự. Vì yêu cầu hoàn tiền nằm ngoài chính sách chuẩn và không có quy tắc nào ủy quyền cho agent tự quyết định trường hợp này, cách xử lý đúng là dùng Human-in-the-Loop để chuyển cho con người xem xét, thay vì để Agentforce tự suy ra sự chấp thuận từ một dữ kiện lịch sử.

---

## Analytics and Performance Insights


### **Question 56**
**Câu hỏi:**
A company is analyzing the results of a new promotional campaign.
The marketing manager wants to:
*   Review the overall performance of the campaign.
*   Compare the performance of multiple content assets used in the campaign.
*   Access relevant performance information directly from the campaign when needed.
Reviewing an individual customer’s recent email open history from a Contact record is not part of the requirement.
Which analytics approach is most appropriate?

**Các phương án:**
* **A.** Customize the Email Engagement dashboard to consolidate campaign and content analytics into a single report.
* **B.** Use Marketing Performance Intelligence and review Campaign Performance and Content Performance based on the analysis required.
* **C.** Add Engagement Details to the campaign record and aggregate the activities of all campaign members.
* **D.** Use Deliverability to analyze successfully delivered emails by campaign and content.

**Đáp án đúng:** **B. Use Marketing Performance Intelligence and review Campaign Performance and Content Performance based on the analysis required.**

**Giải thích:**
This requirement calls for Marketing Performance Intelligence, using both Campaign Performance (an overall view of the campaign) and Content Performance (comparing individual content assets), accessible directly from the campaign record — not Email Engagement (raw email KPI metrics) or Engagement Details (recent per-individual activity), which don't serve the purpose of comparing campaign and content performance.

**Giải thích (Tiếng Việt):**
Yêu cầu ở đây cần Marketing Performance Intelligence với hai phần Campaign Performance (nhìn tổng thể cả campaign) và Content Performance (so sánh từng nội dung riêng lẻ), có thể truy cập ngay từ bản ghi campaign — chứ không phải Email Engagement (chỉ số KPI thô của email) hay Engagement Details (hoạt động gần đây theo từng cá nhân), vốn không phục vụ mục đích so sánh campaign với content.

---

### **Question 57**
**Câu hỏi:**
A company is rolling out the standard Marketing Cloud Next Email Engagement dashboard to its sales team.
The dashboard works correctly for the marketing team, but a sales manager cannot open it.
The administrator confirms that:
*   The sales manager has the permissions required to use Marketing Cloud Next.
*   Email engagement data is being generated correctly.
The sales team also wants to filter the dashboard using its own criteria and extend the analysis using standard CRM capabilities when necessary.
What should the consultant check **first**?

**Các phương án:**
* **A.** Access to the folder where the Email Engagement dashboard is stored.
* **B.** Whether the Tableau Next Included App Business User permission set is assigned.
* **C.** Whether Marketing Performance Intelligence has been reinstalled.
* **D.** Whether a Calculated Insight for Email Engagement has been published in Data 360.

**Đáp án đúng:** **A. Access to the folder where the Email Engagement dashboard is stored.**

**Giải thích:**
Standard dashboards/reports like Email Engagement run on top of ordinary Salesforce CRM reporting, so a user with sufficient Marketing Cloud Next permissions and correctly generated data can still fail to open the report/dashboard simply due to lacking access to the **folder** that contains it — this is the first thing to check when only one user, despite having similar permissions to others, cannot open it. Because it is a standard report, it can also be filtered/extended using ordinary CRM reporting tools.

**Giải thích (Tiếng Việt):**
Các dashboard/report chuẩn như Email Engagement chạy trên nền báo cáo CRM thông thường của Salesforce, nên một người dùng có đủ quyền Marketing Cloud Next và dữ liệu vẫn tồn tại đúng nhưng có thể vẫn không mở được report/dashboard chỉ vì thiếu quyền truy cập **thư mục (folder)** chứa nó — đây là điều cần kiểm tra đầu tiên khi chỉ một người dùng, dù được cấp quyền tương tự người khác, lại không mở được. Vì là report chuẩn, nó cũng có thể được lọc/mở rộng bằng công cụ báo cáo CRM thông thường.

---

### **Question 58**
**Câu hỏi:**
A company sends promotional emails for a new product using Marketing Cloud Next.
After the send, the marketer wants to distinguish between:
*   **Engagement**, such as whether recipients opened or clicked the email.
*   **Contribution to business outcomes**, such as whether recipients later completed an order or submitted a form.
The marketer reviews click data in the Email Engagement dashboard and assumes that the number of customers who clicked can simply be treated as the number of conversions.
What should the consultant explain?

**Các phương án:**
* **A.** Correct. Marketing Cloud Next records a conversion when a click occurs, so the Email Engagement click count should be used.
* **B.** Incorrect. Use the Conversion Analytics dashboard to analyze how emails contributed to outcomes such as completed orders or form submissions.
* **C.** Incorrect. Use Engagement Details to review each Contact’s activity and count every activity after a click as a conversion.
* **D.** Incorrect. Use Deliverability to calculate conversions based on the percentage of successfully delivered emails that were subsequently clicked.

**Đáp án đúng:** **B. Incorrect. Use the Conversion Analytics dashboard to analyze how emails contributed to outcomes such as completed orders or form submissions.**

**Giải thích:**
Engagement (opens, clicks) and conversion (whether it led to an actual business action such as placing an order or submitting a form) are tracked separately — a click should not be treated by default as a conversion. Conversion Analytics is the dashboard specifically designed to connect messages to business outcomes, using a 30-day attribution window and supporting First Touch/Last Touch models.

**Giải thích (Tiếng Việt):**
Engagement (mở, click) và conversion (có dẫn tới hành động kinh doanh thực sự như đặt hàng, điền form hay không) được theo dõi tách biệt — không nên mặc định coi một click là một conversion. Conversion Analytics là dashboard chuyên dùng để gắn kết các tin nhắn với kết quả kinh doanh, sử dụng cửa sổ quy đổi (attribution window) 30 ngày và hỗ trợ mô hình First Touch/Last Touch.

---

### **Question 59**
**Câu hỏi:**
A company uses Opportunity Influence to analyze how campaigns contribute to Closed Won opportunities.
Contact A is associated with Opportunity X as a Contact Role.
The following click history exists:
*   Campaign A: Email clicked 45 days before the opportunity was created.
*   Campaign B: SMS clicked 20 days before the opportunity was created.
*   Campaign C: Email clicked 5 days after the opportunity was created.
*   Campaign D: Email clicked 2 days after the opportunity became Closed Won.
Opportunity X later becomes Closed Won.
When using **First Touch**, which campaign receives 100% of the credit?

**Các phương án:**
* **A.** Campaign A
* **B.** Campaign B
* **C.** Campaign C
* **D.** Campaign D

**Đáp án đúng:** **B. Campaign B**

**Giải thích:**
Only interactions that fall within the Opportunity Influence window (30 days before the Opportunity was created through Closed Won) count, and this window includes both email clicks and SMS clicks. Here, Campaign A's click is too early (outside the window) and Campaign D's click happens after Closed Won (also outside the window), leaving only Campaign B and Campaign C eligible; under the First Touch model, the earliest eligible interaction — Campaign B — receives 100% of the credit.

**Giải thích (Tiếng Việt):**
Chỉ những tương tác nằm trong cửa sổ Opportunity Influence (30 ngày trước khi Opportunity được tạo cho tới khi Closed Won) mới được tính, và cửa sổ này bao gồm cả click email lẫn click SMS. Ở đây, click của Campaign A quá sớm (ngoài cửa sổ) và click của Campaign D xảy ra sau khi đã Closed Won (cũng ngoài cửa sổ), chỉ còn Campaign B và Campaign C đủ điều kiện; với mô hình First Touch, tương tác hợp lệ sớm nhất — chính là Campaign B — sẽ nhận trọn 100% credit.

---

### **Question 60**
**Câu hỏi:**
A company sent Email A and Email B as part of the same campaign.
The results are:
**Email A**
*   Sent: 10,000
*   Opened: 5,000
*   Clicked: 1,500
**Email B**
*   Sent: 8,000
*   Opened: 2,000
*   Clicked: 1,000
The marketer assumes that because Email A has more clicks, it also outperforms Email B across all click-related metrics.
Which explanation is most accurate?

**Các phương án:**
* **A.** Email A has both a higher email click rate and a higher Email Click-Through Rate than Email B.
* **B.** Email A has a higher email click rate, but Email B has a higher Email Click-Through Rate.
* **C.** Email B has a higher email click rate, but Email A has a higher Email Click-Through Rate.
* **D.** Email B has both a higher email click rate and a higher Email Click-Through Rate than Email A.

**Đáp án đúng:** **B. Email A has a higher email click rate, but Email B has a higher Email Click-Through Rate.**

**Giải thích:**
These two click metrics use different denominators, so one email can lead on one metric but trail on the other. Email A's click rate on sends (clicked ÷ sent) is 15% versus Email B's 12.5%, so A wins on the raw click rate; but Email A's Email Click-Through Rate (clicked ÷ opened) is only 30% while B's is 50%, showing that B actually converts openers into clickers more effectively, despite having fewer total clicks.

**Giải thích (Tiếng Việt):**
Hai chỉ số click này dùng mẫu số khác nhau nên một email có thể dẫn đầu chỉ số này nhưng thua chỉ số kia. Tỷ lệ click trên số gửi (clicked ÷ sent) của Email A là 15% so với 12.5% của Email B, nên A thắng về tỷ lệ click thô; nhưng Email Click-Through Rate (clicked ÷ opened) của A chỉ 30% trong khi B đạt 50%, cho thấy B thực ra chuyển đổi người đã mở thư thành click hiệu quả hơn, dù tổng số click ít hơn.

---