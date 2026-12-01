# Marketing Cloud Next Consultant - Practice Exam (Part 2: Intermediate)

**Nguồn:** Nobuyuki Watanabe (`@marketingcloudtips`) - Medium (`https://medium.com/@marketingcloudtips/marketing-cloud-next-consultant-practice-exam-part-2-intermediate-81e3a086baaf`)

**Ghi chú:** Đây là bộ đề luyện tập độ khó "Intermediate" (60 câu) do tác giả tự biên soạn, không phải câu hỏi thi thật. Đây là phần 2 trong chuỗi 3 bài luyện tập (Easy / Intermediate / Advanced).

---

## Platform Setup and Governance


### **Question 1**
**Câu hỏi:**
A company is planning to implement Marketing Cloud Next.
During the discovery session, the consultant learns the following:
*   The company currently uses Marketing Cloud Engagement.
*   The company operates multiple brands and wants to separate data and marketing activities by brand.
*   In the future, the company wants to unify customer data from multiple systems.
*   However, during the initial phase, the company wants to minimize implementation risk and demonstrate value quickly.
Which approach should the consultant recommend?

**Các phương án:**
* **A.** Discontinue the existing Marketing Cloud Engagement implementation and migrate all brands and use cases to Marketing Cloud Next at the same time.
* **B.** Start with a high-priority use case where results can be measured easily, and then gradually expand while considering future data unification and brand separation.
* **C.** Create Business Units for all brands before finalizing the business requirements.
* **D.** First unify all customer data in Data 360 and wait until the process is complete before starting any marketing activities.

**Đáp án đúng:** **B. Start with a high-priority use case where results can be measured easily, and then gradually expand while considering future data unification and brand separation.**

**Giải thích:**
A Marketing Cloud Next engagement should open with a discovery phase that maps the customer's business objectives, current technical landscape, data sources, channels, consent needs, and org structure — this understanding is what shapes the eventual solution design, not the other way around.

Looking at this company's stated future needs, each one points to a specific capability:

*   Separating brands → **Business Units / Data Spaces**
*   Merging customer records from several systems → **Data 360 / Identity Resolution**
*   Keeping the current Marketing Cloud Engagement running → **a phased rollout that coexists with the existing environment**

None of that has to be built on day one, though.

A sound rollout strategy is to launch a **narrow, easily-measured pilot use case first**, validate the results, and only then broaden scope to cover the remaining brand-separation and data-unification needs.

**Giải thích (Tiếng Việt):**
Một dự án triển khai Marketing Cloud Next nên bắt đầu bằng giai đoạn discovery để nắm rõ mục tiêu kinh doanh, hệ thống hiện tại, dữ liệu, kênh truyền thông, yêu cầu về consent, và cơ cấu tổ chức của khách hàng — chính sự hiểu biết này mới định hình thiết kế giải pháp sau này, chứ không phải ngược lại.

Nhìn vào các nhu cầu tương lai mà công ty đã nêu, mỗi nhu cầu tương ứng với một năng lực cụ thể:

*   Tách biệt các thương hiệu → **Business Units / Data Spaces**
*   Hợp nhất dữ liệu khách hàng từ nhiều hệ thống → **Data 360 / Identity Resolution**
*   Duy trì Marketing Cloud Engagement hiện có → **triển khai theo từng giai đoạn song song với môi trường hiện tại**

Tuy nhiên, không nhất thiết phải xây dựng mọi thứ ngay từ đầu.

Một chiến lược triển khai hợp lý là bắt đầu với một **use case thí điểm phạm vi hẹp, dễ đo lường kết quả**, xác thực giá trị mang lại, rồi sau đó mới mở rộng dần để đáp ứng các nhu cầu còn lại về tách biệt thương hiệu và hợp nhất dữ liệu.

---

### **Question 2**
**Câu hỏi:**
An administrator is preparing to begin the initial setup of Marketing Cloud Next.
The user currently has the System Administrator profile and only the Marketing Cloud Admin permission set.
Data 360 has not yet been enabled.
What should the consultant do **first**?

**Các phương án:**
* **A.** Enable Data 360, and then assign the Data Cloud Architect permission set.
* **B.** Assign the Data Cloud Architect permission set, and then begin the initial Marketing Cloud Next setup.
* **C.** Replace Marketing Cloud Admin with Marketing Cloud Manager, and then enable Data 360.
* **D.** Create the Salesforce CRM connector, and then assign the missing permission.

**Đáp án đúng:** **B. Assign the Data Cloud Architect permission set, and then begin the initial Marketing Cloud Next setup.**

**Giải thích:**
Setting up Marketing Cloud Next requires a user to hold three specific permissions at once:

*   **System Administrator profile**
*   **Data Cloud Architect permission set**
*   **Marketing Cloud Admin permission set**

Here, the user already has two of the three but is still missing **Data Cloud Architect**, so that gap needs to be closed before setup work can proceed.

Once the permissions are in order, the initial setup itself unfolds in this sequence:

**Enable Data 360 → Salesforce CRM Connector → Default Email Channel → Data Protection → Data Space**

The trap in this question is fixating on the fact that Data 360 isn't enabled yet. That comes later in the sequence — what needs attention first is confirming the **user actually has every permission the setup process requires**.

**Giải thích (Tiếng Việt):**
Để bắt đầu thiết lập Marketing Cloud Next, người dùng cần có đồng thời ba quyền sau:

*   **System Administrator profile**
*   **Data Cloud Architect permission set**
*   **Marketing Cloud Admin permission set**

Trong tình huống này, người dùng đã có hai trong ba quyền nhưng vẫn thiếu **Data Cloud Architect**, nên cần bổ sung quyền này trước khi tiến hành thiết lập.

Sau khi đủ quyền, quy trình thiết lập ban đầu diễn ra theo trình tự:

**Enable Data 360 → Salesforce CRM Connector → Default Email Channel → Data Protection → Data Space**

Điểm dễ gây nhầm lẫn ở câu này là tập trung vào việc Data 360 chưa được bật — điều đó thuộc bước sau trong quy trình. Việc cần làm trước tiên là xác nhận **người dùng đã có đầy đủ các quyền cần thiết cho việc thiết lập**.

---

### **Question 3**
**Câu hỏi:**
A company is enabling Business Units in Marketing Cloud Next for the first time.
Before Business Units are enabled, the following users already exist in the org:
*   User A: Has the Marketing Cloud Admin permission set
*   User B: Has the Marketing Cloud Manager permission set
*   User C: Has neither permission set
What happens when Business Units are enabled for the first time?

**Các phương án:**
* **A.** No existing users are added, and every user must be manually added as a member.
* **B.** Only User A, who has Marketing Cloud Admin, is automatically added to the first Business Unit.
* **C.** Users A and B, who have either Marketing Cloud Admin or Marketing Cloud Manager, are automatically added to the first Business Unit.
* **D.** All existing users are automatically added to the first Business Unit, and unnecessary users must then be removed.

**Đáp án đúng:** **C. Users A and B, who have either Marketing Cloud Admin or Marketing Cloud Manager, are automatically added to the first Business Unit.**

**Giải thích:**
Turning on **Business Units** for the first time doesn't force an org to rebuild membership from zero. Salesforce carries over any existing user who already holds one of these two permission sets, adding them automatically as members of the **first Business Unit**:

*   **Marketing Cloud Admin**
*   **Marketing Cloud Manager**

Applying that here: User A (Marketing Cloud Admin) and User B (Marketing Cloud Manager) both qualify and get added automatically, while User C, holding neither permission set, is left out and would need to be added manually if required.

**Giải thích (Tiếng Việt):**
Việc bật **Business Units** lần đầu không có nghĩa là phải thiết lập lại thành viên từ đầu. Salesforce sẽ tự động chuyển các user đang có sẵn một trong hai permission set sau vào làm thành viên của **Business Unit đầu tiên**:

*   **Marketing Cloud Admin**
*   **Marketing Cloud Manager**

Áp dụng vào tình huống này: User A (có Marketing Cloud Admin) và User B (có Marketing Cloud Manager) đều đủ điều kiện và được thêm tự động, còn User C không có permission set nào trong hai loại trên nên không được thêm tự động, và nếu cần thì phải thêm thủ công sau đó.

---

### **Question 4**
**Câu hỏi:**
A company is enabling Business Units for the first time in Marketing Cloud Next Advanced Edition.
Data 360 currently contains two Data Spaces.
The company wants the following configuration:
*   Business Unit A → Data Space 1
*   Business Unit B → Data Space 2
However, if the organization is restructured in the future, the company may want to change Business Unit A from Data Space 1 to Data Space 2.
What should the consultant explain before the Business Units are created?

**Các phương án:**
* **A.** At least three Data Spaces are required for initial activation, but they can be changed freely after the Business Units are created.
* **B.** Business Units cannot be enabled with the current configuration, so one Data Space must be shared by both Business Units.
* **C.** Business Units can be enabled with two Business Units and two Data Spaces, but the associated Data Space cannot be changed or deleted after the Business Unit is created.
* **D.** Two Business Units can be created, but only the first Business Unit can use a Data Space.

**Đáp án đúng:** **C. Business Units can be enabled with two Business Units and two Data Spaces, but the associated Data Space cannot be changed or deleted after the Business Unit is created.**

**Giải thích:**
Initial activation of Business Units requires setting up **exactly two Business Units** at minimum, and each Business Unit maps to exactly **one Data Space** (a strict 1:1 relationship). That means two Business Units need two distinct Data Spaces, which this company already has, so activation itself isn't blocked.

The real issue is what happens afterward: once a Business Unit is created, its linked **Data Space (and CMS workspace) is locked in and can't later be swapped or removed**.

So the company can't treat this pairing as something to fix later — the org structure and data-separation approach need to be settled correctly **before** the Business Units are created, since re-pointing Business Unit A from Data Space 1 to Data Space 2 down the road won't be possible.

**Giải thích (Tiếng Việt):**
Việc kích hoạt Business Units lần đầu yêu cầu tạo tối thiểu **hai Business Units**, và mỗi Business Unit chỉ ánh xạ với đúng **một Data Space** (quan hệ 1:1 chặt chẽ). Điều đó nghĩa là hai Business Units cần hai Data Space riêng biệt, và công ty đã có sẵn hai Data Space nên việc kích hoạt ban đầu không bị cản trở.

Vấn đề thực sự nằm ở giai đoạn sau: một khi Business Unit đã được tạo, **Data Space (và CMS workspace) liên kết với nó sẽ bị khóa lại, không thể thay đổi hay gỡ bỏ sau này**.

Vì vậy công ty không thể xem việc gán này là điều có thể chỉnh sửa sau — cơ cấu tổ chức và chiến lược tách biệt dữ liệu cần được xác định đúng **trước khi** tạo Business Units, vì sau này sẽ không thể chuyển Business Unit A từ Data Space 1 sang Data Space 2.

---

### **Question 5**
**Câu hỏi:**
A company wants to add a sales representative as a member of Business Unit A.
The sales representative has the following requirements:
*   Can send promotional messages
*   Can view performance dashboards
*   Cannot activate campaign flows
*   Can access content in the Marketing Workspace when necessary
Which configuration should the consultant recommend?

**Các phương án:**
* **A.** Assign Marketer-Standard and remove access to the Marketing Workspace.
* **B.** Assign Marketer-ReadOnly and, when necessary, assign the appropriate content role in the Marketing Workspace.
* **C.** Assign Marketer-ReadOnly, which automatically provides access to the Marketing Workspace as a Content Manager.
* **D.** Assign Marketing Cloud Admin and hide only campaign flows through sharing settings.

**Đáp án đúng:** **B. Assign Marketer-ReadOnly and, when necessary, assign the appropriate content role in the Marketing Workspace.**

**Giải thích:**
The **Marketer-ReadOnly** role fits this sales rep's requirements closely: it permits sending promotional messages (via **Distributed Marketing and Alerts**) and viewing performance dashboards, while withholding the ability to activate campaign flows.

One gap remains, though: by default, a Marketer-ReadOnly user has **no access to the Business Unit's Marketing Workspace**. That access has to be granted separately by adding the user to the Marketing Workspace and assigning them a suitable content role there.

**Marketer-Standard** would also let the rep send messages and view dashboards, but it additionally grants the ability to activate campaign flows — more access than this scenario calls for — so it's not the tightest fit.

**Giải thích (Tiếng Việt):**
Vai trò **Marketer-ReadOnly** phù hợp sát với yêu cầu của nhân viên sales trong tình huống này: cho phép gửi tin nhắn quảng cáo (thông qua **Distributed Marketing and Alerts**) và xem performance dashboard, đồng thời không cho phép activate campaign flows.

Tuy nhiên vẫn còn một khoảng trống: theo mặc định, user có Marketer-ReadOnly **không có quyền truy cập Marketing Workspace của Business Unit**. Quyền này cần được cấp riêng bằng cách thêm user vào Marketing Workspace và gán cho họ một content role phù hợp tại đó.

Còn **Marketer-Standard** cũng cho phép gửi tin nhắn và xem dashboard, nhưng lại cấp thêm quyền activate campaign flows — nhiều hơn mức cần thiết trong tình huống này — nên đây không phải lựa chọn sát nhất.

---

### **Question 6**
**Câu hỏi:**
A company plans to separate an existing DLO for use by Business Unit A and Business Unit B.
The administrator reviews the existing Data Space Filter and finds that multiple conditions are configured using **AND** logic.
When Business Units are enabled, what is the correct behavior for the Business Unit filter on this DLO?

**Các phương án:**
* **A.** A filter using BusinessUnitId is automatically added to the existing AND conditions.
* **B.** A filter using DataSpaceId automatically replaces the existing conditions.
* **C.** Because the existing filter uses AND conditions, the Business Unit filter is not automatically added.
* **D.** The existing AND conditions are automatically converted to OR conditions, and then the Business Unit filter is added.

**Đáp án đúng:** **C. Because the existing filter uses AND conditions, the Business Unit filter is not automatically added.**

**Giải thích:**
A Data Space Filter can partition DLO records by Business Unit using either **BusinessUnitId** or **DataSpaceId**. But whether the system can automatically insert that Business Unit filter depends entirely on how the existing filter is already built:

*   No filter yet → gets **added automatically**
*   Existing conditions joined by **OR** → gets **added automatically**
*   Existing conditions joined by **AND** → **not added automatically**

The reason is a structural limitation: a Data Space Filter can't mix **AND and OR logic together**, so when the existing conditions already use AND, there's no safe way to just append another AND clause automatically.

So the deciding factor here isn't which identifier (BusinessUnitId vs. DataSpaceId) would be used — it's the fact that the **filter already in place is built with AND logic**, which blocks the automatic insertion.

**Giải thích (Tiếng Việt):**
Một Data Space Filter có thể phân tách dữ liệu DLO theo Business Unit bằng cách dùng **BusinessUnitId** hoặc **DataSpaceId**. Nhưng việc hệ thống có tự động chèn thêm filter theo Business Unit hay không lại phụ thuộc hoàn toàn vào cấu trúc filter đã có sẵn:

*   Chưa có filter nào → **tự động thêm**
*   Các điều kiện hiện tại nối với nhau bằng **OR** → **tự động thêm**
*   Các điều kiện hiện tại nối với nhau bằng **AND** → **không tự động thêm**

Lý do là một giới hạn về cấu trúc: Data Space Filter không thể kết hợp đồng thời **logic AND và OR**, nên khi các điều kiện hiện có đã dùng AND, hệ thống không có cách nào an toàn để tự chèn thêm một điều kiện AND khác.

Vì vậy, yếu tố quyết định ở đây không phải là dùng BusinessUnitId hay DataSpaceId — mà là việc **filter hiện tại đã được xây dựng theo logic AND**, khiến việc tự động chèn thêm bị chặn lại.

---

### **Question 7**
**Câu hỏi:**
A company wants to maintain consistent branding across emails and landing pages in Marketing Cloud Next.
The company has the following requirements:
*   Use its own branded domain for URLs displayed when recipients click links in emails.
*   Use its own branded domain for the public URLs of Marketing Landing Pages.
Which combination should the consultant configure?

**Các phương án:**
* **A.** Sending Domain + Verified From Address
* **B.** Brand Tracking Domain + Custom Landing Page Domain
* **C.** Reply Mail Management + Brand Tracking Domain
* **D.** Verified From Address + Custom Landing Page Domain

**Đáp án đúng:** **B. Brand Tracking Domain + Custom Landing Page Domain**

**Giải thích:**
Marketing Cloud Next treats each domain setting as serving one specific purpose, so "branded domain" isn't a single configuration — it splits across two different settings depending on where it's applied.

For branding the links customers click inside emails, the relevant setting is the **Brand Tracking Domain**.

For branding the public-facing URL of a Marketing Landing Page, the relevant setting is the **Custom Landing Page Domain**.

To keep these distinct:

*   **Sending Domain** → the domain emails are actually sent from
*   **Brand Tracking Domain** → the domain shown in tracked links within emails
*   **Custom Landing Page Domain** → the domain shown in a landing page's public URL
*   **Verified From Address** → the sender address shown on the email itself

Both of this company's requirements mention "branded domain," but that phrase maps to two separate settings — the correct one depends on whether you're branding **email links** or **landing page URLs**.

**Giải thích (Tiếng Việt):**
Marketing Cloud Next xử lý mỗi cấu hình liên quan đến domain cho một mục đích riêng biệt, nên "branded domain" không phải là một cấu hình duy nhất — nó tách thành hai thiết lập khác nhau tùy vào nơi áp dụng.

Đối với việc gắn thương hiệu cho các liên kết mà khách hàng click trong email, thiết lập cần dùng là **Brand Tracking Domain**.

Đối với việc gắn thương hiệu cho URL công khai của một Marketing Landing Page, thiết lập cần dùng là **Custom Landing Page Domain**.

Để phân biệt rõ:

*   **Sending Domain** → domain thực sự dùng để gửi email
*   **Brand Tracking Domain** → domain hiển thị trong các liên kết được theo dõi bên trong email
*   **Custom Landing Page Domain** → domain hiển thị trong URL công khai của landing page
*   **Verified From Address** → địa chỉ người gửi hiển thị trên email

Cả hai yêu cầu của công ty đều nhắc đến "branded domain", nhưng cụm từ đó ứng với hai thiết lập khác nhau — thiết lập đúng phụ thuộc vào việc bạn đang gắn thương hiệu cho **liên kết trong email** hay **URL của landing page**.

---

