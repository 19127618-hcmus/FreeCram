# HƯỚNG DẪN SCRAPING — ĐỌC TRƯỚC KHI LÀM

## Tổng quan
- **Nguồn:** `https://www.certsteps.com/exams/Salesforce/agentforce-specialist/test/`
- **Tổng câu hỏi:** 289 câu — **29 pages** × 10 câu/page (trừ page 1: 15 câu)
- **Tiến độ:** Page 1–3 xong (Q1–Q30). Cần làm tiếp: **Page 4–29**

## URL Pattern
```
Page 1:  https://www.certsteps.com/exams/Salesforce/agentforce-specialist/test/
Page N:  https://www.certsteps.com/exams/Salesforce/agentforce-specialist/test/{N}/
```

## Captcha
- Mỗi page khi mở trực tiếp đều có CAPTCHA riêng
- Quy trình: navigate → check captcha → user giải → extract → navigate next
- Check: `document.body.textContent.includes('Captcha Test')` → `true` = cần giải

## Script Extract (chạy trong javascript_tool sau khi captcha solved)

### Script A — Lấy câu hỏi + đáp án
```javascript
function extractPage() {
  const results = [];
  const pageInfoEl = document.querySelector('h5');
  const pageInfo = pageInfoEl ? pageInfoEl.textContent.trim() : '';
  document.querySelectorAll('.q_con').forEach(container => {
    const qNumEl = container.querySelector('h5');
    if (!qNumEl || !qNumEl.textContent.match(/Question \d+/)) return;
    const qNum = qNumEl.textContent.trim();
    const pEls = Array.from(container.querySelectorAll('p'));
    const qText = pEls[0] ? pEls[0].textContent.trim() : '';
    const choices = Array.from(container.querySelectorAll('.choice_container li')).map(li => {
      const strong = li.querySelector('strong');
      const label = (strong ? strong.textContent.trim() : '').replace(/\s/g, '');
      let text = li.textContent.trim();
      const dup = new RegExp('^' + label.replace('.', '\\.') + '\\s*' + label.replace('.', '\\.') + '\\s*');
      return text.replace(dup, label + ' ').trim();
    });
    const ansEl = container.querySelector('.correct_ans_container .answer');
    const answer = ansEl ? ansEl.textContent.trim() : '';
    const choiceType = answer.split(',').map(a=>a.trim()).filter(a=>a.length===1).length > 1 ? 'Multiple choice' : 'Single choice';
    results.push({qNum, qText, choices, answer, choiceType});
  });
  return {pageInfo, questions: results};
}
return extractPage();
```

### Script B — Lấy giải thích (cắt trước "Reference (")
```javascript
return Array.from(document.querySelectorAll('.q_con .correct_ans_container .explanation')).map(el => {
  const full = el.textContent.trim();
  const idx = full.indexOf('Reference (');
  return {exp: idx > -1 ? full.substring(0, idx).trim() : full};
});
```

## Format Markdown
```markdown
### **Question N**
**Câu hỏi:**
*(Single choice)*
[Nội dung câu hỏi]

**Các phương án:**
* **A.** [...]
* **B.** [...]
* **C.** [...]

**Đáp án đúng:** **[Letter]. [Tóm tắt]**

**Giải thích:**
[Explanation]

---
```

## Ghi vào file
- File này: `/Users/tung/Desktop/FreeCram/Agentforce-Specialist_Link7_CertSteps_ALL.md`
- Dùng `Edit` để append từng page vào cuối (tìm `---` cuối cùng và thêm vào sau)
- Đánh số Q liên tục: page 4 bắt đầu Q31, page 5 bắt đầu Q41, ...

---

# Salesforce Certified Agentforce Specialist (AI-201) — CertSteps

**Nguồn:** CertSteps (`https://www.certsteps.com/exams/Salesforce/agentforce-specialist/test/`)
**Cập nhật:** Nov 2026
**Tổng:** 289 câu — 29 pages

---

## PAGE 1 (Q1–Q15)

### **Question 1**
**Câu hỏi:**
*(Single choice)*
Universal Containers is building a digital shopping assistant that needs to dynamically generate product recommendations using information from the company's external product recommendation predictive model through APIs.
Which Agentforce capability should make it easier for the agent to consume the external product recommendation tool?

**Các phương án:**
* **A.** Model Context Protocol (MCP)
* **B.** Hugging Face
* **C.** Agent-to-Agent (A2A) protocol

**Đáp án đúng:** **A. Model Context Protocol (MCP)**

**Giải thích:**
Per the AgentForce Integration and AI Architecture Guide, the Model Context Protocol (MCP) enables agents to interact dynamically with external predictive or AI models. Through MCP, agents can discover, connect, and invoke external models via standardized schema definitions, allowing them to use third-party tools—like recommendation engines or classifiers—without pre-coding fixed API calls. Option B (Hugging Face) refers to a model hosting platform, not a Salesforce integration mechanism. Option C (A2A protocol) supports agent-to-agent communication, not external model invocation.

---

### **Question 2**
**Câu hỏi:**
*(Single choice)*
Cloud Kicks (CK) is launching a new partner portal on Experience Cloud. CK wants to provide partners with an agent that can answer questions about product specifications from the knowledge base and allow them to submit a new Lead for a potential customer they've identified. The agent must be accessible only to authenticated partner users on the portal.
Which agent type is required to meet this scenario?

**Các phương án:**
* **A.** Sales Agent
* **B.** Commerce Agent
* **C.** Service Agent

**Đáp án đúng:** **C. Service Agent**

**Giải thích:**
The required agent type is the Service Agent (C). The core function described—answering questions from the knowledge base—is the primary task of a Service Agent, designed for self-service support and knowledge article retrieval. Although the requirement also includes the ability to submit a new Lead, Service Agent models are highly configurable to include custom actions (such as a "Create Lead" action) using Agentforce Builder. The Service Agent is intended to be deployed to external-facing Experience Cloud sites to provide support to external authenticated users, such as partners. Sales Agent (A) is for internal sales teams; Commerce Agent (B) is for the buying experience on e-commerce channels.

---

### **Question 3**
**Câu hỏi:**
*(Single choice)*
Universal Containers (UC) has a library of custom-built personalized investment portfolio APIs, and is planning to extend it to agents.
Which method should UC's agent choose to dynamically use the best API service?

**Các phương án:**
* **A.** Agent-to-Agent (A2A) protocol support
* **B.** Model Context Protocol (MCP) server support
* **C.** MuleSoft connector for custom hosted processes

**Đáp án đúng:** **B. Model Context Protocol (MCP) server support**

**Giải thích:**
The most appropriate method for an Agentforce agent to dynamically select and use the best API from a library is through MCP server support. MCP is an open standard that standardizes how AI agents and LLMs interact with external tools. An external system hosting UC's custom portfolio APIs can be exposed as an MCP Server—the Atlas Reasoning Engine can interpret the metadata to understand each API's function and dynamically discover, reason over, and select the most appropriate API to execute. A MuleSoft connector (C) connects to a fixed process, while MCP is the protocol-level standard enabling dynamic discovery and invocation. Agent-to-Agent (A) is for agents collaborating with other agents, not for a set of APIs.

---

### **Question 4**
**Câu hỏi:**
*(Single choice)*
Universal Containers (UC) has configured a data library and wants to restrict indexing of knowledge articles to articles which are only publicly available in their knowledge base. UC also wants the agent to link sources that the large language model (LLM) grounded its response on.
Which settings should help UC with this?

**Các phương án:**
* **A.** In the data library setting window, under Knowledge Settings, enable Use Public Knowledge Article and select Show Sources.
* **B.** In the data library setting window, under Knowledge Settings, enable Use Public Knowledge Article. It is not possible to display articles that the LLM grounded its response in.
* **C.** Use Data Categories to categorize publicly available articles to index. Sources are automatically displayed when knowledge articles are categorized as Public.

**Đáp án đúng:** **A. Enable Use Public Knowledge Article and select Show Sources.**

**Giải thích:**
According to the AgentForce Data Library Configuration Guide, within the data library settings, under Knowledge Settings, enable "Use Public Knowledge Articles" to restrict indexing to publicly visible content. To display citations, enable "Show Sources" so the agent links the specific articles used to ground its response. Option B is incorrect because Salesforce explicitly supports source display through the "Show Sources" setting. Option C incorrectly assumes that Data Categories control indexing visibility; this is handled by Knowledge Settings.

---

### **Question 5**
**Câu hỏi:**
*(Single choice)*
Coral Cloud Resorts wants to handle frequent customer misspellings of package names in queries.
Which approach should the Agentforce Specialist implement?

**Các phương án:**
* **A.** Hybrid search
* **B.** Vector search
* **C.** Keyword search

**Đáp án đúng:** **B. Vector search**

**Giải thích:**
Vector search (semantic search) is best suited for handling spelling variations, synonyms, and phonetically similar queries. It enables fuzzy matching through semantic embeddings, allowing retrieval of relevant documents even when user queries contain typos, abbreviations, or informal phrasing. Hybrid search (A) is effective when combining structured and unstructured queries but is not primarily designed for spelling tolerance. Keyword search (C) relies on exact term matching and fails when users misspell words.

---

### **Question 6**
**Câu hỏi:**
*(Single choice)*
Universal Containers wants to test agents while preserving real data and isolating from production.
Which environment should the company use with Testing Center?

**Các phương án:**
* **A.** Use personal developer orgs unrepresentative of production data.
* **B.** Use production org directly with test assertions.
* **C.** Use sandbox environments replicated from production for safe testing.

**Đáp án đúng:** **C. Use sandbox environments replicated from production for safe testing.**

**Giải thích:**
The AgentForce Testing Center Implementation Guide specifies that organizations should perform all structured and regression testing in a sandbox environment replicated from production. Testing Center supports running tests safely in sandbox environments that mirror production data, ensuring realistic test conditions without impacting live systems. Option A (developer orgs) provides limited and unrepresentative data. Option B (production org) is not recommended due to data integrity and security risks.

---

### **Question 7**
**Câu hỏi:**
*(Single choice)*
An Agentforce Specialist created a Field Generation prompt template.
What should the Agentforce Specialist do to expose the template to the user?

**Các phương án:**
* **A.** Use a screen flow to associate the Field Generation prompt template.
* **B.** Associate the template with the form field on the Lightning page.
* **C.** Call a template using an autolaunched flow.

**Đáp án đúng:** **B. Associate the template with the form field on the Lightning page.**

**Giải thích:**
The Field Generation prompt template is specifically designed to enable generative AI within the context of a Salesforce record field. To expose this functionality to an end-user, the Agentforce Specialist must associate the template with the form field on the Lightning page (via Lightning App Builder). Once associated, an Einstein icon (or "Generate" button) appears next to the field on the record page, allowing the user to click it to run the prompt and populate the field. Options A and C (using Flows) automate content generation but do not expose the template for direct on-demand user interaction.

