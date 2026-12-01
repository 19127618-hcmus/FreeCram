# Marketing Cloud Next Consultant - Practice Exam (Part 1: Easy)

**Nguồn:** Nobuyuki Watanabe (`@marketingcloudtips`) - Medium (`https://medium.com/@marketingcloudtips/marketing-cloud-next-consultant-practice-exam-part-1-easy-5bcdc2503e04`)

**Ghi chú:** Đây là bộ đề luyện tập độ khó "Easy" (60 câu) do tác giả tự biên soạn, không phải câu hỏi thi thật. Điểm đạt của kỳ thi thật là 72%; tác giả khuyến nghị đạt tối thiểu 88% (tức tối thiểu 53/60 câu) trong bài luyện tập này.

---

## Platform Setup and Governance


### **Question 1**
**Câu hỏi:**
A company is considering implementing Marketing Cloud Next. The team wants to first understand the available capabilities and begin configuring the environment as soon as possible.
What should a Marketing Cloud Next consultant do first?

**Các phương án:**
* **A.** Enable Data 360
* **B.** Conduct a discovery session to understand the business goals and current environment
* **C.** Create the Salesforce CRM connector
* **D.** Add the default email channel

**Đáp án đúng:** **B. Conduct a discovery session to understand the business goals and current environment**

**Giải thích:**
Jumping straight into configuring Marketing Cloud Next before understanding the business is a common mistake. A consultant's first move should be discovery: learning the company's **business goals, use cases, existing systems, data landscape, channels, consent requirements, and org structure**.

Only once that context is clear can decisions be made about how to set up Data 360, identity resolution, business units, channels, and everything else.

Whenever an exam scenario asks what the consultant should do "first," the safe default answer is almost always **discovery before configuration**.

**Giải thích (Tiếng Việt):**
Việc bắt tay ngay vào cấu hình Marketing Cloud Next trước khi hiểu rõ doanh nghiệp là một sai lầm phổ biến. Việc đầu tiên mà consultant cần làm là thực hiện discovery: tìm hiểu **mục tiêu kinh doanh, use case, hệ thống hiện tại, dữ liệu, kênh truyền thông, yêu cầu về consent, và cơ cấu tổ chức** của công ty.

Chỉ khi đã nắm rõ bối cảnh đó thì mới có thể đưa ra quyết định về cách thiết lập Data 360, identity resolution, business unit, kênh truyền thông và các thành phần khác.

Khi đề thi hỏi consultant nên làm gì "đầu tiên", câu trả lời an toàn hầu như luôn là **thực hiện discovery trước khi cấu hình**.

---

### **Question 2**
**Câu hỏi:**
A system administrator is preparing to perform the initial setup of Marketing Cloud Next.
Which combination of permissions is required for the user performing the setup?

**Các phương án:**
* **A.** System Administrator + Marketing Cloud Admin
* **B.** System Administrator + Data Cloud Architect
* **C.** System Administrator + Data Cloud Architect + Marketing Cloud Admin
* **D.** Data Cloud Architect + Marketing Cloud Manager

**Đáp án đúng:** **C. System Administrator + Data Cloud Architect + Marketing Cloud Admin**

**Giải thích:**
Setting up Marketing Cloud Next requires a user holding all three of the following at once:

*   **System Administrator profile**
*   **Data Cloud Architect permission set**
*   **Marketing Cloud Admin permission set**

A common trap in this scenario is confusing **Marketing Cloud Admin** with **Marketing Cloud Manager** — only the Admin permission set qualifies for setup.

**Giải thích (Tiếng Việt):**
Để thiết lập Marketing Cloud Next, người dùng cần có đồng thời cả ba quyền sau:

*   **System Administrator profile**
*   **Data Cloud Architect permission set**
*   **Marketing Cloud Admin permission set**

Một điểm dễ nhầm lẫn trong tình huống này là lẫn lộn giữa **Marketing Cloud Admin** và **Marketing Cloud Manager** — chỉ permission set Admin mới đủ điều kiện để thực hiện setup.

---

### **Question 3**
**Câu hỏi:**
A company completed the initial setup of Marketing Cloud Next and installed the data kit. The company now wants to unify customer data to prevent duplicate emails from being sent to the same person.
Which combination of identity resolution matching rules is available during the initial setup?

**Các phương án:**
* **A.** Normalized Email / Lead to Contact / Device to Known
* **B.** Exact Email / Account to Contact / Device to Anonymous
* **C.** Normalized Email / Account to Lead / Anonymous to Known
* **D.** Exact Email / Lead Conversion / Web to Contact

**Đáp án đúng:** **A. Normalized Email / Lead to Contact / Device to Known**

**Giải thích:**
Once the data kit is installed during Marketing Cloud Next's initial setup, identity resolution becomes available to configure, and it ships with three built-in matching rules:

*   **Normalized Email**: Links records that share an email address
*   **Lead to Contact**: Connects a pre-conversion lead to the contact it becomes after conversion
*   **Device to Known**: Ties an anonymous website visitor to a known, identified profile

For the exam, focus on memorizing **what each rule is called and what it actually matches**.

**Giải thích (Tiếng Việt):**
Sau khi cài đặt data kit trong quá trình initial setup của Marketing Cloud Next, identity resolution có thể được cấu hình, đi kèm sẵn ba matching rule:

*   **Normalized Email**: Liên kết các bản ghi có chung địa chỉ email
*   **Lead to Contact**: Kết nối một lead trước khi convert với contact tương ứng sau khi convert
*   **Device to Known**: Gắn một khách truy cập web ẩn danh với một profile đã được xác định

Đối với kỳ thi, hãy tập trung ghi nhớ **tên gọi và mục đích thực sự của từng rule**.

---

### **Question 4**
**Câu hỏi:**
A global company is implementing Marketing Cloud Next Advanced Edition. It plans to create two business units to separate the marketing activities and data of its Japanese and U.S. brands.
Which data space design is correct?

**Các phương án:**
* **A.** The two business units should share a single data space
* **B.** Each business unit should be associated with a different data space
* **C.** A single business unit should be associated with multiple data spaces
* **D.** Business units don’t need to be associated with data spaces

**Đáp án đúng:** **B. Each business unit should be associated with a different data space**

**Giải thích:**
Marketing Cloud Next enforces a strict **one-to-one pairing between Business Unit and Data Space**.

That means one data space can never be shared across multiple business units.

There's also a setup detail worth remembering: the very first time business units are turned on, the system requires **creating two business units at once**, which in turn means at least two data spaces need to already be available.

**Giải thích (Tiếng Việt):**
Marketing Cloud Next áp dụng nguyên tắc **ghép cặp một-một giữa Business Unit và Data Space**.

Điều này có nghĩa là một data space không bao giờ có thể được dùng chung cho nhiều business unit.

Có một chi tiết setup cần nhớ: lần đầu tiên bật tính năng business unit, hệ thống yêu cầu **tạo cùng lúc hai business unit**, do đó cần chuẩn bị sẵn ít nhất hai data space.

---

### **Question 5**
**Câu hỏi:**
A company wants to add sales representatives as members of a business unit. The sales representatives should be able to send promotional messages and view performance dashboards, but they **shouldn’t be allowed to activate campaign flows**.
Which role is most appropriate?

**Các phương án:**
* **A.** Marketing Cloud Admin
* **B.** Marketing Cloud Manager
* **C.** Marketer-Standard
* **D.** Marketer-ReadOnly

**Đáp án đúng:** **D. Marketer-ReadOnly**

**Giải thích:**
Users assigned **Marketer-ReadOnly** are able to send promotional messages and view performance dashboards, but activating campaign flows is off-limits to them.

**Marketer-Standard**, on the other hand, does include the ability to activate flows.

Whenever a governance question hinges on what a particular user role can or cannot do, the distinction between these two roles is usually the deciding factor.

**Giải thích (Tiếng Việt):**
Người dùng có vai trò **Marketer-ReadOnly** có thể gửi tin nhắn quảng cáo và xem performance dashboard, nhưng không được phép activate campaign flow.

Ngược lại, vai trò **Marketer-Standard** có quyền activate flow.

Khi câu hỏi về governance xoay quanh việc một vai trò người dùng cụ thể được phép hay không được phép làm gì, sự khác biệt giữa hai vai trò này thường chính là yếu tố quyết định.

---

### **Question 6**
**Câu hỏi:**
With the Summer ’26 release, a company wants to deactivate a business unit that is no longer needed.
Which statement should the consultant provide?

**Các phương án:**
* **A.** The business unit can be reactivated later if necessary
* **B.** The data space associated with the deactivated business unit can be reused by another business unit
* **C.** The last remaining active business unit can also be deactivated
* **D.** Deactivation can’t be reversed, and the associated data space can’t be reused by another business unit

**Đáp án đúng:** **D. Deactivation can’t be reversed, and the associated data space can’t be reused by another business unit**

**Giải thích:**
As of Summer '26, deactivating a business unit is possible, but it's a one-way door — **once deactivated, it can't be brought back**.

A few prerequisites and side effects matter here too:

*   Any active flows tied to the business unit need to be deactivated first
*   Marketing Performance Intelligence has to be uninstalled beforehand
*   You can't deactivate the one remaining active business unit
*   The data space that was linked to it is retired along with it — no other business unit can claim it afterward

The trap to watch for: the ability to deactivate does **not** imply the ability to reactivate later.

**Giải thích (Tiếng Việt):**
Kể từ Summer '26, việc deactivate một business unit là có thể thực hiện, nhưng đây là hành động một chiều — **một khi đã deactivate thì không thể khôi phục lại**.

Có một vài điều kiện tiên quyết và hệ quả cần lưu ý:

*   Các flow đang active gắn với business unit đó phải được deactivate trước
*   Marketing Performance Intelligence phải được gỡ cài đặt trước
*   Không thể deactivate business unit active cuối cùng còn lại
*   Data space từng gắn với business unit đó cũng bị loại bỏ theo — không business unit nào khác có thể sử dụng lại nó sau đó

Điểm dễ gây nhầm lẫn: khả năng deactivate **không** đồng nghĩa với khả năng reactivate sau này.

---

### **Question 7**
**Câu hỏi:**
A company is configuring a branded email sending environment in Marketing Cloud Next. Its sending domain has already been authenticated.
The company also wants links in its emails to use a domain that reflects its own brand.
What should the company configure?

**Các phương án:**
* **A.** Verified From Address
* **B.** Branded Tracking Domain
* **C.** Custom Landing Page Domain
* **D.** Reply Mail Management

**Đáp án đúng:** **B. Branded Tracking Domain**

**Giải thích:**
Three separate domain types each control a different part of email delivery:

*   **Sending Domain**: The domain email is actually sent from
*   **Branded Tracking Domain**: The domain shown for and used to track links inside emails
*   **Custom Landing Page Domain**: The domain landing pages get published under

Since the requirement here is specifically about **how links appear in the email**, Branded Tracking Domain is what's needed.

One prerequisite to keep in mind: the sending domain has to be **fully authenticated first**, before you can set up a Branded Tracking Domain.

**Giải thích (Tiếng Việt):**
Ba loại domain riêng biệt, mỗi loại kiểm soát một phần khác nhau trong việc gửi email:

*   **Sending Domain**: Domain thực sự được dùng để gửi email
*   **Branded Tracking Domain**: Domain được hiển thị và dùng để track các link bên trong email
*   **Custom Landing Page Domain**: Domain dùng để publish landing page

Vì yêu cầu ở đây cụ thể liên quan đến **cách link hiển thị trong email**, nên Branded Tracking Domain là đáp án phù hợp.

Một điều kiện tiên quyết cần nhớ: sending domain phải được **xác thực hoàn toàn trước**, thì mới có thể cấu hình Branded Tracking Domain.

---

### **Question 8**
**Câu hỏi:**
A company’s email sending volume from Marketing Cloud Next has increased, and Salesforce has started moving the company to a dedicated IP pool.
What happens during this process?

**Các phương án:**
* **A.** All email traffic is immediately switched to the dedicated IP pool
* **B.** The customer must purchase a dedicated IP and manually switch to it
* **C.** Traffic is gradually transitioned from the shared IP pool to the dedicated IP pool over 30 days
* **D.** Email sending is suspended for 30 days before switching to the dedicated IP pool

**Đáp án đúng:** **C. Traffic is gradually transitioned from the shared IP pool to the dedicated IP pool over 30 days**

**Giải thích:**
New Marketing Cloud Next orgs send email from a **shared IP pool** by default.

Once sending volume crosses a certain threshold, Salesforce automatically provisions a dedicated IP pool, and traffic doesn't switch over all at once — it's **shifted gradually across a 30-day window**.

You can track this through the IP Management Type field, which moves through three stages:

**General → Transition → Dedicated**

*   **General**: Still on the shared IP
*   **Transition**: In the middle of moving to the dedicated IP
*   **Dedicated**: Fully cut over to the dedicated IP

Importantly, none of this requires the customer to buy or manually attach a dedicated IP — **Salesforce handles the whole thing automatically based on volume**.

**Giải thích (Tiếng Việt):**
Các org Marketing Cloud Next mới mặc định gửi email qua **shared IP pool**.

Khi khối lượng gửi vượt qua một ngưỡng nhất định, Salesforce sẽ tự động cấp một dedicated IP pool, và lưu lượng không chuyển đổi ngay lập tức mà được **dịch chuyển dần dần trong khoảng thời gian 30 ngày**.

Có thể theo dõi quá trình này qua trường IP Management Type, đi qua ba giai đoạn:

**General → Transition → Dedicated**

*   **General**: Vẫn đang dùng shared IP
*   **Transition**: Đang trong quá trình chuyển sang dedicated IP
*   **Dedicated**: Đã chuyển hoàn toàn sang dedicated IP

Điều quan trọng là khách hàng không cần mua hay tự gắn dedicated IP — **Salesforce tự động xử lý toàn bộ quá trình này dựa trên khối lượng gửi**.

---

## Consent Management


