# Salesforce Certified Marketing Cloud Next Consultant (MC-Con-201) Exam Dumps

**Nguồn:** FreeCram (`https://www.freecram.com/Salesforce-certification/MC-Con-201-exam-questions.html`)

---

### **Question 1**
**Câu hỏi:**
A Marketing Cloud Next Consultant needs to track the number of emails and SMS messages sent and determine how many credits remain in their entitlement.
How should the consultant find this information?

**Các phương án:**
* **A.** Review the Consumption Cards in Digital Wallet.
* **B.** Build a custom report using the Data 360 harmonization logs.
* **C.** Navigate to Usage-Based Entitlements in Setup.

**Đáp án đúng:** **A. Review the Consumption Cards in Digital Wallet.**

**Giải thích:**
Digital Wallet Consumption Cards provide the appropriate operational view of messaging-credit consumption and remaining entitlement. Salesforce states that Digital Wallet displays consumption-based product information for Marketing Cloud Next, including Email and SMS Messaging Credits. Each Consumption Card includes key entitlement metrics such as Credits Consumed, Credits Remaining, Consumption Percentage, and entitlement expiration information. This gives the consultant a direct view of how much messaging capacity has been used and what remains without requiring custom analytics. Salesforce also documents that users can open a Consumption Card and choose *View Consumption Details* for additional usage information over time.

**Giải thích (Tiếng Việt):**
Các Consumption Card trong Digital Wallet cung cấp góc nhìn vận hành phù hợp về mức tiêu thụ credit nhắn tin và hạn mức còn lại. Salesforce nêu rõ rằng Digital Wallet hiển thị thông tin sản phẩm dựa trên mức tiêu thụ cho Marketing Cloud Next, bao gồm Email và SMS Messaging Credits. Mỗi Consumption Card bao gồm các chỉ số hạn mức quan trọng như Credits Consumed, Credits Remaining, Consumption Percentage, và thông tin về thời hạn hết hạn của entitlement. Điều này giúp consultant có cái nhìn trực tiếp về lượng dung lượng nhắn tin đã sử dụng và còn lại mà không cần xây dựng báo cáo phân tích tùy chỉnh. Salesforce cũng ghi nhận rằng người dùng có thể mở một Consumption Card và chọn *View Consumption Details* để xem thêm thông tin sử dụng theo thời gian.
*Study Guide Reference: Data Modeling, Identity Resolution and Segmentation # Data 360 Consumption-Based Entitlements # Digital Wallet Consumption Cards.*

---

### **Question 2**
**Câu hỏi:**
Northern Trail Outfitters (NTO) is designing a monthly 'Trail Rewards' email in Marketing Cloud Next. NTO needs to dynamically personalize the template using two data points:
* The number of 'Days Since Last Login' to nudge digital adoption
* The customer's current 'Loyalty Tier' based on their lifetime spend to apply the correct branding

To minimize Flex Credit consumption within their Digital Wallet, how should a Marketing Cloud Next Consultant configure the template?

**Các phương án:**
* **A.** Data stream formula for login days and Daily Batch calculated insight for the loyalty tier
* **B.** Streaming insight for login days and a data stream formula for the loyalty tier
* **C.** Daily Batch calculated insight for login days and a streaming insight for the loyalty tier

**Đáp án đúng:** **A. Data stream formula for login days and Daily Batch calculated insight for the loyalty tier**

**Giải thích:**
Option A applies the least computationally intensive feature appropriate to each requirement. "Days Since Last Login" is fundamentally a row-level derived value based on an existing login-date attribute, so a Data 360 data-stream formula can derive a supplemental field without requiring an analytical aggregation pipeline. Salesforce supports formula fields derived from other fields, functions, and operators during data-stream processing. "Loyalty Tier" based on lifetime spend, however, requires aggregation across potentially many transaction records for each customer. A batch calculated insight is designed for that type of multi-record calculation. Because the email is sent monthly, a daily batch calculation is adequate; there is no business need to pay the higher processing cost associated with streaming computation.

**Giải thích (Tiếng Việt):**
Phương án A áp dụng tính năng tốn ít tài nguyên tính toán nhất phù hợp với từng yêu cầu. "Days Since Last Login" về bản chất là một giá trị dẫn xuất ở cấp độ dòng dữ liệu (row-level) dựa trên một thuộc tính ngày đăng nhập đã có sẵn, vì vậy một data-stream formula trong Data 360 có thể tạo ra trường bổ sung này mà không cần đến một pipeline tổng hợp phân tích. Salesforce hỗ trợ các trường formula được dẫn xuất từ các trường, hàm và toán tử khác trong quá trình xử lý data stream. Tuy nhiên, "Loyalty Tier" dựa trên tổng chi tiêu trọn đời (lifetime spend) đòi hỏi phải tổng hợp qua có thể rất nhiều bản ghi giao dịch cho mỗi khách hàng. Một Daily Batch calculated insight được thiết kế riêng cho loại tính toán đa bản ghi này. Vì email được gửi hằng tháng, việc tính toán theo batch hằng ngày là đủ đáp ứng; không có nhu cầu nghiệp vụ nào đòi hỏi phải trả chi phí xử lý cao hơn gắn với tính toán streaming.
*Study Guide Reference: Data Modeling, Identity Resolution and Segmentation # Calculated Insights and Data Streams # Balancing Consumption with Streaming vs Batch Processing.*

---

### **Question 3**
**Câu hỏi:**
Northern Trail Outfitters collects customer data from multiple sources. Analysis shows that the First Name field is most consistently and accurately populated in the Salesforce CRM data source, while data from other systems is less reliable. When creating a Unified Individual profile, the Marketing Cloud Next Consultant must ensure the first name from the CRM is always used if available.
Which reconciliation rule should the consultant use?

**Các phương án:**
* **A.** Custom Reconciliation
* **B.** Source Sequence
* **C.** Most Frequent

**Đáp án đúng:** **B. Source Sequence**

**Giải thích:**
The correct reconciliation strategy is **Source Sequence** (also referred to as Source Priority in newer Salesforce documentation). This rule lets the consultant rank source systems from most trusted to least trusted when Data 360 must select a single representative value for a unified profile attribute. In this scenario, Salesforce CRM has already been identified as the authoritative source for First Name. The consultant therefore places the CRM source first in the reconciliation priority. When a CRM value exists, Data 360 selects that value instead of choosing one from a lower-priority ecommerce, loyalty, or external source.

**Giải thích (Tiếng Việt):**
Chiến lược reconciliation đúng là **Source Sequence** (còn được gọi là Source Priority trong tài liệu Salesforce mới hơn). Quy tắc này cho phép consultant xếp hạng các hệ thống nguồn từ đáng tin cậy nhất đến ít tin cậy nhất khi Data 360 phải chọn ra một giá trị đại diện duy nhất cho một thuộc tính trong unified profile. Trong tình huống này, Salesforce CRM đã được xác định là nguồn đáng tin cậy nhất cho First Name. Do đó, consultant đặt nguồn CRM lên vị trí ưu tiên hàng đầu trong reconciliation. Khi tồn tại giá trị từ CRM, Data 360 sẽ chọn giá trị đó thay vì chọn từ một nguồn ưu tiên thấp hơn như ecommerce, loyalty, hay nguồn bên ngoài khác.
*Study Guide Reference: Data Modeling, Identity Resolution and Segmentation # Identity Resolution # Reconciliation Rules.*

---

### **Question 4**
**Câu hỏi:**
A company is evaluating which Salesforce features require Marketing Cloud Next Advanced Edition versus the Growth Edition. The implementation team has a list of features they plan to use.
Which feature from their list mandates the use of Advanced Edition?

**Các phương án:**
* **A.** Creating account identity resolution rulesets
* **B.** Creating standard Salesforce reports and dashboards
* **C.** Creating content in the content builder

**Đáp án đúng:** **A. Creating account identity resolution rulesets**

**Giải thích:**
Among the available choices, Option A represents an Advanced-edition capability. Standard content creation is a core Marketing Cloud Next capability available in both Growth and Advanced editions (eliminating C). Standard Salesforce reporting likewise is not restricted to Advanced Edition (eliminating B). The edition distinction becomes critical for account-oriented marketing capabilities. Salesforce's implementation documentation identifies Account scoring and account identity resolution infrastructure as Advanced Edition functionality.

**Giải thích (Tiếng Việt):**
Trong số các phương án, phương án A là một năng lực thuộc Advanced Edition. Việc tạo nội dung tiêu chuẩn là năng lực cốt lõi của Marketing Cloud Next, có sẵn ở cả Growth Edition và Advanced Edition (loại C). Báo cáo Salesforce tiêu chuẩn cũng không bị giới hạn trong Advanced Edition (loại B). Sự khác biệt giữa các edition trở nên quan trọng đối với các năng lực marketing hướng theo Account. Tài liệu triển khai của Salesforce xác định Account scoring và hạ tầng account identity resolution là các chức năng thuộc Advanced Edition.
*Study Guide Reference: Platform Setup and Governance # Core Org Edition Requirements # Growth vs Advanced Edition Features.*

---

### **Question 5**
**Câu hỏi:**
Northern Trail Outfitters wants customers to reply directly to order notification emails with any questions.
Customer replies must be analyzed for intent and routed to an agent or a human representative while preserving the context of the interaction.
Which solution should a Marketing Cloud Next Consultant recommend?

**Các phương án:**
* **A.** Configure Reply Mail Management with Agentforce 360 to analyze replies and create cases for human escalations.
* **B.** Configure Conversational Email with Agentforce 360 and Digital Engagement to analyze and route customer replies.
* **C.** Use Engagement Scoring to analyze replies, then route using an automation event-triggered flow.

**Đáp án đúng:** **B. Configure Conversational Email with Agentforce 360 and Digital Engagement to analyze and route customer replies.**

**Giải thích:**
Conversational Email is explicitly designed for two-way email interactions in Marketing Cloud Next. Salesforce states that customers can reply directly to outbound emails and that the platform evaluates those replies to determine intent. The resulting conversation can then trigger automated actions, route to an Agentforce agent, or escalate to a human representative while maintaining the original email thread and conversation context. This solution integrates Conversational Email with Agentforce, Digital Engagement, Service Cloud, Omni-Channel, and Data 360.

**Giải thích (Tiếng Việt):**
Conversational Email được thiết kế rõ ràng cho các tương tác email hai chiều trong Marketing Cloud Next. Salesforce nêu rõ rằng khách hàng có thể trả lời trực tiếp các email gửi đi và nền tảng sẽ đánh giá các phản hồi đó để xác định ý định (intent). Cuộc hội thoại kết quả sau đó có thể kích hoạt các hành động tự động, định tuyến đến một Agentforce agent, hoặc chuyển lên (escalate) cho một đại diện con người, đồng thời vẫn duy trì luồng email gốc và ngữ cảnh cuộc hội thoại. Giải pháp này tích hợp Conversational Email với Agentforce, Digital Engagement, Service Cloud, Omni-Channel, và Data 360.
*Study Guide Reference: Agentforce and AI Innovation # Conversational Messaging # Conversational Email with Agentforce 360.*

---

### **Question 6**
**Câu hỏi:**
Northern Trail Outfitters needs to ingest continuous streams of web and mobile app interactions—such as page views, button clicks, and cart additions—into Data 360 in real time. The data must be immediately available for triggering real-time personalization flows.
Which feature should the Marketing Cloud Next Consultant implement?

**Các phương án:**
* **A.** Batch Data Streams with hourly sync intervals
* **B.** Web & Mobile SDK with Streaming Data Ingestion
* **C.** Standard Salesforce CRM Connector via Data Cloud Sync

**Đáp án đúng:** **B. Web & Mobile SDK with Streaming Data Ingestion**

**Giải thích:**
The Salesforce Web & Mobile SDK provides low-latency streaming event ingestion directly into Data 360. This enables real-time capture of user behavior (such as clicks, product views, and cart updates) which can immediately feed event-driven flows and Agentforce actions. Batch ingestion options (such as hourly syncs) introduce delays that make instant personalization impossible.

**Giải thích (Tiếng Việt):**
Salesforce Web & Mobile SDK cung cấp khả năng nạp (ingest) sự kiện dạng streaming với độ trễ thấp trực tiếp vào Data 360. Điều này cho phép thu thập hành vi người dùng theo thời gian thực (như click, xem sản phẩm, cập nhật giỏ hàng), từ đó có thể ngay lập tức cung cấp dữ liệu cho các event-driven flow và các hành động của Agentforce. Các phương án nạp dữ liệu theo batch (như đồng bộ hằng giờ) sẽ tạo ra độ trễ khiến việc cá nhân hóa tức thời trở nên bất khả thi.
*Study Guide Reference: Data Modeling, Identity Resolution and Segmentation # Data Ingestion # Web and Mobile SDK Streaming Data Ingestion.*

---

### **Question 7**
**Câu hỏi:**
A Marketing Cloud Next Consultant is setting up identity resolution rules for a B2B organization. The client wants to consolidate individual contacts who share the same corporate email domain and work at the same company address into unified Account-level profiles.
Which matching rule type should be configured?

**Các phương án:**
* **A.** Exact Match on Email Address and Fuzzy Match on Party Name
* **B.** Exact Match on Normalized Email Domain and Exact Match on Billing Address
* **C.** Match on Individual ID and Phone Number

**Đáp án đúng:** **B. Exact Match on Normalized Email Domain and Exact Match on Billing Address**

**Giải thích:**
For Account-level identity resolution, matching on normalized email domain (e.g. `@company.com`) combined with verified physical location parameters (such as Billing Address) aggregates contact records associated with the same business entity into a Unified Account profile. Matching on individual-level attributes alone (such as full email or personal phone number) resolves Individual profiles rather than corporate Account profiles.

**Giải thích (Tiếng Việt):**
Đối với identity resolution ở cấp độ Account, việc match theo normalized email domain (ví dụ `@company.com`) kết hợp với các tham số vị trí thực tế đã được xác thực (như Billing Address) sẽ gộp các bản ghi contact liên quan đến cùng một thực thể doanh nghiệp vào một Unified Account profile. Việc chỉ match theo các thuộc tính ở cấp độ cá nhân (như email đầy đủ hoặc số điện thoại cá nhân) sẽ tạo ra Individual profile chứ không phải Account profile của doanh nghiệp.
*Study Guide Reference: Data Modeling, Identity Resolution and Segmentation # Identity Resolution # Account-Level Matching Rules for B2B.*

---

### **Question 8**
**Câu hỏi:**
Northern Trail Outfitters wants to use Agentforce in Marketing Cloud Next to generate personalized email body content dynamically for each subscriber based on their recent purchase history and affinity score.
What is a key requirement for Agentforce to access and utilize this data during content generation?

**Các phương án:**
* **A.** The purchase history must be exported manually to Content Builder as a CSV asset.
* **B.** The Data 360 data model objects (DMOs) containing purchase history and affinity scores must be mapped and exposed to the Agentforce Grounding Context.
* **C.** A custom APEX trigger must be deployed to push data into the email template before send time.

**Đáp án đúng:** **B. The Data 360 data model objects (DMOs) containing purchase history and affinity scores must be mapped and exposed to the Agentforce Grounding Context.**

**Giải thích:**
Agentforce relies on Grounding to inject relevant enterprise context into generative prompts. In Marketing Cloud Next, this means purchase history and affinity scores stored in Data 360 Data Model Objects (DMOs) must be correctly mapped, related to the Individual DMO, and designated as grounding sources so Agentforce can securely reference them at runtime when composing email copy.

**Giải thích (Tiếng Việt):**
Agentforce dựa vào Grounding để đưa ngữ cảnh doanh nghiệp liên quan vào các prompt sinh nội dung (generative prompt). Trong Marketing Cloud Next, điều này có nghĩa là lịch sử mua hàng và affinity score được lưu trong các Data Model Object (DMO) của Data 360 phải được mapping đúng cách, liên kết với DMO Individual, và được chỉ định là các nguồn grounding để Agentforce có thể tham chiếu chúng một cách an toàn tại thời điểm chạy (runtime) khi soạn nội dung email.
*Study Guide Reference: Agentforce and AI Innovation # Content Generation # Grounding Agentforce with Data 360 DMOs.*

---

### **Question 9**
**Câu hỏi:**
A consultant is configuring a multi-step Flow in Marketing Cloud Next. The flow must wait for a customer to open an email within 48 hours before proceeding to send a follow-up SMS. If the customer does not open the email within 48 hours, the flow should branch to send a reminder email instead.
Which flow element should be used to implement this branching logic?

**Các phương án:**
* **A.** Decision Split with a Wait for Engagement element
* **B.** Random Split with an Assignment element
* **C.** Pause Element with a Batch Schedule

**Đáp án đúng:** **A. Decision Split with a Wait for Engagement element**

**Giải thích:**
The 'Wait for Engagement' element pauses the contact's path in the flow for a specified duration (e.g. 48 hours) or until a specific engagement event (such as an Email Open) is logged. A following Decision Split evaluates whether the engagement condition was met during the wait window and routes the contact along the appropriate path (SMS path if opened, reminder email path if the wait timer expires without an open).

**Giải thích (Tiếng Việt):**
Phần tử 'Wait for Engagement' tạm dừng đường đi (path) của contact trong flow trong một khoảng thời gian xác định (ví dụ 48 giờ) hoặc cho đến khi một sự kiện engagement cụ thể (như Email Open) được ghi nhận. Một Decision Split theo sau sẽ đánh giá xem điều kiện engagement có được đáp ứng trong khoảng thời gian chờ hay không, và định tuyến contact theo đường đi phù hợp (đường SMS nếu đã mở email, đường email nhắc nhở nếu hết thời gian chờ mà không có lượt mở).
*Study Guide Reference: Campaign Design, Flow Orchestration and Content # Flow Elements and Logic # Wait for Engagement and Decision Split.*

---