### **Question 8**
**Câu hỏi:**
A company’s email sending volume from Marketing Cloud Next has increased significantly.
The Sending IP Addresses page shows the following:
*   IP Management Type: **Transition**
*   IP Status of a newly assigned IP Address: **In Progress**
The administrator assumes that because a dedicated IP has been assigned, all emails are now being sent from dedicated IPs.
Which explanation should the consultant provide?

**Các phương án:**
* **A.** Correct. Transition means the migration to dedicated IPs is complete and all emails are being sent from dedicated IPs.
* **B.** Incorrect. Transition means traffic is gradually moving from shared IPs to dedicated IPs, and In Progress indicates that the transition to that IP is still underway.
* **C.** Incorrect. Transition means dedicated IPs are being reclaimed and traffic is moving back to shared IPs.
* **D.** Correct. In Progress means IP provisioning is complete and the IP is already being used for all email traffic.

**Đáp án đúng:** **B. Incorrect. Transition means traffic is gradually moving from shared IPs to dedicated IPs, and In Progress indicates that the transition to that IP is still underway.**

**Giải thích:**
This scenario hinges on not treating **IP Management Type** and **IP Status** as the same thing — they answer different questions.

IP Management Type describes the overall migration stage and moves through three states: **General** (sending entirely from the shared pool), **Transition** (traffic gradually shifting from shared to dedicated IPs), and **Dedicated** (the shift is finished).

Assigning a dedicated IP doesn't flip a switch — Salesforce phases the traffic over roughly **30 days**, so during that window a mix of shared and dedicated sending is normal.

IP Status, meanwhile, describes an individual IP's own state: **In Progress** means that specific dedicated IP is still in the middle of receiving its share of the shifted traffic, while **Active** means provisioning finished and the IP is fully in use for sending.

Putting the two together: **Transition + In Progress** simply means the shift toward dedicated IPs is still underway — not complete.

**Giải thích (Tiếng Việt):**
Tình huống này xoay quanh việc không được nhầm lẫn giữa **IP Management Type** và **IP Status** — hai khái niệm trả lời cho hai câu hỏi khác nhau.

IP Management Type mô tả giai đoạn chuyển đổi tổng thể, đi qua ba trạng thái: **General** (gửi hoàn toàn từ shared pool), **Transition** (lưu lượng đang dần chuyển từ shared IP sang dedicated IP), và **Dedicated** (quá trình chuyển đổi đã hoàn tất).

Việc gán một dedicated IP không có nghĩa là chuyển ngay lập tức — Salesforce phân bổ dần lưu lượng trong khoảng **30 ngày**, nên trong giai đoạn này việc gửi kết hợp cả shared và dedicated là bình thường.

Trong khi đó, IP Status mô tả trạng thái riêng của từng IP: **In Progress** nghĩa là IP đó vẫn đang trong quá trình nhận dần phần lưu lượng được chuyển sang, còn **Active** nghĩa là quá trình cấp phát đã hoàn tất và IP đang được sử dụng đầy đủ để gửi email.

Kết hợp lại: **Transition + In Progress** đơn giản là quá trình chuyển sang dedicated IP vẫn đang diễn ra — chưa hoàn tất.

---

## Consent Management


### **Question 9**
**Câu hỏi:**
A customer has the following consent status with the same company:
*   personal@example.com: OPT_IN for Newsletter
*   work@example.com: No consent record for Newsletter
*   SMS: OPT_IN for Sender Code A
The marketer assumes that because both email addresses are associated with the same Individual, the Newsletter can also be sent to work@example.com.
What should the consultant explain?

**Các phương án:**
* **A.** Because both email addresses belong to the same Individual, the consent for personal@example.com can be carried over to work@example.com.
* **B.** Because the customer has opted in to SMS, the customer can also be treated as opted in to Email.
* **C.** work@example.com requires explicit Email consent, and the SMS consent has no effect on the Email consent.
* **D.** If either personal@example.com or work@example.com is OPT_IN, the Newsletter can be sent to both addresses.

**Đáp án đúng:** **C. work@example.com requires explicit Email consent, and the SMS consent has no effect on the Email consent.**

**Giải thích:**
Two rules of Marketing Cloud Next consent need to be applied together to answer this correctly.

First, consent lives at the **Contact Point** — an individual email address or phone number — not at the level of the overall **Individual**. So personal@example.com being OPT_IN says nothing about work@example.com; the two contact points hold separate consent records even though they trace back to the same person.

Second, consent for one **channel doesn't bleed into another channel**. An OPT_IN recorded for SMS carries no weight for Email consent.

On top of that, promotional Email follows an **Implicit Opt-Out** model, meaning a contact point needs an explicit OPT_IN before it can receive promotional mail. Since work@example.com has no such record, it isn't eligible to receive the Newsletter.

**Giải thích (Tiếng Việt):**
Cần áp dụng đồng thời hai quy tắc về consent trong Marketing Cloud Next để trả lời đúng câu này.

Thứ nhất, consent được lưu ở cấp **Contact Point** — tức một địa chỉ email hoặc số điện thoại cụ thể — chứ không phải ở cấp **Individual** tổng thể. Vì vậy việc personal@example.com là OPT_IN không nói lên điều gì về work@example.com; hai contact point này có bản ghi consent riêng biệt dù cùng thuộc về một người.

Thứ hai, consent của một **kênh không ảnh hưởng sang kênh khác**. Một bản ghi OPT_IN cho SMS không có giá trị đối với consent của Email.

Thêm vào đó, Email quảng cáo áp dụng mô hình **Implicit Opt-Out**, nghĩa là một contact point cần có bản ghi OPT_IN rõ ràng thì mới đủ điều kiện nhận email quảng cáo. Vì work@example.com không có bản ghi như vậy, địa chỉ này không đủ điều kiện nhận Newsletter.

---

### **Question 10**
**Câu hỏi:**
A company is migrating Newsletter Email consent data from an existing system.
Marketing Cloud Next already contains the following record:
*   Email: customer@example.com
*   Subscription: Newsletter
*   Status: OPT_IN
*   Consent Date: July 10, 2026
The source system contains these two records:
*   OPT_OUT: July 5, 2026
*   OPT_OUT: July 20, 2026
When the administrator imports the data using a CSV file, what should happen?

**Các phương án:**
* **A.** The July 5 OPT_OUT is processed first, so the final status becomes OPT_OUT.
* **B.** Only the July 20 OPT_OUT can update the existing record.
* **C.** Because OPT_IN and OPT_OUT are different statuses, both records can update the existing record.
* **D.** Once a record is OPT_IN, it can’t be changed to OPT_OUT through a CSV import.

**Đáp án đúng:** **B. Only the July 20 OPT_OUT can update the existing record.**

**Giải thích:**
When a manual CSV import finds a consent record already on file for the same Communication Subscription and Contact Point, it only overwrites that record if the incoming **Consent Date is more recent than the one already stored** — the OPT_IN/OPT_OUT value by itself isn't what decides whether the update happens.

The record on file has a Consent Date of **July 10**. Comparing the two incoming rows against that:

*   July 5 is **earlier** than July 10, so it's **discarded**
*   July 20 is **later** than July 10, so it **overwrites** the existing record

So the deciding factor is purely the **date comparison**, not which status label (OPT_IN or OPT_OUT) each row carries.

**Giải thích (Tiếng Việt):**
Khi import CSV thủ công phát hiện đã có bản ghi consent cho cùng một Communication Subscription và Contact Point, hệ thống chỉ ghi đè bản ghi đó nếu **Consent Date của dữ liệu nhập vào mới hơn** Consent Date đang lưu — bản thân trạng thái OPT_IN/OPT_OUT không phải là yếu tố quyết định việc cập nhật.

Bản ghi hiện có có Consent Date là **10 tháng 7**. So sánh hai dòng dữ liệu nhập vào với mốc đó:

*   Ngày 5 tháng 7 **sớm hơn** 10 tháng 7 nên **bị bỏ qua**
*   Ngày 20 tháng 7 **muộn hơn** 10 tháng 7 nên **ghi đè** lên bản ghi hiện có

Vậy yếu tố quyết định hoàn toàn là **so sánh ngày tháng**, chứ không phải nhãn trạng thái (OPT_IN hay OPT_OUT) của từng dòng.

---

### **Question 11**
**Câu hỏi:**
A company allows customers to update their subscription preferences through a Service Cloud self-service interface.
A customer opted out of the Newsletter in Service Cloud, but the change wasn’t immediately reflected in Marketing Cloud Next, and emails continued to be sent.
Which design is most appropriate to prevent this issue?

**Các phương án:**
* **A.** Manage consent separately in Service Cloud and Marketing Cloud Next.
* **B.** Use Data 360 as the Single Source of Truth for consent and reflect changes made in Service Cloud through flows or similar automation.
* **C.** Use only the Email Opt Out checkbox in CRM as the source of truth for consent management.
* **D.** Allow consent changes only through the Marketing Cloud Next Preference Center.

**Đáp án đúng:** **B. Use Data 360 as the Single Source of Truth for consent and reflect changes made in Service Cloud through flows or similar automation.**

**Giải thích:**
Whenever consent is tracked independently in more than one system, the systems can easily drift out of sync with each other. Salesforce's recommended pattern is to designate **Data 360 as the single source of truth for consent**, so that whichever system a change originates in, it gets propagated there.

That means when a customer changes their preference somewhere else — Service Cloud in this case — the change needs to be pushed into Data 360 / Marketing Cloud Next quickly, typically through a flow or comparable automation, rather than being left to sit only in Service Cloud.

Without that synchronization, exactly the compliance risk described in the scenario can occur: the customer is opted out according to Service Cloud, but Marketing Cloud Next still thinks they're opted in and keeps sending.

**Giải thích (Tiếng Việt):**
Khi consent được theo dõi độc lập ở nhiều hệ thống, các hệ thống rất dễ bị lệch pha với nhau. Mô hình được Salesforce khuyến nghị là chỉ định **Data 360 làm nguồn dữ liệu tin cậy duy nhất (single source of truth) cho consent**, để dù thay đổi bắt nguồn từ hệ thống nào, nó cũng được truyền vào đó.

Nghĩa là khi khách hàng thay đổi tùy chọn của họ ở nơi khác — ở đây là Service Cloud — thay đổi đó cần được đẩy vào Data 360 / Marketing Cloud Next nhanh chóng, thường thông qua một flow hoặc cơ chế tự động hóa tương tự, thay vì chỉ nằm lại trong Service Cloud.

Nếu không có sự đồng bộ này, đúng rủi ro tuân thủ như trong tình huống mô tả có thể xảy ra: khách hàng đã opt-out theo Service Cloud, nhưng Marketing Cloud Next vẫn cho rằng họ đang opt-in và tiếp tục gửi email.

---

### **Question 12**
**Câu hỏi:**
An administrator wants to use Salesforce Flow to automate consent updates.
The requirements are:
*   Create consent based on a data change in Data 360.
*   Process a consent request triggered by a customer event.
Which combination of actions is correct?

**Các phương án:**
* **A.** Data Cloud-triggered flow → Consent Request / Event-triggered flow → Create Consent
* **B.** Data Cloud-triggered flow → Create Consent / Event-triggered flow → Consent Request
* **C.** Create Consent for both flow types
* **D.** Consent Request for both flow types

**Đáp án đúng:** **B. Data Cloud-triggered flow → Create Consent / Event-triggered flow → Consent Request**

**Giải thích:**
Only a specific set of flow types can drive consent management: **Data Cloud-triggered flows**, **Event-triggered flows**, and **Autolaunched flows** — note that **Record-Triggered Flows are not on that list**.

What trips people up is that each supported flow type pairs with a different action, not the same one across the board:

*   **Data Cloud-triggered flow** pairs with **Create Consent**
*   **Event-triggered flow** pairs with **Consent Request**
*   **Autolaunched flow** pairs with **Consent Request**

Matching this back to the requirements: creating consent from a Data 360 data change calls for a Data Cloud-triggered flow using Create Consent, while processing a request triggered by a customer event calls for an event-triggered flow using Consent Request.

**Giải thích (Tiếng Việt):**
Chỉ một số loại flow nhất định mới có thể dùng để quản lý consent: **Data Cloud-triggered flows**, **Event-triggered flows**, và **Autolaunched flows** — lưu ý rằng **Record-Triggered Flows không nằm trong danh sách này**.

Điểm dễ gây nhầm lẫn là mỗi loại flow được hỗ trợ lại đi kèm với một action khác nhau, chứ không phải action giống nhau cho tất cả:

*   **Data Cloud-triggered flow** đi cùng **Create Consent**
*   **Event-triggered flow** đi cùng **Consent Request**
*   **Autolaunched flow** đi cùng **Consent Request**

Áp dụng vào yêu cầu đề bài: việc tạo consent dựa trên thay đổi dữ liệu trong Data 360 cần dùng Data Cloud-triggered flow với action Create Consent, còn việc xử lý một request được kích hoạt bởi sự kiện của khách hàng cần dùng event-triggered flow với action Consent Request.

---

### **Question 13**
**Câu hỏi:**
A company uses Email, SMS, and WhatsApp.
A customer has the following consent statuses:
*   Promotional Email: OPT_IN
*   SMS Sender Code A: OPT_OUT
*   SMS Sender Code B: OPT_IN
*   WhatsApp: OPT_IN
Which messages can be sent to this customer?

**Các phương án:**
* **A.** Email only
* **B.** Email, SMS from Sender Code B, and WhatsApp
* **C.** Because the customer has opted out of one SMS Sender Code, all SMS and WhatsApp messages are blocked.
* **D.** Because the customer has opted out of one channel, messages can’t be sent through any channel.

**Đáp án đúng:** **B. Email, SMS from Sender Code B, and WhatsApp**

**Giải thích:**
Marketing Cloud Next keeps consent **siloed by channel**, and SMS adds a further layer of granularity: it's tracked per **Sender Code** rather than as one blanket SMS consent.

Evaluating each consent record on its own:

*   Email is OPT_IN → **eligible**
*   SMS Sender Code A is OPT_OUT → **blocked**
*   SMS Sender Code B is OPT_IN → **eligible**
*   WhatsApp is OPT_IN → **eligible**

Opting out of Sender Code A only affects messages sent through that specific sender code — it has no bearing on Sender Code B, on Email, or on WhatsApp, so those three channels remain sendable.

**Giải thích (Tiếng Việt):**
Marketing Cloud Next quản lý consent **tách biệt theo từng kênh**, và riêng SMS còn có thêm một lớp chi tiết hơn: được theo dõi theo từng **Sender Code** chứ không phải một consent SMS chung.

Xét từng bản ghi consent riêng lẻ:

*   Email là OPT_IN → **đủ điều kiện gửi**
*   SMS Sender Code A là OPT_OUT → **bị chặn**
*   SMS Sender Code B là OPT_IN → **đủ điều kiện gửi**
*   WhatsApp là OPT_IN → **đủ điều kiện gửi**

Việc opt-out khỏi Sender Code A chỉ ảnh hưởng đến tin nhắn gửi qua sender code đó — không ảnh hưởng đến Sender Code B, Email, hay WhatsApp, nên ba kênh này vẫn có thể gửi được.

---

### **Question 14**
**Câu hỏi:**
A customer uses One-Click Unsubscribe in a promotional Newsletter email.
The customer is also subscribed to Product Updates.
Later, the customer explicitly opts in to the Newsletter again.
Which statement correctly describes this behavior?

**Các phương án:**
* **A.** One-Click Unsubscribe permanently opts the customer out of all Communication Subscriptions.
* **B.** Only the Newsletter is opted out, Product Updates remains subscribed, and the customer can opt in to the Newsletter again later.
* **C.** Both Newsletter and Product Updates are opted out, and the customer can’t opt in again.
* **D.** One-Click Unsubscribe deletes the Contact Point, so the customer needs a new email address to opt in again.

**Đáp án đúng:** **B. Only the Newsletter is opted out, Product Updates remains subscribed, and the customer can opt in to the Newsletter again later.**

**Giải thích:**
Clicking **One-Click Unsubscribe** only opts the customer out of the **specific Communication Subscription tied to that particular email** — it doesn't touch any other subscription the customer holds. So unsubscribing from a Newsletter email leaves the separate Product Updates subscription untouched.

It's also worth noting that this opt-out isn't a permanent block: if the customer comes back later and explicitly opts in again, they become eligible for the Newsletter once more.

The Preference Center's **Unsubscribe All** works on the same underlying logic — it removes the customer from whatever subscriptions they currently hold, but doesn't stop them from opting back in down the line.

**Giải thích (Tiếng Việt):**
Việc nhấn **One-Click Unsubscribe** chỉ khiến khách hàng opt-out khỏi **Communication Subscription cụ thể gắn với email đó** — không ảnh hưởng đến các subscription khác mà khách hàng đang có. Vì vậy, unsubscribe từ một email Newsletter không ảnh hưởng đến subscription Product Updates riêng biệt.

Cũng cần lưu ý rằng việc opt-out này không phải là chặn vĩnh viễn: nếu sau đó khách hàng chủ động opt-in lại, họ sẽ lại đủ điều kiện nhận Newsletter.

Tính năng **Unsubscribe All** trong Preference Center cũng vận hành theo cùng logic đó — nó loại khách hàng khỏi các subscription hiện tại, nhưng không ngăn họ opt-in lại về sau.

---

### **Question 15**
**Câu hỏi:**
A company wants to implement a more reliable method of obtaining Email consent to reduce incorrect email addresses and fraudulent registrations by third parties.
A marketer proposes confirming OPT_IN immediately when the registration form is submitted.
Which approach best follows Salesforce recommendations?

**Các phương án:**
* **A.** Automatically set the customer to OPT_IN when the form is submitted without sending a confirmation email.
* **B.** Send a transactional email after the form is submitted and confirm the OPT_IN when the customer clicks the link in the email.
* **C.** Preselect the consent checkbox on the registration form.
* **D.** Use SMS instead of Email for confirmation so that explicit consent isn’t required.

**Đáp án đúng:** **B. Send a transactional email after the form is submitted and confirm the OPT_IN when the customer clicks the link in the email.**

**Giải thích:**
Salesforce's recommended way to get more trustworthy consent is a **Double Opt-In** flow rather than confirming OPT_IN the instant a form is submitted.

The sequence looks like this: the customer submits the **registration form**, receives a **transactional confirmation email**, clicks the confirmation link inside it, and only then is OPT_IN actually confirmed.

This extra step filters out two common problems: typos in the email address, and someone maliciously signing up an address that isn't theirs.

