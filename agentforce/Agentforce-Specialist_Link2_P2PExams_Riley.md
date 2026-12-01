# Salesforce Certified Agentforce Specialist (AI-201) — P2PExams Practice Questions (by Riley)

**Nguồn:** P2PExams (`https://www.p2pexams.com/free-questions/free-salesforce-certified-agentforce-specialist-ai-201-practice-questions-by-riley.pdf`)
**Tác giả chia sẻ trên PDF:** Riley (13-08-2026)
**Số lượng câu hỏi:** 10 câu (Question 1 – Question 10, 13 trang PDF).

---

### **Question 1**
**Câu hỏi:**
Which feature in the Einstein Trust Layer helps to minimize the risks of jailbreaking and prompt injection attacks?

**Các phương án:**
* **A.** Secure Data Retrieval and Grounding
* **B.** Data Masking
* **C.** Prompt Defense

**Đáp án đúng:** **C. Prompt Defense**

**Giải thích:**
The Einstein Trust Layer is designed to ensure responsible and compliant AI usage. Data Masking (B) is the mechanism that directly addresses compliance with data protection regulations like GDPR by obscuring or anonymizing sensitive personal data (e.g., names, emails, phone numbers) before it is processed by AI models. This prevents unauthorized exposure of personally identifiable information (PII) and ensures adherence to privacy laws.

Salesforce documentation explicitly states that Data Masking is a core component of the Einstein Trust Layer, enabling organizations to meet GDPR requirements by automatically redacting sensitive fields during AI interactions. For example, masked data ensures that PII is not stored or used in AI model training or inference without explicit consent.

In contrast:
- Toxicity Scoring (A) identifies harmful or inappropriate content in outputs but does not address data privacy.
- Prompt Defense (C) guards against malicious prompts or injection attacks but focuses on security rather than data protection compliance.

*References:*
- Salesforce Help Article: Einstein Trust Layer ('Data Masking' section).
- Einstein Trust Layer Overview: 'Data Protection and Compliance Features' (GDPR alignment via Data Masking).

*(Ghi chú: Phần giải thích trong file PDF gốc của P2PExams bị ghép nhầm sang nội dung của Data Masking, trong khi đáp án công bố là C - Prompt Defense.)*

---

### **Question 2**
**Câu hỏi:**
Universal Containers tests out a new Einstein Generative AI feature for its sales team to create personalized and contextualized emails for its customers. Sometimes, users find that the draft email contains placeholders for attributes that could have been derived from the recipient's contact record. What is the most likely explanation for why the draft email shows these placeholders?

**Các phương án:**
* **A.** The user does not have permission to access the fields.
* **B.** The user's locale language is not supported by Prompt Builder.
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

---

### **Question 3**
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

---

### **Question 4**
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

---

### **Question 5**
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

---

### **Question 6**
**Câu hỏi:**
Choose 1 option.
Universal Containers (UC) needs to create a prompt template that provides a detailed product description based on the latest product data. The description will be used in marketing materials to ensure consistency and accuracy.
Which prompt template type should UC use?

**Các phương án:**
* **A.** Sales Email
* **B.** Record Summary
* **C.** Field Generation

**Đáp án đúng:** **B. Record Summary**

**Giải thích:**
*(Không có phần giải thích trong file PDF gốc.)*

---

### **Question 7**
**Câu hỏi:**
What should Universal Containers consider when deploying an Agentforce Service Agent with multiple topics and Agent Actions to production?

**Các phương án:**
* **A.** Deploy agent components without a test run in staging, relying on production data for reliable results. Sandbox configuration alone ensures seamless production deployment.
* **B.** Ensure all dependencies are included, Apex classes meet 75% test coverage, and configuration settings are aligned with production. Plan for version management and post-deployment activation.
* **C.** Deploy flows or Apex after agents, topics, and Agent Actions to avoid deployment failures and potential production agent issues requiring complete redeployment.

**Đáp án đúng:** **B. Ensure all dependencies are included, Apex classes meet 75% test coverage, and configuration settings are aligned with production. Plan for version management and post-deployment activation.**

**Giải thích:**
UC is deploying an Agentforce Service Agent with multiple topics and actions to production. Let's assess deployment considerations.

- **Option A:** Deploy agent components without a test run in staging, relying on production data for reliable results. Sandbox configuration alone ensures seamless production deployment. Skipping staging tests is risky and against best practices. Sandbox configuration doesn't guarantee production success without validation, making this incorrect.
- **Option B:** Ensure all dependencies are included, Apex classes meet 75% test coverage, and configuration settings are aligned with production. Plan for version management and post-deployment activation. This is a comprehensive approach: dependencies (e.g., flows, Apex) must be deployed, Apex requires 75% coverage, and production settings (e.g., permissions, channels) must align. Version management tracks changes, and post-deployment activation ensures controlled rollout. This aligns with Salesforce deployment best practices for Agentforce, making it the correct answer.
- **Option C:** Deploy flows or Apex after agents, topics, and Agent Actions to avoid deployment failures and potential production agent issues requiring complete redeployment. Deploying components separately risks failures (e.g., actions needing flows failing). All components should deploy together for consistency, making this incorrect.

**Why Option B is Correct:**
Option B covers all critical deployment considerations for a robust Agentforce rollout, as per Salesforce guidelines.

*References:*
- Salesforce Agentforce Documentation: Deploy Agents to Production -- Lists dependencies and coverage.
- Trailhead: Deploy Agentforce Agents -- Emphasizes testing and activation planning.
- Salesforce Help: Agentforce Deployment Best Practices -- Confirms comprehensive approach.

---

### **Question 8**
**Câu hỏi:**
An Agentforce Specialist is creating a custom action in Agentforce. Which option is available for the Agentforce Specialist to choose for the custom Agent action?

**Các phương án:**
* **A.** Apex Trigger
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

---

### **Question 9**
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

---

### **Question 10**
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

---