### **Question 9**
**Câu hỏi:**
A company has a customer who uses two email addresses:
*   `personal@example.com`: Opted in to promotional emails
*   `work@example.com`: No consent record exists
The marketer believes that because both email addresses belong to the same person, promotional emails can be sent to both addresses.
What is the correct approach under Marketing Cloud Next consent management?

**Các phương án:**
* **A.** Both addresses can receive emails because they belong to the same Individual
* **B.** If one email address is opted in, promotional emails can also be sent to the other address
* **C.** Explicit opt-in must be obtained for `work@example.com`
* **D.** The consent record for `personal@example.com` should be changed to `work@example.com`

**Đáp án đúng:** **C. Explicit opt-in must be obtained for `work@example.com`**

**Giải thích:**
Consent in Marketing Cloud Next lives at the **Contact Point level** — a specific email address or phone number — not at the level of the Individual or a customer ID.

That means even if two email addresses trace back to the same real person, each Contact Point still needs its own independent consent record.

The default state when no record exists is **Implicit Opt-Out**, so since `work@example.com` has no recorded consent, it can't legally receive promotional email.

**Giải thích (Tiếng Việt):**
Consent trong Marketing Cloud Next được quản lý ở cấp độ **Contact Point** — tức một địa chỉ email hay số điện thoại cụ thể — chứ không phải ở cấp độ Individual hay customer ID.

Điều đó có nghĩa là dù hai địa chỉ email đều thuộc về cùng một người thật, mỗi Contact Point vẫn cần có bản ghi consent riêng độc lập.

Trạng thái mặc định khi chưa có bản ghi nào là **Implicit Opt-Out**, vì vậy do `work@example.com` chưa có consent nào được ghi nhận, địa chỉ này không thể hợp lệ nhận email quảng cáo.

---

### **Question 10**
**Câu hỏi:**
A company plans to migrate a large volume of email consent data from an existing marketing system to Marketing Cloud Next.
The existing system also stores the actual date and time when each customer opted in.
What should the consultant recommend when importing the consent data using a CSV file?

**Các phương án:**
* **A.** Use the migration date as the Consent Date for all records
* **B.** Import only the email addresses because Consent Date isn’t required
* **C.** Preserve and import the actual consent dates recorded in the existing system
* **D.** Change all consent dates to the current date and time during the import

**Đáp án đúng:** **C. Preserve and import the actual consent dates recorded in the existing system**

**Giải thích:**
During a consent migration from an older system, keeping the **original Consent Date intact** matters a great deal.

That original timestamp is what lets the company later prove **exactly when** consent was captured, which auditors and compliance reviews rely on.

Technically, a manual consent import needs at minimum an **email address or phone number plus a consent date**, and that date has to be supplied in **DateTime format**.

**Giải thích (Tiếng Việt):**
Khi migrate consent từ một hệ thống cũ, việc giữ nguyên **Consent Date gốc** là rất quan trọng.

Timestamp gốc đó chính là thứ giúp công ty sau này chứng minh **chính xác thời điểm** consent được ghi nhận, điều mà kiểm toán và các đợt rà soát tuân thủ đều dựa vào.

Về mặt kỹ thuật, một lần import consent thủ công cần tối thiểu **địa chỉ email hoặc số điện thoại kèm theo consent date**, và ngày đó phải ở **định dạng DateTime**.

---

### **Question 11**
**Câu hỏi:**
A sales representative wants to view a contact record page, check the customer’s current consent status, and manually update it when necessary.
Which feature is most appropriate?

**Các phương án:**
* **A.** Data Explorer
* **B.** Privacy Consent Status
* **C.** Preference Center
* **D.** ConsentAuditTrail

**Đáp án đúng:** **B. Privacy Consent Status**

**Giải thích:**
**Privacy Consent Status** is a **Lightning Web Component (LWC)** designed to be embedded directly on CRM record pages.

It lets sales and service reps check and adjust a customer's consent right from the record they're already viewing, without leaving CRM.

A **Preference Center**, by contrast, is customer-facing — it's where the customer manages their own subscriptions. Keeping these two apart is the key to this question.

**Giải thích (Tiếng Việt):**
**Privacy Consent Status** là một **Lightning Web Component (LWC)** được thiết kế để nhúng trực tiếp vào trang record của CRM.

Nó cho phép nhân viên sales và service kiểm tra và điều chỉnh consent của khách hàng ngay trên record đang xem, không cần rời khỏi CRM.

Ngược lại, **Preference Center** hướng tới khách hàng — đây là nơi khách hàng tự quản lý các subscription của mình. Việc phân biệt rõ hai khái niệm này chính là mấu chốt của câu hỏi.

---

### **Question 12**
**Câu hỏi:**
An administrator wants to use a flow to automatically create or update Communication Subscription Consent records when consent requests are received from customers.
Which of the following flow types is **not supported** for consent management in Marketing Cloud Next?

**Các phương án:**
* **A.** Data Cloud-Triggered Flow
* **B.** Event-Triggered Flow
* **C.** On-Demand Flow
* **D.** Record-Triggered Flow

**Đáp án đúng:** **D. Record-Triggered Flow**

**Giải thích:**
Consent management works with exactly three flow types:

*   **Data Cloud-Triggered Flow** → uses the Create Consent action
*   **Event-Triggered Flow** → uses the Consent Request action
*   **On-Demand Flow** → uses the Consent Request action

**Record-Triggered Flow is not one of them.**

Worth noting: the Data Cloud-Triggered Flow is the odd one out, using **Create Consent**, while the other two both rely on **Consent Request**.

**Giải thích (Tiếng Việt):**
Consent management chỉ hoạt động với đúng ba loại flow:

*   **Data Cloud-Triggered Flow** → dùng action Create Consent
*   **Event-Triggered Flow** → dùng action Consent Request
*   **On-Demand Flow** → dùng action Consent Request

**Record-Triggered Flow không nằm trong số đó.**

Đáng chú ý: Data Cloud-Triggered Flow là trường hợp đặc biệt, sử dụng action **Create Consent**, trong khi hai loại còn lại đều dùng **Consent Request**.

---

### **Question 13**
**Câu hỏi:**
A company uses two Sender Codes for sending SMS messages.
A customer replies “STOP” to an SMS sent from Sender Code A.
What happens to the customer’s consent status?

**Các phương án:**
* **A.** The customer is opted out of Email, SMS, and WhatsApp
* **B.** The customer is opted out of all SMS Sender Codes
* **C.** The customer’s SMS consent for Sender Code A is updated to OPT_OUT
* **D.** The customer is opted out of all channels associated with the Communication Subscription

**Đáp án đúng:** **C. The customer’s SMS consent for Sender Code A is updated to OPT_OUT**

**Giải thích:**
SMS breaks the usual pattern: while email and WhatsApp consent track at the subscription-and-channel level, SMS consent is scoped to the **Sender Code**.

So texting "STOP" to Sender Code A only opts the customer out for that specific Sender Code — consent tied to any other Sender Code is untouched.

The distinction worth memorizing:

*   **Email → Subscription × Channel**
*   **WhatsApp → Subscription × Channel**
*   **SMS → Sender Code**

Standard opt-out keywords like STOP, CANCEL, and UNSUBSCRIBE are all handled automatically for SMS.

**Giải thích (Tiếng Việt):**
SMS đi ngược lại khuôn mẫu thông thường: trong khi consent của email và WhatsApp được theo dõi ở cấp độ subscription kết hợp channel, thì consent của SMS lại giới hạn ở phạm vi **Sender Code**.

Vì vậy, nhắn "STOP" tới Sender Code A chỉ opt-out khách hàng khỏi đúng Sender Code đó — consent gắn với bất kỳ Sender Code nào khác vẫn không bị ảnh hưởng.

Điểm khác biệt cần ghi nhớ:

*   **Email → Subscription × Channel**
*   **WhatsApp → Subscription × Channel**
*   **SMS → Sender Code**

Các từ khóa opt-out chuẩn như STOP, CANCEL, UNSUBSCRIBE đều được xử lý tự động đối với SMS.

---

### **Question 14**
**Câu hỏi:**
A customer uses the **One-Click Unsubscribe** link included in a promotional email.
How does Marketing Cloud Next process this action?

**Các phương án:**
* **A.** All Communication Subscriptions for the customer are opted out
* **B.** The Communication Subscription used for that email send is opted out
* **C.** Email, SMS, and WhatsApp are all opted out
* **D.** The customer’s Contact Point is deleted

**Đáp án đúng:** **B. The Communication Subscription used for that email send is opted out**

**Giải thích:**
**One-Click Unsubscribe** only opts the customer out of the single Communication Subscription that email send belonged to — it's scoped narrowly, not broadly.

That's different from **Unsubscribe All**, which removes the customer from every Communication Subscription they're currently on.

Even Unsubscribe All isn't a permanent lock-out, though — the customer remains free to opt back in at any later point.

**Giải thích (Tiếng Việt):**
**One-Click Unsubscribe** chỉ opt-out khách hàng khỏi đúng một Communication Subscription mà lần gửi email đó thuộc về — phạm vi hẹp, không phải toàn diện.

Điều này khác với **Unsubscribe All**, vốn loại khách hàng ra khỏi mọi Communication Subscription mà họ đang đăng ký.

Tuy nhiên, ngay cả Unsubscribe All cũng không phải là khóa vĩnh viễn — khách hàng vẫn có thể opt-in trở lại vào bất kỳ lúc nào sau đó.

---

### **Question 15**
**Câu hỏi:**
A company has a Communication Subscription that it no longer plans to use.
An administrator wants to delete the Communication Subscription to clean up the configuration.
What is the recommended Salesforce best practice?

**Các phương án:**
* **A.** Delete the Communication Subscription and recreate it later if needed
* **B.** Delete the Communication Subscription and preserve only the consent history in a CSV file
* **C.** Keep the Communication Subscription and hide it from the Preference Center
* **D.** Delete only the Communication Subscription Consent records

**Đáp án đúng:** **C. Keep the Communication Subscription and hide it from the Preference Center**

**Giải thích:**
Deleting a Communication Subscription risks **wiping out the consent history attached to it for good**, which is exactly why Salesforce advises against deleting it at all.

The recommended path instead is to leave the Communication Subscription in place but **hide it from the Preference Center**, so customers simply can't pick it anymore going forward.

Watch out on the exam for answer choices that treat "no longer needed" as a reason to delete — that's the trap.

**Giải thích (Tiếng Việt):**
Việc xóa một Communication Subscription có nguy cơ **làm mất vĩnh viễn lịch sử consent** gắn liền với nó, đây chính là lý do Salesforce khuyến cáo không nên xóa.

Cách làm được khuyến nghị thay vào đó là giữ nguyên Communication Subscription nhưng **ẩn nó khỏi Preference Center**, để khách hàng không thể chọn nó nữa trong tương lai.

Cần cẩn thận với các đáp án trong đề thi coi "không còn cần dùng" là lý do để xóa — đó chính là cái bẫy.

---

### **Question 16**
**Câu hỏi:**
A marketer updates the **web tracking consent banner** used on Marketing Landing Pages in Content Builder.
However, when the marketer checks the live landing page, the previous version of the consent banner is still displayed.
What is the most likely cause?

**Các phương án:**
* **A.** Communication Subscription Consent hasn’t been updated
* **B.** Data 360 identity resolution hasn’t been rerun
* **C.** The Marketing Landing Pages site hasn’t been republished in Experience Cloud
* **D.** Privacy Consent Status hasn’t been updated

**Đáp án đúng:** **C. The Marketing Landing Pages site hasn’t been republished in Experience Cloud**

**Giải thích:**
Editing a web tracking consent banner inside Content Builder isn't the last step — the change won't reach visitors until you also **republish the Marketing Landing Pages site in Experience Cloud**.

Saving the banner update in Content Builder alone leaves the live, already-published site untouched.

It also helps to remember that web tracking consent is a **different thing entirely from message consent**, such as consent to receive email or SMS.

Web tracking itself logs activity like page views, form submissions, and clicks against an anonymous ID, and the later process of matching that anonymous activity to a known lead or contact has its own name: **identity stitching**.

**Giải thích (Tiếng Việt):**
Chỉnh sửa web tracking consent banner trong Content Builder chưa phải là bước cuối cùng — thay đổi sẽ không đến được với khách truy cập cho tới khi bạn cũng **republish site Marketing Landing Pages trong Experience Cloud**.

Chỉ lưu thay đổi banner trong Content Builder thôi thì site đã publish trước đó vẫn giữ nguyên, không được cập nhật.

Cũng cần nhớ rằng web tracking consent là một khái niệm **hoàn toàn khác** so với consent nhận tin nhắn, chẳng hạn như consent nhận email hay SMS.

Bản thân web tracking ghi lại các hoạt động như xem trang, gửi form, và click, gắn với một ID ẩn danh; quá trình sau đó ghép các hoạt động ẩn danh này với một lead hay contact đã biết có tên gọi riêng: **identity stitching**.

---

## Data Modeling, Identity Resolution, and Segmentation


### **Question 17**
**Câu hỏi:**
A company updates a customer’s loyalty tier in CRM from “Silver” to “Gold.” However, an email sent from Marketing Cloud Next the following day still displays “Silver.”
What is the most appropriate troubleshooting approach?

**Các phương án:**
* **A.** Delete and recreate the email content
* **B.** Verify where the latest data is reflected in the sequence CRM → DLO → DMO → Identity Resolution → Data Graph
* **C.** Republish only the segment
* **D.** Save the CRM record again

**Đáp án đúng:** **B. Verify where the latest data is reflected in the sequence CRM → DLO → DMO → Identity Resolution → Data Graph**

**Giải thích:**
Data doesn't reach Marketing Cloud Next in one step — inside Data 360 it moves through **a chain of processing stages** first.

Roughly, that chain looks like:

**DLO ingestion → DMO mapping → DMO relationships → Identity Resolution → Calculated Insight → Segment → Data Graph**

So when personalized email content shows stale data, don't just stare at the output — trace backward and figure out **how far the fresh data has actually traveled through that pipeline**.

For the attribute in this question, that means checking each hop in order:

**CRM → DLO → DMO → Identity Resolution → Data Graph**

