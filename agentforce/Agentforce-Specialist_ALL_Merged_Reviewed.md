# Salesforce Certified Agentforce Specialist (AI-201) — Bộ câu hỏi tổng hợp (đã lọc trùng, sửa đáp án, song ngữ)

**Cập nhật:** 01/12/2026 · Gộp 8 file nguồn (477 câu) → **255 câu khác nhau**. Cùng nội dung với `quiz-app/data/agentforce/decks.json`.

Ký hiệu: ✅ đã sửa đáp án · ✏️ đã sửa giải thích / viết lại câu · ❓ lưu ý chưa chắc chắn. Dòng *Nguồn* ghi câu gốc; "(ghi sai đáp án)" = nguồn đó ghi đáp án khác.

## Mục lục

- [AI Agents (35%)](#ai-agents-35) — 61 câu
- [Prompt Engineering (20%)](#prompt-engineering-20) — 92 câu
- [Data 360 Fundamentals (20%)](#data-360-fundamentals-20) — 54 câu
- [Testing, Deployment, and Maintenance (10%)](#testing-deployment-and-maintenance-10) — 31 câu
- [Governance and Observability (10%)](#governance-and-observability-10) — 11 câu
- [Multi-Agent Orchestration (5%)](#multi-agent-orchestration-5) — 6 câu

---

## AI Agents 35%

### **Question 1**
**Câu hỏi:**
An Agentforce Specialist is building a multi-step onboarding workflow using agent actions. The workflow includes four sequential steps: account creation, profile setup, settings configuration, and finalization. After the create_account action executes successfully, the system must immediately send a verification email without requiring an additional user interaction.
Which approach should the specialist use to ensure the verification email is automatically triggered after account creation?

**Các phương án:**
* **A.** Use the keyword run within the create_account action to chain the send_verification action as a follow-up.
* **B.** Add the send_verification logic inside the procedural instructions so it executes before profile setup finishes.
* **C.** Configure the send_verification action to be available when account_created = True and wait for the agent to call it in the next step.

**Đáp án đúng:** **A. Use the keyword run within the create_account action to chain the send_verification action as a follow-up.**

**Giải thích:**
The correct approach is to use deterministic procedural execution with run so the verification email is triggered immediately after the account creation path succeeds. In Agent Script, declaring an action only makes it available; it does not guarantee execution. Salesforce explains that run inside reasoning.instructions executes immediately when the code path is reached, which is appropriate for mandatory follow-up logic such as sending a verification email after account creation. Option B has the wrong sequencing because the email should occur after account creation, not merely before profile setup finishes without being tied to the successful action result. Option C is weaker because it exposes the action for LLM selection rather than forcing execution.

**Giải thích (Tiếng Việt):**
**Câu hỏi đang hỏi gì:** Quy trình onboarding 4 bước. Sau khi action **create_account** chạy thành công, hệ thống phải **gửi email xác minh ngay**, không chờ người dùng nói thêm gì.

**Vì sao chọn “dùng từ khoá run trong action create_account để chuỗi action send_verification làm bước tiếp theo”:**
- Trong Agent Script, `run @actions.send_verification` đặt ngay sau lời gọi create_account sẽ **thực thi chắc chắn** khi luồng tới đó — không phụ thuộc LLM có quyết định gọi hay không, và không cần thêm lượt hội thoại.

**Vì sao loại các phương án khác:**
- “Đưa logic gửi email vào instruction để chạy trước khi xong bước profile”: sai thời điểm (phải ngay sau tạo tài khoản), và instruction không bảo đảm thực thi.
- “Cho action send_verification khả dụng khi account_created = True rồi chờ agent gọi ở bước sau”: action chỉ *khả dụng*, vẫn phải chờ LLM quyết định gọi — không “ngay lập tức”.

**Ghi nhớ khi thi:** “phải chạy ngay, bắt buộc” → **`run`**; “chỉ được phép khi đủ điều kiện” → **available when/filter**.

📚 **Tài liệu Salesforce:** [Agent Script Reference: Actions](https://developer.salesforce.com/docs/ai/agentforce/guide/ascript-ref-actions.html) · [Agentforce: Levels of Determinism](https://www.salesforce.com/uk/agentforce/levels-of-determinism/)

Nguồn: [DumpsPedia](https://www.dumpspedia.com/agentforce-specialist-salesforce-certified-agentforce-specialist-ai-201-dumps.html) Q5

---

### **Question 2**
**Câu hỏi:**
An Agentforce is creating a custom action in Agent.
Which option is available for the Agentforce Specialist to choose for the custom copilot action?

**Các phương án:**
* **A.** Apex trigger
* **B.** SOQL
* **C.** Flows

**Đáp án đúng:** **C. Flows**

**Giải thích:**
The Agentforce Specialist is defining a custom action for an Agentforce agent in Agent Builder. Actions determine what the agent does (e.g., retrieve data, update records). Let's evaluate the options.

- **Option A:** Apex Trigger — Apex Triggers are event-driven scripts, not selectable actions in Agent Builder. While Apex can be invoked via other means (e.g., Flows), it's not a direct option for custom agent actions, making this incorrect.
- **Option B:** SOQL — SOQL (Salesforce Object Query Language) is a query language, not an executable action type in Agent Builder. While actions can use queries internally, SOQL isn't a standalone option, making this incorrect.
- **Option C:** Flows — In Agentforce Studio's Agent Builder, custom actions can be created using Salesforce Flows. Flows allow complex logic (e.g., data retrieval, updates, or integrations) and are explicitly supported as a custom action type. The specialist can select an existing Flow or create one, making this the correct answer.
- *(Trong giải thích gốc có nhắc thêm Option D: JavaScript — JavaScript isn't an option for defining agent actions in Agent Builder. It's used in Lightning Web Components, not agent configuration, making this incorrect.)*

**Why Option C is Correct:**
Flows are a native, flexible option for custom actions in Agentforce, enabling tailored functionality for agents, as per official documentation.

*References:*
- Salesforce Agentforce Documentation: Agent Builder > Custom Actions -- Lists Flows as a supported action type.
- Trailhead: Build Agents with Agentforce -- Details Flow-based actions.
- Salesforce Help: Configure Agent Actions -- Confirms Flows integration.

**Giải thích (Tiếng Việt):**
**Câu hỏi đang hỏi gì:** Khi tạo **custom agent action**, có thể chọn loại nào trong các phương án.

**Vì sao chọn Flows:**
- Custom agent action có thể được tạo từ: **Flow** (autolaunched), **Apex** (invocable method), **prompt template**, và một số loại khác (API, MuleSoft…). Flow là lựa chọn declarative phổ biến nhất.

**Vì sao loại các phương án khác:**
- Apex trigger: chạy theo sự kiện dữ liệu, không gọi được như một action. Muốn dùng Apex thì phải là **invocable method**.
- SOQL: là ngôn ngữ truy vấn, không phải loại action.

**Ghi nhớ khi thi:** loại custom action: **Flow, Apex invocable, Prompt Template** (+ API/MuleSoft).

📚 **Tài liệu Salesforce:** [Help: Standard Agent Action Reference](https://help.salesforce.com/s/articleView?language=en_US&id=sf.copilot_actions_ref.htm&type=5) · [Developer Blog: Invoke Agentforce Agents with Apex and Flow](https://developer.salesforce.com/blogs/2025/04/invoke-agentforce-agents-with-apex-and-flow)

Nguồn: [DumpsPedia](https://www.dumpspedia.com/agentforce-specialist-salesforce-certified-agentforce-specialist-ai-201-dumps.html) Q9, [P2PExams – Riley](https://www.p2pexams.com/free-questions/free-salesforce-certified-agentforce-specialist-ai-201-practice-questions-by-riley.pdf) Q8

---

### **Question 3**
**Câu hỏi:**
Universal Containers wants to utilize Agentforce for Sales to help sales reps reach their sales quotas by providing AI-generated plans containing guidance and steps for closing deals. Which feature meets this requirement?

**Các phương án:**
* **A.** Create Account Plan
* **B.** Find Similar Deals
* **C.** Create Close Plan

**Đáp án đúng:** **C. Create Close Plan**

**Giải thích:**
Universal Containers (UC) aims to leverage Agentforce for Sales to assist sales reps with AI-generated plans that provide guidance and steps for closing deals. Let’s evaluate the options based on Agentforce for Sales features.
Option A: Create Account PlanWhile account planning is valuable for long-term strategy, Agentforce for Sales does not have a specific "Create Account Plan" feature focused on closing individual deals. Account plans typically involve broader account-level insights, not deal-specific closure steps, making this incorrect for UC’s requirement.
Option B: Find Similar Deals "Find Similar Deals" is not a documented feature in Agentforce for Sales. It might imply identifying past deals for reference, but it doesn’t involve generating plans with guidance and steps for closing current deals. This option is incorrect and not aligned with UC’s goal.
Option C: Create Close PlanThe "Create Close Plan" feature in Agentforce for Sales uses AI to generate a detailed plan with actionable steps and guidance tailored to closing a specific deal. Powered by the Atlas Reasoning Engine, it analyzes deal data (e.g., Opportunity records) and provides reps with a roadmap to meet quotas. This directly meets UC’s requirement for AI-generated plans focused on deal closure, making it the correct answer.
Why Option C is Correct:
Create Close Plan is a feature in Agentforce for Sales that provides AI-generated, personalized action plans to help sales reps close deals more effectively. It includes:
1. Step-by-step guidance tailored to the specific deal
2. Recommendations based on sales best practices
3. Insights from historical data or similar opportunities
This feature directly supports sales reps in reaching their quotas by improving how they manage and execute deal strategies.
📘 Salesforce Reference:
“Use the Create Close Plan action to generate a personalized step-by-step plan to help sales reps close deals faster and more effectively.”
— Salesforce Help: Agent Actions for Sales
Implementation Steps:
1. Enable Einstein for Sales in Setup.
2. Add the "Create Close Plan" action to the Opportunity page or Copilot.
3. Train reps to use AI-generated plans in their workflow.
This directly aligns with boosting quota attainment.

**Giải thích (Tiếng Việt):**
**Câu hỏi đang hỏi gì:** Agentforce for Sales cần giúp sales rep đạt quota bằng **kế hoạch do AI tạo**, có hướng dẫn và các bước để **chốt deal**. Tính năng nào đáp ứng.

**Vì sao chọn Create Close Plan:**
- **Create Close Plan** là standard action (thuộc subagent Close Deals) tạo kế hoạch chốt deal có các bước và lời khuyên, dựa trên dữ liệu của chính opportunity đó.

**Vì sao loại các phương án khác:**
- Create Account Plan: kế hoạch ở cấp account (chiến lược dài hạn), không tập trung vào việc chốt một deal cụ thể.
- Find Similar Deals: tìm deal tương tự để tham khảo; không tạo kế hoạch hành động.

**Ghi nhớ khi thi:** “steps to close a deal” → **Create Close Plan**.

📚 **Tài liệu Salesforce:** [Help: Standard Agent Action Reference](https://help.salesforce.com/s/articleView?language=en_US&id=sf.copilot_actions_ref.htm&type=5) · [Trailhead: Agentforce Actions for Sellers](https://trailhead.salesforce.com/content/learn/modules/einstein-copilot-sales-actions-for-sellers-quick-look/maximize-sales-performance-with-einstein-copilot-actions)

Nguồn: [DumpsPedia](https://www.dumpspedia.com/agentforce-specialist-salesforce-certified-agentforce-specialist-ai-201-dumps.html) Q14, [SalesforceExams](https://www.salesforceexams.com/Agentforce-Specialist-Practice-Questions/) Q54

---

### **Question 4**
**Câu hỏi:**
The marketing team at Universal Containers is looking for a way personalize emails based on customer behavior, preferences, and purchase history.
Why should the team use Agent as the solution?

**Các phương án:**
* **A.** To generate relevant content when engaging with each customer
* **B.** To analyze past campaign performance
* **C.** To send automated emails to all customers

**Đáp án đúng:** **A. To generate relevant content when engaging with each customer**

**Giải thích:**
Agent is designed to assist in generating personalized, AI-driven content based on customer data such as behavior, preferences, and purchase history. For the marketing team at Universal Containers, this is the perfect solution to create dynamic and relevant email content. By leveraging Agent, they can ensure that each customer receives tailored communications, improving engagement and conversion rates.

Option A is correct as Agent helps generate real-time, personalized content based on comprehensive data about the customer.

Option B refers more to Einstein Analytics or

Marketing Cloud Intelligence, and Option C deals with automation, which isn't the primary focus of Agent.

Salesforce Agent Overview: https://help.salesforce.com/s/articleView?id=einstein_copilot_overview.htm

**Giải thích (Tiếng Việt):**
**Câu hỏi đang hỏi gì:** Team marketing muốn **cá nhân hoá email** theo hành vi, sở thích và lịch sử mua hàng của khách. Vì sao nên dùng agent.

**Vì sao chọn “để tạo nội dung phù hợp khi tương tác với từng khách hàng”:**
- Thế mạnh của generative AI/agent là **sinh nội dung cá nhân hoá** cho từng khách, dựa trên dữ liệu được ground (hành vi, sở thích, lịch sử mua).

**Vì sao loại các phương án khác:**
- “Phân tích hiệu quả chiến dịch cũ”: là việc của công cụ phân tích/báo cáo.
- “Gửi email tự động cho tất cả khách”: gửi hàng loạt cùng nội dung là tự động hoá marketing thông thường, không phải giá trị cá nhân hoá của AI.

**Ghi nhớ khi thi:** generative AI = **nội dung riêng cho từng người**.

📚 **Tài liệu Salesforce:** [Trailhead: Explore Agentforce](https://trailhead.salesforce.com/content/learn/modules/einstein-copilot-basics/explore-einstein-copilot)

Nguồn: [DumpsPedia](https://www.dumpspedia.com/agentforce-specialist-salesforce-certified-agentforce-specialist-ai-201-dumps.html) Q19

---

### **Question 5**
**Câu hỏi:**
During configuration, Universal Containers (UC) forgot to grant Knowledge access to the Agentforce Service Agent.
Which permission must UC add for the agent to interact with Knowledge articles and answer customer questions effectively?

**Các phương án:**
* **A.** Allow View Knowledge and Run Flows
* **B.** Access Knowledge records and fields, and Allow View Knowledge
* **C.** Access Custom Objects and Manage External Users

**Đáp án đúng:** **B. Access Knowledge records and fields, and Allow View Knowledge**

**Giải thích:**
According to the AgentForce for Service Configuration Guide, for an agent to interact with and retrieve Knowledge articles, it must have Knowledge object and field access, along with the “Allow View Knowledge” permission. The documentation explains: “Agents need permission to access Knowledge records and their fields to retrieve and summarize content accurately. Additionally, the Allow View Knowledge setting enables the agent to use the Knowledge object as a retrieval source.”

Option A is incomplete because “Run Flows” is unrelated to Knowledge article access. Option C refers to custom object permissions and external user management, which are unrelated to Knowledge configuration. Therefore, Option B provides the correct and required set of permissions for AgentForce Service Agents to access and utilize Knowledge data effectively.

**Giải thích (Tiếng Việt):**
**Câu hỏi đang hỏi gì:** UC quên cấp quyền Knowledge cho Agentforce Service Agent. Cần thêm quyền nào để agent dùng được bài Knowledge.

**Vì sao chọn “quyền truy cập bản ghi và field Knowledge, và Allow View Knowledge”:**
- Agent user cần **quyền đọc object Knowledge** (và field-level security cho các field cần dùng) để lấy nội dung bài.
- Cần thêm **Allow View Knowledge** (app permission) để được xem Knowledge. Thiếu một trong hai thì agent không trả lời được từ Knowledge.

**Vì sao loại các phương án khác:**
- “Allow View Knowledge và Run Flows”: Run Flows không liên quan tới việc đọc Knowledge; thiếu quyền object/field.
- “Access Custom Objects và Manage External Users”: không liên quan tới Knowledge.

**Ghi nhớ khi thi:** Knowledge cho agent user → **Read trên Knowledge object + FLS + Allow View Knowledge** (kiểm tra cả data category visibility).

📚 **Tài liệu Salesforce:** [Help: Configure Service Agent Access](https://help.salesforce.com/s/articleView?language=en_US&id=ai.agent_user.htm&type=5) · [Help: Set Up & Troubleshoot Data Libraries and Answer Questions with Knowledge](https://help.salesforce.com/s/articleView?id=004333412&language=en_US&type=1)

Nguồn: [DumpsPedia](https://www.dumpspedia.com/agentforce-specialist-salesforce-certified-agentforce-specialist-ai-201-dumps.html) Q23, [VCEHome](https://www.vcehome.com/exam/agentforce-specialist.html) Q64, [CertSteps](https://www.certsteps.com/exams/Salesforce/agentforce-specialist/test/) Q31

---

### **Question 6**
**Câu hỏi:**
Which configuration must An Agentforce complete for users to access generative AI-enabled fields in the Salesforce mobile app?

**Các phương án:**
* **A.** Enable Mobile Generative AI.
* **B.** Enable Mobile Prompt Responses.
* **C.** Enable Dynamic Forms on Mobile.

**Đáp án đúng:** **C. Enable Dynamic Forms on Mobile.**

**Giải thích:**
Generative AI-enabled fields (Field Generation) only appear when the field is placed on a Lightning record page that uses Dynamic Forms. To use them in the Salesforce mobile app, enable Dynamic Forms on Mobile (Setup > Salesforce Mobile App). There are no 'Enable Mobile Generative AI' or 'Enable Mobile Prompt Responses' settings.

**Giải thích (Tiếng Việt):**
**Câu hỏi đang hỏi gì:** Cấu hình nào cần làm để người dùng truy cập được các **field có generative AI** trên **Salesforce mobile app**.

**Vì sao chọn “bật Dynamic Forms on Mobile”:**
- Field Generation chỉ hoạt động trên trang dùng **Dynamic Forms**. Trên mobile, trang Dynamic Forms chỉ hiển thị đúng khi bật **Dynamic Forms on Mobile** (Setup → Salesforce Mobile App).
- Bật xong thì field có AI hiển thị trên mobile như trên desktop.

**Vì sao loại các phương án khác:**
- “Enable Mobile Generative AI”: không có setting nào tên như vậy.
- “Enable Mobile Prompt Responses”: không có setting nào tên như vậy.

**Ghi nhớ khi thi:** field AI trên mobile → **Dynamic Forms on Mobile**.

📚 **Tài liệu Salesforce:** [Trailhead: Build a Field Generation Prompt Template](https://trailhead.salesforce.com/content/learn/modules/prompt-builder-basics/build-a-field-generation-prompt-template)

✅ **Đã sửa đáp án** (tin cậy: Cao): Bản Link1/Link8 ghi đáp án A (Enable Mobile Generative AI) – sai, chính giải thích gốc cũng kết luận C.

Nguồn: [DumpsPedia](https://www.dumpspedia.com/agentforce-specialist-salesforce-certified-agentforce-specialist-ai-201-dumps.html) Q26 (ghi sai đáp án), [SalesforceExams](https://www.salesforceexams.com/Agentforce-Specialist-Practice-Questions/) Q84

---

### **Question 7**
**Câu hỏi:**
Universal Containers implements three custom actions to get three distinct types of sales summaries for its users. Users are complaining that they are not getting the right summary based on their utterances. What should the Agentforce Specialist investigate as the root cause?

**Các phương án:**
* **A.** Review that the custom action Is assigned to an Agent.
* **B.** Review the action Instructions to ensure they are unique.
* **C.** Ensure the input and output types are correctly chosen.

**Đáp án đúng:** **B. Review the action Instructions to ensure they are unique.**

**Giải thích:**
The root cause of users receiving incorrect sales summaries lies in non-unique action instructions (Option B). In Einstein Bots, custom actions are triggered based on how well user utterances align with the action instructions defined for each action. If the instructions for the three custom actions overlap or lack specificity, the bot’s natural language processing (NLP) cannot reliably distinguish between them, leading to mismatched responses.

Steps to Investigate:

Review Action Instructions: Ensure each custom action has distinct, context-specific instructions. For example:

Action 1: " Summarize quarterly sales by region. "

Action 2: " Generate a product-wise sales breakdown for the current fiscal year. "

Action 3: " Provide a comparison of sales performance between online and in-store channels. " Ambiguous or overlapping instructions (e.g., " Get sales summary " ) cause confusion.

Test Utterance Matching: Use Einstein Bot’s training tools to validate if user utterances map to the correct action. Overlap indicates instruction ambiguity.

Refine Instructions: Incorporate keywords or phrases unique to each sales summary type to improve intent detection.

Why Other Options Are Incorrect:

A. Assigning actions to an agent is irrelevant, as custom actions are automated bot components.

C. Input/output types relate to data formatting, not intent routing. While important for execution, they don’t resolve utterance mismatches.

Einstein Bot Developer Guide: Stresses the need for unique action instructions to avoid intent conflicts.

Trailhead Module: " Build AI-Powered Bots with Einstein " highlights instruction specificity for accurate action triggering.

Salesforce Help Documentation: Recommends testing and refining action instructions to ensure clarity in utterance mapping.

**Giải thích (Tiếng Việt):**
**Câu hỏi đang hỏi gì:** UC có **ba custom action** trả về ba loại tóm tắt doanh số khác nhau, nhưng người dùng thường nhận **sai loại tóm tắt**. Cần điều tra nguyên nhân gốc ở đâu.

**Vì sao chọn “xem action instruction có đủ khác biệt không”:**
- Agent chọn action dựa trên **instruction** của từng action. Nếu ba instruction gần giống nhau (“Lấy tóm tắt doanh số”), LLM không phân biệt được và chọn nhầm.
- Cách sửa: viết instruction riêng, cụ thể cho từng loại (theo khu vực, theo sản phẩm, theo kênh), nêu rõ khi nào dùng, rồi test lại bằng nhiều câu nói.

**Vì sao loại các phương án khác:**
- “Kiểm tra action đã được gán cho agent chưa”: action vẫn được gọi (chỉ là gọi nhầm), nên chắc chắn đã gán.
- “Kiểm tra kiểu input/output”: liên quan việc truyền dữ liệu, không giải thích vì sao chọn nhầm action.

**Ghi nhớ khi thi:** agent chọn **sai action** → sửa **instruction cho rõ và không trùng**.

📚 **Tài liệu Salesforce:** [Agentforce Guide: Reasoning, Subagents, Instructions, and Actions](https://www.salesforce.com/agentforce/legacy-guide/) · [Trailhead: Five-Step Testing Strategy for Agents](https://trailhead.salesforce.com/content/learn/modules/agentforce-testing-tools-and-strategies/refine-your-agents-using-a-five-step-testing-strategy)

Nguồn: [DumpsPedia](https://www.dumpspedia.com/agentforce-specialist-salesforce-certified-agentforce-specialist-ai-201-dumps.html) Q27

---

### **Question 8**
**Câu hỏi:**
Universal Containers is configuring a customer service agent and needs to restrict a specific “Process Refund” action so that it is only visible to the reasoning engine when a customer’s account is flagged as active. An Agentforce Specialist is writing the available when clause in Agent Script to evaluate the @variables.IsActive variable.
Which operator should the Agentforce Specialist use for this condition?

**Các phương án:**
* **A.** The Agentforce Specialist must use the == operator; Agent Script uses == strictly for comparison in conditionals.
* **B.** Both = and == are valid and interchangeable; the Agentforce Specialist can use either operator to evaluate conditional logic in Agent Script.
* **C.** The Agentforce Specialist must use the = operator; Agent Script uses = for both variable assignment and condition comparison.

**Đáp án đúng:** **A. The Agentforce Specialist must use the == operator; Agent Script uses == strictly for comparison in conditionals.**

**Giải thích:**
The correct answer is A. Agent Script uses standard comparison operators, and Salesforce’s Agent Script operator reference identifies == as the “equal to” comparison operator. The available when clause is conditional visibility logic, so the expression should compare the variable value, such as available when @variables.IsActive == True. Option B is wrong because = and == are not interchangeable in Agent Script conditionals. Option C is wrong because = is used in assignment-style binding or setting contexts, while comparison logic must use ==. This distinction matters because available when determines whether the action is exposed to the reasoning engine. A wrong operator can either fail validation or create unsafe action visibility, which defeats the purpose of deterministic action gating.

**Giải thích (Tiếng Việt):**
**Câu hỏi đang hỏi gì:** Viết mệnh đề **available when** trong Agent Script để action “Process Refund” chỉ hiện khi `@variables.IsActive` đúng. Dùng toán tử nào.

**Vì sao chọn “phải dùng ==; Agent Script dùng == để so sánh trong điều kiện”:**
- Trong Agent Script, **==** là toán tử so sánh bằng, ví dụ `available when @variables.IsActive == True`.
- **=** dùng cho gán giá trị (ví dụ khi set biến). Hai toán tử không thay thế cho nhau.

**Vì sao loại các phương án khác:**
- “= và == dùng thay nhau được”: sai — dùng nhầm có thể lỗi validation hoặc logic sai.
- “Phải dùng =, Agent Script dùng = cho cả gán lẫn so sánh”: sai — so sánh dùng ==.

**Ghi nhớ khi thi:** **== so sánh, = gán** (giống đa số ngôn ngữ lập trình).

📚 **Tài liệu Salesforce:** [Agent Script Reference: Variables](https://developer.salesforce.com/docs/ai/agentforce/guide/ascript-ref-variables.html) · [Agent Script Reference: Actions](https://developer.salesforce.com/docs/ai/agentforce/guide/ascript-ref-actions.html)

Nguồn: [DumpsPedia](https://www.dumpspedia.com/agentforce-specialist-salesforce-certified-agentforce-specialist-ai-201-dumps.html) Q29

---

### **Question 9**
**Câu hỏi:**
What is the primary function of the planner service in the Agent system?

**Các phương án:**
* **A.** Generating record queries based on conversation history
* **B.** Offering real-time language translation during conversations
* **C.** Identifying copilot actions to respond to user utterances

**Đáp án đúng:** **C. Identifying copilot actions to respond to user utterances**

**Giải thích:**
The Planner Service in Einstein Copilot is responsible for:
Action Identification & Execution
Analyzes user utterances (e.g., "Update the case priority") to:
. Match intent to the best Copilot action (e.g., "Change Case Priority").
. Determine execution order if multiple actions are needed.
Orchestrates the workflow, ensuring actions run in the correct sequence.
Why Not the Other Options?
A. "Generating record queries":
This is handled by retrievers or flows, not the Planner.
B. "Real-time translation":
This is a language model capability, not part of the Planner’s role.
Key Benefit:
Enables multi-step processes (e.g., "Check inventory, then place an order").
Reference:
Salesforce Help - Einstein Copilot Planner

**Giải thích (Tiếng Việt):**
**Câu hỏi đang hỏi gì:** Chức năng chính của **planner service** trong hệ thống agent (Einstein Copilot).

**Vì sao chọn “xác định action cần dùng để phản hồi câu nói của người dùng”:**
- Planner service (nay là reasoning engine/Atlas) nhận câu nói, hiểu ý định, chọn action phù hợp và lập kế hoạch các bước để thực hiện.

**Vì sao loại các phương án khác:**
- “Tạo truy vấn bản ghi dựa trên lịch sử hội thoại”: truy vấn là việc của action (ví dụ Query Records); planner chỉ quyết định dùng action nào.
- “Dịch ngôn ngữ thời gian thực”: không phải chức năng của planner.

**Ghi nhớ khi thi:** planner/reasoning engine = **chọn action và lập kế hoạch**.

📚 **Tài liệu Salesforce:** [Agentforce Guide: Reasoning, Subagents, Instructions, and Actions](https://www.salesforce.com/agentforce/legacy-guide/)

Nguồn: [DumpsPedia](https://www.dumpspedia.com/agentforce-specialist-salesforce-certified-agentforce-specialist-ai-201-dumps.html) Q44, [SalesforceExams](https://www.salesforceexams.com/Agentforce-Specialist-Practice-Questions/) Q69

---

### **Question 10**
**Câu hỏi:**
A service agent is looking at a custom object that stores travel information. They recently received a weather alert and now need to cancel flights for the customers that are related with this itinerary. The service agent needs to review the Knowledge articles about canceling and
rebooking the customer flights.
Which Agent capability helps the agent accomplish this?

**Các phương án:**
* **A.** Execute tasks based on available actions, answering questions using information from accessible Knowledge articles.
* **B.** Invoke a flow which makes a call to external data to create a Knowledge article.
* **C.** Generate a Knowledge article based off the prompts that the agent enters to create steps to cancel flights.

**Đáp án đúng:** **A. Execute tasks based on available actions, answering questions using information from accessible Knowledge articles.**

**Giải thích:**
The agent helps by executing available actions and answering questions from the Knowledge articles it can access (Answer Questions with Knowledge). The need is to read existing Knowledge about cancelling and rebooking flights, not to create new Knowledge articles (B, C).

**Giải thích (Tiếng Việt):**
**Câu hỏi đang hỏi gì:** Nhân viên service đang xem bản ghi chuyến đi (custom object), nhận cảnh báo thời tiết, cần huỷ chuyến cho khách và cần **xem các bài Knowledge** về huỷ và đặt lại chuyến bay. Khả năng nào của agent giúp được.

**Vì sao chọn “thực hiện tác vụ bằng các action sẵn có và trả lời câu hỏi bằng thông tin từ bài Knowledge truy cập được”:**
- Agent hỗ trợ nhân viên theo hai cách: chạy **action** (ví dụ cập nhật bản ghi, gọi flow huỷ chuyến) và **trả lời câu hỏi** từ bài Knowledge có sẵn (Answer Questions with Knowledge).
- Nhu cầu là *đọc quy trình đã có* về huỷ/đặt lại chuyến → đúng khả năng này.

**Vì sao loại các phương án khác:**
- “Gọi flow lấy dữ liệu ngoài để tạo bài Knowledge”: tạo bài mới không phải nhu cầu.
- “Tạo bài Knowledge từ prompt nhân viên nhập để có các bước huỷ chuyến”: cũng là tạo bài mới; nhân viên cần quy trình chính thức đã có, không phải nội dung AI tự viết.

**Ghi nhớ khi thi:** agent = **chạy action + trả lời từ Knowledge có sẵn**.

📚 **Tài liệu Salesforce:** [Help: Standard Agent Action Reference](https://help.salesforce.com/s/articleView?language=en_US&id=sf.copilot_actions_ref.htm&type=5) · [Help: Set Up & Troubleshoot Data Libraries and Answer Questions with Knowledge](https://help.salesforce.com/s/articleView?id=004333412&language=en_US&type=1)

✅ **Đã sửa đáp án** (tin cậy: Cao): Bản gốc ghi đáp án C – sai; giải thích gốc thực ra mô tả phương án A.

Nguồn: [DumpsPedia](https://www.dumpspedia.com/agentforce-specialist-salesforce-certified-agentforce-specialist-ai-201-dumps.html) Q48 (ghi sai đáp án)

---

### **Question 11**
**Câu hỏi:**
Universal Containers is using Agentforce for Sales to find similar opportunities to help close deals faster. The team wants to understand the criteria used by the Agent to match opportunities. What is one criterion that Agentforce for Sales uses to match similar opportunities?

**Các phương án:**
* **A.** Matched opportunities have a status of Closed Won from the last 12 months.
* **B.** Matched opportunities are limited to the same account.
* **C.** Matched opportunities were created in the last 12 months.

**Đáp án đúng:** **A. Matched opportunities have a status of Closed Won from the last 12 months.**

**Giải thích:**
UC uses Agentforce for Sales to identify similar opportunities, aiding deal closure. Let’s determine a criterion used by the  " Find Similar Opportunities "  feature.Option A: Matched opportunities have a status of Closed Won from the last 12 months.Agentforce for Sales analyzes historical data to find similar opportunities, prioritizing  " Closed Won "  deals as successful examples. Documentation specifies a 12-month lookback period for relevance, ensuring recent, applicable matches. This is a key criterion, making it the correct answer.Option B: Matched opportunities are limited to the same account.While account context may factor in, Agentforce doesn’t restrict matches to the same account—it considers broader patterns across opportunities (e.g., industry, deal size). This is too narrow and incorrect.Option C: Matched opportunities were created in the last 12 months.Creation date isn’t a primary criterion—status (e.g., Closed Won) and recency of closure matter more. This doesn’t align with documented behavior, making it incorrect.Why Option A is Correct:" Closed Won "  status within 12 months is a documented criterion for Agentforce’s similarity matching, providing actionable insights for deal closure.

**Giải thích (Tiếng Việt):**
**Câu hỏi đang hỏi gì:** Một tiêu chí mà Agentforce for Sales dùng để **tìm opportunity tương tự**.

**Vì sao chọn “opportunity được khớp có trạng thái Closed Won trong 12 tháng gần nhất”:**
- Action Find Similar Opportunities tìm các deal **đã thắng (Closed Won)** có **ngày đóng trong vòng 12 tháng** và chưa bị xoá, có đặc điểm tương tự deal hiện tại. Deal đã thắng là ví dụ tham khảo hữu ích cho rep.

**Vì sao loại các phương án khác:**
- “Chỉ giới hạn trong cùng account”: không giới hạn như vậy; deal tương tự có thể ở account khác.
- “Được tạo trong 12 tháng gần nhất”: tiêu chí là *Closed Won và ngày đóng*, không phải ngày tạo.

**Ghi nhớ khi thi:** Find Similar Opportunities → **Closed Won + close date trong 12 tháng**.

📚 **Tài liệu Salesforce:** [Help: Standard Agent Action Reference](https://help.salesforce.com/s/articleView?language=en_US&id=sf.copilot_actions_ref.htm&type=5) · [Trailhead: Agentforce Actions for Sellers](https://trailhead.salesforce.com/content/learn/modules/einstein-copilot-sales-actions-for-sellers-quick-look/maximize-sales-performance-with-einstein-copilot-actions)

Nguồn: [DumpsPedia](https://www.dumpspedia.com/agentforce-specialist-salesforce-certified-agentforce-specialist-ai-201-dumps.html) Q55

---

### **Question 12**
**Câu hỏi:**
Universal Containers has configured an agent to handle customer return requests. When a customer initiates a return, the agent must calculate a specific restocking fee. The agent needs to quote this exact fee to the customer and then reuse that same fee amount when summarizing the final refund. The Agentforce Specialist needs to ensure the agent uses deterministic logic to calculate the fee and consistently reuses the exact same value without guessing or hallucinating.
How should the specialist configure the agent to achieve this behavior?

**Các phương án:**
* **A.** Execute a flow as an agent action to calculate the fee, and make the flow’s output directly available to the agent response. The agent will be able to continue to use this value from memory
* **B.** Define a context variable for the fee. Execute a flow as an agent action to calculate the fee, assign the flow’s output to that context variable, and have the agent reference that variable in its responses
* **C.** Provide the mathematical formula for the restocking fee in the agent’s system instructions and instruct it to remember the result for reuse

**Đáp án đúng:** **B. Define a context variable for the fee. Execute a flow as an agent action to calculate the fee, assign the flow’s output to that context variable, and have the agent reference that variable in its responses**

**Giải thích:**
The correct answer is B because deterministic fee calculation and reuse require state management, not conversational memory. The fee should be calculated by a Flow action, then stored in a context variable so the same validated value can be referenced later in the conversation. This prevents the large language model from recalculating, rounding differently, or hallucinating a new value during the refund summary. Option A is incomplete because simply exposing a Flow output once does not guarantee stable reuse throughout the session. Option C is unsafe because system instructions do not enforce calculation accuracy or persistence. Salesforce guidance states that variables can be used in filters, instructions, and action inputs, and Agent Script supports deterministic logic, setting variables, and running actions.

**Giải thích (Tiếng Việt):**
**Câu hỏi đang hỏi gì:** Agent xử lý trả hàng phải tính **phí restocking** chính xác, báo cho khách, và **dùng lại đúng con số đó** khi tóm tắt khoản hoàn tiền — tính toán phải deterministic, không đoán hay bịa.

**Vì sao chọn “định nghĩa biến cho khoản phí, chạy flow tính phí như một agent action, gán output vào biến, và để agent tham chiếu biến khi trả lời”:**
- **Flow** tính phí bằng logic cố định → kết quả chính xác, deterministic (không để LLM tự tính).
- **Biến** giữ con số đó suốt session; khi tóm tắt hoàn tiền, agent đọc lại đúng giá trị từ biến thay vì “nhớ” hay tính lại.

**Vì sao loại các phương án khác:**
- “Chạy flow rồi để agent nhớ giá trị trong bộ nhớ hội thoại”: trí nhớ hội thoại không đảm bảo; LLM có thể làm tròn khác hoặc nhầm khi nhắc lại.
- “Đưa công thức vào system instruction và bảo agent nhớ kết quả”: LLM tự tính số học dễ sai và không ổn định.

**Lưu ý kỹ thuật:** biến nhận giá trị từ output của action trên thực tế là **custom variable** (context variable là biến chỉ đọc). Trong các phương án của câu này, đây vẫn là đáp án đúng vì là phương án duy nhất lưu giá trị vào biến.

📚 **Tài liệu Salesforce:** [Developer Blog: Agentforce Variables – A New Way to Structure Agent Memory](https://developer.salesforce.com/blogs/2025/04/agentforce-variables-a-new-way-to-structure-agent-memory) · [Developer Blog: Control Agent Access and Decision-Making with Variables and Filters](https://developer.salesforce.com/blogs/2025/04/control-agent-access-and-decision-making-with-variables-and-filters)

Nguồn: [DumpsPedia](https://www.dumpspedia.com/agentforce-specialist-salesforce-certified-agentforce-specialist-ai-201-dumps.html) Q57

---

### **Question 13**
**Câu hỏi:**
Universal Containers (UC) wants to enable its sales team to get insights into product and competitor names mentioned during calls. How should UC meet this requirement?

**Các phương án:**
* **A.** Enable Einstein Conversation Insights, connect a recording provider, assign permission sets, and customize insights with up to 25 products.
* **B.** Enable Einstein Conversation Insights, assign permission sets, define recording managers, and customize insights with up to 50 competitor names.
* **C.** Enable Einstein Conversation Insights, enable sales recording, assign permission sets, and customize insights with up to 50 products.

**Đáp án đúng:** **A. Enable Einstein Conversation Insights, connect a recording provider, assign permission sets, and customize insights with up to 25 products.**

**Giải thích:**
Einstein Conversation Insights setup requires enabling ECI, connecting a recording provider (Zoom, Dialer, Amazon Connect, etc.), assigning permission sets, and then customizing insights for competitors, products and keywords (each insight supports up to 25 keywords). There is no separate 'enable sales recording' step.

**Giải thích (Tiếng Việt):**
**Câu hỏi đang hỏi gì:** Team sales muốn có insight về **tên sản phẩm và đối thủ** được nhắc tới trong các cuộc gọi. Thiết lập thế nào.

**Vì sao chọn “bật Einstein Conversation Insights, kết nối recording provider, gán permission set, và tuỳ chỉnh insight với tối đa 25 sản phẩm”:**
- Đây đúng các bước thiết lập ECI (nay là Conversation Intelligence):
  1. Bật tính năng trong Setup.
  2. **Kết nối nhà cung cấp ghi âm** (Sales Dialer, Zoom, Amazon Connect, Dialpad, RingCentral…) — không có bản ghi thì không có gì để phân tích.
  3. **Gán permission set** cho người dùng.
  4. **Tuỳ chỉnh insight**: khai báo danh sách đối thủ, sản phẩm, từ khoá (mỗi insight tối đa 25 từ khoá).

**Vì sao loại các phương án khác:**
- Phương án có “define recording managers… 50 competitor names”: không có bước định nghĩa recording manager, và con số không đúng.
- Phương án có “enable sales recording… 50 products”: không có bước “enable sales recording” riêng; bước đúng là kết nối recording provider.

**Ghi nhớ khi thi:** ECI = **bật → kết nối recording provider → permission set → tuỳ chỉnh insight**.

📚 **Tài liệu Salesforce:** [Trailhead: Set Up Einstein Conversation Insights for Sales](https://trailhead.salesforce.com/content/learn/modules/set-up-einstein-conversation-insights/set-up-einstein-conversation-insights-for-sales) · [Help: Einstein Conversation Insights](https://help.salesforce.com/s/articleView?language=en_US&id=sales.call_coaching.htm&type=5)

✅ **Đã sửa đáp án** (tin cậy: Trung bình): Bản Link5 ghi đáp án C – sai.

Nguồn: [DumpsPedia](https://www.dumpspedia.com/agentforce-specialist-salesforce-certified-agentforce-specialist-ai-201-dumps.html) Q61, [SalesforceExams](https://www.salesforceexams.com/Agentforce-Specialist-Practice-Questions/) Q33 (ghi sai đáp án)

---

### **Question 14**
**Câu hỏi:**
Universal Containers (UC) is expanding its Agentforce for Service capabilities to include case management. For security purposes,
UC wants the agent to verify a customer's identity before providing any case-related information. The verification must be
deterministic-ensuring that no case details are shared unless identity verification has been successfully completed.
Which approach best meets this requirement?

**Các phương án:**
* **A.** Use keywords such as " Always " and " Never " to write clear logic in Topic Instructions to verify user identity before providing any case information,
* **B.** Create a variable to store the verification status, set it as output from a “Verify Identity” action, and apply a filter so any case-related actions only run when the variable confirms verification.
* **C.** Store the verification status in a custom variable and set a global instruction that the agent should check this variable before sharing case information.

**Đáp án đúng:** **B. Create a variable to store the verification status, set it as output from a “Verify Identity” action, and apply a filter so any case-related actions only run when the variable confirms verification.**

**Giải thích:**
The AgentForce for Service Implementation Guide clearly outlines that when an agent must verify identity before performing any case-related operations, the correct method is to use a variable-based control flow. The documentation specifies: “To maintain deterministic and secure behavior, define a variable (for example, ‘isVerified’) that stores the result of an identity verification step. Use this variable as a conditional filter in the topic flow to ensure that case-related actions execute only when the variable equals ‘true’.”

This ensures that no sensitive or case-specific data is shared unless verification is explicitly confirmed. It provides a deterministic safeguard, as the system only proceeds with case data actions after the verification variable confirms completion.

Option A (“Use keywords such as ‘Always’ and ‘Never’”) relies on natural language instructions, which are not deterministic and can be misinterpreted by the model. Option C (“Use a global instruction to check the variable”) adds unnecessary complexity and lacks the control-level filtering that ensures secure flow logic. Therefore, Option B correctly implements Salesforce’s best-practice pattern for conditional execution using variables and filters in AgentForce.

**Giải thích (Tiếng Việt):**
**Câu hỏi đang hỏi gì:** Agent phải **xác minh danh tính khách** trước khi cung cấp bất kỳ thông tin case nào, và việc này phải **deterministic**.

**Vì sao chọn “tạo biến lưu trạng thái xác minh, gán từ output của action Verify Identity, rồi áp filter để mọi action liên quan case chỉ chạy khi biến xác nhận đã xác minh”:**
- **Biến** được gán bởi action xác minh (không phải LLM tự quyết).
- **Filter** khiến action về case chỉ khả dụng khi biến = true. Trước khi xác minh, LLM không thể gọi các action này → không thể lộ thông tin case.

**Vì sao loại các phương án khác:**
- “Dùng từ khoá Always/Never trong topic instruction”: instruction mạnh hơn nhưng vẫn là gợi ý, không cưỡng chế.
- “Lưu trạng thái vào custom variable và đặt global instruction yêu cầu agent kiểm tra biến”: có biến nhưng việc kiểm tra vẫn giao cho LLM qua instruction — thiếu **filter** nên không deterministic.

**Ghi nhớ khi thi:** biến chỉ có tác dụng cưỡng chế khi đi kèm **filter**.

📚 **Tài liệu Salesforce:** [Developer Blog: Control Agent Access and Decision-Making with Variables and Filters](https://developer.salesforce.com/blogs/2025/04/control-agent-access-and-decision-making-with-variables-and-filters) · [Agentforce: Levels of Determinism](https://www.salesforce.com/uk/agentforce/levels-of-determinism/)

Nguồn: [DumpsPedia](https://www.dumpspedia.com/agentforce-specialist-salesforce-certified-agentforce-specialist-ai-201-dumps.html) Q65, [CertSteps](https://www.certsteps.com/exams/Salesforce/agentforce-specialist/test/) Q52

---

### **Question 15**
**Câu hỏi:**
Universal Containers (UC) wants to enable its sales reps to explore opportunities that are similar to previously won opportunities by entering the utterance, "Show me other opportunities like this one."
How should UC achieve this in Einstein Copilot?

**Các phương án:**
* **A.** Use the standard Copilot action.
* **B.** Create a custom Copilot action calling a flow.
* **C.** Create a custom Copilot action calling an Apex class.

**Đáp án đúng:** **A. Use the standard Copilot action.**

**Giải thích:**
Agentforce for Sales includes the standard Find Similar Opportunities action, which handles 'Show me other opportunities like this one' by finding Closed Won opportunities from the last 12 months with similar characteristics. No custom action is needed.

**Giải thích (Tiếng Việt):**
**Câu hỏi đang hỏi gì:** Sales rep muốn gõ “Show me other opportunities like this one” để xem các opportunity tương tự những deal đã thắng. Làm thế nào trong Einstein Copilot.

**Vì sao chọn “dùng standard Copilot action”:**
- Đã có sẵn standard action **Find Similar Opportunities** (thuộc Agentforce for Sales): tìm các opportunity Closed Won trong 12 tháng có đặc điểm tương tự deal đang xem. Chỉ cần bật/gán action, không cần tự xây.

**Vì sao loại các phương án khác:**
- “Tạo custom action gọi flow”, “tạo custom action gọi Apex”: tự xây lại thứ đã có sẵn — tốn công, không cần thiết.

**Ghi nhớ khi thi:** luôn kiểm tra **standard action** trước khi nghĩ tới custom action.

📚 **Tài liệu Salesforce:** [Help: Standard Agent Action Reference](https://help.salesforce.com/s/articleView?language=en_US&id=sf.copilot_actions_ref.htm&type=5) · [Trailhead: Agentforce Actions for Sellers](https://trailhead.salesforce.com/content/learn/modules/einstein-copilot-sales-actions-for-sellers-quick-look/maximize-sales-performance-with-einstein-copilot-actions)

✅ **Đã sửa đáp án** (tin cậy: Cao): Bản Link5 ghi đáp án B (custom action gọi flow) – sai.

Nguồn: [DumpsPedia](https://www.dumpspedia.com/agentforce-specialist-salesforce-certified-agentforce-specialist-ai-201-dumps.html) Q71, [P2PExams – Ramirez](https://www.p2pexams.com/free-questions/salesforce-certified-agentforce-specialist-ai-201-mock-exam-by-ramirez.pdf) Q2, [SalesforceExams](https://www.salesforceexams.com/Agentforce-Specialist-Practice-Questions/) Q66 (ghi sai đáp án)

---

### **Question 16**
**Câu hỏi:**
Universal Containers (UC) wants to enable its sales team with automatic post-call visibility into mention of competitors, products, and other custom phrases.
Which feature should the Agentforce Specialist set up to enable UC's sales team?

**Các phương án:**
* **A.** Call Summaries
* **B.** Call Explorer
* **C.** Call Insights

**Đáp án đúng:** **C. Call Insights**

**Giải thích:**
To enable Universal Containers'sales team with automatic post-call visibility into mentions of competitors, products, and custom phrases, the Agentforce Specialist should set up Call Insights. Call Insights analyzes voice and video calls for key phrases, topics, and mentions, providing insights into critical aspects of the conversation. This feature automatically surfaces key details such as competitor mentions, product discussions, and custom phrases specified by the sales team.

Call Summaries provide a general overview of the call but do not specifically highlight keywords or topics.

Call Explorer is a tool for navigating through call data but does not focus on automatic insights.

For more information, refer to Salesforce's Call Insights documentation regarding the analysis of call content and extracting actionable information.

**Giải thích (Tiếng Việt):**
**Câu hỏi đang hỏi gì:** Team sales cần **tự động thấy sau mỗi cuộc gọi** các lần nhắc tới đối thủ, sản phẩm và cụm từ tuỳ chỉnh. Thiết lập tính năng nào.

**Vì sao chọn Call Insights:**
- Call Insights (thuộc Einstein Conversation Insights) tự động phân tích từng cuộc gọi đã ghi âm và **đánh dấu những chỗ nhắc tới** đối thủ, sản phẩm, từ khoá tuỳ chỉnh, hiển thị ngay trên bản ghi cuộc gọi.

**Vì sao loại các phương án khác:**
- Call Summaries: tóm tắt nội dung cuộc gọi (vấn đề chính, việc cần làm), không chuyên đánh dấu các lần nhắc từ khoá.
- Call Explorer: công cụ **tìm kiếm, khám phá** trên nhiều cuộc gọi (bạn chủ động hỏi/lọc), không phải insight tự động sau mỗi cuộc gọi.

**Ghi nhớ khi thi:** insight tự động theo từ khoá → **Call Insights**; tóm tắt → **Call Summaries**; tìm kiếm trên nhiều cuộc gọi → **Call Explorer**.

📚 **Tài liệu Salesforce:** [Help: Einstein Conversation Insights](https://help.salesforce.com/s/articleView?language=en_US&id=sales.call_coaching.htm&type=5) · [Trailhead: Set Up Einstein Conversation Insights for Sales](https://trailhead.salesforce.com/content/learn/modules/set-up-einstein-conversation-insights/set-up-einstein-conversation-insights-for-sales)

Nguồn: [DumpsPedia](https://www.dumpspedia.com/agentforce-specialist-salesforce-certified-agentforce-specialist-ai-201-dumps.html) Q77

---

### **Question 17**
**Câu hỏi:**
An Agentforce Specialist at Universal Containers observes that the agent frequently directs customers with clear billing inquiries to the general troubleshooting subagent. This misrouting is causing a spike in average handle time and missed service-level agreement targets. The contact center manager requires a solution that is quick to implement but preserves the agent’s ability to handle complex, non-linear conversations.
What is the most appropriate approach to resolve this?

**Các phương án:**
* **A.** Update the agent’s global System Instructions to include a list of forbidden keywords for each subagent.
* **B.** Audit subagent instructions for semantic competition and implement deterministic filters to guide the planner’s selection.
* **C.** Create a Router sub-flow that uses a Decision element to manually assign every incoming request to a specific subagent.

**Đáp án đúng:** **B. Audit subagent instructions for semantic competition and implement deterministic filters to guide the planner’s selection.**

**Giải thích:**
The correct answer is B because the issue is subagent misclassification caused by overlapping instructions or unclear routing boundaries. Agentforce routing depends on the agent understanding the purpose, scope, and availability of each subagent. If the billing and troubleshooting subagents are semantically competing, the correct fix is to tighten their descriptions, remove overlap, and use filters where deterministic gating is required. Option A is a weak keyword-ban strategy and will break on natural language variation. Option C creates rigid decision-tree routing and undermines the flexible, non-linear behavior expected from Agentforce agents. The best solution preserves autonomous reasoning while adding deterministic constraints where business routing must be protected. Filters and variables are specifically intended to control when subagents or actions are available.

**Giải thích (Tiếng Việt):**
**Câu hỏi đang hỏi gì:** Agent thường đưa câu hỏi **rõ ràng về billing** vào **subagent troubleshooting chung**, làm tăng thời gian xử lý. Cần giải pháp **triển khai nhanh** mà vẫn giữ khả năng xử lý hội thoại phức tạp, phi tuyến.

**Vì sao chọn “rà soát instruction của các subagent xem có cạnh tranh ngữ nghĩa không và thêm filter deterministic để định hướng việc chọn”:**
- Nguyên nhân thường gặp: mô tả (classification description/instruction) của subagent troubleshooting quá rộng, “chồng lấn” sang billing. Sửa mô tả cho rõ ranh giới giúp router chọn đúng.
- Ở chỗ cần chắc chắn, thêm **filter** (ví dụ subagent chỉ khả dụng khi một biến thoả điều kiện). Vẫn giữ khả năng suy luận linh hoạt của agent.

**Vì sao loại các phương án khác:**
- “Thêm danh sách từ cấm cho từng subagent vào system instruction”: dễ vỡ khi người dùng diễn đạt khác; không xử lý tận gốc chồng lấn mô tả.
- “Tạo sub-flow Router dùng Decision để gán cứng mọi yêu cầu”: biến agent thành cây quyết định cứng nhắc, mất khả năng xử lý hội thoại phi tuyến, và không nhanh để làm.

**Ghi nhớ khi thi:** chọn nhầm subagent → **làm rõ mô tả, bỏ chồng lấn** (+ filter khi cần deterministic).

📚 **Tài liệu Salesforce:** [Agentforce Guide: Reasoning, Subagents, Instructions, and Actions](https://www.salesforce.com/agentforce/legacy-guide/) · [Developer Blog: Control Agent Access and Decision-Making with Variables and Filters](https://developer.salesforce.com/blogs/2025/04/control-agent-access-and-decision-making-with-variables-and-filters)

Nguồn: [DumpsPedia](https://www.dumpspedia.com/agentforce-specialist-salesforce-certified-agentforce-specialist-ai-201-dumps.html) Q83

---

### **Question 18**
**Câu hỏi:**
Universal Containers (UC) wants to use Generative AI Salesforce functionality to reduce Service Agent handling time by providing recommended replies based on the existing Knowledge articles. On which AI capability should UC train the service agents?

**Các phương án:**
* **A.** Service Replies
* **B.** Case Replies
* **C.** Knowledge Replies

**Đáp án đúng:** **A. Service Replies**

**Giải thích:**
Einstein Service Replies is the generative AI feature that suggests replies for service agents, grounded in Knowledge articles and case fields (or an Agentforce Data Library). That matches the requirement for recommended replies based on existing Knowledge articles. 'Knowledge Replies' is not a standard feature name.

**Giải thích (Tiếng Việt):**
**Câu hỏi đang hỏi gì:** UC muốn dùng generative AI để giảm thời gian xử lý bằng cách **gợi ý câu trả lời dựa trên bài Knowledge**. Cần đào tạo nhân viên về khả năng nào.

**Vì sao chọn Service Replies:**
- **Einstein Service Replies** soạn câu trả lời cho nhân viên trong chat/messaging (và email), ground trên **bài Knowledge** và dữ liệu case. Nhân viên xem, chỉnh và gửi — tiết kiệm thời gian gõ.

**Vì sao loại các phương án khác:**
- Case Replies, Knowledge Replies: không phải tên tính năng chuẩn của Salesforce.

**Ghi nhớ khi thi:** gợi ý trả lời từ Knowledge → **Service Replies**.

📚 **Tài liệu Salesforce:** [Trailhead: Configure Einstein Service Replies](https://trailhead.salesforce.com/content/learn/projects/customer-service-replies-and-work-summaries/configure-einstein-service-replies)

✅ **Đã sửa đáp án** (tin cậy: Trung bình–cao): Bản Link5 ghi đáp án C "Knowledge Replies" – không phải tên tính năng chuẩn.

Nguồn: [DumpsPedia](https://www.dumpspedia.com/agentforce-specialist-salesforce-certified-agentforce-specialist-ai-201-dumps.html) Q89, [SalesforceExams](https://www.salesforceexams.com/Agentforce-Specialist-Practice-Questions/) Q58 (ghi sai đáp án)

---

### **Question 19**
**Câu hỏi:**
Universal Containers implemented Agentforce for its users. One user complains that an Agent is not deleting activities from the past 7 days. What is the reason for this issue?

**Các phương án:**
* **A.** Agentforce does not have the permission to delete the user's records.
* **B.** Agentforce Delete Record Action permission is not associated to the user.
* **C.** Agentforce does not have a standard Delete Record action.

**Đáp án đúng:** **C. Agentforce does not have a standard Delete Record action.**

**Giải thích:**
Context of the QuestionUniversal Containers (UC) uses Agentforce, a specialized AI-driven assistant for Salesforce. A user reports that an Agent is unable to delete recent activities.

Why Agentforce Cannot Delete Records

Agentforce’s Standard Actions: Agentforce typically has predefined or “standard” actions like Create, Update, or Summarize records. However, a standard Delete Record action is not part of the default set of Agentforce actions.

Implication: If Agentforce has no built-in delete functionality, it cannot remove activities—even if the user has permission to delete them in the Salesforce UI.

Why Other Options Are Incorrect

Option A – Permission to Delete the User’s Records: Standard Salesforce user permissions do not automatically extend to Agentforce’s capabilities. Even if the user can delete records, that doesn’t grant Agentforce a new action.

Option B – Agentforce Delete Record Action Permission: There is no separate “Delete Record Action permission” for Agentforce to be toggled. The relevant issue is that the standard Delete Record action does not exist within Agentforce out of the box.

ConclusionThe core reason for the issue is that Agentforce does not support a standard Delete Record action (Choice C).

**Giải thích (Tiếng Việt):**
**Câu hỏi đang hỏi gì:** Một user than agent **không xoá được** các activity trong 7 ngày qua. Lý do là gì.

**Vì sao chọn “Agentforce không có standard action Delete Record”:**
- Bộ standard action có tạo, cập nhật, truy vấn, tóm tắt bản ghi… nhưng **không có action xoá bản ghi**. Đây là thiết kế có chủ ý vì xoá là thao tác rủi ro.
- Muốn agent xoá được thì phải tự xây **custom action** (flow/Apex) và cân nhắc kỹ quyền.

**Vì sao loại các phương án khác:**
- “Agentforce không có quyền xoá bản ghi của user”: kể cả có quyền thì vẫn không có action để xoá.
- “Quyền Delete Record Action chưa gán cho user”: không tồn tại permission tên như vậy.

**Ghi nhớ khi thi:** agent **không có standard action xoá bản ghi**.

📚 **Tài liệu Salesforce:** [Help: Standard Agent Action Reference](https://help.salesforce.com/s/articleView?language=en_US&id=sf.copilot_actions_ref.htm&type=5)

Nguồn: [DumpsPedia](https://www.dumpspedia.com/agentforce-specialist-salesforce-certified-agentforce-specialist-ai-201-dumps.html) Q91, Q100, [SalesforceExams](https://www.salesforceexams.com/Agentforce-Specialist-Practice-Questions/) Q41, [VCEHome](https://www.vcehome.com/exam/agentforce-specialist.html) Q21

---

### **Question 20**
**Câu hỏi:**
Universal Containers would like to route a service agent conversation to a human agent queue. Which tool connects the service agent to the human agent queue for escalation?

**Các phương án:**
* **A.** Outbound Omni-Channel Flow
* **B.** Screen Flow
* **C.** Prompt Flow

**Đáp án đúng:** **A. Outbound Omni-Channel Flow**

**Giải thích:**
Why is Outbound Omni-Channel Flow the Correct Answer?

In Agentforce, when a service agent's conversation needs to be escalated to a human agent queue, Outbound Omni-Channel Flow is the appropriate tool to facilitate this process.

Key Features of Outbound Omni-Channel Flow in Agentforce:

Automates Escalation to a Human Agent Queue

It ensures that service requests are dynamically routed to the most appropriate human agent, based on availability, skills, and predefined business logic.

Seamless Transition from AI to Human Agents

When Einstein Copilot or another AI-powered assistant identifies a case that requires human intervention, Omni-Channel Flow automatically routes the conversation.

Ensures Proper Prioritization & Load Balancing

By leveraging Omni-Channel routing rules, the system assigns conversations efficiently, avoiding delays in customer service.

Integration with Agentforce and Service Cloud

Works directly with Salesforce Service Cloud to route cases to the appropriate agent queue.

Why Not the Other Options?

❌ B. Screen Flow

Screen Flow is used for interactive guided processes where users manually enter data in predefined steps.

It does not support automated case routing to human agents in real time.

❌ C. Prompt Flow

Prompt Flow is designed to enhance AI-generated responses and workflows rather than routing service agent interactions to human agents.

It lacks Omni-Channel integration, which is necessary for real-time queue management.

**Giải thích (Tiếng Việt):**
**Câu hỏi đang hỏi gì:** Muốn **chuyển hội thoại** của service agent sang **hàng đợi nhân viên thật**. Công cụ nào kết nối agent với hàng đợi để escalation.

**Vì sao chọn Outbound Omni-Channel Flow:**
- Kênh messaging dùng hai flow: **inbound flow** đưa hội thoại mới tới agent, và **outbound flow** chuyển hội thoại **từ agent sang hàng đợi nhân viên** khi cần escalation (dùng Route Work tới queue).
- Action Escalation của agent sẽ kích hoạt outbound flow này.

**Vì sao loại các phương án khác:**
- Screen Flow: flow có giao diện cho người dùng, không dùng để định tuyến hội thoại.
- Prompt Flow (template-triggered flow): cấp dữ liệu cho prompt template, không định tuyến.

**Ghi nhớ khi thi:** vào agent → **inbound Omni-Channel flow**; ra khỏi agent sang người → **outbound Omni-Channel flow**.

📚 **Tài liệu Salesforce:** [Trailhead: Set Up the Messaging Connection and Omni-Channel Routing](https://trailhead.salesforce.com/content/learn/modules/agentforce-deployment-quick-look/set-up-the-messaging-connection)

Nguồn: [DumpsPedia](https://www.dumpspedia.com/agentforce-specialist-salesforce-certified-agentforce-specialist-ai-201-dumps.html) Q95, [VCEHome](https://www.vcehome.com/exam/agentforce-specialist.html) Q48

---

### **Question 21**
**Câu hỏi:**
Based on the user utterance,'Show me all the customers in New York', which standard Agent action will the planner service use?

**Các phương án:**
* **A.** Query Records
* **B.** Fetch Records
* **C.** Select Records

**Đáp án đúng:** **A. Query Records**

**Giải thích:**
Why is Query Records the Correct Answer?

In Agentforce, the Planner Service is responsible for interpreting user requests and selecting the appropriate Copilot Action to fulfill them. When a user issues a command like:

" Show me all the customers in New York " ,

the system must retrieve a list of customers filtered by location.

The Query Records action is designed precisely for this purpose.

Key Features of Query Records in Agentforce:

Retrieves Data Based on Specific Field Values

This action fetches Salesforce records that match a set of criteria, such as customers located in New York.

Uses standard or custom object fields (e.g., BillingState ='New York').

Works with Large Language Models (LLMs) and Copilot Actions

When a user asks for filtered data, Query Records is the default action assigned by the Planner Service.

Optimized for Structured Data Retrieval

Ensures AI retrieves relevant CRM records quickly and accurately.

Why Not the Other Options?

❌ B. Fetch Records

This is not a standard term in Einstein Copilot or Agentforce.

No defined Agentforce action exists under this name.

❌ C. Select Records

Select Records is used to pick records from an already presented list, not to retrieve them initially.

If the user had already retrieved records and wanted to refine their selection, Select Records might be appropriate.

However, since the user's request is to retrieve records, Query Records is the correct action.

**Giải thích (Tiếng Việt):**
**Câu hỏi đang hỏi gì:** Với câu “Show me all the customers in New York”, planner sẽ dùng **standard action** nào.

**Vì sao chọn Query Records:**
- **Query Records** là standard action để tìm bản ghi theo điều kiện (ví dụ Account có BillingState = New York) và trả về danh sách.

**Vì sao loại các phương án khác:**
- Fetch Records: không phải tên standard action.
- Select Records: không phải action để truy vấn danh sách theo điều kiện.

**Ghi nhớ khi thi:** “show me / list / find records” → **Query Records**.

📚 **Tài liệu Salesforce:** [Help: Standard Agent Action Reference](https://help.salesforce.com/s/articleView?language=en_US&id=sf.copilot_actions_ref.htm&type=5)

Nguồn: [DumpsPedia](https://www.dumpspedia.com/agentforce-specialist-salesforce-certified-agentforce-specialist-ai-201-dumps.html) Q98

---

### **Question 22**
**Câu hỏi:**
At Universal Containers, a sales manager is tackling a tough challenge as several new junior sales reps struggle with objection
handling and price negotiations for complex deals. The manager lacks the time to personally guide each sales rep through their specific customer scenarios before their critical meetings. The junior sales reps have asked for a tool that would allow them to
practice their pitches by simulating tough conversations and receive personalized feedback that is specific to the commerce opportunity they are working on.
Which Salesforce solution should an Agentforce Specialist recommend?

**Các phương án:**
* **A.** Employee Coach
* **B.** SDR Agent
* **C.** Sales Coach

**Đáp án đúng:** **C. Sales Coach**

**Giải thích:**
The AgentForce for Sales Overview defines Sales Coach as the AI-powered solution designed to help sales professionals practice and improve selling skills. The guide describes: “Sales Coach simulates customer interactions, allows reps to role-play objection handling, and provides personalized feedback based on real opportunity data.”

This directly matches the scenario where sales reps want to practice negotiation and objection handling with scenario-specific feedback.

Option A (Employee Coach) is intended for internal employee enablement and HR training use cases, not sales coaching.

Option B (SDR Agent) focuses on lead nurturing and prospecting, not sales training.

Therefore, Option C — Sales Coach — is the correct recommendation for simulation-based, personalized sales skill development.

**Giải thích (Tiếng Việt):**
**Câu hỏi đang hỏi gì:** Sales rep mới gặp khó khi xử lý phản đối và đàm phán giá. Họ muốn **luyện tập** bằng cách **mô phỏng cuộc trò chuyện khó** và nhận **phản hồi cá nhân hoá** theo đúng opportunity đang làm. Khuyến nghị giải pháp nào.

**Vì sao chọn Sales Coach:**
- Agentforce **Sales Coach** đóng vai khách hàng/người mua để rep **luyện tập (role-play)**, rồi đưa phản hồi dựa trên dữ liệu thật của deal (giai đoạn, sản phẩm, đối thủ…).

**Vì sao loại các phương án khác:**
- Employee Coach: không phải giải pháp luyện bán hàng theo từng deal.
- SDR Agent: tiếp cận và sàng lọc lead thay cho người, không huấn luyện rep.

**Ghi nhớ khi thi:** role-play + feedback theo deal → **Sales Coach**.

📚 **Tài liệu Salesforce:** [Trailhead: Configure and Activate Your Sales Coaching Agent](https://trailhead.salesforce.com/content/learn/projects/build-your-first-sales-coach/configure-and-activate-your-sales-coaching-agent)

Nguồn: [DumpsPedia](https://www.dumpspedia.com/agentforce-specialist-salesforce-certified-agentforce-specialist-ai-201-dumps.html) Q101, [CertSteps](https://www.certsteps.com/exams/Salesforce/agentforce-specialist/test/) Q17

---

### **Question 23**
**Câu hỏi:**
Which element should an Agentforce Specialist use in an Omni-Flow to route conversations to an agent?

**Các phương án:**
* **A.** Route Conversation
* **B.** Route Work
* **C.** Route to Agent

**Đáp án đúng:** **B. Route Work**

**Giải thích:**
The correct answer is B because Omni-Channel routing uses the Route Work action element to send work items, including supported messaging conversations, to the correct destination. When routing to an Agentforce Service Agent, the inbound Omni-Channel flow is configured so Route Work targets the Agentforce Service Agent as the routing destination. “Route Conversation” and “Route to Agent” sound descriptive, but they are not the correct Omni-Flow element name for this routing configuration. This distinction matters because Agentforce channel deployment depends on standard Omni-Channel  routing mechanics. The flow receives the messaging session or work item, evaluates routing logic, and Route Work performs the actual transfer to the AI service agent target. Therefore, the required element is Route Work.

**Giải thích (Tiếng Việt):**
**Câu hỏi đang hỏi gì:** Trong **Omni-Channel flow**, dùng element nào để định tuyến hội thoại tới agent.

**Vì sao chọn Route Work:**
- **Route Work** là action dùng trong Omni-Channel flow để gửi work item (messaging session, case, chat) tới đích: Agentforce Service Agent, queue hay nhân viên. Cấu hình: Service Channel = Messaging, Route To = Agentforce Service Agent, kèm fallback queue.

**Vì sao loại các phương án khác:**
- Route Conversation, Route to Agent: nghe hợp lý nhưng không phải tên element thật.

**Ghi nhớ khi thi:** Omni-Channel flow → **Route Work**.

📚 **Tài liệu Salesforce:** [Trailhead: Set Up the Messaging Connection and Omni-Channel Routing](https://trailhead.salesforce.com/content/learn/modules/agentforce-deployment-quick-look/set-up-the-messaging-connection)

Nguồn: [DumpsPedia](https://www.dumpspedia.com/agentforce-specialist-salesforce-certified-agentforce-specialist-ai-201-dumps.html) Q102

---

### **Question 24**
**Câu hỏi:**
Universal Containers is building a custom agent and creating a new Apex action that accepts a collection of text values, such as a list of product names, as an input parameter. The Agentforce Specialist is configuring the action’s metadata in Agentforce Assets and needs to properly map this input so the reasoning engine can pass the list of strings correctly.
When defining this input, which complex_data_type_name should the Agentforce Specialist use?

**Các phương án:**
* **A.** lightning__stringType
* **B.** apex__String
* **C.** lightning__textType

**Đáp án đúng:** **C. lightning__textType**

**Giải thích:**
Agentforce action metadata must use a supported standard Lightning type. The official list of Standard Lightning Types includes lightning__textType for text values; there is no lightning__stringType standard type, and apex__String is an Apex language type rather than an action schema type. A list of strings is therefore declared with lightning__textType as the item type (in Agent Script: list[string]; in Agentforce Assets the Action Definition dropdown sets complex_data_type_name to lightning__textType).

**Giải thích (Tiếng Việt):**
**Câu hỏi đang hỏi gì:** Apex action nhận **danh sách giá trị văn bản** (ví dụ danh sách tên sản phẩm). Khi cấu hình metadata của action trong Agentforce Assets, dùng **complex_data_type_name** nào để reasoning engine truyền đúng danh sách chuỗi.

**Vì sao chọn lightning__textType:**
- Input/output của agent action phải khai báo bằng **Lightning type chuẩn**. Trong danh sách Standard Lightning Types chính thức, kiểu cho văn bản là **lightning__textType**; danh sách chuỗi là list với phần tử kiểu text (trong Agent Script: `list[string]`).
- Dropdown Action Definition trong Agentforce Assets sẽ đặt complex_data_type_name = lightning__textType cho input dạng chuỗi.

**Vì sao loại các phương án khác:**
- lightning__stringType: không có trong danh sách Standard Lightning Types.
- apex__String: là kiểu của ngôn ngữ Apex, không phải kiểu trong schema của action.

**Ghi nhớ khi thi:** Lightning type cho text → **lightning__textType**.

📚 **Tài liệu Salesforce:** [Developer Guide: Standard Lightning Types](https://developer.salesforce.com/docs/ai/agentforce/guide/lightning-types-standard.html) · [Agent Script Reference: Actions](https://developer.salesforce.com/docs/ai/agentforce/guide/ascript-ref-actions.html)

✅ **Đã sửa đáp án** (tin cậy: Trung bình): Bản gốc (Link1/Link8) ghi đáp án A lightning__stringType – kiểu này không có trong danh sách Standard Lightning Types.

Nguồn: [DumpsPedia](https://www.dumpspedia.com/agentforce-specialist-salesforce-certified-agentforce-specialist-ai-201-dumps.html) Q105

---

### **Question 25**
**Câu hỏi:**
Where should the Agentforce Specialist go to add/update actions assigned to a copilot?

**Các phương án:**
* **A.** Copilot Actions page, the record page for the copilot action, or the Copilot Action Library tab
* **B.** Copilot Actions page or Global Actions
* **C.** Copilot Detail page, Global Actions, or the record page for the copilot action

**Đáp án đúng:** **A. Copilot Actions page, the record page for the copilot action, or the Copilot Action Library tab**

**Giải thích:**
To add or update actions assigned to a copilot, an Agentforce Specialist can manage this through several areas:
- **Copilot Actions Page:** This is the central location where copilot actions are managed and configured.
- **Record Page for the Copilot Action:** From the record page, individual copilot actions can be updated or modified.
- **Copilot Action Library Tab:** This tab serves as a repository where predefined or custom actions for Copilot can be accessed and modified.

These areas provide flexibility in managing and updating the actions assigned to Copilot, ensuring that the AI assistant remains aligned with business requirements and processes.

The other options are incorrect:
- B misses the Copilot Action Library, which is crucial for managing actions.
- C includes the Copilot Detail page, which isn't the primary place for action management.

*References:*
- Salesforce Documentation on Managing Copilot Actions
- Salesforce Agentforce Specialist Guide on Copilot Action Management

**Giải thích (Tiếng Việt):**
**Câu hỏi đang hỏi gì:** Để thêm hoặc cập nhật action gán cho copilot, Agentforce Specialist vào đâu.

**Vì sao chọn “trang Copilot Actions, trang bản ghi của copilot action, hoặc tab Copilot Action Library”:**
- Ở giao diện Einstein Copilot (cũ), action được quản lý ở ba nơi: **Copilot Actions** (danh sách và tạo mới), **trang chi tiết của từng action** (sửa instruction, input/output), và **Copilot Action Library** (gán action có sẵn vào copilot).

**Vì sao loại các phương án khác:**
- Phương án có Global Actions: Global Actions là quick action của Salesforce, không phải nơi quản lý copilot action.
- Phương án có Copilot Detail page: không phải nơi chính để thêm/sửa action.

**Ghi nhớ khi thi:** câu theo giao diện cũ; hiện nay action được quản lý trong **Agentforce Assets** và gán vào topic/subagent trong **Agentforce Builder**.

📚 **Tài liệu Salesforce:** [Help: Standard Agent Action Reference](https://help.salesforce.com/s/articleView?language=en_US&id=sf.copilot_actions_ref.htm&type=5)

Nguồn: [DumpsPedia](https://www.dumpspedia.com/agentforce-specialist-salesforce-certified-agentforce-specialist-ai-201-dumps.html) Q110, [P2PExams – Riley](https://www.p2pexams.com/free-questions/free-salesforce-certified-agentforce-specialist-ai-201-practice-questions-by-riley.pdf) Q9, [SalesforceExams](https://www.salesforceexams.com/Agentforce-Specialist-Practice-Questions/) Q24

---

### **Question 26**
**Câu hỏi:**
What is a valid option for Omni-Channel routing for a messaging channel?

**Các phương án:**
* **A.** Agentforce Service Agent
* **B.** Autolaunched flow
* **C.** Agentforce Employee Agent

**Đáp án đúng:** **A. Agentforce Service Agent**

**Giải thích:**
The correct answer is A because a messaging channel can be routed through Omni-Channel to an Agentforce Service Agent. In this configuration, Salesforce uses an inbound Omni-Channel flow and Route Work logic to direct the customer conversation to the Service Agent. This is the valid routing target for customer-facing service conversations over messaging. Option B is wrong because an autolaunched flow can execute automation, but it is not the agent routing destination for a messaging session. Option C is wrong because Employee Agents are designed for internal employee assistance, not customer messaging channel routing. Salesforce documentation for Agentforce Service Agent explains that messaging channels can be connected by creating an inbound Omni-Channel flow that routes messages to the agent.

**Giải thích (Tiếng Việt):**
**Câu hỏi đang hỏi gì:** Lựa chọn hợp lệ cho **định tuyến Omni-Channel** của một kênh messaging.

**Vì sao chọn Agentforce Service Agent:**
- Trong Omni-Channel flow, Route Work có thể định tuyến messaging session tới **Agentforce Service Agent** (cũng như tới queue hoặc nhân viên). Service Agent là loại agent dành cho khách hàng bên ngoài trên các kênh messaging.

**Vì sao loại các phương án khác:**
- Autolaunched flow: là tự động hoá, không phải đích nhận hội thoại.
- Agentforce Employee Agent: dành cho nhân viên nội bộ (trong Salesforce, Slack), không nhận hội thoại từ kênh messaging của khách.

**Ghi nhớ khi thi:** messaging của khách → **Service Agent**; nội bộ, Slack → **Employee Agent**.

📚 **Tài liệu Salesforce:** [Trailhead: Set Up the Messaging Connection and Omni-Channel Routing](https://trailhead.salesforce.com/content/learn/modules/agentforce-deployment-quick-look/set-up-the-messaging-connection) · [Trailhead: Create a Service Agent with Agentforce Builder](https://trailhead.salesforce.com/content/learn/modules/quick-start-assemble-a-service-agent-with-agentforce-builder/build-with-agentforce-builder)

Nguồn: [DumpsPedia](https://www.dumpspedia.com/agentforce-specialist-salesforce-certified-agentforce-specialist-ai-201-dumps.html) Q111

---

### **Question 27**
**Câu hỏi:**
An Agentforce Specialist wants to ensure their custom agent action performs as expected in conversations.
What should the Agentforce Specialist focus on when creating action instructions?

**Các phương án:**
* **A.** Write concise agent action instructions and test in Agentforce Builder.
* **B.** Ensure the agent action label matches the utterance’s intent.
* **C.** Include comprehensive detailed descriptions and perform smoke testing.

**Đáp án đúng:** **A. Write concise agent action instructions and test in Agentforce Builder.**

**Giải thích:**
The AgentForce Action Design Guide emphasizes that concise and clear action instructions are essential for predictable and reliable agent behavior. The documentation states: “Action instructions should be concise, clearly define the purpose of the action, and specify its expected inputs and outputs. Each action must be validated through testing in AgentForce Builder to confirm the LLM interprets and executes it as intended.”

This aligns with Option A, which focuses on clarity and testing.

Option B incorrectly focuses on label-intent matching, which is a naming best practice but not sufficient for accuracy.

Option C promotes overly detailed instructions, which can lead to LLM confusion and inconsistent results.

Therefore, Option A best aligns with Salesforce’s official best practices for creating and validating custom actions.

**Giải thích (Tiếng Việt):**
**Câu hỏi đang hỏi gì:** Muốn custom agent action hoạt động đúng trong hội thoại. Khi viết **action instruction** nên tập trung vào gì.

**Vì sao chọn “viết instruction ngắn gọn và test trong Agentforce Builder”:**
- Instruction ngắn gọn, rõ ràng: action làm gì, khi nào dùng, cần input gì, khác các action khác thế nào. LLM dễ hiểu và chọn đúng.
- **Test** trong Agentforce Builder (khung preview) với nhiều câu nói để xem agent có chọn đúng action và truyền đúng input không, rồi chỉnh.

**Vì sao loại các phương án khác:**
- “Đặt label action khớp ý định của câu nói”: label giúp người đọc, nhưng LLM dựa chủ yếu vào instruction; chỉ đặt label đẹp là không đủ.
- “Viết mô tả thật chi tiết và smoke test”: mô tả quá dài dễ gây nhiễu; smoke test (kiểm tra sơ bộ) không đủ để chắc action được chọn đúng.

**Ghi nhớ khi thi:** instruction **ngắn gọn, rõ ràng** + **test bằng hội thoại**.

📚 **Tài liệu Salesforce:** [Agentforce Guide: Reasoning, Subagents, Instructions, and Actions](https://www.salesforce.com/agentforce/legacy-guide/) · [Trailhead: Five-Step Testing Strategy for Agents](https://trailhead.salesforce.com/content/learn/modules/agentforce-testing-tools-and-strategies/refine-your-agents-using-a-five-step-testing-strategy)

Nguồn: [DumpsPedia](https://www.dumpspedia.com/agentforce-specialist-salesforce-certified-agentforce-specialist-ai-201-dumps.html) Q113, [VCEHome](https://www.vcehome.com/exam/agentforce-specialist.html) Q68, [CertSteps](https://www.certsteps.com/exams/Salesforce/agentforce-specialist/test/) Q30

---

### **Question 28**
**Câu hỏi:**
Universal Containers (UC) currently tracks Leads with a custom object. UC is preparing to implement the Sales Development Representative (SDR) Agent. Which consideration should UC keep in mind?

**Các phương án:**
* **A.** Agentforce SDR only works with the standard Lead object.
* **B.** Agentforce SDR only works on Opportunities.
* **C.** Agentforce SDR only supports custom objects associated with Accounts.

**Đáp án đúng:** **A. Agentforce SDR only works with the standard Lead object.**

**Giải thích:**
Universal Containers (UC) uses a custom object for Leads and plans to implement the Agentforce Sales Development Representative (SDR) Agent. The SDR Agent is a prebuilt, configurable AI agent designed to assist sales teams by qualifying leads and scheduling meetings. Let's evaluate the options based on its functionality and limitations.

- **Option A:** Agentforce SDR only works with the standard Lead object. Per Salesforce documentation, the Agentforce SDR Agent is specifically designed to interact with the standard Lead object in Salesforce. It includes preconfigured logic to qualify leads, update lead statuses, and schedule meetings, all of which rely on standard Lead fields (e.g., Lead Status, Email, Phone). Since UC tracks leads in a custom object, this is a critical consideration---they would need to migrate data to the standard Lead object or create a workaround (e.g., mapping custom object data to Leads) to leverage the SDR Agent effectively. This limitation is accurate and aligns with the SDR Agent's out-of-the-box capabilities.
- **Option B:** Agentforce SDR only works on Opportunities. The SDR Agent's primary focus is lead qualification and initial engagement, not opportunity management. Opportunities are handled by other roles (e.g., Account Executives) and potentially other Agentforce agents (e.g., Sales Agent), not the SDR Agent. This option is incorrect, as it misaligns with the SDR Agent's purpose.
- **Option C:** Agentforce SDR only supports custom objects associated with Accounts. There's no evidence in Salesforce documentation that the SDR Agent supports custom objects, even those related to Accounts. The SDR Agent is tightly coupled with the standard Lead object and does not natively extend to custom objects, regardless of their relationships. This option is incorrect.

**Why Option A is Correct:**
The Agentforce SDR Agent's reliance on the standard Lead object is a documented constraint. UC must consider this when planning implementation, potentially requiring data migration or process adjustments to align their custom object with the SDR Agent's capabilities. This ensures the agent can perform its intended functions, such as lead qualification and meeting scheduling.

*References:*
- Salesforce Agentforce Documentation: SDR Agent Setup -- Specifies the SDR Agent's dependency on the standard Lead object.
- Trailhead: Explore Agentforce Sales Agents -- Describes SDR Agent functionality tied to Leads.
- Salesforce Help: Agentforce Prebuilt Agents -- Confirms Lead object requirement for SDR Agent.

**Giải thích (Tiếng Việt):**
**Câu hỏi đang hỏi gì:** UC đang quản lý lead bằng **custom object**, chuẩn bị triển khai SDR Agent. Cần lưu ý gì.

**Vì sao chọn “Agentforce SDR chỉ làm việc với object Lead chuẩn”:**
- SDR Agent được thiết kế sẵn quanh object **Lead** chuẩn: đọc thông tin lead, gửi email tiếp cận, trả lời câu hỏi, cập nhật trạng thái, đặt lịch hẹn.
- Vì vậy UC phải chuyển dữ liệu sang Lead chuẩn (hoặc có giải pháp map dữ liệu) để dùng được SDR Agent.

**Vì sao loại các phương án khác:**
- “Chỉ làm việc với Opportunity”: sai — SDR làm việc ở giai đoạn lead, trước opportunity.
- “Chỉ hỗ trợ custom object liên quan tới Account”: SDR không hỗ trợ custom object cho vai trò lead.

**Ghi nhớ khi thi:** SDR Agent ↔ **Lead chuẩn**.

📚 **Tài liệu Salesforce:** [Trailhead: Discover Agentforce Sales Agents](https://trailhead.salesforce.com/content/learn/modules/agentforce-sales-agents-quick-look/discover-agentforce-sales-agents)

Nguồn: [P2PExams – Riley](https://www.p2pexams.com/free-questions/free-salesforce-certified-agentforce-specialist-ai-201-practice-questions-by-riley.pdf) Q4, [SalesforceExams](https://www.salesforceexams.com/Agentforce-Specialist-Practice-Questions/) Q55

---

### **Question 29**
**Câu hỏi:**
Universal Containers (UC) is setting up a new Agentforce Service Agent. The company has sensitive medical product research stored internally and wants to ensure the agent cannot access it.
What should UC do?

**Các phương án:**
* **A.** Assign the Agentforce Service Agent user the lowest possible role in the organization's hierarchy to block access.
* **B.** Disable the Agentforce Service Agent's ability to use any Salesforce custom object or related fields.
* **C.** Follow the principle of least privilege and avoid granting permission to view the Medical Product object or related records.

**Đáp án đúng:** **C. Follow the principle of least privilege and avoid granting permission to view the Medical Product object or related records.**

**Giải thích:**
The AgentForce Security and Access Control Best Practices Guide emphasizes the principle of least privilege, which means granting each agent only the permissions strictly necessary to perform its defined tasks.

To prevent unauthorized access to sensitive data such as medical research, administrators should exclude permissions for the Medical Product object and related records from the AgentForce Service Agent's permission set group. This approach ensures that even if the reasoning engine processes a related query, it cannot retrieve or expose data it lacks access to.

Option A is partially effective but not sufficient since Salesforce role hierarchy does not fully restrict record access. Option B is over-restrictive and would prevent legitimate operations involving other custom objects.

Thus, the correct answer is Option C -- Follow the principle of least privilege and avoid granting permission to view the Medical Product object or related records.

**Giải thích (Tiếng Việt):**
**Câu hỏi đang hỏi gì:** UC có dữ liệu nghiên cứu sản phẩm y tế nhạy cảm trong Salesforce và muốn chắc chắn **Service Agent không truy cập được**. Nên làm gì.

**Vì sao chọn “theo nguyên tắc least privilege, không cấp quyền xem object Medical Product và bản ghi liên quan”:**
- Agent chỉ thấy được những gì **agent user** có quyền. Agent user được tạo với quyền tối thiểu; chỉ cấp thêm đúng những gì cần cho nghiệp vụ (qua permission set).
- Không cấp quyền object/field cho Medical Product → agent không thể đọc hay làm lộ dữ liệu đó, dù khách có hỏi.

**Vì sao loại các phương án khác:**
- “Gán role thấp nhất trong role hierarchy”: role chỉ ảnh hưởng sharing của bản ghi; nếu có quyền object và sharing mặc định public thì vẫn đọc được.
- “Tắt khả năng dùng mọi custom object của agent”: quá rộng, chặn cả những object cần cho nghiệp vụ.

**Ghi nhớ khi thi:** bảo vệ dữ liệu khỏi agent → **least privilege trên agent user** (quyền object/field).

📚 **Tài liệu Salesforce:** [Help: Configure Service Agent Access](https://help.salesforce.com/s/articleView?language=en_US&id=ai.agent_user.htm&type=5) · [Help: Service Agent Readiness & Setup Best Practices](https://help.salesforce.com/s/articleView?id=005317651&language=en_US&type=1)

Nguồn: [P2PExams – Ramirez](https://www.p2pexams.com/free-questions/salesforce-certified-agentforce-specialist-ai-201-mock-exam-by-ramirez.pdf) Q1, [VCEHome](https://www.vcehome.com/exam/agentforce-specialist.html) Q62, [CertSteps](https://www.certsteps.com/exams/Salesforce/agentforce-specialist/test/) Q59

---

### **Question 30**
**Câu hỏi:**
Universal Containers (UC) has recently received an increased number of support cases. As a result, UC has hired more customer support reps and has started to assign some of the ongoing cases to newer reps.
Which generative AI solution should the new support reps use to understand the details of a case without reading through each case comment?

**Các phương án:**
* **A.** Einstein Copilot
* **B.** Einstein Sales Summaries
* **C.** Einstein Work Summaries

**Đáp án đúng:** **C. Einstein Work Summaries**

**Giải thích:**
UC’s problem is:
New support reps are assigned existing, ongoing cases.
Reading through all case comments and history can be time-consuming and overwhelming.
This scenario is the exact use case for Einstein Work Summaries. Here’s why:
✅ Einstein Work Summaries:
Uses generative AI to analyze case comments, emails, activities, and related records.
Generates a concise, natural-language summary of the case history, including:
. Customer issue context.
. Actions already taken.
. Current case status.
. Next suggested steps.
It helps new agents quickly get up to speed without manually reading each comment, improving efficiency and consistency.
Hence, Option C is correct.
Option A (Einstein Copilot) is incorrect in this context:
Copilot can answer questions conversationally and help with tasks.
However, the specific feature for summarizing case details is handled by Work Summaries, not Copilot alone.
Option B (Einstein Sales Summaries) is incorrect:
Sales Summaries are designed for opportunities, leads, and sales activities, summarizing sales calls, meetings, and CRM notes.
They’re not built for support cases or service workflows.
Therefore, the solution UC’s new support reps should use is:
C. Einstein Work Summaries
🔗 Reference
Salesforce Help — Einstein Work Summaries Overview
Salesforce Blog — How Einstein Work Summaries Help Agents Save Time
Salesforce Release Notes — Einstein Work Summaries for Service Cloud

**Giải thích (Tiếng Việt):**
**Câu hỏi đang hỏi gì:** Nhân viên mới được giao các case đang xử lý dở. Cần giải pháp generative AI để **hiểu nhanh chi tiết case** mà không phải đọc từng comment.

**Vì sao chọn Einstein Work Summaries:**
- Work Summaries tạo tóm tắt (summary, issue, resolution) từ cuộc trao đổi với khách, giúp người nhận bàn giao nắm ngay tình hình.

**Vì sao loại các phương án khác:**
- Einstein Copilot: trợ lý hội thoại chung; không phải tính năng tóm tắt case chuyên biệt mà đề hướng tới.
- Einstein Sales Summaries: dành cho dữ liệu bán hàng (opportunity, account), không phải case.

**Ghi nhớ khi thi:** tóm tắt công việc dịch vụ để bàn giao → **Work Summaries**.

📚 **Tài liệu Salesforce:** [Trailhead: Configure and Activate Work Summaries](https://trailhead.salesforce.com/content/learn/modules/einstein-work-summaries-service/configure-activate-work-summaries)

Nguồn: [SalesforceExams](https://www.salesforceexams.com/Agentforce-Specialist-Practice-Questions/) Q10, [VCEHome](https://www.vcehome.com/exam/agentforce-specialist.html) Q15

---

### **Question 31**
**Câu hỏi:**
Universal Containers (UC) plans to send one of three different emails to its customers based on the customer's lifetime value score and their market segment.
Considering that UC are required to explain why an e-mail was selected, which AI model should UC use to achieve this?

**Các phương án:**
* **A.** Predictive model and generative model
* **B.** Generative model
* **C.** Predictive model

**Đáp án đúng:** **C. Predictive model**

**Giải thích:**
Choosing one of three existing emails based on lifetime value and market segment is a prediction/classification problem. A predictive model (for example in Model Builder) can explain which factors drove the choice. No new content needs to be generated, so a generative model is not required.

**Giải thích (Tiếng Việt):**
**Câu hỏi đang hỏi gì:** UC sẽ gửi **một trong ba email có sẵn** cho khách dựa trên điểm lifetime value và phân khúc thị trường, và **phải giải thích được** vì sao chọn email đó. Dùng loại model nào.

**Vì sao chọn predictive model:**
- Việc cần làm là **chọn/phân loại** (email 1, 2 hay 3) dựa trên dữ liệu — đây là bài toán predictive.
- Model predictive (ví dụ trong Model Builder) cho biết **các yếu tố ảnh hưởng** tới kết quả, nên giải thích được lý do chọn. Không cần sinh nội dung mới vì email đã có sẵn.

**Vì sao loại các phương án khác:**
- “Predictive + generative”: không cần generative vì không phải viết email mới; thêm generative làm phức tạp và khó giải thích hơn.
- “Generative model”: không phù hợp cho việc chọn có giải thích; LLM không đưa ra được lý do có cơ sở thống kê.

**Ghi nhớ khi thi:** chọn/phân loại/chấm điểm, cần giải thích → **predictive**; viết nội dung mới → **generative**.

📚 **Tài liệu Salesforce:** [Developer Blog: How to Build a Predictive AI Model in Data Cloud](https://developer.salesforce.com/blogs/2024/07/how-to-build-a-predictive-ai-model-in-data-cloud) · [Developer Guide: AI Models (Einstein Studio)](https://developer.salesforce.com/docs/einstein/genai/guide/get-started-einstein-studio.html)

✅ **Đã sửa đáp án** (tin cậy: Trung bình): Bản Link5 ghi đáp án A (Predictive + Generative) – không cần generative model.

Nguồn: [SalesforceExams](https://www.salesforceexams.com/Agentforce-Specialist-Practice-Questions/) Q14 (ghi sai đáp án)

---

### **Question 32**
**Câu hỏi:**
An Agentforce is creating a custom action for Agentforce.
Which setting should the Agentforce Specialist test and iterate on to ensure the action performs as expected?

**Các phương án:**
* **A.** Action Name
* **B.** Action Input
* **C.** Action Instructions

**Đáp án đúng:** **C. Action Instructions**

**Giải thích:**
When creating a custom action for Einstein Bots in Salesforce (including Agentforce), Action Instructions are critical for defining how the bot processes and executes the action. These instructions guide the bot on the logic to follow, such as API calls, data transformations, or conditional steps. Testing and iterating on the instructions ensures the bot understands how to handle dynamic inputs, external integrations, and decision- making.
Salesforce documentation emphasizes that Action Instructions directly impact the bot’s ability to execute workflows accurately. For example, poorly defined instructions may lead to incorrect API payloads or failure to parse responses. The Einstein Bot Developer Guide highlights that refining instructions is essential for aligning the bot’s behavior with business requirements.
In contrast:
Action Name (A) is a static identifier and does not affect functionality.
Action Input (B) defines parameters passed to the action but does not dictate execution logic.
Thus, iterating on Action Instructions (C) ensures the action performs as expected.

**Giải thích (Tiếng Việt):**
**Câu hỏi đang hỏi gì:** Khi tạo custom action, cần **test và lặp lại** trên setting nào để action hoạt động đúng.

**Vì sao chọn Action Instructions:**
- Instruction quyết định **khi nào** LLM chọn action và **cách** nó điền input. Đây là phần cần chỉnh nhiều nhất qua các lần test: thêm điều kiện dùng, phân biệt với action khác, mô tả input rõ hơn.

**Vì sao loại các phương án khác:**
- Action Name: chỉ là định danh, ít ảnh hưởng tới việc chọn action.
- Action Input: là định nghĩa tham số; quan trọng nhưng ổn định, không phải phần quyết định agent có chọn đúng hay không.

**Ghi nhớ khi thi:** tinh chỉnh hành vi action → **instruction**.

📚 **Tài liệu Salesforce:** [Agentforce Guide: Reasoning, Subagents, Instructions, and Actions](https://www.salesforce.com/agentforce/legacy-guide/)

Nguồn: [SalesforceExams](https://www.salesforceexams.com/Agentforce-Specialist-Practice-Questions/) Q19

---

### **Question 33**
**Câu hỏi:**
Universal Containers (UC) has a legacy system that needs to integrate with Salesforce. UC wishes to create a digest of account action plans using the generative API feature.
Which API service should UC use to meet this requirement?

**Các phương án:**
* **A.** REST API
* **B.** Metadata API
* **C.** SOAP API

**Đáp án đúng:** **A. REST API**

**Giải thích:**
To generate account action plans using Salesforce’s generative AI features, Universal Containers (UC) should use:
REST API
Why? The Einstein Generative API (part of Salesforce’s AI services) is REST-based and allows:
. Programmatic access to prompt templates and LLM-generated content.
. Integration with legacy systems via HTTP requests.
. Example: Call the API to generate an action plan from a prompt template grounded in Account data.
Why Not the Other Options?
B. "Metadata API":
Used for configuration management (e.g., deploying objects), not generative AI.
C. "SOAP API":
While functional, it’s less efficient for AI integrations compared to REST.
Implementation Steps:
Enable Einstein Generative API in Setup.
Use REST endpoints like:
POST /services/data/vXX.X/einstein/generativeai/prompts
Pass Account data as grounding inputs.
Reference:
Salesforce Help - Einstein Generative API

**Giải thích (Tiếng Việt):**
**Câu hỏi đang hỏi gì:** Hệ thống cũ cần tích hợp với Salesforce để **tạo bản tổng hợp kế hoạch hành động của account** bằng tính năng generative API. Dùng API nào.

**Vì sao chọn REST API:**
- Các API generative của Salesforce đều là **REST**: Models API (gọi LLM qua Trust Layer), Connect REST API để resolve prompt template, Agent API để làm việc với agent.
- Hệ thống cũ gọi qua HTTP/JSON, dễ tích hợp.

**Vì sao loại các phương án khác:**
- Metadata API: dùng để lấy/deploy cấu hình, không gọi AI.
- SOAP API: không phải giao thức của các API generative.

**Ghi nhớ khi thi:** gọi generative AI từ bên ngoài → **REST** (Models API, Connect REST API, Agent API).

📚 **Tài liệu Salesforce:** [Trailhead: Learn the Basics of the Models API](https://trailhead.salesforce.com/content/learn/modules/get-started-with-einstein-models-api/learn-the-basics-of-models-api) · [Developer Blog: Invoke Prompt Templates from Flow, Apex, or the REST API](https://developer.salesforce.com/blogs/2024/04/invoke-prompt-templates-from-flow-apex-or-the-rest-api)

Nguồn: [SalesforceExams](https://www.salesforceexams.com/Agentforce-Specialist-Practice-Questions/) Q27

---

### **Question 34**
**Câu hỏi:**
Which element in the Omni-Channel Flow should be used to connect the flow with the agent?

**Các phương án:**
* **A.** Route Work Action
* **B.** Assignment
* **C.** Decision

**Đáp án đúng:** **A. Route Work Action**

**Giải thích:**
In an Omni-Channel Flow, the element used to connect the flow with the agent (or route the work to the correct queue or skill-based agent) is the:
✅ Route Work Action
This action is specifically designed to send work items (like chats, cases, or messaging sessions) to Omni-Channel routing, so they can be picked up by the most appropriate human agent based on availability, skills, or queue membership.
📘 Salesforce Reference:
Source: Salesforce Help – Route Work Action in Omni-Channel Flows
“Use the Route Work action in an Omni-Channel flow to assign work items to the most suitable agent or queue using Omni-Channel routing.”
🔍 Breakdown of Incorrect Options:
B. Assignment
❌ Incorrect – The Assignment element is used to set variables or values within the flow, but it doesn’t route or connect the work to an agent.
C. Decision
❌ Incorrect – The Decision element is used for conditional logic within the flow (like if/then branching), not for routing or assigning work to agents.
✅ Summary:
To connect a flow with an agent in Omni-Channel, use the Route Work Action, which initiates routing to the appropriate agent or queue.

**Giải thích (Tiếng Việt):**
**Câu hỏi đang hỏi gì:** Element nào trong Omni-Channel flow dùng để **kết nối flow với agent**.

**Vì sao chọn Route Work Action:**
- **Route Work** chuyển work item (messaging session, case…) tới đích định tuyến: Agentforce Service Agent, queue, kỹ năng hay nhân viên cụ thể.

**Vì sao loại các phương án khác:**
- Assignment: gán giá trị cho biến trong flow, không định tuyến.
- Decision: rẽ nhánh theo điều kiện, không định tuyến.

**Ghi nhớ khi thi:** Omni-Channel flow → **Route Work**.

📚 **Tài liệu Salesforce:** [Trailhead: Set Up the Messaging Connection and Omni-Channel Routing](https://trailhead.salesforce.com/content/learn/modules/agentforce-deployment-quick-look/set-up-the-messaging-connection)

Nguồn: [SalesforceExams](https://www.salesforceexams.com/Agentforce-Specialist-Practice-Questions/) Q30

---

### **Question 35**
**Câu hỏi:**
Universal Containers wants to reduce overall customer support handling time by minimizing the time spent typing routine answers for common questions in-chat, and reducing the post-chat analysis by suggesting values for case fields. Which combination of Agentforce for Service features enables this effort?

**Các phương án:**
* **A.** Einstein Reply Recommendations and Case Classification
* **B.** Einstein Reply Recommendations and Case Summaries
* **C.** Einstein Service Replies and Work Summaries

**Đáp án đúng:** **A. Einstein Reply Recommendations and Case Classification**

**Giải thích:**
Universal Containers (UC) aims to streamline customer support by addressing two goals: reducing in-chat typing time for routine answers and minimizing post-chat analysis by auto-suggesting case field values. In Salesforce Agentforce for Service, Einstein Reply Recommendations and Case Classification(Option A) are the ideal combination to achieve this.
Einstein Reply Recommendations: This feature uses AI to suggest pre-formulated responses based on chat context, historical data, and Knowledge articles. By providing agents with ready-to-use replies for common questions, it significantly reduces the time spent typing routine answers, directly addressing UC’s first goal.
Case Classification: This capability leverages AI to analyze case details (e.g., chat transcripts) and suggest values for case fields (e.g., Subject, Priority, Resolution) during or after the interaction. By automating field population, it reduces post-chat analysis time, fulfilling UC’s second goal.
Option B: While "Einstein Reply Recommendations" is correct for the first part, "Case Summaries" generates a summary of the case rather than suggesting specific field values. Summaries are useful for documentation but don’t directly reduce post-chat field entry time.
Option C: "Einstein Service Replies" is not a distinct, documented feature in Agentforce (possibly a distractor for Reply Recommendations), and "Work Summaries" applies more to summarizing work orders or broader tasks, not case field suggestions in a chat context.
Option A: This combination precisely targets both in-chat efficiency (Reply Recommendations) and post- chat automation (Case Classification).
🔗 Reference
Salesforce Help — Einstein Reply Recommendations
Salesforce Help — Einstein Case Classification Overview

**Giải thích (Tiếng Việt):**
**Câu hỏi đang hỏi gì:** Muốn giảm thời gian xử lý bằng hai cách: (1) giảm thời gian **gõ các câu trả lời thường gặp trong chat**, (2) giảm phân tích sau chat bằng cách **gợi ý giá trị cho các field của case**. Kết hợp tính năng nào.

**Vì sao chọn Einstein Reply Recommendations và Case Classification:**
- **Reply Recommendations:** học từ lịch sử chat để gợi ý câu trả lời có sẵn cho câu hỏi thường gặp → nhân viên bấm chọn thay vì gõ.
- **Case Classification:** học từ case đã đóng để **gợi ý giá trị field** (Type, Reason, Priority…) cho case mới → giảm việc điền thông tin sau chat.

**Vì sao loại các phương án khác:**
- “Reply Recommendations + Case Summaries”: Case Summaries tạo tóm tắt, không gợi ý giá trị field.
- “Service Replies + Work Summaries”: Service Replies là tính năng có thật và giúp phần (1), nhưng Work Summaries chỉ tóm tắt hội thoại, không gợi ý giá trị field → không đáp ứng phần (2).

**Ghi nhớ khi thi:** gợi ý **giá trị field** → **Case Classification**; tóm tắt → Work Summaries.

📚 **Tài liệu Salesforce:** [Trailhead: Get to Know Einstein Reply Recommendations](https://trailhead.salesforce.com/content/learn/modules/einstein-reply-recommendations-for-service/get-to-know-einstein-reply-recommendations)

Nguồn: [SalesforceExams](https://www.salesforceexams.com/Agentforce-Specialist-Practice-Questions/) Q32

---

### **Question 36**
**Câu hỏi:**
Universal Containers needs a tool that can analyze voice and video call records to provide insights on competitor mentions, coaching opportunities, and other key information. The goal is to enhance the team's performance by identifying areas for improvement and competitive intelligence.
Which feature provides insights about competitor mentions and coaching opportunities?

**Các phương án:**
* **A.** Call Summaries
* **B.** Einstein Sales Insights
* **C.** Call Explorer

**Đáp án đúng:** **C. Call Explorer**

**Giải thích:**
UC wants:
Analysis of voice and video call records.
Insights into:
. Competitor mentions
. Coaching opportunities
. Other key call data
The goal is to improve sales performance and competitive awareness.
✅ Call Explorer is the correct feature for this use case because:
It’s part of Einstein Conversation Insights (ECI).
It allows users to:
1. Search and filter call recordings by specific keywords (like competitor names).
2. View metrics on how often certain terms (e.g. competitors, pricing discussions) are mentioned.
3. Identify calls that contain coaching moments, like objection handling or negotiation tactics.
4. Drill into calls for insights and analysis.
Call Explorer specifically surfaces:
Mentions of competitors, products, pricing, or custom keywords.
Trends across multiple calls for competitive intelligence.
Visual graphs showing how often topics occur across conversations.
Easy access to playback and transcript search for coaching purposes.
Hence, C. Call Explorer is the right answer.
Why the other options are incorrect:
A. Call Summaries
This feature provides a concise written summary of an individual call.
It does not provide:
. Competitive analysis across multiple calls.
. Trend analysis for coaching insights.
B. Einstein Sales Insights
This refers to predictive insights like forecasting, scoring, pipeline health.
It’s unrelated to call recording analysis or conversation intelligence.
Thus, for competitor mentions and coaching insights derived from voice and video calls, UC should use: C. Call Explorer
🔗 Reference
Salesforce Help — Einstein Conversation Insights Call Explorer
Salesforce Release Notes — Einstein Conversation Insights Features

**Giải thích (Tiếng Việt):**
**Câu hỏi đang hỏi gì:** Cần công cụ phân tích **ghi âm voice và video** để có insight về **đối thủ được nhắc tới** và **cơ hội huấn luyện**, nhằm cải thiện hiệu quả của team.

**Vì sao chọn Call Explorer:**
- Call Explorer (thuộc Einstein Conversation Insights) cho phép **tìm kiếm và phân tích trên nhiều cuộc gọi**: lọc theo từ khoá đối thủ, xem tần suất, nghe lại đoạn liên quan, tìm các khoảnh khắc đáng huấn luyện (xử lý phản đối, đàm phán).

**Vì sao loại các phương án khác:**
- Call Summaries: tóm tắt từng cuộc gọi, không phân tích xu hướng trên nhiều cuộc gọi.
- Einstein Sales Insights: insight dự đoán về pipeline, không phân tích ghi âm.

**Ghi nhớ khi thi:** phân tích nhiều cuộc gọi để huấn luyện, nắm thông tin đối thủ → **Call Explorer**.

📚 **Tài liệu Salesforce:** [Help: Einstein Conversation Insights](https://help.salesforce.com/s/articleView?language=en_US&id=sales.call_coaching.htm&type=5) · [Help: Call Summaries and Generative Conversation Insights](https://help.salesforce.com/s/articleView?id=sales.eci_call_summaries.htm&language=en_US&type=5)

Nguồn: [SalesforceExams](https://www.salesforceexams.com/Agentforce-Specialist-Practice-Questions/) Q42

---

### **Question 37**
**Câu hỏi:**
What is the primary function of the reasoning engine in Agentforce?

**Các phương án:**
* **A.** Identifying agent topics and actions to respond to user utterances
* **B.** Offering real-time natural language response during conversations
* **C.** Generating record queries based on conversation history

**Đáp án đúng:** **A. Identifying agent topics and actions to respond to user utterances**

**Giải thích:**
Why is "Identifying agent topics and actions to respond to user utterances" the correct answer? In Agentforce, the reasoning engine plays a critical role in interpreting user queries and determining the appropriate agent response.
Key Functions of the Reasoning Engine in Agentforce:
Analyzing User Intent:
The reasoning engine interprets the meaning behind natural language user inputs.
It maps user utterances to predefined topics to determine the correct AI-generated response.
Selecting the Appropriate Agent Action:
The engine evaluates available actions and selects the best response based on the detected topic.
For example, if a user asks, "What is my current account balance?", the reasoning engine:
Identifies the topic: "Account Information"
Chooses the correct action: "Retrieve account balance"
Executes the action and returns the response Ensuring AI Accuracy and Context Awareness The reasoning engine grounds AI-generated responses in relevant Salesforce data, ensuring accurate outputs.
Why Not the Other Options?
# B. Offering real-time natural language response during conversations.
Incorrect because real-time natural language processing (NLP) is handled by the large language model (LLM), not the reasoning engine. The reasoning engine focuses on action selection, not linguistic processing.
# C. Generating record queries based on conversation history.
Incorrect because query generation is handled by Copilot Actions (e.g., Query Records), not the reasoning engine.
The reasoning engine decides which query should be run, but does not generate queries itself.

**Giải thích (Tiếng Việt):**
**Câu hỏi đang hỏi gì:** Chức năng chính của **reasoning engine** trong Agentforce.

**Vì sao chọn “xác định topic và action để phản hồi câu nói của người dùng”:**
- Reasoning engine (Atlas) hiểu ý định, chọn topic/subagent phù hợp, chọn và chạy action, đánh giá kết quả rồi quyết định bước tiếp theo, cho tới khi trả lời được người dùng.

**Vì sao loại các phương án khác:**
- “Đưa ra phản hồi ngôn ngữ tự nhiên thời gian thực”: việc sinh câu chữ do LLM làm; vai trò cốt lõi của reasoning engine là lập kế hoạch và chọn action.
- “Tạo truy vấn bản ghi dựa trên lịch sử hội thoại”: truy vấn là việc của action như Query Records.

**Ghi nhớ khi thi:** reasoning engine = **chọn topic + action, điều phối thực thi**.

📚 **Tài liệu Salesforce:** [Agentforce Guide: Reasoning, Subagents, Instructions, and Actions](https://www.salesforce.com/agentforce/legacy-guide/) · [Trailhead: Explore Agentforce](https://trailhead.salesforce.com/content/learn/modules/einstein-copilot-basics/explore-einstein-copilot)

Nguồn: [SalesforceExams](https://www.salesforceexams.com/Agentforce-Specialist-Practice-Questions/) Q46

---

### **Question 38**
**Câu hỏi:**
Cloud Kicks (CK) is launching a new partner portal on Experience Cloud, CK wants to provide partners with an agent that can answer questions about product specifications from the knowledge base and allow them to submit a new Lead for a potential customer they've identified. The agent must be accessible only to authenticated partner users on the portal.
Which agent type is required to meet this scenario?

**Các phương án:**
* **A.** Sales Agent
* **B.** Commerce Agent
* **C.** Service Agent

**Đáp án đúng:** **C. Service Agent**

**Giải thích:**
This scenario involves implementing an AI agent within an Experience Cloud partner portal that requires authentication. The agent needs to handle knowledge base queries about product specifications and capture lead submissions from partners. Since the agent operates within a secure portal environment answering support-related questions and managing business processes, the appropriate agent type must support authenticated access and service-oriented functions.
✅ Correct Option: C. Service Agent
🎯 Why This Is Correct:
Service Agent is the ideal choice for this authenticated portal scenario because it's specifically designed to operate within Experience Cloud sites with user authentication requirements. Service Agents can seamlessly access knowledge articles to answer product specification questions, integrate with standard Salesforce objects like Leads for data capture, and maintain security boundaries by restricting access to authenticated partner users only. This agent type excels at handling support inquiries and business process automation within secure, branded customer or partner portals.
❌ Incorrect Options:
Option A: Sales Agent
Sales Agents are primarily focused on sales-specific workflows like opportunity management, quote generation, and deal progression. While they can interact with Leads, they aren't optimized for knowledge base queries or partner portal deployment scenarios. Sales Agents typically serve internal sales teams rather than external authenticated portal users, making them unsuitable for this partner-facing, support-oriented use case requiring knowledge article access and secure portal integration.
Option B: Commerce Agent
Commerce Agents specialize in e-commerce transactions, shopping experiences, product catalog browsing, order management, and cart functionality. Although they work within Experience Cloud, their core purpose is facilitating buying journeys rather than answering knowledge-based product questions or capturing lead information. This agent type doesn't align with the requirement to query knowledge articles and submit leads, as it's designed for transactional commerce operations instead.
🔗 Reference:
Official Salesforce Agentforce Documentation

**Giải thích (Tiếng Việt):**
**Câu hỏi đang hỏi gì:** Partner portal trên Experience Cloud cần agent trả lời câu hỏi về thông số sản phẩm từ **knowledge base** và cho partner **tạo Lead** mới; chỉ **partner đã đăng nhập** mới dùng được. Cần loại agent nào.

**Vì sao chọn Service Agent:**
- **Agentforce Service Agent** là loại agent cho người dùng **bên ngoài** trên Experience Cloud site và các kênh messaging, hỗ trợ xác thực người dùng, trả lời bằng Knowledge.
- Có thể thêm custom action **Create Lead** để partner gửi lead.

**Vì sao loại các phương án khác:**
- Sales Agent: dành cho sales nội bộ (opportunity, báo giá…), không phải agent cho người dùng portal.
- Commerce Agent: dành cho mua sắm (catalog, giỏ hàng, đơn hàng).

**Ghi nhớ khi thi:** agent cho người dùng **bên ngoài** (khách, partner) trên site/kênh messaging → **Service Agent** (+ custom action nếu cần).

📚 **Tài liệu Salesforce:** [Trailhead: Create a Service Agent with Agentforce Builder](https://trailhead.salesforce.com/content/learn/modules/quick-start-assemble-a-service-agent-with-agentforce-builder/build-with-agentforce-builder) · [Trailhead: Explore Agentforce Agents](https://trailhead.salesforce.com/content/learn/modules/agentforce-agents-quick-look/discover-agentforce-agents)

Nguồn: [SalesforceExams](https://www.salesforceexams.com/Agentforce-Specialist-Practice-Questions/) Q48, [CertSteps](https://www.certsteps.com/exams/Salesforce/agentforce-specialist/test/) Q2

---

### **Question 39**
**Câu hỏi:**
How does an Agent respond when it can’t understand the request or find any requested information?

**Các phương án:**
* **A.** With a preconfigured message, based on the action type.
* **B.** With a general message asking the user to rephrase the request.
* **C.** With a generated error message.

**Đáp án đúng:** **B. With a general message asking the user to rephrase the request.**

**Giải thích:**
When a Salesforce Agentforce agent (powered by Einstein Copilot) cannot understand the user's input or fails to find relevant information to fulfill the request, it typically responds with:
✅ A general fallback message asking the user to rephrase their request.
This behavior is handled by the LLM Planner and fallback mechanism, ensuring the conversation remains helpful and user-friendly — instead of showing raw errors or system messages.
Example Response from the Agent:
"I'm sorry, I didn't quite understand that. Could you rephrase your request?"
This helps guide the user to try again with clearer input and keeps the AI experience smooth.
❌ Breakdown of Incorrect Options:
A. With a preconfigured message, based on the action type
❌ Incorrect – Preconfigured messages might exist for specific actions, but if no action is matched or intent is unclear, the fallback is not action-specific — it’s general.
C. With a generated error message
❌ Incorrect – Error messages are not user-friendly and are avoided in conversational AI. The system avoids exposing backend or technical issues directly to the user.
✅ Summary:
When the agent doesn't understand or cannot fulfill a request, it responds with a general fallback message asking the user to rephrase, ensuring a smoother and more helpful user experience.

**Giải thích (Tiếng Việt):**
**Câu hỏi đang hỏi gì:** Khi **không hiểu yêu cầu** hoặc **không tìm được thông tin**, agent phản hồi thế nào.

**Vì sao chọn “bằng một thông điệp chung đề nghị người dùng diễn đạt lại”:**
- Agent trả lời lịch sự kiểu “Xin lỗi, tôi chưa hiểu rõ. Bạn có thể nói rõ hơn được không?” để hội thoại tiếp tục, thay vì hiện lỗi kỹ thuật.

**Vì sao loại các phương án khác:**
- “Thông điệp cấu hình sẵn theo loại action”: khi không khớp action nào thì không có “loại action” để dựa vào.
- “Thông báo lỗi do hệ thống sinh ra”: không hiển thị lỗi kỹ thuật cho người dùng.

**Ghi nhớ khi thi:** không hiểu → **nhờ người dùng diễn đạt lại**.

📚 **Tài liệu Salesforce:** [Agentforce Guide: Reasoning, Subagents, Instructions, and Actions](https://www.salesforce.com/agentforce/legacy-guide/)

Nguồn: [SalesforceExams](https://www.salesforceexams.com/Agentforce-Specialist-Practice-Questions/) Q52

---

### **Question 40**
**Câu hỏi:**
Universal Containers recently added a custom flow for processing returns and created a new Agent Action. Which action should the company take to ensure the Agentforce Service Agent can run this new flow as part of the new Agent Action?

**Các phương án:**
* **A.** Recreate the flow using the Agentforce agent user.
* **B.** Assign the Manage Users permission to the Agentforce Agent user.
* **C.** Assign the Run Flows permission to the Agentforce Agent user.

**Đáp án đúng:** **C. Assign the Run Flows permission to the Agentforce Agent user.**

**Giải thích:**
For the Agentforce Service Agent to successfully execute a Flow (like the one created for processing returns), the underlying agent user (the system or integration user tied to the agent) must have the appropriate permissions.
✅ The Run Flows permission allows a user (or agent) to execute autolaunched flows, which is required for Agent Actions that invoke Salesforce Flows.
This permission should be included in the permission set assigned to the Agentforce agent user.
❌ Why the other options are incorrect:
A. Recreate the flow using the Agentforce agent user
❌ Incorrect – The user who created the flow doesn’t impact whether another user or system (like the agent) can run it. Access is controlled by permissions, not authorship.
B. Assign the Manage Users permission to the Agentforce Agent user
❌ Incorrect – Manage Users is a powerful admin-level permission that allows user management. It is not related to flow execution and is unnecessary (and risky) in this context.
✅ Summary:
To allow an Agentforce Service Agent to run a custom flow from an Agent Action, assign the Run Flows permission to the Agentforce agent user.

**Giải thích (Tiếng Việt):**
**Câu hỏi đang hỏi gì:** Đã tạo flow xử lý trả hàng và agent action mới. Cần làm gì để Service Agent **chạy được flow** này.

**Vì sao chọn “gán quyền Run Flows cho Agentforce agent user”:**
- Agent chạy action dưới **agent user**. Muốn chạy flow, user này cần quyền **Run Flows** (thường qua permission set), cùng với quyền truy cập các object mà flow đọc/ghi.

**Vì sao loại các phương án khác:**
- “Tạo lại flow bằng agent user”: người tạo flow không quyết định ai chạy được; quyền mới quyết định.
- “Gán quyền Manage Users”: quyền quản trị rất rộng, không liên quan tới chạy flow — vi phạm least privilege.

**Ghi nhớ khi thi:** agent không chạy được flow → **Run Flows** + quyền object cho **agent user**.

📚 **Tài liệu Salesforce:** [Help: Configure Service Agent Access](https://help.salesforce.com/s/articleView?language=en_US&id=ai.agent_user.htm&type=5) · [Help: Service Agent Readiness & Setup Best Practices](https://help.salesforce.com/s/articleView?id=005317651&language=en_US&type=1)

Nguồn: [SalesforceExams](https://www.salesforceexams.com/Agentforce-Specialist-Practice-Questions/) Q57, [VCEHome](https://www.vcehome.com/exam/agentforce-specialist.html) Q23

---

### **Question 41**
**Câu hỏi:**
Universal Containers implements Custom Agent Actions to enhance its customer service operations. The development team needs to understand the core components of a Custom Agent Action to ensure proper configuration and functionality. What should the development team review in the Custom Agent Action configuration to identify one of the core components of a Custom Agent Action?

**Các phương án:**
* **A.** Action Triggers
* **B.** Instructions
* **C.** Output Types

**Đáp án đúng:** **B. Instructions**

**Giải thích:**
When configuring a Custom Agent Action, one of the core components the development team must review is:
Instructions
Define how users invoke the action in natural language (e.g., "Check order status" or "Escalate this case").
Guide the LLM in mapping user requests to the correct action.
Example:
"Use this action to check shipping status. Try phrases like:
- 'Where is my order?'
- 'Has this been shipped yet?'"
Why Not the Other Options?
A. "Action Triggers":
Triggers determine when an action runs (e.g., record-triggered), but aren’t a core configurable component of the action itself.
C. "Output Types":
While important, outputs (e.g., text, record updates) are secondary to the instructions that define the action’s purpose.
Reference:
Salesforce Help - Custom Agent Actions

**Giải thích (Tiếng Việt):**
**Câu hỏi đang hỏi gì:** Team phát triển cần hiểu các **thành phần cốt lõi** của một custom agent action. Nên xem phần nào trong cấu hình để nhận ra một thành phần cốt lõi.

**Vì sao chọn Instructions:**
- Một custom agent action gồm: **tên/label, instructions (mô tả cho LLM), loại tham chiếu (Flow, Apex, prompt template…), input và output** (cùng tuỳ chọn như cần xác nhận, hiển thị kết quả).
- Trong đó **instructions** là thành phần then chốt: nó cho reasoning engine biết action dùng để làm gì và khi nào dùng.

**Vì sao loại các phương án khác:**
- Action Triggers: không phải thành phần của agent action (trigger thuộc tự động hoá theo bản ghi).
- Output Types: output có cấu hình, nhưng “output types” không phải thành phần cốt lõi theo cách đề muốn hỏi; instruction mới là phần quyết định hành vi.

**Ghi nhớ khi thi:** thành phần action: **instructions + reference (flow/Apex/prompt) + inputs/outputs**.

📚 **Tài liệu Salesforce:** [Help: Standard Agent Action Reference](https://help.salesforce.com/s/articleView?language=en_US&id=sf.copilot_actions_ref.htm&type=5) · [Agentforce Guide: Reasoning, Subagents, Instructions, and Actions](https://www.salesforce.com/agentforce/legacy-guide/)

Nguồn: [SalesforceExams](https://www.salesforceexams.com/Agentforce-Specialist-Practice-Questions/) Q59

---

### **Question 42**
**Câu hỏi:**
Universal Containers is interested in using Call Explorer to quickly gain insights from meetings recorded by its sales team.
What should the Agentforce Specialist be aware of before enabling this feature?

**Các phương án:**
* **A.** Call Explorer operates independently of Salesforce Knowledge, requiring no prior setup.
* **B.** Custom Call Explorer actions need to be built before it can be configured.
* **C.** Call Explorer requires the Einstein Conversation Insights permission set to be enabled.

**Đáp án đúng:** **C. Call Explorer requires the Einstein Conversation Insights permission set to be enabled.**

**Giải thích:**
Before enabling Call Explorer for meeting recordings, the AgentForce Specialist must ensure the following:
Einstein Conversation Insights Permission Set
Call Explorer is powered by Einstein Conversation Insights (ECI), which requires:
The "Einstein Conversation Insights" permission set assigned to users.
Meeting recordings (e.g., Zoom, Microsoft Teams) integrated with Salesforce.
Without this permission, users cannot access Call Explorer insights.
Why Not the Other Options?
A. "Call Explorer operates independently of Salesforce Knowledge":
Misleading. While Call Explorer doesn’t directly rely on Knowledge, it does require ECI setup and meeting data integration.
B. "Custom Call Explorer actions need to be built":
Incorrect. Call Explorer provides out-of-the-box insights (e.g., keyword detection, talk patterns). Custom actions are optional.
Steps to Enable Call Explorer:
1. Assign the "Einstein Conversation Insights" permission set to users.
2. Integrate meeting platforms (e.g., Zoom, Teams) with Salesforce.
3. Ensure recordings are synced to Salesforce (via Einstein Call Coaching or third-party tools).
This ensures sales teams can analyze call trends, coach reps, and extract AI-powered insights.

**Giải thích (Tiếng Việt):**
**Câu hỏi đang hỏi gì:** UC muốn dùng **Call Explorer** để nhanh chóng có insight từ các cuộc họp đã ghi âm của team sales. Cần biết gì trước khi bật.

**Vì sao chọn “Call Explorer cần permission set Einstein Conversation Insights”:**
- Call Explorer là một phần của **Einstein Conversation Insights** (nay là Conversation Intelligence). Người dùng phải được gán permission set ECI; ngoài ra cần bật ECI, kết nối recording provider và bật generative AI.
- Cuộc gọi diễn ra trước khi user được gán permission set sẽ không được xử lý.

**Vì sao loại các phương án khác:**
- “Call Explorer hoạt động độc lập với Knowledge, không cần thiết lập trước”: đúng là không liên quan Knowledge, nhưng sai ở chỗ “không cần thiết lập” — vẫn cần bật ECI và gán quyền.
- “Phải xây custom action cho Call Explorer trước”: không cần; Call Explorer có sẵn.

**Ghi nhớ khi thi:** tính năng ECI (Call Explorer, Call Summaries, Call Insights) → **permission set ECI** + recording provider.

📚 **Tài liệu Salesforce:** [Trailhead: Set Up Einstein Conversation Insights for Sales](https://trailhead.salesforce.com/content/learn/modules/set-up-einstein-conversation-insights/set-up-einstein-conversation-insights-for-sales) · [Help: Einstein Conversation Insights](https://help.salesforce.com/s/articleView?language=en_US&id=sales.call_coaching.htm&type=5)

Nguồn: [SalesforceExams](https://www.salesforceexams.com/Agentforce-Specialist-Practice-Questions/) Q70, [VCEHome](https://www.vcehome.com/exam/agentforce-specialist.html) Q39

---

### **Question 43**
**Câu hỏi:**
Universal Containers' sales team engages in numerous video sales calls with prospects across the nation. Sales management wants an easy way to understand key information such as deal terms or customer sentiments.
Which Einstein Generative AI feature should An Agentforce recommend for this request?

**Các phương án:**
* **A.** Einstein Call Summaries
* **B.** Einstein Conversation Insights
* **C.** Einstein Video KPI

**Đáp án đúng:** **A. Einstein Call Summaries**

**Giải thích:**
To help sales management quickly understand key details from video sales calls (e.g., deal terms, sentiments), the AgentForce Specialist should recommend:
Einstein Call Summaries
What it does:
Automatically generates structured summaries post-call, including:
. Deal terms discussed (e.g., pricing, discounts).
. Customer sentiment (positive/neutral/negative).
. Action items (e.g., "Send follow-up proposal").
Integration: Works with Zoom, Microsoft Teams, etc.
Why Not the Other Options?
B. "Einstein Conversation Insights":
Provides analytics (e.g., talk/listen ratios) but not structured summaries.
C. "Einstein Video KPI":
This is a distractor—no such feature exists in Salesforce.
Implementation Steps:
Enable Einstein Call Summaries in Setup.
Connect video platforms (e.g., Zoom).
Train reps to review/edit summaries before saving to records.
Reference:
Salesforce Help - Einstein Call Summaries

**Giải thích (Tiếng Việt):**
**Câu hỏi đang hỏi gì:** Team sales có rất nhiều cuộc gọi video với khách. Quản lý muốn **dễ dàng nắm thông tin chính** như điều khoản deal hay cảm xúc của khách. Tính năng generative AI nào phù hợp.

**Vì sao chọn Einstein Call Summaries:**
- Call Summaries dùng generative AI tạo **bản tóm tắt sau cuộc gọi**: điểm chính, điều khoản, mối quan tâm/cảm xúc của khách, việc cần làm tiếp theo. Quản lý đọc tóm tắt thay vì xem lại cả cuộc gọi.

**Vì sao loại các phương án khác:**
- Einstein Conversation Insights: là nền tảng chung (ghi âm, transcript, từ khoá, Call Explorer); đề hỏi tính năng **generative** cụ thể để tóm tắt → Call Summaries.
- Einstein Video KPI: không tồn tại.

**Ghi nhớ khi thi:** “key information / summary from calls” → **Call Summaries**.

📚 **Tài liệu Salesforce:** [Help: Call Summaries and Generative Conversation Insights](https://help.salesforce.com/s/articleView?id=sales.eci_call_summaries.htm&language=en_US&type=5)

Nguồn: [SalesforceExams](https://www.salesforceexams.com/Agentforce-Specialist-Practice-Questions/) Q71, [VCEHome](https://www.vcehome.com/exam/agentforce-specialist.html) Q34

---

### **Question 44**
**Câu hỏi:**
A sales rep at Universal Containers is extremely busy and sometimes will have very long sales calls on voice and video calls and might miss key details. They are just starting to adopt new generative AI features.
Which Einstein Generative AI feature should An Agentforce recommend to help the rep get the details they might have missed during a conversation?

**Các phương án:**
* **A.** Call Summary
* **B.** Call Explorer
* **C.** Sales Summary

**Đáp án đúng:** **A. Call Summary**

**Giải thích:**
To help the busy sales rep capture key details from long voice/video calls, the AgentForce Specialist should recommend:
Einstein Call Summary
What it does:
Automatically generates structured summaries after calls, highlighting:
. Key discussion points (e.g., pricing, objections).
. Action items (e.g., "Send contract by Friday").
. Customer sentiment (positive/neutral/negative).
Benefit: Reps can quickly review what they missed without rewatching entire calls.
Why Not the Other Options?
B. "Call Explorer":
Designed for managers to analyze call trends, not for individual rep productivity.
C. "Sales Summary":
Focuses on opportunity data (e.g., stage changes), not call content.
Implementation Steps:
Enable Call Summaries in Setup.
Integrate with Zoom/MS Teams.
Train reps to review/edit summaries post-call.
Reference:
Salesforce Help - Einstein Call Summaries

**Giải thích (Tiếng Việt):**
**Câu hỏi đang hỏi gì:** Sales rep bận rộn, có những cuộc gọi rất dài và có thể **bỏ lỡ chi tiết quan trọng**. Tính năng generative AI nào giúp họ nắm lại.

**Vì sao chọn Call Summary:**
- Call Summary tự động tóm tắt cuộc gọi: chủ đề chính, phản đối của khách, các việc đã hứa, bước tiếp theo. Rep xem lại nhanh mà không phải nghe lại toàn bộ.

**Vì sao loại các phương án khác:**
- Call Explorer: dùng để tìm kiếm, phân tích trên nhiều cuộc gọi; không phải cách nhanh nhất để nắm lại một cuộc gọi.
- Sales Summary: tóm tắt dữ liệu bán hàng (opportunity, account), không phải nội dung cuộc gọi.

**Ghi nhớ khi thi:** nắm lại một cuộc gọi → **Call Summary**.

📚 **Tài liệu Salesforce:** [Help: Call Summaries and Generative Conversation Insights](https://help.salesforce.com/s/articleView?id=sales.eci_call_summaries.htm&language=en_US&type=5)

Nguồn: [SalesforceExams](https://www.salesforceexams.com/Agentforce-Specialist-Practice-Questions/) Q73

---

### **Question 45**
**Câu hỏi:**
Universal Containers has built an Agentforce Employee Agent and wants employees to use it directly in Slack.
Which setup is required?

**Các phương án:**
* **A.** Connect the Salesforce org to Slack and map user accounts, install the agent at the org level and add it to workspaces, then grant users access to the agent.
* **B.** Create an Omni-Channel flow that routes Slack messages to the agent.
* **C.** Enable Einstein Trust Mode for the Slack workspace.
* **D.** Deploy the agent as a Service Agent on Messaging for In-App and Web.

**Đáp án đúng:** **A. Connect the Salesforce org to Slack and map user accounts, install the agent at the org level and add it to workspaces, then grant users access to the agent.**

**Giải thích:**
Agentforce in Slack requires connecting the Salesforce org to Slack and mapping Salesforce and Slack accounts. The agent (built as an Agentforce Employee Agent) is installed at the org level, added to the chosen workspaces, and access is then granted to users, since by default nobody can use it. Omni-Channel flows and Messaging for In-App and Web are for customer messaging channels, and 'Einstein Trust Mode' is not a real setting.

**Giải thích (Tiếng Việt):**
**Câu hỏi đang hỏi gì:** UC đã xây **Employee Agent** và muốn nhân viên dùng trực tiếp trong **Slack**. Cần thiết lập gì.

**Vì sao chọn “kết nối Salesforce org với Slack và map tài khoản, cài agent ở cấp org rồi thêm vào workspace, sau đó cấp quyền cho user”:**
- Đây là quy trình trong tài liệu Agentforce in Slack:
  1. **Kết nối** Salesforce org với Slack, **map** tài khoản Salesforce ↔ Slack (người chưa có tài khoản Salesforce cần license tạm).
  2. **Cài agent** ở cấp org, rồi **thêm vào các workspace** cần dùng.
  3. **Cấp quyền truy cập** cho user — mặc định chưa ai dùng được.
- Chỉ Employee Agent mới đưa được vào Slack theo cách này.

**Vì sao loại các phương án khác:**
- “Tạo Omni-Channel flow định tuyến tin nhắn Slack tới agent”: Omni-Channel dùng cho kênh messaging với khách hàng.
- “Bật Einstein Trust Mode cho workspace”: không có setting này.
- “Triển khai agent như Service Agent trên MIAW”: MIAW là kênh chat cho khách trên website/app, không phải Slack.

**Ghi nhớ khi thi:** Slack ↔ **Employee Agent**: kết nối + map tài khoản → cài agent → cấp quyền.

📚 **Tài liệu Salesforce:** [Slack Help: Set Up and Manage Agentforce in Slack](https://slack.com/help/articles/36218109305875-Set-up-and-manage-Agentforce-in-Slack)

✏️ **Đã viết lại câu hỏi/phương án** (tin cậy: Cao): Câu gốc hỏi về setting "Smart Routing for Messages" – không tồn tại; đã viết lại câu hỏi theo quy trình thật trong tài liệu Slack/Salesforce.

Nguồn: [VCEHome](https://www.vcehome.com/exam/agentforce-specialist.html) Q5

---

### **Question 46**
**Câu hỏi:**
Coral Cloud Resorts (CCR) sees the agent forgot the dietary/activity preferences gathered earlier. They need those preferences to persist throughout the session.
What should CCR implement?

**Các phương án:**
* **A.** Configure custom variables to capture/store customer preferences from action outputs.
* **B.** Rely on natural conversation memory and instruct the agent to look back.
* **C.** Create a context variable to capture/store customer preferences as action outputs.

**Đáp án đúng:** **A. Configure custom variables to capture/store customer preferences from action outputs.**

**Giải thích:**
Context variables ($Context) are read-only system variables mapped from MessagingSession fields; they cannot be set from action outputs. To keep data gathered during the conversation (dietary and activity preferences) for the rest of the session, use custom variables populated from action outputs. Relying on conversation memory (B) is not reliable.

**Giải thích (Tiếng Việt):**
**Câu hỏi đang hỏi gì:** Agent **quên** sở thích ăn uống và hoạt động mà khách đã nói trước đó. Cần giữ các sở thích này **suốt session**. Nên làm gì.

**Vì sao chọn “cấu hình custom variable để nhận và lưu sở thích của khách từ output của action”:**
- **Custom variable** là “bộ nhớ có cấu trúc” của agent: action thu thập sở thích trả output, output được gán vào biến, và biến tồn tại suốt session. Các bước sau đọc lại biến thay vì trông vào trí nhớ hội thoại.

**Vì sao loại các phương án khác:**
- “Dựa vào trí nhớ hội thoại và dặn agent xem lại”: hội thoại dài thì thông tin cũ dễ bị bỏ sót; không đảm bảo.
- “Tạo context variable để lưu sở thích từ output của action”: **context variable là biến chỉ đọc** lấy từ dữ liệu phiên (ví dụ field của MessagingSession), không gán được từ output của action.

**Ghi nhớ khi thi:** **custom variable** = ghi được (từ action); **context variable** = chỉ đọc (từ session).

📚 **Tài liệu Salesforce:** [Developer Blog: Agentforce Variables – A New Way to Structure Agent Memory](https://developer.salesforce.com/blogs/2025/04/agentforce-variables-a-new-way-to-structure-agent-memory) · [Agent Script Reference: Variables](https://developer.salesforce.com/docs/ai/agentforce/guide/ascript-ref-variables.html)

✅ **Đã sửa đáp án** (tin cậy: Cao): Bản Link7 ghi đáp án C (context variable) – sai.

Nguồn: [VCEHome](https://www.vcehome.com/exam/agentforce-specialist.html) Q9, [CertSteps](https://www.certsteps.com/exams/Salesforce/agentforce-specialist/test/) Q40 (ghi sai đáp án)

---

### **Question 47**
**Câu hỏi:**
Universal Containers would like to route SMS text messages to a service rep from an Agentforce Service Agent.
Which Service Channel should the company use in the flow to ensure it's routed properly?

**Các phương án:**
* **A.** Messaging
* **B.** Route Work Action
* **C.** Live Agent

**Đáp án đúng:** **A. Messaging**

**Giải thích:**
SMS is a messaging conversation, so the flow needs the Messaging Service Channel when handing it from the service agent to a rep. The channel identifies the kind of work being routed. Choosing a flow action name or a live-agent label in place of the channel would not identify the SMS conversation correctly.

**Giải thích (Tiếng Việt):**
**Câu hỏi đang hỏi gì:** UC muốn chuyển **tin nhắn SMS** từ Agentforce Service Agent sang nhân viên service. Trong flow cần chọn **Service Channel** nào để định tuyến đúng.

**Vì sao chọn Messaging:**
- SMS (cũng như WhatsApp, web chat MIAW) đi vào Salesforce dưới dạng **Messaging Session**, nên trong Route Work phải chọn Service Channel = **Messaging**.

**Vì sao loại các phương án khác:**
- Route Work Action: là *action* dùng để định tuyến, không phải *service channel*.
- Live Agent: kênh chat cũ (legacy chat), không phải kênh của SMS.

**Ghi nhớ khi thi:** Route Work cần chọn **Service Channel**; SMS/WhatsApp/web chat → **Messaging**.

📚 **Tài liệu Salesforce:** [Trailhead: Set Up the Messaging Connection and Omni-Channel Routing](https://trailhead.salesforce.com/content/learn/modules/agentforce-deployment-quick-look/set-up-the-messaging-connection)

Nguồn: [VCEHome](https://www.vcehome.com/exam/agentforce-specialist.html) Q17

---

### **Question 48**
**Câu hỏi:**
Universal Containers (UC) stores case details and updates in several custom fields and custom objects related to the case. UC would like its Agentforce Service Agent to be able to provide information in these fields and related records as part of an answer back to its customers when the customer is asking for updates.
Which best practice should UC follow to grant access to this information for the Agentforce Service Agent?

**Các phương án:**
* **A.** Update the Object and Field access in the AgentforceServiceAgentUserPsg permission set group that is already assigned to the Agentforce Service Agent user.
* **B.** Create a new permission set with the Einstein Agent License and enable Read access to the custom fields and custom objects, and assign it to the Agentforce Service Agent user.
* **C.** Update the Object and Field access in the Einstein Agent User Profile so that the Agentforce Service Agent can access the custom fields and custom objects.

**Đáp án đúng:** **A. Update the Object and Field access in the AgentforceServiceAgentUserPsg permission set group that is already assigned to the Agentforce Service Agent user.**

**Giải thích:**
Per the AgentForce Security and Permission Management Guide, the AgentForceServiceAgentUserPsg (Permission Set Group) controls access privileges for Service Agents, including which Salesforce objects, fields, and related data they can read or interact with. When extending an agent's access to additional custom fields or related objects, the documented best practice is to update the existing permission set group assigned to that agent type rather than creating new or profile-based permissions. This approach maintains centralized permission governance, ensures license alignment, and avoids conflicts or redundancy. Option B is incorrect because creating a new permission set with an Einstein Agent License is unnecessary — the PSG already includes license mappings. Option C is not recommended, as editing the Einstein Agent User Profile can cause system-wide effects.

**Giải thích (Tiếng Việt):**
**Câu hỏi đang hỏi gì:** Thông tin cập nhật về case nằm ở nhiều custom field và custom object liên quan. UC muốn Service Agent trả lời được bằng các dữ liệu này. **Best practice** để cấp quyền là gì.

**Vì sao chọn “cập nhật quyền object và field trong permission set group AgentforceServiceAgentUserPsg đã gán cho agent user”:**
- Agent user của Service Agent được gán sẵn **AgentforceServiceAgentUserPsg** (gồm Agentforce Service Agent User, Data Cloud User, Prompt Template User).
- Thêm quyền đọc cần thiết cho các custom object/field — theo bộ đề là cập nhật trong nhóm quyền đã gán (thực tế thường làm bằng một permission set được đưa vào nhóm này) — giúp quản lý tập trung và theo least privilege.

**Vì sao loại các phương án khác:**
- “Tạo permission set mới gắn Einstein Agent License”: license đã được gán qua agent user; tạo set riêng có license không phải cách được khuyến nghị.
- “Sửa profile Einstein Agent User”: quản lý quyền bằng profile không phải best practice và có thể ảnh hưởng rộng.

**Ghi nhớ khi thi:** quyền cho Service Agent → **permission set (group) của agent user**, không sửa profile.

📚 **Tài liệu Salesforce:** [Help: Configure Service Agent Access](https://help.salesforce.com/s/articleView?language=en_US&id=ai.agent_user.htm&type=5) · [Help: Service Agent Readiness & Setup Best Practices](https://help.salesforce.com/s/articleView?id=005317651&language=en_US&type=1)

Nguồn: [VCEHome](https://www.vcehome.com/exam/agentforce-specialist.html) Q36, [CertSteps](https://www.certsteps.com/exams/Salesforce/agentforce-specialist/test/) Q72

---

### **Question 49**
**Câu hỏi:**
When setting up Agentforce for Service Cloud, which consideration should the Specialist prioritize?

**Các phương án:**
* **A.** Enabling Agentforce for Sales
* **B.** Defining customer interaction workflows
* **C.** Using Apex-based actions only
* **D.** Ensuring agents have Developer-level permissions

**Đáp án đúng:** **B. Defining customer interaction workflows**

**Giải thích:**
Service Cloud agents need to follow the paths that customer interactions require, such as recognizing a request and carrying out the appropriate service work. Defining those workflows gives Agentforce a clear connection between a customer's need and the actions that should follow. Sales enablement or developer-level access does not define that service behavior.

**Giải thích (Tiếng Việt):**
**Câu hỏi đang hỏi gì:** Khi thiết lập Agentforce cho Service Cloud, nên **ưu tiên** cân nhắc điều gì.

**Vì sao chọn “định nghĩa các luồng tương tác với khách hàng”:**
- Trước khi cấu hình, cần xác định rõ agent sẽ xử lý những tình huống nào (tra cứu đơn, đổi trả, hỏi đáp…), luồng xử lý từng tình huống, khi nào chuyển cho người. Từ đó mới thiết kế topic, action, dữ liệu và kênh.

**Vì sao loại các phương án khác:**
- “Bật Agentforce for Sales”: không liên quan tới Service Cloud.
- “Chỉ dùng action dựa trên Apex”: không cần thiết; nên ưu tiên standard action và flow.
- “Cấp quyền mức developer cho agent”: vi phạm least privilege.

**Ghi nhớ khi thi:** thiết kế agent bắt đầu từ **use case và luồng nghiệp vụ**.

📚 **Tài liệu Salesforce:** [Trailhead: Create a Service Agent with Agentforce Builder](https://trailhead.salesforce.com/content/learn/modules/quick-start-assemble-a-service-agent-with-agentforce-builder/build-with-agentforce-builder) · [Help: Service Agent Readiness & Setup Best Practices](https://help.salesforce.com/s/articleView?id=005317651&language=en_US&type=1)

Nguồn: [VCEHome](https://www.vcehome.com/exam/agentforce-specialist.html) Q38

---

### **Question 50**
**Câu hỏi:**
A Retail Store wants Agentforce AI to suggest next-best product recommendations.
Which AI capability should be used?

**Các phương án:**
* **A.** Einstein Recommendation Builder
* **B.** Einstein Work Summaries
* **C.** Einstein Service Replies
* **D.** Einstein Case Classification

**Đáp án đúng:** **A. Einstein Recommendation Builder**

**Giải thích:**
Next-best product recommendations are a predictive AI use case. Einstein Recommendation Builder builds recommendation models from historical data (for example purchases) to suggest the best product for each customer, and the result can be surfaced through flows or agent actions. Work Summaries, Service Replies and Case Classification are Service Cloud features and do not recommend products.

**Giải thích (Tiếng Việt):**
**Câu hỏi đang hỏi gì:** Cửa hàng bán lẻ muốn AI **gợi ý sản phẩm phù hợp nhất (next-best product)** cho khách. Dùng khả năng AI nào.

**Vì sao chọn Einstein Recommendation Builder:**
- Gợi ý sản phẩm là bài toán **AI dự đoán**: Recommendation Builder học từ dữ liệu lịch sử (mua hàng, tương tác) để đề xuất sản phẩm khách có khả năng quan tâm nhất. Kết quả có thể đưa vào flow hoặc agent action.

**Vì sao loại các phương án khác:**
- Einstein Work Summaries: tóm tắt hội thoại dịch vụ.
- Einstein Service Replies: soạn câu trả lời cho nhân viên dịch vụ.
- Einstein Case Classification: gợi ý giá trị field cho case.

**Ghi nhớ khi thi:** gợi ý sản phẩm, next best → **predictive** (Recommendation Builder, Model Builder).

📚 **Tài liệu Salesforce:** [Developer Blog: How to Build a Predictive AI Model in Data Cloud](https://developer.salesforce.com/blogs/2024/07/how-to-build-a-predictive-ai-model-in-data-cloud)

✏️ **Đã viết lại câu hỏi/phương án** (tin cậy: Cao): Các phương án gốc (Predictive Product Matching, Smart Routing for AI Actions…) không phải tính năng có thật; đã thay bằng tính năng thật.

Nguồn: [VCEHome](https://www.vcehome.com/exam/agentforce-specialist.html) Q58

---

### **Question 51**
**Câu hỏi:**
Universal Containers (UC) is looking to enhance its operational efficiency. UC has recently adopted Salesforce and is considering implementing Agent to improve its processes.
What is a key reason for implementing Agent?

**Các phương án:**
* **A.** Improving data entry and data cleansing
* **B.** Allowing AI to perform tasks without user interaction
* **C.** Streamlining workflows and automating repetitive tasks

**Đáp án đúng:** **C. Streamlining workflows and automating repetitive tasks**

**Giải thích:**
The stated goal is better operational efficiency across UC's processes. Agent can streamline workflows by handling repetitive tasks, reducing the routine work users must perform during those workflows. Data cleansing is a narrower activity, and the requirement does not call for every task to run without user interaction.

**Giải thích (Tiếng Việt):**
**Câu hỏi đang hỏi gì:** UC muốn tăng hiệu quả vận hành và cân nhắc triển khai agent. **Lý do chính** để triển khai agent là gì.

**Vì sao chọn “tinh gọn quy trình và tự động hoá các tác vụ lặp lại”:**
- Giá trị cốt lõi của agent là xử lý các việc lặp đi lặp lại (tra cứu, cập nhật, tóm tắt, soạn nội dung, trả lời câu hỏi thường gặp), giúp người dùng tập trung vào việc có giá trị cao hơn.

**Vì sao loại các phương án khác:**
- “Cải thiện nhập liệu và làm sạch dữ liệu”: chỉ là một phần nhỏ, không phải lý do chính.
- “Cho AI làm việc mà không cần người dùng tương tác”: quá tuyệt đối; nhiều agent làm việc cùng người dùng, và việc giám sát, xác nhận của con người vẫn quan trọng.

**Ghi nhớ khi thi:** giá trị của agent = **tự động hoá việc lặp lại, tinh gọn quy trình**.

📚 **Tài liệu Salesforce:** [Trailhead: Explore Agentforce Agents](https://trailhead.salesforce.com/content/learn/modules/agentforce-agents-quick-look/discover-agentforce-agents)

Nguồn: [VCEHome](https://www.vcehome.com/exam/agentforce-specialist.html) Q61

---

### **Question 52**
**Câu hỏi:**
Universal Containers wants to assign agents to improve department efficiency.
Which configuration ensures the right tasks are handled by the right agents?

**Các phương án:**
* **A.** SDR Agent for lead qualification, Service Agent for support tickets, Employee Agent for HR requests
* **B.** Sales Coach Agent for lead and Service Agent for HR requests, and Support tickets to ensure cases are available
* **C.** One Service Agent to efficiently handle each of these scenarios, which reduces the number of agent types needed

**Đáp án đúng:** **A. SDR Agent for lead qualification, Service Agent for support tickets, Employee Agent for HR requests**

**Giải thích:**
Salesforce recommends using purpose-built agents to maximize efficiency: SDR Agent for sales development and lead nurturing, Service Agent for customer service and support cases, and Employee Agent for internal HR, IT, and productivity tasks. This separation ensures that each team benefits from a domain-specific agent with the correct data access and actions. Option B incorrectly assigns agent types to mismatched use cases. Option C reduces efficiency by using a single generic agent for multiple domains, going against Salesforce's modular AI design principle.

**Giải thích (Tiếng Việt):**
**Câu hỏi đang hỏi gì:** UC muốn phân công agent để tăng hiệu quả từng phòng ban. Cấu hình nào giao đúng việc cho đúng agent.

**Vì sao chọn “SDR Agent cho sàng lọc lead, Service Agent cho ticket hỗ trợ, Employee Agent cho yêu cầu HR”:**
- **SDR Agent:** tiếp cận, sàng lọc, nuôi dưỡng lead, đặt lịch hẹn.
- **Service Agent:** phục vụ khách hàng bên ngoài, xử lý case/ticket.
- **Employee Agent:** hỗ trợ nhân viên nội bộ (HR, IT, năng suất), chạy trong Salesforce hoặc Slack.

**Vì sao loại các phương án khác:**
- Phương án dùng Sales Coach cho lead và Service Agent cho HR: gán sai — Sales Coach dùng để huấn luyện rep; HR là việc nội bộ, thuộc Employee Agent.
- “Một Service Agent xử lý tất cả”: trộn nghiệp vụ nội bộ và bên ngoài, khác nhau về quyền và dữ liệu — không hiệu quả và rủi ro bảo mật.

**Ghi nhớ khi thi:** lead → **SDR**; khách hàng → **Service**; nhân viên nội bộ → **Employee**; huấn luyện sales → **Sales Coach**.

📚 **Tài liệu Salesforce:** [Trailhead: Explore Agentforce Agents](https://trailhead.salesforce.com/content/learn/modules/agentforce-agents-quick-look/discover-agentforce-agents) · [Trailhead: Discover Agentforce Sales Agents](https://trailhead.salesforce.com/content/learn/modules/agentforce-sales-agents-quick-look/discover-agentforce-sales-agents)

Nguồn: [CertSteps](https://www.certsteps.com/exams/Salesforce/agentforce-specialist/test/) Q13

---

### **Question 53**
**Câu hỏi:**
Universal Containers (UC) is implementing Agentforce Service Agent on Email. UC made an email template and now needs to connect it to a Service Agent.
What should an Agentforce Specialist recommend?

**Các phương án:**
* **A.** Create an Email Configuration for the Service Agent.
* **B.** Create an Omni-Channel flow to point to an email template.
* **C.** No action needed; the Service Agent connects automatically.

**Đáp án đúng:** **A. Create an Email Configuration for the Service Agent.**

**Giải thích:**
When implementing Service Agents on Email, administrators must create an Email Configuration to connect the agent with the appropriate email channel and templates. This configuration links the agent to the email address, template, and routing parameters, allowing the Service Agent to read, interpret, and respond using the defined template. Option B (Omni-Channel flow) applies to routing live messages or chats, not configuring email agents. Option C is incorrect because Service Agents do not automatically connect to email templates.

**Giải thích (Tiếng Việt):**
**Câu hỏi đang hỏi gì:** UC triển khai Service Agent trên kênh **Email**, đã có email template và cần **kết nối template với agent**. Khuyến nghị gì.

**Vì sao chọn “tạo Email Configuration cho Service Agent” (theo bộ đề):**
- Để Service Agent làm việc qua email, cần cấu hình kênh email cho agent: địa chỉ email, email template dùng khi trả lời, và các tham số liên quan. Đây là bước kết nối template với agent.

**Vì sao loại các phương án khác:**
- “Tạo Omni-Channel flow trỏ tới email template”: flow định tuyến công việc, không phải nơi gắn email template cho agent.
- “Không cần làm gì, agent tự kết nối”: agent không tự biết dùng template nào.

**Ghi nhớ khi thi:** Service Agent trên Email → cần **cấu hình kênh email riêng cho agent**.

📚 **Tài liệu Salesforce:** [Trailhead: Create a Service Agent with Agentforce Builder](https://trailhead.salesforce.com/content/learn/modules/quick-start-assemble-a-service-agent-with-agentforce-builder/build-with-agentforce-builder)

Nguồn: [CertSteps](https://www.certsteps.com/exams/Salesforce/agentforce-specialist/test/) Q16

---

### **Question 54**
**Câu hỏi:**
An Agentforce Specialist is creating a custom agent action. The topic is selected correctly, but the action is not.
Which setting should the Agentforce Specialist test and iterate on to ensure the action performs as expected?

**Các phương án:**
* **A.** Action Scope
* **B.** Action Instructions
* **C.** Classification Description

**Đáp án đúng:** **B. Action Instructions**

**Giải thích:**
If a topic is correctly triggered but the wrong action is executed, the issue typically lies in action instructions. Action instructions provide the LLM with explicit guidance on when and how to use a given action. Poorly written or ambiguous instructions can cause the reasoning engine to select an incorrect action, even within the right topic. Option A (Action Scope) defines data inputs/outputs. Option C (Classification Description) pertains to topic-level intent, not action execution.

**Giải thích (Tiếng Việt):**
**Câu hỏi đang hỏi gì:** Topic được chọn **đúng**, nhưng action thì **sai**. Cần test và chỉnh setting nào.

**Vì sao chọn Action Instructions:**
- Sau khi topic được chọn, LLM chọn action trong topic dựa trên **instruction của từng action**. Chọn sai action nghĩa là instruction chưa đủ rõ hoặc đang trùng với action khác.

**Vì sao loại các phương án khác:**
- Action Scope: không phải setting quyết định việc chọn action (scope là khái niệm của topic).
- Classification Description: dùng để **chọn topic** — mà topic đã đúng rồi.

**Ghi nhớ khi thi:** sai topic → sửa **classification description**; đúng topic nhưng sai action → sửa **action instructions**.

📚 **Tài liệu Salesforce:** [Agentforce Guide: Reasoning, Subagents, Instructions, and Actions](https://www.salesforce.com/agentforce/legacy-guide/) · [Trailhead: Customize Agent Topics](https://trailhead.salesforce.com/content/learn/modules/agent-builder-basics/customize-agent-topics)

Nguồn: [CertSteps](https://www.certsteps.com/exams/Salesforce/agentforce-specialist/test/) Q19

---

### **Question 55**
**Câu hỏi:**
Universal Containers has set up a Service Agent to allow customers to look up their order status. The topic setup includes:
- **Name:** Order Inquiry
- **Classification Description:** Handles user requests to look up order status, including tracking details and delivery estimates for orders placed within the last 90 days.
- **Scope:** Your job is only to assist authenticated users in looking up the status of their orders placed within the last 90 days. If the order is pending delivery, provide the tracking number and estimated delivery date. Do not handle inquiries for orders older than 90 days.

Which information will be used by the Agentforce reasoning engine to choose this topic?

**Các phương án:**
* **A.** Topic Name and Classification Description
* **B.** Topic Name and Scope
* **C.** Classification Description and Scope

**Đáp án đúng:** **A. Topic Name and Classification Description**

**Giải thích:**
The reasoning engine (now called Agent Router; topics are now called subagents) uses the topic Name and Classification Description to classify the user's intent and select a topic. Scope and Instructions are only applied after the topic has been selected, to constrain and guide behavior within it.

**Giải thích (Tiếng Việt):**
**Câu hỏi đang hỏi gì:** Topic “Order Inquiry” có Name, Classification Description và Scope. Reasoning engine dùng thông tin nào để **chọn topic** này.

**Vì sao chọn “Topic Name và Classification Description”:**
- Bước chọn topic (Agent Router) dựa vào **tên** và **classification description**: hai thứ này mô tả topic xử lý loại yêu cầu nào.
- **Scope** và **Instructions** chỉ được dùng *sau khi* topic đã được chọn, để giới hạn và hướng dẫn agent làm gì trong topic (ví dụ chỉ xử lý đơn trong 90 ngày).

**Vì sao loại các phương án khác:**
- “Topic Name và Scope”: scope không dùng để chọn topic.
- “Classification Description và Scope”: thiếu tên topic và lại có scope.

**Ghi nhớ khi thi:** **chọn topic = Name + Classification Description**; **hành xử trong topic = Scope + Instructions**.

📚 **Tài liệu Salesforce:** [Trailhead: Customize Agent Topics](https://trailhead.salesforce.com/content/learn/modules/agent-builder-basics/customize-agent-topics) · [Agentforce Guide: Reasoning, Subagents, Instructions, and Actions](https://www.salesforce.com/agentforce/legacy-guide/)

✅ **Đã sửa đáp án** (tin cậy: Trung bình–cao): Bản Link7 ghi đáp án C (Classification Description + Scope) – sai.

Nguồn: [CertSteps](https://www.certsteps.com/exams/Salesforce/agentforce-specialist/test/) Q24 (ghi sai đáp án)

---

### **Question 56**
**Câu hỏi:**
Coral Cloud Resorts (CCR) uses Agentforce to assist customers with booking and service issues. CCR wants to implement a triage process so that:
* High severity requests must be escalated to a human service rep.
* Lower severity requests should result in creating a support case for the guest.
The requirement is to achieve the highest reliability and determinism in the response from the agent.
Which approach should an Agentforce Specialist recommend?

**Các phương án:**
* **A.** Write the triage and routing logic in Topic Instructions using an IF, THEN, ELSE pattern: "Escalate to human service rep if the request is considered severe, otherwise create support case".
* **B.** Use absolute keywords like "Always" and "Never" in Topic Instructions to enforce logic, such as "Always escalate when severity is high" and "Never create a support case when severity is high".
* **C.** Create a custom variable severityLevel populated by a Triage action. Add filters so the "Escalate to human service rep" action only runs when severityLevel = 'High', and the "Create Support Case" action runs only when severityLevel != 'High'.

**Đáp án đúng:** **C. Create a custom variable severityLevel populated by a Triage action. Add filters so the "Escalate to human service rep" action only runs when severityLevel = 'High', and the "Create Support Case" action runs only when severityLevel != 'High'.**

**Giải thích:**
The AgentForce Conditional Logic and Triage Design Guide recommends using custom variables and deterministic filters for reliable decision-making in AI agents. The document explains: "For deterministic triage flows, create a variable (e.g., severityLevel) populated by an action or rule. Then, apply filters so that specific actions execute only when the variable matches defined criteria. This approach guarantees predictable and auditable outcomes."
In this case, severityLevel controls whether to escalate to a human rep or create a support case, ensuring no ambiguity in execution. Option A (IF/THEN logic in topic instructions) and Option B ("Always/Never" keywords) rely on natural language interpretation, which is non-deterministic and can lead to inconsistent results. Thus, Option C aligns with Salesforce's documented best practice for reliable and rule-based triage logic.

**Giải thích (Tiếng Việt):**
**Câu hỏi đang hỏi gì:** Cần quy trình phân loại mức độ: yêu cầu **nghiêm trọng** → chuyển nhân viên; **nhẹ** → tạo case hỗ trợ. Yêu cầu **độ tin cậy và tính deterministic cao nhất**.

**Vì sao chọn “tạo custom variable severityLevel do action Triage gán; đặt filter để action Escalate chỉ chạy khi severityLevel = High, action Create Support Case chỉ chạy khi severityLevel khác High”:**
- Mức độ được xác định bởi **action Triage** (logic rõ ràng), lưu vào biến.
- **Filter** khiến tại mỗi thời điểm chỉ một trong hai action khả dụng, nên agent không thể làm sai nhánh.

**Vì sao loại các phương án khác:**
- “Viết logic IF/THEN/ELSE trong topic instruction”: vẫn là văn bản cho LLM diễn giải, không cưỡng chế.
- “Dùng từ Always/Never trong topic instruction”: nhấn mạnh hơn nhưng vẫn không deterministic.

**Ghi nhớ khi thi:** rẽ nhánh nghiệp vụ cần chắc chắn → **biến (do action gán) + filter cho từng nhánh**.

📚 **Tài liệu Salesforce:** [Developer Blog: Control Agent Access and Decision-Making with Variables and Filters](https://developer.salesforce.com/blogs/2025/04/control-agent-access-and-decision-making-with-variables-and-filters) · [Agentforce: Levels of Determinism](https://www.salesforce.com/uk/agentforce/levels-of-determinism/)

Nguồn: [CertSteps](https://www.certsteps.com/exams/Salesforce/agentforce-specialist/test/) Q27

---

### **Question 57**
**Câu hỏi:**
Universal Containers plans to enable Agentforce in Slack so teams can interact with agents directly in Slack channels.
Which description represents the key steps required to enable Agentforce in Slack?

**Các phương án:**
* **A.** Enable the default Slack channel Agentforce, and assign Slack agent access to users.
* **B.** Configure the Slack workflow to invoke the Agentforce API, enabling users to interact with agents through predefined triggers and automated steps.
* **C.** Configure the Slack agent connection and, in Manage Agentforce, install the agent, then assign agent access to users.

**Đáp án đúng:** **C. Configure the Slack agent connection and, in Manage Agentforce, install the agent, then assign agent access to users.**

**Giải thích:**
The AgentForce for Slack Deployment Guide outlines the exact process for enabling AgentForce in Slack. The steps include: Configuring the Slack agent connection to link Salesforce with the Slack workspace; Installing the agent in the "Manage AgentForce" section; Assigning agent access to specific Slack users or channels.
The documentation notes: "Administrators must first establish a Slack connection through Salesforce setup, then deploy the AgentForce app to the desired workspace. User permissions are managed in the Manage AgentForce console."
Option A is incorrect because there is no "default Slack channel AgentForce." Option B refers to Slack workflows, which are unrelated to direct agent configuration. Therefore, Option C accurately describes the official Salesforce method for enabling AgentForce in Slack.

**Giải thích (Tiếng Việt):**
**Câu hỏi đang hỏi gì:** Các bước chính để **bật Agentforce trong Slack**.

**Vì sao chọn “cấu hình kết nối Slack cho agent, trong Manage Agentforce cài agent, rồi cấp quyền truy cập agent cho user”:**
- Đúng trình tự: (1) **kết nối** Salesforce với Slack (và map tài khoản), (2) **cài agent** qua Manage Agentforce (ở cấp org rồi thêm vào workspace), (3) **cấp quyền** cho user — mặc định chưa ai dùng được.

**Vì sao loại các phương án khác:**
- “Bật kênh Slack Agentforce mặc định và cấp quyền”: không có kênh mặc định như vậy; thiếu bước kết nối và cài agent.
- “Cấu hình Slack Workflow gọi Agentforce API”: đây là tích hợp tự làm, không phải cách bật Agentforce trong Slack.

**Ghi nhớ khi thi:** Agentforce in Slack: **connect → install (Manage Agentforce) → grant access**.

📚 **Tài liệu Salesforce:** [Slack Help: Set Up and Manage Agentforce in Slack](https://slack.com/help/articles/36218109305875-Set-up-and-manage-Agentforce-in-Slack)

Nguồn: [CertSteps](https://www.certsteps.com/exams/Salesforce/agentforce-specialist/test/) Q28

---

### **Question 58**
**Câu hỏi:**
Coral Cloud Resorts (CCR) wants to configure its agent so that booking actions are only available when a customer's membership tier is "Premium" or "Elite". This business rule must be enforced deterministically.
What should CCR implement?

**Các phương án:**
* **A.** Set up custom validation rules on the underlying booking objects to prevent non-eligible customers from completing bookings.
* **B.** Configure topic instructions that clearly state booking actions should only be used for Premium or Elite customers and include examples.
* **C.** Create a context variable mapped to the customer's membership tier field, then add a conditional filter on MembershipTier.

**Đáp án đúng:** **C. Create a context variable mapped to the customer's membership tier field, then add a conditional filter on MembershipTier.**

**Giải thích:**
Per the AgentForce Configuration and Control Flow Guide, enforcing deterministic business rules—such as restricting certain actions based on a data condition—requires using context variables with conditional filters. The guide specifies: "Use context variables mapped to relevant Salesforce fields to store state information. Then apply conditional filters to ensure actions execute only when specific conditions (e.g., membership tier) are met."
This ensures the rule is deterministic, meaning the action cannot trigger if the condition is not satisfied. Option A (object validation rules) restricts record creation or updates but does not control AgentForce's action logic. Option B (topic instructions) relies on natural language guidance, which is non-deterministic and can be ignored by the model. Therefore, Option C—creating a context variable mapped to the membership tier and applying a conditional filter—is the correct, documented approach.

**Giải thích (Tiếng Việt):**
**Câu hỏi đang hỏi gì:** Action đặt chỗ chỉ được dùng khi khách hạng **Premium hoặc Elite**, và phải cưỡng chế **deterministic**.

**Vì sao chọn “tạo context variable ánh xạ tới field hạng thành viên của khách, rồi thêm filter điều kiện trên MembershipTier”:**
- Context variable lấy giá trị hạng thành viên từ dữ liệu phiên (ví dụ field trên MessagingSession được điền khi khách đăng nhập).
- **Filter** trên action đặt chỗ (MembershipTier = Premium hoặc Elite) khiến action chỉ hiện với LLM khi đủ điều kiện → deterministic.

**Vì sao loại các phương án khác:**
- “Validation rule trên object booking”: chặn được việc lưu bản ghi, nhưng không kiểm soát việc agent có được gọi action hay không; khách sẽ đi tới cuối rồi mới bị lỗi.
- “Topic instruction nói rõ chỉ dùng cho Premium/Elite”: vẫn dựa vào LLM tuân thủ.

**Ghi nhớ khi thi:** điều kiện dựa trên **dữ liệu phiên có sẵn** → context variable + filter; dữ liệu do **action trả về** → custom variable + filter.

📚 **Tài liệu Salesforce:** [Developer Blog: Control Agent Access and Decision-Making with Variables and Filters](https://developer.salesforce.com/blogs/2025/04/control-agent-access-and-decision-making-with-variables-and-filters) · [Developer Guide: Send Agent Variables with the Agent API](https://developer.salesforce.com/docs/ai/agentforce/guide/agent-api-variables.html)

Nguồn: [CertSteps](https://www.certsteps.com/exams/Salesforce/agentforce-specialist/test/) Q32

---

### **Question 59**
**Câu hỏi:**
An administrator at Universal Containers is setting up a new Sales Development Representative (SDR) Agent. The agent's purpose is to nurture cold leads before connecting them to the assigned sales rep.
To ensure the agent has all the necessary access to the leads in the North America sales region, what should the administrator do?

**Các phương án:**
* **A.** Assign the user in the highest-level role within the North America role hierarchy as the SDR Agent User.
* **B.** Grant View All record permission of the Lead object to the 'Einstein Agent User' profile.
* **C.** Create a criteria-based sharing rule to grant access to targeted lead records to SDR Agent User.

**Đáp án đúng:** **C. Create a criteria-based sharing rule to grant access to targeted lead records to SDR Agent User.**

**Giải thích:**
According to the AgentForce Security and Data Access Configuration Guide, the best practice for ensuring an agent (such as an SDR Agent) can access specific records while maintaining security is to use criteria-based sharing rules. The documentation states: "When an AI Agent needs access to a subset of records (for example, regional leads), create a sharing rule granting access to that agent's user context based on defined criteria such as region or ownership."
Option A (assigning the highest-level role) provides excessive access beyond the intended scope, violating the principle of least privilege. Option B (View All permission) gives global object access, which is not secure. Therefore, Option C ensures that the SDR Agent has controlled, region-specific access to lead records.

**Giải thích (Tiếng Việt):**
**Câu hỏi đang hỏi gì:** Thiết lập SDR Agent để nuôi dưỡng lead lạnh. Cần đảm bảo agent có **đủ quyền với lead của khu vực North America**. Admin nên làm gì.

**Vì sao chọn “tạo criteria-based sharing rule cấp quyền trên các lead mục tiêu cho SDR Agent User”:**
- SDR Agent chạy dưới **agent user**. Sharing rule theo tiêu chí (ví dụ Region = North America) cấp đúng phạm vi bản ghi cần thiết — không hơn, không kém.

**Vì sao loại các phương án khác:**
- “Gán role cao nhất trong cây North America”: cấp quyền thừa (thấy cả những gì cấp dưới thấy), không kiểm soát chặt.
- “Cấp View All trên Lead cho profile Einstein Agent User”: thấy **mọi** lead của mọi khu vực, và ảnh hưởng mọi agent dùng profile này — vi phạm least privilege.

**Ghi nhớ khi thi:** cấp quyền bản ghi theo phạm vi cho agent → **criteria-based sharing rule**.

📚 **Tài liệu Salesforce:** [Trailhead: Discover Agentforce Sales Agents](https://trailhead.salesforce.com/content/learn/modules/agentforce-sales-agents-quick-look/discover-agentforce-sales-agents)

Nguồn: [CertSteps](https://www.certsteps.com/exams/Salesforce/agentforce-specialist/test/) Q33

---

### **Question 60**
**Câu hỏi:**
Universal Containers (UC) wants to empower its marketing team with AI capabilities that help employees quickly find campaign data, generate creative content, and manage project tasks. The solution should also allow marketers to receive personalized support, surface relevant information, and complete work directly in Salesforce.
Which AI solution should UC implement?

**Các phương án:**
* **A.** Sales Coach Agent
* **B.** Service Agent
* **C.** Employee Agent

**Đáp án đúng:** **C. Employee Agent**

**Giải thích:**
According to the AgentForce Solutions Overview and Employee Agent documentation, the Employee Agent is designed to empower internal teams, such as marketing, sales, HR, and operations, by providing AI-driven assistance within Salesforce. The guide explains: "Employee Agents help internal users find information, automate tasks, generate content, and manage projects directly in Salesforce. They surface personalized insights, support productivity, and leverage enterprise knowledge sources."
In the given scenario, the marketing team requires capabilities for content creation, data lookup, and task management—all within Salesforce. This exactly matches the described functionality of an Employee Agent. Option A (Sales Coach Agent) focuses on coaching sales representatives through role-play and performance feedback, while Option B (Service Agent) is built for customer support interactions. Thus, Option C is correct, as the Employee Agent fits the marketing productivity and knowledge use case.

**Giải thích (Tiếng Việt):**
**Câu hỏi đang hỏi gì:** UC muốn trang bị AI cho **team marketing nội bộ**: tìm dữ liệu chiến dịch nhanh, tạo nội dung sáng tạo, quản lý công việc, nhận hỗ trợ cá nhân hoá — ngay trong Salesforce. Chọn giải pháp nào.

**Vì sao chọn Employee Agent:**
- **Employee Agent** hỗ trợ nhân viên nội bộ: tìm thông tin, tạo nội dung, cập nhật bản ghi, quản lý tác vụ, chạy trong Salesforce (và Slack). Đây đúng nhu cầu của team marketing.

**Vì sao loại các phương án khác:**
- Sales Coach Agent: chỉ dùng để huấn luyện sales rep qua role-play.
- Service Agent: phục vụ khách hàng bên ngoài, không phải nhân viên nội bộ.

**Ghi nhớ khi thi:** người dùng là **nhân viên nội bộ** → **Employee Agent**.

📚 **Tài liệu Salesforce:** [Trailhead: Explore Agentforce Agents](https://trailhead.salesforce.com/content/learn/modules/agentforce-agents-quick-look/discover-agentforce-agents)

Nguồn: [CertSteps](https://www.certsteps.com/exams/Salesforce/agentforce-specialist/test/) Q41

---

### **Question 61**
**Câu hỏi:**
Universal Containers (UC) recently attended a major trade show and received thousands of new leads from event badge scans. UC is struggling to follow up with each lead in a timely, personalized way. Leadership wants to:
* Qualify and nurture leads 24/7.
* Provide accurate answers to prospect questions.
* Automatically book meetings with qualified prospects.
* Free up reps to focus on building relationships and closing deals.
Which Agentforce capability should UC implement to meet these goals?

**Các phương án:**
* **A.** SDR Agent
* **B.** Sales Coach
* **C.** Commerce Agent

**Đáp án đúng:** **A. SDR Agent**

**Giải thích:**
Universal Containers' needs align precisely with the Agentforce SDR Agent. According to official AgentForce documentation: "Agentforce SDR helps sales teams qualify and nurture leads at scale, around the clock. It acts as a digital sales development representative capable of engaging new leads instantly, asking the right qualifying questions, answering inquiries accurately using connected Salesforce data, and automatically scheduling meetings on behalf of the sales team."
The SDR Agent is designed to "personalize outreach, manage follow-up sequences, and book meetings directly from your website or campaign pages," freeing human reps to focus on high-value relationship activities. Option B (Sales Coach) focuses on coaching existing reps through role-play and feedback. Option C (Commerce Agent) handles e-commerce transactions, not lead qualification.

**Giải thích (Tiếng Việt):**
**Câu hỏi đang hỏi gì:** Sau hội chợ, UC có hàng nghìn lead mới và không kịp theo dõi. Muốn: sàng lọc và nuôi dưỡng lead 24/7, trả lời chính xác câu hỏi của khách tiềm năng, tự động đặt lịch hẹn với lead đủ điều kiện, giải phóng thời gian cho sales rep.

**Vì sao chọn SDR Agent:**
- **Agentforce SDR Agent** làm đúng các việc này: gửi tiếp cận cá nhân hoá tới lead, trả lời câu hỏi bằng dữ liệu đã kết nối, sàng lọc theo tiêu chí, xử lý phản đối cơ bản, và **đặt lịch gặp** cho sales rep — liên tục 24/7.

**Vì sao loại các phương án khác:**
- Sales Coach: huấn luyện rep, không làm việc với lead.
- Commerce Agent: hỗ trợ mua sắm trên kênh thương mại điện tử, không sàng lọc lead.

**Ghi nhớ khi thi:** nhiều lead, cần qualify, nurture, book meeting → **SDR Agent**.

📚 **Tài liệu Salesforce:** [Trailhead: Discover Agentforce Sales Agents](https://trailhead.salesforce.com/content/learn/modules/agentforce-sales-agents-quick-look/discover-agentforce-sales-agents)

Nguồn: [CertSteps](https://www.certsteps.com/exams/Salesforce/agentforce-specialist/test/) Q54

---

## Prompt Engineering 20%

### **Question 62**
**Câu hỏi:**
An AI Specialist is tasked with configuring a generative model to create personalized sales emails using customer data stored in Salesforce. The AI
Specialist has already fine-tuned a large language model (LLM) on the OpenAI platform. Security and data privacy are critical concerns for the client.
How should the Agentforce Specialist integrate the custom LLM into Salesforce?

**Các phương án:**
* **A.** Create an application of the custom LLM and embed it in Sales Cloud via iFrame.
* **B.** Add the fine-tuned LLM in Einstein Studio Model Builder.
* **C.** Enable model endpoint on OpenAI and make callouts to the model to generate emails.

**Đáp án đúng:** **B. Add the fine-tuned LLM in Einstein Studio Model Builder.**

**Giải thích:**
Since security and data privacy are critical, the best option for the Agentforce Specialist is to integrate the fine-tuned LLM (Large Language Model) into Salesforce by adding it to Einstein Studio Model Builder. Einstein Studio allows organizations to bring their own AI models (BYOM), ensuring the model is securely managed within Salesforce’s environment, adhering to data privacy standards.

Option A (embedding via iFrame) is less secure and doesn’t integrate deeply with Salesforce's data and security models.

Option C (making callouts to OpenAI) raises concerns about data privacy, as sensitive Salesforce data would be sent to an external system.

Einstein Studio provides the most secure and seamless way to integrate custom AI models while maintaining control over data privacy and compliance. More details can be found in Salesforce's Einstein Studio documentation on integrating external models.

**Giải thích (Tiếng Việt):**
**Câu hỏi đang hỏi gì:** Đã **fine-tune một LLM trên nền tảng OpenAI**; cần dùng nó để tạo email bán hàng cá nhân hoá từ dữ liệu Salesforce. **Bảo mật và quyền riêng tư** là ưu tiên. Nên tích hợp thế nào.

**Vì sao chọn “thêm LLM đã fine-tune vào Model Builder của Einstein Studio”:**
- Model Builder (AI Models) hỗ trợ **Bring Your Own LLM**: khai báo model từ OpenAI, Azure OpenAI, Bedrock, Vertex AI… rồi dùng trong Prompt Builder như model chuẩn.
- Điểm mấu chốt: lời gọi tới model vẫn đi qua **Einstein Trust Layer** (masking, toxicity, audit). Vì vậy dữ liệu Salesforce được bảo vệ hơn so với tự gọi API.

**Vì sao loại các phương án khác:**
- “Làm ứng dụng riêng rồi nhúng vào Sales Cloud qua iFrame”: không tích hợp với dữ liệu và bảo mật của Salesforce, không có Trust Layer.
- “Bật endpoint trên OpenAI rồi tự callout để tạo email”: dữ liệu khách hàng đi thẳng ra ngoài mà không qua Trust Layer — trái yêu cầu bảo mật.

**Ghi nhớ khi thi:** model ngoài/đã fine-tune → **BYOLLM qua Model Builder** (vẫn được Trust Layer bảo vệ).

📚 **Tài liệu Salesforce:** [Developer Blog: Bring Your Own LLM in Einstein Studio](https://developer.salesforce.com/blogs/2024/03/bring-your-own-large-language-model-in-einstein-1-studio) · [Developer Guide: AI Models (Einstein Studio)](https://developer.salesforce.com/docs/einstein/genai/guide/get-started-einstein-studio.html)

✏️ **Đã sửa giải thích:** Đáp án B giữ nguyên; giải thích Link5 có ý sai ("no external callouts", "deploy as Prompt Template") nên đã chọn giải thích khác.

Nguồn: [DumpsPedia](https://www.dumpspedia.com/agentforce-specialist-salesforce-certified-agentforce-specialist-ai-201-dumps.html) Q4, [SalesforceExams](https://www.salesforceexams.com/Agentforce-Specialist-Practice-Questions/) Q25

---

### **Question 63**
**Câu hỏi:**
Universal Containers (UC) noticed an increase in customer contract cancellations in the last few months. UC is seeking ways to address this issue by implementing a proactive outreach program to
customers before they cancel their contracts and is asking the Salesforce team to provide suggestions.
Which use case functionality of Model Builder aligns with UC's request?

**Các phương án:**
* **A.** Product recommendation prediction
* **B.** Customer churn prediction
* **C.** Contract Renewal Date prediction

**Đáp án đúng:** **B. Customer churn prediction**

**Giải thích:**
UC’s problem is:
They’re seeing an increase in contract cancellations.
They want to proactively identify customers likely to cancel.
This is the textbook definition of customer churn prediction:
✅ Customer churn prediction identifies customers at risk of leaving based on historical patterns in the data (e.g. usage, engagement, support cases, contract age).
✅ It allows companies to:
Trigger proactive outreach (e.g. loyalty offers, customer success engagement).
Retain customers before they churn.
Model Builder (in Einstein Studio) is explicitly designed for this type of use case:
You can build a predictive model that calculates a churn probability score.
You can then use that score to segment customers and trigger automated processes or personalized communications.
Hence, Option B is correct.
Option A (Product recommendation prediction) is incorrect:
That predicts which products a customer might want to buy.
It does not address churn or cancellations directly.
Option C (Contract Renewal Date prediction) is incorrect:
While knowing renewal dates helps with retention, it’s not the same as predicting whether the customer intends to cancel.
UC’s concern is customers actively canceling, not just when their contract ends.

**Giải thích (Tiếng Việt):**
**Câu hỏi đang hỏi gì:** Số hợp đồng bị huỷ tăng; UC muốn **chủ động liên hệ khách trước khi họ huỷ**. Use case nào của Model Builder phù hợp.

**Vì sao chọn dự đoán churn (khách rời bỏ):**
- Churn prediction là model dự đoán xác suất một khách sẽ rời đi, dựa trên dữ liệu lịch sử (mức sử dụng, số case hỗ trợ, tương tác, tuổi hợp đồng…).
- Có điểm churn thì UC biết khách nào có nguy cơ cao để ưu tiên liên hệ, ưu đãi, chăm sóc — đúng nghĩa “proactive outreach”.

**Vì sao loại các phương án khác:**
- “Dự đoán gợi ý sản phẩm”: dự đoán khách muốn mua gì; không trả lời câu hỏi ai sắp huỷ.
- “Dự đoán ngày gia hạn hợp đồng”: ngày gia hạn thường đã biết; vấn đề là khách có *ý định huỷ* hay không, không phải khi nào hết hạn.

**Ghi nhớ khi thi:** “cancel / leave / attrition” → **churn prediction** (predictive AI, Model Builder).

📚 **Tài liệu Salesforce:** [Developer Blog: How to Build a Predictive AI Model in Data Cloud](https://developer.salesforce.com/blogs/2024/07/how-to-build-a-predictive-ai-model-in-data-cloud) · [Developer Guide: AI Models (Einstein Studio)](https://developer.salesforce.com/docs/einstein/genai/guide/get-started-einstein-studio.html)

Nguồn: [DumpsPedia](https://www.dumpspedia.com/agentforce-specialist-salesforce-certified-agentforce-specialist-ai-201-dumps.html) Q7, [SalesforceExams](https://www.salesforceexams.com/Agentforce-Specialist-Practice-Questions/) Q9

---

### **Question 64**
**Câu hỏi:**
Universal Containers (UC) is experimenting with using public Generative AI models and is familiar with the language required to get the information it needs. However, it can be time-consuming for both UC’s sales and service reps to type in the prompt to get the information they need, and ensure prompt consistency. Which Salesforce feature should the company use to address these concerns?

**Các phương án:**
* **A.** Agent Builder and Action: Query Records.
* **B.** Einstein Prompt Builder and Prompt Templates.
* **C.** Einstein Recommendation Builder.

**Đáp án đúng:** **B. Einstein Prompt Builder and Prompt Templates.**

**Giải thích:**
UC wants to streamline the use of Generative AI by reducing the time reps spend typing prompts and ensuring consistency, leveraging their existing prompt knowledge. Let’s evaluate the options.Option A: Agent Builder and Action: Query Records.Agent Builder in Agentforce Studio creates autonomous AI agents with actions like  " Query Records "  to fetch data. While this could retrieve information, it’s designed for agent-driven workflows, not for simplifying manual prompt entry or ensuring consistency across user inputs. This doesn’t directly address UC’s concerns and is incorrect.Option B: Einstein Prompt Builder and Prompt Templates.Einstein Prompt Builder, part of Agentforce Studio, allows users to create reusable prompt templates that encapsulate specific instructions and grounding for Generative AI (e.g., using public models via the Atlas Reasoning Engine). UC can predefine prompts based on their known language, saving time for reps by eliminating repetitive typing and ensuring consistency across sales and service teams. Templates can be embedded in flows, Lightning pages, or agent interactions, perfectly addressing UC’s needs. This is the correct answer.Option C: Einstein Recommendation Builder.Einstein Recommendation Builder generates personalized recommendations (e.g., products, next best actions) using predictive AI, not Generative AI for freeform prompts. It doesn’t support custom prompt creation or address time/consistency issues for reps, making it incorrect.Why Option B is Correct:Einstein Prompt Builder’s prompt templates directly tackle UC’s challenges by standardizing prompts and reducing manual effort, leveraging their familiarity with Generative AI language. This is a core feature for such use cases, as per Salesforce documentation.

**Giải thích (Tiếng Việt):**
**Câu hỏi đang hỏi gì:** Nhân viên sales và service của UC đã quen cách viết prompt để hỏi AI, nhưng gõ prompt mỗi lần rất mất thời gian và prompt không nhất quán. Tính năng nào giải quyết.

**Vì sao chọn Prompt Builder và Prompt Template:**
- Prompt template cho phép viết sẵn prompt **một lần** (vai trò, nhiệm vụ, định dạng, dữ liệu grounding) rồi dùng lại cho mọi người.
- Người dùng chỉ cần bấm nút (trên record, trong email composer, qua flow hay agent) chứ không phải gõ lại → tiết kiệm thời gian và mọi người nhận kết quả theo cùng một chuẩn.

**Vì sao loại các phương án khác:**
- “Agent Builder với action Query Records”: dùng để agent truy vấn bản ghi; không giải quyết việc chuẩn hoá prompt mà người dùng phải gõ.
- “Einstein Recommendation Builder”: AI dự đoán để gợi ý sản phẩm/hành động, không liên quan tới prompt generative.

**Ghi nhớ khi thi:** “gõ prompt mất thời gian / cần nhất quán / tái sử dụng” → **prompt template**.

📚 **Tài liệu Salesforce:** [Help: Prompt Builder](https://help.salesforce.com/s/articleView?language=en_US&id=sf.prompt_builder_about.htm&type=5) · [Help: How Users Work with a Prompt Template](https://help.salesforce.com/s/articleView?id=sf.prompt_builder_how_users_work_with_templates.htm&language=en_US&type=5)

Nguồn: [DumpsPedia](https://www.dumpspedia.com/agentforce-specialist-salesforce-certified-agentforce-specialist-ai-201-dumps.html) Q8, [SalesforceExams](https://www.salesforceexams.com/Agentforce-Specialist-Practice-Questions/) Q47

---

### **Question 65**
**Câu hỏi:**
Universal Containers wants to create a prompt template that consistently extracts a customer’s specific product model number and quantity from an email inquiry to draft a response back to the customer.
Which best practice should UC implement to achieve this goal?

**Các phương án:**
* **A.** Incorporate open-ended questions to encourage detailed responses
* **B.** Provide clear, positive instructions and use few-shot examples
* **C.** Use a high temperature setting to increase creative output

**Đáp án đúng:** **B. Provide clear, positive instructions and use few-shot examples**

**Giải thích:**
The correct answer is B because the requirement is structured extraction, not creative generation. To reliably extract a product model number and quantity, the prompt should give clear instructions that describe exactly what to identify, how to format the extracted values, and how to behave when information is missing. Few-shot examples improve consistency by showing the model representative input-and-output patterns. Option A is wrong because open-ended questions increase variability and are better for exploratory responses, not precise extraction. Option C is wrong because higher temperature increases creativity and randomness, which is the opposite of what UC needs. Salesforce Prompt Builder guidance emphasizes clear prompt instructions, CRM grounding, and managing prompt templates for trusted generative AI outputs.

**Giải thích (Tiếng Việt):**
**Câu hỏi đang hỏi gì:** Prompt template cần **trích xuất ổn định** số model sản phẩm và số lượng từ email của khách để soạn phản hồi. Best practice nào giúp đạt mục tiêu.

**Vì sao chọn “instruction rõ ràng, diễn đạt tích cực và dùng ví dụ few-shot”:**
- **Instruction rõ ràng, tích cực:** nói rõ cần làm gì (“Trích số model và số lượng; nếu không có, ghi Không có”) thay vì liệt kê điều cấm.
- **Few-shot:** đưa 1–3 ví dụ email mẫu kèm kết quả trích xuất mong muốn. Model bắt chước đúng định dạng nên kết quả nhất quán.

**Vì sao loại các phương án khác:**
- “Đặt câu hỏi mở để khuyến khích trả lời chi tiết”: câu hỏi mở làm câu trả lời đa dạng, dài dòng — ngược với yêu cầu trích xuất chính xác.
- “Đặt temperature cao để tăng sáng tạo”: temperature cao làm kết quả ngẫu nhiên hơn; trích xuất cần temperature thấp, ổn định.

**Ghi nhớ khi thi:** trích xuất/định dạng ổn định → **instruction rõ + ví dụ (few-shot) + temperature thấp**.

📚 **Tài liệu Salesforce:** [Trailhead: Create and Ground Prompt Templates](https://trailhead.salesforce.com/content/learn/modules/prompt-builder-basics/create-and-ground-prompt-templates) · [Trailhead: Review, Revise, and Save Prompt Templates](https://trailhead.salesforce.com/content/learn/modules/prompt-builder-basics/review-revise-and-repeat-testing-prompt-templates)

Nguồn: [DumpsPedia](https://www.dumpspedia.com/agentforce-specialist-salesforce-certified-agentforce-specialist-ai-201-dumps.html) Q10

---

### **Question 66**
**Câu hỏi:**
An Agentforce wants to use the related lists from an account in a custom prompt template.
What should the Agentforce Specialist consider when configuring the prompt template?

**Các phương án:**
* **A.** The text encoding (for example, UTF-8, ASCII) option
* **B.** The maximum number of related list merge fields
* **C.** The choice between XML and JSON rendering formats for the list

**Đáp án đúng:** **B. The maximum number of related list merge fields**

**Giải thích:**
Let’s clarify how related lists work in Einstein Copilot (Agentforce) prompt templates:
✅ When grounding a prompt template:
You can include related lists from the parent object (e.g. Account).
For example:
Opportunities related to an Account.
Cases related to an Account.
These related lists are exposed to the LLM through merge fields in the prompt template.
✅ Considerations:
Salesforce limits the number of related list merge fields that can be used in a single prompt template to:
Ensure prompt size remains manageable.
Avoid excessive token consumption.
Prevent model context window overflows.
While the precise limits may vary by tenant or release, Salesforce’s documentation confirms that:
“Each prompt template has a maximum number of related list merge fields you can add.”
Hence, Option B is correct because the Specialist must consider the maximum number of related list merge fields when designing their prompt template.
Why the other options are incorrect:
Option A (Text encoding):
Text encoding (e.g. UTF-8) is not relevant when configuring related list merge fields.
All merge field values in prompts are handled as plain text strings in Salesforce’s native encoding.
Option C (XML vs. JSON rendering):
The related lists are injected into prompts as plain text tables or formatted lists, not structured XML or JSON.
Prompt templates do not support toggling between XML or JSON rendering formats for related lists.
Therefore, the key consideration is:
B. The maximum number of related list merge fields.
🔗 Reference
Salesforce Developer Docs — Prompt Template Best Practices

**Giải thích (Tiếng Việt):**
**Câu hỏi đang hỏi gì:** Muốn dùng **related list của Account** trong một prompt template tuỳ chỉnh. Cần cân nhắc gì.

**Vì sao chọn “số lượng tối đa related list merge field”:**
- Prompt Builder cho phép chèn related list (Opportunities, Cases… của Account) làm merge field, nhưng **có giới hạn số related list merge field** trong một template.
- Giới hạn này giúp prompt không quá dài, không tốn quá nhiều token và không vượt context window của model.

**Vì sao loại các phương án khác:**
- “Tuỳ chọn mã hoá văn bản (UTF-8, ASCII)”: không có tuỳ chọn như vậy khi chèn related list.
- “Chọn giữa định dạng XML và JSON cho danh sách”: không có lựa chọn định dạng XML/JSON cho related list; muốn JSON thì phải tự dựng bằng Apex/flow.

**Ghi nhớ khi thi:** related list trong prompt: **có giới hạn số lượng**, và field hiển thị theo **page layout** của user.

📚 **Tài liệu Salesforce:** [Trailhead: Create and Ground Prompt Templates](https://trailhead.salesforce.com/content/learn/modules/prompt-builder-basics/create-and-ground-prompt-templates)

Nguồn: [DumpsPedia](https://www.dumpspedia.com/agentforce-specialist-salesforce-certified-agentforce-specialist-ai-201-dumps.html) Q11, [SalesforceExams](https://www.salesforceexams.com/Agentforce-Specialist-Practice-Questions/) Q92

---

### **Question 67**
**Câu hỏi:**
How does Agentforce select the correct action to resolve a user's request?

**Các phương án:**
* **A.** Each topic contains a list of the matching action’s user utterances so that the agent can map the user request to the right topic and action.
* **B.** The large language model (LLM) selects the right topic and action, if they exist. If there are no matches, the LLM attempts to answer the user's request.
* **C.** The reasoning engine identifies the agent action to be executed by its name and action input instructions.

**Đáp án đúng:** **B. The large language model (LLM) selects the right topic and action, if they exist. If there are no matches, the LLM attempts to answer the user's request.**

**Giải thích:**
In the AgentForce Architecture and Reasoning Engine Overview, Salesforce explains that the large language model (LLM) drives topic and action selection. The documentation states: “AgentForce uses an LLM to interpret user intent, map it to existing topics, and trigger the appropriate action when available. If no matching topic or action is found, the LLM attempts to generate a direct response using its available context.”

This design ensures dynamic adaptability—the agent can choose the correct topic and associated action based on natural language understanding. Option A is incorrect because topic-to-utterance mapping is a configuration aid, not the selection mechanism. Option C is incorrect because the reasoning engine does not select actions by name—it interprets user intent via the LLM and executes mapped actions if relevant.

Therefore, Option B reflects the official operational flow of AgentForce’s LLM-driven reasoning process.

**Giải thích (Tiếng Việt):**
**Câu hỏi đang hỏi gì:** Agentforce chọn đúng action để xử lý yêu cầu của người dùng bằng cách nào.

**Vì sao chọn “LLM chọn topic và action phù hợp nếu có; nếu không có, LLM cố gắng tự trả lời yêu cầu”:**
- Reasoning engine dùng LLM để hiểu ý định, so với tên và mô tả của các topic (subagent) để chọn topic, rồi đọc instruction của các action trong topic đó để chọn action.
- Nếu không có topic/action nào phù hợp, agent có thể trả lời trực tiếp bằng kiến thức chung (trong giới hạn guardrail) hoặc từ chối lịch sự.

**Vì sao loại các phương án khác:**
- “Mỗi topic chứa danh sách câu nói mẫu để khớp”: đó là cách của chatbot dựa trên intent (Einstein Bots cũ). Agentforce không cần liệt kê câu mẫu; LLM hiểu theo mô tả.
- “Reasoning engine xác định action theo tên và instruction của input”: thiếu bước chọn topic và đơn giản hoá sai cơ chế; LLM dựa vào mô tả/instruction của action, không chỉ dựa vào tên.

**Ghi nhớ khi thi:** Agentforce = **LLM-driven**: chọn topic → chọn action → không khớp thì LLM tự trả lời.

📚 **Tài liệu Salesforce:** [Agentforce Guide: Reasoning, Subagents, Instructions, and Actions](https://www.salesforce.com/agentforce/legacy-guide/) · [Trailhead: Customize Agent Topics](https://trailhead.salesforce.com/content/learn/modules/agent-builder-basics/customize-agent-topics)

Nguồn: [DumpsPedia](https://www.dumpspedia.com/agentforce-specialist-salesforce-certified-agentforce-specialist-ai-201-dumps.html) Q12, [CertSteps](https://www.certsteps.com/exams/Salesforce/agentforce-specialist/test/) Q46

---

### **Question 68**
**Câu hỏi:**
Universal Containers has multiple Salesforce orgs, each with a unique customer service agent where a verification agent must pass
customer identity data to downstream agents handling account modifications. The customer ID must remain secure and persistent across agent handoffs without exposure to large language model (LLM) modification.
What is the most appropriate configuration?

**Các phương án:**
* **A.** Implement a custom object to temporarily store verification status and have each agent query it via SOQL actions during execution.
* **B.** Store customer identity information in conversation variables created by the first agent and have other agents read those same conversation variables.
* **C.** Use the Agent API to start the downstream agent's session and pass the verified customer ID as a read-only context variable, ensuring security and preventing LLM alteration.

**Đáp án đúng:** **C. Use the Agent API to start the downstream agent's session and pass the verified customer ID as a read-only context variable, ensuring security and preventing LLM alteration.**

**Giải thích:**
The AgentForce Inter-Agent Communication and Security Configuration Guide specifies that when sensitive identity data (like a verified customer ID) must be shared between agents, the correct approach is to use the Agent API to initiate the downstream agent’s session. The verified data should be passed as a read-only context variable, ensuring persistence across sessions while preventing modification by the large language model (LLM).This setup maintains data integrity and security compliance by isolating sensitive variables from the LLM’s reasoning layer. Context variables passed via the Agent API are immutable during runtime, ensuring they cannot be altered or exposed in agent-generated responses.Option A adds unnecessary data persistence and complexity. Option B is insecure because conversation variables are exposed to the LLM context, risking unintended modification or leakage.Therefore, the most secure and compliant configuration is Option C – Use the Agent API to pass verified IDs as read-only context variables between agents.

**Giải thích (Tiếng Việt):**
**Câu hỏi đang hỏi gì:** UC có **nhiều org**, mỗi org một agent. Một agent xác minh phải chuyển **ID khách đã xác minh** cho agent ở org khác xử lý thay đổi tài khoản. ID phải an toàn, giữ nguyên qua các lần chuyển và **LLM không được sửa**.

**Vì sao chọn “dùng Agent API mở session của agent phía sau và truyền ID đã xác minh dưới dạng context variable chỉ đọc”:**
- Agent ở org khác chỉ gọi được qua API. Agent API cho phép khi **tạo session** truyền vào các biến (context variable).
- Context variable là **read-only** trong session: LLM đọc được nhưng không thể thay đổi → ID khách luôn đúng, an toàn.

**Vì sao loại các phương án khác:**
- “Lưu trạng thái xác minh vào custom object, các agent tra cứu bằng SOQL”: các agent ở org khác nhau không truy vấn chung được một object; thêm độ phức tạp và rủi ro.
- “Lưu vào biến hội thoại do agent đầu tạo để agent khác đọc”: biến hội thoại không tự chia sẻ giữa các org/session, và biến có thể bị cập nhật trong hội thoại.

**Ghi nhớ khi thi:** truyền dữ liệu tin cậy vào agent từ bên ngoài → **Agent API + context variable (read-only)**.

📚 **Tài liệu Salesforce:** [Developer Guide: Send Agent Variables with the Agent API](https://developer.salesforce.com/docs/ai/agentforce/guide/agent-api-variables.html) · [Developer Guide: Agent API – Get Started](https://developer.salesforce.com/docs/ai/agentforce/guide/agent-api-get-started.html)

Nguồn: [DumpsPedia](https://www.dumpspedia.com/agentforce-specialist-salesforce-certified-agentforce-specialist-ai-201-dumps.html) Q16, [CertSteps](https://www.certsteps.com/exams/Salesforce/agentforce-specialist/test/) Q58

---

### **Question 69**
**Câu hỏi:**
An Agentforce wants to ground a new prompt template with the User related list.
What should the Agentforce Specialist consider?

**Các phương án:**
* **A.** The User related list should have View All access.
* **B.** The User related list needs to be included on the record page.
* **C.** The User related list is not supported in prompt templates.

**Đáp án đúng:** **C. The User related list is not supported in prompt templates.**

**Giải thích:**
Salesforce has restrictions on which objects and related lists can be used for grounding prompt templates. This is likely due to security and privacy concerns related to user data.

While it might seem intuitive to use the User related list to provide context to the LLM, Salesforce prevents this to ensure that sensitive user information is not inadvertently exposed or misused.

Therefore, the Agentforce Specialist needs to explore alternative ways to incorporate the necessary user information into the prompt template, perhaps by using other related objects or fields that are supported.

**Giải thích (Tiếng Việt):**
**Câu hỏi đang hỏi gì:** Muốn ground prompt template bằng **related list User**. Cần cân nhắc gì.

**Vì sao chọn “related list User không được hỗ trợ trong prompt template”:**
- Prompt Builder có giới hạn về những related list được dùng làm grounding; related list của object User nằm trong danh sách **không hỗ trợ**.
- Muốn đưa thông tin người dùng vào prompt thì dùng merge field của user đang chạy, hoặc lấy qua flow/Apex.

**Vì sao loại các phương án khác:**
- “Related list User cần quyền View All”: quyền không làm cho tính năng không hỗ trợ trở thành hỗ trợ.
- “Related list User phải có trên record page”: đặt lên page layout cũng không dùng được vì bản thân loại related list này không được hỗ trợ.

**Ghi nhớ khi thi:** related list **User** → **không hỗ trợ** trong prompt template.

📚 **Tài liệu Salesforce:** [Trailhead: Create and Ground Prompt Templates](https://trailhead.salesforce.com/content/learn/modules/prompt-builder-basics/create-and-ground-prompt-templates)

Nguồn: [DumpsPedia](https://www.dumpspedia.com/agentforce-specialist-salesforce-certified-agentforce-specialist-ai-201-dumps.html) Q20

---

### **Question 70**
**Câu hỏi:**
Universal Containers (UC) recently rolled out Einstein Generative AI capabilities and has created a custom prompt to summarize case records. Users have reported that the case summaries generated are not returning the appropriate information. What is a possible explanation for the poor prompt performance?

**Các phương án:**
* **A.** The prompt template version is incompatible with the chosen LLM.
* **B.** The data being used for grounding is incorrect or incomplete.
* **C.** The Einstein Trust Layer is incorrectly configured.

**Đáp án đúng:** **B. The data being used for grounding is incorrect or incomplete.**

**Giải thích:**
UC’s custom prompt for summarizing case records is underperforming, and we need to identify a likely cause. Let’s evaluate the options based on Agentforce and Einstein Generative AI mechanics.Option A: The prompt template version is incompatible with the chosen LLM.Prompt templates in Agentforce are designed to work with the Atlas Reasoning Engine, which abstracts the underlying large language model (LLM). Salesforce manages compatibility between prompt templates and LLMs, and there’s no user-facing versioning that directly ties to LLM compatibility. This option is unlikely and not a common issue per documentation.Option B: The data being used for grounding is incorrect or incomplete.Grounding is the process of providing context (e.g., case record data) to the AI via prompt templates. If the grounding data—sourced from Record Snapshots, Data Cloud, or other integrations—is incorrect (e.g., wrong fields mapped) or incomplete (e.g., missing key case details), the summaries will be inaccurate. For example, if the prompt relies on Case.Subject but the field is empty or not included, the output will miss critical information. This is a frequent cause of poor performance in generative AI and aligns with Salesforce troubleshooting guidance, making it the correct answer.Option C: The Einstein Trust Layer is incorrectly configured.The Einstein Trust Layer enforces guardrails (e.g., toxicity filtering, data masking) to ensure safe and compliant AI outputs. Misconfiguration might block content or alter tone, but it’s unlikely to cause summaries to lack appropriate information unless specific fields are masked unnecessarily. This is less probable than grounding issues and not a primary explanation here.Why Option B is Correct:Incorrect or incomplete grounding data is a well-documented reason for subpar AI outputs in Agentforce. It directly affects the quality of case summaries, and specialists are advised to verify grounding sources (e.g., field mappings, Data Cloud queries) when troubleshooting, as per official guidelines.

**Giải thích (Tiếng Việt):**
**Câu hỏi đang hỏi gì:** Prompt tuỳ chỉnh tóm tắt case cho ra **thông tin không phù hợp**. Nguyên nhân có thể là gì.

**Vì sao chọn “dữ liệu dùng để grounding sai hoặc thiếu”:**
- Chất lượng tóm tắt phụ thuộc vào dữ liệu đưa vào prompt. Nếu merge field trỏ nhầm field, field quan trọng trống, related list không có trên layout, hay user không có quyền xem field → LLM thiếu thông tin và tóm tắt sai.
- Cách kiểm tra: preview template với một case cụ thể, xem **resolved prompt** có chứa đủ dữ liệu cần thiết không.

**Vì sao loại các phương án khác:**
- “Version template không tương thích với LLM”: không có khái niệm template không tương thích model; Salesforce quản lý việc này.
- “Trust Layer cấu hình sai”: Trust Layer lo masking/toxicity; cấu hình sai hiếm khi khiến nội dung tóm tắt “không đúng thông tin”.

**Ghi nhớ khi thi:** kết quả AI sai hoặc thiếu → kiểm tra **grounding data** đầu tiên.

📚 **Tài liệu Salesforce:** [Trailhead: Create and Ground Prompt Templates](https://trailhead.salesforce.com/content/learn/modules/prompt-builder-basics/create-and-ground-prompt-templates) · [Trailhead: Review, Revise, and Save Prompt Templates](https://trailhead.salesforce.com/content/learn/modules/prompt-builder-basics/review-revise-and-repeat-testing-prompt-templates)

Nguồn: [DumpsPedia](https://www.dumpspedia.com/agentforce-specialist-salesforce-certified-agentforce-specialist-ai-201-dumps.html) Q25, [SalesforceExams](https://www.salesforceexams.com/Agentforce-Specialist-Practice-Questions/) Q83

---

### **Question 71**
**Câu hỏi:**
Universal Containers wants to use an existing prompt template inside Flow as part of automation.
How can the admin call the prompt template and use its response within the flow?

**Các phương án:**
* **A.** Invocable Apex
* **B.** Einstein for Flow
* **C.** Flow action

**Đáp án đúng:** **C. Flow action**

**Giải thích:**
The Prompt Builder documentation shows that prompt templates can be invoked from Flows using a Flow Action. It describes “Call a prompt template from Flow” and “Flow Core Action: Prompt Template Actions.” While Invocable Apex (option A) could technically trigger templates, the standard, declarative, recommended approach is a Flow Action (option C). “Einstein for Flow” (option B) is not the standard naming used in this context. So option C is correct.

**Giải thích (Tiếng Việt):**
**Câu hỏi đang hỏi gì:** Muốn dùng một prompt template có sẵn **bên trong Flow** để tự động hoá. Admin gọi template và dùng kết quả bằng cách nào.

**Vì sao chọn Flow action:**
- Mỗi prompt template đã kích hoạt xuất hiện trong Flow Builder như một **action** (nhóm Prompt Template). Thêm element Action, chọn template, truyền input (ví dụ record), và lấy output `promptResponse` để dùng ở các bước sau (cập nhật field, gửi email…).
- Đây là cách declarative, không cần code.

**Vì sao loại các phương án khác:**
- Invocable Apex: về kỹ thuật có thể dùng Apex gọi template, nhưng không cần khi đã có sẵn action trong Flow.
- Einstein for Flow: là tính năng *tạo flow bằng ngôn ngữ tự nhiên*, không phải cách gọi prompt template trong flow.

**Ghi nhớ khi thi:** gọi prompt template từ flow → **Prompt Template action (Flow action)**.

📚 **Tài liệu Salesforce:** [Developer Blog: Invoke Prompt Templates from Flow, Apex, or the REST API](https://developer.salesforce.com/blogs/2024/04/invoke-prompt-templates-from-flow-apex-or-the-rest-api) · [Help: How Users Work with a Prompt Template](https://help.salesforce.com/s/articleView?id=sf.prompt_builder_how_users_work_with_templates.htm&language=en_US&type=5)

Nguồn: [DumpsPedia](https://www.dumpspedia.com/agentforce-specialist-salesforce-certified-agentforce-specialist-ai-201-dumps.html) Q30

---

### **Question 72**
**Câu hỏi:**
Universal Containers (UC) plans to automatically populate the Description field on the Account object.
Which type of prompt template should UC use?

**Các phương án:**
* **A.** Field Generation prompt template
* **B.** Flex Prompt template
* **C.** Sales Email prompt template

**Đáp án đúng:** **A. Field Generation prompt template**

**Giải thích:**
Context of the QuestionUniversal Containers (UC) wants to automatically populate the Description field on the Account object. The AI-driven solution must generate textual data and write it directly into a field.

Field Generation Prompt Template

Primary Use Case: A Field Generation prompt template is specifically designed to create or fill in fields on a record with AI-generated text.

Auto-population: By configuring a Field Generation prompt template, admins can define the instructions, data inputs, and desired output for the AI. The resulting text then populates the specified field, such as the Account Description.

Why Not Flex or Sales Email Prompt Templates?

Flex Prompt Template: Used to combine or manipulate data across objects, merges, or references from multiple sources in more advanced, flexible prompts. Typically not the go-to for straightforward text generation on a single field.

Sales Email Prompt Template: Focused on drafting or summarizing emails for sales reps (like crafting outreach or follow-up messages). This template is not specifically built to populate a field on a record.

ConclusionFor automatically populating the Description field with AI-generated content, the Field Generation prompt template (Option A) is the correct choice.

**Giải thích (Tiếng Việt):**
**Câu hỏi đang hỏi gì:** UC muốn **tự động điền field Description** của Account bằng AI. Dùng loại prompt template nào.

**Vì sao chọn Field Generation prompt template:**
- Field Generation được thiết kế để sinh nội dung cho **một field cụ thể** trên bản ghi. Template được gắn vào field trên Lightning page (Dynamic Forms); người dùng bấm biểu tượng ✨ để sinh nội dung, hoặc flow gọi template để điền tự động.

**Vì sao loại các phương án khác:**
- Flex template: dùng cho mục đích tuỳ ý với input tự định nghĩa; không phải loại chuyên điền field.
- Sales Email template: dùng để soạn email, không điền field.

**Ghi nhớ khi thi:** điền/cập nhật một field bằng AI → **Field Generation**.

📚 **Tài liệu Salesforce:** [Trailhead: Build a Field Generation Prompt Template](https://trailhead.salesforce.com/content/learn/modules/prompt-builder-basics/build-a-field-generation-prompt-template)

Nguồn: [DumpsPedia](https://www.dumpspedia.com/agentforce-specialist-salesforce-certified-agentforce-specialist-ai-201-dumps.html) Q34

---

### **Question 73**
**Câu hỏi:**
Which use case is best supported by Salesforce Agent's capabilities?

**Các phương án:**
* **A.** Bring together a conversational interface for interacting with AI for all Salesforce users, such as developers and ecommerce retailers.
* **B.** Enable Salesforce admin users to create and train custom large language models (LLMs) using CRM data.
* **C.** Enable data scientists to train predictive AI models with historical CRM data using built-in machine learning capabilities

**Đáp án đúng:** **A. Bring together a conversational interface for interacting with AI for all Salesforce users, such as developers and ecommerce retailers.**

**Giải thích:**
Let’s clarify what Einstein Copilot is designed to do:
✅ Einstein Copilot provides:
A conversational AI assistant embedded directly into Salesforce.
Natural language understanding to:
. Answer user questions.
. Retrieve CRM data.
. Take actions (e.g. create records, update fields).
. Generate content like emails, summaries, proposals.
Accessible across:
. Sales Cloud
. Service Cloud
. Experience Cloud
. And other Salesforce apps
Its purpose is to bring AI into day-to-day workflows for all Salesforce users—from sales reps to service agents to developers—via a unified chat interface. This is precisely what’s described in Option A.
Hence, Option A is correct.
Why the other options are incorrect:
Option B (Enable Salesforce admin users to create and train custom LLMs):
Salesforce admins cannot train their own LLMs within Copilot.
Einstein Copilot uses:
Salesforce-managed LLMs (e.g. proprietary Salesforce models)
External LLMs (e.g. OpenAI, Anthropic) via Model Builder
But Copilot itself doesn’t let admins “train custom LLMs.” Instead, they configure prompts and actions to interact with LLMs.
Option C (Enable data scientists to train predictive AI models):
That’s the domain of Einstein Prediction Builder or Model Builder, not Einstein Copilot.
Copilot is for conversational experiences and generative AI — not predictive model building by data scientists.
Therefore, the core use case best supported by Einstein Copilot is:
A. Bring together a conversational interface for interacting with AI for all Salesforce users, such as developers and ecommerce retailers.
🔗 Reference
Salesforce Help — What is Einstein Copilot?
Salesforce Blog — Meet Einstein Copilot: Your Conversational AI Assistant for CRM

**Giải thích (Tiếng Việt):**
**Câu hỏi đang hỏi gì:** Use case nào được agent của Salesforce (Einstein Copilot, nay là Agentforce Assistant) hỗ trợ tốt nhất.

**Vì sao chọn “cung cấp giao diện hội thoại để mọi người dùng Salesforce tương tác với AI”:**
- Đây là bản chất của trợ lý AI hội thoại: người dùng (sales, service, developer, người bán hàng thương mại điện tử…) hỏi bằng ngôn ngữ tự nhiên, trợ lý tìm dữ liệu, chạy action, tạo nội dung ngay trong luồng công việc.

**Vì sao loại các phương án khác:**
- “Cho admin tạo và huấn luyện LLM riêng bằng dữ liệu CRM”: trợ lý không huấn luyện LLM; muốn dùng model riêng thì kết nối qua Model Builder (BYOLLM).
- “Cho data scientist huấn luyện model dự đoán từ dữ liệu lịch sử”: đó là việc của Model Builder/Prediction Builder (predictive AI), không phải trợ lý hội thoại.

**Ghi nhớ khi thi:** agent/assistant = **giao diện hội thoại + action**; model dự đoán = **Model Builder**.

📚 **Tài liệu Salesforce:** [Trailhead: Explore Agentforce](https://trailhead.salesforce.com/content/learn/modules/einstein-copilot-basics/explore-einstein-copilot)

Nguồn: [DumpsPedia](https://www.dumpspedia.com/agentforce-specialist-salesforce-certified-agentforce-specialist-ai-201-dumps.html) Q36, [SalesforceExams](https://www.salesforceexams.com/Agentforce-Specialist-Practice-Questions/) Q64

---

### **Question 74**
**Câu hỏi:**
The Agentforce Specialist of Northern Trail Outfitters reviewed the organization's data masking settings within the Configure Data Masking menu within Setup. Upon assessing all of the fields, a few additional fields
were deemed sensitive and have been masked within Einstein's Trust Layer.
Which steps should the Agentforce Specialist take upon modifying the masked fields?

**Các phương án:**
* **A.** Turn off the Einstein Trust Layer and turn it on again.
* **B.** Test and confirm that the responses generated from prompts that utilize the data and masked data do not adversely affect the quality of the generated response
* **C.** Turn on Einstein Feedback so that end users can report if there are any negative side effects on AI features.

**Đáp án đúng:** **B. Test and confirm that the responses generated from prompts that utilize the data and masked data do not adversely affect the quality of the generated response**

**Giải thích:**
After modifying masked fields in Einstein's Trust Layer, the next important step is to test and confirm that the responses generated by prompts utilizing the newly masked data still meet quality standards. This ensures that masking sensitive information does not negatively impact the usefulness or accuracy of the AI-generated content. Thorough testing helps identify any issues in prompt performance that could arise due to masking, and adjustments can be made if needed.

Option B is correct because testing the effects of masking on AI responses is a critical step in ensuring AI continues to function as expected.

Option A (turning off and on the Einstein Trust Layer) is unnecessary after changing the masked fields.

Option C (turning on Einstein Feedback) allows for user feedback but is not a direct step following field masking modifications.

Salesforce Einstein Trust Layer Overview: https://help.salesforce.com/s/articleView?id=sf.einstein_trust_layer.htm

**Giải thích (Tiếng Việt):**
**Câu hỏi đang hỏi gì:** Sau khi rà soát và **thêm một số field vào danh sách được mask** trong Einstein Trust Layer, cần làm bước gì tiếp theo.

**Vì sao chọn “test và xác nhận rằng câu trả lời từ các prompt dùng dữ liệu đó không bị giảm chất lượng”:**
- Khi field bị mask, LLM chỉ thấy placeholder thay vì giá trị thật. Nếu field đó quan trọng với nội dung (ví dụ tên sản phẩm), câu trả lời có thể kém đi.
- Vì vậy cần chạy lại các prompt liên quan, so sánh chất lượng, và cân bằng giữa bảo mật và hữu ích.

**Vì sao loại các phương án khác:**
- “Tắt rồi bật lại Trust Layer”: không cần; thay đổi cấu hình masking có hiệu lực mà không phải khởi động lại.
- “Bật Einstein Feedback để người dùng báo lỗi”: là kênh phản hồi bổ sung, không thay cho việc chủ động kiểm thử sau khi thay đổi.

**Ghi nhớ khi thi:** thay đổi masking/grounding → **test lại chất lượng output**.

📚 **Tài liệu Salesforce:** [Trailhead: Explore LLM Data Masking](https://trailhead.salesforce.com/content/learn/modules/llm-data-masking-in-the-einstein-trust-layer/explore-llm-data-masking) · [Help: Einstein Trust Layer](https://help.salesforce.com/s/articleView?language=en_US&id=ai.generative_ai_trust_layer.htm&type=5)

Nguồn: [DumpsPedia](https://www.dumpspedia.com/agentforce-specialist-salesforce-certified-agentforce-specialist-ai-201-dumps.html) Q37

---

### **Question 75**
**Câu hỏi:**
Universal Containers wants to allow its service agents to query the current fulfillment status of an order with natural language. There is an existing auto launched flow to query the information from Oracle ERP, which is the system of record for the order fulfillment process.
How should An Agentforce apply the power of conversational AI to this use case?

**Các phương án:**
* **A.** Create a Flex prompt template in Prompt Builder.
* **B.** Create a custom copilot action which calls a flow.
* **C.** Configure the Integration Flow Standard Action in Agent.

**Đáp án đúng:** **B. Create a custom copilot action which calls a flow.**

**Giải thích:**
To enable Universal Containers service agents to query the current fulfillment status of an order using natural language and leverage an existing auto-launched flow that queries Oracle ERP, the best solution is to create a custom copilot action that calls the flow. This action will allow Agent to interact with the flow and retrieve the required order fulfillment information seamlessly. Custom copilot actions can be tailored to call various backend systems or flows in response to user requests.

Option B is correct because it enables integration between Agent and the flow that connects to Oracle ERP.

Option A (Flex prompt template) is more suited for static responses and not for invoking flows.

Option C (Integration Flow Standard Action) is not directly related to creating a specific copilot action for this use case.

Salesforce Agent Actions: https://help.salesforce.com/s/articleView?id=einstein_copilot_actions.htm

**Giải thích (Tiếng Việt):**
**Câu hỏi đang hỏi gì:** Nhân viên service muốn hỏi **trạng thái giao hàng** bằng ngôn ngữ tự nhiên. Đã có **autolaunched flow** truy vấn Oracle ERP. Áp dụng AI hội thoại thế nào.

**Vì sao chọn “tạo custom action (copilot/agent action) gọi flow đó”:**
- Flow đã có sẵn logic lấy dữ liệu từ ERP. Chỉ cần bọc nó thành **agent action** (loại Flow), viết instruction mô tả khi nào dùng và input/output.
- Agent sẽ hiểu câu hỏi (“Đơn 1234 giao chưa?”), lấy số đơn làm input, gọi flow và trả lời bằng kết quả.

**Vì sao loại các phương án khác:**
- “Tạo Flex prompt template”: template sinh nội dung, không phải cách để agent gọi flow truy vấn ERP theo yêu cầu.
- “Cấu hình Integration Flow Standard Action”: không có standard action như vậy.

**Ghi nhớ khi thi:** đã có flow/Apex làm được việc → **bọc thành custom agent action**.

📚 **Tài liệu Salesforce:** [Help: Standard Agent Action Reference](https://help.salesforce.com/s/articleView?language=en_US&id=sf.copilot_actions_ref.htm&type=5) · [Developer Blog: Invoke Agentforce Agents with Apex and Flow](https://developer.salesforce.com/blogs/2025/04/invoke-agentforce-agents-with-apex-and-flow)

Nguồn: [DumpsPedia](https://www.dumpspedia.com/agentforce-specialist-salesforce-certified-agentforce-specialist-ai-201-dumps.html) Q38

---

### **Question 76**
**Câu hỏi:**
An Agentforce Specialist needs to create a prompt template that extracts the customer's name, phone number, and case number
from a block of text, and nothing else.
How should the Agentforce Specialist structure the prompt to ensure the large language model (LLM) doesn't include extra
conversation or text?

**Các phương án:**
* **A.** Ask the LLM to extract and only output the important information in the text.
* **B.** Use well-defined output instructions and provide desired output examples.
* **C.** Ensure in the prompt that the LLM has been told to only use name value pairs in the response.

**Đáp án đúng:** **B. Use well-defined output instructions and provide desired output examples.**

**Giải thích:**
According to the official AgentForce Prompt Template Design Guide, when extracting specific data such as customer name, phone number, and case number from unstructured text, the best practice is to use well-defined output instructions and examples. The documentation specifies: “To ensure the LLM produces consistent and precise outputs, prompts must include explicit output formatting instructions and examples that demonstrate the desired structure.”

AgentForce guidance emphasizes structured output control to prevent the LLM from adding conversational or extraneous text. It states: “Always define your output schema clearly — for example, specify JSON or key-value pairs — and provide one or more examples of what the model should return. This ensures the model responds only with structured data and not natural language.”

Option A (“Ask the LLM to extract and only output important information”) is too vague and can still produce variable or verbose responses. Option C (“Ensure the LLM has been told to only use name value pairs”) is partially correct but incomplete without clear formatting and example output. Therefore, Option B is the correct choice as it aligns with AgentForce’s documented standards for prompt accuracy and reliability.

**Giải thích (Tiếng Việt):**
**Câu hỏi đang hỏi gì:** Template phải trích **chỉ** tên khách, số điện thoại và số case từ một đoạn văn bản. Viết prompt thế nào để LLM **không thêm lời thừa**.

**Vì sao chọn “dùng instruction đầu ra rõ ràng và đưa ví dụ đầu ra mong muốn”:**
- Mô tả chính xác định dạng đầu ra (ví dụ: chỉ trả 3 dòng Name/Phone/Case Number, không thêm câu nào khác) và đưa **ví dụ** kết quả mẫu.
- Ví dụ giúp model hiểu “đúng là chỉ cần như thế này”, giảm hẳn các câu mở đầu hay giải thích thừa.

**Vì sao loại các phương án khác:**
- “Bảo LLM trích và chỉ xuất thông tin quan trọng”: “quan trọng” là mơ hồ; model có thể tự thêm thông tin khác.
- “Bảo LLM chỉ dùng cặp name-value”: có định dạng nhưng thiếu ràng buộc nội dung và ví dụ; vẫn có thể thêm cặp không cần hoặc lời dẫn.

**Ghi nhớ khi thi:** kiểm soát đầu ra → **định dạng rõ + ví dụ**.

📚 **Tài liệu Salesforce:** [Trailhead: Create and Ground Prompt Templates](https://trailhead.salesforce.com/content/learn/modules/prompt-builder-basics/create-and-ground-prompt-templates) · [Trailhead: Review, Revise, and Save Prompt Templates](https://trailhead.salesforce.com/content/learn/modules/prompt-builder-basics/review-revise-and-repeat-testing-prompt-templates)

Nguồn: [DumpsPedia](https://www.dumpspedia.com/agentforce-specialist-salesforce-certified-agentforce-specialist-ai-201-dumps.html) Q40, [VCEHome](https://www.vcehome.com/exam/agentforce-specialist.html) Q35, [CertSteps](https://www.certsteps.com/exams/Salesforce/agentforce-specialist/test/) Q53

---

### **Question 77**
**Câu hỏi:**
Universal Containers (UC) has a new AI project.
What should UC consider when adding a related list on the Account page to be used in the prompt template?

**Các phương án:**
* **A.** Prompt Builder must be used to assign the fields from the related list as a JSON format.
* **B.** After selecting a related list from the Account, use the field picker to choose merge fields in Prompt Builder.
* **C.** The fields for the related list are based on the default page layout of the Account for the current user.

**Đáp án đúng:** **C. The fields for the related list are based on the default page layout of the Account for the current user.**

**Giải thích:**
The correct answer is C. Salesforce documentation states that when a prompt template is grounded with a related list, the fields available for that related list are based on the page layout of the parent object for the current user. That means the Account page layout controls which related-list fields are exposed for prompt grounding. Option A is wrong because Prompt Builder does not require assigning related-list fields in JSON format. Option B sounds plausible because field selection is involved in Prompt Builder workflows, but it misses the key limitation being tested: related-list field availability is driven by the current user’s parent-object page layout. For exam purposes, the controlling consideration is the page layout dependency, not manual JSON formatting or generic field-picker behavior.

**Giải thích (Tiếng Việt):**
**Câu hỏi đang hỏi gì:** Khi thêm một **related list của Account** để dùng trong prompt template, cần cân nhắc gì.

**Vì sao chọn “các field của related list dựa trên page layout của Account mà user hiện tại đang dùng”:**
- Prompt Builder lấy danh sách field của related list theo cấu hình related list **trên page layout của object cha** gán cho user. Field không có trên layout thì không xuất hiện trong dữ liệu grounding.
- Vì vậy muốn thêm hay bớt field thì chỉnh related list trên page layout.

**Vì sao loại các phương án khác:**
- “Phải gán field của related list dưới dạng JSON”: không có yêu cầu này.
- “Sau khi chọn related list thì dùng field picker chọn merge field”: nghe hợp lý nhưng không phải cơ chế thực tế — related list được chèn như một khối, field lấy theo layout.

**Ghi nhớ khi thi:** related list và record snapshot đều **phụ thuộc page layout**.

📚 **Tài liệu Salesforce:** [Trailhead: Create and Ground Prompt Templates](https://trailhead.salesforce.com/content/learn/modules/prompt-builder-basics/create-and-ground-prompt-templates)

Nguồn: [DumpsPedia](https://www.dumpspedia.com/agentforce-specialist-salesforce-certified-agentforce-specialist-ai-201-dumps.html) Q43

---

### **Question 78**
**Câu hỏi:**
Universal Containers wants to use an external large language model (LLM) in Prompt Builder.
What should An Agentforce recommend?

**Các phương án:**
* **A.** Use Apex to connect to an external LLM and ground the prompt.
* **B.** Use BYO-LLM functionality in Einstein Studio.
* **C.** Use Flow and External Services to bring data from an external LLM.

**Đáp án đúng:** **B. Use BYO-LLM functionality in Einstein Studio.**

**Giải thích:**
Bring Your Own Large Language Model (BYO-LLM) functionality in Einstein Studio allows organizations to integrate and use external large language models (LLMs) within the Salesforce ecosystem. Universal Containers can leverage this feature to connect and ground prompts with external LLMs, allowing for custom AI model use cases and seamless integration with Salesforce data.

Option B is the correct choice as Einstein Studio provides a built-in feature to work with external models.

Option A suggests using Apex, but BYO-LLM functionality offers a more streamlined solution.

Option C focuses on Flow and External Services, which is more about data integration and isn't ideal for working with LLMs.

Salesforce Einstein Studio BYO-LLM Documentation: https://help.salesforce.com/s/articleView?id=sf.einstein_studio_llm.htm

**Giải thích (Tiếng Việt):**
**Câu hỏi đang hỏi gì:** UC muốn dùng **LLM bên ngoài** trong Prompt Builder. Khuyến nghị gì.

**Vì sao chọn “dùng tính năng BYO-LLM trong Einstein Studio”:**
- Bring Your Own LLM trong Einstein Studio (AI Models, Model Builder) cho phép khai báo model của OpenAI, Azure OpenAI, Amazon Bedrock, Google Vertex AI… Sau đó model xuất hiện trong danh sách model của Prompt Builder.
- Lời gọi tới model vẫn đi qua Einstein Trust Layer.

**Vì sao loại các phương án khác:**
- “Dùng Apex kết nối LLM ngoài để ground prompt”: Apex dùng để lấy *dữ liệu grounding*, không phải cách chọn model cho template; tự gọi LLM bằng Apex còn bỏ qua Trust Layer.
- “Dùng Flow và External Services lấy dữ liệu từ LLM ngoài”: tương tự, đây là tích hợp dữ liệu, không phải cấu hình model cho Prompt Builder.

**Ghi nhớ khi thi:** model ngoài trong Prompt Builder → **BYOLLM (Model Builder)**.

📚 **Tài liệu Salesforce:** [Developer Blog: Bring Your Own LLM in Einstein Studio](https://developer.salesforce.com/blogs/2024/03/bring-your-own-large-language-model-in-einstein-1-studio) · [Developer Guide: AI Models (Einstein Studio)](https://developer.salesforce.com/docs/einstein/genai/guide/get-started-einstein-studio.html)

Nguồn: [DumpsPedia](https://www.dumpspedia.com/agentforce-specialist-salesforce-certified-agentforce-specialist-ai-201-dumps.html) Q46

---

### **Question 79**
**Câu hỏi:**
Universal Containers’ service team wants to customize the standard case summary response from Agentforce. What should the Agentforce Specialist do to achieve this?

**Các phương án:**
* **A.** Create a custom Record Summary prompt template for the Case object.
* **B.** Summarize the Case with a standard Agent action.
* **C.** Customize the standard Record Summary template for the Case object.

**Đáp án đúng:** **A. Create a custom Record Summary prompt template for the Case object.**

**Giải thích:**
UC’s service team seeks to customize the standard case summary response provided by Agentforce. Let’s assess the options for tailoring this output.Option A: Create a custom Record Summary prompt template for the Case object.In Prompt Builder, the standard Record Summary prompt template generates summaries for objects like Case. To customize it, the Agentforce Specialist can create a new custom prompt template, specifying the Case object as the source, and adjust the instructions (e.g., tone, fields included) to meet UC’s needs. This new template can then be invoked by an agent or flow, providing a tailored summary. This approach offers full control and aligns with Salesforce’s customization process, making it the correct answer.Option B: Summarize the Case with a standard Agent action.Standard Agent actions (e.g.,  " Answer Questions " ) don’t specifically target case summarization—they’re broader in scope. There’s no out-of-the-box  " Summarize Case "  action that allows customization of the response format, making this insufficient and incorrect.Option C: Customize the standard Record Summary template for the Case object.Standard prompt templates in Prompt Builder (e.g., Record Summary) are read-only and cannot be directly edited. Customization requires cloning or creating a new template, not modifying the standard one, making this incorrect.Why Option A is Correct:Creating a custom Record Summary prompt template allows full customization of the case summary, leveraging Prompt Builder’s flexibility, as per Salesforce best practices.

**Giải thích (Tiếng Việt):**
**Câu hỏi đang hỏi gì:** Team service muốn **tuỳ chỉnh bản tóm tắt case chuẩn** của Agentforce. Làm thế nào.

**Vì sao chọn “tạo một Record Summary prompt template tuỳ chỉnh cho object Case”:**
- Template chuẩn do Salesforce cung cấp là **read-only**, không sửa trực tiếp được.
- Tạo template Record Summary mới cho Case, viết lại instruction (giọng điệu, field cần nêu, định dạng), rồi để agent/action dùng template này.

**Vì sao loại các phương án khác:**
- “Dùng standard agent action để tóm tắt case”: action chuẩn cho kết quả theo cách mặc định, không đáp ứng yêu cầu *tuỳ chỉnh*.
- “Sửa trực tiếp template Record Summary chuẩn cho Case”: không làm được vì template chuẩn không cho sửa.

**Ghi nhớ khi thi:** template chuẩn **không sửa được** → tạo template mới (hoặc Save As New Template rồi sửa).

📚 **Tài liệu Salesforce:** [Help: Prompt Builder](https://help.salesforce.com/s/articleView?language=en_US&id=sf.prompt_builder_about.htm&type=5) · [Trailhead: Create and Ground Prompt Templates](https://trailhead.salesforce.com/content/learn/modules/prompt-builder-basics/create-and-ground-prompt-templates)

Nguồn: [DumpsPedia](https://www.dumpspedia.com/agentforce-specialist-salesforce-certified-agentforce-specialist-ai-201-dumps.html) Q49, [SalesforceExams](https://www.salesforceexams.com/Agentforce-Specialist-Practice-Questions/) Q75, [VCEHome](https://www.vcehome.com/exam/agentforce-specialist.html) Q26

---

### **Question 80**
**Câu hỏi:**
Universal Containers has a custom Agent action calling a flow to retrieve the real-time status of an order from the order fulfillment system.
For the given flow, what should the Agentforce Specialist consider about the running user's data access?

**Các phương án:**
* **A.** The flow must have the "with sharing" permission selected in the advanced settings for the permissions, field-level security, and sharing settings to be respected.
* **B.** The custom action adheres to the permissions, field-level security, and sharing settings configured in the flow.
* **C.** The Agent will always run flows in system mode so the running user's data access will not affect the data returned.

**Đáp án đúng:** **B. The custom action adheres to the permissions, field-level security, and sharing settings configured in the flow.**

**Giải thích:**
The custom Agent action invokes a flow, so the flow's configured permissions, field-level security, and sharing settings govern how that action accesses data. The running user's effective access must be considered in light of those flow settings when order status is returned.

**Giải thích (Tiếng Việt):**
**Câu hỏi đang hỏi gì:** Custom agent action gọi một flow lấy trạng thái đơn hàng. Cần lưu ý gì về **quyền truy cập dữ liệu của user đang chạy**.

**Vì sao chọn “custom action tuân theo quyền, field-level security và sharing được cấu hình trong flow”:**
- Flow có cài đặt **run mode**: chạy theo quyền user (user context) hoặc system context (with/without sharing).
- Khi agent gọi flow, dữ liệu trả về phụ thuộc cấu hình này. Cần chọn đúng run mode để agent không thấy dữ liệu vượt quyền, nhưng cũng không bị thiếu dữ liệu cần thiết.

**Vì sao loại các phương án khác:**
- “Flow phải chọn quyền with sharing trong advanced settings”: with sharing là từ khoá của Apex; flow dùng run mode, và đề không yêu cầu bắt buộc một tuỳ chọn cụ thể.
- “Agent luôn chạy flow ở system mode”: sai — chế độ chạy do cấu hình của flow quyết định.

**Ghi nhớ khi thi:** quyền khi agent chạy flow → **theo run mode của flow**.

📚 **Tài liệu Salesforce:** [Developer Blog: Ground Your Prompt Templates with Data Using Flow or Apex](https://developer.salesforce.com/blogs/2024/04/ground-your-prompt-templates-with-data-using-flow-or-apex)

Nguồn: [DumpsPedia](https://www.dumpspedia.com/agentforce-specialist-salesforce-certified-agentforce-specialist-ai-201-dumps.html) Q50, [VCEHome](https://www.vcehome.com/exam/agentforce-specialist.html) Q29

---

### **Question 81**
**Câu hỏi:**
Sales reps at Universal Containers should not be able to create or edit prompt templates. Which permission set should an AgentForce Specialist assign to the sales reps?

**Các phương án:**
* **A.** Prompt Execute User
* **B.** Prompt Template Manager
* **C.** Prompt Template User

**Đáp án đúng:** **C. Prompt Template User**

**Giải thích:**
Prompt Builder provides two standard permission sets: Prompt Template Manager (create, edit and manage templates) and Prompt Template User (run active templates). Sales reps must only use templates, so assign Prompt Template User. There is no 'Prompt Execute User' permission set.

**Giải thích (Tiếng Việt):**
**Câu hỏi đang hỏi gì:** Sales rep **không được tạo hay sửa** prompt template. Gán permission set nào.

**Vì sao chọn Prompt Template User:**
- Prompt Template User cho phép **chạy** các template đã kích hoạt (nút trên record, email composer, flow, agent) nhưng không vào được Prompt Builder để tạo/sửa.
- Đáp ứng đúng nguyên tắc least privilege cho người dùng cuối.

**Vì sao loại các phương án khác:**
- Prompt Execute User: không phải permission set có thật.
- Prompt Template Manager: cho phép tạo và sửa template — trái yêu cầu.

**Ghi nhớ khi thi:** chỉ có 2 permission set chuẩn: **Prompt Template Manager** (build) và **Prompt Template User** (run).

📚 **Tài liệu Salesforce:** [Help: Enable Prompt Builder (permission sets)](https://help.salesforce.com/s/articleView?language=en_US&id=ai.prompt_builder_enable.htm&type=5) · [Help: How Users Work with a Prompt Template](https://help.salesforce.com/s/articleView?id=sf.prompt_builder_how_users_work_with_templates.htm&language=en_US&type=5)

✅ **Đã sửa đáp án** (tin cậy: Cao): Bản gốc ghi đáp án A "Prompt Execute User" – permission set này không tồn tại.

Nguồn: [DumpsPedia](https://www.dumpspedia.com/agentforce-specialist-salesforce-certified-agentforce-specialist-ai-201-dumps.html) Q52 (ghi sai đáp án)

---

### **Question 82**
**Câu hỏi:**
Universal Containers (UC) is using Einstein Generative AI to generate an account summary. UC aims to ensure the content is safe and inclusive, utilizing the Einstein Trust Layer's toxicity scoring to assess the
content's safety level.
What does a safety category score of 1 indicate in the Einstein Generative Toxicity Score?

**Các phương án:**
* **A.** Not safe
* **B.** Safe
* **C.** Moderately safe

**Đáp án đúng:** **B. Safe**

**Giải thích:**
In the Einstein Trust Layer, the toxicity scoring system is used to evaluate the safety level of content generated by AI, particularly to ensure that it is non-toxic, inclusive, and appropriate for business contexts. A toxicity score of 1 indicates that the content is deemed safe.

The scoring system ranges from 0 (unsafe) to 1 (safe), with intermediate values indicating varying degrees of safety. In this case, a score of 1 means that the generated content is fully safe and meets the trust and compliance guidelines set by the Einstein Trust Layer.

For further reference, check Salesforce’s official Einstein Trust Layer documentation regarding toxicity scoring for AI-generated content.

**Giải thích (Tiếng Việt):**
**Câu hỏi đang hỏi gì:** Trong hệ thống chấm điểm toxicity của Einstein Trust Layer, **điểm 1 của category Safety** có nghĩa là gì.

**Vì sao chọn Safe:**
- Trust Layer trả về một điểm **Safety** tổng thể (thang 0–1) và các điểm theo từng nhóm độc hại.
- Với **Safety**, điểm càng cao càng an toàn: **1 = an toàn**, 0 = không an toàn.

**Vì sao loại các phương án khác:**
- Not safe: là ý nghĩa của điểm thấp (gần 0).
- Moderately safe: ứng với điểm trung gian, không phải 1.

**Bẫy cần nhớ:** với các nhóm **toxicity** riêng lẻ (hate, violence, sexual, profanity…) thì ngược lại: **1 = độc hại nhất**. Đọc kỹ đề hỏi *safety score* hay *toxicity category score*.

📚 **Tài liệu Salesforce:** [Trailhead: Follow the Response Journey (Trust Layer)](https://trailhead.salesforce.com/content/learn/modules/the-einstein-trust-layer/follow-the-response-journey) · [Help: Einstein Trust Layer](https://help.salesforce.com/s/articleView?language=en_US&id=ai.generative_ai_trust_layer.htm&type=5)

Nguồn: [DumpsPedia](https://www.dumpspedia.com/agentforce-specialist-salesforce-certified-agentforce-specialist-ai-201-dumps.html) Q54

---

### **Question 83**
**Câu hỏi:**
Universal Containers tests out a new Einstein Generative AI feature for its sales team to create personalized and contextualized emails for its customers. Sometimes, users find that the draft email contains placeholders for attributes that could have been derived from the recipient’s contact record. What is the most likely explanation for why the draft email shows these placeholders?

**Các phương án:**
* **A.** The user does not have permission to access the fields.
* **B.** The user’s locale language is not supported by Prompt Builder.
* **C.** The user does not have Einstein Sales Emails permission assigned.

**Đáp án đúng:** **A. The user does not have permission to access the fields.**

**Giải thích:**
UC is using an Einstein Generative AI feature (likely Einstein Sales Emails) to draft personalized emails, but placeholders (e.g., `{!Contact.FirstName}`) appear instead of actual data from the contact record. Let's analyze the options.

- **Option A:** The user does not have permission to access the fields. Einstein Sales Emails, built on Prompt Builder, pulls data from contact records to populate email drafts. If the user lacks field-level security (FLS) or object-level permissions to access relevant fields (e.g., FirstName, Email), the system cannot retrieve the data, leaving placeholders unresolved. This is a common issue in Salesforce when permissions restrict data access, making it the most likely explanation and the correct answer.
- **Option B:** The user's locale language is not supported by Prompt Builder. Prompt Builder and Einstein Sales Emails support multiple languages, and locale mismatches typically affect formatting or translation, not data retrieval. Placeholders appearing instead of data isn't a documented symptom of language support issues, making this unlikely and incorrect.
- **Option C:** The user does not have Einstein Sales Emails permission assigned. The Einstein Sales Emails permission (part of the Einstein Generative AI license) enables the feature itself. If missing, users couldn't generate drafts at all---not just see placeholders. Since drafts are being created, this permission is likely assigned, making this incorrect.

**Why Option A is Correct:**
Permission restrictions are a frequent cause of unresolved placeholders in Salesforce AI features, as the system respects FLS and sharing rules. This is well-documented in troubleshooting guides for Einstein Generative AI.

*References:*
- Salesforce Help: Einstein Sales Emails > Troubleshooting -- Lists permissions as a cause of data issues.
- Trailhead: Set Up Einstein Generative AI -- Emphasizes field access for personalization.
- Agentforce Documentation: Prompt Builder > Data Access -- Notes dependency on user permissions.

**Giải thích (Tiếng Việt):**
**Câu hỏi đang hỏi gì:** Email do AI soạn đôi khi còn **placeholder** (ví dụ {Contact.FirstName}) cho những thông tin lẽ ra lấy được từ bản ghi Contact. Nguyên nhân có khả năng nhất.

**Vì sao chọn “user không có quyền truy cập các field đó”:**
- Grounding lấy dữ liệu **theo quyền của user đang chạy**. Nếu user không có quyền đọc field (FLS) hay bản ghi, giá trị không được đưa vào prompt.
- LLM không có dữ liệu nên để nguyên chỗ trống dạng placeholder. Hiện tượng chỉ xảy ra “đôi khi” — khớp với việc có field user có quyền, có field không.

**Vì sao loại các phương án khác:**
- “Ngôn ngữ của user không được Prompt Builder hỗ trợ”: nếu vậy cả email sẽ có vấn đề, không chỉ thiếu vài field.
- “User chưa có quyền Einstein Sales Emails”: nếu thiếu quyền thì không soạn được email nào, chứ không phải soạn được mà thiếu dữ liệu.

**Ghi nhớ khi thi:** thiếu dữ liệu trong output AI ở một số user/field → **quyền FLS/sharing**.

📚 **Tài liệu Salesforce:** [Trailhead: Create and Ground Prompt Templates](https://trailhead.salesforce.com/content/learn/modules/prompt-builder-basics/create-and-ground-prompt-templates) · [Trailhead: Follow the Prompt Journey (Trust Layer)](https://trailhead.salesforce.com/content/learn/modules/the-einstein-trust-layer/follow-the-prompt-journey)

Nguồn: [DumpsPedia](https://www.dumpspedia.com/agentforce-specialist-salesforce-certified-agentforce-specialist-ai-201-dumps.html) Q56, [P2PExams – Riley](https://www.p2pexams.com/free-questions/free-salesforce-certified-agentforce-specialist-ai-201-practice-questions-by-riley.pdf) Q2, [SalesforceExams](https://www.salesforceexams.com/Agentforce-Specialist-Practice-Questions/) Q31

---

### **Question 84**
**Câu hỏi:**
An Agentforce configured Data Masking within the Einstein Trust Layer.
How should the Agentforce Specialist begin validating that the correct fields are being masked?

**Các phương án:**
* **A.** Use a Flow-based resource in Prompt Builder to debug the fields’ merge values using Flow Debugger.
* **B.** Request the Einstein Generative AI Audit Data from the Security section of the Setup menu.
* **C.** Enable the collection and storage of Einstein Generative AI Audit Data on the Einstein Feedback setup page.

**Đáp án đúng:** **C. Enable the collection and storage of Einstein Generative AI Audit Data on the Einstein Feedback setup page.**

**Giải thích:**
The first step to validate masking is to enable the collection and storage of Einstein Generative AI Audit Data (Einstein Feedback / Einstein Audit & Feedback setup). Once enabled, the audit trail stored in Data 360 records the original prompt, the masked prompt and the response, so you can verify which fields were masked. There is no 'request audit data' function in the Security section, and Flow Debugger does not show post-masking data.

**Giải thích (Tiếng Việt):**
**Câu hỏi đang hỏi gì:** Đã cấu hình Data Masking trong Einstein Trust Layer. **Bước đầu tiên** để kiểm tra đúng field đang được mask là gì.

**Vì sao chọn “bật thu thập và lưu Einstein Generative AI Audit Data trên trang Einstein Feedback”:**
- Muốn biết field nào bị mask thì phải xem **prompt đã mask** — dữ liệu này chỉ có khi **audit data được bật**.
- Sau khi bật, mỗi lần gọi LLM sẽ lưu prompt gốc, prompt đã mask và phản hồi vào Data Cloud để kiểm tra.

**Vì sao loại các phương án khác:**
- “Dùng resource Flow trong Prompt Builder và Flow Debugger để xem merge value”: Flow Debugger chỉ cho thấy dữ liệu *trước* khi vào Trust Layer, không cho thấy kết quả masking.
- “Yêu cầu Audit Data trong mục Security của Setup”: không có chức năng “request audit data” như vậy; phải bật thu thập trước.

**Ghi nhớ khi thi:** muốn kiểm tra Trust Layer → **bật Audit & Feedback data trước**, sau đó xem trong Data Cloud.

📚 **Tài liệu Salesforce:** [Help: Einstein Trust Layer](https://help.salesforce.com/s/articleView?language=en_US&id=ai.generative_ai_trust_layer.htm&type=5) · [Trailhead: Meet the Einstein Trust Layer](https://trailhead.salesforce.com/content/learn/modules/the-einstein-trust-layer/meet-the-einstein-trust-layer)

✏️ **Đã sửa giải thích:** Đáp án C giữ nguyên; giải thích gốc bảo vệ B (tự mâu thuẫn) nên đã viết lại.

Nguồn: [DumpsPedia](https://www.dumpspedia.com/agentforce-specialist-salesforce-certified-agentforce-specialist-ai-201-dumps.html) Q58

---

### **Question 85**
**Câu hỏi:**
Universal Containers (UC) wants to make a sales proposal and directly use data from multiple unrelated objects (standard and custom) in a prompt template. How should UC accomplish this?

**Các phương án:**
* **A.** Create a prompt template passing in a special custom object that connects the records temporarily.
* **B.** Create a prompt template-triggered flow to access the data from standard and custom objects.
* **C.** Create a Flex template to add resources with standard and custom objects as inputs.
* **D.** Use a Record Snapshot to combine data from unrelated objects into a single prompt.

**Đáp án đúng:** **C. Create a Flex template to add resources with standard and custom objects as inputs.**

**Giải thích:**
A Flex template lets you define up to five custom inputs (resources), which can be standard or custom objects even if they are unrelated, and use their merge fields directly. A template-triggered flow is only needed when data must be processed or aggregated in complex ways, and a Record Snapshot covers a single record only.

**Giải thích (Tiếng Việt):**
**Câu hỏi đang hỏi gì:** UC muốn làm **sales proposal** dùng trực tiếp dữ liệu từ **nhiều object không liên quan nhau** (chuẩn và tuỳ chỉnh). Làm thế nào.

**Vì sao chọn “tạo Flex template, thêm các object chuẩn và tuỳ chỉnh làm input”:**
- Flex template cho phép tự định nghĩa **tối đa 5 input**, mỗi input là một object bất kỳ — không cần các object có quan hệ với nhau.
- Trong prompt, dùng merge field của từng input. Khi chạy, truyền vào bản ghi tương ứng của từng object.

**Vì sao loại các phương án khác:**
- “Truyền một custom object đặc biệt nối các bản ghi tạm thời”: tạo dữ liệu trung gian không cần thiết, phức tạp.
- “Tạo template-triggered flow để lấy dữ liệu”: dùng được khi cần xử lý phức tạp, nhưng đề yêu cầu *dùng trực tiếp* dữ liệu của nhiều object — đó đúng là việc của input Flex.
- “Dùng Record Snapshot gộp dữ liệu nhiều object”: Record Snapshot chỉ lấy dữ liệu của **một** bản ghi (theo page layout).

**Ghi nhớ khi thi:** nhiều object không liên quan → **Flex template (tối đa 5 input)**.

📚 **Tài liệu Salesforce:** [Trailhead: Build a Flex Prompt Template](https://trailhead.salesforce.com/content/learn/projects/quick-start-create-prompt-builder-flex-template/build-a-flex-prompt-template)

✅ **Đã sửa đáp án** (tin cậy: Cao): Bản Link5 ghi đáp án B (template-triggered flow) – sai.

Nguồn: [DumpsPedia](https://www.dumpspedia.com/agentforce-specialist-salesforce-certified-agentforce-specialist-ai-201-dumps.html) Q60, [SalesforceExams](https://www.salesforceexams.com/Agentforce-Specialist-Practice-Questions/) Q76 (ghi sai đáp án), [VCEHome](https://www.vcehome.com/exam/agentforce-specialist.html) Q1

---

### **Question 86**
**Câu hỏi:**
The support team at Coral Cloud Resorts needs to create a Flex prompt template that summarizes complex case histories for agent handoffs. The goal is to ensure summaries are concise and follow a specific three-part structure: Issue, Steps Taken, and Next Action.
What should an Agentforce Specialist recommend to ensure consistent data output?

**Các phương án:**
* **A.** Use chain-of-thought reasoning.
* **B.** Define the desired output structure with explicit headings in the instruction.
* **C.** Use a prompt template-triggered flow to format responses.

**Đáp án đúng:** **B. Define the desired output structure with explicit headings in the instruction.**

**Giải thích:**
The correct answer is B because the requirement is about controlling the structure of generated text. In Prompt Builder, the cleanest way to obtain consistent output is to state the required format directly in the prompt instructions, including the exact section headings: Issue, Steps Taken, and Next Action. This gives the large language model a clear output contract and reduces variation between summaries. Option A is wrong because chain-of-thought reasoning is not appropriate for exposing or forcing internal reasoning, and it does not guarantee a fixed business format. Option C is unnecessary because a flow can support orchestration, but the formatting requirement can be handled directly through explicit prompt instructions. Salesforce prompt engineering guidance emphasizes using clear task framing, examples, and structured instructions to improve output reliability.

**Giải thích (Tiếng Việt):**
**Câu hỏi đang hỏi gì:** Flex template tóm tắt lịch sử case để bàn giao. Bản tóm tắt phải **ngắn gọn** và theo đúng cấu trúc 3 phần: **Issue, Steps Taken, Next Action**. Làm sao để đầu ra nhất quán.

**Vì sao chọn “định nghĩa cấu trúc đầu ra với các tiêu đề rõ ràng trong instruction”:**
- Viết thẳng vào prompt: “Trả lời theo đúng 3 mục với tiêu đề: Issue:, Steps Taken:, Next Action:; mỗi mục tối đa 2 câu.”
- Model có “khuôn” rõ ràng nên mọi bản tóm tắt đều cùng cấu trúc.

**Vì sao loại các phương án khác:**
- “Dùng chain-of-thought”: giúp model suy luận từng bước cho bài toán phức tạp, không đảm bảo định dạng đầu ra cố định (và có thể làm đầu ra dài hơn).
- “Dùng template-triggered flow để định dạng”: flow dùng để lấy và chuẩn bị dữ liệu đầu vào; định dạng đầu ra làm được ngay bằng instruction.

**Ghi nhớ khi thi:** cần định dạng đầu ra cố định → **nói rõ cấu trúc/tiêu đề trong instruction**.

📚 **Tài liệu Salesforce:** [Trailhead: Build a Flex Prompt Template](https://trailhead.salesforce.com/content/learn/projects/quick-start-create-prompt-builder-flex-template/build-a-flex-prompt-template) · [Trailhead: Review, Revise, and Save Prompt Templates](https://trailhead.salesforce.com/content/learn/modules/prompt-builder-basics/review-revise-and-repeat-testing-prompt-templates)

Nguồn: [DumpsPedia](https://www.dumpspedia.com/agentforce-specialist-salesforce-certified-agentforce-specialist-ai-201-dumps.html) Q62

---

### **Question 87**
**Câu hỏi:**
Universal Containers wants to leverage the Record Snapshots grounding feature in a prompt template. What preparations are required?

**Các phương án:**
* **A.** Configure page layout of the master record type.
* **B.** Create a field set for all the fields to be grounded.
* **C.** Enable and configure dynamic form for the object.

**Đáp án đúng:** **A. Configure page layout of the master record type.**

**Giải thích:**
Record Snapshots include the fields (and related lists) that are on the object's page layout for the user running the prompt. Preparing to use snapshots therefore means configuring the page layout appropriately; field sets and Dynamic Forms do not determine what the snapshot contains.

**Giải thích (Tiếng Việt):**
**Câu hỏi đang hỏi gì:** Muốn dùng **Record Snapshot** để ground prompt template. Cần chuẩn bị gì.

**Vì sao chọn “cấu hình page layout của record type chính”:**
- Record Snapshot đưa vào prompt **các field và related list có trên page layout** của bản ghi đối với user đang chạy.
- Vì vậy muốn snapshot chứa đúng dữ liệu thì phải chỉnh page layout: thêm field cần thiết, bỏ field không cần (vừa giảm token, vừa tránh dữ liệu nhiễu).

**Vì sao loại các phương án khác:**
- “Tạo field set cho các field cần ground”: field set không quyết định nội dung snapshot.
- “Bật và cấu hình Dynamic Forms cho object”: Dynamic Forms cần cho **Field Generation**, không phải yêu cầu của Record Snapshot.

**Ghi nhớ khi thi:** Record Snapshot → **page layout**; Field Generation → **Dynamic Forms**.

📚 **Tài liệu Salesforce:** [Trailhead: Create and Ground Prompt Templates](https://trailhead.salesforce.com/content/learn/modules/prompt-builder-basics/create-and-ground-prompt-templates)

✅ **Đã sửa đáp án** (tin cậy: Cao): Bản Link5 ghi đáp án B (field set) – sai.

Nguồn: [DumpsPedia](https://www.dumpspedia.com/agentforce-specialist-salesforce-certified-agentforce-specialist-ai-201-dumps.html) Q67, [SalesforceExams](https://www.salesforceexams.com/Agentforce-Specialist-Practice-Questions/) Q77 (ghi sai đáp án)

---

### **Question 88**
**Câu hỏi:**
Universal Containers (UC) is discussing its AI strategy in an agile Scrum meeting.
Which business requirement would lead An Agentforce to recommend connecting to an external foundational model via Einstein Studio (Model Builder)?

**Các phương án:**
* **A.** UC wants to fine-tune model temperature.
* **B.** UC wants a model fine-tuned using company data.
* **C.** UC wants to change the frequency penalty of the model.

**Đáp án đúng:** **B. UC wants a model fine-tuned using company data.**

**Giải thích:**
Einstein Studio (Model Builder) allows organizations to connect and utilize external foundational models while fine-tuning them with company-specific data. This capability is particularly suited to businesses like Universal Containers (UC) that require customization of foundational models to better align with their unique data and use cases.Option A: Adjusting model temperature is a parameter-level setting for controlling randomness in AI-generated responses but does not necessitate connecting to an external foundational model.Option B: This is the correct answer because Einstein Studio supports fine-tuning external models with proprietary company data, enabling a tailored and more accurate AI solution for UC.Option C: Changing frequency penalties is another parameter-level adjustment and does not require external foundational models or Einstein Studio.

**Giải thích (Tiếng Việt):**
**Câu hỏi đang hỏi gì:** Yêu cầu nghiệp vụ nào khiến bạn khuyên **kết nối tới model nền tảng bên ngoài qua Einstein Studio (Model Builder)**.

**Vì sao chọn “UC muốn một model được fine-tune bằng dữ liệu của công ty”:**
- Model chuẩn do Salesforce cung cấp không fine-tune được trong Salesforce. Nếu cần model đã huấn luyện thêm bằng dữ liệu riêng, bạn fine-tune ở nhà cung cấp (OpenAI, Bedrock, Vertex AI…) rồi kết nối vào Salesforce qua **Model Builder (BYOLLM)**.

**Vì sao loại các phương án khác:**
- “Muốn chỉnh temperature”: chỉnh được ngay khi cấu hình model trong Model Builder/Model Playground với model sẵn có, không cần model ngoài.
- “Muốn đổi frequency penalty”: tương tự, chỉ là hyperparameter.

**Ghi nhớ khi thi:** tham số (temperature, penalty) → chỉnh trên model có sẵn; **model riêng/fine-tuned** → BYOLLM. (Exam guide hiện tại ghi việc fine-tune LLM nằm ngoài phạm vi thi.)

📚 **Tài liệu Salesforce:** [Developer Blog: Bring Your Own LLM in Einstein Studio](https://developer.salesforce.com/blogs/2024/03/bring-your-own-large-language-model-in-einstein-1-studio) · [Developer Blog: Tour of Model Builder and the Models API](https://developer.salesforce.com/blogs/2024/10/take-a-tour-of-model-builder-and-the-models-api)

Nguồn: [DumpsPedia](https://www.dumpspedia.com/agentforce-specialist-salesforce-certified-agentforce-specialist-ai-201-dumps.html) Q68

---

### **Question 89**
**Câu hỏi:**
Universal Containers wants support agents to use Agentforce to ask questions about its product tutorials and product guides.
What should the Agentforce Specialist do to meet this requirement?

**Các phương án:**
* **A.** Create a prompt template for product tutorials and guides.
* **B.** Add an Answer Questions custom field in the product object for tutorial instructions.
* **C.** Publish product tutorials and guides as Knowledge articles.

**Đáp án đúng:** **C. Publish product tutorials and guides as Knowledge articles.**

**Giải thích:**
Context of the QuestionUniversal Containers (UC) wants its support agents to use Agentforce to ask questions about product tutorials and product guides. Agentforce typically references knowledge sources to provide accurate and contextual responses.

Why Knowledge Articles?

Centralized Repository: Publishing product tutorials and guides as Knowledge articles in Salesforce ensures that the information is readily available and searchable by Agentforce.

AI Integration: Salesforce’s AI solutions, including Agentforce, can often be configured to pull content directly from Salesforce Knowledge articles, giving users on-demand answers without manual data duplication.

Maintenance & Updates: Storing content in Salesforce Knowledge simplifies content updates, versioning, and user permissions.

Why Not the Other Options?

Option A (Create a Prompt Template): Creating a prompt template alone does not solve how the underlying content (tutorials, guides) is stored or accessed by Agentforce. Prompt templates shape the queries/responses but do not provide the knowledge base.

Option B (Add an Answer Questions Custom Field): A single field on the product object is insufficient for the depth of information found in tutorials and guides. It also lacks the robust search and user-friendly interface that Knowledge articles provide.

ConclusionTo ensure Agentforce can effectively retrieve and deliver accurate information about products, publishing product tutorials and guides as Knowledge articles is the recommended approach.

**Giải thích (Tiếng Việt):**
**Câu hỏi đang hỏi gì:** Muốn nhân viên hỗ trợ dùng Agentforce để **hỏi về hướng dẫn và tài liệu sản phẩm**. Cần làm gì.

**Vì sao chọn “xuất bản hướng dẫn và tài liệu sản phẩm thành bài Knowledge”:**
- Agent trả lời câu hỏi bằng action **Answer Questions with Knowledge**, dựa trên bài Knowledge đã được index (qua Data Library).
- Đưa nội dung vào Knowledge giúp nó được quản lý version, phân quyền, publish, và agent tìm kiếm được.

**Vì sao loại các phương án khác:**
- “Tạo prompt template cho hướng dẫn và tài liệu”: template không phải nơi lưu nội dung; không có nguồn dữ liệu thì agent không trả lời được.
- “Thêm custom field Answer Questions trên object Product”: một field không chứa được tài liệu dài, không có tìm kiếm ngữ nghĩa.

**Ghi nhớ khi thi:** agent cần trả lời từ tài liệu → đưa tài liệu vào **Knowledge** (hoặc **Data Library dạng File**).

📚 **Tài liệu Salesforce:** [Help: Set Up & Troubleshoot Data Libraries and Answer Questions with Knowledge](https://help.salesforce.com/s/articleView?id=004333412&language=en_US&type=1) · [Trailhead: Upgrade AI with Real-World Data (Data Libraries)](https://trailhead.salesforce.com/content/learn/modules/agentforce-data-library-basics/upgrade-ai-with-real-world-data)

Nguồn: [DumpsPedia](https://www.dumpspedia.com/agentforce-specialist-salesforce-certified-agentforce-specialist-ai-201-dumps.html) Q73, [SalesforceExams](https://www.salesforceexams.com/Agentforce-Specialist-Practice-Questions/) Q87, [VCEHome](https://www.vcehome.com/exam/agentforce-specialist.html) Q18

---

### **Question 90**
**Câu hỏi:**
Universal Containers is rolling out a new generative AI initiative.
Which Prompt Builder limitations should the Agentforce Specialist be aware of?

**Các phương án:**
* **A.** Rich text area fields are only supported in Flex template types.
* **B.** Creations or updates to the prompt templates are not recorded in the Setup Audit Trail.
* **C.** Custom objects are supported only for Flex template types.

**Đáp án đúng:** **B. Creations or updates to the prompt templates are not recorded in the Setup Audit Trail.**

**Giải thích:**
A documented Prompt Builder consideration is that creating or updating prompt templates is not recorded in the Setup Audit Trail, so change governance must rely on template versions, sandbox testing and deployment controls. Rich text fields are not limited to Flex templates, and custom objects can be used with any template type (Field Generation, Record Summary, etc.).

**Giải thích (Tiếng Việt):**
**Câu hỏi đang hỏi gì:** Khi triển khai sáng kiến generative AI, cần biết **giới hạn nào của Prompt Builder**.

**Vì sao chọn “việc tạo hoặc cập nhật prompt template không được ghi vào Setup Audit Trail”:**
- Setup Audit Trail ghi lại thay đổi cấu hình trong Setup, nhưng **không ghi** việc tạo/sửa prompt template.
- Hệ quả: muốn quản lý thay đổi thì dựa vào **version** của template, quy trình sandbox → production và công cụ deploy (source control, change set).

**Vì sao loại các phương án khác:**
- “Field rich text chỉ hỗ trợ trong Flex template”: không đúng — rich text area dùng được ở các loại template khác (Field Generation hỗ trợ cả text area rich).
- “Custom object chỉ hỗ trợ trong Flex template”: sai — Field Generation, Record Summary… đều dùng được custom object.

**Ghi nhớ khi thi:** theo dõi thay đổi prompt template → **dựa vào version**, không phải Setup Audit Trail.

📚 **Tài liệu Salesforce:** [Trailhead: Review, Revise, and Save Prompt Templates](https://trailhead.salesforce.com/content/learn/modules/prompt-builder-basics/review-revise-and-repeat-testing-prompt-templates) · [Help: Prompt Builder](https://help.salesforce.com/s/articleView?language=en_US&id=sf.prompt_builder_about.htm&type=5)

✅ **Đã sửa đáp án** (tin cậy: Cao): Bản Link5 ghi đáp án C – sai; custom object dùng được với mọi loại template (Field Generation, Record Summary…).

Nguồn: [DumpsPedia](https://www.dumpspedia.com/agentforce-specialist-salesforce-certified-agentforce-specialist-ai-201-dumps.html) Q74, [P2PExams – Ramirez](https://www.p2pexams.com/free-questions/salesforce-certified-agentforce-specialist-ai-201-mock-exam-by-ramirez.pdf) Q3, [SalesforceExams](https://www.salesforceexams.com/Agentforce-Specialist-Practice-Questions/) Q90 (ghi sai đáp án)

---

### **Question 91**
**Câu hỏi:**
An Agentforce needs to create a Sales Email with a custom prompt template. They need to ground on the following data.
Opportunity Products Events near the customer Tone and voice examples
How should the Agentforce Specialist obtain related items?

**Các phương án:**
* **A.** Call prompt initiated flow to fetch and ground the required data.
* **B.** Create a flex template that takes the records in question as inputs.
* **C.** Utilize a standard email template and manually insert the required data fields.

**Đáp án đúng:** **A. Call prompt initiated flow to fetch and ground the required data.**

**Giải thích:**
To ground a sales email on Opportunity Products, Events near the customer, and Tone and voice examples, the Agentforce Specialist should use a prompt-initiated flow. This flow can dynamically fetch the necessary data from related records in Salesforce and ground the generative AI output with contextually accurate information.

Option B (flex template) does not provide the ability to fetch dynamic data from Salesforce records automatically.

Option C (manual insertion) would not allow for the dynamic and automated grounding of data required for custom prompts.

Refer to Salesforce documentation on flows and grounding for more details on integrating data into custom prompt templates.

**Giải thích (Tiếng Việt):**
**Câu hỏi đang hỏi gì:** Tạo **Sales Email** bằng prompt template tuỳ chỉnh, cần ground trên: Opportunity Products, sự kiện gần chỗ khách hàng, và ví dụ về giọng điệu. Lấy các dữ liệu liên quan này bằng cách nào.

**Vì sao chọn “gọi prompt-initiated flow (template-triggered flow) để lấy và đưa dữ liệu vào prompt”:**
- Các dữ liệu này nằm ở nhiều object khác nhau và cần lọc (sự kiện *gần khách*, sản phẩm của opportunity), merge field đơn giản không làm được.
- Template-triggered flow chạy khi template được resolve: Get Records, lọc, lặp, rồi dùng **Add Prompt Instructions** để đưa kết quả vào prompt.

**Vì sao loại các phương án khác:**
- “Tạo Flex template nhận các bản ghi làm input”: Sales Email là loại template riêng với ngữ cảnh người gửi/nhận; hơn nữa các dữ liệu cần lọc theo điều kiện, phải xử lý bằng flow.
- “Dùng email template chuẩn, tự chèn field”: không dùng LLM, không cá nhân hoá động.

**Ghi nhớ khi thi:** cần dữ liệu liên quan phức tạp (nhiều object, lọc, tổng hợp) → **template-triggered flow**.

📚 **Tài liệu Salesforce:** [Trailhead: Add a Flow to Your Prompt Template](https://trailhead.salesforce.com/content/learn/projects/quick-start-create-prompt-builder-flex-template/add-a-flow-to-your-prompt-template) · [Developer Blog: Ground Your Prompt Templates with Data Using Flow or Apex](https://developer.salesforce.com/blogs/2024/04/ground-your-prompt-templates-with-data-using-flow-or-apex)

Nguồn: [DumpsPedia](https://www.dumpspedia.com/agentforce-specialist-salesforce-certified-agentforce-specialist-ai-201-dumps.html) Q84

---

### **Question 92**
**Câu hỏi:**
Universal Containers wants to incorporate CRM data as well-formatted JSON in a prompt to a large language model (LLM).
What is an important consideration for this requirement?

**Các phương án:**
* **A.** " CRM data to JSON " checkbox must be selected when creating a prompt template.
* **B.** Apex code can be used to return a JSON formatted merge field.
* **C.** JSON format should be enabled in Prompt Builder Settings.

**Đáp án đúng:** **B. Apex code can be used to return a JSON formatted merge field.**

**Giải thích:**
Context of the Question

Universal Containers (UC) wants to send well-formatted JSON data in a prompt to a large language model (LLM).

The question is about an important technical or design consideration for including CRM data as JSON in that prompt.

Why Apex Code for JSON Formatting?

Apex to Generate JSON: Salesforce does not have a simple “checkbox” or single setting to “convert CRM data to JSON.” Typically, to structure data as JSON in a template, you either:

Use an Apex class that queries or processes the data, then returns a JSON string.

Use a Flow or formula approach (though complex data structures often require Apex).

No Built-In “Enable JSON Format in Prompt Builder”: Prompt Builder doesn’t have a toggle that automatically transforms data into JSON.

ConclusionThe practical solution to pass CRM data in JSON format to an LLM is to use Apex code (or a specialized Flow approach) to produce a JSON string, which the prompt can then merge and pass along. Hence, Option B is correct.

**Giải thích (Tiếng Việt):**
**Câu hỏi đang hỏi gì:** UC muốn đưa dữ liệu CRM vào prompt dưới dạng **JSON được định dạng tốt**. Cần cân nhắc gì.

**Vì sao chọn “dùng Apex để trả về merge field có định dạng JSON”:**
- Prompt Builder có resource **Apex**: một `@InvocableMethod` (gắn CapabilityType của template) truy vấn dữ liệu, dựng JSON bằng `JSON.serialize`, rồi trả chuỗi đó làm merge field.
- Nhờ vậy bạn kiểm soát hoàn toàn cấu trúc JSON đưa vào prompt.

**Vì sao loại các phương án khác:**
- “Phải chọn checkbox CRM data to JSON khi tạo template”: không có checkbox như vậy.
- “Bật JSON format trong Prompt Builder Settings”: không có setting như vậy.

**Ghi nhớ khi thi:** cần định dạng/xử lý dữ liệu tuỳ ý cho prompt → **Apex** (hoặc flow).

📚 **Tài liệu Salesforce:** [Developer Blog: Ground Your Prompt Templates with Data Using Flow or Apex](https://developer.salesforce.com/blogs/2024/04/ground-your-prompt-templates-with-data-using-flow-or-apex) · [Developer Guide: Get Started with Prompt Builder](https://developer.salesforce.com/docs/ai/agentforce/guide/get-started-prompt-builder.html)

Nguồn: [DumpsPedia](https://www.dumpspedia.com/agentforce-specialist-salesforce-certified-agentforce-specialist-ai-201-dumps.html) Q93, [VCEHome](https://www.vcehome.com/exam/agentforce-specialist.html) Q63

---

### **Question 93**
**Câu hỏi:**
A company’s support agent is inconsistently executing a mandatory fraud check action before processing refunds. In some conversations the fraud check fires, but in others the agent skips directly to issuing the refund. Upon review, an Agentforce Specialist recommends placing the instruction guideline with run @actions.fraud_check followed by run @actions.process_refund.
What is the effect of this configuration change?

**Các phương án:**
* **A.** The fraud-check action will be more strongly suggested to the large language model (LLM), but it may still be skipped if the LLM determines it is not relevant to the conversation.
* **B.** The fraud-check action will execute after the large language model (LLM) check if it missed it in the process step execution, but the agent will lose its ability to use an empathetic tone.
* **C.** The fraud-check action will be forced to execute before the refund action in every conversation, because procedural instructions provide deterministic control over the execution order.

**Đáp án đúng:** **C. The fraud-check action will be forced to execute before the refund action in every conversation, because procedural instructions provide deterministic control over the execution order.**

**Giải thích:**
In Agentforce Agent Script, procedural instructions (denoted by run @actions... and ordered sequentially) enforce deterministic execution order. This ensures that critical business logic—such as fraud checks—always runs before subsequent actions like issuing refunds.
Option A is incorrect:
Adding run does not merely "suggest" execution; it enforces it.
Option B is incorrect:
Procedural instructions do not affect conversational tone; they strictly control action execution order.
Option C is correct:
Procedural instructions guarantee that the fraud check will always execute before the refund action, eliminating inconsistency.
Reference:
Salesforce Documentation: Agentforce Procedural Instructions
Trailhead Module: Agentforce Script Basics
Salesforce Developer Guide: Action Execution Order in Agentforce

**Giải thích (Tiếng Việt):**
**Câu hỏi đang hỏi gì:** Agent lúc chạy kiểm tra gian lận, lúc bỏ qua rồi hoàn tiền luôn. Đề xuất đặt instruction dạng `run @actions.fraud_check` rồi `run @actions.process_refund`. Thay đổi này có tác dụng gì.

**Vì sao chọn “fraud check bị bắt buộc chạy trước action hoàn tiền trong mọi hội thoại, vì instruction thủ tục điều khiển thứ tự một cách deterministic”:**
- Trong Agent Script, `run` là lệnh **thực thi chắc chắn**: khi luồng chạy tới dòng đó, action được gọi ngay, không phụ thuộc LLM có muốn hay không.
- Đặt `run fraud_check` trước `run process_refund` → thứ tự luôn đúng, không còn chuyện bỏ qua kiểm tra.

**Vì sao loại các phương án khác:**
- “Chỉ được gợi ý mạnh hơn cho LLM, vẫn có thể bị bỏ qua”: đó là cách hoạt động của instruction bằng ngôn ngữ tự nhiên, không phải `run`.
- “Chạy sau khi LLM kiểm tra, agent mất khả năng dùng giọng điệu thấu cảm”: không có cơ chế như vậy; `run` không ảnh hưởng tới giọng điệu.

**Ghi nhớ khi thi:** Agent Script: khai báo action = *cho phép dùng*; **`run` = bắt buộc chạy**.

📚 **Tài liệu Salesforce:** [Agent Script Reference: Actions](https://developer.salesforce.com/docs/ai/agentforce/guide/ascript-ref-actions.html) · [Agentforce: Levels of Determinism](https://www.salesforce.com/uk/agentforce/levels-of-determinism/)

Nguồn: [DumpsPedia](https://www.dumpspedia.com/agentforce-specialist-salesforce-certified-agentforce-specialist-ai-201-dumps.html) Q96, [SalesforceExams](https://www.salesforceexams.com/Agentforce-Specialist-Practice-Questions/) Q21

---

### **Question 94**
**Câu hỏi:**
An administrator wants to check the response of the Flex prompt
template they've built, but the preview button is greyed out.
What is the reason for this?

**Các phương án:**
* **A.** The records related to the prompt have not been selected.
* **B.** The prompt has not been saved and activated,
* **C.** A merge field has not been inserted in the prompt.

**Đáp án đúng:** **A. The records related to the prompt have not been selected.**

**Giải thích:**
When the preview button is greyed out in a Flex prompt template, it is often because the records related to the prompt have not been selected. Flex prompt templates pull data dynamically from Salesforce records, and if there are no records specified for the prompt, it can't be previewed since there is no content to generate based on the template.

Option B, not saving or activating the prompt, would not necessarily cause the preview button to be greyed out, but it could prevent proper functionality.

Option C, missing a merge field, would cause issues with the output but would not directly grey out the preview button.

Ensuring that the related records are correctly linked is crucial for testing and previewing how the prompt will function in real use cases.

Salesforce Agentforce Specialist References:

Refer to the documentation on troubleshooting Flex templates here: https://help.salesforce.com/s/articleView?id=sf.flex_prompt_builder_troubleshoot.htm

**Giải thích (Tiếng Việt):**
**Câu hỏi đang hỏi gì:** Muốn xem thử kết quả của Flex template nhưng **nút Preview bị mờ**. Vì sao.

**Vì sao chọn “chưa chọn bản ghi cho các input của prompt”:**
- Flex template có các input (resource) do bạn định nghĩa. Để preview, Prompt Builder cần **một bản ghi mẫu cho mỗi input** để điền dữ liệu.
- Chưa chọn bản ghi thì không có dữ liệu để resolve prompt → nút Preview bị vô hiệu.

**Vì sao loại các phương án khác:**
- “Chưa lưu và kích hoạt”: preview được ngay khi đang soạn thảo, không cần kích hoạt.
- “Chưa chèn merge field”: prompt không có merge field vẫn preview được.

**Ghi nhớ khi thi:** preview Flex → **chọn bản ghi cho từng input** trước.

📚 **Tài liệu Salesforce:** [Trailhead: Build a Flex Prompt Template](https://trailhead.salesforce.com/content/learn/projects/quick-start-create-prompt-builder-flex-template/build-a-flex-prompt-template)

Nguồn: [DumpsPedia](https://www.dumpspedia.com/agentforce-specialist-salesforce-certified-agentforce-specialist-ai-201-dumps.html) Q99, [VCEHome](https://www.vcehome.com/exam/agentforce-specialist.html) Q51

---

### **Question 95**
**Câu hỏi:**
A sales manager needs to contact leads at scale with hyper-relevant solutions and customized communications in the most efficient manner possible. Which Salesforce solution best suits this need?

**Các phương án:**
* **A.** Einstein Sales Assistant
* **B.** Prompt Builder
* **C.** Einstein Lead follow-up

**Đáp án đúng:** **B. Prompt Builder**

**Giải thích:**
Prompt Builder lets you build templates (for example Sales Email) grounded in CRM data to generate personalized content for each lead at scale. 'Einstein Lead follow-up' is not a Salesforce product, and Einstein Sales Assistant is not the right fit for this requirement.

**Giải thích (Tiếng Việt):**
**Câu hỏi đang hỏi gì:** Quản lý sales cần **liên hệ lead ở quy mô lớn** với giải pháp và thông điệp **được cá nhân hoá cao**, hiệu quả nhất. Giải pháp nào phù hợp.

**Vì sao chọn Prompt Builder:**
- Prompt Builder cho phép xây template (ví dụ Sales Email) được ground bằng dữ liệu của lead (ngành, nhu cầu, tương tác…). Mỗi lần chạy, LLM viết nội dung riêng cho từng lead.
- Template dùng lại được và gọi được từ flow, nên mở rộng ra rất nhiều lead.

**Vì sao loại các phương án khác:**
- Einstein Sales Assistant: không phải giải pháp phù hợp cho việc tạo thông điệp cá nhân hoá hàng loạt.
- Einstein Lead follow-up: không phải sản phẩm Salesforce có thật.

**Ghi nhớ khi thi:** nội dung cá nhân hoá, tái sử dụng, ở quy mô lớn → **prompt template**. (Nếu đề có phương án Agentforce SDR Agent thì cân nhắc thêm.)

📚 **Tài liệu Salesforce:** [Help: Prompt Builder](https://help.salesforce.com/s/articleView?language=en_US&id=sf.prompt_builder_about.htm&type=5)

✅ **Đã sửa đáp án** (tin cậy: Trung bình): Bản Link6 ghi đáp án C "Einstein Lead follow-up" – không phải sản phẩm Salesforce.

Nguồn: [DumpsPedia](https://www.dumpspedia.com/agentforce-specialist-salesforce-certified-agentforce-specialist-ai-201-dumps.html) Q104, [VCEHome](https://www.vcehome.com/exam/agentforce-specialist.html) Q25 (ghi sai đáp án)

---

### **Question 96**
**Câu hỏi:**
Universal Containers is considering leveraging the Einstein Trust Layer in conjunction with Einstein Generative AI Audit Data.
Which audit data is available using the Einstein Trust Layer?

**Các phương án:**
* **A.** Response accuracy and offensiveness score
* **B.** Hallucination score and bias score
* **C.** Masked data and toxicity score

**Đáp án đúng:** **C. Masked data and toxicity score**

**Giải thích:**
Universal Containers is considering the use of the Einstein Trust Layer along with Einstein Generative AI Audit Data. The Einstein Trust Layer provides a secure and compliant way to use AI by offering features like data masking and toxicity assessment.The audit data available through the Einstein Trust Layer includes information about masked data—which ensures sensitive information is not exposed—and the toxicity score, which evaluates the generated content for inappropriate or harmful language.

**Giải thích (Tiếng Việt):**
**Câu hỏi đang hỏi gì:** Dữ liệu audit nào có được thông qua Einstein Trust Layer.

**Vì sao chọn “dữ liệu đã mask và điểm toxicity”:**
- Audit data của Trust Layer gồm: prompt gốc, **prompt đã mask** (dữ liệu nào bị che), phản hồi của LLM, phản hồi sau khi bỏ mask, và **điểm toxicity/safety**. Kèm theo là feedback của người dùng.

**Vì sao loại các phương án khác:**
- “Độ chính xác của câu trả lời và điểm xúc phạm”: Trust Layer không chấm độ chính xác.
- “Điểm hallucination và điểm thiên kiến”: không có trong audit data của Trust Layer.

**Ghi nhớ khi thi:** Trust Layer audit = **prompt, masking, toxicity, response, feedback**.

📚 **Tài liệu Salesforce:** [Help: Einstein Trust Layer](https://help.salesforce.com/s/articleView?language=en_US&id=ai.generative_ai_trust_layer.htm&type=5) · [Trailhead: Follow the Response Journey (Trust Layer)](https://trailhead.salesforce.com/content/learn/modules/the-einstein-trust-layer/follow-the-response-journey)

Nguồn: [DumpsPedia](https://www.dumpspedia.com/agentforce-specialist-salesforce-certified-agentforce-specialist-ai-201-dumps.html) Q106

---

### **Question 97**
**Câu hỏi:**
What is an appropriate use case for leveraging Agentforce Sales Agent in a sales context?

**Các phương án:**
* **A.** Enable a sales team to use natural language to invoke defined sales tasks grounded in relevant data and be able to ensure company policies are applied. conversationally and in the flow of work.
* **B.** Enable a sales team by providing them with an interactive step-by-step guide based on business rules to ensure accurate data entry into Salesforce and help close deals faster.
* **C.** Instantly review and read incoming messages or emails that are then logged to the correct opportunity, contact, and account records to provide a full view of customer interactions and communications.

**Đáp án đúng:** **A. Enable a sales team to use natural language to invoke defined sales tasks grounded in relevant data and be able to ensure company policies are applied. conversationally and in the flow of work.**

**Giải thích:**
Agentforce Sales Agent is designed to let sales teams perform tasks via natural language commands, leveraging Salesforce data while adhering to policies. For example, agents can ask the AI to  " update the opportunity stage to Closed Won "  or  " generate a quote, "  with the system enforcing validations and data security. This use case aligns with Salesforce’s vision of conversational AI streamlining workflows without compromising compliance.Step-by-step guides (B) are typically handled by tools like Dynamic Forms or Guided Selling, not Agentforce.Logging messages/emails (C) is managed by Email-to-Case or Service Cloud, not a sales-specific AI agent.

**Giải thích (Tiếng Việt):**
**Câu hỏi đang hỏi gì:** Use case phù hợp cho **Agentforce Sales Agent** trong bán hàng.

**Vì sao chọn “team sales dùng ngôn ngữ tự nhiên để gọi các tác vụ bán hàng đã định nghĩa, được ground bằng dữ liệu liên quan và tuân thủ chính sách công ty, ngay trong luồng công việc”:**
- Đây đúng bản chất của agent: người dùng nói (“cập nhật stage opportunity này”, “tóm tắt account”, “soạn email follow-up”), agent chọn action phù hợp, dùng dữ liệu CRM, và tôn trọng quyền, validation, guardrail.

**Vì sao loại các phương án khác:**
- “Hướng dẫn từng bước dựa trên quy tắc để nhập liệu chính xác”: đó là việc của Dynamic Forms, Path, Guided Selling/Screen Flow.
- “Đọc email đến và tự ghi log vào opportunity, contact, account”: đó là việc của Einstein Activity Capture.

**Ghi nhớ khi thi:** agent = **ngôn ngữ tự nhiên → action có sẵn + grounding + guardrail**.

📚 **Tài liệu Salesforce:** [Trailhead: Discover Agentforce Sales Agents](https://trailhead.salesforce.com/content/learn/modules/agentforce-sales-agents-quick-look/discover-agentforce-sales-agents) · [Trailhead: Agentforce Actions for Sellers](https://trailhead.salesforce.com/content/learn/modules/einstein-copilot-sales-actions-for-sellers-quick-look/maximize-sales-performance-with-einstein-copilot-actions)

Nguồn: [DumpsPedia](https://www.dumpspedia.com/agentforce-specialist-salesforce-certified-agentforce-specialist-ai-201-dumps.html) Q108

---

### **Question 98**
**Câu hỏi:**
An Agentforce Specialist is creating a prompt template to assist support reps in drafting responses to customer complaints.
To ensure the responses are empathetic and helpful, what is a key element to include in the prompt template?

**Các phương án:**
* **A.** A direct instruction to the large language model (LLM) to role-play as a character
* **B.** A list of keywords related to customer complaints
* **C.** The entire history of the customer's previous interactions with the company

**Đáp án đúng:** **A. A direct instruction to the large language model (LLM) to role-play as a character**

**Giải thích:**
The Prompt Builder Best Practices Guide emphasizes including a role instruction in prompts to set tone and communication style. The document explains: “Role-playing instructions (e.g., ‘You are an empathetic customer support agent’) are a best practice for ensuring the LLM adopts the desired persona, tone, and style in responses.”

Option A directly reflects this principle by instructing the LLM to role-play as a character, resulting in empathetic, customer-centric responses.

Option B (listing keywords) provides no tone or intent guidance.

Option C (including full interaction history) risks token overload and redundancy, which can degrade prompt performance.

Thus, Option A aligns with Salesforce’s prompt design best practices for tone and empathy.

**Giải thích (Tiếng Việt):**
**Câu hỏi đang hỏi gì:** Prompt template giúp nhân viên hỗ trợ soạn phản hồi cho khiếu nại. Để câu trả lời **thấu cảm và hữu ích**, yếu tố then chốt nào cần có.

**Vì sao chọn “instruction trực tiếp yêu cầu LLM nhập vai một nhân vật”:**
- Giao vai (“Bạn là chuyên viên chăm sóc khách hàng giàu thấu cảm, kiên nhẫn…”) định hướng giọng điệu, cách xưng hô và thái độ của toàn bộ câu trả lời.
- Đây là kỹ thuật role prompting, là best practice trong Prompt Builder.

**Vì sao loại các phương án khác:**
- “Danh sách từ khoá về khiếu nại”: không cho model biết phải trả lời với thái độ thế nào.
- “Toàn bộ lịch sử tương tác của khách”: quá nhiều dữ liệu, tốn token, dễ làm loãng và vượt giới hạn; chỉ nên đưa phần liên quan.

**Ghi nhớ khi thi:** giọng điệu, thái độ → **role/persona** trong prompt.

📚 **Tài liệu Salesforce:** [Trailhead: Create and Ground Prompt Templates](https://trailhead.salesforce.com/content/learn/modules/prompt-builder-basics/create-and-ground-prompt-templates) · [Trailhead: Review, Revise, and Save Prompt Templates](https://trailhead.salesforce.com/content/learn/modules/prompt-builder-basics/review-revise-and-repeat-testing-prompt-templates)

Nguồn: [DumpsPedia](https://www.dumpspedia.com/agentforce-specialist-salesforce-certified-agentforce-specialist-ai-201-dumps.html) Q109, [CertSteps](https://www.certsteps.com/exams/Salesforce/agentforce-specialist/test/) Q18

---

### **Question 99**
**Câu hỏi:**
Universal Containers wants to implement a customer verification process where sensitive account information can only be accessed after the customer passes identity verification. The agent must enforce this security rule deterministically without allowing the large language model (LLM) to bypass the verification requirement.
What should an Agentforce Specialist recommend as the best solution?

**Các phương án:**
* **A.** Use context variables to store verification status in the messaging session and configure the agent to check these variables through natural language prompts during each sensitive action.
* **B.** Include detailed verification instructions in the agent's topic instructions explaining when customers should be verified and rely on the LLM to follow these guidelines consistently across all interactions.
* **C.** Create a custom variable IsCustomerVerified set by a verification action, then apply a conditional filter using the expression IsCustomerVerified equals true to all sensitive data actions, ensuring deterministic access control that the LLM can't alter.

**Đáp án đúng:** **C. Create a custom variable IsCustomerVerified set by a verification action, then apply a conditional filter using the expression IsCustomerVerified equals true to all sensitive data actions, ensuring deterministic access control that the LLM can't alter.**

**Giải thích:**
The AgentForce Security and Deterministic Logic Guide specifies that sensitive actions must be gated through conditional filters linked to verification variables, not through natural language. It states: “For any process requiring secure, deterministic access, create a custom variable (e.g., IsCustomerVerified) that stores the verification status as a Boolean. Apply a filter expression to all protected actions (e.g., IsCustomerVerified = true). This ensures the LLM cannot bypass or alter access logic.”

This configuration ensures security and determinism because the execution of sensitive actions is programmatically enforced, not dependent on the LLM’s understanding.

Option A is incorrect because natural language-based checks are non-deterministic.

Option B relies solely on topic instructions, which can be ignored or misinterpreted by the LLM.

Therefore, Option C is the only solution that provides deterministic, system-enforced access control.

**Giải thích (Tiếng Việt):**
**Câu hỏi đang hỏi gì:** Thông tin tài khoản nhạy cảm chỉ được truy cập **sau khi khách xác minh danh tính**, và phải được thực thi **deterministic**, LLM không thể bỏ qua.

**Vì sao chọn “tạo custom variable IsCustomerVerified do action xác minh gán, rồi áp filter IsCustomerVerified = true cho mọi action dữ liệu nhạy cảm”:**
- **Biến:** action xác minh trả kết quả, gán vào custom variable.
- **Filter:** các action nhạy cảm chỉ *khả dụng* khi biến = true. Khi chưa xác minh, LLM thậm chí không thấy action đó để gọi.
- Đây là cơ chế do hệ thống cưỡng chế, không phụ thuộc LLM tuân thủ.

**Vì sao loại các phương án khác:**
- “Dùng context variable trong messaging session và để agent kiểm tra bằng prompt ngôn ngữ tự nhiên”: vẫn dựa vào LLM tự kiểm tra → không deterministic; context variable lại không được action gán giá trị.
- “Viết instruction xác minh chi tiết trong topic và trông vào LLM”: instruction chỉ là hướng dẫn, LLM có thể bỏ qua.

**Ghi nhớ khi thi:** bảo mật, deterministic → **custom variable + filter**, không dựa vào instruction.

📚 **Tài liệu Salesforce:** [Developer Blog: Control Agent Access and Decision-Making with Variables and Filters](https://developer.salesforce.com/blogs/2025/04/control-agent-access-and-decision-making-with-variables-and-filters) · [Agent Script Reference: Variables](https://developer.salesforce.com/docs/ai/agentforce/guide/ascript-ref-variables.html)

Nguồn: [DumpsPedia](https://www.dumpspedia.com/agentforce-specialist-salesforce-certified-agentforce-specialist-ai-201-dumps.html) Q112, [CertSteps](https://www.certsteps.com/exams/Salesforce/agentforce-specialist/test/) Q29

---

### **Question 100**
**Câu hỏi:**
Universal Containers (UC) needs to create a prompt template that provides a detailed product description based on the latest product data. The description will be used in marketing materials to ensure consistency and accuracy.
Which prompt template type should UC use?

**Các phương án:**
* **A.** Sales Email
* **B.** Record Summary
* **C.** Field Generation

**Đáp án đúng:** **B. Record Summary**

**Giải thích:**
The Record Summary prompt template type is designed to generate structured, data-grounded descriptions and summaries based on Salesforce record fields. When the goal is to produce a detailed product description from the latest product data for use in marketing materials, Record Summary templates provide the best fit by pulling field values and generating consistent, accurate narrative outputs. Option A (Sales Email) is for drafting outbound communication, not product descriptions. Option C (Field Generation) populates individual Salesforce fields with AI-generated content rather than producing full narrative descriptions for external use.

**Giải thích (Tiếng Việt):**
**Câu hỏi đang hỏi gì:** Cần prompt template tạo **mô tả sản phẩm chi tiết** từ dữ liệu sản phẩm mới nhất, dùng cho tài liệu marketing. Dùng loại template nào.

**Vì sao chọn Record Summary (theo bộ đề):**
- Record Summary tạo phần mô tả/tóm tắt có cấu trúc dựa trên các field của một bản ghi (ở đây là bản ghi Product), đảm bảo nhất quán và chính xác theo dữ liệu hiện tại.

**Vì sao loại các phương án khác:**
- Sales Email: dùng để soạn email gửi khách, không phải mô tả sản phẩm.
- Field Generation: điền nội dung vào **một field** trên bản ghi; theo bộ đề, nhu cầu ở đây là tạo mô tả để dùng bên ngoài (tài liệu marketing), không phải lưu vào field.

**Lưu ý:** nếu đề nói rõ “lưu mô tả vào field Description của Product” thì đáp án sẽ là Field Generation. Đọc kỹ đầu ra được dùng ở đâu.

📚 **Tài liệu Salesforce:** [Help: Prompt Builder](https://help.salesforce.com/s/articleView?language=en_US&id=sf.prompt_builder_about.htm&type=5)

❓ **Lưu ý:** Một số nguồn chọn Field Generation; chưa có văn bản chính thức để khẳng định.

Nguồn: [P2PExams – Riley](https://www.p2pexams.com/free-questions/free-salesforce-certified-agentforce-specialist-ai-201-practice-questions-by-riley.pdf) Q6, [CertSteps](https://www.certsteps.com/exams/Salesforce/agentforce-specialist/test/) Q74

---

### **Question 101**
**Câu hỏi:**
Universal Containers (UC) is using standard Service AI Grounding. UC created a custom rich text field to be used with Service AI Grounding.
What should UC consider when using standard Service AI Grounding?

**Các phương án:**
* **A.** Service AI Grounding only works with Case and Knowledge objects.
* **B.** Service AI Grounding only supports String and Text Area type fields.
* **C.** Service AI Grounding visibility works in system mode.

**Đáp án đúng:** **B. Service AI Grounding only supports String and Text Area type fields.**

**Giải thích:**
Service AI Grounding retrieves data from Salesforce objects to ground AI-generated responses.
Key considerations:
- **Field Types:** Standard Service AI Grounding supports String and Text Area fields. Custom rich text fields (e.g., RichTextArea) are not supported, making Option B correct.
- **Objects:** While Service AI Grounding primarily uses Case and Knowledge objects (Option A), the limitation here is the field type, not the object.
- **Visibility:** Service AI Grounding respects user permissions and sharing settings unless overridden (Option C is incorrect).

*Reference:*
- Salesforce Help: Service AI Grounding Requirements — Explicitly states support for 'Text Area and String fields' only.

**Giải thích (Tiếng Việt):**
**Câu hỏi đang hỏi gì:** UC dùng **Service AI Grounding** chuẩn và đã tạo một **custom rich text field** để dùng với nó. Cần cân nhắc gì.

**Vì sao chọn “Service AI Grounding chỉ hỗ trợ field kiểu String và Text Area”:**
- Service AI Grounding cho phép chọn object và field làm nguồn cho Service Replies/Work Summaries, nhưng chỉ chấp nhận field **văn bản thuần** (Text, Text Area).
- Field rich text area (có định dạng HTML) không chọn được → UC cần dùng field kiểu text area thường.

**Vì sao loại các phương án khác:**
- “Chỉ dùng được với object Case và Knowledge”: giới hạn được hỏi ở đây là kiểu field, và grounding không chỉ giới hạn ở hai object này.
- “Visibility của Service AI Grounding chạy ở system mode”: grounding tôn trọng quyền của user, không chạy system mode.

**Ghi nhớ khi thi:** Service AI Grounding → **chỉ String/Text Area**, không rich text.

📚 **Tài liệu Salesforce:** [Help: Best Practices for Grounding in Knowledge](https://help.salesforce.com/s/articleView?language=en_US&id=service.sp_knowledge_practices.htm&type=5) · [Trailhead: Configure Einstein Service Replies](https://trailhead.salesforce.com/content/learn/projects/customer-service-replies-and-work-summaries/configure-einstein-service-replies)

Nguồn: [P2PExams – Peck](https://www.p2pexams.com/free/real-salesforce-certified-agentforce-specialist-exam-prep-material-by-peck.pdf) Q6

---

### **Question 102**
**Câu hỏi:**
What considerations should an Agentforce Specialist be aware of when using Record Snapshots grounding in a prompt template?

**Các phương án:**
* **A.** Activities such as tasks and events are excluded.
* **B.** Empty data, such as fields without values or sections without limits, is filtered out.
* **C.** Email addresses associated with the object are excluded.

**Đáp án đúng:** **B. Empty data, such as fields without values or sections without limits, is filtered out.**

**Giải thích:**
Let’s clarify what Record Snapshots grounding is:
When designing prompt templates in Einstein Copilot (Agentforce), you can ground the prompt in the current state of a record (a snapshot).
The snapshot includes:
1. The field names and values of the record.
2. Optionally, related lists configured for grounding.
The goal is to provide the LLM with accurate and relevant context about the record.
However, for efficiency and clarity:
✅ Empty or null data is filtered out.
If a field has no value (null/blank), it’s excluded from the Record Snapshot grounding.
This avoids:
1. Wasting tokens on empty or irrelevant data.
2. Confusing the LLM with fields that provide no context.
Thus, the correct answer is:
B. Empty data, such as fields without values or sections without limits, is filtered out.
Why the other options are incorrect:
Option A (Activities such as tasks and events are excluded) is incorrect:
Activities can be included in Record Snapshots if configured as related lists.
There’s no default rule excluding tasks or events.
Whether they’re included depends on how you configure grounding in the prompt template.
Option C (Email addresses associated with the object are excluded) is incorrect:
Email addresses are not automatically excluded from Record Snapshots.
However, sensitive data like emails can be masked by the Einstein Trust Layer if configured.
But there’s no general rule excluding email fields from the snapshot itself.
Therefore, the main consideration is:
✅ Fields or sections without data are filtered out to streamline the snapshot and avoid sending irrelevant or empty info to the LLM.
🔗 Reference
Salesforce Help — Grounding Prompt Templates with Record Snapshots
Salesforce Blog — Tips for Effective Prompt Grounding

**Giải thích (Tiếng Việt):**
**Câu hỏi đang hỏi gì:** Cần lưu ý gì khi dùng **Record Snapshot** để ground prompt template.

**Vì sao chọn “dữ liệu trống — field không có giá trị hay section không có field — bị lọc bỏ”:**
- Snapshot lấy các field trên page layout, nhưng **bỏ qua field rỗng và section rỗng** để prompt gọn, tiết kiệm token, tránh làm LLM rối.
- Hệ quả: nếu field quan trọng đang trống thì LLM sẽ không biết đến nó.

**Vì sao loại các phương án khác:**
- “Activity (task, event) bị loại”: không có quy tắc loại activity mặc định như vậy.
- “Địa chỉ email của object bị loại”: email không bị loại khỏi snapshot (Trust Layer có thể che nếu cấu hình masking, nhưng đó là chuyện khác).

**Ghi nhớ khi thi:** Record Snapshot = **field trên page layout, bỏ giá trị rỗng**.

📚 **Tài liệu Salesforce:** [Trailhead: Create and Ground Prompt Templates](https://trailhead.salesforce.com/content/learn/modules/prompt-builder-basics/create-and-ground-prompt-templates)

Nguồn: [SalesforceExams](https://www.salesforceexams.com/Agentforce-Specialist-Practice-Questions/) Q6

---

### **Question 103**
**Câu hỏi:**
Universal Containers (UC) has a mature Salesforce org with a lot of data in cases and Knowledge articles. UC is concerned that there are many legacy fields, with data that might not be applicable for Einstein AI to draft accurate email responses.
Which solution should UC use to ensure Einstein AI can draft responses from a defined data source?

**Các phương án:**
* **A.** Service AI Grounding
* **B.** Work Summaries
* **C.** Service Replies

**Đáp án đúng:** **A. Service AI Grounding**

**Giải thích:**
To ensure Einstein AI drafts accurate email responses from trusted data sources (and ignores legacy fields), Universal Containers (UC) should:
Use Service AI Grounding
What it does: Restricts AI responses to specific, curated data sources, such as:
Approved Knowledge articles (filtered by relevance/date).
Selected case fields (e.g., excluding legacy fields).
Benefit: Prevents the AI from using outdated or irrelevant data in drafts.
Why Not the Other Options?
B. "Work Summaries":
Generates post-interaction summaries, not email drafts.
C. "Service Replies":
This is the output feature (drafting replies), but Service AI Grounding controls which data it uses.
Implementation Steps:
In Setup, enable Service AI Grounding.
Configure grounding to include only:
Current Knowledge articles (filter by validity dates).
Relevant case fields (e.g., Case.Description, but not legacy fields like Case.Legacy_Code__c).
Reference:
Salesforce Help - Service AI Grounding

**Giải thích (Tiếng Việt):**
**Câu hỏi đang hỏi gì:** Org lâu năm có nhiều dữ liệu case và Knowledge, nhưng **nhiều field cũ** không phù hợp để AI soạn email trả lời. Cần giải pháp để AI soạn trả lời từ **nguồn dữ liệu được xác định**.

**Vì sao chọn Service AI Grounding:**
- Service AI Grounding cho phép **chọn cụ thể object và field** mà các tính năng như Service Replies được dùng làm nguồn. Chỉ chọn field có giá trị, loại các field cũ.
- Nhờ vậy AI dựa trên dữ liệu đúng, tránh dữ liệu lỗi thời.

**Vì sao loại các phương án khác:**
- Work Summaries: tóm tắt cuộc hội thoại, không phải công cụ chọn nguồn dữ liệu.
- Service Replies: là tính năng *soạn câu trả lời*; nó cần Service AI Grounding để biết dùng dữ liệu nào. Câu hỏi hỏi về việc *xác định nguồn*.

**Ghi nhớ khi thi:** chọn field/object làm nguồn cho Service AI → **Service AI Grounding**.

📚 **Tài liệu Salesforce:** [Trailhead: Configure Einstein Service Replies](https://trailhead.salesforce.com/content/learn/projects/customer-service-replies-and-work-summaries/configure-einstein-service-replies) · [Help: Best Practices for Grounding in Knowledge](https://help.salesforce.com/s/articleView?language=en_US&id=service.sp_knowledge_practices.htm&type=5)

Nguồn: [SalesforceExams](https://www.salesforceexams.com/Agentforce-Specialist-Practice-Questions/) Q15, [VCEHome](https://www.vcehome.com/exam/agentforce-specialist.html) Q56

---

### **Question 104**
**Câu hỏi:**
A support team handles a high volume of chat interactions and needs a solution to provide quick, relevant responses to customer inquiries.
Responses must be grounded in the organization's knowledge base to maintain consistency and accuracy. Which feature in Einstein for Service should the support team use?

**Các phương án:**
* **A.** Einstein Service Replies
* **B.** Einstein Reply Recommendations
* **C.** Einstein Knowledge Recommendations

**Đáp án đúng:** **A. Einstein Service Replies**

**Giải thích:**
Einstein Reply Recommendations is predictive AI trained on historical chat transcripts; it is not grounded in a knowledge base. Einstein Service Replies uses generative AI grounded in Knowledge (and case data or an Agentforce Data Library), which meets the requirement that responses be grounded in the organization's knowledge base. Knowledge Recommendations suggests articles rather than drafting replies.

**Giải thích (Tiếng Việt):**
**Câu hỏi đang hỏi gì:** Team hỗ trợ xử lý rất nhiều chat, cần gợi ý trả lời **nhanh, liên quan** và **ground trên knowledge base**. Dùng tính năng nào của Einstein for Service.

**Vì sao chọn Einstein Service Replies:**
- Service Replies dùng **generative AI** để soạn câu trả lời trong chat/messaging (và email), được ground bằng **bài Knowledge** và field của case (hoặc Data Library).
- Câu trả lời bám theo nội dung tri thức đã duyệt nên nhất quán và chính xác.

**Vì sao loại các phương án khác:**
- Einstein Reply Recommendations: AI dự đoán, **học từ lịch sử chat transcript** để gợi ý câu trả lời có sẵn; không ground trên knowledge base.
- Einstein Knowledge Recommendations (Article Recommendations): gợi ý *bài viết* liên quan cho nhân viên đọc, không soạn câu trả lời.

**Ghi nhớ khi thi:** trả lời ground trên Knowledge → **Service Replies**; học từ transcript cũ → **Reply Recommendations**; gợi ý bài viết → **Article Recommendations**.

📚 **Tài liệu Salesforce:** [Trailhead: Configure Einstein Service Replies](https://trailhead.salesforce.com/content/learn/projects/customer-service-replies-and-work-summaries/configure-einstein-service-replies) · [Trailhead: Get to Know Einstein Reply Recommendations](https://trailhead.salesforce.com/content/learn/modules/einstein-reply-recommendations-for-service/get-to-know-einstein-reply-recommendations)

✅ **Đã sửa đáp án** (tin cậy: Trung bình–cao): Bản Link5 ghi đáp án B (Reply Recommendations) – sai.

Nguồn: [SalesforceExams](https://www.salesforceexams.com/Agentforce-Specialist-Practice-Questions/) Q16 (ghi sai đáp án)

---

### **Question 105**
**Câu hỏi:**
Universal Containers (UC) is building a Flex prompt template. UC needs to use data returned by the flow in the prompt template.
Which flow element should UC use?

**Các phương án:**
* **A.** Add Flex Instructions
* **B.** Add Prompt Instructions
* **C.** Add Flow Instructions

**Đáp án đúng:** **B. Add Prompt Instructions**

**Giải thích:**
In a template-triggered prompt flow, the Add Prompt Instructions element assigns content to the $Output.Prompt output; when the Flex template resolves, that content is inserted where the Flow resource is referenced. 'Add Flex Instructions' and 'Add Flow Instructions' are not real flow elements.

**Giải thích (Tiếng Việt):**
**Câu hỏi đang hỏi gì:** Đang xây Flex template; cần dùng **dữ liệu do flow trả về** trong prompt. Dùng element nào của flow.

**Vì sao chọn Add Prompt Instructions:**
- Trong **template-triggered prompt flow**, element **Add Prompt Instructions** ghi nội dung (văn bản + biến) vào output `$Output.Prompt` của flow.
- Khi template chạy, nội dung này được chèn vào đúng chỗ đặt resource Flow trong prompt. Thường dùng trong vòng lặp để thêm từng bản ghi.

**Vì sao loại các phương án khác:**
- Add Flex Instructions: không phải element có thật.
- Add Flow Instructions: không phải element có thật.

**Ghi nhớ khi thi:** flow → prompt: **Add Prompt Instructions** (hoạt động như một Assignment vào output prompt).

📚 **Tài liệu Salesforce:** [Trailhead: Add a Flow to Your Prompt Template](https://trailhead.salesforce.com/content/learn/projects/quick-start-create-prompt-builder-flex-template/add-a-flow-to-your-prompt-template)

✅ **Đã sửa đáp án** (tin cậy: Cao): Bản Link5 ghi đáp án C "Add Flow Instructions" – element này không tồn tại.

Nguồn: [SalesforceExams](https://www.salesforceexams.com/Agentforce-Specialist-Practice-Questions/) Q20 (ghi sai đáp án)

---

### **Question 106**
**Câu hỏi:**
Universal Containers wants to incorporate the current order fulfillment status into a prompt for a large language model (LLM). The order status is stored in the external enterprise resource planning (ERP) system.
Which data grounding technique should the Agentforce Specialist recommend?

**Các phương án:**
* **A.** External Object Record Merge Fields
* **B.** External Services Merge Fields
* **C.** Apex Merge Fields

**Đáp án đúng:** **C. Apex Merge Fields**

**Giải thích:**
Prompt Builder grounds data through record merge fields, related lists, Flow, Apex or Data Cloud retrievers. Data that lives in an external ERP must be fetched with a callout: write an Apex @InvocableMethod (with the template's CapabilityType) that calls the ERP through a Named Credential and returns the result as an Apex merge field. There is no 'External Services merge field' type.

**Giải thích (Tiếng Việt):**
**Câu hỏi đang hỏi gì:** Muốn đưa **trạng thái giao hàng hiện tại** (nằm ở hệ thống ERP bên ngoài) vào prompt. Kỹ thuật grounding nào phù hợp.

**Vì sao chọn Apex Merge Fields:**
- Prompt Builder có resource **Apex**: viết `@InvocableMethod` (CapabilityType của template) để callout tới ERP (qua Named Credential), nhận trạng thái đơn hàng, rồi trả về làm merge field trong prompt.
- Dữ liệu được lấy trực tiếp lúc template chạy nên luôn mới nhất.

**Vì sao loại các phương án khác:**
- External Object Record Merge Fields: không phải lựa chọn chuẩn để ground dữ liệu ERP theo thời gian thực trong bối cảnh này.
- External Services Merge Fields: không tồn tại loại merge field này; External Services dùng trong flow chứ không chèn trực tiếp làm merge field.

**Ghi nhớ khi thi:** resource grounding của Prompt Builder: **record merge field, related list, Flow, Apex, retriever**. Dữ liệu ngoài cần callout → **Apex** (hoặc Flow).

📚 **Tài liệu Salesforce:** [Developer Blog: Ground Your Prompt Templates with Data Using Flow or Apex](https://developer.salesforce.com/blogs/2024/04/ground-your-prompt-templates-with-data-using-flow-or-apex) · [Developer Guide: Get Started with Prompt Builder](https://developer.salesforce.com/docs/ai/agentforce/guide/get-started-prompt-builder.html)

✅ **Đã sửa đáp án** (tin cậy: Trung bình–cao): Bản Link5 ghi đáp án B ("External Services Merge Fields") – loại merge field này không tồn tại.

Nguồn: [SalesforceExams](https://www.salesforceexams.com/Agentforce-Specialist-Practice-Questions/) Q23 (ghi sai đáp án)

---

### **Question 107**
**Câu hỏi:**
Universal Containers’ data science team is hosting a generative large language model (LLM) on Amazon
Web Services (AWS).
What should the team use to access externally-hosted models in the Salesforce Platform?

**Các phương án:**
* **A.** Model Builder
* **B.** App Builder
* **C.** Copilot Builder

**Đáp án đúng:** **A. Model Builder**

**Giải thích:**
To access externally-hosted models, such as a large language model (LLM) hosted on AWS, the Model Builder in Salesforce is the appropriate tool. Model Builder allows teams to integrate and deploy external AI models into the Salesforce platform, making it possible to leverage models hosted outside of Salesforce infrastructure while still benefiting from the platform's native AI capabilities.
Option B, App Builder, is primarily used to build and configure applications in Salesforce, not to integrate AI models.
Option C, Copilot Builder, focuses on building assistant-like tools rather than integrating external AI models.
Model Builder enables seamless integration with external systems and models, allowing Salesforce users to use external LLMs for generating AI-driven insights and automation.

**Giải thích (Tiếng Việt):**
**Câu hỏi đang hỏi gì:** Team data science host một LLM trên **AWS**. Dùng gì để truy cập model được host bên ngoài trên Salesforce Platform.

**Vì sao chọn Model Builder:**
- Model Builder (Einstein Studio / AI Models) có tính năng **BYOLLM**: kết nối model ở Amazon Bedrock, Azure OpenAI, OpenAI, Vertex AI (và Open Connector cho model khác). Sau đó model dùng được trong Prompt Builder và agent.

**Vì sao loại các phương án khác:**
- App Builder (Lightning App Builder): dùng để dựng trang/app giao diện, không kết nối model AI.
- Copilot Builder (nay là Agentforce Builder): dùng để cấu hình agent; không phải nơi đăng ký model ngoài.

**Ghi nhớ khi thi:** model ngoài → **Model Builder**.

📚 **Tài liệu Salesforce:** [Developer Blog: Bring Your Own LLM in Einstein Studio](https://developer.salesforce.com/blogs/2024/03/bring-your-own-large-language-model-in-einstein-1-studio) · [Developer Guide: AI Models (Einstein Studio)](https://developer.salesforce.com/docs/einstein/genai/guide/get-started-einstein-studio.html)

Nguồn: [SalesforceExams](https://www.salesforceexams.com/Agentforce-Specialist-Practice-Questions/) Q26

---

### **Question 108**
**Câu hỏi:**
Universal Containers wants to implement a solution in Salesforce with a custom UX that allows users to enter a sales order number. Subsequently, the system will invoke a custom prompt template to create and display a summary of the sales order header and sales order details. Which solution should an Agentforce Specialist implement to meet this requirement?

**Các phương án:**
* **A.** Create an autolaunched flow and invoke the prompt template using the standard "Prompt Template" flow action.
* **B.** Create a template-triggered prompt flow and invoke the prompt template using the standard "Prompt Template" flow action.
* **C.** Create a screen flow to collect the sales order number and invoke the prompt template using the standard "Prompt Template" flow action.

**Đáp án đúng:** **C. Create a screen flow to collect the sales order number and invoke the prompt template using the standard "Prompt Template" flow action.**

**Giải thích:**
Universal Containers (UC) requires a solution with a custom UXfor users to input a sales order number, followed by invoking a custom prompt template to generate and display a summary. Let’s evaluate each option based on this requirement and Salesforce Agentforce capabilities.
Option A:
Create an auto launched flow and invoke the prompt template using the standard "Prompt Template" flow action. An auto launched flow is a background process that runs without user interaction, triggered by events like record updates or platform events. While it can invoke a prompt template using the "Prompt Template" flow action (available in Flow Builder to integrate Agentforce prompts), it lacks a user interface. Since UC explicitly needs a custom UX for users to enter a sales order number, an auto launched flow cannot meet this requirement, as it doesn’t provide a way for users to input data directly.
Option B:
Create a template-triggered prompt flow and invoke the prompt template using the standard "Prompt Template" flow action. There’s no such thing as a "template-triggered prompt flow" in Salesforce terminology. This appears to be a misnomer or typo in the original question. Prompt templates in Agentforce are reusable configurations that define how an AI processes input data, but they are not a type of flow. Flows (like auto launched or screen flows) can invoke prompt templates, but "template-triggered" is not a recognized flow type in Salesforce documentation. This option is invalid due to its inaccurate framing.
Option C:
Create a screen flow to collect the sales order number and invoke the prompt template using the standard "Prompt Template" flow action. A screen flow provides a customizable user interface within Salesforce, allowing users to input data (e.g., a sales order number) via input fields. The "Prompt Template" flow action, available in Flow Builder, enables integration with Agentforce by passing user input (the sales order number) to a custom prompt template. The prompt template can then query related data (e.g., sales order header and details) and generate a summary, which can be displayed back to the user on a subsequent screen. This solution meets UC’s need for a custom UX and seamless integration with Agentforce prompts, making it the best fit.
Why Option C is Correct:
Screen flows are ideal for scenarios requiring user interaction and custom interfaces, as outlined in Salesforce Flow documentation. The "Prompt Template" flow action enables Agentforce’s AI capabilities within the flow, allowing UC to collect the sales order number, process it via a prompt template, and display the result—all within a single, user-friendly solution. This aligns with Agentforce best practices for integrating AI-driven summaries into user workflows.
Reference:
Salesforce Help - Flows with Prompt Templates

**Giải thích (Tiếng Việt):**
**Câu hỏi đang hỏi gì:** Cần **giao diện tuỳ chỉnh** để người dùng nhập số đơn hàng, sau đó gọi prompt template tóm tắt thông tin đơn hàng và **hiển thị** kết quả.

**Vì sao chọn “screen flow nhận số đơn hàng và gọi template bằng action Prompt Template chuẩn”:**
- **Screen flow** có màn hình nhập liệu (ô nhập số đơn hàng) và màn hình hiển thị kết quả — chính là “custom UX”.
- Ở giữa, action Prompt Template gọi template, truyền dữ liệu đơn hàng vào và nhận bản tóm tắt để hiển thị.

**Vì sao loại các phương án khác:**
- Autolaunched flow: chạy nền, không có giao diện cho người dùng nhập liệu.
- Template-triggered prompt flow: được template gọi để *lấy dữ liệu grounding*, không có giao diện cho người dùng.

**Ghi nhớ khi thi:** cần người dùng nhập/xem → **screen flow**; chạy nền → autolaunched; cấp dữ liệu cho template → template-triggered.

📚 **Tài liệu Salesforce:** [Developer Blog: Invoke Prompt Templates from Flow, Apex, or the REST API](https://developer.salesforce.com/blogs/2024/04/invoke-prompt-templates-from-flow-apex-or-the-rest-api)

Nguồn: [SalesforceExams](https://www.salesforceexams.com/Agentforce-Specialist-Practice-Questions/) Q34

---

### **Question 109**
**Câu hỏi:**
Universal Container (UC) has effectively utilized prompt templates to update summary fields on Lightning record pages. An admin now wishes to incorporate similar functionality into UC's automation process using Flow.
How can the admin get a response from this prompt template from within a flow to use as part of UC's automation?

**Các phương án:**
* **A.** Invocable Apex
* **B.** Flow Action
* **C.** Einstein for Flow

**Đáp án đúng:** **B. Flow Action**

**Giải thích:**
An active prompt template is available in Flow Builder as an action (the Prompt Template core action). Use an Action element to call the template, pass inputs and use the response in later steps of the automation. Einstein for Flow is the feature that builds flows from natural language; it is not how a prompt template is invoked.

**Giải thích (Tiếng Việt):**
**Câu hỏi đang hỏi gì:** UC đã dùng prompt template để cập nhật field tóm tắt trên trang bản ghi; nay muốn dùng tính năng tương tự **trong Flow**. Lấy kết quả của template trong flow bằng cách nào.

**Vì sao chọn Flow Action:**
- Prompt template đã kích hoạt xuất hiện như một **action** trong Flow Builder. Thêm Action element, chọn template, truyền input và nhận `promptResponse` để dùng tiếp (ví dụ cập nhật field).

**Vì sao loại các phương án khác:**
- Invocable Apex: không cần viết code khi đã có action sẵn.
- Einstein for Flow: là tính năng *tạo flow bằng ngôn ngữ tự nhiên*, không phải cách gọi template.

**Ghi nhớ khi thi:** prompt template trong flow → **Prompt Template action**.

📚 **Tài liệu Salesforce:** [Developer Blog: Invoke Prompt Templates from Flow, Apex, or the REST API](https://developer.salesforce.com/blogs/2024/04/invoke-prompt-templates-from-flow-apex-or-the-rest-api)

✅ **Đã sửa đáp án** (tin cậy: Cao): Bản Link5 ghi đáp án C "Einstein for Flow" – sai; Link1/Link8 cùng câu chọn đúng Flow Action.

Nguồn: [SalesforceExams](https://www.salesforceexams.com/Agentforce-Specialist-Practice-Questions/) Q36 (ghi sai đáp án)

---

### **Question 110**
**Câu hỏi:**
Before activating a custom copilot action, An Agentforce would like is to understand multiple real-world user utterances to ensure the action being selected appropriately.
Which tool should the Agentforce Specialist recommend?

**Các phương án:**
* **A.** Model Playground
* **B.** Einstein Copilot
* **C.** Copilot Builder

**Đáp án đúng:** **C. Copilot Builder**

**Giải thích:**
To test and validate multiple real-world user utterances before activating a custom Copilot action, the Copilot Builder is the right tool because:
Copilot Builder allows you to:
Simulate user inputs (utterances) to see how Einstein Copilot interprets them.
Test if the correct custom action is triggered based on different phrasings.
Refine the action’s intent mapping to improve accuracy before deployment.
Why Not the Other Options?
A. Model Playground:
Used for generic LLM testing (e.g., prompt tuning for Einstein Studio), not for validating Copilot action behavior.
B. Einstein Copilot:
This is the runtime environment where Copilot executes, not a tool for pre-deployment testing of utterances.
Steps to Validate Utterances in Copilot Builder:
1. Open Copilot Builder (Setup → Einstein Copilot → Copilot Builder).
2. Select the custom action you’re testing.
3. Enter sample user utterances (e.g., "Update my case status" vs. "Mark this case as resolved").
4. Verify if the correct action/flow is suggested.
5. Adjust training phrases or intent settings if needed.
This ensures the action activates only for relevant user requests in production.

**Giải thích (Tiếng Việt):**
**Câu hỏi đang hỏi gì:** Trước khi kích hoạt custom copilot action, muốn thử **nhiều câu nói thực tế** để chắc rằng action được chọn đúng. Dùng công cụ nào.

**Vì sao chọn Copilot Builder (phiên bản cũ của câu hỏi):**
- Copilot Builder (nay là **Agentforce Builder**) có khung chat thử để nhập các câu nói mẫu và xem copilot chọn action nào, kèm kế hoạch thực thi (plan), từ đó chỉnh instruction của action.

**Vì sao loại các phương án khác:**
- Model Playground: thử nghiệm model và tham số (temperature…), không kiểm tra việc chọn action.
- Einstein Copilot: là trợ lý chạy thực tế cho người dùng, không phải công cụ kiểm thử trước khi kích hoạt.

**Lưu ý:** với phiên bản mới của câu hỏi (có Testing Center trong phương án), đáp án là **Testing Center** vì cho phép test hàng loạt câu nói.

📚 **Tài liệu Salesforce:** [Trailhead: Set Up Testing Criteria (Agentforce Testing)](https://trailhead.salesforce.com/content/learn/modules/agentforce-agent-testing/set-up-testing-criteria)

Nguồn: [SalesforceExams](https://www.salesforceexams.com/Agentforce-Specialist-Practice-Questions/) Q37, [VCEHome](https://www.vcehome.com/exam/agentforce-specialist.html) Q43

---

### **Question 111**
**Câu hỏi:**
A Salesforce Agentforce Specialist is reviewing the feedback from a customer about the ineffectiveness of the prompt template.
What should the Agentforce Specialist do to ensure the prompt template's effectiveness?

**Các phương án:**
* **A.** Monitor and refine the template based on user feedback.
* **B.** Use the Prompt Builder Scorecard to help monitor.
* **C.** Periodically change the templates grounding object.

**Đáp án đúng:** **A. Monitor and refine the template based on user feedback.**

**Giải thích:**
To ensure a prompt template’s effectiveness, the AgentForce Specialist should:
Monitor and Refine Based on Feedback
Continuously gather user feedback (e.g., from agents or customers) to identify gaps or inaccuracies.
Iteratively improve the template by adjusting:
1. Instructions (e.g., clarity, specificity).
2. Grounding data (e.g., adding/removing fields).
3. Output format (e.g., tone, structure).
Why Not the Other Options?
B. "Prompt Builder Scorecard":
No such feature exists in Salesforce (as of the latest releases). Effectiveness is measured via user feedback and testing.
C. "Change grounding objects periodically":
Grounding should be optimized for relevance, not arbitrarily changed. Swapping objects without cause can reduce accuracy.
Best Practices:
Use A/B testing to compare template versions.
Leverage Einstein Analytics (if available) to track response quality.
Reference:
Salesforce Help - Prompt Template Best Practices

**Giải thích (Tiếng Việt):**
**Câu hỏi đang hỏi gì:** Khách phản hồi prompt template **chưa hiệu quả**. Cần làm gì để đảm bảo template hiệu quả.

**Vì sao chọn “theo dõi và tinh chỉnh template dựa trên phản hồi của người dùng”:**
- Prompt engineering là quá trình **lặp**: thu thập phản hồi (feedback thích/không thích, góp ý), tìm chỗ sai (thiếu dữ liệu, instruction mơ hồ, định dạng không phù hợp), sửa trong version mới, test rồi kích hoạt.

**Vì sao loại các phương án khác:**
- “Dùng Prompt Builder Scorecard”: không có tính năng như vậy.
- “Định kỳ đổi grounding object”: đổi nguồn dữ liệu không có lý do sẽ làm kết quả tệ hơn; grounding cần chọn đúng, không phải luân phiên.

**Ghi nhớ khi thi:** cải thiện prompt → **phản hồi → sửa → test → version mới**.

📚 **Tài liệu Salesforce:** [Trailhead: Review, Revise, and Save Prompt Templates](https://trailhead.salesforce.com/content/learn/modules/prompt-builder-basics/review-revise-and-repeat-testing-prompt-templates)

Nguồn: [SalesforceExams](https://www.salesforceexams.com/Agentforce-Specialist-Practice-Questions/) Q38

---

### **Question 112**
**Câu hỏi:**
An Agent force implements Einstein Sales Emails for a sales team. The team wants to send personalized follow-up emails to leads based on their interactions and data stored in Salesforce. The Agent force Specialist needs to configure the system to use the most accurate and up-to-date information for email generation.
Which grounding technique should the Agentforce Specialist use?

**Các phương án:**
* **A.** Ground with Apex Merge Fields
* **B.** Ground with Record Merge Fields
* **C.** Automatic grounding using Draft with Einstein feature

**Đáp án đúng:** **B. Ground with Record Merge Fields**

**Giải thích:**
The scenario is:
The sales team wants to generate personalized follow-up emails.
Emails should reflect accurate, up-to-date Salesforce data about leads (e.g. name, company, last activity, etc.).
When using Einstein Sales Emails, the best grounding method for dynamically inserting Salesforce data into generative email drafts is:
✅ Record Merge Fields
These allow the LLM to pull real-time CRM data directly into the generated email.
Examples:
{!Lead.FirstName}
{!Lead.Company}
{!Lead.LastActivityDate}
Ensures that every generated email is contextually accurate and personalized for the specific recipient.
Hence, Option B is correct because it’s the standard method for grounding generative content with Salesforce record data.
Option A (Ground with Apex Merge Fields) is incorrect:
. There’s no native feature called “Apex Merge Fields.”
. While you could theoretically use Apex to fetch data and write it into merge fields, that’s unnecessary complexity.
. Record Merge Fields already handle this purpose.
Option C (Automatic grounding using Draft with Einstein feature) is incorrect:
. Draft with Einstein helps generate initial email content automatically.
. However, to ground that draft in actual Salesforce data, you still need Record Merge Fields.
. The feature alone does not automatically know which specific record fields to include unless configured with merge fields.
Therefore, the correct grounding technique is:
B. Ground with Record Merge Fields
🔗 Reference
Salesforce Help — Einstein Sales Emails Overview

**Giải thích (Tiếng Việt):**
**Câu hỏi đang hỏi gì:** Dùng Einstein Sales Emails để gửi email follow-up cá nhân hoá cho lead, dựa trên **dữ liệu chính xác, mới nhất** trong Salesforce. Dùng kỹ thuật grounding nào.

**Vì sao chọn Record Merge Fields:**
- Record merge field (ví dụ {!$Input:Recipient.FirstName}, Company, LeadSource…) lấy **giá trị hiện tại** của bản ghi ngay lúc soạn email.
- Đây là cách grounding chuẩn, đơn giản nhất cho dữ liệu nằm sẵn trên bản ghi.

**Vì sao loại các phương án khác:**
- Apex Merge Fields: dùng được, nhưng chỉ cần khi phải xử lý phức tạp hoặc lấy dữ liệu ngoài; ở đây dữ liệu có sẵn trên bản ghi nên không cần code.
- “Grounding tự động bằng Draft with Einstein”: tính năng soạn nháp vẫn cần merge field để biết dữ liệu nào cần đưa vào; không có grounding tự động thay thế.

**Ghi nhớ khi thi:** dữ liệu nằm trên bản ghi → **record merge field**; cần xử lý hoặc gọi hệ thống ngoài → Apex/Flow.

📚 **Tài liệu Salesforce:** [Trailhead: Create and Ground Prompt Templates](https://trailhead.salesforce.com/content/learn/modules/prompt-builder-basics/create-and-ground-prompt-templates)

Nguồn: [SalesforceExams](https://www.salesforceexams.com/Agentforce-Specialist-Practice-Questions/) Q39

---

### **Question 113**
**Câu hỏi:**
An Agentforce at Universal Containers is trying to set up a new Field Generation prompt template. They take the following steps.
1. Create a new Field Generation prompt template.
2. Choose Case as the object type.
3. Select the custom field AI Analysis c as the target field.
After creating the prompt template, the Agentforce Specialist saves, tests, and activates it.
Howsoever, when they go to a case record, the AI Analysis field does not show the (Sparkle) icon on the Edit pencil. When the Agentforce Specialist was editing the field, it was behaving as a normal field.
Which critical step did the Agentforce Specialist miss?

**Các phương án:**
* **A.** They forgot to reactivate the Lightning page layout for the Case object after activating their Field Generation prompt template.
* **B.** They forgot that the Case Object is not supported for Add generation as Einstein Service Replies should be used instead.
* **C.** They forgot to edit the Lightning page layout and associate the field to a prompt template

**Đáp án đúng:** **C. They forgot to edit the Lightning page layout and associate the field to a prompt template**

**Giải thích:**
Let’s analyze why the sparkle icon (✨) isn’t appearing:
✅ Field Generation prompt templates work like this:
You create a prompt template and link it to:
. An object (e.g. Case)
. A specific field (e.g. AI_Analysis__c)
After you activate the prompt template, you must update the Lightning Record Page to connect:
. The field → to → the new prompt template.
This critical last step is:
Associating the field on the Lightning page layout to the Field Generation prompt template.
If you don’t do this:
The field remains a normal field with no ✨ icon.
The page has no knowledge that a prompt template is supposed to power that field.
The user can’t trigger AI generation for that field.
Hence, Option C is correct.
Why the other options are incorrect:
Option A (Reactivate Lightning page layout):
There’s no concept of “re-activating” the page layout.
You simply edit the layout to associate fields with prompt templates.
Option B (Case object not supported for Field Generation):
This is incorrect.
The Case object is fully supported for Field Generation prompts.
Einstein Service Replies are for chat responses, not for filling fields on a record.
Thus, the correct explanation is:
C. They forgot to edit the Lightning page layout and associate the field to a prompt template.
🔗 Reference
Salesforce Developer Docs — Field Generation Prompt Templates
Salesforce Blog — How to Enable Generative AI in Record Pages

**Giải thích (Tiếng Việt):**
**Câu hỏi đang hỏi gì:** Đã tạo Field Generation template cho Case, chọn field AI_Analysis__c, lưu, test và kích hoạt. Nhưng trên bản ghi Case, field đó **không có biểu tượng ✨**, chỉ như field bình thường. Bỏ sót bước nào.

**Vì sao chọn “chưa sửa Lightning record page để gắn field với prompt template”:**
- Kích hoạt template chưa đủ. Phải vào **Lightning App Builder**, mở record page của Case (đã dùng **Dynamic Forms**), chọn field AI_Analysis__c và gán prompt template trong phần thuộc tính của field.
- Sau khi lưu và kích hoạt trang, biểu tượng ✨ mới xuất hiện cạnh field.

**Vì sao loại các phương án khác:**
- “Quên kích hoạt lại page layout”: không có thao tác “kích hoạt lại layout” sau khi kích hoạt template; việc cần làm là gán template vào field.
- “Case không hỗ trợ Field Generation, phải dùng Service Replies”: sai — Case được hỗ trợ; Service Replies là tính năng khác (soạn trả lời chat/email).

**Ghi nhớ khi thi:** Field Generation cần: **template active + field trên trang Dynamic Forms + gán template cho field**.

📚 **Tài liệu Salesforce:** [Trailhead: Build a Field Generation Prompt Template](https://trailhead.salesforce.com/content/learn/modules/prompt-builder-basics/build-a-field-generation-prompt-template)

Nguồn: [SalesforceExams](https://www.salesforceexams.com/Agentforce-Specialist-Practice-Questions/) Q40

---

### **Question 114**
**Câu hỏi:**
A Salesforce Administrator is exploring the capabilities of Einstein Copilot to enhance user interaction within their organization. They are particularly interested in how Einstein Copilot processes user requests and the mechanism it employs to deliver responses. The administrator is evaluating whether Einstein Copilot directly interfaces with a large language model (LLM) to fetch and display responses to user inquiries, facilitating a broad range of requests from users.
How does Einstein Copilot handle user requests In Salesforce?

**Các phương án:**
* **A.** Einstein Copilot will trigger a flow that utilizes a prompt template to generate the message.
* **B.** Einstein Copilot will perform an HTTP callout to an LLM provider.
* **C.** Einstein Copilot analyzes the user's request and LLM technology is used to generate and display the appropriate response.

**Đáp án đúng:** **C. Einstein Copilot analyzes the user's request and LLM technology is used to generate and display the appropriate response.**

**Giải thích:**
Let’s clarify how Einstein Copilot works.
✅ Einstein Copilot processes user requests as follows:
A user types a natural-language message or question into Copilot.
Einstein Copilot uses LLM technology to analyze the user’s utterance:
Understands the intent.
Identifies the relevant data or actions needed.
Based on the interpretation:
Copilot might:
Answer directly using generative AI.
Retrieve data from Salesforce records.
Trigger actions (flows, Apex, external calls).
Summarize or transform data using LLM capabilities.
The response itself is generated or formatted by the LLM and displayed back to the user.
Hence, Option C is correct because it describes the core process:
Einstein Copilot analyzes the user's request and uses LLM technology to generate and display the appropriate response.
Why the other options are incorrect:
Option A (Trigger a flow that uses a prompt template):
Partly true, but incomplete.
While Copilot can invoke flows as part of its actions, that’s only one possible pathway.
The essence of Copilot is that it directly engages LLMs to interpret and generate responses.
Not every user question triggers a flow.
Option B (Performs HTTP callout to an LLM provider):
This is technically true behind the scenes, but it’s:
. Abstracted away from the admin/user.
. Not the way to describe how Copilot works functionally.
Also, in many cases, Salesforce uses its own internal LLMs rather than performing external HTTP callouts.
Hence, the correct conceptual answer is:
C. Einstein Copilot analyzes the user's request and LLM technology is used to generate and display the appropriate response.
🔗 Reference
Salesforce Help — How Einstein Copilot Works
Salesforce Blog — Meet Einstein Copilot: Conversational AI for Every User

**Giải thích (Tiếng Việt):**
**Câu hỏi đang hỏi gì:** Einstein Copilot xử lý yêu cầu của người dùng trong Salesforce như thế nào.

**Vì sao chọn “Copilot phân tích yêu cầu của người dùng và dùng công nghệ LLM để tạo và hiển thị câu trả lời phù hợp”:**
- Đây là mô tả đúng ở mức chức năng: LLM (qua reasoning engine) hiểu ý định, chọn action cần chạy (lấy dữ liệu, chạy flow, gọi prompt template…), rồi tạo câu trả lời bằng ngôn ngữ tự nhiên để hiển thị.

**Vì sao loại các phương án khác:**
- “Kích hoạt một flow dùng prompt template để tạo thông điệp”: chỉ là một trường hợp có thể xảy ra (khi action là flow), không phải cách xử lý chung cho mọi yêu cầu.
- “Callout HTTP tới nhà cung cấp LLM”: mô tả kỹ thuật bên dưới (thực tế đi qua LLM gateway và Trust Layer), không phải cách Copilot xử lý yêu cầu ở mức chức năng.

**Ghi nhớ khi thi:** chọn phương án mô tả **luồng tổng thể** (hiểu yêu cầu → LLM → trả lời), không chọn phương án chỉ đúng một trường hợp.

📚 **Tài liệu Salesforce:** [Trailhead: Explore Agentforce](https://trailhead.salesforce.com/content/learn/modules/einstein-copilot-basics/explore-einstein-copilot) · [Agentforce Guide: Reasoning, Subagents, Instructions, and Actions](https://www.salesforce.com/agentforce/legacy-guide/)

Nguồn: [SalesforceExams](https://www.salesforceexams.com/Agentforce-Specialist-Practice-Questions/) Q43

---

### **Question 115**
**Câu hỏi:**
What is the role of the large language model (LLM) in understanding intent and executing an Agent Action?

**Các phương án:**
* **A.** Find similar requested topics and provide the actions that need to be executed.
* **B.** Identify the best matching topic and actions and correct order of execution.
* **C.** Determine a user’s topic access and sort actions by priority to be executed.

**Đáp án đúng:** **B. Identify the best matching topic and actions and correct order of execution.**

**Giải thích:**
In Agentforce, the large language model (LLM), powered by the Atlas Reasoning Engine, interprets user requests and drives Agent Actions. Let’s evaluate its role.
Option A: Find similar requested topics and provide the actions that need to be executed. While the LLM can identify similar topics, its role extends beyond merely finding them—it matches intents to specific topics and determines execution. This option understates the LLM’s responsibility for ordering actions, making it incomplete and incorrect.
Option B: Identify the best matching topic and actions and correct order of execution. The LLM analyzes user input to understand intent, matches it to the best-fitting topic (configured in Agent Builder), and selects associated actions. It also determines the correct sequence of execution based on the agent’s plan (e.g., retrieve data before updating a record). This end-to-end process—from intent recognition to action orchestration—is the LLM’s core role in Agentforce, making this the correct answer.
Option C: Determine a user’s topic access and sort actions by priority to be executed. Topic access is governed by Salesforce permissions (e.g., user profiles), not the LLM. While the LLM prioritizes actions within its plan, its primary role is intent matching and execution ordering, not access control, making this incorrect.
Why Option B is Correct: The LLM’s role in identifying topics, selecting actions, and ordering execution is central to Agentforce’s autonomous functionality, as detailed in Salesforce documentation.
Reference:
Salesforce Help - How Agent Actions Work

**Giải thích (Tiếng Việt):**
**Câu hỏi đang hỏi gì:** Vai trò của LLM trong việc **hiểu ý định và thực thi agent action**.

**Vì sao chọn “xác định topic và action phù hợp nhất cùng thứ tự thực thi đúng”:**
- LLM (trong reasoning engine) đọc câu nói, chọn **topic** khớp nhất, chọn **các action** cần chạy trong topic đó, và quyết định **thứ tự** (ví dụ lấy thông tin đơn hàng trước rồi mới tạo case).
- Sau mỗi action, nó đánh giá kết quả để quyết định bước tiếp theo.

**Vì sao loại các phương án khác:**
- “Tìm topic tương tự và cung cấp các action cần chạy”: thiếu phần quan trọng là sắp xếp thứ tự thực thi.
- “Xác định quyền truy cập topic của user và sắp xếp action theo độ ưu tiên”: quyền do nền tảng Salesforce quản lý (permission, filter), không phải LLM.

**Ghi nhớ khi thi:** LLM = **chọn topic → chọn action → lên thứ tự**; quyền = nền tảng.

📚 **Tài liệu Salesforce:** [Agentforce Guide: Reasoning, Subagents, Instructions, and Actions](https://www.salesforce.com/agentforce/legacy-guide/) · [Trailhead: Customize Agent Topics](https://trailhead.salesforce.com/content/learn/modules/agent-builder-basics/customize-agent-topics)

Nguồn: [SalesforceExams](https://www.salesforceexams.com/Agentforce-Specialist-Practice-Questions/) Q49

---

### **Question 116**
**Câu hỏi:**
The sales team at a hotel resort would like to generate a guest summary about the guests’ interests and provide recommendations based on their activity preferences captured in each guest profile. They want the summary to be available only on the contact record page. Which AI capability should the team use?

**Các phương án:**
* **A.** Model Builder
* **B.** Agent Builder
* **C.** Prompt Builder

**Đáp án đúng:** **C. Prompt Builder**

**Giải thích:**
The hotel resort team needs an AI-generated guest summary with recommendations, displayed exclusively on the contact record page. Let’s assess the options.
Option A: Model BuilderModel Builder in Salesforce creates custom predictive AI models (e.g., for scoring or classification) using Data Cloud or Einstein Platform data. It’s not designed for generating text summaries or embedding them on record pages, making it incorrect.
Option B: Agent BuilderAgent Builder in Agentforce Studio creates autonomous AI agents for tasks like lead qualification or customer service. While agents can provide summaries, they operate in conversational interfaces (e.g., chat), not as static content on a record page. This doesn’t meet the location-specific requirement, making it incorrect.
Option C: Prompt BuilderEinstein Prompt Builder allows creation of prompt templates that generate text (e.g., summaries, recommendations) using Generative AI. The template can pull data from contact records (e.g., activity preferences) and be embedded as a Lightning component on the contact record page via a Flow or Lightning App Builder. This ensures the summary is available only where specified, meeting the team’s needs perfectly and making it the correct answer.
Why Option C is Correct: Prompt Builder’s ability to generate contextual summaries and integrate them into specific record pages via Lightning components aligns with the team’s requirements, as supported by Salesforce documentation.

**Giải thích (Tiếng Việt):**
**Câu hỏi đang hỏi gì:** Team sales khách sạn muốn có **bản tóm tắt về sở thích của khách** kèm gợi ý dựa trên sở thích hoạt động, và chỉ hiển thị **trên trang Contact**. Dùng khả năng AI nào.

**Vì sao chọn Prompt Builder:**
- Đây là bài toán **sinh văn bản** (tóm tắt + gợi ý) từ dữ liệu của một bản ghi. Prompt Builder tạo template ground bằng field và related list của Contact.
- Template được đặt ngay trên trang Contact (ví dụ Field Generation gắn vào một field tóm tắt, hoặc nút/component gọi template), nên chỉ xuất hiện ở đúng nơi cần.

**Vì sao loại các phương án khác:**
- Model Builder: dùng cho model dự đoán (chấm điểm, phân loại) hoặc kết nối LLM ngoài; không phải công cụ tạo nội dung trên trang bản ghi.
- Agent Builder: xây agent hội thoại; agent có thể tóm tắt nhưng qua khung chat, không phải nội dung gắn cố định trên trang Contact.

**Ghi nhớ khi thi:** nội dung AI gắn vào trang bản ghi → **Prompt Builder** (thường là Field Generation).

📚 **Tài liệu Salesforce:** [Trailhead: Build a Field Generation Prompt Template](https://trailhead.salesforce.com/content/learn/modules/prompt-builder-basics/build-a-field-generation-prompt-template) · [Help: Prompt Builder](https://help.salesforce.com/s/articleView?language=en_US&id=sf.prompt_builder_about.htm&type=5)

Nguồn: [SalesforceExams](https://www.salesforceexams.com/Agentforce-Specialist-Practice-Questions/) Q50

---

### **Question 117**
**Câu hỏi:**
What is the importance of Action Instructions when creating a custom Agent action?

**Các phương án:**
* **A.** Action Instructions define the expected user experience of an action.
* **B.** Action Instructions tell the user how to call this action in a conversation.
* **C.** Action Instructions tell the large language model (LLM) which action to use.

**Đáp án đúng:** **C. Action Instructions tell the large language model (LLM) which action to use.**

**Giải thích:**
When creating a custom Agent action in Salesforce (Einstein Copilot / Agentforce), one of the most important fields you configure is the Action Instructions.
✅ Purpose of Action Instructions:
Action Instructions are instructions written specifically for the LLM.
They tell the model:
1. When to trigger this action (i.e. what kinds of user intents it should match).
2. How this action should be used in context.
3. The purpose and output of the action.
Without clear instructions, the LLM can’t reliably choose the correct action when responding to user queries.
✅ For example:
Action Name: “Create New Case”
Action Instructions:
“Use this action whenever the user wants to log a new issue, open a service ticket, or report a problem.”
These instructions guide the model’s decision-making. If a user types:
“I want to open a support ticket.”
The LLM matches that utterance to the action because the instructions explicitly told it when to use it.
Hence, Option C is correct because it describes the core role of Action Instructions:
They tell the large language model (LLM) which action to use.
Option A (define the expected user experience) is incorrect:
That’s a byproduct of good action design, but the primary purpose of Action Instructions is guiding the LLM, not directly defining the user’s experience.
Option B (tell the user how to call the action) is incorrect:
Action Instructions are for the LLM, not the user.
The user simply types natural language prompts.
It’s the model that interprets those and maps them to actions based on instructions.
Therefore, the correct answer is:
C. Action Instructions tell the large language model (LLM) which action to use.
🔗 Reference
Salesforce Developer Docs — Design Custom Copilot Actions
Salesforce Help — Build Your Own Copilot Actions
Salesforce Blog — 5 Tips for Building Great Einstein Copilot Experiences

**Giải thích (Tiếng Việt):**
**Câu hỏi đang hỏi gì:** Vai trò quan trọng của **Action Instructions** khi tạo custom agent action.

**Vì sao chọn “Action Instructions cho LLM biết nên dùng action nào”:**
- Reasoning engine đọc instruction (mô tả) của các action trong topic để quyết định **khi nào** gọi action này, với **input** gì.
- Instruction rõ ràng (mục đích, điều kiện dùng, input cần có) giúp agent chọn đúng action; instruction mơ hồ hoặc trùng nhau khiến agent chọn nhầm.

**Vì sao loại các phương án khác:**
- “Định nghĩa trải nghiệm người dùng mong đợi của action”: trải nghiệm là kết quả của thiết kế tốt, không phải vai trò của instruction.
- “Cho người dùng biết cách gọi action trong hội thoại”: instruction dành cho LLM, người dùng không nhìn thấy.

**Ghi nhớ khi thi:** instruction của topic/action = **viết cho LLM đọc**, để chọn đúng.

📚 **Tài liệu Salesforce:** [Agentforce Guide: Reasoning, Subagents, Instructions, and Actions](https://www.salesforce.com/agentforce/legacy-guide/) · [Help: Standard Agent Action Reference](https://help.salesforce.com/s/articleView?language=en_US&id=sf.copilot_actions_ref.htm&type=5)

Nguồn: [SalesforceExams](https://www.salesforceexams.com/Agentforce-Specialist-Practice-Questions/) Q51, [VCEHome](https://www.vcehome.com/exam/agentforce-specialist.html) Q19

---

### **Question 118**
**Câu hỏi:**
Universal Containers has implemented an agent that answers questions based on Knowledge articles. Which topic and Agent Action will be shown in the Agent Builder?

**Các phương án:**
* **A.** General Q&A topic and Knowledge Article Answers action.
* **B.** General CRM topic and Answers Questions with LLM Action.
* **C.** General FAQ topic and Answers Questions with Knowledge Action.

**Đáp án đúng:** **C. General FAQ topic and Answers Questions with Knowledge Action.**

**Giải thích:**
UC’s agent answers questions using Knowledge articles, configured in Agent Builder. Let’s identify the topic and action.
Option A: General Q&A topic and Knowledge Article Answers action. "General Q&A" is not a standard topic name in Agentforce, and "Knowledge Article Answers" isn’t a predefined action. This lacks specificity and doesn’t match documentation, making it incorrect.
Option B: General CRM topic and Answers Questions with LLM Action. "General CRM" isn’t a default topic, and "Answers Questions with LLM" suggests raw LLM responses, not Knowledge-grounded ones. This doesn’t align with the Knowledge focus, making it incorrect.
Option C: General FAQ topic and Answers Questions with Knowledge Action. In Agent Builder, the "General FAQ" topic is a common default or starting point for question-answering agents. The "Answers Questions with Knowledge" action (sometimes styled as "Answer with Knowledge") is a prebuilt action that retrieves and grounds responses with Knowledge articles. This matches UC’s implementation and is explicitly supported in documentation, making it the correct answer.
Why Option C is Correct: "General FAQ" and "Answers Questions with Knowledge" are the standard topic-action pair for Knowledge-based question answering in Agentforce, per Salesforce resources.
Steps to Configure:
1. In Agent Builder, select the General Q&A topic.
2. Add the Knowledge Article Answers action.
3. Map the action to Knowledge article fields (e.g., title, summary).
This ensures the Agent provides accurate, article-based answers to customer questions.

**Giải thích (Tiếng Việt):**
**Câu hỏi đang hỏi gì:** Agent trả lời câu hỏi dựa trên bài Knowledge. Trong Agent Builder sẽ thấy **topic và action** nào.

**Vì sao chọn “topic General FAQ và action Answer Questions with Knowledge”:**
- Đây là cặp topic/action chuẩn có sẵn: topic **General FAQ** xử lý các câu hỏi chung, và action **Answer Questions with Knowledge** truy xuất bài Knowledge (qua Data Library) để trả lời có grounding.

**Vì sao loại các phương án khác:**
- “General Q&A + Knowledge Article Answers”: tên không đúng với topic/action chuẩn.
- “General CRM + Answers Questions with LLM”: tên không đúng, và trả lời bằng LLM thuần sẽ không ground trên Knowledge.

**Ghi nhớ khi thi:** hỏi đáp từ Knowledge → **General FAQ + Answer Questions with Knowledge**.

📚 **Tài liệu Salesforce:** [Help: Standard Agent Action Reference](https://help.salesforce.com/s/articleView?language=en_US&id=sf.copilot_actions_ref.htm&type=5) · [Help: Set Up & Troubleshoot Data Libraries and Answer Questions with Knowledge](https://help.salesforce.com/s/articleView?id=004333412&language=en_US&type=1)

Nguồn: [SalesforceExams](https://www.salesforceexams.com/Agentforce-Specialist-Practice-Questions/) Q53

---

### **Question 119**
**Câu hỏi:**
In Model Playground, which hyperparameters of an existing Salesforce-enabled foundational model can An Agentforce change?

**Các phương án:**
* **A.** Temperature, Frequency Penalty, Presence Penalty
* **B.** Temperature, Top-k sampling, Presence Penalty
* **C.** Temperature, Frequency Penalty, Output Tokens

**Đáp án đúng:** **A. Temperature, Frequency Penalty, Presence Penalty**

**Giải thích:**
Model Playground in Salesforce is a tool that allows you to experiment with prompts against supported foundational models (LLMs) such as:
Salesforce proprietary LLMs
Connected external LLMs via Model Builder (e.g. OpenAI, Anthropic)
When testing prompts in Model Playground, you can adjust inference hyperparameters to influence the behavior of the model’s output. The supported tunable hyperparameters typically include:
✅ Temperature
Controls randomness and creativity.
Higher values (e.g. 0.8) → more varied responses.
Lower values (e.g. 0.2) → more deterministic and focused.
✅ Frequency Penalty
Reduces repetition of the same tokens.
Discourages the model from repeating words or phrases.
✅ Presence Penalty
Encourages introducing new topics or words.
Discourages sticking strictly to previously used words.
These are the hyperparameters Salesforce exposes for tuning in Model Playground. Hence, Option A is correct.
Why the other options are incorrect:
Option B (Top-k sampling)
Salesforce’s UI for Model Playground does not expose Top-k as a configurable parameter (at least as of current releases).
Top-k is a sampling technique but not commonly surfaced in the Salesforce Playground UI.
Option C (Output Tokens)
While maximum token limits exist, the number of output tokens is typically controlled by system defaults or set indirectly via context length.
It’s not surfaced as a direct “hyperparameter” in the Playground’s hyperparameter controls.
Therefore, the correct hyperparameters you can change in Model Playground are:
A. Temperature, Frequency Penalty, Presence Penalty
🔗 Reference
Salesforce Help — Experiment with Prompt Templates in Model Playground
Salesforce Developer Docs — Hyperparameters for Prompt Templates

**Giải thích (Tiếng Việt):**
**Câu hỏi đang hỏi gì:** Trong **Model Playground**, có thể chỉnh những hyperparameter nào của một model nền tảng có sẵn.

**Vì sao chọn Temperature, Frequency Penalty, Presence Penalty:**
- **Temperature:** độ ngẫu nhiên/sáng tạo của câu trả lời (thấp = ổn định, cao = đa dạng).
- **Frequency Penalty:** giảm việc lặp lại cùng một từ/cụm từ.
- **Presence Penalty:** khuyến khích đề cập ý/từ mới thay vì lặp lại chủ đề cũ.
- Ba tham số này được hiển thị để chỉnh khi tạo configured model trong Model Playground.

**Vì sao loại các phương án khác:**
- Phương án có Top-k sampling: Top-k không được hiển thị để chỉnh trong Model Playground.
- Phương án có Output Tokens: không phải hyperparameter được đưa ra để chỉnh ở đây.

**Ghi nhớ khi thi:** Model Playground → **Temperature + Frequency Penalty + Presence Penalty**.

📚 **Tài liệu Salesforce:** [Developer Guide: AI Models (Einstein Studio)](https://developer.salesforce.com/docs/einstein/genai/guide/get-started-einstein-studio.html) · [Developer Blog: Tour of Model Builder and the Models API](https://developer.salesforce.com/blogs/2024/10/take-a-tour-of-model-builder-and-the-models-api)

Nguồn: [SalesforceExams](https://www.salesforceexams.com/Agentforce-Specialist-Practice-Questions/) Q65

---

### **Question 120**
**Câu hỏi:**
A sales manager is using Agent Assistant to streamline their daily tasks. They ask the agent to Show me a list of my open opportunities.
How does the large language model (LLM) in Agentforce identify and execute the action to show the sales manager a list of open opportunities?

**Các phương án:**
* **A.** The LLM interprets the user's request, generates a plan by identifying the appropriate topics and actions, and executes the actions to retrieve and display the open opportunities
* **B.** The LLM uses a static set of rules to match the user's request with predefined topics and actions, bypassing the need for dynamic interpretation and planning.
* **C.** Using a dialog pattern. the LLM matches the user query to the available topic, action and steps then performs the steps for each action, such as retrieving a list of open opportunities.

**Đáp án đúng:** **A. The LLM interprets the user's request, generates a plan by identifying the appropriate topics and actions, and executes the actions to retrieve and display the open opportunities**

**Giải thích:**
When a sales manager asks the Agent Assistant to "Show me a list of my open opportunities," here’s how the LLM processes the request:
Interpretation & Intent Matching
The LLM analyzes the natural language input to understand the intent (e.g., "list open opportunities").
It maps this to the relevant topic (e.g., "Opportunity Management") and action (e.g., "Query Open Opportunities").
Plan Generation & Execution
The LLM dynamically generates a plan to:
1. Query the Salesforce database for opportunities with StageName NOT IN ('Closed Won', 'Closed Lost').
2. Format the results for display.
This leverages grounding (e.g., {{User.Id}} to filter by the manager’s opportunities).
Why Not the Other Options?
B. "Static rules":
AgentForce uses AI-driven intent matching, not rigid rules.
C. "Dialog pattern":
While dialog patterns exist, the LLM does more than simple matching—it plans multi-step executions.
Key Advantage:
Adaptability: The LLM handles variations like "What’s my pipeline?" or "Show pending deals."
Reference:
Salesforce Help - How Agent Actions Work

**Giải thích (Tiếng Việt):**
**Câu hỏi đang hỏi gì:** Sales manager hỏi agent “Show me a list of my open opportunities”. LLM trong Agentforce **xác định và thực thi action** như thế nào.

**Vì sao chọn “LLM hiểu yêu cầu, lập kế hoạch bằng cách xác định topic và action phù hợp, rồi chạy action để lấy và hiển thị opportunity đang mở”:**
- Luồng chuẩn của reasoning engine: **hiểu ý định → chọn topic → chọn action (ví dụ Query Records) → điền input (owner = user hiện tại, chưa đóng) → chạy → trả lời**.
- Kế hoạch được tạo **động**, nên cùng xử lý được nhiều cách nói (“pipeline của tôi”, “deal đang mở”…).

**Vì sao loại các phương án khác:**
- “Dùng bộ luật tĩnh để khớp, bỏ qua diễn giải và lập kế hoạch”: đó là chatbot dựa trên luật/intent, không phải Agentforce.
- “Dùng dialog pattern để khớp rồi chạy từng bước”: dialog cố định là cách của Einstein Bots, không phải cơ chế lập kế hoạch bằng LLM.

**Ghi nhớ khi thi:** Agentforce = **diễn giải + lập kế hoạch động bằng LLM**, không phải luật tĩnh.

📚 **Tài liệu Salesforce:** [Agentforce Guide: Reasoning, Subagents, Instructions, and Actions](https://www.salesforce.com/agentforce/legacy-guide/) · [Trailhead: Explore Agentforce](https://trailhead.salesforce.com/content/learn/modules/einstein-copilot-basics/explore-einstein-copilot)

Nguồn: [SalesforceExams](https://www.salesforceexams.com/Agentforce-Specialist-Practice-Questions/) Q67

---

### **Question 121**
**Câu hỏi:**
What is the role of the large language model (LLM) in executing an Einstein Copilot Action?

**Các phương án:**
* **A.** Find similar requests and provide actions that need to be executed
* **B.** Identify the best matching actions and correct order of execution
* **C.** Determine a user's access and sort actions by priority to be executed

**Đáp án đúng:** **B. Identify the best matching actions and correct order of execution**

**Giải thích:**
In Einstein Copilot, the Large Language Model (LLM) plays a central role in interpreting the user's natural language request and determining how to fulfill it using available Copilot Actions.
Why B is Correct:
1. When a user interacts with Einstein Copilot (e.g., types or speaks a request), the LLM interprets the intent behind the request.
2. It then matches the request to the most appropriate Copilot Action(s) available in the org.
3. If multiple actions are needed, the LLM also determines the correct order of execution, enabling it to orchestrate multi-step workflows.
This allows Copilot to behave intelligently and flexibly, understanding complex requests and dynamically assembling the best solution.
A. Find similar requests and provide actions that need to be executed
❌ Incorrect – While LLMs are good at understanding intent, this option is too vague and does not highlight the execution planning or action matching that the LLM actually performs in Einstein Copilot.
C. Determine a user's access and sort actions by priority to be executed
❌ Incorrect – User access and permissions are enforced by Salesforce's platform security layer, not by the LLM. The LLM does not manage access control; it only works within the constraints of what the user is permitted to do.

**Giải thích (Tiếng Việt):**
**Câu hỏi đang hỏi gì:** Vai trò của LLM khi thực thi một Einstein Copilot action.

**Vì sao chọn “xác định các action phù hợp nhất và thứ tự thực thi đúng”:**
- LLM hiểu yêu cầu, chọn action (hoặc nhiều action) cần dùng và sắp xếp thứ tự hợp lý (ví dụ tìm bản ghi trước, rồi tóm tắt, rồi soạn email).

**Vì sao loại các phương án khác:**
- “Tìm các yêu cầu tương tự và đưa ra action cần chạy”: mơ hồ, thiếu phần lên thứ tự thực thi.
- “Xác định quyền của user và sắp xếp action theo độ ưu tiên”: quyền do nền tảng quản lý, không do LLM.

**Ghi nhớ khi thi:** giống câu về Agentforce: LLM = **chọn action + thứ tự**.

📚 **Tài liệu Salesforce:** [Agentforce Guide: Reasoning, Subagents, Instructions, and Actions](https://www.salesforce.com/agentforce/legacy-guide/)

Nguồn: [SalesforceExams](https://www.salesforceexams.com/Agentforce-Specialist-Practice-Questions/) Q68

---

### **Question 122**
**Câu hỏi:**
Universal Containers (UC) needs to save agents time with AI-generated case summaries. UC has implemented the Work Summary feature.
What does Einstein consider when generating a summary?

**Các phương án:**
* **A.** Generation is grounded with conversation context, Knowledge articles, and cases.
* **B.** Generation is grounded with existing conversation context only.
* **C.** Generation is grounded with conversation context and Knowledge articles.

**Đáp án đúng:** **B. Generation is grounded with existing conversation context only.**

**Giải thích:**
Einstein Work Summaries drafts the summary, issue and resolution using the conversation context (the chat, messaging or voice transcript). The feature itself does not ground the summary on Knowledge articles or other case records.

**Giải thích (Tiếng Việt):**
**Câu hỏi đang hỏi gì:** UC dùng **Work Summary** để tiết kiệm thời gian. Khi tạo tóm tắt, Einstein dựa vào gì.

**Vì sao chọn “chỉ dựa trên ngữ cảnh cuộc hội thoại hiện có”:**
- Einstein Work Summaries tạo **Summary, Issue, Resolution** từ **transcript của cuộc hội thoại** (chat, messaging, voice) giữa nhân viên và khách.
- Tính năng này không lấy thêm bài Knowledge hay các case khác làm grounding.

**Vì sao loại các phương án khác:**
- “Hội thoại + Knowledge + case”: thêm nguồn mà Work Summaries không dùng.
- “Hội thoại + Knowledge”: Knowledge không phải nguồn của Work Summaries (Knowledge là nguồn của Service Replies).

**Ghi nhớ khi thi:** Work Summaries → **transcript hội thoại**; Service Replies → **Knowledge + case**.

📚 **Tài liệu Salesforce:** [Trailhead: Configure and Activate Work Summaries](https://trailhead.salesforce.com/content/learn/modules/einstein-work-summaries-service/configure-activate-work-summaries)

✅ **Đã sửa đáp án** (tin cậy: Cao): Bản Link5 ghi đáp án A – sai; Link6 chọn đúng B.

Nguồn: [SalesforceExams](https://www.salesforceexams.com/Agentforce-Specialist-Practice-Questions/) Q72 (ghi sai đáp án), [VCEHome](https://www.vcehome.com/exam/agentforce-specialist.html) Q6

---

### **Question 123**
**Câu hỏi:**
Universal Containers (UC) is creating a new custom prompt template to populate a field with generated output. UC enabled the Einstein Trust Layer to ensure AI Audit data is captured and monitored for adoption and possible enhancements. Which prompt template type should UC use and which consideration should UC review?

**Các phương án:**
* **A.** Field Generation, and that Dynamic Fields is enabled
* **B.** Field Generation, and that Dynamic Forms is enabled
* **C.** Flex, and that Dynamic Fields is enabled

**Đáp án đúng:** **B. Field Generation, and that Dynamic Forms is enabled**

**Giải thích:**
To populate a field with generated output, use a Field Generation template. The prerequisite is that the field sits on a Lightning record page upgraded to Dynamic Forms so the template can be assigned to the field. 'Dynamic Fields' is not a Salesforce feature.

**Giải thích (Tiếng Việt):**
**Câu hỏi đang hỏi gì:** Tạo prompt template mới để **điền một field** bằng nội dung AI; đã bật Trust Layer để thu thập audit. Chọn loại template nào và cần kiểm tra điều kiện gì.

**Vì sao chọn “Field Generation, và đảm bảo Dynamic Forms đã được bật”:**
- Điền field bằng AI → **Field Generation**.
- Template chỉ gắn được vào field nằm trên Lightning record page dùng **Dynamic Forms** (field là component riêng, có thuộc tính gán prompt template).

**Vì sao loại các phương án khác:**
- “Field Generation + Dynamic Fields”: “Dynamic Fields” không phải tính năng Salesforce.
- “Flex + Dynamic Fields”: sai cả loại template lẫn tên tính năng.

**Ghi nhớ khi thi:** Field Generation ↔ **Dynamic Forms** (luôn đi cùng nhau).

📚 **Tài liệu Salesforce:** [Trailhead: Build a Field Generation Prompt Template](https://trailhead.salesforce.com/content/learn/modules/prompt-builder-basics/build-a-field-generation-prompt-template)

✅ **Đã sửa đáp án** (tin cậy: Cao): Bản Link5 ghi đáp án A ("Dynamic Fields") – không có tính năng này.

Nguồn: [SalesforceExams](https://www.salesforceexams.com/Agentforce-Specialist-Practice-Questions/) Q78 (ghi sai đáp án)

---

### **Question 124**
**Câu hỏi:**
An AI Specialist is tasked with creating a prompt template for a sales team. The template needs to generate a summary of all related opportunities for a given Account.
Which grounding technique should the AI Specialist use to include data from the related list of opportunities in the prompt template?

**Các phương án:**
* **A.** Use the merge fields to reference a custom related list of opportunities.
* **B.** Use merge fields to reference the default related list of opportunities.
* **C.** Use formula fields to reference the Einstein related list of opportunities.

**Đáp án đúng:** **B. Use merge fields to reference the default related list of opportunities.**

**Giải thích:**
To include related Opportunities data in a prompt template, the AI Specialist should:
Use Merge Fields for Default Related Lists
Prompt templates support default related list merge fields (e.g., {{Account.Opportunities}}).
This dynamically pulls all opportunities tied to the Account without custom development.
Example:
"Summarize all opportunities for {{Account.Name}}: {{Account.Opportunities}}"
Why Not the Other Options?
A. Custom related list merge fields:
Unnecessary complexity. Default merge fields work for standard related lists. Custom retrievers are only needed for external/non-standard data.
C. Formula fields:
Formula fields cannot process related lists as input. They’re for single-record calculations.
Implementation Steps:
In Prompt Builder, create a new template.
Use the merge field {{Account.Opportunities}} to ground the prompt.
Add filters if needed (e.g., {{Account.Opportunities|filter:"StageName='Closed Won'"}}).
This ensures real-time, structured opportunity data in AI-generated summaries.

**Giải thích (Tiếng Việt):**
**Câu hỏi đang hỏi gì:** Template cần tóm tắt **tất cả opportunity liên quan** của một Account. Đưa dữ liệu related list Opportunities vào prompt bằng cách nào.

**Vì sao chọn “dùng merge field tham chiếu related list Opportunities mặc định”:**
- Prompt Builder cho phép chèn **related list** của object cha làm merge field (ví dụ Opportunities của Account). Danh sách field lấy theo related list trên page layout.
- Không cần code hay cấu hình thêm.

**Vì sao loại các phương án khác:**
- “Merge field tham chiếu một related list Opportunities tuỳ chỉnh”: không cần tạo related list tuỳ chỉnh khi related list chuẩn đã đáp ứng.
- “Formula field tham chiếu Einstein related list”: formula field không đọc được related list, và không có “Einstein related list”.

**Ghi nhớ khi thi:** dữ liệu con của bản ghi → **related list merge field**.

📚 **Tài liệu Salesforce:** [Trailhead: Create and Ground Prompt Templates](https://trailhead.salesforce.com/content/learn/modules/prompt-builder-basics/create-and-ground-prompt-templates)

Nguồn: [SalesforceExams](https://www.salesforceexams.com/Agentforce-Specialist-Practice-Questions/) Q79

---

### **Question 125**
**Câu hỏi:**
Universal Containers aims to streamline the sales team's daily tasks by using AI.
When considering these new workflows, which improvement requires the use of Prompt Builder?

**Các phương án:**
* **A.** Populate an AI-generated time-to close estimation to opportunities
* **B.** Populate an AI generated summary field for sales contracts.
* **C.** Populate an AI generated lead score for new leads.

**Đáp án đúng:** **B. Populate an AI generated summary field for sales contracts.**

**Giải thích:**
Let’s look at each option through the lens of which AI feature is used in Salesforce:
Option A — Time-to-close estimation
✅ This is a predictive AI task.
Estimating time-to-close is a classic predictive analytics use case.
Typically handled by tools like:
. Einstein Prediction Builder
. Machine Learning models via Model Builder
It doesn’t need Prompt Builder because it’s about generating numeric predictions, not natural language.
So A does NOT require Prompt Builder.
Option B — Sales contract summary
✅ This is a generative AI use case.
Generating a summary from a text-heavy document (like a sales contract) requires:
. Understanding long text
. Producing human-readable summaries
This is exactly the purpose of Prompt Builder, which:
. Lets you craft custom prompts
. Passes records or document content into the prompt
. Produces a generative text output (e.g. summary, recommendation, explanation)
Hence, B requires Prompt Builder because it’s all about generating text.
Option C — AI-generated lead score
✅ Also a predictive AI task.
Lead scoring uses:
. Einstein Lead Scoring
. Einstein Prediction Builder
It outputs a numeric score or classification for prioritization.
It does not involve generating natural-language text summaries or explanations via prompts.
So C does NOT require Prompt Builder.
Thus, the only improvement from these choices that requires Prompt Builder is:
B. Populate an AI-generated summary field for sales contracts.
🔗 Reference
Salesforce Help — Prompt Builder Overview
Salesforce Blog — Build Custom Generative AI Experiences with Prompt Builder
Salesforce Help — Einstein Prediction Builder Overview

**Giải thích (Tiếng Việt):**
**Câu hỏi đang hỏi gì:** Trong các cải tiến cho team sales, cải tiến nào **cần dùng Prompt Builder**.

**Vì sao chọn “điền field tóm tắt do AI tạo cho hợp đồng bán hàng”:**
- Tóm tắt hợp đồng là **sinh văn bản** (generative AI) → dùng Prompt Builder (Field Generation template điền field tóm tắt).

**Vì sao loại các phương án khác:**
- “Ước tính thời gian chốt deal”: là **con số dự đoán** → predictive AI (Model Builder/Prediction Builder).
- “Chấm điểm lead”: cũng là **dự đoán** → Einstein Lead Scoring.

**Ghi nhớ khi thi:** đầu ra là **văn bản** → Prompt Builder; đầu ra là **điểm/số/phân loại** → predictive AI.

📚 **Tài liệu Salesforce:** [Trailhead: Build a Field Generation Prompt Template](https://trailhead.salesforce.com/content/learn/modules/prompt-builder-basics/build-a-field-generation-prompt-template) · [Developer Blog: How to Build a Predictive AI Model in Data Cloud](https://developer.salesforce.com/blogs/2024/07/how-to-build-a-predictive-ai-model-in-data-cloud)

Nguồn: [SalesforceExams](https://www.salesforceexams.com/Agentforce-Specialist-Practice-Questions/) Q80

---

### **Question 126**
**Câu hỏi:**
Universal Containers has seen a high adoption rate of a new feature that uses generative AI to populate a summary field of a custom object, Competitor Analysis. All sales users have the same profile but one user cannot see the generative AI-enabled field icon next to the summary
field.
What is the most likely cause of the issue?

**Các phương án:**
* **A.** The user does not have the Prompt Template User permission set assigned.
* **B.** The prompt template associated with summary field is not activated for that user.
* **C.** The user does not have the field Generative AI User permission set assigned.

**Đáp án đúng:** **A. The user does not have the Prompt Template User permission set assigned.**

**Giải thích:**
All sales users share the same profile, but only one user is missing the generative AI icon, so the difference must come from a permission set. Running a Field Generation template requires the Prompt Template User permission set. Template activation (B) is org-wide, not per user, and 'field Generative AI User' is not a standard permission set.

**Giải thích (Tiếng Việt):**
**Câu hỏi đang hỏi gì:** Tính năng AI điền field tóm tắt trên custom object Competitor Analysis được dùng rộng rãi. Mọi user sales **cùng profile**, nhưng **một user** không thấy biểu tượng AI cạnh field. Nguyên nhân có khả năng nhất.

**Vì sao chọn “user đó chưa được gán permission set Prompt Template User”:**
- Cùng profile thì quyền từ profile giống nhau; khác biệt chỉ có thể đến từ **permission set**.
- Muốn chạy Field Generation template (thấy và bấm biểu tượng ✨), user cần **Prompt Template User**. Thiếu nó thì biểu tượng không hiện.

**Vì sao loại các phương án khác:**
- “Template chưa được kích hoạt cho user đó”: kích hoạt template là thiết lập chung cho cả org, không theo từng user.
- “User chưa có permission set field Generative AI User”: không phải permission set chuẩn.

**Ghi nhớ khi thi:** cùng profile nhưng một người không dùng được → kiểm tra **permission set** (Prompt Template User).

📚 **Tài liệu Salesforce:** [Help: Enable Prompt Builder (permission sets)](https://help.salesforce.com/s/articleView?language=en_US&id=ai.prompt_builder_enable.htm&type=5) · [Trailhead: Build a Field Generation Prompt Template](https://trailhead.salesforce.com/content/learn/modules/prompt-builder-basics/build-a-field-generation-prompt-template)

✅ **Đã sửa đáp án** (tin cậy: Trung bình): Bản Link5 ghi đáp án C ("field Generative AI User" permission set) – không phải permission set chuẩn.

Nguồn: [SalesforceExams](https://www.salesforceexams.com/Agentforce-Specialist-Practice-Questions/) Q82 (ghi sai đáp án)

---

### **Question 127**
**Câu hỏi:**
Universal Containers built a Field Generation prompt template that worked for many records, but users are reporting random failures with token limit errors. What is the cause of the random nature of this error?

**Các phương án:**
* **A.** The template type needs to be switched to Flex to accommodate the variable amount of tokens generated by the prompt grounding.
* **B.** The number of tokens generated by the dynamic nature of the prompt template will vary by record.
* **C.** The number of tokens that can be processed by the LLM varies with total user demand.

**Đáp án đúng:** **B. The number of tokens generated by the dynamic nature of the prompt template will vary by record.**

**Giải thích:**
Token limit errors occur when the input (including grounding data) exceeds the LLM's maximum token capacity. The random nature of these errors is due to:
Variable Record Data
The prompt template likely uses record data grounding (e.g., {{Record.Field}}).
If some records have more populated fields or longer text values, they consume more tokens, pushing the prompt over the limit.
Why Not the Other Options?
A. Switching to Flex Template:
While Flex templates offer more flexibility, they don’t inherently solve token limits. The issue is data-dependent, not template-type-dependent.
C. LLM Token Demand Variability:
Salesforce’s LLM allocates a fixed token limit per prompt (e.g., ~3000 tokens for GPT-based models). It doesn’t fluctuate with user demand.

**Giải thích (Tiếng Việt):**
**Câu hỏi đang hỏi gì:** Field Generation template chạy tốt với nhiều bản ghi, nhưng thỉnh thoảng **lỗi vượt giới hạn token** một cách ngẫu nhiên. Vì sao lỗi lại “ngẫu nhiên”.

**Vì sao chọn “số token sinh ra từ phần động của prompt thay đổi theo từng bản ghi”:**
- Prompt gồm phần cố định (instruction) và phần **động** (merge field, related list, dữ liệu flow…). Bản ghi nào có nhiều dữ liệu (mô tả dài, nhiều bản ghi con) thì prompt dài hơn.
- Chỉ những bản ghi “nặng” mới vượt giới hạn → trông như lỗi ngẫu nhiên. Cách xử lý: giới hạn dữ liệu đưa vào (chọn ít field hơn, tóm tắt related list bằng flow, chọn model có context lớn hơn).

**Vì sao loại các phương án khác:**
- “Đổi sang Flex để chứa lượng token thay đổi”: loại template không thay đổi giới hạn token của model.
- “Giới hạn token của LLM thay đổi theo tổng nhu cầu người dùng”: giới hạn context của model cố định, không phụ thuộc tải.

**Ghi nhớ khi thi:** lỗi token chỉ ở một số bản ghi → **dữ liệu grounding khác nhau theo bản ghi**.

📚 **Tài liệu Salesforce:** [Trailhead: Create and Ground Prompt Templates](https://trailhead.salesforce.com/content/learn/modules/prompt-builder-basics/create-and-ground-prompt-templates)

Nguồn: [SalesforceExams](https://www.salesforceexams.com/Agentforce-Specialist-Practice-Questions/) Q85

---

### **Question 128**
**Câu hỏi:**
Universal Containers (UC) has implemented Generative AI within Salesforce to enable summarization of a custom object called Guest. Users have reported mismatches in the generated information.
In refining its prompt design strategy, which key practices should UC prioritize?

**Các phương án:**
* **A.** Enable prompt test mode, allocate different prompt variations to a subset of users for evaluation, and standardize the most effective model based on performance feedback.
* **B.** Create concise, clear, and consistent prompt templates with effective grounding, contextual role- playing, clear instructions, and iterative feedback.
* **C.** Submit a prompt review case to Salesforce and conduct thorough testing In the playground to refine outputs until they meet user expectations.

**Đáp án đúng:** **B. Create concise, clear, and consistent prompt templates with effective grounding, contextual role- playing, clear instructions, and iterative feedback.**

**Giải thích:**
To improve summarization accuracy for the Guest custom object, Universal Containers (UC) should focus on prompt engineering best practices:
Key Practices to Prioritize
1. Effective Grounding: Ensure prompts reference the correct Guest object fields (e.g., {{Guest.Preference__c}}).
2. Contextual Role-Playing: Define the AI’s role (e.g., "You are a concierge summarizing guest preferences...").
3. Clear Instructions: Specify format/length (e.g., "Summarize in 3 bullet points").
4. Iterative Feedback: Continuously refine prompts based on user-reported mismatches.
Why Not the Other Options?
A. "Prompt test mode & user subsets":
While useful for A/B testing, it doesn’t fix core prompt design issues like poor grounding.
C. "Submit to Salesforce & playground testing":
Playground testing is helpful, but UC must first optimize prompts internally (grounding, instructions).
Implementation Steps:
Audit current prompts for vague instructions or weak grounding.
Add role-playing context (e.g., "Act as a hotel manager...").
Test in Prompt Builder with sample Guest records.
Refine based on agent feedback.
Reference:
Salesforce Help - Prompt Template Best Practices

**Giải thích (Tiếng Việt):**
**Câu hỏi đang hỏi gì:** Tóm tắt object Guest bằng AI bị **sai lệch thông tin**. Khi cải thiện chiến lược thiết kế prompt, nên ưu tiên gì.

**Vì sao chọn “template ngắn gọn, rõ ràng, nhất quán; grounding hiệu quả; nhập vai theo ngữ cảnh; instruction rõ; phản hồi lặp lại”:**
- Sai lệch thường do **grounding** (thiếu hoặc sai dữ liệu) và **instruction** mơ hồ.
- Cải thiện bằng: đưa đúng field của Guest vào prompt, giao vai phù hợp, nêu rõ định dạng và giới hạn (“chỉ dùng dữ liệu đã cho”), rồi tinh chỉnh liên tục dựa trên phản hồi.

**Vì sao loại các phương án khác:**
- “Bật prompt test mode, chia biến thể cho nhóm user, chuẩn hoá model tốt nhất”: không có “test mode” như vậy; và vấn đề nằm ở thiết kế prompt, không phải chọn model.
- “Gửi case nhờ Salesforce review prompt”: Salesforce không review prompt cho khách; việc tối ưu prompt là trách nhiệm của bạn.

**Ghi nhớ khi thi:** chất lượng prompt = **grounding tốt + instruction rõ + role + lặp lại**.

📚 **Tài liệu Salesforce:** [Trailhead: Review, Revise, and Save Prompt Templates](https://trailhead.salesforce.com/content/learn/modules/prompt-builder-basics/review-revise-and-repeat-testing-prompt-templates) · [Trailhead: Create and Ground Prompt Templates](https://trailhead.salesforce.com/content/learn/modules/prompt-builder-basics/create-and-ground-prompt-templates)

Nguồn: [SalesforceExams](https://www.salesforceexams.com/Agentforce-Specialist-Practice-Questions/) Q86, [VCEHome](https://www.vcehome.com/exam/agentforce-specialist.html) Q47

---

### **Question 129**
**Câu hỏi:**
An Agentforce wants to include data from the response of external service invocation (REST API callout) into the prompt template.
How should the Agentforce Specialist meet this requirement?

**Các phương án:**
* **A.** Convert the JSON to an XML merge field.
* **B.** Use External Service Record merge fields.
* **C.** Use “Add Prompt Instructions” flow element.

**Đáp án đúng:** **C. Use “Add Prompt Instructions” flow element.**

**Giải thích:**
Prompt Builder has no 'External Service Record' merge field. Instead, call the External Service (or an Apex callout) inside a template-triggered prompt flow, then use the Add Prompt Instructions element to pass the response data to the flow output. Because the template references that flow as a resource, the data appears in the resolved prompt.

**Giải thích (Tiếng Việt):**
**Câu hỏi đang hỏi gì:** Muốn đưa **dữ liệu từ response của một lời gọi External Service (REST API)** vào prompt template. Làm thế nào.

**Vì sao chọn “dùng element Add Prompt Instructions trong flow”:**
- Tạo **template-triggered prompt flow**: gọi External Service (action đã đăng ký) để lấy response, rồi dùng **Add Prompt Instructions** đưa các giá trị cần thiết vào output prompt của flow.
- Template tham chiếu flow này như một resource, nên dữ liệu từ API xuất hiện trong prompt khi chạy.

**Vì sao loại các phương án khác:**
- “Chuyển JSON thành merge field XML”: không có cơ chế như vậy.
- “Dùng External Service Record merge field”: không tồn tại loại merge field này.

**Ghi nhớ khi thi:** dữ liệu từ API ngoài vào prompt → **flow gọi External Service + Add Prompt Instructions** (hoặc Apex).

📚 **Tài liệu Salesforce:** [Trailhead: Add a Flow to Your Prompt Template](https://trailhead.salesforce.com/content/learn/projects/quick-start-create-prompt-builder-flex-template/add-a-flow-to-your-prompt-template)

✅ **Đã sửa đáp án** (tin cậy: Cao): Bản Link5 (B) và Link7 (A) chọn "External Service Record merge fields" – loại merge field này không tồn tại. Link6 chọn đúng C.

Nguồn: [SalesforceExams](https://www.salesforceexams.com/Agentforce-Specialist-Practice-Questions/) Q88 (ghi sai đáp án), [VCEHome](https://www.vcehome.com/exam/agentforce-specialist.html) Q53

---

### **Question 130**
**Câu hỏi:**
An Agentforce at Universal Containers is working on a prompt template to generate personalized emails for product demonstration requests from customers. It is important for the AI-generated email to adhere strictly to the guidelines, using only associated opportunity information, and to encourage the recipient to take the desired action.
How should the Agentforce Specialist include these instructions on a new line in the prompt template?

**Các phương án:**
* **A.** Surround them with triple quotes (""").
* **B.** Make sure merged fields are defined.
* **C.** Use curly brackets {} to encapsulate instructions.

**Đáp án đúng:** **A. Surround them with triple quotes (""").**

**Giải thích:**
To ensure the AI-generated email adheres to guidelines while staying personalized and actionable, the AgentForce Specialist should:
Use Triple Quotes (""") for Instructions
Triple quotes clearly separate instructions from grounded fields in the prompt template.
Example:
"""
- Use only Opportunity fields (no external data).
- Tone: Professional but enthusiastic.
- Include a clear call-to-action (e.g., 'Schedule your demo today!').
"""
Hi {{Contact.FirstName}},
Thank you for your interest in {{Opportunity.Product_Name__c}}!
Benefit: The LLM treats these as rules, not part of the output.
Why Not the Other Options?
B. "Merged fields":
While necessary for personalization ({{Opportunity.CloseDate}}), they don’t enforce guidelines.
C. "Curly brackets {}":
These are for merge fields, not instructions. The LLM would treat {instructions} as literal text.
Reference:
Salesforce Help - Prompt Template Instructions

**Giải thích (Tiếng Việt):**
**Câu hỏi đang hỏi gì:** Template soạn email cho yêu cầu demo sản phẩm. Email phải **tuân thủ nghiêm hướng dẫn**, chỉ dùng thông tin opportunity liên quan, và khuyến khích người nhận hành động. Đặt các instruction này trên dòng mới trong template thế nào.

**Vì sao chọn “bao instruction bằng ba dấu nháy kép (""")”:**
- Ba dấu nháy kép là dấu phân cách rõ ràng, giúp LLM hiểu đoạn bên trong là **quy tắc/chỉ dẫn**, tách biệt với dữ liệu merge field và nội dung cần sinh. Đây là best practice được Salesforce khuyến nghị cho prompt.

**Vì sao loại các phương án khác:**
- “Đảm bảo merge field đã được định nghĩa”: merge field cần cho dữ liệu, nhưng không giúp LLM tuân thủ hướng dẫn.
- “Dùng ngoặc nhọn {} bao instruction”: ngoặc nhọn là cú pháp của merge field ({!$Input:...}), dùng cho instruction sẽ gây nhầm lẫn.

**Ghi nhớ khi thi:** tách instruction/khối nội dung → **dấu phân cách (""")**.

📚 **Tài liệu Salesforce:** [Trailhead: Create and Ground Prompt Templates](https://trailhead.salesforce.com/content/learn/modules/prompt-builder-basics/create-and-ground-prompt-templates) · [Trailhead: Review, Revise, and Save Prompt Templates](https://trailhead.salesforce.com/content/learn/modules/prompt-builder-basics/review-revise-and-repeat-testing-prompt-templates)

Nguồn: [SalesforceExams](https://www.salesforceexams.com/Agentforce-Specialist-Practice-Questions/) Q91

---

### **Question 131**
**Câu hỏi:**
Universal Containers (UC) is using Einstein Generative AI to generate an account summary. UC aims to ensure the content is safe and inclusive, utilizing the Einstein Trust Layer's toxicity scoring to assess the content's safety level.
In the Einstein Generative AI Toxicity Scoring system, what does a toxicity category score of 1 indicate?

**Các phương án:**
* **A.** The response is the least toxic.
* **B.** The response is not toxic.
* **C.** The response is the most toxic.

**Đáp án đúng:** **C. The response is the most toxic.**

**Giải thích:**
The toxicity score describes the safety of generated content, so its direction matters when interpreting the account summary. A score of 1 represents the most toxic response in this scoring interpretation. It signals the highest toxicity level, not an absence of toxic language or the safest possible response.

**Giải thích (Tiếng Việt):**
**Câu hỏi đang hỏi gì:** Trong hệ thống chấm toxicity của Einstein Trust Layer, **điểm 1 của một toxicity category** có nghĩa là gì.

**Vì sao chọn “phản hồi độc hại nhất”:**
- Mỗi nhóm toxicity (hate, violence, sexual, profanity, physical…) có điểm từ 0 đến 1. Điểm càng cao thì nội dung càng thuộc nhóm độc hại đó; **1 = độc hại nhất**.

**Vì sao loại các phương án khác:**
- “Ít độc hại nhất” và “không độc hại”: tương ứng với điểm gần 0.

**Bẫy cần nhớ:** điểm **Safety** tổng thể thì ngược lại (1 = an toàn). Đọc kỹ đề hỏi *toxicity category* hay *safety*.

📚 **Tài liệu Salesforce:** [Trailhead: Follow the Response Journey (Trust Layer)](https://trailhead.salesforce.com/content/learn/modules/the-einstein-trust-layer/follow-the-response-journey) · [Help: Einstein Trust Layer](https://help.salesforce.com/s/articleView?language=en_US&id=ai.generative_ai_trust_layer.htm&type=5)

Nguồn: [VCEHome](https://www.vcehome.com/exam/agentforce-specialist.html) Q10

---

### **Question 132**
**Câu hỏi:**
Which mechanism within the Einstein Trust Layer helps to ensure that personal data is handled in compliance with data protection regulations like GDPR?

**Các phương án:**
* **A.** Toxicity Scoring
* **B.** Data Masking
* **C.** Prompt Defense

**Đáp án đúng:** **B. Data Masking**

**Giải thích:**
Personal data can enter a prompt when Salesforce records provide context for an AI response. Data Masking protects that information by obscuring sensitive values before they are exposed to the model. That directly addresses the privacy concern behind handling personal data under regulations such as GDPR.

**Giải thích (Tiếng Việt):**
**Câu hỏi đang hỏi gì:** Cơ chế nào trong Einstein Trust Layer giúp xử lý **dữ liệu cá nhân** tuân thủ các quy định như **GDPR**.

**Vì sao chọn Data Masking:**
- Data Masking phát hiện dữ liệu nhạy cảm (tên, email, số điện thoại, PII theo khu vực/ngôn ngữ, field được đánh dấu) và thay bằng placeholder **trước khi** gửi prompt tới LLM, rồi khôi phục khi trả kết quả.
- Nhờ đó dữ liệu cá nhân không bị gửi ra model bên ngoài — trực tiếp hỗ trợ yêu cầu bảo vệ dữ liệu.

**Vì sao loại các phương án khác:**
- Toxicity Scoring: phát hiện nội dung độc hại, không bảo vệ dữ liệu cá nhân.
- Prompt Defense: chống prompt injection/jailbreak, không xử lý PII.

**Ghi nhớ khi thi:** PII/GDPR → **Data Masking**.

📚 **Tài liệu Salesforce:** [Trailhead: Explore LLM Data Masking](https://trailhead.salesforce.com/content/learn/modules/llm-data-masking-in-the-einstein-trust-layer/explore-llm-data-masking) · [Help: Einstein Trust Layer](https://help.salesforce.com/s/articleView?language=en_US&id=ai.generative_ai_trust_layer.htm&type=5)

Nguồn: [VCEHome](https://www.vcehome.com/exam/agentforce-specialist.html) Q14

---

### **Question 133**
**Câu hỏi:**
Which Salesforce feature allows service agents to automatically generate summaries of case details?

**Các phương án:**
* **A.** Case Summaries
* **B.** Prompt Builder
* **C.** Model Builder
* **D.** Einstein Copilot

**Đáp án đúng:** **A. Case Summaries**

**Giải thích:**
Service agents need a concise account of what a case contains without drafting it from scratch. Case Summaries generates a summary from case details for that purpose. The resulting text helps the agent review the case information quickly before continuing customer support work.

**Giải thích (Tiếng Việt):**
**Câu hỏi đang hỏi gì:** Tính năng nào giúp nhân viên service **tự động tạo tóm tắt chi tiết case**.

**Vì sao chọn Case Summaries:**
- Đây là tính năng có sẵn (thuộc Einstein for Service, dùng template Record Summary/Work Summaries) để tạo nhanh bản tóm tắt case cho nhân viên đọc.

**Vì sao loại các phương án khác:**
- Prompt Builder: là *công cụ xây dựng* template; có thể dùng để tuỳ chỉnh tóm tắt, nhưng không phải tính năng tóm tắt có sẵn.
- Model Builder: dùng cho model dự đoán hoặc kết nối LLM ngoài.
- Einstein Copilot: trợ lý hội thoại; có thể tóm tắt khi được hỏi nhưng không phải tính năng chuyên tóm tắt case.

**Ghi nhớ khi thi:** đề hỏi “tính năng có sẵn” → chọn **tính năng cụ thể**, không chọn công cụ xây dựng chung.

📚 **Tài liệu Salesforce:** [Trailhead: Configure and Activate Work Summaries](https://trailhead.salesforce.com/content/learn/modules/einstein-work-summaries-service/configure-activate-work-summaries)

Nguồn: [VCEHome](https://www.vcehome.com/exam/agentforce-specialist.html) Q16

---

### **Question 134**
**Câu hỏi:**
An Agentforce is considering using a Field Generation prompt template type.
What should the Agentforce Specialist check before creating the Field Generation prompt to ensure it is possible for the field to be enabled for generative AI?

**Các phương án:**
* **A.** That the field chosen must be a rich text field with 255 characters or more.
* **B.** That the org is set to API version 59 or higher.
* **C.** That the Lightning page layout where the field will reside has been upgraded to Dynamic Forms.

**Đáp án đúng:** **C. That the Lightning page layout where the field will reside has been upgraded to Dynamic Forms.**

**Giải thích:**
Field Generation targets an output field on a Lightning record page. To make that field available for generative AI, the specialist should check that the page where it resides uses Dynamic Forms before creating the prompt. The field's character capacity and the org's API version do not establish that page configuration.

**Giải thích (Tiếng Việt):**
**Câu hỏi đang hỏi gì:** Trước khi tạo Field Generation template, cần kiểm tra gì để field **có thể bật generative AI**.

**Vì sao chọn “Lightning page chứa field đã được nâng cấp lên Dynamic Forms”:**
- Template Field Generation được gắn vào field trong Lightning App Builder. Việc gắn chỉ làm được khi field là một component riêng trên trang **Dynamic Forms**. Trang dùng Record Detail cũ phải **Upgrade Now** sang Dynamic Forms.

**Vì sao loại các phương án khác:**
- “Field phải là rich text từ 255 ký tự trở lên”: Field Generation hỗ trợ text, text area, long text area, rich text area (miễn là field ghi được); không yêu cầu bắt buộc rich text.
- “Org phải ở API version 59 trở lên”: không phải điều kiện cần kiểm tra.

**Ghi nhớ khi thi:** Field Generation → **Dynamic Forms** + field ghi được (không read-only).

📚 **Tài liệu Salesforce:** [Trailhead: Build a Field Generation Prompt Template](https://trailhead.salesforce.com/content/learn/modules/prompt-builder-basics/build-a-field-generation-prompt-template)

Nguồn: [VCEHome](https://www.vcehome.com/exam/agentforce-specialist.html) Q20

---

### **Question 135**
**Câu hỏi:**
When using a prompt template, what should an Agentforce Specialist consider with their grounding data and chosen model?

**Các phương án:**
* **A.** Review the token limit in the Einstein Trust Layer.
* **B.** Ensure queries used for grounding employ offset so the token limits of models are not exceeded.
* **C.** Review the model limitation in Prompt Builder versus the grounding data size.

**Đáp án đúng:** **C. Review the model limitation in Prompt Builder versus the grounding data size.**

**Giải thích:**
Every LLM has a fixed context window (token limit). The grounding data pulled dynamically from Salesforce records varies in size and can exceed this limit if not managed. The Agentforce Specialist must proactively design the template to limit the amount of data retrieved (e.g., using Flow to summarize related lists) to ensure it stays within the chosen model's capacity. Option A is incorrect because the Einstein Trust Layer's token limit is a security-related capacity, not the fundamental model context window. Option B is incorrect because OFFSET is a SOQL pagination function, irrelevant to managing prompt token size.

**Giải thích (Tiếng Việt):**
**Câu hỏi đang hỏi gì:** Khi dùng prompt template, cần cân nhắc gì giữa **dữ liệu grounding** và **model đã chọn**.

**Vì sao chọn “xem giới hạn của model trong Prompt Builder so với kích thước dữ liệu grounding”:**
- Mỗi model có **context window** (giới hạn token) khác nhau. Dữ liệu grounding (đặc biệt related list, transcript dài) có thể làm prompt vượt giới hạn.
- Cần so sánh: nếu dữ liệu lớn thì giảm bớt (chọn field, tóm tắt bằng flow) hoặc chọn model có context lớn hơn.

**Vì sao loại các phương án khác:**
- “Xem giới hạn token trong Trust Layer”: giới hạn token thuộc về model, không phải cấu hình của Trust Layer.
- “Dùng OFFSET trong truy vấn grounding”: OFFSET là phân trang SOQL; không phải cách quản lý kích thước prompt.

**Ghi nhớ khi thi:** prompt quá dài → **giảm dữ liệu grounding hoặc chọn model context lớn hơn**.

📚 **Tài liệu Salesforce:** [Trailhead: Create and Ground Prompt Templates](https://trailhead.salesforce.com/content/learn/modules/prompt-builder-basics/create-and-ground-prompt-templates) · [Developer Guide: Get Started with Prompt Builder](https://developer.salesforce.com/docs/ai/agentforce/guide/get-started-prompt-builder.html)

Nguồn: [VCEHome](https://www.vcehome.com/exam/agentforce-specialist.html) Q22, [CertSteps](https://www.certsteps.com/exams/Salesforce/agentforce-specialist/test/) Q8

---

### **Question 136**
**Câu hỏi:**
Universal Containers has an active standard email prompt template that does not fully deliver on the business requirements.
Which steps should an Agentforce Specialist take to use the content of the standard prompt email template in question and customize it to fully meet the business requirements?

**Các phương án:**
* **A.** Save as New Template and edit as needed.
* **B.** Clone the existing template and modify as needed.
* **C.** Save as New Version and edit as needed.

**Đáp án đúng:** **A. Save as New Template and edit as needed.**

**Giải thích:**
The standard email prompt template is active, and UC needs customized content based on it. Save as New Template creates a separate template from that starting point, which the specialist can then edit to meet the business requirements. This gives UC an editable version while retaining the existing standard template as the source of its initial content.

**Giải thích (Tiếng Việt):**
**Câu hỏi đang hỏi gì:** Có một **email prompt template chuẩn** đang active nhưng chưa đáp ứng đủ yêu cầu. Muốn dùng nội dung của nó làm cơ sở để tuỳ chỉnh. Làm thế nào.

**Vì sao chọn “Save as New Template rồi chỉnh sửa”:**
- Template chuẩn do Salesforce cung cấp **không sửa được**. Trong Prompt Builder, dùng **Save as New Template** để tạo một bản sao thành template tuỳ chỉnh của bạn, rồi chỉnh tuỳ ý.

**Vì sao loại các phương án khác:**
- “Clone template”: Prompt Builder không có nút Clone cho việc này; tên chức năng đúng là Save as New Template.
- “Save as New Version”: version mới vẫn thuộc template chuẩn — mà template chuẩn không cho sửa.

**Ghi nhớ khi thi:** sửa template **chuẩn** → **Save as New Template**; sửa template **của mình** mà giữ bản cũ → **Save as New Version**.

📚 **Tài liệu Salesforce:** [Trailhead: Review, Revise, and Save Prompt Templates](https://trailhead.salesforce.com/content/learn/modules/prompt-builder-basics/review-revise-and-repeat-testing-prompt-templates) · [Help: Prompt Builder](https://help.salesforce.com/s/articleView?language=en_US&id=sf.prompt_builder_about.htm&type=5)

Nguồn: [VCEHome](https://www.vcehome.com/exam/agentforce-specialist.html) Q30

---

### **Question 137**
**Câu hỏi:**
Which Agentforce feature ensures AI-generated emails are grounded in real-time Salesforce data?

**Các phương án:**
* **A.** AI-generated Drafts
* **B.** Record Merge Fields
* **C.** Einstein Email Composer
* **D.** Predictive Sales Emails

**Đáp án đúng:** **B. Record Merge Fields**

**Giải thích:**
Record Merge Fields insert current Salesforce record values into the prompt used to generate an email. Those values give the model timely customer context, so the draft can be grounded in the record rather than produced from generic instructions alone. Creating an AI draft does not by itself establish which Salesforce data the draft uses.

**Giải thích (Tiếng Việt):**
**Câu hỏi đang hỏi gì:** Tính năng nào đảm bảo email AI soạn được **ground trên dữ liệu Salesforce thời gian thực**.

**Vì sao chọn Record Merge Fields:**
- Merge field lấy **giá trị hiện tại** của bản ghi ngay lúc prompt được resolve, nên email luôn dùng dữ liệu mới nhất (tên khách, sản phẩm, trạng thái…).

**Vì sao loại các phương án khác:**
- AI-generated Drafts: là việc *tạo bản nháp*; bản thân nó không xác định dữ liệu grounding.
- Einstein Email Composer, Predictive Sales Emails: không phải cơ chế grounding (tên gây nhiễu).

**Ghi nhớ khi thi:** “grounded in real-time record data” → **merge field**.

📚 **Tài liệu Salesforce:** [Trailhead: Create and Ground Prompt Templates](https://trailhead.salesforce.com/content/learn/modules/prompt-builder-basics/create-and-ground-prompt-templates)

Nguồn: [VCEHome](https://www.vcehome.com/exam/agentforce-specialist.html) Q32

---

### **Question 138**
**Câu hỏi:**
In Salesforce AI, what is the function of a grounding object in Prompt Builder?

**Các phương án:**
* **A.** Providing contextual data for AI prompts
* **B.** Enhancing the security of AI-generated responses
* **C.** Storing AI-generated content
* **D.** Managing AI permissions for users

**Đáp án đúng:** **A. Providing contextual data for AI prompts**

**Giải thích:**
A prompt needs relevant facts when its output should reflect Salesforce data. A grounding object provides contextual data to the prompt so the generated response can use information tied to the current task. Its purpose is to supply that context, rather than to store the resulting text.

**Giải thích (Tiếng Việt):**
**Câu hỏi đang hỏi gì:** Chức năng của **grounding object** trong Prompt Builder là gì.

**Vì sao chọn “cung cấp dữ liệu ngữ cảnh cho prompt”:**
- Grounding object (ví dụ object Account của template) là nguồn dữ liệu mà prompt dựa vào: field, related list, snapshot của bản ghi. Nhờ đó câu trả lời gắn với dữ liệu thực tế của doanh nghiệp, giảm bịa đặt.

**Vì sao loại các phương án khác:**
- “Tăng bảo mật cho câu trả lời”: bảo mật thuộc Trust Layer và quyền của user.
- “Lưu nội dung AI sinh ra”: lưu kết quả là việc của field (Field Generation) hoặc flow.
- “Quản lý quyền AI của user”: thuộc permission set.

**Ghi nhớ khi thi:** grounding = **đưa ngữ cảnh/dữ liệu thật vào prompt**.

📚 **Tài liệu Salesforce:** [Trailhead: Create and Ground Prompt Templates](https://trailhead.salesforce.com/content/learn/modules/prompt-builder-basics/create-and-ground-prompt-templates)

Nguồn: [VCEHome](https://www.vcehome.com/exam/agentforce-specialist.html) Q41

---

### **Question 139**
**Câu hỏi:**
Universal Containers (UC) wants to offer personalized service experiences and reduce agent handling time with AI-generated email responses, grounded in Knowledge base.
Which AI capability should UC use?

**Các phương án:**
* **A.** Einstein Email Replies
* **B.** Einstein Service Replies for Email
* **C.** Einstein Generative Service Replies for Email

**Đáp án đúng:** **B. Einstein Service Replies for Email**

**Giải thích:**
Einstein Service Replies for Email addresses the email channel directly: it generates a service reply using relevant Knowledge information as grounding. That gives an agent a personalized draft tied to the customer's issue, reducing the writing effort during handling. The Knowledge grounding is the link between the approved service content and the generated response.

**Giải thích (Tiếng Việt):**
**Câu hỏi đang hỏi gì:** UC muốn trải nghiệm dịch vụ cá nhân hoá và giảm thời gian xử lý bằng **email trả lời do AI soạn, ground trên knowledge base**. Dùng khả năng nào.

**Vì sao chọn Einstein Service Replies for Email:**
- Đây là tính năng Service Replies cho kênh **email**: soạn bản nháp trả lời email của khách bằng generative AI, ground trên **bài Knowledge** và dữ liệu case. Nhân viên chỉ cần xem, chỉnh và gửi.
- Được bật trong Service Setup (Einstein Service Replies for Email).

**Vì sao loại các phương án khác:**
- Einstein Email Replies, Einstein Generative Service Replies for Email: không phải tên tính năng đúng.

**Ghi nhớ khi thi:** tên chuẩn: **Einstein Service Replies** (chat/messaging) và **Einstein Service Replies for Email**.

📚 **Tài liệu Salesforce:** [Trailhead: Configure Einstein Service Replies](https://trailhead.salesforce.com/content/learn/projects/customer-service-replies-and-work-summaries/configure-einstein-service-replies)

Nguồn: [VCEHome](https://www.vcehome.com/exam/agentforce-specialist.html) Q44

---

### **Question 140**
**Câu hỏi:**
What is the correct process to leverage Prompt Builder in a Salesforce org?

**Các phương án:**
* **A.** Select the appropriate prompt template type to use, select one of Salesforce's standard prompts, determine the object to associate the prompt, select a record to validate against, and associate the prompt to an action.
* **B.** Select the appropriate prompt template type to use, develop the prompt within the prompt workspace, select resources to dynamically insert CRM-derived grounding data, pick the model to use, and test and validate the generated responses.
* **C.** Enable the target object for generative prompting, develop the prompt within the prompt workspace, select records to fine-tune and ground the response, enable the Trust Layer, and associate the prompt to an action.

**Đáp án đúng:** **B. Select the appropriate prompt template type to use, develop the prompt within the prompt workspace, select resources to dynamically insert CRM-derived grounding data, pick the model to use, and test and validate the generated responses.**

**Giải thích:**
Prompt Builder begins with a template type suited to the intended output, followed by instructions written in the prompt workspace. Resources dynamically insert CRM-derived grounding data, and the specialist then picks the model and validates the generated responses. Selecting a standard prompt or manually enabling the Trust Layer is not the described process.

**Giải thích (Tiếng Việt):**
**Câu hỏi đang hỏi gì:** Quy trình đúng để dùng **Prompt Builder** trong org.

**Vì sao chọn “chọn loại template → viết prompt trong workspace → chọn resource để chèn dữ liệu CRM → chọn model → test và kiểm tra kết quả”:**
- Đây đúng thứ tự làm việc trong Prompt Builder: chọn **template type** (Sales Email, Field Generation, Record Summary, Flex), soạn **instruction**, chèn **resource** (merge field, related list, flow, Apex, retriever), chọn **model**, rồi **preview** với bản ghi mẫu để kiểm tra trước khi kích hoạt.

**Vì sao loại các phương án khác:**
- Phương án có “chọn một prompt chuẩn của Salesforce”: không bắt buộc dùng prompt chuẩn; và thiếu bước grounding/chọn model.
- Phương án có “bật object cho generative prompting, chọn bản ghi để fine-tune, bật Trust Layer”: không có thao tác “bật object”, không fine-tune bằng bản ghi; Trust Layer không phải bước trong quy trình viết template.

**Ghi nhớ khi thi:** Prompt Builder: **type → instruction → resources → model → preview → activate**.

📚 **Tài liệu Salesforce:** [Help: Prompt Builder](https://help.salesforce.com/s/articleView?language=en_US&id=sf.prompt_builder_about.htm&type=5) · [Trailhead: Create and Ground Prompt Templates](https://trailhead.salesforce.com/content/learn/modules/prompt-builder-basics/create-and-ground-prompt-templates)

Nguồn: [VCEHome](https://www.vcehome.com/exam/agentforce-specialist.html) Q45

---

### **Question 141**
**Câu hỏi:**
Amid their busy schedules, sales reps at Universal Containers dedicate time to follow up with prospects and existing clients via email regarding renewals or new deals. They spend many hours throughout the week reviewing past communications and details about their customers before performing their outreach.
Which standard Agent action helps sales reps draft personalized emails to prospects by generating text based on previous successful communications?

**Các phương án:**
* **A.** Agent Action: Summarize Record
* **B.** Agent Action: Find Similar Opportunities
* **C.** Agent Action: Draft or Revise Sales Email

**Đáp án đúng:** **C. Agent Action: Draft or Revise Sales Email**

**Giải thích:**
The reps need help producing personalized outreach, using prior successful communications as context for a new message. Draft or Revise Sales Email is the standard Agent action directed at creating or improving that email text. Summarizing a record or finding similar opportunities addresses related research tasks, but neither is the requested email drafting action.

**Giải thích (Tiếng Việt):**
**Câu hỏi đang hỏi gì:** Sales rep mất nhiều giờ xem lại lịch sử trao đổi trước khi gửi email follow-up. Standard agent action nào giúp **soạn email cá nhân hoá** dựa trên các lần trao đổi trước.

**Vì sao chọn Draft or Revise Sales Email:**
- Đây là standard action của Agentforce for Sales để **soạn mới hoặc chỉnh sửa** email bán hàng, dùng dữ liệu của bản ghi và ngữ cảnh trao đổi để cá nhân hoá.

**Vì sao loại các phương án khác:**
- Summarize Record: tóm tắt bản ghi — giúp tìm hiểu nhanh nhưng không soạn email.
- Find Similar Opportunities: tìm deal tương tự để tham khảo, không soạn email.

**Ghi nhớ khi thi:** soạn email trong agent → **Draft or Revise Sales Email**.

📚 **Tài liệu Salesforce:** [Help: Standard Agent Action Reference](https://help.salesforce.com/s/articleView?language=en_US&id=sf.copilot_actions_ref.htm&type=5) · [Trailhead: Agentforce Actions for Sellers](https://trailhead.salesforce.com/content/learn/modules/einstein-copilot-sales-actions-for-sellers-quick-look/maximize-sales-performance-with-einstein-copilot-actions)

Nguồn: [VCEHome](https://www.vcehome.com/exam/agentforce-specialist.html) Q46

---

### **Question 142**
**Câu hỏi:**
Coral Cloud Resorts needs to ensure its booking agent executes actions in a specific sequence: first retrieve available sessions, then verify customer eligibility, and finally create the booking. The current implementation allows the large language model (LLM) to execute these actions in any order, causing booking failures.
Which approach should an AgentForce Specialist implement?

**Các phương án:**
* **A.** Write comprehensive topic instructions detailing the exact sequence of actions using numbered steps and explicit ordering requirements for the reasoning engine to follow during booking workflows.
* **B.** Create custom variables that store completion status for each step, then implement conditional filters on subsequent actions requiring previous variables to be populated, ensuring deterministic execution order.
* **C.** Configure topic, classification description, and action instructions with priority levels and sequence indicators to guide the reasoning engine in selecting the correct order.

**Đáp án đúng:** **B. Create custom variables that store completion status for each step, then implement conditional filters on subsequent actions requiring previous variables to be populated, ensuring deterministic execution order.**

**Giải thích:**
Ordering steps in topic instructions (A, C) only guides the reasoning engine, so the LLM can still run actions out of order. Storing each step's completion status in custom variables and adding conditional filters on the next actions makes the execution order deterministic: an action is only available after the previous step has completed.

**Giải thích (Tiếng Việt):**
**Câu hỏi đang hỏi gì:** Agent đặt chỗ phải chạy action theo **đúng thứ tự**: lấy suất còn trống → kiểm tra điều kiện của khách → tạo booking. Hiện LLM chạy lộn xộn gây lỗi. Nên làm gì.

**Vì sao chọn “tạo custom variable lưu trạng thái hoàn thành từng bước, đặt filter cho action sau yêu cầu biến của bước trước đã có giá trị”:**
- Ví dụ: action lấy suất trống gán `sessionsRetrieved = true`; action kiểm tra điều kiện chỉ khả dụng khi `sessionsRetrieved = true` và gán `isEligible`; action tạo booking chỉ khả dụng khi `isEligible = true`.
- Action chưa đủ điều kiện thì **không hiện** với LLM, nên LLM *không thể* chạy sai thứ tự → deterministic.

**Vì sao loại các phương án khác:**
- “Viết topic instruction chi tiết theo các bước đánh số”: vẫn chỉ là hướng dẫn; LLM có thể bỏ qua hoặc làm sai — chính là vấn đề hiện tại.
- “Gán mức ưu tiên và chỉ báo thứ tự trong topic, classification description, action instruction”: vẫn là văn bản cho LLM đọc, không cưỡng chế được.

**Ghi nhớ khi thi:** “deterministic order” → **variables + filters** (hoặc `run` trong Agent Script); instruction chỉ là gợi ý.

📚 **Tài liệu Salesforce:** [Developer Blog: Control Agent Access and Decision-Making with Variables and Filters](https://developer.salesforce.com/blogs/2025/04/control-agent-access-and-decision-making-with-variables-and-filters) · [Agentforce: Levels of Determinism](https://www.salesforce.com/uk/agentforce/levels-of-determinism/)

✅ **Đã sửa đáp án** (tin cậy: Trung bình–cao): Bản Link6 ghi đáp án A (topic instructions đánh số) – không deterministic.

Nguồn: [VCEHome](https://www.vcehome.com/exam/agentforce-specialist.html) Q49 (ghi sai đáp án)

---

### **Question 143**
**Câu hỏi:**
Universal Containers wants to automatically populate the Description field on the Account object.
Which prompt template type should be used?

**Các phương án:**
* **A.** Sales Email
* **B.** Flex
* **C.** Field Generation

**Đáp án đúng:** **C. Field Generation**

**Giải thích:**
The requested output belongs in a specific Salesforce field: Description on Account. Field Generation is the prompt template type for producing content to populate a record field. It aligns the generated text with that field-level task rather than producing an email or a general flexible response.

**Giải thích (Tiếng Việt):**
**Câu hỏi đang hỏi gì:** UC muốn **tự động điền field Description** của Account. Dùng loại prompt template nào.

**Vì sao chọn Field Generation:**
- Field Generation sinh nội dung cho **một field cụ thể** trên bản ghi. Gắn template vào field Description trên trang Account (Dynamic Forms), hoặc gọi template từ flow để điền tự động.

**Vì sao loại các phương án khác:**
- Sales Email: soạn email, không điền field.
- Flex: template đa dụng với input tự định nghĩa; không phải loại chuyên để điền field trên trang bản ghi.

**Ghi nhớ khi thi:** điền field → **Field Generation**.

📚 **Tài liệu Salesforce:** [Trailhead: Build a Field Generation Prompt Template](https://trailhead.salesforce.com/content/learn/modules/prompt-builder-basics/build-a-field-generation-prompt-template)

Nguồn: [VCEHome](https://www.vcehome.com/exam/agentforce-specialist.html) Q54

---

### **Question 144**
**Câu hỏi:**
In addition to Recipient and Sender, which object should An Agentforce utilize for inserting merge fields into a Sales email template prompt?

**Các phương án:**
* **A.** Recipient Opportunities
* **B.** Recipient Account
* **C.** User Organization

**Đáp án đúng:** **B. Recipient Account**

**Giải thích:**
Recipient and Sender identify the people involved in the Sales email, but the prompt also needs business context associated with the recipient. Recipient Account supplies that account context as a merge field source. It lets the generated email incorporate information about the recipient's account alongside the recipient and sender details.

**Giải thích (Tiếng Việt):**
**Câu hỏi đang hỏi gì:** Ngoài **Recipient** và **Sender**, object nào được dùng để chèn merge field vào Sales Email prompt template.

**Vì sao chọn Recipient Account:**
- Sales Email template có sẵn các nguồn ngữ cảnh: người nhận (Contact/Lead), người gửi (User), và **account của người nhận** (với Contact). Có thể thêm một bản ghi liên quan khác (ví dụ opportunity) tuỳ cấu hình.
- Recipient Account giúp email nhắc tới thông tin công ty của khách (ngành, quy mô…).

**Vì sao loại các phương án khác:**
- Recipient Opportunities: không phải nguồn merge field chuẩn dưới tên này.
- User Organization: không phải nguồn ngữ cảnh của Sales Email template.

**Ghi nhớ khi thi:** Sales Email template: **Recipient, Sender, Recipient Account** (+ bản ghi liên quan).

📚 **Tài liệu Salesforce:** [Trailhead: Create and Ground Prompt Templates](https://trailhead.salesforce.com/content/learn/modules/prompt-builder-basics/create-and-ground-prompt-templates) · [Help: Prompt Builder](https://help.salesforce.com/s/articleView?language=en_US&id=sf.prompt_builder_about.htm&type=5)

Nguồn: [VCEHome](https://www.vcehome.com/exam/agentforce-specialist.html) Q59

---

### **Question 145**
**Câu hỏi:**
Universal Containers (UC) wants to assess Salesforce's generative features but has concerns over its company data being exposed to third-party large language models (LLMs). Specifically, UC wants the following capabilities to be part of Einstein's generative AI service.
- No data is used for LLM training or product improvements by third-party LLMs.
- No data is retained outside of UC's Salesforce org.
- The data sent cannot be accessed by the LLM provider.

Which property of the Einstein Trust Layer should the Agentforce Specialist highlight to UC that addresses these requirements?

**Các phương án:**
* **A.** Prompt Defense
* **B.** Zero-Data Retention Policy
* **C.** Data Masking

**Đáp án đúng:** **B. Zero-Data Retention Policy**

**Giải thích:**
The Zero-Data Retention Policy addresses the handling of data sent to a third-party LLM: it is not kept outside the org for later training or product improvement. That retention boundary matches the company's concern about persistent exposure of its data. Prompt Defense addresses hostile instructions, while masking changes sensitive values before processing.

**Giải thích (Tiếng Việt):**
**Câu hỏi đang hỏi gì:** UC lo dữ liệu bị lộ cho **LLM bên thứ ba**, cụ thể: không dùng dữ liệu để huấn luyện/cải tiến model; không lưu dữ liệu bên ngoài Salesforce; nhà cung cấp LLM không truy cập được dữ liệu. Tính chất nào của Trust Layer đáp ứng.

**Vì sao chọn chính sách Zero Data Retention:**
- Salesforce có thoả thuận **Zero Data Retention** với các nhà cung cấp LLM: prompt và phản hồi **không được lưu** ở phía nhà cung cấp, **không dùng để huấn luyện**, và bị xoá sau khi xử lý xong.
- Ba yêu cầu trong đề đều xoay quanh việc dữ liệu “ở lại” phía nhà cung cấp — đúng phạm vi của ZDR.

**Vì sao loại các phương án khác:**
- Prompt Defense: chống jailbreak và prompt injection.
- Data Masking: che dữ liệu nhạy cảm trước khi gửi — hữu ích nhưng không phải cam kết về việc lưu trữ hay huấn luyện ở phía nhà cung cấp.

**Ghi nhớ khi thi:** “no training, no retention by LLM provider” → **Zero Data Retention**.

📚 **Tài liệu Salesforce:** [Help: Einstein Trust Layer](https://help.salesforce.com/s/articleView?language=en_US&id=ai.generative_ai_trust_layer.htm&type=5) · [Trailhead: Meet the Einstein Trust Layer](https://trailhead.salesforce.com/content/learn/modules/the-einstein-trust-layer/meet-the-einstein-trust-layer)

Nguồn: [VCEHome](https://www.vcehome.com/exam/agentforce-specialist.html) Q70

---

### **Question 146**
**Câu hỏi:**
An Agentforce Specialist created a Field Generation prompt template.
What should the Agentforce Specialist do to expose the template to the user?

**Các phương án:**
* **A.** Use a screen flow to associate the Field Generation prompt template.
* **B.** Associate the template with the form field on the Lightning page.
* **C.** Call a template using an autolaunched flow.

**Đáp án đúng:** **B. Associate the template with the form field on the Lightning page.**

**Giải thích:**
The Field Generation prompt template is specifically designed to enable generative AI within the context of a Salesforce record field. To expose this functionality to an end-user, the Agentforce Specialist must associate the template with the form field on the Lightning page (via Lightning App Builder). Once associated, an Einstein icon (or "Generate" button) appears next to the field on the record page, allowing the user to click it to run the prompt and populate the field. Options A and C (using Flows) automate content generation but do not expose the template for direct on-demand user interaction.

**Giải thích (Tiếng Việt):**
**Câu hỏi đang hỏi gì:** Đã tạo Field Generation template. Làm sao để **người dùng thấy và dùng được** template.

**Vì sao chọn “gắn template với field trên Lightning page”:**
- Trong Lightning App Builder, mở record page (Dynamic Forms), chọn field và gán prompt template ở thuộc tính của field. Khi đó field có biểu tượng ✨; người dùng bấm vào để sinh nội dung, xem lại rồi lưu.

**Vì sao loại các phương án khác:**
- “Dùng screen flow để gắn template”: flow có thể gọi template, nhưng không phải cách “expose” Field Generation cho người dùng ngay trên field.
- “Gọi template bằng autolaunched flow”: dùng để tự động hoá chạy nền, người dùng không tương tác.

**Ghi nhớ khi thi:** expose Field Generation → **gán vào field trên Lightning page (Dynamic Forms)**.

📚 **Tài liệu Salesforce:** [Trailhead: Build a Field Generation Prompt Template](https://trailhead.salesforce.com/content/learn/modules/prompt-builder-basics/build-a-field-generation-prompt-template)

Nguồn: [CertSteps](https://www.certsteps.com/exams/Salesforce/agentforce-specialist/test/) Q7

---

### **Question 147**
**Câu hỏi:**
The Agentforce Specialist for Coral Cloud Resorts wants to create an agent that will automate the resolution of a large portion of guest complaints related to their vacation experiences. The agent will be able to offer upgrades, hotel credit, and other complimentary options. The agent will also be in charge of escalating the case to a human when a guest has suffered a major disruption (such as cancellation).
Following Salesforce best practices, which type of agent should the Agentforce Specialist create?

**Các phương án:**
* **A.** Sales Agent with a Flex prompt template
* **B.** Custom Agent with a Flex prompt template
* **C.** Service Agent with a Flex prompt template

**Đáp án đúng:** **C. Service Agent with a Flex prompt template**

**Giải thích:**
The AgentForce for Service Implementation Guide confirms that when automating customer service and complaint resolution, the correct solution is a Service Agent. Service Agents handle customer inquiries, complaints, and issue resolution workflows, including automating actions such as offering credits, applying upgrades, and escalating severe cases to human support. Flex prompt templates are recommended for these scenarios as they allow contextual control and personalization. Option A (Sales Agent) focuses on sales-related tasks. Option B (Custom Agent) lacks the pre-built integrations designed for service workflows.

**Giải thích (Tiếng Việt):**
**Câu hỏi đang hỏi gì:** Coral Cloud muốn agent **tự xử lý phần lớn khiếu nại** của khách (tặng nâng hạng, credit…) và **chuyển cho người** khi khách gặp sự cố lớn. Theo best practice nên tạo loại agent nào.

**Vì sao chọn “Service Agent với Flex prompt template”:**
- Đây là nghiệp vụ **chăm sóc khách hàng** bên ngoài: giải quyết khiếu nại, đề xuất bồi thường, escalation sang nhân viên — đúng phạm vi của **Agentforce Service Agent** (có sẵn kênh messaging, escalation qua Omni-Channel, agent user cho khách bên ngoài).
- Flex template giúp tạo nội dung linh hoạt (ví dụ soạn đề xuất bồi thường phù hợp từng trường hợp).

**Vì sao loại các phương án khác:**
- Sales Agent: dành cho nghiệp vụ bán hàng.
- Custom Agent: dựng từ đầu, không có sẵn các thành phần cho dịch vụ khách hàng; không phải lựa chọn best practice khi đã có Service Agent.

**Ghi nhớ khi thi:** khách bên ngoài, hỗ trợ, khiếu nại, escalation → **Service Agent**.

📚 **Tài liệu Salesforce:** [Trailhead: Create a Service Agent with Agentforce Builder](https://trailhead.salesforce.com/content/learn/modules/quick-start-assemble-a-service-agent-with-agentforce-builder/build-with-agentforce-builder) · [Trailhead: Explore Agentforce Agents](https://trailhead.salesforce.com/content/learn/modules/agentforce-agents-quick-look/discover-agentforce-agents)

Nguồn: [CertSteps](https://www.certsteps.com/exams/Salesforce/agentforce-specialist/test/) Q11

---

### **Question 148**
**Câu hỏi:**
An Agentforce Specialist is assisting Universal Containers with troubleshooting an agent. The Agentforce Specialist notices that the agent is not using topic actions in the desired sequence, causing inconsistent outcomes.
Which technique should the Agentforce Specialist recommend to ensure deterministic control over the order in which actions are executed?

**Các phương án:**
* **A.** Specify the large language model (LLM) provider and version.
* **B.** Specify custom variables and filters.
* **C.** Specify the order of actions.

**Đáp án đúng:** **B. Specify custom variables and filters.**

**Giải thích:**
Writing the action order into instructions still leaves the decision to the LLM, so it is not deterministic. For deterministic control, store each step's state in custom variables (set from action outputs) and add filters (available when conditions) so later actions are only available after earlier steps complete. In Agent Script, run can also chain mandatory actions.

**Giải thích (Tiếng Việt):**
**Câu hỏi đang hỏi gì:** Agent không dùng các action của topic theo **thứ tự mong muốn**. Kỹ thuật nào đảm bảo **kiểm soát deterministic** thứ tự thực thi.

**Vì sao chọn “dùng custom variable và filter”:**
- Action bước trước gán giá trị vào custom variable; action bước sau có filter yêu cầu biến đó đã có giá trị đúng. LLM chỉ thấy action khi đủ điều kiện, nên thứ tự được hệ thống cưỡng chế.
- (Trong Agent Script còn có `run` để chuỗi action bắt buộc.)

**Vì sao loại các phương án khác:**
- “Chỉ định nhà cung cấp và phiên bản LLM”: model khác vẫn có thể chọn sai thứ tự; không deterministic.
- “Chỉ định thứ tự action” (bằng instruction): vẫn là chỉ dẫn cho LLM, không cưỡng chế được.

**Ghi nhớ khi thi:** thứ tự/điều kiện bắt buộc → **variables + filters**.

📚 **Tài liệu Salesforce:** [Developer Blog: Control Agent Access and Decision-Making with Variables and Filters](https://developer.salesforce.com/blogs/2025/04/control-agent-access-and-decision-making-with-variables-and-filters) · [Agentforce: Levels of Determinism](https://www.salesforce.com/uk/agentforce/levels-of-determinism/)

✅ **Đã sửa đáp án** (tin cậy: Trung bình): Bản Link7 ghi đáp án C ("Specify the order of actions") – chỉ là chỉ dẫn cho LLM, không deterministic.

Nguồn: [CertSteps](https://www.certsteps.com/exams/Salesforce/agentforce-specialist/test/) Q12 (ghi sai đáp án)

---

### **Question 149**
**Câu hỏi:**
What is one key purpose of action instructions when creating a custom agent action in Agentforce?

**Các phương án:**
* **A.** Action instructions help the reasoning engine decide which action to use.
* **B.** Action instructions define the temperature of the large language model (LLM) powering the Reasoning Engine.
* **C.** Action instructions tell the user how to call this action in a conversation.

**Đáp án đúng:** **A. Action instructions help the reasoning engine decide which action to use.**

**Giải thích:**
Action instructions serve as the directive text that informs the Reasoning Engine about when and how to invoke a specific action. Clear, concise instructions improve the LLM's accuracy in mapping user intent to the correct action. Option B is incorrect — the temperature parameter is defined at the system or configuration level, not within action instructions. Option C is incorrect — action instructions are for the reasoning engine, not for end users.

**Giải thích (Tiếng Việt):**
**Câu hỏi đang hỏi gì:** Mục đích chính của **action instructions** khi tạo custom agent action.

**Vì sao chọn “giúp reasoning engine quyết định dùng action nào”:**
- Reasoning engine đọc instruction của từng action để biết action làm gì, khi nào nên dùng, cần input gì. Instruction càng rõ và phân biệt được với action khác thì agent chọn càng đúng.

**Vì sao loại các phương án khác:**
- “Định nghĩa temperature của LLM”: temperature là tham số của model, không nằm trong action instruction.
- “Cho người dùng biết cách gọi action”: instruction dành cho LLM, người dùng không thấy.

**Ghi nhớ khi thi:** instruction = **mô tả cho LLM để chọn action**.

📚 **Tài liệu Salesforce:** [Agentforce Guide: Reasoning, Subagents, Instructions, and Actions](https://www.salesforce.com/agentforce/legacy-guide/) · [Help: Standard Agent Action Reference](https://help.salesforce.com/s/articleView?language=en_US&id=sf.copilot_actions_ref.htm&type=5)

Nguồn: [CertSteps](https://www.certsteps.com/exams/Salesforce/agentforce-specialist/test/) Q21

---

### **Question 150**
**Câu hỏi:**
A service manager wants to use Salesforce Prompt Builder to help agents summarize customer case notes after a support call. The summary should:
* Capture the customer's issue, troubleshooting steps taken, and next actions.
* Be no longer than five sentences.
* Use plain language (no technical jargon).
If no next action is identified, the summary should explicitly state "No next action required."
Which prompt template follows Salesforce prompt design best practices?

**Các phương án:**
* **A.** Role: You are an experienced support agent. Task: Summarize the case notes. Context: Include customer issue, troubleshooting steps, and next actions. Constraints: Limit to 5 sentences, use plain language, and if no next action is found, state "No next action". Format: Use numbered sentences for clarity.
* **B.** Role: You are a support agent writing a case summary. Task: Provide a professional summary of the issue and troubleshooting steps. Context: Include customer issue, steps taken, and next actions if available. Constraints: No strict sentence limit, but use plain language. If no next action is found, leave it out. Format: Use paragraphs for readability.
* **C.** Role: You are a case documentation assistant. Task: Write a summary of the support call. Context: Always describe the customer issue, troubleshooting, and resolution details. Constraints: The summary should be comprehensive and professional, but there is no limit on length or language style. Format: Use complete sentences in a narrative style.

**Đáp án đúng:** **A. Role: You are an experienced support agent. Task: Summarize the case notes. Context: Include customer issue, troubleshooting steps, and next actions. Constraints: Limit to 5 sentences, use plain language, and if no next action is found, state "No next action". Format: Use numbered sentences for clarity.**

**Giải thích:**
According to the Salesforce Prompt Builder Best Practices Guide, an effective prompt must include Role, Task, Context, Constraints, and Format clearly defined — a structure known as the RTCCF model. The documentation explains: "Prompts should specify the assistant's role, define a clear task, include context and constraints, and provide output format instructions to ensure predictable and high-quality responses."
Option A follows this framework precisely. It defines: Role (experienced support agent), Task (summarizing case notes), Context (customer issue, troubleshooting steps, next actions), Constraints (limit of 5 sentences, plain language, include "No next action required" if applicable), Format (numbered sentences for clarity). Options B and C omit critical prompt design elements such as strict constraints or output formatting and therefore do not align with Salesforce's prompt design standard.

**Giải thích (Tiếng Việt):**
**Câu hỏi đang hỏi gì:** Cần template tóm tắt ghi chú case: nêu vấn đề, các bước đã làm, việc tiếp theo; **tối đa 5 câu**; **ngôn ngữ đơn giản**; nếu không có việc tiếp theo thì ghi rõ “No next action required”. Template nào theo đúng best practice.

**Vì sao chọn phương án có Role là nhân viên hỗ trợ giàu kinh nghiệm, giới hạn 5 câu, ngôn ngữ đơn giản, ghi “No next action” khi không có, định dạng câu đánh số:**
- Có đủ 5 thành phần của prompt tốt: **Role, Task, Context, Constraints, Format**.
- Ràng buộc khớp **từng yêu cầu** của đề: giới hạn 5 câu, plain language, và xử lý trường hợp không có next action.

**Vì sao loại các phương án khác:**
- Phương án “không giới hạn số câu, nếu không có next action thì bỏ qua”: vi phạm hai yêu cầu (giới hạn 5 câu và phải ghi rõ khi không có next action).
- Phương án “đầy đủ, chuyên nghiệp, không giới hạn độ dài hay văn phong”: trái yêu cầu ngắn gọn, ngôn ngữ đơn giản; còn đòi “resolution details” thay vì next action.

**Ghi nhớ khi thi:** chọn prompt có **ràng buộc khớp đúng từng yêu cầu** của đề (độ dài, văn phong, trường hợp ngoại lệ).

📚 **Tài liệu Salesforce:** [Trailhead: Review, Revise, and Save Prompt Templates](https://trailhead.salesforce.com/content/learn/modules/prompt-builder-basics/review-revise-and-repeat-testing-prompt-templates) · [Trailhead: Create and Ground Prompt Templates](https://trailhead.salesforce.com/content/learn/modules/prompt-builder-basics/create-and-ground-prompt-templates)

Nguồn: [CertSteps](https://www.certsteps.com/exams/Salesforce/agentforce-specialist/test/) Q35

---

### **Question 151**
**Câu hỏi:**
Universal Containers (UC) needs to create a custom prompt template that can be called from a Lightning web component.
Which prompt template type should UC create?

**Các phương án:**
* **A.** Field Generation
* **B.** Sales Email
* **C.** Flex

**Đáp án đúng:** **C. Flex**

**Giải thích:**
The AgentForce Developer Integration Guide specifies that Flex prompt templates are the correct type for custom or embedded integrations, such as invoking a prompt from a Lightning Web Component (LWC). Flex templates are designed for general-purpose use cases and can be called programmatically via Apex, Flow, or LWC APIs. They offer flexible input and output structures, allowing developers to integrate AgentForce reasoning into custom applications and UI components. Option A (Field Generation) is used to populate or update Salesforce fields, not for external invocation. Option B (Sales Email) is specific to generating pre-formatted communication messages and cannot be invoked directly from LWCs.

**Giải thích (Tiếng Việt):**
**Câu hỏi đang hỏi gì:** Cần một prompt template tuỳ chỉnh có thể **được gọi từ Lightning Web Component**. Tạo loại nào.

**Vì sao chọn Flex:**
- Flex template có **input tự định nghĩa** và không gắn với một vị trí giao diện cụ thể, nên phù hợp để gọi từ code: LWC gọi Apex, Apex dùng ConnectApi (hoặc Connect REST API) để resolve template và nhận kết quả.

**Vì sao loại các phương án khác:**
- Field Generation: gắn với field trên record page, dùng qua biểu tượng ✨ — không phải loại dành cho gọi từ LWC tuỳ chỉnh.
- Sales Email: gắn với email composer và ngữ cảnh người gửi/nhận.

**Ghi nhớ khi thi:** dùng template trong code/giao diện tuỳ chỉnh → **Flex**.

📚 **Tài liệu Salesforce:** [Developer Blog: Invoke Prompt Templates from Flow, Apex, or the REST API](https://developer.salesforce.com/blogs/2024/04/invoke-prompt-templates-from-flow-apex-or-the-rest-api) · [Trailhead: Build a Flex Prompt Template](https://trailhead.salesforce.com/content/learn/projects/quick-start-create-prompt-builder-flex-template/build-a-flex-prompt-template)

Nguồn: [CertSteps](https://www.certsteps.com/exams/Salesforce/agentforce-specialist/test/) Q61

---

### **Question 152**
**Câu hỏi:**
Universal Containers needs to restrict access to refund processing actions so only customers with Active account status can initiate refunds.
How should an Agentforce Specialist apply the restriction deterministically?

**Các phương án:**
* **A.** Create a Flex Prompt Template that has instructions to check for account status.
* **B.** Create a context variable for the account status field and apply a conditional filter AccountStatus equals "Active" to refund actions.
* **C.** Include step-by-step instructions at the topic level and action level explaining the rules and examples.

**Đáp án đúng:** **B. Create a context variable for the account status field and apply a conditional filter AccountStatus equals "Active" to refund actions.**

**Giải thích:**
According to the AgentForce Action Orchestration and Control Logic Guide, deterministic restrictions on action execution should be implemented using context variables and conditional filters. By creating a context variable (e.g., AccountStatus) that pulls the customer's current status and applying a conditional filter that limits execution to cases where AccountStatus = "Active", the refund action can be programmatically restricted. This ensures the agent can only trigger the refund flow when conditions are met, providing both consistency and governance over sensitive actions. Option A (prompt instructions) is non-deterministic — the LLM might ignore or misinterpret instructions. Option C (text-based rules) adds guidance but not enforcement. Only filters guarantee deterministic enforcement.

**Giải thích (Tiếng Việt):**
**Câu hỏi đang hỏi gì:** Chỉ cho phép khách có **account Active** được hoàn tiền; phải cưỡng chế một cách **deterministic**.

**Vì sao chọn “tạo context variable cho field trạng thái account và áp filter AccountStatus = Active lên các action hoàn tiền”:**
- Biến lấy giá trị trạng thái account từ dữ liệu phiên (ví dụ field trên MessagingSession hoặc từ bước xác minh).
- **Filter** trên action hoàn tiền khiến action chỉ khả dụng khi trạng thái = Active; LLM không thể gọi khi không đủ điều kiện.

**Vì sao loại các phương án khác:**
- “Flex template có instruction kiểm tra trạng thái”: vẫn dựa vào LLM tự kiểm tra → không deterministic.
- “Instruction từng bước ở topic và action kèm ví dụ”: hướng dẫn rõ hơn nhưng vẫn không cưỡng chế.

**Ghi nhớ khi thi:** giới hạn action theo dữ liệu → **variable + filter**. (Context variable là biến chỉ đọc lấy từ dữ liệu phiên; nếu giá trị đến từ output của action thì dùng custom variable.)

📚 **Tài liệu Salesforce:** [Developer Blog: Control Agent Access and Decision-Making with Variables and Filters](https://developer.salesforce.com/blogs/2025/04/control-agent-access-and-decision-making-with-variables-and-filters) · [Agent Script Reference: Variables](https://developer.salesforce.com/docs/ai/agentforce/guide/ascript-ref-variables.html)

Nguồn: [CertSteps](https://www.certsteps.com/exams/Salesforce/agentforce-specialist/test/) Q70

---

### **Question 153**
**Câu hỏi:**
Universal Containers (UC) has registered an external service and created a template-triggered prompt flow that invokes the external service to fetch data from a REST API. UC now needs to make the response data from the external service usable inside a prompt template as a merge field when the template runs.
How should UC meet this requirement?

**Các phương án:**
* **A.** Use External Service Record merge fields.
* **B.** Convert the JSON to an XML merge field.
* **C.** Use the 'Add Prompt Instructions' flow element.

**Đáp án đúng:** **C. Use the 'Add Prompt Instructions' flow element.**

**Giải thích:**
Prompt Builder has no 'External Service Record' merge field. The template-triggered prompt flow already calls the external service; use the Add Prompt Instructions element to add the response data to the flow's prompt output. The template references the flow as a resource, so the data is available in the prompt when it runs. Converting JSON to XML does not make it usable as a merge field.

**Giải thích (Tiếng Việt):**
**Câu hỏi đang hỏi gì:** UC đã đăng ký External Service và có **template-triggered prompt flow** gọi service đó để lấy dữ liệu REST. Giờ cần làm cho **response** dùng được trong prompt template khi chạy.

**Vì sao chọn element Add Prompt Instructions:**
- Trong template-triggered flow, **Add Prompt Instructions** ghi nội dung (kết hợp văn bản và các biến lấy từ response) vào output prompt của flow.
- Template tham chiếu flow như một resource, nên nội dung này xuất hiện trong prompt khi template được resolve.

**Vì sao loại các phương án khác:**
- “Dùng External Service Record merge field”: không tồn tại loại merge field này.
- “Chuyển JSON thành merge field XML”: không có cơ chế như vậy.

**Ghi nhớ khi thi:** flow → prompt: **Add Prompt Instructions**.

📚 **Tài liệu Salesforce:** [Trailhead: Add a Flow to Your Prompt Template](https://trailhead.salesforce.com/content/learn/projects/quick-start-create-prompt-builder-flex-template/add-a-flow-to-your-prompt-template)

✅ **Đã sửa đáp án** (tin cậy: Cao): Bản Link5 (B) và Link7 (A) chọn "External Service Record merge fields" – loại merge field này không tồn tại. Link6 chọn đúng C.

Nguồn: [CertSteps](https://www.certsteps.com/exams/Salesforce/agentforce-specialist/test/) Q71 (ghi sai đáp án)

---

## Data 360 Fundamentals 20%

### **Question 154**
**Câu hỏi:**
Pacific Distribution Co. is implementing a system to manage partner order support and inventory inquiries. The company needs to ensure that large documents are processed effectively to improve retrieval accuracy when agents respond to partner queries. Understanding how documents are broken down and indexed is crucial for this implementation.
What is a key characteristic of the chunking process?

**Các phương án:**
* **A.** Chunking breaks large documents into smaller units called passages.
* **B.** The chunking process returns entire documents to the large language model for processing.
* **C.** Chunking strategies are interchangeable and do not affect the retrieval process.

**Đáp án đúng:** **A. Chunking breaks large documents into smaller units called passages.**

**Giải thích:**
The correct answer is A because chunking divides large source documents into smaller retrievable units, often described as passages or chunks. This is fundamental to retrieval-augmented generation because the retriever should return only the most relevant pieces of content, not entire documents. After chunking, the content can be indexed and vectorized so semantic search can match user questions to relevant passages. Option B is wrong because sending entire documents to the model is inefficient, increases token usage, and reduces retrieval precision. Option C is wrong because chunking strategy directly affects retrieval quality; poor chunk boundaries can omit context or return noisy results. Effective chunking improves grounding accuracy by allowing the agent to retrieve focused, meaningful document segments.

**Giải thích (Tiếng Việt):**
**Câu hỏi đang hỏi gì:** Đặc điểm chính của quá trình **chunking** khi xử lý tài liệu lớn cho việc truy xuất.

**Vì sao chọn “chunking chia tài liệu lớn thành các đơn vị nhỏ gọi là passage”:**
- Trong RAG, tài liệu dài được cắt thành các đoạn nhỏ có nghĩa (chunk/passage). Mỗi chunk được vector hoá và index.
- Khi có câu hỏi, retriever chỉ trả về những chunk liên quan nhất, đưa vào prompt — tiết kiệm token và chính xác hơn so với đưa cả tài liệu.

**Vì sao loại các phương án khác:**
- “Trả cả tài liệu cho LLM xử lý”: ngược với mục đích của chunking; tốn token, dễ vượt giới hạn context, giảm độ chính xác.
- “Các chiến lược chunking hoán đổi được, không ảnh hưởng truy xuất”: sai — chunk quá nhỏ làm mất ngữ cảnh, quá lớn gây nhiễu; Data 360 có nhiều chiến lược (passage extraction, section-aware…) vì chúng cho kết quả khác nhau.

**Ghi nhớ khi thi:** chunking = **cắt nhỏ để retrieve đúng đoạn**; chiến lược chunking **ảnh hưởng trực tiếp** chất lượng RAG.

📚 **Tài liệu Salesforce:** [Help: Using Retrieval Augmented Generation](https://help.salesforce.com/s/articleView?language=en_US&id=data.c360_a_rag_overview.htm&type=5) · [Trailhead: Build a Search Index and Retriever](https://trailhead.salesforce.com/content/learn/modules/advanced-rag-with-data-360-and-agentforce/create-a-search-index-retriever-and-prompt-template)

Nguồn: [DumpsPedia](https://www.dumpspedia.com/agentforce-specialist-salesforce-certified-agentforce-specialist-ai-201-dumps.html) Q13

---

### **Question 155**
**Câu hỏi:**
Universal Containers (UC) is implementing Einstein Generative AI to improve customer insights and interactions. UC needs audit and feedback
data to be accessible for reporting purposes.
What is a consideration for this requirement?

**Các phương án:**
* **A.** Storing this data requires Data Cloud to be provisioned.
* **B.** Storing this data requires a custom object for data to be configured.
* **C.** Storing this data requires Salesforce big objects.

**Đáp án đúng:** **A. Storing this data requires Data Cloud to be provisioned.**

**Giải thích:**
UC wants audit and feedback data for Einstein Generative AI to be accessible for reporting. Let’s clarify how Salesforce handles this:
✅ Einstein Generative AI Audit & Feedback Data is:
Part of the Einstein Trust Layer Includes:
. Prompt text submitted to the LLM.
. Masking details for sensitive data.
. LLM responses.
. Toxicity detection results.
. User feedback on generated content (thumbs up/down).
Designed to help customers audit AI usage for security, compliance, and quality.
✅ Where is this audit data stored?
Audit and feedback data for Einstein Copilot and generative AI is stored in Data Cloud tables.
You must have Data Cloud provisioned to:
. Store this audit trail.
. Query it for reporting or compliance analysis.
This enables you to:
. Create reports and dashboards.
. Analyze trends in AI usage and feedback.
Hence, Option A is correct.
Why the other options are incorrect:
Option B (Custom object):
Audit and feedback data is not stored in custom objects by default.
Salesforce automatically stores it in Data Cloud.
Option C (Big objects):
Big objects are used for storing large-scale transactional or historical data.
Einstein Trust Layer audit data does not use big objects. It’s structured in Data Cloud to support analytics.
Therefore, UC must ensure:
A. Storing this data requires Data Cloud to be provisioned.
🔗 Reference
Salesforce Help — View Generative AI Audit Data
Salesforce Help — Einstein Trust Layer Overview

**Giải thích (Tiếng Việt):**
**Câu hỏi đang hỏi gì:** UC cần dữ liệu **audit và feedback** của Einstein Generative AI để làm báo cáo. Cần cân nhắc điều gì.

**Vì sao chọn “lưu dữ liệu này cần Data Cloud được provision”:**
- Audit trail (prompt, masking, toxicity, phản hồi) và feedback (người dùng thích/không thích) của Trust Layer được lưu trong **Data Cloud (Data 360)** dưới dạng DLO/DMO.
- Không có Data Cloud thì không có nơi lưu, và cũng không làm report/dashboard được. Thời gian lưu giữ trong Data 360 do bạn cấu hình.

**Vì sao loại các phương án khác:**
- “Cần cấu hình custom object”: dữ liệu audit không lưu vào custom object.
- “Cần Salesforce big objects”: không dùng big object cho dữ liệu này.

**Ghi nhớ khi thi:** audit & feedback của generative AI → **Data Cloud**.

📚 **Tài liệu Salesforce:** [Help: Einstein Trust Layer](https://help.salesforce.com/s/articleView?language=en_US&id=ai.generative_ai_trust_layer.htm&type=5) · [Trailhead: Follow the Response Journey (Trust Layer)](https://trailhead.salesforce.com/content/learn/modules/the-einstein-trust-layer/follow-the-response-journey)

Nguồn: [DumpsPedia](https://www.dumpspedia.com/agentforce-specialist-salesforce-certified-agentforce-specialist-ai-201-dumps.html) Q18, [SalesforceExams](https://www.salesforceexams.com/Agentforce-Specialist-Practice-Questions/) Q18

---

### **Question 156**
**Câu hỏi:**
A data science team has trained an XGBoost classification model for product recommendations on Databricks. The Agentforce Specialist is tasked with bringing inferences for product recommendations from this model into Data Cloud as a stand-alone data model object (DMO).
How should the Agentforce Specialist set this up?

**Các phương án:**
* **A.** Create the serving endpoint in Databricks, then configure the model using Model Builder.
* **B.** Create the serving endpoint in Einstein Studio, then configure the model using Model Builder.
* **C.** Create the serving endpoint in Databricks, then configure the model using a Python SDK connector.

**Đáp án đúng:** **A. Create the serving endpoint in Databricks, then configure the model using Model Builder.**

**Giải thích:**
To integrate inferences from an XGBoost model into Salesforce's Data Cloud as a stand-alone Data Model Object (DMO):Create the Serving Endpoint in Databricks:The serving endpoint is necessary to make the trained model available for real-time inference. Databricks provides tools to host and expose the model via an endpoint.Configure the Model Using Model Builder:After creating the endpoint, the Agentforce Specialist should configure it within Einstein Studio's Model Builder, which integrates external endpoints with Salesforce Data Cloud for processing and storing inferences as DMOs.Option B: Serving endpoints are not created in Einstein Studio; they are set up in external platforms like Databricks before integration.Option C: A Python SDK connector is not used to bring model inferences into Salesforce Data Cloud; Model Builder is the correct tool.

**Giải thích (Tiếng Việt):**
**Câu hỏi đang hỏi gì:** Team data science đã huấn luyện model XGBoost (gợi ý sản phẩm) trên **Databricks**. Muốn đưa kết quả dự đoán vào Data Cloud thành một DMO độc lập. Thiết lập thế nào.

**Vì sao chọn “tạo serving endpoint trên Databricks, rồi cấu hình model bằng Model Builder”:**
- Model nằm và chạy trên Databricks, nên **endpoint phục vụ dự đoán phải tạo ở Databricks**.
- Trong Data Cloud, dùng **Model Builder** (AI Models) để kết nối model bên ngoài (Bring Your Own Model): khai báo endpoint, map input từ dữ liệu Data Cloud, và lưu kết quả dự đoán vào DMO.

**Vì sao loại các phương án khác:**
- “Tạo serving endpoint trong Einstein Studio”: Einstein Studio không host model của Databricks; endpoint thuộc về nền tảng đang chạy model.
- “Cấu hình bằng Python SDK connector”: không phải cách chuẩn để đưa dự đoán vào DMO; công cụ no-code chuẩn là Model Builder.

**Ghi nhớ khi thi:** model ngoài (Databricks, SageMaker, Vertex AI) → **endpoint ở nền tảng đó + Model Builder trong Data Cloud**.

📚 **Tài liệu Salesforce:** [Developer Guide: AI Models (Einstein Studio)](https://developer.salesforce.com/docs/einstein/genai/guide/get-started-einstein-studio.html) · [Developer Blog: Tour of Model Builder and the Models API](https://developer.salesforce.com/blogs/2024/10/take-a-tour-of-model-builder-and-the-models-api)

Nguồn: [DumpsPedia](https://www.dumpspedia.com/agentforce-specialist-salesforce-certified-agentforce-specialist-ai-201-dumps.html) Q21

---

### **Question 157**
**Câu hỏi:**
A company built a custom Apex action invoked by an Employee Agent to fetch data from an external API. The callout method uses the current user’s Salesforce session ID to authenticate the callout. The external callout works perfectly in the UI, but silently fails when the agent triggers it.
What is the architectural best practice to fix this?

**Các phương án:**
* **A.** Explicitly extend the Apex class security to the logged-in user’s profile.
* **B.** Ensure the Employee Agent is assigned the Agentforce Service Agent User permission set group.
* **C.** Replace the session ID retrieval with a Named Credential.

**Đáp án đúng:** **C. Replace the session ID retrieval with a Named Credential.**

**Giải thích:**
The correct answer is C because external API authentication should not depend on the current user’s UI session ID. Agent execution contexts can differ from interactive UI contexts, so session-based authentication is brittle and can fail silently or violate security expectations. A Named Credential centralizes the endpoint URL and authentication parameters, allowing Salesforce to manage secure callout authentication consistently. Option A does not solve the authentication architecture problem; profile access affects Apex execution permissions, not external API credential management. Option B is also wrong because an Employee Agent is not fixed by assigning a Service Agent permission set group, and permissions alone do not authenticate the external system. Salesforce Apex callout documentation states that a named credential specifies the callout endpoint and required authentication parameters in one definition.

**Giải thích (Tiếng Việt):**
**Câu hỏi đang hỏi gì:** Apex action do Employee Agent gọi để callout ra API ngoài, đang xác thực bằng **session ID của user hiện tại**. Chạy trên UI thì được, nhưng khi agent gọi thì lỗi âm thầm. Cách sửa đúng kiến trúc.

**Vì sao chọn “thay việc lấy session ID bằng Named Credential”:**
- Agent chạy trong ngữ cảnh khác với phiên UI của người dùng, nên session ID có thể không có hoặc không hợp lệ → callout thất bại.
- **Named Credential** lưu endpoint và cách xác thực (OAuth, JWT, API key…) ở một chỗ; Apex gọi `callout:TenCredential` và Salesforce tự xử lý xác thực. Đây là best practice cho mọi callout, không phụ thuộc người đang chạy.

**Vì sao loại các phương án khác:**
- “Mở quyền Apex class cho profile của user đăng nhập”: quyền chạy class không giải quyết việc xác thực với hệ thống ngoài.
- “Gán permission set group Agentforce Service Agent User cho Employee Agent”: sai loại agent và quyền nội bộ không thay cho xác thực API ngoài.

**Ghi nhớ khi thi:** callout ra ngoài từ agent/Apex/flow → **Named Credential** (không dùng session ID, không hard-code thông tin đăng nhập).

Nguồn: [DumpsPedia](https://www.dumpspedia.com/agentforce-specialist-salesforce-certified-agentforce-specialist-ai-201-dumps.html) Q28

---

### **Question 158**
**Câu hỏi:**
Universal Containers (UC) wants to ensure its compliance team can retrieve exact matches of policy clause numbers from a
structured legal document library.
Which search type should UC implement?

**Các phương án:**
* **A.** Use keyword search for exact term matching on structured fields like clause numbers.
* **B.** Use hybrid search to blend keyword and semantic recall.
* **C.** Use semantic search to interpret synonyms of clauses dynamically.

**Đáp án đúng:** **A. Use keyword search for exact term matching on structured fields like clause numbers.**

**Giải thích:**
According to the AgentForce Search Optimization Guide, when the use case requires retrieving exact matches (such as policy clause numbers, legal identifiers, or invoice IDs) from structured data, the recommended approach is to use keyword search. The documentation specifies: “Keyword search ensures deterministic retrieval of exact term matches from structured fields, preserving precision for identifiers, numeric values, and code references.”

Semantic search (Option C) uses contextual understanding and synonym expansion, which may yield near matches but not exact ones. Hybrid search (Option B) combines both semantic and keyword results for general knowledge retrieval, but it introduces probabilistic ranking—not suitable for exact legal or compliance queries.

Therefore, for the compliance use case where exact clause number matching is required, keyword search guarantees accuracy, speed, and compliance integrity.

**Giải thích (Tiếng Việt):**
**Câu hỏi đang hỏi gì:** Team tuân thủ cần tìm **chính xác số điều khoản** (ví dụ “Clause 4.2.1”) trong thư viện tài liệu pháp lý có cấu trúc. Nên dùng loại tìm kiếm nào.

**Vì sao chọn keyword search:**
- Số điều khoản là **định danh chính xác**: cần khớp đúng từng ký tự. Keyword search tìm theo từ/chuỗi xuất hiện trong văn bản nên trả về đúng chỗ có “4.2.1”.
- Với định danh, mã sản phẩm, số hợp đồng, keyword search cho kết quả chính xác và dễ dự đoán nhất.

**Vì sao loại các phương án khác:**
- Semantic search: tìm theo *ý nghĩa*, giỏi hiểu từ đồng nghĩa, nhưng với một con số như 4.2.1 nó có thể trả về điều khoản “na ná” chứ không đảm bảo khớp chính xác.
- Hybrid search: trộn keyword và semantic, hữu ích khi câu hỏi vừa có từ khoá vừa có ngôn ngữ tự nhiên; nhưng phần semantic vẫn có thể đẩy kết quả gần đúng lên — đề yêu cầu *exact match* nên keyword là lựa chọn sát nhất.

**Ghi nhớ khi thi:** chỉ cần khớp chính xác mã/số → **keyword**; chỉ có câu hỏi tự nhiên → **semantic/vector**; trộn cả hai loại câu hỏi → **hybrid**.

📚 **Tài liệu Salesforce:** [Trailhead: Optimize Hybrid Search Results for RAG](https://trailhead.salesforce.com/content/learn/modules/hybrid-search-for-rag-quick-look/optimize-hybrid-search-results-for-rag) · [Help: Using Retrieval Augmented Generation](https://help.salesforce.com/s/articleView?language=en_US&id=data.c360_a_rag_overview.htm&type=5)

Nguồn: [DumpsPedia](https://www.dumpspedia.com/agentforce-specialist-salesforce-certified-agentforce-specialist-ai-201-dumps.html) Q41, [CertSteps](https://www.certsteps.com/exams/Salesforce/agentforce-specialist/test/) Q48

---

### **Question 159**
**Câu hỏi:**
Once a data source is chosen for an Agentforce Data Library, what is true about changing that data source later?

**Các phương án:**
* **A.** The data source can be changed through the Data Cloud settings.
* **B.** The Data Retriever can be reconfigured to use a different data source.
* **C.** The data source cannot be changed after it is selected.

**Đáp án đúng:** **C. The data source cannot be changed after it is selected.**

**Giải thích:**
Why is " The data source cannot be changed after it is selected " the correct answer?

When configuring an Agentforce Data Library, the data source selection is permanent. Once a data source is set, it cannot be modified or replaced. This design ensures data consistency, security, and reliability within Salesforce's AI-driven environment.

Key Considerations in Agentforce Data Library

Data Source Lock-In

The chosen data source remains fixed to maintain data integrity and avoid inconsistencies.

Any updates or modifications require creating a new Data Library instead of modifying the existing one.

Why Can't the Data Source Be Changed?

The data source defines the foundation of AI-driven workflows, and any modification would disrupt processing logic.

Agentforce tools rely on structured datasets to enable AI-powered recommendations, and changing data sources could lead to inconsistencies in grounding techniques.

Workarounds for Changing Data Sources

If an organization needs to use a different data source, a new Agentforce Data Library must be created and configured from scratch.

Old data can be manually migrated into the new data source for continuity.

Why Not the Other Options?

❌ A. The data source can be changed through the Data Cloud settings.

Incorrect because once the data source is linked to an Agentforce Data Library, it cannot be altered, even via Data Cloud settings.

❌ B. The Data Retriever can be reconfigured to use a different data source.

Incorrect as the Data Retriever works within the constraints of the selected data source and does not provide an option to swap data sources post-selection.

**Giải thích (Tiếng Việt):**
**Câu hỏi đang hỏi gì:** Sau khi đã chọn nguồn dữ liệu cho một Agentforce Data Library, có đổi được nguồn đó về sau không.

**Vì sao chọn “không thể đổi nguồn dữ liệu sau khi đã chọn”:**
- Khi tạo Data Library, bạn chọn loại nguồn (Knowledge, file upload, website…). Hệ thống dựng search index và retriever riêng dựa trên nguồn đó.
- Nguồn đã chọn là cố định; mỗi Data Library chỉ có một loại nguồn. Muốn dùng nguồn khác thì **tạo Data Library mới**.

**Vì sao loại các phương án khác:**
- “Đổi được qua Data Cloud settings”: không có setting nào cho phép đổi nguồn của một Data Library đã tạo.
- “Cấu hình lại Data Retriever để dùng nguồn khác”: retriever gắn với search index của library; đổi retriever không đổi được nguồn của library.

**Ghi nhớ khi thi:** 1 Data Library = **1 nguồn, cố định**. Cần nguồn khác → library khác.

📚 **Tài liệu Salesforce:** [Trailhead: Upgrade AI with Real-World Data (Data Libraries)](https://trailhead.salesforce.com/content/learn/modules/agentforce-data-library-basics/upgrade-ai-with-real-world-data) · [Developer Guide: Ground an Agent with Agentforce Data Libraries](https://developer.salesforce.com/docs/ai/agentforce/guide/headless-examples-agent-adl.html)

Nguồn: [DumpsPedia](https://www.dumpspedia.com/agentforce-specialist-salesforce-certified-agentforce-specialist-ai-201-dumps.html) Q45

---

### **Question 160**
**Câu hỏi:**
An Agentforce Specialist is setting up Salesforce Knowledge as the data source for a Data Library and must select “Identifying Fields” to help Agentforce locate the right information. The Knowledge article contents are rich, detailed, and quite long.
What should the Agentforce Specialist use as Identifying Fields?

**Các phương án:**
* **A.** The main contents of the article to ensure the most relevant article is used.
* **B.** Any text or text area fields that provide a concise summary of the article.
* **C.** Any standard or custom formula field that contains a suitable concatenated key.

**Đáp án đúng:** **B. Any text or text area fields that provide a concise summary of the article.**

**Giải thích:**
When configuring a Data Library that uses Salesforce Knowledge as a source, Identifying Fields are used to help Agentforce quickly recognize and label what a piece of content is about—essentially acting as a concise descriptor or title-like reference for the article, rather than the full content itself. Since Knowledge articles can be long and detailed, Salesforce recommends using short, concise summary fields (such as a "Summary," "Title," or similar text/text area field) as Identifying Fields. This allows Agentforce to efficiently reference and surface the correct article without needing to process the entire lengthy body of content just to identify it.
Identifying Fields are meant to be lightweight, metadata-like markers—not the full grounding content—which makes retrieval and matching more efficient and accurate.
Why the Other Options Are Incorrect:
A. The main contents of the article
The full article body is used for grounding and retrieval content (i.e., what gets chunked, vectorized, and retrieved to answer questions), not for identifying the article. Using the entire article body as an Identifying Field defeats the purpose of having a concise identifier and can reduce matching efficiency and accuracy.
C. A formula field with a concatenated key
While a formula field could technically contain a system-generated key, it does not serve the purpose of an Identifying Field. Identifying Fields are intended to be human-readable, concise, and meaningful summaries that help Agentforce—and users or administrators reviewing results—understand what the article is about, rather than acting as synthetic keys for internal deduplication or matching logic.
Reference:
Salesforce Agentforce documentation — "Configure a Data Library with Salesforce Knowledge" (guidance on selecting concise summary or text fields as Identifying Fields for article-based data sources).

**Giải thích (Tiếng Việt):**
**Câu hỏi đang hỏi gì:** Khi dùng Salesforce Knowledge làm nguồn cho Data Library, phải chọn **Identifying Fields** để giúp Agentforce xác định đúng bài viết. Nội dung bài rất dài và chi tiết. Nên chọn field nào.

**Vì sao chọn “các field text/text area chứa bản tóm tắt ngắn gọn của bài”:**
- Identifying Fields giống “nhãn” hay “tiêu đề mở rộng” giúp hệ thống nhận ra bài viết nói về gì (ví dụ Title, Summary).
- Field ngắn gọn, mô tả đúng chủ đề giúp so khớp chính xác; còn phần nội dung dài được khai báo riêng ở **Content Fields** để chia chunk và dùng làm dữ liệu trả lời.

**Vì sao loại các phương án khác:**
- “Dùng nội dung chính của bài”: nội dung dài thuộc phần content để grounding; dùng nó làm identifying field làm loãng tín hiệu nhận diện và giảm độ chính xác.
- “Formula field chứa khoá ghép”: khoá kỹ thuật (ví dụ mã + ngày) không mang nghĩa ngôn ngữ, không giúp hiểu bài viết nói về chủ đề gì.

**Ghi nhớ khi thi:** Knowledge Data Library: **Identifying Fields = ngắn, tóm tắt (Title/Summary)**; **Content Fields = nội dung chi tiết**.

📚 **Tài liệu Salesforce:** [Help: Set Up & Troubleshoot Data Libraries and Answer Questions with Knowledge](https://help.salesforce.com/s/articleView?id=004333412&language=en_US&type=1) · [Trailhead: Upgrade AI with Real-World Data (Data Libraries)](https://trailhead.salesforce.com/content/learn/modules/agentforce-data-library-basics/upgrade-ai-with-real-world-data)

Nguồn: [DumpsPedia](https://www.dumpspedia.com/agentforce-specialist-salesforce-certified-agentforce-specialist-ai-201-dumps.html) Q47, [SalesforceExams](https://www.salesforceexams.com/Agentforce-Specialist-Practice-Questions/) Q1, [VCEHome](https://www.vcehome.com/exam/agentforce-specialist.html) Q57

---

### **Question 161**
**Câu hỏi:**
In the context of retriever and search indexes, what best describes the data preparation process in Data Cloud?

**Các phương án:**
* **A.** Data preparation focuses on real-time data ingestion and dynamic indexing to generate dynamic grounding reference data without preprocessing steps.
* **B.** Data preparation entails aggregating, normalizing, and encoding structured datasets to ensure compliance with data governance and security protocols.
* **C.** Data preparation Involves loading, chunking, vectorizing, and storing content in a search-optimized manner to support retrieval from the vector database.

**Đáp án đúng:** **C. Data preparation Involves loading, chunking, vectorizing, and storing content in a search-optimized manner to support retrieval from the vector database.**

**Giải thích:**
Why is " Loading, Chunking, Vectorizing, and Storing " the correct answer?

Agentforce AI-powered search and retriever indexing requires data to be structured and optimized for retrieval. The Data Cloud preparation process involves:

Key Steps in the Data Preparation Process for Agentforce:

Loading Data

Raw text from documents, emails, chat transcripts, and Knowledge articles is loaded into Data Cloud.

Chunking (Breaking Text into Small Parts)

AI divides long-form text into retrievable chunks to improve response accuracy.

Example: A 1000-word article might be split into multiple indexed paragraphs.

Vectorization (Transforming Text for AI Retrieval)

Each text chunk is converted into numerical vector embeddings.

This enables faster AI-powered searches based on semantic meaning, not just keywords.

Storing in a Vector Database

The processed data is stored in a search-optimized vector format.

Agentforce AI retrievers use this data to find relevant responses quickly.

Why Not the Other Options?

❌ A. Real-time data ingestion and dynamic indexing

Incorrect because while real-time updates can occur, the primary process involves preprocessing and indexing first.

❌ B. Aggregating, normalizing, and encoding structured datasets

Incorrect because this process relates to data compliance and security, not AI retrieval optimization.

**Giải thích (Tiếng Việt):**
**Câu hỏi đang hỏi gì:** Trong bối cảnh retriever và search index, mô tả nào đúng nhất về quá trình **chuẩn bị dữ liệu** trong Data Cloud.

**Vì sao chọn “nạp (loading), chia chunk, vector hoá và lưu trữ theo cách tối ưu cho tìm kiếm”:**
- Đây là pipeline của search index trong Data 360:
  1. **Loading:** lấy nội dung (Knowledge, file, transcript…) vào Data Cloud.
  2. **Chunking:** cắt văn bản dài thành các đoạn nhỏ có nghĩa.
  3. **Vectorizing:** dùng embedding model biến mỗi chunk thành vector.
  4. **Storing/Indexing:** lưu vector (và chỉ mục keyword nếu dùng hybrid) để retriever tìm nhanh.

**Vì sao loại các phương án khác:**
- “Ingest thời gian thực và index động, không cần tiền xử lý”: sai ở chỗ “không cần tiền xử lý” — chunking và vector hoá chính là tiền xử lý bắt buộc.
- “Tổng hợp, chuẩn hoá, mã hoá dữ liệu có cấu trúc để tuân thủ quản trị dữ liệu”: mô tả việc xử lý dữ liệu nói chung, không phải quy trình chuẩn bị cho tìm kiếm vector.

**Ghi nhớ khi thi:** search index pipeline = **load → chunk → vectorize → store**.

📚 **Tài liệu Salesforce:** [Help: Using Retrieval Augmented Generation](https://help.salesforce.com/s/articleView?language=en_US&id=data.c360_a_rag_overview.htm&type=5) · [Trailhead: Build a Search Index and Retriever](https://trailhead.salesforce.com/content/learn/modules/advanced-rag-with-data-360-and-agentforce/create-a-search-index-retriever-and-prompt-template)

Nguồn: [DumpsPedia](https://www.dumpspedia.com/agentforce-specialist-salesforce-certified-agentforce-specialist-ai-201-dumps.html) Q53

---

### **Question 162**
**Câu hỏi:**
Universal Containers needs to bring individual customer warranties from an external system into Data Cloud. They want Agentforce to return warranty-related responses only for accounts whose warranty status is active.
Which search approach should the Agentforce Specialist configure to ensure warranty-related information is retrieved correctly?

**Các phương án:**
* **A.** Depend on Agentforce instructions to enforce warranty constraints and include only WarrantyStatus = Active results.
* **B.** Store the account's warranty status in an Agentforce custom variable to dynamically filter warranties during retrieval.
* **C.** Use Hybrid Search and apply pre-filtering in a new custom retriever for matching accounts and where the WarrantyStatus = Active field,

**Đáp án đúng:** **C. Use Hybrid Search and apply pre-filtering in a new custom retriever for matching accounts and where the WarrantyStatus = Active field,**

**Giải thích:**
The AgentForce Retrieval Configuration Guide outlines that when external data must be filtered by specific criteria—such as WarrantyStatus = Active—the correct approach is to use Hybrid Search with pre-filtering logic defined in a custom retriever. The documentation specifies: “Hybrid search allows combining keyword precision and semantic context. When used with a custom retriever, administrators can pre-filter data on metadata fields (e.g., WarrantyStatus) to ensure that only eligible records are returned.”

Option A (relying on instructions) introduces non-deterministic behavior because the LLM cannot enforce data constraints. Option B (custom variable filtering) applies post-retrieval filtering, which is less efficient and less secure than index-level filtering. Therefore, Option C aligns with Salesforce’s best practice for deterministic, metadata-based retrieval control.

**Giải thích (Tiếng Việt):**
**Câu hỏi đang hỏi gì:** Dữ liệu bảo hành của từng khách được đưa từ hệ thống ngoài vào Data Cloud. Agent chỉ được trả lời về bảo hành của những account có **WarrantyStatus = Active**. Cấu hình tìm kiếm thế nào để lấy đúng dữ liệu.

**Vì sao chọn “dùng Hybrid Search và pre-filter trong một custom retriever mới (theo account và WarrantyStatus = Active)”:**
- Điều kiện “chỉ bảo hành còn hiệu lực” là **ràng buộc dữ liệu**, phải được thực thi ở tầng truy xuất. Custom retriever cho phép đặt **pre-filter** trên field (WarrantyStatus, account): dữ liệu không thoả điều kiện sẽ không bao giờ được trả về cho LLM.
- Hybrid search giúp vừa khớp chính xác các giá trị như mã sản phẩm, vừa hiểu câu hỏi tự nhiên của khách.

**Vì sao loại các phương án khác:**
- “Dựa vào instruction của agent để chỉ dùng kết quả Active”: LLM có thể không tuân thủ; dữ liệu sai vẫn được đưa vào prompt — không deterministic.
- “Lưu trạng thái bảo hành vào custom variable để lọc khi truy xuất”: biến của agent không phải cơ chế lọc của search index; việc lọc phải cấu hình trên retriever.

**Ghi nhớ khi thi:** ràng buộc “chỉ lấy dữ liệu thoả điều kiện X” trong RAG → **custom retriever + filter**, không dựa vào instruction.

📚 **Tài liệu Salesforce:** [Help: Retrieve Data (Retrievers)](https://help.salesforce.com/s/articleView?id=data.c360_a_ai_retriever.htm&language=en_US&type=5) · [Trailhead: Optimize Hybrid Search Results for RAG](https://trailhead.salesforce.com/content/learn/modules/hybrid-search-for-rag-quick-look/optimize-hybrid-search-results-for-rag)

Nguồn: [DumpsPedia](https://www.dumpspedia.com/agentforce-specialist-salesforce-certified-agentforce-specialist-ai-201-dumps.html) Q69, [CertSteps](https://www.certsteps.com/exams/Salesforce/agentforce-specialist/test/) Q23

---

### **Question 163**
**Câu hỏi:**
A Service Agent at Universal Containers (UC) is designed to help customers resolve issues by searching against knowledge articles.
Knowledge articles have PDF attachments that add critical details. UC reports that the agent provides excellent summaries of the
knowledge articles, but seems completely unaware of the PDF attachments.
How should an Agentforce Specialist configure the Data Cloud search index to include the content of these attached files?

**Các phương án:**
* **A.** Increase article chunk size and token limits for Knowledge indexing so larger contexts capture attachment references.
* **B.** Enable'Include Related Attachments’ for Knowledge-- kav and map the ContentDocumentLink unstructured data model object (UDMO).
* **C.** Use Data Cloud's ‘Include Attachments’ option and select the ContentDocumentVersion unstructured data model object (UDMO).

**Đáp án đúng:** **C. Use Data Cloud's ‘Include Attachments’ option and select the ContentDocumentVersion unstructured data model object (UDMO).**

**Giải thích:**
The AgentForce Data Cloud Indexing Guide clearly states that to include content from attached files such as PDFs in Knowledge articles, the correct configuration is to enable “Include Attachments” and map the ContentDocumentVersion unstructured data model object (UDMO). The documentation specifies: “When indexing Knowledge or Case data, enabling the ‘Include Attachments’ option allows the Data Cloud index to extract and embed content from linked ContentDocumentVersion records, ensuring the agent retrieves relevant information from attachments.”

Option A (increasing chunk size) does not enable attachment ingestion. Option B (ContentDocumentLink mapping) only establishes a relationship, not content extraction. Therefore, Option C ensures attachment content becomes searchable within AgentForce retrieval.

**Giải thích (Tiếng Việt):**
**Câu hỏi đang hỏi gì:** Agent tóm tắt bài Knowledge rất tốt nhưng hoàn toàn không biết nội dung các **file PDF đính kèm** trong bài. Cần cấu hình search index thế nào để đưa nội dung file đính kèm vào.

**Vì sao chọn “dùng tuỳ chọn Include Attachments và chọn UDMO ContentDocumentVersion”:**
- Nội dung file trong Salesforce nằm ở **ContentVersion / ContentDocumentVersion** (bản ghi chứa nội dung file). Khi bật Include Attachments, search index sẽ lấy file đính kèm của bài, trích văn bản, chia chunk và vector hoá cùng với bài.
- UDMO (unstructured DMO) là nơi Data Cloud biểu diễn nội dung không cấu trúc như PDF.

**Vì sao loại các phương án khác:**
- “Tăng chunk size và giới hạn token”: chỉ thay đổi cách cắt nội dung *đã có*; file đính kèm vẫn không được nạp vào.
- “Map UDMO ContentDocumentLink”: ContentDocumentLink chỉ là bảng *liên kết* file với bản ghi, không chứa nội dung file nên không trích xuất được gì.

**Ghi nhớ khi thi:** nội dung file = **ContentDocumentVersion/ContentVersion**; liên kết file ↔ bản ghi = **ContentDocumentLink**.

📚 **Tài liệu Salesforce:** [Trailhead: Build a Search Index and Retriever](https://trailhead.salesforce.com/content/learn/modules/advanced-rag-with-data-360-and-agentforce/create-a-search-index-retriever-and-prompt-template) · [Help: Example – Agentic RAG with Advanced Data 360 Setup](https://help.salesforce.com/s/articleView?id=ai.generative_ai_rag_example.htm&language=en_US&type=5)

Nguồn: [DumpsPedia](https://www.dumpspedia.com/agentforce-specialist-salesforce-certified-agentforce-specialist-ai-201-dumps.html) Q70, [VCEHome](https://www.vcehome.com/exam/agentforce-specialist.html) Q33, [CertSteps](https://www.certsteps.com/exams/Salesforce/agentforce-specialist/test/) Q37

---

### **Question 164**
**Câu hỏi:**
An Agentforce Specialist is building a Flex prompt template.
Which best practice should the Agentforce Specialist follow when creating the Flex prompt template?

**Các phương án:**
* **A.** Provide the large language model (LLM) with contextual information and give it a role such as a sales or support rep.
* **B.** Ground the large language model (LLM) with account data and create a custom field account summary to store the LLM-generated response.
* **C.** Ground the large language model (LLM) with a retriever and create a custom field to store the LLM-generated Response.

**Đáp án đúng:** **A. Provide the large language model (LLM) with contextual information and give it a role such as a sales or support rep.**

**Giải thích:**
In the AgentForce Flex Prompt Design Guide, the recommended best practice for Flex prompt templates is to ensure that the large language model (LLM) is provided with clear contextual information and a defined role (e.g., sales rep, support agent, concierge). Flex prompts are intentionally open-ended and adaptable, enabling them to handle dynamic and conversational use cases, provided they are guided with sufficient context and role clarity.By setting a role and including detailed contextual cues, the LLM can tailor tone, content, and reasoning appropriately while maintaining response accuracy.Option B describes a data-grounded Record Summary use case, not a Flex prompt. Option C, involving retrievers, is for grounding responses to external or indexed data — but Flex prompts typically handle free-form or reasoning-driven tasks, not retrieval-based ones.Thus, following AgentForce’s official design standards, the correct best practice is Option A – Provide contextual information and assign a role to the LLM for optimal performance and consistency.

**Giải thích (Tiếng Việt):**
**Câu hỏi đang hỏi gì:** Best practice khi viết một **Flex prompt template**.

**Vì sao chọn “cung cấp ngữ cảnh cho LLM và giao cho nó một vai trò như nhân viên sales hay support”:**
- Đây là nguyên tắc cơ bản của prompt engineering áp dụng cho mọi template, đặc biệt Flex (loại tự do nhất): nói rõ **vai trò** (“Bạn là chuyên viên hỗ trợ…”), **nhiệm vụ**, **ngữ cảnh/dữ liệu**, **ràng buộc** và **định dạng đầu ra**.
- Vai trò và ngữ cảnh giúp LLM chọn đúng giọng điệu, mức chi tiết và tập trung vào đúng vấn đề.

**Vì sao loại các phương án khác:**
- “Ground bằng dữ liệu account và tạo custom field lưu bản tóm tắt”: lưu kết quả vào field là việc của **Field Generation** template, không phải best practice cho Flex.
- “Ground bằng retriever và tạo custom field lưu phản hồi”: grounding bằng retriever có thể dùng, nhưng việc “tạo field để lưu” không phải nguyên tắc thiết kế prompt — và lại là đặc trưng của Field Generation.

**Ghi nhớ khi thi:** prompt tốt = **Role + Task + Context + Constraints + Format**.

📚 **Tài liệu Salesforce:** [Trailhead: Build a Flex Prompt Template](https://trailhead.salesforce.com/content/learn/projects/quick-start-create-prompt-builder-flex-template/build-a-flex-prompt-template) · [Trailhead: Create and Ground Prompt Templates](https://trailhead.salesforce.com/content/learn/modules/prompt-builder-basics/create-and-ground-prompt-templates)

Nguồn: [DumpsPedia](https://www.dumpspedia.com/agentforce-specialist-salesforce-certified-agentforce-specialist-ai-201-dumps.html) Q76, [CertSteps](https://www.certsteps.com/exams/Salesforce/agentforce-specialist/test/) Q73

---

### **Question 165**
**Câu hỏi:**
How does the AI Retriever function within Data Cloud?

**Các phương án:**
* **A.** It performs contextual searches over an indexed repository to quickly fetch the most relevant documents, enabling grounding AI responses with trustworthy, verifiable information.
* **B.** It monitors and aggregates data quality metrics across various data pipelines to ensure only high- integrity data is used for strategic decision-making.
* **C.** It automatically extracts and reformats raw data from diverse sources into standardized datasets for use in historical trend analysis and forecasting.

**Đáp án đúng:** **A. It performs contextual searches over an indexed repository to quickly fetch the most relevant documents, enabling grounding AI responses with trustworthy, verifiable information.**

**Giải thích:**
The AI Retriever is a key component in Salesforce Data Cloud, designed to support AI-driven processes like Agentforce by retrieving relevant data. Let’s evaluate each option based on its documented functionality.Option A: It performs contextual searches over an indexed repository to quickly fetch the most relevant documents, enabling grounding AI responses with trustworthy, verifiable information.The AI Retriever in Data Cloud uses vector-based search technology to query an indexed repository (e.g., documents, records, or ingested data) and retrieve the most relevant results based on context. It employs embeddings to match user queries or prompts with stored data, ensuring AI responses (e.g., in Agentforce prompt templates) are grounded in accurate, verifiable information from Data Cloud. This enhances trustworthiness by linking outputs to source data, making it the primary function of the AI Retriever. This aligns with Salesforce documentation and is the correct answer.Option B: It monitors and aggregates data quality metrics across various data pipelines to ensure only high-integrity data is used for strategic decision-making.Data quality monitoring is handled by other Data Cloud features, such as Data Quality Analysis or ingestion validation tools, not the AI Retriever. The Retriever’s role is retrieval, not quality assessment or pipeline management. This option is incorrect as it misattributes functionality unrelated to the AI Retriever.Option C: It automatically extracts and reformats raw data from diverse sources into standardized datasets for use in historical trend analysis and forecasting.Data extraction and standardization are part of Data Cloud’s ingestion and harmonization processes (e.g., via Data Streams or Data Lake), not the AI Retriever’s function. The Retriever works with already-indexed data to fetch results, not to process or reformat raw data. This option is incorrect.Why Option A is Correct:The AI Retriever’s core purpose is to perform contextual searches over indexed data, enabling AI grounding with reliable information. This is critical for Agentforce agents to provide accurate responses, as outlined in Data Cloud and Agentforce documentation.

**Giải thích (Tiếng Việt):**
**Câu hỏi đang hỏi gì:** AI Retriever trong Data Cloud hoạt động thế nào.

**Vì sao chọn “tìm kiếm theo ngữ cảnh trên kho dữ liệu đã index để lấy nhanh nội dung liên quan nhất, giúp ground câu trả lời bằng thông tin tin cậy”:**
- Retriever nhận câu hỏi (hoặc nội dung prompt), chuyển thành vector, tìm trong **search index** những chunk gần nghĩa nhất (vector hoặc hybrid), áp filter nếu có, rồi trả kết quả về cho prompt/agent.
- Đây là chữ “R” (Retrieval) trong RAG: nhờ đó câu trả lời dựa trên tài liệu của doanh nghiệp, có nguồn kiểm chứng.

**Vì sao loại các phương án khác:**
- “Giám sát và tổng hợp chỉ số chất lượng dữ liệu”: đây là việc quản trị/chất lượng dữ liệu, không phải chức năng của retriever.
- “Trích xuất và chuẩn hoá dữ liệu thô thành bộ dữ liệu cho phân tích xu hướng”: đó là ingest, mapping và harmonization (data stream, DMO), không phải retriever.

**Ghi nhớ khi thi:** search index = nơi chứa dữ liệu đã chuẩn bị; **retriever = cách truy vấn index để lấy chunk liên quan**.

📚 **Tài liệu Salesforce:** [Help: Retrieve Data (Retrievers)](https://help.salesforce.com/s/articleView?id=data.c360_a_ai_retriever.htm&language=en_US&type=5) · [Help: Using Retrieval Augmented Generation](https://help.salesforce.com/s/articleView?language=en_US&id=data.c360_a_rag_overview.htm&type=5)

Nguồn: [DumpsPedia](https://www.dumpspedia.com/agentforce-specialist-salesforce-certified-agentforce-specialist-ai-201-dumps.html) Q79, [SalesforceExams](https://www.salesforceexams.com/Agentforce-Specialist-Practice-Questions/) Q4

---

### **Question 166**
**Câu hỏi:**
Universal Containers (UC) uses a file upload-based data library and custom prompt to support AI-driven training content. However, users report that the AI frequently returns outdated documents. Which corrective action should UC implement to improve content relevancy?

**Các phương án:**
* **A.** Switch the data library source from file uploads to a Knowledge-based data library, because Salesforce Knowledge bases automatically manage document recency, ensuring current documents are returned.
* **B.** Configure a custom retriever that includes a filter condition limiting retrieval to documents updated within a defined recent period, ensuring that only current content is used for AI responses.
* **C.** Continue using the default retriever without filters, because periodic re-uploads will eventually phase out outdated documents without further configuration or the need for custom retrievers.

**Đáp án đúng:** **B. Configure a custom retriever that includes a filter condition limiting retrieval to documents updated within a defined recent period, ensuring that only current content is used for AI responses.**

**Giải thích:**
UC’s issue is that their file upload-based Data Library (where PDFs or documents are uploaded and indexed into Data Cloud’s vector database) is returning outdated training content in AI responses. To improve relevancy by ensuring only current documents are retrieved, the most effective solution is to configure a custom retriever with a filter (Option B). In Agentforce, a custom retriever allows UC to define specific conditions—such as a filter on a " Last Modified Date " or similar timestamp field—to limit retrieval to documents updated within a recent period (e.g., last 6 months). This ensures the AI grounds its responses in the most current content, directly addressing the problem of outdated documents without requiring a complete overhaul of the data source.

Option A: Switching to a Knowledge-based Data Library (using Salesforce Knowledge articles) could work, as Knowledge articles have versioning and expiration features to manage recency. However, this assumes UC’s training content is already in Knowledge articles (not PDFs) and requires migrating all uploaded files, which is a significant shift not justified by the question’s context. File-based libraries are still viable with proper filtering.

Option B: This is the best corrective action. A custom retriever with a date filter leverages the existing file-based library, refining retrieval without changing the data source, making it practical and targeted.

Option C: Relying on periodic re-uploads with the default retriever is passive and inefficient. It doesn’t guarantee recency (old files remain indexed until manually removed) and requires ongoing manual effort, failing to proactively solve the issue.

Option B provides a precise, scalable solution to ensure content relevancy in UC’s AI-driven training system.

Salesforce Agentforce Documentation: " Custom Retrievers for Data Libraries " (Salesforce Help: https://help.salesforce.com/s/articleView?id=sf.agentforce_custom_retrievers.htm & type=5)

Salesforce Data Cloud Documentation: " Filter Retrieval for AI " (https://help.salesforce.com/s/articleView?id=sf.data_cloud_retrieval_filters.htm & type=5)

Trailhead: " Manage Data Libraries in Agentforce " (https://trailhead.salesforce.com/content/learn/modules/agentforce-data-libraries)

**Giải thích (Tiếng Việt):**
**Câu hỏi đang hỏi gì:** Data Library dạng upload file thường trả về **tài liệu đào tạo đã lỗi thời**. Hành động khắc phục nào cải thiện mức độ liên quan.

**Vì sao chọn “cấu hình custom retriever có filter giới hạn tài liệu được cập nhật trong khoảng thời gian gần đây”:**
- Default retriever tìm trên *mọi* file đã index, nên tài liệu cũ vẫn có thể được trả về nếu nội dung gần nghĩa.
- Custom retriever cho phép thêm **filter theo trường ngày** (ví dụ ngày sửa đổi) để loại tài liệu cũ ngay ở bước truy xuất. Giải quyết đúng vấn đề mà không phải thay đổi nguồn dữ liệu.

**Vì sao loại các phương án khác:**
- “Chuyển sang Data Library dạng Knowledge vì Knowledge tự quản lý độ mới”: phải chuyển toàn bộ tài liệu thành bài Knowledge — thay đổi lớn, không cần thiết cho vấn đề lọc tài liệu cũ.
- “Tiếp tục dùng default retriever, upload lại định kỳ”: thụ động; file cũ vẫn nằm trong index cho tới khi bị xoá, vấn đề không được giải quyết.

**Ghi nhớ khi thi:** retriever trả về dữ liệu không mong muốn (cũ, sai loại, sai khu vực) → **custom retriever + filter**.

📚 **Tài liệu Salesforce:** [Help: Retrieve Data (Retrievers)](https://help.salesforce.com/s/articleView?id=data.c360_a_ai_retriever.htm&language=en_US&type=5) · [Help: Manage Retrievers](https://help.salesforce.com/s/articleView?id=data.c360_a_ai_retriever_version.htm&language=en_US&type=5)

Nguồn: [DumpsPedia](https://www.dumpspedia.com/agentforce-specialist-salesforce-certified-agentforce-specialist-ai-201-dumps.html) Q80, [SalesforceExams](https://www.salesforceexams.com/Agentforce-Specialist-Practice-Questions/) Q8, [VCEHome](https://www.vcehome.com/exam/agentforce-specialist.html) Q28

---

### **Question 167**
**Câu hỏi:**
Cloud Kicks has long, complex legal agreements. An Agentforce agent must be able to retrieve specific clauses that are often nested within larger sections. The standard chunking method is failing to capture the full context of these clauses.
Which chunking strategy should an administrator use to preserve the structure of the documents?

**Các phương án:**
* **A.** Implement a smaller chunk size.
* **B.** Implement a larger chunk size.
* **C.** Implement a keyword-based chunking strategy.

**Đáp án đúng:** **B. Implement a larger chunk size.**

**Giải thích:**
The correct answer is B. When legal clauses are nested inside larger sections, overly small chunks can split the clause from surrounding definitions, exceptions, or conditions. That makes the retrieved passage technically relevant but contextually incomplete. A larger chunk size keeps more surrounding legal text together, improving the chance that the retriever returns the clause with its dependencies intact. Option A would usually make the problem worse because it increases fragmentation. Option C is not the best fix because keyword matching can find terms, but it does not preserve the legal structure around those terms. In Data 360 search indexes, chunking strategy and maximum token settings directly affect how much text is included in each retrievable chunk, so tuning chunk size is the right corrective lever.

**Giải thích (Tiếng Việt):**
**Câu hỏi đang hỏi gì:** Hợp đồng pháp lý dài, các điều khoản thường **lồng trong những phần lớn hơn**. Cách chia chunk hiện tại làm mất ngữ cảnh của điều khoản. Nên dùng chiến lược chunking nào để giữ cấu trúc.

**Vì sao chọn “dùng chunk size lớn hơn”:**
- Chunk nhỏ có thể cắt một điều khoản ra khỏi định nghĩa, ngoại lệ hay điều kiện đi kèm ở phần cha → đoạn lấy về liên quan nhưng thiếu ý.
- Tăng kích thước chunk (max tokens) giữ được nhiều văn bản xung quanh hơn trong cùng một chunk, nên retriever trả về điều khoản kèm ngữ cảnh đầy đủ hơn.

**Vì sao loại các phương án khác:**
- “Dùng chunk size nhỏ hơn”: càng cắt vụn, càng mất ngữ cảnh — làm vấn đề tệ hơn.
- “Chunking dựa trên keyword”: không phải chiến lược chunking để giữ cấu trúc tài liệu; keyword liên quan tới cách *tìm*, không phải cách *cắt*.

**Ghi nhớ khi thi:** mất ngữ cảnh → **chunk lớn hơn** (hoặc section-aware cho tài liệu có heading rõ ràng); kết quả quá rộng/nhiễu → chunk nhỏ hơn hoặc filter.

📚 **Tài liệu Salesforce:** [Trailhead: Build a Search Index and Retriever](https://trailhead.salesforce.com/content/learn/modules/advanced-rag-with-data-360-and-agentforce/create-a-search-index-retriever-and-prompt-template) · [Trailhead: Optimize Hybrid Search Results for RAG](https://trailhead.salesforce.com/content/learn/modules/hybrid-search-for-rag-quick-look/optimize-hybrid-search-results-for-rag)

Nguồn: [DumpsPedia](https://www.dumpspedia.com/agentforce-specialist-salesforce-certified-agentforce-specialist-ai-201-dumps.html) Q81

---

### **Question 168**
**Câu hỏi:**
Universal Containers operates a customer self-service portal supported by an Agentforce Service Agent. The compliance team maintains a Salesforce Knowledge base of published product compliance guidelines, service terms, and regulatory procedures, updated regularly by subject matter experts.
What is the most efficient approach to ensure the agent retrieves only current published content using semantic understanding of customer questions, and that outdated articles are never surfaced?

**Các phương án:**
* **A.** Build a subagent action using a Salesforce Flow to query the Knowledge articles data model object at runtime and return matching content to the agent, ensuring the agent always retrieves live article data directly from the Knowledge object.
* **B.** Create an Agentforce Data Library connected to the Salesforce Knowledge base, filtered to published articles only, enabling the agent to ground responses using retrieval-augmented generation powered semantic retrieval that automatically reflects Knowledge updates without requiring agent reconfiguration.
* **C.** Configure a custom retriever in Einstein Studio connected to a Data 360 search index, applying filters to restrict results to documents tagged as current.

**Đáp án đúng:** **B. Create an Agentforce Data Library connected to the Salesforce Knowledge base, filtered to published articles only, enabling the agent to ground responses using retrieval-augmented generation powered semantic retrieval that automatically reflects Knowledge updates without requiring agent reconfiguration.**

**Giải thích:**
The correct answer is B because a Knowledge-based Agentforce Data Library is the correct managed source for approved service and compliance content. Salesforce Knowledge already handles the article lifecycle, including publication state and article governance, while Agentforce Data Library makes that content searchable for AI grounding. Filtering to published articles prevents draft, archived, or outdated content from being used in customer-facing responses. Option A adds unnecessary Flow-based retrieval and bypasses the native semantic retrieval pattern. Option C may work for custom indexed content, but it is less efficient when the authoritative source is already Salesforce Knowledge. The clean architecture is to connect the data library to Knowledge, restrict the indexed scope, and allow the agent to retrieve semantically relevant approved articles.

**Giải thích (Tiếng Việt):**
**Câu hỏi đang hỏi gì:** Portal tự phục vụ có Service Agent. Team tuân thủ duy trì kho Knowledge (hướng dẫn tuân thủ, điều khoản, quy trình) được cập nhật thường xuyên. Cách **hiệu quả nhất** để agent chỉ lấy nội dung **đã publish hiện hành**, hiểu ngữ nghĩa câu hỏi, và không bao giờ trả bài cũ.

**Vì sao chọn “tạo Agentforce Data Library nối với Knowledge, lọc chỉ bài đã publish, dùng RAG để truy xuất ngữ nghĩa, tự cập nhật khi Knowledge thay đổi”:**
- Data Library dạng Knowledge là cách chuẩn, no-code: tự index bài viết, tự tạo retriever, hỗ trợ tìm kiếm ngữ nghĩa.
- Knowledge tự quản lý vòng đời bài (draft, published, archived). Index chỉ lấy bài **published**, và khi bài được cập nhật thì index đồng bộ theo — không cần cấu hình lại agent.

**Vì sao loại các phương án khác:**
- “Action dùng Flow truy vấn Knowledge DMO khi chạy”: tự xây, không có tìm kiếm ngữ nghĩa sẵn, tốn công bảo trì.
- “Custom retriever trên search index, lọc tài liệu gắn nhãn current”: làm được nhưng phải tự quản lý nhãn “current” — kém hiệu quả khi Knowledge đã quản lý trạng thái publish sẵn.

**Ghi nhớ khi thi:** nội dung nằm trong Knowledge, cần luôn mới → **Data Library dạng Knowledge (published only)**.

📚 **Tài liệu Salesforce:** [Help: Set Up & Troubleshoot Data Libraries and Answer Questions with Knowledge](https://help.salesforce.com/s/articleView?id=004333412&language=en_US&type=1) · [Trailhead: Upgrade AI with Real-World Data (Data Libraries)](https://trailhead.salesforce.com/content/learn/modules/agentforce-data-library-basics/upgrade-ai-with-real-world-data)

Nguồn: [DumpsPedia](https://www.dumpspedia.com/agentforce-specialist-salesforce-certified-agentforce-specialist-ai-201-dumps.html) Q86

---

### **Question 169**
**Câu hỏi:**
Universal Containers needs to create Data Cloud reports to understand agent behavior.
Which data lake object (DLO) represents an overarching container capturing contiguous interactions with one or more AI agents?

**Các phương án:**
* **A.** AIAgentInteraction
* **B.** AIAgentInteractionMessage
* **C.** AIAgentSession

**Đáp án đúng:** **C. AIAgentSession**

**Giải thích:**
Per the AgentForce Data Cloud Integration Guide, the AI Agent Session (AIAGENTSESSION) object represents an overarching container that tracks a continuous interaction between one or more AI agents and a user. The document describes: “AI Agent Session is the parent container for a contiguous set of AI Agent interactions. It captures metadata, start and end times, and the relationship to individual messages exchanged during the session.”

Option A, AIAGENTINTERACTION, represents a single step or event within the session, while AIAGENTINTERACTIONMESSAGE (Option B) represents individual messages or exchanges within that interaction. Therefore, AIAGENTSESSION is the correct DLO for reporting on broader agent behavior and performance across an entire engagement.

**Giải thích (Tiếng Việt):**
**Câu hỏi đang hỏi gì:** Muốn làm report trong Data Cloud về hành vi agent. DLO nào là **container bao trùm** một chuỗi tương tác liên tục với một hoặc nhiều AI agent.

**Vì sao chọn AIAgentSession:**
- Session Tracing Data Model có cấu trúc phân cấp:
  - **AIAgentSession:** cả một phiên làm việc (từ lúc bắt đầu tới khi kết thúc), có thể gồm nhiều agent.
  - **AIAgentInteraction:** một lượt/bước trong session (ví dụ một lượt hỏi–đáp).
  - **AIAgentInteractionMessage:** từng tin nhắn trong một lượt.
- “Overarching container … contiguous interactions” chính là mức **Session**.

**Vì sao loại các phương án khác:**
- AIAgentInteraction: chỉ là một lượt bên trong session, không phải container bao trùm.
- AIAgentInteractionMessage: mức nhỏ nhất (từng message).

**Ghi nhớ khi thi:** **Session ⊃ Interaction ⊃ Message**.

📚 **Tài liệu Salesforce:** [Agentforce Observability](https://www.salesforce.com/agentforce/observability/) · [Salesforce Blog: Agentforce Observability](https://www.salesforce.com/blog/agentforce-observability/)

Nguồn: [DumpsPedia](https://www.dumpspedia.com/agentforce-specialist-salesforce-certified-agentforce-specialist-ai-201-dumps.html) Q87, [CertSteps](https://www.certsteps.com/exams/Salesforce/agentforce-specialist/test/) Q49

---

### **Question 170**
**Câu hỏi:**
How should an organization use the Einstein Trust layer to audit, track, and view masked data?

**Các phương án:**
* **A.** Utilize the audit trail that captures and stores all LLM submitted prompts in Data Cloud.
* **B.** In Setup, use Prompt Builder to send a prompt to the LLM requesting for the masked data.
* **C.** Access the audit trail in Setup and export all user-generated prompts.

**Đáp án đúng:** **A. Utilize the audit trail that captures and stores all LLM submitted prompts in Data Cloud.**

**Giải thích:**
The Einstein Trust Layer is designed to ensure transparency, compliance, and security for organizations leveraging Salesforce’s AI and generative AI capabilities. Specifically, for auditing, tracking, and viewing masked data, organizations can utilize:

Audit Trail in Data Cloud: The audit trail captures and stores all prompts submitted to large language models (LLMs), ensuring that sensitive or masked data interactions are logged. This allows organizations to monitor and audit all AI-generated outputs, ensuring that data handling complies with internal and regulatory guidelines. The Data Cloud provides the infrastructure for managing and accessing this audit data.

Why not B? Using Prompt Builder in Setup to send prompts to the LLM is for creating and managing prompts, not for auditing or tracking data. It does not interact directly with the audit trail functionality.

Why not C? Although the audit trail can be accessed in Setup, the user-generated prompts are primarily tracked in the Data Cloud for broader control, auditing, and analysis. Setup is not the primary tool for exporting or managing these audit logs.

More information on auditing AI interactions can be found in the Salesforce AI Trust Layer documentation, which outlines how organizations can manage and track generative AI interactions securely.

**Giải thích (Tiếng Việt):**
**Câu hỏi đang hỏi gì:** Tổ chức nên dùng Einstein Trust Layer thế nào để **kiểm toán, theo dõi và xem dữ liệu đã bị mask**.

**Vì sao chọn “dùng audit trail ghi và lưu mọi prompt gửi tới LLM trong Data Cloud”:**
- Khi bật thu thập audit data, Trust Layer lưu cho mỗi lần gọi LLM: prompt gốc, **prompt đã mask**, điểm toxicity, phản hồi gốc và phản hồi đã bỏ mask.
- Toàn bộ nằm trong **Data Cloud**, nên có thể xem, lọc, làm report và giữ theo thời hạn mong muốn.

**Vì sao loại các phương án khác:**
- “Dùng Prompt Builder gửi prompt hỏi LLM về dữ liệu đã mask”: vô lý — LLM không lưu và không biết dữ liệu đã mask; đây không phải cách kiểm toán.
- “Vào audit trail trong Setup và export mọi prompt”: Setup Audit Trail ghi thay đổi cấu hình, không ghi prompt; dữ liệu audit của Trust Layer nằm trong Data Cloud.

**Ghi nhớ khi thi:** audit của generative AI → **Data Cloud**, không phải Setup Audit Trail.

📚 **Tài liệu Salesforce:** [Help: Einstein Trust Layer](https://help.salesforce.com/s/articleView?language=en_US&id=ai.generative_ai_trust_layer.htm&type=5) · [Trailhead: Follow the Prompt Journey (Trust Layer)](https://trailhead.salesforce.com/content/learn/modules/the-einstein-trust-layer/follow-the-prompt-journey)

Nguồn: [DumpsPedia](https://www.dumpspedia.com/agentforce-specialist-salesforce-certified-agentforce-specialist-ai-201-dumps.html) Q88

---

### **Question 171**
**Câu hỏi:**
Universal Containers needs to ground a new Agentforce agent with structured data stored in an external system without duplicating it in Data 360. This approach is necessary to ensure real-time data accuracy and minimize storage costs.
Which Data 360 concept should the team use to accomplish this?

**Các phương án:**
* **A.** Establish a semantic index for external content.
* **B.** Utilize Zero Copy to access external data without ingestion.
* **C.** Configure a data stream to import the data into Data 360.

**Đáp án đúng:** **B. Utilize Zero Copy to access external data without ingestion.**

**Giải thích:**
The correct answer is B because Zero Copy Data Federation is designed for accessing external data without physically copying or ingesting that data into Data 360. This fits the requirement exactly: the data remains in the external system, storage duplication is avoided, and Salesforce can still use the connected data for Data 360-driven use cases. Option A is wrong because a semantic index supports meaning-based retrieval over indexed content, but it does not by itself solve the requirement to avoid duplication of structured external data. Option C is wrong because configuring a data stream imports or ingests data into Data 360, which contradicts the storage-cost and no-duplication requirement. Salesforce’s Zero Copy guidance states that external data can be accessed and used in Data 360 without duplicating it.

**Giải thích (Tiếng Việt):**
**Câu hỏi đang hỏi gì:** Cần ground agent bằng **dữ liệu có cấu trúc ở hệ thống ngoài** nhưng **không sao chép** vào Data 360, để dữ liệu luôn mới và tiết kiệm lưu trữ.

**Vì sao chọn “dùng Zero Copy để truy cập dữ liệu ngoài mà không ingest”:**
- Zero Copy (Data Federation) cho phép Data 360 truy vấn trực tiếp dữ liệu nằm ở Snowflake, Databricks, BigQuery, Redshift… như thể dữ liệu nằm sẵn, **không copy**.
- Dữ liệu luôn là bản mới nhất ở nguồn, và không tốn chi phí lưu trữ trùng lặp — đúng cả hai yêu cầu.

**Vì sao loại các phương án khác:**
- “Tạo semantic index cho nội dung ngoài”: index là bước chuẩn bị cho tìm kiếm, không giải quyết yêu cầu không sao chép dữ liệu có cấu trúc.
- “Cấu hình data stream để nhập dữ liệu vào Data 360”: data stream chính là *ingest* — copy dữ liệu vào, trái yêu cầu.

**Ghi nhớ khi thi:** “without duplicating / without ingestion / real-time from external warehouse” → **Zero Copy**.

Nguồn: [DumpsPedia](https://www.dumpspedia.com/agentforce-specialist-salesforce-certified-agentforce-specialist-ai-201-dumps.html) Q94

---

### **Question 172**
**Câu hỏi:**
For an Agentforce Data Library that contains uploaded files, what occurs once it is created and configured?

**Các phương án:**
* **A.** Indexes the uploaded files in a location specified by the user
* **B.** Indexes the uploaded files into Data Cloud
* **C.** Indexes the uploaded files in Salesforce File Storage

**Đáp án đúng:** **B. Indexes the uploaded files into Data Cloud**

**Giải thích:**
In Salesforce Agentforce, a Data Library is a feature that allows organizations to upload files (e.g., PDFs, documents) to be used as grounding data for AI-driven agents. Once the Data Library is created and configured, the uploaded files are indexed to make their content searchable and usable by the AI (e.g., for retrieval-augmented generation or prompt enhancement). The key question is where this indexing occurs. Salesforce Agentforce integrates tightly with Data Cloud, a unified data platform that includes a vector database optimized for storing and indexing unstructured data like uploaded files. When a Data Library is set up, the files are ingested and indexed into Data Cloud’s vector database, enabling the AI to efficiently retrieve relevant information from them during conversations or actions.

Option A: Indexing files in a " location specified by the user " is not a feature of Agentforce Data Libraries. The indexing process is managed by Salesforce infrastructure, not a user-defined location.

Option B: This is correct. Data Cloud handles the indexing of uploaded files, storing them in its vector database to support AI capabilities like semantic search and content retrieval.

Option C: Salesforce File Storage (e.g., where ContentVersion records are stored) is used for general file storage, but it does not inherently index files for AI use. Agentforce relies on Data Cloud for indexing, not basic file storage.

Thus, Option B accurately reflects the process after a Data Library is created and configured in Agentforce.

Salesforce Agentforce Documentation: " Set Up a Data Library " (Salesforce Help: https://help.salesforce.com/s/articleView?id=sf.agentforce_data_library.htm & type=5)

Salesforce Data Cloud Documentation: " Vector Database for AI " (https://help.salesforce.com/s/articleView?id=sf.data_cloud_vector_database.htm & type=5)

**Giải thích (Tiếng Việt):**
**Câu hỏi đang hỏi gì:** Với Data Library chứa file upload, điều gì xảy ra sau khi tạo và cấu hình xong.

**Vì sao chọn “file được index vào Data Cloud”:**
- Data Library dùng hạ tầng của Data Cloud: file được đưa vào Data Cloud, chia chunk, vector hoá và lưu trong **search index** (vector database).
- Hệ thống tự tạo retriever để agent và prompt dùng.

**Vì sao loại các phương án khác:**
- “Index ở vị trí do người dùng chỉ định”: không có tuỳ chọn chọn nơi index; Salesforce quản lý.
- “Index trong Salesforce File Storage”: File Storage chỉ lưu file; nó không có chức năng index cho tìm kiếm ngữ nghĩa.

**Ghi nhớ khi thi:** Data Library (file hay Knowledge) → **ingest + index trong Data Cloud + tạo retriever mặc định**.

📚 **Tài liệu Salesforce:** [Trailhead: Build a File-Based Data Library for an Agent](https://trailhead.salesforce.com/content/learn/modules/agentforce-data-library-basics/build-a-file-based-data-library-for-an-agent) · [Trailhead: Upgrade AI with Real-World Data (Data Libraries)](https://trailhead.salesforce.com/content/learn/modules/agentforce-data-library-basics/upgrade-ai-with-real-world-data)

Nguồn: [DumpsPedia](https://www.dumpspedia.com/agentforce-specialist-salesforce-certified-agentforce-specialist-ai-201-dumps.html) Q107

---

### **Question 173**
**Câu hỏi:**
Which feature in the Einstein Trust Layer helps to minimize the risks of jailbreaking and prompt injection attacks?

**Các phương án:**
* **A.** Secure Data Retrieval and Grounding
* **B.** Data Masking
* **C.** Prompt Defense

**Đáp án đúng:** **C. Prompt Defense**

**Giải thích:**
Prompt Defense is the Einstein Trust Layer safeguard that adds system policies and guardrails to prompts to reduce the risk of jailbreaking, prompt injection and hallucination. Data Masking protects sensitive values, and Secure Data Retrieval enforces the running user's permissions during grounding; neither targets attacks on the prompt itself.

**Giải thích (Tiếng Việt):**
**Câu hỏi đang hỏi gì:** Tính năng nào của Einstein Trust Layer giúp giảm rủi ro **jailbreak** và **prompt injection**.

**Vì sao chọn Prompt Defense:**
- Prompt injection/jailbreak là khi người dùng (hoặc nội dung chèn vào) cố ra lệnh cho LLM bỏ qua quy tắc, tiết lộ thông tin hay làm việc ngoài phạm vi.
- **Prompt Defense** thêm các chỉ dẫn hệ thống (system policies, guardrail) vào prompt để LLM nhận diện và từ chối các yêu cầu đó, đồng thời giảm hallucination.

**Vì sao loại các phương án khác:**
- Secure Data Retrieval and Grounding: đảm bảo dữ liệu đưa vào prompt tuân theo quyền của user — chống *lộ dữ liệu ngoài quyền*, không chống lệnh độc hại.
- Data Masking: che dữ liệu nhạy cảm trước khi gửi tới LLM — bảo vệ *quyền riêng tư*, không chống tấn công prompt.

**Ghi nhớ khi thi:** jailbreak, prompt injection → **Prompt Defense**; PII/GDPR → **Data Masking**; nội dung độc hại → **Toxicity Detection**; LLM không lưu dữ liệu → **Zero Data Retention**.

📚 **Tài liệu Salesforce:** [Help: Einstein Trust Layer](https://help.salesforce.com/s/articleView?language=en_US&id=ai.generative_ai_trust_layer.htm&type=5) · [Trailhead: Meet the Einstein Trust Layer](https://trailhead.salesforce.com/content/learn/modules/the-einstein-trust-layer/meet-the-einstein-trust-layer)

✏️ **Đã sửa giải thích:** Giải thích gốc của Link2 bị ghép nhầm (nói về Data Masking) nên đã thay.

Nguồn: [P2PExams – Riley](https://www.p2pexams.com/free-questions/free-salesforce-certified-agentforce-specialist-ai-201-practice-questions-by-riley.pdf) Q1, [VCEHome](https://www.vcehome.com/exam/agentforce-specialist.html) Q12

---

### **Question 174**
**Câu hỏi:**
A data scientist needs to view and manage models in Einstein Studio, and also needs to create prompt templates in Prompt Builder. Which permission sets should an Agentforce Specialist assign to the data scientist?

**Các phương án:**
* **A.** Prompt Template Manager and Prompt Template User
* **B.** Data Cloud Admin and Prompt Template Manager
* **C.** Prompt Template User and Data Cloud Admin

**Đáp án đúng:** **B. Data Cloud Admin and Prompt Template Manager**

**Giải thích:**
Viewing and managing models in Einstein Studio (Model Builder) is a Data 360 capability, so the data scientist needs the Data Cloud Admin permission set. Creating prompt templates requires Prompt Template Manager (Prompt Template User only allows running templates). The correct combination is Data Cloud Admin + Prompt Template Manager.

**Giải thích (Tiếng Việt):**
**Câu hỏi đang hỏi gì:** Data scientist cần **xem và quản lý model trong Einstein Studio** và **tạo prompt template** trong Prompt Builder. Gán permission set nào.

**Vì sao chọn Data Cloud Admin + Prompt Template Manager:**
- Einstein Studio (nay là AI Models, nằm trong Data Cloud) quản lý model dự đoán và model generative (BYOLLM). Muốn xem và quản lý model ở đây cần quyền quản trị Data Cloud → **Data Cloud Admin**.
- Tạo, sửa prompt template cần **Prompt Template Manager**.

**Vì sao loại các phương án khác:**
- “Prompt Template Manager + Prompt Template User”: đủ cho prompt nhưng thiếu quyền vào Einstein Studio/Data Cloud.
- “Prompt Template User + Data Cloud Admin”: Prompt Template User chỉ cho phép *chạy* template, không *tạo* được.

**Ghi nhớ khi thi:** **Manager = tạo/sửa template; User = chạy template**; Einstein Studio/AI Models → quyền Data Cloud.

📚 **Tài liệu Salesforce:** [Help: Enable Prompt Builder (permission sets)](https://help.salesforce.com/s/articleView?language=en_US&id=ai.prompt_builder_enable.htm&type=5) · [Developer Guide: AI Models (Einstein Studio)](https://developer.salesforce.com/docs/einstein/genai/guide/get-started-einstein-studio.html)

✏️ **Đã sửa giải thích:** Đáp án B giữ nguyên; giải thích gốc khẳng định sai rằng không có permission set Prompt Template Manager/User.

Nguồn: [P2PExams – Ramirez](https://www.p2pexams.com/free-questions/salesforce-certified-agentforce-specialist-ai-201-mock-exam-by-ramirez.pdf) Q4, [SalesforceExams](https://www.salesforceexams.com/Agentforce-Specialist-Practice-Questions/) Q5

---

### **Question 175**
**Câu hỏi:**
How does Secure Data Retrieval ensure that only authorized users can access necessary Salesforce data for dynamic grounding?

**Các phương án:**
* **A.** Retrieves Salesforce data based on the 'Run As' users permissions.
* **B.** Retrieves Salesforce data based on the user's permissions executing the prompt.
* **C.** Retrieves Salesforces data based on the Prompt template's object permissions.

**Đáp án đúng:** **B. Retrieves Salesforce data based on the user's permissions executing the prompt.**

**Giải thích:**
Secure Data Retrieval is a Salesforce generative AI grounding feature that ensures any data used in prompts (such as via record snapshots or dynamic queries) is subject to normal Salesforce security controls, particularly object- and field-level security.
Why B is Correct:
When a prompt is executed in Agentforce, Secure Data Retrieval evaluates data access based on the permissions of the user executing the prompt. This means:
If the user doesn’t have access to a field or record, the AI will not see or use that data.
It ensures data privacy, compliance, and contextual relevance.
A. Retrieves Salesforce data based on the 'Run As" user's permissions
❌ Incorrect – While "Run As" can be used in flows or scheduled jobs, Secure Data Retrieval for prompts is tied to the user actively executing the prompt (e.g., the agent's context user or interacting end user), not a generic "Run As" setup.
C. Retrieves Salesforce data based on the Prompt Template’s object permissions
❌ Incorrect – Prompt templates themselves do not have object-level permissions. They define how data is used in prompts, but access is enforced per the executing user's permissions, not the template’s configuration.

**Giải thích (Tiếng Việt):**
**Câu hỏi đang hỏi gì:** Secure Data Retrieval đảm bảo chỉ người có quyền mới truy cập được dữ liệu dùng để ground prompt bằng cách nào.

**Vì sao chọn “lấy dữ liệu Salesforce dựa trên quyền của user đang chạy prompt”:**
- Khi prompt được resolve (merge field, related list, flow, retriever), Salesforce lấy dữ liệu **theo quyền của user đang chạy**: quyền object, field-level security và sharing.
- Nếu user không được xem một field hay bản ghi, dữ liệu đó không được đưa vào prompt. Nhờ vậy AI không làm lộ dữ liệu vượt quyền.

**Vì sao loại các phương án khác:**
- “Theo quyền của user Run As”: Run As là cơ chế của flow/job định kỳ; Secure Data Retrieval gắn với người thực sự chạy prompt.
- “Theo quyền object của prompt template”: template không có quyền riêng; nó chỉ định nghĩa dữ liệu cần lấy.

**Ghi nhớ khi thi:** grounding luôn **tôn trọng quyền của user đang chạy** (với agent, đó là agent user hoặc user đã xác thực).

📚 **Tài liệu Salesforce:** [Trailhead: Follow the Prompt Journey (Trust Layer)](https://trailhead.salesforce.com/content/learn/modules/the-einstein-trust-layer/follow-the-prompt-journey) · [Trailhead: Create and Ground Prompt Templates](https://trailhead.salesforce.com/content/learn/modules/prompt-builder-basics/create-and-ground-prompt-templates)

Nguồn: [P2PExams – Peck](https://www.p2pexams.com/free/real-salesforce-certified-agentforce-specialist-exam-prep-material-by-peck.pdf) Q1, [SalesforceExams](https://www.salesforceexams.com/Agentforce-Specialist-Practice-Questions/) Q89, [VCEHome](https://www.vcehome.com/exam/agentforce-specialist.html) Q3

---

### **Question 176**
**Câu hỏi:**
Universal Containers (UC) is rolling out an AI-powered support assistant to help customer service agents quickly retrieve relevant troubleshooting steps and policy guidelines. The assistant relies on a search index in Data Cloud that contains product manuals, policy documents, and past case resolutions. During testing, UC notices that agents are receiving too many irrelevant results from older product versions that no longer apply. How should UC address this issue?

**Các phương án:**
* **A.** Modify the search index to only store documents from the last year and remove older records.
* **B.** Create a custom retriever in Einstein Studio, and apply filters for publication date and product line.
* **C.** Use the default retriever, as it already searches the entire search index and provides broad coverage.

**Đáp án đúng:** **B. Create a custom retriever in Einstein Studio, and apply filters for publication date and product line.**

**Giải thích:**
The default retriever searches the entire search index, which is why documents for old product versions keep appearing. The fix is to create a custom (individual) retriever in Einstein Studio and add filters, for example on publication date and product line, so only relevant content is returned. Purging older documents from the index (A) loses historical context and is hard to maintain; keeping the default retriever (C) does not solve the problem.

**Giải thích (Tiếng Việt):**
**Câu hỏi đang hỏi gì:** Search index chứa tài liệu của cả những **phiên bản sản phẩm cũ**, nên nhân viên nhận quá nhiều kết quả không còn áp dụng. Nên xử lý thế nào.

**Vì sao chọn “tạo custom retriever trong Einstein Studio và áp filter theo ngày phát hành và product line”:**
- Default retriever tìm trên *toàn bộ* index, nên tài liệu cũ vẫn lẫn vào.
- Custom retriever cho phép thêm **filter** (tối đa 10 điều kiện) trên các field như ngày phát hành, product line, version → chỉ trả về tài liệu đang áp dụng, mà vẫn giữ dữ liệu lịch sử trong index.

**Vì sao loại các phương án khác:**
- “Sửa index để chỉ lưu tài liệu năm gần nhất, xoá bản ghi cũ”: mất dữ liệu (kể cả case cũ hữu ích), phải duy trì việc xoá định kỳ — thô và rủi ro.
- “Dùng default retriever vì nó tìm toàn bộ index”: chính “tìm toàn bộ” là nguyên nhân của vấn đề.

**Ghi nhớ khi thi:** kết quả RAG không liên quan → **custom retriever + filter**.

📚 **Tài liệu Salesforce:** [Help: Retrieve Data (Retrievers)](https://help.salesforce.com/s/articleView?id=data.c360_a_ai_retriever.htm&language=en_US&type=5) · [Help: Manage Retrievers](https://help.salesforce.com/s/articleView?id=data.c360_a_ai_retriever_version.htm&language=en_US&type=5)

✅ **Đã sửa đáp án** (tin cậy: Cao): Bản gốc ghi đáp án C (default retriever) – sai; giải thích gốc còn khẳng định sai là "không có Einstein Studio".

Nguồn: [P2PExams – Peck](https://www.p2pexams.com/free/real-salesforce-certified-agentforce-specialist-exam-prep-material-by-peck.pdf) Q2 (ghi sai đáp án)

---

### **Question 177**
**Câu hỏi:**
An Agentforce needs to enable the use of Sales Email prompt templates for the sales team. The Agentforce Specialist has already created the templates in Prompt Builder.
According to best practices, which steps should the Agentforce Specialist take to ensure the sales team can use these templates?

**Các phương án:**
* **A.** Assign the Prompt Template User permission set and enable Sales Emails in Setup.
* **B.** Assign the Prompt Template Manager permission set and enable Sales Emails in setup.
* **C.** Assign the Data Cloud Admin permission set and enable Sales Emails in Setup.

**Đáp án đúng:** **A. Assign the Prompt Template User permission set and enable Sales Emails in Setup.**

**Giải thích:**
To enable Sales Email prompt templates:
- **Permission Set:** Assign the Prompt Template User permission set to the sales team to grant access to use pre-built templates.
- **Feature Activation:** Enable Sales Emails in Salesforce Setup to activate the integration between prompt templates and email workflows.

- Option B (Manager permission set): Required for creating/modifying templates, not for usage.
- Option C (Data Cloud Admin): Unrelated to prompt template access.

*References:*
- Salesforce Help: Prompt Template Permissions — Specifies that 'Prompt Template User' is required to leverage templates in workflows.
- Sales Email Setup outlines enabling the feature in Setup.

**Giải thích (Tiếng Việt):**
**Câu hỏi đang hỏi gì:** Đã tạo Sales Email prompt template; theo best practice cần làm gì để **team sales dùng được**.

**Vì sao chọn “gán permission set Prompt Template User và bật Sales Emails trong Setup”:**
- Người dùng cuối chỉ cần *chạy* template → **Prompt Template User** (nguyên tắc least privilege).
- Tính năng soạn email bằng AI cho sales (Einstein Sales Emails) phải được **bật trong Setup** thì nút soạn email bằng AI mới xuất hiện trong composer.

**Vì sao loại các phương án khác:**
- “Gán Prompt Template Manager”: cấp quyền tạo/sửa template cho cả team sales — thừa quyền, trái best practice.
- “Gán Data Cloud Admin”: không liên quan tới việc dùng prompt template, và là quyền quản trị rất rộng.

**Ghi nhớ khi thi:** người *dùng* template → **Prompt Template User**; người *xây* template → **Prompt Template Manager**.

📚 **Tài liệu Salesforce:** [Help: Enable Prompt Builder (permission sets)](https://help.salesforce.com/s/articleView?language=en_US&id=ai.prompt_builder_enable.htm&type=5) · [Help: How Users Work with a Prompt Template](https://help.salesforce.com/s/articleView?id=sf.prompt_builder_how_users_work_with_templates.htm&language=en_US&type=5)

Nguồn: [P2PExams – Peck](https://www.p2pexams.com/free/real-salesforce-certified-agentforce-specialist-exam-prep-material-by-peck.pdf) Q4

---

### **Question 178**
**Câu hỏi:**
Universal Containers wants its AI agent to answer customer questions with precise and up-to-date information. How does an Agentforce Data Library simplify and enable this?

**Các phương án:**
* **A.** It automates the ingestion, taxonomical classification and storage of knowledge in Data Cloud for precision keyword search retrieval to ground prompts and agents with relevant information.
* **B.** It automates the ingestion, Indexing of data, and creates a default retriever to be used in prompts and agents for grounding with relevant information.
* **C.** It automates the ingestion and optical character recognition (OCR) processing of any PDF, and indexes them to enable regular SQL query retrieval to ground prompts and agents with relevant information.

**Đáp án đúng:** **B. It automates the ingestion, Indexing of data, and creates a default retriever to be used in prompts and agents for grounding with relevant information.**

**Giải thích:**
Why is 'Automates Ingestion, Indexing, and Default Retriever Creation' the correct answer?
An Agentforce Data Library is a key component in ensuring that an AI agent provides precise and up-to-date responses by:
- **Automating data ingestion:** Brings in data from various sources.
- **Indexing the data:** Organizes it efficiently for AI retrieval.
- **Creating a default retriever:** Enables the AI to fetch relevant data dynamically when answering customer queries.

**Key Features of an Agentforce Data Library:**
- **Automates Data Ingestion:** Integrates real-time and historical data into Salesforce Data Cloud; ensures that relevant updates are continuously fed into the AI system.
- **Indexes Data for Efficient Retrieval:** Enhances searchability for quick, context-aware responses; enables fast AI response times while maintaining accuracy.
- **Creates a Default Retriever:** AI agents use the retriever to fetch the most relevant and current information; the retriever grounds AI-generated responses using structured and indexed data.

**Why Not the Other Options?**
- **A. Automates ingestion, taxonomical classification, and precision keyword search retrieval:** Incorrect because Agentforce does not rely on keyword searches but on indexing and AI-driven retrieval.
- **C. Automates ingestion and OCR processing of PDFs:** Incorrect because OCR (Optical Character Recognition) is not the primary function of an Agentforce Data Library. AI grounding is based on indexed and structured data, not raw OCR-extracted text.

*References:*
- Salesforce AI Specialist Material explains that Agentforce Data Libraries automate data ingestion, indexing, and retriever setup for AI-powered responses.
- Salesforce Instructions for Certification confirm that AI responses are grounded in structured and indexed Data Libraries.

**Giải thích (Tiếng Việt):**
**Câu hỏi đang hỏi gì:** Agentforce Data Library giúp agent trả lời chính xác, cập nhật bằng cách nào.

**Vì sao chọn “tự động ingest, index dữ liệu và tạo default retriever để dùng trong prompt và agent”:**
- Khi tạo Data Library, Salesforce tự làm ba việc mà trước đây phải cấu hình tay trong Data Cloud:
  1. **Ingest** nội dung (Knowledge hoặc file) vào Data Cloud.
  2. **Index**: chia chunk, vector hoá, tạo search index.
  3. Tạo **retriever mặc định** để action Answer Questions with Knowledge hoặc prompt template dùng ngay.

**Vì sao loại các phương án khác:**
- “Phân loại theo taxonomy và tìm kiếm keyword chính xác”: Data Library dựa vào tìm kiếm ngữ nghĩa/hybrid, không phải phân loại taxonomy + keyword.
- “OCR mọi PDF và truy vấn bằng SQL”: retriever không phải truy vấn SQL; đây không mô tả đúng cơ chế.

**Ghi nhớ khi thi:** Data Library = **ingest + index + default retriever**, tất cả tự động.

📚 **Tài liệu Salesforce:** [Trailhead: Upgrade AI with Real-World Data (Data Libraries)](https://trailhead.salesforce.com/content/learn/modules/agentforce-data-library-basics/upgrade-ai-with-real-world-data) · [Trailhead: Build a File-Based Data Library for an Agent](https://trailhead.salesforce.com/content/learn/modules/agentforce-data-library-basics/build-a-file-based-data-library-for-an-agent)

Nguồn: [P2PExams – Peck](https://www.p2pexams.com/free/real-salesforce-certified-agentforce-specialist-exam-prep-material-by-peck.pdf) Q5

---

### **Question 179**
**Câu hỏi:**
A company needs to ensure customers always receive answers based on the most current
version of support documentation.
What should an Agentforce Specialist recommend?

**Các phương án:**
* **A.** Use a file-based Agentforce Data Library (ADL) and enable the version management setting to ensure the agent always retrieves the latest document.
* **B.** Use a knowledge-based Agentforce Data Library (ADL); knowledge articles have native versioning built in, so agents automatically retrieve the current published version.
* **C.** Use either Agentforce Data Library (ADL) type; both automatically serve the most recent content once the search index rebuilds.

**Đáp án đúng:** **B. Use a knowledge-based Agentforce Data Library (ADL); knowledge articles have native versioning built in, so agents automatically retrieve the current published version.**

**Giải thích:**
Salesforce Knowledge articles provide built-in versioning and publishing controls. When integrated into an Agentforce Data Library (ADL), the agent automatically retrieves the current published version of the article. This ensures customers always receive the most up-to-date information without requiring manual index rebuilds or custom version management.
Option A is incorrect:
File-based ADLs do not have native versioning; they rely on manual updates and index rebuilds.
Option B is correct:
Knowledge-based ADLs leverage Salesforce Knowledge’s native versioning, guaranteeing that only the latest published content is surfaced.
Option C is incorrect:
File-based ADLs do not automatically serve the latest content — they require manual intervention.
Reference:
Salesforce Documentation: Agentforce Data Library Types
Salesforce Help: Knowledge Article Versioning

**Giải thích (Tiếng Việt):**
**Câu hỏi đang hỏi gì:** Cần đảm bảo khách luôn nhận câu trả lời dựa trên **phiên bản mới nhất** của tài liệu hỗ trợ. Khuyến nghị gì.

**Vì sao chọn “dùng Data Library dạng Knowledge — bài Knowledge có sẵn cơ chế version, agent tự lấy bản đang publish”:**
- Salesforce Knowledge quản lý version: khi bài được cập nhật và publish bản mới, bản cũ được lưu trữ. Index của Data Library dạng Knowledge chỉ lấy **bản published hiện hành**.
- Vì vậy agent luôn dùng nội dung mới nhất mà không cần tự quản lý version hay rebuild thủ công.

**Vì sao loại các phương án khác:**
- “Data Library dạng file và bật version management”: Data Library dạng file không có cơ chế version như vậy; muốn cập nhật phải thay file.
- “Dùng loại nào cũng được, cả hai tự phục vụ bản mới nhất sau khi rebuild index”: sai — dạng file không tự biết file nào là bản mới nhất.

**Ghi nhớ khi thi:** cần “luôn bản mới nhất” → **Knowledge** (có version và publish).

📚 **Tài liệu Salesforce:** [Help: Set Up & Troubleshoot Data Libraries and Answer Questions with Knowledge](https://help.salesforce.com/s/articleView?id=004333412&language=en_US&type=1) · [Trailhead: Upgrade AI with Real-World Data (Data Libraries)](https://trailhead.salesforce.com/content/learn/modules/agentforce-data-library-basics/upgrade-ai-with-real-world-data)

Nguồn: [SalesforceExams](https://www.salesforceexams.com/Agentforce-Specialist-Practice-Questions/) Q2

---

### **Question 180**
**Câu hỏi:**
Universal Containers (UC) implements a custom retriever to improve the accuracy of AI-generated responses. UC notices that the retriever is returning too many irrelevant results, making the responses less useful. What should UC do to ensure only relevant data is retrieved?

**Các phương án:**
* **A.** Define filters to narrow the search results based on specific conditions.
* **B.** Change the search index to a different data model object (DMO).
* **C.** Increase the maximum number of results returned to capture a broader dataset.

**Đáp án đúng:** **A. Define filters to narrow the search results based on specific conditions.**

**Giải thích:**
In Salesforce Agentforce, acustom retriever is used to fetch relevant data (e.g., from Data Cloud’s vector database or Salesforce records) to ground AI responses. UC’s issue is that their retriever returns too many irrelevant results, reducing response accuracy. The best solution is to define filters(Option A) to refine the retriever’s search criteria. Filters allow UC to specify conditions (e.g., "only retrieve documents from the ‘Policy’ category” or “records created after a certain date”) that narrow the dataset, ensuring the retriever returns only relevant results. This directly improves the precision of AI-generated responses by excluding extraneous data, addressing UC’s problem effectively.
Option B: Changing the search index to a different data model object (DMO) might be relevant if the retriever is querying the wrong object entirely (e.g., Accounts instead of Policies). However, the question implies the retriever is functional but unrefined, so adjusting the existing setup with filters is more appropriate than switching DMOs.
Option C: Increasing the maximum number of results would worsen the issue by returning even more data, including more irrelevant entries, contrary to UC’s goal of improving relevance.
Option A: Filters are a standard feature in custom retrievers, allowing precise control over retrieved data, making this the correct action.
✅ The best practice in Salesforce for refining retrievers is to define filters.
Filters allow you to:
1. Narrow the retriever’s search results to a subset of the data.
2. Specify conditions like:
. Record type
. Status fields
. Date ranges
. Specific keywords or tags
3. Ensure the retriever only searches highly relevant records.
For example:
You might add a filter to only include:
Knowledge articles with status = “Published”
Documents tagged with a specific category
Records updated within the past 12 months
This significantly reduces irrelevant results and improves the grounding quality of AI-generated responses. Hence, Option A is correct.
Steps to Implement:
1. In Einstein Studio, edit the custom retriever.
2. Add dynamic filters (e.g., date ranges, record types).
3. Test with sample queries to validate precision.
This ensures the AI grounds responses in high-quality data.
🔗 Reference
Salesforce Help — Configure Search Index Filters for Einstein Copilot
Salesforce Developer Docs — Copilot Retriever Design
Salesforce Blog — How Retrieval-Augmented Generation (RAG) Improves Copilot Responses

**Giải thích (Tiếng Việt):**
**Câu hỏi đang hỏi gì:** Custom retriever trả về **quá nhiều kết quả không liên quan**. Làm gì để chỉ lấy dữ liệu liên quan.

**Vì sao chọn “định nghĩa filter để thu hẹp kết quả theo điều kiện cụ thể”:**
- Filter loại bớt những chunk không thoả điều kiện (ví dụ trạng thái Published, danh mục Policy, cập nhật trong 12 tháng) trước khi trả về, nên kết quả tập trung hơn.
- Đây là công cụ chính của custom retriever để tăng độ chính xác.

**Vì sao loại các phương án khác:**
- “Đổi search index sang DMO khác”: chỉ hợp lý nếu đang tìm nhầm hẳn đối tượng; ở đây retriever đúng nguồn nhưng chưa được lọc.
- “Tăng số kết quả tối đa”: trả về nhiều hơn thì càng nhiều kết quả không liên quan — ngược mục tiêu.

**Ghi nhớ khi thi:** quá nhiều kết quả nhiễu → **thêm filter** (hoặc giảm số kết quả), không phải tăng.

📚 **Tài liệu Salesforce:** [Help: Retrieve Data (Retrievers)](https://help.salesforce.com/s/articleView?id=data.c360_a_ai_retriever.htm&language=en_US&type=5) · [Help: Manage Retrievers](https://help.salesforce.com/s/articleView?id=data.c360_a_ai_retriever_version.htm&language=en_US&type=5)

Nguồn: [SalesforceExams](https://www.salesforceexams.com/Agentforce-Specialist-Practice-Questions/) Q7

---

### **Question 181**
**Câu hỏi:**
What is automatically created when a custom search index is created in Data Cloud?

**Các phương án:**
* **A.** A retriever that shares the name of the custom search index.
* **B.** A dynamic retriever to allow runtime selection of retriever parameters without manual configuration.
* **C.** A predefined Apex retriever class that can be edited by a developer to meet specific needs.

**Đáp án đúng:** **A. A retriever that shares the name of the custom search index.**

**Giải thích:**
In Salesforce Data Cloud, a custom search index is created to enable efficient retrieval of data (e.g., documents, records) for AI-driven processes, such as grounding Agentforce responses. Let’s evaluate the options based on Data Cloud’s functionality.
Option A: A retriever that shares the name of the custom search index. When a custom search index is created in Data Cloud, a corresponding retriever is automatically generated with the same name as the index. This retriever leverages the index to perform contextual searches (e.g., vector-based lookups) and fetch relevant data for AI applications, such as Agentforce prompt templates. The retriever is tied to the indexed data and is ready to use without additional configuration, aligning with Data Cloud’s streamlined approach to AI integration. This is explicitly documented in Salesforce resources and is the correct answer.
Option B: A dynamic retriever to allow runtime selection of retriever parameters without manual configuration. While dynamic behavior sounds appealing, there’s no concept of a "dynamic retriever" in Data Cloud that adjusts parameters at runtime without configuration. Retrievers are tied to specific indexes and operate based on predefined settings established during index creation. This option is not supported by official documentation and is incorrect.
Option C: A predefined Apex retriever class that can be edited by a developer to meet specific needs. Data Cloud does not generate Apex classes for retrievers. Retrievers are managed within the Data Cloud platform as part of its native AI retrieval system, not as customizable Apex code. While developers can extend functionality via Apex for other purposes, this is not an automatic outcome of creating a search index, making this option incorrect.
Why Option A is Correct: The automatic creation of a retriever named after the custom search index is a core feature of Data Cloud’s search and retrieval system. It ensures seamless integration with AI tools like Agentforce by providing a ready-to-use mechanism for data retrieval, as confirmed in official documentation.

**Giải thích (Tiếng Việt):**
**Câu hỏi đang hỏi gì:** Khi tạo một **custom search index** trong Data Cloud, thứ gì được tự động tạo ra.

**Vì sao chọn “một retriever có cùng tên với search index”:**
- Mỗi search index đi kèm một **default retriever** được tạo tự động, đặt theo tên index. Retriever này dùng được ngay trong Prompt Builder hoặc agent mà không cần cấu hình.
- Muốn tinh chỉnh (filter, số kết quả, field trả về) thì tạo thêm custom retriever trên cùng index.

**Vì sao loại các phương án khác:**
- “Dynamic retriever cho phép chọn tham số khi chạy”: không có khái niệm này.
- “Apex retriever class để developer sửa”: retriever được cấu hình trong AI Models/Einstein Studio, không sinh ra Apex class.

**Ghi nhớ khi thi:** search index → **default retriever cùng tên**, tự động.

📚 **Tài liệu Salesforce:** [Help: Retrieve Data (Retrievers)](https://help.salesforce.com/s/articleView?id=data.c360_a_ai_retriever.htm&language=en_US&type=5) · [Trailhead: Build a Search Index and Retriever](https://trailhead.salesforce.com/content/learn/modules/advanced-rag-with-data-360-and-agentforce/create-a-search-index-retriever-and-prompt-template)

Nguồn: [SalesforceExams](https://www.salesforceexams.com/Agentforce-Specialist-Practice-Questions/) Q11

---

### **Question 182**
**Câu hỏi:**
When creating a custom retriever in Einstein Studio, which step is considered essential?

**Các phương án:**
* **A.** Select the search index, specify the associated data model object (DMO) and data space, and optionally define filters to narrow search results.
* **B.** Define the output configuration by specifying the maximum number of results to return, and map the output fields that will ground the prompt.
* **C.** Configure the search index, choose vector or hybrid search, choose the fields for filtering, the data space and model, then define the ranking method.

**Đáp án đúng:** **A. Select the search index, specify the associated data model object (DMO) and data space, and optionally define filters to narrow search results.**

**Giải thích:**
In Salesforce’s Einstein Studio (part of the Agentforce ecosystem), creating a custom retriever involves setting up a mechanism to fetch data for AI prompts or responses. The essential step is defining the foundation of the retriever: selecting the search index, specifying the data model object (DMO), and identifying the data space(Option A). These elements establish where and what the retriever searches:
Search Index: Determines the indexed dataset (e.g., a vector database in Data Cloud) the retriever queries.
Data Model Object (DMO): Specifies the object (e.g., Knowledge Articles, Custom Objects) containing the data to retrieve.
Data Space: Defines the scope or environment (e.g., a specific Data Cloud instance) for the data.
Filters are noted as optional in Option A, which is accurate—they enhance precision but aren’t mandatory for the retriever to function. This step is foundational because without it, the retriever lacks a target dataset, rendering it unusable.
Option B: Defining output configuration (e.g., max results, field mapping) is important for shaping the retriever’s output, but it’s a secondary step. The retriever must first know where to search (A) before output can be configured.
Option C: This option includes advanced configurations (vector/hybrid search, filtering fields, ranking method), which are valuable but not essential. A basic retriever can operate without specifying search type or ranking, as defaults apply, but it cannot function without a search index, DMO, and data space.
Option A: This is the minimum required step to create a functional retriever, making it essential.
Option A is the correct answer as it captures the core, mandatory components of retriever setup in Einstein Studio.

**Giải thích (Tiếng Việt):**
**Câu hỏi đang hỏi gì:** Khi tạo custom retriever trong Einstein Studio, bước nào là **thiết yếu**.

**Vì sao chọn “chọn search index, chỉ định DMO và data space, và (tuỳ chọn) định nghĩa filter”:**
- Một retriever trước hết phải biết **tìm ở đâu**: search index nào (mỗi individual retriever chỉ dùng được một index), dữ liệu thuộc DMO nào, trong data space nào.
- Filter là bước tuỳ chọn để thu hẹp kết quả. Không có index/DMO/data space thì retriever không có dữ liệu để tìm.

**Vì sao loại các phương án khác:**
- “Cấu hình output: số kết quả tối đa và field trả về”: có làm, nhưng là bước sau và có giá trị mặc định.
- “Cấu hình index, chọn vector/hybrid, field lọc, data space, model, rồi phương pháp xếp hạng”: nhiều bước trong đây (chọn loại search, model, ranking) thuộc lúc *tạo search index*, không phải các bước thiết yếu của retriever.

**Ghi nhớ khi thi:** retriever = **index + DMO + data space** (+ filter tuỳ chọn, + output fields).

📚 **Tài liệu Salesforce:** [Help: Retrieve Data (Retrievers)](https://help.salesforce.com/s/articleView?id=data.c360_a_ai_retriever.htm&language=en_US&type=5) · [Help: Manage Retrievers](https://help.salesforce.com/s/articleView?id=data.c360_a_ai_retriever_version.htm&language=en_US&type=5)

Nguồn: [SalesforceExams](https://www.salesforceexams.com/Agentforce-Specialist-Practice-Questions/) Q12

---

### **Question 183**
**Câu hỏi:**
Universal Containers wants to be able to detect with a high level confidence if content generated by a large language model (LLM) contains toxic language.
Which action should an AI Specialist take in the Trust Layer to confirm toxicity is being appropriately managed?

**Các phương án:**
* **A.** Access the Toxicity Detection log in Setup and export all entries where isToxicityDetected is true.
* **B.** Create a flow that sends an email to a specified address each time the toxicity score from the response exceeds a predefined threshold.
* **C.** Create a Trust Layer audit report within Data Cloud that uses a toxicity detector type filter to display toxic responses and their respective scores.

**Đáp án đúng:** **C. Create a Trust Layer audit report within Data Cloud that uses a toxicity detector type filter to display toxic responses and their respective scores.**

**Giải thích:**
Trust Layer audit data, including toxicity scores, is stored in Data 360. To confirm toxicity is detected and managed, build a Trust Layer audit report or dashboard in Data Cloud filtered by the toxicity detector type to see toxic responses and their scores. There is no Toxicity Detection log in Setup to export (A), and a flow that emails someone (B) is not a way to verify detection.

**Giải thích (Tiếng Việt):**
**Câu hỏi đang hỏi gì:** UC muốn phát hiện với độ tin cậy cao nội dung LLM sinh ra có **ngôn ngữ độc hại** hay không. Trong Trust Layer, cần làm gì để xác nhận toxicity đang được quản lý đúng.

**Vì sao chọn “tạo report audit của Trust Layer trong Data Cloud, lọc theo detector type toxicity để xem các phản hồi độc hại và điểm của chúng”:**
- Trust Layer chấm điểm toxicity cho phản hồi (theo các nhóm như hate, violence, sexual, profanity…). Điểm này được lưu trong **audit data ở Data Cloud**.
- Làm report trên dữ liệu audit, lọc theo loại detector = toxicity, cho thấy cụ thể phản hồi nào bị gắn cờ và điểm bao nhiêu → kiểm chứng được cơ chế đang hoạt động.

**Vì sao loại các phương án khác:**
- “Vào Toxicity Detection log trong Setup, export các dòng isToxicityDetected = true”: không có log như vậy trong Setup; dữ liệu nằm trong Data Cloud.
- “Tạo flow gửi email mỗi khi điểm toxicity vượt ngưỡng”: là cách cảnh báo tự chế, không phải cách xác nhận việc quản lý toxicity, và cũng không có sự kiện chuẩn để kích hoạt flow như vậy.

**Ghi nhớ khi thi:** mọi kiểm tra về Trust Layer (masking, toxicity, prompt) → **audit data trong Data Cloud**.

📚 **Tài liệu Salesforce:** [Help: Einstein Trust Layer](https://help.salesforce.com/s/articleView?language=en_US&id=ai.generative_ai_trust_layer.htm&type=5) · [Trailhead: Follow the Response Journey (Trust Layer)](https://trailhead.salesforce.com/content/learn/modules/the-einstein-trust-layer/follow-the-response-journey)

✏️ **Đã sửa giải thích:** Đáp án C giữ nguyên; giải thích gốc kết luận nhầm "Option A is correct" nên đã viết lại.

Nguồn: [SalesforceExams](https://www.salesforceexams.com/Agentforce-Specialist-Practice-Questions/) Q13

---

### **Question 184**
**Câu hỏi:**
An Agentforce is setting up a new org and needs to ensure that users can create and execute prompt templates. The Agentforce Specialist is unsure which roles are necessary for these tasks.
Which permission sets should the Agentforce Specialist assign to users who need to create and execute prompt templates?

**Các phương án:**
* **A.** Prompt Template Manager for creating templates and Data Cloud Admin for executing templates
* **B.** Prompt Template Manager for creating templates and Prompt Template User for executing templates
* **C.** Data Cloud Admin for creating templates and Prompt Template User for executing templates

**Đáp án đúng:** **B. Prompt Template Manager for creating templates and Prompt Template User for executing templates**

**Giải thích:**
To enable users to create and execute prompt templates, the AgentForce Specialist must assign:
Prompt Template Manager
Grants permissions to:
Create, edit, and manage prompt templates.
Configure grounding and instructions.
Prompt Template User
Allows users to:
Run/execute prompt templates (e.g., generate emails, summaries).
Use templates in Flows, Copilot, or UI buttons.
Why Not the Other Options?
A. "Data Cloud Admin":
Not required for prompt templates—this is for Data Cloud model management.
C. "Data Cloud Admin for creation":
Incorrect. Prompt Template Manager is the correct permission for creation.
Reference:
Salesforce Help - Prompt Template Permissions

**Giải thích (Tiếng Việt):**
**Câu hỏi đang hỏi gì:** Org mới, cần cho user **tạo** và **chạy** prompt template. Gán permission set nào cho từng việc.

**Vì sao chọn “Prompt Template Manager để tạo, Prompt Template User để chạy”:**
- **Prompt Template Manager:** truy cập Prompt Builder, tạo, sửa, kích hoạt, quản lý template — dành cho admin hoặc người thiết kế prompt.
- **Prompt Template User:** chạy các template đã kích hoạt từ bên ngoài Prompt Builder (nút trên record, flow, agent, composer email) — dành cho người dùng cuối.

**Vì sao loại các phương án khác:**
- “Data Cloud Admin để chạy template”: Data Cloud Admin là quyền quản trị Data Cloud, không phải quyền chạy template.
- “Data Cloud Admin để tạo template”: tạo template cần Prompt Template Manager, không phải Data Cloud Admin.

**Ghi nhớ khi thi:** **Manager = build, User = run.**

📚 **Tài liệu Salesforce:** [Help: Enable Prompt Builder (permission sets)](https://help.salesforce.com/s/articleView?language=en_US&id=ai.prompt_builder_enable.htm&type=5) · [Help: How Users Work with a Prompt Template](https://help.salesforce.com/s/articleView?id=sf.prompt_builder_how_users_work_with_templates.htm&language=en_US&type=5)

Nguồn: [SalesforceExams](https://www.salesforceexams.com/Agentforce-Specialist-Practice-Questions/) Q17

---

### **Question 185**
**Câu hỏi:**
Universal Containers (UC) wants to build an Agentforce Service Agent that provides the latest, active, and relevant policy and compliance information to customers. The agent must:
Semantically search HR policies, compliance guidelines, and company procedures. Ensure responses are grounded on published Knowledge. Allow Knowledge updates to be reflected immediately without manual reconfiguration. What should UC do to ensure the agent retrieves the right information?

**Các phương án:**
* **A.** Enable the agent to search all internal records and past customer inquiries.
* **B.** Set up an Agentforce Data Library to store and index policy documents for AI retrieval.
* **C.** Manually add policy responses into the AI model to prevent hallucinations.

**Đáp án đúng:** **B. Set up an Agentforce Data Library to store and index policy documents for AI retrieval.**

**Giải thích:**
UC requires an Agentforce Service Agent to deliver accurate, up-to-date policy and compliance info with specific criteria. Let’s evaluate.
Option A: Enable the agent to search all internal records and past customer inquiries. Searching all records and inquiries risks irrelevant or outdated responses, conflicting with the need for published Knowledge grounding and immediate updates. This lacks specificity, making it incorrect.
Option B: Set up an Agentforce Data Library to store and index policy documents for AI retrieval. The Agentforce Data Library integrates with Salesforce Knowledge, indexing HR policies, compliance guidelines, and procedures for semantic search. It ensures grounding in published Knowledge articles, and updates (e.g., new article versions) are reflected instantly without reconfiguration, as the library syncs with Knowledge automatically. This meets all UC requirements, making it the correct answer.
Option C: Manually add policy responses into the AI model to prevent hallucinations. Manually embedding responses into the model isn’t feasible—Agentforce uses pretrained LLMs, not custom training. It also doesn’t support real-time updates, making this incorrect.
Why Option B is Correct: The Data Library meets all criteria—semantic search, Knowledge grounding, and instant updates—per Salesforce’s recommended approach.
Steps to Implement:
1. Upload policy documents to the Data Library (e.g., PDFs, FAQs).
2. Configure semantic search (Einstein Search) for natural language queries.
3. Ground the Agent’s prompts in the Data Library (e.g., {{DataLibrary.HR_Policies}}).
This ensures trusted, self-updating responses aligned with company standards.

**Giải thích (Tiếng Việt):**
**Câu hỏi đang hỏi gì:** Service Agent cần cung cấp thông tin chính sách/tuân thủ **mới nhất, đang hiệu lực**: tìm kiếm ngữ nghĩa trên chính sách HR, hướng dẫn tuân thủ, quy trình; ground trên **Knowledge đã publish**; cập nhật Knowledge phản ánh ngay mà **không cần cấu hình lại**.

**Vì sao chọn “thiết lập Agentforce Data Library để lưu và index tài liệu chính sách cho AI truy xuất”:**
- Data Library (nguồn Knowledge) tự index bài viết, tạo retriever cho tìm kiếm ngữ nghĩa, và chỉ lấy bài **published**.
- Khi bài Knowledge được cập nhật, index đồng bộ theo — đáp ứng yêu cầu “phản ánh ngay, không cấu hình lại”.

**Vì sao loại các phương án khác:**
- “Cho agent tìm trên mọi bản ghi nội bộ và yêu cầu cũ của khách”: phạm vi quá rộng, không đảm bảo chỉ dùng Knowledge đã publish, dễ trả thông tin cũ hoặc nhạy cảm.
- “Đưa thủ công câu trả lời vào model AI”: không thể “nhồi” dữ liệu vào LLM; cách này cũng không tự cập nhật khi chính sách đổi.

**Ghi nhớ khi thi:** “semantic search + published Knowledge + tự cập nhật” → **Agentforce Data Library**.

📚 **Tài liệu Salesforce:** [Trailhead: Upgrade AI with Real-World Data (Data Libraries)](https://trailhead.salesforce.com/content/learn/modules/agentforce-data-library-basics/upgrade-ai-with-real-world-data) · [Help: Set Up & Troubleshoot Data Libraries and Answer Questions with Knowledge](https://help.salesforce.com/s/articleView?id=004333412&language=en_US&type=1)

Nguồn: [SalesforceExams](https://www.salesforceexams.com/Agentforce-Specialist-Practice-Questions/) Q60

---

### **Question 186**
**Câu hỏi:**
Universal Containers (UC) has a Flex prompt template that has been used for the last three months to answer questions based on user input. Now, UC wants to give a PDF as a second input.
What is the best approach for the Agentforce Specialist to meet this requirement?

**Các phương án:**
* **A.** Reindex in order to add a new resource to an existing template.
* **B.** Add a resource anytime by navigating to the Resources section and configuring inputs.
* **C.** Discard the current Flex template and create a new one with a resource.

**Đáp án đúng:** **C. Discard the current Flex template and create a new one with a resource.**

**Giải thích:**
The existing Flex template was built around its original user input, while the new requirement adds a PDF as a second resource input. Create a new Flex template with that resource configured as part of its inputs. Reindexing concerns indexed content, not the template's input definition, and does not add the new resource to the existing template.

**Giải thích (Tiếng Việt):**
**Câu hỏi đang hỏi gì:** Flex template đã dùng 3 tháng, nhận câu hỏi từ người dùng làm input. Giờ UC muốn thêm **một file PDF làm input thứ hai**. Cách tốt nhất là gì.

**Vì sao chọn “bỏ Flex template hiện tại, tạo template mới có thêm resource”:**
- Input (resource) của Flex template được khai báo **lúc tạo template**; sau khi lưu thì không thêm hay sửa được danh sách input.
- Vì vậy muốn có thêm input PDF thì phải tạo Flex template mới với đủ hai input, rồi chuyển các chỗ đang dùng sang template mới.

**Vì sao loại các phương án khác:**
- “Reindex để thêm resource vào template”: reindex liên quan tới search index/dữ liệu, không thay đổi định nghĩa input của template.
- “Thêm resource bất cứ lúc nào ở mục Resources”: sai — mục Resources dùng để chèn dữ liệu vào nội dung prompt; danh sách input của Flex thì cố định sau khi tạo.

**Ghi nhớ khi thi:** input của Flex template **chỉ định nghĩa lúc tạo** (tối đa 5 input); muốn đổi → template mới.

📚 **Tài liệu Salesforce:** [Trailhead: Build a Flex Prompt Template](https://trailhead.salesforce.com/content/learn/projects/quick-start-create-prompt-builder-flex-template/build-a-flex-prompt-template)

Nguồn: [VCEHome](https://www.vcehome.com/exam/agentforce-specialist.html) Q2

---

### **Question 187**
**Câu hỏi:**
Universal Containers (UC) configured a new PDF file ingestion in Data Cloud with all the required fields, and also created the mapping and the search Index. UC is now setting up the retriever and notices a required field is missing.
How should UC resolve this?

**Các phương án:**
* **A.** Create a new custom Data Cloud object that includes the desired field.
* **B.** Update the search index to include the desired field.
* **C.** Modify the retriever's configuration to include the desired field.

**Đáp án đúng:** **B. Update the search index to include the desired field.**

**Giải thích:**
The PDF ingestion and field mapping are already in place, but a field is missing when UC configures the retriever. The retriever can use fields made available through the search index, so UC must update that index to include the desired field. Changing the retriever alone cannot select a field absent from the index.

**Giải thích (Tiếng Việt):**
**Câu hỏi đang hỏi gì:** Đã ingest PDF vào Data Cloud, có mapping và search index. Khi cấu hình retriever thì thấy **thiếu một field cần thiết**. Xử lý thế nào.

**Vì sao chọn “cập nhật search index để thêm field đó”:**
- Retriever chỉ đọc được những gì **search index** chứa: các field được chọn làm nội dung hoặc metadata (dùng để lọc, trả về) khi định nghĩa index.
- Field không có trong index thì retriever không thể chọn. Vì vậy phải sửa index để thêm field (và index lại), rồi mới cấu hình retriever.

**Vì sao loại các phương án khác:**
- “Tạo custom object mới trong Data Cloud chứa field đó”: dữ liệu đã có trong DMO; tạo object mới không giải quyết việc index thiếu field.
- “Sửa cấu hình retriever để thêm field”: retriever không thể thêm field mà index không có.

**Ghi nhớ khi thi:** thứ tự phụ thuộc: **DMO → search index → retriever**. Thiếu ở tầng nào thì sửa ở tầng đó.

📚 **Tài liệu Salesforce:** [Trailhead: Build a Search Index and Retriever](https://trailhead.salesforce.com/content/learn/modules/advanced-rag-with-data-360-and-agentforce/create-a-search-index-retriever-and-prompt-template) · [Help: Retrieve Data (Retrievers)](https://help.salesforce.com/s/articleView?id=data.c360_a_ai_retriever.htm&language=en_US&type=5)

Nguồn: [VCEHome](https://www.vcehome.com/exam/agentforce-specialist.html) Q24

---

### **Question 188**
**Câu hỏi:**
Which method should be used to connect Agentforce-generated AI responses with external data sources such as an ERP system?

**Các phương án:**
* **A.** Data Cloud Synchronization
* **B.** A custom agent action that calls the ERP through a Flow or Apex callout using a Named Credential
* **C.** SOQL Queries inside Apex Actions
* **D.** Trust Layer Dynamic Grounding

**Đáp án đúng:** **B. A custom agent action that calls the ERP through a Flow or Apex callout using a Named Credential**

**Giải thích:**
To use live data from an external system such as an ERP, give the agent a custom action that performs the callout: a Flow (HTTP Callout or External Services) or an Apex invocable method, authenticated with a Named Credential. The action's output is then used in the agent's response. SOQL only queries Salesforce records, Data Cloud synchronization is not a callout mechanism, and 'Trust Layer Dynamic Grounding' is not a Salesforce feature.

**Giải thích (Tiếng Việt):**
**Câu hỏi đang hỏi gì:** Cần kết nối câu trả lời của agent với **dữ liệu ở hệ thống ngoài như ERP**. Nên dùng phương pháp nào.

**Vì sao chọn “custom agent action gọi ERP qua Flow hoặc Apex callout dùng Named Credential”:**
- Agent lấy dữ liệu bên ngoài bằng **action**: action có thể là Flow (dùng HTTP Callout/External Services) hoặc Apex invocable method.
- Callout xác thực qua **Named Credential**; kết quả trả về được agent dùng để trả lời. Đây là mẫu tích hợp chuẩn, an toàn.

**Vì sao loại các phương án khác:**
- Data Cloud Synchronization: không phải cơ chế gọi ERP theo thời gian thực từ agent.
- SOQL Queries inside Apex Actions: SOQL chỉ truy vấn dữ liệu *trong* Salesforce, không lấy được dữ liệu ERP.
- Trust Layer Dynamic Grounding: không phải tính năng có thật để kết nối hệ thống ngoài.

**Ghi nhớ khi thi:** dữ liệu ngoài, thời gian thực → **action (Flow/Apex) + Named Credential**; dữ liệu ngoài, không muốn copy → **Zero Copy**.

📚 **Tài liệu Salesforce:** [Developer Blog: Invoke Agentforce Agents with Apex and Flow](https://developer.salesforce.com/blogs/2025/04/invoke-agentforce-agents-with-apex-and-flow) · [Help: Standard Agent Action Reference](https://help.salesforce.com/s/articleView?language=en_US&id=sf.copilot_actions_ref.htm&type=5)

✏️ **Đã viết lại câu hỏi/phương án** (tin cậy: Cao): Phương án B gốc là "Agentforce External API Calls" – không phải tính năng có thật; đã thay bằng cách làm thực tế.

Nguồn: [VCEHome](https://www.vcehome.com/exam/agentforce-specialist.html) Q27

---

### **Question 189**
**Câu hỏi:**
An AgentForce Specialist wants to troubleshoot an agent that is hallucinating weblinks. The agent has an action that uses a prompt template, which is using a knowledge retriever, to generate the output text that the agent will use.
Which process is appropriate to find the root cause of the hallucination behavior?

**Các phương án:**
* **A.** Examine the topic name and classification description for hallucination guardrails.
* **B.** Examine the prompt instructions and contents of the chunks shown in the resolved prompt output.
* **C.** Examine the topic instructions and ensure the word "ALWAYS" is used in the hallucination guardrails.

**Đáp án đúng:** **B. Examine the prompt instructions and contents of the chunks shown in the resolved prompt output.**

**Giải thích:**
The generated links depend on both the prompt instructions and the knowledge chunks supplied to the prompt. Inspecting the resolved prompt output reveals what source content the model received and what it was told to do with it. That is the point in this process where an unsupported link can be traced.

**Giải thích (Tiếng Việt):**
**Câu hỏi đang hỏi gì:** Agent **bịa ra link web** (hallucination). Action của agent dùng prompt template có knowledge retriever để tạo nội dung. Quy trình nào giúp tìm nguyên nhân gốc.

**Vì sao chọn “xem instruction của prompt và nội dung các chunk trong resolved prompt”:**
- **Resolved prompt** là prompt sau khi đã điền đầy đủ dữ liệu — đúng những gì LLM nhận được. Xem nó (qua Prompt Builder preview hoặc Session Tracing) cho biết:
  - Các chunk retriever trả về có chứa link thật không. Nếu không có, LLM đang tự bịa.
  - Instruction có yêu cầu “đưa link” mà không ràng buộc “chỉ dùng link có trong nguồn” không.
- Từ đó sửa instruction (ví dụ: chỉ dùng URL xuất hiện trong dữ liệu đã cho) hoặc sửa dữ liệu nguồn.

**Vì sao loại các phương án khác:**
- “Xem tên topic và classification description để tìm guardrail chống hallucination”: hai field này dùng để *chọn topic*, không quyết định nội dung prompt sinh ra link.
- “Đảm bảo dùng từ ALWAYS trong topic instruction”: không tìm ra nguyên nhân; vấn đề nằm ở prompt template và dữ liệu retriever, không ở topic instruction.

**Ghi nhớ khi thi:** gỡ lỗi nội dung do prompt tạo ra → **xem resolved prompt** (instruction + dữ liệu grounding).

📚 **Tài liệu Salesforce:** [Trailhead: Review, Revise, and Save Prompt Templates](https://trailhead.salesforce.com/content/learn/modules/prompt-builder-basics/review-revise-and-repeat-testing-prompt-templates) · [Help: Using Retrieval Augmented Generation](https://help.salesforce.com/s/articleView?language=en_US&id=data.c360_a_rag_overview.htm&type=5)

Nguồn: [VCEHome](https://www.vcehome.com/exam/agentforce-specialist.html) Q31

---

### **Question 190**
**Câu hỏi:**
Universal Containers (UC) plans to answer questions based on similar cases that have been successfully resolved in the past.
What should UC consider when implementing this approach?

**Các phương án:**
* **A.** No action is needed, as past cases are used to answer the question.
* **B.** Create a data model object (DMO) based on Case object and create an index on it.
* **C.** Create an unstructured data model object (UDMO) based on Case object and create an index on it.

**Đáp án đúng:** **B. Create a data model object (DMO) based on Case object and create an index on it.**

**Giải thích:**
Cases are structured CRM data. They are brought into Data 360 through the CRM connector and mapped to a Case data model object (DMO). A search index is then created on the Case DMO's text fields so a retriever can find similar resolved cases. Unstructured DMOs (UDMOs) are for unstructured content such as PDFs or HTML files, and simply having historical cases (A) does not make them searchable.

**Giải thích (Tiếng Việt):**
**Câu hỏi đang hỏi gì:** UC muốn agent trả lời dựa trên **các case tương tự đã được giải quyết** trong quá khứ. Cần cân nhắc gì khi triển khai.

**Vì sao chọn “dùng DMO dựa trên object Case và tạo search index trên đó”:**
- Case là dữ liệu CRM có cấu trúc. Khi đưa vào Data 360 qua CRM connector, nó được map vào **DMO Case**.
- Tạo **search index** trên các field văn bản của Case DMO (Subject, Description, Resolution…) để retriever tìm được case tương tự theo ngữ nghĩa.

**Vì sao loại các phương án khác:**
- “Không cần làm gì vì case cũ tự được dùng”: agent không tự “nhớ” dữ liệu cũ; phải index và có retriever.
- “Tạo UDMO dựa trên Case”: UDMO dành cho nội dung **không cấu trúc** (file PDF, HTML, transcript); dữ liệu Case dùng DMO thông thường.

**Ghi nhớ khi thi:** bản ghi CRM → **DMO**; file/tài liệu → **UDMO**. Search index tạo được trên cả hai.

📚 **Tài liệu Salesforce:** [Help: Using Retrieval Augmented Generation](https://help.salesforce.com/s/articleView?language=en_US&id=data.c360_a_rag_overview.htm&type=5) · [Trailhead: Build a Search Index and Retriever](https://trailhead.salesforce.com/content/learn/modules/advanced-rag-with-data-360-and-agentforce/create-a-search-index-retriever-and-prompt-template)

✅ **Đã sửa đáp án** (tin cậy: Trung bình): Bản Link7 ghi đáp án C (UDMO) – UDMO dùng cho file không cấu trúc.

Nguồn: [VCEHome](https://www.vcehome.com/exam/agentforce-specialist.html) Q42, [CertSteps](https://www.certsteps.com/exams/Salesforce/agentforce-specialist/test/) Q42 (ghi sai đáp án)

---

### **Question 191**
**Câu hỏi:**
A company wants to retrieve patient history details to augment the AI agent response. The company wants to leverage the Data Cloud search index feature.
What is best practice when considering retrieval-augmented generation (RAG) for information that may contain personally identifiable information (PII)?

**Các phương án:**
* **A.** Depend on the agent's prompt to avoid exposing PII.
* **B.** Encrypt embeddings, but still index PII records.
* **C.** Mask sensitive fields and index only non-PII data.

**Đáp án đúng:** **C. Mask sensitive fields and index only non-PII data.**

**Giải thích:**
According to the AgentForce Data Governance and RAG Security Guidelines, when implementing retrieval-augmented generation (RAG) using Data Cloud search indexes, best practice is to ensure that personally identifiable information (PII) and other sensitive data are never indexed or embedded in the retrieval system. The documented recommendation is to mask or exclude sensitive fields before creating embeddings or indexing content. This prevents the LLM from accessing or generating responses that could inadvertently expose confidential information. Option A is incorrect because relying solely on prompt instructions does not prevent the retrieval layer from exposing sensitive content. Option B is also incorrect — encryption alone does not mitigate privacy risk since embeddings can still semantically reveal PII if indexed.

**Giải thích (Tiếng Việt):**
**Câu hỏi đang hỏi gì:** Muốn dùng search index của Data Cloud để lấy lịch sử bệnh nhân làm dữ liệu cho agent. Best practice nào với dữ liệu có **PII**.

**Vì sao chọn “che các field nhạy cảm và chỉ index dữ liệu không chứa PII”:**
- Thứ gì đã được index thì có thể bị retriever trả về và đưa vào câu trả lời. Cách an toàn nhất là **không đưa PII vào index ngay từ đầu**: chọn field cẩn thận, loại hoặc che các field nhạy cảm.
- Đây là nguyên tắc tối thiểu hoá dữ liệu: bảo vệ ở tầng dữ liệu thay vì trông chờ ở tầng prompt.

**Vì sao loại các phương án khác:**
- “Dựa vào prompt của agent để tránh lộ PII”: instruction không đảm bảo; nếu PII đã có trong dữ liệu truy xuất thì vẫn có thể lộ.
- “Mã hoá embedding nhưng vẫn index PII”: dữ liệu vẫn nằm trong index và vẫn có thể được truy xuất, giải mã để dùng trong câu trả lời — rủi ro vẫn còn.

**Ghi nhớ khi thi:** PII trong RAG → **không index PII** (che/loại trước khi index).

📚 **Tài liệu Salesforce:** [Help: Using Retrieval Augmented Generation](https://help.salesforce.com/s/articleView?language=en_US&id=data.c360_a_rag_overview.htm&type=5) · [Help: Einstein Trust Layer](https://help.salesforce.com/s/articleView?language=en_US&id=ai.generative_ai_trust_layer.htm&type=5)

Nguồn: [VCEHome](https://www.vcehome.com/exam/agentforce-specialist.html) Q52, [CertSteps](https://www.certsteps.com/exams/Salesforce/agentforce-specialist/test/) Q66

---

### **Question 192**
**Câu hỏi:**
Universal Containers is implementing a Retrieval-Augmented Generation (RAG) solution where the knowledge store contains Spanish articles, but users will query the agent in French and English. The Agentforce Specialist needs to ensure the retriever can accurately find relevant articles despite the language differences.
What should the specialist do to meet this requirement?

**Các phương án:**
* **A.** Use the multilingual-e5-large embedding model for French and Spanish language users.
* **B.** Use the multilingual-e5-large embedding model for French and English language users.
* **C.** Use the multilingual-e5-large embedding model to handle all languages.

**Đáp án đúng:** **C. Use the multilingual-e5-large embedding model to handle all languages.**

**Giải thích:**
The Spanish articles and the French and English queries need embeddings that can be compared across languages. Use multilingual-e5-large to handle all three languages, including the language of the stored articles. Embedding both the articles and queries with the multilingual model lets the retriever match content across the language boundary.

**Giải thích (Tiếng Việt):**
**Câu hỏi đang hỏi gì:** Kho tri thức là **bài tiếng Tây Ban Nha**, nhưng người dùng hỏi bằng **tiếng Pháp và tiếng Anh**. Làm sao để retriever vẫn tìm đúng bài.

**Vì sao chọn “dùng embedding model multilingual-e5-large cho tất cả các ngôn ngữ”:**
- Embedding đa ngôn ngữ đặt các câu cùng nghĩa ở các ngôn ngữ khác nhau vào cùng một không gian vector. Câu hỏi tiếng Pháp về “hoàn tiền” sẽ gần vector với bài tiếng Tây Ban Nha nói về “hoàn tiền”.
- Điều kiện là **cả tài liệu và câu hỏi đều được embed bằng cùng một model**. Vì vậy phải dùng multilingual-e5-large cho mọi ngôn ngữ, kể cả nội dung tiếng Tây Ban Nha khi index.

**Vì sao loại các phương án khác:**
- “Chỉ cho người dùng tiếng Pháp và Tây Ban Nha” / “Chỉ cho người dùng tiếng Pháp và Anh”: embed mỗi phía bằng model khác nhau thì vector không so sánh được; phải dùng một model chung cho tất cả.

**Ghi nhớ khi thi:** truy vấn và tài liệu khác ngôn ngữ → **một embedding model đa ngôn ngữ cho tất cả**.

📚 **Tài liệu Salesforce:** [Trailhead: Build a Search Index and Retriever](https://trailhead.salesforce.com/content/learn/modules/advanced-rag-with-data-360-and-agentforce/create-a-search-index-retriever-and-prompt-template) · [Help: Using Retrieval Augmented Generation](https://help.salesforce.com/s/articleView?language=en_US&id=data.c360_a_rag_overview.htm&type=5)

Nguồn: [VCEHome](https://www.vcehome.com/exam/agentforce-specialist.html) Q55

---

### **Question 193**
**Câu hỏi:**
How is Data Cloud leveraged by the Answer Questions with Knowledge action in Agentforce?

**Các phương án:**
* **A.** Data Cloud is not required; the articles can be accessed directly from the CRM by the agent.
* **B.** Data Cloud stores and manages the Indexed Knowledge articles.
* **C.** Data Cloud provides the real-time data streams that update the Knowledge articles.

**Đáp án đúng:** **B. Data Cloud stores and manages the Indexed Knowledge articles.**

**Giải thích:**
Answer Questions with Knowledge depends on Knowledge content being available for retrieval. Data Cloud stores and manages the indexed Knowledge articles used by that action. Indexing makes the article content searchable for relevant answers; Data Cloud's role here is managing that indexed source, not updating the articles through live streams.

**Giải thích (Tiếng Việt):**
**Câu hỏi đang hỏi gì:** Action **Answer Questions with Knowledge** của Agentforce dùng Data Cloud như thế nào.

**Vì sao chọn “Data Cloud lưu và quản lý các bài Knowledge đã được index”:**
- Action này dùng RAG: bài Knowledge được đưa vào Data Cloud, chia chunk, vector hoá và lưu trong search index (thường qua Agentforce Data Library).
- Khi người dùng hỏi, retriever tìm các chunk liên quan trong index đó, rồi LLM viết câu trả lời dựa trên chunk.

**Vì sao loại các phương án khác:**
- “Không cần Data Cloud, agent đọc thẳng từ CRM”: cách làm hiện tại của action này dựa vào search index trong Data Cloud để tìm kiếm ngữ nghĩa.
- “Data Cloud cung cấp luồng dữ liệu thời gian thực để cập nhật bài Knowledge”: Data Cloud không sửa bài Knowledge; Knowledge vẫn được quản lý trong CRM.

**Ghi nhớ khi thi:** Answer Questions with Knowledge = **Knowledge → index trong Data Cloud → retriever → LLM**.

📚 **Tài liệu Salesforce:** [Help: Set Up & Troubleshoot Data Libraries and Answer Questions with Knowledge](https://help.salesforce.com/s/articleView?id=004333412&language=en_US&type=1) · [Help: Using Retrieval Augmented Generation](https://help.salesforce.com/s/articleView?language=en_US&id=data.c360_a_rag_overview.htm&type=5)

Nguồn: [VCEHome](https://www.vcehome.com/exam/agentforce-specialist.html) Q60

---

### **Question 194**
**Câu hỏi:**
Universal Containers (UC) wants its AI agent to return responses quickly. UC needs to optimize the retriever's configuration to ensure minimal latency when grounding AI responses.
Which configuration aspect should UC prioritize?

**Các phương án:**
* **A.** Configure the retriever to operate in dynamic mode so that it modifies the search Index structure at runtime.
* **B.** Ensure the retriever's filters are defined to limit the scope of each search efficiently.
* **C.** Increase the recency bias setting for the retriever limiting scope to more recent data.

**Đáp án đúng:** **B. Ensure the retriever's filters are defined to limit the scope of each search efficiently.**

**Giải thích:**
The retriever must search for grounding content before the agent can respond. Well-defined filters narrow the scope of each search to relevant data, reducing the amount the retriever must examine and helping minimize latency. The key configuration choice is the search scope itself, rather than changing the index structure at runtime.

**Giải thích (Tiếng Việt):**
**Câu hỏi đang hỏi gì:** Muốn agent trả lời nhanh; cần tối ưu cấu hình retriever để **độ trễ thấp nhất** khi grounding. Ưu tiên khía cạnh nào.

**Vì sao chọn “định nghĩa filter để giới hạn phạm vi mỗi lần tìm một cách hiệu quả”:**
- Filter (pre-filter) thu hẹp tập dữ liệu cần xét trước khi tính độ tương đồng, nên tìm nhanh hơn và kết quả cũng liên quan hơn.
- Kết quả gọn hơn cũng làm prompt ngắn hơn, LLM xử lý nhanh hơn.

**Vì sao loại các phương án khác:**
- “Cho retriever chạy dynamic mode, sửa cấu trúc index khi chạy”: không có chế độ nào như vậy; sửa index lúc chạy chỉ làm chậm hơn.
- “Tăng recency bias”: thay đổi *thứ tự xếp hạng* theo độ mới, không giảm khối lượng tìm kiếm; thường cấu hình ở index (ranking factor), không phải đòn bẩy cho độ trễ.

**Ghi nhớ khi thi:** nhanh hơn và chính xác hơn → **filter để thu hẹp phạm vi**.

📚 **Tài liệu Salesforce:** [Help: Retrieve Data (Retrievers)](https://help.salesforce.com/s/articleView?id=data.c360_a_ai_retriever.htm&language=en_US&type=5) · [Help: Manage Retrievers](https://help.salesforce.com/s/articleView?id=data.c360_a_ai_retriever_version.htm&language=en_US&type=5)

Nguồn: [VCEHome](https://www.vcehome.com/exam/agentforce-specialist.html) Q65

---

### **Question 195**
**Câu hỏi:**
In a Knowledge-based data library, which capability does enabling the "Filter by Knowledge Data Categories" option provide?

**Các phương án:**
* **A.** It applies custom metadata from the selected data categories to the Knowledge articles, aiming to enhance search relevance.
* **B.** It organizes the indexed Knowledge articles into separate sections based on their assigned data categories.
* **C.** It limits the indexed articles to only those belonging to selected data categories, thereby improving indexing precision.

**Đáp án đúng:** **C. It limits the indexed articles to only those belonging to selected data categories, thereby improving indexing precision.**

**Giải thích:**
The selected Knowledge data categories define which articles are eligible to enter the index. Enabling the filter limits indexed articles to those belonging to those categories, narrowing the material available for retrieval. It does not merely arrange articles into sections or attach extra descriptive metadata to every article.

**Giải thích (Tiếng Việt):**
**Câu hỏi đang hỏi gì:** Trong Data Library dạng Knowledge, bật tuỳ chọn **Filter by Knowledge Data Categories** mang lại gì.

**Vì sao chọn “chỉ index những bài thuộc các data category được chọn, tăng độ chính xác của index”:**
- Data category dùng để phân loại bài Knowledge (theo sản phẩm, khu vực, đối tượng…). Bật filter này thì chỉ bài thuộc category đã chọn mới được đưa vào index.
- Nhờ đó agent chỉ trả lời từ nhóm bài phù hợp (ví dụ chỉ sản phẩm A, chỉ khách hàng bên ngoài).

**Vì sao loại các phương án khác:**
- “Gắn metadata từ category vào bài để tăng mức liên quan”: không phải tác dụng của tuỳ chọn này; nó lọc, không gắn thêm metadata.
- “Sắp xếp bài đã index thành các phần riêng theo category”: không tạo các phần riêng; chỉ đơn giản là giới hạn bài nào được index.

**Ghi nhớ khi thi:** Filter by Data Categories = **giới hạn bài được index**.

📚 **Tài liệu Salesforce:** [Help: Set Up & Troubleshoot Data Libraries and Answer Questions with Knowledge](https://help.salesforce.com/s/articleView?id=004333412&language=en_US&type=1) · [Trailhead: Upgrade AI with Real-World Data (Data Libraries)](https://trailhead.salesforce.com/content/learn/modules/agentforce-data-library-basics/upgrade-ai-with-real-world-data)

Nguồn: [VCEHome](https://www.vcehome.com/exam/agentforce-specialist.html) Q66

---

### **Question 196**
**Câu hỏi:**
Which Salesforce feature is used to evaluate the safety of AI-generated content by analyzing for toxicity?

**Các phương án:**
* **A.** Einstein Trust Layer
* **B.** Prompt Builder
* **C.** Secure Data Retrieval
* **D.** Planner Service

**Đáp án đúng:** **A. Einstein Trust Layer**

**Giải thích:**
Toxicity analysis evaluates whether generated content contains harmful language. The Einstein Trust Layer is the Salesforce feature that applies this kind of safety evaluation to AI output. That makes it the relevant control when the question asks specifically about checking the safety of a response.

**Giải thích (Tiếng Việt):**
**Câu hỏi đang hỏi gì:** Tính năng nào của Salesforce đánh giá độ an toàn của nội dung AI sinh ra bằng cách **phân tích toxicity**.

**Vì sao chọn Einstein Trust Layer:**
- Trust Layer có **toxicity detection**: chấm điểm phản hồi (và prompt) theo các nhóm như hate, violence, sexual, profanity… trước khi trả cho người dùng, và lưu điểm vào audit data.

**Vì sao loại các phương án khác:**
- Prompt Builder: công cụ tạo prompt template; việc chấm toxicity do Trust Layer làm khi template chạy.
- Secure Data Retrieval: đảm bảo dữ liệu grounding tuân theo quyền user, không chấm toxicity.
- Planner Service: thành phần lập kế hoạch/chọn action của Copilot cũ, không liên quan an toàn nội dung.

**Ghi nhớ khi thi:** an toàn nội dung (toxicity) → **Einstein Trust Layer**.

📚 **Tài liệu Salesforce:** [Help: Einstein Trust Layer](https://help.salesforce.com/s/articleView?language=en_US&id=ai.generative_ai_trust_layer.htm&type=5) · [Trailhead: Follow the Response Journey (Trust Layer)](https://trailhead.salesforce.com/content/learn/modules/the-einstein-trust-layer/follow-the-response-journey)

Nguồn: [VCEHome](https://www.vcehome.com/exam/agentforce-specialist.html) Q67

---

### **Question 197**
**Câu hỏi:**
Universal Containers (UC) has configured a data library and wants to restrict indexing of knowledge articles to articles which are only publicly available in their knowledge base. UC also wants the agent to link sources that the large language model (LLM) grounded its response on.
Which settings should help UC with this?

**Các phương án:**
* **A.** In the data library setting window, under Knowledge Settings, enable Use Public Knowledge Article and select Show Sources.
* **B.** In the data library setting window, under Knowledge Settings, enable Use Public Knowledge Article. It is not possible to display articles that the LLM grounded its response in.
* **C.** Use Data Categories to categorize publicly available articles to index. Sources are automatically displayed when knowledge articles are categorized as Public.

**Đáp án đúng:** **A. In the data library setting window, under Knowledge Settings, enable Use Public Knowledge Article and select Show Sources.**

**Giải thích:**
According to the AgentForce Data Library Configuration Guide, within the data library settings, under Knowledge Settings, enable "Use Public Knowledge Articles" to restrict indexing to publicly visible content. To display citations, enable "Show Sources" so the agent links the specific articles used to ground its response. Option B is incorrect because Salesforce explicitly supports source display through the "Show Sources" setting. Option C incorrectly assumes that Data Categories control indexing visibility; this is handled by Knowledge Settings.

**Giải thích (Tiếng Việt):**
**Câu hỏi đang hỏi gì:** UC muốn Data Library **chỉ index bài Knowledge công khai**, và muốn agent **hiển thị link nguồn** mà LLM đã dựa vào để trả lời.

**Vì sao chọn “trong Knowledge Settings của Data Library, bật Use Public Knowledge Articles và chọn Show Sources”:**
- **Use Public Knowledge Articles:** chỉ index những bài được đánh dấu công khai (ví dụ hiển thị cho khách) — phù hợp agent phục vụ khách bên ngoài.
- **Show Sources:** agent kèm trích dẫn/link tới bài Knowledge đã dùng để ground câu trả lời, giúp người dùng kiểm chứng.

**Vì sao loại các phương án khác:**
- “Bật Use Public Knowledge Articles, nhưng không thể hiển thị nguồn”: sai — có tuỳ chọn Show Sources.
- “Dùng Data Categories để phân loại bài công khai; nguồn tự hiển thị khi bài là Public”: data category không phải cách xác định bài công khai, và nguồn không tự hiển thị nếu không bật Show Sources.

**Ghi nhớ khi thi:** Data Library Knowledge có **Use Public Knowledge Articles** (giới hạn index) và **Show Sources** (trích dẫn nguồn).

📚 **Tài liệu Salesforce:** [Help: Set Up & Troubleshoot Data Libraries and Answer Questions with Knowledge](https://help.salesforce.com/s/articleView?id=004333412&language=en_US&type=1) · [Trailhead: Upgrade AI with Real-World Data (Data Libraries)](https://trailhead.salesforce.com/content/learn/modules/agentforce-data-library-basics/upgrade-ai-with-real-world-data)

Nguồn: [CertSteps](https://www.certsteps.com/exams/Salesforce/agentforce-specialist/test/) Q4

---

### **Question 198**
**Câu hỏi:**
Coral Cloud Resorts wants to handle frequent customer misspellings of package names in queries.
Which approach should the Agentforce Specialist implement?

**Các phương án:**
* **A.** Hybrid search
* **B.** Vector search
* **C.** Keyword search

**Đáp án đúng:** **B. Vector search**

**Giải thích:**
Vector search (semantic search) is best suited for handling spelling variations, synonyms, and phonetically similar queries. It enables fuzzy matching through semantic embeddings, allowing retrieval of relevant documents even when user queries contain typos, abbreviations, or informal phrasing. Hybrid search (A) is effective when combining structured and unstructured queries but is not primarily designed for spelling tolerance. Keyword search (C) relies on exact term matching and fails when users misspell words.

**Giải thích (Tiếng Việt):**
**Câu hỏi đang hỏi gì:** Khách hàng thường **gõ sai chính tả** tên gói du lịch. Nên dùng cách tìm kiếm nào.

**Vì sao chọn vector search (theo bộ đề):**
- Vector/semantic search so sánh theo *ý nghĩa* của câu chứ không khớp từng ký tự. Một từ sai chính tả nhẹ thường vẫn cho vector gần với từ đúng, nên vẫn tìm ra tài liệu liên quan.

**Vì sao loại các phương án khác:**
- Keyword search: khớp chính xác từ; gõ sai một chữ là không khớp → kém nhất với lỗi chính tả.
- Hybrid search: có thành phần keyword; bộ đề cho rằng phần keyword không giúp gì với lỗi chính tả, và hybrid không được thiết kế chủ yếu cho việc chịu lỗi chính tả.

**Ghi nhớ khi thi:** lỗi chính tả, từ đồng nghĩa, cách nói tự nhiên → **vector/semantic**; mã/số chính xác → **keyword**; cả hai loại câu hỏi hoặc từ mơ hồ → **hybrid**.

📚 **Tài liệu Salesforce:** [Trailhead: Optimize Hybrid Search Results for RAG](https://trailhead.salesforce.com/content/learn/modules/hybrid-search-for-rag-quick-look/optimize-hybrid-search-results-for-rag) · [Help: Using Retrieval Augmented Generation](https://help.salesforce.com/s/articleView?language=en_US&id=data.c360_a_rag_overview.htm&type=5)

Nguồn: [CertSteps](https://www.certsteps.com/exams/Salesforce/agentforce-specialist/test/) Q5

---

### **Question 199**
**Câu hỏi:**
Universal Containers is indexing millions of product manuals where users may ask both structured queries (model numbers) and natural language questions (for example, "How do I reset my device?").
Which retrieval approach should the company use?

**Các phương án:**
* **A.** Use keyword search only, since model numbers dominate queries.
* **B.** Use semantic search only, as natural language is always preferred.
* **C.** Use hybrid search to combine keyword precision with semantic flexibility.

**Đáp án đúng:** **C. Use hybrid search to combine keyword precision with semantic flexibility.**

**Giải thích:**
According to the AgentForce Retrieval Optimization Guide, when users ask both structured (exact) and unstructured (natural language) questions, the best practice is hybrid search. It combines the precision of keyword retrieval for structured terms (model numbers) with the semantic flexibility of vector search for natural language queries. Keyword-only (A) fails for natural language; semantic-only (B) may misinterpret structured identifiers like model numbers.

**Giải thích (Tiếng Việt):**
**Câu hỏi đang hỏi gì:** Index hàng triệu hướng dẫn sử dụng; người dùng hỏi cả **truy vấn có cấu trúc** (số model) lẫn **câu hỏi tự nhiên** (“Làm sao reset thiết bị?”). Chọn cách truy xuất nào.

**Vì sao chọn hybrid search:**
- Hybrid kết hợp **keyword** (khớp chính xác số model như “XJ-200”) với **semantic** (hiểu câu hỏi tự nhiên). Kết quả hai phía được trộn và xếp hạng lại.
- Đáp ứng cả hai loại câu hỏi trong cùng một hệ thống.

**Vì sao loại các phương án khác:**
- “Chỉ keyword vì số model chiếm đa số”: câu hỏi tự nhiên sẽ trả kết quả kém.
- “Chỉ semantic vì ngôn ngữ tự nhiên luôn tốt hơn”: semantic có thể hiểu sai định danh như số model và trả về model “na ná”.

**Ghi nhớ khi thi:** đề có **cả** mã/định danh **và** câu hỏi tự nhiên → **hybrid**.

📚 **Tài liệu Salesforce:** [Trailhead: Optimize Hybrid Search Results for RAG](https://trailhead.salesforce.com/content/learn/modules/hybrid-search-for-rag-quick-look/optimize-hybrid-search-results-for-rag) · [Help: Using Retrieval Augmented Generation](https://help.salesforce.com/s/articleView?language=en_US&id=data.c360_a_rag_overview.htm&type=5)

Nguồn: [CertSteps](https://www.certsteps.com/exams/Salesforce/agentforce-specialist/test/) Q9

---

### **Question 200**
**Câu hỏi:**
What is the primary advantage of creating an individual retriever instead of the default retriever?

**Các phương án:**
* **A.** Individual retrievers can aggregate multiple data spaces and data model objects (DMOs) into a unified retriever output.
* **B.** Individual retrievers allow the configuration of filters, specified fields, and how many results are returned.
* **C.** Individual retrievers automatically generate new search indexes and dynamically update vectors.

**Đáp án đúng:** **B. Individual retrievers allow the configuration of filters, specified fields, and how many results are returned.**

**Giải thích:**
The AgentForce Data Cloud and Retrieval Configuration Guide explains that individual retrievers offer customization flexibility beyond the default retriever. Individual retrievers allow specialists to define filters, select specific fields for retrieval, and configure result limits, providing fine-grained control over data recall and relevance. Option A is incorrect because aggregation across multiple data spaces is managed through composite retrievers. Option C is also incorrect — retrievers do not automatically generate or update indexes; indexing is handled separately within Data Cloud.

**Giải thích (Tiếng Việt):**
**Câu hỏi đang hỏi gì:** Lợi ích chính của việc tạo **individual (custom) retriever** thay vì dùng default retriever.

**Vì sao chọn “cho phép cấu hình filter, chọn field trả về và số lượng kết quả”:**
- Default retriever dùng cấu hình mặc định trên toàn index. Individual retriever cho bạn tinh chỉnh: thêm **filter** (tối đa 10 điều kiện), chọn **field output** (chunk, tiêu đề, link…), và đặt **số kết quả** trả về.
- Nhờ đó kết quả sát use case hơn.

**Vì sao loại các phương án khác:**
- “Gộp nhiều data space và DMO thành một kết quả”: một individual retriever chỉ dùng **một search index**; muốn gộp nhiều nguồn thì dùng **ensemble retriever**.
- “Tự tạo search index mới và cập nhật vector”: retriever không tạo index; index được tạo và cập nhật riêng.

**Ghi nhớ khi thi:** individual retriever = **1 index + filter + output fields + số kết quả**; nhiều nguồn → **ensemble retriever**.

📚 **Tài liệu Salesforce:** [Help: Retrieve Data (Retrievers)](https://help.salesforce.com/s/articleView?id=data.c360_a_ai_retriever.htm&language=en_US&type=5) · [Help: Manage Retrievers](https://help.salesforce.com/s/articleView?id=data.c360_a_ai_retriever_version.htm&language=en_US&type=5)

Nguồn: [CertSteps](https://www.certsteps.com/exams/Salesforce/agentforce-specialist/test/) Q15

---

### **Question 201**
**Câu hỏi:**
Support agents at Universal Containers are using Agentforce to find troubleshooting information. They've reported that the agent frequently provides knowledge articles that are outdated, even when newer versions of the articles are available. The administrator has confirmed that all articles are correctly chunked and indexed.
Which configuration change in the Data Cloud hybrid search index best addresses this problem?

**Các phương án:**
* **A.** Disable the keyword index to rely solely on the vector index.
* **B.** Switch the chunking strategy from section-aware to fixed-size.
* **C.** Add a ranking factor for recency based on the LastModifiedDate field.

**Đáp án đúng:** **C. Add a ranking factor for recency based on the LastModifiedDate field.**

**Giải thích:**
When outdated Knowledge articles appear before newer ones, administrators should configure ranking factors that prioritize content based on recency. Adding a recency ranking factor using the LastModifiedDate or LastPublishedDate fields ensures the retrieval prioritizes the most up-to-date documents. Option A (disabling keyword index) removes precision and does not address recency. Option B (changing chunking strategy) affects data segmentation, not ranking order.

**Giải thích (Tiếng Việt):**
**Câu hỏi đang hỏi gì:** Agent hay trả về bài Knowledge **phiên bản cũ** dù đã có bản mới; bài đã được chunk và index đúng. Thay đổi cấu hình nào trong **hybrid search index** giải quyết tốt nhất.

**Vì sao chọn “thêm ranking factor theo độ mới (recency) dựa trên field LastModifiedDate”:**
- Hybrid search index trong Data 360 hỗ trợ **ranking factors** (ví dụ recency, popularity) để điều chỉnh thứ tự kết quả.
- Ranking factor theo LastModifiedDate đẩy bài mới cập nhật lên trên bài cũ có nội dung tương tự → giải quyết đúng vấn đề.

**Vì sao loại các phương án khác:**
- “Tắt keyword index, chỉ dùng vector”: mất độ chính xác keyword và không giải quyết chuyện độ mới.
- “Đổi chunking từ section-aware sang fixed-size”: chunking ảnh hưởng cách cắt nội dung, không ảnh hưởng việc ưu tiên bài mới; dữ liệu đã chunk đúng rồi.

**Ghi nhớ khi thi:** muốn ưu tiên nội dung mới → **recency ranking factor**; muốn loại hẳn nội dung cũ → **filter**.

📚 **Tài liệu Salesforce:** [Trailhead: Optimize Hybrid Search Results for RAG](https://trailhead.salesforce.com/content/learn/modules/hybrid-search-for-rag-quick-look/optimize-hybrid-search-results-for-rag) · [Trailhead: Build a Search Index and Retriever](https://trailhead.salesforce.com/content/learn/modules/advanced-rag-with-data-360-and-agentforce/create-a-search-index-retriever-and-prompt-template)

Nguồn: [CertSteps](https://www.certsteps.com/exams/Salesforce/agentforce-specialist/test/) Q20

---

### **Question 202**
**Câu hỏi:**
A business stakeholder wants to use AI to generate a summary based on Data Cloud data.
Which method(s) should the stakeholder use to access Data Cloud data from Prompt Builder?

**Các phương án:**
* **A.** Accessing data model objects (DMOs) directly in Flex templates, using Data Cloud related lists, and fetching Data Cloud data using prompt-initiated flows
* **B.** Using Data Cloud related lists and fetching Data Cloud data using prompt-initiated flows
* **C.** Using only external APIs to import Data Cloud data into Prompt Builder

**Đáp án đúng:** **B. Using Data Cloud related lists and fetching Data Cloud data using prompt-initiated flows**

**Giải thích:**
Data Cloud information can be accessed in Prompt Builder through Data Cloud related lists or prompt-initiated flows which fetch relevant data dynamically. Option A is incorrect because direct access to data model objects (DMOs) in Flex templates is not supported in Prompt Builder. Option C (external APIs) is unnecessary as Prompt Builder has native integration with Data Cloud.

**Giải thích (Tiếng Việt):**
**Câu hỏi đang hỏi gì:** Muốn dùng AI tóm tắt dựa trên **dữ liệu Data Cloud**. Trong Prompt Builder, lấy dữ liệu Data Cloud bằng cách nào.

**Vì sao chọn “dùng Data Cloud related list và lấy dữ liệu qua prompt-initiated flow”:**
- **Data Cloud related list:** khi bản ghi CRM có quan hệ với DMO (ví dụ Contact ↔ Unified Individual), có thể chèn related list từ Data Cloud vào template.
- **Template-triggered (prompt-initiated) flow:** flow truy vấn Data Cloud (Get Records trên DMO hoặc Data Cloud query) rồi trả dữ liệu vào prompt.
- (Ngoài ra còn có retriever cho dữ liệu đã index.)

**Vì sao loại các phương án khác:**
- Phương án có “truy cập DMO trực tiếp trong Flex template”: theo bộ đề, Flex template không nhận DMO trực tiếp làm input, nên phương án này sai vì thừa vế đó.
- “Chỉ dùng API bên ngoài để nhập dữ liệu Data Cloud vào Prompt Builder”: không cần — Prompt Builder đã tích hợp sẵn với Data Cloud.

**Ghi nhớ khi thi:** Data Cloud trong Prompt Builder → **related list, flow, retriever**.

📚 **Tài liệu Salesforce:** [Trailhead: Create and Ground Prompt Templates](https://trailhead.salesforce.com/content/learn/modules/prompt-builder-basics/create-and-ground-prompt-templates) · [Trailhead: Add a Flow to Your Prompt Template](https://trailhead.salesforce.com/content/learn/projects/quick-start-create-prompt-builder-flex-template/add-a-flow-to-your-prompt-template)

Nguồn: [CertSteps](https://www.certsteps.com/exams/Salesforce/agentforce-specialist/test/) Q22

---

### **Question 203**
**Câu hỏi:**
Universal Containers wants to use an AI agent to answer questions about warranties. Warranty information has already been uploaded as unstructured data in Data Cloud. When answering user questions, the results must be filterable by product line and ranked by recent updates.
Which approach should the Agentforce Specialist implement?

**Các phương án:**
* **A.** Use the default retriever which automatically accounts for recency ranking.
* **B.** Build a custom retriever in Einstein Studio with product line filters and recency ranking.
* **C.** Apply semantic embeddings with default metadata filters to achieve the desired result.

**Đáp án đúng:** **B. Build a custom retriever in Einstein Studio with product line filters and recency ranking.**

**Giải thích:**
According to the AgentForce and Einstein Studio Integration Guide, when a business requires custom ranking or filtering logic (such as by product line and recency), the correct solution is to build a custom retriever in Einstein Studio. The documentation describes: "Custom retrievers in Einstein Studio enable configuration of metadata filters (e.g., product line) and custom ranking functions such as recency or relevance scoring. This allows fine-tuned control over retrieval beyond the default retriever's capabilities."
Option A, the default retriever, provides general ranking and does not natively apply custom filters. Option C, applying semantic embeddings with default filters, is useful for general search optimization but lacks custom ranking logic. Therefore, Option B aligns with Salesforce's prescribed method for fine-tuned retrieval control in enterprise use cases requiring metadata-based and recency ranking.

**Giải thích (Tiếng Việt):**
**Câu hỏi đang hỏi gì:** Thông tin bảo hành đã có trong Data Cloud dưới dạng dữ liệu không cấu trúc. Kết quả phải **lọc được theo product line** và **xếp hạng theo độ mới**. Chọn cách nào.

**Vì sao chọn “xây custom retriever trong Einstein Studio với filter theo product line và ưu tiên độ mới”:**
- Custom retriever cho phép thêm **filter** trên field metadata (product line).
- Kết hợp với ranking theo độ mới (cấu hình ranking factor trên index) để kết quả mới cập nhật đứng trước. Đây là cách duy nhất trong các phương án đáp ứng đủ cả hai yêu cầu.

**Vì sao loại các phương án khác:**
- “Dùng default retriever vì nó tự tính độ mới”: default retriever không có filter tuỳ chỉnh và không tự ưu tiên độ mới.
- “Áp semantic embedding với filter metadata mặc định”: không có “filter mặc định” nào đáp ứng yêu cầu lọc product line và xếp theo độ mới.

**Ghi nhớ khi thi:** yêu cầu lọc hoặc xếp hạng riêng → **custom retriever**.

📚 **Tài liệu Salesforce:** [Help: Retrieve Data (Retrievers)](https://help.salesforce.com/s/articleView?id=data.c360_a_ai_retriever.htm&language=en_US&type=5) · [Trailhead: Optimize Hybrid Search Results for RAG](https://trailhead.salesforce.com/content/learn/modules/hybrid-search-for-rag-quick-look/optimize-hybrid-search-results-for-rag)

Nguồn: [CertSteps](https://www.certsteps.com/exams/Salesforce/agentforce-specialist/test/) Q36

---

### **Question 204**
**Câu hỏi:**
Coral Cloud Resorts is implementing Agentforce retrieval. Customers sometimes type ambiguous terms (for example, "package" could mean vacation package or baggage).
Which retrieval strategy best balances precision and contextual disambiguation?

**Các phương án:**
* **A.** Use hybrid search, which combines keyword matching for precision with semantic embeddings for context.
* **B.** Use semantic search only, which captures intent but may struggle with ambiguous terms when no context is provided.
* **C.** Use keyword search only, which prioritizes exact term matching but risks missing contextual meaning.

**Đáp án đúng:** **A. Use hybrid search, which combines keyword matching for precision with semantic embeddings for context.**

**Giải thích:**
According to the AgentForce Retrieval Optimization Guide, when handling ambiguous search terms such as "package," which may refer to multiple concepts, the recommended approach is to use hybrid search. The documentation defines hybrid search as: "A combined retrieval method that leverages keyword-based precision and semantic embeddings to capture contextual intent. This approach ensures high recall while maintaining exact-term precision."
This method allows AgentForce to resolve ambiguity by using semantic context to interpret meaning while maintaining keyword-based precision for deterministic matching. In contrast, semantic search only may misinterpret terms without adequate context, and keyword search only lacks the contextual reasoning to differentiate between meanings. Thus, Option A aligns with Salesforce's recommended approach for multi-domain or ambiguous queries.

**Giải thích (Tiếng Việt):**
**Câu hỏi đang hỏi gì:** Khách hay dùng **từ mơ hồ** (package = gói du lịch hay hành lý). Chiến lược truy xuất nào cân bằng giữa **độ chính xác** và **phân định theo ngữ cảnh**.

**Vì sao chọn hybrid search:**
- Phần **keyword** đảm bảo tài liệu chứa đúng từ “package” được xét.
- Phần **semantic** dùng ngữ cảnh của cả câu (“package cho tuần trăng mật” và “package bị thất lạc ở sân bay”) để xếp tài liệu đúng nghĩa lên trên.
- Kết hợp hai phía cho kết quả vừa chính xác vừa đúng nghĩa.

**Vì sao loại các phương án khác:**
- “Chỉ semantic”: nắm ý định tốt nhưng có thể chệch khi câu ngắn, thiếu ngữ cảnh, và bỏ qua yếu tố khớp từ.
- “Chỉ keyword”: khớp đúng chữ nhưng không phân biệt được hai nghĩa khác nhau của “package”.

**Ghi nhớ khi thi:** cần **cả** độ chính xác lẫn hiểu ngữ cảnh → **hybrid**.

📚 **Tài liệu Salesforce:** [Trailhead: Optimize Hybrid Search Results for RAG](https://trailhead.salesforce.com/content/learn/modules/hybrid-search-for-rag-quick-look/optimize-hybrid-search-results-for-rag)

Nguồn: [CertSteps](https://www.certsteps.com/exams/Salesforce/agentforce-specialist/test/) Q47

---

### **Question 205**
**Câu hỏi:**
Universal Containers is setting up the data library configuration within the Agentforce Builder.
What is true regarding Agentforce Data Libraries?

**Các phương án:**
* **A.** Only data library owners can assign it to the agent.
* **B.** Each data category can only have one data library.
* **C.** An agent can have only one data library assigned to it.

**Đáp án đúng:** **C. An agent can have only one data library assigned to it.**

**Giải thích:**
The correct statement regarding the configuration limit of Agentforce Data Libraries is that an agent can have only one data library assigned to it. Agentforce Data Libraries are the mechanism by which an agent is "grounded" in an organization's internal, trusted knowledge (using Retrieval Augmented Generation or RAG). To ensure that the agent's focus remains sharp and its retrieval process is efficient and accurate, there is a one-to-one relationship between an Agentforce Agent and the Data Library it uses for grounding.
This single library, however, can contain data from multiple sources, such as Salesforce Knowledge, uploaded files (e.g., PDFs), or web searches. Option A is incorrect because assigning a Data Library is typically done by an Agentforce Specialist, not restricted to library owners. Option B is incorrect as multiple data libraries can exist per data category.

**Giải thích (Tiếng Việt):**
**Câu hỏi đang hỏi gì:** Khi cấu hình Data Library trong Agentforce Builder, phát biểu nào **đúng**.

**Vì sao chọn “một agent chỉ được gán một data library” (theo Agentforce Builder giao diện cũ):**
- Trong phần cấu hình Data của agent trên Agentforce Builder (legacy), bạn chọn **một** data library cho agent; action Answer Questions with Knowledge dùng library đó.
- Một library có thể chứa nội dung của nhiều bài/file, nhưng mỗi library chỉ có một loại nguồn.

**Vì sao loại các phương án khác:**
- “Chỉ chủ sở hữu library mới gán được cho agent”: không có giới hạn như vậy; admin/Agentforce Specialist có quyền là gán được.
- “Mỗi data category chỉ có một data library”: sai — nhiều library có thể dùng chung các data category.

**Lưu ý:** với Agent Script và cách cấu hình mới, một agent có thể dùng nhiều data library (mỗi library một nguồn, ví dụ một cho file, một cho Knowledge). Câu này theo Agentforce Builder giao diện cũ.

📚 **Tài liệu Salesforce:** [Trailhead: Upgrade AI with Real-World Data (Data Libraries)](https://trailhead.salesforce.com/content/learn/modules/agentforce-data-library-basics/upgrade-ai-with-real-world-data) · [Developer Guide: Ground an Agent with Agentforce Data Libraries](https://developer.salesforce.com/docs/ai/agentforce/guide/headless-examples-agent-adl.html)

❓ **Lưu ý:** Đúng theo Agent Builder (giao diện cũ): mỗi agent chỉ chọn được 1 data library. Với Agent Script/cách cấu hình mới, một agent có thể dùng nhiều data library (mỗi library chỉ có 1 nguồn dữ liệu). Khi thi, chọn C nếu đề hỏi theo Agent Builder.

Nguồn: [CertSteps](https://www.certsteps.com/exams/Salesforce/agentforce-specialist/test/) Q50

---

### **Question 206**
**Câu hỏi:**
Coral Cloud Resorts is uploading thousands of new HTML knowledge article files for a resort launch. To ensure Agentforce retrieves accurate responses quickly, which chunking strategy should be used when creating a new index?

**Các phương án:**
* **A.** Semantic-based passage extraction
* **B.** Conversation-based chunking
* **C.** Section-aware chunking

**Đáp án đúng:** **C. Section-aware chunking**

**Giải thích:**
In AgentForce documentation on Knowledge Indexing and Chunking Strategies, Salesforce emphasizes that when uploading large volumes of structured content such as HTML or documentation files, the system should use section-aware chunking. The guide states: "Section-aware chunking preserves the logical boundaries of headings, paragraphs, and sub-sections in structured documents like HTML or PDF files, allowing the agent to retrieve contextually accurate and relevant responses quickly."
This method ensures that the agent does not split content mid-section or lose contextual relationships between headings and body text. Option A, semantic-based passage extraction, is better suited for free-text knowledge bases where meaning needs to be inferred. Option B, conversation-based chunking, applies only to chat logs or dialogue histories. For HTML documentation and structured articles, section-aware chunking ensures optimized retrieval and minimal context loss.

**Giải thích (Tiếng Việt):**
**Câu hỏi đang hỏi gì:** Upload hàng nghìn **file HTML** bài Knowledge. Muốn agent truy xuất nhanh và chính xác thì khi tạo index nên dùng chiến lược chunking nào.

**Vì sao chọn section-aware chunking:**
- HTML có cấu trúc rõ ràng (heading h1/h2/h3, đoạn, danh sách). Section-aware chunking cắt theo **ranh giới các mục**, mỗi chunk là một phần trọn vẹn dưới một heading.
- Nhờ đó chunk không bị cắt giữa chừng, giữ được quan hệ giữa tiêu đề và nội dung → truy xuất chính xác hơn. Hướng dẫn hybrid search của Salesforce cũng dùng section-aware chunking cho nội dung HTML.

**Vì sao loại các phương án khác:**
- “Semantic-based passage extraction”: cắt theo độ dài/ngữ nghĩa đoạn văn, phù hợp văn bản tự do, không tận dụng cấu trúc heading của HTML.
- “Conversation-based chunking”: dành cho transcript hội thoại, không phải tài liệu HTML.

**Ghi nhớ khi thi:** HTML/tài liệu có heading → **section-aware**; văn bản tự do → **passage extraction**.

📚 **Tài liệu Salesforce:** [Trailhead: Build a Search Index and Retriever](https://trailhead.salesforce.com/content/learn/modules/advanced-rag-with-data-360-and-agentforce/create-a-search-index-retriever-and-prompt-template) · [Trailhead: Optimize Hybrid Search Results for RAG](https://trailhead.salesforce.com/content/learn/modules/hybrid-search-for-rag-quick-look/optimize-hybrid-search-results-for-rag)

Nguồn: [CertSteps](https://www.certsteps.com/exams/Salesforce/agentforce-specialist/test/) Q51

---

### **Question 207**
**Câu hỏi:**
Universal Containers has PDF maintenance guides in an external folder, not yet in Salesforce. The team wants a standard, clicks-only setup for the Service Agent to use these documents.
Which approach should the Agentforce Specialist implement?

**Các phương án:**
* **A.** Paste external PDF links into topic instructions and rely on the model to follow them, avoiding configuration of a retrieval source, index, or retriever action.
* **B.** Upload the PDFs as File source in the Agentforce Data Library which will build a Search Index, and create a retriever to ground responses from those documents.
* **C.** Configure Data Cloud to ingest file attachments and create custom index and retriever for product record and attachment data.

**Đáp án đúng:** **B. Upload the PDFs as File source in the Agentforce Data Library which will build a Search Index, and create a retriever to ground responses from those documents.**

**Giải thích:**
According to the AgentForce Data Library and Retrieval Configuration Guide, when organizations have external PDF or text documents that need to be used by an AI agent, the recommended clicks-only approach is to upload the documents as a File Source in the AgentForce Data Library. The system automatically processes the uploaded files, chunks their content, builds a Search Index, and allows you to create a retriever to ground agent responses from those indexed documents. This method requires no code or manual integration. Option A is incorrect because LLMs cannot reliably access external links — they require indexed data. Option C, involving Data Cloud ingestion, is a more advanced developer-level approach, not a clicks-only setup.

**Giải thích (Tiếng Việt):**
**Câu hỏi đang hỏi gì:** Có các file PDF hướng dẫn bảo trì nằm ở **thư mục bên ngoài**, chưa có trong Salesforce. Muốn thiết lập **chuẩn, chỉ bằng thao tác click** để Service Agent dùng các tài liệu này.

**Vì sao chọn “upload PDF làm nguồn File trong Agentforce Data Library; hệ thống dựng search index, tạo retriever để ground câu trả lời”:**
- Data Library dạng File là cách no-code: chọn file, upload; Salesforce tự đưa vào Data Cloud, chia chunk, vector hoá, tạo index và retriever.
- Sau đó gắn library cho agent (Answer Questions with Knowledge) là agent dùng được.

**Vì sao loại các phương án khác:**
- “Dán link PDF vào topic instruction để model tự đọc”: LLM không tự mở link để đọc tài liệu; không có index thì không có grounding đáng tin.
- “Cấu hình Data Cloud ingest file đính kèm, tự tạo index và retriever cho bản ghi sản phẩm”: làm được nhưng phức tạp, nhiều bước cấu hình tay — không phải cách “standard, clicks-only”.

**Ghi nhớ khi thi:** tài liệu rời (PDF…), muốn đơn giản → **Data Library dạng File**.

📚 **Tài liệu Salesforce:** [Trailhead: Build a File-Based Data Library for an Agent](https://trailhead.salesforce.com/content/learn/modules/agentforce-data-library-basics/build-a-file-based-data-library-for-an-agent) · [Trailhead: Upgrade AI with Real-World Data (Data Libraries)](https://trailhead.salesforce.com/content/learn/modules/agentforce-data-library-basics/upgrade-ai-with-real-world-data)

Nguồn: [CertSteps](https://www.certsteps.com/exams/Salesforce/agentforce-specialist/test/) Q63

---

## Testing, Deployment, and Maintenance 10%

### **Question 208**
**Câu hỏi:**
Universal Containers has a strict change management process that requires all possible configuration to be completed in a sandbox which will be deployed to production. The Agentforce Specialist is tasked with setting up Work Summaries for Enhanced Messaging. Einstein Generative AI is already enabled in production, and the Einstein Work Summaries permission set is already available in production.
Which other configuration steps should the Agentforce Specialist take in the sandbox that can be deployed to the production org?

**Các phương án:**
* **A.** create custom fields to store Issue, Resolution, and Summary; create a Quick Action that updates these fields: add the Wrap Up component to the Messaging Session record paae layout: and create Permission Set Assignments for the intended Agents.
* **B.** From the Einstein setup menu, select Turn on Einstein: create custom fields to store Issue, Resolution, and Summary: create a Quick Action that updates these fields: and add the wrap up componert to the Messaging session record page layout.
* **C.** Create custom fields to store issue, Resolution, and Summary; create a Quick Action that updates these fields: and ado the Wrap up component to the Messaging session record page lavcut.

**Đáp án đúng:** **C. Create custom fields to store issue, Resolution, and Summary; create a Quick Action that updates these fields: and ado the Wrap up component to the Messaging session record page lavcut.**

**Giải thích:**
Context of the Question

Universal Containers (UC) has a strict change management process that requires all possible configuration be completed in a sandbox and deployed to Production.

Einstein Generative AI is already enabled in Production, and the “Einstein Work Summaries” permission set is already available in Production.

The Agentforce Specialist needs to configure Work Summaries for Enhanced Messaging in the sandbox.

What Can Actually Be Deployed from Sandbox to Production?

Custom Fields: Metadata that is easily created in sandbox and then deployed.

Quick Actions: Also metadata-based and can be deployed from sandbox to production.

Layout Components: Page layout changes (such as adding the Wrap Up component) can be added to a change set or deployment package.

Why Option C is Correct

No Need to Turn on Einstein in Sandbox for Deployment: Einstein Generative AI is already enabled in Production; turning it on in the sandbox is typically a manual step if you want to test, but that step itself is not “deployable” in the sense of metadata.

Permission Set Assignments (as in Option A) are not deployable metadata. You can deploy the Permission Set itself but not the specific user assignments. Since the question specifically asks “Which other configuration steps should be taken in the sandbox that can be deployed to the production org?”, user assignment is not one of them.

Why Not Option A or B?

Option A: Mentions creating permission set assignments for agents. This cannot be directly deployed from sandbox to Production, as permission set assignments are user-specific and considered “data,” not metadata.

Option B: Mentions “Turn on Einstein.” But Einstein Generative AI is already enabled in Production. Additionally, “Turning on Einstein” is typically an org-level setting, not a deployable metadata item.

ConclusionThe main deployable items you can reliably create and test in a sandbox, and then migrate to Production, are:

Custom Fields (Issue, Resolution, Summary).

A Quick Action that updates those fields.

Page Layout Change to include the Wrap Up component.

Therefore, Option C is correct and focuses on actions that are truly deployable as metadata from a sandbox to Production.

**Giải thích (Tiếng Việt):**
**Câu hỏi đang hỏi gì:** UC bắt buộc *mọi cấu hình có thể* phải làm ở sandbox rồi deploy lên production. Einstein Generative AI **đã bật** ở production và permission set Einstein Work Summaries **đã có** ở production. Hỏi các bước *còn lại* nên làm ở sandbox mà **deploy được**.

**Vì sao chọn “tạo custom field Issue/Resolution/Summary, Quick Action cập nhật các field đó, thêm component Wrap Up vào layout của Messaging Session”:**
- Đây là đúng các bước cấu hình Work Summaries cho Enhanced Messaging: field để lưu kết quả, Quick Action để ghi vào field, component Wrap Up để nhân viên tạo và lưu tóm tắt.
- Cả ba đều là **metadata** nên đưa vào change set hoặc gói deploy được.

**Vì sao loại các phương án khác:**
- Phương án có “tạo Permission Set Assignment cho các nhân viên”: việc *gán* permission set cho user là **dữ liệu** gắn với từng user ở từng org, không deploy bằng metadata. Bạn deploy được permission set, nhưng không deploy được việc gán.
- Phương án có “Turn on Einstein”: Einstein đã bật ở production; hơn nữa bật Einstein là setting cấp org, phải bật trực tiếp ở mỗi org, không phải metadata để deploy.

**Ghi nhớ khi thi:** metadata (field, quick action, layout, flow, prompt template, agent) → deploy được. Việc gán quyền cho user và các nút bật/tắt tính năng ở Setup → làm trực tiếp trên từng org.

📚 **Tài liệu Salesforce:** [Trailhead: Configure and Activate Work Summaries](https://trailhead.salesforce.com/content/learn/modules/einstein-work-summaries-service/configure-activate-work-summaries) · [Help: Agentforce Deployment with Change Set](https://help.salesforce.com/s/articleView?id=005232697&language=en_US&type=1)

Nguồn: [DumpsPedia](https://www.dumpspedia.com/agentforce-specialist-salesforce-certified-agentforce-specialist-ai-201-dumps.html) Q6

---

### **Question 209**
**Câu hỏi:**
Universal Containers is designing an agent to assist with order management and dealer support automation. The agent must verify a dealer’s credentials before granting access to order details.
The team has already:
Declared a variable is_verified to track verification status.
Configured an action that verifies the dealer’s credentials.
They plan to restrict access to the order details subagent using a guard condition based on is_verified.
What must the team do to ensure the order details subagent becomes available only after a dealer is successfully verified?

**Các phương án:**
* **A.** Add an available when: @variables.is_verified == true condition to the order details subagent.
* **B.** Declare the is_verified variable as immutable so it cannot be modified during the session.
* **C.** Update the is_verified variable to true after the verification action succeeds using @utils.setVariables.

**Đáp án đúng:** **C. Update the is_verified variable to true after the verification action succeeds using @utils.setVariables.**

**Giải thích:**
Why C is correct:
To implement a proper guard condition, the team must complete the full state management lifecycle. They have already completed two steps:
Declaring the variable (is_verified).
Configuring the verification action.
The missing piece is the runtime update of the variable. When the verification action successfully executes (e.g., the dealer's credentials are validated), the team must use @utils.setVariables within the agent's logic (typically in a follow-up action, within the verification action's output, or in the agent's response handling) to set @variables.is_verified = true.
This update ensures that:
The guard condition (available_when: @variables.is_verified == true) on the order details subagent evaluates to true at runtime.
The order details subagent becomes dynamically available to the Atlas Reasoning Engine only after successful verification.
The agent cannot attempt to access order details before verification completes.
Why A is incorrect:
This is only half the solution. Adding the available_when condition is necessary, but if the variable is never updated to true, the condition will never evaluate to true, and the subagent will remain permanently unavailable. The team must also implement the runtime variable update (Option C). Option A alone is insufficient.
Why B is incorrect:
Declaring is_verified as immutable (without the mutable keyword) would actually prevent the variable from being updated at runtime. Since the verification status starts as false and must change to true after verification, the variable must be mutable to support this state change. Making it immutable would break the intended workflow entirely.
References:
Salesforce Official Documentation: "Agent Script Guard Conditions and State Management" – explains that guard conditions evaluate runtime variables, and those variables must be explicitly updated using @utils.setVariables (or actions) to reflect state changes.
Trailhead Module: "Build Agentforce Agents with Agent Builder" > Unit: "Control Access with Guard Conditions" – demonstrates the full pattern: declare a mutable variable → set it via action/utility → evaluate it in an available_when condition.
Agentforce Exam Guide (AI-201): Under "Agent Configuration and Logic" – emphasizes that declaring a variable and adding a guard condition is insufficient without the corresponding runtime update logic to change the variable's value.

**Giải thích (Tiếng Việt):**
**Câu hỏi đang hỏi gì:** Team đã (1) khai báo biến is_verified và (2) có action xác minh đại lý. Họ định dùng guard condition dựa trên is_verified cho subagent order details. Hỏi họ **còn phải làm gì** để subagent chỉ mở ra sau khi xác minh thành công.

**Vì sao chọn “cập nhật is_verified thành true sau khi action xác minh thành công, dùng @utils.setVariables”:**
- Guard condition chỉ là *phép kiểm tra*: nó đọc giá trị biến. Nếu không có gì *ghi* true vào biến thì điều kiện luôn sai và subagent bị khoá mãi.
- Mảnh còn thiếu trong vòng đời trạng thái chính là bước **cập nhật biến khi chạy**: khi action xác minh trả về thành công, gán `@variables.is_verified = true` (qua @utils.setVariables hoặc map từ output của action).

**Vì sao loại các phương án khác:**
- “Thêm available when: @variables.is_verified == true”: đề đã nói họ *định làm* guard condition này; nó cần nhưng chưa đủ. Thiếu bước cập nhật biến thì điều kiện không bao giờ thành true.
- “Khai báo biến immutable”: ngược với yêu cầu. Biến bất biến thì không đổi được từ false sang true, nên subagent không bao giờ mở.

**Ghi nhớ khi thi:** cơ chế deterministic gồm 3 phần: **biến** (khai báo) + **cập nhật biến** (từ action) + **điều kiện/filter** (available when). Đề hỏi phần nào đang thiếu thì chọn phần đó.

📚 **Tài liệu Salesforce:** [Developer Blog: Control Agent Access and Decision-Making with Variables and Filters](https://developer.salesforce.com/blogs/2025/04/control-agent-access-and-decision-making-with-variables-and-filters) · [Agent Script Reference: Variables](https://developer.salesforce.com/docs/ai/agentforce/guide/ascript-ref-variables.html)

Nguồn: [DumpsPedia](https://www.dumpspedia.com/agentforce-specialist-salesforce-certified-agentforce-specialist-ai-201-dumps.html) Q15, [SalesforceExams](https://www.salesforceexams.com/Agentforce-Specialist-Practice-Questions/) Q22

---

### **Question 210**
**Câu hỏi:**
Universal Containers (UC) wants to deploy an Agentforce Service Agent to support customers via a web experience. UC uses a
Digital Experience site and wants to enable messaging for logged-in users. The customer needs to pass the membership number
to the agent for which a pre-chat variable is available.
What is a required step to connect the agent to the Digital Experience site using Messaging for In-App and Web?

**Các phương án:**
* **A.** Configure a messaging Lightning web component using standard or custom Lightning Type for Agentforce.
* **B.** Create an Omni-Channel flow that routes messages to the agent.
* **C.** Configure MuleSoft to establish a secure API tunnel between the agent and the Digital Experience site.

**Đáp án đúng:** **B. Create an Omni-Channel flow that routes messages to the agent.**

**Giải thích:**
The required step to route any messaging session, including those from Messaging for In-App and Web (MIAW) on a Digital Experience site, to an Agentforce Service Agent is to Create an Omni-Channel flow that routes messages to the agent (B).

Messaging for In-App and Web utilizes Omni-Channel Routing to direct incoming work items (which are created as MessagingSession records) to the correct destination. When setting up the Messaging Channel for a Digital Experience site, the Routing Type must be configured to use a Flow. This Flow is an Omni-Channel Flow that explicitly contains a Route Work action element configured to route to the Agentforce Service Agent.

Crucially, this Omni-Channel Flow also handles the passing of the pre-chat variables (like the membership number). The pre-chat variables are mapped in the Messaging Channel settings to input variables in the Omni-Channel Flow. The Flow can then use this membership number to perform a record lookup, enrich the context of the conversation (e.g., by updating the related MessagingSession record), and then successfully route the session to the Agentforce Service Agent using the Route To: Bot action, which targets the specific Agentforce Agent.

Options A and C are incorrect:

A is incorrect because the agent's functionality is deployed via the Embedded Messaging Component added to the Experience Builder, not a custom LWC for routing.

C is incorrect because MuleSoft is used for integrating external systems, not for the core routing mechanism between the native Salesforce channel (MIAW) and the native Salesforce agent (Agentforce).

**Giải thích (Tiếng Việt):**
**Câu hỏi đang hỏi gì:** UC đưa Service Agent lên Digital Experience site qua **Messaging for In-App and Web (MIAW)** cho user đã đăng nhập, có biến pre-chat (số thành viên). Hỏi *bước bắt buộc* để nối agent với site.

**Vì sao chọn “tạo Omni-Channel flow định tuyến tin nhắn tới agent”:**
- Mọi cuộc hội thoại MIAW đi vào Salesforce dưới dạng bản ghi MessagingSession và được phân phối bằng **Omni-Channel**. Trong cấu hình Messaging Channel, Routing Type phải là Flow.
- Flow đó là **Omni-Channel flow** dùng element **Route Work** với đích là Agentforce Service Agent. Không có flow này thì tin nhắn không bao giờ tới agent.
- Biến pre-chat (số thành viên) được map vào biến input của flow; flow có thể dùng nó để tra cứu khách hoặc ghi vào MessagingSession trước khi route.

**Vì sao loại các phương án khác:**
- “Cấu hình LWC messaging với Lightning Type”: Lightning Type dùng để tuỳ biến cách hiển thị input/output của action trong khung chat, không phải bước bắt buộc để kết nối kênh. Widget chat được thêm bằng component Embedded Messaging có sẵn.
- “Dùng MuleSoft làm API tunnel”: MuleSoft dùng để tích hợp hệ thống bên ngoài; MIAW, Omni-Channel và agent đều là thành phần native của Salesforce nên không cần.

**Ghi nhớ khi thi:** kênh Messaging (web chat, SMS, WhatsApp…) → agent: luôn cần **Omni-Channel flow + Route Work**.

📚 **Tài liệu Salesforce:** [Trailhead: Set Up the Messaging Connection and Omni-Channel Routing](https://trailhead.salesforce.com/content/learn/modules/agentforce-deployment-quick-look/set-up-the-messaging-connection) · [Trailhead: Deploy a Website Messaging Connection](https://trailhead.salesforce.com/content/learn/modules/agentforce-deployment-quick-look/deploy-the-messaging-connection-to-a-website)

Nguồn: [DumpsPedia](https://www.dumpspedia.com/agentforce-specialist-salesforce-certified-agentforce-specialist-ai-201-dumps.html) Q17, [P2PExams – Peck](https://www.p2pexams.com/free/real-salesforce-certified-agentforce-specialist-exam-prep-material-by-peck.pdf) Q3, [CertSteps](https://www.certsteps.com/exams/Salesforce/agentforce-specialist/test/) Q45

---

### **Question 211**
**Câu hỏi:**
Universal Containers has created an Employee Agent.
Which step should an Agentforce Specialist take to connect the agent with a Slack channel?

**Các phương án:**
* **A.** Create a connection between Salesforce and the Slack workspace.
* **B.** Create an Omni-Channel flow and connection between Salesforce and the Slack workspace.
* **C.** Create an embedded service deployment and connection between Salesforce and the Slack workspace.

**Đáp án đúng:** **A. Create a connection between Salesforce and the Slack workspace.**

**Giải thích:**
According to the AgentForce for Slack Integration Guide, to connect an Employee Agent (or any internal AgentForce agent) with a Slack channel, the required setup step is to create a connection between Salesforce and the Slack workspace. The documentation specifies: “Before deploying an Employee Agent into Slack, you must establish a secure connection between your Salesforce org and the Slack workspace. This connection enables authentication, permission mapping, and message exchange between the Agent and Slack users.”

Once the connection is established, the administrator can configure the specific Slack channel where the agent will operate.

Option B, involving Omni-Channel flow, applies to Salesforce Service or Support routing, not Slack integration. Option C, Embedded Service Deployment, is used for web or mobile integrations, not Slack. Therefore, Option A accurately aligns with AgentForce’s official integration framework for Slack connectivity.

**Giải thích (Tiếng Việt):**
**Câu hỏi đang hỏi gì:** Đã có Employee Agent; cần bước nào để đưa agent vào Slack.

**Vì sao chọn “tạo kết nối giữa Salesforce và Slack workspace”:**
- Agentforce trong Slack yêu cầu trước hết phải **kết nối Salesforce org với Slack** (và map tài khoản Salesforce ↔ Slack). Kết nối này lo xác thực, ánh xạ quyền và trao đổi tin nhắn.
- Sau đó admin cài agent vào workspace (Manage Agentforce) và cấp quyền cho người dùng. Employee Agent là loại agent dành cho Slack.

**Vì sao loại các phương án khác:**
- “Omni-Channel flow + kết nối Slack”: Omni-Channel dùng để định tuyến công việc (chat, case, messaging) trong Service Cloud, không dùng để đưa Employee Agent vào Slack.
- “Embedded service deployment + kết nối Slack”: Embedded Service/Deployment dùng để nhúng chat lên website/app, không liên quan tới Slack.

**Ghi nhớ khi thi:** Slack ↔ Employee Agent; bước nền tảng là **Salesforce–Slack connection**. Thấy Omni-Channel hay Embedded Service gắn với Slack → loại.

📚 **Tài liệu Salesforce:** [Slack Help: Set Up and Manage Agentforce in Slack](https://slack.com/help/articles/36218109305875-Set-up-and-manage-Agentforce-in-Slack)

Nguồn: [DumpsPedia](https://www.dumpspedia.com/agentforce-specialist-salesforce-certified-agentforce-specialist-ai-201-dumps.html) Q24, [CertSteps](https://www.certsteps.com/exams/Salesforce/agentforce-specialist/test/) Q43

---

### **Question 212**
**Câu hỏi:**
Universal Containers wants to systematically validate agent responses before deployment using a scalable testing process.
Which Testing Center approach should the company implement?

**Các phương án:**
* **A.** Upload a structured CSV test template and run batch test cases in Testing Center.
* **B.** Manually interact with the agent in Builder until responses seem correct.
* **C.** Use pilot users in production to flag incorrect responses post-launch.

**Đáp án đúng:** **A. Upload a structured CSV test template and run batch test cases in Testing Center.**

**Giải thích:**
Per the AgentForce Testing Center Operations Guide, the batch testing feature allows organizations to upload structured CSV test templates containing real-world user utterances, expected classifications, and desired outcomes. Once uploaded, these test cases are executed in bulk within the Testing Center to validate agent accuracy, reasoning consistency, and grounding before activation.This structured approach supports repeatable, scalable testing and ensures objective evaluation across multiple topics and scenarios.Option B (manual testing) is suitable for early prototyping but not scalable or auditable. Option C (relying on pilot feedback) occurs post-deployment and risks exposing users to unverified behavior.Therefore, the recommended approach is Option A – Upload a structured CSV test template and run batch test cases in Testing Center.

**Giải thích (Tiếng Việt):**
**Câu hỏi đang hỏi gì:** Muốn kiểm tra câu trả lời của agent **một cách có hệ thống và mở rộng được** trước khi triển khai. Hỏi cách dùng Testing Center phù hợp.

**Vì sao chọn “upload CSV test template có cấu trúc và chạy batch test”:**
- Testing Center cho phép tạo test hàng loạt từ file CSV: mỗi dòng là một câu nói (utterance) kèm kết quả mong đợi (topic, action, nội dung phản hồi).
- Chạy batch cho kết quả đạt/không đạt cho từng test case, chạy lại được sau mỗi lần sửa (regression test), và xử lý được hàng trăm tình huống — đúng nghĩa “systematic” và “scalable”.

**Vì sao loại các phương án khác:**
- “Chat thử thủ công trong Builder đến khi thấy ổn”: hữu ích khi mới dựng agent, nhưng chủ quan, không lặp lại được và không mở rộng.
- “Cho pilot user ở production báo lỗi sau khi launch”: lỗi chỉ bị phát hiện *sau* khi đã triển khai, người dùng thật phải chịu câu trả lời sai — trái yêu cầu “before deployment”.

**Ghi nhớ khi thi:** “systematic / scalable / before deployment / regression” → **batch test bằng CSV trong Testing Center**.

📚 **Tài liệu Salesforce:** [Trailhead: Set Up Testing Criteria (Agentforce Testing)](https://trailhead.salesforce.com/content/learn/modules/agentforce-agent-testing/set-up-testing-criteria) · [Trailhead: Five-Step Testing Strategy for Agents](https://trailhead.salesforce.com/content/learn/modules/agentforce-testing-tools-and-strategies/refine-your-agents-using-a-five-step-testing-strategy)

Nguồn: [DumpsPedia](https://www.dumpspedia.com/agentforce-specialist-salesforce-certified-agentforce-specialist-ai-201-dumps.html) Q31, [CertSteps](https://www.certsteps.com/exams/Salesforce/agentforce-specialist/test/) Q69

---

### **Question 213**
**Câu hỏi:**
Universal Containers (UC) is preparing and defining success criteria for Agentforce Testing Center test cases.
Which details should UC specify as the expected output to ensure the tests accurately reflect the agent's functionality?

**Các phương án:**
* **A.** Expected Topic API Name
* **B.** Expected Flow API Name
* **C.** Expected Prompt Template Name

**Đáp án đúng:** **A. Expected Topic API Name**

**Giải thích:**
According to the AgentForce Testing Center Reference Guide, each test case in the Testing Center should define a clear expected output to validate that the agent selects and executes the correct topic in response to a given user utterance.The Expected Topic API Name acts as the validation reference — it ensures that the reasoning engine correctly classifies the user’s intent and routes the conversation to the appropriate topic. This allows the test to confirm end-to-end functionality, from intent detection to action execution.Option B, Expected Flow API Name, applies only when testing automation flows directly, not general agent reasoning. Option C, Expected Prompt Template Name, is relevant for template validation but does not confirm correct topic classification, which is the first step in response accuracy.Therefore, per AgentForce best practices, the correct expected output field to define for Testing Center validation is Option A – Expected Topic API Name.

**Giải thích (Tiếng Việt):**
**Câu hỏi đang hỏi gì:** Khi định nghĩa tiêu chí thành công cho test case trong Testing Center, nên khai báo *đầu ra mong đợi* nào để test phản ánh đúng chức năng của agent.

**Vì sao chọn Expected Topic API Name:**
- Bước đầu tiên agent làm với mỗi câu nói là **chọn đúng topic (subagent)**. Nếu chọn sai topic thì mọi bước sau (action, câu trả lời) đều sai theo.
- Testing Center so sánh topic agent thực sự chọn với Expected Topic API Name để chấm đạt/không đạt. Cùng với expected action và expected response, đây là các tiêu chí chuẩn của một test case.

**Vì sao loại các phương án khác:**
- Expected Flow API Name: flow chỉ là cách hiện thực một action; test case của agent kiểm tra *action* được gọi, không khai báo tên flow.
- Expected Prompt Template Name: tương tự, prompt template là phần bên trong của action, không phải tiêu chí đầu ra chuẩn để xác nhận agent hiểu đúng ý định.

**Ghi nhớ khi thi:** test case trong Testing Center gồm: utterance + **expected topic** + expected actions + expected response.

📚 **Tài liệu Salesforce:** [Trailhead: Set Up Testing Criteria (Agentforce Testing)](https://trailhead.salesforce.com/content/learn/modules/agentforce-agent-testing/set-up-testing-criteria) · [Trailhead: View Test Results](https://trailhead.salesforce.com/content/learn/modules/agentforce-agent-testing/view-test-results)

Nguồn: [DumpsPedia](https://www.dumpspedia.com/agentforce-specialist-salesforce-certified-agentforce-specialist-ai-201-dumps.html) Q32, [CertSteps](https://www.certsteps.com/exams/Salesforce/agentforce-specialist/test/) Q64

---

### **Question 214**
**Câu hỏi:**
Universal Containers is configuring its Agentforce Testing Center to evaluate an agent handling customer complaints. The company wants to assess if the agent successfully demonstrates empathy and follows a proprietary “De-escalation Framework” before offering a resolution.
Where should the Agentforce Specialist utilize a large language model (LLM)-as-judge to achieve an appropriate evaluation?

**Các phương án:**
* **A.** Adjust the fixed criteria of the standard Coherence quality evaluation to control the LLM-as-judge evaluation.
* **B.** Enable the default Instruction Adherence evaluation which natively uses LLM-as-judge.
* **C.** Create a custom evaluation with a tailored prompt outlining the framework’s criteria.

**Đáp án đúng:** **C. Create a custom evaluation with a tailored prompt outlining the framework’s criteria.**

**Giải thích:**
The correct answer is C because the company is not asking for a generic quality score; it needs evaluation against a proprietary de-escalation framework and empathy standard. Salesforce Testing Center supports LLM-judge style evaluations where a judge model compares the agent response against task criteria. For a custom rubric, the specialist should create a custom evaluation and provide a tailored prompt that defines the exact framework criteria. Option A is wrong because standard Coherence is not intended to be rewritten into a proprietary policy rubric. Option B is also too generic because default instruction adherence does not necessarily understand UC’s internal de-escalation model. Custom evaluation is the right mechanism for organization-specific qualitative standards.

**Giải thích (Tiếng Việt):**
**Câu hỏi đang hỏi gì:** Muốn chấm agent theo tiêu chí *riêng của công ty*: có thể hiện sự thấu cảm và có làm theo “De-escalation Framework” nội bộ trước khi đưa giải pháp hay không. Hỏi dùng LLM-as-judge ở đâu.

**Vì sao chọn “tạo custom evaluation với prompt mô tả tiêu chí của framework”:**
- LLM-as-judge nghĩa là dùng một model khác làm *giám khảo* đọc câu trả lời của agent và chấm theo tiêu chí trong prompt.
- Tiêu chí ở đây là **độc quyền** (framework nội bộ), không có evaluation chuẩn nào biết. Vì vậy phải tạo **custom evaluation** và viết prompt mô tả rõ các bước của framework, thế nào là thể hiện thấu cảm, thế nào là đạt.

**Vì sao loại các phương án khác:**
- “Chỉnh tiêu chí cố định của evaluation Coherence chuẩn”: các evaluation chuẩn có tiêu chí cố định, không dùng để chứa quy tắc riêng; Coherence chỉ chấm câu trả lời có mạch lạc, logic hay không.
- “Bật Instruction Adherence mặc định”: evaluation này kiểm tra agent có làm theo *instruction đã cấu hình trong agent* hay không, nhưng không biết framework xoa dịu của UC.

**Ghi nhớ khi thi:** tiêu chí chất lượng chung → evaluation chuẩn; tiêu chí riêng của doanh nghiệp → **custom evaluation (LLM-as-judge với prompt riêng)**.

📚 **Tài liệu Salesforce:** [Trailhead: Five-Step Testing Strategy for Agents](https://trailhead.salesforce.com/content/learn/modules/agentforce-testing-tools-and-strategies/refine-your-agents-using-a-five-step-testing-strategy) · [Trailhead: View Test Results](https://trailhead.salesforce.com/content/learn/modules/agentforce-agent-testing/view-test-results)

Nguồn: [DumpsPedia](https://www.dumpspedia.com/agentforce-specialist-salesforce-certified-agentforce-specialist-ai-201-dumps.html) Q35

---

### **Question 215**
**Câu hỏi:**
What should Universal Containers consider when deploying an Agentforce Service Agent with multiple topics and Agent Actions to production?

**Các phương án:**
* **A.** Deploy agent components without a test run in staging, relying on production data for reliable results. Sandbox configuration alone ensures seamless production deployment.
* **B.** Ensure all dependencies are included, Apex classes meet 75% test coverage, and configuration settings are aligned with production. Plan for version management and post-deployment activation.
* **C.** Deploy flows or Apex after agents, topics, and Agent Actions to avoid deployment failures and potential production agent issues requiring complete redeployment.

**Đáp án đúng:** **B. Ensure all dependencies are included, Apex classes meet 75% test coverage, and configuration settings are aligned with production. Plan for version management and post-deployment activation.**

**Giải thích:**
Deploying an Agentforce Service Agent into production—especially with multiple topics and custom Agent Actions—is a complex deployment. Here’s why Option B is correct:
✅ Key considerations when deploying Agentforce Service Agents:
Dependencies and References:
Agents, topics, and Agent Actions often reference:
. Flows
. Apex classes
. Prompt templates
. Search indexes
. Custom metadata
All referenced components must be deployed together or the agent will fail to execute in production.
Apex Test Coverage:
Salesforce requires a minimum of 75% test coverage for all Apex classes and triggers in production.
This is especially critical if your custom Agent Actions call Apex.
Environment Parity:
Ensure that settings and connected services (e.g. Data Cloud, Copilot indexes) in the sandbox/staging are mirrored in production.
Version Management:
You may need to manage different versions of:
. Prompt templates
. Agent configurations
. Flows
Deploying new versions without proper version management could break existing functionality.
Post-deployment Activation:
After deployment, Agentforce Agents are inactive by default in production.
You must manually activate the agent and test in production.
Hence, Option B is the correct and complete answer for real-world deployments.
Why the other options are incorrect:
Option A (Deploy without a test run in staging):
This is risky and not a best practice.
Testing in a sandbox or staging environment is critical to avoid production issues.
Option C (Deploy flows or Apex after agents):
That’s backwards.
Agent Actions depend on:
. Flows
. Apex classes
Those dependencies must be deployed first before the Agent can function.
Deploying agents before their supporting components would result in errors.
Therefore, Universal Containers should:
B. Ensure all dependencies are included, Apex classes meet 75% test coverage, and configuration settings are aligned with production. Plan for version management and post-deployment activation.
🔗 Reference
Salesforce Help — Deploy Copilot Components to Production
Salesforce Developer Docs — Agentforce Deployment Best Practices
Salesforce Blog — Avoid Deployment Pitfalls for Einstein Copilot

**Giải thích (Tiếng Việt):**
**Câu hỏi đang hỏi gì:** Cần cân nhắc gì khi deploy một Service Agent có nhiều topic và action lên production.

**Vì sao chọn “đủ phụ thuộc, Apex đạt 75% coverage, cấu hình khớp production, lên kế hoạch version và kích hoạt sau deploy”:**
- **Phụ thuộc:** agent tham chiếu tới topic, action, flow, Apex, prompt template, search index… Thiếu một thành phần thì deploy lỗi hoặc agent chạy lỗi.
- **Apex 75%:** quy tắc bắt buộc khi deploy Apex lên production, không có ngoại lệ cho Apex dùng bởi agent.
- **Cấu hình khớp:** các thứ như Data Cloud, kênh, quyền của agent user phải tương ứng ở production.
- **Version và kích hoạt:** agent đến production ở trạng thái chưa kích hoạt; cần chủ động kích hoạt và quản lý version.

**Vì sao loại các phương án khác:**
- “Deploy không chạy thử ở staging, dựa vào dữ liệu production”: trái best practice; cấu hình sandbox không tự đảm bảo production chạy đúng.
- “Deploy flow/Apex *sau* agent”: ngược thứ tự. Agent tham chiếu tới flow/Apex, nên các thành phần phụ thuộc phải có trước (hoặc deploy cùng), nếu không deploy agent sẽ báo lỗi thiếu tham chiếu.

**Ghi nhớ khi thi:** deploy agent = deploy cả chuỗi phụ thuộc + tuân thủ quy tắc deploy chuẩn (75% Apex) + kích hoạt thủ công.

📚 **Tài liệu Salesforce:** [Developer Guide: Move an Agent to a New Org](https://developer.salesforce.com/docs/ai/agentforce/guide/agent-dx-deploy-metadata.html) · [Help: Agentforce Deployment with Change Set](https://help.salesforce.com/s/articleView?id=005232697&language=en_US&type=1)

Nguồn: [DumpsPedia](https://www.dumpspedia.com/agentforce-specialist-salesforce-certified-agentforce-specialist-ai-201-dumps.html) Q39, [P2PExams – Riley](https://www.p2pexams.com/free-questions/free-salesforce-certified-agentforce-specialist-ai-201-practice-questions-by-riley.pdf) Q7, [SalesforceExams](https://www.salesforceexams.com/Agentforce-Specialist-Practice-Questions/) Q61

---

### **Question 216**
**Câu hỏi:**
An Agentforce Specialist is working declaratively on version 4 of a prompt template, which is significantly different than the previous version 3. A bug is then identified in version 3 and requires a hotfix to be deployed to production immediately by another team. The team will deploy this change as a new version.
What should the specialist do to ensure that their work on the latest version is not lost and does not conflict with the new version?

**Các phương án:**
* **A.** Create a new prompt template with the bug fix, update all references to the new version, and delete the old prompt template.
* **B.** Save their work in version 4, and allow the template to be deployed with a new version 5 containing the fix.
* **C.** Copy and paste version 4 into a backup file or version-control alternative, and allow the other team to overwrite the contents of version 4 with the bug-fixed version.

**Đáp án đúng:** **B. Save their work in version 4, and allow the template to be deployed with a new version 5 containing the fix.**

**Giải thích:**
The correct answer is B. Prompt template versioning is designed to preserve controlled iterations while allowing the active usable version to be managed separately. If the specialist is working on version 4, they should save that work rather than let another team overwrite it. The hotfix can be deployed as a new version, such as version 5, without destroying the prior draft work. Option A is unnecessary because creating a completely separate prompt template creates reference-management overhead and can break existing dependencies. Option C is poor governance because copying to an external backup is a manual workaround, not a clean version-management strategy. Salesforce documentation supports saving prompt template changes as new versions and activating the version that should be made available.

**Giải thích (Tiếng Việt):**
**Câu hỏi đang hỏi gì:** Bạn đang sửa version 4 (khác nhiều so với version 3). Team khác cần hotfix lỗi của version 3 và deploy thành *một version mới*. Làm sao để công việc ở version 4 không bị mất và không xung đột.

**Vì sao chọn “lưu công việc ở version 4, để bản hotfix được deploy thành version 5”:**
- Prompt template hỗ trợ **nhiều version**; mỗi version là một bản riêng, chỉ một version được kích hoạt tại một thời điểm.
- Lưu version 4 giữ nguyên công việc của bạn. Bản sửa lỗi đi vào version 5 riêng và được kích hoạt ở production, không đụng tới version 4. Sau này bạn có thể đưa thay đổi của mình vào một version mới hơn.

**Vì sao loại các phương án khác:**
- “Tạo prompt template mới chứa bản sửa, đổi mọi tham chiếu rồi xoá template cũ”: quá nặng, phải sửa mọi chỗ đang dùng template (action, flow, field), dễ gây lỗi — trong khi cơ chế version đã giải quyết được.
- “Copy version 4 ra file ngoài rồi để team kia ghi đè”: là cách thủ công, dễ mất dữ liệu và không tận dụng cơ chế version có sẵn.

**Ghi nhớ khi thi:** cần sửa song song trên prompt template → dùng **version mới**, không tạo template mới và không ghi đè.

📚 **Tài liệu Salesforce:** [Trailhead: Review, Revise, and Save Prompt Templates](https://trailhead.salesforce.com/content/learn/modules/prompt-builder-basics/review-revise-and-repeat-testing-prompt-templates) · [Metadata API: GenAiPromptTemplate](https://developer.salesforce.com/docs/atlas.en-us.264.0.api_meta.meta/api_meta/meta_genaiprompttemplate.htm)

Nguồn: [DumpsPedia](https://www.dumpspedia.com/agentforce-specialist-salesforce-certified-agentforce-specialist-ai-201-dumps.html) Q59

---

### **Question 217**
**Câu hỏi:**
A developer is using the Salesforce CLI to deploy agent components from a sandbox to production. They recently made a change to several topics, instructions, and actions.
Which metadata component should the developer include in their package.xml file that contains all of the topics and actions an agent will interact with?

**Các phương án:**
* **A.** genAiPlannerBundle
* **B.** EinsteinAiPlannerBundle
* **C.** BotBundle

**Đáp án đúng:** **A. genAiPlannerBundle**

**Giải thích:**
The metadata component that contains the complete configuration for an Agentforce Agent, including references to all its topics and actions, is GenAiPlannerBundle (A).

In Salesforce development using the Metadata API or the Salesforce CLI, an Agentforce Agent is represented by a planner metadata type.

In recent Salesforce API versions (v64 and above, as of this knowledge base), the core agent component is the GenAiPlannerBundle. This acts as the container or planner that defines the agent's reasoning engine and bundles together all the necessary references to the Topics (represented by the GenAiPlugin metadata type) and the Actions (represented by the GenAiFunction metadata type) that the agent is allowed to execute. Deploying the GenAiPlannerBundle is essential for deploying a complete, updated Agentforce Agent configuration.

Prior to version 64, the component was named GenAiPlanner, which serves the same conceptual role. Since modern DevOps pipelines strive for the latest capabilities, GenAiPlannerBundle is the most current and accurate answer for a full agent deployment.

Options B and C are incorrect because they are not the correct Metadata API names: EinsteinAiPlannerBundle is not a standard metadata type, and BotBundle is not the specific, correct name for the Agentforce AI planner component.

**Giải thích (Tiếng Việt):**
**Câu hỏi đang hỏi gì:** Developer deploy agent bằng Salesforce CLI sau khi sửa topic, instruction và action. Cần đưa metadata nào vào package.xml mà *chứa tất cả topic và action* của agent.

**Vì sao chọn GenAiPlannerBundle:**
- Trong Metadata API, một agent Agentforce được mô tả bằng **planner**. Từ API v64, metadata type là **GenAiPlannerBundle** (trước đó là GenAiPlanner).
- Planner bundle gom cấu hình reasoning của agent và **tham chiếu tới các topic** (metadata GenAiPlugin) và **action** (GenAiFunction) mà agent được dùng. Đưa nó vào package.xml (cùng các plugin/function liên quan) là cách deploy đầy đủ thay đổi.

**Vì sao loại các phương án khác:**
- EinsteinAiPlannerBundle: không phải metadata type có thật — chỉ là tên gây nhiễu.
- BotBundle: liên quan tới Bot/BotVersion (Einstein Bot và định nghĩa bot của agent), không phải thành phần chứa topic và action của planner.

**Lưu ý phiên bản:** từ API v68 trở đi, Salesforce chuyển sang metadata AiAgentDefinition / AiAgentDefinitionVersion (và AiAuthoringBundle cho agent viết bằng Agent Script); GenAiPlannerBundle áp dụng cho API v64–v67. Trong các phương án của câu này, genAiPlannerBundle vẫn là đáp án đúng.

**Ghi nhớ khi thi:** Agent = **GenAiPlannerBundle**; Topic = **GenAiPlugin**; Action = **GenAiFunction**; Prompt template = **GenAiPromptTemplate**.

📚 **Tài liệu Salesforce:** [Developer Guide: Move an Agent to a New Org](https://developer.salesforce.com/docs/ai/agentforce/guide/agent-dx-deploy-metadata.html) · [Developer Blog: The New Agentforce Metadata and Development Lifecycle](https://developer.salesforce.com/blogs/2026/05/new-agentforce-metadata-and-development-lifecycle) · [Developer Guide: Package Agentforce Metadata Components](https://developer.salesforce.com/docs/platform/pkg2-dev/guide/dev2gp-packageable-agentforce-md.html)

Nguồn: [DumpsPedia](https://www.dumpspedia.com/agentforce-specialist-salesforce-certified-agentforce-specialist-ai-201-dumps.html) Q64, [CertSteps](https://www.certsteps.com/exams/Salesforce/agentforce-specialist/test/) Q56

---

### **Question 218**
**Câu hỏi:**
Coral Cloud Resorts wants to cover a broad range of user phrasing when testing its FAQ agent.
Which Testing Center feature meets that need?

**Các phương án:**
* **A.** AI-generated synthetic test utterances based on natural language variations.
* **B.** Uploading only a small set of manually written prompts.
* **C.** Relying on live customer logs to capture phrasing diversity after deployment.

**Đáp án đúng:** **A. AI-generated synthetic test utterances based on natural language variations.**

**Giải thích:**
The AgentForce Testing Center Functional Overview highlights that AI-powered synthetic test utterances allow teams to automatically generate natural language variations of existing test prompts. This feature helps validate whether the agent can correctly classify and respond to diverse user phrasing — a crucial step in ensuring conversational robustness and intent coverage.By expanding each test case into multiple paraphrased utterances, the Testing Center evaluates how well the reasoning engine generalizes user intent, improving reliability before deployment.Option B is insufficient because manually written prompts cover limited language diversity. Option C waits for live feedback, which exposes end users to unvalidated agent behavior and is not a pre-deployment testing method.Therefore, the correct choice is Option A – AI-generated synthetic test utterances based on natural language variations.

**Giải thích (Tiếng Việt):**
**Câu hỏi đang hỏi gì:** Muốn test agent FAQ với *thật nhiều cách diễn đạt khác nhau* của người dùng. Tính năng nào của Testing Center đáp ứng.

**Vì sao chọn “câu test tổng hợp do AI sinh ra dựa trên biến thể ngôn ngữ tự nhiên”:**
- Testing Center có thể dùng AI để **tự sinh test case**: từ mô tả agent/topic, nó tạo ra nhiều câu hỏi với cách nói khác nhau (đồng nghĩa, viết tắt, sai chính tả, câu dài/ngắn).
- Nhờ vậy bạn kiểm tra được agent có hiểu đúng ý định khi người dùng diễn đạt khác đi hay không, mà không phải tự viết tay hàng trăm câu.

**Vì sao loại các phương án khác:**
- “Chỉ upload vài câu viết tay”: số lượng ít, bao quát hạn chế — trái mục tiêu “broad range of phrasing”.
- “Dựa vào log khách thật sau khi triển khai”: phát hiện vấn đề muộn, người dùng thật phải chịu lỗi; không phải cách test trước khi triển khai.

**Ghi nhớ khi thi:** “nhiều cách diễn đạt / coverage rộng” → **AI-generated test cases** trong Testing Center.

📚 **Tài liệu Salesforce:** [Trailhead: Use AI to Generate Tests](https://trailhead.salesforce.com/content/learn/modules/agentforce-agent-testing/use-ai-to-generate-tests)

Nguồn: [DumpsPedia](https://www.dumpspedia.com/agentforce-specialist-salesforce-certified-agentforce-specialist-ai-201-dumps.html) Q82, [CertSteps](https://www.certsteps.com/exams/Salesforce/agentforce-specialist/test/) Q55

---

### **Question 219**
**Câu hỏi:**
Universal Containers (UC) would like to implement the Sales Development Representative (SDR) Agent. Which channel consideration should UC be aware of while implementing it?

**Các phương án:**
* **A.** SDR Agent must be deployed in the Messaging channel.
* **B.** SDR Agent only works in the Email channel.
* **C.** SDR Agent must also be deployed on the company website.

**Đáp án đúng:** **A. SDR Agent must be deployed in the Messaging channel.**

**Giải thích:**
Universal Containers (UC) is implementing the Agentforce Sales Development Representative (SDR) Agent, a prebuilt AI agent designed to qualify leads and schedule meetings. Channel considerations are critical for deployment. Let’s evaluate the options based on official Salesforce documentation.Option A: SDR Agent must be deployed in the Messaging channel.The Agentforce SDR Agent is designed to engage prospects in real-time conversations, primarily through the Messaging channel (e.g., Salesforce Messaging for in-app or web chat). This aligns with its purpose of qualifying leads interactively and scheduling meetings, as outlined in Agentforce for Sales documentation. While it may leverage email for follow-ups, its core deployment and interaction occur via Messaging, making this a key consideration UC must be aware of. This is the correct answer.Option B: SDR Agent only works in the Email channel.The SDR Agent is not limited to email. While it can send emails (e.g., follow-ups after lead qualification), its primary function—real-time lead engagement—relies on Messaging. Stating it  " only works in the Email channel "  is inaccurate and contradicts its documented capabilities, making this incorrect.Option C: SDR Agent must also be deployed on the company website.While the SDR Agent can be embedded on a company website via Messaging (e.g., as a chat widget), this is an implementation choice, not a mandatory requirement. The agent’s deployment is channel-specific (Messaging), and website integration is optional, not a  " must. "  This option overstates the requirement, making it incorrect.Why Option A is Correct:The SDR Agent’s primary deployment in the Messaging channel is a documented consideration for its real-time lead qualification capabilities. UC must plan for this channel to ensure effective implementation, as per Salesforce guidelines.

**Giải thích (Tiếng Việt):**
**Câu hỏi đang hỏi gì:** Khi triển khai Agentforce SDR Agent, cần lưu ý gì về **kênh**.

**Vì sao chọn “SDR Agent phải được triển khai trên kênh Messaging” (theo bộ đề):**
- SDR Agent tương tác với lead để trả lời câu hỏi, sàng lọc và đặt lịch hẹn. Để trò chuyện trực tiếp với lead trên website, agent được triển khai qua kênh **Messaging** (Messaging for In-App and Web), vì vậy kênh này là điều kiện cần lưu ý khi triển khai.

**Vì sao loại các phương án khác:**
- “Chỉ hoạt động trên kênh Email”: sai vì chữ “only” — SDR Agent không bị giới hạn chỉ ở email.
- “Phải triển khai cả trên website công ty”: nhúng lên website là lựa chọn triển khai, không phải yêu cầu bắt buộc.

**Lưu ý thực tế:** tài liệu hiện tại mô tả SDR Agent làm việc với lead qua **cả email** (gửi email tiếp cận, trả lời email) **và messaging**. Đây là đáp án theo bộ đề; khi đi thi hãy đọc kỹ từ “only”, “must”. Phương án có “only” thường là bẫy.

📚 **Tài liệu Salesforce:** [Trailhead: Discover Agentforce Sales Agents](https://trailhead.salesforce.com/content/learn/modules/agentforce-sales-agents-quick-look/discover-agentforce-sales-agents)

Nguồn: [DumpsPedia](https://www.dumpspedia.com/agentforce-specialist-salesforce-certified-agentforce-specialist-ai-201-dumps.html) Q85

---

### **Question 220**
**Câu hỏi:**
An Agentforce at Universal Containers (UC) is building with no-code tools only. They have many small accounts that are only touched periodically by a specialized sales team, and UC wants to maximize the sales operations team's time. UC wants to help prep the sales team for the calls by summarizing past purchases, interests in products shown by the Contact captured via Data Cloud, and a recap of past email and phone conversations for which there are transcripts.
Which approach should the Agentforce Specialist recommend to achieve this use case?

**Các phương án:**
* **A.** Use a prompt template grounded on CRM and Data Cloud data using standard foundation models.
* **B.** Fine-Tune the standard foundational model due to the complexity of the data.
* **C.** Deploy UC's own custom foundational model on this data first.

**Đáp án đúng:** **A. Use a prompt template grounded on CRM and Data Cloud data using standard foundation models.**

**Giải thích:**
For no-code implementations, Prompt Builder allows Agentforce Specialists to create prompt templates that dynamically ground responses in Salesforce CRM data (e.g., past purchases) and Data Cloud insights (e.g., product interests) without custom coding. The standard foundation model (e.g., Einstein GPT) can synthesize this data into summaries, leveraging structured and unstructured sources (e.g., email/phone transcripts). Fine-tuning (B) or custom models (C)  require code and are unnecessary here, as the use case does not involve unique data patterns requiring model retraining.

**Giải thích (Tiếng Việt):**
**Câu hỏi đang hỏi gì:** UC chỉ dùng công cụ **no-code**. Muốn chuẩn bị cho team sales trước cuộc gọi: tóm tắt lịch sử mua hàng, sản phẩm khách quan tâm (dữ liệu từ Data Cloud), tóm tắt các cuộc email/điện thoại đã có transcript. Hỏi cách làm phù hợp.

**Vì sao chọn “prompt template ground bằng dữ liệu CRM và Data Cloud, dùng model nền tảng chuẩn”:**
- Prompt Builder là công cụ no-code: tạo template, chèn merge field từ bản ghi CRM, related list, và dữ liệu Data Cloud (DMO/retriever) làm grounding.
- Model chuẩn (do Salesforce cung cấp qua Trust Layer) đủ khả năng tóm tắt dữ liệu này. Việc của bạn chỉ là đưa đúng dữ liệu vào prompt.

**Vì sao loại các phương án khác:**
- “Fine-tune model chuẩn vì dữ liệu phức tạp”: tóm tắt dữ liệu không cần huấn luyện lại model; fine-tune tốn kém, cần chuyên môn và không phải no-code.
- “Triển khai model nền tảng riêng của UC”: còn nặng hơn — cần hạ tầng và đội ngũ data science; quá mức cho một bài toán tóm tắt.

**Ghi nhớ khi thi:** muốn AI dùng dữ liệu của mình → **grounding** (đưa dữ liệu vào prompt), không phải fine-tune. Fine-tuning LLM nằm ngoài phạm vi kỳ thi hiện tại.

📚 **Tài liệu Salesforce:** [Trailhead: Create and Ground Prompt Templates](https://trailhead.salesforce.com/content/learn/modules/prompt-builder-basics/create-and-ground-prompt-templates) · [Help: Prompt Builder](https://help.salesforce.com/s/articleView?language=en_US&id=sf.prompt_builder_about.htm&type=5)

Nguồn: [DumpsPedia](https://www.dumpspedia.com/agentforce-specialist-salesforce-certified-agentforce-specialist-ai-201-dumps.html) Q90, [SalesforceExams](https://www.salesforceexams.com/Agentforce-Specialist-Practice-Questions/) Q3, [CertSteps](https://www.certsteps.com/exams/Salesforce/agentforce-specialist/test/) Q34

---

### **Question 221**
**Câu hỏi:**
After a successful implementation of Agentforce Sales Agent with sales users. Universal Containers now aims to deploy it to the service team.
Which key consideration should the Agentforce Specialist keep in mind for this deployment?

**Các phương án:**
* **A.** Assign the Agentforce for Service permission to the Service Cloud users.
* **B.** Assign the standard service actions to Agentforce Service Agent.
* **C.** Review and test standard and custom Agent topics and actions for Service Center use cases.

**Đáp án đúng:** **C. Review and test standard and custom Agent topics and actions for Service Center use cases.**

**Giải thích:**
When deploying AgentForce Service Agent to a service team, the AgentForce Specialist must:
Review and Test Topics & Actions
Service use cases differ from sales:
Topics (e.g., "Case Resolution," "Returns") and actions (e.g., "Escalate Case," "Update Status") must align with service workflows.
Test for:
. Relevance: Do actions/topics match common service scenarios?
. Grounding: Are prompts pulling correct case/Knowledge data?
. Permissions: Can service agents execute actions?
Why Not the Other Options?
A. "Assign Service permission":
While necessary, this is just one step—testing ensures the Agent works for service-specific needs.
B. "Assign standard service actions":
Incomplete. Custom actions (e.g., ERP integrations) may also be needed.
Implementation Steps:
Audit existing sales Agent for service applicability.
Add service-specific topics/actions (e.g., "Warranty Claims").
Test in sandbox with service agents.
Reference:
Salesforce Help - AgentForce for Service

**Giải thích (Tiếng Việt):**
**Câu hỏi đang hỏi gì:** UC đã triển khai thành công agent cho Sales, giờ muốn đưa cho team Service. Cần cân nhắc điều gì quan trọng nhất.

**Vì sao chọn “rà soát và test các topic, action chuẩn và tuỳ chỉnh cho use case của Service”:**
- Topic và action được thiết kế theo nghiệp vụ. Agent cho Sales có topic về opportunity, lead… trong khi Service cần topic về case, Knowledge, trả hàng, escalation.
- Vì vậy phải xem lại topic/action nào dùng được, cần thêm gì, rồi **test** với tình huống thực tế của Service (grounding lấy đúng dữ liệu Case/Knowledge, agent có quyền chạy action…).

**Vì sao loại các phương án khác:**
- “Gán permission Agentforce for Service cho user Service Cloud”: quyền là cần, nhưng chỉ là một bước kỹ thuật; không đảm bảo agent phù hợp với nghiệp vụ Service.
- “Gán các standard service action cho Service Agent”: chỉ gán action chuẩn là chưa đủ — cần đánh giá cả action tuỳ chỉnh và kiểm thử.

**Ghi nhớ khi thi:** mở rộng agent sang team/nghiệp vụ mới → **review + test topic và action theo use case mới**.

📚 **Tài liệu Salesforce:** [Trailhead: Create a Service Agent with Agentforce Builder](https://trailhead.salesforce.com/content/learn/modules/quick-start-assemble-a-service-agent-with-agentforce-builder/build-with-agentforce-builder) · [Trailhead: Five-Step Testing Strategy for Agents](https://trailhead.salesforce.com/content/learn/modules/agentforce-testing-tools-and-strategies/refine-your-agents-using-a-five-step-testing-strategy)

Nguồn: [DumpsPedia](https://www.dumpspedia.com/agentforce-specialist-salesforce-certified-agentforce-specialist-ai-201-dumps.html) Q97, [SalesforceExams](https://www.salesforceexams.com/Agentforce-Specialist-Practice-Questions/) Q63

---

### **Question 222**
**Câu hỏi:**
Universal Containers operates in a regulated industry and has deployed an Agentforce customer service agent handling thousands of interactions per week. The operations team notices that a significant number of conversations are resulting in unexpected escalations, but cannot identify which agent subagents, formerly known as topics, or actions are consistently underperforming or misconfigured. Which Agentforce feature allows the team to cluster interaction patterns, identify performance gaps across sessions, and apply quality scoring to pinpoint where the agent’s configuration needs improvement?

**Các phương án:**
* **A.** Agentforce Optimization
* **B.** Agentforce Health Monitoring
* **C.** Agentforce Session Tracing

**Đáp án đúng:** **A. Agentforce Optimization**

**Giải thích:**
Agentforce Optimization is the correct feature because the requirement is not just to inspect one failed conversation; it is to analyze performance patterns across many sessions. Salesforce describes Agent Optimization as a capability used to drill into sessions, analyze quality scores, and identify patterns that improve agent performance. That directly matches the need to find recurring escalation patterns, weak subagents, and misconfigured actions. Agentforce Session Tracing is useful for deep, turn-by-turn investigation of an individual interaction, but it is not the best fit for clustering performance gaps across thousands of conversations. Agentforce Health Monitoring is too generic and does not specifically provide the optimization analysis and quality-scoring workflow described in the question.

================

**Giải thích (Tiếng Việt):**
**Câu hỏi đang hỏi gì:** Agent xử lý hàng nghìn hội thoại mỗi tuần, có nhiều escalation bất thường nhưng không biết subagent/action nào yếu. Cần tính năng *gom cụm mẫu tương tác, tìm khoảng trống hiệu suất qua nhiều session và chấm điểm chất lượng*.

**Vì sao chọn Agentforce Optimization:**
- Agent Optimization (thuộc Agentforce Observability) phân tích **hàng loạt session**: gom các yêu cầu tương tự thành cụm, chấm điểm chất lượng, chỉ ra subagent/action nào hay thất bại hoặc cấu hình sai. Ba động từ trong đề (cluster, identify gaps across sessions, quality scoring) khớp đúng chức năng này.

**Vì sao loại các phương án khác:**
- Agentforce Health Monitoring: theo dõi *sức khoẻ vận hành* gần thời gian thực (lỗi, độ trễ, cảnh báo), không phân tích chất lượng hội thoại theo cụm.
- Agentforce Session Tracing: ghi lại chi tiết *từng session* (bước suy luận, lời gọi LLM, action) để điều tra một hội thoại cụ thể; không phải công cụ phân tích mẫu trên hàng nghìn session.

**Ghi nhớ khi thi:** nhiều session, gom cụm, chấm điểm → **Optimization**; xem chi tiết một session → **Session Tracing**; lỗi, độ trễ, cảnh báo → **Health Monitoring**; KPI tổng hợp → **Agent Analytics**.

📚 **Tài liệu Salesforce:** [Agentforce Observability](https://www.salesforce.com/agentforce/observability/) · [Salesforce Blog: Agentforce Observability](https://www.salesforce.com/blog/agentforce-observability/)

Nguồn: [DumpsPedia](https://www.dumpspedia.com/agentforce-specialist-salesforce-certified-agentforce-specialist-ai-201-dumps.html) Q103

---

### **Question 223**
**Câu hỏi:**
Before deploying a Retrieval Augmented Generation solution into production, an Agentforce Specialist wants to evaluate whether their individual custom retrievers are surfacing the most relevant chunks for specific queries without writing any code.
Which tool should the specialist use to test the retriever?

**Các phương án:**
* **A.** The Retriever Playground
* **B.** Agentforce Testing Center
* **C.** Data 360 Query Editor

**Đáp án đúng:** **A. The Retriever Playground**

**Giải thích:**
The correct answer is A because Retriever Playground is the correct no-code tool for validating retrieval behavior before production deployment. It allows the specialist to test individual retrievers, run representative queries, inspect retrieved chunks, and tune retrieval parameters or filters. This is different from Agentforce Testing Center, which validates agent behavior across utterances, subagents, and actions; it is not the most direct tool for testing whether a retriever surfaces the right chunks. Data 360 Query Editor is also not the right choice because the requirement is retriever validation, not manual querying. For RAG quality, the specialist must verify the retrieval layer before evaluating the final generated response. Retriever Playground is built specifically for that retriever-level validation workflow.

**Giải thích (Tiếng Việt):**
**Câu hỏi đang hỏi gì:** Trước khi đưa giải pháp RAG lên production, muốn kiểm tra *từng custom retriever* có trả về đúng chunk liên quan cho các câu truy vấn hay không, **không viết code**.

**Vì sao chọn Retriever Playground:**
- Retriever Playground (trong Einstein Studio / AI Models) cho phép chọn một retriever, nhập câu hỏi mẫu, xem **các chunk được trả về** và điểm số, thử filter và tham số — tất cả bằng giao diện.
- Đây là công cụ kiểm tra ở **tầng truy xuất**, đúng cái đề hỏi (“retrievers surfacing the most relevant chunks”).

**Vì sao loại các phương án khác:**
- Agentforce Testing Center: test hành vi của *agent* (chọn topic, action, nội dung trả lời), không cho bạn soi trực tiếp chunk của một retriever riêng lẻ.
- Data 360 Query Editor: dùng để viết truy vấn SQL trên dữ liệu Data Cloud — vừa cần viết truy vấn, vừa không phải công cụ đánh giá retriever.

**Ghi nhớ khi thi:** test retriever → **Retriever Playground**; test agent → **Testing Center**; test prompt template → **Prompt Builder preview**.

📚 **Tài liệu Salesforce:** [Help: Retrieve Data (Retrievers)](https://help.salesforce.com/s/articleView?id=data.c360_a_ai_retriever.htm&language=en_US&type=5) · [Trailhead: Build a Search Index and Retriever](https://trailhead.salesforce.com/content/learn/modules/advanced-rag-with-data-360-and-agentforce/create-a-search-index-retriever-and-prompt-template)

Nguồn: [P2PExams – Riley](https://www.p2pexams.com/free-questions/free-salesforce-certified-agentforce-specialist-ai-201-practice-questions-by-riley.pdf) Q5

---

### **Question 224**
**Câu hỏi:**
Universal Containers’ administrator has developed a new agent in a sandbox environment and now wants to deploy it to production. What should the administrator do to deploy an agent?

**Các phương án:**
* **A.** Manually recreate the agent configuration, topics, and actions in production because change sets cannot be used,
* **B.** Export agent components as JSON files and manually import them inte production using the Metadata API.
* **C.** Create an outbound change set with all the necessary agent components, then upload to production.

**Đáp án đúng:** **C. Create an outbound change set with all the necessary agent components, then upload to production.**

**Giải thích:**
Summary:
Einstein Agent components, including the agent configuration, topics, and actions, are fully supported by Salesforce's standard deployment tools. The most straightforward and recommended method for moving metadata from a sandbox to production is by using Change Sets, which provide a user-friendly interface for selecting and deploying components without needing code.
Correct Option:
C) 📤 Create an outbound change set with all the necessary agent components, then upload to production.
🔹 Change Sets are the standard, no-code deployment tool for moving customizations between Salesforce environments.
🔹 Einstein Agent components are packaged as metadata and can be added to a Change Set just like any other customizable feature (e.g., custom objects, fields).
🔹 This method is administered directly within the Salesforce Setup menu, making it the most accessible option for administrators.
Incorrect Option:
A) 🔄 Manually recreate the agent... because change sets cannot be used.
This is incorrect. Agent components are deployable metadata. Manually recreating them is time-consuming, error-prone, and unnecessary.
B) 💾 Export agent components as JSON files and manually import them... using the Metadata API.
While technically possible, this is a complex, developer-oriented approach. Using the Metadata API directly is not the standard administrative path when Change Sets are available and fully supported.
Reference
Salesforce Help: Components Available in Change Sets

**Giải thích (Tiếng Việt):**
**Câu hỏi đang hỏi gì:** Admin đã xây agent trong sandbox, muốn đưa lên production. Nên làm thế nào.

**Vì sao chọn “tạo outbound change set chứa đủ thành phần của agent rồi upload lên production”:**
- Các thành phần agent (planner/agent, topic, action, prompt template, flow…) là **metadata** và được hỗ trợ trong change set.
- Change set là công cụ deploy no-code chuẩn cho admin, thao tác ngay trong Setup. Chỉ cần nhớ thêm đủ các thành phần phụ thuộc.

**Vì sao loại các phương án khác:**
- “Tạo lại thủ công vì change set không dùng được”: tiền đề sai — change set dùng được; tạo lại thủ công tốn công và dễ sai lệch giữa hai môi trường.
- “Export thành file JSON rồi import thủ công bằng Metadata API”: không có quy trình export JSON như vậy; dùng Metadata API/CLI là cách của developer, không phải cách chuẩn của admin.

**Ghi nhớ khi thi:** admin deploy agent → **change set** (hoặc DevOps Center); developer → **Salesforce CLI / Metadata API**. Sau deploy nhớ **kích hoạt agent** ở production.

📚 **Tài liệu Salesforce:** [Help: Agentforce Deployment with Change Set](https://help.salesforce.com/s/articleView?id=005232697&language=en_US&type=1) · [Developer Guide: Move an Agent to a New Org](https://developer.salesforce.com/docs/ai/agentforce/guide/agent-dx-deploy-metadata.html)

Nguồn: [SalesforceExams](https://www.salesforceexams.com/Agentforce-Specialist-Practice-Questions/) Q28, [VCEHome](https://www.vcehome.com/exam/agentforce-specialist.html) Q7, [CertSteps](https://www.certsteps.com/exams/Salesforce/agentforce-specialist/test/) Q65

---

### **Question 225**
**Câu hỏi:**
Universal Containers deploys a new Agentforce Service Agent into the company’s website but is getting feedback that the Agentforce Service Agent is not providing answers to customer questions that are found in the company's Salesforce Knowledge articles. What is the likely issue?

**Các phương án:**
* **A.** The Agentforce Service Agent user is not assigned the correct Agent Type License.
* **B.** The Agentforce Service Agent user needs to be created under the standard Agent Knowledge profile.
* **C.** The Agentforce Service Agent user was not given the Allow View Knowledge permission set.

**Đáp án đúng:** **C. The Agentforce Service Agent user was not given the Allow View Knowledge permission set.**

**Giải thích:**
Universal Containers (UC) has deployed an Agentforce Service Agent on its website, but it’s failing to provide answers from Salesforce Knowledge articles. Let’s troubleshoot the issue.
Option A: The Agentforce Service Agent user is not assigned the correct Agent Type License.There’s no "Agent Type License" in Salesforce—agent functionality is tied to Agentforce licenses (e.g., Service Agent license) and permissions. Licensing affects feature access broadly, but the specific issue of not retrieving Knowledge suggests a permission problem, not a license type, making this incorrect.
Option B: The Agentforce Service Agent user needs to be created under the standard Agent Knowledge profile.No "standard Agent Knowledge profile" exists. The Agentforce Service Agent runs under a system user (e.g., "Agentforce Agent User") with a custom profile or permission sets. Profile creation isn’t the issue—access permissions are, making this incorrect.
Option C: The Agentforce Service Agent user was not given the Allow View Knowledge permission set.The Agentforce Service Agent user requires read access to Knowledge articles to ground responses. The "Allow View Knowledge" permission (typically via the "Salesforce Knowledge User" license or a permission set like "Agentforce Service Permissions") enables this. If missing, the agent can’t access Knowledge, even if articles are indexed, causing the reported failure. This is a common setup oversight and the likely issue, making it the correct answer.
Why Option C is Correct: Lack of Knowledge access permissions for the Agentforce Service Agent user directly prevents retrieval of article content, aligning with the symptoms and Salesforce security requirements.
References:
Salesforce Agentforce Documentation: Service Agent Setup > Permissions– Requires Knowledge access.
Trailhead: Set Up Agentforce Service Agents– Lists "Allow View Knowledge" need.
Salesforce Help: Knowledge in Agentforce– Confirms permission necessity.
Steps to Resolve:
Go to Setup → Permission Sets.
Assign the "Allow View Knowledge" permission set to the AgentForce Service Agent user.
Verify the Knowledge data sharing settings (if articles are restricted by visibility rules).
This ensures the AI can ground responses in Knowledge articles for accurate customer answers.

**Giải thích (Tiếng Việt):**
**Câu hỏi đang hỏi gì:** Service Agent trên website không trả lời được những câu hỏi mà câu trả lời có sẵn trong Knowledge. Nguyên nhân có khả năng nhất.

**Vì sao chọn “agent user chưa được cấp quyền Allow View Knowledge”:**
- Service Agent chạy dưới một **agent user** riêng. Agent chỉ đọc được dữ liệu mà user này có quyền.
- Muốn đọc Knowledge, user cần quyền **Allow View Knowledge** cùng quyền đọc object/field Knowledge. Thiếu quyền thì action Answer Questions with Knowledge không lấy được bài viết, dù bài đã publish và đã index.

**Vì sao loại các phương án khác:**
- “Thiếu Agent Type License”: không có loại license nào tên như vậy; triệu chứng chỉ ở Knowledge cho thấy vấn đề là quyền, không phải license.
- “Phải tạo user theo profile Agent Knowledge chuẩn”: không tồn tại profile chuẩn này. Agent user dùng profile Einstein Agent User và permission set.

**Ghi nhớ khi thi:** agent “không thấy” dữ liệu → nghĩ ngay tới **quyền của agent user** (permission set, Allow View Knowledge, quyền object/field).

📚 **Tài liệu Salesforce:** [Help: Configure Service Agent Access](https://help.salesforce.com/s/articleView?language=en_US&id=ai.agent_user.htm&type=5) · [Help: Set Up & Troubleshoot Data Libraries and Answer Questions with Knowledge](https://help.salesforce.com/s/articleView?id=004333412&language=en_US&type=1)

Nguồn: [SalesforceExams](https://www.salesforceexams.com/Agentforce-Specialist-Practice-Questions/) Q29, [VCEHome](https://www.vcehome.com/exam/agentforce-specialist.html) Q50

---

### **Question 226**
**Câu hỏi:**
Universal Containers recently deployed a customer service agent to handle common
inquiries. After a month of usage, the support manager wants to analyze the agent’s
performance. They need to view aggregated metrics such as the escalation rate to human
agents, average session duration, and which topics have the lowest resolution scores so
they can prioritize which agent actions need optimization.
Which native Salesforce capability should the Agentforce Specialist use to provide these
insights and guide the optimization strategy?

**Các phương án:**
* **A.** Agentforce Observability, leveraging Agent Analytics dashboards and the Session Tracing Data Model to review aggregate performance and drill into specific underperforming interactions.
* **B.** The Einstein Trust Layer Audit Trail, exporting the raw JSON logs to measure the token usage and temperature settings of every user session.
* **C.** The Salesforce Optimization report, scheduling a monthly scan to identify deprecated subagents and unused agent actions across the org.

**Đáp án đúng:** **A. Agentforce Observability, leveraging Agent Analytics dashboards and the Session Tracing Data Model to review aggregate performance and drill into specific underperforming interactions.**

**Giải thích:**
Agentforce Observability is the native Salesforce capability specifically designed to give admins, specialists, and business stakeholders visibility into how deployed agents are performing over time. It provides:
* Aggregated performance metrics, such as escalation rate to human agents, average session duration, resolution rates by topic, and other conversation-level KPIs — exactly what the support manager needs.
* Agent Analytics dashboards that surface these metrics in a consumable, visual format for reporting and trend analysis.
* The underlying Session Tracing Data Model, which captures detailed session-level and interaction-level data, allowing the specialist to drill down from aggregate trends into specific underperforming conversations/topics to diagnose root causes (e.g., which topics or actions are causing low resolution scores).
This combination—dashboards for the aggregate view plus session-level tracing for drill-down troubleshooting—is precisely what's needed to guide an optimization strategy (e.g., deciding which agent actions or topics need refinement).
Why the Other Options Are Incorrect:
B. Einstein Trust Layer Audit Trail
The Trust Layer audit trail is focused on trust, safety, and compliance logging (e.g., toxicity detection, data masking, prompt/response logging for governance purposes), not on business performance analytics like escalation rates or resolution scores. Token usage and temperature settings are technical or operational details, not the business performance insights the support manager is requesting.
C. Salesforce Optimization Report
The Salesforce Optimization Report is a general org health tool that identifies items such as unused fields, page layouts, automation, and technical debt. It is unrelated to Agentforce conversational performance metrics and does not provide agent-specific analytics such as escalation rates, session duration, or topic-level resolution scoring.
Reference:
Salesforce Agentforce documentation — "Agentforce Observability and Analytics" (Agent Analytics dashboards and the Conversation/Session Tracing Data Model for performance monitoring and optimization).

**Giải thích (Tiếng Việt):**
**Câu hỏi đang hỏi gì:** Sau một tháng, quản lý muốn xem **chỉ số tổng hợp** (tỷ lệ chuyển sang người, thời lượng session trung bình, topic có điểm giải quyết thấp nhất) để biết action nào cần tối ưu. Dùng khả năng native nào.

**Vì sao chọn “Agentforce Observability với dashboard Agent Analytics và Session Tracing Data Model”:**
- **Agent Analytics** hiển thị KPI tổng hợp: deflection/escalation rate, abandonment, thời lượng session, tỷ lệ giải quyết theo topic… — đúng các số liệu đề nêu.
- **Session Tracing Data Model** (lưu trong Data 360) cho phép đi từ con số tổng xuống từng hội thoại cụ thể để tìm nguyên nhân. Kết hợp hai thứ này là nền tảng để quyết định tối ưu cái gì.

**Vì sao loại các phương án khác:**
- “Audit Trail của Trust Layer, export log JSON để đo token và temperature”: Audit Trail phục vụ an toàn/tuân thủ (prompt, masking, toxicity), không phải KPI nghiệp vụ; token và temperature không cho biết topic nào giải quyết kém.
- “Salesforce Optimizer quét hằng tháng”: Optimizer kiểm tra sức khoẻ org chung (field, layout, code không dùng), không đo hiệu quả hội thoại của agent.

**Ghi nhớ khi thi:** KPI vận hành của agent → **Agent Analytics** (Observability); điều tra chi tiết → **Session Tracing**.

📚 **Tài liệu Salesforce:** [Trailhead: Monitor Agent Metrics and Scores](https://trailhead.salesforce.com/content/learn/modules/agent-analytics-and-monitoring/monitor-agent-metrics-and-scores) · [Agentforce Observability](https://www.salesforce.com/agentforce/observability/)

Nguồn: [SalesforceExams](https://www.salesforceexams.com/Agentforce-Specialist-Practice-Questions/) Q44

---

### **Question 227**
**Câu hỏi:**
An Agentforce Specialist deployed a Service Agent to an Experience Cloud site and enabled Credential-Based User Verification. The specialist notices that all Data
Manipulation Language (DML) record updates are showing the “Last Modified By” user as
the authenticated Community User instead of the Agent User.
What should the specialist explain to the business about the effect on audit fields?

**Các phương án:**
* **A.** Credential-Based User Verification has been enabled, which in turn respects all sharing and field-level security.
* **B.** The Flow execution mode for the agent is set to System Context Without Sharing.
* **C.** Token-Based User Verification has been enabled, which in turn respects all sharing and field-level security.

**Đáp án đúng:** **A. Credential-Based User Verification has been enabled, which in turn respects all sharing and field-level security.**

**Giải thích:**
The requirement highlights the architectural impact of security and user verification models on record changes within Agentforce.
The correct behavior is described as follows:
When an autonomous agent operates under Credential-Based User Verification, the conversation session runs under the context of the logged-in, authenticated community user. Because the agent is acting on behalf of that specific customer, any Data Manipulation Language (DML) operations (such as record creation or modification) capture the authenticated Community User as the running user, updating the system audit fields (like Last Modified By) accordingly.
This verification method ensures that all standard Salesforce sharing rules, object permissions, and field-level security constraints of the authenticated user are strictly respected by the agent during the interaction.
Why the Other Options Are Incorrect
B. ❌ The Flow execution mode for the agent is set to System Context Without Sharing.
If an action or Flow were running in System Context Without Sharing, it would bypass user-level sharing rules and execute under the automated system user context rather than capturing the individual Community User's identity in standard audit trail fields.
C. ❌ Token-Based User Verification has been enabled, which in turn respects all sharing and field-level security.
While Token-Based User Verification confirms the user's identity via encrypted keys, it traditionally limits the agent's ability to seamlessly execute database actions and transactions natively inside the running user's context across Experience Cloud sites compared to the newer Credential-Based framework.
Reference
Salesforce Agentforce Service Cloud Release Notes: User Verification and Security Context.
Salesforce Help: Set Up Credential-Based User Verification for Enhanced Web Chat.
Exam Tip
When troubleshooting who modified a record during an Agentforce session:
Credential-Based User Verification = Actions run directly in the context of the logged-in user, respecting sharing rules and marking audit fields with the Community User's ID.
System Context (Without Sharing) = Runs with elevated system permissions, masking individual user context in favor of system-level audit updates.

**Giải thích (Tiếng Việt):**
**Câu hỏi đang hỏi gì:** Service Agent trên Experience Cloud dùng **Credential-Based User Verification**. Các bản ghi được agent cập nhật lại hiển thị Last Modified By là *community user đã đăng nhập* chứ không phải agent user. Cần giải thích hiện tượng này thế nào.

**Vì sao chọn “Credential-Based User Verification đã được bật, nên tôn trọng toàn bộ sharing và field-level security”:**
- Với cơ chế này, sau khi khách đăng nhập, agent **hành động trong ngữ cảnh của chính user đó**. Mọi thao tác DML chạy dưới user đã xác thực, nên field audit ghi tên user đó.
- Đi kèm là agent chỉ thấy và sửa được những gì user đó được phép (sharing, quyền object, FLS) — an toàn hơn so với chạy bằng một agent user có quyền rộng.

**Vì sao loại các phương án khác:**
- “Flow chạy ở System Context Without Sharing”: nếu vậy thì thao tác chạy với quyền hệ thống và *không* phản ánh danh tính community user — ngược với hiện tượng trong đề.
- “Token-Based User Verification đã được bật”: đề nói rõ đang dùng Credential-Based; Token-Based là cơ chế xác minh khác và không phải lý do audit field ghi community user.

**Ghi nhớ khi thi:** Credential-Based verification → agent chạy **với quyền của user đăng nhập**, audit field ghi user đó; System Context → quyền hệ thống, mất ngữ cảnh user.

📚 **Tài liệu Salesforce:** [Help: Configure Service Agent Access](https://help.salesforce.com/s/articleView?language=en_US&id=ai.agent_user.htm&type=5) · [Help: Service Agent Readiness & Setup Best Practices](https://help.salesforce.com/s/articleView?id=005317651&language=en_US&type=1)

Nguồn: [SalesforceExams](https://www.salesforceexams.com/Agentforce-Specialist-Practice-Questions/) Q45

---

### **Question 228**
**Câu hỏi:**
Universal Containers’ Agent Action includes several Apex classes for the new Agentforce Agent. What is an important consideration when deploying Apex that is invoked by an Agent Action?

**Các phương án:**
* **A.** The Apex classes must have at least 75% code coverage from unit tests, and all dependencies must be in the deployment package.
* **B.** Apex classes invoked by an Agent Action may be deployed with less than 75% test coverage as long as the agent is not activated in production.
* **C.** The Apex classes may bypass the 75% code coverage requirement as long as they are only used by the agent.

**Đáp án đúng:** **A. The Apex classes must have at least 75% code coverage from unit tests, and all dependencies must be in the deployment package.**

**Giải thích:**
When deploying Apex code in Salesforce, including Apex classes invoked by Agentforce Agent Actions, the standard Salesforce deployment requirements still apply:
1. At least 75% code coverage is required across all Apex classes.
2. All dependent components (classes, triggers, objects, etc.) must be included in the deployment package if they are not already present in the target org.
3. This ensures the reliability and integrity of the code being introduced into production, regardless of whether it’s used by an agent or another part of the platform.
❌ Why the other options are incorrect:
B. Apex classes invoked by an Agent Action may be deployed with less than 75% test coverage as long as the agent is not activated in production
❌ Incorrect – Salesforce enforces the 75% coverage rule for all production deployments, regardless of whether the code is currently "active" or tied to an active agent.
C. The Apex classes may bypass the 75% code coverage requirement as long as they are only used by the agent
❌ Incorrect – There is no exemption from the 75% requirement based on usage by agents or other features. All code going into a production org must meet this requirement.
✅ Summary:
When deploying Apex used by Agentforce Agent Actions, ensure:
✅ 75% or greater code coverage
✅ All required dependencies are included
These are standard Salesforce deployment requirements that apply to all Apex code, including that used in Agentforce.

**Giải thích (Tiếng Việt):**
**Câu hỏi đang hỏi gì:** Agent action của UC gọi nhiều Apex class. Khi deploy Apex được gọi từ agent action cần lưu ý điều gì.

**Vì sao chọn “Apex phải có ít nhất 75% code coverage và mọi phụ thuộc phải nằm trong gói deploy”:**
- Quy tắc deploy Apex lên production của Salesforce áp dụng cho **mọi** Apex: tổng coverage tối thiểu 75% (và mọi trigger phải có coverage).
- Apex dùng cho agent action (invocable method) không có ngoại lệ nào. Ngoài ra các thành phần mà class phụ thuộc (class khác, object, field, Named Credential…) phải có sẵn ở org đích hoặc nằm trong gói deploy.

**Vì sao loại các phương án khác:**
- “Được deploy dưới 75% nếu agent chưa kích hoạt ở production”: sai — việc agent kích hoạt hay chưa không liên quan tới quy tắc deploy Apex.
- “Được bỏ qua yêu cầu 75% nếu chỉ agent dùng”: sai — không có cơ chế miễn trừ nào theo người dùng code.

**Ghi nhớ khi thi:** agent không thay đổi luật deploy: **Apex ≥ 75% coverage**, đủ phụ thuộc, agent kích hoạt thủ công sau deploy.

📚 **Tài liệu Salesforce:** [Developer Guide: Move an Agent to a New Org](https://developer.salesforce.com/docs/ai/agentforce/guide/agent-dx-deploy-metadata.html) · [Help: Agentforce Deployment with Change Set](https://help.salesforce.com/s/articleView?id=005232697&language=en_US&type=1)

Nguồn: [SalesforceExams](https://www.salesforceexams.com/Agentforce-Specialist-Practice-Questions/) Q56

---

### **Question 229**
**Câu hỏi:**
Coral Cloud Resorts needs consistent pass/fail logic for agent testing.
Which Testing Center capability provides that?

**Các phương án:**
* **A.** Use customer rating as a proxy for correctness.
* **B.** Run a script on event logs to identify the failed utterances.
* **C.** Use structured batch testing with validation per test utterance.

**Đáp án đúng:** **C. Use structured batch testing with validation per test utterance.**

**Giải thích:**
According to the AgentForce Testing Center Guide, structured batch testing is the feature that provides consistent, repeatable pass/fail validation for agent testing. The documentation explains: "Structured batch testing allows specialists to define expected outputs per test utterance and automatically validate the agent's responses, resulting in deterministic pass/fail outcomes."
This approach ensures testing consistency across multiple runs and environments, unlike user ratings (Option A) which are subjective, or event log scripts (Option B) which are manual and not standardized. Thus, Option C is correct because structured batch testing provides Salesforce's official framework for validating agent accuracy with consistent logic.

**Giải thích (Tiếng Việt):**
**Câu hỏi đang hỏi gì:** Cần logic **pass/fail nhất quán** khi test agent. Khả năng nào của Testing Center đáp ứng.

**Vì sao chọn “structured batch testing có kiểm tra cho từng câu test”:**
- Mỗi test case định nghĩa sẵn kết quả mong đợi (topic/subagent, action, nội dung phản hồi). Testing Center so sánh kết quả thực tế với mong đợi và chấm **Pass/Fail cho từng tiêu chí** của từng câu.
- Vì tiêu chí cố định, chạy lại bao nhiêu lần cũng chấm theo cùng một logic → nhất quán, dùng được cho regression test.

**Vì sao loại các phương án khác:**
- “Dùng điểm đánh giá của khách làm thước đo đúng sai”: chủ quan, đến sau khi triển khai, không phải logic pass/fail.
- “Viết script đọc event log để tìm câu lỗi”: thủ công, tự chế, không chuẩn hoá và không phải tính năng của Testing Center.

**Ghi nhớ khi thi:** “consistent pass/fail” → **batch test có expected output cho từng utterance**.

📚 **Tài liệu Salesforce:** [Trailhead: Set Up Testing Criteria (Agentforce Testing)](https://trailhead.salesforce.com/content/learn/modules/agentforce-agent-testing/set-up-testing-criteria) · [Trailhead: View Test Results](https://trailhead.salesforce.com/content/learn/modules/agentforce-agent-testing/view-test-results)

Nguồn: [VCEHome](https://www.vcehome.com/exam/agentforce-specialist.html) Q13, [CertSteps](https://www.certsteps.com/exams/Salesforce/agentforce-specialist/test/) Q38

---

### **Question 230**
**Câu hỏi:**
Before activating a custom agent action, an AgentForce Specialist would like to evaluate multiple real-world user utterances to ensure the action is being selected appropriately.
Which tool should the AgentForce Specialist recommend?

**Các phương án:**
* **A.** Testing Center
* **B.** AgentForce Builder
* **C.** Prompt Builder

**Đáp án đúng:** **A. Testing Center**

**Giải thích:**
The AgentForce Testing Center is the recommended tool for validating and refining agent behavior before activation. According to the AgentForce Quality Assurance and Testing Framework, the Testing Center enables specialists to simulate and analyze how the reasoning engine classifies user utterances, selects topics, and triggers actions across multiple test cases. This testing environment provides detailed diagnostics, showing classification confidence, prompt resolution paths, and grounding behavior. Option B, AgentForce Builder, is used for creating and configuring agents, topics, and actions but not for comparative or scenario-based testing. Option C, Prompt Builder, is specifically for designing and testing individual prompt templates, not full agent action selection across utterances.

**Giải thích (Tiếng Việt):**
**Câu hỏi đang hỏi gì:** Trước khi kích hoạt một custom agent action, muốn thử **nhiều câu nói thực tế** để chắc rằng action được chọn đúng lúc. Dùng công cụ nào.

**Vì sao chọn Testing Center:**
- Testing Center chạy hàng loạt câu nói và cho biết với mỗi câu, agent chọn topic nào, gọi action nào, trả lời ra sao, rồi so với mong đợi.
- Đây đúng là cách kiểm tra “action có được chọn phù hợp không” trên nhiều tình huống, trước khi đưa vào dùng thật.

**Vì sao loại các phương án khác:**
- Agentforce Builder: nơi dựng và chỉnh agent; có khung preview để chat thử từng câu, nhưng không phải công cụ test hàng loạt nhiều câu nói có chấm điểm.
- Prompt Builder: dùng để soạn và preview *prompt template*, không kiểm tra việc agent chọn action.

**Ghi nhớ khi thi:** “multiple utterances / ensure correct action selected” → **Testing Center**. (Phiên bản cũ của câu hỏi có đáp án Copilot Builder — nay là Agentforce Builder.)

📚 **Tài liệu Salesforce:** [Trailhead: Set Up Testing Criteria (Agentforce Testing)](https://trailhead.salesforce.com/content/learn/modules/agentforce-agent-testing/set-up-testing-criteria) · [Trailhead: Five-Step Testing Strategy for Agents](https://trailhead.salesforce.com/content/learn/modules/agentforce-testing-tools-and-strategies/refine-your-agents-using-a-five-step-testing-strategy)

Nguồn: [VCEHome](https://www.vcehome.com/exam/agentforce-specialist.html) Q37, [CertSteps](https://www.certsteps.com/exams/Salesforce/agentforce-specialist/test/) Q75

---

### **Question 231**
**Câu hỏi:**
Universal Containers' current AI data masking rules do not align with organizational privacy and security policies and requirements.
What should An Agentforce recommend to resolve the issue?

**Các phương án:**
* **A.** Enable data masking for sandbox refreshes.
* **B.** Configure data masking in the Einstein Trust Layer setup.
* **C.** Add new data masking rules in LLM setup.

**Đáp án đúng:** **B. Configure data masking in the Einstein Trust Layer setup.**

**Giải thích:**
The mismatch concerns AI data masking rules applied through the Einstein Trust Layer. Configuring data masking in the Trust Layer setup lets UC align that masking behavior with its privacy and security requirements. Sandbox refresh masking addresses a different data-copy context, while LLM setup is not the selected place for these rules.

**Giải thích (Tiếng Việt):**
**Câu hỏi đang hỏi gì:** Quy tắc *che dữ liệu khi dùng AI* (data masking) hiện tại không khớp chính sách bảo mật của công ty. Nên chỉnh ở đâu.

**Vì sao chọn “cấu hình data masking trong phần thiết lập Einstein Trust Layer”:**
- Data masking cho generative AI là một tính năng của **Einstein Trust Layer**: nó phát hiện dữ liệu nhạy cảm (PII, field được đánh dấu) và thay bằng placeholder trước khi gửi prompt tới LLM, rồi khôi phục khi trả kết quả.
- Trong Setup → Einstein Trust Layer có phần cấu hình masking: chọn loại dữ liệu/field cần che theo chính sách của công ty.

**Vì sao loại các phương án khác:**
- “Bật data masking khi refresh sandbox”: đó là Salesforce Data Mask — che dữ liệu khi sao chép sang sandbox, không liên quan tới prompt gửi LLM.
- “Thêm quy tắc masking trong LLM setup”: không có nơi cấu hình masking ở phía model; masking nằm ở Trust Layer.

**Ghi nhớ khi thi:** masking cho AI → **Trust Layer**. Lưu ý: tài liệu hiện tại cho biết masking đang tắt cho agent, chỉ áp dụng cho các tính năng generative nhúng sẵn (Service Replies, Work Summaries…).

📚 **Tài liệu Salesforce:** [Help: Einstein Trust Layer](https://help.salesforce.com/s/articleView?language=en_US&id=ai.generative_ai_trust_layer.htm&type=5) · [Trailhead: Explore LLM Data Masking](https://trailhead.salesforce.com/content/learn/modules/llm-data-masking-in-the-einstein-trust-layer/explore-llm-data-masking)

Nguồn: [VCEHome](https://www.vcehome.com/exam/agentforce-specialist.html) Q40

---

### **Question 232**
**Câu hỏi:**
Universal Containers wants to test agents while preserving real data and isolating from production.
Which environment should the company use with Testing Center?

**Các phương án:**
* **A.** Use personal developer orgs unrepresentative of production data.
* **B.** Use production org directly with test assertions.
* **C.** Use sandbox environments replicated from production for safe testing.

**Đáp án đúng:** **C. Use sandbox environments replicated from production for safe testing.**

**Giải thích:**
The AgentForce Testing Center Implementation Guide specifies that organizations should perform all structured and regression testing in a sandbox environment replicated from production. Testing Center supports running tests safely in sandbox environments that mirror production data, ensuring realistic test conditions without impacting live systems. Option A (developer orgs) provides limited and unrepresentative data. Option B (production org) is not recommended due to data integrity and security risks.

**Giải thích (Tiếng Việt):**
**Câu hỏi đang hỏi gì:** Muốn test agent với **dữ liệu giống thật** nhưng **tách biệt khỏi production**. Dùng môi trường nào với Testing Center.

**Vì sao chọn “sandbox sao chép từ production”:**
- Test agent có thể chạy action thật (tạo case, cập nhật bản ghi) và tiêu tốn credit. Chạy trong sandbox giúp không làm hỏng dữ liệu production.
- Sandbox (nhất là Full/Partial Copy) có cấu hình và dữ liệu gần giống production nên kết quả test sát thực tế.

**Vì sao loại các phương án khác:**
- “Developer org cá nhân không đại diện cho dữ liệu production”: chính đề đã nói dữ liệu không đại diện → kết quả test kém tin cậy.
- “Test trực tiếp trên production”: rủi ro thay đổi dữ liệu thật, trái best practice.

**Ghi nhớ khi thi:** Testing Center → **chạy trong sandbox**.

📚 **Tài liệu Salesforce:** [Trailhead: Five-Step Testing Strategy for Agents](https://trailhead.salesforce.com/content/learn/modules/agentforce-testing-tools-and-strategies/refine-your-agents-using-a-five-step-testing-strategy) · [Trailhead: Set Up Testing Criteria (Agentforce Testing)](https://trailhead.salesforce.com/content/learn/modules/agentforce-agent-testing/set-up-testing-criteria)

Nguồn: [CertSteps](https://www.certsteps.com/exams/Salesforce/agentforce-specialist/test/) Q6

---

### **Question 233**
**Câu hỏi:**
An Agentforce Specialist builds a new Service Agent that uses a custom action built on a flow. The agent has been tested in a sandbox and is now ready to deploy.
What is a key consideration regarding the activation status of the agent in the production environment?

**Các phương án:**
* **A.** The agent will be activated automatically only if the flow is also active.
* **B.** The agent must be manually activated in production, regardless of its status in the sandbox.
* **C.** The agent will automatically be activated upon successful deployment.

**Đáp án đúng:** **B. The agent must be manually activated in production, regardless of its status in the sandbox.**

**Giải thích:**
When an agent is deployed from a sandbox to a production environment, activation does not carry over automatically. Each environment maintains its own activation state. Agents must be manually activated in production after deployment to ensure controlled rollout and compliance validation. Option A is incorrect — activation is not dependent solely on the flow's active status. Option C is explicitly prevented by design to maintain environment safety.

**Giải thích (Tiếng Việt):**
**Câu hỏi đang hỏi gì:** Service Agent dùng custom action dựa trên flow, đã test xong ở sandbox. Khi deploy lên production, trạng thái kích hoạt của agent sẽ thế nào.

**Vì sao chọn “phải kích hoạt agent thủ công ở production, bất kể trạng thái ở sandbox”:**
- Trạng thái active của agent không được mang theo khi deploy metadata. Agent đến production ở trạng thái chưa kích hoạt.
- Admin phải kiểm tra cấu hình ở production (agent user, quyền, kênh) rồi mới **Activate** — giúp triển khai có kiểm soát.

**Vì sao loại các phương án khác:**
- “Tự kích hoạt nếu flow cũng active”: không có cơ chế nào như vậy; trạng thái flow và agent độc lập.
- “Tự kích hoạt khi deploy thành công”: sai — deploy không kích hoạt agent.

**Ghi nhớ khi thi:** sau deploy: **activate agent** thủ công (và kiểm tra flow đã active).

📚 **Tài liệu Salesforce:** [Help: Agentforce Deployment with Change Set](https://help.salesforce.com/s/articleView?id=005232697&language=en_US&type=1) · [Developer Guide: Move an Agent to a New Org](https://developer.salesforce.com/docs/ai/agentforce/guide/agent-dx-deploy-metadata.html)

Nguồn: [CertSteps](https://www.certsteps.com/exams/Salesforce/agentforce-specialist/test/) Q25

---

### **Question 234**
**Câu hỏi:**
Coral Cloud Resorts wants visibility into credit usage associated with testing.
Which feature supports this?

**Các phương án:**
* **A.** Agentforce Analytics
* **B.** Digital Wallet
* **C.** Testing Center

**Đáp án đúng:** **B. Digital Wallet**

**Giải thích:**
Digital Wallet is the place to monitor consumption: it shows Flex Credit and other consumption usage broken down by agent, action and environment (sandbox vs. production), so it can show how many credits testing activity consumed. Testing Center is where tests are run; it is not the tool for tracking credit consumption. Agentforce Analytics reports on agent performance, not credit usage.

**Giải thích (Tiếng Việt):**
**Câu hỏi đang hỏi gì:** Muốn biết **credit đã tiêu tốn** cho hoạt động testing. Tính năng nào hỗ trợ.

**Vì sao chọn Digital Wallet:**
- Digital Wallet là nơi theo dõi mức tiêu thụ các sản phẩm tính theo usage (Flex Credits, Einstein Requests…). Nó cho xem consumption chi tiết theo agent, action và **theo môi trường sandbox/production**.
- Chạy test trong Testing Center cũng tiêu tốn request/credit, nên muốn biết testing tốn bao nhiêu thì xem ở Digital Wallet.

**Vì sao loại các phương án khác:**
- Agentforce Analytics: đo hiệu quả hoạt động của agent (deflection, escalation…), không phải nơi theo dõi credit.
- Testing Center: nơi chạy và xem kết quả test, không phải công cụ quản lý tiêu thụ credit.

**Ghi nhớ khi thi:** credit, consumption, usage → **Digital Wallet**.

📚 **Tài liệu Salesforce:** [Agentforce Digital Wallet](https://www.salesforce.com/agentforce/digital-wallet/)

✅ **Đã sửa đáp án** (tin cậy: Trung bình): Bản Link7 ghi đáp án C (Testing Center) – Testing Center không phải nơi theo dõi credit.

Nguồn: [CertSteps](https://www.certsteps.com/exams/Salesforce/agentforce-specialist/test/) Q26 (ghi sai đáp án)

---

### **Question 235**
**Câu hỏi:**
What does it mean when a prompt template version is described as immutable?

**Các phương án:**
* **A.** After a prompt template version is activated, no further changes can be saved to that version.
* **B.** Only the latest version of a template can be activated.
* **C.** Every modification on a template will be saved as a new version automatically.

**Đáp án đúng:** **A. After a prompt template version is activated, no further changes can be saved to that version.**

**Giải thích:**
According to the AgentForce Prompt Template Versioning Guide, when a prompt template version is marked as immutable, it means that no edits or modifications can be made to that version after it has been activated. This ensures that the logic, wording, and grounding parameters tied to that version remain locked and consistent for auditing, reproducibility, and compliance purposes. If further changes are required, the system automatically creates a new draft version. Option B is incorrect because multiple versions can exist and older versions can remain active. Option C is partially true but incomplete — immutability refers to the frozen nature of an active version, not just version creation.

**Giải thích (Tiếng Việt):**
**Câu hỏi đang hỏi gì:** Một version của prompt template được gọi là **immutable** nghĩa là gì.

**Vì sao chọn “sau khi version được kích hoạt, không thể lưu thêm thay đổi vào version đó”:**
- Khi một version đã active (đang được dùng ở flow, field, agent), nội dung của nó bị **khoá**. Điều này đảm bảo người dùng luôn nhận kết quả từ đúng bản đã được duyệt, phục vụ kiểm soát và audit.
- Muốn sửa, bạn tạo version mới (Save as New Version), chỉnh, test rồi kích hoạt version mới.

**Vì sao loại các phương án khác:**
- “Chỉ kích hoạt được version mới nhất”: sai — bạn có thể kích hoạt bất kỳ version nào (ví dụ quay lại version cũ).
- “Mọi chỉnh sửa tự động lưu thành version mới”: không phải nghĩa của immutable; khi sửa bản nháp chưa kích hoạt thì vẫn lưu đè được.

**Ghi nhớ khi thi:** active version = **khoá**; muốn đổi → **new version**.

📚 **Tài liệu Salesforce:** [Trailhead: Review, Revise, and Save Prompt Templates](https://trailhead.salesforce.com/content/learn/modules/prompt-builder-basics/review-revise-and-repeat-testing-prompt-templates) · [Metadata API: GenAiPromptTemplate](https://developer.salesforce.com/docs/atlas.en-us.264.0.api_meta.meta/api_meta/meta_genaiprompttemplate.htm)

Nguồn: [CertSteps](https://www.certsteps.com/exams/Salesforce/agentforce-specialist/test/) Q57

---

### **Question 236**
**Câu hỏi:**
An administrator at Universal Containers has successfully deployed a new agent from a sandbox to production using a change set. The agent uses a prompt template that invokes a Salesforce flow to perform a complex calculation. In production, when users interact with the agent, it fails with an error message every time the flow is supposed to run. The flow was included in the change set and is present in production.
What is the most likely cause of this issue?

**Các phương án:**
* **A.** The flow was not manually activated in the production org after the deployment.
* **B.** The user in production does not have permission to run the flow.
* **C.** The change set did not include the dependent Apex classes for the flow.

**Đáp án đúng:** **A. The flow was not manually activated in the production org after the deployment.**

**Giải thích:**
Per the AgentForce Deployment and Flow Integration Guide, when deploying flows via change sets, the flows arrive in the production org in "inactive" status by default. The administrator must manually activate the flow post-deployment before it can be executed by agents or users. This explains why the agent encounters an error — the system recognizes the flow but cannot invoke it because it remains inactive. Option B is incorrect since permission errors would display an "insufficient privileges" message, not a runtime failure. Option C is unlikely because dependent Apex classes would be automatically handled if properly included in the deployment.

**Giải thích (Tiếng Việt):**
**Câu hỏi đang hỏi gì:** Agent đã deploy bằng change set; prompt template của nó gọi một flow. Ở production, mỗi lần chạy tới flow thì lỗi, dù flow có trong change set và đã có mặt ở production. Nguyên nhân có khả năng nhất.

**Vì sao chọn “flow chưa được kích hoạt thủ công ở production”:**
- Flow deploy bằng change set mặc định đến production ở trạng thái **inactive** (trừ khi org bật tuỳ chọn deploy flow ở trạng thái active).
- Flow inactive thì không gọi được, nên lần nào chạy tới bước đó cũng lỗi — khớp triệu chứng “every time”.

**Vì sao loại các phương án khác:**
- “User không có quyền chạy flow”: nếu là lỗi quyền thì thường chỉ xảy ra với một số user, và thông báo sẽ là thiếu quyền; đề mô tả lỗi xảy ra mọi lần với mọi người.
- “Change set thiếu Apex phụ thuộc”: nếu thiếu thành phần phụ thuộc thì change set đã không deploy thành công ngay từ đầu.

**Ghi nhớ khi thi:** sau change set: **kích hoạt flow** và **kích hoạt agent**.

📚 **Tài liệu Salesforce:** [Help: Agentforce Deployment with Change Set](https://help.salesforce.com/s/articleView?id=005232697&language=en_US&type=1)

Nguồn: [CertSteps](https://www.certsteps.com/exams/Salesforce/agentforce-specialist/test/) Q60

---

### **Question 237**
**Câu hỏi:**
Cloud Kicks (CK) recently finished the development of a new prompt template that uses its own large language model (LLM). CK is deploying a prompt template from a sandbox to a production org, and is receiving an error related to the LLM used in the prompt template.
What is the cause of the error?

**Các phương án:**
* **A.** The prompt does not specify that it is a custom LLM.
* **B.** BYOLLM is not yet supported for prompt templates in production.
* **C.** The name of the LLM does not match in sandbox and production.

**Đáp án đúng:** **C. The name of the LLM does not match in sandbox and production.**

**Giải thích:**
As documented in the AgentForce Prompt Template and BYOLLM (Bring-Your-Own-LLM) Deployment Guide, each prompt template references a specific LLM configuration by name and ID. When migrating components between environments (e.g., from sandbox to production), the referenced LLM must also exist in the target org with the exact same name and identifier. If the LLM configuration is missing or named differently in production, the deployment fails, as the prompt template cannot resolve its model dependency. Option A is incorrect because specifying a custom LLM type does not resolve the missing configuration issue. Option B is incorrect because BYOLLM is supported in production when correctly registered.

**Giải thích (Tiếng Việt):**
**Câu hỏi đang hỏi gì:** Prompt template dùng LLM riêng của Cloud Kicks (BYOLLM). Khi deploy từ sandbox lên production thì báo lỗi liên quan tới LLM. Nguyên nhân là gì.

**Vì sao chọn “tên LLM ở sandbox và production không khớp”:**
- Prompt template lưu tham chiếu tới model theo **tên (API name) của model đã cấu hình** trong AI Models / Einstein Studio.
- Model BYOLLM được cấu hình riêng ở từng org. Nếu ở production chưa tạo model đó, hoặc đặt tên khác, template không tìm được model nên deploy lỗi. Cách xử lý: tạo model ở production với đúng tên rồi deploy lại.

**Vì sao loại các phương án khác:**
- “Prompt không khai báo là LLM tuỳ chỉnh”: template không cần cờ nào như vậy; nó chỉ tham chiếu model đã chọn.
- “BYOLLM chưa hỗ trợ ở production”: sai — BYOLLM dùng được ở production.

**Ghi nhớ khi thi:** tham chiếu giữa các thành phần đi theo **tên**; deploy lỗi kiểu “không tìm thấy” → kiểm tra thành phần phụ thuộc có tồn tại với đúng tên ở org đích.

📚 **Tài liệu Salesforce:** [Developer Blog: Bring Your Own LLM in Einstein Studio](https://developer.salesforce.com/blogs/2024/03/bring-your-own-large-language-model-in-einstein-1-studio) · [Developer Guide: AI Models (Einstein Studio)](https://developer.salesforce.com/docs/einstein/genai/guide/get-started-einstein-studio.html)

Nguồn: [CertSteps](https://www.certsteps.com/exams/Salesforce/agentforce-specialist/test/) Q62

---

### **Question 238**
**Câu hỏi:**
Universal Containers (UC) is preparing to use the Agentforce Testing Center to ensure the reliability of a new agent. UC has a CSV file with test cases and is reviewing the documentation to understand best practices and limitations.
Which best practice should the company follow to avoid modifying CRM data while running tests in the Testing Center?

**Các phương án:**
* **A.** Run tests in the production environment to ensure real-time data accuracy.
* **B.** Limit the number of test cases to 50 per test to minimize data changes.
* **C.** Use the Testing Center only in the sandbox environment.

**Đáp án đúng:** **C. Use the Testing Center only in the sandbox environment.**

**Giải thích:**
According to the AgentForce Testing and Validation Guidelines, all automated or large-scale test runs in Testing Center should be executed in a sandbox environment to prevent any unintended modifications to live CRM data. Running tests in production can trigger record updates, create cases, or call actions that alter live data, violating best practice standards for safe validation. Testing in a sandbox ensures the environment mirrors production logic while maintaining data isolation. Option A contradicts this best practice, as production testing risks data integrity. Option B does not prevent data changes — limiting test volume does not safeguard against unintended record modifications.

**Giải thích (Tiếng Việt):**
**Câu hỏi đang hỏi gì:** UC có file CSV test case và muốn chạy Testing Center **mà không làm thay đổi dữ liệu CRM**. Best practice là gì.

**Vì sao chọn “chỉ dùng Testing Center trong sandbox”:**
- Khi chạy test, agent thực thi action thật: có thể tạo case, cập nhật bản ghi, gửi email… Nếu chạy ở production thì những thay đổi này rơi vào dữ liệu thật.
- Tài liệu Trailhead khuyến nghị rõ: chỉ chạy test trong sandbox; test cũng tiêu tốn request và credit.

**Vì sao loại các phương án khác:**
- “Chạy ở production để dữ liệu chính xác”: ngược hẳn với mục tiêu không thay đổi dữ liệu CRM.
- “Giới hạn 50 test case mỗi lần để giảm thay đổi dữ liệu”: ít test hơn vẫn có thể sửa dữ liệu thật; giới hạn số lượng không phải cách bảo vệ dữ liệu (và giới hạn thực tế cũng không phải 50).

**Ghi nhớ khi thi:** test agent → **sandbox**.

📚 **Tài liệu Salesforce:** [Trailhead: Set Up Testing Criteria (Agentforce Testing)](https://trailhead.salesforce.com/content/learn/modules/agentforce-agent-testing/set-up-testing-criteria) · [Trailhead: Five-Step Testing Strategy for Agents](https://trailhead.salesforce.com/content/learn/modules/agentforce-testing-tools-and-strategies/refine-your-agents-using-a-five-step-testing-strategy)

Nguồn: [CertSteps](https://www.certsteps.com/exams/Salesforce/agentforce-specialist/test/) Q68

---

## Governance and Observability 10%

### **Question 239**
**Câu hỏi:**
Universal Container's internal auditing team asks An Agentforce to verify that address information is properly masked in the prompt being generated.
How should the Agentforce Specialist verify the privacy of the masked data in the Einstein Trust Layer?

**Các phương án:**
* **A.** Enable data encryption on the address field
* **B.** Review the platform event logs
* **C.** Inspect the AI audit trail

**Đáp án đúng:** **C. Inspect the AI audit trail**

**Giải thích:**
The scenario is all about verifying data masking in the Einstein Trust Layer. Let’s break it down:
The Einstein Trust Layer is designed to:
Detect sensitive fields (like addresses, names, PII).
Mask or tokenize those fields before sending data to a large language model (LLM).
Maintain logs of what was masked for auditing and compliance purposes.
✅ To verify that masking is working:
The Einstein Trust Layer generates an AI audit trail, which logs:
The original prompt.
The masked version of the prompt.
Responses from the LLM.
Which fields were masked and how.
Inspecting the AI audit trail is the correct way to confirm whether address data is indeed masked as intended. The logs provide visibility and evidence for security and compliance teams.
Hence, Option C is correct.
Option A (Enable data encryption on the address field) is incorrect:
Encryption protects data at rest or in transit but does not affect masking in prompts sent to an LLM.
Encryption doesn’t replace the Trust Layer’s masking capability.
Option B (Review the platform event logs) is incorrect:
Platform events capture system and business events (e.g. record updates, flows firing).
They do not contain Trust Layer masking logs or prompt content.
Therefore, the correct way to verify privacy for masked data in Einstein Trust Layer is:
C. Inspect the AI audit trail
🔗 Reference
Salesforce Help — Einstein Trust Layer Overview
Salesforce Blog — How the Einstein Trust Layer Protects Data Privacy
Salesforce Help — View Generative AI Audit Data

**Giải thích (Tiếng Việt):**
**Câu hỏi đang hỏi gì:** Team kiểm toán muốn xác nhận thông tin địa chỉ đã được **che (mask)** trong prompt gửi tới LLM. Kiểm tra bằng cách nào.

**Vì sao chọn “xem AI audit trail”:**
- Khi bật thu thập audit data, Trust Layer lưu cho mỗi lần gọi LLM: **prompt gốc, prompt đã mask**, điểm toxicity, phản hồi gốc của LLM và phản hồi sau khi bỏ mask. Dữ liệu này nằm trong Data 360.
- So sánh prompt gốc với prompt đã mask là cách trực tiếp để chứng minh địa chỉ đã bị thay bằng placeholder.

**Vì sao loại các phương án khác:**
- “Bật mã hoá trên field địa chỉ”: mã hoá (Shield Platform Encryption) bảo vệ dữ liệu lưu trữ, không cho biết dữ liệu có bị che khi đưa vào prompt hay không.
- “Xem platform event log”: platform event là sự kiện nghiệp vụ/hệ thống, không chứa nội dung prompt hay thông tin masking.

**Ghi nhớ khi thi:** kiểm chứng những gì đã gửi tới LLM (prompt, masking, toxicity) → **audit trail của Trust Layer** (lưu trong Data 360).

📚 **Tài liệu Salesforce:** [Help: Einstein Trust Layer](https://help.salesforce.com/s/articleView?language=en_US&id=ai.generative_ai_trust_layer.htm&type=5) · [Trailhead: Follow the Prompt Journey (Trust Layer)](https://trailhead.salesforce.com/content/learn/modules/the-einstein-trust-layer/follow-the-prompt-journey)

Nguồn: [DumpsPedia](https://www.dumpspedia.com/agentforce-specialist-salesforce-certified-agentforce-specialist-ai-201-dumps.html) Q42, [SalesforceExams](https://www.salesforceexams.com/Agentforce-Specialist-Practice-Questions/) Q81, [VCEHome](https://www.vcehome.com/exam/agentforce-specialist.html) Q11

---

### **Question 240**
**Câu hỏi:**
A customer wants to analyze complete agent interactions, from the initial user request through to the final resolution, to better understand agent behavior and response quality.
Which Agentforce feature should an Agentforce Specialist recommend?

**Các phương án:**
* **A.** Agent Inspection
* **B.** Agent Insights
* **C.** Agent Optimization

**Đáp án đúng:** **A. Agent Inspection**

**Giải thích:**
Agent Inspection is the best fit because the requirement is to examine complete end-to-end agent interactions, not merely view aggregate performance trends or optimize unresolved sessions. The question specifically mentions tracing the interaction from the first user request through final resolution, which requires inspection-level visibility into what the agent interpreted, which subagent or action path it followed, and what response quality was produced. Agent Insights would imply summarized analytics, while Agent Optimization is more focused on identifying improvement opportunities after sessions are analyzed. Salesforce’s Agentforce Session Tracing guidance explains that detailed interaction data is captured to provide a full view of agent behavior, which is exactly what this scenario requires.

**Giải thích (Tiếng Việt):**
**Câu hỏi đang hỏi gì:** Khách muốn phân tích **trọn vẹn tương tác** của agent, từ yêu cầu đầu tiên đến khi giải quyết xong, để hiểu hành vi và chất lượng phản hồi.

**Vì sao chọn Agent Inspection (theo bộ đề):**
- Yêu cầu là xem chi tiết toàn bộ một tương tác: agent hiểu gì, đi qua subagent/action nào, trả lời ra sao — tức là “soi” hội thoại ở mức chi tiết chứ không xem số liệu tổng hợp.
- Bộ đề gọi khả năng này là Agent Inspection.

**Vì sao loại các phương án khác (theo bộ đề):**
- Agent Insights: thiên về số liệu và xu hướng tổng hợp.
- Agent Optimization: tập trung tìm cơ hội cải thiện bằng cách phân tích, gom cụm các session.

**Lưu ý quan trọng:** trong tài liệu Agentforce Observability chính thức hiện có Agent Analytics, Agent Optimization (có “end-to-end visibility of every interaction”), Health Monitoring và Session Tracing; chưa tìm thấy tính năng tên Agent Inspection. Nếu đề thi có phương án Session Tracing thì đó là lựa chọn an toàn cho nhu cầu xem chi tiết từ đầu đến cuối.

📚 **Tài liệu Salesforce:** [Agentforce Observability](https://www.salesforce.com/agentforce/observability/) · [Salesforce Blog: Agentforce Observability](https://www.salesforce.com/blog/agentforce-observability/)

❓ **Lưu ý:** "Agent Inspection" không xuất hiện trong tài liệu Agentforce Observability tìm được (chỉ có Agent Analytics, Agent Optimization, Health Monitoring, Session Tracing). Giữ đáp án theo bộ đề vì chưa đủ căn cứ để đổi.

Nguồn: [DumpsPedia](https://www.dumpspedia.com/agentforce-specialist-salesforce-certified-agentforce-specialist-ai-201-dumps.html) Q51

---

### **Question 241**
**Câu hỏi:**
A Salesforce Administrator wants to generate personalized, targeted emails that incorporate customer interaction data. The admin wants to leverage large language models (LLMs) to write the emails, and wants to reuse templates for different products and customers.
Which solution approach should the admin leverage?

**Các phương án:**
* **A.** Use sales Email standard templates
* **B.** Create a Field Generation prompt template type.
* **C.** Create a Sales Email prompt template type.

**Đáp án đúng:** **C. Create a Sales Email prompt template type.**

**Giải thích:**
To generate personalized emails using LLMs while reusing templates:Sales Email Prompt Template Type (Option C): Designed specifically for generating dynamic email content by combining LLMs with structured templates. It allows admins to define placeholders (e.g., customer name, product details) and reuse templates across scenarios.Option A: Standard email templates lack LLM integration and dynamic personalization.Option B:  " t field Generation "  is not a valid Salesforce prompt template type.

**Giải thích (Tiếng Việt):**
**Câu hỏi đang hỏi gì:** Admin muốn dùng LLM viết **email cá nhân hoá** dựa trên dữ liệu tương tác của khách, và **tái sử dụng template** cho nhiều sản phẩm, nhiều khách.

**Vì sao chọn “tạo prompt template loại Sales Email”:**
- Sales Email là loại prompt template chuyên để soạn email bán hàng: có sẵn ngữ cảnh người gửi/người nhận (Recipient, Sender, Recipient Account…), chèn merge field từ dữ liệu CRM, dùng LLM để viết nội dung.
- Một template dùng lại được cho nhiều khách — mỗi lần chạy, dữ liệu của khách tương ứng được đưa vào.

**Vì sao loại các phương án khác:**
- “Dùng email template chuẩn”: email template Lightning/Classic không dùng LLM; chỉ điền merge field cố định, không viết nội dung cá nhân hoá.
- “Tạo Field Generation template”: dùng để điền nội dung vào một *field* trên bản ghi, không phải soạn email.

**Ghi nhớ khi thi:** loại template theo đầu ra: email → **Sales Email**; điền field → **Field Generation**; tóm tắt bản ghi cho agent/Copilot → **Record Summary**; mọi việc khác → **Flex**.

📚 **Tài liệu Salesforce:** [Help: Prompt Builder](https://help.salesforce.com/s/articleView?language=en_US&id=sf.prompt_builder_about.htm&type=5) · [Trailhead: Create and Ground Prompt Templates](https://trailhead.salesforce.com/content/learn/modules/prompt-builder-basics/create-and-ground-prompt-templates)

Nguồn: [DumpsPedia](https://www.dumpspedia.com/agentforce-specialist-salesforce-certified-agentforce-specialist-ai-201-dumps.html) Q63

---

### **Question 242**
**Câu hỏi:**
Universal Containers recently launched a pilot program to integrate conversational AI into its CRM business operations with Agentforce Agents. How should the Agentforce Specialist monitor Agents’ usability and the assignment of actions?

**Các phương án:**
* **A.** Run a report on the Platform Debug Logs.
* **B.** Query the Agent log data using the Metadata API.
* **C.** Run Agent Analytics.

**Đáp án đúng:** **C. Run Agent Analytics.**

**Giải thích:**
Monitoring the usability and action assignments of Agentforce Agents requires insights into how agents perform, how users interact with them, and how actions are executed within conversations. Salesforce provides Agent Analytics (Option C) as a built-in capability specifically designed for this purpose. Agent Analytics offers dashboards and reports that track metrics such as agent response times, user satisfaction, action invocation frequency, and success rates. This tool allows the Agentforce Specialist to assess usability (e.g., are agents meeting user needs?) and monitor action assignments (e.g., which actions are triggered and how often), providing actionable data to optimize the pilot program.

Option A: Platform Debug Logs are low-level logs for troubleshooting Apex, Flows, or system processes. They don’t provide high-level insights into agent usability or action assignments, making this unsuitable.

Option B: The Metadata API is used for retrieving or deploying metadata (e.g., object definitions), not runtime log data about agent performance. While Agent log data might exist, querying it via Metadata API is not a standard or documented approach for this use case.

Option C: Agent Analytics is the dedicated solution, offering a user-friendly way to monitor conversational AI performance without requiring custom development.

Option C is the correct choice for effectively monitoring Agentforce Agents in a pilot program.

Salesforce Agentforce Documentation: " Agent Analytics Overview " (Salesforce Help: https://help.salesforce.com/s/articleView?id=sf.agentforce_analytics.htm & type=5)

Trailhead: " Agentforce for Admins " (https://trailhead.salesforce.com/content/learn/modules/agentforce-for-admins)

**Giải thích (Tiếng Việt):**
**Câu hỏi đang hỏi gì:** Đang chạy pilot agent; muốn theo dõi **mức độ dùng của agent và việc gọi action**. Nên dùng gì.

**Vì sao chọn “chạy Agent Analytics”:**
- Agent Analytics cung cấp dashboard/report dựng sẵn về việc sử dụng agent: số session, topic nào được dùng, action nào được gọi bao nhiêu lần, tỷ lệ thành công, escalation…
- Đây là công cụ có sẵn, không cần tự xây — phù hợp để đánh giá một chương trình pilot.

**Vì sao loại các phương án khác:**
- “Làm report trên debug log”: debug log là log kỹ thuật ngắn hạn để gỡ lỗi Apex/flow, không phải dữ liệu phân tích sử dụng và không làm report được.
- “Truy vấn log của agent bằng Metadata API”: Metadata API dùng để lấy/deploy *cấu hình*, không chứa dữ liệu hoạt động khi chạy.

**Ghi nhớ khi thi:** mức sử dụng, adoption, action usage → **Agent Analytics**.

📚 **Tài liệu Salesforce:** [Trailhead: Monitor Agent Metrics and Scores](https://trailhead.salesforce.com/content/learn/modules/agent-analytics-and-monitoring/monitor-agent-metrics-and-scores) · [Agentforce Observability](https://www.salesforce.com/agentforce/observability/)

Nguồn: [DumpsPedia](https://www.dumpspedia.com/agentforce-specialist-salesforce-certified-agentforce-specialist-ai-201-dumps.html) Q66, [SalesforceExams](https://www.salesforceexams.com/Agentforce-Specialist-Practice-Questions/) Q74

---

### **Question 243**
**Câu hỏi:**
Universal Containers (UC) needs to capture and store detailed interaction data for all agents.
Which feature should help UC get a full view of the agent's behavior from start to finish, including reasoning engine executions,
actions, prompt and gateway inputs/outputs, error messages, and final responses?

**Các phương án:**
* **A.** Agentforce Analytics
* **B.** Utterance Analysis
* **C.** Agentforce Session Tracing

**Đáp án đúng:** **C. Agentforce Session Tracing**

**Giải thích:**
The AgentForce Observability and Diagnostics Guide details that AgentForce Session Tracing provides the most comprehensive visibility into agent operations. The documentation explains: “Session Tracing captures the entire execution flow for each agent session — including reasoning engine decisions, executed actions, prompts, gateway inputs and outputs, error logs, and final agent responses — to provide an end-to-end view of agent behavior.”

Agentforce Analytics (Option A) focuses on aggregated performance metrics like usage, engagement, and accuracy trends rather than deep operational data.

Utterance Analysis (Option B) evaluates specific interactions or conversation snippets but does not include reasoning engine or system-level traces.

Hence, Option C — AgentForce Session Tracing — is correct as it provides detailed, end-to-end diagnostic insight across all agent executions.

**Giải thích (Tiếng Việt):**
**Câu hỏi đang hỏi gì:** Cần lưu và xem **toàn bộ chi tiết** hành vi agent từ đầu đến cuối: các bước của reasoning engine, action, input/output của prompt và gateway, thông báo lỗi, câu trả lời cuối.

**Vì sao chọn Agentforce Session Tracing:**
- Session Tracing (Session Tracing Data Model lưu trong Data 360) ghi lại **mọi bước** trong mỗi session: user input, quyết định của reasoning engine, lời gọi LLM, action đã chạy, guardrail check, lỗi và phản hồi cuối. Danh sách trong đề trùng khớp với những gì Session Tracing ghi.

**Vì sao loại các phương án khác:**
- Agentforce Analytics: số liệu **tổng hợp** (deflection, escalation, số session…), không có chi tiết từng bước.
- Utterance Analysis: phân tích câu nói của người dùng để tìm chủ đề/xu hướng, không có trace của reasoning engine hay lỗi hệ thống.

**Ghi nhớ khi thi:** “reasoning steps, prompts, gateway input/output, errors” → **Session Tracing**.

📚 **Tài liệu Salesforce:** [Agentforce Observability](https://www.salesforce.com/agentforce/observability/) · [Salesforce Blog: Agentforce Observability](https://www.salesforce.com/blog/agentforce-observability/)

Nguồn: [DumpsPedia](https://www.dumpspedia.com/agentforce-specialist-salesforce-certified-agentforce-specialist-ai-201-dumps.html) Q78, [CertSteps](https://www.certsteps.com/exams/Salesforce/agentforce-specialist/test/) Q14

---

### **Question 244**
**Câu hỏi:**
An Agentforce Specialist is trying to troubleshoot a reported issue from an end user, and they do not see the session in the Processed Sessions tab of Agentforce Observability.
What should the specialist take into consideration?

**Các phương án:**
* **A.** The agent has not yet been registered in the Observability app, so no sessions are processed.
* **B.** The session is queued to be processed and can be viewed on the Unprocessed Sessions tab.
* **C.** Sessions are batched on a 24-hour rolling process, and the logs must be checked again the next day.

**Đáp án đúng:** **B. The session is queued to be processed and can be viewed on the Unprocessed Sessions tab.**

**Giải thích:**
The correct answer is B. If a session is not visible under Processed Sessions, the specialist should first consider that it may not have completed processing yet. Agentforce Observability and Session Tracing are designed to collect, store, and expose detailed session data for troubleshooting, but session data can move through processing states before it  appears in the processed view. Option A is too broad because the absence of one session does not automatically prove the agent is unregistered. Option C is also too rigid because the correct operational check is the unprocessed queue, not simply waiting for a daily batch cycle. For troubleshooting, the specialist should inspect the Unprocessed Sessions tab before assuming missing observability setup or lost trace data.

**Giải thích (Tiếng Việt):**
**Câu hỏi đang hỏi gì:** Người dùng báo lỗi, nhưng khi tìm thì không thấy session đó trong tab **Processed Sessions** của Agentforce Observability. Cần cân nhắc điều gì.

**Vì sao chọn “session đang chờ xử lý và có thể xem ở tab Unprocessed Sessions”:**
- Dữ liệu session không xuất hiện ngay ở phần đã xử lý; nó phải qua bước xử lý (phân tích, chấm điểm). Session mới hoặc đang chờ sẽ nằm ở **Unprocessed Sessions**.
- Vì vậy bước đầu tiên là xem tab Unprocessed Sessions, trước khi kết luận thiếu cấu hình hay mất dữ liệu.

**Vì sao loại các phương án khác:**
- “Agent chưa được đăng ký trong Observability nên không session nào được xử lý”: quá vội — chỉ một session không thấy thì chưa chứng minh agent chưa được cấu hình.
- “Session được xử lý theo batch 24 giờ, đợi hôm sau”: không đúng — có sẵn tab để xem session chưa xử lý, không cần chờ chu kỳ cố định.

**Ghi nhớ khi thi:** không thấy ở Processed → xem **Unprocessed Sessions**.

📚 **Tài liệu Salesforce:** [Agentforce Observability](https://www.salesforce.com/agentforce/observability/)

Nguồn: [DumpsPedia](https://www.dumpspedia.com/agentforce-specialist-salesforce-certified-agentforce-specialist-ai-201-dumps.html) Q92, [VCEHome](https://www.vcehome.com/exam/agentforce-specialist.html) Q4

---

### **Question 245**
**Câu hỏi:**
Universal Containers is very concerned about security compliance and wants to understand:
* Which prompt text is sent to the large language model (LLM)
* How it is masked
* The masked response

What should the Agentforce Specialist recommend?

**Các phương án:**
* **A.** Ingest the Einstein Shield Event logs into CRM Analytics.
* **B.** Review the debug logs of the running user.
* **C.** Enable audit trail in the Einstein Trust Layer.

**Đáp án đúng:** **C. Enable audit trail in the Einstein Trust Layer.**

**Giải thích:**
To address security compliance concerns and provide visibility into the prompt text sent to the LLM, how it is masked, and the masked response, the Agentforce Specialist should recommend enabling the audit trail in the Einstein Trust Layer. This feature captures and logs the prompts sent to the large language model (LLM) along with the masking of sensitive information and the AI's response. This audit trail ensures full transparency and compliance with security requirements.

- Option A (Einstein Shield Event logs) is focused on system events rather than specific AI prompt data.
- Option B (debug logs) would not provide the necessary insight into AI prompt masking or responses.

For further details, refer to Salesforce's Einstein Trust Layer documentation about auditing and security measures.

**Giải thích (Tiếng Việt):**
**Câu hỏi đang hỏi gì:** Vì lý do tuân thủ, UC muốn biết: **prompt nào được gửi tới LLM, nó được che thế nào, và phản hồi (đã che) ra sao**. Nên khuyến nghị gì.

**Vì sao chọn “bật audit trail trong Einstein Trust Layer”:**
- Audit trail của Trust Layer ghi đúng ba thứ đề hỏi: prompt gốc và prompt đã mask, phản hồi của LLM (và phản hồi sau khi bỏ mask), kèm điểm toxicity. Dữ liệu được lưu trong Data 360 để xem và làm report.
- Bật thu thập audit data là điều kiện để có những thông tin này.

**Vì sao loại các phương án khác:**
- “Đưa Shield Event Monitoring log vào CRM Analytics”: Event Monitoring ghi các sự kiện như login, API call, export…, không ghi nội dung prompt hay việc masking.
- “Xem debug log của user đang chạy”: debug log không chứa nội dung prompt đã mask gửi tới LLM.

**Ghi nhớ khi thi:** prompt + masking + response → **Trust Layer audit trail**.

📚 **Tài liệu Salesforce:** [Help: Einstein Trust Layer](https://help.salesforce.com/s/articleView?language=en_US&id=ai.generative_ai_trust_layer.htm&type=5) · [Trailhead: Follow the Prompt Journey (Trust Layer)](https://trailhead.salesforce.com/content/learn/modules/the-einstein-trust-layer/follow-the-prompt-journey)

Nguồn: [P2PExams – Riley](https://www.p2pexams.com/free-questions/free-salesforce-certified-agentforce-specialist-ai-201-practice-questions-by-riley.pdf) Q3, [VCEHome](https://www.vcehome.com/exam/agentforce-specialist.html) Q69

---

### **Question 246**
**Câu hỏi:**
An Agentforce Specialist is tasked with analyzing Agent interactions, looking into user inputs, requests, and queries to identify patterns and trends. What functionality allows the Agentforce Specialist to achieve this?

**Các phương án:**
* **A.** Agent Event Logs dashboard.
* **B.** AI Audit and Feedback Data dashboard.
* **C.** User Utterances dashboard.

**Đáp án đúng:** **C. User Utterances dashboard.**

**Giải thích:**
The task requires analyzing user inputs, requests, and queries to identify patterns and trends in Agentforce interactions. Let's assess the options based on Agentforce's analytics capabilities.

- **Option A:** Agent Event Logs dashboard — Agent Event Logs capture detailed technical events (e.g., API calls, errors, or system-level actions) related to agent operations. While useful for troubleshooting or monitoring system performance, they are not designed to analyze user inputs or conversational trends. This option does not meet the requirement and is incorrect.
- **Option B:** AI Audit and Feedback Data dashboard — There's no specific 'AI Audit and Feedback Data dashboard' in Agentforce documentation. Feedback mechanisms exist (e.g., user feedback on responses), and audit trails may track changes, but no single dashboard combines these for analyzing user queries and trends. This option appears to be a misnomer and is incorrect.
- **Option C:** User Utterances dashboard — The User Utterances dashboard in Agentforce Analytics is specifically designed to analyze user inputs, requests, and queries. It aggregates and visualizes what users are asking the agent, identifying patterns (e.g., common topics) and trends (e.g., rising query types). Specialists can use this to refine agent instructions or topics, making it the perfect tool for this task. This is the correct answer per Salesforce documentation.

**Why Option C is Correct:**
The User Utterances dashboard is tailored for conversational analysis, offering insights into user interactions that align with the specialist's goal of identifying patterns and trends. It's a documented feature of Agentforce Analytics for post-deployment optimization.

*References:*
- Salesforce Agentforce Documentation: Agent Analytics > User Utterances Dashboard -- Describes its use for analyzing user queries.
- Trailhead: Monitor and Optimize Agentforce Agents -- Highlights the dashboard's role in trend identification.
- Salesforce Help: Agentforce Dashboards -- Confirms User Utterances as a key tool for interaction analysis.

**Giải thích (Tiếng Việt):**
**Câu hỏi đang hỏi gì:** Muốn phân tích **đầu vào của người dùng** (câu hỏi, yêu cầu) để tìm mẫu và xu hướng. Chức năng nào làm được.

**Vì sao chọn dashboard User Utterances:**
- Dashboard này tổng hợp những gì người dùng nói với agent: chủ đề nào được hỏi nhiều, câu nào agent không xử lý được, xu hướng thay đổi theo thời gian.
- Kết quả giúp tinh chỉnh topic/instruction hoặc thêm action mới cho các nhu cầu xuất hiện nhiều.

**Vì sao loại các phương án khác:**
- Dashboard Agent Event Logs: tập trung vào sự kiện kỹ thuật (lỗi, lời gọi, thời gian), không phân tích nội dung câu hỏi.
- Dashboard AI Audit and Feedback Data: phục vụ kiểm toán AI (prompt, masking, toxicity, phản hồi thích/không thích), không phải công cụ tìm xu hướng trong câu hỏi của người dùng.

**Ghi nhớ khi thi:** phân tích *người dùng hỏi gì* → **utterance analysis / User Utterances dashboard**.

📚 **Tài liệu Salesforce:** [Trailhead: Monitor Agent Metrics and Scores](https://trailhead.salesforce.com/content/learn/modules/agent-analytics-and-monitoring/monitor-agent-metrics-and-scores) · [Agentforce Observability](https://www.salesforce.com/agentforce/observability/)

Nguồn: [P2PExams – Riley](https://www.p2pexams.com/free-questions/free-salesforce-certified-agentforce-specialist-ai-201-practice-questions-by-riley.pdf) Q10, [SalesforceExams](https://www.salesforceexams.com/Agentforce-Specialist-Practice-Questions/) Q62

---

### **Question 247**
**Câu hỏi:**
Universal Containers needs to provide insights on the usability of Agents to drive adoption in the organization.
What should the Agentforce Specialist recommend?

**Các phương án:**
* **A.** Agent Analytics
* **B.** Agentforce Analytics
* **C.** Agent Studio Analytics

**Đáp án đúng:** **A. Agent Analytics**

**Giải thích:**
Agent Analytics: This tool is specifically designed to provide usability insights for Salesforce agents. It tracks metrics like adoption rates, task completion times, and efficiency levels, helping organizations
identify areas where agents excel or need additional support.
Agentforce Analytics: This term does not correspond to a recognized Salesforce feature.
Agent Studio Analytics: This is unrelated to analyzing agent usability, as it primarily supports
customization or development features rather than providing analytics for adoption.
Thus, Agent Analytics is the correct recommendation as it offers actionable insights to drive agent adoption
and productivity.

**Giải thích (Tiếng Việt):**
**Câu hỏi đang hỏi gì:** Cần cung cấp insight về **mức độ sử dụng (usability)** của agent để thúc đẩy việc áp dụng trong tổ chức.

**Vì sao chọn Agent Analytics:**
- Agent Analytics là tên tính năng có thật, cung cấp dashboard về việc sử dụng agent: số người dùng, số session, topic/action được dùng, tỷ lệ thành công. Từ đó biết agent được dùng nhiều ở đâu, chỗ nào cần hướng dẫn thêm.

**Vì sao loại các phương án khác:**
- Agentforce Analytics: tên gây nhiễu theo bộ đề (không phải tên tính năng chuẩn tại thời điểm ra đề).
- Agent Studio Analytics: không phải tính năng phân tích mức độ sử dụng.

**Ghi nhớ khi thi:** đề hay dùng tên gần giống nhau để gây nhiễu; tên chuẩn là **Agent Analytics** (thuộc Agentforce Observability).

📚 **Tài liệu Salesforce:** [Trailhead: Monitor Agent Metrics and Scores](https://trailhead.salesforce.com/content/learn/modules/agent-analytics-and-monitoring/monitor-agent-metrics-and-scores)

Nguồn: [SalesforceExams](https://www.salesforceexams.com/Agentforce-Specialist-Practice-Questions/) Q35

---

### **Question 248**
**Câu hỏi:**
Which useful metrics does Agentforce Observability provide to a customer service team related to a Customer Service Agent?

**Các phương án:**
* **A.** Call deflection rates, cost per interaction, and memory consumption
* **B.** Call deflection rates, productivity, and abandoned session rates
* **C.** Call deflection rates, abandoned session rates, and user intent ratings

**Đáp án đúng:** **B. Call deflection rates, productivity, and abandoned session rates**

**Giải thích:**
A service team needs to see whether the agent handles contacts effectively and whether users leave sessions unfinished. Agentforce Observability provides call deflection rates, productivity, and abandoned session rates for that view. Together these cover avoided calls, work accomplished, and conversations that end without completion.

**Giải thích (Tiếng Việt):**
**Câu hỏi đang hỏi gì:** Agentforce Observability cung cấp những chỉ số hữu ích nào cho team dịch vụ khách hàng về Service Agent.

**Vì sao chọn “tỷ lệ deflection, năng suất và tỷ lệ session bị bỏ dở”:**
- **Deflection rate:** tỷ lệ session kết thúc mà không cần chuyển cho nhân viên — đo agent “gánh” được bao nhiêu việc.
- **Abandonment rate:** tỷ lệ session hết thời gian chờ hoặc đóng mà không có tương tác — đo khách bỏ ngang.
- **Productivity:** hiệu quả công việc agent xử lý (ví dụ tỷ lệ hoàn thành, task resolution).
- Đây đều là các chỉ số vận hành mà dashboard Agent Analytics cho Service Agent cung cấp.

**Vì sao loại các phương án khác:**
- Phương án có “cost per interaction, memory consumption”: không phải chỉ số trong dashboard; memory consumption là chỉ số hạ tầng.
- Phương án có “user intent ratings”: không phải chỉ số chuẩn của Observability.

**Ghi nhớ khi thi:** chỉ số dịch vụ của agent: **deflection, escalation, abandonment, success rate, task resolution**.

📚 **Tài liệu Salesforce:** [Trailhead: Monitor Agent Metrics and Scores](https://trailhead.salesforce.com/content/learn/modules/agent-analytics-and-monitoring/monitor-agent-metrics-and-scores) · [Agentforce Observability](https://www.salesforce.com/agentforce/observability/)

Nguồn: [VCEHome](https://www.vcehome.com/exam/agentforce-specialist.html) Q8

---

### **Question 249**
**Câu hỏi:**
What is an Agentforce Specialist able to do when the 'Enrich event logs with conversation data' setting in the Agentforce configuration is enabled?

**Các phương án:**
* **A.** View the user click path that led to each agent action.
* **B.** View session data including user input and agent responses for sessions.
* **C.** Generate detailed reports on all agent conversations over any time period.

**Đáp án đúng:** **B. View session data including user input and agent responses for sessions.**

**Giải thích:**
The AgentForce Event and Logging Configuration Guide states that enabling "Enrich event logs with conversation data" allows administrators to capture session-level details, including both user inputs and agent responses. The documentation explains: "When this setting is enabled, conversation transcripts, user messages, and agent responses are appended to the event logs for improved visibility and troubleshooting."
This provides a comprehensive record for analytics, training, and quality review. It does not, however, track user click paths (Option A) or generate aggregated historical reports across all time periods automatically (Option C). Therefore, Option B is correct, as it directly reflects the documented functionality of the conversation data enrichment feature within AgentForce configuration.

**Giải thích (Tiếng Việt):**
**Câu hỏi đang hỏi gì:** Bật setting **“Enrich event logs with conversation data”** thì Agentforce Specialist làm được gì.

**Vì sao chọn “xem dữ liệu session gồm câu người dùng nhập và phản hồi của agent”:**
- Mặc định event log chỉ có thông tin kỹ thuật. Bật setting này thì nội dung hội thoại (user input, agent response) được gắn thêm vào log của session.
- Nhờ đó khi gỡ lỗi hay phân tích, bạn thấy được người dùng đã nói gì và agent trả lời gì.

**Vì sao loại các phương án khác:**
- “Xem đường click của người dùng dẫn tới mỗi action”: không có tính năng ghi click path như vậy.
- “Tạo báo cáo chi tiết mọi hội thoại cho bất kỳ khoảng thời gian nào”: dữ liệu có thời hạn lưu giữ và setting này chỉ làm giàu log, không tự tạo report cho mọi thời kỳ.

**Ghi nhớ khi thi:** “enrich … with conversation data” → **thấy được nội dung hội thoại (input + response)**.

📚 **Tài liệu Salesforce:** [Agentforce Observability](https://www.salesforce.com/agentforce/observability/)

Nguồn: [CertSteps](https://www.certsteps.com/exams/Salesforce/agentforce-specialist/test/) Q44

---

## Multi-Agent Orchestration 5%

### **Question 250**
**Câu hỏi:**
What is a key benefit of the Agent-to-Agent (A2A) protocol?

**Các phương án:**
* **A.** Provides a standardized framework for cross-vendor agent discovery and communication
* **B.** Allows auto-onboard third-party agents without additional contracts, trust scores, or shared identity controls
* **C.** Provides a standardized runtime engine for internal agent discovery and communication

**Đáp án đúng:** **A. Provides a standardized framework for cross-vendor agent discovery and communication**

**Giải thích:**
The Agent-to-Agent (A2A) Protocol Overview describes A2A as a standardized framework for cross-vendor agent discovery and communication. The documentation specifies:

“A2A enables secure, interoperable communication between AI agents across vendors, platforms, and ecosystems, using standardized APIs and schemas for message exchange and capability discovery.”

This allows AgentForce agents to interact with external AI systems or partner agents while maintaining data governance and identity controls.

Option B is incorrect because auto-onboarding without contracts or trust verification is not supported.

Option C confuses A2A with the internal reasoning runtime used by AgentForce; A2A operates across systems, not within a single platform.

Therefore, Option A correctly defines the key benefit of the Agent-to-Agent protocol.

**Giải thích (Tiếng Việt):**
**Câu hỏi đang hỏi gì:** Lợi ích chính của giao thức A2A (Agent-to-Agent) là gì. Từ khoá cần để ý: A2A là chuẩn để *các agent nói chuyện với nhau*, kể cả agent của các hãng khác nhau.

**Vì sao chọn “khung chuẩn hoá để khám phá và giao tiếp giữa agent của nhiều nhà cung cấp”:**
- A2A là chuẩn mở (do Google khởi xướng, Salesforce tham gia) quy định cách một agent *tìm thấy* agent khác (qua Agent Card mô tả năng lực) và *trao đổi, giao việc* cho agent đó.
- Điểm mạnh là **cross-vendor**: agent Agentforce có thể làm việc với agent của đối tác chạy trên nền tảng khác, mà vẫn giữ quản trị dữ liệu và kiểm soát danh tính.

**Vì sao loại các phương án khác:**
- “Tự động onboard agent bên thứ ba không cần hợp đồng, trust score hay kiểm soát danh tính”: sai — A2A vẫn cần thiết lập tin cậy và xác thực; không có chuyện cắm vào là chạy, bỏ qua bảo mật.
- “Runtime engine chuẩn cho việc khám phá agent *nội bộ*”: sai — A2A không phải engine chạy bên trong một nền tảng; nó là giao thức *giữa* các hệ thống. Engine nội bộ của Agentforce là Atlas Reasoning Engine.

**Ghi nhớ khi thi:** A2A = agent ↔ agent (khác hãng, giao việc, thương lượng). MCP = agent ↔ tool/dữ liệu. Agent API = ứng dụng của bạn ↔ agent.

📚 **Tài liệu Salesforce:** [Agentforce Interoperability Guide (A2A, MCP, API)](https://www.salesforce.com/agentforce/resources/interoperability-guide/) · [Choose the Right Agentforce Integration Pattern: API, MCP, or A2A](https://www.salesforce.com/blog/how-to-choose-integration-pattern-for-agentforce/)

Nguồn: [DumpsPedia](https://www.dumpspedia.com/agentforce-specialist-salesforce-certified-agentforce-specialist-ai-201-dumps.html) Q22, [CertSteps](https://www.certsteps.com/exams/Salesforce/agentforce-specialist/test/) Q10

---

### **Question 251**
**Câu hỏi:**
Universal Containers (UC) uses an agent to handle customer service inquiries. UC recently partnered with an external logistics provider that operates its own distinct, autonomous AI agent. When a customer requests a complex international shipping reroute, the UC agent needs to securely communicate, negotiate routing terms, and delegate the execution of the reroute directly to the logistics provider’s AI agent.
Which open standard multi-agent protocol is specifically designed to facilitate this autonomous task delegation and negotiation between independent AI agents?

**Các phương án:**
* **A.** Agent-to-Agent (A2A) Protocol
* **B.** Model Context Protocol (MCP)
* **C.** OpenAPI Specification (OAS)

**Đáp án đúng:** **A. Agent-to-Agent (A2A) Protocol**

**Giải thích:**
The correct answer is A. Agent-to-Agent (A2A) Protocol is the correct open standard when independent AI agents need to discover each other, communicate securely, exchange structured information, and delegate work across platforms. In this scenario, UC’s agent is not merely retrieving data from an external system; it must communicate with another autonomous logistics agent and delegate execution of a shipping reroute. MCP is used to expose external tools, data, and context to agents, but it is not the primary protocol for agent-to-agent negotiation. OpenAPI describes REST APIs and is useful for traditional service integration, but it does not provide an agent collaboration protocol. Salesforce describes A2A as an open standard for secure communication, task delegation, and collaboration between agents from different platforms.

**Giải thích (Tiếng Việt):**
**Câu hỏi đang hỏi gì:** Agent của UC cần *trao đổi, thương lượng và giao việc* (đổi tuyến vận chuyển) cho **một AI agent độc lập khác** của đối tác logistics. Hỏi chuẩn mở nào được thiết kế cho việc này.

**Vì sao chọn Agent-to-Agent (A2A) Protocol:**
- Tình huống có hai agent tự trị thuộc hai tổ chức khác nhau. Agent UC không chỉ lấy dữ liệu, mà còn *uỷ thác một nhiệm vụ* cho agent kia thực hiện.
- A2A được thiết kế đúng cho việc đó: các agent khám phá nhau, giao tiếp an toàn, trao đổi thông tin có cấu trúc, giao việc và theo dõi kết quả xuyên nền tảng.

**Vì sao loại các phương án khác:**
- Model Context Protocol (MCP): dùng để *đưa tool, dữ liệu, ngữ cảnh* bên ngoài cho một agent sử dụng (agent gọi tool). Bên kia ở đây là một agent có khả năng tự suy luận, không phải một tool bị động, nên không phải MCP.
- OpenAPI Specification: chỉ là chuẩn *mô tả REST API*, giúp tích hợp dịch vụ truyền thống; không có khái niệm agent thương lượng hay giao việc cho nhau.

**Ghi nhớ khi thi:** thấy các cụm “another autonomous agent”, “delegate”, “negotiate”, “cross-platform agents” → chọn **A2A**.

📚 **Tài liệu Salesforce:** [Agentforce Interoperability Guide (A2A, MCP, API)](https://www.salesforce.com/agentforce/resources/interoperability-guide/) · [Choose the Right Agentforce Integration Pattern: API, MCP, or A2A](https://www.salesforce.com/blog/how-to-choose-integration-pattern-for-agentforce/)

Nguồn: [DumpsPedia](https://www.dumpspedia.com/agentforce-specialist-salesforce-certified-agentforce-specialist-ai-201-dumps.html) Q72

---

### **Question 252**
**Câu hỏi:**
Cloud Kicks wants to integrate its agent with its custom website. The goal is for customers to interact with the custom agent chat interface.
Which approach provides the framework for the custom web application to communicate with the agent?

**Các phương án:**
* **A.** Agent-to-Agent (A2A)
* **B.** Model Context Protocol (MCP)
* **C.** Agent API

**Đáp án đúng:** **C. Agent API**

**Giải thích:**
The AgentForce API Integration Guide defines the Agent API as the framework that enables external web or mobile applications to communicate directly with Salesforce-hosted agents. This API supports message exchange, session management, and context persistence — allowing developers to build custom chat interfaces while maintaining secure, real-time connectivity with the AgentForce reasoning engine.Option A (A2A) is for inter-agent collaboration within Salesforce, not for external web integration. Option B (MCP) — Model Context Protocol — is used for context sharing between models and tools, not for front-end integration.Therefore, the correct framework for enabling communication between a custom website chat interface and an AgentForce agent is Option C – Agent API, as it provides the structured interface for external client applications.

**Giải thích (Tiếng Việt):**
**Câu hỏi đang hỏi gì:** Cloud Kicks có website riêng với giao diện chat tự làm, muốn khách chat với agent. Hỏi *khung nào cho phép ứng dụng web tuỳ chỉnh giao tiếp với agent*.

**Vì sao chọn Agent API:**
- Agent API là REST API của Agentforce cho phép ứng dụng bên ngoài (web, mobile, hệ thống khác) **mở session với agent, gửi tin nhắn, nhận phản hồi** (kể cả streaming) và kết thúc session.
- Nhờ đó developer tự xây UI chat của mình mà vẫn dùng agent đã cấu hình trên Salesforce (topic, action, guardrail của Trust Layer).

**Vì sao loại các phương án khác:**
- Agent-to-Agent (A2A): dùng cho agent nói chuyện với *agent khác*, không phải để giao diện web của khách hàng nói chuyện với agent.
- Model Context Protocol (MCP): dùng để agent truy cập tool và dữ liệu bên ngoài, không phải kênh để front-end gửi tin nhắn tới agent.

**Ghi nhớ khi thi:** “custom website/app/UI muốn chat với agent” → **Agent API**. Nếu đề nói dùng widget sẵn trên Experience Cloud/website thì nghĩ tới **Messaging for In-App and Web (MIAW)**.

📚 **Tài liệu Salesforce:** [Developer Guide: Agent API – Get Started](https://developer.salesforce.com/docs/ai/agentforce/guide/agent-api-get-started.html) · [Choose the Right Agentforce Integration Pattern: API, MCP, or A2A](https://www.salesforce.com/blog/how-to-choose-integration-pattern-for-agentforce/)

Nguồn: [DumpsPedia](https://www.dumpspedia.com/agentforce-specialist-salesforce-certified-agentforce-specialist-ai-201-dumps.html) Q75, [CertSteps](https://www.certsteps.com/exams/Salesforce/agentforce-specialist/test/) Q67

---

### **Question 253**
**Câu hỏi:**
Universal Containers is building a digital shopping assistant that needs to dynamically generate product recommendations using information from the company's external product recommendation predictive model through APIs.
Which Agentforce capability should make it easier for the agent to consume the external product recommendation tool?

**Các phương án:**
* **A.** Model Context Protocol (MCP)
* **B.** Hugging Face
* **C.** Agent-to-Agent (A2A) protocol

**Đáp án đúng:** **A. Model Context Protocol (MCP)**

**Giải thích:**
Per the AgentForce Integration and AI Architecture Guide, the Model Context Protocol (MCP) enables agents to interact dynamically with external predictive or AI models. Through MCP, agents can discover, connect, and invoke external models via standardized schema definitions, allowing them to use third-party tools—like recommendation engines or classifiers—without pre-coding fixed API calls. Option B (Hugging Face) refers to a model hosting platform, not a Salesforce integration mechanism. Option C (A2A protocol) supports agent-to-agent communication, not external model invocation.

**Giải thích (Tiếng Việt):**
**Câu hỏi đang hỏi gì:** Trợ lý mua sắm cần gọi **một model gợi ý sản phẩm bên ngoài qua API**. Hỏi khả năng nào giúp agent *dễ dàng sử dụng tool bên ngoài* đó.

**Vì sao chọn Model Context Protocol (MCP):**
- MCP là chuẩn mở để expose *tool, dữ liệu và ngữ cảnh* cho AI agent. Hệ thống gợi ý sản phẩm có thể được bọc thành một **MCP server**; agent đọc mô tả/schema của tool rồi tự gọi khi cần.
- Agentforce hỗ trợ kết nối MCP server, nên agent dùng được tool bên ngoài mà không phải code cứng từng lời gọi API.

**Vì sao loại các phương án khác:**
- Hugging Face: là nền tảng host và chia sẻ model, không phải cơ chế tích hợp của Agentforce để agent gọi tool.
- Agent-to-Agent (A2A): dùng khi bên kia là một *agent* tự suy luận. Ở đây bên kia là một model/API dự đoán (một tool), nên không phải A2A.

**Ghi nhớ khi thi:** bên ngoài là **tool / API / model / dữ liệu** → MCP; bên ngoài là **agent** → A2A.

📚 **Tài liệu Salesforce:** [Help: MCP for Agentforce](https://help.salesforce.com/s/articleView?id=ai.agent_mcp.htm&language=en_US) · [Choose the Right Agentforce Integration Pattern: API, MCP, or A2A](https://www.salesforce.com/blog/how-to-choose-integration-pattern-for-agentforce/)

Nguồn: [CertSteps](https://www.certsteps.com/exams/Salesforce/agentforce-specialist/test/) Q1

---

### **Question 254**
**Câu hỏi:**
Universal Containers (UC) has a library of custom-built personalized investment portfolio APIs, and is planning to extend it to agents.
Which method should UC's agent choose to dynamically use the best API service?

**Các phương án:**
* **A.** Agent-to-Agent (A2A) protocol support
* **B.** Model Context Protocol (MCP) server support
* **C.** MuleSoft connector for custom hosted processes

**Đáp án đúng:** **B. Model Context Protocol (MCP) server support**

**Giải thích:**
The most appropriate method for an Agentforce agent to dynamically select and use the best API from a library is through MCP server support. MCP is an open standard that standardizes how AI agents and LLMs interact with external tools. An external system hosting UC's custom portfolio APIs can be exposed as an MCP Server—the Atlas Reasoning Engine can interpret the metadata to understand each API's function and dynamically discover, reason over, and select the most appropriate API to execute. A MuleSoft connector (C) connects to a fixed process, while MCP is the protocol-level standard enabling dynamic discovery and invocation. Agent-to-Agent (A) is for agents collaborating with other agents, not for a set of APIs.

**Giải thích (Tiếng Việt):**
**Câu hỏi đang hỏi gì:** UC có cả một *thư viện API* tự xây (danh mục đầu tư cá nhân hoá) và muốn agent **tự chọn API phù hợp nhất một cách linh hoạt**.

**Vì sao chọn hỗ trợ Model Context Protocol (MCP) server:**
- Đưa thư viện API lên một **MCP server**: mỗi API trở thành một tool có tên, mô tả và schema input/output.
- Reasoning engine của Agentforce đọc metadata này để hiểu từng API làm gì, rồi *tự khám phá, suy luận và chọn* tool phù hợp với yêu cầu người dùng. Đây chính là “dynamically use the best API”.

**Vì sao loại các phương án khác:**
- Agent-to-Agent (A2A): dùng để agent cộng tác với *agent khác*; ở đây là một tập API, không phải agent.
- MuleSoft connector: kết nối tới một quy trình/endpoint *cố định* đã cấu hình sẵn; không cho agent tự khám phá và chọn giữa nhiều API khi đang chạy.

**Ghi nhớ khi thi:** “nhiều API/tool, agent tự chọn cái phù hợp khi chạy” → MCP.

📚 **Tài liệu Salesforce:** [Help: MCP for Agentforce](https://help.salesforce.com/s/articleView?id=ai.agent_mcp.htm&language=en_US) · [Agentforce Interoperability Guide (A2A, MCP, API)](https://www.salesforce.com/agentforce/resources/interoperability-guide/)

Nguồn: [CertSteps](https://www.certsteps.com/exams/Salesforce/agentforce-specialist/test/) Q3

---

### **Question 255**
**Câu hỏi:**
Which scenario best illustrates the use of Model Context Protocol (MCP) in an enterprise AI deployment?

**Các phương án:**
* **A.** A legal assistant agent using MCP to dynamically find a document classification API to analyze case files.
* **B.** A customer service agent engaging another agent in real-time conversation to resolve tickets.
* **C.** A sales agent discovering other agents' capabilities using Agent Cards.

**Đáp án đúng:** **A. A legal assistant agent using MCP to dynamically find a document classification API to analyze case files.**

**Giải thích:**
The Model Context Protocol (MCP) in AgentForce and Salesforce AI architecture enables agents to dynamically discover and connect to external tools or APIs during runtime. The documentation defines it as: "MCP allows LLMs to query registered tool endpoints and retrieve their schemas, enabling dynamic tool discovery and invocation in enterprise AI environments."
This makes Option A correct — a legal assistant agent using MCP to find a document classification API illustrates the dynamic, protocol-driven discovery and use of enterprise tools. Option B, agent-to-agent conversation, involves Agent Network Communication, not MCP. Option C, agent capability discovery through Agent Cards, refers to the Agent Directory feature. Therefore, Option A best reflects Salesforce's documented description of MCP's role in enterprise AI integrations.

**Giải thích (Tiếng Việt):**
**Câu hỏi đang hỏi gì:** Chọn tình huống *minh hoạ đúng nhất* việc dùng MCP trong doanh nghiệp.

**Vì sao chọn “agent trợ lý pháp lý dùng MCP để tìm API phân loại tài liệu và phân tích hồ sơ”:**
- MCP cho phép agent **khám phá và gọi tool bên ngoài** khi đang chạy: agent hỏi MCP server có những tool nào, đọc schema và gọi tool phù hợp.
- Ví dụ này đúng bản chất: agent (người dùng tool) tìm và gọi một *API phân loại tài liệu* (tool) để làm việc.

**Vì sao loại các phương án khác:**
- “Agent dịch vụ trò chuyện thời gian thực với agent khác để giải quyết ticket”: đây là giao tiếp agent ↔ agent → thuộc **A2A**.
- “Agent sales khám phá năng lực của agent khác qua Agent Card”: **Agent Card** là khái niệm của **A2A** (thẻ mô tả năng lực agent), không phải MCP.

**Ghi nhớ khi thi:** Agent Card, agent khác, giao việc → A2A. Tool, API, nguồn dữ liệu → MCP.

📚 **Tài liệu Salesforce:** [Help: MCP for Agentforce](https://help.salesforce.com/s/articleView?id=ai.agent_mcp.htm&language=en_US) · [Choose the Right Agentforce Integration Pattern: API, MCP, or A2A](https://www.salesforce.com/blog/how-to-choose-integration-pattern-for-agentforce/)

Nguồn: [CertSteps](https://www.certsteps.com/exams/Salesforce/agentforce-specialist/test/) Q39

---
