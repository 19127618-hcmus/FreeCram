# Salesforce Marketing Intelligence - Practice Exam (60 câu)

**Nguồn:** Đề tự soạn dựa trên tài liệu Salesforce và bản đồ kiến thức Marketing Intelligence trong app (không phải câu hỏi thi thật; hiện không có cert riêng cho Salesforce Marketing Intelligence).
**Cấu trúc:** theo bộ FreeCram AI-201 tháng 8/2026: một đáp án đúng, ba phương án, tiếng Anh kèm dịch và giải thích tiếng Việt.
**Cập nhật:** Dec 2026
**Tổng:** 60 câu

---

### **Question 1**
*Marketing Agents, Cost and Release Status · Kịch bản*

**Câu hỏi:**
*(Single choice)*
At Universal Containers, any marketer may prepare campaigns with the campaign agent, but only the team lead may approve them.
How should the admin set this up?

**Các phương án:**
* **A.** Assign Marketing Goals Approvals to the team lead only
* **B.** Assign Marketing Goals Agent User to the team lead only
* **C.** Assign Data Cloud Architect to all of the marketers

**Đáp án đúng:** **A. Assign Marketing Goals Approvals to the team lead only**

**Giải thích:**
Option A is correct. Approving has its own permission set, separate from using the agent. Option B would stop the other marketers from preparing campaigns. Option C gives wide data rights that have nothing to do with approving a campaign.

**Giải thích (Tiếng Việt):**
**Dịch đề bài:**
Ở Universal Containers, **marketer nào cũng được soạn campaign** bằng agent, nhưng **chỉ trưởng nhóm được duyệt**. Admin thiết lập thế nào?

**Vì sao chọn "Chỉ cấp Marketing Goals Approvals cho trưởng nhóm":**
- Quyền **duyệt tách riêng** với quyền dùng agent.

**Vì sao loại các phương án khác:**
- "Chỉ cấp Marketing Goals Agent User cho trưởng nhóm": Các marketer khác sẽ không soạn được.
- "Cấp Data Cloud Architect cho mọi marketer": Quyền dữ liệu quá rộng, không liên quan tới duyệt.

**Ví dụ dễ hiểu:** Ai cũng viết được đơn xin chi, nhưng chỉ kế toán trưởng có con dấu.

**Ghi nhớ khi thi:** Duyệt campaign = **Marketing Goals Approvals**.