**Giải thích (Tiếng Việt):**
Dữ liệu không đến được Marketing Cloud Next chỉ trong một bước — bên trong Data 360, nó phải đi qua **một chuỗi các giai đoạn xử lý** trước.

Về cơ bản, chuỗi đó trông như sau:

**DLO ingestion → DMO mapping → DMO relationships → Identity Resolution → Calculated Insight → Segment → Data Graph**

Vì vậy khi nội dung email cá nhân hóa hiển thị dữ liệu cũ, đừng chỉ nhìn vào kết quả cuối cùng — hãy truy ngược lại để xác định **dữ liệu mới đã đi được đến đâu trong pipeline đó**.

Đối với thuộc tính trong câu hỏi này, cần kiểm tra lần lượt từng chặng theo thứ tự:

**CRM → DLO → DMO → Identity Resolution → Data Graph**

---

### **Question 18**
**Câu hỏi:**
A company imports customer data from an external system into Data 360. The data has been successfully ingested into the DLO, and the fields have been correctly mapped to a DMO.
However, the field isn’t available for selection in Segment Builder.
What should the consultant check next?

**Các phương án:**
* **A.** Increase the number of records in the DLO
* **B.** Verify that the DMO has relationships that ultimately connect it to Individual
* **C.** Enable Value Suggestions
* **D.** Remove the Data Space Filter

**Đáp án đúng:** **B. Verify that the DMO has relationships that ultimately connect it to Individual**

**Giải thích:**
Getting data into a DLO and mapped to a DMO is necessary, but it's not sufficient — that alone doesn't guarantee every Marketing Cloud Next feature can see it.

For a related DMO's attributes to show up in segmentation, the **DMO relationships have to be set up correctly and trace all the way back to Individual**.

The exam-ready takeaway:

**Data sitting in a DLO does not automatically mean it's usable in Marketing Cloud Next.**

**Giải thích (Tiếng Việt):**
Đưa dữ liệu vào DLO và map sang DMO là điều kiện cần, nhưng chưa đủ — điều đó không tự động đảm bảo mọi tính năng của Marketing Cloud Next đều nhìn thấy dữ liệu đó.

Để thuộc tính của một DMO liên quan xuất hiện trong segmentation, **DMO relationship phải được thiết lập đúng và cuối cùng phải kết nối được tới Individual**.

Điều cần ghi nhớ cho kỳ thi:

**Dữ liệu nằm trong DLO không tự động đồng nghĩa với việc nó có thể sử dụng được trong Marketing Cloud Next.**

---

### **Question 19**
**Câu hỏi:**
A company is preparing to ingest a new data source into Data 360. The source contains many fields that don’t appear to fit easily into the Salesforce standard data model.
The implementation team proposes creating a custom DMO immediately.
What should the consultant consider first?

**Các phương án:**
* **A.** Always create a custom DMO
* **B.** Use the DLO directly in segmentation
* **C.** Determine whether the requirements can be represented using an existing standard DMO
* **D.** Convert all fields into Calculated Insights

**Đáp án đúng:** **C. Determine whether the requirements can be represented using an existing standard DMO**

**Giải thích:**
Custom DMOs are absolutely an option in Data 360, but best practice leans toward **reaching for standard DMOs first** whenever possible.

The reason is that certain Salesforce capabilities are hard-wired to expect data in specific standard DMOs and fields — they simply won't work otherwise.

**Abandoned-cart-style retail triggers** are a good example of a feature with that dependency.

So the right move before building a custom DMO is to first check whether an existing standard DMO can already cover the requirement.

**Giải thích (Tiếng Việt):**
Custom DMO hoàn toàn là một lựa chọn trong Data 360, nhưng best practice thường nghiêng về việc **ưu tiên dùng standard DMO trước** bất cứ khi nào có thể.

Lý do là một số tính năng của Salesforce được thiết kế cố định để mong đợi dữ liệu nằm trong các standard DMO và field cụ thể — nếu không đúng như vậy thì tính năng đơn giản là không hoạt động.

Các trigger kiểu bán lẻ như **abandoned cart** là một ví dụ điển hình cho sự phụ thuộc này.

Vì vậy, trước khi xây dựng một custom DMO, bước đúng đắn là kiểm tra xem một standard DMO sẵn có đã có thể đáp ứng được yêu cầu hay chưa.

---

### **Question 20**
**Câu hỏi:**
When creating a segment, a marketer wants to select the value of a text field such as “State/Province” from values that already exist in the data instead of manually entering the value each time.
Where must this capability be configured?

**Các phương án:**
* **A.** Segment publishing settings
* **B.** The corresponding field on the DMO
* **C.** Data Space Filter
* **D.** Data Stream

**Đáp án đúng:** **B. The corresponding field on the DMO**

**Giải thích:**
**Value Suggestions** turns already-existing values in a text field into a pick list marketers can choose from instead of typing.

The catch is that even though marketers experience this feature while working in Segment Builder, the toggle that turns it on lives **on the DMO field itself, not inside the segment**.

It gets switched on either while creating a new DMO field or when editing one that already exists.

Don't fall for the assumption that a feature used in Segment Builder must also be configured there.

**Giải thích (Tiếng Việt):**
**Value Suggestions** biến các giá trị đã tồn tại sẵn trong một text field thành danh sách để marketer chọn thay vì phải gõ tay.

Điểm cần lưu ý là dù marketer trải nghiệm tính năng này khi làm việc trong Segment Builder, nhưng nút bật tính năng lại nằm **trên chính field của DMO, chứ không phải bên trong segment**.

Nó được bật lên khi tạo một field mới cho DMO hoặc khi chỉnh sửa một field đã có sẵn.

Đừng vội cho rằng một tính năng được dùng trong Segment Builder thì cũng được cấu hình ở đó.

---

### **Question 21**
**Câu hỏi:**
During the initial implementation of Marketing Cloud Next, the team discovers that identity resolution is consuming a large number of credits every day. The solution hasn’t gone live yet.
What should the consultant do **first**?

**Các phương án:**
* **A.** Delete the Unified Individuals
* **B.** Stop automatic identity resolution runs
* **C.** Delete all DMO mappings
* **D.** Increase the identity resolution run frequency to complete processing faster

**Đáp án đúng:** **B. Stop automatic identity resolution runs**

**Giải thích:**
If identity resolution keeps firing repeatedly and unexpectedly during an implementation, every one of those runs keeps burning credits while the root cause is still unknown.

That's why the immediate move is to **turn off automatic identity resolution runs first, to stop the credit bleed**.

Only after that should the investigation begin, looking at things like:

*   Recent changes to DMO or field mappings
*   Recent changes to match rules
*   Unusual data update activity

When a question asks what to do **first**, the pattern to recognize is: **cut off the waste before you go hunting for why it's happening**.

**Giải thích (Tiếng Việt):**
Nếu identity resolution cứ liên tục chạy một cách bất thường trong quá trình triển khai, mỗi lần chạy như vậy đều tiếp tục tiêu tốn credit trong khi nguyên nhân gốc vẫn chưa được xác định.

Đó là lý do việc cần làm ngay là **tắt các lần chạy identity resolution tự động trước tiên, để chặn đứng việc tiêu hao credit**.

Chỉ sau đó mới bắt đầu điều tra, xem xét các yếu tố như:

*   Thay đổi gần đây đối với DMO hoặc field mapping
*   Thay đổi gần đây đối với match rule
*   Hoạt động cập nhật dữ liệu bất thường

Khi câu hỏi hỏi việc cần làm **đầu tiên**, khuôn mẫu cần nhận ra là: **chặn sự lãng phí trước khi đi tìm nguyên nhân**.

---

### **Question 22**
**Câu hỏi:**
A company wants to improve the accuracy of identity resolution by adding a new matching criterion to an existing match rule.
What is the correct impact on the unification rate?

**Các phương án:**
* **A.** Adding criteria within a single rule creates OR conditions and increases the unification rate
* **B.** Adding criteria within a single rule creates AND conditions and decreases the unification rate
* **C.** Adding rules to a ruleset creates AND conditions and decreases the unification rate
* **D.** Both rules and rulesets are always evaluated using OR conditions

**Đáp án đúng:** **B. Adding criteria within a single rule creates AND conditions and decreases the unification rate**

**Giải thích:**
Identity resolution evaluates conditions differently depending on whether you're adding to a **rule** or to a **ruleset**.

*   **Criteria stacked inside one rule → combined with AND**
*   **Rules stacked inside one ruleset → combined with OR**

So piling another criterion onto a single rule raises the bar — every criterion now has to match, which naturally **pulls the unification rate down**.

Adding an extra rule to the ruleset works the opposite way — a record only needs to satisfy any one of the rules, which naturally **pushes the unification rate up**.

The shorthand to remember:

**Rule = AND / Ruleset = OR**

**Giải thích (Tiếng Việt):**
Identity resolution đánh giá điều kiện khác nhau tùy vào việc bạn đang thêm vào một **rule** hay vào một **ruleset**.

*   **Các tiêu chí xếp chồng bên trong một rule → kết hợp bằng AND**
*   **Các rule xếp chồng bên trong một ruleset → kết hợp bằng OR**

Vì vậy, thêm một tiêu chí nữa vào một rule duy nhất sẽ nâng cao ngưỡng yêu cầu — mọi tiêu chí giờ đều phải khớp, điều này tự nhiên **kéo tỷ lệ unification rate xuống thấp**.

Thêm một rule nữa vào ruleset lại có tác dụng ngược lại — một bản ghi chỉ cần thỏa mãn bất kỳ một trong các rule, điều này tự nhiên **đẩy tỷ lệ unification rate lên cao**.

Cách ghi nhớ ngắn gọn:

**Rule = AND / Ruleset = OR**

---

### **Question 23**
**Câu hỏi:**
A company receives customer age information from three data sources: CRM, an ecommerce site, and a call center.
The company has a requirement to **always prioritize age information collected by the call center after identity verification over information from the other systems**.
Which reconciliation rule is most appropriate?

**Các phương án:**
* **A.** Last Updated
* **B.** Most Frequent
* **C.** Source Priority
* **D.** Normalized Email

**Đáp án đúng:** **C. Source Priority**

**Giải thích:**
When identity resolution unifies records and ends up with conflicting values for the same attribute, a reconciliation rule decides which one wins.

The main options work like this:

*   **Last Updated**: The most recently changed value wins
*   **Most Frequent**: The value seen most often across sources wins
*   **Source Priority**: A specific, ranked order of data sources decides the winner

Here, the company has explicitly named one source — the call center — as the one to trust above the others, which is exactly the situation **Source Priority** is built for.

Note that **Last Updated** is what applies by default if nothing else is configured.

**Giải thích (Tiếng Việt):**
Khi identity resolution hợp nhất các bản ghi và gặp phải các giá trị mâu thuẫn cho cùng một thuộc tính, một reconciliation rule sẽ quyết định giá trị nào được chọn.

Các lựa chọn chính hoạt động như sau:

*   **Last Updated**: Giá trị được cập nhật gần đây nhất sẽ thắng
*   **Most Frequent**: Giá trị xuất hiện nhiều nhất trong các nguồn sẽ thắng
*   **Source Priority**: Một thứ tự ưu tiên cụ thể giữa các nguồn dữ liệu sẽ quyết định giá trị thắng

Ở đây, công ty đã chỉ định rõ ràng một nguồn — call center — là nguồn đáng tin cậy hơn các nguồn khác, đây chính xác là tình huống mà **Source Priority** được thiết kế để xử lý.

Lưu ý rằng **Last Updated** là quy tắc áp dụng mặc định nếu không có cấu hình nào khác.

---

### **Question 24**
**Câu hỏi:**
A retail company wants to create a segment of customers who meet both of the following conditions **within the same purchase record**:
*   Product Color = Yellow
*   Product Category = Shoes
How should the conditions be configured in Segment Builder?

**Các phương án:**
* **A.** Place “Color = Yellow” and “Product Category = Shoes” in separate containers
* **B.** Place “Color = Yellow” and “Product Category = Shoes” in the same container
* **C.** Create two separate segments and combine them into a Waterfall segment
* **D.** Create a Calculated Insight because this can’t be achieved directly

**Đáp án đúng:** **B. Place “Color = Yellow” and “Product Category = Shoes” in the same container**

**Giải thích:**
Where you place conditions in Segment Builder — inside the same container or split across separate ones — actually changes what the logic means when related attributes are involved.

Put these two conditions in the **same container**:

*   Color = Yellow
*   Product Category = Shoes

and the engine requires **one single related record** to satisfy both at once — meaning the segment finds customers who bought shoes that were yellow.

Split them into **separate containers** instead, and the logic loosens: someone who bought a yellow shirt in one order and blue shoes in a completely different order could now qualify too.

The rule to hold onto:

**Same container = must be the same related record**

**Giải thích (Tiếng Việt):**
Việc đặt các điều kiện trong Segment Builder — cùng một container hay tách ra thành các container riêng — thực sự làm thay đổi ý nghĩa logic khi có liên quan đến các thuộc tính liên kết (related attribute).

Đặt hai điều kiện sau vào **cùng một container**:

*   Color = Yellow
*   Product Category = Shoes

thì hệ thống yêu cầu **một bản ghi liên kết duy nhất** phải thỏa mãn cả hai điều kiện cùng lúc — nghĩa là segment sẽ tìm ra những khách hàng đã mua giày có màu vàng.

Nếu tách chúng thành **các container riêng biệt**, logic sẽ lỏng hơn: một người mua áo màu vàng ở một đơn hàng và giày màu xanh ở một đơn hàng hoàn toàn khác cũng có thể đủ điều kiện.

Quy tắc cần nhớ:

**Cùng container = phải là cùng một bản ghi liên kết**

---

### **Question 25**
**Câu hỏi:**
A company has several segments that contain some of the same customers.
The marketer wants to assign customers according to the following priority and **exclude customers from lower-priority segments once they’ve been assigned to a higher-priority segment**:
1.   VIP Customers
2.   High-Value Customers
3.   General Customers
Which feature is most appropriate?