The confirmation itself has to go out as a **transactional email** — that classification lets it be delivered even though the customer's promotional subscription hasn't been confirmed yet.

**Giải thích (Tiếng Việt):**
Cách được Salesforce khuyến nghị để có được consent đáng tin cậy hơn là quy trình **Double Opt-In**, thay vì xác nhận OPT_IN ngay khi form được submit.

Trình tự diễn ra như sau: khách hàng submit **registration form**, nhận được một **transactional confirmation email**, click vào liên kết xác nhận trong email đó, và chỉ khi đó OPT_IN mới thực sự được xác nhận.

Bước bổ sung này giúp loại bỏ hai vấn đề thường gặp: nhập sai địa chỉ email, và việc ai đó cố tình đăng ký một địa chỉ không phải của họ.

Email xác nhận này bắt buộc phải được gửi dưới dạng **transactional email** — việc phân loại này cho phép nó được gửi đi ngay cả khi subscription quảng cáo của khách hàng chưa được xác nhận.

---

### **Question 16**
**Câu hỏi:**
A company uses web tracking on Marketing Landing Pages and multiple external websites.
The marketer updated the consent banner for Marketing Landing Pages in Content Builder, but the previously published pages still display the old banner.
The company also wants to use different consent banner designs for External Website A and External Website B.
Which explanation should the consultant provide?

**Các phương án:**
* **A.** Changes to the consent banner on Marketing Landing Pages are reflected immediately, and all external websites must use the same banner.
* **B.** After changing the consent banner for Marketing Landing Pages, the site must be republished in Experience Cloud, and different consent banners can be used for different external websites.
* **C.** Consent banners can’t be changed for Marketing Landing Pages and can only be changed for external websites.
* **D.** If different consent banners are used for external websites, anonymous IDs can’t be used for web tracking.

**Đáp án đúng:** **B. After changing the consent banner for Marketing Landing Pages, the site must be republished in Experience Cloud, and different consent banners can be used for different external websites.**

**Giải thích:**
Editing the consent banner in Content Builder is only half the job — that change stays invisible to visitors until the **Marketing Landing Pages site is republished in Experience Cloud**. That republish step explains why previously published pages kept showing the old banner.

There's also an architectural difference to note: Marketing Landing Pages all share **one common consent banner**, whereas each **external website can be configured with its own distinct consent banner**, so the second requirement (different banners for Website A vs. B) is achievable as-is.

Underlying all of this, web tracking events — page views, form submissions, link clicks, button clicks — are recorded against an **anonymous ID** rather than any personally identifying information like a name or email. Later linking that anonymous activity to a known record, such as a Lead or Contact, is what's called **Identity Stitching**.

**Giải thích (Tiếng Việt):**
Việc chỉnh sửa consent banner trong Content Builder mới chỉ là một nửa công việc — thay đổi đó vẫn vô hình với người truy cập cho đến khi **site Marketing Landing Pages được republish trong Experience Cloud**. Đây chính là lý do các trang đã publish trước đó vẫn hiển thị banner cũ.

Cũng cần lưu ý một khác biệt về kiến trúc: tất cả Marketing Landing Pages dùng chung **một consent banner**, trong khi mỗi **external website có thể được cấu hình với consent banner riêng của nó**, nên yêu cầu thứ hai (banner khác nhau cho Website A và B) hoàn toàn khả thi.

Về bản chất, các sự kiện web tracking — page views, form submissions, link clicks, button clicks — được ghi nhận dựa trên một **anonymous ID**, chứ không phải thông tin định danh cá nhân như tên hay email. Việc sau đó liên kết hoạt động ẩn danh này với một bản ghi đã biết, như Lead hoặc Contact, được gọi là **Identity Stitching**.

---

## Data Modeling, Identity Resolution, and Segmentation


### **Question 17**
**Câu hỏi:**
A company wants to use a “Loyalty Tier” stored on a CRM Contact to personalize emails in Marketing Cloud Next.
The data has been successfully ingested through a Data Stream, and the administrator confirms that the field exists in the DLO. However, the Loyalty Tier isn’t available when creating the email.
What should the consultant check next?

**Các phương án:**
* **A.** Reimport the DLO records using a CSV file.
* **B.** Verify that the field is mapped to a DMO and that the required relationships and Data Graph are configured.
* **C.** Add Loyalty Tier as a matching criterion in the Identity Resolution ruleset.
* **D.** Convert Loyalty Tier into a Calculated Insight.

**Đáp án đúng:** **B. Verify that the field is mapped to a DMO and that the required relationships and Data Graph are configured.**

**Giải thích:**
Data landing successfully in a **DLO** inside Data 360 doesn't automatically mean Marketing Cloud Next can use it — a DLO sitting there is only one link in a longer chain.

The full path data has to travel looks like this:

**Data Source → Data Stream → DLO → DMO → Relationship → Data Graph → Marketing Cloud Next**

So when a field exists in the DLO but isn't showing up for personalization, the next things to check are whether that field is actually **mapped to a DMO**, whether the necessary **relationships** connecting that DMO are in place, and whether the data has been surfaced through a **Data Graph** — any missing link in that chain would explain why the field isn't available yet.

**Giải thích (Tiếng Việt):**
Việc dữ liệu đã vào thành công một **DLO** trong Data 360 không có nghĩa là Marketing Cloud Next có thể sử dụng được ngay — DLO chỉ là một mắt xích trong một chuỗi dài hơn.

Đường đi đầy đủ của dữ liệu như sau:

**Data Source → Data Stream → DLO → DMO → Relationship → Data Graph → Marketing Cloud Next**

Vì vậy khi một field đã tồn tại trong DLO nhưng chưa xuất hiện để cá nhân hóa, bước tiếp theo cần kiểm tra là field đó đã được **map vào DMO** hay chưa, các **relationship** cần thiết kết nối DMO đó đã được thiết lập hay chưa, và dữ liệu đã được đưa ra thông qua một **Data Graph** hay chưa — bất kỳ mắt xích nào bị thiếu trong chuỗi này đều có thể lý giải vì sao field chưa khả dụng.

---

### **Question 18**
**Câu hỏi:**
A company uses Identity Resolution to unify customer data from its CRM and loyalty system.
For the same person, the CRM contains an address of “Tokyo,” while the loyalty system contains an address of “Osaka.”
The company wants the CRM address to always be used in the Unified Profile, regardless of which record was updated most recently.
Which reconciliation rule is most appropriate?

**Các phương án:**
* **A.** Most Recent
* **B.** Most Frequent
* **C.** Source Priority
* **D.** Normalized Email

**Đáp án đúng:** **C. Source Priority**

**Giải thích:**
It helps to separate two distinct jobs Identity Resolution performs. A **match rule** decides which separate records actually belong to the same person. A **reconciliation rule** kicks in afterward, once records are already unified, to pick which of several conflicting field values should be treated as the "winning" one.

Here the requirement isn't about timing (whichever value was updated last) — it's about **always trusting the CRM record specifically**, regardless of update recency. That's exactly what **Source Priority** does: it locks in a preferred source rather than reacting to which record changed most recently.

For contrast, the other reconciliation options work differently: **Most Recent** picks whatever value was updated last, and **Most Frequent** picks whichever value shows up most often across sources — neither guarantees the CRM value wins.

**Giải thích (Tiếng Việt):**
Nên tách rõ hai vai trò khác nhau mà Identity Resolution đảm nhiệm. Một **match rule** quyết định những bản ghi riêng lẻ nào thực sự thuộc về cùng một người. Một **reconciliation rule** thì hoạt động sau đó, khi các bản ghi đã được hợp nhất, để chọn ra giá trị nào trong số nhiều giá trị xung đột sẽ được coi là giá trị "chiến thắng".

Ở đây yêu cầu không liên quan đến thời điểm cập nhật (giá trị nào được cập nhật gần nhất) — mà là **luôn tin tưởng bản ghi từ CRM**, bất kể bản ghi nào được cập nhật gần đây hơn. Đó chính xác là điều **Source Priority** làm: nó cố định một nguồn được ưu tiên thay vì phản ứng theo bản ghi nào vừa thay đổi.

Để so sánh, các phương thức reconciliation khác hoạt động khác đi: **Most Recent** chọn giá trị được cập nhật gần nhất, còn **Most Frequent** chọn giá trị xuất hiện nhiều nhất giữa các nguồn — không phương thức nào trong hai phương thức này đảm bảo giá trị từ CRM sẽ thắng.

---

### **Question 19**
**Câu hỏi:**
A company wants Identity Resolution to unify two customer records only when both the email address and phone number match.
How should the match rule be configured?

**Các phương án:**
* **A.** Add email address and phone number as separate rules within the same ruleset.
* **B.** Add both email address and phone number as criteria within a single rule.
* **C.** Configure email address as a match rule and phone number as a reconciliation rule.
* **D.** Create two rulesets, one for email address and another for phone number.

**Đáp án đúng:** **B. Add both email address and phone number as criteria within a single rule.**

**Giải thích:**
Where you place a matching criterion in Identity Resolution changes its meaning, because the two levels use opposite logic. Multiple criteria placed **inside the same rule are combined with AND** — every one of them has to match. Multiple **rules within a ruleset**, on the other hand, are combined with **OR** — any single rule matching is enough to unify the records.

Since the requirement here is to unify records only when **both email and phone match simultaneously**, that AND relationship means email and phone need to sit together **as two criteria inside one rule**. Splitting them into separate rules would instead make the match broader (either one matching would trigger unification), which isn't what's wanted.

A quick way to remember it: **stacking criteria within one rule tightens matching (AND)**, while **stacking separate rules loosens matching (OR)**.

**Giải thích (Tiếng Việt):**
Vị trí đặt một tiêu chí matching trong Identity Resolution làm thay đổi ý nghĩa của nó, vì hai cấp độ này dùng logic ngược nhau. Nhiều tiêu chí đặt **bên trong cùng một rule được kết hợp bằng AND** — tất cả đều phải khớp. Ngược lại, nhiều **rule trong một ruleset** được kết hợp bằng **OR** — chỉ cần một rule khớp là đủ để hợp nhất bản ghi.

Vì yêu cầu ở đây là chỉ hợp nhất bản ghi khi **cả email và số điện thoại cùng khớp**, quan hệ AND đó có nghĩa là email và phone cần được đặt cùng nhau **như hai tiêu chí trong một rule duy nhất**. Nếu tách chúng thành hai rule riêng, việc matching sẽ trở nên rộng hơn (chỉ cần một trong hai khớp là đủ để kích hoạt), không đúng với yêu cầu đề ra.

Cách dễ nhớ: **gộp nhiều tiêu chí trong một rule sẽ làm matching chặt hơn (AND)**, còn **tách thành nhiều rule riêng sẽ làm matching lỏng hơn (OR)**.

---

### **Question 20**
**Câu hỏi:**
A company wants to use a membership number to unify customers between its CRM and an external loyalty system through Identity Resolution.
Both systems contain the same Identification Number, “123456,” but the values for Party Identification Type and Identification Name are different.
What happens in this scenario?

**Các phương án:**
* **A.** The records are unified because the Identification Number matches.
* **B.** The records are unified as long as Party Identification Type matches.
* **C.** The records aren’t unified because Type, Name, and Number don’t all match.
* **D.** Identification Name is automatically reconciled using a reconciliation rule.

**Đáp án đúng:** **C. The records aren’t unified because Type, Name, and Number don’t all match.**

**Giải thích:**
When the identifier used for matching isn't an email address or phone number — a loyalty membership number in this case — Identity Resolution relies on the **Party Identification DMO** to represent it.

Matching through that DMO isn't based on the number alone, though. It requires **three fields to agree simultaneously**: **Party Identification Type**, **Identification Name**, and **Identification Number**.

Since the scenario states that Type and Name differ between the CRM and the loyalty system even though the Identification Number matches, the match fails — all three fields have to line up together, and having only the number match isn't enough.

**Giải thích (Tiếng Việt):**
Khi định danh dùng để matching không phải là địa chỉ email hay số điện thoại — ở đây là số thành viên loyalty — Identity Resolution sẽ dựa vào **Party Identification DMO** để biểu diễn định danh đó.

Tuy nhiên, việc matching qua DMO này không chỉ dựa vào riêng con số. Nó yêu cầu **ba field phải khớp đồng thời**: **Party Identification Type**, **Identification Name**, và **Identification Number**.

Vì tình huống mô tả rằng Type và Name khác nhau giữa CRM và hệ thống loyalty dù Identification Number trùng nhau, việc matching sẽ thất bại — cả ba field đều phải khớp cùng lúc, chỉ khớp mỗi con số là chưa đủ.

---

### **Question 21**
**Câu hỏi:**
A company wants to create a segment of customers who have purchased a **yellow product** and have also purchased **shoes**.
The yellow product and the shoes **don’t need to be part of the same purchase record**.
When using related attributes, which configuration is most appropriate?

**Các phương án:**
* **A.** Place “Color = Yellow” and “Product = Shoes” in the same container.
* **B.** Place “Color = Yellow” and “Product = Shoes” in separate containers and connect them with AND logic.
* **C.** Place “Color = Yellow” and “Product = Shoes” in separate containers and connect them with OR logic.
* **D.** A Calculated Insight must be created to define this condition.

**Đáp án đúng:** **B. Place “Color = Yellow” and “Product = Shoes” in separate containers and connect them with AND logic.**

**Giải thích:**
When building a segment on related, repeating data like purchase records, grouping conditions into the **same container versus separate containers** produces genuinely different results.

Putting Color = Yellow and Product = Shoes inside **one container** forces both conditions to be satisfied **by the same underlying purchase record** — meaning the customer must have bought a single item that is both yellow and shoes.

That's stricter than what's asked for here. The requirement only needs the customer to have purchased something yellow (in any order) and to have separately purchased shoes (possibly in a different transaction) — the two purchases don't need to be the same line item.

To express that looser requirement, each condition goes in its **own container**, and the containers are joined with **AND** — this way each condition is evaluated against the purchase history independently, and both must be true somewhere in it, but not on the same record.

**Giải thích (Tiếng Việt):**
Khi xây dựng segment trên dữ liệu liên quan, lặp lại như purchase record, việc nhóm các điều kiện vào **cùng một container hay các container riêng biệt** sẽ cho ra kết quả khác nhau thực sự.

Nếu đặt Color = Yellow và Product = Shoes vào **cùng một container**, cả hai điều kiện sẽ buộc phải được thỏa mãn **bởi cùng một purchase record** — nghĩa là khách hàng phải mua một món hàng vừa màu vàng vừa là giày.

Điều đó chặt hơn yêu cầu ở đây. Yêu cầu chỉ cần khách hàng đã mua một món màu vàng (bất kỳ lúc nào) và đã mua giày một cách riêng biệt (có thể ở một giao dịch khác) — hai lần mua không cần phải là cùng một dòng hàng.

Để diễn đạt yêu cầu lỏng hơn này, mỗi điều kiện cần được đặt vào **container riêng của nó**, và các container được nối bằng **AND** — theo cách này mỗi điều kiện được đánh giá độc lập trên lịch sử mua hàng, và cả hai đều phải đúng ở đâu đó trong lịch sử đó, nhưng không nhất thiết trên cùng một bản ghi.

---

### **Question 22**
**Câu hỏi:**
A company wants to assign customers to three segments in the following priority order:
1.   VIP
2.   Existing Customer
3.   Prospect
Even if a customer meets the criteria for multiple segments, the customer must belong only to the highest-priority group, with no overlap between the segments.
Which feature is most appropriate?

**Các phương án:**
* **A.** Dynamic Segment
* **B.** Waterfall Segment
* **C.** Rapid Publish
* **D.** Calculated Insight

**Đáp án đúng:** **B. Waterfall Segment**

**Giải thích:**
A **Waterfall Segment** lets you rank several segments in a specific order and then assigns each customer to the highest-ranked segment they qualify for, working down the priority list.

Because assignment stops at the first (highest-priority) match, a customer who also qualifies for a lower-ranked segment is never placed there too — this is what guarantees the segments don't overlap.

This feature fits situations where you have several candidate segments, customers can qualify for more than one of them, a clear priority order exists between the segments, and the business wants each customer to land in exactly one final group rather than several.

**Giải thích (Tiếng Việt):**
**Waterfall Segment** cho phép xếp hạng nhiều segment theo một thứ tự cụ thể, sau đó gán mỗi khách hàng vào segment có thứ hạng cao nhất mà họ đủ điều kiện, đi dần xuống theo danh sách ưu tiên.

Vì việc gán dừng lại ở lần khớp đầu tiên (ưu tiên cao nhất), một khách hàng cũng đủ điều kiện cho một segment thứ hạng thấp hơn sẽ không bao giờ bị đặt vào đó nữa — đây chính là điều đảm bảo các segment không bị chồng lấn lên nhau.

Tính năng này phù hợp với những tình huống có nhiều segment ứng viên, khách hàng có thể đủ điều kiện cho nhiều hơn một segment trong số đó, có một thứ tự ưu tiên rõ ràng giữa các segment, và doanh nghiệp muốn mỗi khách hàng chỉ thuộc về đúng một nhóm cuối cùng thay vì nhiều nhóm.

---

### **Question 23**
**Câu hỏi:**
A company is running a limited-time campaign based on customer behavior from the last several days.
The standard segment refresh frequency of every 12 or 24 hours is too slow, so the company wants to refresh the audience more frequently.
The consultant also explains that this approach can have an impact on usage and cost.
Which publishing method is most appropriate?

**Các phương án:**
* **A.** Don’t Refresh
* **B.** Standard Publish
* **C.** Rapid Publish
* **D.** Always convert the segment to a Dynamic Segment

**Đáp án đúng:** **C. Rapid Publish**

**Giải thích:**
When a campaign or automation is time-sensitive and needs a faster refresh cadence than Standard Publish offers, **Rapid Publish** is the feature designed for that.

Standard Publish tops out at refreshing every **12 or 24 hours**. Rapid Publish, by contrast, works off a rolling **7-day** window of data and can refresh as often as every **1 or 4 hours** — a meaningful jump in freshness.

That extra frequency isn't free, though: because segments are being recomputed much more often, Rapid Publish carries a real **usage and cost impact** that should be weighed before adopting it broadly.

**Giải thích (Tiếng Việt):**
Khi một campaign hoặc automation nhạy cảm về thời gian và cần tần suất refresh nhanh hơn mức Standard Publish cung cấp, **Rapid Publish** chính là tính năng được thiết kế cho việc đó.