---

### **Question 8**
**Câu hỏi:**
*(Single choice)*
When using a prompt template, what should an Agentforce Specialist consider with their grounding data and chosen model?

**Các phương án:**
* **A.** Review the token limit in the Einstein Trust Layer.
* **B.** Ensure queries used for grounding employ offset so the token limits of models are not exceeded.
* **C.** Review the model limitation in Prompt Builder versus the grounding data size.

**Đáp án đúng:** **C. Review the model limitation in Prompt Builder versus the grounding data size.**

**Giải thích:**
Every LLM has a fixed context window (token limit). The grounding data pulled dynamically from Salesforce records varies in size and can exceed this limit if not managed. The Agentforce Specialist must proactively design the template to limit the amount of data retrieved (e.g., using Flow to summarize related lists) to ensure it stays within the chosen model's capacity. Option A is incorrect because the Einstein Trust Layer's token limit is a security-related capacity, not the fundamental model context window. Option B is incorrect because OFFSET is a SOQL pagination function, irrelevant to managing prompt token size.

---

### **Question 9**
**Câu hỏi:**
*(Single choice)*
Universal Containers is indexing millions of product manuals where users may ask both structured queries (model numbers) and natural language questions (for example, "How do I reset my device?").
Which retrieval approach should the company use?

**Các phương án:**
* **A.** Use keyword search only, since model numbers dominate queries.
* **B.** Use semantic search only, as natural language is always preferred.
* **C.** Use hybrid search to combine keyword precision with semantic flexibility.

**Đáp án đúng:** **C. Use hybrid search to combine keyword precision with semantic flexibility.**

**Giải thích:**
According to the AgentForce Retrieval Optimization Guide, when users ask both structured (exact) and unstructured (natural language) questions, the best practice is hybrid search. It combines the precision of keyword retrieval for structured terms (model numbers) with the semantic flexibility of vector search for natural language queries. Keyword-only (A) fails for natural language; semantic-only (B) may misinterpret structured identifiers like model numbers.

---

### **Question 10**
**Câu hỏi:**
*(Single choice)*
What is a key benefit of the Agent-to-Agent (A2A) protocol?

**Các phương án:**
* **A.** Provides a standardized framework for cross-vendor agent discovery and communication
* **B.** Allows auto-onboard third-party agents without additional contracts, trust scores, or shared identity controls
* **C.** Provides a standardized runtime engine for internal agent discovery and communication

**Đáp án đúng:** **A. Provides a standardized framework for cross-vendor agent discovery and communication**

**Giải thích:**
The A2A Protocol enables secure, interoperable communication between AI agents across vendors, platforms, and ecosystems, using standardized APIs and schemas for message exchange and capability discovery. This allows AgentForce agents to interact with external AI systems while maintaining data governance and identity controls. Option B is incorrect because auto-onboarding without contracts or trust verification is not supported. Option C confuses A2A with the internal reasoning runtime; A2A operates across systems, not within a single platform.

---

### **Question 11**
**Câu hỏi:**
*(Single choice)*
The Agentforce Specialist for Coral Cloud Resorts wants to create an agent that will automate the resolution of a large portion of guest complaints related to their vacation experiences. The agent will be able to offer upgrades, hotel credit, and other complimentary options. The agent will also be in charge of escalating the case to a human when a guest has suffered a major disruption (such as cancellation).
Following Salesforce best practices, which type of agent should the Agentforce Specialist create?

**Các phương án:**
* **A.** Sales Agent with a Flex prompt template
* **B.** Custom Agent with a Flex prompt template
* **C.** Service Agent with a Flex prompt template

**Đáp án đúng:** **C. Service Agent with a Flex prompt template**

**Giải thích:**
The AgentForce for Service Implementation Guide confirms that when automating customer service and complaint resolution, the correct solution is a Service Agent. Service Agents handle customer inquiries, complaints, and issue resolution workflows, including automating actions such as offering credits, applying upgrades, and escalating severe cases to human support. Flex prompt templates are recommended for these scenarios as they allow contextual control and personalization. Option A (Sales Agent) focuses on sales-related tasks. Option B (Custom Agent) lacks the pre-built integrations designed for service workflows.

---

### **Question 12**
**Câu hỏi:**
*(Single choice)*
An Agentforce Specialist is assisting Universal Containers with troubleshooting an agent. The Agentforce Specialist notices that the agent is not using topic actions in the desired sequence, causing inconsistent outcomes.
Which technique should the Agentforce Specialist recommend to ensure deterministic control over the order in which actions are executed?

**Các phương án:**
* **A.** Specify the large language model (LLM) provider and version.
* **B.** Specify custom variables and filters.
* **C.** Specify the order of actions.

**Đáp án đúng:** **C. Specify the order of actions.**

**Giải thích:**
The AgentForce Action Sequencing and Deterministic Flow Guide explains that to ensure actions are executed in a specific and predictable order, administrators must explicitly define the order of actions in the topic setup. Sequencing the topic's actions ensures that dependent actions (such as data retrieval followed by record creation) execute consistently and predictably. Option A (specifying the LLM provider) affects model behavior but not execution sequence. Option B (custom variables and filters) controls conditional logic, not the order of execution.

---

### **Question 13**
**Câu hỏi:**
*(Single choice)*
Universal Containers wants to assign agents to improve department efficiency.
Which configuration ensures the right tasks are handled by the right agents?

**Các phương án:**
* **A.** SDR Agent for lead qualification, Service Agent for support tickets, Employee Agent for HR requests
* **B.** Sales Coach Agent for lead and Service Agent for HR requests, and Support tickets to ensure cases are available
* **C.** One Service Agent to efficiently handle each of these scenarios, which reduces the number of agent types needed

**Đáp án đúng:** **A. SDR Agent for lead qualification, Service Agent for support tickets, Employee Agent for HR requests**

**Giải thích:**
Salesforce recommends using purpose-built agents to maximize efficiency: SDR Agent for sales development and lead nurturing, Service Agent for customer service and support cases, and Employee Agent for internal HR, IT, and productivity tasks. This separation ensures that each team benefits from a domain-specific agent with the correct data access and actions. Option B incorrectly assigns agent types to mismatched use cases. Option C reduces efficiency by using a single generic agent for multiple domains, going against Salesforce's modular AI design principle.

---

### **Question 14**
**Câu hỏi:**
*(Single choice)*
Universal Containers (UC) needs to capture and store detailed interaction data for all agents.
Which feature should help UC get a full view of the agent's behavior from start to finish, including reasoning engine executions, actions, prompt and gateway inputs/outputs, error messages, and final responses?

**Các phương án:**
* **A.** Agentforce Analytics
* **B.** Utterance Analysis
* **C.** Agentforce Session Tracing

**Đáp án đúng:** **C. Agentforce Session Tracing**

**Giải thích:**
The AgentForce Observability and Diagnostics Guide details that AgentForce Session Tracing provides the most comprehensive visibility into agent operations. Session Tracing captures the entire execution flow for each agent session — including reasoning engine decisions, executed actions, prompts, gateway inputs/outputs, error logs, and final responses — to provide an end-to-end view of agent behavior. Agentforce Analytics (A) focuses on aggregated performance metrics. Utterance Analysis (B) evaluates specific conversation snippets but does not include reasoning engine or system-level traces.

---

### **Question 15**
**Câu hỏi:**
*(Single choice)*
What is the primary advantage of creating an individual retriever instead of the default retriever?

**Các phương án:**
* **A.** Individual retrievers can aggregate multiple data spaces and data model objects (DMOs) into a unified retriever output.
* **B.** Individual retrievers allow the configuration of filters, specified fields, and how many results are returned.
* **C.** Individual retrievers automatically generate new search indexes and dynamically update vectors.

**Đáp án đúng:** **B. Individual retrievers allow the configuration of filters, specified fields, and how many results are returned.**

**Giải thích:**
The AgentForce Data Cloud and Retrieval Configuration Guide explains that individual retrievers offer customization flexibility beyond the default retriever. Individual retrievers allow specialists to define filters, select specific fields for retrieval, and configure result limits, providing fine-grained control over data recall and relevance. Option A is incorrect because aggregation across multiple data spaces is managed through composite retrievers. Option C is also incorrect — retrievers do not automatically generate or update indexes; indexing is handled separately within Data Cloud.

---

## PAGE 2 (Q16–Q25)

### **Question 16**
**Câu hỏi:**
*(Single choice)*
Universal Containers (UC) is implementing Agentforce Service Agent on Email. UC made an email template and now needs to connect it to a Service Agent.
What should an Agentforce Specialist recommend?

**Các phương án:**
* **A.** Create an Email Configuration for the Service Agent.
* **B.** Create an Omni-Channel flow to point to an email template.
* **C.** No action needed; the Service Agent connects automatically.

**Đáp án đúng:** **A. Create an Email Configuration for the Service Agent.**

**Giải thích:**
When implementing Service Agents on Email, administrators must create an Email Configuration to connect the agent with the appropriate email channel and templates. This configuration links the agent to the email address, template, and routing parameters, allowing the Service Agent to read, interpret, and respond using the defined template. Option B (Omni-Channel flow) applies to routing live messages or chats, not configuring email agents. Option C is incorrect because Service Agents do not automatically connect to email templates.

---

### **Question 17**
**Câu hỏi:**
*(Single choice)*
At Universal Containers, a sales manager is tackling a tough challenge as several new junior sales reps struggle with objection handling and price negotiations for complex deals. The manager lacks the time to personally guide each sales rep through their specific customer scenarios before their critical meetings. The junior sales reps have asked for a tool that would allow them to practice their pitches by simulating tough conversations and receive personalized feedback that is specific to the commerce opportunity they are working on.
Which Salesforce solution should an Agentforce Specialist recommend?

**Các phương án:**
* **A.** Employee Coach
* **B.** SDR Agent
* **C.** Sales Coach

**Đáp án đúng:** **C. Sales Coach**

**Giải thích:**
Sales Coach is the AI-powered solution designed to help sales professionals practice and improve selling skills. It simulates customer interactions, allows reps to role-play objection handling, and provides personalized feedback based on real opportunity data. Option A (Employee Coach) is for internal HR training, not sales coaching. Option B (SDR Agent) focuses on lead nurturing and prospecting, not sales training.

---

### **Question 18**
**Câu hỏi:**
*(Single choice)*
An Agentforce Specialist is creating a prompt template to assist support reps in drafting responses to customer complaints.
To ensure the responses are empathetic and helpful, what is a key element to include in the prompt template?

**Các phương án:**
* **A.** A direct instruction to the large language model (LLM) to role-play as a character
* **B.** A list of keywords related to customer complaints
* **C.** The entire history of the customer's previous interactions with the company