**Các phương án:**
* **A.** Dynamic Segment
* **B.** Waterfall Segment
* **C.** Real-Time Segment
* **D.** Calculated Insight

**Đáp án đúng:** **B. Waterfall Segment**

**Giải thích:**
A **Waterfall Segment** works through a stack of segments in priority order and assigns each customer to only the highest-ranked one they qualify for, which **removes overlap between the segments** by design.

When you spot an exam scenario mentioning:

*   Several segments at once
*   A priority ranking among them
*   A need to eliminate duplicate membership

think Waterfall Segment.

**Giải thích (Tiếng Việt):**
**Waterfall Segment** xử lý một chuỗi các segment theo thứ tự ưu tiên và chỉ gán mỗi khách hàng vào segment có thứ hạng cao nhất mà họ đủ điều kiện, nhờ đó **loại bỏ sự chồng lấn giữa các segment** ngay từ thiết kế.

Khi gặp một tình huống đề thi nhắc đến:

*   Nhiều segment cùng lúc
*   Một thứ tự ưu tiên giữa chúng
*   Nhu cầu loại bỏ việc trùng lặp thành viên

hãy nghĩ ngay đến Waterfall Segment.

---

### **Question 26**
**Câu hỏi:**
A marketer wants to update a standard segment as frequently as possible for a campaign that uses customer behavior from the last few days.
What happens when **Rapid Publish** is used?

**Các phương án:**
* **A.** It uses the last 24 months of data and can refresh every hour
* **B.** It uses the last 7 days of data and can refresh every 1 or 4 hours
* **C.** It uses the last 90 days of data and can refresh every 12 or 24 hours
* **D.** It uses all historical data and refreshes in real time

**Đáp án đúng:** **B. It uses the last 7 days of data and can refresh every 1 or 4 hours**

**Giải thích:**
Standard segments can be refreshed on one of three schedules:

*   **Don't Refresh**: Behaves as a static, one-time segment
*   **Standard Publish**: Refreshes on a 12- or 24-hour cadence
*   **Rapid Publish**: Refreshes every 1 or 4 hours

The trade-off with Rapid Publish is that it only has access to the **most recent 7 days** of data, even though it updates far more often.

Because it refreshes so frequently, it's also worth factoring in the **higher usage and cost** it can drive.

**Giải thích (Tiếng Việt):**
Standard segment có thể được refresh theo một trong ba lịch trình:

*   **Don't Refresh**: Hoạt động như một segment tĩnh, chỉ chạy một lần
*   **Standard Publish**: Refresh theo chu kỳ 12 hoặc 24 giờ
*   **Rapid Publish**: Refresh mỗi 1 hoặc 4 giờ

Điểm đánh đổi của Rapid Publish là nó chỉ có thể truy cập dữ liệu của **7 ngày gần nhất**, mặc dù nó cập nhật thường xuyên hơn nhiều.

Vì refresh với tần suất cao như vậy, cũng cần cân nhắc đến **chi phí và mức sử dụng tăng lên**.

---

### **Question 27**
**Câu hỏi:**
A company wants to evaluate customers immediately after web behavior occurs and then start a Marketing Cloud Next flow.
Which combination is most appropriate?

**Các phương án:**
* **A.** Dynamic Segment + Broadcast Flow
* **B.** Standard Segment + Segment Flow
* **C.** Real-Time Segment + Event-Triggered Flow
* **D.** Waterfall Segment + On-Demand Flow

**Đáp án đúng:** **C. Real-Time Segment + Event-Triggered Flow**

**Giải thích:**
Reacting to behavior the instant it happens calls for a **Real-Time Segment**, which is built on top of a real-time data graph and pairs with an **Event-Triggered Flow**.

Dynamic Segments follow a different pairing rule — they only work alongside **Broadcast Flows**.

The chain worth memorizing for the exam:

**Real-Time Data Graph → Real-Time Segment → Event-Triggered Flow**

**Giải thích (Tiếng Việt):**
Muốn phản ứng ngay lập tức khi hành vi vừa xảy ra thì cần dùng **Real-Time Segment**, được xây dựng trên nền real-time data graph và đi kèm với **Event-Triggered Flow**.

Dynamic Segment lại tuân theo một quy tắc ghép cặp khác — chúng chỉ hoạt động cùng với **Broadcast Flow**.

Chuỗi liên kết cần ghi nhớ cho kỳ thi:

**Real-Time Data Graph → Real-Time Segment → Event-Triggered Flow**

---

### **Question 28**
**Câu hỏi:**
A customer’s loyalty tier is correctly stored in Data 360. However, a marketer can’t select the loyalty tier as a merge field in an email.
The DMO mapping and relationships are configured correctly.
What should be checked next?

**Các phương án:**
* **A.** Whether the loyalty tier is included in the Data Graph
* **B.** Whether a Waterfall Segment has been created
* **C.** Whether the Data Space Filter is disabled
* **D.** Whether Value Suggestions is enabled

**Đáp án đúng:** **A. Whether the loyalty tier is included in the Data Graph**

**Giải thích:**
A value existing somewhere in Data 360 doesn't automatically mean every Marketing Cloud Next feature can reach it.

A Data Graph specifically gates access for things like:

*   **Email merge fields**
*   **Dynamic content**
*   **Flow Decision elements**
*   **Form prefill**

So even with the loyalty tier correctly sitting in its DMO, email personalization won't be able to pull it in unless that attribute has also been added to the Data Graph.

**Giải thích (Tiếng Việt):**
Một giá trị tồn tại đâu đó trong Data 360 không có nghĩa là mọi tính năng của Marketing Cloud Next đều có thể truy cập được nó.

Data Graph đóng vai trò như một cổng kiểm soát quyền truy cập cho các tính năng như:

*   **Email merge field**
*   **Dynamic content**
*   **Flow Decision element**
*   **Form prefill**

Vì vậy, dù loyalty tier đã được lưu đúng trong DMO của nó, email personalization vẫn không thể lấy được giá trị đó trừ khi thuộc tính này cũng đã được thêm vào Data Graph.

---

### **Question 29**
**Câu hỏi:**
A marketer creates a segment targeting Prospects.
However, the marketer discovers that Prospects who have already been converted to Leads are also included in the segment.
What is the most appropriate action?

**Các phương án:**
* **A.** No action is required because converted Prospects are automatically excluded
* **B.** Add a condition such as Prospect Status != Converted
* **C.** Delete the Converted Lead field
* **D.** Add the Prospects to a Salesforce Campaign before segmenting them

**Đáp án đúng:** **B. Add a condition such as Prospect Status != Converted**

**Giải thích:**
Converted Prospects may disappear from ordinary list views, but that's just a UI filter — it does **not** carry over into segments, so they can still show up there unless you say otherwise.

To keep them out, you need an explicit filter condition, such as:

**Prospect Status != Converted**

It's also worth remembering that Prospects themselves can never be added to a Salesforce Campaign directly — only **Leads and Contacts** qualify as campaign members.

**Giải thích (Tiếng Việt):**
Prospect đã convert có thể biến mất khỏi các list view thông thường, nhưng đó chỉ là bộ lọc trên giao diện — điều này **không** áp dụng cho segment, nên chúng vẫn có thể xuất hiện trong segment trừ khi bạn chỉ định khác.

Để loại chúng ra, cần thêm một điều kiện lọc rõ ràng, ví dụ:

**Prospect Status != Converted**

Cũng cần nhớ rằng bản thân Prospect không bao giờ có thể được thêm trực tiếp vào một Salesforce Campaign — chỉ có **Lead và Contact** mới đủ điều kiện làm thành viên campaign.

---

### **Question 30**
**Câu hỏi:**
A company hosts a trade show and receives a CSV file containing attendees who signed up for marketing communications.
The marketer wants to **send emails to this list as quickly as possible without waiting for the normal Data 360 processing and identity resolution**.
Which feature is most appropriate?

**Các phương án:**
* **A.** Standard Segment
* **B.** Waterfall Segment
* **C.** Actionable List
* **D.** Real-Time Data Graph

**Đáp án đúng:** **C. Actionable List**

**Giải thích:**
An **Actionable List** treats a known set of people as a static list you can use for marketing right away, bypassing the usual processing pipeline entirely.

Leads dropped in from a CSV can be sent to immediately, with no need to wait through the normal sequence of:

**Data 360 ingestion → Identity Resolution → Data Graph update**

That's exactly the situation a trade show sign-up sheet represents: a known list that needs to go out fast, making Actionable List the textbook use case.

**Giải thích (Tiếng Việt):**
**Actionable List** coi một tập hợp người đã biết như một danh sách tĩnh có thể dùng cho marketing ngay lập tức, bỏ qua hoàn toàn pipeline xử lý thông thường.

Các Lead được import từ file CSV có thể được gửi email ngay, không cần chờ qua trình tự xử lý bình thường gồm:

**Data 360 ingestion → Identity Resolution → cập nhật Data Graph**

Đây chính xác là tình huống của danh sách đăng ký tại hội chợ thương mại: một danh sách đã biết cần được sử dụng nhanh chóng, khiến Actionable List trở thành use case điển hình.

---

### **Question 31**
**Câu hỏi:**
A company created a Data Graph for email personalization in Marketing Cloud Next.
After building the Data Graph, the team wants to remove some related DMOs and attributes that are no longer needed.
What is the most appropriate action?

**Các phương án:**
* **A.** Remove the unnecessary DMOs and attributes from the existing built Data Graph
* **B.** Pause the Data Graph and then remove the unnecessary DMOs and attributes
* **C.** Delete the Data Graph and recreate it with only the required DMOs and attributes
* **D.** Remove the DMO relationships so that the unnecessary objects are automatically removed from the Data Graph

**Đáp án đúng:** **C. Delete the Data Graph and recreate it with only the required DMOs and attributes**

**Giải thích:**
A built Data Graph is essentially locked in one direction — **you cannot strip objects or attributes out of it after the fact**.

So the only way to drop unneeded DMOs or attributes is to tear down the existing Data Graph entirely and **rebuild it from scratch with just the objects and attributes actually needed**.

Given how central Data Graphs are to personalization in Marketing Cloud Next, it pays to plan the object and attribute list carefully upfront, before building it in the first place.

**Giải thích (Tiếng Việt):**
Một Data Graph đã được build về cơ bản chỉ có thể thay đổi theo một chiều — **không thể loại bỏ object hay attribute ra khỏi nó sau khi đã tạo**.

Vì vậy, cách duy nhất để bỏ đi các DMO hoặc attribute không cần thiết là phá bỏ hoàn toàn Data Graph hiện có và **build lại từ đầu chỉ với những object và attribute thực sự cần thiết**.

Vì Data Graph đóng vai trò trung tâm đối với personalization trong Marketing Cloud Next, nên cần lên kế hoạch cẩn thận về danh sách object và attribute ngay từ đầu, trước khi build.

---

## Campaigns, Flows, and Content


### **Question 32**
**Câu hỏi:**
A company wants to run the following three flows as part of a single marketing initiative:
*   Welcome Flow for new customers
*   Follow-up Flow for purchasers
*   Reminder Flow for non-purchasers
Can these flows be managed under a single campaign?

**Các phương án:**
* **A.** No. A campaign can be associated with only one flow
* **B.** Yes. A campaign can be associated with multiple flows
* **C.** Yes, but each flow must also be associated with another campaign
* **D.** No. Campaigns and flows can’t be directly associated

**Đáp án đúng:** **B. Yes. A campaign can be associated with multiple flows**

**Giải thích:**
The campaign-to-flow relationship in Marketing Cloud Next only works in one direction: **one campaign is free to attach as many flows as it needs**.

Flip it around, though, and there's a hard limit — **a given flow can only ever belong to one campaign, never several**.

Summed up:

*   **1 Campaign → many Flows: allowed**
*   **1 Flow → many Campaigns: not allowed**

Think of the campaign as the container holding audiences, flows, content, goals, and results together, while it's the flows underneath that actually do the work of processing and delivering messages.

**Giải thích (Tiếng Việt):**
Mối quan hệ giữa campaign và flow trong Marketing Cloud Next chỉ hoạt động theo một chiều: **một campaign có thể gắn với bao nhiêu flow tùy ý**.

Nhưng ngược lại thì có giới hạn chặt: **một flow chỉ có thể thuộc về đúng một campaign, không thể thuộc nhiều campaign cùng lúc**.

Tóm gọn:

*   **1 Campaign → nhiều Flow: được phép**
*   **1 Flow → nhiều Campaign: không được phép**

Có thể hình dung campaign như một container chứa audience, flow, content, mục tiêu và kết quả, trong khi chính các flow bên dưới mới là nơi thực sự xử lý và gửi tin nhắn.

---

### **Question 33**
**Câu hỏi:**
A marketer changes the conditions of a segment associated with a campaign.
However, when the marketer checks the segment preview on the campaign record, the previous audience is still displayed.
What is the most appropriate action?

**Các phương án:**
* **A.** Delete and recreate the campaign
* **B.** Create a new version of the flow
* **C.** Republish the segment
* **D.** Delete and recreate the Data Graph

**Đáp án đúng:** **C. Republish the segment**

**Giải thích:**
What you see in the segment preview on a campaign record is a snapshot from its **last publish**, not a live query.

So editing the segment's conditions doesn't touch that snapshot at all — the preview stays frozen at the old data until something forces it to refresh.

The fix here is simple: **republish the segment**.

For flows built on top of segments, there's also an option to trigger a republish right before the flow executes, so the flow always works off the freshest possible audience.

**Giải thích (Tiếng Việt):**
Những gì bạn thấy trong segment preview trên một campaign record chỉ là một snapshot từ **lần publish gần nhất**, chứ không phải một truy vấn trực tiếp (live).

Vì vậy, chỉnh sửa điều kiện của segment hoàn toàn không tác động đến snapshot đó — preview vẫn giữ nguyên dữ liệu cũ cho đến khi có gì đó buộc nó phải refresh.

Cách khắc phục ở đây rất đơn giản: **republish lại segment**.