Standard Publish chỉ có thể refresh tối đa mỗi **12 hoặc 24 giờ**. Trong khi đó, Rapid Publish hoạt động dựa trên cửa sổ dữ liệu **7 ngày gần nhất** và có thể refresh thường xuyên tới mỗi **1 hoặc 4 giờ** — một bước nhảy đáng kể về độ mới của dữ liệu.

Tuy nhiên tần suất cao hơn đó không "miễn phí": vì segment được tính toán lại thường xuyên hơn nhiều, Rapid Publish có **tác động thực sự đến usage và chi phí**, cần được cân nhắc trước khi áp dụng rộng rãi.

---

### **Question 24**
**Câu hỏi:**
A company receives a CSV file containing new prospects collected at a trade show.
The marketer wants to email this list on the same day and doesn’t want to wait for the standard Data 360 ingestion, Identity Resolution, and related processing to complete.
Which approach is most appropriate?

**Các phương án:**
* **A.** Import the CSV into a Marketing Object and create a standard segment.
* **B.** Import the leads from the CSV into an Actionable List and use it as the target audience.
* **C.** Upload the CSV directly to a DLO and create a real-time segment.
* **D.** Import the CSV into a Calculated Insight and use it from a broadcast flow.

**Đáp án đúng:** **B. Import the leads from the CSV into an Actionable List and use it as the target audience.**

**Giải thích:**
An **Actionable List** treats a known set of people as a static, ready-to-use list that can be put to work in marketing activities right away.

The capability that matters most here is that it can pull leads straight from a **CSV upload and be sent to immediately**, bypassing the usual wait for the Data 360 ingestion / Identity Resolution pipeline to finish processing that data.

That makes it a natural fit for one-off, time-boxed situations — a trade show list arriving as a spreadsheet that needs an email out the same day is exactly this pattern.

One caveat worth flagging: because Actionable Lists skip the standard Data 360 flow, they interact with **Data Graphs differently than a normal Data 360-based audience** does, which is worth confirming before relying on personalization built on Data Graph data.

**Giải thích (Tiếng Việt):**
Một **Actionable List** xem một nhóm người đã biết như một danh sách tĩnh, sẵn sàng sử dụng ngay cho các hoạt động marketing.

Khả năng quan trọng nhất ở đây là nó có thể lấy lead trực tiếp từ **file CSV được upload lên và gửi email ngay lập tức**, bỏ qua việc phải chờ pipeline ingestion / Identity Resolution thông thường của Data 360 xử lý xong dữ liệu đó.

Điều này khiến nó phù hợp với các tình huống mang tính thời điểm, một lần — như một danh sách thu thập tại hội chợ dưới dạng file bảng tính cần gửi email ngay trong ngày chính là ví dụ điển hình.

Một điểm cần lưu ý: vì Actionable List bỏ qua luồng xử lý chuẩn của Data 360, nó tương tác với **Data Graph khác với một audience thông thường dựa trên Data 360**, điều này cần được xác nhận trước khi dựa vào cá nhân hóa xây dựng trên dữ liệu Data Graph.

---

### **Question 25**
**Câu hỏi:**
A company uses Identity Resolution to unify CRM Contacts and Leads.
After the implementation goes live, a custom Contact field called “Customer Rank” is updated. The field has been ingested into the DLO, but it isn’t mapped to a DMO.
The administrator assumes that the next Identity Resolution run will detect this change and reprocess the affected record.
Which explanation is correct?

**Các phương án:**
* **A.** If a DLO field changes, the record is reprocessed regardless of whether the field is mapped to a DMO.
* **B.** All Contact field changes are recorded in SystemModStamp, so the record is always reprocessed.
* **C.** A change only to a field that isn’t mapped to a DMO isn’t detected as a change for Identity Resolution processing.
* **D.** Identity Resolution always performs a full refresh, so the field mapping status doesn’t matter.

**Đáp án đúng:** **C. A change only to a field that isn’t mapped to a DMO isn’t detected as a change for Identity Resolution processing.**

**Giải thích:**
Identity Resolution doesn't re-evaluate every source profile on every single run — its normal mode is **incremental processing**, which looks only at records it can detect have actually changed.

The subtlety here is in how "changed" gets detected: Identity Resolution's change detection on a DLO only looks at **fields that are mapped to a DMO**. A field that exists in the DLO but was never mapped simply isn't on Identity Resolution's radar for change detection.

So updating "Customer Rank" — a DLO field with no DMO mapping — doesn't register as a change at all from Identity Resolution's perspective, and won't by itself cause that record to be reprocessed.

The exam-relevant distinction to keep straight: a field being **present in the DLO**, a field being **mapped to a DMO**, and a field being **watched for Identity Resolution change detection** are three separate conditions, and satisfying the first doesn't imply the other two.

**Giải thích (Tiếng Việt):**
Identity Resolution không đánh giá lại mọi source profile ở mỗi lần chạy — chế độ hoạt động thông thường của nó là **incremental processing**, chỉ xem xét những bản ghi mà nó phát hiện được là thực sự đã thay đổi.

Điểm tinh tế nằm ở cách phát hiện "thay đổi": việc phát hiện thay đổi trên DLO của Identity Resolution chỉ xem xét **các field đã được map vào DMO**. Một field tồn tại trong DLO nhưng chưa từng được map thì đơn giản là nằm ngoài phạm vi theo dõi thay đổi của Identity Resolution.

Vì vậy, việc cập nhật "Customer Rank" — một field trong DLO chưa được map vào DMO — hoàn toàn không được ghi nhận là một thay đổi theo góc nhìn của Identity Resolution, và bản thân nó sẽ không khiến bản ghi đó được xử lý lại.

Điểm cần phân biệt rõ cho kỳ thi: một field **tồn tại trong DLO**, một field **được map vào DMO**, và một field **được theo dõi để phát hiện thay đổi cho Identity Resolution** là ba điều kiện tách biệt nhau, thỏa điều kiện đầu tiên không đồng nghĩa với việc thỏa hai điều kiện còn lại.

---

### **Question 26**
**Câu hỏi:**
A company is repeatedly adjusting its Identity Resolution rules and DMO mappings before going live.
As a result, the company discovers that Identity Resolution is consuming significantly more credits than expected every day.
The implementation is still in its initial build phase, and users aren’t yet using Unified Profiles for business operations.
What should the consultant do first?

**Các phương án:**
* **A.** Delete all Unified Individuals.
* **B.** Stop automatic Identity Resolution runs, and then investigate what is causing the reprocessing.
* **C.** Enable Rapid Publish for segments to distribute the processing load.
* **D.** Delete all Identity Resolution match rules.

**Đáp án đúng:** **B. Stop automatic Identity Resolution runs, and then investigate what is causing the reprocessing.**

**Giải thích:**
When credit usage is climbing faster than expected during a build phase, the immediate priority is simply to **stop the bleeding** before digging into the cause — so pausing automatic Identity Resolution runs comes first.

With runs paused, the team can investigate what's actually driving the excessive reprocessing — candidates include DMOs being added or removed, field mapping changes, match rule adjustments, or shifts in the source data itself.

It's worth knowing that certain DMO or mapping changes can force the **next Identity Resolution run to reprocess everything from scratch**, which is often exactly why credit consumption spikes during active configuration work.

The broader lesson: repeated configuration tweaks during implementation should be paired with active monitoring of their credit impact, rather than discovered after the fact.

**Giải thích (Tiếng Việt):**
Khi mức tiêu thụ credit tăng nhanh hơn dự kiến trong giai đoạn build, ưu tiên trước mắt đơn giản là **ngăn việc tiêu tốn thêm** trước khi đi tìm nguyên nhân — vì vậy việc tạm dừng các lần chạy Identity Resolution tự động cần thực hiện trước tiên.

Sau khi đã tạm dừng, đội ngũ có thể điều tra xem điều gì thực sự đang gây ra việc xử lý lại quá mức — các khả năng bao gồm việc thêm hoặc bớt DMO, thay đổi field mapping, điều chỉnh match rule, hoặc thay đổi ở dữ liệu nguồn.

Cũng cần biết rằng một số thay đổi về DMO hoặc mapping có thể khiến **lần chạy Identity Resolution tiếp theo phải xử lý lại toàn bộ từ đầu**, đây thường chính là lý do khiến mức tiêu thụ credit tăng vọt trong giai đoạn đang chỉnh sửa cấu hình liên tục.

Bài học rộng hơn: các thay đổi cấu hình lặp đi lặp lại trong quá trình triển khai nên đi kèm với việc theo dõi chủ động tác động của chúng đến mức tiêu thụ credit, thay vì chỉ phát hiện sau khi sự việc đã xảy ra.

---

### **Question 27**
**Câu hỏi:**
A company wants to evaluate customers immediately after they perform a specific action on its website and then start an Event-Triggered Flow.
A standard segment doesn’t meet the requirement because the company would need to wait for its scheduled publish cycle.
Which configuration is most appropriate?

**Các phương án:**
* **A.** Dynamic Segment + Broadcast Flow
* **B.** Standard Segment + Segment-Triggered Flow
* **C.** Real-Time Data Graph + Real-Time Segment + Event-Triggered Flow
* **D.** Waterfall Segment + On-Demand Flow

**Đáp án đúng:** **C. Real-Time Data Graph + Real-Time Segment + Event-Triggered Flow**

**Giải thích:**
When the requirement is to evaluate a customer's behavior the instant it happens and immediately kick off an Event-Triggered Flow from that evaluation, the feature built for that is a **Real-Time Segment**.

A Real-Time Segment is defined on top of a **Real-Time Data Graph**, and that combination is what's capable of feeding an **Event-Triggered Flow**. So the chain runs:

**Real-Time Data Graph → Real-Time Segment → Event-Triggered Flow**

It's worth distinguishing this from a **Dynamic Segment**, which is a different mechanism altogether and is only compatible with **Broadcast Flows** — it can't drive an Event-Triggered Flow the way a Real-Time Segment can, and it wouldn't satisfy the "evaluate immediately after the website action" requirement here.

**Giải thích (Tiếng Việt):**
Khi yêu cầu là đánh giá hành vi của khách hàng ngay tại thời điểm hành vi đó xảy ra và lập tức kích hoạt một Event-Triggered Flow từ đánh giá đó, tính năng được thiết kế cho việc này là **Real-Time Segment**.

Một Real-Time Segment được định nghĩa dựa trên một **Real-Time Data Graph**, và sự kết hợp đó mới có khả năng cung cấp dữ liệu cho một **Event-Triggered Flow**. Vì vậy chuỗi liên kết sẽ là:

**Real-Time Data Graph → Real-Time Segment → Event-Triggered Flow**

Cần phân biệt điều này với **Dynamic Segment**, một cơ chế hoàn toàn khác và chỉ tương thích với **Broadcast Flow** — nó không thể kích hoạt một Event-Triggered Flow theo cách Real-Time Segment làm được, và sẽ không đáp ứng được yêu cầu "đánh giá ngay sau hành động trên website" trong tình huống này.

---

### **Question 28**
**Câu hỏi:**
A company wants to personalize Marketing Cloud Next emails using only the customer’s name.
It doesn’t need related data such as order history or loyalty information and only wants to use basic customer attributes available on the Unified Individual.
Which configuration should the consultant recommend?

**Các phương án:**
* **A.** Always create a custom Data Graph, even when only the customer’s name is required.
* **B.** Use the Unified Individual Data Provider.
* **C.** Create a Calculated Insight to aggregate the customer’s name.
* **D.** Copy the customer’s name to a Marketing Object and retrieve it using AMPscript.

**Đáp án đúng:** **B. Use the Unified Individual Data Provider.**

**Giải thích:**
Data Graphs earn their keep when personalization needs to reach across **related** Data 360 records — things like an individual's order history or loyalty details.

But when the need is limited to **basic attributes that already sit directly on the Unified Individual**, like a name, building a Data Graph is more than the scenario calls for. The simpler **Unified Individual Data Provider** already exposes those attributes without any relationship traversal.

The exam trap to avoid is assuming that any use of Data 360 data in an email automatically means a Data Graph is mandatory. The real question to ask is whether the personalization requires walking through **related records**, or whether it's satisfied by attributes already on the Unified Individual itself.

**Giải thích (Tiếng Việt):**
Data Graph phát huy giá trị khi việc cá nhân hóa cần truy cập vào các bản ghi Data 360 **liên quan** — như lịch sử đơn hàng hay thông tin loyalty của một cá nhân.

Nhưng khi nhu cầu chỉ giới hạn ở những **thuộc tính cơ bản đã sẵn có trực tiếp trên Unified Individual**, như tên khách hàng, việc xây dựng một Data Graph là thừa so với yêu cầu của tình huống. **Unified Individual Data Provider** đơn giản hơn đã cung cấp sẵn những thuộc tính đó mà không cần đi qua bất kỳ relationship nào.

Bẫy cần tránh trong đề thi là mặc định rằng bất kỳ việc sử dụng dữ liệu Data 360 nào trong email cũng đồng nghĩa với việc bắt buộc phải có Data Graph. Câu hỏi thực sự cần đặt ra là liệu việc cá nhân hóa có cần đi qua các **bản ghi liên quan** hay không, hay chỉ cần các thuộc tính đã có sẵn trên chính Unified Individual.

---

### **Question 29**
**Câu hỏi:**
A marketer creates a segment targeting Prospects.
Later, some of those Prospects are converted to Leads. The marketer assumes that because converted Prospects no longer appear in the Prospect list view, they also won’t be included in the segment.
What is the correct approach?

**Các phương án:**
* **A.** No action is required because converted Prospects are automatically excluded from segments when they disappear from the list view.
* **B.** Add a condition such as Prospect Status != Converted to explicitly exclude converted Prospects.
* **C.** No action is required because the Prospect record is deleted when it is converted to a Lead.
* **D.** Disable Identity Resolution to exclude converted Prospects from the segment.

**Đáp án đúng:** **B. Add a condition such as Prospect Status != Converted to explicitly exclude converted Prospects.**

**Giải thích:**
It's true that a converted Prospect drops out of the standard **Prospect list view** — but that UI behavior is separate from what a segment definition actually filters on, and it doesn't mean converted Prospects are automatically kept out of segments built against the Prospect object.

To keep converted Prospects out of a Prospect-targeted segment, that exclusion has to be **spelled out explicitly**, for example with a condition like **Prospect Status != Converted**. Without it, converted records can still be pulled in.

Separately, conversion doesn't sever the link between the Prospect and the resulting Lead — that relationship persists, and since both share the same unified identity, engagement history keeps flowing through correctly once Identity Resolution and any Calculated Insights refresh.

**Giải thích (Tiếng Việt):**
Đúng là một Prospect đã convert sẽ biến mất khỏi **Prospect list view** tiêu chuẩn — nhưng hành vi giao diện đó tách biệt với những gì một định nghĩa segment thực sự lọc theo, và không có nghĩa là các Prospect đã convert tự động bị loại khỏi các segment xây dựng trên object Prospect.

Để loại các Prospect đã convert khỏi một segment nhắm đến Prospect, việc loại trừ đó phải được **nêu rõ ràng**, ví dụ bằng điều kiện như **Prospect Status != Converted**. Nếu không có điều kiện này, các bản ghi đã convert vẫn có thể bị đưa vào.

Riêng biệt với điều đó, việc convert không cắt đứt mối liên hệ giữa Prospect và Lead tương ứng — mối quan hệ này vẫn được giữ lại, và vì cả hai chia sẻ cùng một unified identity, lịch sử tương tác vẫn tiếp tục được ghi nhận đúng sau khi Identity Resolution và các Calculated Insight (nếu có) được cập nhật lại.

---

### **Question 30**
**Câu hỏi:**
A company uses an Actionable List to send emails to trade show attendees.
The email contains a personalization field for “Loyalty Rank” retrieved from a standard Data Graph, with a default value of “Standard.”
For one recipient, the Data Graph contains the value “Gold.”
The same flow also uses Loyalty Rank as a condition in a Decision element.
What happens?

**Các phương án:**
* **A.** The email displays “Gold,” and the Decision element can also use “Gold.”
* **B.** The email displays “Standard,” while the Decision element can use “Gold” from the Data Graph for condition evaluation.
* **C.** The email displays “Gold,” but the Decision element can’t use the Data Graph.
* **D.** Actionable Lists can’t access Data Graphs at all, so both the email and Decision element result in an error.

**Đáp án đúng:** **B. The email displays “Standard,” while the Decision element can use “Gold” from the Data Graph for condition evaluation.**

**Giải thích:**
Actionable Lists introduce an asymmetry in how Data Graph data can be consumed, and this question is testing exactly that.

On the content side, an email's **personalization fields simply can't pull values out of a Data Graph** when the recipient comes from an Actionable List. So instead of showing "Gold," the email falls back to its configured default, **"Standard."**

On the flow side, though, a **Decision element evaluating conditions absolutely can read Data Graph values** — that access isn't blocked the way content personalization is. So the same flow's Decision element sees "Gold" and can branch on it correctly.

The takeaway split is: **content personalization fields → Data Graph blocked**, while **flow Decision elements → Data Graph accessible**. If personalized content is still needed in this setup, the workaround is to have the flow read the Data Graph value and pass it into the content through a **Content Variable**.

**Giải thích (Tiếng Việt):**
Actionable List tạo ra một sự bất đối xứng trong cách dữ liệu Data Graph có thể được sử dụng, và câu hỏi này đang kiểm tra chính xác điều đó.

Ở phía nội dung, các **personalization field trong email đơn giản là không thể lấy giá trị từ Data Graph** khi người nhận đến từ một Actionable List. Vì vậy thay vì hiển thị "Gold", email sẽ hiển thị giá trị mặc định đã cấu hình, **"Standard."**

Ở phía flow thì khác, một **Decision element khi đánh giá điều kiện hoàn toàn có thể đọc được giá trị từ Data Graph** — quyền truy cập này không bị chặn như đối với việc cá nhân hóa nội dung. Vì vậy Decision element trong cùng flow đó vẫn thấy được "Gold" và có thể rẽ nhánh đúng theo giá trị đó.

Điểm cần ghi nhớ là: **personalization field trong nội dung → Data Graph bị chặn**, còn **Decision element trong flow → Data Graph truy cập được**. Nếu vẫn cần nội dung được cá nhân hóa trong cấu hình này, giải pháp là để flow đọc giá trị từ Data Graph rồi truyền vào nội dung thông qua một **Content Variable**.