**Đáp án đúng:** **A. A direct instruction to the large language model (LLM) to role-play as a character**

**Giải thích:**
Role-playing instructions (e.g., "You are an empathetic customer support agent") are a best practice for ensuring the LLM adopts the desired persona, tone, and style in responses. Option B (listing keywords) provides no tone or intent guidance. Option C (full interaction history) risks token overload and redundancy, which can degrade prompt performance.

---

### **Question 19**
**Câu hỏi:**
*(Single choice)*
An Agentforce Specialist is creating a custom agent action. The topic is selected correctly, but the action is not.
Which setting should the Agentforce Specialist test and iterate on to ensure the action performs as expected?

**Các phương án:**
* **A.** Action Scope
* **B.** Action Instructions
* **C.** Classification Description

**Đáp án đúng:** **B. Action Instructions**

**Giải thích:**
If a topic is correctly triggered but the wrong action is executed, the issue typically lies in action instructions. Action instructions provide the LLM with explicit guidance on when and how to use a given action. Poorly written or ambiguous instructions can cause the reasoning engine to select an incorrect action, even within the right topic. Option A (Action Scope) defines data inputs/outputs. Option C (Classification Description) pertains to topic-level intent, not action execution.

---

### **Question 20**
**Câu hỏi:**
*(Single choice)*
Support agents at Universal Containers are using Agentforce to find troubleshooting information. They've reported that the agent frequently provides knowledge articles that are outdated, even when newer versions of the articles are available. The administrator has confirmed that all articles are correctly chunked and indexed.
Which configuration change in the Data Cloud hybrid search index best addresses this problem?

**Các phương án:**
* **A.** Disable the keyword index to rely solely on the vector index.
* **B.** Switch the chunking strategy from section-aware to fixed-size.
* **C.** Add a ranking factor for regency based on the LastModifiedDate field.

**Đáp án đúng:** **C. Add a ranking factor for regency based on the LastModifiedDate field.**

**Giải thích:**
When outdated Knowledge articles appear before newer ones, administrators should configure ranking factors that prioritize content based on recency. Adding a recency ranking factor using the LastModifiedDate or LastPublishedDate fields ensures the retrieval prioritizes the most up-to-date documents. Option A (disabling keyword index) removes precision and does not address recency. Option B (changing chunking strategy) affects data segmentation, not ranking order.

---

### **Question 21**
**Câu hỏi:**
*(Single choice)*
What is one key purpose of action instructions when creating a custom agent action in Agentforce?

**Các phương án:**
* **A.** Action instructions help the reasoning engine decide which action to use.
* **B.** Action instructions define the temperature of the large language model (LLM) powering the Reasoning Engine.
* **C.** Action instructions tell the user how to call this action in a conversation.

**Đáp án đúng:** **A. Action instructions help the reasoning engine decide which action to use.**

**Giải thích:**
Action instructions serve as the directive text that informs the Reasoning Engine about when and how to invoke a specific action. Clear, concise instructions improve the LLM's accuracy in mapping user intent to the correct action. Option B is incorrect — the temperature parameter is defined at the system or configuration level, not within action instructions. Option C is incorrect — action instructions are for the reasoning engine, not for end users.

---

### **Question 22**
**Câu hỏi:**
*(Single choice)*
A business stakeholder wants to use AI to generate a summary based on Data Cloud data.
Which method(s) should the stakeholder use to access Data Cloud data from Prompt Builder?

**Các phương án:**
* **A.** Accessing data model objects (DMOs) directly in Flex templates, using Data Cloud related lists, and fetching Data Cloud data using prompt-initiated flows
* **B.** Using Data Cloud related lists and fetching Data Cloud data using prompt-initiated flows
* **C.** Using only external APIs to import Data Cloud data into Prompt Builder

**Đáp án đúng:** **B. Using Data Cloud related lists and fetching Data Cloud data using prompt-initiated flows**

**Giải thích:**
Data Cloud information can be accessed in Prompt Builder through Data Cloud related lists or prompt-initiated flows which fetch relevant data dynamically. Option A is incorrect because direct access to data model objects (DMOs) in Flex templates is not supported in Prompt Builder. Option C (external APIs) is unnecessary as Prompt Builder has native integration with Data Cloud.

---

### **Question 23**
**Câu hỏi:**
*(Single choice)*
Universal Containers needs to bring individual customer warranties from an external system into Data Cloud. They want Agentforce to return warranty-related responses only for accounts whose warranty status is active.
Which search approach should the Agentforce Specialist configure to ensure warranty-related information is retrieved correctly?

**Các phương án:**
* **A.** Depend on Agentforce instructions to enforce warranty constraints and include only WarrantyStatus = Active results.
* **B.** Store the account's warranty status in an Agentforce custom variable to dynamically filter warranties during retrieval.
* **C.** Use Hybrid Search and apply pre-filtering in a new custom retriever for matching accounts and where the WarrantyStatus = Active field.

**Đáp án đúng:** **C. Use Hybrid Search and apply pre-filtering in a new custom retriever...**

**Giải thích:**
When external data must be filtered by specific criteria (WarrantyStatus = Active), use Hybrid Search with pre-filtering logic defined in a custom retriever. Option A (relying on instructions) introduces non-deterministic behavior because the LLM cannot enforce data constraints. Option B (custom variable filtering) applies post-retrieval filtering, which is less efficient and less secure than index-level filtering.

---

### **Question 24**
**Câu hỏi:**
*(Single choice)*
Universal Containers has set up a Service Agent to allow customers to look up their order status. The topic setup includes:
- **Name:** Order Inquiry
- **Classification Description:** Handles user requests to look up order status, including tracking details and delivery estimates for orders placed within the last 90 days.
- **Scope:** Your job is only to assist authenticated users in looking up the status of their orders placed within the last 90 days. If the order is pending delivery, provide the tracking number and estimated delivery date. Do not handle inquiries for orders older than 90 days.

Which information will be used by the Agentforce reasoning engine to choose this topic?

**Các phương án:**
* **A.** Topic Name and Classification Description
* **B.** Topic Name and Scope
* **C.** Classification Description and Scope

**Đáp án đúng:** **C. Classification Description and Scope**

**Giải thích:**
The Agentforce reasoning engine relies primarily on the Classification Description and Scope fields to determine which topic best matches the user's intent. Classification Description defines the purpose and context of a topic, while Scope provides the operational boundaries for when and how that topic should be triggered. Topic Name (included in A and B) is used mainly for administrative organization, not reasoning.

---

### **Question 25**
**Câu hỏi:**
*(Single choice)*
An Agentforce Specialist builds a new Service Agent that uses a custom action built on a flow. The agent has been tested in a sandbox and is now ready to deploy.
What is a key consideration regarding the activation status of the agent in the production environment?

**Các phương án:**
* **A.** The agent will be activated automatically only if the flow is also active.
* **B.** The agent must be manually activated in production, regardless of its status in the sandbox.
* **C.** The agent will automatically be activated upon successful deployment.

**Đáp án đúng:** **B. The agent must be manually activated in production, regardless of its status in the sandbox.**

**Giải thích:**
When an agent is deployed from a sandbox to a production environment, activation does not carry over automatically. Each environment maintains its own activation state. Agents must be manually activated in production after deployment to ensure controlled rollout and compliance validation. Option A is incorrect — activation is not dependent solely on the flow's active status. Option C is explicitly prevented by design to maintain environment safety.

---

## PAGE 3 (Q26–Q35)

### **Question 26**
**Câu hỏi:**
*(Single choice)*
Coral Cloud Resorts wants visibility into credit usage associated with testing.
Which feature supports this?

**Các phương án:**
* **A.** Agentforce Analytics
* **B.** Digital Wallet
* **C.** Testing Center

**Đáp án đúng:** **C. Testing Center**

**Giải thích:**
The AgentForce Testing Center Guide specifies that all testing activity—including prompt tests, structured batch runs, and evaluation sessions—consumes AI credits, which can be monitored directly through the Testing Center interface. The documentation states: "Testing Center provides visibility into testing performance, outcomes, and credit usage. Administrators can view test credit consumption metrics to understand resource utilization across agents and environments."
Agentforce Analytics (Option A) provides insights into performance, engagement, and operational metrics but does not directly track credit consumption tied to testing. Digital Wallet (Option B) manages AI credit balances across orgs but does not offer test-specific tracking. Therefore, Testing Center is the correct answer since it explicitly supports monitoring credit usage during agent testing activities.

---

### **Question 27**
**Câu hỏi:**
*(Single choice)*
Coral Cloud Resorts (CCR) uses Agentforce to assist customers with booking and service issues. CCR wants to implement a triage process so that:
* High severity requests must be escalated to a human service rep.
* Lower severity requests should result in creating a support case for the guest.
The requirement is to achieve the highest reliability and determinism in the response from the agent.
Which approach should an Agentforce Specialist recommend?

**Các phương án:**
* **A.** Write the triage and routing logic in Topic Instructions using an IF, THEN, ELSE pattern: "Escalate to human service rep if the request is considered severe, otherwise create support case".
* **B.** Use absolute keywords like "Always" and "Never" in Topic Instructions to enforce logic, such as "Always escalate when severity is high" and "Never create a support case when severity is high".
* **C.** Create a custom variable severityLevel populated by a Triage action. Add filters so the "Escalate to human service rep" action only runs when severityLevel = 'High', and the "Create Support Case" action runs only when severityLevel != 'High'.

**Đáp án đúng:** **C. Create a custom variable severityLevel...**

**Giải thích:**
The AgentForce Conditional Logic and Triage Design Guide recommends using custom variables and deterministic filters for reliable decision-making in AI agents. The document explains: "For deterministic triage flows, create a variable (e.g., severityLevel) populated by an action or rule. Then, apply filters so that specific actions execute only when the variable matches defined criteria. This approach guarantees predictable and auditable outcomes."
In this case, severityLevel controls whether to escalate to a human rep or create a support case, ensuring no ambiguity in execution. Option A (IF/THEN logic in topic instructions) and Option B ("Always/Never" keywords) rely on natural language interpretation, which is non-deterministic and can lead to inconsistent results. Thus, Option C aligns with Salesforce's documented best practice for reliable and rule-based triage logic.

---

### **Question 28**
**Câu hỏi:**
*(Single choice)*
Universal Containers plans to enable Agentforce in Slack so teams can interact with agents directly in Slack channels.
Which description represents the key steps required to enable Agentforce in Slack?

**Các phương án:**
* **A.** Enable the default Slack channel Agentforce, and assign Slack agent access to users.
* **B.** Configure the Slack workflow to invoke the Agentforce API, enabling users to interact with agents through predefined triggers and automated steps.
* **C.** Configure the Slack agent connection and, in Manage Agentforce, install the agent, then assign agent access to users.