Đối với các flow được xây dựng dựa trên segment, cũng có tùy chọn kích hoạt republish ngay trước khi flow thực thi, để flow luôn hoạt động với audience mới nhất có thể.

---

### **Question 34**
**Câu hỏi:**
A company wants to send a Welcome email when a customer submits a registration form.
Which flow type is most appropriate?

**Các phương án:**
* **A.** Activation-Triggered Flow
* **B.** Automation Event-Triggered Flow
* **C.** Broadcast Flow
* **D.** Audience Flow

**Đáp án đúng:** **B. Automation Event-Triggered Flow**

**Giải thích:**
An **Automation Event-Triggered Flow** kicks off in reaction to something happening — a customer action or a data change — and a form submission is a textbook example of that kind of trigger.

Other events it can react to include:

*   Opening an email or clicking a link
*   Engaging via SMS or WhatsApp
*   A Lead, Contact, or other record being created or updated
*   A record changing inside a Real-Time Data Graph

One timing detail worth remembering: for standard and custom events, the flow doesn't fire instantly — it runs **roughly within 15 minutes** of the event occurring.

**Giải thích (Tiếng Việt):**
**Automation Event-Triggered Flow** được kích hoạt để phản ứng lại với một điều gì đó xảy ra — một hành động của khách hàng hoặc một thay đổi dữ liệu — và việc gửi form là một ví dụ điển hình cho loại trigger này.

Các sự kiện khác mà nó có thể phản ứng bao gồm:

*   Mở email hoặc click vào link
*   Tương tác qua SMS hoặc WhatsApp
*   Một Lead, Contact, hoặc record khác được tạo hoặc cập nhật
*   Một record thay đổi bên trong Real-Time Data Graph

Có một chi tiết về thời gian đáng nhớ: đối với các sự kiện standard và custom, flow không chạy ngay lập tức — mà chạy **trong khoảng gần 15 phút** sau khi sự kiện xảy ra.

---

### **Question 35**
**Câu hỏi:**
A company wants to pass a postal code through an API, use that value to determine the audience of a Dynamic Segment, and send a promotional email.
The company also wants **segment membership to be evaluated after the flow starts**.
Which flow type is most appropriate?

**Các phương án:**
* **A.** Audience Flow
* **B.** Broadcast Flow
* **C.** Activation-Triggered Flow
* **D.** Automation Event-Triggered Flow

**Đáp án đúng:** **B. Broadcast Flow**

**Giải thích:**
A **Broadcast Flow** pulls its audience from a Dynamic Segment and can be kicked off programmatically — via an API call, Apex, or another flow.

What sets it apart is timing: **segment membership gets evaluated only after the flow has already started running**, not before.

An Audience Flow works differently — it targets a fixed group like Segment Members, List Members, or Campaign Members, and simply runs right away or on a schedule.

The pattern to spot on the exam for Broadcast Flow is this combination:

**Dynamic Segment + triggered programmatically + membership checked after the flow begins**

**Giải thích (Tiếng Việt):**
**Broadcast Flow** lấy audience từ một Dynamic Segment và có thể được kích hoạt theo cách lập trình — thông qua gọi API, Apex, hoặc một flow khác.

Điểm khác biệt nằm ở thời điểm: **thành viên của segment chỉ được đánh giá sau khi flow đã bắt đầu chạy**, chứ không phải trước đó.

Audience Flow hoạt động khác — nó nhắm tới một nhóm cố định như Segment Member, List Member, hoặc Campaign Member, và chỉ đơn giản là chạy ngay hoặc theo lịch.

Khuôn mẫu cần nhận ra trong đề thi cho Broadcast Flow là sự kết hợp này:

**Dynamic Segment + được kích hoạt theo cách lập trình + thành viên được kiểm tra sau khi flow bắt đầu**

---

### **Question 36**
**Câu hỏi:**
A company wants an external system to invoke a Marketing Cloud Next flow immediately after a customer purchases a product and send an order confirmation email.
The external system must also pass the order ID and purchase amount to the flow.
Which flow type is most appropriate?

**Các phương án:**
* **A.** Audience Flow
* **B.** Activation-Triggered Flow
* **C.** On-Demand Flow
* **D.** Segment Flow

**Đáp án đúng:** **C. On-Demand Flow**

**Giải thích:**
An **On-Demand Flow** exists specifically to be called the instant it's needed — no waiting for a schedule or event trigger.

It accepts invocation from an API or Apex, and crucially, it can accept **runtime input parameters**, such as an order ID or purchase amount, passed in at the moment it's called.

That maps directly onto this scenario:

Purchase happens → external system calls the flow immediately → order data is passed in → confirmation email goes out.

**Giải thích (Tiếng Việt):**
**On-Demand Flow** được sinh ra với mục đích cụ thể là được gọi ngay lập tức khi cần — không cần chờ lịch trình hay event trigger.

Nó chấp nhận được gọi từ API hoặc Apex, và quan trọng là nó có thể nhận **tham số đầu vào tại thời điểm chạy**, chẳng hạn như order ID hay số tiền mua hàng, được truyền vào ngay lúc gọi.

Điều này khớp hoàn toàn với tình huống ở đây:

Khách hàng mua hàng → hệ thống bên ngoài gọi flow ngay lập tức → dữ liệu đơn hàng được truyền vào → email xác nhận được gửi đi.

---

### **Question 37**
**Câu hỏi:**
A company has associated Flow X with Campaign A. Flow X has Version 1 and Version 2, and **Version 2 is the most recently activated version**.
Flow X inherits the sharing settings of Campaign A. An administrator then **deletes Campaign A**. Flow X doesn’t have any sharing rules of its own.
What happens to Flow X?

**Các phương án:**
* **A.** Flow X and all of its versions are deleted together with Campaign A
* **B.** Flow X remains, Version 2 remains the most recently activated version, and the flow becomes private because it has no sharing rules of its own
* **C.** Flow X remains, but automatically reverts to Version 1 because the campaign association is removed
* **D.** Flow X remains and continues to inherit the sharing settings of Campaign A

**Đáp án đúng:** **B. Flow X remains, Version 2 remains the most recently activated version, and the flow becomes private because it has no sharing rules of its own**

**Giải thích:**
This question is really testing two independent things at once — **flow versioning** and **sharing inheritance** — and it's easy to mix them up.

On versioning: deleting Campaign A doesn't touch Flow X at all. All it removes is the **link** between the campaign and the flow; the flow and every one of its versions stay exactly as they were, with Version 2 still the most recently activated one.

On sharing: as long as the link existed, Flow X borrowed Campaign A's sharing settings. Once that link is gone, the flow falls back to **whatever sharing rules it owns itself** — and since Flow X has none configured, it ends up **private**.

Note also that deleting the campaign has zero effect on which flow version is active; it doesn't roll anything back to Version 1.

Putting both pieces together — **the flow and its versions survive, but access to it tightens** — makes B correct.

**Giải thích (Tiếng Việt):**
Câu hỏi này thực chất đang kiểm tra đồng thời hai khía cạnh độc lập — **quản lý version của flow** và **kế thừa quyền chia sẻ (sharing)** — và rất dễ bị nhầm lẫn giữa hai điều này.

Về version: xóa Campaign A hoàn toàn không ảnh hưởng đến Flow X. Việc xóa chỉ loại bỏ **liên kết** giữa campaign và flow; bản thân flow cùng tất cả các version của nó vẫn giữ nguyên, với Version 2 vẫn là version được activate gần đây nhất.

Về sharing: chừng nào liên kết còn tồn tại, Flow X còn kế thừa sharing setting của Campaign A. Khi liên kết đó mất đi, flow sẽ quay về **sharing rule của chính nó** — và vì Flow X không có sharing rule riêng nào, nó trở thành **private**.

Cũng cần lưu ý rằng việc xóa campaign không có tác động gì đến việc version nào đang active; nó không khiến flow quay về Version 1.

Kết hợp cả hai yếu tố lại — **flow và các version của nó vẫn tồn tại, nhưng quyền truy cập bị thu hẹp** — khiến B trở thành đáp án đúng.

---

### **Question 38**
**Câu hỏi:**
A marketer wants to randomly assign customers to multiple customer journey paths and have the system automatically determine which path delivers the best results.
When the system automatically selects a winner in Path Experiment, which mechanism is used?

**Các phương án:**
* **A.** Linear Regression with a 90% confidence threshold
* **B.** Bayesian Prediction with a confidence level of 95% or higher
* **C.** Random Forest with a confidence level of 99% or higher
* **D.** The path with the highest Einstein Engagement Scoring result is always selected

**Đáp án đúng:** **B. Bayesian Prediction with a confidence level of 95% or higher**

**Giải thích:**
Choosing **Automated** in Path Experiment hands the winner-picking decision over to the system, which bases that call on the test data collected so far.

The underlying method it uses is **Bayesian Prediction**.

Once the calculated probability that one path beats every other path crosses a **95% confidence threshold**, that path gets declared the winner.

If nothing clears 95%, the system falls back to whatever **Fallback Behavior** was configured.

The shorthand for the exam:

**Automated → Bayesian Prediction → 95% confidence**

**Giải thích (Tiếng Việt):**
Chọn chế độ **Automated** trong Path Experiment sẽ giao quyền quyết định người thắng cho hệ thống, dựa trên dữ liệu test đã thu thập được.

Phương pháp nền tảng được sử dụng ở đây là **Bayesian Prediction**.

Khi xác suất tính toán được cho thấy một path vượt trội hơn tất cả các path khác vượt qua ngưỡng **độ tin cậy 95%**, path đó sẽ được công bố là người thắng.

Nếu không có path nào đạt tới 95%, hệ thống sẽ áp dụng **Fallback Behavior** đã được cấu hình.

Cách ghi nhớ ngắn gọn cho kỳ thi:

**Automated → Bayesian Prediction → độ tin cậy 95%**

---

### **Question 39**
**Câu hỏi:**
A marketer configures a Path Experiment to randomly assign customers 50% to Path A and 50% to Path B.
Of the 6 customers in the audience, 4 are assigned to Path A and 2 are assigned to Path B.
Is this expected behavior?

**Các phương án:**
* **A.** No. Exactly 3 customers must be assigned to each path
* **B.** No. Path Experiment requires at least 10 customers
* **C.** Yes. The configured percentage is a probabilistic target and doesn’t guarantee an exact number of customers
* **D.** Yes, but the next run must assign 2 customers to Path A and 4 to Path B

**Đáp án đúng:** **C. Yes. The configured percentage is a probabilistic target and doesn’t guarantee an exact number of customers**

**Giải thích:**
The percentage split you configure in Path Experiment is a **statistical target, not a hard-coded guarantee** of exact counts.

Under the hood, each individual customer's path assignment is calculated independently, derived from that person's unique ID combined with the experiment's ID.

That's exactly why a 50/50 split applied to only 6 customers can land as 4 and 2 rather than a perfect 3 and 3 — small sample sizes just don't average out cleanly.

The bigger the audience gets, the closer the real split tends to converge toward the configured percentages.

One more detail: because the assignment is deterministic per person and experiment ID, a customer who re-enters the same experiment later **lands on the same path again**.

**Giải thích (Tiếng Việt):**
Tỷ lệ phần trăm bạn cấu hình trong Path Experiment là một **mục tiêu mang tính thống kê, không phải một con số cố định được đảm bảo tuyệt đối**.

Về bản chất, việc gán path cho từng khách hàng được tính toán độc lập, dựa trên ID duy nhất của người đó kết hợp với ID của experiment.

Đây chính xác là lý do vì sao tỷ lệ 50/50 áp dụng cho chỉ 6 khách hàng có thể ra kết quả 4 và 2 thay vì đúng 3 và 3 — cỡ mẫu nhỏ vốn không thể chia đều một cách hoàn hảo.

Audience càng lớn thì tỷ lệ thực tế càng có xu hướng tiệm cận với tỷ lệ đã cấu hình.

Một chi tiết nữa: vì việc gán path mang tính xác định dựa trên ID người dùng và ID experiment, nên một khách hàng quay lại cùng một experiment sau này **sẽ được gán vào đúng path cũ**.

---

### **Question 40**
**Câu hỏi:**
A Unified Individual is associated with the following three email addresses:
*   Marketing Cloud Engagement: `aaa@example.com`
*   CRM: `bbb@example.com`
*   Amazon S3: `ccc@example.com`
The company wants to **prioritize the CRM email address** when sending email and use an email address from another source only if the CRM address isn’t available.
Which feature is most appropriate?

**Các phương án:**
* **A.** Reconciliation Rules
* **B.** Source Priority Order
* **C.** Value Suggestions
* **D.** Path Experiment

**Đáp án đúng:** **B. Source Priority Order**

**Giải thích:**
Identity resolution unifying records into one Unified Individual doesn't mean their email addresses get merged into a single value — **each Contact Point from each source stays intact and separate**.

So this Unified Individual still has three distinct email Contact Points sitting side by side.

Deciding which of those Contact Points actually gets used when sending a message is the job of **Source Priority Order**.

That's a different job from Reconciliation Rules, which only decide which attribute value wins for the Unified Individual's profile data — they play no part in picking which Contact Point receives the message.

One setup detail: for **Source Priority Order inside an Activation Template** to actually work, the Data Graph needs to include **Data Source** as one of its fields.

**Giải thích (Tiếng Việt):**
Việc identity resolution hợp nhất các bản ghi thành một Unified Individual không có nghĩa là các địa chỉ email của chúng được gộp lại thành một giá trị duy nhất — **mỗi Contact Point từ mỗi nguồn vẫn được giữ nguyên và tách biệt**.

Vì vậy, Unified Individual này vẫn có ba Contact Point email riêng biệt tồn tại song song.

Việc quyết định Contact Point nào thực sự được dùng khi gửi tin nhắn là nhiệm vụ của **Source Priority Order**.

Đây là một nhiệm vụ khác với Reconciliation Rules, vốn chỉ quyết định giá trị thuộc tính nào thắng cho dữ liệu profile của Unified Individual — chúng không đóng vai trò gì trong việc chọn Contact Point nhận tin nhắn.