### **Question 10**
**Câu hỏi:**
Northern Trail Outfitters wants to ensure compliance with GDPR and CCPA regulations when processing customer data in Marketing Cloud Next. The legal team requires that when a customer submits a "Right to be Forgotten" (Data Deletion) request, all their personal data across Data 360 and unified profiles is permanently removed.
How should the consultant execute this requirement?

**Các phương án:**
* **A.** Manually delete the contact record from the Salesforce CRM source system only.
* **B.** Submit a Data Delete request via the Data 360 Privacy API or Data Privacy Center.
* **C.** Hide the customer's email address using a Data Stream Formula.

**Đáp án đúng:** **B. Submit a Data Delete request via the Data 360 Privacy API or Data Privacy Center.**

**Giải thích:**
To execute a compliant "Right to be Forgotten" request across Data 360, administrators must use the Data Privacy Center or trigger a delete request via the Data 360 Privacy API. This initiates a cascading deletion process that removes the individual's records from ingested source data streams, calculated insights, and unified profiles, ensuring full regulatory compliance across the entire data layer. Simply deleting the source CRM record does not automatically purge already-ingested data in Data 360.

**Giải thích (Tiếng Việt):**
Để thực hiện một yêu cầu "Right to be Forgotten" tuân thủ quy định trên toàn bộ Data 360, quản trị viên phải sử dụng Data Privacy Center hoặc kích hoạt một yêu cầu xóa (delete request) thông qua Data 360 Privacy API. Việc này khởi động một quy trình xóa theo kiểu lan tỏa (cascading), loại bỏ các bản ghi của cá nhân đó khỏi các data stream nguồn đã nạp, các calculated insight, và các unified profile, đảm bảo tuân thủ quy định đầy đủ trên toàn bộ lớp dữ liệu. Chỉ đơn thuần xóa bản ghi CRM ở nguồn sẽ không tự động xóa sạch dữ liệu đã được nạp vào Data 360 trước đó.
*Study Guide Reference: Consent # Consent and Compliance # Data Deletion and Right to be Forgotten Requests.*

---

### **Question 11**
**Câu hỏi:**
Northern Trail Outfitters creates a communication subscription named "Product Announcements" and associates it with both the Email and SMS channels. When reviewing the Communication Subscription Channel Type data model object (DMO), a developer finds two records for the subscription. How should a Marketing Cloud Next Consultant explain why two records were created?

**Các phương án:**
* **A.** The DMO creates one record for each contact point associated with the subscription.
* **B.** The DMO creates separate records for the subscription's Opt In and Opt Out consent statuses.
* **C.** The DMO creates a separate record for each communication subscription and channel combination.

**Đáp án đúng:** **C. The DMO creates a separate record for each communication subscription and channel combination.**

**Giải thích:**
The Communication Subscription Channel Type object represents the relationship between a particular Communication Subscription and an Engagement Channel Type. Salesforce defines it as the object that specifies the engagement channel that can be used for a given communication subscription. Therefore, if "Product Announcements" supports both Email and SMS, two subscription-channel relationships exist: Product Announcements + Email, and Product Announcements + SMS. Each combination requires its own Communication Subscription Channel Type record.

**Giải thích (Tiếng Việt):**
Đối tượng Communication Subscription Channel Type thể hiện mối quan hệ giữa một Communication Subscription cụ thể và một Engagement Channel Type. Salesforce định nghĩa đây là đối tượng chỉ định kênh engagement nào có thể được dùng cho một communication subscription nhất định. Vì vậy, nếu "Product Announcements" hỗ trợ cả Email và SMS, sẽ tồn tại hai mối quan hệ subscription-channel: Product Announcements + Email, và Product Announcements + SMS. Mỗi tổ hợp như vậy cần một bản ghi Communication Subscription Channel Type riêng.
*Study Guide Reference: Consent # Platform Consent Objects # Communication Subscription Channel Type.*

---

### **Question 12**
**Câu hỏi:**
A Marketing Cloud Next Consultant is implementing Marketing Cloud Next for a customer that currently stores all consent records in Salesforce CRM consent objects. The customer wants to understand how consent is managed in Marketing Cloud Next. What should the consultant explain about the relationship between the CRM consent model and the Marketing Cloud Next consent model?

**Các phương án:**
* **A.** The CRM consent objects are the source of truth for Marketing Cloud Next consent.
* **B.** The CRM consent objects are automatically synchronized with the Marketing Cloud Next consent model when Marketing Cloud Next is activated.
* **C.** The CRM consent model and the Marketing Cloud Next consent model are completely separate, and a custom process is required to keep them in sync.

**Đáp án đúng:** **C. The CRM consent model and the Marketing Cloud Next consent model are completely separate, and a custom process is required to keep them in sync.**

**Giải thích:**
Marketing Cloud Next has its own dedicated consent layer based on Communication Subscription Consent. Salesforce explicitly states that consent data stored in Salesforce CRM is separate from Marketing Cloud Next consent and isn't automatically recognized simply because Marketing Cloud Next has been activated. Consequently, an implementation that already maintains CRM consent must establish a supported synchronization process (e.g. via Salesforce Flows).

**Giải thích (Tiếng Việt):**
Marketing Cloud Next có lớp consent riêng của mình, dựa trên Communication Subscription Consent. Salesforce nêu rõ rằng dữ liệu consent được lưu trong Salesforce CRM là tách biệt với consent của Marketing Cloud Next và không tự động được nhận diện chỉ vì Marketing Cloud Next đã được kích hoạt. Do đó, một triển khai đã duy trì consent trong CRM từ trước phải thiết lập một quy trình đồng bộ hóa được hỗ trợ (ví dụ thông qua Salesforce Flows).
*Study Guide Reference: Consent # Consent Management Concepts # CRM Consent vs Marketing Cloud Next Consent.*

---

### **Question 13**
**Câu hỏi:**
A Marketing Cloud Next Consultant wants to use marketing agents to automate the generation of a new campaign, draft email content, and build an audience segment in the company's account. What is the best workflow for the consultant to use?

**Các phương án:**
* **A.** Use the Campaign Creation Agent to generate the campaign record, content, and audience criteria, and then use audience criteria in Segment Creation to build the segment.
* **B.** Use a custom agent configured with custom Prompt Builder and Data 360 actions to generate the campaign record, build the segment, and draft the content using a single prompt.
* **C.** Use the Campaign Agent to natively build the segment, draft the content, and generate the campaign record using a single prompt.

**Đáp án đúng:** **A. Use the Campaign Creation Agent to generate the campaign record, content, and audience criteria, and then use audience criteria in Segment Creation to build the segment.**

**Giải thích:**
Marketing Cloud Next provides purpose-built AI capabilities. The Campaign Creation Agent can draft a campaign brief, refine campaign concepts, generate campaign assets, and establish audience requirements. Audience generation is then completed through the dedicated Segment Creation capability, which translates natural-language audience requirements into Data 360 segment criteria.

**Giải thích (Tiếng Việt):**
Marketing Cloud Next cung cấp các năng lực AI được xây dựng chuyên biệt cho từng mục đích. Campaign Creation Agent có thể soạn bản brief chiến dịch, tinh chỉnh các ý tưởng chiến dịch, tạo ra các tài sản (asset) chiến dịch, và thiết lập các yêu cầu về đối tượng mục tiêu. Việc tạo đối tượng mục tiêu sau đó được hoàn tất thông qua năng lực Segment Creation chuyên biệt, giúp chuyển các yêu cầu về đối tượng viết bằng ngôn ngữ tự nhiên thành các tiêu chí segment trong Data 360.
*Study Guide Reference: Agentforce and AI Innovation # Campaign Automation # Campaign Creation Agent and Segment Creation.*

---

### **Question 14**
**Câu hỏi:**
Northern Trail Outfitters wants to provide its marketing team with a deeper understanding of email campaign performance. The marketing manager needs to create a custom report that details unsubscribe reasons and failed send statuses, leveraging the unified data model. Which component should the Marketing Cloud Next Consultant use to build this detailed report?

**Các phương án:**
* **A.** The Marketing Insights for Agentforce Sales dashboard
* **B.** A Lightning Report using the Marketing Performance Semantic Data Model
* **C.** A custom report type based on the Campaign Member object

**Đáp án đúng:** **B. A Lightning Report using the Marketing Performance Semantic Data Model**

**Giải thích:**
Salesforce's marketing reporting architecture provides semantic-model-backed report types that combine message-definition and engagement information into a unified reporting layer. The Marketing Performance Semantic Model specifically contains information about message send definitions and engagement data, allowing marketers to create detailed custom analytics.

**Giải thích (Tiếng Việt):**
Kiến trúc báo cáo marketing của Salesforce cung cấp các loại report được xây dựng dựa trên semantic model, kết hợp thông tin về message-definition và thông tin engagement thành một lớp báo cáo hợp nhất. Cụ thể, Marketing Performance Semantic Model chứa thông tin về các định nghĩa gửi tin nhắn (message send definitions) và dữ liệu engagement, cho phép marketer tạo ra các báo cáo phân tích chi tiết, tùy chỉnh.
*Study Guide Reference: Analytics and Performance Insights # Pre-Built Dashboards and Reports # Marketing Performance Semantic Data Model.*

---

### **Question 15**
**Câu hỏi:**
Which required fields should a Marketing Cloud Next Consultant configure in Data Graphs for personalization in email and SMS?

**Các phương án:**
* **A.** Individual ID from 'Individual' object, Email Address from 'Contact Point Email' object, Telephone Number from 'Contact Point Phone' object
* **B.** Unified Individual ID from 'Unified Individual' object, Email Address from 'Individual' object, Telephone Number from 'Individual Object'
* **C.** Unified Individual Link ID from 'Unified Individual Link' object, Email Address from 'Contact Point Email' object, Telephone Number from 'Contact Point Phone' object

**Đáp án đúng:** **A. Individual ID from 'Individual' object, Email Address from 'Contact Point Email' object, Telephone Number from 'Contact Point Phone' object**

**Giải thích:**
Salesforce specifically requires these fields in Data Graphs for Marketing Cloud Next personalization: Individual ID from the Individual object, Email Address from Contact Point Email, and Telephone Number from Contact Point Phone. These identifiers allow Marketing Cloud Next to resolve personalized profile information to the proper communication contact points when rendering email and SMS content.

**Giải thích (Tiếng Việt):**
Salesforce yêu cầu cụ thể các trường sau trong Data Graph để cá nhân hóa trong Marketing Cloud Next: Individual ID từ đối tượng Individual, Email Address từ Contact Point Email, và Telephone Number từ Contact Point Phone. Các định danh này cho phép Marketing Cloud Next phân giải thông tin hồ sơ cá nhân hóa đến đúng contact point tương ứng khi hiển thị nội dung email và SMS.
*Study Guide Reference: Data Modeling, Identity Resolution and Segmentation # Data Graphs # Required Fields for Personalization.*

---

### **Question 16**
**Câu hỏi:**
Northern Trail Outfitters operates with a central corporate marketing team and regional marketing teams in multiple Business Units. The corporate team creates approved email templates in a central enhanced CMS workspace. The regional teams report that they cannot access these corporate templates for their campaigns. They can only see content created within their own Business Unit's workspace.
What is the cause of this issue?

**Các phương án:**
* **A.** The regional users must be added as contributors to the enhanced CMS workspace.
* **B.** The content in an enhanced CMS workspace is related to its Business Unit by default.
* **C.** The corporate templates have not been published to the enhanced CMS workspace.

**Đáp án đúng:** **B. The content in an enhanced CMS workspace is related to its Business Unit by default.**

**Giải thích:**
Marketing Cloud Next Business Units establish organizational boundaries not only for data but also for marketing workspaces and content. Each Business Unit has one or more marketing workspaces assigned within its configuration. When Business Units are created, a default marketing CMS workspace is assigned to each unit. Consequently, content created inside the corporate Business Unit's workspace does not automatically become available to marketers working within other Business Units. Salesforce provides Common Assets specifically to solve cross-Business-Unit distribution: content can be posted to Common Assets, after which members of other Business Units can copy the approved asset into their own workspace.

**Giải thích (Tiếng Việt):**
Các Business Unit trong Marketing Cloud Next thiết lập ranh giới tổ chức không chỉ cho dữ liệu mà còn cho các marketing workspace và nội dung. Mỗi Business Unit có một hoặc nhiều marketing workspace được gán trong cấu hình của nó. Khi các Business Unit được tạo, một CMS workspace marketing mặc định sẽ được gán cho từng đơn vị. Do đó, nội dung được tạo bên trong workspace của Business Unit trung tâm (corporate) sẽ không tự động khả dụng cho các marketer làm việc trong các Business Unit khác. Salesforce cung cấp Common Assets chính là để giải quyết vấn đề phân phối nội dung xuyên Business Unit: nội dung có thể được đăng (post) lên Common Assets, sau đó các thành viên của các Business Unit khác có thể sao chép asset đã được phê duyệt vào workspace của riêng họ.
*Study Guide Reference: Platform Setup and Governance # Content and User Governance # Enhanced CMS Workspaces and Business Units.*

---

### **Question 17**
**Câu hỏi:**
Northern Trail Outfitters (NTO) wants to send a confirmation email immediately after a prospect submits a form on a landing page published in Marketing Cloud Next. NTO wants to personalize the email using the values entered in the submitted form.
Which data source should NTO use when configuring the email?

**Các phương án:**
* **A.** Event Data Provider
* **B.** Activation Data Provider
* **C.** Data Graph Data Provider

**Đáp án đúng:** **A. Event Data Provider**

**Giải thích:**
An Event Data Provider is appropriate because the email is triggered by a discrete event—specifically, a landing-page form submission—and must use values contained in that event payload. Salesforce categorizes Event as a supported Marketing Cloud Next personalization data source. A form submission can launch an Automation Event-Triggered Flow, and data associated with the triggering event can then be exposed to message content through the Event Data Provider (such as submitted first name, selected product, or form responses). Data Graph is intended for persistent profile and related Data 360 information, while Activation Data Provider is used when personalization attributes come from segment activation.

**Giải thích (Tiếng Việt):**
Event Data Provider phù hợp vì email này được kích hoạt bởi một sự kiện rời rạc cụ thể — chính là việc gửi form trên landing page — và cần sử dụng các giá trị chứa trong payload của sự kiện đó. Salesforce phân loại Event là một nguồn dữ liệu cá nhân hóa được hỗ trợ trong Marketing Cloud Next. Việc gửi form có thể khởi chạy một Automation Event-Triggered Flow, và dữ liệu liên quan đến sự kiện kích hoạt đó sau đó có thể được đưa vào nội dung tin nhắn thông qua Event Data Provider (chẳng hạn như tên gọi đã điền, sản phẩm đã chọn, hoặc các câu trả lời trong form). Data Graph được dùng cho thông tin hồ sơ (profile) lâu dài và các dữ liệu Data 360 liên quan khác, trong khi Activation Data Provider được dùng khi các thuộc tính cá nhân hóa đến từ việc activation một segment.
*Study Guide Reference: Campaign Design, Flow Orchestration and Content # Personalization Data Providers # Event Data Provider.*

---

### **Question 18**
**Câu hỏi:**
Northern Trail Outfitters just wrapped up its holiday campaign, which included several "gift-finder" forms that visitors could fill out on the website. The marketing manager wants a high-level overview of how all the forms performed, and needs to be able to filter the view by date and public title.
Where should they go to find this information?

**Các phương án:**
* **A.** Landing Page Engagement dashboard
* **B.** Forms Engagement dashboard
* **C.** Campaign Performance dashboard

**Đáp án đúng:** **B. Forms Engagement dashboard**

**Giải thích:**
The Forms Engagement dashboard is specifically designed to provide an aggregate view of Marketing Cloud Next form performance. Salesforce's Reporting in Marketing Cloud Next reference describes the Forms Engagement dashboard as a big-picture view of form KPIs that can be filtered by date, public title, and other attributes. The Landing Page Engagement dashboard instead measures page-level performance, while Campaign Performance provides higher-level cross-asset analysis.

**Giải thích (Tiếng Việt):**
Forms Engagement dashboard được thiết kế chuyên biệt để cung cấp cái nhìn tổng hợp về hiệu suất form trong Marketing Cloud Next. Tài liệu tham khảo Reporting in Marketing Cloud Next của Salesforce mô tả Forms Engagement dashboard là một góc nhìn tổng quan (big-picture) về các KPI của form, có thể lọc theo ngày, public title, và các thuộc tính khác. Ngược lại, Landing Page Engagement dashboard đo lường hiệu suất ở cấp độ trang (page-level), còn Campaign Performance cung cấp phân tích cấp cao hơn trên nhiều loại asset khác nhau.
*Study Guide Reference: Analytics and Performance Insights # Pre-Built Dashboards and Reports # Forms Engagement Dashboard.*

---

### **Question 19**
**Câu hỏi:**
Northern Trail Outfitters wants to build a promotional email. The email must display a personalized subject line based on the recipient's preferred language (stored as a field on the Contact), and show a dynamically repeated list of recommended products from a related custom data model object (DMO). The audience is a segment of Unified Individuals.
Which combination of personalization features should the Marketing Cloud Next Consultant configure?

**Các phương án:**
* **A.** Use a variation for the subject line, and a Repeater block linked to the Data Graph for the product list.
* **B.** Use a content variation on the email for each language, and an AMPscript reading from a marketing object for the product list.
* **C.** Use a merge field from the Data Graph for the subject line, and a Repeater block linked to the Data Graph for the product list.

**Đáp án đúng:** **A. Use a variation for the subject line, and a Repeater block linked to the Data Graph for the product list.**

**Giải thích:**
This requirement combines conditional content selection with one-to-many repeated data. For the subject line, a variation with targeting rules based on the customer's preferred language ensures each language receives the proper localized subject line. For the recommended-product list, a Repeater block connected to a Data Graph attribute containing related records is the native solution to display a series of items dynamically.