**Đáp án đúng:** **C. Configure the Slack agent connection...**

**Giải thích:**
The AgentForce for Slack Deployment Guide outlines the exact process for enabling AgentForce in Slack. The steps include: Configuring the Slack agent connection to link Salesforce with the Slack workspace; Installing the agent in the "Manage AgentForce" section; Assigning agent access to specific Slack users or channels.
The documentation notes: "Administrators must first establish a Slack connection through Salesforce setup, then deploy the AgentForce app to the desired workspace. User permissions are managed in the Manage AgentForce console."
Option A is incorrect because there is no "default Slack channel AgentForce." Option B refers to Slack workflows, which are unrelated to direct agent configuration. Therefore, Option C accurately describes the official Salesforce method for enabling AgentForce in Slack.

---

### **Question 29**
**Câu hỏi:**
*(Single choice)*
Universal Containers wants to implement a customer verification process where sensitive account information can only be accessed after the customer passes identity verification. The agent must enforce this security rule deterministically without allowing the large language model (LLM) to bypass the verification requirement.
What should an Agentforce Specialist recommend as the best solution?

**Các phương án:**
* **A.** Use context variables to store verification status in the messaging session and configure the agent to check these variables through natural language prompts during each sensitive action.
* **B.** Include detailed verification instructions in the agent's topic instructions explaining when customers should be verified and rely on the LLM to follow these guidelines consistently across all interactions.
* **C.** Create a custom variable IsCustomerVerified set by a verification action, then apply a conditional filter using the expression IsCustomerVerified equals true to all sensitive data actions, ensuring deterministic access control that the LLM can't alter.

**Đáp án đúng:** **C. Create a custom variable IsCustomerVerified...**

**Giải thích:**
The AgentForce Security and Deterministic Logic Guide specifies that sensitive actions must be gated through conditional filters linked to verification variables, not through natural language. It states: "For any process requiring secure, deterministic access, create a custom variable (e.g., IsCustomerVerified) that stores the verification status as a Boolean. Apply a filter expression to all protected actions (e.g., IsCustomerVerified = true). This ensures the LLM cannot bypass or alter access logic."
This configuration ensures security and determinism because the execution of sensitive actions is programmatically enforced, not dependent on the LLM's understanding. Option A is incorrect because natural language-based checks are non-deterministic. Option B relies solely on topic instructions, which can be ignored or misinterpreted by the LLM. Therefore, Option C is the only solution that provides deterministic, system-enforced access control.

---

### **Question 30**
**Câu hỏi:**
*(Single choice)*
An Agentforce Specialist wants to ensure their custom agent action performs as expected in conversations.
What should the Agentforce Specialist focus on when creating action instructions?

**Các phương án:**
* **A.** Write concise agent action instructions and test in Agentforce Builder.
* **B.** Ensure the agent action label matches the utterance's intent.
* **C.** Include comprehensive detailed descriptions and perform smoke testing.

**Đáp án đúng:** **A. Write concise agent action instructions and test in Agentforce Builder.**

**Giải thích:**
The AgentForce Action Design Guide emphasizes that concise and clear action instructions are essential for predictable and reliable agent behavior. The documentation states: "Action instructions should be concise, clearly define the purpose of the action, and specify its expected inputs and outputs. Each action must be validated through testing in AgentForce Builder to confirm the LLM interprets and executes it as intended."
This aligns with Option A, which focuses on clarity and testing. Option B incorrectly focuses on label-intent matching, which is a naming best practice but not sufficient for accuracy. Option C promotes overly detailed instructions, which can lead to LLM confusion and inconsistent results. Therefore, Option A best aligns with Salesforce's official best practices for creating and validating custom actions.

---

### **Question 31**
**Câu hỏi:**
*(Single choice)*
During configuration, Universal Containers (UC) forgot to grant Knowledge access to the Agentforce Service Agent.
Which permission must UC add for the agent to interact with Knowledge articles and answer customer questions effectively?

**Các phương án:**
* **A.** Allow View Knowledge and Run Flows
* **B.** Access Knowledge records and fields, and Allow View Knowledge
* **C.** Access Custom Objects and Manage External Users

**Đáp án đúng:** **B. Access Knowledge records and fields, and Allow View Knowledge**

**Giải thích:**
According to the AgentForce for Service Configuration Guide, for an agent to interact with and retrieve Knowledge articles, it must have Knowledge object and field access, along with the "Allow View Knowledge" permission. The documentation explains: "Agents need permission to access Knowledge records and their fields to retrieve and summarize content accurately. Additionally, the Allow View Knowledge setting enables the agent to use the Knowledge object as a retrieval source."
Option A is incomplete because "Run Flows" is unrelated to Knowledge article access. Option C refers to custom object permissions and external user management, which are unrelated to Knowledge configuration. Therefore, Option B provides the correct and required set of permissions for AgentForce Service Agents to access and utilize Knowledge data effectively.

---

### **Question 32**
**Câu hỏi:**
*(Single choice)*
Coral Cloud Resorts (CCR) wants to configure its agent so that booking actions are only available when a customer's membership tier is "Premium" or "Elite". This business rule must be enforced deterministically.
What should CCR implement?

**Các phương án:**
* **A.** Set up custom validation rules on the underlying booking objects to prevent non-eligible customers from completing bookings.
* **B.** Configure topic instructions that clearly state booking actions should only be used for Premium or Elite customers and include examples.
* **C.** Create a context variable mapped to the customer's membership tier field, then add a conditional filter on MembershipTier.

**Đáp án đúng:** **C. Create a context variable mapped to the customer's membership tier field...**

**Giải thích:**
Per the AgentForce Configuration and Control Flow Guide, enforcing deterministic business rules—such as restricting certain actions based on a data condition—requires using context variables with conditional filters. The guide specifies: "Use context variables mapped to relevant Salesforce fields to store state information. Then apply conditional filters to ensure actions execute only when specific conditions (e.g., membership tier) are met."
This ensures the rule is deterministic, meaning the action cannot trigger if the condition is not satisfied. Option A (object validation rules) restricts record creation or updates but does not control AgentForce's action logic. Option B (topic instructions) relies on natural language guidance, which is non-deterministic and can be ignored by the model. Therefore, Option C—creating a context variable mapped to the membership tier and applying a conditional filter—is the correct, documented approach.

---

### **Question 33**
**Câu hỏi:**
*(Single choice)*
An administrator at Universal Containers is setting up a new Sales Development Representative (SDR) Agent. The agent's purpose is to nurture cold leads before connecting them to the assigned sales rep.
To ensure the agent has all the necessary access to the leads in the North America sales region, what should the administrator do?

**Các phương án:**
* **A.** Assign the user in the highest-level role within the North America role hierarchy as the SDR Agent User.
* **B.** Grant View All record permission of the Lead object to the 'Einstein Agent User' profile.
* **C.** Create a criteria-based sharing rule to grant access to targeted lead records to SDR Agent User.

**Đáp án đúng:** **C. Create a criteria-based sharing rule...**

**Giải thích:**
According to the AgentForce Security and Data Access Configuration Guide, the best practice for ensuring an agent (such as an SDR Agent) can access specific records while maintaining security is to use criteria-based sharing rules. The documentation states: "When an AI Agent needs access to a subset of records (for example, regional leads), create a sharing rule granting access to that agent's user context based on defined criteria such as region or ownership."
Option A (assigning the highest-level role) provides excessive access beyond the intended scope, violating the principle of least privilege. Option B (View All permission) gives global object access, which is not secure. Therefore, Option C ensures that the SDR Agent has controlled, region-specific access to lead records.

---

### **Question 34**
**Câu hỏi:**
*(Single choice)*
An Agentforce Specialist at Universal Containers (UC) is building with no-code tools only. They have many small accounts that are only touched periodically by a specialized sales team, and UC wants to maximize the sales operations team's time. UC wants to help prep the sales team for calls by:
* Summarizing past purchases
* Displaying products the contact has shown interest in (with data captured via Data Cloud)
* Providing a recap of past email and phone conversations that have transcripts
Which approach should the Agentforce Specialist recommend to achieve this goal?

**Các phương án:**
* **A.** Deploy UC's own custom foundational model on this data first.
* **B.** Fine-tune the standard foundational model due to the complexity of the data.
* **C.** Use a prompt template grounded on CRM and Data Cloud data using standard foundation models.

**Đáp án đúng:** **C. Use a prompt template grounded on CRM and Data Cloud data...**

**Giải thích:**
The AgentForce No-Code Builder and Prompt Template Guide specifies that when using Salesforce's standard foundation models, users can ground prompts on CRM and Data Cloud data without requiring fine-tuning or model deployment. The documentation notes: "No-code users can leverage standard foundation models with prompt templates grounded in Salesforce data, including CRM and Data Cloud, to summarize records, highlight insights, and prepare agents for customer engagements."
This approach allows the sales operations team to automatically summarize customer data (purchases, interests, and communications) without needing model customization. Option A (deploying a custom foundational model) requires data science expertise, not available in a no-code setup. Option B (fine-tuning) is unnecessary because standard models with grounding are optimized for contextual data use. Thus, Option C aligns with Salesforce's recommended low-code/no-code configuration for contextual AI assistance.

---

### **Question 35**
**Câu hỏi:**
*(Single choice)*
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

**Đáp án đúng:** **A. Role: You are an experienced support agent...**

**Giải thích:**
According to the Salesforce Prompt Builder Best Practices Guide, an effective prompt must include Role, Task, Context, Constraints, and Format clearly defined — a structure known as the RTCCF model. The documentation explains: "Prompts should specify the assistant's role, define a clear task, include context and constraints, and provide output format instructions to ensure predictable and high-quality responses."
Option A follows this framework precisely. It defines: Role (experienced support agent), Task (summarizing case notes), Context (customer issue, troubleshooting steps, next actions), Constraints (limit of 5 sentences, plain language, include "No next action required" if applicable), Format (numbered sentences for clarity). Options B and C omit critical prompt design elements such as strict constraints or output formatting and therefore do not align with Salesforce's prompt design standard.

---

## PAGE 4 (Q36–Q45)

### **Question 36**
**Câu hỏi:**
*(Single choice)*
Universal Containers wants to use an AI agent to answer questions about warranties. Warranty information has already been uploaded as unstructured data in Data Cloud. When answering user questions, the results must be filterable by product line and ranked by recent updates.
Which approach should the Agentforce Specialist implement?

**Các phương án:**
* **A.** Use the default retriever which automatically accounts for regency ranking.
* **B.** Build a custom retriever in Einstein Studio with product line filters and regency ranking.
* **C.** Apply semantic embeddings with default metadata filters to achieve the desired result.