---

### **Question 31**
**Câu hỏi:**
A company wants to store a product master in Marketing Cloud Next for a use case similar to a Data Extension in Marketing Cloud Engagement.
The requirements are:
*   Import data from a CSV file.
*   Store product codes, product names, prices, and other product information.
*   Reference product information from emails for personalization.
*   The data isn’t intended to unify customer profiles through Data 360 Identity Resolution.
Which feature is most appropriate?

**Các phương án:**
* **A.** Marketing Object
* **B.** Unified Individual
* **C.** Actionable List
* **D.** Waterfall Segment

**Đáp án đúng:** **A. Marketing Object**

**Giải thích:**
A **Marketing Object** is essentially a general-purpose data container for supporting information used in marketing work — conceptually it plays the same role that a **Data Extension in Marketing Cloud Engagement** used to play.

It supports manual **CSV import**, and once loaded, its records can be pulled into emails for personalization through **AMPscript Lookup functions**. This makes it a natural fit for reference data such as a product catalog, store directory, or campaign-specific lookup tables.

An **Actionable List** serves a completely different purpose — it's about managing **who the recipients of a send are**, not about storing reference data to look up.

Since this scenario is about storing product attributes (code, name, price) to be **referenced from within an email**, not about determining who receives that email, Marketing Object is the fitting choice rather than Actionable List.

**Giải thích (Tiếng Việt):**
**Marketing Object** về cơ bản là một kho dữ liệu đa năng chứa thông tin hỗ trợ cho các hoạt động marketing — về mặt khái niệm nó đóng vai trò tương tự như **Data Extension trong Marketing Cloud Engagement** trước đây.

Nó hỗ trợ import CSV thủ công, và sau khi dữ liệu đã được nạp vào, các bản ghi có thể được lấy ra sử dụng trong email để cá nhân hóa thông qua các hàm **AMPscript Lookup**. Điều này khiến nó phù hợp với dữ liệu tham chiếu như danh mục sản phẩm, danh sách cửa hàng, hay các bảng tra cứu riêng cho từng campaign.

**Actionable List** phục vụ một mục đích hoàn toàn khác — nó liên quan đến việc quản lý **ai là người nhận của một lần gửi**, chứ không phải lưu trữ dữ liệu tham chiếu để tra cứu.

Vì tình huống này là về việc lưu trữ thuộc tính sản phẩm (mã, tên, giá) để **được tham chiếu từ bên trong email**, chứ không phải xác định ai sẽ nhận email đó, Marketing Object là lựa chọn phù hợp hơn so với Actionable List.

---

### **Question 32**
**Câu hỏi:**
A company sends a promotional email to loyalty members every Monday.
The audience is managed using a Data 360 segment, but the segment’s normal publish schedule runs every night.
The marketer wants to determine the recipients using the **latest available data immediately before the flow runs on Monday**.
What is the most appropriate approach?

**Các phương án:**
* **A.** Change the flow to an Automation Event-Triggered Flow.
* **B.** Configure the target segment to republish immediately before the flow runs.
* **C.** Change the segment to a Dynamic Segment and use a Broadcast Flow.
* **D.** Open the campaign segment preview before running the flow.

**Đáp án đúng:** **B. Configure the target segment to republish immediately before the flow runs.**

**Giải thích:**
For a scheduled flow whose audience comes from a segment, there's an option to have that **target segment republish right before the flow actually fires**, rather than relying on whatever the segment's normal nightly schedule already produced.

That option is what lets the Monday flow pick up the freshest possible membership at run time, sidestepping the segment's regular publish cadence entirely.

It's worth being clear that opening the campaign's segment preview doesn't do anything similar — that preview only reflects the segment's **most recent publication**, and viewing it triggers no recalculation.

The requirement this scenario is really testing is the combination of **a scheduled flow plus segment membership refreshed right before it runs** — which points specifically to configuring republish-before-run on the segment itself.

**Giải thích (Tiếng Việt):**
Đối với một flow chạy theo lịch mà audience lấy từ một segment, có một tùy chọn cho phép **segment mục tiêu đó republish ngay trước khi flow thực sự chạy**, thay vì dựa vào bất cứ điều gì lịch publish thông thường hàng đêm của segment đã tạo ra.

Chính tùy chọn đó cho phép flow chạy vào thứ Hai lấy được membership mới nhất có thể ngay tại thời điểm chạy, bỏ qua hoàn toàn lịch publish thông thường của segment.

Cần lưu ý rõ rằng việc mở segment preview trong campaign không làm được điều tương tự — preview đó chỉ phản ánh **lần publish gần nhất** của segment, và việc xem preview không kích hoạt bất kỳ tính toán lại nào.

Yêu cầu thực sự mà tình huống này kiểm tra là sự kết hợp giữa **một flow chạy theo lịch cộng với membership của segment được refresh ngay trước khi chạy** — điều này chỉ đến chính xác việc cấu hình republish-trước-khi-chạy trên bản thân segment.

---

### **Question 33**
**Câu hỏi:**
A company wants an external system to call an API, use a specified “region code” to determine the target customers, and send a promotional email.
The audience shouldn’t be fixed in advance. Instead, **Dynamic Segment membership must be evaluated after the flow starts**.
Which flow is most appropriate?

**Các phương án:**
* **A.** Audience Flow
* **B.** On-Demand Flow
* **C.** Broadcast Flow
* **D.** Activation-Triggered Flow

**Đáp án đúng:** **C. Broadcast Flow**

**Giải thích:**
What defines a **Broadcast Flow** is that its audience comes from a **Dynamic Segment**, and critically, that segment's membership isn't locked in beforehand — it gets **evaluated after the flow has already started running**. That's a deliberate design difference from flows that resolve their audience up front.

Broadcast Flows can be kicked off externally, whether from an API call, Apex code, or another Flow, which fits an external system calling in with a region code and expecting the audience to be figured out at that point.

An **Audience Flow**, by contrast, is meant for a fixed, already-known audience — Segment Members or List Members — run either immediately or on a schedule; it doesn't do the "resolve membership after start" behavior this scenario needs.

The pattern worth memorizing: **Dynamic Segment + externally-invoked execution + membership resolved after the flow starts** → **Broadcast Flow**.

**Giải thích (Tiếng Việt):**
Điều làm nên đặc trưng của một **Broadcast Flow** là audience của nó đến từ một **Dynamic Segment**, và quan trọng là membership của segment đó không được chốt sẵn từ trước — nó được **đánh giá sau khi flow đã bắt đầu chạy**. Đây là một khác biệt thiết kế có chủ đích so với các flow xác định audience ngay từ đầu.

Broadcast Flow có thể được kích hoạt từ bên ngoài, dù là qua API call, đoạn code Apex, hay một Flow khác, điều này phù hợp với việc một hệ thống bên ngoài gọi vào kèm theo region code và mong đợi audience sẽ được xác định ngay tại thời điểm đó.

Ngược lại, một **Audience Flow** dành cho một audience cố định, đã biết trước — như Segment Members hoặc List Members — chạy ngay lập tức hoặc theo lịch; nó không có hành vi "xác định membership sau khi bắt đầu" mà tình huống này cần.

Mẫu hình cần ghi nhớ: **Dynamic Segment + được kích hoạt từ bên ngoài + membership được xác định sau khi flow bắt đầu** → **Broadcast Flow**.

---

### **Question 34**
**Câu hỏi:**
Immediately after an order is completed on an ecommerce site, an external system calls Marketing Cloud Next to send an order confirmation email.
The external system must also pass the **Order ID and purchase amount to the flow** when it invokes the flow.
Which flow is most appropriate?

**Các phương án:**
* **A.** On-Demand Flow
* **B.** Audience Flow
* **C.** Activation-Triggered Flow
* **D.** Broadcast Flow

**Đáp án đúng:** **A. On-Demand Flow**

**Giải thích:**
An **On-Demand Flow** is the right fit when something outside the flow — an **API caller or Apex code** — needs to fire it off instantly and hand it data at invocation time, such as an Order ID and purchase amount.

That maps directly onto this scenario: **order completes → external system calls the flow right away → order details ride along as input parameters**.

Yes, a Broadcast Flow can also be triggered via API, so the API angle alone doesn't settle it. What sets Broadcast Flow apart is that its audience specifically comes from a **Dynamic Segment** — there's no such segment-driven audience requirement here, since this is simply about passing order data into a flow that sends a confirmation. That's why On-Demand Flow, not Broadcast Flow, is the correct pick.

**Giải thích (Tiếng Việt):**
Một **On-Demand Flow** là lựa chọn phù hợp khi có thứ gì đó bên ngoài flow — một API caller hoặc đoạn code Apex — cần kích hoạt flow ngay lập tức và truyền dữ liệu vào tại thời điểm gọi, chẳng hạn như Order ID và số tiền mua hàng.

Điều này khớp trực tiếp với tình huống ở đây: **đơn hàng hoàn tất → hệ thống bên ngoài gọi flow ngay lập tức → thông tin đơn hàng được truyền vào như tham số đầu vào**.

Đúng là một Broadcast Flow cũng có thể được kích hoạt qua API, nên riêng yếu tố API không đủ để quyết định. Điều làm Broadcast Flow khác biệt là audience của nó cụ thể đến từ một **Dynamic Segment** — ở đây không có yêu cầu về audience dựa trên segment nào cả, vì đây đơn thuần là việc truyền dữ liệu đơn hàng vào một flow gửi email xác nhận. Đó là lý do On-Demand Flow, chứ không phải Broadcast Flow, là lựa chọn đúng.

---

### **Question 35**
**Câu hỏi:**
A company sends a Welcome email when a customer submits a registration form.
The marketer asks whether they can tell stakeholders that the email will **always be sent within a few seconds of the form submission**.
What should the consultant say?

**Các phương án:**
* **A.** Yes. Automation Event-Triggered Flows always run in real time.
* **B.** No. For both standard and custom events, the flow runs within approximately 15 minutes after the event occurs.
* **C.** No. Events are processed every 24 hours.
* **D.** Yes, but only when Engagement Signals are used.

**Đáp án đúng:** **B. No. For both standard and custom events, the flow runs within approximately 15 minutes after the event occurs.**

**Giải thích:**
Yes, an **Automation Event-Triggered Flow** does react to an event like a form submission — but "event-triggered" is easy to misread as "instantaneous," and that assumption doesn't hold here.

Whether the event is a standard one or a custom one built on Engagement Signals, the actual processing latency is **around 15 minutes from when the event occurs to when the flow runs** — not a real-time, few-seconds response.

So the honest answer to give stakeholders is that the Welcome email won't go out within seconds; it will typically go out within roughly a 15-minute window after the form is submitted.

**Giải thích (Tiếng Việt):**
Đúng là một **Automation Event-Triggered Flow** phản ứng theo một sự kiện như việc submit form — nhưng "event-triggered" rất dễ bị hiểu nhầm là "tức thời", và giả định đó không đúng trong trường hợp này.

Dù sự kiện là loại chuẩn hay là sự kiện tùy chỉnh dựa trên Engagement Signals, độ trễ xử lý thực tế là **khoảng 15 phút tính từ lúc sự kiện xảy ra đến lúc flow chạy** — không phải phản hồi tức thời trong vài giây.

Vì vậy câu trả lời trung thực cần đưa ra cho các bên liên quan là email Welcome sẽ không được gửi trong vài giây; nó thường sẽ được gửi trong khoảng thời gian khoảng 15 phút sau khi form được submit.

---

### **Question 36**
**Câu hỏi:**
A company doesn’t want to send upcoming promotional emails to customers who purchase a product during the promotional period.
If a customer needs to be removed from a specific marketing flow they’re currently participating in, which element is most appropriate?

**Các phương án:**
* **A.** Determine CRM Record for Individual
* **B.** Exit from a Flow
* **C.** Wait Until Event
* **D.** Send to a Flow

**Đáp án đúng:** **B. Exit from a Flow**

**Giải thích:**
The **Exit from a Flow** element is built specifically to pull an individual out of a Marketing Cloud flow they're currently in.

That maps directly to this scenario's sequence: a customer enters the campaign, receives a promotional email, then purchases the product — at which point continuing to send the remaining promotional emails no longer makes sense, so they should be exited from that flow.

**Wait Until Event** does something entirely different — it pauses a participant's progression until a specified event (like an email click or SMS response) happens, but it never removes anyone from the flow; it just holds them in place until the condition is met.

**Giải thích (Tiếng Việt):**
Element **Exit from a Flow** được thiết kế đặc biệt để đưa một cá nhân ra khỏi một flow Marketing Cloud mà họ đang tham gia.

Điều này khớp trực tiếp với trình tự trong tình huống: khách hàng tham gia campaign, nhận một email quảng cáo, rồi mua sản phẩm — tại thời điểm đó việc tiếp tục gửi các email quảng cáo còn lại không còn hợp lý nữa, nên họ cần được exit khỏi flow đó.

**Wait Until Event** làm một việc hoàn toàn khác — nó tạm dừng tiến trình của một người tham gia cho đến khi một sự kiện được chỉ định (như click email hoặc phản hồi SMS) xảy ra, nhưng nó không bao giờ đưa ai ra khỏi flow cả; nó chỉ giữ họ tại chỗ cho đến khi điều kiện được đáp ứng.

---

### **Question 37**
**Câu hỏi:**
A company wants to wait after sending an email until the customer clicks a link, and proceed to the next offer email only if the click occurs.
Which flow element is most appropriate?

**Các phương án:**
* **A.** Path Experiment
* **B.** Einstein Decision
* **C.** Wait Until Event
* **D.** Determine CRM Record for Individual

**Đáp án đúng:** **C. Wait Until Event**

**Giải thích:**
**Wait Until Event** holds the flow's progression until a specific engagement event fires — that can be things like an Email Link Click, an SMS Response, or a Custom Engagement Signal.

The distinction that matters in this scenario is between waiting for a **duration of time** versus waiting for a **specific action the customer takes**. Here, the branching depends entirely on whether the customer clicks the link — a customer-driven event, not a timer.

Because the requirement is event-based rather than time-based, **Wait Until Event** is the element that fits, not a plain wait step.

**Giải thích (Tiếng Việt):**
**Wait Until Event** giữ tiến trình của flow lại cho đến khi một sự kiện tương tác cụ thể xảy ra — có thể là Email Link Click, SMS Response, hoặc Custom Engagement Signal.

Điểm khác biệt quan trọng trong tình huống này là giữa việc chờ theo **khoảng thời gian** và chờ theo **một hành động cụ thể mà khách hàng thực hiện**. Ở đây, việc rẽ nhánh hoàn toàn phụ thuộc vào việc khách hàng có click vào liên kết hay không — một sự kiện do khách hàng tạo ra, chứ không phải một bộ đếm thời gian.

Vì yêu cầu dựa trên sự kiện chứ không phải dựa trên thời gian, **Wait Until Event** là element phù hợp, không phải một bước chờ đơn thuần.

---

### **Question 38**
**Câu hỏi:**
A company is using Path Experiment to compare three paths with different email send times.
**Automated** is selected, and at the end of the test period, none of the paths reaches the required probability of outperforming all the other paths.
What happens next?

**Các phương án:**
* **A.** The path with the highest number of clicks is always selected as the winner.
* **B.** All individuals exit the flow.
* **C.** The configured Fallback Behavior is applied.
* **D.** The test period is automatically extended indefinitely.

**Đáp án đúng:** **C. The configured Fallback Behavior is applied.**

**Giải thích:**
When a Path Experiment is set to **Automated**, it relies on **Bayesian Prediction** to statistically determine which path is winning, and it only declares a winner once that path reaches a **95% or higher probability of beating every other path**.

The question describes exactly the case where that 95% threshold is never reached by any path during the test window. In that situation, the experiment doesn't just pick the path with the most clicks, nor does it let everyone drop out — it falls back on whatever **Fallback Behavior** was configured ahead of time for this exact outcome.

Worth remembering as a chain: **Automated setting → Bayesian Prediction evaluates paths → 95% confidence needed to declare a winner → if that's never reached → Fallback Behavior kicks in**.

**Giải thích (Tiếng Việt):**
Khi một Path Experiment được đặt ở chế độ **Automated**, nó dựa vào **Bayesian Prediction** để xác định về mặt thống kê path nào đang thắng, và chỉ công bố người thắng khi path đó đạt **xác suất từ 95% trở lên vượt trội hơn tất cả các path còn lại**.

Câu hỏi mô tả đúng trường hợp không có path nào đạt được ngưỡng 95% đó trong suốt thời gian test. Trong tình huống đó, experiment không đơn giản chọn path có số click cao nhất, cũng không để tất cả mọi người thoát khỏi flow — nó sẽ áp dụng bất kỳ **Fallback Behavior** nào đã được cấu hình từ trước dành riêng cho kết quả này.

Nên nhớ theo chuỗi: **cấu hình Automated → Bayesian Prediction đánh giá các path → cần đạt độ tin cậy 95% để công bố người thắng → nếu không bao giờ đạt được → Fallback Behavior được áp dụng**.

---

### **Question 39**
**Câu hỏi:**
A marketer wants to use Path Experiment to test only 20% of the audience first, review the results, and then manually select the winning path for the remaining 80%.
The flow is configured to run every week.
Which statement about this requirement is correct?

**Các phương án:**
* **A.** The marketer can use it as configured by selecting Manual and enabling subset testing.
* **B.** Subset testing can be used if the experiment is changed to Automated.
* **C.** Subset testing is limited to flows configured to run only once, so it can’t be used with this configuration.
* **D.** Subset testing can be used with recurring flows as long as the test group is at least 50% of the audience.

**Đáp án đúng:** **C. Subset testing is limited to flows configured to run only once, so it can’t be used with this configuration.**

**Giải thích:**
Selecting **Manual** together with enabling **Test a subset of your audience** is indeed the mechanism that lets you run the test on a portion of the audience first, look at the results, and then pick the winning path by hand for the rest.

But there's a constraint that this scenario runs into: **subset testing only works on flows set to run a single time**, not recurring ones.

Since the flow in question is scheduled to run **weekly**, it fails that precondition regardless of whether Manual is selected — so the marketer's plan as described can't actually be configured that way.

The exam trap here is assuming Manual mode alone unlocks subset testing. The flow's **run frequency** is an equally necessary condition that has to be checked.

**Giải thích (Tiếng Việt):**
Việc chọn **Manual** kết hợp với bật **Test a subset of your audience** đúng là cơ chế cho phép test trên một phần audience trước, xem kết quả, rồi tự tay chọn path thắng cho phần còn lại.