**Giải thích (Tiếng Việt):**
Yêu cầu này kết hợp việc lựa chọn nội dung có điều kiện với dữ liệu lặp lại kiểu một-nhiều (one-to-many). Đối với dòng tiêu đề (subject line), một variation với các quy tắc targeting dựa trên ngôn ngữ ưa thích của khách hàng sẽ đảm bảo mỗi ngôn ngữ nhận được đúng subject line đã bản địa hóa. Đối với danh sách sản phẩm đề xuất, một Repeater block kết nối với một thuộc tính Data Graph chứa các bản ghi liên quan là giải pháp gốc (native) để hiển thị một chuỗi các mục một cách linh hoạt.
*Study Guide Reference: Campaign Design, Flow Orchestration and Content # Personalization Methods # Content Variations and Repeaters.*

---

### **Question 20**
**Câu hỏi:**
Northern Trail Outfitters is launching a Conversational Email campaign and needs to ensure that when a customer replies to the promotional email, Agentforce immediately picks up the thread to answer product questions.
How should the Marketing Cloud Next Consultant configure the flow to route these inbound replies to assign the conversation?

**Các phương án:**
* **A.** Create a record-triggered flow that triggers on Email Message.
* **B.** Create an Omni-Channel flow that triggers on Inbound Message.
* **C.** Create a platform event-triggered flow that triggers on an Inbound Message Event.

**Đáp án đúng:** **B. Create an Omni-Channel flow that triggers on Inbound Message.**

**Giải thích:**
Omni-Channel routing is the Salesforce architecture used to assign inbound conversations to Agentforce Service Agents or human service representatives. Conversational Email integrates Marketing Cloud Next with Agentforce and Service Cloud so customer replies remain within the same conversation thread and are routed appropriately via Omni-Channel flows that trigger on Inbound Message.

**Giải thích (Tiếng Việt):**
Omni-Channel routing là kiến trúc của Salesforce dùng để gán các cuộc hội thoại đến (inbound) cho các Agentforce Service Agent hoặc các đại diện dịch vụ con người. Conversational Email tích hợp Marketing Cloud Next với Agentforce và Service Cloud để các phản hồi của khách hàng vẫn nằm trong cùng một luồng hội thoại và được định tuyến phù hợp thông qua các Omni-Channel flow được kích hoạt khi có Inbound Message.
*Study Guide Reference: Agentforce and AI Innovation # Conversational Messaging # Omni-Channel Routing for Conversational Email.*

---

### **Question 21**
**Câu hỏi:**
A Marketing Cloud Next Consultant is provisioning a new Marketing Cloud Next Environment. When the consultant clicks "Deploy" for the Sales Data Kit in the Setup Assistant, the deployment fails.
What is the most likely cause?

**Các phương án:**
* **A.** The org does not have an active Identity Resolution ruleset running for the Individual object.
* **B.** The consultant needs to create a CRM Connector within Data 360 before the guided deployment can complete.
* **C.** The consultant lacks the required profile and permission sets.

**Đáp án đúng:** **B. The consultant needs to create a CRM Connector within Data 360 before the guided deployment can complete.**

**Giải thích:**
A Salesforce CRM connector in Data 360 is a foundational prerequisite for bringing CRM data into Marketing Cloud Next. Salesforce's setup documentation lists creating a Salesforce CRM connector as one of the required tasks during initial Marketing Cloud Next configuration. The Sales Data Kit then deploys CRM data streams for objects such as Accounts, Contacts, Leads, and Opportunities. An Identity Resolution ruleset isn't required before deploying the Sales Data Kit; in fact, deploying the Sales Data Kit provides a faster path to subsequently building Identity Resolution rulesets. Therefore, before deploying the Sales Data Kit, the consultant should ensure Data 360 is enabled and its Salesforce CRM connector has been established.

**Giải thích (Tiếng Việt):**
Một CRM connector của Salesforce trong Data 360 là điều kiện tiên quyết nền tảng để đưa dữ liệu CRM vào Marketing Cloud Next. Tài liệu setup của Salesforce liệt kê việc tạo một Salesforce CRM connector là một trong những tác vụ bắt buộc trong quá trình cấu hình ban đầu của Marketing Cloud Next. Sau đó, Sales Data Kit sẽ triển khai các data stream CRM cho các đối tượng như Accounts, Contacts, Leads, và Opportunities. Một Identity Resolution ruleset không phải là điều kiện bắt buộc trước khi triển khai Sales Data Kit; trên thực tế, việc triển khai Sales Data Kit lại tạo ra một con đường nhanh hơn để sau đó xây dựng các Identity Resolution ruleset. Do đó, trước khi triển khai Sales Data Kit, consultant nên đảm bảo Data 360 đã được bật và CRM connector của Salesforce đã được thiết lập.
*Study Guide Reference: Platform Setup and Governance # Data 360 Provisioning # Marketing Data Kit Installation Prerequisites.*

---

### **Question 22**
**Câu hỏi:**
Northern Trail Outfitters (NTO) wants to include a list of purchased products in an order confirmation email. The order includes the product name, image URL, and price for each item in the order.
How should NTO display all of the purchased products in the email?

**Các phương án:**
* **A.** Create variations in the email for each product and configure targeting rules based on the order data.
* **B.** Add a Repeater component to the email and configure the Repeater Source to use the order data.
* **C.** Use AMPscript to retrieve the order data as a rowset and loop through the records to render each product.

**Đáp án đúng:** **B. Add a Repeater component to the email and configure the Repeater Source to use the order data.**

**Giải thích:**
A Repeater component is specifically designed for displaying a variable-length collection of related items within a Marketing Cloud Next email. Salesforce provides examples such as products, recent order updates, upcoming events, and promotions. The repeater connects to a supported collection data source—such as event data or a Data Graph attribute—and repeats its nested components once for every item returned. For the order confirmation, the consultant can use the collection of purchased line items as the Repeater Source. Inside the repeater, nested text and image components use merge fields for Product Name, Image URL, and Price. Content variations solve conditional content-selection problems, not one-to-many row iteration. AMPscript is also unnecessary because Marketing Cloud Next provides the native Repeater capability for this requirement.

**Giải thích (Tiếng Việt):**
Một Repeater component được thiết kế chuyên biệt để hiển thị một tập hợp các mục liên quan có độ dài thay đổi bên trong một email của Marketing Cloud Next. Salesforce đưa ra các ví dụ như sản phẩm, cập nhật đơn hàng gần đây, sự kiện sắp tới, và khuyến mãi. Repeater kết nối với một nguồn dữ liệu dạng tập hợp (collection) được hỗ trợ — chẳng hạn như dữ liệu sự kiện hoặc một thuộc tính Data Graph — và lặp lại các component lồng bên trong nó cho từng mục được trả về. Đối với email xác nhận đơn hàng, consultant có thể sử dụng tập hợp các dòng sản phẩm đã mua làm Repeater Source. Bên trong repeater, các component văn bản và hình ảnh lồng bên trong sử dụng merge field cho Product Name, Image URL, và Price. Content variation giải quyết các vấn đề lựa chọn nội dung có điều kiện, chứ không phải việc lặp qua nhiều dòng dữ liệu theo kiểu một-nhiều. AMPscript cũng không cần thiết vì Marketing Cloud Next đã cung cấp sẵn năng lực Repeater gốc (native) cho yêu cầu này.
*Study Guide Reference: Campaign Design, Flow Orchestration and Content # Personalization Methods # Repeaters for Order Data.*

---

### **Question 23**
**Câu hỏi:**
Northern Trail Outfitters (NTO) wants to design an event registration experience in Marketing Cloud Next. NTO asks for a call-to-action (CTA) button in an email that sends visitors to the registration form.
How should the Marketing Cloud Next Consultant create the registration form?

**Các phương án:**
* **A.** Publish the form as standalone content and set the CTA link to open the form URL.
* **B.** Copy the form code snippet and add it to an HTML component in the email.
* **C.** Add the form component to a landing page and set the CTA link to open the landing page URL.

**Đáp án đúng:** **C. Add the form component to a landing page and set the CTA link to open the landing page URL.**

**Giải thích:**
Marketing Cloud Next forms are designed to be presented through landing pages. Salesforce explicitly states that marketers create a form and add it as a component to a landing page. The landing page supplies the publicly accessible URL that can then be promoted through email, web, or other channels. Therefore, NTO should create the event-registration form, associate it with the appropriate processing flow, place the form on a Marketing Cloud Next landing page, publish the landing page, and configure the email CTA to point to the page's public URL. A form isn't intended to function as a standalone public web asset independently of a landing page. Customers can't view a form until it's placed on a landing page that is published and has an active URL alias.

**Giải thích (Tiếng Việt):**
Các form trong Marketing Cloud Next được thiết kế để hiển thị thông qua landing page. Salesforce nêu rõ rằng marketer tạo một form và thêm nó như một component vào một landing page. Landing page cung cấp URL công khai có thể truy cập được, sau đó có thể được quảng bá qua email, web, hoặc các kênh khác. Vì vậy, NTO nên tạo form đăng ký sự kiện, gắn nó với flow xử lý phù hợp, đặt form đó lên một landing page của Marketing Cloud Next, publish landing page, và cấu hình CTA của email trỏ đến URL công khai của trang đó. Một form không được thiết kế để hoạt động như một tài sản web công khai độc lập, tách rời khỏi landing page. Khách hàng không thể xem một form cho đến khi nó được đặt trên một landing page đã được publish và có URL alias đang hoạt động.
*Study Guide Reference: Campaign Design, Flow Orchestration and Content # Landing Pages # Forms and Landing Page Components.*

---

### **Question 24**
**Câu hỏi:**
Employees at an online retailer want to use AI to gain insights into existing business accounts and identify buyer group members to nurture.
Which Marketing Cloud Next Agent should they deploy?

**Các phương án:**
* **A.** Agentforce Employee
* **B.** Account Discovery
* **C.** Segment Creation

**Đáp án đúng:** **B. Account Discovery**

**Giải thích:**
Account Discovery is the purpose-built Marketing Cloud Next agent for examining existing business accounts and helping marketers identify additional people who may belong to relevant buyer groups. Salesforce lists several standard actions associated specifically with the Account Discovery agent, including Get Marketing Scores, Get Recent Activities, Summarize Conversations, and Find New Buyer Group Members. Those capabilities directly match this scenario: employees need account-level intelligence and want to discover additional stakeholders who can be nurtured. Agentforce Employee is a broader employee-facing Agentforce capability rather than the specialized marketing agent. Segment Creation addresses a different requirement: translating audience descriptions into Data 360 segmentation criteria.

**Giải thích (Tiếng Việt):**
Account Discovery là agent Marketing Cloud Next được xây dựng chuyên biệt để xem xét các business account hiện có và giúp marketer xác định thêm những người có thể thuộc các buyer group liên quan. Salesforce liệt kê một số hành động tiêu chuẩn gắn riêng với agent Account Discovery, bao gồm Get Marketing Scores, Get Recent Activities, Summarize Conversations, và Find New Buyer Group Members. Các năng lực đó khớp trực tiếp với tình huống này: nhân viên cần thông tin tình báo (intelligence) ở cấp độ account và muốn khám phá thêm các bên liên quan có thể được nuôi dưỡng (nurture). Agentforce Employee là một năng lực Agentforce hướng đến nhân viên nói chung, có phạm vi rộng hơn, chứ không phải agent marketing chuyên biệt. Segment Creation giải quyết một yêu cầu khác: chuyển các mô tả đối tượng mục tiêu thành các tiêu chí phân khúc (segmentation) trong Data 360.
*Study Guide Reference: Agentforce and AI Innovation # Marketing Agents # Account Discovery Agent.*

---

### **Question 25**
**Câu hỏi:**
Northern Trail Outfitters (NTO) needs to export a list of all the individuals who clicked on a link in its 'Back to School' campaign along with email and phone number.
Which approach should NTO use to accomplish this?

**Các phương án:**
* **A.** Click the Analytics tab and build a report using the Marketing Performance Semantic Model report type.
* **B.** Navigate to the Campaign tab and export the data directly from the dashboard on the Campaign record.
* **C.** Open the Marketing Performance tab and filter for the 'Back to School' campaign to view and export individual-level engagement data.

**Đáp án đúng:** **A. Click the Analytics tab and build a report using the Marketing Performance Semantic Model report type.**

**Giải thích:**
A custom Analytics report using the Marketing Performance Semantic Model is the appropriate solution when NTO needs detailed, exportable engagement information rather than only aggregated campaign KPIs. Salesforce defines the Marketing Performance Semantic Model as a semantic layer containing information about message send definitions and engagement data. Email engagement includes events such as sends, deliveries, opens, bounces, clicks, and unsubscribes. By creating a custom report, NTO can filter the engagement data to the Back to School campaign and specifically to click events, then include the relevant profile/contact attributes available through the reporting model and export the resulting rows. Campaign-record dashboards are primarily designed for summarized performance visualization and don't provide the same flexible row-level reporting/export capability.

**Giải thích (Tiếng Việt):**
Một báo cáo Analytics tùy chỉnh sử dụng Marketing Performance Semantic Model là giải pháp phù hợp khi NTO cần thông tin engagement chi tiết, có thể xuất ra, chứ không chỉ là các KPI chiến dịch đã được tổng hợp. Salesforce định nghĩa Marketing Performance Semantic Model là một lớp semantic chứa thông tin về các định nghĩa gửi tin nhắn và dữ liệu engagement. Email engagement bao gồm các sự kiện như gửi (sends), gửi thành công (deliveries), mở (opens), bị trả lại (bounces), click, và hủy đăng ký (unsubscribes). Bằng cách tạo một báo cáo tùy chỉnh, NTO có thể lọc dữ liệu engagement theo chiến dịch Back to School và cụ thể theo các sự kiện click, sau đó thêm các thuộc tính profile/contact liên quan có sẵn qua mô hình báo cáo, rồi xuất các dòng dữ liệu kết quả. Các dashboard trên bản ghi chiến dịch chủ yếu được thiết kế để trực quan hóa hiệu suất đã tổng hợp và không cung cấp khả năng báo cáo/xuất dữ liệu ở cấp độ dòng linh hoạt tương tự.
*Study Guide Reference: Analytics and Performance Insights # Pre-Built Dashboards and Reports # Marketing Performance Semantic Data Model.*

---

### **Question 26**
**Câu hỏi:**
Northern Trail Outfitters contracts a London agency to create assets and deploy email campaigns exclusively for the EMEA region, which is managed in a dedicated EMEA Business Unit. The agency users have been provisioned with the Marketing Cloud Manager permission set.
How should the Marketing Cloud Next Consultant grant the agency users the required access?

**Các phương án:**
* **A.** Add the agency users to the EMEA Business Unit with the Marketer ReadOnly role.
* **B.** Add the agency users to the EMEA Data Space with the Data 360 Marketing Manager permission set.
* **C.** Add the agency users to the EMEA Business Unit with the Marketer Standard role.

**Đáp án đúng:** **C. Add the agency users to the EMEA Business Unit with the Marketer Standard role.**

**Giải thích:**
The agency users need the Marketer-Standard Business Unit role because their responsibilities include both creating marketing assets and deploying campaigns. Salesforce states that users with the Marketing Cloud Admin or Marketing Cloud Manager permission set can be added to a Business Unit as Marketer-Standard members. These users receive the Content Manager role in the Business Unit's marketing workspace, allowing them to create, edit, view, and publish content. They can also activate campaign flows in that Business Unit. Marketer-ReadOnly is insufficient because Salesforce explicitly states that ReadOnly members can't activate campaigns and don't receive access to the Business Unit's marketing workspaces. Adding users directly to the Data Space isn't the proper Marketing Cloud Next access-governance model. Business Unit membership automatically grants access to its mapped Data Space according to the Business Unit architecture.

**Giải thích (Tiếng Việt):**
Người dùng của agency cần vai trò Marketer-Standard trong Business Unit vì trách nhiệm của họ bao gồm cả việc tạo asset marketing lẫn triển khai (deploy) chiến dịch. Salesforce nêu rõ rằng người dùng có permission set Marketing Cloud Admin hoặc Marketing Cloud Manager có thể được thêm vào một Business Unit với tư cách thành viên Marketer-Standard. Những người dùng này nhận được vai trò Content Manager trong marketing workspace của Business Unit, cho phép họ tạo, chỉnh sửa, xem, và publish nội dung. Họ cũng có thể kích hoạt (activate) các campaign flow trong Business Unit đó. Marketer-ReadOnly không đủ vì Salesforce nêu rõ rằng thành viên ReadOnly không thể kích hoạt chiến dịch và không được cấp quyền truy cập vào các marketing workspace của Business Unit. Việc thêm người dùng trực tiếp vào Data Space không phải là mô hình quản trị truy cập (access-governance) đúng đắn của Marketing Cloud Next. Việc là thành viên của một Business Unit sẽ tự động cấp quyền truy cập vào Data Space được mapping với nó, theo đúng kiến trúc Business Unit.
*Study Guide Reference: Platform Setup and Governance # Content and User Governance # Business Unit Roles for Agency Users.*

---

### **Question 27**
**Câu hỏi:**
Northern Trail Outfitters is creating an ongoing promotional email campaign targeting its entire global audience.
Which feature should a Marketing Cloud Next Consultant suggest to maximize individual engagement by achieving higher inbox placement?

**Các phương án:**
* **A.** Send Time Optimization
* **B.** Engagement Frequency
* **C.** Engagement Scoring

**Đáp án đúng:** **A. Send Time Optimization**

**Giải thích:**
Einstein Send Time Optimization (STO) is designed to determine the best time to deliver an email to each individual based on predicted engagement behavior. Salesforce describes STO as a predictive AI capability that analyzes historical data and estimates the send time at which each subscriber is most likely to engage. This makes it the appropriate feature when a global campaign needs individualized delivery timing rather than one fixed send time for the whole audience. Engagement Frequency addresses a different optimization problem—it determines how frequently a customer should receive email and is primarily intended to reduce fatigue and unsubscribes caused by over-messaging. Engagement Scoring predicts behaviors such as likelihood to open, click, or unsubscribe, allowing marketers to segment or branch audiences according to engagement propensity. Neither of those features directly schedules each recipient's email for their predicted optimal engagement time.