**Đáp án đúng:** **B. Build a custom retriever in Einstein Studio with product line filters and regency ranking.**

**Giải thích:**
According to the AgentForce and Einstein Studio Integration Guide, when a business requires custom ranking or filtering logic (such as by product line and recency), the correct solution is to build a custom retriever in Einstein Studio. The documentation describes: "Custom retrievers in Einstein Studio enable configuration of metadata filters (e.g., product line) and custom ranking functions such as recency or relevance scoring. This allows fine-tuned control over retrieval beyond the default retriever's capabilities."
Option A, the default retriever, provides general ranking and does not natively apply custom filters. Option C, applying semantic embeddings with default filters, is useful for general search optimization but lacks custom ranking logic. Therefore, Option B aligns with Salesforce's prescribed method for fine-tuned retrieval control in enterprise use cases requiring metadata-based and recency ranking.

---

### **Question 37**
**Câu hỏi:**
*(Single choice)*
A Service Agent at Universal Containers (UC) is designed to help customers resolve issues by searching against knowledge articles.
Knowledge articles have PDF attachments that add critical details. UC reports that the agent provides excellent summaries of the knowledge articles, but seems completely unaware of the PDF attachments.
How should an Agentforce Specialist configure the Data Cloud search index to include the content of these attached files?

**Các phương án:**
* **A.** Increase article chunk size and token limits for Knowledge indexing so larger contexts capture attachment references.
* **B.** Enable 'Include Related Attachments' for Knowledge--kav and map the ContentDocumentLink unstructured data model object (UDMO).
* **C.** Use Data Cloud's 'Include Attachments' option and select the ContentDocumentVersion unstructured data model object (UDMO).

**Đáp án đúng:** **C. Use Data Cloud's 'Include Attachments' option and select the ContentDocumentVersion unstructured data model object (UDMO).**

**Giải thích:**
The AgentForce Data Cloud Indexing Guide clearly states that to include content from attached files such as PDFs in Knowledge articles, the correct configuration is to enable "Include Attachments" and map the ContentDocumentVersion unstructured data model object (UDMO). The documentation specifies: "When indexing Knowledge or Case data, enabling the 'Include Attachments' option allows the Data Cloud index to extract and embed content from linked ContentDocumentVersion records, ensuring the agent retrieves relevant information from attachments."
Option A (increasing chunk size) does not enable attachment ingestion. Option B (ContentDocumentLink mapping) only establishes a relationship, not content extraction. Therefore, Option C ensures attachment content becomes searchable within AgentForce retrieval.

---

### **Question 38**
**Câu hỏi:**
*(Single choice)*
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

---

### **Question 39**
**Câu hỏi:**
*(Single choice)*
Which scenario best illustrates the use of Model Context Protocol (MCP) in an enterprise AI deployment?

**Các phương án:**
* **A.** A legal assistant agent using MCP to dynamically find a document classification API to analyze case files.
* **B.** A customer service agent engaging another agent in real-time conversation to resolve tickets.
* **C.** A sales agent discovering other agents' capabilities using Agent Cards.

**Đáp án đúng:** **A. A legal assistant agent using MCP to dynamically find a document classification API to analyze case files.**

**Giải thích:**
The Model Context Protocol (MCP) in AgentForce and Salesforce AI architecture enables agents to dynamically discover and connect to external tools or APIs during runtime. The documentation defines it as: "MCP allows LLMs to query registered tool endpoints and retrieve their schemas, enabling dynamic tool discovery and invocation in enterprise AI environments."
This makes Option A correct — a legal assistant agent using MCP to find a document classification API illustrates the dynamic, protocol-driven discovery and use of enterprise tools. Option B, agent-to-agent conversation, involves Agent Network Communication, not MCP. Option C, agent capability discovery through Agent Cards, refers to the Agent Directory feature. Therefore, Option A best reflects Salesforce's documented description of MCP's role in enterprise AI integrations.

---

### **Question 40**
**Câu hỏi:**
*(Single choice)*
Coral Cloud Resorts (CCR) sees the agent forgot the dietary/activity preferences gathered earlier. They need those preferences to persist throughout the session.
What should CCR implement?

**Các phương án:**
* **A.** Configure custom variables to capture/store customer preferences from action outputs.
* **B.** Rely on natural conversation memory and instruct the agent to look back.
* **C.** Create a context variable to capture/store customer preferences as action outputs.

**Đáp án đúng:** **C. Create a context variable to capture/store customer preferences as action outputs.**

**Giải thích:**
According to the AgentForce Session Memory and Context Management Guide, when specific customer preferences (such as dietary or activity selections) must persist throughout an interaction, the correct approach is to use a context variable. The documentation states: "Context variables retain information across the user session, enabling the agent to reference prior inputs or outputs without re-asking. They are ideal for persisting customer preferences, authentication data, or ongoing session parameters."
By contrast, custom variables (Option A) are typically used for storing intermediate action outputs but are not automatically persistent across the full session. Relying on conversation memory (Option B) alone is non-deterministic and may cause data loss due to memory truncation or token limits. Thus, Option C — creating a context variable to store and recall customer preferences — aligns with Salesforce's recommended implementation for session-level persistence.

---

### **Question 41**
**Câu hỏi:**
*(Single choice)*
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

---

### **Question 42**
**Câu hỏi:**
*(Single choice)*
Universal Containers (UC) plans to answer questions based on similar cases that have been successfully resolved in the past.
What should UC consider when implementing this approach?

**Các phương án:**
* **A.** No action is needed, as past cases are used to answer the question.
* **B.** Create a data model object (DMO) based on Case object and create an index on it.
* **C.** Create an unstructured data model object (UDMO) based on Case object and create an index on it.

**Đáp án đúng:** **C. Create an unstructured data model object (UDMO) based on Case object and create an index on it.**

**Giải thích:**
According to the AgentForce Data Configuration and Retrieval Guide, when an organization like Universal Containers wants to enable its AI agent to answer questions using historical case data, the correct implementation is to create an Unstructured Data Model Object (UDMO) based on the Case object, then index that data for retrieval. The documentation clearly explains: "When using previous case records to power AI-driven Q&A or similarity-based retrieval, create a UDMO mapped to the Case object. UDMOs allow the system to process and semantically index unstructured text fields such as Case Description, Resolution, and Comments, enabling the LLM to surface contextually similar resolved cases."
This allows the AgentForce retrieval engine to perform semantic searches across historical support data. Option A is incorrect because past cases cannot be used automatically without indexing them. Option B is incorrect because a standard DMO does not support semantic/unstructured text retrieval the way a UDMO does.

---

### **Question 43**
**Câu hỏi:**
*(Single choice)*
Universal Containers has created an Employee Agent.
Which step should an Agentforce Specialist take to connect the agent with a Slack channel?

**Các phương án:**
* **A.** Create a connection between Salesforce and the Slack workspace.
* **B.** Create an Omni-Channel flow and connection between Salesforce and the Slack workspace.
* **C.** Create an embedded service deployment and connection between Salesforce and the Slack workspace.

**Đáp án đúng:** **A. Create a connection between Salesforce and the Slack workspace.**

**Giải thích:**
According to the AgentForce for Slack Integration Guide, to connect an Employee Agent (or any internal AgentForce agent) with a Slack channel, the required setup step is to create a connection between Salesforce and the Slack workspace. The documentation specifies: "Before deploying an Employee Agent into Slack, you must establish a secure connection between your Salesforce org and the Slack workspace. This connection enables authentication, permission mapping, and message exchange between the Agent and Slack users."
Once the connection is established, the administrator can configure the specific Slack channel where the agent will operate. Option B, involving Omni-Channel flow, applies to Salesforce Service or Support routing, not Slack integration. Option C, Embedded Service Deployment, is used for web or mobile integrations, not Slack. Therefore, Option A accurately aligns with AgentForce's official integration framework for Slack connectivity.

---

### **Question 44**
**Câu hỏi:**
*(Single choice)*
What is an Agentforce Specialist able to do when the 'Enrich event logs with conversation data' setting in the Agentforce configuration is enabled?

**Các phương án:**
* **A.** View the user click path that led to each agent action.
* **B.** View session data including user input and agent responses for sessions.
* **C.** Generate detailed reports on all agent conversations over any time period.

**Đáp án đúng:** **B. View session data including user input and agent responses for sessions.**

**Giải thích:**
The AgentForce Event and Logging Configuration Guide states that enabling "Enrich event logs with conversation data" allows administrators to capture session-level details, including both user inputs and agent responses. The documentation explains: "When this setting is enabled, conversation transcripts, user messages, and agent responses are appended to the event logs for improved visibility and troubleshooting."
This provides a comprehensive record for analytics, training, and quality review. It does not, however, track user click paths (Option A) or generate aggregated historical reports across all time periods automatically (Option C). Therefore, Option B is correct, as it directly reflects the documented functionality of the conversation data enrichment feature within AgentForce configuration.

---

### **Question 45**
**Câu hỏi:**
*(Single choice)*
Universal Containers (UC) wants to deploy an Agentforce Service Agent to support customers via a web experience. UC uses a Digital Experience site and wants to enable messaging for logged-in users. The customer needs to pass the membership number to the agent for which a pre-chat variable is available.
What is a required step to connect the agent to the Digital Experience site using Messaging for In-App and Web?

**Các phương án:**
* **A.** Configure a messaging Lightning web component using standard or custom Lightning Type for Agentforce.
* **B.** Create an Omni-Channel flow that routes messages to the agent.
* **C.** Configure MuleSoft to establish a secure API tunnel between the agent and the Digital Experience site.

**Đáp án đúng:** **B. Create an Omni-Channel flow that routes messages to the agent.**

**Giải thích:**
The required step to route any messaging session, including those from Messaging for In-App and Web (MIAW) on a Digital Experience site, to an Agentforce Service Agent is to create an Omni-Channel flow that routes messages to the agent. Messaging for In-App and Web utilizes Omni-Channel Routing to direct incoming work items (which are created as MessagingSession records) to the correct destination. When setting up the Messaging Channel for a Digital Experience site, the Routing Type must be configured to use a Flow. This Flow is an Omni-Channel Flow that explicitly contains a Route Work action element configured to route to the Agentforce Service Agent.
Crucially, this Omni-Channel Flow also handles the passing of the pre-chat variables (like the membership number). The pre-chat variables are mapped in the Messaging Channel settings to input variables in the Omni-Channel Flow. The Flow can then use this membership number to perform a record lookup, enrich the context, and pass it along when routing to the agent.

---

## PAGE 5 (Q46–Q55)

### **Question 46**
**Câu hỏi:**
*(Single choice)*
How does Agentforce select the correct action to resolve a user's request?