📚 **Tài liệu:** [Help: Release note · Agentic Campaigns](https://help.salesforce.com/s/articleView?id=release-notes.rn_mktg_agentforce_AMGA.htm&release=264&type=5) · [Trailhead · Configure Agentic Campaigns](https://trailhead.salesforce.com/content/learn/modules/agentic-campaigns/configure-agentic-campaigns)

---

### **Question 2**
*Ads, Budgets and Meridian · Khái niệm*

**Câu hỏi:**
*(Single choice)*
What does the Paid Media Optimization agent do?

**Các phương án:**
* **A.** Buys more ad space when an ad performs well
* **B.** Writes new ad texts when an ad has few clicks
* **C.** Pauses ads that fall below a threshold that was set

**Đáp án đúng:** **C. Pauses ads that fall below a threshold that was set**

**Giải thích:**
Option C is correct. The agent watches ad performance and pauses ads that fall below the limit. Option B is a content task and not the job of this agent. Option A is wrong because the agent stops weak ads and does not buy more space.

**Giải thích (Tiếng Việt):**
**Dịch đề bài:**
Agent **Paid Media Optimization** làm việc gì?

**Thuật ngữ trong đề:**
- threshold = ngưỡng, mức tối thiểu đã đặt trước

**Vì sao chọn "Tạm dừng quảng cáo rơi xuống dưới ngưỡng đã đặt":**
- Bạn đặt **ngưỡng**, agent dừng quảng cáo yếu.

**Vì sao loại các phương án khác:**
- "Mua thêm quảng cáo khi kết quả tốt": Agent này chỉ dừng quảng cáo yếu.
- "Viết lại nội dung quảng cáo khi ít lượt bấm": Đây là việc soạn nội dung.

**Ví dụ dễ hiểu:** Cầu dao tự ngắt khi dòng điện vượt mức an toàn.

**Ghi nhớ khi thi:** Paid Media Optimization = **dưới ngưỡng thì pause**.

📚 **Tài liệu:** [Help: Agents and Data Usage](https://help.salesforce.com/s/articleView?id=mktg.mc_mi_agents_and_data_usage.htm&language=en_US&type=5)

---

### **Question 3**
*Marketing Analytics: MPI and MI · Kịch bản*

**Câu hỏi:**
*(Single choice)*
An agency manages 2,400 accounts on one ad platform and wants to load all of them into Marketing Intelligence.
What does the consultant need to plan?

**Các phương án:**
* **A.** At least three pipelines, because one pipeline takes up to 1,000 ad accounts
* **B.** One pipeline for each account, because a pipeline takes one ad account only
* **C.** A single pipeline, because the number of ad accounts per pipeline is not limited

**Đáp án đúng:** **A. At least three pipelines, because one pipeline takes up to 1,000 ad accounts**

**Giải thích:**
Option A is correct. With a limit of 1,000 ad accounts per pipeline, 2,400 accounts need three pipelines. Option C ignores the documented limit. Option B would create 2,400 pipelines for no reason.

**Giải thích (Tiếng Việt):**
**Dịch đề bài:**
Một agency quản lý **2.400 tài khoản** trên một nền tảng quảng cáo và muốn đưa hết vào Marketing Intelligence. Cần lên kế hoạch thế nào?

**Vì sao chọn "Ít nhất ba pipeline, vì mỗi pipeline nhận tối đa 1.000 tài khoản":**
- 2.400 ÷ 1.000 = 2,4 → **làm tròn lên 3**.

**Vì sao loại các phương án khác:**
- "Mỗi tài khoản một pipeline": Không cần, một pipeline nhận được rất nhiều tài khoản.
- "Một pipeline, vì không giới hạn": Tài liệu ghi rõ giới hạn **1.000**.

**Ví dụ dễ hiểu:** Xe 1.000 chỗ, khách 2.400 người: phải gọi ba xe.

**Ghi nhớ khi thi:** **1.000 ad account / pipeline**.

📚 **Tài liệu:** [Help: Limits in Marketing Intelligence](https://help.salesforce.com/s/articleView?id=mktg.mc_mi_limits.htm&language=en_US&type=5)

---

### **Question 4**
*Marketing Analytics: MPI and MI · Kịch bản*

**Câu hỏi:**
*(Single choice)*
A client on Marketing Cloud Next Growth asks whether using the Marketing Performance Intelligence dashboards will cost anything beyond the edition price.
What is the correct answer?

**Các phương án:**
* **A.** There is no cost at all, because included features never use credits
* **B.** There is a separate license, because only the Advanced edition includes MPI
* **C.** There is no separate license, but the dashboards consume Data 360 credits

**Đáp án đúng:** **C. There is no separate license, but the dashboards consume Data 360 credits**

**Giải thích:**
Option C is correct. MPI is included in Growth and Advanced, and it still uses Data 360 credits. Option A confuses "included" with "free of any usage". Option B is wrong because Growth includes MPI too.

**Giải thích (Tiếng Việt):**
**Dịch đề bài:**
Khách dùng **Marketing Cloud Next Growth** hỏi: dùng dashboard **MPI** có **tốn thêm gì ngoài giá edition** không?

**Vì sao chọn "Không cần license riêng, nhưng dashboard dùng credit Data 360":**
- MPI **có sẵn** trong Growth và Advanced, nhưng vẫn **tiêu credit**.

**Vì sao loại các phương án khác:**
- "Hoàn toàn không tốn gì": "Có sẵn" không có nghĩa là không dùng credit.
- "Phải mua license vì chỉ Advanced mới có MPI": Growth cũng có MPI.

**Ví dụ dễ hiểu:** Phòng khách sạn có sẵn máy lạnh, nhưng bật lên vẫn tốn điện.

**Ghi nhớ khi thi:** **Included ≠ miễn phí hoàn toàn**: MPI vẫn dùng credit Data 360.

📚 **Tài liệu:** [Help: Set Up Marketing Performance Intelligence](https://help.salesforce.com/s/articleView?id=mktg.mktg_admin_marketing_performance.htm&language=en_US&type=5) · [Marketing analytics pricing](https://www.salesforce.com/marketing/analytics/pricing/)

---

### **Question 5**
*Ads, Budgets and Meridian · Khái niệm*

**Câu hỏi:**
*(Single choice)*
What kind of question is Meridian designed to answer?

**Các phương án:**
* **A.** Which campaign names do not follow the agreed pattern this week
* **B.** How much each channel added to sales over time, and how to split the next budget
* **C.** Which subject line a single customer is most likely to open tomorrow

**Đáp án đúng:** **B. How much each channel added to sales over time, and how to split the next budget**

**Giải thích:**
Option B is correct. Meridian is an open-source marketing mix model by Google that compares spending and results over many weeks. Option C is about one person and one message, which a mix model does not look at. Option A is the job of Data Guardian.

**Giải thích (Tiếng Việt):**
**Dịch đề bài:**
**Meridian** được làm ra để trả lời loại câu hỏi nào?

**Thuật ngữ trong đề:**
- marketing mix model = mô hình ước tính đóng góp của từng kênh vào doanh số

**Vì sao chọn "Mỗi kênh đóng góp bao nhiêu vào doanh số, và chia ngân sách tới thế nào":**
- Là **marketing mix model** mã nguồn mở của Google.

**Vì sao loại các phương án khác:**
- "Tuần này tên campaign nào sai mẫu": Việc của Data Guardian.
- "Ngày mai một khách dễ mở tiêu đề nào": Mô hình nhìn **tổng thể theo tuần**, không nhìn từng người.

**Ví dụ dễ hiểu:** Nhìn cả mùa bóng để biết vị trí nào giúp đội thắng, không phải xem một cú sút.

**Ghi nhớ khi thi:** Meridian = **marketing mix model**, lập kế hoạch ngân sách.

📚 **Tài liệu:** [Help: Meridian](https://help.salesforce.com/s/articleView?id=mktg.mc_mi_meridian.htm&language=en_US&type=5)

---

### **Question 6**
*Marketing Analytics: MPI and MI · Kịch bản*

**Câu hỏi:**
*(Single choice)*
A manager wants to see in Marketing Intelligence whether new customers and regular customers react differently to the same campaign.
What should the consultant set up?

**Các phương án:**
* **A.** Segment Intelligence, with the connector to Salesforce CRM data
* **B.** Anchor Campaigns, with one anchor for each customer group
* **C.** Campaign Summaries, with a separate prompt for each customer group

**Đáp án đúng:** **A. Segment Intelligence, with the connector to Salesforce CRM data**

**Giải thích:**
Option A is correct. Segment Intelligence shows results per customer group and needs the CRM connection. Option C writes a short text about a campaign and does not split the results by group. Option B groups campaigns across channels, not customers.

**Giải thích (Tiếng Việt):**
**Dịch đề bài:**
Quản lý muốn xem trong Marketing Intelligence liệu **khách mới và khách quen phản ứng khác nhau** với cùng một campaign. Cần thiết lập gì?

**Vì sao chọn "Segment Intelligence, kèm connector tới dữ liệu CRM":**
- Xem kết quả **theo từng nhóm khách**, cần nối dữ liệu CRM.

**Vì sao loại các phương án khác:**
- "Anchor Campaigns, mỗi nhóm một anchor": Gộp **campaign**, không chia khách.
- "Campaign Summaries, mỗi nhóm một prompt": Chỉ viết tóm tắt bằng chữ.

**Ví dụ dễ hiểu:** Điểm trung bình cả lớp che mất chuyện nửa lớp giỏi, nửa lớp yếu.

**Ghi nhớ khi thi:** Kết quả theo **nhóm khách** → **Segment Intelligence** (cần CRM).

📚 **Tài liệu:** [Help: Marketing Intelligence in Marketing Cloud Next](https://help.salesforce.com/s/articleView?id=mktg.mc_mi_marketing_intelligence.htm&language=en_US&type=5) · [Marketing Intelligence product page](https://www.salesforce.com/marketing/analytics/)

---

### **Question 7**
*Einstein Predictions and Scoring · Kịch bản*

**Câu hỏi:**
*(Single choice)*
A company has the Professional edition of Marketing Cloud Engagement and expects all Einstein features to be there. They cannot be found in Setup.
What is the most likely reason?

**Các phương án:**
* **A.** In the Professional edition, Einstein starts after 90 days
* **B.** In the Professional edition, Einstein needs Data 360
* **C.** In the Professional edition, Einstein is an add-on

**Đáp án đúng:** **C. In the Professional edition, Einstein is an add-on**

**Giải thích:**
Option C is correct. With this edition Einstein has to be added to the contract. Option B is wrong because these features run on the data of Marketing Cloud Engagement itself. Option A confuses the recommended amount of history with availability: 90 days is the best amount of data, not a waiting period.

**Giải thích (Tiếng Việt):**
**Dịch đề bài:**
Công ty dùng **Marketing Cloud Engagement bản Professional**, nghĩ là có đủ tính năng Einstein, nhưng **không thấy trong Setup**. Lý do dễ xảy ra nhất là gì?

**Vì sao chọn "Ở bản Professional, Einstein là add-on":**
- Phải **mua thêm** vào hợp đồng.

**Vì sao loại các phương án khác:**
- "Ở bản Professional, Einstein chỉ chạy sau 90 ngày": 90 ngày là lượng dữ liệu tốt nhất, không phải thời gian chờ.
- "Ở bản Professional, Einstein cần Data 360": Các tính năng này chạy trên dữ liệu của chính Marketing Cloud Engagement.

**Ví dụ dễ hiểu:** Gói truyền hình cơ bản không có kênh bóng đá: phải mua thêm.

**Ghi nhớ khi thi:** MCE Professional → Einstein là **add-on**.

📚 **Tài liệu:** [Help: Einstein in Marketing Cloud Engagement: overview](https://help.salesforce.com/s/articleView?id=mktg.mc_ees_einstein_feature_overview.htm&language=en_US&type=5)

---

### **Question 8**
*Foundations and Product Names · Khái niệm*

**Câu hỏi:**
*(Single choice)*
What best describes the relationship between Intelligence tools and Agentforce?

**Các phương án:**
* **A.** Agentforce is the reporting part of Intelligence and is included in the same license
* **B.** Intelligence works out scores, reports and context; Agentforce reasons and carries out actions
* **C.** Intelligence only works after at least one Agentforce agent has been activated

**Đáp án đúng:** **B. Intelligence works out scores, reports and context; Agentforce reasons and carries out actions**

**Giải thích:**
Option B is correct. The two are separate: one produces insight, the other acts on it. Option A is wrong because they have separate licenses and separate ways of charging. Option C is wrong because dashboards and send time predictions work without any agent.

**Giải thích (Tiếng Việt):**
**Dịch đề bài:**
Câu nào mô tả đúng nhất **quan hệ giữa các công cụ Intelligence và Agentforce**?

**Vì sao chọn "Intelligence tính ra điểm số, báo cáo, ngữ cảnh; Agentforce suy luận và thực hiện":**
- Một bên **tìm ra**, một bên **làm**.

**Vì sao loại các phương án khác:**
- "Agentforce là phần báo cáo của Intelligence, chung license": License và cách tính tiền **tách riêng**.
- "Intelligence chỉ chạy khi đã bật một agent": Dashboard và dự đoán giờ gửi vẫn chạy khi không có agent.

**Ví dụ dễ hiểu:** Intelligence là người đọc bản đồ, Agentforce là người lái xe.

**Ghi nhớ khi thi:** Intelligence = **tính ra**; Agentforce = **làm**.

📚 **Tài liệu:** [Press release · Agentforce 360](https://www.salesforce.com/news/press-releases/2025/10/13/agentic-enterprise-announcement/) · [Help: AI in Marketing Cloud Next](https://help.salesforce.com/s/articleView?id=sf.mktg_einstein_main.htm&language=en_US&type=5) · [Agentforce pricing](https://www.salesforce.com/agentforce/pricing/)

---

### **Question 9**
*Marketing Analytics: MPI and MI · Khái niệm*

**Câu hỏi:**
*(Single choice)*
Which data does Marketing Performance Intelligence (MPI) report on?

**Các phương án:**
* **A.** First-party data from the company's own Marketing Cloud Next channels
* **B.** Cost and click data from Google Ads, Meta Ads and other ad platforms
* **C.** First-party data together with market data bought from other companies

**Đáp án đúng:** **A. First-party data from the company's own Marketing Cloud Next channels**

**Giải thích:**
Option A is correct. MPI shows campaign, content, goal, journey and ROI dashboards for first-party data. Option B needs Marketing Intelligence, because MPI has no ad connectors. Option C is wrong because MPI does not bring in data from other companies.

**Giải thích (Tiếng Việt):**
**Dịch đề bài:**
**Marketing Performance Intelligence (MPI)** báo cáo trên loại dữ liệu nào?

**Thuật ngữ trong đề:**
- first-party data = dữ liệu do chính công ty thu được từ kênh của mình

**Vì sao chọn "Dữ liệu first-party từ các kênh Marketing Cloud Next của công ty":**
- Có dashboard về **campaign, content, goals, journey, ROI**.

**Vì sao loại các phương án khác:**
- "Chi phí và lượt bấm từ Google Ads, Meta Ads": Phải có **Marketing Intelligence** mới lấy được.
- "First-party cộng dữ liệu thị trường mua ngoài": MPI không lấy dữ liệu bên ngoài.

**Ví dụ dễ hiểu:** MPI là sổ bán hàng của chính cửa hàng, không ghi chuyện ngoài phố.

**Ghi nhớ khi thi:** MPI = **chỉ first-party, không có connector quảng cáo**.

📚 **Tài liệu:** [Help: Compare MPI and MI](https://help.salesforce.com/s/articleView?id=mktg.mktg_marketing_performance_intelligence_compare.htm&language=en_US&type=5) · [Help: Set Up Marketing Performance Intelligence](https://help.salesforce.com/s/articleView?id=mktg.mktg_admin_marketing_performance.htm&language=en_US&type=5)

---

### **Question 10**
*Ads, Budgets and Meridian · Kịch bản*

**Câu hỏi:**
*(Single choice)*
Cloud Kicks advertises on Google Ads, Meta Ads and TikTok. It wants the Budget Reallocation agent to move money between all three.
What should the consultant point out?

**Các phương án:**
* **A.** The agent supports every platform that has a Marketing Intelligence connector
* **B.** The agent moves money only within one channel, so three agents are needed
* **C.** The agent supports Google Ads and Meta Ads only, so TikTok must be handled separately

**Đáp án đúng:** **C. The agent supports Google Ads and Meta Ads only, so TikTok must be handled separately**

**Giải thích:**
Option C is correct. As of December 2026, Budget Reallocation is a Beta for Google Ads and Meta Ads. Option A confuses reading data with changing budgets: a connector alone is not enough. Option B is wrong because the agent can propose changes within a channel and between channels.

**Giải thích (Tiếng Việt):**
**Dịch đề bài:**
Cloud Kicks quảng cáo trên **Google Ads, Meta Ads và TikTok**, muốn agent **Budget Reallocation** chuyển tiền qua lại giữa cả ba. Cần lưu ý gì?

**Vì sao chọn "Agent chỉ hỗ trợ Google Ads và Meta Ads, TikTok phải xử lý riêng":**
- Tính đến tháng 12/2026, agent còn là **Beta** và chỉ có hai nền tảng này.

**Vì sao loại các phương án khác:**
- "Hỗ trợ mọi nền tảng có connector": Connector để **đọc số liệu**, không có nghĩa là sửa được ngân sách.
- "Chỉ chuyển tiền trong một kênh": Agent đề xuất được cả **trong một kênh lẫn giữa các kênh**.

**Ví dụ dễ hiểu:** Xem được số dư ở ba ngân hàng, nhưng mới chuyển khoản được ở hai nơi.

**Ghi nhớ khi thi:** Budget Reallocation = **Google Ads + Meta Ads** (Beta).

📚 **Tài liệu:** [Help: Budget Reallocation (Beta)](https://help.salesforce.com/s/articleView?id=mktg.mc_mi_budget_reallocation_overview.htm&language=en_US&type=5)

---

### **Question 11**
*Marketing Agents, Cost and Release Status · Kịch bản*

**Câu hỏi:**
*(Single choice)*
A marketer asks the Data 360 Marketing Agent for "customers who bought recently". The agent creates a segment.
What should the marketer do before publishing it?

**Các phương án:**
* **A.** Check the conditions, because "recently" may not mean the same period to the agent
* **B.** Rewrite it in SQL, because segments made by the agent cannot be published
* **C.** Publish it right away, because the agent asks a data analyst to check each segment

**Đáp án đúng:** **A. Check the conditions, because "recently" may not mean the same period to the agent**

**Giải thích:**
Option A is correct. Plain words can be unclear, so the conditions and the size of the segment need a look. Option C is wrong because there is no such automatic review by a person. Option B is wrong because segments made by the agent can be published.

**Giải thích (Tiếng Việt):**
**Dịch đề bài:**
Marketer yêu cầu **Data 360 Marketing Agent** tìm **"khách mua gần đây"**, agent tạo ra một segment. **Trước khi publish** nên làm gì?

**Vì sao chọn "Kiểm tra điều kiện, vì "gần đây" có thể được hiểu khác":**
- Với bạn là 7 ngày, với agent có thể là 30 ngày.
- Xem luôn **số người** trong segment.

**Vì sao loại các phương án khác:**
- "Viết lại bằng SQL vì segment của agent không publish được": Publish được bình thường.
- "Publish ngay vì đã có chuyên viên dữ liệu kiểm tra": Không có bước kiểm tra tự động như vậy.

**Ví dụ dễ hiểu:** Nhờ người đi chợ mua "một ít rau": về nhà mới biết "một ít" là ba ký.

**Ghi nhớ khi thi:** Segment từ lời nói → **kiểm tra điều kiện và số lượng**.

📚 **Tài liệu:** [Help: Release note · Data 360 Marketing Agent](https://help.salesforce.com/s/articleView?id=release-notes.rn_cdp_2026_winter_marketing_agent_waterfall_realtime.htm&release=264&type=5)

---

### **Question 12**
*Marketing Agents, Cost and Release Status · Kịch bản*

**Câu hỏi:**
*(Single choice)*
A director wants to base next year's entire budget process on Budget Reallocation, which is marked as Beta in December 2026.
What should the consultant recommend?

**Các phương án:**
* **A.** Ignore it, because Beta features can be opened only by employees of Salesforce
* **B.** Test it with a small budget and keep the current process until it is generally available
* **C.** Move the whole process now, because a Beta feature does not change before its release

**Đáp án đúng:** **B. Test it with a small budget and keep the current process until it is generally available**

**Giải thích:**
Option B is correct. A Beta may be tried, but it can change or disappear, so nothing important should depend on it. Option C is wrong for the same reason. Option A is wrong because customers can try a Beta, often after accepting extra terms.

**Giải thích (Tiếng Việt):**
**Dịch đề bài:**
Giám đốc muốn dựa **toàn bộ quy trình ngân sách năm sau** vào **Budget Reallocation**, hiện là **Beta** (tháng 12/2026). Nên khuyên gì?

**Thuật ngữ trong đề:**
- Beta = bản thử nghiệm
- generally available (GA) = phát hành chính thức

**Vì sao chọn "Thử với ngân sách nhỏ và giữ quy trình hiện tại cho tới khi GA":**
- Beta **có thể thay đổi hoặc biến mất**.

**Vì sao loại các phương án khác:**
- "Bỏ qua, vì chỉ nhân viên Salesforce mở được": Khách hàng vẫn thử được, thường phải chấp nhận thêm điều khoản.
- "Chuyển hết ngay, vì Beta không đổi nữa": Ngược lại, Beta vẫn có thể đổi.

**Ví dụ dễ hiểu:** Quán mới khai trương thử thì ghé ăn, đừng đặt tiệc cưới ở đó.

**Ghi nhớ khi thi:** Beta → **thử nhỏ, đừng phụ thuộc**.

📚 **Tài liệu:** [Help: Budget Reallocation (Beta)](https://help.salesforce.com/s/articleView?id=mktg.mc_mi_budget_reallocation_overview.htm&language=en_US&type=5) · [Marketing Cloud · What’s New](https://www.salesforce.com/marketing/whats-new/)

---

### **Question 13**
*Ads, Budgets and Meridian · Kịch bản*

**Câu hỏi:**
*(Single choice)*
Data Guardian finds campaigns with wrong names on Google Ads and on LinkedIn. The team wants all of the names corrected.
What should they expect?

**Các phương án:**
* **A.** The agent can rename the campaigns on both platforms after approval
* **B.** The agent can rename the Google Ads campaigns after approval; LinkedIn is corrected by hand
* **C.** The agent only lists wrong names and cannot rename campaigns on any platform

**Đáp án đúng:** **B. The agent can rename the Google Ads campaigns after approval; LinkedIn is corrected by hand**

**Giải thích:**
Option B is correct. Data Guardian can rename campaigns on Google Ads and Meta Ads only. Option A goes too far, because LinkedIn is not supported for renaming. Option C does not go far enough, because renaming on Google Ads and Meta Ads is possible.

**Giải thích (Tiếng Việt):**
**Dịch đề bài:**
**Data Guardian** tìm thấy campaign đặt sai tên trên **Google Ads và LinkedIn**. Team muốn sửa hết. Kết quả sẽ thế nào?

**Vì sao chọn "Agent đổi tên được campaign Google Ads sau khi duyệt; LinkedIn phải sửa bằng tay":**
- Chỉ **Google Ads và Meta Ads** được đổi tên.

**Vì sao loại các phương án khác:**
- "Đổi tên được ở cả hai nền tảng": LinkedIn chưa được hỗ trợ.
- "Chỉ liệt kê, không đổi tên ở đâu cả": Vẫn đổi được trên Google Ads và Meta Ads.

**Ví dụ dễ hiểu:** Thầy giáo sửa được bài của lớp mình, còn bài lớp khác thì chỉ đánh dấu lỗi.

**Ghi nhớ khi thi:** Data Guardian đổi tên: **chỉ Google Ads + Meta Ads**.

📚 **Tài liệu:** [Help: Release note · Data Guardian](https://help.salesforce.com/s/articleView?id=release-notes.rn_mc_mi_data_guardian.htm&release=264&type=5)

---

### **Question 14**
*Einstein Predictions and Scoring · Khái niệm*

**Câu hỏi:**
*(Single choice)*
Which Einstein features are available from the Growth edition of Marketing Cloud Next?

**Các phương án:**
* **A.** Send Time Optimization and Metrics Guard
* **B.** Copy Insights and Content Selection
* **C.** Engagement Scoring and Engagement Frequency

**Đáp án đúng:** **A. Send Time Optimization and Metrics Guard**

**Giải thích:**
Option A is correct. Both are part of Growth and Advanced. Option C needs the Advanced edition. Option B names features of Marketing Cloud Engagement, which is a different product.

**Giải thích (Tiếng Việt):**
**Dịch đề bài:**
Tính năng Einstein nào **có từ edition Growth** của Marketing Cloud Next?

**Vì sao chọn "Send Time Optimization và Metrics Guard":**
- Có trong **cả Growth và Advanced**.

**Vì sao loại các phương án khác:**
- "Copy Insights và Content Selection": Tính năng của Marketing Cloud Engagement, sản phẩm khác.
- "Engagement Scoring và Engagement Frequency": **Chỉ có ở Advanced**.

**Ví dụ dễ hiểu:** Xe bản thường đã có định vị và cảm biến; bản cao cấp mới có thêm ghế massage.

**Ghi nhớ khi thi:** Growth: **giờ gửi + lọc lượt mở ảo**. Advanced: thêm **điểm + tần suất**.

📚 **Tài liệu:** [Help: AI in Marketing Cloud Next](https://help.salesforce.com/s/articleView?id=sf.mktg_einstein_main.htm&language=en_US&type=5)

---

### **Question 15**
*Foundations and Product Names · Kịch bản*

**Câu hỏi:**
*(Single choice)*
Cloud Kicks runs email in Marketing Cloud Next and buys ads on Google, Meta and TikTok. The marketing director wants one report that compares the results of all these channels.
Which product should the consultant recommend?

**Các phương án:**
* **A.** Marketing Performance Intelligence
* **B.** Intelligent Context
* **C.** Marketing Intelligence

**Đáp án đúng:** **C. Marketing Intelligence**

**Giải thích:**
Option C is correct. Marketing Intelligence has connectors for ad platforms and joins all channels in one data model. Option A covers only first-party channels and has no ad connectors. Option B prepares documents for AI and does not report on campaigns.

**Giải thích (Tiếng Việt):**
**Dịch đề bài:**
Cloud Kicks gửi email bằng Marketing Cloud Next và mua quảng cáo trên **Google, Meta, TikTok**. Giám đốc marketing muốn **một báo cáo so sánh tất cả các kênh**. Nên đề xuất sản phẩm nào?

**Vì sao chọn "Marketing Intelligence":**
- Có **connector tới các nền tảng quảng cáo** và gộp mọi kênh vào một mô hình dữ liệu chung.

**Vì sao loại các phương án khác:**
- "Marketing Performance Intelligence": Chỉ xem được các kênh của chính công ty, **không có connector quảng cáo**.
- "Intelligent Context": Dùng để chuẩn bị tài liệu cho AI, không phải báo cáo.

**Ví dụ dễ hiểu:** MPI là sổ bán hàng của riêng cửa hàng; MI là sổ gộp cả tiền thuê biển quảng cáo ngoài phố.

**Ghi nhớ khi thi:** Có **quảng cáo trả tiền** → **MI**. Chỉ kênh của mình → MPI.

📚 **Tài liệu:** [Help: Marketing Intelligence in Marketing Cloud Next](https://help.salesforce.com/s/articleView?id=mktg.mc_mi_marketing_intelligence.htm&language=en_US&type=5) · [Help: Compare MPI and MI](https://help.salesforce.com/s/articleView?id=mktg.mktg_marketing_performance_intelligence_compare.htm&language=en_US&type=5)

---

### **Question 16**
*Marketing Analytics: MPI and MI · Kịch bản*

**Câu hỏi:**
*(Single choice)*
A company sends email and SMS from Marketing Cloud Next Advanced and buys no ads. It asks whether it should add Marketing Intelligence to measure its campaigns.
What is the best advice?

**Các phương án:**
* **A.** Buy Intelligence+, because the Advanced edition no longer includes any dashboards
* **B.** Start with the included MPI and look at MI again when paid ads become important
* **C.** Buy MI now, because MPI cannot show journeys or return on investment

**Đáp án đúng:** **B. Start with the included MPI and look at MI again when paid ads become important**

**Giải thích:**
Option B is correct. MPI covers first-party channels, and the main strength of MI is data from ad platforms. Option C is wrong because MPI has dashboards for journeys and ROI. Option A is wrong because MPI is part of both Growth and Advanced.

**Giải thích (Tiếng Việt):**
**Dịch đề bài:**
Công ty gửi email và SMS bằng **Marketing Cloud Next Advanced**, **không mua quảng cáo**. Có nên mua thêm Marketing Intelligence để đo campaign không?

**Vì sao chọn "Bắt đầu với MPI có sẵn, khi quảng cáo trở nên quan trọng thì xem lại MI":**
- MPI **đủ cho các kênh của mình**; MI mạnh ở dữ liệu quảng cáo.

**Vì sao loại các phương án khác:**
- "Mua Intelligence+ vì Advanced không còn dashboard": Sai, Advanced vẫn có MPI.
- "Mua MI ngay vì MPI không có journey và ROI": Sai, MPI **có** dashboard journey và ROI.

**Ví dụ dễ hiểu:** Nấu ăn cho hai người thì chưa cần bếp nhà hàng.

**Ghi nhớ khi thi:** **Không chạy quảng cáo → MPI là đủ**.

📚 **Tài liệu:** [Help: Compare MPI and MI](https://help.salesforce.com/s/articleView?id=mktg.mktg_marketing_performance_intelligence_compare.htm&language=en_US&type=5) · [Help: Set Up Marketing Performance Intelligence](https://help.salesforce.com/s/articleView?id=mktg.mktg_admin_marketing_performance.htm&language=en_US&type=5)

---

### **Question 17**
*Einstein Predictions and Scoring · Khái niệm*

**Câu hỏi:**
*(Single choice)*
What does Personalized Paths in Flow do?

**Các phương án:**
* **A.** AI splits people at random, so that all branches get the same number
* **B.** AI selects the branch of a journey for each person, based on the goal
* **C.** AI writes the content of each branch, so marketers prepare only the goal

**Đáp án đúng:** **B. AI selects the branch of a journey for each person, based on the goal**

**Giải thích:**
Option B is correct. The marketer builds the branches and the AI chooses the one that best serves the goal for each person. Option C is wrong because good content must still be prepared for every branch. Option A describes a random test split, not a personalized choice.

**Giải thích (Tiếng Việt):**
**Dịch đề bài:**
**Personalized Paths** trong Flow làm gì?

**Vì sao chọn "AI chọn nhánh journey cho từng người, dựa trên mục tiêu":**
- Bạn dựng các nhánh, **AI chọn nhánh hợp nhất**.

**Vì sao loại các phương án khác:**
- "AI chia ngẫu nhiên cho đều": Đó là chia để thử nghiệm, không phải cá nhân hóa.
- "AI viết nội dung từng nhánh": Bạn vẫn phải **chuẩn bị nội dung cho mọi nhánh**.

**Ví dụ dễ hiểu:** App bản đồ chọn đường cho từng tài xế, nhưng đường thì phải có người xây trước.

**Ghi nhớ khi thi:** Personalized Paths = **AI chọn nhánh**, không viết nội dung.

📚 **Tài liệu:** [Marketing Cloud · What’s New](https://www.salesforce.com/marketing/whats-new/)

---

### **Question 18**
*Marketing Analytics: MPI and MI · Khái niệm*

**Câu hỏi:**
*(Single choice)*
Which three items must be ready on the Prerequisites page before Marketing Intelligence is installed?

**Các phương án:**
* **A.** Data 360, Agentforce and Einstein Studio
* **B.** Tableau Next, Sales Cloud and Slack
* **C.** Data 360, Data Governance and Tableau Next

**Đáp án đúng:** **C. Data 360, Data Governance and Tableau Next**

**Giải thích:**
Option C is correct. Marketing Intelligence stores data in Data 360, uses Data Governance and shows dashboards with Tableau Next. Option A lists tools that other features use, for example Meridian in Einstein Studio. Option B leaves out Data 360, which is the base of the product.

**Giải thích (Tiếng Việt):**
**Dịch đề bài:**
Trước khi cài **Marketing Intelligence**, ba mục nào phải sẵn sàng ở trang **Prerequisites**?

**Vì sao chọn "Data 360, Data Governance và Tableau Next":**
- Dữ liệu nằm ở **Data 360**, dashboard hiển thị bằng **Tableau Next**.

**Vì sao loại các phương án khác:**
- "Data 360, Agentforce và Einstein Studio": Agentforce không nằm trong danh sách này; Einstein Studio dùng cho Meridian.
- "Tableau Next, Sales Cloud và Slack": Thiếu Data 360, là nền của cả sản phẩm.

**Ví dụ dễ hiểu:** Muốn mở quán phải có kho hàng, nội quy và quầy trưng bày.

**Ghi nhớ khi thi:** MI cần: **Data 360 + Data Governance + Tableau Next**.

📚 **Tài liệu:** [Help: Set Up Marketing Intelligence](https://help.salesforce.com/s/articleView?id=mktg.mc_mi_setup.htm&language=en_US&type=5)

---

### **Question 19**
*Einstein Predictions and Scoring · Kịch bản*

**Câu hỏi:**
*(Single choice)*
A company on Marketing Cloud Next Growth sees many unsubscribes and wants Einstein to find the right number of emails for each person.
What should the consultant tell them?

**Các phương án:**
* **A.** Metrics Guard fits the need, but it must be bought as an add-on
* **B.** Send Time Optimization fits the need, and it is included in Growth
* **C.** Engagement Frequency fits the need, but it requires the Advanced edition

**Đáp án đúng:** **C. Engagement Frequency fits the need, but it requires the Advanced edition**

**Giải thích:**
Option C is correct. Engagement Frequency estimates how many messages suit a person, and it is available only in Advanced. Option B chooses the hour, not the number of emails. Option A removes machine opens and clicks from reports, and it is included.

**Giải thích (Tiếng Việt):**
**Dịch đề bài:**
Công ty dùng **Marketing Cloud Next Growth** bị nhiều người hủy đăng ký, muốn Einstein tìm **số lượng email vừa đủ** cho từng người. Nên trả lời thế nào?

**Vì sao chọn "Engagement Frequency đúng nhu cầu, nhưng cần edition Advanced":**
- Tính năng này lo **gửi bao nhiêu là vừa**.

**Vì sao loại các phương án khác:**
- "Metrics Guard đúng nhu cầu, phải mua thêm": Nó lọc lượt mở do máy tạo, và đã có sẵn.
- "Send Time Optimization đúng nhu cầu, có sẵn trong Growth": Có sẵn thật, nhưng nó chọn **giờ gửi**, không chọn số lượng.

**Ví dụ dễ hiểu:** Hỏi "uống mấy ly nước một ngày" thì đừng trả lời "uống lúc mấy giờ".

**Ghi nhớ khi thi:** **Bao nhiêu** → Frequency (Advanced). **Mấy giờ** → Send Time.

📚 **Tài liệu:** [Help: AI in Marketing Cloud Next](https://help.salesforce.com/s/articleView?id=sf.mktg_einstein_main.htm&language=en_US&type=5)

---

### **Question 20**
*Foundations and Product Names · Khái niệm*

**Câu hỏi:**
*(Single choice)*
What is the current name of the product that was once called Datorama?

**Các phương án:**
* **A.** Marketing Cloud Intelligence
* **B.** Marketing Performance Intelligence
* **C.** Marketing Intelligence

**Đáp án đúng:** **A. Marketing Cloud Intelligence**

**Giải thích:**
Option A is correct. Datorama became Marketing Cloud Intelligence (MCI), a separate platform. Option B is the new name of Marketing Performance, the dashboards included in Marketing Cloud Next. Option C is a newer product built on Data 360 and Tableau Next.

**Giải thích (Tiếng Việt):**
**Dịch đề bài:**
Sản phẩm trước đây tên là **Datorama** hiện nay tên là gì?

**Vì sao chọn "Marketing Cloud Intelligence":**
- Viết tắt là **MCI**, một nền tảng riêng.

**Vì sao loại các phương án khác:**
- "Marketing Performance Intelligence": Tên mới của Marketing Performance, là bộ dashboard có sẵn trong Marketing Cloud Next.
- "Marketing Intelligence": Sản phẩm mới hơn, chạy trên Data 360 và Tableau Next.

**Ví dụ dễ hiểu:** Ba tên chỉ khác nhau một chữ, giống ba anh em cùng họ: phải gọi đủ tên mới đúng người.

**Ghi nhớ khi thi:** **Datorama → Marketing Cloud Intelligence (MCI)**.

📚 **Tài liệu:** [Marketing analytics pricing](https://www.salesforce.com/marketing/analytics/pricing/) · [Help: Marketing Intelligence in Marketing Cloud Next](https://help.salesforce.com/s/articleView?id=mktg.mc_mi_marketing_intelligence.htm&language=en_US&type=5)

---

### **Question 21**
*Marketing Agents, Cost and Release Status · Kịch bản*

**Câu hỏi:**
*(Single choice)*
A marketer built a segment for Agentic Campaigns and saved it. The data graph is current and the goal is linked to a conversion event, but the campaign agent cannot use the segment.
What should the marketer do?

**Các phương án:**
* **A.** Publish the segment
* **B.** Rename the segment
* **C.** Export the segment as a CSV file

**Đáp án đúng:** **A. Publish the segment**

**Giải thích:**
Option A is correct. Agentic Campaigns needs a published segment, and saving is not enough. Option B does not change the status of the segment. Option C is not part of the setup, because the agent reads the segment in Data 360.

**Giải thích (Tiếng Việt):**
**Dịch đề bài:**
Marketer đã tạo và **lưu** một segment cho **Agentic Campaigns**. Data graph đã cập nhật, goal đã nối với conversion event, nhưng **agent không dùng được segment**. Cần làm gì?

**Vì sao chọn "Publish segment":**
- Agentic Campaigns cần segment **đã publish**, chỉ lưu thì chưa đủ.

**Vì sao loại các phương án khác:**
- "Đổi tên segment": Không làm thay đổi trạng thái.
- "Xuất segment ra CSV": Agent đọc thẳng segment trong Data 360.

**Ví dụ dễ hiểu:** Viết xong bài mà để ở bản nháp thì chưa ai đọc được.

**Ghi nhớ khi thi:** Agentic Campaigns → segment phải **published**.

📚 **Tài liệu:** [Help: Release note · Agentic Campaigns](https://help.salesforce.com/s/articleView?id=release-notes.rn_mktg_agentforce_AMGA.htm&release=264&type=5) · [Trailhead · Configure Agentic Campaigns](https://trailhead.salesforce.com/content/learn/modules/agentic-campaigns/configure-agentic-campaigns)

---

### **Question 22**
*Ads, Budgets and Meridian · Kịch bản*

**Câu hỏi:**
*(Single choice)*
The legal team of a bank reviews the ad agents of Marketing Intelligence before a pilot. It asks what to check about data use.
What should the consultant mention?

**Các phương án:**
* **A.** These agents never process any data, because they work only with campaign names
* **B.** Beta features have no data terms, so a review can wait until general availability
* **C.** Data sent to these agents may be used to train models, so this must be cleared first

**Đáp án đúng:** **C. Data sent to these agents may be used to train models, so this must be cleared first**

**Giải thích:**
Option C is correct. Salesforce documents the data usage of these agents, and training of models can be part of it. Option A is wrong because the agents work with performance and budget data. Option B is wrong because Beta features often come with extra terms to accept first.

**Giải thích (Tiếng Việt):**
**Dịch đề bài:**
Phòng pháp chế của một ngân hàng xem xét các **agent quảng cáo của Marketing Intelligence** trước khi chạy thử. Về **cách dùng dữ liệu**, cần nói rõ điều gì?

**Vì sao chọn "Dữ liệu gửi cho agent có thể được dùng để train model, nên phải làm rõ trước":**
- Salesforce có trang tài liệu riêng về **data usage** của các agent này.

**Vì sao loại các phương án khác:**
- "Agent không xử lý dữ liệu nào": Agent dùng số liệu hiệu quả và ngân sách.
- "Beta không có điều khoản dữ liệu, để sau cũng được": Tính năng Beta thường có **thêm điều khoản** phải chấp nhận trước.

**Ví dụ dễ hiểu:** Trước khi gửi hồ sơ cho đối tác, phải đọc xem họ được phép dùng vào việc gì.

**Ghi nhớ khi thi:** Agent quảng cáo + dữ liệu nhạy cảm → **đọc data usage trước**.

📚 **Tài liệu:** [Help: Agents and Data Usage](https://help.salesforce.com/s/articleView?id=mktg.mc_mi_agents_and_data_usage.htm&language=en_US&type=5)

---

### **Question 23**
*Marketing Analytics: MPI and MI · Kịch bản*

**Câu hỏi:**
*(Single choice)*
At NTO, customers often see an ad, open an email a week later and then buy. The report credits only the email, and the ads look useless.
What should the consultant recommend?

**Các phương án:**
* **A.** Stop the ads, because the report shows that they bring no orders
* **B.** Use an attribution model that shares credit between several touchpoints
* **C.** Change to a new attribution model each month and keep the best result

**Đáp án đúng:** **B. Use an attribution model that shares credit between several touchpoints**

**Giải thích:**
Option B is correct. A model that looks only at the last step hides the part played by earlier contacts. Option A draws a conclusion from a one-sided view. Option C makes results impossible to compare, because each model shares the credit in a different way.

**Giải thích (Tiếng Việt):**
**Dịch đề bài:**
Khách của NTO thường **thấy quảng cáo, tuần sau mở email rồi mới mua**. Báo cáo chỉ ghi công cho email nên quảng cáo trông vô dụng. Nên đề xuất gì?

**Thuật ngữ trong đề:**
- attribution = cách chia công cho các điểm chạm
- touchpoint = điểm chạm

**Vì sao chọn "Dùng mô hình attribution chia công cho nhiều điểm chạm":**
- Chỉ tính bước cuối thì **che mất vai trò của bước đầu**.

**Vì sao loại các phương án khác:**
- "Dừng quảng cáo": Kết luận vội từ một cách tính lệch về bước cuối.
- "Mỗi tháng đổi mô hình, giữ kết quả đẹp nhất": Các tháng sẽ **không so sánh được** với nhau.

**Ví dụ dễ hiểu:** Chỉ khen người ghi bàn mà quên người chuyền bóng.

**Ghi nhớ khi thi:** Chọn **một** mô hình attribution và giữ nguyên.

📚 **Tài liệu:** [Help: Marketing Intelligence in Marketing Cloud Next](https://help.salesforce.com/s/articleView?id=mktg.mc_mi_marketing_intelligence.htm&language=en_US&type=5) · [Marketing Intelligence product page](https://www.salesforce.com/marketing/analytics/)

---

### **Question 24**
*Marketing Analytics: MPI and MI · Kịch bản*

**Câu hỏi:**
*(Single choice)*
A company does not use Sales Cloud and prefers not to deploy the Sales Data Kit while setting up Marketing Performance Intelligence.
What can the admin do instead?

**Các phương án:**
* **A.** Create one pipeline for each ad platform in use
* **B.** Map the bounce fields of Contact Point Email manually
* **C.** Skip the Marketing data kits as well and press Install

**Đáp án đúng:** **B. Map the bounce fields of Contact Point Email manually**

**Giải thích:**
Option B is correct. The setup allows either the Sales Data Kit or a manual mapping of the bounce fields. Option C is wrong because the Marketing data kits are the first step and stay necessary. Option A is part of the Marketing Intelligence setup.

**Giải thích (Tiếng Việt):**
**Dịch đề bài:**
Một công ty **không muốn deploy Sales Data Kit** khi thiết lập MPI. Admin có thể làm gì thay thế?

**Thuật ngữ trong đề:**
- bounce = email bị trả lại
- mapping = nối field nguồn với field đích

**Vì sao chọn "Tự map các field bounce của Contact Point Email":**
- Tài liệu cho chọn **một trong hai cách**.

**Vì sao loại các phương án khác:**
- "Tạo pipeline cho từng nền tảng quảng cáo": Đây là bước của Marketing Intelligence.
- "Bỏ luôn Marketing data kit rồi bấm Install": Marketing data kit là **bước đầu tiên, bắt buộc**.

**Ví dụ dễ hiểu:** Không mua bộ lắp sẵn thì tự vặn từng con ốc, kết quả như nhau.

**Ghi nhớ khi thi:** MPI: **Sales Data Kit hoặc map field bounce bằng tay**.

📚 **Tài liệu:** [Help: Set Up Marketing Performance Intelligence](https://help.salesforce.com/s/articleView?id=mktg.mktg_admin_marketing_performance.htm&language=en_US&type=5)

---

### **Question 25**
*Intelligent Context and Agent Memory · Khái niệm*

**Câu hỏi:**
*(Single choice)*
In Agent Memory of Agentforce, what happens when the memory of a user for one agent is full?

**Các phương án:**
* **A.** The agent stops until an admin deletes memories
* **B.** The new memory is moved to Marketing Intelligence
* **C.** The oldest memory is replaced by the new one

**Đáp án đúng:** **C. The oldest memory is replaced by the new one**

**Giải thích:**
Option C is correct. There is room for 50 memories per user and agent, and the oldest one makes way for a new one. Option A is wrong because the agent keeps working. Option B is wrong because Marketing Intelligence is a reporting product and does not store memories.

**Giải thích (Tiếng Việt):**
**Dịch đề bài:**
Với **Agent Memory của Agentforce**, chuyện gì xảy ra khi bộ nhớ của một người dùng với một agent **đã đầy**?

**Vì sao chọn "Memory cũ nhất bị thay bằng memory mới":**
- Có chỗ cho **50 memory** mỗi người dùng, mỗi agent.

**Vì sao loại các phương án khác:**
- "Agent dừng lại đợi admin xóa bớt": Agent vẫn chạy bình thường.
- "Memory mới chuyển sang Marketing Intelligence": MI là sản phẩm báo cáo, không lưu trí nhớ.

**Ví dụ dễ hiểu:** Kệ sách đủ 50 cuốn: thêm cuốn mới thì cất cuốn cũ nhất đi.

**Ghi nhớ khi thi:** Đầy 50 → **thay cái cũ nhất**.

📚 **Tài liệu:** [Help: Agent Memory Considerations (Agentforce)](https://help.salesforce.com/s/articleView?id=ai.agent_memory_manage_considerations.htm&language=en_US&type=5)

---

### **Question 26**
*Foundations and Product Names · Kịch bản*

**Câu hỏi:**
*(Single choice)*
Northern Trail Outfitters (NTO) wants its AI assistant to answer questions from long PDF product manuals. The answers often miss half of a table. A colleague suggests Context Intelligence.
Which tool fits this need?

**Các phương án:**
* **A.** Agent Memory of Data 360, because it stores the manuals as long-term facts
* **B.** Intelligent Context, because it tunes how documents are read and searched
* **C.** Context Intelligence, because it cuts PDF files into passages for the assistant

**Đáp án đúng:** **B. Intelligent Context, because it tunes how documents are read and searched**

**Giải thích:**
Option B is correct. Intelligent Context in Data 360 is the workspace for testing and improving how documents are read. Option C confuses two names: Context Intelligence is an announced Marketing Intelligence feature. Option A is wrong because Agent Memory keeps information from conversations, not product manuals.

**Giải thích (Tiếng Việt):**
**Dịch đề bài:**
NTO muốn trợ lý AI trả lời từ **file PDF hướng dẫn sản phẩm** dài, nhưng câu trả lời hay thiếu nửa bảng. Đồng nghiệp gợi ý Context Intelligence. Công cụ nào mới đúng?

**Vì sao chọn "Intelligent Context, vì nó tinh chỉnh cách đọc và tìm trong tài liệu":**
- Đây là nơi **thử và chỉnh cách cắt tài liệu** để AI tìm đúng đoạn.

**Vì sao loại các phương án khác:**
- "Agent Memory của Data 360, vì nó lưu tài liệu làm fact": Agent Memory nhớ **các lần trò chuyện**, không phải kho tài liệu.
- "Context Intelligence, vì nó cắt PDF thành đoạn": Nhầm tên. Context Intelligence thuộc Marketing Intelligence, không xử lý tài liệu.

**Ví dụ dễ hiểu:** Intelligent Context là người dạy trợ lý cách đọc sách; Agent Memory là cuốn sổ ghi khách đã nói gì.

**Ghi nhớ khi thi:** **Tài liệu** → Intelligent Context. **Trò chuyện** → Agent Memory.

📚 **Tài liệu:** [Help: Intelligent Context in Data 360](https://help.salesforce.com/s/articleView?id=data.c360_a_intelligent_context.htm&language=en_US&type=5) · [Help: Release note · Marketing Intelligence, Spring ’27](https://help.salesforce.com/s/articleView?id=release-notes.rn_mc_mi_marketing_intelligence.htm&release=266&type=5) · [Salesforce blog · Agent Context Engine](https://www.salesforce.com/blog/agent-context-engine-trusted-shared-context/)

---

### **Question 27**
*Einstein Predictions and Scoring · Khái niệm*

**Câu hỏi:**
*(Single choice)*
In Account Engagement, what does Einstein Behavior Scoring give to a sales team?

**Các phương án:**
* **A.** A score from 0 to 100 that shows how well a person's job title and industry fit the company
* **B.** A list of points per action, set by hand, that is the same for all prospects
* **C.** A score from 0 to 100 that shows how ready a person seems, based on engagement history

**Đáp án đúng:** **C. A score from 0 to 100 that shows how ready a person seems, based on engagement history**

**Giải thích:**
Option C is correct. The score comes from the activities stored in Engagement History. Option A describes fit, not behavior. Option B describes scoring with manual rules, while Behavior Scoring uses a model.

**Giải thích (Tiếng Việt):**
**Dịch đề bài:**
Trong Account Engagement, **Einstein Behavior Scoring** cho đội sales biết điều gì?

**Vì sao chọn "Điểm từ 0 đến 100 cho thấy một người sẵn sàng tới đâu, dựa trên lịch sử tương tác":**
- Lấy từ **Engagement History**.

**Vì sao loại các phương án khác:**
- "Điểm từ 0 đến 100 về mức hợp của chức vụ và ngành": Đó là **fit**, không phải hành vi.
- "Bảng điểm đặt bằng tay cho từng hành động": Đó là chấm theo quy tắc; Behavior Scoring dùng model.

**Ví dụ dễ hiểu:** Khách xem bảng giá hai lần đáng gọi trước khách mới đọc một bài blog.

**Ghi nhớ khi thi:** Behavior Scoring = **0–100, từ hành vi**.

📚 **Tài liệu:** [Help: Einstein Behavior Scoring considerations](https://help.salesforce.com/s/articleView?id=pardot_einstein_behavior_scoring_considerations.htm&language=en_US&type=5)

---

### **Question 28**
*Marketing Agents, Cost and Release Status · Kịch bản*

**Câu hỏi:**
*(Single choice)*
An agent request runs 5 standard actions. Each standard action uses 20 Flex Credits, and 100,000 Flex Credits have a list price of $500.
What is the list price of 1,000 such requests?

**Các phương án:**
* **A.** $100
* **B.** $50
* **C.** $500

**Đáp án đúng:** **C. $500**

**Giải thích:**
Option C is correct. One request uses 5 × 20 = 100 credits, so 1,000 requests use 100,000 credits, which cost $500. Option A counts one action per request instead of five. Option B is ten times too low.

**Giải thích (Tiếng Việt):**
**Dịch đề bài:**
Mỗi yêu cầu cho agent chạy **5 standard action**, mỗi action tốn **20 Flex Credit**. **100.000 credit có giá niêm yết 500 USD**. Vậy **1.000 yêu cầu** tốn bao nhiêu?

**Vì sao chọn "500 USD":**
- 5 × 20 = 100 credit mỗi yêu cầu.
- 100 × 1.000 = 100.000 credit = **500 USD**.

**Vì sao loại các phương án khác:**
- "100 USD": Tính nhầm mỗi yêu cầu chỉ có một action.
- "50 USD": Thấp hơn mười lần.

**Ví dụ dễ hiểu:** Mỗi lượt khách gọi năm món thì tính tiền năm món, không phải một.

**Ghi nhớ khi thi:** Chi phí agent = **số action × 20 credit × số yêu cầu**.

📚 **Tài liệu:** [Flex Credits rate card, 15 December 2026](https://www.salesforce.com/en-us/wp-content/uploads/sites/4/assets/pdf/agentforce/Flex-Credits-Rate-Card-12.15.2026.pdf) · [Agentforce pricing](https://www.salesforce.com/agentforce/pricing/)

---

### **Question 29**
*Foundations and Product Names · Kịch bản*

**Câu hỏi:**
*(Single choice)*
A small outdoor shop uses Marketing Cloud Next Growth and has no Agentforce agents. The owner believes that the Intelligence features are useless without an agent.
What should the consultant suggest first?

**Các phương án:**
* **A.** Buy Marketing Intelligence, because the included dashboards need an agent to load data
* **B.** Turn on Send Time Optimization and review the included MPI dashboards every week
* **C.** Wait until an agent is live, because Einstein predictions are delivered only by agents

**Đáp án đúng:** **B. Turn on Send Time Optimization and review the included MPI dashboards every week**

**Giải thích:**
Option B is correct. Both features come with the Growth edition and work without an agent. Option A is wrong because MPI does not need an agent, and a shop without ads has little use for Marketing Intelligence. Option C is wrong because send time predictions are used directly in a journey.

**Giải thích (Tiếng Việt):**
**Dịch đề bài:**
Một shop nhỏ dùng **Marketing Cloud Next Growth**, **chưa có agent nào**. Chủ shop nghĩ các tính năng Intelligence vô dụng nếu không có agent. Nên gợi ý làm gì trước?

**Vì sao chọn "Bật Send Time Optimization và xem dashboard MPI hằng tuần":**
- Cả hai **có sẵn từ Growth** và chạy **không cần agent**.

**Vì sao loại các phương án khác:**
- "Mua Marketing Intelligence vì dashboard có sẵn cần agent": MPI không cần agent.
- "Đợi có agent vì dự đoán của Einstein chỉ đi qua agent": Giờ gửi tốt nhất được dùng thẳng trong journey.

**Ví dụ dễ hiểu:** Có đồng hồ và sổ bán hàng thì dùng được ngay, không cần chờ thuê thêm nhân viên.

**Ghi nhớ khi thi:** **Dùng thứ đã có trước**: MPI + Send Time Optimization.

📚 **Tài liệu:** [Help: AI in Marketing Cloud Next](https://help.salesforce.com/s/articleView?id=sf.mktg_einstein_main.htm&language=en_US&type=5) · [Help: Set Up Marketing Performance Intelligence](https://help.salesforce.com/s/articleView?id=mktg.mktg_admin_marketing_performance.htm&language=en_US&type=5)

---

### **Question 30**
*Einstein Predictions and Scoring · Kịch bản*

**Câu hỏi:**
*(Single choice)*
Universal Containers started with Marketing Cloud Engagement three days ago and turned on Einstein Engagement Scoring. No scores appear.
What should the consultant explain?

**Các phương án:**
* **A.** Einstein needs at least 7 days of history, and 28 days are recommended
* **B.** Einstein needs at least 52 weeks of history, and two years are recommended
* **C.** Einstein needs no history, so the feature must be installed again

**Đáp án đúng:** **A. Einstein needs at least 7 days of history, and 28 days are recommended**

**Giải thích:**
Option A is correct. Three days are not enough; 90 days give the best results. Option B is the data requirement of Meridian. Option C is wrong because the predictions are based on past behavior.

**Giải thích (Tiếng Việt):**
**Dịch đề bài:**
Universal Containers mới dùng **Marketing Cloud Engagement được ba ngày**, đã bật Einstein Engagement Scoring nhưng **chưa thấy điểm**. Nên giải thích thế nào?

**Vì sao chọn "Einstein cần ít nhất 7 ngày dữ liệu, khuyên dùng 28 ngày":**
- Ba ngày là **chưa đủ**. Tốt nhất là 90 ngày.

**Vì sao loại các phương án khác:**
- "Cần ít nhất 52 tuần, khuyên dùng hai năm": Đây là yêu cầu của Meridian.
- "Không cần lịch sử, phải cài lại": Dự đoán dựa trên hành vi trước đây nên phải có dữ liệu.

**Ví dụ dễ hiểu:** Mới gặp ba ngày thì chưa đoán được thói quen của nhau.

**Ghi nhớ khi thi:** MCE Einstein: **7 tối thiểu, 28 khuyên dùng, 90 tốt nhất**.

📚 **Tài liệu:** [Help: Einstein in Marketing Cloud Engagement: overview](https://help.salesforce.com/s/articleView?id=mktg.mc_ees_einstein_feature_overview.htm&language=en_US&type=5) · [Help: Using Einstein in Marketing Cloud Engagement](https://help.salesforce.com/s/articleView?id=mktg.marketing_cloud_einstein.htm&language=en_US&type=5)

---

### **Question 31**
*Foundations and Product Names · Khái niệm*

**Câu hỏi:**
*(Single choice)*
How does Agent Memory of Data 360 differ from Agent Memory of Agentforce?

**Các phương án:**
* **A.** The Data 360 one is shared by several agents; the Agentforce one is turned on per agent
* **B.** They are one feature, shown under two names in two different Setup menus
* **C.** The Data 360 one stores only documents; the Agentforce one stores only campaign results

**Đáp án đúng:** **A. The Data 360 one is shared by several agents; the Agentforce one is turned on per agent**

**Giải thích:**
Option A is correct. Agent Memory of Data 360 is a shared memory that applications outside Salesforce can use too. Agent Memory of Agentforce is a separate feature that is switched on for each agent. Option C describes neither feature. Option B is wrong because they have different setup, limits and release status.

**Giải thích (Tiếng Việt):**
**Dịch đề bài:**
**Agent Memory của Data 360** khác **Agent Memory của Agentforce** ở điểm nào?

**Vì sao chọn "Bản Data 360 dùng chung cho nhiều agent; bản Agentforce bật cho từng agent":**
- Bản Data 360 dùng được cả cho trợ lý **ngoài Salesforce**.

**Vì sao loại các phương án khác:**
- "Là một tính năng với hai tên": Cách thiết lập, giới hạn và trạng thái phát hành đều khác.
- "Một bên chỉ lưu tài liệu, một bên chỉ lưu kết quả campaign": Cả hai đều không phải như vậy.

**Ví dụ dễ hiểu:** Một bên là sổ chung cả phòng cùng đọc, bên kia là sổ tay riêng của từng nhân viên.

**Ghi nhớ khi thi:** Data 360 = **dùng chung**; Agentforce = **từng agent**.

📚 **Tài liệu:** [Salesforce blog · Agent Context Engine](https://www.salesforce.com/blog/agent-context-engine-trusted-shared-context/) · [Help: Release note · Agent Memory](https://help.salesforce.com/s/articleView?id=release-notes.rn_einstein_agent_memory.htm&release=264&type=5) · [Help: Agent Memory Considerations (Agentforce)](https://help.salesforce.com/s/articleView?id=ai.agent_memory_manage_considerations.htm&language=en_US&type=5)

---

### **Question 32**
*Marketing Agents, Cost and Release Status · Kịch bản*

**Câu hỏi:**
*(Single choice)*
A campaign at NTO has three flows. A marketer uses Generate Campaign Insights and reports the result as the result of the whole campaign.
What is the problem?

**Các phương án:**
* **A.** The summary covers only campaigns older than one year
* **B.** The summary covers only the first flow of the campaign
* **C.** The summary covers only campaigns with paid ads

**Đáp án đúng:** **B. The summary covers only the first flow of the campaign**

**Giải thích:**
Option B is correct. Generate Campaign Insights looks at the first flow, so the other two must be checked separately. Option C and Option A name limits that do not exist for this action.

**Giải thích (Tiếng Việt):**
**Dịch đề bài:**
Một campaign của NTO có **ba flow**. Marketer dùng **Generate Campaign Insights** rồi báo cáo đó là kết quả của **cả campaign**. Vấn đề ở đâu?

**Vì sao chọn "Bản tóm tắt chỉ xem flow đầu tiên của campaign":**
- Hai flow còn lại phải **tự kiểm tra riêng**.

**Vì sao loại các phương án khác:**
- "Chỉ xem campaign cũ hơn một năm": Không có giới hạn này.
- "Chỉ xem campaign có quảng cáo": Không có giới hạn này.

**Ví dụ dễ hiểu:** Đọc chương một rồi kể lại như đã đọc cả cuốn.

**Ghi nhớ khi thi:** Generate Campaign Insights = **chỉ flow đầu tiên**.

📚 **Tài liệu:** [Help: Generate Campaign Insights](https://help.salesforce.com/s/articleView?id=ai.agent_ref_generate_campaign_insights.htm&language=en_US&type=5)

---

### **Question 33**
*Marketing Analytics: MPI and MI · Kịch bản*

**Câu hỏi:**
*(Single choice)*
An admin at Universal Containers has installed the data kits for Marketing Performance Intelligence, but is not able to press Install.
What should be checked first?

**Các phương án:**
* **A.** Whether at least 52 weeks of campaign data are stored in Data 360
* **B.** Whether the admin has both Data Cloud Architect and Marketing Cloud Admin
* **C.** Whether the admin has a Marketing Intelligence permission set group

**Đáp án đúng:** **B. Whether the admin has both Data Cloud Architect and Marketing Cloud Admin**

**Giải thích:**
Option B is correct. The person who installs MPI needs both permission sets. Option C belongs to Marketing Intelligence, a different product. Option A is a data requirement of Meridian and has nothing to do with installing MPI.

**Giải thích (Tiếng Việt):**
**Dịch đề bài:**
Admin của Universal Containers đã cài data kit cho **MPI** nhưng **không bấm Install được**. Cần kiểm tra gì trước?

**Vì sao chọn "Admin đã có cả Data Cloud Architect và Marketing Cloud Admin chưa":**
- Người cài MPI cần **cả hai quyền**.

**Vì sao loại các phương án khác:**
- "Data 360 đã có 52 tuần dữ liệu chưa": Đây là yêu cầu của Meridian.
- "Admin có permission set group của Marketing Intelligence chưa": Đó là quyền của sản phẩm khác.

**Ví dụ dễ hiểu:** Két có hai ổ khóa: thiếu một chìa thì không mở được.

**Ghi nhớ khi thi:** Cài MPI = **Data Cloud Architect + Marketing Cloud Admin**.

📚 **Tài liệu:** [Help: Set Up Marketing Performance Intelligence](https://help.salesforce.com/s/articleView?id=mktg.mktg_admin_marketing_performance.htm&language=en_US&type=5)

---

### **Question 34**
*Marketing Analytics: MPI and MI · Kịch bản*

**Câu hỏi:**
*(Single choice)*
A marketing manager at Cloud Kicks only needs to read the Marketing Performance Intelligence dashboards.
Which access should the admin give?

**Các phương án:**
* **A.** Tableau Next Included App Business User and Marketing Cloud Manager
* **B.** Data Cloud Architect and Marketing Cloud Admin
* **C.** MI Marketing Manager and Marketing Goals Approvals

**Đáp án đúng:** **A. Tableau Next Included App Business User and Marketing Cloud Manager**

**Giải thích:**
Option A is correct. A reader needs these two permissions, and one alone is not enough. Option B is the access for the person who installs MPI and gives far more rights than needed. Option C combines a Marketing Intelligence role with the approval permission of Agentic Campaigns.

**Giải thích (Tiếng Việt):**
**Dịch đề bài:**
Một marketing manager chỉ cần **đọc** dashboard **MPI**. Admin nên cấp quyền nào?

**Vì sao chọn "Tableau Next Included App Business User và Marketing Cloud Manager":**
- Người đọc cần **đủ cả hai**, thiếu một là chưa xem được trọn vẹn.

**Vì sao loại các phương án khác:**
- "Data Cloud Architect và Marketing Cloud Admin": Quyền của **người cài đặt**, quá rộng cho người chỉ đọc.
- "MI Marketing Manager và Marketing Goals Approvals": Một quyền của MI, một quyền duyệt của Agentic Campaigns.

**Ví dụ dễ hiểu:** Khách vào xem phim cần vé và số ghế, không cần chìa khóa phòng máy.

**Ghi nhớ khi thi:** Đọc MPI = **Tableau Next Included App Business User + Marketing Cloud Manager**.

📚 **Tài liệu:** [Help: Set Up Marketing Performance Intelligence](https://help.salesforce.com/s/articleView?id=mktg.mktg_admin_marketing_performance.htm&language=en_US&type=5)

---

### **Question 35**
*Marketing Analytics: MPI and MI · Kịch bản*

**Câu hỏi:**
*(Single choice)*
At NTO, the Marketing Performance Intelligence dashboards are empty for every user, although all permissions are correct. The admin finds out that MPI was installed before Winter '26.
What should the admin do?

**Các phương án:**
* **A.** Uninstall the old version, install MPI again and assign access again
* **B.** Deploy the Sales Data Kit twice so that the old dashboards are replaced
* **C.** Keep the old version and only refresh the semantic data model

**Đáp án đúng:** **A. Uninstall the old version, install MPI again and assign access again**

**Giải thích:**
Option A is correct. Permissions are ruled out, and an installation from before Winter '26 has to be removed and installed again, so it helps to write down who has access first. Option C and Option B do not replace the old installation.

**Giải thích (Tiếng Việt):**
**Dịch đề bài:**
Ở NTO, dashboard **MPI bị trống với mọi người dùng**, dù quyền đã đúng. Admin phát hiện MPI được **cài từ trước Winter '26**. Admin nên làm gì?

**Vì sao chọn "Gỡ bản cũ, cài lại MPI và cấp quyền lại":**
- Bản cài trước Winter '26 **phải cài lại**.
- Trước khi gỡ nên ghi lại ai đang có quyền.

**Vì sao loại các phương án khác:**
- "Deploy Sales Data Kit hai lần": Data kit không thay thế dashboard cũ.
- "Giữ bản cũ, chỉ làm mới semantic data model": Không thay được bản đã cài.

**Ví dụ dễ hiểu:** Ứng dụng quá cũ không tự cập nhật được: phải xóa đi rồi cài lại.

**Ghi nhớ khi thi:** MPI trước Winter '26 → **gỡ rồi cài lại**.

📚 **Tài liệu:** [Help: Set Up Marketing Performance Intelligence](https://help.salesforce.com/s/articleView?id=mktg.mktg_admin_marketing_performance.htm&language=en_US&type=5)

---

### **Question 36**
*Einstein Predictions and Scoring · Kịch bản*

**Câu hỏi:**
*(Single choice)*
After Metrics Guard is turned on, the reported open rate at NTO falls from 42% to 30%. The number of orders stays the same. The manager is worried.
What is the most likely explanation?

**Các phương án:**
* **A.** Fewer emails are delivered, because Metrics Guard blocks suspicious addresses
* **B.** Opens made by machines are no longer counted, so the rate is more realistic
* **C.** Customers lost interest, because Metrics Guard changes the sending time

**Đáp án đúng:** **B. Opens made by machines are no longer counted, so the rate is more realistic**

**Giải thích:**
Option B is correct. Metrics Guard leaves out opens and clicks created by mail apps and security programs. Stable orders support this reading. Option A is wrong because it does not block delivery. Option C is wrong because the sending time belongs to Send Time Optimization.

**Giải thích (Tiếng Việt):**
**Dịch đề bài:**
Sau khi bật **Metrics Guard**, tỷ lệ mở của NTO **giảm từ 42% xuống 30%**, còn **số đơn hàng không đổi**. Lý do dễ xảy ra nhất là gì?

**Vì sao chọn "Lượt mở do máy tạo không còn được tính, nên tỷ lệ sát thực tế hơn":**
- Một số app mail và phần mềm bảo mật **tự mở email**.
- Đơn hàng không đổi cho thấy khách thật vẫn như cũ.

**Vì sao loại các phương án khác:**
- "Ít email được gửi tới hơn vì địa chỉ đáng ngờ bị chặn": Metrics Guard không chặn việc gửi.
- "Khách mất hứng vì giờ gửi bị đổi": Giờ gửi là việc của Send Time Optimization.

**Ví dụ dễ hiểu:** Đếm khách vào quán mà thôi không đếm con mèo đi qua cửa: số giảm nhưng đúng hơn.

**Ghi nhớ khi thi:** Bật Metrics Guard → open rate **giảm nhưng thật hơn**.

📚 **Tài liệu:** [Help: AI in Marketing Cloud Next](https://help.salesforce.com/s/articleView?id=sf.mktg_einstein_main.htm&language=en_US&type=5)

---

### **Question 37**
*Foundations and Product Names · Kịch bản*

**Câu hỏi:**
*(Single choice)*
Universal Containers has used Marketing Cloud Intelligence (MCI) for years. The team heard that Marketing Intelligence "replaces" it and fears a forced migration.
What should the consultant explain?

**Các phương án:**
* **A.** MCI stops working as soon as Marketing Intelligence is installed in the same company
* **B.** MCI was renamed Marketing Intelligence, so its dashboards already run on Data 360
* **C.** Salesforce states no plan to end MCI, and Intelligence+ lets a customer use both products

**Đáp án đúng:** **C. Salesforce states no plan to end MCI, and Intelligence+ lets a customer use both products**

**Giải thích:**
Option C is correct. MCI is still supported and Intelligence+ covers both products side by side. Option A is wrong because the two are separate platforms. Option B is wrong because Marketing Intelligence is a different, newer product and not a new name for MCI.

**Giải thích (Tiếng Việt):**
**Dịch đề bài:**
Universal Containers dùng **MCI** nhiều năm. Team nghe nói Marketing Intelligence sẽ **"thay thế"** MCI và sợ bị buộc phải chuyển. Consultant nên giải thích thế nào?

**Vì sao chọn "Salesforce không có kế hoạch ngừng MCI, và Intelligence+ cho dùng cả hai":**
- MCI vẫn được hỗ trợ.
- Muốn dùng thêm sản phẩm mới thì có gói **Intelligence+**.

**Vì sao loại các phương án khác:**
- "MCI ngừng chạy ngay khi cài Marketing Intelligence": Hai nền tảng tách biệt, cài cái này không tắt cái kia.
- "MCI đã đổi tên thành Marketing Intelligence": Đây là hai sản phẩm khác nhau, không phải đổi tên.

**Ví dụ dễ hiểu:** Hãng ra mẫu xe mới nhưng vẫn bảo hành mẫu cũ; bạn có thể giữ cả hai trong gara.

**Ghi nhớ khi thi:** Đừng nói "MI thay thế Datorama". Dùng cả hai → **Intelligence+**.

📚 **Tài liệu:** [Marketing analytics pricing](https://www.salesforce.com/marketing/analytics/pricing/)

---

### **Question 38**
*Einstein Predictions and Scoring · Khái niệm*

**Câu hỏi:**
*(Single choice)*
In Marketing Cloud Engagement, when does Einstein Content Selection choose the image or block that a person sees?

**Các phương án:**
* **A.** When the monthly report is created
* **B.** When the marketer saves the email
* **C.** When the person opens the email

**Đáp án đúng:** **C. When the person opens the email**

**Giải thích:**
Option C is correct. The choice is made at open time, so it can reflect recent information. Option B is too early: at that point the marketer only provides the possible contents. Option A has nothing to do with showing an email.

**Giải thích (Tiếng Việt):**
**Dịch đề bài:**
Trong Marketing Cloud Engagement, **Einstein Content Selection** chọn ảnh hoặc khối nội dung cho khách **vào lúc nào**?

**Vì sao chọn "Khi khách mở email":**
- Chọn **lúc mở** nên nội dung có thể mới nhất.

**Vì sao loại các phương án khác:**
- "Khi tạo báo cáo hằng tháng": Không liên quan tới việc hiển thị email.
- "Khi marketer lưu email": Lúc này mới chỉ đưa ra các nội dung để chọn.

**Ví dụ dễ hiểu:** Đầu bếp chỉ chọn món khi khách đã ngồi vào bàn.

**Ghi nhớ khi thi:** Content Selection = chọn **lúc mở email**.

📚 **Tài liệu:** [Help: Einstein in Marketing Cloud Engagement: overview](https://help.salesforce.com/s/articleView?id=mktg.mc_ees_einstein_feature_overview.htm&language=en_US&type=5) · [Help: Using Einstein in Marketing Cloud Engagement](https://help.salesforce.com/s/articleView?id=mktg.marketing_cloud_einstein.htm&language=en_US&type=5)

---

### **Question 39**
*Einstein Predictions and Scoring · Khái niệm*

**Câu hỏi:**
*(Single choice)*
In the rule-based scoring of Marketing Cloud Next, what is the difference between an Engagement score and a Fit score?

**Các phương án:**
* **A.** Engagement is used for accounts; Fit is used for individuals
* **B.** Engagement rates what a person does; Fit rates who the person is
* **C.** Engagement is calculated by AI; Fit is entered by a sales person

**Đáp án đúng:** **B. Engagement rates what a person does; Fit rates who the person is**

**Giải thích:**
Option B is correct. Actions such as opening or visiting count for Engagement, while details such as job or industry count for Fit. Option C is wrong because both follow rules set by the team. Option A is wrong because scores can be used for Unified Individuals and accounts.

**Giải thích (Tiếng Việt):**
**Dịch đề bài:**
Trong phần **chấm điểm theo quy tắc** của Marketing Cloud Next, điểm **Engagement** khác điểm **Fit** ở đâu?

**Vì sao chọn "Engagement chấm việc khách làm; Fit chấm khách là ai":**
- Engagement: mở mail, vào web. Fit: **chức vụ, ngành nghề**.

**Vì sao loại các phương án khác:**
- "Engagement cho account; Fit cho cá nhân": Điểm dùng được cho cả cá nhân và account.
- "Engagement do AI tính; Fit do sales nhập": Cả hai theo **quy tắc do team đặt ra**, không phải AI.

**Ví dụ dễ hiểu:** Tuyển người: Fit là hồ sơ, Engagement là mức nhiệt tình khi phỏng vấn.

**Ghi nhớ khi thi:** Engagement = **làm gì**; Fit = **là ai**.

📚 **Tài liệu:** [Help: Score People and Accounts](https://help.salesforce.com/s/articleView?id=mktg.mktg_data_scoring_parent.htm&language=en_US&type=5)

---

### **Question 40**
*Foundations and Product Names · Kịch bản*

**Câu hỏi:**
*(Single choice)*
In the first meeting, a client says: "We already have Intelligence." The consultant must find out which product the client means.
What is the best next step?

**Các phương án:**
* **A.** Assume it is Marketing Intelligence, because it is the newest of the products
* **B.** Ask where they open it, whether it shows ads, and which exact name is in the contract
* **C.** Ask how many emails they send each month, because the product depends on the volume

**Đáp án đúng:** **B. Ask where they open it, whether it shows ads, and which exact name is in the contract**

**Giải thích:**
Option B is correct. Several products share the word, and the place, the ad data and the contract name tell them apart. Option A is a guess that can be wrong: it may be MPI or MCI. Option C is wrong because email volume does not identify the product.

**Giải thích (Tiếng Việt):**
**Dịch đề bài:**
Trong buổi họp đầu, khách nói: **"Chúng tôi đã có Intelligence rồi."** Consultant cần biết khách đang nói tới sản phẩm nào. Bước tiếp theo tốt nhất là gì?

**Vì sao chọn "Hỏi mở nó ở đâu, có số liệu quảng cáo không, và tên chính xác trong hợp đồng":**
- Ba câu này đủ để **phân biệt MPI, MI và MCI**.

**Vì sao loại các phương án khác:**
- "Coi như là Marketing Intelligence vì mới nhất": Đoán mò. Có thể là MPI hoặc MCI.
- "Hỏi số email mỗi tháng": Số email không cho biết đang dùng sản phẩm nào.

**Ví dụ dễ hiểu:** Khách nói "tôi đi xe Honda": phải hỏi thêm là xe máy hay ô tô.

**Ghi nhớ khi thi:** Nghe chữ "Intelligence" → **hỏi tên đầy đủ**.

📚 **Tài liệu:** [Help: Compare MPI and MI](https://help.salesforce.com/s/articleView?id=mktg.mktg_marketing_performance_intelligence_compare.htm&language=en_US&type=5) · [Marketing analytics pricing](https://www.salesforce.com/marketing/analytics/pricing/)

---

### **Question 41**
*Intelligent Context and Agent Memory · Khái niệm*

**Câu hỏi:**
*(Single choice)*
In Agent Memory of Data 360, how do preferences differ from facts?

**Các phương án:**
* **A.** Preferences are kept without an end date; facts are deleted after each chat
* **B.** Preferences grow stronger or fade over time; facts are kept without an end date
* **C.** Preferences are typed in by marketers; facts are bought from data providers

**Đáp án đúng:** **B. Preferences grow stronger or fade over time; facts are kept without an end date**

**Giải thích:**
Option B is correct. A preference gains weight when it comes up again and slowly loses weight when it does not. A fact, such as family size, stays. Option A is wrong on both sides. Option C is wrong because both are taken from conversations.

**Giải thích (Tiếng Việt):**
**Dịch đề bài:**
Trong Agent Memory của Data 360, **preference** khác **fact** ở điểm nào?

**Thuật ngữ trong đề:**
- preference = sở thích
- fact = thông tin ít thay đổi

**Vì sao chọn "Preference mạnh lên hoặc mờ dần theo thời gian; fact được giữ không thời hạn":**
- Sở thích **có thể đổi**; số người trong nhà thì ít đổi.

**Vì sao loại các phương án khác:**
- "Preference giữ mãi; fact bị xóa sau mỗi lần chat": Sai cả hai vế.
- "Preference do marketer nhập; fact mua từ bên ngoài": Cả hai đều rút ra từ **cuộc trò chuyện**.

**Ví dụ dễ hiểu:** "Nhà bốn người" thì nhớ luôn; "đang mê ba lô nhẹ" thì sang năm có thể đã khác.

**Ghi nhớ khi thi:** Fact **ở lại**; preference **mạnh lên hoặc mờ đi**.

📚 **Tài liệu:** [Agent Memory of Data 360 · Developer guide](https://developer.salesforce.com/docs/data/agentic-memory-context/guide/agentic-memory-context-home.md) · [SFMC Tips #422 · Custom Memory Categories](https://medium.com/@marketingcloudtips/agentforce-remember-custom-information-with-custom-memory-categories-f2b8e3fcc011)

---

### **Question 42**
*Intelligent Context and Agent Memory · Kịch bản*

**Câu hỏi:**
*(Single choice)*
NTO has tested and activated an Intelligent Context configuration, and the search index is ready. The agent still does not use the documents in its answers.
Which step is most likely missing?

**Các phương án:**
* **A.** The index has not been connected to the agent through a data library
* **B.** The documents have not been sent to the agent through the GetContext API
* **C.** The sample files have not been marked as approved by a marketing manager

**Đáp án đúng:** **A. The index has not been connected to the agent through a data library**

**Giải thích:**
Option A is correct. After activation, the index must be connected to the agent by using a data library. Option C is not a step of the process. Option B mixes in Agent Memory: the GetContext API returns memory and customer data and does not send documents to an agent.

**Giải thích (Tiếng Việt):**
**Dịch đề bài:**
NTO đã thử và **activate** cấu hình Intelligent Context, **search index đã sẵn sàng**, nhưng **agent vẫn không dùng tài liệu** để trả lời. Dễ thiếu bước nào nhất?

**Vì sao chọn "Chưa nối index với agent qua data library":**
- Activate xong mới có index; phải **nối vào agent** thì agent mới dùng.

**Vì sao loại các phương án khác:**
- "Chưa gửi tài liệu qua GetContext API": API này thuộc Agent Memory, không dùng để gửi tài liệu.
- "File mẫu chưa được marketing manager duyệt": Không có bước này.

**Ví dụ dễ hiểu:** Thư viện đã xếp sách xong nhưng chưa đưa thẻ cho nhân viên vào đọc.

**Ghi nhớ khi thi:** Activate → index → **data library** → agent.

📚 **Tài liệu:** [Help: Create an Intelligent Context Configuration](https://help.salesforce.com/s/articleView?id=data.c360_a_intelligent_context_create_configuration.htm&language=en_US&type=5) · [Help: Release note · Intelligent Context redesign](https://help.salesforce.com/s/articleView?id=release-notes.rn_cdp_2027_winter_intelligent_context_redesign.htm&release=264&type=5)

---

### **Question 43**
*Einstein Predictions and Scoring · Kịch bản*

**Câu hỏi:**
*(Single choice)*
Cloud Kicks has a flash sale that starts at 9:00 and ends at 12:00 today. A marketer plans to use Send Time Optimization for the announcement.
What should the consultant advise?

**Các phương án:**
* **A.** Send it to everyone at a fixed time, because some people would get it too late
* **B.** Use Send Time Optimization, because it always sends within one hour
* **C.** Use Send Time Optimization, because it puts urgent messages first

**Đáp án đúng:** **A. Send it to everyone at a fixed time, because some people would get it too late**

**Giải thích:**
Option A is correct. Send Time Optimization picks the hour that suits each person, which can be after the sale has ended. Option B and Option C describe behavior that the feature does not have: it looks at past engagement and does not know that a message is urgent.

**Giải thích (Tiếng Việt):**
**Dịch đề bài:**
Cloud Kicks có **flash sale từ 9 giờ đến 12 giờ hôm nay**. Marketer định dùng **Send Time Optimization** cho email thông báo. Nên khuyên gì?

**Vì sao chọn "Gửi cho tất cả vào một giờ cố định, vì có người sẽ nhận quá muộn":**
- Người hay đọc mail buổi tối sẽ nhận **sau khi sale đã hết**.

**Vì sao loại các phương án khác:**
- "Dùng, vì luôn gửi trong vòng một giờ": Không có cam kết như vậy.
- "Dùng, vì tin gấp được gửi trước": Tính năng không biết tin nào gấp.

**Ví dụ dễ hiểu:** Báo cháy thì phải báo ngay, không đợi đến giờ mọi người hay đọc tin.

**Ghi nhớ khi thi:** Tin **gấp** → đừng dùng Send Time Optimization.

📚 **Tài liệu:** [Help: AI in Marketing Cloud Next](https://help.salesforce.com/s/articleView?id=sf.mktg_einstein_main.htm&language=en_US&type=5) · [Trailhead · AI in Marketing Cloud Next](https://trailhead.salesforce.com/content/learn/modules/ai-in-marketing-cloud-next/explore-ai-in-marketing-cloud-next)

---

### **Question 44**
*Intelligent Context and Agent Memory · Kịch bản*

**Câu hỏi:**
*(Single choice)*
A company wants to process 40 MB of documents. Intelligent Processing uses 600 credits per MB and Unstructured Processing uses 150 credits per MB at the base tier.
How many credits does the company save by using Unstructured Processing where its quality is good enough?

**Các phương án:**
* **A.** 18,000 credits
* **B.** 6,000 credits
* **C.** 24,000 credits

**Đáp án đúng:** **A. 18,000 credits**

**Giải thích:**
Option A is correct. Intelligent Processing needs 40 × 600 = 24,000 credits and Unstructured Processing needs 40 × 150 = 6,000, so the difference is 18,000. Option B is the cost of the cheaper way, not the saving. Option C is the cost of the more expensive way.

**Giải thích (Tiếng Việt):**
**Dịch đề bài:**
Công ty cần xử lý **40 MB** tài liệu. Intelligent Processing tốn **600 credit/MB**, Unstructured Processing tốn **150 credit/MB** (bậc cơ bản). Dùng cách rẻ hơn, khi chất lượng vẫn đủ, thì **tiết kiệm được bao nhiêu**?

**Vì sao chọn "18.000 credit":**
- 40 × 600 = 24.000 và 40 × 150 = 6.000.
- 24.000 − 6.000 = **18.000**.

**Vì sao loại các phương án khác:**
- "6.000 credit": Đây là **chi phí** của cách rẻ, không phải khoản tiết kiệm.
- "24.000 credit": Đây là chi phí của cách đắt.

**Ví dụ dễ hiểu:** Vé tàu nhanh 600, tàu thường 150: chỉ mua tàu nhanh cho đoạn thật sự cần.

**Ghi nhớ khi thi:** **600 và 150 credit/MB**: chỉ dùng cách đắt khi cách rẻ không đủ tốt.

📚 **Tài liệu:** [Help: Billing for Intelligent Context](https://help.salesforce.com/s/articleView?id=data.c360_a_billing_considerations_for_intelligent_context.htm&language=en_US&type=5) · [Help: Billing for Unstructured Data and Search Index](https://help.salesforce.com/s/articleView?id=data.c360_a_unstructured_data_billing_considerations.htm&language=en_US&type=5) · [Flex Credits rate card, 15 December 2026](https://www.salesforce.com/en-us/wp-content/uploads/sites/4/assets/pdf/agentforce/Flex-Credits-Rate-Card-12.15.2026.pdf)

---

### **Question 45**
*Ads, Budgets and Meridian · Kịch bản*

**Câu hỏi:**
*(Single choice)*
A retailer started measuring its marketing 30 weeks ago and wants to plan next year's channel budgets with Meridian.
What should the consultant say?

**Các phương án:**
* **A.** Go ahead: Meridian needs only 28 days of data, and 90 days is better
* **B.** Go ahead: Meridian fills missing weeks with data from similar companies
* **C.** Wait: Meridian needs at least 52 weeks of data, and two years is better

**Đáp án đúng:** **C. Wait: Meridian needs at least 52 weeks of data, and two years is better**

**Giải thích:**
Option C is correct. Meridian needs at least 52 weeks of activity, spend and results. Option A quotes the history that Einstein in Marketing Cloud Engagement recommends. Option B invents a feature: the model is trained on the company's own data.

**Giải thích (Tiếng Việt):**
**Dịch đề bài:**
Một nhà bán lẻ mới đo marketing được **30 tuần** và muốn dùng **Meridian** để lập ngân sách năm sau. Nên trả lời thế nào?

**Vì sao chọn "Chờ thêm: Meridian cần ít nhất 52 tuần dữ liệu, hai năm thì tốt hơn":**
- Cần đủ **hoạt động, chi phí và doanh thu hoặc chuyển đổi**.

**Vì sao loại các phương án khác:**
- "Làm được: chỉ cần 28 ngày": Đây là mức khuyên dùng của Einstein trong Marketing Cloud Engagement.
- "Làm được: tuần thiếu lấy từ công ty tương tự": Không có tính năng này.

**Ví dụ dễ hiểu:** Muốn biết quán bán chạy mùa nào thì phải theo dõi ít nhất đủ bốn mùa.

**Ghi nhớ khi thi:** Meridian ≥ **52 tuần**.

📚 **Tài liệu:** [Help: Configure Meridian](https://help.salesforce.com/s/articleView?id=mktg.mc_mi_meridian_configure.htm&language=en_US&type=5) · [Help: Meridian](https://help.salesforce.com/s/articleView?id=mktg.mc_mi_meridian.htm&language=en_US&type=5)

---

### **Question 46**
*Marketing Analytics: MPI and MI · Kịch bản*

**Câu hỏi:**
*(Single choice)*
Universal Containers pays for ads in US dollars, euros and yen. It is about to set up Marketing Intelligence.
What should the admin take care of before the semantic data model is deployed?

**Các phương án:**
* **A.** Convert all ad accounts to US dollars
* **B.** Turn on Multiple Currencies
* **C.** Create one data space per currency

**Đáp án đúng:** **B. Turn on Multiple Currencies**

**Giải thích:**
Option B is correct. Companies with several currencies turn on Multiple Currencies first; missing exchange rates can lead to errors in the dashboards. Option C would split the data and prevent one common report. Option A is not required and changes the accounts on the ad platforms.

**Giải thích (Tiếng Việt):**
**Dịch đề bài:**
Universal Containers trả tiền quảng cáo bằng **USD, EUR và JPY**, sắp thiết lập Marketing Intelligence. Trước khi deploy semantic data model, admin cần làm gì?

**Vì sao chọn "Bật Multiple Currencies":**
- Phải bật **trước**, và nhập đủ tỷ giá, nếu không dashboard dễ báo lỗi.

**Vì sao loại các phương án khác:**
- "Đổi hết tài khoản quảng cáo sang USD": Không cần, lại phải sửa trên từng nền tảng.
- "Tạo mỗi loại tiền một data space": Dữ liệu bị tách ra, không còn báo cáo chung.

**Ví dụ dễ hiểu:** Trước khi cộng hóa đơn ba nước, phải có bảng tỷ giá trên bàn.

**Ghi nhớ khi thi:** Nhiều loại tiền → **bật Multiple Currencies trước**.

📚 **Tài liệu:** [Help: Set Up Marketing Intelligence](https://help.salesforce.com/s/articleView?id=mktg.mc_mi_setup.htm&language=en_US&type=5)

---

### **Question 47**
*Einstein Predictions and Scoring · Kịch bản*

**Câu hỏi:**
*(Single choice)*
A copywriter who uses Marketing Cloud Engagement has written a new subject line. The copywriter wants to check how it may perform before the email is sent.
Which feature should be used?

**Các phương án:**
* **A.** Content Tagging
* **B.** Subject Line Tester
* **C.** Engagement Frequency

**Đáp án đúng:** **B. Subject Line Tester**

**Giải thích:**
Option B is correct. The tester lets a marketer try a subject line before sending. Option A adds labels to images so that they are easier to find. Option C estimates how many messages a person should receive and does not look at wording.

**Giải thích (Tiếng Việt):**
**Dịch đề bài:**
Người viết nội dung dùng **Marketing Cloud Engagement** vừa viết **tiêu đề email mới**, muốn thử xem hiệu quả ra sao **trước khi gửi**. Dùng tính năng nào?

**Vì sao chọn "Subject Line Tester":**
- Cho **thử tiêu đề trước khi gửi**.

**Vì sao loại các phương án khác:**
- "Content Tagging": Gắn nhãn cho ảnh để dễ tìm.
- "Engagement Frequency": Ước tính số lượng tin, không xem câu chữ.

**Ví dụ dễ hiểu:** Thử áo trong phòng thử đồ trước khi mặc ra đường.

**Ghi nhớ khi thi:** Thử tiêu đề → **Subject Line Tester**.

📚 **Tài liệu:** [Help: Einstein in Marketing Cloud Engagement: overview](https://help.salesforce.com/s/articleView?id=mktg.mc_ees_einstein_feature_overview.htm&language=en_US&type=5) · [Help: Using Einstein in Marketing Cloud Engagement](https://help.salesforce.com/s/articleView?id=mktg.marketing_cloud_einstein.htm&language=en_US&type=5)

---

### **Question 48**
*Ads, Budgets and Meridian · Kịch bản*

**Câu hỏi:**
*(Single choice)*
A team trained a Meridian model in January. In July it wants the model to take the newest six months into account.
What should the team do?

**Các phương án:**
* **A.** Train a new model that includes the recent data
* **B.** Do nothing, because the model learns every night
* **C.** Edit the existing model and add the new weeks

**Đáp án đúng:** **A. Train a new model that includes the recent data**

**Giải thích:**
Option A is correct. Training again means creating a new model, and training can take up to two hours. Option C is wrong because an existing model is not extended. Option B is wrong because the model does not learn by itself.

**Giải thích (Tiếng Việt):**
**Dịch đề bài:**
Team đã train model **Meridian** vào tháng 1. Đến tháng 7 muốn model tính cả **sáu tháng gần nhất**. Cần làm gì?

**Vì sao chọn "Train một model mới có dữ liệu gần đây":**
- Train lại nghĩa là **tạo model mới**, mất tối đa khoảng 2 giờ.

**Vì sao loại các phương án khác:**
- "Không làm gì, model tự học mỗi đêm": Model không tự học thêm.
- "Sửa model cũ, thêm các tuần mới": Model cũ không nối thêm dữ liệu được.

**Ví dụ dễ hiểu:** Ảnh chụp tháng 1 không tự có thêm người của tháng 7: phải chụp tấm mới.

**Ghi nhớ khi thi:** Train lại Meridian = **model mới**.

📚 **Tài liệu:** [Help: Configure Meridian](https://help.salesforce.com/s/articleView?id=mktg.mc_mi_meridian_configure.htm&language=en_US&type=5)

---

### **Question 49**
*Intelligent Context and Agent Memory · Khái niệm*

**Câu hỏi:**
*(Single choice)*
What is the main purpose of Intelligent Context in Data 360?

**Các phương án:**
* **A.** To store what customers said in earlier chats for later use by AI
* **B.** To test and improve how documents are split, indexed and found for AI
* **C.** To show marketers which ad brought the most orders in a month

**Đáp án đúng:** **B. To test and improve how documents are split, indexed and found for AI**

**Giải thích:**
Option B is correct. Intelligent Context is a workspace where document processing is configured and checked before a search index is built. Option A is the purpose of Agent Memory. Option C is a reporting question for Marketing Intelligence.

**Giải thích (Tiếng Việt):**
**Dịch đề bài:**
Mục đích chính của **Intelligent Context** trong Data 360 là gì?

**Vì sao chọn "Thử và cải thiện cách tài liệu được cắt, lập chỉ mục và tìm thấy cho AI":**
- Chỉnh và kiểm tra **trước khi tạo search index**.

**Vì sao loại các phương án khác:**
- "Lưu điều khách nói trong các lần chat trước": Việc của **Agent Memory**.
- "Cho biết quảng cáo nào ra nhiều đơn nhất": Câu hỏi cho Marketing Intelligence.

**Ví dụ dễ hiểu:** Trước khi giao sách cho trợ lý, bạn dán nhãn từng chương để tra cho nhanh.

**Ghi nhớ khi thi:** Intelligent Context = **chuẩn bị tài liệu cho AI**.

📚 **Tài liệu:** [Help: Intelligent Context in Data 360](https://help.salesforce.com/s/articleView?id=data.c360_a_intelligent_context.htm&language=en_US&type=5) · [Help: Create an Intelligent Context Configuration](https://help.salesforce.com/s/articleView?id=data.c360_a_intelligent_context_create_configuration.htm&language=en_US&type=5)

---

### **Question 50**
*Intelligent Context and Agent Memory · Khái niệm*

**Câu hỏi:**
*(Single choice)*
What does an application receive when it calls the GetContext API of Agent Memory in Data 360?

**Các phương án:**
* **A.** All stored conversations of the customer, whoever makes the request
* **B.** Relevant memories together with customer data that the user may see
* **C.** A finished answer that the assistant can send to the customer

**Đáp án đúng:** **B. Relevant memories together with customer data that the user may see**

**Giải thích:**
Option B is correct. The API returns a prepared context, and access rules such as sharing and field security apply. Option A is wrong because the result is a selection and depends on access rights. Option C is wrong because the assistant still writes the answer, using the context.

**Giải thích (Tiếng Việt):**
**Dịch đề bài:**
Ứng dụng nhận được gì khi gọi **GetContext API** của Agent Memory trong Data 360?

**Vì sao chọn "Các memory liên quan kèm dữ liệu khách mà người dùng được phép xem":**
- Có áp dụng **quyền object, field, row và sharing**.

**Vì sao loại các phương án khác:**
- "Toàn bộ hội thoại của khách, ai hỏi cũng được": Chỉ là phần **được chọn lọc**, và theo quyền.
- "Câu trả lời hoàn chỉnh để gửi cho khách": Trợ lý vẫn phải tự viết câu trả lời.

**Ví dụ dễ hiểu:** Thư ký đưa bạn tờ tóm tắt trước cuộc họp, còn nói gì là việc của bạn.

**Ghi nhớ khi thi:** GetContext = **memory + dữ liệu khách, theo quyền**.

📚 **Tài liệu:** [SFMC Tips #415 · GetContext API and Memory API](https://medium.com/@marketingcloudtips/agentforce-retrieve-memory-using-the-getcontext-api-and-memory-api-0c739e1893e6) · [Salesforce blog · Agent Context Engine](https://www.salesforce.com/blog/agent-context-engine-trusted-shared-context/)

---

### **Question 51**
*Intelligent Context and Agent Memory · Kịch bản*

**Câu hỏi:**
*(Single choice)*
While creating an Intelligent Context configuration, a user wants to add 25 PDF files and 10 records as samples.
What should the consultant advise?

**Các phương án:**
* **A.** Remove 20 files, because a configuration accepts no more than 5 files
* **B.** Add them all, because the total of 35 samples is below the limit of 100
* **C.** Choose one kind: up to 30 files or up to 30 records, but not both

**Đáp án đúng:** **C. Choose one kind: up to 30 files or up to 30 records, but not both**

**Giải thích:**
Option C is correct. Files and records cannot be mixed, and the limit is 30 of one kind, with files of up to 20 MB each. Option B confuses the samples with the test questions, of which up to 100 can be loaded from a CSV file. Option A uses the old limit from before December 2026.

**Giải thích (Tiếng Việt):**
**Dịch đề bài:**
Khi tạo cấu hình **Intelligent Context**, người dùng muốn thêm **25 file PDF và 10 record** làm mẫu. Nên khuyên gì?

**Vì sao chọn "Chọn một loại: tối đa 30 file hoặc tối đa 30 record, không trộn":**
- Mỗi file tối đa **20 MB**.

**Vì sao loại các phương án khác:**
- "Bỏ bớt 20 file, vì tối đa 5 file": 5 là giới hạn **cũ**, trước tháng 12/2026.
- "Thêm hết, vì 35 mẫu vẫn dưới mức 100": 100 là số **câu hỏi kiểm tra** nạp từ CSV.

**Ví dụ dễ hiểu:** Làn xe chỉ cho một loại xe: hoặc xe máy, hoặc ô tô, không đi chung.

**Ghi nhớ khi thi:** Mẫu: **30 file (20 MB) hoặc 30 record**.

📚 **Tài liệu:** [Help: Release note · Intelligent Context redesign](https://help.salesforce.com/s/articleView?id=release-notes.rn_cdp_2027_winter_intelligent_context_redesign.htm&release=264&type=5) · [Help: Create an Intelligent Context Configuration](https://help.salesforce.com/s/articleView?id=data.c360_a_intelligent_context_create_configuration.htm&language=en_US&type=5)

---

### **Question 52**
*Intelligent Context and Agent Memory · Kịch bản*

**Câu hỏi:**
*(Single choice)*
A developer registered an agent for Agent Memory of Data 360 and its status is Active. Two days later, the assistant still remembers nothing about any customer.
What should be checked first?

**Các phương án:**
* **A.** Whether the application really sends the conversations to Data 360
* **B.** Whether the Marketing Performance Intelligence dashboards are installed
* **C.** Whether the agent has at least one published segment and a goal

**Đáp án đúng:** **A. Whether the application really sends the conversations to Data 360**

**Giải thích:**
Option A is correct. Registering an agent does not fill its memory; the application has to send the conversations. Memory extraction should be checked as well. Option C lists needs of Agentic Campaigns. Option B concerns reports and has no effect on memory.

**Giải thích (Tiếng Việt):**
**Dịch đề bài:**
Developer đã đăng ký agent cho **Agent Memory của Data 360**, status **Active**. Hai ngày sau trợ lý vẫn **không nhớ gì** về khách. Kiểm tra gì trước?

**Vì sao chọn "Ứng dụng có thật sự gửi các cuộc trò chuyện vào Data 360 không":**
- **Đăng ký xong chưa có dữ liệu**, ứng dụng phải gửi vào.
- Kiểm tra thêm memory extraction đã bật chưa.

**Vì sao loại các phương án khác:**
- "Đã cài dashboard MPI chưa": Báo cáo không liên quan tới trí nhớ.
- "Agent đã có segment published và goal chưa": Đó là yêu cầu của Agentic Campaigns.

**Ví dụ dễ hiểu:** Mua sổ tay mới rồi để đó: không ai ghi thì sổ vẫn trắng.

**Ghi nhớ khi thi:** Active ≠ có trí nhớ. Ứng dụng phải **gửi hội thoại**.

📚 **Tài liệu:** [Agent Registration](https://developer.salesforce.com/docs/data/agentic-memory-context/guide/agentic-memory-agent-registration.html) · [SFMC Tips #415 · GetContext API and Memory API](https://medium.com/@marketingcloudtips/agentforce-retrieve-memory-using-the-getcontext-api-and-memory-api-0c739e1893e6)

---

### **Question 53**
*Marketing Agents, Cost and Release Status · Kịch bản*

**Câu hỏi:**
*(Single choice)*
A company has Marketing Cloud Next Growth. It wants AI help to write a brief and first drafts for its channels. It does not need an agent that runs whole campaigns.
What should the consultant recommend?

**Các phương án:**
* **A.** Agentic Content, which is available from the Growth edition
* **B.** An upgrade to Advanced, because Growth has no agent for content
* **C.** Agentic Campaigns, because drafts are possible only with this agent

**Đáp án đúng:** **A. Agentic Content, which is available from the Growth edition**

**Giải thích:**
Option A is correct. Agentic Content creates briefs and drafts and starts with Growth. Option C goes beyond the need and has further license requirements. Option B would add cost for something that the current edition already offers.

**Giải thích (Tiếng Việt):**
**Dịch đề bài:**
Công ty có **Marketing Cloud Next Growth**, muốn AI giúp **viết brief và bản nháp đầu tiên**, **không cần** agent chạy cả campaign. Nên đề xuất gì?

**Vì sao chọn "Agentic Content, có từ edition Growth":**
- Đúng nhu cầu **soạn nội dung**, không phải nâng cấp edition.

**Vì sao loại các phương án khác:**
- "Nâng lên Advanced, vì Growth không có agent nội dung": Growth đã có rồi.
- "Agentic Campaigns, vì chỉ agent này mới soạn nháp": Thừa so với nhu cầu và đòi hỏi thêm license.

**Ví dụ dễ hiểu:** Cần người viết thiệp mời thì không phải thuê cả công ty tổ chức tiệc.

**Ghi nhớ khi thi:** Soạn nội dung → **Agentic Content (từ Growth)**.

📚 **Tài liệu:** [Help: Release note · Agentic Campaigns](https://help.salesforce.com/s/articleView?id=release-notes.rn_mktg_agentforce_AMGA.htm&release=264&type=5) · [Marketing Cloud pricing](https://www.salesforce.com/marketing/pricing/)

---

### **Question 54**
*Marketing Analytics: MPI and MI · Khái niệm*

**Câu hỏi:**
*(Single choice)*
Why does Marketing Intelligence use one shared semantic data model?

**Các phương án:**
* **A.** So that each ad platform can keep its own definition of cost
* **B.** So that customers receive the same message on every channel
* **C.** So that a measure such as cost means the same for every channel

**Đáp án đúng:** **C. So that a measure such as cost means the same for every channel**

**Giải thích:**
Option C is correct. The model gives data from different platforms one common meaning, which makes channels comparable. Option A describes the problem that the model solves. Option B is about sending messages, which is not the job of a data model.

**Giải thích (Tiếng Việt):**
**Dịch đề bài:**
Vì sao Marketing Intelligence dùng **một semantic data model chung**?

**Thuật ngữ trong đề:**
- semantic data model = mô hình quy định ý nghĩa chung của từng số liệu

**Vì sao chọn "Để một số liệu như chi phí có cùng nghĩa ở mọi kênh":**
- Có **cùng định nghĩa** thì mới so sánh các kênh được.

**Vì sao loại các phương án khác:**
- "Để mỗi nền tảng giữ định nghĩa chi phí riêng": Đây chính là vấn đề mà mô hình giải quyết.
- "Để khách nhận cùng một tin ở mọi kênh": Đó là chuyện gửi tin, không phải mô hình dữ liệu.

**Ví dụ dễ hiểu:** Ba người đo bằng gang tay, thước và feet: phải đổi về mét mới so được.

**Ghi nhớ khi thi:** Semantic model = **một nghĩa chung cho mọi kênh**; mỗi data space có **1 model**.

📚 **Tài liệu:** [Help: Marketing Intelligence in Marketing Cloud Next](https://help.salesforce.com/s/articleView?id=mktg.mc_mi_marketing_intelligence.htm&language=en_US&type=5) · [Help: Limits in Marketing Intelligence](https://help.salesforce.com/s/articleView?id=mktg.mc_mi_limits.htm&language=en_US&type=5)

---

### **Question 55**
*Intelligent Context and Agent Memory · Khái niệm*

**Câu hỏi:**
*(Single choice)*
Which two entries should a team agree on before registering an agent for Agent Memory of Data 360, because they cannot be changed later?

**Các phương án:**
* **A.** Agent Name and status
* **B.** Data Space and memory categories
* **C.** Agent API Name and Data Space

**Đáp án đúng:** **C. Agent API Name and Data Space**

**Giải thích:**
Option C is correct. Both values are fixed once the agent is saved. Option A is wrong because the status is set by the system during setup, not agreed on by the team. Option B is only half right: the Data Space is fixed, but custom memory categories are configured separately.

**Giải thích (Tiếng Việt):**
**Dịch đề bài:**
Trước khi đăng ký agent cho **Agent Memory của Data 360**, team nên thống nhất **hai mục nào vì không sửa được về sau**?

**Vì sao chọn "Agent API Name và Data Space":**
- Lưu xong là **cố định**.

**Vì sao loại các phương án khác:**
- "Agent Name và status": Status do hệ thống cập nhật, không phải thứ team chọn.
- "Data Space và memory category": Đúng một nửa. Memory category được cấu hình riêng.

**Ví dụ dễ hiểu:** Tên trên giấy khai sinh và nơi sinh: nghĩ kỹ rồi hãy ghi.

**Ghi nhớ khi thi:** Không đổi được: **Agent API Name + Data Space**.

📚 **Tài liệu:** [Agent Registration](https://developer.salesforce.com/docs/data/agentic-memory-context/guide/agentic-memory-agent-registration.html) · [Agent Memory of Data 360 · Developer guide](https://developer.salesforce.com/docs/data/agentic-memory-context/guide/agentic-memory-context-home.md)

---

### **Question 56**
*Foundations and Product Names · Khái niệm*

**Câu hỏi:**
*(Single choice)*
Which statement correctly matches the three kinds of "Intelligence" tools in Salesforce Marketing with their jobs?

**Các phương án:**
* **A.** Analytics shows what happened, Einstein estimates what is likely, context tells the AI what to know
* **B.** Analytics estimates what is likely, Einstein stores documents, context shows what happened
* **C.** Analytics sends the messages, Einstein approves the budgets, context replaces the customer data

**Đáp án đúng:** **A. Analytics shows what happened, Einstein estimates what is likely, context tells the AI what to know**

**Giải thích:**
Option A is correct. Analytics tools report past results, Einstein models make predictions, and context tools give the AI documents and past conversations. Option B mixes up the three jobs. Option C is wrong because none of these tools sends messages or approves budgets by itself.

**Giải thích (Tiếng Việt):**
**Dịch đề bài:**
Câu nào ghép đúng **ba nhóm công cụ "Intelligence"** trong Salesforce Marketing với việc của từng nhóm?

**Thuật ngữ trong đề:**
- context = ngữ cảnh, tức thông tin đưa cho AI để trả lời cho hợp

**Vì sao chọn "Analytics cho biết chuyện đã xảy ra, Einstein ước tính điều dễ xảy ra, context cho AI biết điều cần biết":**
- Ba nhóm lần lượt là **số liệu**, **dự đoán** và **ngữ cảnh**.

**Vì sao loại các phương án khác:**
- "Analytics ước tính, Einstein lưu tài liệu, context báo cáo quá khứ": Đổi chỗ việc của ba nhóm.
- "Analytics gửi tin, Einstein duyệt ngân sách, context thay dữ liệu khách": Các công cụ này không tự gửi tin và không duyệt ngân sách.

**Ví dụ dễ hiểu:** Trong một cửa hàng: một người đọc sổ bán hàng, một người đoán khách sẽ mua gì, một người giữ sổ ghi chép.

**Ghi nhớ khi thi:** Analytics = **đã xảy ra**; Einstein = **dễ xảy ra**; context = **AI cần biết gì**.

📚 **Tài liệu:** [Help: Marketing Intelligence in Marketing Cloud Next](https://help.salesforce.com/s/articleView?id=mktg.mc_mi_marketing_intelligence.htm&language=en_US&type=5) · [Help: AI in Marketing Cloud Next](https://help.salesforce.com/s/articleView?id=sf.mktg_einstein_main.htm&language=en_US&type=5) · [Help: Intelligent Context in Data 360](https://help.salesforce.com/s/articleView?id=data.c360_a_intelligent_context.htm&language=en_US&type=5)

---

### **Question 57**
*Ads, Budgets and Meridian · Khái niệm*

**Câu hỏi:**
*(Single choice)*
When does a change proposed by the Budget Reallocation agent take effect?

**Các phương án:**
* **A.** After a person approves it
* **B.** At the end of the month, together with the invoice
* **C.** At once, as soon as the agent has compared the ads

**Đáp án đúng:** **A. After a person approves it**

**Giải thích:**
Option A is correct. The agent compares ads every day and makes suggestions, and a person decides on them. Option C is wrong because nothing changes without approval. Option B is wrong because the suggestions are daily and are not tied to an invoice.

**Giải thích (Tiếng Việt):**
**Dịch đề bài:**
Khi nào thay đổi do agent **Budget Reallocation** đề xuất **có hiệu lực**?

**Vì sao chọn "Sau khi có người duyệt":**
- Agent chỉ **đề xuất hằng ngày**, con người quyết định.

**Vì sao loại các phương án khác:**
- "Cuối tháng, cùng lúc với hóa đơn": Đề xuất đưa ra mỗi ngày, không gắn với hóa đơn.
- "Ngay khi agent so sánh xong": Không có gì thay đổi nếu chưa duyệt.

**Ví dụ dễ hiểu:** Trợ lý soạn sẵn lệnh chi, sếp ký thì tiền mới chuyển.

**Ghi nhớ khi thi:** Ngân sách: **agent đề xuất, người duyệt**.

📚 **Tài liệu:** [Help: Budget Reallocation (Beta)](https://help.salesforce.com/s/articleView?id=mktg.mc_mi_budget_reallocation_overview.htm&language=en_US&type=5)

---

### **Question 58**
*Marketing Analytics: MPI and MI · Kịch bản*

**Câu hỏi:**
*(Single choice)*
Cloud Kicks ran its summer sale by email, on Google Ads and on Meta Ads. Each platform shows it as a separate campaign. The manager wants to see one total result.
Which Marketing Intelligence feature should be used?

**Các phương án:**
* **A.** Data Guardian
* **B.** Segment Intelligence
* **C.** Anchor Campaigns

**Đáp án đúng:** **C. Anchor Campaigns**

**Giải thích:**
Option C is correct. An anchor campaign groups the campaigns of several channels into one, with up to 15 campaigns when grouped by hand. Option B compares how customer groups react. Option A checks whether campaign names follow a pattern and does not add up results.

**Giải thích (Tiếng Việt):**
**Dịch đề bài:**
Cloud Kicks chạy **khuyến mãi hè** qua email, Google Ads và Meta Ads; mỗi nơi hiện thành một campaign riêng. Quản lý muốn xem **một kết quả chung**. Dùng tính năng nào?

**Vì sao chọn "Anchor Campaigns":**
- **Gộp campaign của nhiều kênh thành một**. Gộp bằng tay thì tối đa 15 campaign.

**Vì sao loại các phương án khác:**
- "Data Guardian": Kiểm tra cách đặt tên, không cộng kết quả.
- "Segment Intelligence": So sánh phản ứng của các nhóm khách.

**Ví dụ dễ hiểu:** Ba hóa đơn của cùng một bữa tiệc, kẹp chung vào một ghim.

**Ghi nhớ khi thi:** Nhiều kênh, một chiến dịch → **Anchor Campaign**.

📚 **Tài liệu:** [Help: Marketing Intelligence in Marketing Cloud Next](https://help.salesforce.com/s/articleView?id=mktg.mc_mi_marketing_intelligence.htm&language=en_US&type=5) · [Help: Limits in Marketing Intelligence](https://help.salesforce.com/s/articleView?id=mktg.mc_mi_limits.htm&language=en_US&type=5)

---

### **Question 59**
*Intelligent Context and Agent Memory · Kịch bản*

**Câu hỏi:**
*(Single choice)*
An Intelligent Context configuration is active. The team now wants to change how the documents are split.
What is the correct way?

**Các phương án:**
* **A.** Delete the search index, because the setting then opens for editing
* **B.** Open the active configuration, change the setting and save it
* **C.** Copy the configuration, change and test the copy, then activate the copy

**Đáp án đúng:** **C. Copy the configuration, change and test the copy, then activate the copy**

**Giải thích:**
Option C is correct. An active configuration is locked, so changes are made in a copy. Option B is not possible for an active configuration. Option A would take the documents away from the assistant and still not unlock the configuration.

**Giải thích (Tiếng Việt):**
**Dịch đề bài:**
Cấu hình **Intelligent Context đã activate**. Team muốn **đổi cách cắt tài liệu**. Làm thế nào cho đúng?

**Vì sao chọn "Copy cấu hình, sửa và thử bản copy, rồi activate bản copy":**
- Cấu hình đang bật thì **bị khóa**.

**Vì sao loại các phương án khác:**
- "Xóa search index để mở khóa": Trợ lý mất nguồn tài liệu mà cấu hình vẫn khóa.
- "Mở cấu hình đang bật, sửa rồi lưu": Không sửa được khi đã bật.

**Ví dụ dễ hiểu:** Hợp đồng đã ký thì không tẩy sửa: soạn bản mới rồi ký lại.

**Ghi nhớ khi thi:** Đã activate → **copy rồi sửa**.

📚 **Tài liệu:** [Help: Create an Intelligent Context Configuration](https://help.salesforce.com/s/articleView?id=data.c360_a_intelligent_context_create_configuration.htm&language=en_US&type=5) · [Help: Release note · Intelligent Context redesign](https://help.salesforce.com/s/articleView?id=release-notes.rn_cdp_2027_winter_intelligent_context_redesign.htm&release=264&type=5)

---

### **Question 60**
*Foundations and Product Names · Khái niệm*

**Câu hỏi:**
*(Single choice)*
An article from November 2026 describes the Agent Context Engine (ACE). Under which name should a reader look for this feature today?

**Các phương án:**
* **A.** Intelligent Context
* **B.** Context Intelligence
* **C.** Agent Memory of Data 360

**Đáp án đúng:** **C. Agent Memory of Data 360**

**Giải thích:**
Option C is correct. Agent Context Engine was renamed Agent Memory in Data 360 in December 2026. Option B is a Marketing Intelligence feature previewed for Spring '27. Option A is the Data 360 workspace that tunes how documents are read and searched.

**Giải thích (Tiếng Việt):**
**Dịch đề bài:**
Một bài viết tháng 11/2026 nói về **Agent Context Engine (ACE)**. Hiện nay phải tìm tính năng này dưới tên nào?

**Vì sao chọn "Agent Memory của Data 360":**
- ACE được **đổi tên từ tháng 12/2026**.

**Vì sao loại các phương án khác:**
- "Intelligent Context": Không gian làm việc với tài liệu trong Data 360.
- "Context Intelligence": Tính năng của Marketing Intelligence, mới là preview cho Spring '27.

**Ví dụ dễ hiểu:** Quán quen đổi biển hiệu: món vẫn vậy, nhưng tìm theo tên cũ thì không ra.

**Ghi nhớ khi thi:** **ACE → Agent Memory (Data 360)**.

📚 **Tài liệu:** [Help: Release note · Context Packs for Agent Memory](https://help.salesforce.com/s/articleView?id=release-notes.rn_cdp_2027_winter_context_packs_for_agent_memory.htm&release=264&type=5) · [Salesforce blog · Agent Context Engine](https://www.salesforce.com/blog/agent-context-engine-trusted-shared-context/)