**Giải thích (Tiếng Việt):**
Einstein Send Time Optimization (STO) được thiết kế để xác định thời điểm tốt nhất để gửi email đến từng cá nhân dựa trên hành vi engagement được dự đoán. Salesforce mô tả STO là một năng lực AI dự đoán, phân tích dữ liệu lịch sử và ước tính thời điểm gửi mà mỗi subscriber có khả năng cao nhất sẽ tương tác. Điều này khiến nó trở thành tính năng phù hợp khi một chiến dịch toàn cầu cần thời điểm gửi được cá nhân hóa thay vì một thời điểm gửi cố định duy nhất cho toàn bộ đối tượng. Engagement Frequency giải quyết một bài toán tối ưu hóa khác — nó xác định tần suất khách hàng nên nhận email và chủ yếu nhằm giảm sự mệt mỏi (fatigue) và tình trạng hủy đăng ký do gửi tin nhắn quá nhiều. Engagement Scoring dự đoán các hành vi như khả năng mở, click, hoặc hủy đăng ký, cho phép marketer phân khúc hoặc rẽ nhánh đối tượng theo xu hướng engagement. Không có tính năng nào trong hai tính năng đó trực tiếp lên lịch gửi email cho từng người nhận vào thời điểm engagement tối ưu được dự đoán của họ.
*Study Guide Reference: Agentforce and AI Innovation # Predictive AI Features # Einstein Send Time Optimization.*

---

### **Question 28**
**Câu hỏi:**
Northern Trail Outfitters is implementing identity resolution in Data 360 and wants to understand how subsequent runs affect credit consumption.
Which records does Data 360 process during each subsequent identity resolution run?

**Các phương án:**
* **A.** Only records that were created after the previous run
* **B.** All source records in the data space
* **C.** Only records that are new or have changed since the previous run

**Đáp án đúng:** **C. Only records that are new or have changed since the previous run**

**Giải thích:**
After the initial Identity Resolution processing, Data 360 uses incremental processing so that unchanged source records don't need to be repeatedly rematched. Salesforce's current Identity Resolution documentation explicitly states that preprocessing identifies records that are new or changed and sends only those records into Identity Resolution. Salesforce determines whether a record changed by converting source records to hash values and comparing those hashes with the values from previous Identity Resolution runs. Records whose current hash indicates no change can be excluded from unnecessary reprocessing. This behavior has direct credit-consumption implications: preprocessing prevents credits from being consumed by repeatedly running Identity Resolution over records that have already been unified in their current form. Even when a source performs a full refresh, preprocessing can protect unchanged records from unnecessary identity-processing work. Option A is incomplete because an existing record that has been modified must also be reprocessed. Option B incorrectly assumes that every subsequent run rematches the entire source population.

**Giải thích (Tiếng Việt):**
Sau lần xử lý Identity Resolution ban đầu, Data 360 sử dụng cơ chế xử lý theo kiểu gia tăng (incremental) để các bản ghi nguồn không thay đổi không cần phải được so khớp lại nhiều lần. Tài liệu Identity Resolution hiện tại của Salesforce nêu rõ rằng bước tiền xử lý (preprocessing) xác định các bản ghi mới hoặc đã thay đổi và chỉ gửi những bản ghi đó vào Identity Resolution. Salesforce xác định một bản ghi có thay đổi hay không bằng cách chuyển các bản ghi nguồn thành các giá trị hash và so sánh các hash đó với các giá trị từ những lần chạy Identity Resolution trước. Các bản ghi có hash hiện tại cho thấy không có thay đổi sẽ được loại khỏi việc xử lý lại không cần thiết. Hành vi này có tác động trực tiếp đến mức tiêu thụ credit: việc tiền xử lý ngăn không cho credit bị tiêu tốn do chạy lặp lại Identity Resolution trên các bản ghi đã được hợp nhất (unified) ở dạng hiện tại của chúng. Ngay cả khi một nguồn thực hiện full refresh, bước tiền xử lý vẫn có thể bảo vệ các bản ghi không thay đổi khỏi công việc xử lý identity không cần thiết. Phương án A chưa đầy đủ vì một bản ghi đã tồn tại nhưng đã bị chỉnh sửa cũng cần phải được xử lý lại. Phương án B giả định sai rằng mỗi lần chạy tiếp theo đều so khớp lại toàn bộ tập hợp bản ghi nguồn.
*Study Guide Reference: Data Modeling, Identity Resolution and Segmentation # Identity Resolution # Incremental Processing and Consumption Impact.*

---

### **Question 29**
**Câu hỏi:**
Northern Trail Outfitters wants to create a campaign targeting prospects. However, a marketer discovers that prospect records cannot be added as campaign members.
How should a Marketing Cloud Next Consultant explain this behavior?

**Các phương án:**
* **A.** Prospects must be represented as a lead or contact.
* **B.** Prospects can only be added as campaign members using an audience flow.
* **C.** Prospects can be added as campaign members only after the campaign has been set to active.

**Đáp án đúng:** **A. Prospects must be represented as a lead or contact.**

**Giải thích:**
Salesforce explicitly lists an important limitation for the Marketing Cloud Next Prospect object: a prospect can't directly be added to a Salesforce Campaign as a Campaign Member. Campaign Member relationships use supported CRM person records, principally Leads and Contacts. Therefore, if the business process requires an actual Campaign Member record, the prospect must first be converted or otherwise represented as a supported Lead or Contact. This doesn't mean prospects are unusable for marketing—Marketing Cloud Next can ingest and manage prospects, create related Individual records in Data 360, include them in Unified Individual processing, score them, segment them, and nurture them. Salesforce also supports converting qualified prospects into Leads or Contacts when they reach the appropriate stage. Option B is incorrect because using an Audience Flow doesn't remove the underlying Campaign Member object limitation. Option C is also incorrect; activating the campaign doesn't change the supported record types for Campaign Members.

**Giải thích (Tiếng Việt):**
Salesforce nêu rõ một giới hạn quan trọng đối với đối tượng Prospect trong Marketing Cloud Next: một prospect không thể được thêm trực tiếp vào một Salesforce Campaign với tư cách Campaign Member. Các mối quan hệ Campaign Member sử dụng các bản ghi person CRM được hỗ trợ, chủ yếu là Leads và Contacts. Do đó, nếu quy trình nghiệp vụ yêu cầu phải có một bản ghi Campaign Member thực sự, prospect trước tiên phải được chuyển đổi (convert) hoặc được thể hiện dưới dạng một Lead hay Contact được hỗ trợ. Điều này không có nghĩa là prospect không thể dùng cho marketing — Marketing Cloud Next vẫn có thể nạp và quản lý prospect, tạo các bản ghi Individual liên quan trong Data 360, đưa chúng vào quá trình xử lý Unified Individual, chấm điểm (score), phân khúc (segment), và nuôi dưỡng (nurture) chúng. Salesforce cũng hỗ trợ việc chuyển đổi các prospect đủ điều kiện thành Leads hoặc Contacts khi chúng đạt đến giai đoạn phù hợp. Phương án B sai vì việc sử dụng một Audience Flow không loại bỏ giới hạn nền tảng của đối tượng Campaign Member. Phương án C cũng sai; việc kích hoạt (activate) chiến dịch không làm thay đổi các loại bản ghi được hỗ trợ cho Campaign Member.
*Study Guide Reference: Data Modeling, Identity Resolution and Segmentation # CRM Data for Segmentation # Prospect Object Limitations.*

---

### **Question 30**
**Câu hỏi:**
Northern Trail Outfitters receives a high volume of support cases from customers requesting tracking updates on their orders. These low-value cases are taking up too much of the support team's time.
Which solution should a Marketing Cloud Next Consultant implement to autonomously resolve this situation?

**Các phương án:**
* **A.** Embed a link in each email to the Tracking page that contains a Support AI agent chatbot.
* **B.** Create a flow to enable support tickets related to "Where is my order" to be routed to an AI agent.
* **C.** Enable Conversational Email on the Order Confirmation and Tracking emails to route the inbound requests to an AI agent.

**Đáp án đúng:** **C. Enable Conversational Email on the Order Confirmation and Tracking emails to route the inbound requests to an AI agent.**

**Giải thích:**
Conversational Email provides the most direct and autonomous solution. Rather than forcing customers to navigate to another web experience or create conventional support cases, NTO can make the existing Order Confirmation and Tracking emails conversational. Customers can simply reply to the email with a question such as "Where is my order?" The platform analyzes inbound replies, determines intent, and can route the conversation to an Agentforce agent or human representative while preserving the complete email-thread context. Salesforce specifically lists Order Management and tracking-information requests as a Conversational Email use case, making this the strongest fit. Option A adds friction by sending the customer to a separate chatbot page. Option B only automates routing after a support ticket already exists, whereas the requirement is to reduce or eliminate those cases through autonomous handling.

**Giải thích (Tiếng Việt):**
Conversational Email cung cấp giải pháp trực tiếp và tự động (autonomous) nhất. Thay vì buộc khách hàng phải điều hướng đến một trải nghiệm web khác hoặc tạo case hỗ trợ theo cách thông thường, NTO có thể biến các email Order Confirmation và Tracking hiện có thành dạng conversational. Khách hàng chỉ cần trả lời email với một câu hỏi như "Đơn hàng của tôi đang ở đâu?" Nền tảng sẽ phân tích các phản hồi đến, xác định ý định (intent), và có thể định tuyến cuộc hội thoại đến một Agentforce agent hoặc một đại diện con người, đồng thời vẫn giữ nguyên toàn bộ ngữ cảnh của luồng email. Salesforce liệt kê cụ thể các yêu cầu về Order Management và thông tin tracking là một use case của Conversational Email, khiến đây trở thành lựa chọn phù hợp nhất. Phương án A tạo thêm rào cản (friction) khi đưa khách hàng đến một trang chatbot riêng biệt. Phương án B chỉ tự động hóa việc định tuyến sau khi một ticket hỗ trợ đã tồn tại, trong khi yêu cầu ở đây là giảm hoặc loại bỏ các case đó thông qua việc xử lý tự động.
*Study Guide Reference: Agentforce and AI Innovation # Conversational Messaging # Conversational Email for Order Support.*

---

### **Question 31**
**Câu hỏi:**
A Marketing Cloud Next Consultant wants to automate opt-in consent creation when new contacts are added to Salesforce.
What should the consultant use to ensure consent records are created and updated reliably?

**Các phương án:**
* **A.** A record-triggered flow using the MessagingConsentV2 core action that is configured to run on both create and update
* **B.** A direct insert into the Messaging Consent data lake object (DLO) that is mapped to the Communication Subscription Consent data model object (DMO)
* **C.** A Data 360-triggered flow using the standard Create Consent action that is triggered on the Contact Point Email data model object (DMO)

**Đáp án đúng:** **C. A Data 360-triggered flow using the standard Create Consent action that is triggered on the Contact Point Email data model object (DMO)**

**Giải thích:**
C is the currently supportable answer among these choices. Salesforce's August 2026 consent guidance explicitly states that the legacy MessagingConsent and MessagingConsentV2 Flow actions should not be used for Marketing Cloud Next consent because they can fall out of synchronization with the Marketing Cloud Next consent layer. Salesforce directs implementations to use Create Consent/Consent Request instead.
Create Consent is supported in Data 360-triggered flows and updates the applicable contact point for a specified channel and communication subscription. Direct writes into the underlying consent DLO/DMO, as described in B, bypass the supported consent service and aren't reliable for sending-time consent evaluation.
For a CRM-originated Contact creation, Salesforce's preferred current architecture is an Automation Event-Triggered Flow based on the Contact change plus Create Consent. Of A-C, C is therefore the only option that uses the supported consent-writing mechanism.

**Giải thích (Tiếng Việt):**
C là đáp án hiện được hỗ trợ trong số các lựa chọn này. Hướng dẫn về consent tháng 8/2026 của Salesforce nêu rõ rằng các Flow action cũ MessagingConsent và MessagingConsentV2 không nên được sử dụng cho consent của Marketing Cloud Next vì chúng có thể mất đồng bộ với lớp consent của Marketing Cloud Next. Salesforce hướng dẫn các triển khai sử dụng Create Consent/Consent Request thay thế.
Create Consent được hỗ trợ trong các Data 360-triggered flow và cập nhật contact point tương ứng cho một kênh (channel) và communication subscription cụ thể. Việc ghi trực tiếp vào DLO/DMO consent bên dưới, như mô tả trong phương án B, bỏ qua dịch vụ consent được hỗ trợ chính thức và không đáng tin cậy cho việc đánh giá consent tại thời điểm gửi tin.
Đối với việc tạo Contact bắt nguồn từ CRM, kiến trúc hiện tại được Salesforce ưu tiên là một Automation Event-Triggered Flow dựa trên thay đổi của Contact kết hợp với Create Consent. Trong số A-C, do đó C là phương án duy nhất sử dụng cơ chế ghi consent được hỗ trợ chính thức.
*Study Guide Reference: Consent # Creating and Updating Consent # Create Consent/Consent Request.*

---

### **Question 32**
**Câu hỏi:**
Northern Trail Outfitters (NTO) wants to set up distinct marketing channels for its North American and European operations. Each region has separate regulatory requirements and branding guidelines. The Marketing Cloud Next Consultant must ensure that marketing activities and assets are completely segregated between the two regions.
Which initial step must the consultant take in the Marketing Cloud Next setup?

**Các phương án:**
* **A.** Implement two distinct Data Spaces in Data 360.
* **B.** Configure a separate Business Unit for each region.
* **C.** Establish a unique CMS Workspace for each region.

**Đáp án đúng:** **A. Implement two distinct Data Spaces in Data 360.**

**Giải thích:**
The critical word is *initial*. Marketing Cloud Next Business Units provide organizational separation for regions, brands, product lines, or other marketing divisions, but their data isolation is enforced through Data 360 Data Spaces. Salesforce establishes a one-to-one relationship between a Business Unit and a Data Space: a Business Unit can map to only one Data Space, and that Data Space can't be associated with another Business Unit.
More importantly, Salesforce's Business Unit setup instructions specify that before creating the initial Business Units, the organization must already have two or more Data Spaces. Therefore, for North American and European environments requiring segregation, the consultant first establishes the separate Data Spaces. The Business Units can then be created and mapped to those unique Data Spaces, with their associated marketing workspaces and content.
Option B represents an important subsequent configuration but isn't the prerequisite initial step. Option C addresses content organization but by itself doesn't establish the required data boundary.

**Giải thích (Tiếng Việt):**
Từ khóa mấu chốt ở đây là *initial* (ban đầu). Các Business Unit trong Marketing Cloud Next cung cấp sự phân tách về mặt tổ chức cho các khu vực, thương hiệu, dòng sản phẩm, hoặc các bộ phận marketing khác, nhưng việc cách ly dữ liệu của chúng lại được thực thi thông qua Data Space trong Data 360. Salesforce thiết lập mối quan hệ một-một (one-to-one) giữa một Business Unit và một Data Space: một Business Unit chỉ có thể mapping với một Data Space duy nhất, và Data Space đó không thể được gắn với một Business Unit khác.
Quan trọng hơn, hướng dẫn thiết lập Business Unit của Salesforce quy định rằng trước khi tạo các Business Unit ban đầu, tổ chức phải đã có sẵn từ hai Data Space trở lên. Do đó, đối với các môi trường Bắc Mỹ và châu Âu cần được phân tách, consultant trước tiên phải thiết lập các Data Space riêng biệt. Sau đó, các Business Unit mới có thể được tạo và mapping với những Data Space riêng biệt đó, cùng với các marketing workspace và nội dung liên quan.
Phương án B đại diện cho một bước cấu hình quan trọng tiếp theo nhưng không phải là bước ban đầu bắt buộc. Phương án C đề cập đến việc tổ chức nội dung nhưng tự bản thân nó không thiết lập được ranh giới dữ liệu cần thiết.
*Study Guide Reference: Platform Setup and Governance # Business Units in Marketing Cloud Next # Data Spaces and Business Units.*

---

### **Question 33**
**Câu hỏi:**
Northern Trail Outfitters is building an activation-triggered flow to send promotional emails. The marketing team needs to personalize the email content using data derived from the activation, such as a calculated loyalty tier.
Which data provider should the company use to personalize the email?

**Các phương án:**
* **A.** Activation
* **B.** Data Graph
* **C.** Apex Class

**Đáp án đúng:** **A. Activation**

**Giải thích:**
The Activation data provider is specifically designed to expose attributes from a Data 360 segment activation to Marketing Cloud Next email content. Salesforce states that the Activation data provider references a Data 360 segmentation activation and makes its recipient attributes available as merge fields.
That directly fits the scenario. If the activation includes a calculated attribute such as Loyalty Tier, the marketer can add the Activation data provider to the email and reference that attribute during personalization.
A Data Graph is appropriate when the email needs profile attributes or related Data 360 data that isn't already part of the activation. It isn't necessary merely to expose attributes already included in the activation payload.
An Apex Class is used when custom runtime code or complex external data retrieval is required; neither condition exists here.
This question is importantly different from the earlier runtime-value scenario: Activation is appropriate when the value actually comes from Data 360 activation data. A manually supplied campaign value would instead call for a Content Variable.

**Giải thích (Tiếng Việt):**
Activation data provider được thiết kế chuyên biệt để đưa các thuộc tính từ một segment activation trong Data 360 vào nội dung email của Marketing Cloud Next. Salesforce nêu rằng Activation data provider tham chiếu đến một segmentation activation trong Data 360 và làm cho các thuộc tính của người nhận trở nên khả dụng dưới dạng merge field.
Điều này khớp trực tiếp với tình huống đề bài. Nếu activation bao gồm một thuộc tính được tính toán như Loyalty Tier, marketer có thể thêm Activation data provider vào email và tham chiếu thuộc tính đó khi cá nhân hóa.
Một Data Graph phù hợp khi email cần các thuộc tính profile hoặc dữ liệu Data 360 liên quan mà chưa có sẵn trong activation. Không cần thiết phải dùng Data Graph chỉ để đưa ra các thuộc tính đã có sẵn trong payload của activation.
Một Apex Class được dùng khi cần mã tùy chỉnh chạy thời gian thực (runtime) hoặc truy xuất dữ liệu bên ngoài phức tạp; cả hai điều kiện này đều không xuất hiện ở đây.
Câu hỏi này khác biệt quan trọng so với tình huống về giá trị runtime trước đó: Activation phù hợp khi giá trị thực sự đến từ dữ liệu activation của Data 360. Một giá trị chiến dịch được cung cấp thủ công thì thay vào đó sẽ cần dùng Content Variable.
*Study Guide Reference: Campaign Design, Flow Orchestration and Content # Personalization Data Providers # Activation.*