Một chi tiết cấu hình cần lưu ý: để **Source Priority Order bên trong một Activation Template** thực sự hoạt động, Data Graph cần bao gồm **Data Source** như một trong các field của nó.

---

### **Question 41**
**Câu hỏi:**
A company is using an image created in Team A’s Marketing Workspace in Team B’s Marketing Workspace.
Team B’s Workspace is also shared with Team C’s Workspace. The team assumes that Team A’s image will automatically become available to Team C through Team B.
Which statement is correct?

**Các phương án:**
* **A.** If the sharing relationship is A → B → C, content from A automatically becomes available in C
* **B.** To use content from A in C, an A → C sharing relationship is also required
* **C.** Content can’t be shared between Workspaces
* **D.** If Team B copies Team A’s content, it’s automatically shared with Team C

**Đáp án đúng:** **B. To use content from A in C, an A → C sharing relationship is also required**

**Giải thích:**
Sharing between Marketing Workspaces doesn't chain — it's **not transitive**.

So even with a sharing path set up as:

**A → B → C**

content originating in A does not automatically flow through to C.

For C to actually use or publish A's image, someone still has to set up a **direct A → C sharing relationship**.

When content is shared, it does show up in a **Shared with Workspace** folder on the receiving side, but editing rights stay with the original creator back in the source Workspace.

**Giải thích (Tiếng Việt):**
Việc chia sẻ giữa các Marketing Workspace không mang tính bắc cầu — **không có tính transitive**.

Vì vậy, ngay cả khi đã thiết lập đường chia sẻ như sau:

**A → B → C**

nội dung bắt nguồn từ A cũng không tự động lan tới C.

Để C thực sự có thể dùng hoặc publish hình ảnh của A, vẫn cần thiết lập một **mối quan hệ chia sẻ trực tiếp A → C**.

Khi nội dung được chia sẻ, nó sẽ xuất hiện trong thư mục **Shared with Workspace** ở phía nhận, nhưng quyền chỉnh sửa vẫn thuộc về người tạo ban đầu tại Workspace nguồn.

---

### **Question 42**
**Câu hỏi:**
A company has configured a default brand for its Marketing Workspace.
However, for a specific product campaign, the company wants to use a different brand design from the default.
How can this be handled in Marketing Cloud Next?

**Các phương án:**
* **A.** It can’t be done because the default brand for a Workspace can’t be changed
* **B.** A new Marketing Workspace must always be created
* **C.** Assign a different brand to the specific content
* **D.** Delete the default brand before creating a new one

**Đáp án đúng:** **C. Assign a different brand to the specific content**

**Giải thích:**
Every Marketing Workspace in Marketing Cloud Next can have its own **default brand** set at the workspace level.

That default is just a starting point, though — it doesn't lock every piece of content into using it.

For a one-off product, event, or campaign, you're free to **override the brand on that specific piece of content** instead of touching the workspace default.

A brand bundles together things like colors, fonts, button styles, plus **brand identity and brand tone** — and those last two also feed into how Agentforce generates content.

**Giải thích (Tiếng Việt):**
Mỗi Marketing Workspace trong Marketing Cloud Next có thể có **default brand** riêng được thiết lập ở cấp workspace.

Tuy nhiên, đó chỉ là điểm khởi đầu — nó không bắt buộc mọi nội dung phải dùng brand mặc định đó.

Đối với một sản phẩm, sự kiện, hay campaign riêng lẻ, bạn hoàn toàn có thể **ghi đè brand ngay trên nội dung cụ thể đó** thay vì phải thay đổi default của cả workspace.

Một brand gói gọn các yếu tố như màu sắc, font chữ, kiểu nút bấm, cùng với **brand identity và brand tone** — và hai yếu tố sau cũng được đưa vào cách Agentforce tạo nội dung.

---

### **Question 43**
**Câu hỏi:**
A marketer links an image and a button in an email to the same Personalization Point.
The marketer then adds a new variation and targeting rule to the image.
What happens to the button?

**Các phương án:**
* **A.** Nothing changes
* **B.** The variation and targeting rule are applied, and the image and styling are also synchronized
* **C.** The variation and targeting rule are applied, but the actual content and styling aren’t synchronized
* **D.** The Personalization Point link is automatically removed

**Đáp án đúng:** **C. The variation and targeting rule are applied, but the actual content and styling aren’t synchronized**

**Giải thích:**
Linking components to the same **Personalization Point** means they share the underlying logic:

*   Variations
*   Targeting rules
*   Priority order

What doesn't carry over between them is the **actual content** — images, text, and styling stay independent even though the logic is shared.

If you later decide to unlink the components, the Personalization Point gets **cloned** so each one keeps a copy of the existing rules and priorities, and from that point on each component can be edited freely on its own.

**Giải thích (Tiếng Việt):**
Việc liên kết các component với cùng một **Personalization Point** có nghĩa là chúng dùng chung logic bên dưới:

*   Variation
*   Targeting rule
*   Thứ tự priority

Điều không được chia sẻ giữa chúng là **nội dung thực tế** — hình ảnh, văn bản và styling vẫn độc lập dù logic được dùng chung.

Nếu sau này bạn quyết định unlink các component, Personalization Point sẽ được **nhân bản** để mỗi component giữ lại một bản sao của rule và priority hiện có, và từ thời điểm đó mỗi component có thể được chỉnh sửa tự do, độc lập với nhau.

---

### **Question 44**
**Câu hỏi:**
An email contains multiple content variations based on customer attributes.
A customer meets the conditions for both the “Gold Member” variation and the “Tokyo Resident” variation.
Which content is displayed?

**Các phương án:**
* **A.** Both variations are displayed at the same time
* **B.** One variation is selected randomly
* **C.** The displayed variation is determined by priority
* **D.** The default variation is always displayed

**Đáp án đúng:** **C. The displayed variation is determined by priority**

**Giải thích:**
When a customer happens to qualify for **more than one dynamic content variation** at once, it's the configured **priority order** that breaks the tie and decides what actually renders.

Flip that situation around — if a customer matches **no** targeting rule at all — and the system falls back to showing the **default variation**.

For the exam:

*   **Qualifies for several variations → priority order wins**
*   **Qualifies for none → default variation shows**

**Giải thích (Tiếng Việt):**
Khi một khách hàng vô tình đủ điều kiện cho **nhiều hơn một dynamic content variation** cùng lúc, chính **thứ tự priority** đã cấu hình sẽ quyết định nội dung nào thực sự được hiển thị.

Ngược lại, nếu một khách hàng **không** khớp với bất kỳ targeting rule nào, hệ thống sẽ mặc định hiển thị **default variation**.

Đối với kỳ thi:

*   **Đủ điều kiện cho nhiều variation → thứ tự priority quyết định**
*   **Không đủ điều kiện cho variation nào → hiển thị default variation**

---

### **Question 45**
**Câu hỏi:**
A retail company wants to display up to five recently viewed products for each customer in an email.
Each product should display an image, product name, and price.
Which feature is most appropriate?

**Các phương án:**
* **A.** Path Experiment
* **B.** Repeater
* **C.** Personalization Point
* **D.** Content Variable

**Đáp án đúng:** **B. Repeater**

**Giải thích:**
A **Repeater** loops through a set of records pulled from a data source and renders each one inside an email — exactly the mechanism needed for a variable-length list like this.

It's commonly reached for when displaying things like:

*   Recently viewed products
*   Order history
*   Upcoming events
*   Active promotions

Setting it up means picking a Repeater Source and then wiring up **Merge Fields** on the image, heading, and other components inside the Repeater so each iteration pulls the right data for that record — with filtering and sorting available on top.

**Giải thích (Tiếng Việt):**
**Repeater** lặp qua một tập hợp record lấy từ một data source và render từng record đó bên trong email — chính xác là cơ chế cần thiết cho một danh sách có độ dài thay đổi như thế này.

Nó thường được dùng để hiển thị những nội dung như:

*   Sản phẩm đã xem gần đây
*   Lịch sử đơn hàng
*   Sự kiện sắp diễn ra
*   Chương trình khuyến mãi đang chạy

Việc thiết lập bao gồm chọn một Repeater Source rồi gắn **Merge Field** vào hình ảnh, tiêu đề, và các component khác bên trong Repeater để mỗi lần lặp lấy đúng dữ liệu cho record đó — kèm theo khả năng lọc và sắp xếp.

---

### **Question 46**
**Câu hỏi:**
A company starts a flow when a customer completes an order and wants to display the order number and purchase amount included in that order event in the email body.
Which Data Source is most appropriate?

**Các phương án:**
* **A.** Unified Individual
* **B.** Event
* **C.** Lookup Data Graph
* **D.** Activation

**Đáp án đúng:** **B. Event**

**Giải thích:**
Reach for an **Event Data Source** whenever the content needs to reference data that came in with the **event that kicked off the flow itself** — an order completion, a form submission, and so on.

The flow here is straightforward:

Order completes → flow starts → order number and amount get pulled from that triggering event into the email.

That's exactly this scenario, so Event is the right Data Source.

A couple of constraints worth remembering for the exam:

*   Each content item can only reference **one Event Data Source**
*   Once the content is published, that **Event Data Source is locked in — it can't be swapped out or removed**

**Giải thích (Tiếng Việt):**
Hãy dùng **Event Data Source** bất cứ khi nào nội dung cần tham chiếu đến dữ liệu đi kèm với **sự kiện đã kích hoạt chính flow đó** — chẳng hạn như hoàn tất đơn hàng, gửi form, v.v.

Luồng ở đây khá đơn giản:

Đơn hàng hoàn tất → flow bắt đầu chạy → số đơn hàng và số tiền được lấy từ chính sự kiện kích hoạt đó để đưa vào email.

Đây chính xác là tình huống trong câu hỏi, nên Event là Data Source phù hợp.

Một vài ràng buộc cần nhớ cho kỳ thi:

*   Mỗi content item chỉ có thể tham chiếu **một Event Data Source**
*   Sau khi content đã publish, **Event Data Source đó bị khóa lại — không thể thay đổi hay gỡ bỏ**

---

### **Question 47**
**Câu hỏi:**
A company runs a flow immediately after a customer completes an order and sends an order confirmation email.
The email must display an estimated delivery date retrieved from an external shipping system. This value isn’t included in the order event that started the flow.
The estimated delivery date is retrieved during flow execution using an HTTP Connector.
Which Data Source is most appropriate for passing this value to the email?

**Các phương án:**
* **A.** Event
* **B.** Content Variable
* **C.** Data Graph
* **D.** Activation

**Đáp án đúng:** **B. Content Variable**

**Giải thích:**
The deciding factor in this question is **the origin of the data**.

An Event Data Source is reserved for values already baked into the **event that started the flow**, like an order completion payload.

But that's not what's happening here — the estimated delivery date isn't part of the order event; it only becomes available partway through the flow, fetched live from an external system via an **HTTP Connector**.

Whenever a value needs to travel from Flow logic into content at runtime, the right tool is a **Content Variable**.

Content Variables can bind to anything Salesforce Flow can expose, which includes results pulled in through **MuleSoft or an HTTP Connector**.

So the rule of thumb is:

*   **Data already present in the triggering event → Event**
*   **Data computed or fetched during flow execution → Content Variable**

**Giải thích (Tiếng Việt):**
Yếu tố quyết định trong câu hỏi này là **nguồn gốc của dữ liệu**.

Event Data Source chỉ dành cho những giá trị đã có sẵn trong **sự kiện đã kích hoạt flow**, chẳng hạn như payload của sự kiện hoàn tất đơn hàng.

Nhưng đây không phải là tình huống ở đây — ngày giao hàng dự kiến không nằm trong sự kiện đơn hàng; nó chỉ có sẵn ở giữa quá trình chạy flow, được lấy trực tiếp từ một hệ thống bên ngoài thông qua **HTTP Connector**.

Bất cứ khi nào một giá trị cần được truyền từ logic của Flow sang content tại thời điểm chạy, công cụ phù hợp là **Content Variable**.

Content Variable có thể liên kết với bất cứ thứ gì Salesforce Flow có thể cung cấp, bao gồm cả kết quả lấy được thông qua **MuleSoft hoặc HTTP Connector**.

Vì vậy, quy tắc chung là:

*   **Dữ liệu đã có sẵn trong sự kiện kích hoạt → Event**
*   **Dữ liệu được tính toán hoặc lấy về trong lúc flow đang chạy → Content Variable**

---

### **Question 48**
**Câu hỏi:**
A marketer wants to use Preview & Test for a completed email but can’t select a recipient for the preview.
What is the most appropriate action?

**Các phương án:**
* **A.** Change the Data Graph to Real-Time
* **B.** Publish at least one segment
* **C.** Create at least five test Contacts
* **D.** Publish the email first

**Đáp án đúng:** **B. Publish at least one segment**

**Giải thích:**
Preview & Test won't let you pick a recipient at all unless **at least one segment has already been published** — that's the prerequisite being missed here.

The reason a segment is needed is that the preview pulls a real recipient from it to render Merge Fields and other personalized elements against actual data, not placeholders.

A few other facts about test sends worth keeping in mind:

*   You're limited to **up to 5 email addresses** per test
*   The sending address must come from an authenticated domain
*   Test sends still **draw from message credits**, just like a real send

**Giải thích (Tiếng Việt):**
Preview & Test sẽ hoàn toàn không cho phép chọn recipient nếu **chưa có ít nhất một segment được publish** — đây chính là điều kiện tiên quyết đang bị thiếu ở đây.

Lý do cần có segment là vì preview sẽ lấy một recipient thật từ đó để render Merge Field và các thành phần cá nhân hóa khác dựa trên dữ liệu thật, chứ không phải dữ liệu giả lập.

Một vài điều khác cần nhớ về test send:

*   Giới hạn **tối đa 5 địa chỉ email** cho mỗi lần test
*   Địa chỉ gửi phải đến từ một domain đã được xác thực
*   Test send vẫn **tiêu tốn message credit**, giống như một lần gửi thật

---