Nhưng có một ràng buộc mà tình huống này vướng phải: **subset testing chỉ hoạt động trên các flow được cấu hình chạy một lần duy nhất**, không áp dụng cho flow chạy lặp lại.

Vì flow trong tình huống này được lên lịch chạy **hàng tuần**, nó không thỏa điều kiện tiên quyết đó dù có chọn Manual hay không — vì vậy kế hoạch của marketer như mô tả không thể cấu hình theo cách đó.

Bẫy trong đề thi ở đây là mặc định rằng chỉ cần chọn chế độ Manual là đã mở khóa được subset testing. **Tần suất chạy** của flow cũng là một điều kiện bắt buộc cần kiểm tra.

---

### **Question 40**
**Câu hỏi:**
After Identity Resolution, a Unified Individual is associated with the following email addresses:
*   CRM: business@example.com
*   Marketing Cloud Engagement: personal@example.com
*   External Data: other@example.com
The company wants to **prioritize the CRM email address and use an address from another source only when a CRM address isn’t available**.
Which field must be included in the Data Graph for the Activation Template’s Source Priority Order to work correctly?

**Các phương án:**
* **A.** Unified Individual ID
* **B.** Data Source
* **C.** Engagement Score
* **D.** Communication Subscription ID

**Đáp án đúng:** **B. Data Source**

**Giải thích:**
For Marketing Cloud Next to enforce a **Source Priority Order** — ranking CRM ahead of other sources, for instance — it first has to know **which source each individual Contact Point originated from**. Without that provenance information, there's nothing to rank against.

That means the **Data Source** field has to be exposed for Contact Point Email inside the Data Graph feeding the Activation Template.

If it isn't included, the priority logic has no basis to distinguish sources, and every contact point effectively gets treated the same as if **Any** source were acceptable — defeating the intended prioritization.

The pattern to remember: enforcing a **Source Priority Order** on a **Contact Point** depends on that Contact Point exposing its **Data Source** field.

**Giải thích (Tiếng Việt):**
Để Marketing Cloud Next có thể áp dụng một **Source Priority Order** — chẳng hạn ưu tiên CRM hơn các nguồn khác — trước tiên nó cần biết **mỗi Contact Point cụ thể đến từ nguồn nào**. Nếu không có thông tin nguồn gốc đó, sẽ không có cơ sở nào để xếp hạng ưu tiên.

Điều đó có nghĩa là field **Data Source** phải được đưa vào cho Contact Point Email bên trong Data Graph cung cấp cho Activation Template.

Nếu field này không được đưa vào, logic ưu tiên sẽ không có cơ sở để phân biệt các nguồn, và mọi contact point sẽ bị xử lý như thể chọn **Any** nguồn cũng được — làm mất đi ý nghĩa của việc ưu tiên đã định.

Mẫu hình cần ghi nhớ: việc áp dụng **Source Priority Order** trên một **Contact Point** phụ thuộc vào việc Contact Point đó có phơi bày field **Data Source** hay không.

---

### **Question 41**
**Câu hỏi:**
A company has configured the Activation Template’s Source Priority Order to use only **CRM Business Email** as the destination.
Therefore, instead of using **Any**, the company configured only the CRM Business Email condition.
Some Unified Individuals have only a personal email address.
What happens to these customers?

**Các phương án:**
* **A.** The personal email address is automatically used as a fallback.
* **B.** The email address associated with the most recently created Unified Individual is selected.
* **C.** They may be excluded from the Activation because no Contact Point meets the configured conditions.
* **D.** A Business Email is automatically generated by the Reconciliation Rule.

**Đáp án đúng:** **C. They may be excluded from the Activation because no Contact Point meets the configured conditions.**

**Giải thích:**
**Source Priority Order** lets you narrow eligible destinations down to specific sources or Contact Point types instead of leaving it open to **Any**. That gives tight control over exactly which contact points are acceptable for sending.

The trade-off is that this control is strict, not permissive: a Unified Individual who has no Contact Point matching the configured condition simply has nothing eligible to send to, and **gets excluded from the Activation altogether** — the system won't silently fall back to a different type of contact point unless that fallback was explicitly configured.

So in this case, individuals who only have a personal email — with no CRM Business Email present — don't get a substitute; they're left out of the audience for this Activation. Restricting to a specific source is a deliberate precision-over-reach trade-off, and it naturally **shrinks the eligible population**.

**Giải thích (Tiếng Việt):**
**Source Priority Order** cho phép thu hẹp các đích hợp lệ xuống thành các nguồn hoặc loại Contact Point cụ thể thay vì để mở cho **Any**. Điều này mang lại khả năng kiểm soát chặt chẽ chính xác những contact point nào được chấp nhận để gửi.

Đánh đổi ở đây là sự kiểm soát này mang tính nghiêm ngặt chứ không linh hoạt: một Unified Individual không có Contact Point nào khớp với điều kiện đã cấu hình thì đơn giản là không có gì hợp lệ để gửi đến, và sẽ **bị loại hoàn toàn khỏi Activation** — hệ thống sẽ không tự động chuyển sang một loại contact point khác trừ khi việc dự phòng đó được cấu hình rõ ràng.

Vì vậy trong trường hợp này, những cá nhân chỉ có email cá nhân — không có CRM Business Email — sẽ không được thay thế; họ bị loại khỏi audience của Activation này. Việc giới hạn vào một nguồn cụ thể là một sự đánh đổi có chủ đích giữa độ chính xác và độ bao phủ, và tự nhiên sẽ **làm giảm số lượng cá nhân đủ điều kiện**.

---

### **Question 42**
**Câu hỏi:**
An image from Workspace A is shared with Workspace B.
Workspace B is also shared with Workspace C.
The marketer expects the image from Workspace A to be available in Workspace C, but it doesn’t appear.
What is the most appropriate action?

**Các phương án:**
* **A.** Republish the image from Workspace B.
* **B.** Share Workspace A directly with Workspace C.
* **C.** Set Workspace C’s default brand to the same brand as Workspace A.
* **D.** Unpublish the image in Workspace A first.

**Đáp án đúng:** **B. Share Workspace A directly with Workspace C.**

**Giải thích:**
Sharing content between Marketing Workspaces doesn't chain automatically — it's **not transitive**. Workspace A sharing with B, and B separately sharing with C, does **not** imply A's content flows through to C.

**A → B → C** in this setup is really two independent sharing relationships, not one continuous pipe, so the image from A simply stops being visible once it reaches B.

For the image to actually show up in Workspace C, A needs to be **shared directly with C** — there's no way around setting up that explicit link.

Worth remembering for the exam: **workspace sharing never chains transitively; every hop needs its own direct share**.

**Giải thích (Tiếng Việt):**
Việc chia sẻ nội dung giữa các Marketing Workspace không tự động nối tiếp nhau — quan hệ này **không có tính bắc cầu**. Workspace A chia sẻ với B, và B lại chia sẻ riêng với C, **không** đồng nghĩa với việc nội dung của A sẽ tự động chảy tiếp đến C.

**A → B → C** trong cấu hình này thực chất là hai quan hệ chia sẻ độc lập, chứ không phải một đường ống liên tục, nên hình ảnh từ A đơn giản là dừng lại và không hiển thị tiếp khi đến B.

Để hình ảnh thực sự xuất hiện trong Workspace C, A cần được **chia sẻ trực tiếp với C** — không có cách nào khác ngoài việc thiết lập liên kết trực tiếp đó.

Cần ghi nhớ cho kỳ thi: **việc chia sẻ workspace không bao giờ nối tiếp theo kiểu bắc cầu; mỗi bước đều cần một lượt chia sẻ trực tiếp riêng**.

---

### **Question 43**
**Câu hỏi:**
A company normally uses the default brand configured for its Marketing Workspace.
However, for a new product landing page, the company wants to use the colors and tone of a different brand.
Which statement is correct?

**Các phương án:**
* **A.** After a default brand is configured for a Workspace, it can’t be changed for individual content.
* **B.** A new Workspace must be created to use a different brand.
* **C.** A Workspace can have a default brand while individual content can use a different brand.
* **D.** Brands can be used only for emails and aren’t available for landing pages.

**Đáp án đúng:** **C. A Workspace can have a default brand while individual content can use a different brand.**

**Giải thích:**
A **default brand** set at the Marketing Workspace level acts as a starting point, not a hard lock — individual pieces of content aren't forced to inherit it forever.

When a specific product launch, event, or campaign calls for different visual identity or tone, that particular content can be assigned a **different brand of its own**, overriding the workspace default just for that item.

This brand assignment isn't email-specific either — it also applies to **landing pages and forms**, so the same override capability the company needs for its landing page is available.

As a side note, brand identity and tone data also feed into Agentforce when it generates content, so consistent branding carries through even into AI-assisted content creation.

**Giải thích (Tiếng Việt):**
Một **default brand** được cấu hình ở cấp Marketing Workspace đóng vai trò là điểm khởi đầu, chứ không phải một ràng buộc cố định — từng nội dung riêng lẻ không bị buộc phải kế thừa nó mãi mãi.

Khi một sản phẩm, sự kiện, hoặc campaign cụ thể cần bộ nhận diện hình ảnh hoặc tông giọng khác, nội dung đó có thể được gán một **brand riêng khác**, ghi đè lên default brand của workspace chỉ cho riêng nội dung đó.

Việc gán brand này cũng không chỉ giới hạn ở email — nó còn áp dụng cho cả **landing page và form**, nên khả năng ghi đè mà công ty cần cho landing page của mình là hoàn toàn khả dụng.

Ngoài ra, dữ liệu về brand identity và tone cũng được Agentforce sử dụng khi tạo nội dung, nên tính nhất quán về thương hiệu vẫn được duy trì ngay cả trong nội dung do AI hỗ trợ tạo ra.

---

### **Question 44**
**Câu hỏi:**
An image and a CTA button in an email are linked to the same **Personalization Point**.
Both have “Gold,” “Silver,” and “Standard” variations and use the same targeting rules.
If the marketer changes the **priority of the Gold variation**, what happens?

**Các phương án:**
* **A.** The change is reflected only in the image.
* **B.** The change is reflected only in the CTA button.
* **C.** The priority change is reflected in both linked components.
* **D.** The link between the components is automatically removed.

**Đáp án đúng:** **C. The priority change is reflected in both linked components.**

**Giải thích:**
Linking two components to the same **Personalization Point** means they share the underlying configuration for that point — the variations defined, the targeting rules that decide which variation applies, and the priority ordering between variations.

So a priority change made to the Gold variation isn't scoped to whichever component you happened to edit it from — it updates the shared configuration itself, which means it's reflected in **every component linked to that Personalization Point**, in this case both the image and the CTA button.

What doesn't carry across, however, is the actual content of each variation — the image asset, copy, or styling stays independent per component even though the rules governing them are shared.

The distinction worth keeping straight for the exam: **the rules (variations, targeting, priority) are shared across linked components, but the content inside those variations is not**.

**Giải thích (Tiếng Việt):**
Việc liên kết hai component với cùng một **Personalization Point** nghĩa là chúng chia sẻ cấu hình nền tảng của điểm đó — các variation được định nghĩa, các targeting rule quyết định variation nào được áp dụng, và thứ tự ưu tiên giữa các variation.

Vì vậy, một thay đổi về priority thực hiện trên variation Gold không chỉ giới hạn ở component mà bạn vừa chỉnh sửa — nó cập nhật vào chính cấu hình dùng chung, nghĩa là thay đổi này được phản ánh ở **mọi component được liên kết với Personalization Point đó**, trong trường hợp này là cả hình ảnh và nút CTA.

Tuy nhiên, điều không được truyền qua lại chính là nội dung thực tế của mỗi variation — hình ảnh, câu chữ, hay style vẫn độc lập theo từng component dù các rule chi phối chúng được dùng chung.

Điểm cần nhớ cho kỳ thi: **các rule (variation, targeting, priority) được chia sẻ giữa các component liên kết, nhưng nội dung bên trong các variation đó thì không**.

---

### **Question 45**
**Câu hỏi:**
An image and a CTA button in an email are **linked to the same Personalization Point**.
The Personalization Point has three variations:
*   Premium Member
*   Tokyo Resident
*   Default
The marketer changes the priority of **Premium Member** to the highest priority from the image component and also replaces the image with a new design.
A customer who meets both the “Premium Member” and “Tokyo Resident” conditions then receives the email.
What happens to the image and CTA button?

**Các phương án:**
* **A.** Premium Member is prioritized for both the image and CTA button, and the new image design is also applied to the CTA button.
* **B.** Premium Member is prioritized only for the image, while the CTA button uses the previous priority.
* **C.** Premium Member is prioritized for both the image and CTA button, but the image design change isn’t applied to the CTA button.
* **D.** Because the customer meets multiple conditions, Default is displayed for both the image and CTA button.

**Đáp án đúng:** **C. Premium Member is prioritized for both the image and CTA button, but the image design change isn’t applied to the CTA button.**

**Giải thích:**
This question builds on the same sharing rule as before, now applied to a customer who qualifies for two variations at once. Components linked to a shared **Personalization Point** share their **variation set, targeting rules, and priority order** — but not their actual content (images, copy, styling).

Since the marketer raised Premium Member's priority from the image component, that change propagates to the shared configuration and therefore also governs the **CTA button**, not just the image.

The customer in question qualifies under both the Premium Member and Tokyo Resident conditions. With the priority order now favoring Premium Member across both linked components, Premium Member is what gets selected for **both** the image and the CTA button.

But the new image design the marketer applied is content, not shared configuration — so it stays scoped to the image component and doesn't carry over to the CTA button.

The distinction to hold onto: **shared priority decides which variation wins on every linked component, while the actual content rendered inside that variation remains component-specific**.

**Giải thích (Tiếng Việt):**
Câu này xây dựng trên cùng quy tắc chia sẻ như câu trước, nhưng áp dụng cho một khách hàng đủ điều kiện cho hai variation cùng lúc. Các component được liên kết với chung một **Personalization Point** chia sẻ **tập variation, targeting rule, và thứ tự ưu tiên** — nhưng không chia sẻ nội dung thực tế (hình ảnh, câu chữ, style).

Vì marketer đã nâng priority của Premium Member từ component hình ảnh, thay đổi đó lan sang cấu hình dùng chung và do đó cũng chi phối luôn **nút CTA**, chứ không chỉ riêng hình ảnh.

Khách hàng trong tình huống này đủ điều kiện cho cả Premium Member lẫn Tokyo Resident. Với thứ tự ưu tiên hiện đang nghiêng về Premium Member trên cả hai component liên kết, Premium Member sẽ được chọn cho **cả** hình ảnh lẫn nút CTA.

Nhưng thiết kế hình ảnh mới mà marketer áp dụng là nội dung, không phải cấu hình dùng chung — nên nó chỉ giới hạn ở component hình ảnh và không được áp dụng sang nút CTA.

Điểm cần nắm chắc: **priority dùng chung quyết định variation nào thắng trên mọi component liên kết, còn nội dung thực tế hiển thị bên trong variation đó vẫn thuộc riêng từng component**.

---

### **Question 46**
**Câu hỏi:**
A company uses a Repeater Component in an order confirmation email to display a list of products included in the customer’s order.
The Repeater Source is configured with product data related to the order, but the marketer adds the following requirements:
*   Display only products that are **in stock**.
*   Display products in **descending order of price**.
*   Display a **maximum of three products**.
What is the most appropriate way to meet these requirements?

**Các phương án:**
* **A.** Create three Personalization Points and display each product individually.
* **B.** Configure filtering, sorting, and the maximum number of items on the Repeater Source.
* **C.** Create three Dynamic Content Variations and configure targeting rules based on price.
* **D.** Use Path Experiment to distribute the products across three paths.

**Đáp án đúng:** **B. Configure filtering, sorting, and the maximum number of items on the Repeater Source.**

**Giải thích:**
A **Repeater Component** does more than loop through a set of records blindly — the **Repeater Source** it's bound to also controls which records show up, in what order, and how many.

Mapping each requirement onto that: showing only in-stock items is a **filter** condition, ordering by price descending is a **sort** setting, and capping the list at three is a **limit** on the number of items rendered. All three configure on the Repeater Source itself, with no extra components needed.

There's no reason to build separate Personalization Points or Dynamic Content variations per product here — that pattern is meant for a different problem. **Dynamic Content** exists to swap between distinct content blocks based on conditions like customer attributes, whereas a **Repeater** is purpose-built for rendering a variable number of **related records** according to filter/sort/limit rules, which is exactly this case.

**Giải thích (Tiếng Việt):**
Một **Repeater Component** làm nhiều hơn là chỉ lặp qua một tập bản ghi một cách máy móc — **Repeater Source** mà nó gắn vào cũng kiểm soát bản ghi nào được hiển thị, theo thứ tự nào, và số lượng bao nhiêu.

Ánh xạ từng yêu cầu vào đó: chỉ hiển thị sản phẩm còn hàng là điều kiện **filter**, sắp xếp theo giá giảm dần là thiết lập **sort**, và giới hạn danh sách còn ba sản phẩm là **limit** số lượng item hiển thị. Cả ba đều được cấu hình ngay trên bản thân Repeater Source, không cần thêm component nào khác.

Không có lý do gì để tạo riêng các Personalization Point hoặc Dynamic Content variation cho từng sản phẩm ở đây — mẫu hình đó dành cho một vấn đề khác. **Dynamic Content** tồn tại để chuyển đổi giữa các khối nội dung khác nhau dựa trên điều kiện như thuộc tính khách hàng, trong khi **Repeater** được thiết kế riêng để hiển thị một số lượng thay đổi các **bản ghi liên quan** theo các quy tắc filter/sort/limit, đúng như trường hợp này.

---

### **Question 47**
**Câu hỏi:**
A company starts a flow when an order completion event occurs and sends an order confirmation email.
The email needs to display two values:
*   The **Order Number** included in the order completion event.
*   The **Estimated Delivery Date** retrieved from an external shipping system through an HTTP Connector while the flow is running.
Which combination provides each value to the email using the most appropriate source?

**Các phương án:**
* **A.** Order Number: Event / Estimated Delivery Date: Content Variable
* **B.** Order Number: Content Variable / Estimated Delivery Date: Event
* **C.** Order Number: Lookup Data Graph / Estimated Delivery Date: Event
* **D.** Order Number: Profile Data Graph / Estimated Delivery Date: Lookup Data Graph