---

### **Question 34**
**Câu hỏi:**
Northern Trail Outfitters (NTO) wants to send a monthly update email that includes the total number of items each customer has purchased to date, as well as that customer's favorite category. NTO wants to include fields such as 'Total Items' and 'Category Name' in the email, but these fields do not exist within the raw ecommerce order data, which is currently ingested and mapped in Data 360.
How should NTO resolve this issue?

**Các phương án:**
* **A.** Build a streaming insight to calculate this metric in real time. Query the purchase volume per category to find the favorite category for each Unified Individual ID.
* **B.** Build a calculated insight to aggregate the purchase volume for the account. Query the purchase volume per category to find the favorite category for each Unified Individual ID.
* **C.** Build a custom formula field on the Unified Individual data model object (DMO) using standard SQL aggregate functions to roll up the total items and calculate the favorite category.

**Đáp án đúng:** **B. Build a calculated insight to aggregate the purchase volume for the account. Query the purchase volume per category to find the favorite category for each Unified Individual ID.**

**Giải thích:**
A Calculated Insight is designed for aggregations across multiple Data 360 records. The requested values aren't simple attributes stored on one ecommerce order. "Total Items" requires aggregation across the customer's purchase history, while "Favorite Category" requires grouping purchase activity by category and identifying the dominant result.
Salesforce Calculated Insights support aggregate metrics such as sums and counts together with dimensions that enable more granular analysis. Salesforce also supports calculated insight metrics in activations and downstream personalization scenarios.
A streaming insight is unnecessary because the campaign runs monthly and doesn't require second-by-second recalculation. Using a standard formula field as proposed in C also doesn't solve multi-record ecommerce aggregation: formula expressions aren't a substitute for analytical rollups across transaction history.

**Giải thích (Tiếng Việt):**
Một Calculated Insight được thiết kế cho việc tổng hợp (aggregation) trên nhiều bản ghi Data 360. Các giá trị được yêu cầu ở đây không phải là các thuộc tính đơn giản được lưu trên một đơn hàng ecommerce. "Total Items" đòi hỏi phải tổng hợp qua toàn bộ lịch sử mua hàng của khách hàng, trong khi "Favorite Category" đòi hỏi phải nhóm hoạt động mua hàng theo danh mục (category) và xác định kết quả chiếm ưu thế.
Calculated Insight của Salesforce hỗ trợ các metric tổng hợp như tổng (sums) và đếm (counts) cùng với các dimension cho phép phân tích chi tiết hơn. Salesforce cũng hỗ trợ các metric của calculated insight trong activation và các kịch bản cá nhân hóa ở phía sau (downstream).
Một streaming insight là không cần thiết vì chiến dịch chạy hằng tháng và không đòi hỏi tính toán lại theo từng giây. Việc dùng một trường formula tiêu chuẩn như đề xuất trong phương án C cũng không giải quyết được bài toán tổng hợp ecommerce đa bản ghi: các biểu thức formula không thể thay thế cho việc cuộn (rollup) phân tích trên toàn bộ lịch sử giao dịch.
*Study Guide Reference: Data Modeling, Identity Resolution and Segmentation # Calculated Insights # Metrics, Dimensions, and Aggregations.*

---

### **Question 35**
**Câu hỏi:**
A Marketing Cloud Next Consultant needs to give Northern Trail Outfitters a view of standard email key performance indicators (KPIs), such as open rate, click rate, and bounce rate across all email sends, filterable by date range and email message.
Which easy to use dashboard should the consultant use?

**Các phương án:**
* **A.** Campaign Performance
* **B.** Email Engagement
* **C.** Unified Engagement History

**Đáp án đúng:** **B. Email Engagement**

**Giải thích:**
The Email Engagement dashboard is the purpose-built dashboard for analyzing standard email performance metrics across Marketing Cloud Next sends. Salesforce's Marketing Performance Intelligence package includes preconfigured Email Engagement reports and dashboard components for common KPIs including Total Emails Sent, Open Rate, Click-Through Rate, Bounce Rate, and Opt-Out Rate.
The dashboard provides visualizations such as status bar graphs, time-based activity graphs, campaign click-engagement rankings, email-send-status views, and detailed activity tables. This allows marketers to evaluate messaging performance without having to construct a custom analytics model.
Campaign Performance is broader and focuses on campaign-level outcomes across associated marketing activity rather than being the specialized email KPI view requested here. Unified Engagement History serves another purpose: it surfaces marketing engagement alongside CRM records such as Contacts, Leads, Accounts, and Opportunities for sales and service users.
Therefore, B precisely matches the requirement for an easy-to-use, cross-send email analytics dashboard.

**Giải thích (Tiếng Việt):**
Email Engagement dashboard là dashboard được xây dựng chuyên biệt để phân tích các chỉ số hiệu suất email tiêu chuẩn trên tất cả các lượt gửi trong Marketing Cloud Next. Gói Marketing Performance Intelligence của Salesforce bao gồm sẵn các report và component dashboard Email Engagement được cấu hình trước cho các KPI phổ biến bao gồm Total Emails Sent, Open Rate, Click-Through Rate, Bounce Rate, và Opt-Out Rate.
Dashboard này cung cấp các hình thức trực quan hóa như biểu đồ cột trạng thái, biểu đồ hoạt động theo thời gian, bảng xếp hạng engagement click theo chiến dịch, các góc nhìn về trạng thái gửi email, và các bảng hoạt động chi tiết. Điều này cho phép marketer đánh giá hiệu suất nhắn tin mà không cần phải xây dựng một mô hình phân tích tùy chỉnh.
Campaign Performance có phạm vi rộng hơn và tập trung vào kết quả ở cấp độ chiến dịch trên toàn bộ hoạt động marketing liên quan, thay vì là góc nhìn KPI email chuyên biệt được yêu cầu ở đây. Unified Engagement History phục vụ một mục đích khác: nó hiển thị engagement marketing song song với các bản ghi CRM như Contacts, Leads, Accounts, và Opportunities cho người dùng sales và service.
Do đó, phương án B khớp chính xác với yêu cầu về một dashboard phân tích email dễ sử dụng, bao trùm tất cả các lượt gửi.
*Study Guide Reference: Analytics and Performance Insights # Marketing Performance Intelligence # Email Engagement Dashboard.*

---

### **Question 36**
**Câu hỏi:**
Northern Trail Outfitters wants customer service reps to be able to view and update a customer's communication consent preferences directly from the customer's CRM record when interacting with them in the contact center.
Which component should a Marketing Cloud Next Consultant add to the Contact record page to enable this capability?

**Các phương án:**
* **A.** Privacy Consent Status
* **B.** Data 360 Related Lists
* **C.** Data 360 Profile Insights

**Đáp án đúng:** **A. Privacy Consent Status**

**Giải thích:**
The Privacy Consent Status component is specifically intended to expose Marketing Cloud Next consent information on Lead and Contact record pages. Salesforce documents that the component retrieves the relevant email addresses and phone numbers from the CRM record and displays the consent state associated with those contact points. Authorized users can therefore review and manage communication preferences while working directly from the person's Salesforce record.

This is materially different from Data 360 Related Lists, which surface related Data 360 information but aren't the dedicated consent-management interface. Data 360 Profile Insights is used for profile and calculated insight information, such as marketing scores, rather than managing channel and subscription consent.

Salesforce also clarifies that the ordinary HasOptedOutOfEmail field isn't the Marketing Cloud Next consent mechanism. Marketing Cloud Next consent is stored through its dedicated consent model and surfaced through the consent component.

**Giải thích (Tiếng Việt):**
Component Privacy Consent Status được thiết kế chuyên biệt để hiển thị thông tin consent của Marketing Cloud Next trên các trang bản ghi Lead và Contact. Salesforce ghi nhận rằng component này lấy các địa chỉ email và số điện thoại liên quan từ bản ghi CRM và hiển thị trạng thái consent gắn với các contact point đó. Nhờ đó, người dùng được cấp quyền có thể xem xét và quản lý các tùy chọn giao tiếp (communication preferences) ngay khi làm việc trực tiếp trên bản ghi Salesforce của người đó.

Điều này khác biệt đáng kể so với Data 360 Related Lists, vốn chỉ hiển thị thông tin Data 360 liên quan chứ không phải là giao diện quản lý consent chuyên biệt. Data 360 Profile Insights được dùng cho thông tin profile và calculated insight, chẳng hạn như marketing score, chứ không phải để quản lý consent theo channel và subscription.

Salesforce cũng làm rõ rằng trường HasOptedOutOfEmail thông thường không phải là cơ chế consent của Marketing Cloud Next. Consent của Marketing Cloud Next được lưu trữ thông qua mô hình consent chuyên biệt của nó và được hiển thị thông qua component consent.

*Study Guide Reference: Consent # Managing and Reviewing Consent # Privacy Consent Status Component.*

---

### **Question 37**
**Câu hỏi:**
The marketing team at Northern Trail Outfitters wants to create marketing objects to store campaign-related data used for content personalization across different campaigns. Before designing the data model, the team needs to understand the available field types for marketing objects.
Which data types are supported when creating marketing objects in Marketing Cloud Next?

**Các phương án:**
* **A.** Text, Number, and Decimal
* **B.** Text, Formula, and Decimal
* **C.** String, Integer, and Boolean

**Đáp án đúng:** **A. Text, Number, and Decimal**

**Giải thích:**
Marketing Cloud Next currently supports three field data types for Marketing Objects: Text, Number, and Decimal.

Salesforce defines Text as a string value of up to 255 characters. Number stores positive or negative integers with up to 18 digits. Decimal stores positive or negative decimal numbers with up to 18 digits. These deliberately constrained field types make Marketing Objects suitable for lightweight campaign, lookup, promotional, localization, and personalization datasets.

Option B is incorrect because Formula isn't listed as a Marketing Object field type. Calculated logic can be handled through other platform capabilities, but formula isn't one of the three selectable types when defining a Marketing Object field.

Option C uses familiar programming terminology—String, Integer, Boolean—but those aren't the Marketing Cloud Next field labels and Boolean isn't currently one of the supported Marketing Object field types documented by Salesforce.

**Giải thích (Tiếng Việt):**
Marketing Cloud Next hiện hỗ trợ ba loại dữ liệu trường cho Marketing Object: Text, Number, và Decimal.

Salesforce định nghĩa Text là một giá trị chuỗi tối đa 255 ký tự. Number lưu trữ các số nguyên dương hoặc âm với tối đa 18 chữ số. Decimal lưu trữ các số thập phân dương hoặc âm với tối đa 18 chữ số. Việc cố tình giới hạn các loại trường này khiến Marketing Object phù hợp cho các tập dữ liệu nhẹ phục vụ chiến dịch, tra cứu (lookup), khuyến mãi, bản địa hóa (localization), và cá nhân hóa.

Phương án B sai vì Formula không được liệt kê là một loại trường của Marketing Object. Logic tính toán có thể được xử lý thông qua các năng lực khác của nền tảng, nhưng formula không phải là một trong ba loại có thể chọn khi định nghĩa một trường Marketing Object.

Phương án C sử dụng thuật ngữ lập trình quen thuộc — String, Integer, Boolean — nhưng đó không phải là các nhãn trường của Marketing Cloud Next, và Boolean hiện không phải là một trong các loại trường Marketing Object được Salesforce ghi nhận là hỗ trợ.

*Study Guide Reference: Data Modeling, Identity Resolution and Segmentation # Marketing Objects # Supported Data Types and Resource Allocations.*

---

### **Question 38**
**Câu hỏi:**
Northern Trail Outfitters needs to personalize an email content block using data from related objects defined in Data 360. The personalization must reflect attributes tied to Unified Individuals.
Which data source type should a Marketing Cloud Next Consultant use to access this related data for personalization?

**Các phương án:**
* **A.** Data Graph
* **B.** Personalization Recommender
* **C.** Unified Individual Data Model Object (DMO)

**Đáp án đúng:** **A. Data Graph**

**Giải thích:**
A Data Graph is the correct source because it combines a primary Data Model Object with related objects into a structure optimized for personalization. For Marketing Cloud Next profile personalization, Salesforce typically configures the Data Graph with Unified Individual as the primary DMO, then adds related objects such as Individual, Contact Point Email, purchases, service records, loyalty data, or other associated profile information.

This differs from using the Unified Individual DMO alone. The Unified Individual provider can expose attributes directly stored on that object, but it doesn't provide the same ability to traverse and expose attributes from multiple related DMOs. The requirement specifically states that the content block needs data from related objects, making the Data Graph necessary.

A Personalization Recommender is designed to generate individualized recommendations rather than simply expose relational customer attributes for ordinary email personalization.

Salesforce explicitly states that Data Graphs used for Marketing Cloud Next personalization are typically based on Unified Individual and can include related data such as purchases or service cases.

**Giải thích (Tiếng Việt):**
Data Graph là nguồn dữ liệu đúng vì nó kết hợp một Data Model Object chính với các đối tượng liên quan thành một cấu trúc được tối ưu hóa cho việc cá nhân hóa. Đối với việc cá nhân hóa profile trong Marketing Cloud Next, Salesforce thường cấu hình Data Graph với Unified Individual là DMO chính, sau đó thêm các đối tượng liên quan như Individual, Contact Point Email, các giao dịch mua hàng, hồ sơ dịch vụ, dữ liệu loyalty, hoặc các thông tin profile liên quan khác.

Điều này khác với việc chỉ sử dụng riêng DMO Unified Individual. Provider Unified Individual có thể hiển thị các thuộc tính được lưu trực tiếp trên đối tượng đó, nhưng nó không cung cấp khả năng tương tự để duyệt qua (traverse) và hiển thị các thuộc tính từ nhiều DMO liên quan khác. Yêu cầu đề bài nêu rõ rằng content block cần dữ liệu từ các đối tượng liên quan, khiến Data Graph trở nên cần thiết.

Một Personalization Recommender được thiết kế để tạo ra các đề xuất (recommendation) mang tính cá nhân hóa, chứ không đơn thuần là hiển thị các thuộc tính khách hàng có tính quan hệ (relational) cho việc cá nhân hóa email thông thường.

Salesforce nêu rõ rằng các Data Graph dùng cho việc cá nhân hóa trong Marketing Cloud Next thường dựa trên Unified Individual và có thể bao gồm dữ liệu liên quan như các giao dịch mua hàng hoặc case dịch vụ.

*Study Guide Reference: Campaign Design, Flow Orchestration and Content # Personalization # Data Graphs and Related Data.*

---

### **Question 39**
**Câu hỏi:**
How does Marketing Cloud Next evaluate consent when determining whether a marketing message can be sent to a customer?

**Các phương án:**
* **A.** Consent applies to a specific contact point, channel, and subscription.
* **B.** Consent applies to a specific contact point and is shared across all subscriptions.
* **C.** Consent applies to an individual, regardless of the channel, subscription, or contact point.

**Đáp án đúng:** **A. Consent applies to a specific contact point, channel, and subscription.**

**Giải thích:**
Marketing Cloud Next evaluates consent at the intersection of a contact point, engagement channel, and communication subscription. Salesforce's consent model is deliberately granular so that customers can make different decisions for different channels and categories of marketing content.

For example, the same customer might opt in to the "Weekly Deals" subscription by SMS while declining the same subscription by email. They might simultaneously remain opted in to a separate "Product Updates" email subscription. Salesforce explicitly states that customers give consent for each channel type associated with a communication subscription.

The contact point is also significant. Consent is tied to contact-point values—such as a particular email address or telephone number—rather than simply being stored as one global preference on the Unified Individual. Salesforce notes that a Unified Individual can contain multiple contact points and that consent checks evaluate those contact points during sending.

Options B and C incorrectly describe consent as globally shared.

**Giải thích (Tiếng Việt):**
Marketing Cloud Next đánh giá consent tại giao điểm của một contact point, một engagement channel, và một communication subscription. Mô hình consent của Salesforce được thiết kế có chủ đích ở mức chi tiết (granular) để khách hàng có thể đưa ra các quyết định khác nhau cho các kênh và danh mục nội dung marketing khác nhau.

Ví dụ, cùng một khách hàng có thể opt in vào subscription "Weekly Deals" qua SMS trong khi từ chối chính subscription đó qua email. Đồng thời họ vẫn có thể duy trì trạng thái opt in đối với một subscription email riêng biệt là "Product Updates". Salesforce nêu rõ rằng khách hàng cung cấp consent cho từng loại kênh (channel type) gắn với một communication subscription.

Contact point cũng đóng vai trò quan trọng. Consent gắn liền với các giá trị contact point — chẳng hạn một địa chỉ email hoặc số điện thoại cụ thể — chứ không đơn thuần được lưu như một tùy chọn toàn cục duy nhất trên Unified Individual. Salesforce lưu ý rằng một Unified Individual có thể chứa nhiều contact point, và việc kiểm tra consent sẽ đánh giá các contact point đó tại thời điểm gửi tin.

Các phương án B và C mô tả sai rằng consent được chia sẻ trên phạm vi toàn cục.

*Study Guide Reference: Consent # Consent Evaluation # Contact Point, Channel, and Communication Subscription.*

---

### **Question 40**
**Câu hỏi:**
A company stores localized promo codes within a custom marketing object. The company wants to dynamically populate the correct promo code into a newsletter based on the recipient's [Region_Code].
What is the most effective way to retrieve and render this data within the email?