### **Question 49**
**Câu hỏi:**
A marketer is reviewing upcoming activities in Marketing Calendar.
The marketer wants to drag and drop both campaign dates and Segment Flow send dates directly on the calendar.
Which statement is correct?

**Các phương án:**
* **A.** Both campaign dates and Segment Flow send dates can be changed by dragging
* **B.** Neither campaign dates nor Segment Flow send dates can be changed by dragging
* **C.** Campaign dates can be changed by dragging, but Segment Flow send dates can’t
* **D.** Segment Flow send dates can be changed by dragging, but campaign dates can’t

**Đáp án đúng:** **C. Campaign dates can be changed by dragging, but Segment Flow send dates can’t**

**Giải thích:**
Marketing Calendar gives a day/week/month view of upcoming campaigns and flows, but not everything on it can be rescheduled the same way.

Drag-to-reschedule behaves differently depending on the item type:

*   **Campaigns → dates respond to drag-and-drop**
*   **Segment Flows → send dates do not respond to drag-and-drop**

It's also worth knowing that flows without a fixed start date — **Automation Event-Triggered Flows** being the prime example — never show up on the calendar at all.

The exam-friendly rule:

**Campaign = draggable / Segment Flow = not draggable**

**Giải thích (Tiếng Việt):**
Marketing Calendar cho phép xem campaign và flow sắp diễn ra theo ngày/tuần/tháng, nhưng không phải mọi thứ trên đó đều có thể đổi lịch theo cùng một cách.

Hành vi kéo-thả để đổi lịch khác nhau tùy loại đối tượng:

*   **Campaign → ngày có thể thay đổi bằng cách kéo thả**
*   **Segment Flow → ngày gửi không thể thay đổi bằng cách kéo thả**

Cũng cần biết rằng các flow không có ngày bắt đầu cố định — điển hình là **Automation Event-Triggered Flow** — sẽ hoàn toàn không xuất hiện trên calendar.

Quy tắc dễ nhớ cho kỳ thi:

**Campaign = kéo thả được / Segment Flow = không kéo thả được**

---

## Agentforce and AI Innovation


### **Question 50**
**Câu hỏi:**
A company uses Marketing Cloud Next Growth Edition.
The marketing team has two challenges:
*   Send emails at the time when each customer is most likely to engage
*   Improve campaign engagement metrics that appear artificially inflated because of bot-generated opens and clicks
Which combination meets these requirements **without requiring Advanced Edition capabilities**?

**Các phương án:**
* **A.** Einstein Send Time Optimization + Einstein Metrics Guard
* **B.** Einstein Engagement Frequency + Einstein Engagement Scoring
* **C.** Einstein Send Time Optimization + Einstein Engagement Scoring
* **D.** Einstein Engagement Frequency + Einstein Metrics Guard

**Đáp án đúng:** **A. Einstein Send Time Optimization + Einstein Metrics Guard**

**Giải thích:**
Answering this correctly means checking two things at once: **what each predictive AI feature actually does, and which edition it ships in**.

**Einstein Send Time Optimization (ESTO)** figures out the best moment to send a message to each customer to maximize the odds of engagement.

**Einstein Metrics Guard (EMG)** filters out opens and clicks that look bot-generated, cleaning up how trustworthy the engagement metrics are.

Both of those happen to be included in **Growth Edition as well as Advanced Edition**.

The other two features named in the distractors — **Einstein Engagement Frequency (EEF)** and **Einstein Engagement Scoring (EES)** — sound similar but are **Advanced Edition exclusives**, so they don't fit the "without Advanced Edition" constraint in the question.

A memory hook for the exam:

*   **ESTO — Time → controls when to send**
*   **EEF — Frequency → controls how often to send**
*   **EES — Scoring → predicts who's likely to engage**
*   **EMG — Metrics → screens out fake bot engagement**

**Giải thích (Tiếng Việt):**
Để trả lời đúng câu này cần kiểm tra đồng thời hai yếu tố: **chức năng thực sự của từng predictive AI feature, và edition nào chứa nó**.

**Einstein Send Time Optimization (ESTO)** xác định thời điểm tốt nhất để gửi tin nhắn cho từng khách hàng nhằm tối đa hóa khả năng tương tác.

**Einstein Metrics Guard (EMG)** lọc bỏ các lượt mở và click có dấu hiệu là do bot tạo ra, giúp các chỉ số tương tác đáng tin cậy hơn.

Cả hai tính năng này đều có mặt trong cả **Growth Edition lẫn Advanced Edition**.

Hai tính năng còn lại trong các đáp án gây nhiễu — **Einstein Engagement Frequency (EEF)** và **Einstein Engagement Scoring (EES)** — nghe có vẻ tương tự nhưng thực chất **chỉ có ở Advanced Edition**, nên không thỏa mãn điều kiện "không cần Advanced Edition" trong câu hỏi.

Mẹo ghi nhớ cho kỳ thi:

*   **ESTO — Time → kiểm soát thời điểm gửi**
*   **EEF — Frequency → kiểm soát tần suất gửi**
*   **EES — Scoring → dự đoán ai có khả năng tương tác**
*   **EMG — Metrics → lọc bỏ tương tác giả do bot**

---

### **Question 51**
**Câu hỏi:**
A company is using Agentforce Campaign Creation to create a campaign for a new product.
The marketer explains the campaign objective in a conversation with Agentforce, reviews the brief and scenario preview, adjusts the brand and messaging, and then creates the campaign.
What happens next?

**Các phương án:**
* **A.** Only the campaign is created, and the marketer must manually create the flow and content
* **B.** The required flows and message content are created based on the brief
* **C.** Only the segment is created, and no campaign record is created
* **D.** Agentforce only creates the brief and isn’t involved in campaign creation after that point

**Đáp án đúng:** **B. The required flows and message content are created based on the brief**

**Giải thích:**
Campaign Creation Agent's job doesn't stop at brainstorming ideas or drafting copy — it carries the campaign much further than that.

The overall flow goes:

**Identify the Business Unit → confirm the objective → decide whether it's conversational → generate the brief → preview the scenario → adjust brand and scenario → create the campaign → build the flow and content**

That last step is the key one here — using the brief as its blueprint, Agentforce goes on to actually generate the **audience segment and the message content** itself.

One more detail: whenever the conversational path is chosen, the resulting flow automatically gets a **Transfer to Agent** step tacked onto the end.

**Giải thích (Tiếng Việt):**
Công việc của Campaign Creation Agent không dừng lại ở việc đưa ra ý tưởng hay soạn thảo nội dung — nó đi xa hơn thế nhiều.

Luồng tổng thể diễn ra như sau:

**Xác định Business Unit → xác nhận mục tiêu → quyết định có phải kịch bản hội thoại hay không → tạo brief → xem trước scenario → điều chỉnh brand và scenario → tạo campaign → xây dựng flow và content**

Bước cuối cùng chính là điểm mấu chốt ở đây — dùng brief làm bản thiết kế, Agentforce tiếp tục tự tạo ra **segment audience và nội dung tin nhắn**.

Một chi tiết nữa: bất cứ khi nào kịch bản hội thoại được chọn, flow được tạo ra sẽ tự động có thêm bước **Transfer to Agent** ở cuối.

---

### **Question 52**
**Câu hỏi:**
A marketer deletes a brief from a campaign that was created using Campaign Creation Agent.
What happens to the segments and content that were already created?

**Các phương án:**
* **A.** Deleting the brief automatically deletes the related segments and content
* **B.** The segments remain, but the content is deleted
* **C.** The segments and content can remain, but Agentforce can no longer provide appropriate support for the campaign
* **D.** A brief can’t be deleted after the campaign has been created

**Đáp án đúng:** **C. The segments and content can remain, but Agentforce can no longer provide appropriate support for the campaign**

**Giải thích:**
Removing a brief has no cascading effect on the **segments and content that were already generated from it** — they stay put.

What it does affect is Agentforce's ongoing support, since Campaign Creation Agent relies on the objective, strategy, and other context stored in the brief to keep helping intelligently.

Once that brief is gone, Agentforce loses that context and **can no longer assist with the campaign at the same level as before**.

The key distinction to hold onto:

**Deleting the brief is not the same as deleting the assets it already produced.**

**Giải thích (Tiếng Việt):**
Việc xóa một brief không gây ra hiệu ứng dây chuyền lên **các segment và content đã được tạo ra từ nó trước đó** — chúng vẫn giữ nguyên.

Điều bị ảnh hưởng là khả năng hỗ trợ tiếp theo của Agentforce, vì Campaign Creation Agent dựa vào mục tiêu, chiến lược và các thông tin ngữ cảnh khác lưu trong brief để tiếp tục hỗ trợ một cách thông minh.

Khi brief đó không còn nữa, Agentforce mất đi ngữ cảnh đó và **không thể hỗ trợ campaign ở mức độ như trước**.

Điểm khác biệt mấu chốt cần nhớ:

**Xóa brief không đồng nghĩa với xóa các asset mà nó đã tạo ra trước đó.**

---

### **Question 53**
**Câu hỏi:**
A company wants to send an SMS to customers when their loyalty level increases. If a customer replies, Agentforce should use the customer’s purchase history to recommend products and help move the customer toward a purchase.
Which combination correctly describes the roles of the components in Conversational Marketing?

**Các phương án:**
* **A.** Flow handles the customer conversation, Agentforce determines when the conversation starts, and Data 360 sends the SMS
* **B.** Flow controls when the conversation starts, Agentforce handles the conversation, and Data 360 provides customer context
* **C.** Data 360 controls when the conversation starts, Flow provides customer context, and Agentforce sends the SMS
* **D.** Agentforce handles all responsibilities, so Flow and Data 360 aren’t required

**Đáp án đúng:** **B. Flow controls when the conversation starts, Agentforce handles the conversation, and Data 360 provides customer context**

**Giải thích:**
Four pieces work together to make Conversational Marketing function:

*   **Channel**: Where the conversation with the customer takes place
*   **Flow**: Fires the message and decides the moment the conversation kicks off
*   **Agentforce**: Carries the actual back-and-forth conversation
*   **Data 360**: Supplies context — unified profile, purchase history, and so on

Mapping that onto this scenario: Flow is what triggers the SMS the moment loyalty level changes, and once the customer responds, Agentforce steps in to carry the conversation forward.

Data 360 is what makes that conversation feel tailored rather than generic, since it feeds Agentforce the purchase history and other context needed for a **relevant, personalized reply**.

It's also worth remembering that Conversational Marketing isn't just about sustaining a back-and-forth — its purpose is to **actively push toward business results**, like purchases, bookings, or upsells.

**Giải thích (Tiếng Việt):**
Bốn thành phần phối hợp với nhau để Conversational Marketing hoạt động:

*   **Channel**: Nơi diễn ra cuộc hội thoại với khách hàng
*   **Flow**: Kích hoạt tin nhắn và quyết định thời điểm cuộc hội thoại bắt đầu
*   **Agentforce**: Thực hiện cuộc hội thoại qua lại thực tế
*   **Data 360**: Cung cấp ngữ cảnh — unified profile, lịch sử mua hàng, v.v.

Áp dụng vào tình huống này: Flow là thứ kích hoạt SMS ngay khi loyalty level thay đổi, và khi khách hàng phản hồi, Agentforce sẽ tiếp quản để tiếp tục cuộc hội thoại.

Data 360 là yếu tố khiến cuộc hội thoại đó trở nên phù hợp thay vì chung chung, vì nó cung cấp cho Agentforce lịch sử mua hàng và ngữ cảnh cần thiết để đưa ra **phản hồi cá nhân hóa, liên quan**.

Cũng cần nhớ rằng Conversational Marketing không chỉ đơn thuần là duy trì cuộc hội thoại — mục đích của nó là **chủ động thúc đẩy kết quả kinh doanh**, như mua hàng, đặt chỗ, hay upsell.

---

### **Question 54**
**Câu hỏi:**
A company is building an Agentforce solution that uses customer purchase history when generating responses.
The security team has the following two requirements:
1.   PII such as phone numbers and addresses must not be sent directly to an external LLM
2.   The LLM provider must not retain prompts, customer data, or generated responses
Which combination best meets these requirements?

**Các phương án:**
* **A.** Dynamic Grounding + Toxicity Scorer
* **B.** Custom Guardrails + Human-in-the-Loop
* **C.** Data Masking + Zero Data Retention
* **D.** Toxicity Scorer + Zero Data Retention

**Đáp án đúng:** **C. Data Masking + Zero Data Retention**

**Giải thích:**
Solving this comes down to knowing precisely **what each Einstein Trust Layer feature is designed to protect against**.

**Data Masking** swaps out PII — phone numbers, addresses, credit card numbers — for **anonymized stand-ins before anything reaches the LLM**, addressing requirement #1.

**Zero Data Retention** stops the LLM provider from **holding onto prompts, customer data, or the responses generated** — and blocks that data from being used to train the provider's own models — which covers requirement #2.

The other listed features solve different problems entirely:

*   **Dynamic Grounding** → anchors answers in trusted, factual data
*   **Toxicity Scorer** → flags harmful or inappropriate output
*   **Custom Guardrails** → enforces brand voice, tone, and instruction compliance

**Giải thích (Tiếng Việt):**
Để giải đúng câu này cần biết chính xác **mỗi tính năng của Einstein Trust Layer bảo vệ chống lại điều gì**.

**Data Masking** thay thế PII — số điện thoại, địa chỉ, số thẻ tín dụng — bằng **các giá trị ẩn danh trước khi bất kỳ dữ liệu nào đến được LLM**, giải quyết yêu cầu số 1.

**Zero Data Retention** ngăn nhà cung cấp LLM **giữ lại prompt, dữ liệu khách hàng, hoặc các phản hồi được tạo ra** — đồng thời chặn việc dữ liệu đó được dùng để huấn luyện mô hình của chính nhà cung cấp — điều này giải quyết yêu cầu số 2.

Các tính năng khác trong danh sách giải quyết những vấn đề hoàn toàn khác:

*   **Dynamic Grounding** → neo câu trả lời vào dữ liệu đáng tin cậy, có thật
*   **Toxicity Scorer** → phát hiện nội dung đầu ra gây hại hoặc không phù hợp
*   **Custom Guardrails** → đảm bảo tuân thủ giọng điệu thương hiệu, tone và hướng dẫn