**Đáp án đúng:** **A. Order Number: Event / Estimated Delivery Date: Content Variable**

**Giải thích:**
Solving this comes down to tracing **where each piece of data actually originates**.

The Order Number was already present in the payload of the **event that kicked off the flow** in the first place — for data that's already riding along with the triggering event, the **Event Data Source** is the appropriate way to surface it in content.

The Estimated Delivery Date is a different story: it doesn't exist yet when the flow starts. It only becomes available once the flow calls out to an external shipping system via an **HTTP Connector** during execution. Data that gets fetched or computed mid-flow like this needs to be handed to the content through a **Content Variable**, since it wasn't part of the original event.

The rule of thumb: **data that arrived with the triggering event → use Event**, while **data retrieved or generated while the flow is running → use a Content Variable**.

**Giải thích (Tiếng Việt):**
Để giải câu này cần xác định **nguồn gốc thực sự của từng dữ liệu**.

Order Number đã có sẵn trong payload của **sự kiện khởi động flow** ngay từ đầu — đối với dữ liệu đã đi kèm sẵn với sự kiện kích hoạt, cách phù hợp để đưa nó vào nội dung là dùng **Event Data Source**.

Estimated Delivery Date thì khác: nó chưa tồn tại khi flow bắt đầu chạy. Nó chỉ có được khi flow gọi ra hệ thống vận chuyển bên ngoài thông qua một **HTTP Connector** trong quá trình thực thi. Dữ liệu được lấy về hoặc tính toán giữa chừng như vậy cần được truyền vào nội dung thông qua một **Content Variable**, vì nó không nằm trong sự kiện ban đầu.

Quy tắc chung: **dữ liệu đi kèm sự kiện kích hoạt → dùng Event**, còn **dữ liệu được lấy về hoặc tạo ra trong lúc flow đang chạy → dùng Content Variable**.

---

### **Question 48**
**Câu hỏi:**
A company wants to display warranty information for purchased products in a post-purchase email.
The warranty information is stored in a product master, which has no relationship with the customer or Unified Individual.
When creating the email, the product master is referenced using the product code.
The same email will also reference several other independent, non-profile data sources, such as store master data and campaign master data.
What is the most appropriate design?

**Các phương án:**
* **A.** Relate all master data to Unified Individual and retrieve it through a Profile Data Graph.
* **B.** Use a Lookup Data Graph for each master data source and retrieve the required record using its Primary Key.
* **C.** Add each master data source as an Event Data Source and search for the required record when the email is rendered.
* **D.** Create Dynamic Content for each master data source and use targeting rules to select the appropriate record.

**Đáp án đúng:** **B. Use a Lookup Data Graph for each master data source and retrieve the required record using its Primary Key.**

**Giải thích:**
When the data you need has no relationship to the customer at all — reference data like a product, store, or campaign master — and you just need to fetch a specific record by its key, that's exactly the job of a **Lookup Data Graph**, which retrieves records via a **Primary Key** rather than by traversing profile relationships.

In this case, the product master doesn't relate to Unified Individual in any way, and forcing a relationship into existence just so the data could go through a Profile Data Graph would be unnecessary engineering. Each independent master — product master by product code, store master by store code, campaign master by campaign code — can simply be looked up directly on its own key.

One practical constraint to keep in mind: a single content item can reference **up to five Lookup Data Graph Data Providers**, so referencing several independent masters in one email, as described here, needs to stay within that ceiling.

The core distinction for the exam: use a **Profile Data Graph** when you're **following relationships out from Unified Individual**, and use a **Lookup Data Graph** when you're **fetching independent data directly by its Primary Key**.

**Giải thích (Tiếng Việt):**
Khi dữ liệu cần dùng hoàn toàn không có quan hệ nào với khách hàng — dữ liệu tham chiếu như product, store, hay campaign master — và bạn chỉ cần lấy một bản ghi cụ thể theo key của nó, đó chính xác là công việc của **Lookup Data Graph**, vốn lấy bản ghi thông qua **Primary Key** thay vì đi qua các relationship của profile.

Trong trường hợp này, product master hoàn toàn không có quan hệ với Unified Individual, và việc cố tạo ra một relationship chỉ để đưa dữ liệu đi qua Profile Data Graph sẽ là một việc làm không cần thiết. Mỗi master độc lập — product master theo product code, store master theo store code, campaign master theo campaign code — đều có thể được tra cứu trực tiếp theo key riêng của nó.

Một giới hạn thực tế cần lưu ý: một content item chỉ có thể tham chiếu tối đa **năm Lookup Data Graph Data Provider**, nên việc tham chiếu nhiều master độc lập trong cùng một email, như mô tả ở đây, cần nằm trong giới hạn đó.

Điểm phân biệt cốt lõi cho kỳ thi: dùng **Profile Data Graph** khi cần **đi theo các relationship xuất phát từ Unified Individual**, và dùng **Lookup Data Graph** khi cần **lấy trực tiếp dữ liệu độc lập theo Primary Key** của nó.

---

### **Question 49**
**Câu hỏi:**
A company wants to retire an existing landing page and redirect anyone who visits its URL to a new campaign page.
The marketer is planning to simply unpublish the old landing page.
What should the consultant recommend?

**Các phương án:**
* **A.** Unpublish the page first, and then edit the URL alias to specify the new URL.
* **B.** Before unpublishing the page, deactivate the URL alias and configure a URL redirect.
* **C.** Delete the landing page so that visitors are automatically redirected to the new page.
* **D.** Change the published URL domain to the same domain as the new page.

**Đáp án đúng:** **B. Before unpublishing the page, deactivate the URL alias and configure a URL redirect.**

**Giải thích:**
Unpublishing a landing page drops it back to **Draft** status, which means both its published URL and its URL alias stop resolving to that page.

If the redirect isn't set up first, visitors hitting the old URL after unpublishing simply land on a generic "page not found" experience, rather than being routed anywhere useful.

To avoid that outcome, the correct sequence is to **deactivate the URL alias and set up the URL redirect before unpublishing the page** — not after.

It's also worth remembering a related constraint: the URL alias can only be edited while the page sits in **Draft** status, which is part of why the sequencing here matters.

**Giải thích (Tiếng Việt):**
Việc unpublish một landing page sẽ đưa nó trở về trạng thái **Draft**, nghĩa là cả URL đã publish lẫn URL alias của nó sẽ không còn dẫn đến trang đó nữa.

Nếu redirect chưa được thiết lập trước, khách truy cập vào URL cũ sau khi trang bị unpublish sẽ chỉ thấy một trang thông báo "không tìm thấy trang" chung chung, thay vì được dẫn đến một nơi hữu ích.

Để tránh kết quả đó, trình tự đúng là **deactivate URL alias và thiết lập URL redirect trước khi unpublish trang** — chứ không phải sau đó.

Cũng cần nhớ một ràng buộc liên quan: URL alias chỉ có thể chỉnh sửa khi trang đang ở trạng thái **Draft**, đây cũng là một phần lý do vì sao trình tự thực hiện lại quan trọng.

---

## Agentforce and AI Innovation


### **Question 50**
**Câu hỏi:**
A company uses Marketing Cloud Next Growth Edition.
The marketing team has the following requirements:
*   Predict the optimal send time for each customer.
*   Exclude bot-generated opens and clicks to improve the accuracy of engagement metrics.
*   Don’t use additional features that require Advanced Edition.
Which combination is most appropriate?

**Các phương án:**
* **A.** Einstein Send Time Optimization + Einstein Metrics Guard
* **B.** Einstein Engagement Frequency + Einstein Engagement Scoring
* **C.** Einstein Send Time Optimization + Einstein Engagement Scoring
* **D.** Einstein Engagement Frequency + Einstein Metrics Guard

**Đáp án đúng:** **A. Einstein Send Time Optimization + Einstein Metrics Guard**

**Giải thích:**
Answering this correctly means checking two things at once — what a feature actually does, and whether the current edition even includes it.

**Einstein Send Time Optimization (ESTO)** handles the first requirement, predicting the send time most likely to maximize engagement for each customer. **Einstein Metrics Guard (EMG)** handles the second, detecting and stripping out bot-generated opens and clicks so engagement metrics stay accurate.

Both of those happen to be available starting in **Growth Edition** (and continue into Advanced Edition), which matters since the company explicitly doesn't want to upgrade.

**Einstein Engagement Frequency** and **Einstein Engagement Scoring**, by contrast, are gated behind **Advanced Edition** — so they wouldn't be usable here even though they sound similarly relevant.

A handy mental shortcut for the exam: **ESTO → timing**, **EMG → metric cleanup**, **EEF → frequency capping**, **EES → engagement scoring** — memorizing which acronym maps to which concept (and which edition) resolves most questions like this one.

**Giải thích (Tiếng Việt):**
Để trả lời đúng câu này cần kiểm tra đồng thời hai điều — tính năng đó thực sự làm gì, và edition hiện tại có bao gồm nó hay không.

**Einstein Send Time Optimization (ESTO)** đáp ứng yêu cầu thứ nhất, dự đoán thời điểm gửi có khả năng tối ưu hóa engagement cho từng khách hàng. **Einstein Metrics Guard (EMG)** đáp ứng yêu cầu thứ hai, phát hiện và loại bỏ các lượt open/click do bot tạo ra để giữ cho engagement metric chính xác.

Cả hai tính năng này đều đã có từ **Growth Edition** (và tiếp tục có ở Advanced Edition), điều này quan trọng vì công ty đã nói rõ không muốn nâng cấp lên Advanced.

Ngược lại, **Einstein Engagement Frequency** và **Einstein Engagement Scoring** chỉ có ở **Advanced Edition** — nên sẽ không dùng được ở đây dù nghe có vẻ liên quan tương tự.

Một mẹo nhớ nhanh cho kỳ thi: **ESTO → thời điểm gửi**, **EMG → làm sạch metric**, **EEF → giới hạn tần suất**, **EES → chấm điểm engagement** — nhớ được acronym nào ứng với khái niệm nào (và edition nào) sẽ giải quyết được phần lớn các câu hỏi dạng này.

---

### **Question 51**
**Câu hỏi:**
A company is using Agentforce Campaign Creation to create a campaign for a new product.
The marketer enters the campaign objective, reviews the brief and scenario preview, adjusts the brand and messaging, and then creates the campaign as a two-way scenario.
What happens next?

**Các phương án:**
* **A.** Only the campaign is created, and the marketer must manually create the flow and content.
* **B.** The flow and content are created, and for a two-way scenario, a transfer-to-agent element is added at the end of the flow.
* **C.** Only the segment is created, and no flow is created.
* **D.** Agentforce isn’t used for a two-way scenario, and the campaign is created as a standard Broadcast Model.

**Đáp án đúng:** **B. The flow and content are created, and for a two-way scenario, a transfer-to-agent element is added at the end of the flow.**

**Giải thích:**
Campaign Creation Agent's output goes well beyond a written brief — from the same set of inputs, it's capable of generating the **campaign record, its audience, the flow, and the content** as well.

A representative walkthrough of that process looks like: identifying the Business Unit, confirming the objective, confirming whether it's a two-way scenario, generating the brief, previewing the scenario, letting the marketer adjust brand and scenario details, and only then creating the campaign along with its flow and content.

Specifically for a **two-way scenario**, the generated flow automatically includes a **transfer-to-agent element** appended at the end, so a reply from the customer can be routed to Agentforce for continued conversation.

Two things need to click for this question: Campaign Creation Agent produces working assets (not just a brief), and choosing a two-way scenario bakes in a handoff mechanism to Agentforce automatically.

**Giải thích (Tiếng Việt):**
Kết quả đầu ra của Campaign Creation Agent vượt xa một bản brief bằng văn bản — từ cùng một bộ thông tin đầu vào, nó có khả năng tạo ra cả **bản ghi campaign, audience, flow, và content**.

Một quy trình điển hình diễn ra như sau: xác định Business Unit, xác nhận mục tiêu, xác nhận có phải kịch bản hai chiều (two-way) hay không, tạo brief, xem trước kịch bản (scenario preview), cho phép marketer điều chỉnh brand và kịch bản, rồi mới tạo campaign cùng flow và content của nó.

Riêng đối với **kịch bản hai chiều**, flow được tạo ra sẽ tự động bao gồm một **transfer-to-agent element** ở cuối, để phản hồi từ khách hàng có thể được chuyển tiếp sang Agentforce để tiếp tục cuộc trò chuyện.

Hai điều cần nắm rõ trong câu này: Campaign Creation Agent tạo ra các tài sản có thể sử dụng ngay (không chỉ dừng ở brief), và việc chọn kịch bản hai chiều sẽ tự động tích hợp sẵn cơ chế chuyển giao sang Agentforce.

---

### **Question 52**
**Câu hỏi:**
A marketer wants to use Campaign Creation Agent.
Other users in the same org can see the Agentforce icon at the top of the screen, but this marketer can’t.
The marketer already has access to Marketing Cloud Next and can view campaigns.
What should be checked first?

**Các phương án:**
* **A.** Whether Data 360 Identity Resolution has already run.
* **B.** Whether the user has permission to access Agentforce.
* **C.** Whether Einstein Engagement Scoring is enabled.
* **D.** Whether at least one Campaign Brief has already been created.

**Đáp án đúng:** **B. Whether the user has permission to access Agentforce.**

**Giải thích:**
It helps to be clear on what kind of agent Campaign Creation Agent actually is: it's an **Employee Agent**, meant to be used by internal Marketing Cloud Next users, not a customer-facing conversational agent. Access to it therefore runs through internal permissioning rather than through marketing-specific access.

That's why simply having access to Marketing Cloud Next and being able to view campaigns isn't enough by itself — a separate permission is required: the user also needs to be granted **access to Agentforce**.

Since other users in the same org can see the icon, this narrows the issue to that one user specifically, so the first thing worth checking is whether their **Agentforce access permission** was actually assigned, rather than looking at Data 360, Einstein Engagement Scoring, or campaign briefs.

**Giải thích (Tiếng Việt):**
Cần hiểu rõ Campaign Creation Agent thuộc loại agent nào: đây là một **Employee Agent**, dành cho user nội bộ của Marketing Cloud Next sử dụng, chứ không phải một agent hội thoại hướng đến khách hàng. Vì vậy quyền truy cập vào nó đi theo cơ chế phân quyền nội bộ, chứ không chỉ đơn thuần là quyền truy cập marketing.

Đó là lý do việc chỉ có quyền truy cập Marketing Cloud Next và xem được campaign là chưa đủ — cần thêm một quyền riêng: user còn phải được cấp **quyền truy cập Agentforce**.

Vì các user khác trong cùng org đều thấy được icon này, vấn đề được thu hẹp lại chỉ ở riêng user đó, nên điều cần kiểm tra đầu tiên là liệu **quyền truy cập Agentforce** của user này đã thực sự được gán hay chưa, thay vì kiểm tra Data 360, Einstein Engagement Scoring, hay các Campaign Brief đã tạo.

---

### **Question 53**
**Câu hỏi:**
A company wants to create a new campaign using Campaign Creation Agent.
The marketing team has already prepared an **existing strategy document** containing the campaign objective, target audience, messaging strategy, and other details.
The marketer wants to use that existing material to create the campaign brief instead of re-entering everything through a conversation with Agentforce.
What is the most appropriate approach?

**Các phương án:**
* **A.** Upload the strategy document to Salesforce Files and use it as a source when Campaign Creation Agent creates the brief.
* **B.** Ingest the strategy document into a Data 360 DLO and associate it with the campaign through Identity Resolution.
* **C.** Register the strategy document as a brand in the Marketing Workspace and generate the brief from the brand identity.
* **D.** Campaign Creation Agent can use only information entered through conversation, so existing documents can’t be used.

**Đáp án đúng:** **A. Upload the strategy document to Salesforce Files and use it as a source when Campaign Creation Agent creates the brief.**

**Giải thích:**
Campaign Creation Agent isn't limited to information typed into a conversation — it can also draw on **existing briefs or strategy documents that have been uploaded to Salesforce Files** when it builds a campaign brief.

So when the strategy work has already been done and written down, the practical move is to reuse that document rather than re-typing its contents into a chat with the agent.

The other options don't fit this purpose: Data 360 DLOs and Identity Resolution exist to unify customer data, not to feed strategy documents into brief generation, and brand configuration is about applying visual identity and tone to generated content, not about housing planning documents.

Worth remembering: an **existing brief or strategy document gets connected to Campaign Creation Agent by way of Salesforce Files**.

**Giải thích (Tiếng Việt):**
Campaign Creation Agent không chỉ giới hạn ở thông tin gõ vào qua hội thoại — nó còn có thể dựa vào **các bản brief hoặc tài liệu chiến lược có sẵn đã được upload lên Salesforce Files** khi tạo campaign brief.

Vì vậy khi công việc lập chiến lược đã được thực hiện và ghi lại từ trước, cách làm thực tế là tái sử dụng tài liệu đó thay vì gõ lại toàn bộ nội dung qua hội thoại với agent.

Các lựa chọn khác không phù hợp với mục đích này: Data 360 DLO và Identity Resolution tồn tại để hợp nhất dữ liệu khách hàng, chứ không phải để đưa tài liệu chiến lược vào việc tạo brief, còn cấu hình brand là để áp dụng nhận diện hình ảnh và tone cho nội dung được tạo ra, không phải nơi lưu trữ tài liệu lập kế hoạch.

Cần nhớ: một **bản brief hoặc tài liệu chiến lược có sẵn được kết nối với Campaign Creation Agent thông qua Salesforce Files**.

---

### **Question 54**
**Câu hỏi:**
A company is using Campaign Creation Agent to create a campaign for a new product.
The marketer wants not only to send the initial promotional message, but also to allow the conversation to transition to Agentforce if the customer replies.
What happens to the generated flow when this requirement is configured?

**Các phương án:**
* **A.** No flow is created for a two-way scenario because Agentforce manages all message delivery.
* **B.** When a two-way scenario is selected, a transfer-to-agent element is added at the end of the flow.
* **C.** When a two-way scenario is selected, all message elements are automatically converted to an On-Demand Flow.
* **D.** Two-way scenarios can only be configured after the campaign is created and can’t be specified through Campaign Creation Agent.

**Đáp án đúng:** **B. When a two-way scenario is selected, a transfer-to-agent element is added at the end of the flow.**

**Giải thích:**
Whether a campaign runs as a **two-way scenario** is a choice made during the Campaign Creation Agent process itself, not something bolted on afterward.