**Các phương án:**
* **A.** Write an AMPscript LookupRows() block within the email to query the marketing object directly at send time using the [Region_Code]. Output the results directly into the email.
* **B.** Use the Handlebars QueryFirst utility function inline to retrieve the promo code, so it prints natively on the canvas.
* **C.** Insert standard merge fields utilizing cross-object dot notation ({{{Marketing_Object.Promo_Code__c}}}) to pull the value across using the Unified Individual ID.

**Đáp án đúng:** **B. Use the Handlebars QueryFirst utility function inline to retrieve the promo code, so it prints natively on the canvas.**

**Giải thích:**
Handlebars QueryFirst is the current Marketing Cloud Next-native solution for retrieving a single matching record dynamically from a marketing object. Salesforce introduced this helper in the Summer '26 Marketing Cloud Next release. The function can query CRM objects, marketing objects, or Data Graphs and return the first record matching defined criteria.

For this scenario, the marketing object contains multiple localized promo codes. The email needs only the promo code whose region matches the recipient's Region_Code. QueryFirst can specify the marketing object, desired promo-code field, and a where condition using the recipient's region as a parameter. The returned object can then be referenced directly in Handlebars personalization.

AMPscript is associated primarily with Marketing Cloud Engagement and isn't the preferred Marketing Cloud Next content-personalization language for this use case. Standard cross-object merge-field notation also doesn't dynamically query an unrelated marketing-object record based on arbitrary matching criteria.

**Giải thích (Tiếng Việt):**
Handlebars QueryFirst là giải pháp gốc (native) hiện tại của Marketing Cloud Next để truy xuất động một bản ghi khớp duy nhất từ một marketing object. Salesforce giới thiệu helper này trong bản phát hành Summer '26 của Marketing Cloud Next. Hàm này có thể truy vấn các đối tượng CRM, marketing object, hoặc Data Graph và trả về bản ghi đầu tiên khớp với các tiêu chí đã định nghĩa.

Trong tình huống này, marketing object chứa nhiều mã khuyến mãi (promo code) đã được bản địa hóa. Email chỉ cần mã khuyến mãi có region khớp với Region_Code của người nhận. QueryFirst có thể chỉ định marketing object, trường promo-code mong muốn, và một điều kiện where sử dụng region của người nhận làm tham số. Đối tượng trả về sau đó có thể được tham chiếu trực tiếp trong cá nhân hóa bằng Handlebars.

AMPscript chủ yếu gắn liền với Marketing Cloud Engagement và không phải là ngôn ngữ cá nhân hóa nội dung được ưu tiên của Marketing Cloud Next cho use case này. Cú pháp merge field xuyên đối tượng (cross-object) tiêu chuẩn cũng không thể truy vấn động một bản ghi marketing-object không liên quan dựa trên các tiêu chí khớp tùy ý.

*Study Guide Reference: Campaign Design, Flow Orchestration and Content # Handlebars Personalization # QueryFirst and Marketing Objects.*

---

### **Question 41**
**Câu hỏi:**
Northern Trail Outfitters (NTO) wants to track visitor activity on landing pages. To comply with privacy regulations, NTO plans to display a consent banner before enabling tracking.
What is the first step NTO should take to create a consent banner?

**Các phương án:**
* **A.** Create a new CMS content block and assign it as the consent banner to use on landing pages.
* **B.** Create a new landing page and enable the 'Display Consent Banner' option in the page settings.
* **C.** Create a new CMS content item using the 'Consent Banner' content type.

**Đáp án đúng:** **C. Create a new CMS content item using the 'Consent Banner' content type.**

**Giải thích:**
Marketing Cloud Next provides Consent Banner as a dedicated Salesforce CMS content type. Therefore, the first step is to create a CMS content item of type Consent Banner. Salesforce describes this content type specifically as a banner for marketing landing pages and external websites that collects visitor consent for web-activity tracking.

Once the Consent Banner asset exists, it can be configured for the appropriate tracking environment.

Salesforce's web-tracking requirements explicitly state that landing pages with consent-based tracking require a consent banner created in Salesforce CMS, along with the relevant Data 360 web-tracking integration.

Option A is incorrect because an ordinary CMS content block isn't the specialized Consent Banner content type. Option B reverses the required sequence: enabling or applying tracking to a landing-page environment doesn't itself create the consent-banner asset.

This architecture separates reusable consent content from individual landing-page design, allowing administrators to manage tracking-compliance experiences consistently.

**Giải thích (Tiếng Việt):**
Marketing Cloud Next cung cấp Consent Banner như một loại nội dung (content type) chuyên biệt trong Salesforce CMS. Do đó, bước đầu tiên là tạo một CMS content item thuộc loại Consent Banner. Salesforce mô tả loại nội dung này cụ thể là một banner dùng cho các landing page marketing và website bên ngoài, dùng để thu thập consent của khách truy cập cho việc theo dõi hoạt động web (web-activity tracking).

Sau khi asset Consent Banner đã tồn tại, nó có thể được cấu hình cho môi trường tracking phù hợp.

Các yêu cầu về web-tracking của Salesforce nêu rõ rằng các landing page có tracking dựa trên consent cần một consent banner được tạo trong Salesforce CMS, cùng với tích hợp web-tracking Data 360 liên quan.

Phương án A sai vì một CMS content block thông thường không phải là loại nội dung Consent Banner chuyên biệt. Phương án B đảo ngược thứ tự cần thiết: việc bật hoặc áp dụng tracking cho một môi trường landing page không tự nó tạo ra asset consent banner.

Kiến trúc này tách biệt nội dung consent có thể tái sử dụng khỏi thiết kế của từng landing page riêng lẻ, cho phép quản trị viên quản lý các trải nghiệm tuân thủ tracking một cách nhất quán.

*Study Guide Reference: Consent # Web Tracking Consent # Salesforce CMS Consent Banner Content Type.*

---

### **Question 42**
**Câu hỏi:**
A retailer wants to create a new "Weekly Deals" subscription to send promotional content to customers via email and SMS.
Which two data model objects (DMOs) in Data 360 are used to define the subscription and map it to communication channels?

**Các phương án:**
* **A.** Communication Subscription Channel Type and Engagement Channel Type
* **B.** Communication Subscription and Communication Subscription Consent
* **C.** Communication Subscription and Communication Subscription Channel Type

**Đáp án đúng:** **C. Communication Subscription and Communication Subscription Channel Type**

**Giải thích:**
The Communication Subscription DMO defines the category of marketing content that customers can subscribe to, such as Weekly Deals, Product Updates, or Event Notifications. The Communication Subscription Channel Type DMO then associates that subscription with each supported engagement channel. Therefore, when Weekly Deals is available through both email and SMS, the subscription is represented by Communication Subscription and its channel relationships are represented through Communication Subscription Channel Type.

Communication Subscription Consent performs a different function: it represents customer-level consent associated with the subscription. It doesn't define which channels are supported by the subscription itself.

Engagement Channel Type defines available channels such as Email or SMS, but the question specifically asks for the objects used to define the subscription and map it to communication channels. The linking DMO is therefore Communication Subscription Channel Type.

Salesforce explicitly states that each communication subscription contains at least one channel type and can contain several channels.

**Giải thích (Tiếng Việt):**
DMO Communication Subscription định nghĩa danh mục nội dung marketing mà khách hàng có thể đăng ký, chẳng hạn như Weekly Deals, Product Updates, hoặc Event Notifications. DMO Communication Subscription Channel Type sau đó gắn subscription đó với từng engagement channel được hỗ trợ. Do đó, khi Weekly Deals khả dụng qua cả email và SMS, subscription được thể hiện bởi Communication Subscription, và các mối quan hệ kênh của nó được thể hiện thông qua Communication Subscription Channel Type.

Communication Subscription Consent thực hiện một chức năng khác: nó thể hiện consent ở cấp độ khách hàng gắn với subscription. Nó không định nghĩa những kênh nào được subscription đó hỗ trợ.

Engagement Channel Type định nghĩa các kênh khả dụng như Email hay SMS, nhưng câu hỏi hỏi cụ thể về các đối tượng dùng để định nghĩa subscription và mapping nó với các kênh giao tiếp. Do đó DMO liên kết chính là Communication Subscription Channel Type.

Salesforce nêu rõ rằng mỗi communication subscription chứa ít nhất một channel type và có thể chứa nhiều kênh.

*Study Guide Reference: Consent # Communication Subscription Data Model # Communication Subscription and Communication Subscription Channel Type.*

---

### **Question 43**
**Câu hỏi:**
Northern Trail Outfitters wants to automatically send a customer satisfaction survey email after a Case record in CRM is updated to a status of "Closed".
Which flow type should a Marketing Cloud Next Consultant use to support this near real-time use case?

**Các phương án:**
* **A.** An audience flow that uses a Record audience source based on the Case object, where the audience source is configured to include only Case records that meet condition requirements for the defined criteria
* **B.** A record-triggered flow that runs when a Case record is updated and meets the specified entry criteria, where the flow configuration is optimized for "Actions and Related Records" so it executes after the record is saved
* **C.** An automation event-triggered flow that uses a "Prospect, Lead, Contact, or Related Record Change" event which is based on the Case object and meets condition requirements for the defined criteria

**Đáp án đúng:** **C. An automation event-triggered flow that uses a "Prospect, Lead, Contact, or Related Record Change" event which is based on the Case object and meets condition requirements for the defined criteria**

**Giải thích:**
An Automation Event-Triggered Flow is the Marketing Cloud Next-native architecture for responding near real time to CRM record changes associated with a Prospect, Lead, or Contact. Salesforce provides the Prospect, Lead, Contact, or Related Record Change automation event specifically for this purpose. It can start a flow when a qualifying related record is created or updated and meets configured conditions.

A Case associated with a Contact can therefore serve as the related object. The consultant can configure the entry condition so the automation executes when Case Status changes to Closed, identify the related Contact, and then send the customer-satisfaction email.

A generic Salesforce record-triggered flow can react to Case changes, but option C uses the purpose-built Marketing Cloud Next automation-event model for marketing communications. An Audience Flow is better suited to scheduled or segment/list-based audiences rather than immediate reaction to an individual CRM record update.

**Giải thích (Tiếng Việt):**
Một Automation Event-Triggered Flow là kiến trúc gốc (native) của Marketing Cloud Next để phản hồi gần như theo thời gian thực đối với các thay đổi bản ghi CRM gắn với một Prospect, Lead, hoặc Contact. Salesforce cung cấp automation event "Prospect, Lead, Contact, or Related Record Change" chính là cho mục đích này. Nó có thể khởi chạy một flow khi một bản ghi liên quan đủ điều kiện được tạo hoặc cập nhật và đáp ứng các điều kiện đã cấu hình.

Một Case gắn với một Contact do đó có thể đóng vai trò là đối tượng liên quan. Consultant có thể cấu hình điều kiện đầu vào (entry condition) để automation thực thi khi Case Status chuyển thành Closed, xác định Contact liên quan, và sau đó gửi email khảo sát mức độ hài lòng khách hàng.

Một record-triggered flow chung của Salesforce có thể phản ứng với các thay đổi của Case, nhưng phương án C sử dụng mô hình automation-event được xây dựng chuyên biệt của Marketing Cloud Next cho các giao tiếp marketing. Một Audience Flow phù hợp hơn cho các đối tượng theo lịch (scheduled) hoặc dựa trên segment/list, thay vì phản ứng ngay lập tức với một thay đổi bản ghi CRM riêng lẻ.

*Study Guide Reference: Campaign Design, Flow Orchestration and Content # Automation Event-Triggered Flows # Prospect, Lead, Contact, or Related Record Change.*

---

### **Question 44**
**Câu hỏi:**
A marketing manager needs to send a one-time personalized email that includes localized product names, descriptions, and image URLs. This information is stored in a CSV file and is not available in Data 360 or CRM.
What should a Marketing Cloud Next Consultant recommend?

**Các phương án:**
* **A.** Upload the CSV file to a Marketing object to be used as a data source.
* **B.** Upload the CSV file into a CRM custom object and ingest into a data stream.
* **C.** Upload the CSV file as a new data stream and map the fields to a data model object.

**Đáp án đúng:** **A. Upload the CSV file to a Marketing object to be used as a data source.**

**Giải thích:**
A Marketing Object is the most efficient solution when marketers have standalone structured data that is needed for personalization but doesn't need to become part of the enterprise Data 360 customer model.

Salesforce allows users to create a Marketing Object directly by uploading a CSV file. The platform creates the object and loads the data in a single operation, automatically inferring supported field types from the uploaded columns.

Salesforce specifically describes Marketing Objects as appropriate for product information, reference data, content variations, and personalized campaign data. The information stored in them can then be retrieved from Marketing Cloud Next content by using Handlebars or AMPscript.

Creating a CRM custom object introduces unnecessary CRM configuration for data that exists only to support a one-time marketing campaign. Similarly, creating a Data 360 data stream and mapping it to a DMO adds ingestion, mapping, processing, and governance overhead that isn't justified by this isolated personalization requirement.

**Giải thích (Tiếng Việt):**
Một Marketing Object là giải pháp hiệu quả nhất khi marketer có dữ liệu có cấu trúc độc lập, cần dùng cho việc cá nhân hóa nhưng không cần trở thành một phần của mô hình khách hàng Data 360 cấp doanh nghiệp.

Salesforce cho phép người dùng tạo một Marketing Object trực tiếp bằng cách tải lên một file CSV. Nền tảng sẽ tạo đối tượng và nạp dữ liệu trong một thao tác duy nhất, tự động suy luận các loại trường được hỗ trợ từ các cột đã tải lên.

Salesforce mô tả cụ thể Marketing Object là phù hợp cho thông tin sản phẩm, dữ liệu tham chiếu, các content variation, và dữ liệu chiến dịch được cá nhân hóa. Thông tin lưu trong đó sau đó có thể được truy xuất từ nội dung Marketing Cloud Next bằng cách sử dụng Handlebars hoặc AMPscript.

Việc tạo một custom object trong CRM sẽ tạo ra cấu hình CRM không cần thiết cho dữ liệu chỉ tồn tại để phục vụ một chiến dịch marketing một lần. Tương tự, việc tạo một data stream trong Data 360 và mapping nó với một DMO sẽ tạo thêm chi phí (overhead) về nạp dữ liệu, mapping, xử lý, và quản trị mà không được biện minh bởi yêu cầu cá nhân hóa đơn lẻ này.

*Study Guide Reference: Data Modeling, Identity Resolution and Segmentation # Marketing Objects # CSV Import and Message Personalization.*

---

### **Question 45**
**Câu hỏi:**
Northern Trail Outfitters (NTO) is confused about why its newly imported data is not immediately available and why identity resolution does not update instantly. NTO's identity resolution follows the default automated schedule.
What should the Marketing Cloud Next Consultant explain about the timing of data syncs and identity resolution?

**Các phương án:**
* **A.** Most new data syncs about every 10 minutes, but identity resolution runs only once per day.
* **B.** New data syncs once per day, and identity resolution runs about every 10 minutes.
* **C.** All data syncs instantly, but identity resolution runs only once per week.

**Đáp án đúng:** **A. Most new data syncs about every 10 minutes, but identity resolution runs only once per day.**

**Giải thích:**
Option A most accurately reflects the different processing cadences involved. For Salesforce CRM data streams in Data 360, Salesforce documents an incremental refresh every 10 minutes after the initial full refresh. These refreshes bring newly created or changed CRM records into Data 360, although actual completion times can vary depending on processing conditions.

Identity Resolution operates on a different schedule. Once an identity resolution ruleset is published, Salesforce schedules it to run at least once per day by default. Identity Resolution is therefore not a synchronous operation that reruns every time an individual source record arrives. It periodically evaluates eligible source records according to configured match rules and then applies reconciliation logic to produce unified profiles.

Option B reverses these two schedules. Option C is incorrect because CRM incremental ingestion isn't universally instantaneous, and published identity-resolution rulesets aren't limited to weekly execution.

The 10-minute figure should specifically be understood in the context of the standard Salesforce CRM incremental connector behavior described in Salesforce documentation.

**Giải thích (Tiếng Việt):**
Phương án A phản ánh chính xác nhất các nhịp độ xử lý (processing cadence) khác nhau liên quan đến tình huống này. Đối với các data stream CRM của Salesforce trong Data 360, Salesforce ghi nhận việc refresh gia tăng (incremental) diễn ra khoảng mỗi 10 phút sau lần full refresh ban đầu. Các lần refresh này đưa các bản ghi CRM mới được tạo hoặc đã thay đổi vào Data 360, mặc dù thời gian hoàn tất thực tế có thể thay đổi tùy điều kiện xử lý.

Identity Resolution hoạt động theo một lịch trình khác. Sau khi một identity resolution ruleset được publish, Salesforce theo mặc định lên lịch cho nó chạy ít nhất một lần mỗi ngày. Do đó, Identity Resolution không phải là một thao tác đồng bộ chạy lại mỗi khi có một bản ghi nguồn cá nhân mới đến. Nó định kỳ đánh giá các bản ghi nguồn đủ điều kiện theo các match rule đã cấu hình, sau đó áp dụng logic reconciliation để tạo ra các unified profile.

Phương án B đảo ngược hai lịch trình này. Phương án C sai vì việc nạp dữ liệu gia tăng từ CRM không phải lúc nào cũng tức thời trên mọi trường hợp, và các identity-resolution ruleset đã publish không bị giới hạn chỉ chạy hằng tuần.

Con số 10 phút cần được hiểu cụ thể trong bối cảnh hành vi kết nối gia tăng (incremental connector) tiêu chuẩn của Salesforce CRM được mô tả trong tài liệu Salesforce.

*Study Guide Reference: Data Modeling, Identity Resolution and Segmentation # Data 360 # Identity Resolution Rulesets and Data Stream Processing.*

---

### **Question 46**
**Câu hỏi:**
The marketing team at Northern Trail Outfitters needs to deploy a large group of new audience segments next week.
To prevent an unexpected credit spike in their Digital Wallet, which configuration settings should the team check and adjust to make sure the segments run efficiently before any data processing begins?

