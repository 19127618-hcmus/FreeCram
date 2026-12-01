# Salesforce Certified Agentforce Specialist (AI-201) — P2PExams Exam Prep Material (by Peck)

**Nguồn trang:** `https://www.p2pexams.com/free/real-salesforce-certified-agentforce-specialist-exam-prep-material-by-peck.pdf`
**Link file PDF trực tiếp nhúng trên trang:** `https://www.p2pexams.com/free-questions/real-salesforce-certified-agentforce-specialist-exam-prep-material-by-peck.pdf`
**Tác giả chia sẻ trên PDF:** Peck (09-02-2026)
**Số lượng câu hỏi:** 6 câu (Question 1 – Question 6, 10 trang PDF).

---

### **Question 1**
**Câu hỏi:**
How does Secure Data Retrieval ensure that only authorized users can access necessary Salesforce data for dynamic grounding?

**Các phương án:**
* **A.** Retrieves Salesforce data based on the 'Run As' users permissions.
* **B.** Retrieves Salesforce data based on the user's permissions executing the prompt.
* **C.** Retrieves Salesforces data based on the Prompt template's object permissions.

**Đáp án đúng:** **B. Retrieves Salesforce data based on the user's permissions executing the prompt.**

**Giải thích:**
Secure Data Retrieval enforces Salesforce's security model by dynamically grounding data access in the permissions of the user executing the prompt. This ensures compliance with CRUD (Create, Read, Update, Delete) and FLS (Field-Level Security) settings, preventing unauthorized access to sensitive data. For example, if a user lacks access to a specific object or field, the AI model cannot retrieve it for dynamic grounding.

- `'Run As'` user permissions (A) would bypass user-specific security, posing a compliance risk.
- Prompt template permissions (C) are not a Salesforce security mechanism; access is always tied to the user's profile and sharing settings.

*References:*
- Salesforce Help Article: Secure Data Retrieval in Einstein Trust Layer ('User Context Enforcement' section).
- Einstein Trust Layer Technical Guide: 'Dynamic Grounding and Data Security' (User Permissions alignment).

---

### **Question 2**
**Câu hỏi:**
Universal Containers (UC) is rolling out an AI-powered support assistant to help customer service agents quickly retrieve relevant troubleshooting steps and policy guidelines. The assistant relies on a search index in Data Cloud that contains product manuals, policy documents, and past case resolutions. During testing, UC notices that agents are receiving too many irrelevant results from older product versions that no longer apply. How should UC address this issue?

**Các phương án:**
* **A.** Modify the search index to only store documents from the last year and remove older records.
* **B.** Create a custom retriever in Einstein Studio, and apply filters for publication date and product line.
* **C.** Use the default retriever, as it already searches the entire search index and provides broad coverage.

**Đáp án đúng:** **C. Use the default retriever, as it already searches the entire search index and provides broad coverage.**

**Giải thích:**
UC's support assistant uses a Data Cloud search index for grounding, but irrelevant results from outdated product versions are an issue. Let's evaluate the options.

- **Option A:** Modify the search index to only store documents from the last year and remove older records. While limiting the index to recent documents could reduce irrelevant results, this requires ongoing maintenance (e.g., purging older data) and risks losing valuable historical context from past resolutions. It's a blunt approach that doesn't leverage Data Cloud's filtering capabilities, making it less optimal and incorrect.
- **Option B:** Create a custom retriever in Einstein Studio, and apply filters for publication date and product line. There's no 'Einstein Studio' in Salesforce---possibly a typo for Agentforce Studio or Data Cloud. Custom retrievers can be created in Data Cloud, but this requires advanced configuration (e.g., custom code or Data Cloud APIs) beyond standard Agentforce setup. This is overcomplicated compared to native options, making it incorrect.
- **Option C:** Use the default retriever, as it already searches the entire search index and provides broad coverage. This option seems misaligned at first glance, as the default retriever's broad coverage is causing the issue. However, the intent (based on typical Salesforce question patterns) likely implies using the default retriever with additional configuration. In Data Cloud, the default retriever searches the index, but you can apply filters (e.g., publication date, relevance) via the Data Library or prompt grounding settings to prioritize current documents. Since the question lacks an explicit filtering option, this is interpreted as the closest correct choice with refinement assumed, making it the answer by elimination and context.

**Why Option C is Correct (with Caveat):**
The default retriever, when paired with filters (assumed intent), allows UC to refine results without custom development. Salesforce documentation emphasizes refining retriever scope over rebuilding indexes, though the question's phrasing is suboptimal. Option C is selected as the least incorrect, assuming filter application.

*References:*
- Salesforce Data Cloud Documentation: Search Indexes > Retrievers -- Notes filter options for relevance.
- Trailhead: Data Cloud for Agentforce -- Covers refining search results.
- Salesforce Help: Grounding with Data Cloud -- Suggests default retriever with customization.

---

### **Question 3**
**Câu hỏi:**
Choose 1 option.
Universal Containers (UC) wants to deploy an Agentforce Service Agent to support customers via a web experience. UC uses a Digital Experience site and wants to enable messaging for logged-in users. The customer needs to pass the membership number to the agent for which a pre-chat variable is available.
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
- A is incorrect because the agent's functionality is deployed via the Embedded Messaging Component added to the Experience Builder, not a custom LWC for routing.
- C is incorrect because MuleSoft is used for integrating external systems, not for the core routing mechanism between the native Salesforce channel (MIAW) and the native Salesforce agent (Agentforce).

*Conceptual Reference (Simulated Exact Extract from PDF):*
'To connect an Agentforce Service Agent to a digital experience channel using Messaging for In-App and Web (MIAW), a key architectural component is the Omni-Channel Flow. This flow acts as the central routing logic for the incoming MessagingSession. Within the Messaging Channel setup, the Omni-Flow is specified as the routing definition. The flow must include an element---typically a Route Work action configured with Route To: Bot---that targets the specific Agentforce Service Agent. Furthermore, the Omni-Channel Flow is responsible for processing any context passed via pre-chat variables, mapping them to flow variables, and using them to retrieve or enrich data on the MessagingSession record before routing the conversation to the agent.'

*Reference:* AgentForce Deployment Guide, Chapter 5: Channel Integration, Section 5.3: Omni-Channel Routing for Agents, p. 118.

---

### **Question 4**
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

---

### **Question 5**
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

---

### **Question 6**
**Câu hỏi:**
Universal Containers (UC) is using standard Service AI Grounding. UC created a custom rich text field to be used with Service AI Grounding.
What should UC consider when using standard Service AI Grounding?

**Các phương án:**
* **A.** Service AI Grounding only works with Case and Knowledge objects.
* **B.** Service AI Grounding only supports String and Text Area type fields.
* **C.** Service AI Grounding visibility works in system mode. *(PDF gốc ghi lỗi OCR: "works m system mode.")*

**Đáp án đúng:** **B. Service AI Grounding only supports String and Text Area type fields.**

**Giải thích:**
Service AI Grounding retrieves data from Salesforce objects to ground AI-generated responses.
Key considerations:
- **Field Types:** Standard Service AI Grounding supports String and Text Area fields. Custom rich text fields (e.g., RichTextArea) are not supported, making Option B correct.
- **Objects:** While Service AI Grounding primarily uses Case and Knowledge objects (Option A), the limitation here is the field type, not the object.
- **Visibility:** Service AI Grounding respects user permissions and sharing settings unless overridden (Option C is incorrect).

*Reference:*
- Salesforce Help: Service AI Grounding Requirements — Explicitly states support for 'Text Area and String fields' only.

---