Choosing two-way changes what gets generated: the resulting flow comes with a **transfer-to-agent element attached at the end**, which is what makes it possible for a customer's reply to be routed onward to Agentforce for continued conversation.

Roughly, the flow of steps is: confirm the objective, select whether it's two-way, generate the brief, preview the scenario, make adjustments, then generate the campaign along with its flow and content.

The core idea being tested is that Campaign Creation Agent's job isn't limited to writing content — it also shapes the structure of the flow itself based on which scenario type was chosen.

**Giải thích (Tiếng Việt):**
Việc một campaign có chạy theo **kịch bản hai chiều (two-way)** hay không là một lựa chọn được thực hiện ngay trong quá trình Campaign Creation Agent, chứ không phải thứ được gắn thêm vào sau đó.

Việc chọn hai chiều sẽ thay đổi những gì được tạo ra: flow kết quả sẽ đi kèm một **transfer-to-agent element gắn ở cuối**, đây chính là yếu tố cho phép phản hồi của khách hàng được chuyển tiếp sang Agentforce để tiếp tục cuộc trò chuyện.

Về đại thể, các bước diễn ra như sau: xác nhận mục tiêu, chọn có phải hai chiều hay không, tạo brief, xem trước kịch bản, điều chỉnh, rồi tạo campaign cùng với flow và content của nó.

Ý chính cần nắm ở đây là công việc của Campaign Creation Agent không chỉ dừng ở việc viết nội dung — nó còn định hình cả cấu trúc của flow dựa trên loại kịch bản đã được chọn.

---

### **Question 55**
**Câu hỏi:**
A company using Growth Edition is considering several AI-powered marketing capabilities.
The requirements are:
1.   Predict the best time to send messages to each customer.
2.   Reduce the impact of bot-generated opens and clicks to improve metric accuracy.
3.   Score each customer’s likelihood of engagement.
The company doesn’t plan to upgrade to **Advanced Edition** at this time.
Which statement is correct about what can be achieved with the current edition?

**Các phương án:**
* **A.** All three capabilities are available.
* **B.** Capabilities 1 and 2 are available, but capability 3 requires Advanced Edition.
* **C.** Capabilities 1 and 3 are available, but capability 2 requires Advanced Edition.
* **D.** Capabilities 2 and 3 are available, but capability 1 requires Advanced Edition.

**Đáp án đúng:** **B. Capabilities 1 and 2 are available, but capability 3 requires Advanced Edition.**

**Giải thích:**
Each of Marketing Cloud Next's predictive AI features has its own edition gate, and they don't all sit at the same tier.

Matching the three business requirements to their features: predicting the best send time maps to **Einstein Send Time Optimization (ESTO)**, filtering bot-generated engagement maps to **Einstein Metrics Guard (EMG)**, and scoring engagement likelihood maps to **Einstein Engagement Scoring (EES)**.

Of those three, **ESTO and EMG are both available starting in Growth Edition**, while **EES sits behind Advanced Edition** (alongside Einstein Engagement Frequency, which also requires Advanced).

Since the company is staying on Growth Edition, requirements 1 and 2 are achievable now, but requirement 3 (engagement scoring) isn't — it would require the Advanced Edition upgrade the company isn't planning to make.

The two-step approach worth applying on the exam: first identify **which AI feature** a requirement maps to, then check **which edition** actually includes that feature.

**Giải thích (Tiếng Việt):**
Mỗi tính năng AI dự đoán trong Marketing Cloud Next có ngưỡng edition riêng, và chúng không nằm cùng một mức.

Đối chiếu ba yêu cầu kinh doanh với tính năng tương ứng: dự đoán thời điểm gửi tốt nhất ứng với **Einstein Send Time Optimization (ESTO)**, lọc engagement do bot tạo ra ứng với **Einstein Metrics Guard (EMG)**, và chấm điểm khả năng engagement ứng với **Einstein Engagement Scoring (EES)**.

Trong ba tính năng đó, **cả ESTO lẫn EMG đều đã có từ Growth Edition**, trong khi **EES chỉ có ở Advanced Edition** (cùng với Einstein Engagement Frequency, cũng yêu cầu Advanced).

Vì công ty vẫn đang dùng Growth Edition, yêu cầu 1 và 2 có thể đạt được ngay, nhưng yêu cầu 3 (chấm điểm engagement) thì không — sẽ cần nâng cấp lên Advanced Edition, điều mà công ty không có kế hoạch thực hiện.

Cách tiếp cận hai bước nên áp dụng cho kỳ thi: trước tiên xác định **yêu cầu ứng với tính năng AI nào**, sau đó kiểm tra **edition nào thực sự bao gồm tính năng đó**.

---

## Analytics and Performance Insights


### **Question 56**
**Câu hỏi:**
A company is building out its analytics environment in Marketing Cloud Next.
The marketing leader has the following two requirements:
*   Review overall trends and performance across multiple campaigns and content assets.
*   Investigate the reasons why a specific email failed to be delivered.
Which combination of features is most appropriate?

**Các phương án:**
* **A.** Marketing Performance Intelligence + Deliverability
* **B.** Campaign Performance + Engagement Score
* **C.** Email Engagement + Engagement Details
* **D.** Flow Performance + Conversion

**Đáp án đúng:** **A. Marketing Performance Intelligence + Deliverability**

**Giải thích:**
Solving this means sorting the analytics features by **scope and purpose**, since several of them sound similar but answer very different questions.

The first requirement — surveying trends **across many campaigns and content assets** rather than any single one — calls for **Marketing Performance Intelligence**, which operates at that broader, cross-campaign level.

The second requirement — pinpointing why **one specific email** wasn't delivered — is a delivery-troubleshooting question, which is what **Deliverability** is built to answer, not a performance-trends tool.

Keeping the features straight: **Marketing Performance Intelligence** covers overall cross-marketing trends, **Campaign Performance** narrows to a single campaign, **Flow Performance** narrows to a single flow, **Content Performance** narrows to a single content asset, and **Deliverability** specifically addresses email delivery status and failure diagnostics.

**Giải thích (Tiếng Việt):**
Để giải câu này cần phân loại các tính năng phân tích theo **phạm vi và mục đích**, vì nhiều tính năng nghe có vẻ giống nhau nhưng trả lời cho những câu hỏi rất khác nhau.

Yêu cầu thứ nhất — xem xét xu hướng **trên nhiều campaign và content asset** chứ không phải một cái cụ thể — cần dùng **Marketing Performance Intelligence**, vốn hoạt động ở cấp độ rộng, xuyên suốt nhiều campaign.

Yêu cầu thứ hai — xác định lý do tại sao **một email cụ thể** không được gửi thành công — là câu hỏi về khắc phục sự cố gửi email, đây chính là điều **Deliverability** được thiết kế để trả lời, chứ không phải một công cụ về xu hướng hiệu suất.

Phân biệt rõ các tính năng: **Marketing Performance Intelligence** bao quát xu hướng tổng thể xuyên suốt marketing, **Campaign Performance** thu hẹp về một campaign cụ thể, **Flow Performance** thu hẹp về một flow cụ thể, **Content Performance** thu hẹp về một content asset cụ thể, và **Deliverability** giải quyết riêng về trạng thái gửi email và chẩn đoán lỗi.

---

### **Question 57**
**Câu hỏi:**
A company has been using Marketing Performance Intelligence for some time.
Salesforce recently added new analytics capabilities to Marketing Performance Intelligence, and the administrator wants to use them.
However, the new analytics features don’t appear in the existing environment. The user already has the **Tableau Next Included App Business User** permission set.
What is the most appropriate action?

**Các phương án:**
* **A.** Remove and reassign the Tableau Next Included App Business User permission set.
* **B.** Uninstall Marketing Performance Intelligence and reinstall the latest version.
* **C.** Grant access to the standard CRM report folders.
* **D.** Redeploy all Data 360 Data Streams.

**Đáp án đúng:** **B. Uninstall Marketing Performance Intelligence and reinstall the latest version.**

**Giải thích:**
A one-time install of Marketing Performance Intelligence doesn't automatically pull in whatever analytics enhancements Salesforce ships in later releases — the existing installation stays at the configuration it was set up with.

To pick up newly released reports or capabilities, the typical fix is to **reinstall Marketing Performance Intelligence**, which brings the installed package up to the latest available configuration.

Since the user here already holds the **Tableau Next Included App Business User** permission set, a missing-permission explanation doesn't fit this symptom — the problem isn't access, it's that the installation itself is outdated.

Three distinct symptoms worth separating for the exam: if a user **can't see Marketing Performance Intelligence at all**, check their **Tableau Next Included App Business User** permission; if **new capabilities within it are missing**, consider **reinstalling** the package; and if a user **can't see standard CRM reports or dashboards**, check their **report/dashboard folder access** instead.

**Giải thích (Tiếng Việt):**
Việc cài đặt Marketing Performance Intelligence một lần không tự động kéo theo các cải tiến phân tích mà Salesforce phát hành trong các bản cập nhật sau này — bản cài đặt hiện tại vẫn giữ nguyên cấu hình từ lúc thiết lập.

Để có được các report hoặc tính năng mới phát hành, cách khắc phục thông thường là **cài đặt lại (reinstall) Marketing Performance Intelligence**, việc này sẽ đưa package đã cài lên cấu hình mới nhất hiện có.

Vì user trong tình huống này đã có sẵn permission set **Tableau Next Included App Business User**, cách giải thích do thiếu quyền không phù hợp với triệu chứng này — vấn đề không nằm ở quyền truy cập, mà là bản cài đặt đã lỗi thời.

Ba triệu chứng cần phân biệt rõ cho kỳ thi: nếu user **hoàn toàn không thấy được Marketing Performance Intelligence**, kiểm tra quyền **Tableau Next Included App Business User**; nếu **thiếu các tính năng mới bên trong nó**, cân nhắc **reinstall** lại package; còn nếu user **không thấy được report hoặc dashboard chuẩn của CRM**, kiểm tra **quyền truy cập folder report/dashboard** thay vì các nguyên nhân trên.

---

### **Question 58**
**Câu hỏi:**
An email campaign has the following results:
*   Emails sent: 20,000
*   Opens: 8,000
*   Clicks: 2,000
The marketer wants to know:
1.   What percentage of sent emails resulted in a click?
2.   What percentage of opened emails resulted in a click?
Which combination is correct?

**Các phương án:**
* **A.** 1 = 25% / 2 = 10%
* **B.** 1 = 10% / 2 = 25%
* **C.** 1 = 40% / 2 = 10%
* **D.** 1 = 25% / 2 = 40%

**Đáp án đúng:** **B. 1 = 10% / 2 = 25%**

**Giải thích:**
The trick in this question is that two similarly-named metrics use two different denominators, and mixing them up flips the answer.

**Email click rate** measures clicks against the total volume sent: 2,000 clicks ÷ 20,000 sent = **10%**, with **sent emails** as the base.

**Email Click-Through Rate** instead measures clicks against how many recipients actually opened the email: 2,000 clicks ÷ 8,000 opens = **25%**, with **opens** as the base.

So sent-based click rate comes out to **10%**, while open-based click-through rate comes out to **25%** — since the two metric names sound almost interchangeable, the only way to avoid mixing them up is to check **which number the calculation is actually being divided by**.

**Giải thích (Tiếng Việt):**
Điểm dễ gây nhầm lẫn trong câu này là hai chỉ số có tên gần giống nhau lại dùng hai mẫu số khác nhau, và nhầm lẫn giữa chúng sẽ làm sai kết quả.

**Email click rate** đo số lượt click so với tổng số email đã gửi: 2.000 click ÷ 20.000 gửi = **10%**, với mẫu số là **số email đã gửi**.

**Email Click-Through Rate** thì đo số lượt click so với số người nhận thực sự đã mở email: 2.000 click ÷ 8.000 lượt mở = **25%**, với mẫu số là **số lượt mở**.

Vậy tỷ lệ click tính theo số gửi ra là **10%**, còn tỷ lệ click-through tính theo số lượt mở là **25%** — vì hai tên chỉ số nghe gần như có thể thay thế cho nhau, cách duy nhất để không nhầm lẫn là kiểm tra xem **phép tính đang chia cho con số nào**.

---

### **Question 59**
**Câu hỏi:**
Two users report that they can’t see analytics features.
*   User A: Can’t see “Marketing Performance” in Marketing Performance Intelligence.
*   User B: Can’t see the standard CRM Email Engagement dashboard.
What should the consultant check first for each user?

**Các phương án:**
* **A.** User A: Marketing Cloud Admin / User B: Data Cloud Architect
* **B.** User A: Tableau Next Included App Business User / User B: Access to the report or dashboard folder
* **C.** User A: Report folder access / User B: Tableau Next Included App Business User
* **D.** Marketing Cloud Manager for both users

**Đáp án đúng:** **B. User A: Tableau Next Included App Business User / User B: Access to the report or dashboard folder**

**Giải thích:**
These two users are actually hitting two unrelated access problems, because Marketing Performance Intelligence and standard CRM reporting sit on **completely separate permission models**.

Marketing Performance Intelligence access is gated by the **Tableau Next Included App Business User** permission set — that's what User A, who can't see "Marketing Performance," should be checked for.

Standard CRM assets like the Email Engagement dashboard, on the other hand, are gated by ordinary **report/dashboard folder access** — that's the relevant check for User B.

Keeping the two symptoms separate: a missing **Marketing Performance Intelligence** view points to the **Tableau Next Included App Business User** permission set, while a missing **standard CRM report or dashboard** points to **folder-level sharing**, and treating either user's issue as the other's cause would lead nowhere.

**Giải thích (Tiếng Việt):**
Hai user này thực chất đang gặp hai vấn đề truy cập không liên quan đến nhau, vì Marketing Performance Intelligence và báo cáo CRM chuẩn nằm trên **hai mô hình phân quyền hoàn toàn tách biệt**.

Quyền truy cập Marketing Performance Intelligence được kiểm soát bởi permission set **Tableau Next Included App Business User** — đây là điều cần kiểm tra cho User A, người không thấy được "Marketing Performance".

Trong khi đó, các asset CRM chuẩn như dashboard Email Engagement lại được kiểm soát bởi **quyền truy cập folder report/dashboard** thông thường — đây là điều cần kiểm tra cho User B.

Cần tách biệt rõ hai triệu chứng: việc không thấy được **Marketing Performance Intelligence** liên quan đến permission set **Tableau Next Included App Business User**, còn việc không thấy được **report hoặc dashboard CRM chuẩn** liên quan đến **quyền chia sẻ ở cấp folder**, và nếu áp nguyên nhân của user này cho user kia thì sẽ không giải quyết được gì.

---

### **Question 60**
**Câu hỏi:**
A Contact engaged with the following three campaigns:
*   Campaign A: Clicked an email 40 days before the Opportunity was created.
*   Campaign B: Clicked an SMS 10 days before the Opportunity was created.
*   Campaign C: Clicked an email 5 days after the Opportunity was created.
The person is registered as a Contact Role on the Opportunity, and the Opportunity later becomes Closed Won.
When using the **First Touch** model in Opportunity Influence, which campaign receives 100% of the credit?

**Các phương án:**
* **A.** Campaign A
* **B.** Campaign B
* **C.** Campaign C
* **D.** Campaign B and Campaign C receive 50% each

**Đáp án đúng:** **B. Campaign B**

**Giải thích:**
Before attribution can even be applied, Opportunity Influence first filters engagements down to those that fall inside its eligibility window: **from 30 days before the Opportunity was created through its Closed Won date**. An engagement outside that window simply doesn't count, no matter how relevant it looks.

Checking each campaign against that window: Campaign A's click happened 40 days before Opportunity creation, which is **outside** the 30-day lookback and gets excluded entirely. Campaign B's click at 10 days before creation falls **inside** the window and qualifies. Campaign C's click at 5 days after creation also falls **inside** the window (up through Closed Won) and qualifies too.

With Campaign A eliminated by the eligibility filter, the **First Touch** model — which credits **100% to the earliest qualifying engagement** — looks only at the remaining eligible engagements. Between B and C, Campaign B happened first, so it receives all the credit.

The trap to avoid is picking whichever campaign was clicked earliest in raw chronological terms; Campaign A technically came first, but it never entered the eligibility window in the first place, so First Touch never considers it.

A few other Opportunity Influence requirements worth keeping in mind: the Opportunity must reach **Closed Won**, the person must be recorded as a **Contact Role** on it, only **click engagements** on Email and SMS count, and **Data 360 Unified Profiles play no part** in this calculation.

**Giải thích (Tiếng Việt):**
Trước khi áp dụng mô hình attribution, Opportunity Influence sẽ lọc các tương tác xuống còn những tương tác nằm trong cửa sổ hợp lệ của nó: **từ 30 ngày trước khi Opportunity được tạo cho đến khi đạt Closed Won**. Một tương tác nằm ngoài cửa sổ này đơn giản là không được tính, dù trông có vẻ liên quan đến đâu.

Đối chiếu từng campaign với cửa sổ này: lượt click của Campaign A xảy ra 40 ngày trước khi Opportunity được tạo, **nằm ngoài** khoảng lookback 30 ngày nên bị loại hoàn toàn. Lượt click của Campaign B ở mốc 10 ngày trước khi tạo **nằm trong** cửa sổ nên hợp lệ. Lượt click của Campaign C ở mốc 5 ngày sau khi tạo cũng **nằm trong** cửa sổ (tính đến khi Closed Won) nên cũng hợp lệ.

Sau khi Campaign A bị loại bởi bộ lọc điều kiện hợp lệ, mô hình **First Touch** — vốn ghi nhận **100% công cho tương tác hợp lệ sớm nhất** — chỉ xét trong số các tương tác hợp lệ còn lại. Giữa B và C, Campaign B xảy ra trước, nên nhận toàn bộ công.

Bẫy cần tránh là chọn campaign có lượt click sớm nhất theo thứ tự thời gian thuần túy; Campaign A về mặt kỹ thuật xảy ra trước tiên, nhưng nó chưa bao giờ nằm trong cửa sổ điều kiện hợp lệ ngay từ đầu, nên First Touch không hề xem xét đến nó.

Một vài yêu cầu khác của Opportunity Influence cần lưu ý: Opportunity phải đạt **Closed Won**, người đó phải được ghi nhận là **Contact Role** trên đó, chỉ tính **các tương tác click** trên Email và SMS, và **Data 360 Unified Profiles không đóng vai trò gì** trong phép tính này.

---