**Các phương án:**
* **A.** Real-Time Data Graph association, Broadcast Flow activation, and Storage Allocation limits
* **B.** Segment on Entity, Include or Exclude criteria, and Rank or Limit rules
* **C.** Run Mode, Frequency, Ends, and Lookback Window

**Đáp án đúng:** **C. Run Mode, Frequency, Ends, and Lookback Window**

**Giải thích:**
Salesforce specifically recommends optimizing Run Mode, scheduling frequency, end conditions, and Lookback Window to reduce Data 360 segmentation credit consumption.
Run Mode determines whether a segment publishes automatically or only when requested. During development or testing, Salesforce recommends avoiding unnecessary scheduled publishes. Frequency directly affects how often Data 360 recomputes segment membership; running more often than the source data changes wastes credits. The Ends setting prevents a segment from continuing to execute after the business need has expired.
The Lookback Window is equally important because it controls how much historical data must be evaluated. Narrowing the window to the minimum period required by the use case reduces records processed and therefore processing costs.
The criteria identified in option B affect segment definition and results but don't represent the specific billing-optimization controls Salesforce highlights before processing begins. Option A combines unrelated configuration concepts.

**Giải thích (Tiếng Việt):**
Salesforce khuyến nghị cụ thể việc tối ưu hóa Run Mode, tần suất lập lịch (frequency), điều kiện kết thúc, và Lookback Window để giảm mức tiêu thụ credit segmentation trong Data 360.
Run Mode xác định liệu một segment có publish tự động hay chỉ khi được yêu cầu. Trong quá trình phát triển hoặc kiểm thử, Salesforce khuyến nghị tránh các lần publish theo lịch không cần thiết. Frequency ảnh hưởng trực tiếp đến tần suất Data 360 tính toán lại thành viên của segment; chạy thường xuyên hơn mức dữ liệu nguồn thực sự thay đổi sẽ gây lãng phí credit. Cài đặt Ends ngăn không cho một segment tiếp tục thực thi sau khi nhu cầu nghiệp vụ đã hết hiệu lực.
Lookback Window cũng quan trọng không kém vì nó kiểm soát lượng dữ liệu lịch sử cần được đánh giá. Việc thu hẹp cửa sổ này xuống mức tối thiểu cần thiết cho use case sẽ giảm số bản ghi được xử lý và do đó giảm chi phí xử lý.
Các tiêu chí được nêu trong phương án B ảnh hưởng đến việc định nghĩa segment và kết quả, nhưng không phải là các cơ chế tối ưu hóa chi phí (billing-optimization) cụ thể mà Salesforce nhấn mạnh trước khi quá trình xử lý bắt đầu. Phương án A kết hợp các khái niệm cấu hình không liên quan với nhau.

*Study Guide Reference: Data Modeling, Identity Resolution and Segmentation # Segmentation # Billing Considerations and Credit Optimization.*

---

### **Question 47**
**Câu hỏi:**
A Marketing Cloud Next Consultant observes a spike in Data Services Credits usage in Digital Wallet. The consultant already optimized the number of rows processed by Identity Resolution.
Which other method should the consultant use to reduce credit consumption?

**Các phương án:**
* **A.** Disable "Run jobs automatically" on the identity resolution rule(s).
* **B.** Maintain multiple active rulesets per primary Data Model Object (DMO) per data space.
* **C.** Delete and recreate data streams to remove unused records.

**Đáp án đúng:** **A. Disable "Run jobs automatically" on the identity resolution rule(s).**

**Giải thích:**
Identity Resolution can be a significant consumer of Data Services Credits because profile-unification jobs process qualifying source records. Salesforce specifically recommends controlling unnecessary identity-resolution execution when configuring or modifying rulesets. One supported optimization is to disable Run jobs automatically while making configuration changes and use Run Now deliberately when processing is actually required. This prevents repeated automatic runs while administrators are iterating on match, reconciliation, or filtering logic.
Salesforce also recommends keeping only one active ruleset when possible to reduce usage costs. Therefore, option B would move in the wrong direction: maintaining multiple active rulesets can increase processing and credit consumption rather than reduce it.
Option C is also inappropriate. Recreating data streams can cause unnecessary data reprocessing and isn't the recommended credit-management technique. Data filtering and sensible scheduling are much more controlled approaches.

**Giải thích (Tiếng Việt):**
Identity Resolution có thể tiêu tốn một lượng đáng kể Data Services Credits vì các job hợp nhất profile phải xử lý các bản ghi nguồn đủ điều kiện. Salesforce khuyến nghị cụ thể việc kiểm soát các lần chạy identity-resolution không cần thiết khi cấu hình hoặc chỉnh sửa ruleset. Một cách tối ưu hóa được hỗ trợ là tắt tùy chọn "Run jobs automatically" trong khi đang thực hiện các thay đổi cấu hình, và chủ động dùng Run Now khi thực sự cần xử lý. Điều này ngăn việc chạy tự động lặp lại trong khi quản trị viên đang chỉnh sửa dần logic match, reconciliation, hoặc filtering.
Salesforce cũng khuyến nghị chỉ nên giữ một ruleset đang hoạt động (active) khi có thể, để giảm chi phí sử dụng. Do đó, phương án B sẽ đi theo hướng sai: việc duy trì nhiều ruleset đang hoạt động cùng lúc có thể làm tăng khối lượng xử lý và mức tiêu thụ credit thay vì giảm nó.
Phương án C cũng không phù hợp. Việc tạo lại các data stream có thể gây ra việc xử lý lại dữ liệu không cần thiết và không phải là kỹ thuật quản lý credit được khuyến nghị. Việc lọc dữ liệu (data filtering) và lập lịch hợp lý là những cách tiếp cận có kiểm soát tốt hơn nhiều.

*Study Guide Reference: Data Modeling, Identity Resolution and Segmentation # Identity Resolution # Data Services Billable Usage Types and cost optimization.*

---

### **Question 48**
**Câu hỏi:**
Northern Trail Outfitters wants website visitors to be able to register for an upcoming event on a landing page. When a visitor submits the registration form, a Lead record should be created in CRM.
Which set of components should a Marketing Cloud Next Consultant configure to support this use case?

**Các phương án:**
* **A.** Landing page, form handler, and data stream
* **B.** Landing page, form, and flow
* **C.** Web-to-lead form, data stream, and flow

**Đáp án đúng:** **B. Landing page, form, and flow**

**Giải thích:**
Marketing Cloud Next's native lead-generation architecture uses a landing page, form, and flow. Salesforce states that forms collect visitor information, landing pages host the forms, and flows process the submitted values. When a Signup Form campaign is used, Marketing Cloud Next can automatically create and connect these assets.
The form can use Salesforce Lead as a data source. After submission, the associated flow performs the appropriate CRM actions, such as creating the Lead and optionally creating consent or sending follow-up communications. Salesforce specifically describes a form as having two functional pieces: its fields/settings and the flow that processes submitted data.
A form handler is generally used when integrating external forms rather than when building the registration experience natively on a Marketing Cloud Next landing page. A separate Data 360 data stream isn't required simply to create the CRM Lead from the native form.

**Giải thích (Tiếng Việt):**
Kiến trúc tạo lead (lead-generation) gốc của Marketing Cloud Next sử dụng một landing page, một form, và một flow. Salesforce nêu rằng form thu thập thông tin khách truy cập, landing page lưu trữ (host) các form, và flow xử lý các giá trị đã gửi. Khi một campaign dạng Signup Form được sử dụng, Marketing Cloud Next có thể tự động tạo và kết nối các asset này.
Form có thể sử dụng Salesforce Lead làm nguồn dữ liệu. Sau khi gửi form, flow liên kết sẽ thực hiện các hành động CRM phù hợp, chẳng hạn tạo Lead và tùy chọn tạo consent hoặc gửi các giao tiếp tiếp theo. Salesforce mô tả cụ thể một form gồm hai phần chức năng: các trường/cài đặt của nó, và flow xử lý dữ liệu đã gửi.
Một form handler thường được dùng khi tích hợp các form bên ngoài, chứ không phải khi xây dựng trải nghiệm đăng ký một cách gốc (natively) trên một landing page của Marketing Cloud Next. Một data stream Data 360 riêng biệt không phải là điều bắt buộc chỉ để tạo Lead CRM từ form gốc.

*Study Guide Reference: Campaign Design, Flow Orchestration and Content # Forms and Landing Pages # Signup Form Campaigns and Lead Creation.*

---

### **Question 49**
**Câu hỏi:**
Northern Trail Outfitters needs to personalize an email with:
* The recipient's assigned sales rep's name (stored in Agentforce Sales)
* A unique, time-sensitive promo code (managed in Marketing Cloud Next)

Which data sources should the company use for each?

**Các phương án:**
* **A.** Salesforce Record for the sales rep's name and an Offer for the promo code
* **B.** Apex Class for the sales rep's name and a Data Graph for the promo code
* **C.** Data Graph for both the sales rep's name and the promo code

**Đáp án đúng:** **A. Salesforce Record for the sales rep's name and an Offer for the promo code**

**Giải thích:**
Marketing Cloud Next supports both Salesforce Record and Offer as native email personalization data sources. Salesforce Record is designed to surface current business information from Salesforce objects.
Salesforce specifically notes that marketers can add a Salesforce Record data source and reference Salesforce object fields directly in email content. That makes it appropriate for a recipient's assigned sales representative when the representative relationship is maintained in Salesforce/Agentforce Sales data.
The Offer data provider is specifically designed for promotions. Salesforce states that marketers can add an Offer as an email data source and use merge fields for values such as the offer name, description, or coupon code. It also supports multiple offer providers and conditional targeting based on customer attributes.
An Apex Class would be unnecessary custom logic for retrieving an ordinary Salesforce business attribute. A Data Graph also isn't the natural mechanism for a Marketing Cloud Next-managed, time-sensitive offer code when the purpose-built Offer data source exists.

**Giải thích (Tiếng Việt):**
Marketing Cloud Next hỗ trợ cả Salesforce Record và Offer như là các nguồn dữ liệu cá nhân hóa email gốc (native). Salesforce Record được thiết kế để hiển thị thông tin nghiệp vụ hiện tại từ các đối tượng Salesforce.
Salesforce nêu cụ thể rằng marketer có thể thêm một nguồn dữ liệu Salesforce Record và tham chiếu trực tiếp các trường của đối tượng Salesforce trong nội dung email. Điều đó khiến nó phù hợp cho tên của sales representative được gán cho người nhận, khi mối quan hệ đại diện này được duy trì trong dữ liệu Salesforce/Agentforce Sales.
Data provider Offer được thiết kế chuyên biệt cho các khuyến mãi. Salesforce nêu rằng marketer có thể thêm một Offer làm nguồn dữ liệu email và sử dụng merge field cho các giá trị như tên offer, mô tả, hoặc mã coupon. Nó cũng hỗ trợ nhiều nhà cung cấp offer (offer provider) và việc target có điều kiện dựa trên các thuộc tính khách hàng.
Một Apex Class sẽ là logic tùy chỉnh không cần thiết để truy xuất một thuộc tính nghiệp vụ Salesforce thông thường. Một Data Graph cũng không phải là cơ chế tự nhiên cho một mã offer nhạy cảm về thời gian được quản lý bởi Marketing Cloud Next, khi đã có sẵn nguồn dữ liệu Offer được xây dựng chuyên biệt.

*Study Guide Reference: Campaign Design, Flow Orchestration and Content # Personalization Data Sources # Salesforce Record and Offer.*

---

### **Question 50**
**Câu hỏi:**
Northern Trail Outfitters ingests customer records from its commerce and loyalty systems into Data 360. The records represent the same customer but have different source identifiers.
How does Identity Resolution determine that these records belong to the same Unified Individual?

**Các phương án:**
* **A.** It merges the source records into a single Individual record based on survivorship rules.
* **B.** It applies reconciliation rules to match records and determine the preferred attribute values.
* **C.** It applies match rules to compare profile attributes and identify Individual records that should be unified.

**Đáp án đúng:** **C. It applies match rules to compare profile attributes and identify Individual records that should be unified.**

**Giải thích:**
Match rules determine whether separate source profiles represent the same real-world individual. Data 360 Identity Resolution evaluates configured attributes and matching methods—such as normalized email, normalized phone, name, party identifiers, or device identifiers—to decide which Individual records should belong to the same Unified Individual.
Salesforce provides default and custom match rules. For example, default configurations can compare fuzzy first name, exact last name, and normalized email or telephone values. Multiple rules can coexist within an Identity Resolution ruleset.
Reconciliation rules serve a later and fundamentally different purpose. After records have been matched, reconciliation determines which values become representative unified-profile attributes—for example, whether CRM or loyalty should supply the preferred First Name. Therefore B confuses matching with attribute-value selection.
Identity Resolution also doesn't destructively merge the source records into one Individual record. Source profiles remain available and are linked through the resulting unified profile.

**Giải thích (Tiếng Việt):**
Match rule xác định liệu các profile nguồn riêng biệt có đại diện cho cùng một cá nhân thực tế hay không. Identity Resolution trong Data 360 đánh giá các thuộc tính và phương pháp so khớp đã cấu hình — chẳng hạn như email đã chuẩn hóa (normalized), số điện thoại đã chuẩn hóa, tên, các định danh party (party identifier), hoặc định danh thiết bị — để quyết định những bản ghi Individual nào nên thuộc về cùng một Unified Individual.
Salesforce cung cấp cả match rule mặc định và tùy chỉnh. Ví dụ, các cấu hình mặc định có thể so sánh first name theo kiểu mờ (fuzzy), last name khớp chính xác, và các giá trị email hoặc số điện thoại đã chuẩn hóa. Nhiều rule có thể cùng tồn tại trong một Identity Resolution ruleset.
Reconciliation rule phục vụ một mục đích khác về sau và về bản chất khác biệt. Sau khi các bản ghi đã được so khớp (matched), reconciliation xác định giá trị nào sẽ trở thành thuộc tính đại diện trong unified profile — ví dụ, liệu CRM hay loyalty nên cung cấp First Name được ưu tiên. Do đó, phương án B nhầm lẫn giữa việc so khớp (matching) và việc lựa chọn giá trị thuộc tính.
Identity Resolution cũng không gộp các bản ghi nguồn một cách phá hủy (destructively) thành một bản ghi Individual duy nhất. Các profile nguồn vẫn tồn tại và được liên kết thông qua unified profile kết quả.

*Study Guide Reference: Data Modeling, Identity Resolution and Segmentation # Identity Resolution # Match Rules versus Reconciliation Rules.*

---

### **Question 51**
**Câu hỏi:**
A Marketing Cloud Next Consultant is preparing to send emails using an authenticated custom domain. After adding the domain in the Authenticated Domains setup page, Marketing Cloud Next generates the required DNS records.
Which action must the consultant perform next to complete the domain authentication process?

**Các phương án:**
* **A.** Upload the generated TXT record to their domain's DNS provider.
* **B.** Add the generated CNAME and DKIM records to their domain's DNS provider.
* **C.** Create a new Sender Authentication Package within Marketing Cloud Next.

**Đáp án đúng:** **B. Add the generated CNAME and DKIM records to their domain's DNS provider.**

**Giải thích:**
After the consultant adds a sending domain, Unified Messaging generates the DNS configuration necessary to authenticate that domain. The required next step is to copy the generated DNS entries and configure them with the organization's DNS provider. Salesforce's current setup procedure states that the generated entries include CNAME and DKIM-related records, after which the consultant returns to Salesforce and verifies the domain.
A standalone TXT ownership record isn't sufficient for Marketing Cloud Next email authentication in this scenario. Sender Authentication Package is terminology associated primarily with the legacy Marketing Cloud Engagement configuration model and isn't how Marketing Cloud Next Unified Messaging authenticates a new sending domain.

**Giải thích (Tiếng Việt):**
Sau khi consultant thêm một sending domain, Unified Messaging sẽ tạo ra cấu hình DNS cần thiết để xác thực domain đó. Bước tiếp theo bắt buộc là sao chép các mục DNS đã được tạo ra và cấu hình chúng với nhà cung cấp DNS của tổ chức. Quy trình thiết lập hiện tại của Salesforce nêu rằng các mục được tạo ra bao gồm các bản ghi CNAME và các bản ghi liên quan đến DKIM, sau đó consultant quay lại Salesforce và xác minh domain.
Một bản ghi TXT xác nhận quyền sở hữu đứng riêng lẻ là không đủ cho việc xác thực email của Marketing Cloud Next trong tình huống này. Sender Authentication Package là thuật ngữ chủ yếu gắn với mô hình cấu hình cũ của Marketing Cloud Engagement, và không phải là cách mà Unified Messaging của Marketing Cloud Next xác thực một sending domain mới.

*Study Guide Reference: Platform Setup and Governance # Unified Messaging # Authenticated Sending Domains and DNS Authentication.*

---

### **Question 52**
**Câu hỏi:**
A Marketing Cloud Next Consultant wants to automate a weekly promotional email to a targeted audience of high-value customers identified within Data 360.
Which flow type and configuration should the consultant select?

**Các phương án:**
* **A.** Build a schedule-triggered flow configured to run weekly and use a Get Records element to query the high-value customer data model object (DMO).
* **B.** Build an audience flow using a Segment data source (the customer segment) and configure the flow to execute weekly.
* **C.** Build a Data 360-triggered flow on the high-value customer data model object (DMO) and configure a Scheduled Path to execute weekly.

**Đáp án đúng:** **B. Build an audience flow using a Segment data source (the customer segment) and configure the flow to execute weekly.**