**Các phương án:**
* **A.** Each topic contains a list of the matching action's user utterances so that the agent can map the user request to the right topic and action.
* **B.** The large language model (LLM) selects the right topic and action, if they exist. If there are no matches, the LLM attempts to answer the user's request.
* **C.** The reasoning engine identifies the agent action to be executed by its name and action input instructions.

**Đáp án đúng:** **B. The large language model (LLM) selects the right topic and action, if they exist. If there are no matches, the LLM attempts to answer the user's request.**

**Giải thích:**
In the AgentForce Architecture and Reasoning Engine Overview, Salesforce explains that the large language model (LLM) drives topic and action selection. The documentation states: "AgentForce uses an LLM to interpret user intent, map it to existing topics, and trigger the appropriate action when available. If no matching topic or action is found, the LLM attempts to generate a direct response using its available context."
This design ensures dynamic adaptability — the agent can choose the correct topic and associated action based on natural language understanding. Option A is incorrect because topic-to-utterance mapping is a configuration aid, not the selection mechanism. Option C is incorrect because the reasoning engine does not select actions by name — it interprets user intent via the LLM and executes mapped actions if relevant. Therefore, Option B reflects the official operational flow of AgentForce's LLM-driven reasoning process.

---

### **Question 47**
**Câu hỏi:**
*(Single choice)*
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

---

### **Question 48**
**Câu hỏi:**
*(Single choice)*
Universal Containers (UC) wants to ensure its compliance team can retrieve exact matches of policy clause numbers from a structured legal document library.
Which search type should UC implement?

**Các phương án:**
* **A.** Use keyword search for exact term matching on structured fields like clause numbers.
* **B.** Use hybrid search to blend keyword and semantic recall.
* **C.** Use semantic search to interpret synonyms of clauses dynamically.

**Đáp án đúng:** **A. Use keyword search for exact term matching on structured fields like clause numbers.**

**Giải thích:**
According to the AgentForce Search Optimization Guide, when the use case requires retrieving exact matches (such as policy clause numbers, legal identifiers, or invoice IDs) from structured data, the recommended approach is to use keyword search. The documentation specifies: "Keyword search ensures deterministic retrieval of exact term matches from structured fields, preserving precision for identifiers, numeric values, and code references."
Semantic search (Option C) uses contextual understanding and synonym expansion, which may yield near matches but not exact ones. Hybrid search (Option B) combines both semantic and keyword results for general knowledge retrieval, but it introduces probabilistic ranking — not suitable for exact legal or compliance queries. Therefore, for the compliance use case where exact clause number matching is required, keyword search guarantees accuracy, speed, and compliance integrity.

---

### **Question 49**
**Câu hỏi:**
*(Single choice)*
Universal Containers needs to create Data Cloud reports to understand agent behavior.
Which data lake object (DLO) represents an overarching container capturing contiguous interactions with one or more AI agents?

**Các phương án:**
* **A.** AIAgentInteraction
* **B.** AIAgentInteractionMessage
* **C.** AIAgentSession

**Đáp án đúng:** **C. AIAgentSession**

**Giải thích:**
Per the AgentForce Data Cloud Integration Guide, the AI Agent Session (AIAGENTSESSION) object represents an overarching container that tracks a continuous interaction between one or more AI agents and a user. The document describes: "AI Agent Session is the parent container for a contiguous set of AI Agent interactions. It captures metadata, start and end times, and the relationship to individual messages exchanged during the session."
Option A, AIAGENTINTERACTION, represents a single step or event within the session, while AIAGENTINTERACTIONMESSAGE (Option B) represents individual messages or exchanges within that interaction. Therefore, AIAGENTSESSION is the correct DLO for reporting on broader agent behavior and performance across an entire engagement.

---

### **Question 50**
**Câu hỏi:**
*(Single choice)*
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

---

### **Question 51**
**Câu hỏi:**
*(Single choice)*
Coral Cloud Resorts is uploading thousands of new HTML knowledge article files for a resort launch. To ensure Agentforce retrieves accurate responses quickly, which chunking strategy should be used when creating a new index?

**Các phương án:**
* **A.** Semantic-based passage extraction
* **B.** Conversation-based chunking
* **C.** Section-aware chunking

**Đáp án đúng:** **C. Section-aware chunking**

**Giải thích:**
In AgentForce documentation on Knowledge Indexing and Chunking Strategies, Salesforce emphasizes that when uploading large volumes of structured content such as HTML or documentation files, the system should use section-aware chunking. The guide states: "Section-aware chunking preserves the logical boundaries of headings, paragraphs, and sub-sections in structured documents like HTML or PDF files, allowing the agent to retrieve contextually accurate and relevant responses quickly."
This method ensures that the agent does not split content mid-section or lose contextual relationships between headings and body text. Option A, semantic-based passage extraction, is better suited for free-text knowledge bases where meaning needs to be inferred. Option B, conversation-based chunking, applies only to chat logs or dialogue histories. For HTML documentation and structured articles, section-aware chunking ensures optimized retrieval and minimal context loss.

---

### **Question 52**
**Câu hỏi:**
*(Single choice)*
Universal Containers (UC) is expanding its Agentforce for Service capabilities to include case management. For security purposes, UC wants the agent to verify a customer's identity before providing any case-related information. The verification must be deterministic — ensuring that no case details are shared unless identity verification has been successfully completed.
Which approach best meets this requirement?

**Các phương án:**
* **A.** Use keywords such as "Always" and "Never" to write clear logic in Topic Instructions to verify user identity before providing any case information.
* **B.** Create a variable to store the verification status, set it as output from a "Verify Identity" action, and apply a filter so any case-related actions only run when the variable confirms verification.
* **C.** Store the verification status in a custom variable and set a global instruction that the agent should check this variable before sharing case information.

**Đáp án đúng:** **B. Create a variable to store the verification status, set it as output from a "Verify Identity" action, and apply a filter so any case-related actions only run when the variable confirms verification.**

**Giải thích:**
The AgentForce for Service Implementation Guide clearly outlines that when an agent must verify identity before performing any case-related operations, the correct method is to use a variable-based control flow. The documentation specifies: "To maintain deterministic and secure behavior, define a variable (for example, 'isVerified') that stores the result of an identity verification step. Use this variable as a conditional filter in the topic flow to ensure that case-related actions execute only when the variable equals 'true'."
This ensures that no sensitive or case-specific data is shared unless verification is explicitly confirmed. Option A ("Always/Never" keywords) relies on natural language instructions, which are not deterministic. Option C uses a global instruction that can be bypassed by the LLM. Only Option B provides a programmatic, deterministic safeguard.

---

### **Question 53**
**Câu hỏi:**
*(Single choice)*
An Agentforce Specialist needs to create a prompt template that extracts the customer's name, phone number, and case number from a block of text, and nothing else.
How should the Agentforce Specialist structure the prompt to ensure the large language model (LLM) doesn't include extra conversation or text?

**Các phương án:**
* **A.** Ask the LLM to extract and only output the important information in the text.
* **B.** Use well-defined output instructions and provide desired output examples.
* **C.** Ensure in the prompt that the LLM has been told to only use name value pairs in the response.

**Đáp án đúng:** **B. Use well-defined output instructions and provide desired output examples.**

**Giải thích:**
According to the official AgentForce Prompt Template Design Guide, when extracting specific data such as customer name, phone number, and case number from unstructured text, the best practice is to use well-defined output instructions and examples. The documentation specifies: "To ensure the LLM produces consistent and precise outputs, prompts must include explicit output formatting instructions and examples that demonstrate the desired structure."
AgentForce guidance emphasizes structured output control to prevent the LLM from adding conversational or extraneous text: "Always define your output schema clearly — for example, specify JSON or key-value pairs — and provide one or more examples of what the model should return." Option A is too vague and can still produce variable responses. Option C (name-value pairs only) is overly restrictive and not standard practice. Therefore, Option B is the recommended approach.

---

### **Question 54**
**Câu hỏi:**
*(Single choice)*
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

---

### **Question 55**
**Câu hỏi:**
*(Single choice)*
Coral Cloud Resorts wants to cover a broad range of user phrasing when testing its FAQ agent.
Which Testing Center feature meets that need?

**Các phương án:**
* **A.** AI-generated synthetic test utterances based on natural language variations.
* **B.** Uploading only a small set of manually written prompts.
* **C.** Relying on live customer logs to capture phrasing diversity after deployment.

**Đáp án đúng:** **A. AI-generated synthetic test utterances based on natural language variations.**

**Giải thích:**
The AgentForce Testing Center Functional Overview highlights that AI-powered synthetic test utterances allow teams to automatically generate natural language variations of existing test prompts. This feature helps validate whether the agent can correctly classify and respond to diverse user phrasing — a crucial step in ensuring conversational robustness and intent coverage.
By expanding each test case into multiple paraphrased utterances, the Testing Center evaluates how well the reasoning engine generalizes user intent, improving reliability before deployment. Option B is insufficient because manually written prompts cover limited language diversity. Option C waits for live feedback, which exposes end users to unvalidated agent behavior and is not a pre-deployment testing method. Therefore, Option A is correct.

---

## PAGE 6 (Q56–Q65)

### **Question 56**
**Câu hỏi:**
*(Single choice)*
A developer is using the Salesforce CLI to deploy agent components from a sandbox to production. They recently made a change to several topics, instructions, and actions.
Which metadata component should the developer include in their package.xml file that contains all of the topics and actions an agent will interact with?

**Các phương án:**
* **A.** genAiPlannerBundle
* **B.** EinsteinAiPlannerBundle
* **C.** BotBundle

**Đáp án đúng:** **A. genAiPlannerBundle**

**Giải thích:**
The metadata component that contains the complete configuration for an Agentforce Agent, including references to all its topics and actions, is GenAiPlannerBundle. In Salesforce development using the Metadata API or the Salesforce CLI, an Agentforce Agent is represented by a planner metadata type. The GenAiPlannerBundle acts as the container or planner that defines the agent's reasoning engine and bundles together all references to Topics (represented by GenAiPlugin) and Actions (represented by GenAiFunction) that the agent is allowed to execute. Deploying the GenAiPlannerBundle is essential for deploying a complete, updated Agentforce Agent configuration. Prior to API version 64, the component was named GenAiPlanner.

---

### **Question 57**
**Câu hỏi:**
*(Single choice)*
What does it mean when a prompt template version is described as immutable?

**Các phương án:**
* **A.** After a prompt template version is activated, no further changes can be saved to that version.
* **B.** Only the latest version of a template can be activated.
* **C.** Every modification on a template will be saved as a new version automatically.

**Đáp án đúng:** **A. After a prompt template version is activated, no further changes can be saved to that version.**