---

### **Question 55**
**Câu hỏi:**
A company is implementing Conversational Marketing with Agentforce.
When a customer asks about a complex contract change, the company wants the conversation to be handed off to a human representative rather than handled entirely by Agentforce.
At the same time, for standard product questions, the company wants Agentforce to base its answers on official company data to reduce the risk of generating nonexistent product information.
Which combination is most appropriate?

**Các phương án:**
* **A.** Human-in-the-Loop + Dynamic Grounding
* **B.** Data Masking + Einstein Metrics Guard
* **C.** Zero Data Retention + Einstein Engagement Scoring
* **D.** Toxicity Scorer + Einstein Send Time Optimization

**Đáp án đúng:** **A. Human-in-the-Loop + Dynamic Grounding**

**Giải thích:**
This one is easiest to solve by treating the two requirements as two separate problems rather than looking for one feature that does both.

**Human-in-the-Loop** is what lets a conversation get **escalated to a human rep whenever the situation is beyond what Agentforce alone should be handling**.

**Dynamic Grounding** is what feeds trusted, real company or customer data into the AI's response generation, anchoring the answer in fact and **cutting down on hallucinated information**.

To sum up:

*   **The case is beyond what AI should handle alone → Human-in-the-Loop**
*   **Responses need to be grounded in real, trusted data → Dynamic Grounding**

The general strategy for any Einstein Trust Layer question is to skip straight past memorized feature names and instead ask what problem is actually being described — is it about **protecting brand voice, blocking harmful output, reducing hallucination, shielding PII, stopping LLM data retention, or escalating to a person**?

**Giải thích (Tiếng Việt):**
Cách dễ nhất để giải câu này là xem hai yêu cầu như hai bài toán riêng biệt, thay vì đi tìm một tính năng duy nhất giải quyết cả hai.

**Human-in-the-Loop** là tính năng cho phép **chuyển cuộc hội thoại lên cho một nhân viên con người bất cứ khi nào tình huống vượt quá mức mà Agentforce nên tự xử lý**.

**Dynamic Grounding** là tính năng đưa dữ liệu thật, đáng tin cậy của công ty hoặc khách hàng vào quá trình tạo phản hồi của AI, giúp câu trả lời bám sát thực tế và **giảm bớt tình trạng bịa đặt thông tin (hallucination)**.

Tóm lại:

*   **Tình huống vượt quá mức AI nên tự xử lý → Human-in-the-Loop**
*   **Câu trả lời cần bám sát dữ liệu thật, đáng tin cậy → Dynamic Grounding**

Chiến lược chung cho mọi câu hỏi về Einstein Trust Layer là bỏ qua việc học thuộc tên tính năng, thay vào đó hãy tự hỏi vấn đề thực sự đang được mô tả là gì — có phải là **bảo vệ giọng điệu thương hiệu, chặn nội dung gây hại, giảm hallucination, bảo vệ PII, ngăn LLM giữ lại dữ liệu, hay chuyển giao cho con người**?

---

## Analytics and Performance Insights


### **Question 56**
**Câu hỏi:**
A company wants to analyze overall trends and performance insights across multiple campaigns, flows, and content assets in Marketing Cloud Next.
The requirement is to evaluate **overall marketing performance rather than a single email or individual flow**.
Which feature is most appropriate?

**Các phương án:**
* **A.** Email Engagement
* **B.** Flow Performance
* **C.** Marketing Performance Intelligence
* **D.** Engagement Details

**Đáp án đúng:** **C. Marketing Performance Intelligence**

**Giải thích:**
For a bird's-eye view of trends and insights spanning campaigns and content, **Marketing Performance Intelligence** is the feature built for that.

The other options each sit at a narrower level:

*   **Flow Performance** → zoomed into a single flow
*   **Content Performance** → zoomed into email, SMS, WhatsApp, landing pages, and similar assets
*   **Email Engagement** → standard CRM-level email analytics
*   **Engagement Details** → zoomed into one individual Prospect, Lead, or Contact

The trick on the exam is to match the scope of the question to the right zoom level:

**Overall → Campaign → Flow → Content → Individual**

**Giải thích (Tiếng Việt):**
Để có cái nhìn tổng quan về xu hướng và insight trải rộng trên nhiều campaign và content, **Marketing Performance Intelligence** chính là tính năng được xây dựng cho mục đích đó.

Các lựa chọn còn lại đều nằm ở phạm vi hẹp hơn:

*   **Flow Performance** → thu hẹp vào một flow cụ thể
*   **Content Performance** → thu hẹp vào email, SMS, WhatsApp, landing page và các asset tương tự
*   **Email Engagement** → phân tích email ở mức chuẩn của CRM
*   **Engagement Details** → thu hẹp vào một Prospect, Lead, hoặc Contact cụ thể

Mẹo cho kỳ thi là khớp phạm vi câu hỏi với đúng mức độ zoom:

**Tổng quan → Campaign → Flow → Content → Cá nhân**

---

### **Question 57**
**Câu hỏi:**
A sales representative wants to see the following information directly on a Contact record page:
1.   A numeric indication of how engaged the customer currently is with marketing
2.   Details of recent activities, such as which emails the customer opened
Which combination is most appropriate?

**Các phương án:**
* **A.** Engagement Score + Engagement Details
* **B.** Campaign Performance + Flow Performance
* **C.** Email Engagement + Deliverability
* **D.** Marketing Performance Intelligence + Content Performance

**Đáp án đúng:** **A. Engagement Score + Engagement Details**

**Giải thích:**
Two components exist specifically to surface individual engagement right on a Prospect, Lead, or Contact record page:

*   **Engagement Score**  
 Boils engagement down into a single **numeric score**
*   **Engagement Details**  
 Lays out the **specific recent activities** behind that score, like which emails were opened

Put simply:

**Score answers "how engaged?" — Details answers "what did they actually do?"**

The giveaway in this question is that both requirements point to reviewing **one customer's activity on their own CRM record**, not a dashboard view.

**Giải thích (Tiếng Việt):**
Có hai component được sinh ra dành riêng để hiển thị mức độ tương tác của cá nhân ngay trên trang record của Prospect, Lead, hoặc Contact:

*   **Engagement Score**  
 Rút gọn mức độ tương tác thành một **điểm số duy nhất**
*   **Engagement Details**  
 Trình bày **các hoạt động gần đây cụ thể** đứng sau điểm số đó, ví dụ như những email nào đã được mở

Nói ngắn gọn:

**Score trả lời câu hỏi "tương tác đến mức nào?" — Details trả lời câu hỏi "họ đã thực sự làm gì?"**

Manh mối trong câu hỏi này là cả hai yêu cầu đều hướng tới việc xem hoạt động của **một khách hàng ngay trên record CRM của họ**, chứ không phải qua dashboard.

---

### **Question 58**
**Câu hỏi:**
An email campaign has the following results:
*   Emails sent: 10,000
*   Emails opened: 4,000
*   Emails clicked: 1,000
The marketer wants to determine **what percentage of opened emails resulted in a click**.
Which metric should be used?

**Các phương án:**
* **A.** Email Click Rate
* **B.** Email Click-Through Rate
* **C.** Open Rate
* **D.** Conversion Rate

**Đáp án đúng:** **B. Email Click-Through Rate**

**Giải thích:**
These two similarly-named metrics differ in exactly one place: **what the denominator is**.

*   **Email Click Rate**  
 Clicks measured against everything sent  
 → denominator = **emails sent**
*   **Email Click-Through Rate**  
 Clicks measured against only what was opened  
 → denominator = **emails opened**

Since the marketer specifically wants "what fraction of the people who opened it also clicked," that's asking for the second metric — **Email Click-Through Rate**.

Plugging in the numbers:

1,000 ÷ 4,000 = **25%**

Given how close these two names look, always double-check whether the question is measuring against **sent** volume or **opened** volume.

**Giải thích (Tiếng Việt):**
Hai chỉ số có tên gần giống nhau này chỉ khác nhau ở đúng một điểm: **mẫu số là gì**.

*   **Email Click Rate**  
 Đo lượt click so với toàn bộ số email đã gửi  
 → mẫu số = **email đã gửi**
*   **Email Click-Through Rate**  
 Đo lượt click chỉ so với số email đã được mở  
 → mẫu số = **email đã mở**

Vì marketer cụ thể muốn biết "trong số người đã mở email, bao nhiêu phần trăm cũng click", đây chính là câu hỏi cho chỉ số thứ hai — **Email Click-Through Rate**.

Thay số vào:

1.000 ÷ 4.000 = **25%**

Vì tên hai chỉ số này khá giống nhau, luôn cần kiểm tra kỹ xem câu hỏi đang đo theo số lượng **đã gửi** hay **đã mở**.

---

### **Question 59**
**Câu hỏi:**
A marketer needs access to Marketing Performance Intelligence.
The user can already access Marketing Cloud Next campaigns and content but can’t see **Marketing Performance**.
What should be checked first?

**Các phương án:**
* **A.** Marketing Cloud Admin permission set
* **B.** Tableau Next Included App Business User permission set
* **C.** Data Cloud Architect permission set
* **D.** Access to the standard report folder

**Đáp án đúng:** **B. Tableau Next Included App Business User permission set**

**Giải thích:**
Access to Marketing Performance Intelligence hinges on one specific permission set: **Tableau Next Included App Business User**.

Without it, the **Marketing Performance** section simply won't be visible, regardless of what else the user has.

This is a different troubleshooting path from CRM-standard reports and dashboards, such as Email Engagement or SMS Engagement — for those, the thing to check instead is **folder-level access to the report or dashboard**.

The distinction to keep straight:

*   **Missing access to Marketing Performance Intelligence**  
 → check the Tableau Next Included App Business User permission set
*   **Missing access to CRM-standard reports or dashboards**  
 → check folder access

**Giải thích (Tiếng Việt):**
Quyền truy cập vào Marketing Performance Intelligence phụ thuộc vào đúng một permission set cụ thể: **Tableau Next Included App Business User**.

Nếu thiếu quyền này, phần **Marketing Performance** sẽ hoàn toàn không hiển thị, bất kể người dùng còn có những quyền nào khác.

Đây là một hướng xử lý khác so với các report và dashboard chuẩn của CRM, chẳng hạn như Email Engagement hay SMS Engagement — đối với những trường hợp đó, điều cần kiểm tra là **quyền truy cập cấp folder chứa report hoặc dashboard**.

Điểm khác biệt cần phân biệt rõ:

*   **Thiếu quyền truy cập Marketing Performance Intelligence**  
 → kiểm tra permission set Tableau Next Included App Business User
*   **Thiếu quyền truy cập report hoặc dashboard chuẩn của CRM**  
 → kiểm tra quyền truy cập folder

---

### **Question 60**
**Câu hỏi:**
A Contact engaged with the following campaigns before an Opportunity was closed:
*   Campaign A: Clicked an email 20 days before the Opportunity was created
*   Campaign B: Clicked an SMS 5 days after the Opportunity was created
*   Campaign C: Clicked an email 2 days before the Opportunity was closed
The Contact is registered as a Contact Role on the Opportunity, and the Opportunity is Closed Won.
Under the **Last Touch** model in Opportunity Influence, which campaign receives 100% of the credit?

**Các phương án:**
* **A.** Campaign A
* **B.** Campaign B
* **C.** Campaign C
* **D.** Credit is divided equally among all three campaigns

**Đáp án đúng:** **C. Campaign C**

**Giải thích:**
Under **Last Touch** attribution, all the credit — the full 100% — goes to whichever campaign the person engaged with most recently before the Opportunity closed.

Laying out the timeline from this scenario:

1.   Campaign A engaged 20 days before the Opportunity was created
2.   Campaign B engaged 5 days after the Opportunity was created
3.   Campaign C engaged 2 days before the Opportunity closed

Of those three, Campaign C is the engagement that happened closest to (and right before) the Closed Won moment, so it's the one that **takes all 100% of the credit**.

A handful of rules govern Opportunity Influence overall that are worth keeping straight:

*   Only Opportunities that reach **Closed Won** are counted at all
*   The engaging person has to be listed as a **Contact Role** on that Opportunity
*   It's based on **Email and SMS click activity tied to person records** — Data 360 Unified Profile data isn't part of this calculation
*   A click only counts if it falls somewhere in the window from **30 days before Opportunity creation up through Closed Won**
*   **First Touch** instead gives all the credit to the earliest eligible engagement
*   **Last Touch** gives all the credit to the most recent one

**Giải thích (Tiếng Việt):**
Theo mô hình attribution **Last Touch**, toàn bộ credit — 100% — sẽ thuộc về campaign mà người đó tương tác gần nhất trước khi Opportunity được đóng.

Sắp xếp lại timeline trong tình huống này:

1.   Campaign A được tương tác 20 ngày trước khi Opportunity được tạo
2.   Campaign B được tương tác 5 ngày sau khi Opportunity được tạo
3.   Campaign C được tương tác 2 ngày trước khi Opportunity được đóng

Trong ba campaign đó, Campaign C là tương tác diễn ra gần nhất (và ngay trước) thời điểm Closed Won, vì vậy đây là campaign **nhận toàn bộ 100% credit**.

Có một vài quy tắc chi phối Opportunity Influence nói chung cần nắm rõ:

*   Chỉ những Opportunity đạt trạng thái **Closed Won** mới được tính
*   Người tương tác phải được đăng ký làm **Contact Role** trên Opportunity đó
*   Mô hình này dựa trên **hoạt động click Email và SMS gắn với person record** — dữ liệu Data 360 Unified Profile không nằm trong phép tính này
*   Một lượt click chỉ được tính nếu rơi vào khoảng thời gian từ **30 ngày trước khi Opportunity được tạo cho đến khi Closed Won**
*   **First Touch** thì ngược lại, trao toàn bộ credit cho tương tác hợp lệ sớm nhất
*   **Last Touch** trao toàn bộ credit cho tương tác gần nhất

---