**Giải thích:**
An Audience Flow with Segment as the audience source is specifically designed for scheduled marketing communications to populations defined in Data 360. Salesforce states that an Audience Flow runs on a schedule and can use a Segment, List, Record, or Campaign as its audience source. When Segment is selected, the resulting flow targets members of a published Data 360 segment.
Because NTO already has a defined population of high-value customers, the consultant should use that segment rather than manually retrieving DMO records. The weekly schedule can then control campaign execution, while the segment determines membership based on current customer profile and behavioral attributes.
A generic schedule-triggered flow with Get Records bypasses the purpose-built Marketing Cloud Next segment-flow architecture. A Data 360-triggered flow is intended primarily to react to Data 360 record changes, not to execute a recurring weekly campaign against an audience.

**Giải thích (Tiếng Việt):**
Một Audience Flow với Segment làm audience source được thiết kế chuyên biệt cho các giao tiếp marketing theo lịch (scheduled) đến các nhóm đối tượng được định nghĩa trong Data 360. Salesforce nêu rằng một Audience Flow chạy theo lịch và có thể dùng Segment, List, Record, hoặc Campaign làm audience source của nó. Khi Segment được chọn, flow kết quả sẽ nhắm mục tiêu đến các thành viên của một segment đã được publish trong Data 360.
Vì NTO đã có sẵn một nhóm đối tượng khách hàng giá trị cao được định nghĩa từ trước, consultant nên sử dụng segment đó thay vì thủ công truy xuất các bản ghi DMO. Lịch chạy hằng tuần sau đó có thể kiểm soát việc thực thi chiến dịch, trong khi segment quyết định thành viên dựa trên profile khách hàng hiện tại và các thuộc tính hành vi.
Một schedule-triggered flow chung sử dụng Get Records sẽ bỏ qua kiến trúc segment-flow được xây dựng chuyên biệt của Marketing Cloud Next. Một Data 360-triggered flow chủ yếu nhằm phản ứng với các thay đổi bản ghi trong Data 360, chứ không phải để thực thi một chiến dịch định kỳ hằng tuần nhắm vào một đối tượng mục tiêu.

*Study Guide Reference: Campaign Design, Flow Orchestration and Content # Audience Flows # Segment Audience Source and Scheduling.*

---

### **Question 53**
**Câu hỏi:**
Northern Trail Outfitters (NTO) wants to use dynamic reply addresses. A Marketing Cloud Next Consultant advises NTO that it needs to have the domain authorized. The consultant adds the domain into the "Authorized Email Domains" list.
What is the next step to complete the verification process?

**Các phương án:**
* **A.** Create an Authenticated From Address using the domain.
* **B.** Assign the domain to a Sender Authentication Package.
* **C.** Confirm domain ownership by adding a generated TXT record to the DNS.

**Đáp án đúng:** **C. Confirm domain ownership by adding a generated TXT record to the DNS.**

**Giải thích:**
Dynamic reply addresses require an authorized email domain, which is different from an authenticated sending domain. After the consultant adds the domain under Unified Messaging > Authorized Email Domains, Salesforce generates a verification code. The administrator must add that value to the organization's DNS as a TXT record, then return to Salesforce and verify the domain.
Salesforce uses this verification to establish domain ownership before Marketing Cloud Next allows dynamic reply-to addresses on that domain. If a dynamically resolved reply address uses an unauthorized domain, Marketing Cloud Next falls back to the configured fallback reply address.
An Authenticated From Address pertains to outbound email sending rather than authorizing dynamic replies. Sender Authentication Package is associated with other Marketing Cloud architectures and isn't the next step in Marketing Cloud Next's Authorized Email Domains workflow.

**Giải thích (Tiếng Việt):**
Dynamic reply address đòi hỏi một authorized email domain, khác với một authenticated sending domain. Sau khi consultant thêm domain trong Unified Messaging > Authorized Email Domains, Salesforce sẽ tạo ra một mã xác minh (verification code). Quản trị viên phải thêm giá trị đó vào DNS của tổ chức dưới dạng một bản ghi TXT, sau đó quay lại Salesforce và xác minh domain.
Salesforce sử dụng bước xác minh này để thiết lập quyền sở hữu domain trước khi Marketing Cloud Next cho phép các địa chỉ reply-to động (dynamic) trên domain đó. Nếu một địa chỉ reply được phân giải động sử dụng một domain chưa được authorize, Marketing Cloud Next sẽ quay về sử dụng địa chỉ reply dự phòng (fallback) đã cấu hình.
Một Authenticated From Address liên quan đến việc gửi email đi (outbound), chứ không phải việc authorize các reply động. Sender Authentication Package gắn với các kiến trúc Marketing Cloud khác, và không phải là bước tiếp theo trong workflow Authorized Email Domains của Marketing Cloud Next.

*Study Guide Reference: Platform Setup and Governance # Unified Messaging # Authorized Email Domains and Dynamic Reply Addresses.*

---

### **Question 54**
**Câu hỏi:**
Northern Trail Outfitters uses distinct Business Units for each of its shoe lines. The central marketing team needs to provide a set of legally approved brand logos and disclaimers that all marketers, regardless of Business Unit, must use in their emails. The goal is to enforce brand consistency while giving Business Unit marketers the ability to create their own campaigns.
Which governance model should the Marketing Cloud Next Consultant recommend to meet this requirement?

**Các phương án:**
* **A.** Assign marketers to a new permission set for access to a central content folder inside the enhanced CMS workspace.
* **B.** Use a central enhanced CMS workspace and publish approved content to the Common Assets library.
* **C.** Store the approved assets in one Business Unit's enhanced CMS workspace and grant contributor access to all users.

**Đáp án đúng:** **B. Use a central enhanced CMS workspace and publish approved content to the Common Assets library.**

**Giải thích:**
Common Assets is specifically designed to distribute governed reusable content across Marketing Cloud Next Business Units. Salesforce states that Common Assets is a library that makes content available to all Business Units. Members can post approved content from their workspace to the library, and marketers in other Business Units can copy that content into their own workspaces.
This makes it well suited to centrally governed items such as logos, legal disclaimers, approved documents, forms, landing-page templates, and email assets.
Option A incorrectly assumes ordinary folder permissions provide a cross-Business-Unit governance mechanism. Option C would grant users access directly into another Business Unit's workspace, undermining the isolation that Business Units are intended to provide.
Using a central workspace as the authoritative creation location while publishing approved reusable assets through Common Assets preserves both centralized governance and regional campaign autonomy.

**Giải thích (Tiếng Việt):**
Common Assets được thiết kế chuyên biệt để phân phối nội dung có thể tái sử dụng, được quản trị (governed), trên toàn bộ các Business Unit của Marketing Cloud Next. Salesforce nêu rằng Common Assets là một thư viện làm cho nội dung khả dụng đối với tất cả các Business Unit. Thành viên có thể đăng (post) nội dung đã được phê duyệt từ workspace của họ lên thư viện, và marketer ở các Business Unit khác có thể sao chép nội dung đó vào workspace của riêng họ.
Điều này khiến nó rất phù hợp cho các hạng mục được quản trị tập trung như logo, tuyên bố miễn trừ pháp lý (disclaimer), tài liệu đã được phê duyệt, form, mẫu landing page, và các asset email.
Phương án A giả định sai rằng các quyền thư mục thông thường cung cấp một cơ chế quản trị xuyên Business Unit. Phương án C sẽ cấp cho người dùng quyền truy cập trực tiếp vào workspace của một Business Unit khác, làm suy yếu tính cách ly mà các Business Unit vốn được thiết kế để cung cấp.
Việc dùng một workspace trung tâm làm nơi tạo nội dung có thẩm quyền, đồng thời publish các asset có thể tái sử dụng đã được phê duyệt thông qua Common Assets, giúp bảo toàn cả sự quản trị tập trung lẫn quyền tự chủ trong chiến dịch ở từng khu vực.

*Study Guide Reference: Platform Setup and Governance # Business Units # Common Assets and Centralized Content Governance.*

---

### **Question 55**
**Câu hỏi:**
Northern Trail Outfitters (NTO) wants to send an immediate SMS message with a white paper link to anyone who submits a lead form on the company website. NTO needs to automate this response based on the real-time submission.
Which flow type should the Marketing Cloud Next Consultant configure to meet this requirement?

**Các phương án:**
* **A.** Activation-triggered
* **B.** Automation event-triggered
* **C.** Record-triggered

**Đáp án đúng:** **B. Automation event-triggered**

**Giải thích:**
Automation event-triggered flow is the current verified answer. Salesforce specifically provides a Form Submission Automation Event that launches an automation event-triggered flow whenever a configured marketing form is submitted. Salesforce describes this flow type as the mechanism for automatically responding to events such as form submissions, subscription activity, orders, and other customer behaviors.
This precisely matches the requirement: the action must occur because the customer submitted a web form. The event can launch the flow, after which the Send SMS Message functionality can deliver the white-paper link, subject to valid SMS consent and channel configuration.
An activation-triggered flow is driven by publication of Data 360 activation data and isn't the direct event architecture for an individual form submission. A standard record-triggered flow reacts to creation or changes of Salesforce records but is no longer the preferred Marketing Cloud Next mechanism when the triggering business event is a supported form submission.

**Giải thích (Tiếng Việt):**
Automation event-triggered flow là đáp án hiện đã được xác nhận. Salesforce cung cấp cụ thể một Form Submission Automation Event, khởi chạy một automation event-triggered flow bất cứ khi nào một marketing form đã cấu hình được gửi. Salesforce mô tả loại flow này là cơ chế để tự động phản hồi các sự kiện như gửi form, hoạt động subscription, đơn hàng, và các hành vi khác của khách hàng.
Điều này khớp chính xác với yêu cầu: hành động phải xảy ra vì khách hàng đã gửi một web form. Sự kiện có thể khởi chạy flow, sau đó chức năng Send SMS Message có thể gửi liên kết white paper, với điều kiện có consent SMS hợp lệ và cấu hình kênh phù hợp.
Một activation-triggered flow được điều khiển bởi việc publish dữ liệu activation trong Data 360 và không phải là kiến trúc sự kiện trực tiếp cho một lần gửi form riêng lẻ. Một record-triggered flow tiêu chuẩn phản ứng với việc tạo hoặc thay đổi các bản ghi Salesforce, nhưng không còn là cơ chế được ưu tiên của Marketing Cloud Next khi sự kiện nghiệp vụ kích hoạt là một lần gửi form được hỗ trợ.

*Study Guide Reference: Campaign Design, Flow Orchestration and Content # Automation Event-Triggered Flows # Form Submission Events.*

---

### **Question 56**
**Câu hỏi:**
Northern Trail Outfitters wants to configure its SMS channel so that when a customer replies to a promotional text with a custom question, the interaction is automatically handed off to an AI agent for ongoing support.
Which configuration should a Marketing Cloud Next Consultant implement to handle this inbound response?

**Các phương án:**
* **A.** Omni-Channel flow to route the inbound Messaging Session to the AI agent
* **B.** Record-triggered flow on the Messaging Session object to route the session to the AI agent
* **C.** Assignment rule on the Messaging Session object to route the session to the AI agent

**Đáp án đúng:** **A. Omni-Channel flow to route the inbound Messaging Session to the AI agent**

**Giải thích:**
Omni-Channel is Salesforce's routing engine for directing inbound conversational work — such as an SMS reply — to an available human or AI agent. When a customer replies to a promotional text, Marketing Cloud Next represents that inbound interaction as a Messaging Session, and an Omni-Channel flow configured to trigger on the inbound message is the supported mechanism to route that session to an Agentforce agent for continued, context-aware support.
A record-triggered flow on the Messaging Session object isn't the designed real-time conversational routing path; record-triggered flows react to record DML rather than managing live presence-based queue assignment. Similarly, a standard CRM assignment rule is built for owner assignment on records like Cases or Leads, not for routing live conversational sessions to an agent. Omni-Channel is purpose-built for this hand-off scenario.

**Giải thích (Tiếng Việt):**
Omni-Channel là công cụ định tuyến (routing engine) của Salesforce dùng để chuyển các công việc hội thoại đến (inbound conversational work) — chẳng hạn như một phản hồi SMS — đến một agent con người hoặc AI agent đang sẵn sàng. Khi một khách hàng trả lời một tin nhắn quảng cáo, Marketing Cloud Next thể hiện tương tác đến đó dưới dạng một Messaging Session, và một Omni-Channel flow được cấu hình để kích hoạt khi có tin nhắn đến chính là cơ chế được hỗ trợ để định tuyến session đó đến một Agentforce agent nhằm tiếp tục hỗ trợ có nhận biết ngữ cảnh (context-aware).
Một record-triggered flow trên đối tượng Messaging Session không phải là con đường định tuyến hội thoại theo thời gian thực được thiết kế cho mục đích này; record-triggered flow phản ứng với các thao tác DML trên bản ghi, chứ không quản lý việc gán hàng đợi (queue assignment) dựa trên trạng thái hiện diện (presence) theo thời gian thực. Tương tự, một assignment rule CRM tiêu chuẩn được xây dựng để gán chủ sở hữu (owner) cho các bản ghi như Case hay Lead, chứ không phải để định tuyến các session hội thoại trực tiếp đến một agent. Omni-Channel được xây dựng chuyên biệt cho tình huống chuyển giao (hand-off) này.
*Study Guide Reference: Agentforce and AI Innovation # Conversational Messaging # Omni-Channel Routing for SMS Replies.*

---

### **Question 57**
**Câu hỏi:**
Northern Trail Outfitters (NTO) has customers who opted in to its "Promotions" email subscription but later opted out. NTO is concerned its "Product Updates" emails will also stop sending to those customers.
What should the Marketing Cloud Next Consultant do to address this concern?

**Các phương án:**
* **A.** Advise NTO that its "Product Updates" emails will continue sending, since Marketing Cloud Next manages consent at the communication subscription level and an opt-out on one subscription does not affect other subscriptions.
* **B.** Advise NTO to import a new subscription file related to the "Product Updates" subscription, since an opt-out in Marketing Cloud Next is applied globally across all subscriptions for that email address.
* **C.** Advise NTO to set up an automated re-opt-in campaign targeting opted-out customers, since Marketing Cloud Next requires an active OPT_IN record to be refreshed every 90 days to remain valid.

**Đáp án đúng:** **A. Advise NTO that its "Product Updates" emails will continue sending, since Marketing Cloud Next manages consent at the communication subscription level and an opt-out on one subscription does not affect other subscriptions.**

**Giải thích:**
Marketing Cloud Next's consent model is scoped to the combination of contact point, channel, and Communication Subscription — not to the customer's email address as a whole. Each subscription (such as "Promotions" and "Product Updates") maintains its own independent Communication Subscription Consent record. Opting out of "Promotions" only changes eligibility for that specific subscription; it has no effect on the separate consent record governing "Product Updates," which continues sending normally.
Option B describes a global, address-wide opt-out behavior that doesn't reflect how Marketing Cloud Next's per-subscription consent model works. Option C invents a 90-day OPT_IN expiration requirement that doesn't exist in the platform — consent remains valid until it is explicitly changed, not on a rolling expiration timer.

**Giải thích (Tiếng Việt):**
Mô hình consent của Marketing Cloud Next có phạm vi gắn với tổ hợp của contact point, channel, và Communication Subscription — chứ không phải gắn với toàn bộ địa chỉ email của khách hàng. Mỗi subscription (như "Promotions" và "Product Updates") duy trì một bản ghi Communication Subscription Consent độc lập của riêng nó. Việc opt out khỏi "Promotions" chỉ thay đổi tính đủ điều kiện (eligibility) cho subscription cụ thể đó; nó không ảnh hưởng đến bản ghi consent riêng biệt điều chỉnh "Product Updates," vốn vẫn tiếp tục gửi bình thường.
Phương án B mô tả một hành vi opt-out mang tính toàn cục, áp dụng cho toàn bộ địa chỉ, điều này không phản ánh đúng cách mô hình consent theo từng subscription của Marketing Cloud Next hoạt động. Phương án C bịa ra một yêu cầu hết hạn OPT_IN sau 90 ngày, điều không hề tồn tại trên nền tảng — consent vẫn có hiệu lực cho đến khi nó được thay đổi một cách rõ ràng, chứ không theo một bộ đếm hết hạn xoay vòng.
*Study Guide Reference: Consent # Consent Management Concepts # Per-Subscription Consent Scope.*

---

### **Question 58**
**Câu hỏi:**
Northern Trail Outfitters has enabled Email Engagement Scoring in Marketing Cloud Next to generate predictions for email opens, clicks, and unsubscribes.
Which data model object (DMO) stores these predictive engagement scores for reporting and segmentation?

**Các phương án:**
* **A.** Email Engagement Metrics
* **B.** Email Engagement Profile
* **C.** Email Engagement Score

**Đáp án đúng:** **C. Email Engagement Score**

**Giải thích:**
When Email Engagement Scoring is enabled, Marketing Cloud Next writes the resulting predictive likelihoods — such as probability to open, click, or unsubscribe — into a dedicated DMO named Email Engagement Score. Because this is a standard DMO, its predictive fields can be referenced directly in Analytics reporting and used as segmentation criteria alongside other Data 360 attributes.
"Email Engagement Metrics" and "Email Engagement Profile" are plausible-sounding but incorrect names; they don't correspond to an actual Marketing Cloud Next DMO used for this predictive-scoring capability.

**Giải thích (Tiếng Việt):**
Khi Email Engagement Scoring được bật, Marketing Cloud Next ghi các khả năng dự đoán (predictive likelihood) kết quả — chẳng hạn xác suất mở, click, hoặc hủy đăng ký — vào một DMO chuyên biệt có tên Email Engagement Score. Vì đây là một DMO tiêu chuẩn, các trường dự đoán của nó có thể được tham chiếu trực tiếp trong báo cáo Analytics và được dùng làm tiêu chí segmentation cùng với các thuộc tính Data 360 khác.
"Email Engagement Metrics" và "Email Engagement Profile" là những cái tên nghe có vẻ hợp lý nhưng không đúng; chúng không tương ứng với bất kỳ DMO thực tế nào của Marketing Cloud Next được dùng cho năng lực chấm điểm dự đoán này.
*Study Guide Reference: Data Modeling, Identity Resolution and Segmentation # Data 360 Objects # Email Engagement Score DMO.*

---