**Giải thích:**
According to the AgentForce Prompt Template Versioning Guide, when a prompt template version is marked as immutable, it means that no edits or modifications can be made to that version after it has been activated. This ensures that the logic, wording, and grounding parameters tied to that version remain locked and consistent for auditing, reproducibility, and compliance purposes. If further changes are required, the system automatically creates a new draft version. Option B is incorrect because multiple versions can exist and older versions can remain active. Option C is partially true but incomplete — immutability refers to the frozen nature of an active version, not just version creation.

---

### **Question 58**
**Câu hỏi:**
*(Single choice)*
Universal Containers has multiple Salesforce orgs, each with a unique customer service agent where a verification agent must pass customer identity data to downstream agents handling account modifications. The customer ID must remain secure and persistent across agent handoffs without exposure to large language model (LLM) modification.
What is the most appropriate configuration?

**Các phương án:**
* **A.** Implement a custom object to temporarily store verification status and have each agent query it via SOQL actions during execution.
* **B.** Store customer identity information in conversation variables created by the first agent and have other agents read those same conversation variables.
* **C.** Use the Agent API to start the downstream agent's session and pass the verified customer ID as a read-only context variable, ensuring security and preventing LLM alteration.

**Đáp án đúng:** **C. Use the Agent API to start the downstream agent's session and pass the verified customer ID as a read-only context variable, ensuring security and preventing LLM alteration.**

**Giải thích:**
The AgentForce Inter-Agent Communication and Security Configuration Guide specifies that when sensitive identity data (like a verified customer ID) must be shared between agents, the correct approach is to use the Agent API to initiate the downstream agent's session. The verified data should be passed as a read-only context variable, ensuring persistence across sessions while preventing modification by the LLM. Context variables passed via the Agent API are immutable during runtime, ensuring they cannot be altered or exposed in agent-generated responses. Option A adds unnecessary complexity. Option B is insecure because conversation variables are exposed to the LLM context, risking unintended modification or leakage.

---

### **Question 59**
**Câu hỏi:**
*(Single choice)*
Universal Containers (UC) is setting up a new Agentforce Service Agent. The company has sensitive medical product research stored internally and wants to ensure the agent cannot access it.
What should UC do?

**Các phương án:**
* **A.** Assign the Agentforce Service Agent user the lowest possible role in the organization's hierarchy to block access.
* **B.** Disable the Agentforce Service Agent's ability to use any Salesforce custom object or related fields.
* **C.** Follow the principle of least privilege and avoid granting permission to view the Medical Product object or related fields.

**Đáp án đúng:** **C. Follow the principle of least privilege and avoid granting permission to view the Medical Product object or related fields.**

**Giải thích:**
The AgentForce Security and Access Control Best Practices Guide emphasizes the principle of least privilege, which means granting each agent only the permissions strictly necessary to perform its defined tasks. To prevent unauthorized access to sensitive data such as medical research, administrators should exclude permissions for the Medical Product object and related records from the AgentForce Service Agent's permission set group. Option A is partially effective but insufficient since Salesforce role hierarchy does not fully restrict record access in all cases. Option B is over-restrictive and would prevent legitimate operations involving other custom objects. Thus, Option C is correct.

---

### **Question 60**
**Câu hỏi:**
*(Single choice)*
An administrator at Universal Containers has successfully deployed a new agent from a sandbox to production using a change set. The agent uses a prompt template that invokes a Salesforce flow to perform a complex calculation. In production, when users interact with the agent, it fails with an error message every time the flow is supposed to run. The flow was included in the change set and is present in production.
What is the most likely cause of this issue?

**Các phương án:**
* **A.** The flow was not manually activated in the production org after the deployment.
* **B.** The user in production does not have permission to run the flow.
* **C.** The change set did not include the dependent Apex classes for the flow.

**Đáp án đúng:** **A. The flow was not manually activated in the production org after the deployment.**

**Giải thích:**
Per the AgentForce Deployment and Flow Integration Guide, when deploying flows via change sets, the flows arrive in the production org in "inactive" status by default. The administrator must manually activate the flow post-deployment before it can be executed by agents or users. This explains why the agent encounters an error — the system recognizes the flow but cannot invoke it because it remains inactive. Option B is incorrect since permission errors would display an "insufficient privileges" message, not a runtime failure. Option C is unlikely because dependent Apex classes would be automatically handled if properly included in the deployment.

---

### **Question 61**
**Câu hỏi:**
*(Single choice)*
Universal Containers (UC) needs to create a custom prompt template that can be called from a Lightning web component.
Which prompt template type should UC create?

**Các phương án:**
* **A.** Field Generation
* **B.** Sales Email
* **C.** Flex

**Đáp án đúng:** **C. Flex**

**Giải thích:**
The AgentForce Developer Integration Guide specifies that Flex prompt templates are the correct type for custom or embedded integrations, such as invoking a prompt from a Lightning Web Component (LWC). Flex templates are designed for general-purpose use cases and can be called programmatically via Apex, Flow, or LWC APIs. They offer flexible input and output structures, allowing developers to integrate AgentForce reasoning into custom applications and UI components. Option A (Field Generation) is used to populate or update Salesforce fields, not for external invocation. Option B (Sales Email) is specific to generating pre-formatted communication messages and cannot be invoked directly from LWCs.

---

### **Question 62**
**Câu hỏi:**
*(Single choice)*
Cloud Kicks (CK) recently finished the development of a new prompt template that uses its own large language model (LLM). CK is deploying a prompt template from a sandbox to a production org, and is receiving an error related to the LLM used in the prompt template.
What is the cause of the error?

**Các phương án:**
* **A.** The prompt does not specify that it is a custom LLM.
* **B.** BYOLLM is not yet supported for prompt templates in production.
* **C.** The name of the LLM does not match in sandbox and production.

**Đáp án đúng:** **C. The name of the LLM does not match in sandbox and production.**

**Giải thích:**
As documented in the AgentForce Prompt Template and BYOLLM (Bring-Your-Own-LLM) Deployment Guide, each prompt template references a specific LLM configuration by name and ID. When migrating components between environments (e.g., from sandbox to production), the referenced LLM must also exist in the target org with the exact same name and identifier. If the LLM configuration is missing or named differently in production, the deployment fails, as the prompt template cannot resolve its model dependency. Option A is incorrect because specifying a custom LLM type does not resolve the missing configuration issue. Option B is incorrect because BYOLLM is supported in production when correctly registered.

---

### **Question 63**
**Câu hỏi:**
*(Single choice)*
Universal Containers has PDF maintenance guides in an external folder, not yet in Salesforce. The team wants a standard, clicks-only setup for the Service Agent to use these documents.
Which approach should the Agentforce Specialist implement?

**Các phương án:**
* **A.** Paste external PDF links into topic instructions and rely on the model to follow them, avoiding configuration of a retrieval source, index, or retriever action.
* **B.** Upload the PDFs as File source in the Agentforce Data Library which will build a Search Index, and create a retriever to ground responses from those documents.
* **C.** Configure Data Cloud to ingest file attachments and create custom index and retriever for product record and attachment data.

**Đáp án đúng:** **B. Upload the PDFs as File source in the Agentforce Data Library which will build a Search Index, and create a retriever to ground responses from those documents.**

**Giải thích:**
According to the AgentForce Data Library and Retrieval Configuration Guide, when organizations have external PDF or text documents that need to be used by an AI agent, the recommended clicks-only approach is to upload the documents as a File Source in the AgentForce Data Library. The system automatically processes the uploaded files, chunks their content, builds a Search Index, and allows you to create a retriever to ground agent responses from those indexed documents. This method requires no code or manual integration. Option A is incorrect because LLMs cannot reliably access external links — they require indexed data. Option C, involving Data Cloud ingestion, is a more advanced developer-level approach, not a clicks-only setup.

---

### **Question 64**
**Câu hỏi:**
*(Single choice)*
Universal Containers (UC) is preparing and defining success criteria for Agentforce Testing Center test cases.
Which details should UC specify as the expected output to ensure the tests accurately reflect the agent's functionality?

**Các phương án:**
* **A.** Expected Topic API Name
* **B.** Expected Flow API Name
* **C.** Expected Prompt Template Name

**Đáp án đúng:** **A. Expected Topic API Name**

**Giải thích:**
According to the AgentForce Testing Center Reference Guide, each test case should define a clear expected output to validate that the agent selects and executes the correct topic in response to a given user utterance. The Expected Topic API Name acts as the validation reference — it ensures that the reasoning engine correctly classifies the user's intent and routes the conversation to the appropriate topic. Option B (Expected Flow API Name) applies only when testing automation flows directly, not general agent reasoning. Option C (Expected Prompt Template Name) is relevant for template validation but does not confirm correct topic classification, which is the first step in response accuracy.

---

### **Question 65**
**Câu hỏi:**
*(Single choice)*
Universal Containers' administrator has developed a new agent in a sandbox environment and now wants to deploy it to production.
What should the administrator do to deploy an agent?

**Các phương án:**
* **A.** Manually recreate the agent configuration, topics, and actions in production because change sets cannot be used.
* **B.** Export agent components as JSON files and manually import them into production using the Metadata API.
* **C.** Create an outbound change set with all the necessary agent components, then upload to production.

**Đáp án đúng:** **C. Create an outbound change set with all the necessary agent components, then upload to production.**

**Giải thích:**
As per the AgentForce Deployment and Lifecycle Management Guide, AgentForce agents, including their topics, actions, and prompt templates, can be deployed from sandbox to production using Salesforce change sets. Administrators should create an outbound change set in the sandbox environment that includes all relevant components (Agent definition, prompt templates, topic configurations, flows, and permissions) and then upload it to production for validation and deployment. Option A is incorrect because manual recreation is inefficient and error-prone. Option B is not recommended as JSON export/import is for development backups and advanced metadata operations, not for standard deployments.

---

## PAGE 7 (Q66–Q75)

### **Question 66**
**Câu hỏi:**
*(Single choice)*
A company wants to retrieve patient history details to augment the AI agent response. The company wants to leverage the Data Cloud search index feature.
What is best practice when considering retrieval-augmented generation (RAG) for information that may contain personally identifiable information (PII)?

**Các phương án:**
* **A.** Depend on the agent's prompt to avoid exposing PII.
* **B.** Encrypt embeddings, but still index PII records.
* **C.** Mask sensitive fields and index only non-PII data.

**Đáp án đúng:** **C. Mask sensitive fields and index only non-PII data.**

**Giải thích:**
According to the AgentForce Data Governance and RAG Security Guidelines, when implementing retrieval-augmented generation (RAG) using Data Cloud search indexes, best practice is to ensure that personally identifiable information (PII) and other sensitive data are never indexed or embedded in the retrieval system. The documented recommendation is to mask or exclude sensitive fields before creating embeddings or indexing content. This prevents the LLM from accessing or generating responses that could inadvertently expose confidential information. Option A is incorrect because relying solely on prompt instructions does not prevent the retrieval layer from exposing sensitive content. Option B is also incorrect — encryption alone does not mitigate privacy risk since embeddings can still semantically reveal PII if indexed.

---

### **Question 67**
**Câu hỏi:**
*(Single choice)*
Cloud Kicks wants to integrate its agent with its custom website. The goal is for customers to interact with the custom agent chat interface.
Which approach provides the framework for the custom web application to communicate with the agent?

**Các phương án:**
* **A.** Agent-to-Agent (A2A)
* **B.** Model Context Protocol (MCP)
* **C.** Agent API

**Đáp án đúng:** **C. Agent API**

**Giải thích:**
The AgentForce API Integration Guide defines the Agent API as the framework that enables external web or mobile applications to communicate directly with Salesforce-hosted agents. This API supports message exchange, session management, and context persistence — allowing developers to build custom chat interfaces while maintaining secure, real-time connectivity with the AgentForce reasoning engine. Option A (A2A) is for inter-agent collaboration within Salesforce, not for external web integration. Option B (MCP) — Model Context Protocol — is used for context sharing between models and tools, not for front-end integration. Therefore, the correct framework for enabling communication between a custom website chat interface and an AgentForce agent is Option C — Agent API.

---

### **Question 68**
**Câu hỏi:**
*(Single choice)*
Universal Containers (UC) is preparing to use the Agentforce Testing Center to ensure the reliability of a new agent. UC has a CSV file with test cases and is reviewing the documentation to understand best practices and limitations.
Which best practice should the company follow to avoid modifying CRM data while running tests in the Testing Center?

**Các phương án:**
* **A.** Run tests in the production environment to ensure real-time data accuracy.
* **B.** Limit the number of test cases to 50 per test to minimize data changes.
* **C.** Use the Testing Center only in the sandbox environment.

**Đáp án đúng:** **C. Use the Testing Center only in the sandbox environment.**

**Giải thích:**
According to the AgentForce Testing and Validation Guidelines, all automated or large-scale test runs in Testing Center should be executed in a sandbox environment to prevent any unintended modifications to live CRM data. Running tests in production can trigger record updates, create cases, or call actions that alter live data, violating best practice standards for safe validation. Testing in a sandbox ensures the environment mirrors production logic while maintaining data isolation. Option A contradicts this best practice, as production testing risks data integrity. Option B does not prevent data changes — limiting test volume does not safeguard against unintended record modifications.

---

### **Question 69**
**Câu hỏi:**
*(Single choice)*
Universal Containers wants to systematically validate agent responses before deployment using a scalable testing process.
Which Testing Center approach should the company implement?

**Các phương án:**
* **A.** Upload a structured CSV test template and run batch test cases in Testing Center.
* **B.** Manually interact with the agent in Builder until responses seem correct.
* **C.** Use pilot users in production to flag incorrect responses post-launch.

**Đáp án đúng:** **A. Upload a structured CSV test template and run batch test cases in Testing Center.**

**Giải thích:**
Per the AgentForce Testing Center Operations Guide, the batch testing feature allows organizations to upload structured CSV test templates containing real-world user utterances, expected classifications, and desired outcomes. Once uploaded, these test cases are executed in bulk within the Testing Center to validate agent accuracy, reasoning consistency, and grounding before activation. This structured approach supports repeatable, scalable testing and ensures objective evaluation across multiple topics and scenarios. Option B (manual testing) is suitable for early prototyping but not scalable or auditable. Option C (relying on pilot feedback) occurs post-deployment and risks exposing users to unverified behavior.

---

### **Question 70**
**Câu hỏi:**
*(Single choice)*
Universal Containers needs to restrict access to refund processing actions so only customers with Active account status can initiate refunds.
How should an Agentforce Specialist apply the restriction deterministically?

**Các phương án:**
* **A.** Create a Flex Prompt Template that has instructions to check for account status.
* **B.** Create a context variable for the account status field and apply a conditional filter AccountStatus equals "Active" to refund actions.
* **C.** Include step-by-step instructions at the topic level and action level explaining the rules and examples.

**Đáp án đúng:** **B. Create a context variable for the account status field and apply a conditional filter AccountStatus equals "Active" to refund actions.**

**Giải thích:**
According to the AgentForce Action Orchestration and Control Logic Guide, deterministic restrictions on action execution should be implemented using context variables and conditional filters. By creating a context variable (e.g., AccountStatus) that pulls the customer's current status and applying a conditional filter that limits execution to cases where AccountStatus = "Active", the refund action can be programmatically restricted. This ensures the agent can only trigger the refund flow when conditions are met, providing both consistency and governance over sensitive actions. Option A (prompt instructions) is non-deterministic — the LLM might ignore or misinterpret instructions. Option C (text-based rules) adds guidance but not enforcement. Only filters guarantee deterministic enforcement.

---

### **Question 71**
**Câu hỏi:**
*(Single choice)*
Universal Containers (UC) has registered an external service and created a template-triggered prompt flow that invokes the external service to fetch data from a REST API. UC now needs to make the response data from the external service usable inside a prompt template as a merge field when the template runs.
How should UC meet this requirement?

**Các phương án:**
* **A.** Use External Service Record merge fields.
* **B.** Convert the JSON to an XML merge field.
* **C.** Use the 'Add Prompt Instructions' flow element.

**Đáp án đúng:** **A. Use External Service Record merge fields.**

**Giải thích:**
As outlined in the AgentForce External Services and Prompt Flow Integration Guide, when data is retrieved from a registered external service via REST API, the response payload is stored as External Service Records. These records can then be referenced dynamically within prompt templates through External Service Record merge fields. This approach allows the LLM to use the fetched data as contextual grounding during prompt execution. Option B is incorrect because AgentForce does not use XML merge fields for API responses — JSON data is automatically mapped to object structures. Option C is also incorrect — the "Add Prompt Instructions" element modifies prompt context or tone but does not pass external data for merge use.

---

### **Question 72**
**Câu hỏi:**
*(Single choice)*
Universal Containers (UC) stores case details and updates in several custom fields and custom objects related to the case. UC would like its Agentforce Service Agent to be able to provide information in these fields and related records as part of an answer back to its customers when the customer is asking for updates.
Which best practice should UC follow to grant access to this information for the Agentforce Service Agent?

**Các phương án:**
* **A.** Update the Object and Field access in the AgentforceServiceAgentUserPsg permission set group that is already assigned to the Agentforce Service Agent user.
* **B.** Create a new permission set with the Einstein Agent License and enable Read access to the custom fields and custom objects, and assign it to the Agentforce Service Agent user.
* **C.** Update the Object and Field access in the Einstein Agent User Profile so that the Agentforce Service Agents will always get the necessary access.

**Đáp án đúng:** **A. Update the Object and Field access in the AgentforceServiceAgentUserPsg permission set group that is already assigned to the Agentforce Service Agent user.**

**Giải thích:**
Per the AgentForce Security and Permission Management Guide, the AgentForceServiceAgentUserPsg (Permission Set Group) controls access privileges for Service Agents, including which Salesforce objects, fields, and related data they can read or interact with. When extending an agent's access to additional custom fields or related objects, the documented best practice is to update the existing permission set group assigned to that agent type rather than creating new or profile-based permissions. This approach maintains centralized permission governance, ensures license alignment, and avoids conflicts or redundancy. Option B is incorrect because creating a new permission set with an Einstein Agent License is unnecessary — the PSG already includes license mappings. Option C is not recommended, as editing the Einstein Agent User Profile can cause system-wide effects.

---

### **Question 73**
**Câu hỏi:**
*(Single choice)*
An Agentforce Specialist is building a Flex prompt template.
Which best practice should the Agentforce Specialist follow when creating the Flex prompt template?

**Các phương án:**
* **A.** Provide the large language model (LLM) with contextual information and give it a role such as a sales or support rep.
* **B.** Ground the large language model (LLM) with account data and create a custom field account summary to store the LLM-generated response.
* **C.** Ground the large language model (LLM) with a retriever and create a custom field to store the LLM-generated response.

**Đáp án đúng:** **A. Provide the large language model (LLM) with contextual information and give it a role such as a sales or support rep.**

**Giải thích:**
In the AgentForce Flex Prompt Design Guide, the recommended best practice for Flex prompt templates is to ensure that the LLM is provided with clear contextual information and a defined role (e.g., sales rep, support agent, concierge). Flex prompts are intentionally open-ended and adaptable, enabling them to handle dynamic and conversational use cases, provided they are guided with sufficient context and role clarity. By setting a role and including detailed contextual cues, the LLM can tailor tone, content, and reasoning appropriately. Option B describes a data-grounded Record Summary use case, not a Flex prompt. Option C, involving retrievers, is for grounding responses to indexed data — but Flex prompts typically handle free-form or reasoning-driven tasks.

---

### **Question 74**
**Câu hỏi:**
*(Single choice)*
Universal Containers (UC) needs to create a prompt template that provides a detailed product description based on the latest product data. The description will be used in marketing materials to ensure consistency and accuracy.
Which prompt template type should UC use?

**Các phương án:**
* **A.** Sales Email
* **B.** Record Summary
* **C.** Field Generation

**Đáp án đúng:** **B. Record Summary**

**Giải thích:**
The Record Summary prompt template type is designed to generate structured, data-grounded descriptions and summaries based on Salesforce record fields. When the goal is to produce a detailed product description from the latest product data for use in marketing materials, Record Summary templates provide the best fit by pulling field values and generating consistent, accurate narrative outputs. Option A (Sales Email) is for drafting outbound communication, not product descriptions. Option C (Field Generation) populates individual Salesforce fields with AI-generated content rather than producing full narrative descriptions for external use.

---

### **Question 75**
**Câu hỏi:**
*(Single choice)*
Before activating a custom agent action, an Agentforce Specialist would like to evaluate multiple real-world user utterances to ensure the action is being selected appropriately.
Which tool should the Agentforce Specialist recommend?

**Các phương án:**
* **A.** Testing Center
* **B.** AgentForce Builder
* **C.** Prompt Builder

**Đáp án đúng:** **A. Testing Center**

**Giải thích:**
The AgentForce Testing Center is the recommended tool for validating and refining agent behavior before activation. According to the AgentForce Quality Assurance and Testing Framework, the Testing Center enables specialists to simulate and analyze how the reasoning engine classifies user utterances, selects topics, and triggers actions across multiple test cases. This testing environment provides detailed diagnostics, showing classification confidence, prompt resolution paths, and grounding behavior. Option B, AgentForce Builder, is used for creating and configuring agents, topics, and actions but not for comparative or scenario-based testing. Option C, Prompt Builder, is specifically for designing and testing individual prompt templates, not full agent action selection across utterances.

---
