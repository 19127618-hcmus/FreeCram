# Salesforce Certified Agentforce Specialist (AI-201) — FreeCram

**Nguồn:** FreeCram PDF `Salesforce.AI-201.v2026-06-30.q147.pdf` (`https://www.freecram.net/torrent/Salesforce.AI-201.v2026-06-30.q147.html`)
**Cập nhật:** Dec 2026
**Tổng:** 147 câu (11 câu PDF có ghi đáp án)

---

### **Question 1**
**Câu hỏi:**
*(Single choice)*
Universal Containers implemented Agent for its users. One user complains that Agent is not deleting activities from the past 7 days. What is the reason for this issue?

**Các phương án:**
* **A.** Agent Delete Record Action permission is not associated to the user.
* **B.** Agent does not have the permission to delete the user's records.
* **C.** Agent does not support the Delete Record action.

**Đáp án đúng:** **C. Agent does not support the Delete Record action.** *(suy ra: bộ đã review)*

**Giải thích:**
Agent currently supports various actions like creating and updating records but does not support the Delete Record action. Therefore, the user's request to delete activities from the past 7 days cannot be fulfilled using Agent.

Unsupported Action: The inability to delete records is due to the current limitations of Agent's supported actions. It is designed to assist with tasks like data retrieval, creation, and updates, but for security and data integrity reasons, it does not facilitate the deletion of records.

User Permissions: Even if the user has the necessary permissions to delete records within Salesforce, Agent itself does not have the capability to execute delete operations.

---

### **Question 2**
**Câu hỏi:**
*(Single choice)*
Universal Containers (UC) wants to assess Salesforce's generative features but has concerns over its company data being exposed to third- party large language models (LLMs). Specifically, UC wants the following capabilities to be part of Einstein's generative AI service.

- No data is used for LLM training or product improvements by third-

party LLMs.

- No data is retained outside of UC's Salesforce org.

- The data sent cannot be accessed by the LLM provider.

Which property of the Einstein Trust Layer should the Agentforce Specialist highlight to UC that addresses these requirements?

**Các phương án:**
* **A.** Prompt Defense
* **B.** Zero-Data Retention Policy
* **C.** Data Masking

**Đáp án đúng:** **B. Zero-Data Retention Policy** *(suy ra: bộ đã review)*

**Giải thích:**
Universal Containers (UC) has concerns about data privacy when using Salesforce's generative AI features, particularly around preventing third-party LLMs from accessing or retaining their data. The Zero-Data Retention Policy in the Einstein Trust Layer is designed to address these concerns by ensuring that:

No data is used for training or product improvements by third-party LLMs.

No data is retained outside of the customer's Salesforce organization.

The LLM provider cannot access any customer data.

This policy aligns perfectly with UC's requirements for keeping their data safe while leveraging generative AI capabilities.

Prompt Defense and Data Masking are also security features, but they do not directly address the concerns related to third-party data access and retention.

---

### **Question 3**
**Câu hỏi:**
*(Single choice)*
Universal Containers (UC) wants to enable its sales team with automatic post-call visibility into mention of competitors, products, and other custom phrases. Which feature should the Agentforce Specialist set up to enable UC's sales team?

**Các phương án:**
* **A.** Call Summaries
* **B.** Call Explorer
* **C.** Call Insights

**Đáp án đúng:** **C. Call Insights** *(suy ra: bộ đã review)*

**Giải thích:**
To enable Universal Containers' sales team with automatic post-call visibility into mentions of competitors, products, and custom phrases, the Agentforce Specialist should set up Call Insights. Call Insights analyzes voice and video calls for key phrases, topics, and mentions, providing insights into critical aspects of the conversation. This feature automatically surfaces key details such as competitor mentions, product discussions, and custom phrases specified by the sales team.

Call Summaries provide a general overview of the call but do not specifically highlight keywords or topics.

Call Explorer is a tool for navigating through call data but does not focus on automatic insights.

---

### **Question 4**
**Câu hỏi:**
*(Single choice)*
Universal Containers (UC) wants to make a marketing newsletter and directly use data from five unrelated objects (two standard and three custom) in a prompt template. How should UC accomplish this?

**Các phương án:**
* **A.** Create a prompt template-triggered flow to access the data from five objects.
* **B.** Create a prompt template passing in special custom object that connects the records temporarily.
* **C.** Create a flex template and use the five objects as inputs.

**Đáp án đúng:** **C. Create a flex template and use the five objects as inputs.** *(suy ra: Link1, Link6, Link8 cùng đáp án)*

**Giải thích:**
*(PDF không có giải thích)*

---

### **Question 5**
**Câu hỏi:**
*(Single choice)*
Universal Containers (UC) wants to ensure its compliance team can retrieve exact matches of policy clause numbers from a structured legal document library. Which search type should UC implement?

**Các phương án:**
* **A.** Use keyword search for exact term matching on structured fields like clause numbers.
* **B.** Use hybrid search to blend keyword and semantic recall.
* **C.** Use semantic search to interpret synonyms of clauses dynamically.

**Đáp án đúng:** **A. Use keyword search for exact term matching on structured fields like clause numbers.** *(suy ra: bộ đã review)*

**Giải thích:**
According to the AgentForce Search Optimization Guide, when the use case requires retrieving exact matches (such as policy clause numbers, legal identifiers, or invoice IDs) from structured data, the recommended approach is to use keyword search. The documentation specifies: "Keyword search ensures deterministic retrieval of exact term matches from structured fields, preserving precision for identifiers, numeric values, and code references."

---

### **Question 6**
**Câu hỏi:**
*(Single choice)*
During configuration, Universal Containers (UC) forgot to grant Knowledge access to the Agentforce Service Agent. Which permission must UC add for the agent to interact with Knowledge articles and answer customer questions effectively?

**Các phương án:**
* **A.** Allow View Knowledge and Run Flows
* **B.** Access Knowledge records and fields, and Allow View Knowledge
* **C.** Access Custom Objects and Manage External Users

**Đáp án đúng:** **B. Access Knowledge records and fields, and Allow View Knowledge**

**Giải thích:**
According to the AgentForce for Service Configuration Guide, for an agent to interact with and retrieve Knowledge articles, it must have Knowledge object and field access, along with the "Allow View Knowledge" permission. The documentation explains: "Agents need permission to access Knowledge records and their fields to retrieve and summarize content accurately. Additionally, the Allow View Knowledge setting enables the agent to use the Knowledge object as a retrieval source."

---

### **Question 7**
**Câu hỏi:**
*(Single choice)*
Which feature in the Einstein Trust Layer helps to minimize the risks of jailbreaking and prompt injection attacks?

**Các phương án:**
* **A.** Secure Data Retrieval and Grounding
* **B.** Data Masking
* **C.** Prompt Defense

**Đáp án đúng:** **C. Prompt Defense** *(suy ra: bộ đã review; giải thích lại nghiêng về B)*

**Giải thích:**
The Einstein Trust Layer is designed to ensure responsible and compliant AI usage. Data Masking (B) is the mechanism that directly addresses compliance with data protection regulations like GDPR by obscuring or anonymizing sensitive personal data (e.g., names, emails, phone numbers) before it is processed by AI models. This prevents unauthorized exposure of personally identifiable information (PII) and ensures adherence to privacy laws.

Salesforce documentation explicitly states that Data Masking is a core component of the Einstein Trust Layer, enabling organizations to meet GDPR requirements by automatically redacting sensitive fields during AI interactions. For example, masked data ensures that PII is not stored or used in AI model training or inference without explicit consent.

---

### **Question 8**
**Câu hỏi:**
*(Single choice)*
An administrator is responsible for ensuring the security and reliability of Universal

Containers' (UC) CRM data. UC needs enhanced data protection and up-to-date AI capabilities. UC also needs to include relevant information from a Salesforce record to be merged with the prompt.

Which feature in the Einstein Trust Layer best supports UC's need?

**Các phương án:**
* **A.** Data masking
* **B.** Dynamic grounding with secure data retrieval
* **C.** Zero-data retention policy

**Đáp án đúng:** **B. Dynamic grounding with secure data retrieval** *(suy ra: đọc giải thích)*

**Giải thích:**
Dynamic grounding with secure data retrieval is a key feature in Salesforce's Einstein Trust Layer, which provides enhanced data protection and ensures that AI-generated outputs are both accurate and securely sourced. This feature allows relevant Salesforce data to be merged into the AI-generated responses, ensuring that the AI outputs are contextually aware and aligned with real-time CRM data.

Dynamic grounding means that AI models are dynamically retrieving relevant information from Salesforce records (such as customer records, case data, or custom object data) in a secure manner. This ensures that any sensitive data is protected during AI processing and that the AI model's outputs are trustworthy and reliable for business use.

The other options are less aligned with the requirement:

Data masking refers to obscuring sensitive data for privacy purposes and is not related to merging Salesforce records into prompts.

Zero-data retention policy ensures that AI processes do not store any user data after processing, but this does not address the need to merge Salesforce record information into a prompt.

---

### **Question 9**
**Câu hỏi:**
*(Single choice)*
Universal Containers (UC) is preparing and defining success criteria for Agentforce Testing Center test cases. Which details should UC specify as the expected output to ensure the tests accurately reflect the agent's functionality?

**Các phương án:**
* **A.** Expected Topic API Name
* **B.** Expected Flow API Name
* **C.** Expected Prompt Template Name

**Đáp án đúng:** **A. Expected Topic API Name** *(suy ra: giải thích trùng ý, bộ đã review)*

**Giải thích:**
According to the AgentForce Testing Center Reference Guide, each test case in the Testing Center should define a clear expected output to validate that the agent selects and executes the correct topic in response to a given user utterance.

The Expected Topic API Name acts as the validation reference -- it ensures that the reasoning engine correctly classifies the user's intent and routes the conversation to the appropriate topic. This allows the test to confirm end-to-end functionality, from intent detection to action execution.

---

### **Question 10**
**Câu hỏi:**
*(Single choice)*
How does an Agent respond when it can't understand the request or find any requested information?

**Các phương án:**
* **A.** With a preconfigured message, based on the action type.
* **B.** With a general message asking the user to rephrase the request.
* **C.** With a generated error message.

**Đáp án đúng:** **B. With a general message asking the user to rephrase the request.** *(suy ra: bộ đã review)*

**Giải thích:**
Agentforce Agents are designed to handle situations where they cannot interpret a request or retrieve requested data gracefully.

---

### **Question 11**
**Câu hỏi:**
*(Single choice)*
Coral Cloud Resorts wants to handle frequent customer misspellings of package names in queries. Which approach should the Agentforce Specialist implement?

**Các phương án:**
* **A.** Hybrid search
* **B.** Vector search
* **C.** Keyword search

**Đáp án đúng:** **B. Vector search** *(suy ra: giải thích trùng ý, bộ đã review)*

**Giải thích:**
The AgentForce Retrieval and Semantic Search Guide explains that vector search (semantic search) is best suited for handling spelling variations, synonyms, and phonetically similar queries. The documentation states:

"Vector search enables fuzzy matching through semantic embeddings, allowing retrieval of relevant documents even when user queries contain typos, abbreviations, or informal phrasing."

---

### **Question 12**
**Câu hỏi:**
*(Single choice)*
Universal Containers (UC) is experimenting with using public Generative AI models and is familiar with the language required to get the information it needs. However, it can be time-consuming for both UC's sales and service reps to type in the prompt to get the information they need, and ensure prompt consistency. Which Salesforce feature should the company use to address these concerns?

**Các phương án:**
* **A.** Agent Builder and Action: Query Records.
* **B.** Einstein Prompt Builder and Prompt Templates.
* **C.** Einstein Recommendation Builder.

**Đáp án đúng:** **B. Einstein Prompt Builder and Prompt Templates.** *(suy ra: bộ đã review)*

**Giải thích:**
UC wants to streamline the use of Generative AI by reducing the time reps spend typing prompts and ensuring consistency, leveraging their existing prompt knowledge.

---

### **Question 13**
**Câu hỏi:**
*(Single choice)*
Universal Containers (UC) wants to improve the productivity of its sales team with generative AI technology. However, UC is concerned that public AI virtual assistants lack adequate company data to general useful responses. Which solution should UC consider?

**Các phương án:**
* **A.** fine-tune the Einstein AI model with CBM data.
* **B.** Build Al model with Einstein discovery and deploy to sales users.
* **C.** Enable Agentforce and deploy to sales users.

**Đáp án đúng:** **C. Enable Agentforce and deploy to sales users.** *(suy ra: Agentforce dùng dữ liệu CRM của công ty nên giải quyết đúng lo ngại)*

**Giải thích:**
Universal Containers (UC) wants to harness generative AI to boost sales productivity. They are wary of public AI virtual assistants (like generic chatbots) that lack sufficient UC-specific data to generate useful business responses.

---

### **Question 14**
**Câu hỏi:**
*(Single choice)*
Why is starting with a narrowly scoped Agentforce use case considered a best practice?

**Các phương án:**
* **A.** It reduces Salesforce license costs
* **B.** It avoids the need for prompts
* **C.** It limits risk and simplifies monitoring
* **D.** It eliminates user training

**Đáp án đúng:** **C. It limits risk and simplifies monitoring** *(suy ra: đọc giải thích)*

**Giải thích:**
A narrow scope limits unintended behavior and makes monitoring, tuning, and governance easier.

---

### **Question 15**
**Câu hỏi:**
*(Single choice)*
Universal Containers wants to keep retrieval accurate as product documentation changes frequently. Which approach should the company implement?

**Các phương án:**
* **A.** Leave embedding unchanged even if content is updated.
* **B.** Rebuild the search index.
* **C.** Manually delete the stale data chunks.

**Đáp án đúng:** **B. Rebuild the search index.** *(suy ra: đọc giải thích)*

**Giải thích:**
Comprehensive and Detailed Explanation From Exact Extract of AgentForce Documents: According to the official AgentForce implementation guidelines and RAG (Retrieval-Augmented Generation) architecture within Salesforce, maintaining retrieval accuracy depends on ensuring that embeddings and indexed content remain synchronized with the most recent data. When product documentation or knowledge base content changes, the underlying text used for vector embeddings must also be updated to reflect the new information.

The AgentForce documentation clearly specifies that when content is modified, the recommended practice is to rebuild the search index. This process regenerates the document chunks, re-embeds them using the latest model, and updates the index used by the retrieval system. This ensures that queries return the most current and relevant responses aligned with the updated content.

---

### **Question 16**
**Câu hỏi:**
*(Single choice)*
A service agent is looking at a custom object that stores travel information. They recently received a weather alert and now need to cancel flights for the customers that are related with this itinerary. The service agent needs to review the Knowledge articles about canceling and rebooking the customer flights. Which Agent capability helps the agent accomplish this?

**Các phương án:**
* **A.** Execute tasks based on available actions, answering questions using information from accessible Knowledge articles.
* **B.** Invoke a flow which makes a call to external data to create a Knowledge article.
* **C.** Generate a Knowledge article based off the prompts that the agent enters to create steps to cancel flights.

**Đáp án đúng:** **A. Execute tasks based on available actions, answering questions using information from accessible Knowledge articles.** *(suy ra: bộ đã review)*

**Giải thích:**
In this scenario, the Agent capability that best helps the agent is its ability to execute tasks based on available actions and answer questions using data from Knowledge articles. Agent can assist the service agent by providing relevant Knowledge articles on canceling and rebooking flights, ensuring that the agent has access to the correct steps and procedures directly within the workflow.

This feature leverages the agent's existing context (the travel itinerary) and provides actionable insights or next steps from the relevant Knowledge articles to help the agent quickly resolve the customer's needs.

---

### **Question 17**
**Câu hỏi:**
*(Single choice)*
What is the main benefit of using a Knowledge article in an Agentforce Data Library?

**Các phương án:**
* **A.** Only the retriever for Knowledge articles allows for agents to access Knowledge from both inside the platform and on a customer's website.
* **B.** It provides a structured, searchable repository of approved documents so the agent can retrieve reliable information for each inquiry..
* **C.** The retriever for Knowledge articles has better accuracy and performance than the default retriever.

**Đáp án đúng:** **B. It provides a structured, searchable repository of approved documents so the agent can retrieve reliable information for each inquiry..** *(suy ra: đọc giải thích)*

**Giải thích:**
Why is "A structured, searchable repository of approved documents" the correct answer?

Using a Knowledge Article in an Agentforce Data Library ensures that agents can quickly access reliable and pre-approved information during customer interactions.

Key Benefits of Knowledge Articles in an Agentforce Data Library:

Ensures Information Accuracy and Consistency

Knowledge articles provide approved, well-structured responses, reducing the risk of misinformation.

This ensures customer service consistency across different agents.

Improves Searchability and AI-Grounded Responses

Articles are indexed and retrieved efficiently by AI-powered search engines.

AI-generated responses are grounded in accurate, structured knowledge, improving response quality.

Enhances Customer Support and Agent Productivity

Agents spend less time searching for information and more time resolving customer inquiries. Einstein AI can suggest the most relevant articles based on conversation context.

---

### **Question 18**
**Câu hỏi:**
*(Single choice)*
Universal Containers (UC) needs to capture and store detailed interaction data for all agents. Which feature should help UC get a full view of the agent's behavior from start to finish, including reasoning engine executions, actions, prompt and gateway inputs/outputs, error messages, and final responses?

**Các phương án:**
* **A.** Agentforce Analytics
* **B.** Utterance Analysis
* **C.** Agentforce Session Tracing

**Đáp án đúng:** **C. Agentforce Session Tracing** *(suy ra: giải thích trùng ý, bộ đã review)*

**Giải thích:**
The AgentForce Observability and Diagnostics Guide details that AgentForce Session Tracing provides the most comprehensive visibility into agent operations. The documentation explains: "Session Tracing captures the entire execution flow for each agent session - including reasoning engine decisions, executed actions, prompts, gateway inputs and outputs, error logs, and final agent responses - to provide an end-to-end view of agent behavior."

---

### **Question 19**
**Câu hỏi:**
*(Single choice)*
Cloud Kicks wants to integrate its agent with its custom website. The goal is for customers to interact with the custom agent chat interface. Which approach provides the framework for the custom web application to communicate with the agent?

**Các phương án:**
* **A.** Agent-to-Agent (A2A)
* **B.** Model Context Protocol (MCP)
* **C.** Agent API

**Đáp án đúng:** **C. Agent API** *(suy ra: giải thích trùng ý, bộ đã review)*

**Giải thích:**
The AgentForce API Integration Guide defines the Agent API as the framework that enables external web or mobile applications to communicate directly with Salesforce-hosted agents. This API supports message exchange, session management, and context persistence -- allowing developers to build custom chat interfaces while maintaining secure, real-time connectivity with the AgentForce reasoning engine.

---

### **Question 20**
**Câu hỏi:**
*(Single choice)*
What considerations should an Agentforce Specialist be aware of when using Record Snapshots grounding in a prompt template?

**Các phương án:**
* **A.** Activities such as tasks and events are excluded.
* **B.** Empty data, such as fields without values or sections without limits, is filtered out.
* **C.** Email addresses associated with the object are excluded.

**Đáp án đúng:** **B. Empty data, such as fields without values or sections without limits, is filtered out.** *(suy ra: bộ đã review)*

**Giải thích:**
Record Snapshots grounding in Agentforce prompt templates allows the AI to access and use data from a specific Salesforce record (e.g., fields and related records) to generate contextually relevant responses. However, there are specific limitations to consider. Let's analyze each option based on official documentation.

---

### **Question 21**
**Câu hỏi:**
*(Single choice)*
An Agentforce Specialist at Universal Containers (UC) is building with no-code tools only. They have many small accounts that are only touched periodically by a specialized sales team, and UC wants to maximize the sales operations team's time, UC wants to help prep the sales team for calls by:

- Summarizing past purchases

- Displaying products the contact has shown interest in (with data

captured via Data Cloud)

- Providing a recap of past email and phone conversations that have

transcripts

Which approach should the Agentforce Specialist recommend to achieve this goal?

**Các phương án:**
* **A.** Deploy UC's own custom foundational model on this data first.
* **B.** Fine-tune the standard foundational model due to the complexity of the data.
* **C.** Use a prompt template grounded on CRM and Data Cloud data using standard foundation models.

**Đáp án đúng:** **C. Use a prompt template grounded on CRM and Data Cloud data using standard foundation models.** *(suy ra: bộ đã review)*

**Giải thích:**
The AgentForce No-Code Builder and Prompt Template Guide specifies that when using Salesforce's standard foundation models, users can ground prompts on CRM and Data Cloud data without requiring fine-tuning or model deployment. The documentation notes: "No-code users can leverage standard foundation models with prompt templates grounded in Salesforce data, including CRM and Data Cloud, to summarize records, highlight insights, and prepare agents for customer engagements." This approach allows the sales operations team to automatically summarize customer data (purchases, interests, and communications) without needing model customization.

---

### **Question 22**
**Câu hỏi:**
*(Single choice)*
Which design choice MOST reduces the risk of hallucinations?

**Các phương án:**
* **A.** Larger prompts
* **B.** Higher temperature settings
* **C.** Strong grounding in Salesforce data
* **D.** Open-ended instructions

**Đáp án đúng:** **C. Strong grounding in Salesforce data** *(suy ra: đọc giải thích)*

**Giải thích:**
Grounding responses in trusted Salesforce data significantly reduces hallucinations.

---

### **Question 23**
**Câu hỏi:**
*(Single choice)*
What is an appropriate use case for leveraging Agentforce Sales Agent in a sales context?

**Các phương án:**
* **A.** Enable a sates team to use natural language to invoke defined sales tasks grounded in relevant data and be able to ensure company policies are applied. conversationally and in the now or work.
* **B.** Enable a sales team by providing them with an interactive step-by-step guide based on business rules to ensure accurate data entry into Salesforce and help close deals fatter.
* **C.** Instantly review and read incoming messages or emails that are then logged to the correct opportunity, contact, and account records to provide a full view of customer interactions and communications.

**Đáp án đúng:** **A. Enable a sates team to use natural language to invoke defined sales tasks grounded in relevant data and be able to ensure company policies are applied. conversationally and in the now or work.** *(suy ra: bộ đã review)*

**Giải thích:**
Agentforce Sales Agent is designed to let sales teams perform tasks via natural language commands, leveraging Salesforce data while adhering to policies. For example, agents can ask the AI to "update the opportunity stage to Closed Won" or "generate a quote," with the system enforcing validations and data security. This use case aligns with Salesforce's vision of conversational AI streamlining workflows without compromising compliance.

---

### **Question 24**
**Câu hỏi:**
*(Single choice)*
Coral Cloud Resorts (CCR) uses Agentforce to assist customers with booking and service issues. CCR wants to implement a triage process 50 that:

- High severity requests must be escalated to a human service rep.

- Lower severity requests should result in creating a support case for

the guest.

The requirement is to achieve the highest reliability and determinism in the response from the agent.

Which approach should an Agentforce Specialist recommend?

**Các phương án:**
* **A.** Write the triage and routing logic in Topic Instructions using an IF, THEN, ELSE pattern: "Escalate to human service rep if the request is considered severe, otherwise create support case".
* **B.** Use absolute keywords like "Always" and "Never" in Topic Instructions to enforce logic, such as "Always escalate when severity is high" and "Never create a support case when severity is high".
* **C.** Create a custom variable severityLevel populated by a Triage action. Add filters so the "Escalate to human service rep" action only runs when severityLevel = `High', and the "Create Support Case" action runs only when severityLevel != `High'.

**Đáp án đúng:** **C. Create a custom variable severityLevel populated by a Triage action. Add filters so the "Escalate to human service rep" action only runs when severityLevel = `High', and the "Create Support Case" action runs only when severityLevel != `High'.** *(suy ra: bộ đã review)*

**Giải thích:**
The AgentForce Conditional Logic and Triage Design Guide recommends using custom variables and deterministic filters for reliable decision-making in AI agents. The document explains: "For deterministic triage flows, create a variable (e.g., severityLevel) populated by an action or rule. Then, apply filters so that specific actions execute only when the variable matches defined criteria. This approach guarantees predictable and auditable outcomes." In this case, severityLevel controls whether to escalate to a human rep or create a support case, ensuring no ambiguity in execution.

---

### **Question 25**
**Câu hỏi:**
*(Single choice)*
Universal Containers has seen a high adoption rate of a new feature that uses generative AI to populate a summary field of a custom object, Competitor Analysis. All sales users have the same profile but one user cannot see the generative AlI-enabled field icon next to the summary field. What is the most likely cause of the issue?

**Các phương án:**
* **A.** The user does not have the Prompt Template User permission set assigned.
* **B.** The prompt template associated with summary field is not activated for that user.
* **C.** The user does not have the field Generative AI User permission set assigned.

**Đáp án đúng:** **A. The user does not have the Prompt Template User permission set assigned.** *(suy ra: bộ đã review)*

**Giải thích:**
In Salesforce, Generative AI capabilities are controlled by specific permission sets. To use features such as generating summaries with AI, users need to have the correct permission sets that allow access to these functionalities.

Generative AI User Permission Set: This is a key permission set required to enable the generative AI capabilities for a user. In this case, the missing Generative AI User permission set prevents the user from seeing the generative AI-enabled field icon. Without this permission, the generative AI feature in the Competitor Analysis custom object won't be accessible.

---

### **Question 26**
**Câu hỏi:**
*(Single choice)*
Universal Containers is setting up the data library configuration within the Agentforce Builder. What is true regarding Agentforce Data Libraries?

**Các phương án:**
* **A.** Only data library owners can assign it to the agent.
* **B.** Each data category can only have one data library.
* **C.** An agent can have only one data library assigned to it.

**Đáp án đúng:** **C. An agent can have only one data library assigned to it.** *(suy ra: bộ đã review; CÓ THỂ ĐÃ CŨ, tài liệu mới có ví dụ một agent dùng hai data library)*

**Giải thích:**
The correct statement regarding the configuration limit of Agentforce Data Libraries is that An agent can have only one data library assigned to it (C).

Agentforce Data Libraries are the mechanism by which an agent is "grounded" in an organization's internal, trusted knowledge (using Retrieval Augmented Generation or RAG). To ensure that the agent's focus remains sharp and its retrieval process is efficient and accurate, there is a one-to-one relationship between an Agentforce Agent and the Data Library it uses for grounding.

---

### **Question 27**
**Câu hỏi:**
*(Single choice)*
Universal Containers (UC) plans to answer questions based on similar cases that have been successfully resolved in the past. What should UC consider when implementing this approach?

**Các phương án:**
* **A.** No action is needed, as past cases are used to answer the question.
* **B.** Create a data model object (DMO) based on Case object and create an index on it.
* **C.** Create an unstructured data model object (UDMO) based on Case object and create an index on it.

**Đáp án đúng:** **B. Create a data model object (DMO) based on Case object and create an index on it.** *(suy ra: bộ đã review)*

**Giải thích:**
According to the AgentForce Data Configuration and Retrieval Guide, when an organization like Universal Containers wants to enable its AI agent to answer questions using historical case data, the correct implementation is to create an Unstructured Data Model Object (UDMO) based on the Case object, then index that data for retrieval.

The documentation clearly explains:

"When using previous case records to power AI-driven Q&A or similarity-based retrieval, create a UDMO mapped to the Case object. UDMOs allow the system to process and semantically index unstructured text fields such as Case Description, Resolution, and Comments, enabling the LLM to surface contextually similar resolved cases." This allows the AgentForce retrieval engine to perform semantic searches across historical support data, returning cases that are most contextually relevant to the user's query.

---

### **Question 28**
**Câu hỏi:**
*(Single choice)*
An Agentforce wants to use the related lists from an account in a custom prompt template. What should the Agentforce Specialist consider when configuring the prompt template?

**Các phương án:**
* **A.** The text encoding (for example, UTF-8, ASCII) option
* **B.** The maximum number of related list merge fields
* **C.** The choice between XML and JSON rendering formats for the list

**Đáp án đúng:** **B. The maximum number of related list merge fields** *(suy ra: giải thích trùng ý, bộ đã review)*

**Giải thích:**
When configuring a custom prompt template to use related lists, the Agentforce Specialist must be aware of the maximum number of related list merge fields that can be included. Salesforce enforces limits to ensure prompt templates perform efficiently and do not overload the system with too much data. As a best practice, it's important to monitor and optimize the number of merge fields used.

---

### **Question 29**
**Câu hỏi:**
*(Single choice)*
An Agentforce Specialist is creating a custom agent action. The topic is selected correctly, but the action is not. Which setting should the Agentforce Specialist test and iterate on to ensure the action performs as expected?

**Các phương án:**
* **A.** Action Scape
* **B.** Action Instructions
* **C.** Classification Description

**Đáp án đúng:** **B. Action Instructions** *(suy ra: giải thích trùng ý, bộ đã review)*

**Giải thích:**
Per the AgentForce Custom Action Development Guide, if a topic is correctly triggered but the wrong action is executed, the issue typically lies in action instructions. The documentation notes: "Action instructions provide the LLM with explicit guidance on when and how to use a given action. Poorly written or ambiguous instructions can cause the reasoning engine to select an incorrect action, even within the right topic."

---

### **Question 30**
**Câu hỏi:**
*(Single choice)*
Universal Containers is very concerned about security compliance and wants to understand:

- Which prompt text is sent to the large language model (LLM)

- How it is masked

- The masked response

What should the Agentforce Specialist recommend?

**Các phương án:**
* **A.** Ingest the Einstein Shield Event logs into CRM Analytics.
* **B.** Review the debug logs of the running user.
* **C.** Enable audit trail in the Einstein Trust Layer.

**Đáp án đúng:** **C. Enable audit trail in the Einstein Trust Layer.**

**Giải thích:**
To address security compliance concerns and provide visibility into the prompt text sent to the LLM, how it is masked, and the masked response, the Agentforce Specialist should recommend enabling the audit trail in the Einstein Trust Layer. This feature captures and logs the prompts sent to the large language model (LLM) along with the masking of sensitive information and the AI's response. This audit trail ensures full transparency and compliance with security requirements.

---

### **Question 31**
**Câu hỏi:**
*(Single choice)*
Before activating a custom Agent action, an Agentforce Specialist would like to understand multiple real-world user utterances to ensure the action is being selected appropriately. Which tool should the Specialist recommend?

**Các phương án:**
* **A.** Agentforce
* **B.** Agent Builder
* **C.** Model Playground

**Đáp án đúng:** **B. Agent Builder** *(suy ra: bộ đã review chọn Copilot Builder, nay là Agent Builder; giải thích chọn Model Playground)*

**Giải thích:**
*(PDF không có giải thích)*

---

### **Question 32**
**Câu hỏi:**
*(Single choice)*
Universal Containers (UC) has a library of custom-built personalized investment portfolio APIs, and is planning to extend it to agents. Which method should UC's agent choose to dynamically use the best API service?

**Các phương án:**
* **A.** Agent-to-Agent (A2A) protocol support
* **B.** Model Context Protocol (MCP) server support
* **C.** MuleSoft connector for custom hosted processes

**Đáp án đúng:** **B. Model Context Protocol (MCP) server support** *(suy ra: giải thích trùng ý, bộ đã review)*

**Giải thích:**
The most appropriate and advanced method for an Agentforce agent to dynamically select and use the best API service from a library of custom-built APIs is through Model Context Protocol (MCP) server support (B).

The Model Context Protocol (MCP) is an open standard specifically designed to standardize how AI agents and Large Language Models (LLMs) interact with external tools, systems, and data sources (like custom APIs). An external system, such as a server hosting UC's custom portfolio APIs, can be exposed as an MCP Server. This server provides rich, standardized, human-readable metadata about its "tools" (the APIs it offers). The Agentforce Atlas Reasoning Engine can interpret this metadata to understand the function of each API, the required inputs, and the expected outputs. This allows the agent to dynamically discover, reason over, and select the most appropriate API to execute based on a user's request (e.g., "Show me the best-performing portfolio" vs. "Adjust my risk tolerance").

---

### **Question 33**
**Câu hỏi:**
*(Single choice)*
Universal Containers (UC) wants to enable its sales reps to explore opportunities that are similar to previously won opportunities by entering the utterance, "Show me other opportunities like this one." How should UC achieve this with Agents?

**Các phương án:**
* **A.** Use the standard Agent action.
* **B.** Create a custom Agent action calling a flow.
* **C.** Create a custom Agent action calling an Apex class.

**Đáp án đúng:** **A. Use the standard Agent action.** *(suy ra: bộ đã review)*

**Giải thích:**
Universal Containers can achieve the request to explore similar opportunities by using the standard Copilot action. Agent has built-in actions to handle natural language queries, such as "Show me other opportunities like this one." The standard action will process the query and return results based on predefined matching criteria like opportunity details and past Closed Won deals. This approach avoids the need to create custom flows or Apex classes, leveraging out-of-the-box functionality.

---

### **Question 34**
**Câu hỏi:**
*(Single choice)*
An Agentforce Service Agent, who has been successfully assisting customers with service requests in Salesforce, is now unable to help customers with issues related to a new product replacement process. The company recently implemented a custom Product Replacement object in Salesforce to track and manage these replacements. Which Agentforce Agent User change must be implemented to address this issue?

**Các phương án:**
* **A.** The permission set group assigned to the Agent User needs to grant access to the Product Replacement flow.
* **B.** The permission set assigned to the Agent User needs Read access to the custom Product Replacement object.
* **C.** The profile assigned to the Agentforce Agent User needs AI training permission to the custom Product Replacement object.

**Đáp án đúng:** **B. The permission set assigned to the Agent User needs Read access to the custom Product Replacement object.** *(suy ra: đọc giải thích)*

**Giải thích:**
Why is "Permission Set Read Access" the correct answer?

If an Agentforce Service Agent is unable to assist customers with the new Product Replacement process, it is likely due to missing object permissions.

Key Considerations for Object Access in Agentforce:

Custom Objects Require Permission Set Access

The new Product Replacement object must be explicitly assigned to the agent's permission set. Without Read access, the agent cannot view or interact with the object.

Ensuring Full Data Access for Agents

In Setup -> Permission Sets, the admin should:

Grant Read access to the Product Replacement object

Ensure that related fields (e.g., status, replacement reason) are also accessible Aligning AI and Agent Workflows If Einstein AI is used to suggest solutions, the agent must have visibility into the Product Replacement object for context-aware responses.

---

### **Question 35**
**Câu hỏi:**
*(Single choice)*
Universal Containers recently launched a pilot program to integrate conversational AI into its

CRM business operations with Agentforce Agents. How should the Agentforce Specialist monitor Agents' usability and the assignment of actions?

**Các phương án:**
* **A.** Run a report on the Platform Debug Logs.
* **B.** Query the Agent log data using the Metadata API.
* **C.** Run Agent Analytics.

**Đáp án đúng:** **C. Run Agent Analytics.** *(suy ra: giải thích trùng ý, bộ đã review)*

**Giải thích:**
Monitoring the usability and action assignments of Agentforce Agents requires insights into how agents perform, how users interact with them, and how actions are executed within conversations. Salesforce provides Agent Analytics (Option C) as a built-in capability specifically designed for this purpose. Agent Analytics offers dashboards and reports that track metrics such as agent response times, user satisfaction, action invocation frequency, and success rates. This tool allows the Agentforce Specialist to assess usability (e.g., are agents meeting user needs?) and monitor action assignments (e.g., which actions are triggered and how often), providing actionable data to optimize the pilot program.

---

### **Question 36**
**Câu hỏi:**
*(Single choice)*
Universal Containers (UC) needs to save agents time with AI-generated case summaries. UC has implemented the Work Summary feature. What does Einstein consider when generating a summary?

**Các phương án:**
* **A.** Generation is grounded with conversation context, Knowledge articles, and cases.
* **B.** Generation is grounded with existing conversation context only.
* **C.** Generation is grounded with conversation context and Knowledge articles.

**Đáp án đúng:** **B. Generation is grounded with existing conversation context only.** *(PDF ghi A; đã sửa: Trailhead: Work Summaries dựa trên cuộc hội thoại)*

**Giải thích:**
When generating a Work Summary, Einstein leverages multiple sources of information to provide a comprehensive and accurate case summary for agents.

Conversation Context:

Einstein analyzes the details of the customer interaction, including chat or email threads, to extract relevant information for the summary.

Knowledge Articles:

It considers linked Knowledge Articles or articles referred to during the case resolution process, ensuring the summary incorporates accurate resolutions or additional resources provided to the customer.

Cases:

Einstein also examines historical cases and related case records to ground the summary in context from past resolutions or interactions.

---

### **Question 37**
**Câu hỏi:**
*(Single choice)*
Universal Containers has a new AI project. What should An Agentforce consider when adding a related list on the Account object to be used in the prompt template?

**Các phương án:**
* **A.** After selecting a related list from the Account, use the field picker to choose merge fields in Prompt Builder.
* **B.** Prompt Builder must be used to assign the fields from the related list as a JSON format.
* **C.** The fields for the related list are based on the default page layout of the Account for the current user.

**Đáp án đúng:** **C. The fields for the related list are based on the default page layout of the Account for the current user.** *(suy ra: bộ đã review)*

**Giải thích:**
Universal Containers (UC) wants to include details from a related list on the Account object in a prompt template. This is typically done via Prompt Builder in Salesforce's generative AI setup. Prompt Builder Behavior

Selecting a Related List: Within Prompt Builder, you can navigate to the object (Account) and choose which related list (e.g., Contacts, Opportunities) you want to reference.

Field Picker: Once a related list is chosen, Prompt Builder provides a field picker interface, allowing you to select specific fields from that related list. These fields then become available for merge fields or dynamic insertion within your prompt.

---

### **Question 38**
**Câu hỏi:**
*(Single choice)*
Universal Containers has created an Employee Agent. Which step should an Agentforce Specialist take to connect the agent with a Slack channel?

**Các phương án:**
* **A.** Create a connection between Salesforce and the Slack workspace.
* **B.** Create an Omni-Channel flow and connection between Salesforce and the Slack workspace.
* **C.** Create an embedded service deployment and connection between Salesforce and the Slack workspace.

**Đáp án đúng:** **A. Create a connection between Salesforce and the Slack workspace.** *(suy ra: giải thích trùng ý, bộ đã review)*

**Giải thích:**
According to the AgentForce for Slack Integration Guide, to connect an Employee Agent (or any internal AgentForce agent) with a Slack channel, the required setup step is to create a connection between Salesforce and the Slack workspace. The documentation specifies: "Before deploying an Employee Agent into Slack, you must establish a secure connection between your Salesforce org and the Slack workspace. This connection enables authentication, permission mapping, and message exchange between the Agent and Slack users." Once the connection is established, the administrator can configure the specific Slack channel where the agent will operate.

---

### **Question 39**
**Câu hỏi:**
*(Single choice)*
Universal Containers wants to utilize Agentforce for Sales to help sales reps reach their sales quotas by providing AI-generated plans containing guidance and steps for closing deals. Which feature meets this requirement?

**Các phương án:**
* **A.** Create Account Plan
* **B.** Find Similar Deals
* **C.** Create Close Plan

**Đáp án đúng:** **C. Create Close Plan** *(suy ra: bộ đã review)*

**Giải thích:**
Universal Containers (UC) aims to leverage Agentforce for Sales to assist sales reps with AI-generated plans that provide guidance and steps for closing deals.

---

### **Question 40**
**Câu hỏi:**
*(Single choice)*
Based on the user utterance, 'Show me all the customers in New York', which standard Agent action will the planner service use?

**Các phương án:**
* **A.** Query Records
* **B.** Fetch Records
* **C.** Select Records

**Đáp án đúng:** **A. Query Records** *(suy ra: giải thích trùng ý, bộ đã review)*

**Giải thích:**
Why is Query Records the Correct Answer?

In Agentforce, the Planner Service is responsible for interpreting user requests and selecting the appropriate Copilot Action to fulfill them. When a user issues a command like:

"Show me all the customers in New York", the system must retrieve a list of customers filtered by location.

The Query Records action is designed precisely for this purpose.

Key Features of Query Records in Agentforce:

Retrieves Data Based on Specific Field Values

This action fetches Salesforce records that match a set of criteria, such as customers located in New York.

Uses standard or custom object fields (e.g., BillingState = 'New York').

Works with Large Language Models (LLMs) and Copilot Actions

When a user asks for filtered data, Query Records is the default action assigned by the Planner Service.

Optimized for Structured Data Retrieval

Ensures AI retrieves relevant CRM records quickly and accurately.

---

### **Question 41**
**Câu hỏi:**
*(Single choice)*
Universal Containers aims to streamline the sales team's daily tasks by using AI. When considering these new workflows, which improvement requires the use of Prompt Builder?

**Các phương án:**
* **A.** Populate an Al-generated time-to close estimation to opportunities
* **B.** Populate an AI generated summary field for sales contracts.
* **C.** Populate an Al generated lead score for new leads.

**Đáp án đúng:** **B. Populate an AI generated summary field for sales contracts.**

**Giải thích:**
Prompt Builder is explicitly required to create AI-generated summary fields via prompt templates. These fields use natural language instructions to extract or synthesize information (e.g., summarizing contract terms). Time-to-close estimations (A) and lead scores (C) are typically handled by predictive AI (e.g., Einstein Opportunity Scoring) or analytics tools, which do not require Prompt Builder.

---

### **Question 42**
**Câu hỏi:**
*(Single choice)*
When a verified customer in a help center says, "I want to upgrade my service plan," an AI agent needs to complete the following tasks:

- Verify identity and entitlement.

- Create a new quote.

- Calculate a prorated upgrade amount.

- Escalate to an Account Executive (AE) only if the reorder exceeds USD

25,000.

Which type of agent should an AgentForce Specialist build to support this use case?

**Các phương án:**
* **A.** Service Agent to resolve the case end-to-end and create a new opportunity for the sales team
* **B.** Sales Agent to handle the upsell and large-deal escalation
* **C.** Employee Agent to orchestrate internal logistics and finance

**Đáp án đúng:** **B. Sales Agent to handle the upsell and large-deal escalation** *(suy ra: theo FreeCram; CHƯA CHẮC, các nguồn ôn thi chia giữa A và B)*

**Giải thích:**
Comprehensive and Detailed Explanation From Exact Extract of AgentForce Documents: According to the AgentForce Specialist Implementation Guide and Agent Type Configuration Reference, this scenario represents a revenue-generating interaction where the AI agent is directly handling an upsell process. The tasks include verifying the customer's entitlement, generating a new quote, and calculating a prorated amount -- all of which align with the Sales Agent configuration type in AgentForce.

The Sales Agent is specifically designed to manage lead conversion, quoting, upselling, renewals, and escalation logic for higher-value opportunities. AgentForce documentation emphasizes that when an interaction involves quote generation, pricing calculations, or escalations to an Account Executive for large deal handling, the correct design is a Sales Agent.

---

### **Question 43**
**Câu hỏi:**
*(Single choice)*
An Agentforce Specialist is tasked with analyzing Agent interactions, looking into user inputs, requests, and queries to identify patterns and trends. What functionality allows the Agentforce Specialist to achieve this?

**Các phương án:**
* **A.** Agent Event Logs dashboard.
* **B.** AI Audit and Feedback Data dashboard.
* **C.** User Utterances dashboard.

**Đáp án đúng:** **C. User Utterances dashboard.** *(suy ra: bộ đã review)*

**Giải thích:**
The task requires analyzing user inputs, requests, and queries to identify patterns and trends in Agentforce interactions.

---

### **Question 44**
**Câu hỏi:**
*(Single choice)*
What is the purpose of applying filters in a custom retriever configuration?

**Các phương án:**
* **A.** Filters narrow the search results by applying up to 10 conditions based on fields defined in the search index, thereby enhancing the relevancy of the content returned.
* **B.** Filters automatically encrypt and mask sensitive fields in the search index to ensure that only non- confidential information is retrieved for public queries.
* **C.** Filters reformat and aggregate multiple documents into a single summary output to streamline and unify retriever output for more efficient and accurate Al grounding.

**Đáp án đúng:** **A. Filters narrow the search results by applying up to 10 conditions based on fields defined in the search index, thereby enhancing the relevancy of the content returned.**

**Giải thích:**
The AgentForce Retriever Configuration Guide specifies that filters are used to refine and constrain search results within a retriever setup. Filters operate by applying conditions (up to 10) on indexed fields such as document type, category, region, or update date. This targeted filtering ensures that the retrieved data is highly relevant to the current user query or context.

For instance, an AgentForce retriever could be configured to include only documents tagged as "Active" or within a specific product line, reducing noise and improving grounding accuracy for the LLM. This mechanism supports precision retrieval, which directly improves both the accuracy and reliability of generated responses.

---

### **Question 45**
**Câu hỏi:**
*(Single choice)*
An Agentforce Agent has been developed with multiple topics and Agent Actions that use flows and Apex. Which options are available for deploying these to production?

**Các phương án:**
* **A.** Deploy the flows and Apex using normal deployment tools and manually create the agent-related items in production.
* **B.** Use only change sets because the Salesforce CLI does not currently support the deployment of agent-related metadata.
* **C.** Deploy flows, Apex, and all agent-related items using either change sets or the Salesforce CLI/Metadata API.

**Đáp án đúng:** **C. Deploy flows, Apex, and all agent-related items using either change sets or the Salesforce CLI/Metadata API.** *(suy ra: đọc giải thích)*

**Giải thích:**
Why is "Deploy flows, Apex, and all agent-related items using either change sets or the Salesforce CLI/Metadata API" the correct answer?

When deploying an Agentforce Agent with multiple topics and Agent Actions that use flows and Apex, a complete deployment solution is required. Change sets and the Salesforce CLI/Metadata API support the deployment of flows, Apex code, and agent-related metadata.

Key Considerations for Agentforce Deployments:

Supports Deployment of All Required Components

Agentforce Agents include flows, Apex classes, topics, and agent actions.

Change sets and Salesforce CLI/Metadata API allow deployment of all these components together, ensuring a smooth transition to production.

Agentforce Metadata Can Be Deployed Using Standard Tools

Change Sets: Allows admins to move configurations, custom objects, and metadata between Salesforce environments.

Salesforce CLI/Metadata API: Enables scripted deployments, automating the transfer of Agentforce configurations.

Ensures a Complete Migration Without Manual Configuration

Deploying all components together reduces the risk of misconfiguration.

Automating deployments using the Metadata API ensures consistency across environments.

---

### **Question 46**
**Câu hỏi:**
*(Single choice)*
In Model Playground, which hyperparameters of an existing Salesforce-enabled foundational model can An Agentforce change?

**Các phương án:**
* **A.** Temperature, Frequency Penalty, Presence Penalty
* **B.** Temperature, Top-k sampling, Presence Penalty
* **C.** Temperature, Frequency Penalty, Output Tokens

**Đáp án đúng:** **A. Temperature, Frequency Penalty, Presence Penalty** *(suy ra: bộ đã review)*

**Giải thích:**
In Model Playground, An Agentforce working with a Salesforce-enabled foundational model has control over specific hyperparameters that can directly affect the behavior of the generative model:

Temperature: Controls the randomness of predictions. A higher temperature leads to more diverse outputs, while a lower temperature makes the model's responses more focused and deterministic.

Frequency Penalty: Reduces the likelihood of the model repeating the same phrases or outputs frequently.

Presence Penalty: Encourages the model to introduce new topics in its responses, rather than sticking with familiar, previously mentioned content.

These hyperparameters are adjustable to fine-tune the model's responses, ensuring that it meets the desired behavior and use case requirements. Salesforce documentation confirms that these three are the key tunable hyperparameters in the Model Playground.

For more details, refer to Salesforce AI Model Playground guidance from Salesforce's official documentation on foundational model adjustments.

---

### **Question 47**
**Câu hỏi:**
*(Single choice)*
An Agentforce at Universal Containers is working on a prompt template to generate personalized emails for product demonstration requests from customers. It is important for the Al-generated email to adhere strictly to the guidelines, using only associated opportunity information, and to encourage the recipient to take the desired action. How should the Agentforce Specialist include these instructions on a new line in the prompt template?

**Các phương án:**
* **A.** Surround them with triple quotes (""").
* **B.** Make sure merged fields are defined.
* **C.** Use curly brackets {} to encapsulate instructions.

**Đáp án đúng:** **A. Surround them with triple quotes (""").** *(suy ra: bộ đã review)*

**Giải thích:**
In Salesforce prompt templates, instructions that guide how the Large Language Model (LLM) should generate content (in this case, personalized emails) can be included by surrounding the instruction text with triple quotes ("""). This formatting ensures that the LLM adheres to the specific instructions while generating the email content.

The use of triple quotes allows the AI to understand that the enclosed text is a directive for how to approach the task, such as limiting the content to associated opportunity information or encouraging a specific action from the recipient.

---

### **Question 48**
**Câu hỏi:**
*(Single choice)*
Universal Containers (UC) needs to create a prompt template that provides a detailed product description based on the latest product data. The description will be used in marketing materials to ensure consistency and accuracy. Which prompt template type should UC use?

**Các phương án:**
* **A.** Record Summary
* **B.** Field Generation
* **C.** Sales Email

**Đáp án đúng:** **A. Record Summary** *(suy ra: bộ đã review)*

**Giải thích:**
*(PDF không có giải thích)*

---

### **Question 49**
**Câu hỏi:**
*(Single choice)*
What is An Agentforce able to do when the "Enrich event logs with conversation data" setting in Agent is enabled?

**Các phương án:**
* **A.** View the user click path that led to each copilot action.
* **B.** View session data including user Input and copilot responses for sessions over the past 7 days.
* **C.** Generate details reports on all Copilot conversations over any time period.

**Đáp án đúng:** **B. View session data including user Input and copilot responses for sessions over the past 7 days.** *(suy ra: bộ đã review)*

**Giải thích:**
When the "Enrich event logs with conversation data" setting is enabled in Agent, it allows An Agentforce or admin to view session data, including both the user input and copilot responses from interactions over the past 7 days. This data is crucial for monitoring how the copilot is being used, analyzing its performance, and improving future interactions based on past inputs.

This setting enriches the event logs with detailed conversational data for better insights into the interaction history, helping Agentforce Specialists track AI behavior and user engagement.

---

### **Question 50**
**Câu hỏi:**
*(Single choice)*
Universal Containers (UC) needs to improve the agent productivity in replying to customer chats.

Which generative AI feature should help UC address this issue?

**Các phương án:**
* **A.** Case Summaries
* **B.** Service Replies
* **C.** Case Escalation

**Đáp án đúng:** **B. Service Replies** *(suy ra: đọc giải thích)*

**Giải thích:**
Service Replies: This generative AI feature automates and assists in generating accurate, contextual, and efficient replies for customer service agents. It uses past interactions, case data, and the context of the conversation to provide draft responses, thereby enhancing productivity and reducing response times.

Case Summaries: Summarizes case information but does not assist directly in replying to customer chats.

Case Escalation: Refers to moving cases to higher-level support teams but does not address the need to improve chat response productivity.

Thus, Service Replies is the best feature for this requirement as it directly aligns with improving agent efficiency in replying to chats.

---

### **Question 51**
**Câu hỏi:**
*(Single choice)*
Which action should an admin take if an Agentforce agent consistently fails on edge cases?

**Các phương án:**
* **A.** Increase autonomy
* **B.** Remove human oversight
* **C.** Add fallback and escalation paths
* **D.** Disable logging

**Đáp án đúng:** **C. Add fallback and escalation paths** *(suy ra: đọc giải thích)*

**Giải thích:**
Fallbacks and escalation paths ensure reliability when agents encounter edge cases.

---

### **Question 52**
**Câu hỏi:**
*(Single choice)*
What is true of Agentforce Testing Center?

**Các phương án:**
* **A.** Running tests risks modifying CRM data in a production environment.
* **B.** Running tests does not consume Einstein Requests.
* **C.** Agentforce Testing Center can only be used in a production environment.

**Đáp án đúng:** **A. Running tests risks modifying CRM data in a production environment.** *(suy ra: Trailhead: chạy test có thể sửa dữ liệu CRM và vẫn tốn request/credit; FreeCram chọn B là sai)*

**Giải thích:**
The Agentforce Testing Center is a tool in Agentforce Studio for validating agent performance.

---

### **Question 53**
**Câu hỏi:**
*(Single choice)*
An Agentforce Specialist created a Field Generation prompt template. What should the Agentforce Specialist do to expose the template to the user?

**Các phương án:**
* **A.** Use a screen flow to associate the Field Generation prompt template.
* **B.** Associate the template with the form field on the Lightning page.
* **C.** Call a template using an autolaunched flow.

**Đáp án đúng:** **B. Associate the template with the form field on the Lightning page.** *(suy ra: giải thích trùng ý, bộ đã review)*

**Giải thích:**
The Field Generation prompt template type is specifically designed to enable generative AI within the context of a Salesforce record field. To expose this functionality to an end-user, the Agentforce Specialist must associate the template with the form field on the Lightning page (B). This is accomplished using the Lightning App Builder:

The Agentforce Specialist first creates a custom field (often a Long Text Area or Rich Text Area) on the desired object to store the AI-generated output.

In the Lightning App Builder for the object's Record Page, the Specialist selects the field component.

In the properties panel for that field component, there is a setting (often a dropdown) to select an active Field Generation Prompt Template.

Once associated, an Einstein icon (or "Generate" button) appears next to the field on the record page, allowing the user to click it to run the prompt, review the AI-generated content, and then decide to use it to populate the field.

---

### **Question 54**
**Câu hỏi:**
*(Single choice)*
An Al Specialist is tasked with configuring a generative model to create personalized sales emails using customer data stored in Salesforce. The AI Specialist has already fine-tuned a large language model (LLM) on the OpenAI platform. Security and data privacy are critical concerns for the client. How should the Agentforce Specialist integrate the custom LLM into Salesforce?

**Các phương án:**
* **A.** Create an application of the custom LLM and embed it in Sales Cloud via iFrame.
* **B.** Add the fine-tuned LLM in Einstein Studio Model Builder.
* **C.** Enable model endpoint on OpenAl and make callouts to the model to generate emails.

**Đáp án đúng:** **B. Add the fine-tuned LLM in Einstein Studio Model Builder.** *(suy ra: giải thích trùng ý, bộ đã review)*

**Giải thích:**
Since security and data privacy are critical, the best option for the Agentforce Specialist is to integrate the fine-tuned LLM (Large Language Model) into Salesforce by adding it to Einstein Studio Model Builder. Einstein Studio allows organizations to bring their own AI models (BYOM), ensuring the model is securely managed within Salesforce's environment, adhering to data privacy standards.

---

### **Question 55**
**Câu hỏi:**
*(Single choice)*
A company wants an Agentforce agent to update Case records and execute Flows on behalf of support agents. Which security model ensures the agent does NOT exceed the user's data access?

**Các phương án:**
* **A.** System Mode execution
* **B.** Einstein Trust Layer only
* **C.** Running the agent in the user context
* **D.** Public API access

**Đáp án đúng:** **C. Running the agent in the user context** *(suy ra: đọc giải thích)*

**Giải thích:**
Running the agent in user context ensures it respects the user's permissions, sharing rules, and field-level security.

---

### **Question 56**
**Câu hỏi:**
*(Single choice)*
An Agentforce is considering using a Field Generation prompt template type. What should the Agentforce Specialist check before creating the Field Generation prompt to ensure it is possible for the field to be enabled for generative AI?

**Các phương án:**
* **A.** That the field chosen must be a rich text field with 255 characters or more.
* **B.** That the org is set to API version 59 or higher
* **C.** That the Lightning page layout where the field will reside has been upgraded to Dynamic Forms

**Đáp án đúng:** **C. That the Lightning page layout where the field will reside has been upgraded to Dynamic Forms**

**Giải thích:**
Before creating a Field Generation prompt template in Agentforce, the Specialist must ensure that the target field is available on a Dynamic Form-enabled Lightning page layout. Field Generation prompt templates work by embedding AI-generated suggestions directly into editable record fields on the Lightning record page. This functionality requires Dynamic Forms, which allow fields to be placed and managed as individual components on the Lightning page. Without Dynamic Forms enabled, the AI cannot surface suggestions directly into the field.Generation templates.

---

### **Question 57**
**Câu hỏi:**
*(Single choice)*
A company wants to retrieve patient history details to augment the Al agent response. [he company wants to leverage the Data Cloud search index feature. What is best practice when considering retrieval-augrmented generation (RAG) for information that may contain personally identifiable information (PII)?

**Các phương án:**
* **A.** Depend on the agent's prompt to avoid exposing PII.
* **B.** Encrypt embeddings, but still index PII records.
* **C.** Mask sensitive fields and index only non-PII data.

**Đáp án đúng:** **C. Mask sensitive fields and index only non-PII data.**

**Giải thích:**
According to the AgentForce Data Governance and RAG Security Guidelines, when implementing retrieval-augmented generation (RAG) using Data Cloud search indexes, best practice is to ensure that personally identifiable information (PII) and other sensitive data are never indexed or embedded in the retrieval system.

The documented recommendation is to mask or exclude sensitive fields before creating embeddings or indexing content. This prevents the large language model (LLM) from accessing or generating responses that could inadvertently expose confidential information. Masking can include redacting names, IDs, contact details, or any regulated medical information.

---

### **Question 58**
**Câu hỏi:**
*(Single choice)*
Universal Containers wants to reduce overall customer support handling time by minimizing the time spent typing routine answers for common questions in-chat, and reducing the post-chat analysis by suggesting values for case fields. Which combination of Agentforce for Service features enables this effort?

**Các phương án:**
* **A.** Einstein Reply Recommendations and Case Classification
* **B.** Einstein Reply Recommendations and Case Summaries
* **C.** Einstein Service Replies and Work Summaries

**Đáp án đúng:** **A. Einstein Reply Recommendations and Case Classification** *(suy ra: giải thích trùng ý, bộ đã review)*

**Giải thích:**
Universal Containers (UC) aims to streamline customer support by addressing two goals: reducing in-chat typing time for routine answers and minimizing post-chat analysis by auto-suggesting case field values. In Salesforce Agentforce for Service, Einstein Reply Recommendations and Case Classification (Option A) are the ideal combination to achieve this. Einstein Reply Recommendations: This feature uses AI to suggest pre-formulated responses based on chat context, historical data, and Knowledge articles. By providing agents with ready-to-use replies for common questions, it significantly reduces the time spent typing routine answers, directly addressing UC's first goal.

Case Classification: This capability leverages AI to analyze case details (e.g., chat transcripts) and suggest values for case fields (e.g., Subject, Priority, Resolution) during or after the interaction. By automating field population, it reduces post-chat analysis time, fulfilling UC's second goal.

---

### **Question 59**
**Câu hỏi:**
*(Single choice)*
What does it mean when a prompt template version is described as immutable?

**Các phương án:**
* **A.** After a prompt template version is activated, no further changes can be saved to that version.
* **B.** Only the latest version of a template can be activated.
* **C.** Every modification on a template will be saved as a new version automatically.

**Đáp án đúng:** **A. After a prompt template version is activated, no further changes can be saved to that version.** *(suy ra: bộ đã review)*

**Giải thích:**
According to the AgentForce Prompt Template Versioning Guide, when a prompt template version is marked as immutable, it means that no edits or modifications can be made to that version after it has been activated. This ensures that the logic, wording, and grounding parameters tied to that version remain locked and consistent for auditing, reproducibility, and compliance purposes.

If further changes are required, the system automatically creates a new draft version of the template. The old version remains immutable and preserved for traceability.

---

### **Question 60**
**Câu hỏi:**
*(Single choice)*
What is the correct process to leverage Prompt Builder in a Salesforce org?

**Các phương án:**
* **A.** Select the appropriate prompt template type to use, select one of Salesforce's standard prompts, determine the object to associate the prompt, select a record to validate against, and associate the prompt to an action.
* **B.** Select the appropriate prompt template type to use, develop the prompt within the prompt workspace, select resources to dynamically insert CRM-derived grounding data, pick the model to use, and test and validate the generated responses.
* **C.** Enable the target object for generative prompting, develop the prompt within the prompt workspace, select records to fine-tune and ground the response, enable the Trust Layer, and associate the prompt to an action.

**Đáp án đúng:** **B. Select the appropriate prompt template type to use, develop the prompt within the prompt workspace, select resources to dynamically insert CRM-derived grounding data, pick the model to use, and test and validate the generated responses.** *(suy ra: bộ đã review)*

**Giải thích:**
When using Prompt Builder in a Salesforce org, the correct process involves several important steps:

Select the appropriate prompt template type based on the use case.

Develop the prompt within the prompt workspace, where the template is created and customized. Select CRM-derived grounding data to be dynamically inserted into the prompt, ensuring that the AI-generated responses are based on accurate and relevant data.

Pick the model to use for generating responses, either using Salesforce's built-in models or custom ones.

Test and validate the generated responses to ensure accuracy and effectiveness.

---

### **Question 61**
**Câu hỏi:**
*(Single choice)*
The Agentforce Specialist for Cloud Kicks wants to create an agent that will allow the sales staff to schedule their daily tasks and assist in providing detailed explanations behind product prices and deals. Following Salesforce best practices, which type of agent should they create?

**Các phương án:**
* **A.** Sales Agent
* **B.** Employee Agent
* **C.** Service Agent

**Đáp án đúng:** **B. Employee Agent** *(suy ra: người dùng là nhân viên nội bộ nên là Employee Agent; FreeCram chọn Sales Agent)*

**Giải thích:**
*(PDF không có giải thích)*

---

### **Question 62**
**Câu hỏi:**
*(Single choice)*
Universal Containers wants to automatically populate the Description field on the Account object.

**Các phương án:**
* **A.** Flex
* **B.** Field Generation
* **C.** Sales Email

**Đáp án đúng:** **B. Field Generation** *(suy ra: bộ đã review)*

**Giải thích:**
*(PDF không có giải thích)*

---

### **Question 63**
**Câu hỏi:**
*(Single choice)*
Cloud Kicks (CK) recently finished the development of a new prompt template that uses its own large language model (LLM). CK is deploying a prompt template from a sandbox to a production org, and is receiving an error. When trying to deploy the change set, CK is getting an error related to the LLM used in the prompt template. What is the cause of the error?

**Các phương án:**
* **A.** The prompt does not specify that it is a custom LLM.
* **B.** BYOLLM is not yet supported for in prompt templates in production.
* **C.** The name of the LLM does not match in sandbox and production.

**Đáp án đúng:** **C. The name of the LLM does not match in sandbox and production.** *(suy ra: bộ đã review)*

**Giải thích:**
As documented in the AgentForce Prompt Template and BYOLLM (Bring-Your-Own-LLM) Deployment Guide, each prompt template references a specific LLM configuration by name and ID. When migrating components between environments (e.g., from sandbox to production), the referenced LLM must also exist in the target org with the exact same name and identifier.

If the LLM configuration is missing or named differently in production, the deployment fails, as the prompt template cannot resolve its model dependency.

---

### **Question 64**
**Câu hỏi:**
*(Single choice)*
Before deploying an Agentforce agent to production, which step is MOST critical?

**Các phương án:**
* **A.** Disable debug logs
* **B.** Grant admin permissions
* **C.** Test with real-world scenarios and monitor outputs
* **D.** Increase API limits

**Đáp án đúng:** **C. Test with real-world scenarios and monitor outputs** *(suy ra: đọc giải thích)*

**Giải thích:**
Testing with real scenarios and monitoring outputs ensures accuracy, safety, and business alignment.

---

### **Question 65**
**Câu hỏi:**
*(Single choice)*
An Agentforce agent is designed to recommend next steps but NOT execute them automatically. What is this an example of?

**Các phương án:**
* **A.** Fully autonomous agent
* **B.** Read-only agent
* **C.** Advisory (copilot-style) agent
* **D.** Background system agent

**Đáp án đúng:** **C. Advisory (copilot-style) agent** *(suy ra: đọc giải thích)*

**Giải thích:**
Advisory agents recommend actions while leaving execution to humans.

---

### **Question 66**
**Câu hỏi:**
*(Single choice)*
The Agentforce Specialist of Northern Trail Outfitters reviewed the organization's data masking settings within the Configure Data Masking menu within Setup. Upon assessing all of the fields, a few additional fields were deemed sensitive and have been masked within Einstein's Trust Layer. Which steps should the Agentforce Specialist take upon modifying the masked fields?

**Các phương án:**
* **A.** Turn off the Einstein Trust Layer and turn it on again.
* **B.** Test and confirm that the responses generated from prompts that utilize the data and masked data do not adversely affect the quality of the generated response
* **C.** Turn on Einstein Feedback so that end users can report if there are any negative side effects on AI features.

**Đáp án đúng:** **B. Test and confirm that the responses generated from prompts that utilize the data and masked data do not adversely affect the quality of the generated response** *(suy ra: bộ đã review)*

**Giải thích:**
After modifying masked fields in Einstein's Trust Layer, the next important step is to test and confirm that the responses generated by prompts utilizing the newly masked data still meet quality standards. This ensures that masking sensitive information does not negatively impact the usefulness or accuracy of the AI-generated content. Thorough testing helps identify any issues in prompt performance that could arise due to masking, and adjustments can be made if needed.

---

### **Question 67**
**Câu hỏi:**
*(Single choice)*
Universal Containers (UC) uses a file upload-based data library and custom prompt to support AI-driven training content. However, users report that the AI frequently returns outdated documents. Which corrective action should UC implement to improve content relevancy?

**Các phương án:**
* **A.** Switch the data library source from file uploads to a Knowledge-based data library, because Salesforce Knowledge bases automatically manage document recency, ensuring current documents are returned.
* **B.** Configure a custom retriever that includes a filter condition limiting retrieval to documents updated within a defined recent period, ensuring that only current content is used for AI responses.
* **C.** Continue using the default retriever without filters, because periodic re-uploads will eventually phase out outdated documents without further configuration or the need for custom retrievers.

**Đáp án đúng:** **B. Configure a custom retriever that includes a filter condition limiting retrieval to documents updated within a defined recent period, ensuring that only current content is used for AI responses.** *(suy ra: bộ đã review)*

**Giải thích:**
UC's issue is that their file upload-based Data Library (where PDFs or documents are uploaded and indexed into Data Cloud's vector database) is returning outdated training content in AI responses. To improve relevancy by ensuring only current documents are retrieved, the most effective solution is to configure a custom retriever with a filter (Option B). In Agentforce, a custom retriever allows UC to define specific conditions-such as a filter on a "Last Modified Date" or similar timestamp field-to limit retrieval to documents updated within a recent period (e.g., last

6 months). This ensures the AI grounds its responses in the most current content, directly addressing the problem of outdated documents without requiring a complete overhaul of the data source.

---

### **Question 68**
**Câu hỏi:**
*(Single choice)*
Leadership needs to populate a dynamic form field with a summary or description created by a large language model (LLM) to facilitate more productive conversations with customers. Leadership also wants to keep a human in the loop to be considered in their AI strategy. Which prompt template type should the Agentforce Specialist recommend?

**Các phương án:**
* **A.** Field Generation
* **B.** Sales Email
* **C.** Record Summary

**Đáp án đúng:** **A. Field Generation** *(suy ra: đọc giải thích)*

**Giải thích:**
Why is "Field Generation" the correct answer?

In Agentforce, the Field Generation prompt template type is designed to populate dynamic form fields with AI-generated content, such as summaries or descriptions created by a large language model (LLM).

Key Considerations for Using Field Generation in Dynamic Forms:

AI-Powered Summarization in Form Fields

Field Generation templates allow real-time AI-generated summaries based on customer data. The summary is dynamically populated in the form field for the sales or service representative to review.

Human-in-the-Loop AI Strategy

Since leadership wants a human to be involved, Field Generation ensures the AI-generated content is editable before submission.

This keeps a human-in-the-loop, allowing manual review before finalizing responses.

Works with Salesforce Dynamic Forms

Field Generation templates integrate seamlessly with Salesforce Dynamic Forms, ensuring AI-powered insights are embedded within form layouts.

---

### **Question 69**
**Câu hỏi:**
*(Single choice)*
Universal Containers wants its AI agent to answer customer questions with precise and up-to-date information. How does an Agentforce Data Library simplify and enable this?

**Các phương án:**
* **A.** It automates the ingestion, taxonomical classification and storage of knowledge in Data Cloud for precision keyword search retrieval to ground prompts and agents with relevant information.
* **B.** It automates the ingestion, Indexing of data, and creates a default retriever to be used in prompts and agents for grounding with relevant information.
* **C.** It automates the ingestion and optical character recognition (OCR) processing of any PDF, and indexes them to enable regular SQL query retrieval to ground prompts and agents with relevant information.

**Đáp án đúng:** **B. It automates the ingestion, Indexing of data, and creates a default retriever to be used in prompts and agents for grounding with relevant information.** *(suy ra: bộ đã review)*

**Giải thích:**
Why is "Automates Ingestion, Indexing, and Default Retriever Creation" the correct answer?

An Agentforce Data Library is a key component in ensuring that an AI agent provides precise and up-to-date responses by:

Automating data ingestion -> Brings in data from various sources.

Indexing the data -> Organizes it efficiently for AI retrieval.

Creating a default retriever -> Enables the AI to fetch relevant data dynamically when answering customer queries.

Key Features of an Agentforce Data Library:

Automates Data Ingestion

Integrates real-time and historical data into Salesforce Data Cloud.

Ensures that relevant updates are continuously fed into the AI system.

Indexes Data for Efficient Retrieval

Enhances searchability for quick, context-aware responses.

Enables fast AI response times while maintaining accuracy.

Creates a Default Retriever

AI agents use the retriever to fetch the most relevant and current information.

The retriever grounds AI-generated responses using structured and indexed data.

---

### **Question 70**
**Câu hỏi:**
*(Single choice)*
After a successful implementation of Agentforce Sates Agent with sales users. Universal Containers now aims to deploy it to the service team. Which key consideration should the Agentforce Specialist keep in mind for this deployment?

**Các phương án:**
* **A.** Assign the Agentforce for Service permission to the Service Cloud users.
* **B.** Assign the standard service actions to Agentforce Service Agent.
* **C.** Review and test standard and custom Agent topics and actions for Service Center use cases.

**Đáp án đúng:** **C. Review and test standard and custom Agent topics and actions for Service Center use cases.** *(suy ra: bộ đã review)*

**Giải thích:**
When deploying Einstein Agent (formerly Agentforce) from Sales to Service Cloud:

Agent Topics and Actions are context-specific. Service Cloud use cases (e.g., case resolution, knowledge retrieval) require validation of existing topics/actions to ensure alignment with service workflows.

---

### **Question 71**
**Câu hỏi:**
*(Single choice)*
What is the primary function of the reasoning engine in Agentforce?

**Các phương án:**
* **A.** Identifying agent topics and actions to respond to user utterances
* **B.** Offering real-time natural language response during conversations
* **C.** Generating record queries based on conversation history

**Đáp án đúng:** **A. Identifying agent topics and actions to respond to user utterances** *(suy ra: giải thích trùng ý, bộ đã review)*

**Giải thích:**
Why is "Identifying agent topics and actions to respond to user utterances" the correct answer? In Agentforce, the reasoning engine plays a critical role in interpreting user queries and determining the appropriate agent response.

Key Functions of the Reasoning Engine in Agentforce:

Analyzing User Intent

The reasoning engine interprets the meaning behind natural language user inputs.

It maps user utterances to predefined topics to determine the correct AI-generated response. Selecting the Appropriate Agent Action

The engine evaluates available actions and selects the best response based on the detected topic.

For example, if a user asks, "What is my current account balance?", the reasoning engine: Identifies the topic: "Account Information"

Chooses the correct action: "Retrieve account balance"

Executes the action and returns the response

Ensuring AI Accuracy and Context Awareness

The reasoning engine grounds AI-generated responses in relevant Salesforce data, ensuring accurate outputs.

---

### **Question 72**
**Câu hỏi:**
*(Single choice)*
Universal Containers is building a digital shopping assistant that needs to dynamically generate product recommendations using information from the company's external product recommendation predictive model through APIs. Which Agentforce capability should make it easier for the agent to consume the external product recommendation tool?

**Các phương án:**
* **A.** Model Context Protocol (MCP)
* **B.** Hugging Face
* **C.** Agent-to-Agent (A2A) protocol

**Đáp án đúng:** **A. Model Context Protocol (MCP)** *(suy ra: giải thích trùng ý, bộ đã review)*

**Giải thích:**
Per the AgentForce Integration and AI Architecture Guide, the Model Context Protocol (MCP) enables agents to interact dynamically with external predictive or AI models. The documentation states:

"Through MCP, agents can discover, connect, and invoke external models via standardized schema definitions. This allows agents to use third-party tools-like recommendation engines or classifiers-without pre-coding fixed API calls."

---

### **Question 73**
**Câu hỏi:**
*(Single choice)*
Which element in the Omni-Channel Flow should be used to connect the flow with the agent?

**Các phương án:**
* **A.** Route Work Action
* **B.** Assignment
* **C.** Decision

**Đáp án đúng:** **A. Route Work Action** *(suy ra: bộ đã review)*

**Giải thích:**
UC is integrating an Agentforce agent with Omni-Channel Flow to route work.

---

### **Question 74**
**Câu hỏi:**
*(Single choice)*
Universal Containers built a Field Generation prompt template that worked for many records, but users are reporting random failures with token limit errors. What is the cause of the random nature of this error?

**Các phương án:**
* **A.** The template type needs to be switched to Flex to accommodate the variable amount of tokens generated by the prompt grounding.
* **B.** The number of tokens generated by the dynamic nature of the prompt template will vary by record.
* **C.** The number of tokens that can be processed by the LLM varies with total user demand.

**Đáp án đúng:** **B. The number of tokens generated by the dynamic nature of the prompt template will vary by record.** *(suy ra: giải thích nêu rõ, bộ đã review)*

**Giải thích:**
In Salesforce Agentforce, prompt templates are used to generate dynamic responses or field values by leveraging an LLM, often with grounding data from Salesforce records or external sources. The scenario describes a Field Generation prompt template that fails intermittently with token limit errors, indicating that the issue is tied to exceeding the LLM's token capacity (e.g., input + output tokens). The random nature of these failures suggests variability in the token count across different records, which is directly addressed by Option B.

Prompt templates in Agentforce can be dynamic, meaning they pull in record-specific data (e.g., customer names, descriptions, or other fields) to generate output. Since the data varies by record-some records might have short text fields while others have lengthy ones-the total number of tokens (words, characters, or subword units processed by the LLM) fluctuates. When the token count exceeds the LLM's limit (e.g., 4,096 tokens for some models), the process fails, but this only happens for records with higher token-generating data, explaining the randomness.

---

### **Question 75**
**Câu hỏi:**
*(Single choice)*
The marketing team at Universal Containers is looking for a way personalize emails based on customer behavior, preferences, and purchase history. Why should the team use Agent as the solution?

**Các phương án:**
* **A.** To generate relevant content when engaging with each customer
* **B.** To analyze past campaign performance
* **C.** To send automated emails to all customers

**Đáp án đúng:** **A. To generate relevant content when engaging with each customer**

**Giải thích:**
Agent is designed to assist in generating personalized, AI-driven content based on customer data such as behavior, preferences, and purchase history. For the marketing team at Universal Containers, this is the perfect solution to create dynamic and relevant email content. By leveraging Agent, they can ensure that each customer receives tailored communications, improving engagement and conversion rates.

---

### **Question 76**
**Câu hỏi:**
*(Single choice)*
An Agentforce needs to create a Sales Email with a custom prompt template. They need to ground on the following data.

Opportunity Products Events near the customer Tone and voice examples

How should the Agentforce Specialist obtain related items?

**Các phương án:**
* **A.** Call prompt initiated flow to fetch and ground the required data.
* **B.** Create a flex template that takes the records in question as inputs.
* **C.** Utilize a standard email template and manually insert the required data fields.

**Đáp án đúng:** **A. Call prompt initiated flow to fetch and ground the required data.** *(suy ra: bộ đã review)*

**Giải thích:**
To ground a sales email on Opportunity Products, Events near the customer, and Tone and voice examples, the Agentforce Specialist should use a prompt-initiated flow. This flow can dynamically fetch the necessary data from related records in Salesforce and ground the generative AI output with contextually accurate information.

---

### **Question 77**
**Câu hỏi:**
*(Single choice)*
Universal Containers has PDF maintenance guides in an external folder, not yet in Salesforce. The team wants a standard, clicks-only setup for the Service Agent to use these documents. Which approach should the Agentforce Specialist implement?

**Các phương án:**
* **A.** Paste external PDF links into topic instructions and rely on the model to follow them, avoiding configuration of a retrieval source, index, or retriever action.
* **B.** Upload the PDFs as File source in the Agentforce Data Library which will build a Search Index, and create a retriever to ground responses from those documents.
* **C.** Configure Data Cloud to ingest file attachments and create custom index and retriever for product record and attachment data.

**Đáp án đúng:** **B. Upload the PDFs as File source in the Agentforce Data Library which will build a Search Index, and create a retriever to ground responses from those documents.** *(suy ra: bộ đã review)*

**Giải thích:**
According to the AgentForce Data Library and Retrieval Configuration Guide, when organizations have external PDF or text documents that need to be used by an AI agent, the recommended clicks-only approach is to upload the documents as a File Source in the AgentForce Data Library. The system automatically processes the uploaded files, chunks their content, builds a Search Index, and allows you to create a retriever to ground agent responses from those indexed documents.

This method requires no code or manual integration and ensures that all document content becomes queryable through retrieval-augmented generation (RAG).

---

### **Question 78**
**Câu hỏi:**
*(Single choice)*
Universal Containers wants to use an Al agent to answer questions about warranties, Warranty information has already been uploaded as unstructured data in Data Cloud. When answering user questions, the results must be filterable by product line and ranked by recent updates. Which approach should the Agentforce Specialist implement?

**Các phương án:**
* **A.** Use the default retriever which automatically accounts for regency ranking.
* **B.** Build a custom retriever in Einstein Studio with product line filters and regency ranking.
* **C.** Apply semantic embeddings with default metadata filters to achieve the desired result

**Đáp án đúng:** **B. Build a custom retriever in Einstein Studio with product line filters and regency ranking.** *(suy ra: bộ đã review)*

**Giải thích:**
According to the AgentForce and Einstein Studio Integration Guide, when a business requires custom ranking or filtering logic (such as by product line and recency), the correct solution is to build a custom retriever in Einstein Studio. The documentation describes: "Custom retrievers in Einstein Studio enable configuration of metadata filters (e.g., product line) and custom ranking functions such as recency or relevance scoring. This allows fine-tuned control over retrieval beyond the default retriever's capabilities."

---

### **Question 79**
**Câu hỏi:**
*(Single choice)*
Universal Containers (UC) wants to enable its sales team to use AI to suggest recommended products from its catalog. Which type of prompt template should UC use?

**Các phương án:**
* **A.** Record summary prompt template
* **B.** Email generation prompt template
* **C.** Flex prompt template

**Đáp án đúng:** **C. Flex prompt template** *(suy ra: gợi ý sản phẩm từ catalog không thuộc loại template chuyên biệt nào nên dùng Flex)*

**Giải thích:**
UC needs an AI solution to suggest products from a catalog for its sales team.

---

### **Question 80**
**Câu hỏi:**
*(Single choice)*
How does Secure Data Retrieval ensure that only authorized users can access necessary Salesforce data for dynamic grounding?

**Các phương án:**
* **A.** Retrieves Salesforce data based on the 'Run As" users permissions.
* **B.** Retrieves Salesforce data based on the user's permissions executing the prompt.
* **C.** Retrieves Salesforces data based on the Prompt template's object permissions.

**Đáp án đúng:** **B. Retrieves Salesforce data based on the user's permissions executing the prompt.** *(suy ra: bộ đã review)*

**Giải thích:**
Secure Data Retrieval enforces Salesforce's security model by dynamically grounding data access in the permissions of the user executing the prompt. This ensures compliance with CRUD (Create, Read, Update, Delete) and FLS (Field-Level Security) settings, preventing unauthorized access to sensitive data. For example, if a user lacks access to a specific object or field, the AI model cannot retrieve it for dynamic grounding.

---

### **Question 81**
**Câu hỏi:**
*(Single choice)*
An Agentforce Specialist is creating a custom action in Agentforce. Which option is available for the Agentforce Specialist to choose for the custom Agent action?

**Các phương án:**
* **A.** Apex Trigger
* **B.** SOQL
* **C.** Flows

**Đáp án đúng:** **C. Flows** *(suy ra: bộ đã review)*

**Giải thích:**
The Agentforce Specialist is defining a custom action for an Agentforce agent in Agent Builder. Actions determine what the agent does (e.g., retrieve data, update records).

---

### **Question 82**
**Câu hỏi:**
*(Single choice)*
An Agentforce at Universal Containers (UC) is building with no-code tools only. They have many small accounts that are only touched periodically by a specialized sales team, and UC wants to maximize the sales operations team's time. UC wants to help prep the sales team for the calls by summarizing past purchases, interests in products shown by the Contact captured via Data Cloud, and a recap of past email and phone conversations for which there are transcripts. Which approach should the Agentforce Specialist recommend to achieve this use case?

**Các phương án:**
* **A.** Use a prompt template grounded on CRH and Data Cloud data using standard foundation model.
* **B.** Fine-Tune the standard foundational model due to the complexity of the data.
* **C.** Deploy UC's own custom foundational model on this data first.

**Đáp án đúng:** **A. Use a prompt template grounded on CRH and Data Cloud data using standard foundation model.** *(suy ra: bộ đã review)*

**Giải thích:**
For no-code implementations, Prompt Builder allows Agentforce Specialists to create prompt templates that dynamically ground responses in Salesforce CRM data (e.g., past purchases) and Data Cloud insights (e.g., product interests) without custom coding. The standard foundation model (e.g., Einstein GPT) can synthesize this data into summaries, leveraging structured and unstructured sources (e.g., email/phone transcripts). Fine-tuning (B) or custom models (C) require code and are unnecessary here, as the use case does not involve unique data patterns requiring model retraining.

---

### **Question 83**
**Câu hỏi:**
*(Single choice)*
Universal Containers wants to assign agents to improve department efficiency. Which configuration ensures the right tasks are handled by the right agents?

**Các phương án:**
* **A.** SDR Agent for lead qualification, Service Agent for support tickets, Employee Agent for HR requests
* **B.** Sales Coach Agent for lead and service Agent for HR requests, and Support tickets to ensure cases are available
* **C.** One Service Agent to efficiently handle each of these scenarios, which reduces the number of agent types needed for support

**Đáp án đúng:** **A. SDR Agent for lead qualification, Service Agent for support tickets, Employee Agent for HR requests** *(suy ra: bộ đã review)*

**Giải thích:**
According to the AgentForce Product Overview and Deployment Guide, Salesforce recommends using purpose-built agents to maximize efficiency across departments. The documentation states: "Each AgentForce agent type is optimized for a specific function - SDR Agent for sales development and lead nurturing, Service Agent for customer service and support cases, and Employee Agent for internal HR, IT, and productivity tasks." This separation ensures that each team benefits from a domain-specific agent equipped with the correct data access and actions.

---

### **Question 84**
**Câu hỏi:**
*(Single choice)*
Universal Containers (UC) is setting up a new Agentforce Service Agent. The company has sensitive medical product research stored internally and wants to ensure the agent cannot access it. What should UC da?

**Các phương án:**
* **A.** Assign the Agentforce Service Agent user the lowest possible role in the organization's hierarchy to block access.
* **B.** Disable the Agentforce Service Agent's ability to use any Salesforce custom object or related fields.
* **C.** Follow the principle of least privilege and avoid granting permission to view the Medical Product object or related

**Đáp án đúng:** **C. Follow the principle of least privilege and avoid granting permission to view the Medical Product object or related** *(suy ra: bộ đã review)*

**Giải thích:**
The AgentForce Security and Access Control Best Practices Guide emphasizes the principle of least privilege, which means granting each agent only the permissions strictly necessary to perform its defined tasks.

To prevent unauthorized access to sensitive data such as medical research, administrators should exclude permissions for the Medical Product object and related records from the AgentForce Service Agent's permission set group. This approach ensures that even if the reasoning engine processes a related query, it cannot retrieve or expose data it lacks access to.

---

### **Question 85**
**Câu hỏi:**
*(Single choice)*
What is the importance of Action Instructions when creating a custom Agent action?

**Các phương án:**
* **A.** Action Instructions define the expected user experience of an action.
* **B.** Action Instructions tell the user how to call this action in a conversation.
* **C.** Action Instructions tell the large language model (LLM) which action to use.

**Đáp án đúng:** **C. Action Instructions tell the large language model (LLM) which action to use.** *(suy ra: bộ đã review; giải thích lại nghiêng về A)*

**Giải thích:**
In Salesforce Agentforce, custom Agent actions are designed to enable AI-driven agents to perform specific tasks within a conversational context. Action Instructions are a critical component when creating these actions because they define the expected user experience by outlining how the action should behave, what it should accomplish, and how it interacts with the end user. These instructions act as a blueprint for the action's functionality, ensuring that it aligns with the intended outcome and provides a consistent, intuitive experience for users interacting with the agent. For example, if the action is to "schedule a meeting," the Action Instructions might specify the steps (e.g., gather date and time, confirm with the user) and the tone (e.g., professional, concise), shaping the user experience.

---

### **Question 86**
**Câu hỏi:**
*(Single choice)*
Universal Containers (UC) is Implementing Service AI Grounding to enhance its customer service operations. UC wants to ensure that its AI- generated responses are grounded in the most relevant data sources. The team needs to configure the system to include all supported objects for grounding. Which objects should UC select to configure Service AI Grounding?

**Các phương án:**
* **A.** Case, Knowledge, and Case Notes
* **B.** Case and Knowledge
* **C.** Case, Case Emails, and Knowledge

**Đáp án đúng:** **B. Case and Knowledge** *(suy ra: đọc giải thích)*

**Giải thích:**
Universal Containers (UC) is implementing Service AI Grounding to enhance its customer service operations. They aim to ensure that AI-generated responses are grounded in the most relevant data sources and need to configure the system to include all supported objects for grounding. Supported Objects for Service AI Grounding:

Case

Knowledge

Case Object:

Role in Grounding: Provides contextual data about customer inquiries, including case details, status, and history.

Benefit: Grounding AI responses in case data ensures that the information provided is relevant to the specific customer issue being addressed.

Knowledge Object:

Role in Grounding: Contains articles and documentation that offer solutions and information related to common issues.

Benefit: Utilizing Knowledge articles helps the AI provide accurate and helpful responses based on verified information.

Exclusion of Other Objects:

Case Notes and Case Emails:

Not Supported for Grounding: While useful for internal reference, these objects are not included in the supported objects for Service AI Grounding.

Reason: They may contain sensitive or unstructured data that is not suitable for AI grounding purposes.

---

### **Question 87**
**Câu hỏi:**
*(Single choice)*
Amid their busy schedules, sales reps at Universal Containers dedicate time to follow up with prospects and existing clients via email regarding renewals or new deals. They spend many hours throughout the week reviewing past communications and details about their customers before performing their outreach. Which standard Copilot action helps sales reps draft personalized emails to prospects by generating text based on previous successful communications?

**Các phương án:**
* **A.** Agent Action: Find Similar Opportunities
* **B.** Agent Action: Draft or Revise Sales Email
* **C.** Agent Action: Summarize Record

**Đáp án đúng:** **B. Agent Action: Draft or Revise Sales Email** *(suy ra: giải thích trùng ý, bộ đã review)*

**Giải thích:**
For sales reps who need to draft personalized emails based on previous communications, the Agentforce Specialist should recommend the Agent Action: Draft or Revise Sales Email. This action uses AI to generate or revise email content, leveraging past successful communications to create personalized and relevant outreach to prospects or clients.

Find Similar Opportunities is used for opportunity matching, not email drafting.

Summarize Record provides a summary of customer data but does not directly help with drafting emails.

---

### **Question 88**
**Câu hỏi:**
*(Single choice)*
How should an organization use the Einstein Trust layer to audit, track, and view masked data?

**Các phương án:**
* **A.** Utilize the audit trail that captures and stores all LLM submitted prompts in Data Cloud.
* **B.** In Setup, use Prompt Builder to send a prompt to the LLM requesting for the masked data.
* **C.** Access the audit trail in Setup and export all user-generated prompts.

**Đáp án đúng:** **A. Utilize the audit trail that captures and stores all LLM submitted prompts in Data Cloud.** *(suy ra: giải thích trùng ý, bộ đã review)*

**Giải thích:**
The Einstein Trust Layer is designed to ensure transparency, compliance, and security for organizations leveraging Salesforce's AI and generative AI capabilities. Specifically, for auditing, tracking, and viewing masked data, organizations can utilize:

Audit Trail in Data Cloud: The audit trail captures and stores all prompts submitted to large language models (LLMs), ensuring that sensitive or masked data interactions are logged. This allows organizations to monitor and audit all AI-generated outputs, ensuring that data handling complies with internal and regulatory guidelines. The Data Cloud provides the infrastructure for managing and accessing this audit data.

---

### **Question 89**
**Câu hỏi:**
*(Single choice)*
What is an Agentforce Specialist able to do when the `Enrich event logs with conversation data' setting in the Agentforce configuration is enabled?

**Các phương án:**
* **A.** View the user click path that led to each agent action.
* **B.** View session data including user input and agent responses for sessions.
* **C.** Generate details reports on all agent conversations over any time period.

**Đáp án đúng:** **B. View session data including user input and agent responses for sessions.** *(suy ra: bộ đã review)*

**Giải thích:**
The AgentForce Event and Logging Configuration Guide states that enabling "Enrich event logs with conversation data" allows administrators to capture session-level details, including both user inputs and agent responses. The documentation explains: "When this setting is enabled, conversation transcripts, user messages, and agent responses are appended to the event logs for improved visibility and troubleshooting."

---

### **Question 90**
**Câu hỏi:**
*(Single choice)*
Cloud Kicks (CK) is launching a new partner portal on Experience Cloud, CK wants to provide partners with an agent that can answer questions about product specifications from the knowledge base and allow them to submit a new Lead for a potential customer they've identified.

The agent must be accessible only to authenticated partner users on the portal. Which agent type is required to meet this scenario?

**Các phương án:**
* **A.** Sales Agent
* **B.** Commerce Agent
* **C.** Service Agent

**Đáp án đúng:** **C. Service Agent** *(suy ra: giải thích trùng ý, bộ đã review)*

**Giải thích:**
The required agent type is the Service Agent (C). The core function described-answering questions from the knowledge base-is the primary task of a Service Agent, which is designed for self-service support and knowledge article retrieval. Although the requirement also includes the ability to submit a new Lead, Service Agent models are highly configurable to include custom actions, such as a "Create Lead" action, using Agentforce Builder. Furthermore, the Service Agent type is intended to be deployed to external-facing Experience Cloud sites to provide support to external authenticated users, such as partners.

---

### **Question 91**
**Câu hỏi:**
*(Single choice)*
Universal Containers needs to create Data Cloud reports to understand agent behavior. Which data lake object (DLO) represents an overarching container capturing contiguous interactions with one or more Al agents?

**Các phương án:**
* **A.** AlAgentInteraction
* **B.** AlAgentInteractionMessage
* **C.** AlAgentSession

**Đáp án đúng:** **C. AlAgentSession** *(suy ra: đọc giải thích)*

**Giải thích:**
Per the AgentForce Data Cloud Integration Guide, the AI Agent Session (AIAGENTSESSION) object represents an overarching container that tracks a continuous interaction between one or more AI agents and a user. The document describes: "AI Agent Session is the parent container for a contiguous set of AI Agent interactions. It captures metadata, start and end times, and the relationship to individual messages exchanged during the session."

---

### **Question 92**
**Câu hỏi:**
*(Single choice)*
Universal Containers wants to use an external large language model (LLM) in Prompt Builder. What should An Agentforce recommend?

**Các phương án:**
* **A.** Use Apex to connect to an external LLM and ground the prompt.
* **B.** Use BYO-LLM functionality in Einstein Studio.
* **C.** Use Flow and External Services to bring data from an external LLM.

**Đáp án đúng:** **B. Use BYO-LLM functionality in Einstein Studio.** *(suy ra: bộ đã review)*

**Giải thích:**
Bring Your Own Large Language Model (BYO-LLM) functionality in Einstein Studio allows organizations to integrate and use external large language models (LLMs) within the Salesforce ecosystem. Universal Containers can leverage this feature to connect and ground prompts with external LLMs, allowing for custom AI model use cases and seamless integration with Salesforce data.

---

### **Question 93**
**Câu hỏi:**
*(Single choice)*
Universal Containers (UC) has configured a data library and wants to restrict indexing of knowledge articles to articles which are only publicly available in their knowledge base, UC also wants the agent to link sources that the large language model (LLM) grounded its response on. Which settings should help UC with this?

**Các phương án:**
* **A.** In the data library setting window, under Knowledge Settings, enable Use Public Knowledge Article and select Show sources,
* **B.** In the data library setting window, under Knowledge Settings, enable Use Public Knowledge Article. It is not possible to display articles that the LLM grounded its response in.
* **C.** Use Data Categories to categorize publicly available articles to index. Sources are automatically displayed when knowledge articles are categorized as Public.

**Đáp án đúng:** **A. In the data library setting window, under Knowledge Settings, enable Use Public Knowledge Article and select Show sources,**

**Giải thích:**
According to the AgentForce Data Library Configuration Guide, administrators can restrict indexing and retrieval of Knowledge articles to publicly available ones and enable source visibility for LLM-grounded responses. The documentation states:

"Within the data library settings, under Knowledge Settings, enable `Use Public Knowledge Articles' to ensure only publicly visible content is indexed. To display citations, enable `Show Sources' so the agent links the specific articles or data records used to ground its response."

---

### **Question 94**
**Câu hỏi:**
*(Single choice)*
An agent incorrectly updates records when given ambiguous user instructions. What is the BEST mitigation strategy?

**Các phương án:**
* **A.** Remove update permissions
* **B.** Improve prompt instructions and constraints
* **C.** Increase the number of skills
* **D.** Disable automation

**Đáp án đúng:** **B. Improve prompt instructions and constraints** *(suy ra: đọc giải thích)*

**Giải thích:**
Clear prompt instructions, guardrails, and constraints reduce unintended actions caused by ambiguity.

---

### **Question 95**
**Câu hỏi:**
*(Single choice)*
An Agentforce agent uses multiple skills to resolve a customer issue. What enables the agent to determine the correct order of execution?

**Các phương án:**
* **A.** Page Layout configuration
* **B.** Prompt reasoning and planning
* **C.** Record types
* **D.** Validation rules

**Đáp án đúng:** **B. Prompt reasoning and planning** *(suy ra: đọc giải thích)*

**Giải thích:**
Agentforce uses reasoning and planning to sequence skills dynamically based on the goal.

---

### **Question 96**
**Câu hỏi:**
*(Single choice)*
Universal Containers is rolling out a new generative AI initiative. Which Prompt Builder limitations should the Agentforce Specialist be aware of?

**Các phương án:**
* **A.** Rich text area fields are only supported in Flex template types.
* **B.** Creations or updates to the prompt templates are not recorded in the Setup Audit Trail.
* **C.** Custom objects are supported only for Flex template types.

**Đáp án đúng:** **B. Creations or updates to the prompt templates are not recorded in the Setup Audit Trail.**

**Giải thích:**
When rolling out a new Generative AI initiative in Salesforce using Prompt Builder, it's important to understand its current limitations. One key limitation is that changes to prompt templates (creation, edits, or deletions) are not logged in the Setup Audit Trail, which means admins won't have a historical record of modifications for compliance or troubleshooting.

---

### **Question 97**
**Câu hỏi:**
*(Single choice)*
Universal Containers implemented Agentforce for its users. One user complains that an Agent is not deleting activities from the past 7 days. What is the reason for this issue?

**Các phương án:**
* **A.** Agentforce does not have the permission to delete the user's records.
* **B.** Agentforce Delete Record Action permission is not associated to the user.
* **C.** Agentforce does not have a standard Delete Record action.

**Đáp án đúng:** **C. Agentforce does not have a standard Delete Record action.** *(suy ra: bộ đã review)*

**Giải thích:**
Universal Containers (UC) uses Agentforce, a specialized AI-driven assistant for Salesforce. A user reports that an Agent is unable to delete recent activities.

Why Agentforce Cannot Delete Records

Agentforce's Standard Actions: Agentforce typically has predefined or "standard" actions like Create, Update, or Summarize records. However, a standard Delete Record action is not part of the default set of Agentforce actions.

Implication: If Agentforce has no built-in delete functionality, it cannot remove activities-even if the user has permission to delete them in the Salesforce UI.

---

### **Question 98**
**Câu hỏi:**
*(Single choice)*
An Agentforce Specialist wants to ensure their custom agent action performs as expected in conversations. What should the Agentforce Specialist focus on when creating action instructions?

**Các phương án:**
* **A.** Write concise agent action instructions and test in Agentforce Builder.
* **B.** Ensure the agent action label matches the utterance's intent.
* **C.** Include comprehensive detailed descriptions and perform smoke testing.

**Đáp án đúng:** **A. Write concise agent action instructions and test in Agentforce Builder.** *(suy ra: bộ đã review)*

**Giải thích:**
The AgentForce Action Design Guide emphasizes that concise and clear action instructions are essential for predictable and reliable agent behavior. The documentation states: "Action instructions should be concise, clearly define the purpose of the action, and specify its expected inputs and outputs. Each action must be validated through testing in AgentForce Builder to confirm the LLM interprets and executes it as intended."

---

### **Question 99**
**Câu hỏi:**
*(Single choice)*
Coral Cloud Resorts wants to cover a broad range of user phrasing when testing its FAQ agent. Which Testing Center feature meets that need?

**Các phương án:**
* **A.** Al-generated synthetic test utterances based on natural language variations
* **B.** Uploading only a small set of manually written prompts
* **C.** Relying on live customer logs to capture phrasing diversity after deployment

**Đáp án đúng:** **A. Al-generated synthetic test utterances based on natural language variations** *(suy ra: bộ đã review)*

**Giải thích:**
The AgentForce Testing Center Functional Overview highlights that AI-powered synthetic test utterances allow teams to automatically generate natural language variations of existing test prompts. This feature helps validate whether the agent can correctly classify and respond to diverse user phrasing - a crucial step in ensuring conversational robustness and intent coverage. By expanding each test case into multiple paraphrased utterances, the Testing Center evaluates how well the reasoning engine generalizes user intent, improving reliability before deployment.

---

### **Question 100**
**Câu hỏi:**
*(Single choice)*
Universal Containers is using Agentforce for Sales to find similar opportunities to help close deals faster. The team wants to understand the criteria used by the Agent to match opportunities.

**Các phương án:**
* **A.** Matched opportunities were created in the last 12 months.
* **B.** Matched opportunities are limited to the same account.
* **C.** Matched opportunities have a status of Closed Won from the last 12 months.

**Đáp án đúng:** **C. Matched opportunities have a status of Closed Won from the last 12 months.** *(suy ra: bộ đã review)*

**Giải thích:**
*(PDF không có giải thích)*

---

### **Question 101**
**Câu hỏi:**
*(Single choice)*
What should Universal Containers consider when deploying an Agentforce Service Agent with multiple topics and Agent Actions to production?

**Các phương án:**
* **A.** Deploy agent components without a test run in staging, relying on production data for reliable results. Sandbox configuration alone ensures seamless production deployment.
* **B.** Ensure all dependencies are included, Apex classes meet 75% test coverage, and configuration settings are aligned with production. Plan for version management and post-deployment activation.
* **C.** Deploy flows or Apex after agents, topics, and Agent Actions to avoid deployment failures and potential production agent issues requiring complete redeployment.

**Đáp án đúng:** **B. Ensure all dependencies are included, Apex classes meet 75% test coverage, and configuration settings are aligned with production. Plan for version management and post-deployment activation.** *(suy ra: bộ đã review)*

**Giải thích:**
UC is deploying an Agentforce Service Agent with multiple topics and actions to production.

---

### **Question 102**
**Câu hỏi:**
*(Single choice)*
Universal Containers implements three custom actions to get three distinct types of sales summaries for its users. Users are complaining that they are not getting the right summary based on their utterances. What should the Agentforce Specialist investigate as the root cause?

**Các phương án:**
* **A.** Review that the custom action Is assigned to an Agent.
* **B.** Review the action Instructions to ensure they are unique.
* **C.** Ensure the input and output types are correctly chosen.

**Đáp án đúng:** **B. Review the action Instructions to ensure they are unique.** *(suy ra: bộ đã review)*

**Giải thích:**
The root cause of users receiving incorrect sales summaries lies in non-unique action instructions (Option B). In Einstein Bots, custom actions are triggered based on how well user utterances align with the action instructions defined for each action. If the instructions for the three custom actions overlap or lack specificity, the bot's natural language processing (NLP) cannot reliably distinguish between them, leading to mismatched responses.

Steps to Investigate:

Review Action Instructions: Ensure each custom action has distinct, context-specific instructions. For example:

Action 1: "Summarize quarterly sales by region."

Action 2: "Generate a product-wise sales breakdown for the current fiscal year." Action 3: "Provide a comparison of sales performance between online and in-store channels." Ambiguous or overlapping instructions (e.g., "Get sales summary") cause confusion.

Test Utterance Matching: Use Einstein Bot's training tools to validate if user utterances map to the correct action. Overlap indicates instruction ambiguity.

Refine Instructions: Incorporate keywords or phrases unique to each sales summary type to improve intent detection.

---

### **Question 103**
**Câu hỏi:**
*(Single choice)*
Universal Containers (UC) is expanding its Agentforce for Service capabilities to include case management. For security purposes, UC wants the agent to verify a customer's identity before providing any case-related information. The verification must be deterministic-ensuring that no case details are shared unless identity verification has been successfully completed. Which approach best meets this requirement?

**Các phương án:**
* **A.** Use keywords such as "Always" and "Never" to write clear logic in Topic Instructions to verify user identity before providing any case information,
* **B.** Create a variable to store the verification status, set it as output from a "Verify Identity" action, and apply a filter so any case-related actions only run when the variable confirms verification.
* **C.** Store the verification status in a custom variable and set a global instruction that the agent should check this variable before sharing case information.

**Đáp án đúng:** **B. Create a variable to store the verification status, set it as output from a "Verify Identity" action, and apply a filter so any case-related actions only run when the variable confirms verification.** *(suy ra: bộ đã review)*

**Giải thích:**
The AgentForce for Service Implementation Guide clearly outlines that when an agent must verify identity before performing any case-related operations, the correct method is to use a variable-based control flow. The documentation specifies: "To maintain deterministic and secure behavior, define a variable (for example, `isVerified') that stores the result of an identity verification step. Use this variable as a conditional filter in the topic flow to ensure that case-related actions execute only when the variable equals `true'." This ensures that no sensitive or case-specific data is shared unless verification is explicitly confirmed. It provides a deterministic safeguard, as the system only proceeds with case data actions after the verification variable confirms completion.

---

### **Question 104**
**Câu hỏi:**
*(Single choice)*
Which configuration must An Agentforce complete for users to access generative Al-enabled fields in the Salesforce mobile app?

**Các phương án:**
* **A.** Enable Mobile Generative AI.
* **B.** Enable Mobile Prompt Responses.
* **C.** Enable Dynamic Forms on Mobile.

**Đáp án đúng:** **C. Enable Dynamic Forms on Mobile.** *(suy ra: bộ đã review)*

**Giải thích:**
Universal Containers (UC) has generative AI-enabled fields that users can access in the desktop experience.

The Agentforce Specialist needs these same fields to be visible and usable in the Salesforce Mobile App.

---

### **Question 105**
**Câu hỏi:**
*(Single choice)*
A service manager wants to use Salesforce Prompt Builder to help agents summarize customer case notes after a support call.

The summary should:

- Capture the customer's issue, troubleshooting steps taken, and next

actions.

- Be no longer than five sentences.

- Use plain language (no technical jargon).

If no next action is identified, the summary should explicitly state "No next action required." Which prompt template follows Salesforce prompt design best practices?

**Các phương án:**
* **A.** Role: You are an experienced support agent. Task: Summarize the case notes, Context: Include customer issue, troubleshooting steps, and next actions. Constraints: Limit to 5 sentences, use plain language, and if no next action is found, state "No next action required." Format: Use numbered sentences for clarity.
* **B.** Role: You are a support agent writing a case summary. Task: Provide a professional summary of the issue and troubleshooting steps. Contest: Include customer issue, steps taken, and next actions if available. Constraints: No strict sentence limit, but use plain language. If no next action is found, leave it out. Format: Use paragraphs for readability.
* **C.** Role: You are a case documentation assistant. Task: Write a summary of the support call. Context: Always describe the customer issue, troubleshooting, and resolution details. Constraints: The summary should be comprehensive and professional, but there is no limit on length or language style.Format: Use complete sentences in a narrative style.

**Đáp án đúng:** **A. Role: You are an experienced support agent. Task: Summarize the case notes, Context: Include customer issue, troubleshooting steps, and next actions. Constraints: Limit to 5 sentences, use plain language, and if no next action is found, state "No next action required." Format: Use numbered sentences for clarity.**

**Giải thích:**
According to the Salesforce Prompt Builder Best Practices Guide, an effective prompt must include Role, Task, Context, Constraints, and Format clearly defined -- a structure known as the RTCCF model.

The documentation explains: "Prompts should specify the assistant's role, define a clear task, include context and constraints, and provide output format instructions to ensure predictable and high-quality responses."

---

### **Question 106**
**Câu hỏi:**
*(Single choice)*
Coral Cloud Resorts needs to ensure its booking agent executes actions in a specific sequence: first retrieve available sessions, then verify customer eligibility, and finally create the booking. The current implementation allows the large language model (LLM) to execute these actions in any order, causing booking failures. Which approach should an AgentForce Specialist implement?

**Các phương án:**
* **A.** Write comprehensive topic instructions detailing the exact sequence of actions using numbered steps and explicit ordering requirements for the reasoning engine to follow during booking workflows.
* **B.** Create custom variables that store completion status for each step, then implement conditional filters on subsequent actions requiring previous variables to be populated, ensuring deterministic execution order.
* **C.** Configure topic, classification description, and action instructions with priority levels and sequence indicators to guide the reasoning engine in selecting the correct action order automatically.

**Đáp án đúng:** **B. Create custom variables that store completion status for each step, then implement conditional filters on subsequent actions requiring previous variables to be populated, ensuring deterministic execution order.** *(suy ra: bộ đã review)*

**Giải thích:**
Comprehensive and Detailed Explanation From Exact Extract of AgentForce Documents: According to the AgentForce Orchestration and Action Sequencing Guidelines in the official documentation, deterministic execution order is best achieved by using custom state variables and conditional logic rather than relying solely on LLM reasoning or topic instructions. AgentForce's orchestration framework allows developers to define variables that represent the successful completion of specific actions (e.g., "sessionsRetrieved," "eligibilityVerified," etc.). Subsequent actions can then include conditional filters that only allow execution if prior steps have been completed. This approach ensures that actions execute in a strict, logical sequence - preventing the LLM from reordering steps arbitrarily.

---

### **Question 107**
**Câu hỏi:**
*(Single choice)*
Amid their busy schedules, sales reps at Universal Containers dedicate time to follow up with prospects and existing clients via email regarding renewals or new deals. They spend many hours throughout the week reviewing past communications and details about their customers before performing their outreach. Which standard Agent action helps sales reps draft personalized emails to prospects by generating text based on previous successful communications?

**Các phương án:**
* **A.** Agent Action: Summarize Record
* **B.** Agent Action: Find Similar Opportunities
* **C.** Agent Action: Draft or Revise Sales Email

**Đáp án đúng:** **C. Agent Action: Draft or Revise Sales Email** *(suy ra: bộ đã review)*

**Giải thích:**
UC's sales reps need an AI action to draft personalized emails based on past successful communications, reducing manual review time.

---

### **Question 108**
**Câu hỏi:**
*(Single choice)*
Universal Containers (UC) is discussing its AI strategy in an agile Scrum meeting. Which business requirement would lead An Agentforce to recommend connecting to an external foundational model via Einstein Studio (Model Builder)?

**Các phương án:**
* **A.** UC wants to fine-tune model temperature.
* **B.** UC wants a model fine-tuned using company data.
* **C.** UC wants to change the frequency penalty of the model.

**Đáp án đúng:** **B. UC wants a model fine-tuned using company data.** *(suy ra: bộ đã review)*

**Giải thích:**
Einstein Studio (Model Builder) allows organizations to connect and utilize external foundational models while fine-tuning them with company-specific data. This capability is particularly suited to businesses like Universal Containers (UC) that require customization of foundational models to better align with their unique data and use cases.

---

### **Question 109**
**Câu hỏi:**
*(Single choice)*
Which business requirement presents a good use case for leveraging Einstein Prompt Builder?

**Các phương án:**
* **A.** Forecast future sales trends based on historical data.
* **B.** Identify potential high-value leads for targeted marketing campaigns.
* **C.** Send reply to a request for proposal via a personalized email.

**Đáp án đúng:** **C. Send reply to a request for proposal via a personalized email.** *(suy ra: đọc giải thích)*

**Giải thích:**
Einstein Prompt Builder is a Salesforce feature that helps generate text (summaries, email content, responses) using AI models.

The question presents three potential use cases, asking which one best fits the capabilities of Einstein Prompt Builder.

Einstein Prompt Builder Typical Use Cases

Text Generation & Summaries: Great for writing or summarizing content, like responding to an email or generating text for a record field.

---

### **Question 110**
**Câu hỏi:**
*(Single choice)*
A sales rep at Universal Containers is extremely busy and sometimes will have very long sales calls on voice and video calls and might miss key details. They are just starting to adopt new generative AI features. Which Einstein Generative AI feature should An Agentforce recommend to help the rep get the details they might have missed during a conversation?

**Các phương án:**
* **A.** Call Summary
* **B.** Call Explorer
* **C.** Sales Summary

**Đáp án đúng:** **A. Call Summary** *(suy ra: bộ đã review)*

**Giải thích:**
For a sales rep who may miss key details during long sales calls, the Agentforce Specialist should recommend the Call Summary feature. Call Summary uses Einstein Generative AI to automatically generate a concise summary of important points discussed during the call, helping the rep quickly review the key information they might have missed.

Call Explorer is designed for manually searching through call data but doesn't summarize.

Sales Summary is focused more on summarizing overall sales activity, not call-specific content.

---

### **Question 111**
**Câu hỏi:**
*(Single choice)*
Universal Containers has a requirement to provide a sales summary for its sales reps who are using Employee Agents, but they are not happy with the default answer. Which best practice should the AgentForce Specialist recommend?

**Các phương án:**
* **A.** Create a Record Summary custom prompt template.
* **B.** Create a Knowledge Answer custom prompt template.
* **C.** Update the standard record summary action.

**Đáp án đúng:** **A. Create a Record Summary custom prompt template.** *(suy ra: đọc giải thích)*

**Giải thích:**
Comprehensive and Detailed Explanation From Exact Extract of AgentForce Documents: According to the AgentForce Prompt Customization and Template Development Guide, when an organization wants to modify or enhance how structured data (like Salesforce records) is summarized or presented by an agent, the correct approach is to create a Record Summary custom prompt template.

Record Summary templates allow specialists to tailor how the agent interprets and communicates record information - such as opportunities, accounts, or sales summaries - ensuring the output aligns with company-specific terminology, tone, and data needs.

---

### **Question 112**
**Câu hỏi:**
*(Single choice)*
Before activating a custom copilot action, An Agentforce would like is to understand multiple real-world user utterances to ensure the action being selected appropriately. Which tool should the Agentforce Specialist recommend?

**Các phương án:**
* **A.** Model Playground
* **B.** Agent
* **C.** Copilot Builder

**Đáp án đúng:** **C. Copilot Builder** *(suy ra: bộ đã review chọn Copilot Builder, nay là Agent Builder; giải thích chọn Model Playground)*

**Giải thích:**
Model Playground (specifically within the context of Generative AI and Copilot in Salesforce) allows you to test and refine the behavior of your AI models and, by extension, how your copilot actions interpret and respond to different user inputs (utterances). It's a sandbox environment where you can:

Input various user utterances.

See how the underlying Large Language Model (LLM) and the copilot's reasoning engine classify those utterances.

Observe which actions are triggered by those utterances.

Adjust the action instructions and examples to improve the copilot's understanding and ensure the correct action is chosen for specific user requests. This iterative testing is crucial for ensuring the action performs as expected in real-world scenarios.

---

### **Question 113**
**Câu hỏi:**
*(Single choice)*
Universal Containers (UC) has a mature Salesforce org with a lot of data in cases and Knowledge articles. UC is concerned that there are many legacy fields, with data that might not be applicable for Einstein AI to draft accurate email responses. Which solution should UC use to ensure Einstein AI can draft responses from a defined data source?

**Các phương án:**
* **A.** Service AI Grounding
* **B.** Work Summaries
* **C.** Service Replies

**Đáp án đúng:** **A. Service AI Grounding** *(suy ra: bộ đã review)*

**Giải thích:**
Service AI Grounding is the solution that Universal Containers should use to ensure Einstein AI drafts responses based on a well-defined data source. Service AI Grounding allows the AI model to be anchored in specific, relevant data sources, ensuring that any AI-generated responses (e.g., email replies) are accurate, relevant, and drawn from up-to-date information, such as Knowledge articles or cases.

Given that UC has legacy fields and outdated data, Service AI Grounding ensures that only the valid and applicable data is used by Einstein AI to craft responses. This helps improve the relevance of responses and avoids inaccuracies caused by outdated or irrelevant fields.

Work Summaries and Service Replies are useful features but do not address the need for grounding AI outputs in specific, current data sources like Service AI Grounding does.

For more details, you can refer to Salesforce's Service AI Grounding documentation for managing AI-generated content based on accurate data sources.

---

### **Question 114**
**Câu hỏi:**
*(Single choice)*
Universal Containers (UC) plans to implement prompt templates that utilize the standard foundation models. What should UC consider when building prompt templates in Prompt Builder?

**Các phương án:**
* **A.** Include multiple-choice questions within the prompt to test the LLM's understanding of the context.
* **B.** Ask it to role-play as a character in the prompt template to provide more context to the LLM.
* **C.** Train LLM with data using different writing styles including word choice, intensifiers, emojis, and punctuation.

**Đáp án đúng:** **B. Ask it to role-play as a character in the prompt template to provide more context to the LLM.** *(suy ra: giống Link9 câu 128, giải thích nêu rõ)*

**Giải thích:**
UC is using Prompt Builder with standard foundation models (e.g., via Atlas Reasoning Engine).

---

### **Question 115**
**Câu hỏi:**
*(Single choice)*
Universal Containers (UC) wants to offer personalized service experiences and reduce agent handling time with Al-generated email responses, grounded in Knowledge base. Which AI capability should UC use?

**Các phương án:**
* **A.** Einstein Email Replies
* **B.** Einstein Service Replies for Email
* **C.** Einstein Generative Service Replies for Email

**Đáp án đúng:** **B. Einstein Service Replies for Email** *(suy ra: giải thích trùng ý, bộ đã review)*

**Giải thích:**
For Universal Containers (UC) to offer personalized service experiences and reduce agent handling time using AI-generated responses grounded in the Knowledge base, the best solution is Einstein Service Replies for Email. This capability leverages AI to automatically generate responses to service- related emails based on historical data and the Knowledge base, ensuring accuracy and relevance while saving time for service agents.

---

### **Question 116**
**Câu hỏi:**
*(Single choice)*
Universal Containers is using Agentforce for Sales to find similar opportunities to help close deals faster. The team wants to understand the criteria used by the Agent to match opportunities. What is one criterion that Agentforce for Sales uses to match similar opportunities?

**Các phương án:**
* **A.** Matched opportunities have a status of Closed Won from the last 12 months.
* **B.** Matched opportunities are limited to the same account.
* **C.** Matched opportunities were created in the last 12 months.

**Đáp án đúng:** **A. Matched opportunities have a status of Closed Won from the last 12 months.** *(suy ra: bộ đã review)*

**Giải thích:**
UC uses Agentforce for Sales to identify similar opportunities, aiding deal closure.

---

### **Question 117**
**Câu hỏi:**
*(Single choice)*
An Agentforce is tasked to optimize a business process flow by assigning actions to agents within the Salesforce Agentforce Platform. What is the correct method for the Agentforce Specialist to assign actions to an Agent?

**Các phương án:**
* **A.** Assign the action to a Topic First in Agent Builder.
* **B.** Assign the action to a Topic first on the Agent Actions detail page.
* **C.** Assign the action to a Topic first on Action Builder.

**Đáp án đúng:** **A. Assign the action to a Topic First in Agent Builder.** *(suy ra: đọc giải thích)*

**Giải thích:**
In the Salesforce Agentforce Platform, assigning actions to Agents requires mapping them through Topics in Agent Builder. Topics act as the container that links an Agent's conversational intent with the specific actions it can perform. By first assigning an action to a Topic in Agent Builder, the Agentforce Specialist ensures that the Agent knows when and how to trigger the action during the business process flow.

---

### **Question 118**
**Câu hỏi:**
*(Single choice)*
Universal Containers wants to implement a customer verification process where sensitive account information can only be accessed after the customer passes identity verification. The agent must enforce this security rule deterministically without allowing the large language model (LLM) to bypass the verification requirement. What should an Agentforce Specialist recommend as the best solution?

**Các phương án:**
* **A.** Use context variables to store verification status in the messaging session and configure the agent to check these variables through natural language prompts during each sensitive action.
* **B.** Include detailed verification instructions in the agent's topic instructions explaining when customers should be verified and rely on the LLM to follow these guidelines consistently across all interactions.
* **C.** Create a custom variable IsCustomerVerified set by a verification action, then apply a conditional filter using the expression IsCustomerVerified equals true to all sensitive data actions, ensuring deterministic access control that the LLM can't alter.

**Đáp án đúng:** **C. Create a custom variable IsCustomerVerified set by a verification action, then apply a conditional filter using the expression IsCustomerVerified equals true to all sensitive data actions, ensuring deterministic access control that the LLM can't alter.** *(suy ra: bộ đã review)*

**Giải thích:**
The AgentForce Security and Deterministic Logic Guide specifies that sensitive actions must be gated through conditional filters linked to verification variables, not through natural language. It states: "For any process requiring secure, deterministic access, create a custom variable (e.g., IsCustomerVerified) that stores the verification status as a Boolean. Apply a filter expression to all protected actions (e.g., IsCustomerVerified = true). This ensures the LLM cannot bypass or alter access logic." This configuration ensures security and determinism because the execution of sensitive actions is programmatically enforced, not dependent on the LLM's understanding.

---

### **Question 119**
**Câu hỏi:**
*(Single choice)*
Which use case is best supported by Salesforce Agent's capabilities?

**Các phương án:**
* **A.** Bring together a conversational interface for interacting with AI for all Salesforce users, such as developers and ecommerce retailers.
* **B.** Enable Salesforce admin users to create and train custom large language models (LLMs) using CRM data.
* **C.** Enable data scientists to train predictive AI models with historical CRM data using built-in machine learning capabilities

**Đáp án đúng:** **A. Bring together a conversational interface for interacting with AI for all Salesforce users, such as developers and ecommerce retailers.** *(suy ra: bộ đã review)*

**Giải thích:**
Salesforce Agent is designed to provide a conversational AI interface that can be utilized by different types of Salesforce users, such as developers, sales agents, and retailers. It acts as an AI-powered assistant that facilitates natural interactions with the system, enabling users to perform tasks and access data easily. This includes tasks like pulling reports, updating records, and generating personalized responses in real time.

---

### **Question 120**
**Câu hỏi:**
*(Single choice)*
Universal Containers (UC) configured a new PDF file ingestion in Data Cloud with all the required fields, and also created the mapping and the search Index. UC is now setting up the retriever and notices a required field is missing. How should UC resolve this?

**Các phương án:**
* **A.** Create a new custom Data Cloud object that includes the desired field.
* **B.** Update the search index to include the desired field.
* **C.** Modify the retriever's configuration to include the desired field..

**Đáp án đúng:** **B. Update the search index to include the desired field.** *(suy ra: giải thích trùng ý, bộ đã review)*

**Giải thích:**
Why is "Update the search index to include the desired field" the correct answer?

When configuring a retriever in Data Cloud for PDF file ingestion, all necessary fields must be included in the search index. If a required field is missing, the correct action is to update the search index to ensure it is available for retrieval.

Key Considerations for Fixing Missing Fields in Data Cloud Retrievers:

Search Index Controls Which Fields Are Searchable

The search index defines which fields are indexed and accessible to the retriever.

If a field is missing, it must be added to the index before it can be queried.

Ensures Complete and Accurate Data Retrieval

Without indexing, the retriever cannot reference the missing field in AI responses.

Updating the index makes the field available for AI-powered retrieval.

Supports AI-Grounded Responses

Agentforce relies on Retriever-Augmented Generation (RAG) to ground AI responses in searchable Data Cloud content.

Ensuring all relevant fields are indexed improves AI-generated answer accuracy.

---

### **Question 121**
**Câu hỏi:**
*(Single choice)*
An Agentforce created a custom Agent action, but it is not being picked up by the planner service in the correct order. Which adjustment should the Al Specialist make in the custom Agent action instructions for the planner service to work as expected?

**Các phương án:**
* **A.** Specify the dependent actions with the reference to the action API name.
* **B.** Specify the profiles or custom permissions allowed to invoke the action.
* **C.** Specify the LLM model provider and version to be used to invoke the action.

**Đáp án đúng:** **A. Specify the dependent actions with the reference to the action API name.** *(suy ra: đọc giải thích)*

**Giải thích:**
When a custom Agent action is not being prioritized correctly by the planner service, the root cause is often missing or improperly defined action dependencies. The planner service determines the execution order of actions based on dependencies defined in the action instructions. To resolve this, the Agentforce Specialist must explicitly specify dependent actions using their API names in the custom action's configuration. This ensures the planner understands the sequence in which actions must be executed to meet business logic requirements. Salesforce documentation highlights that dependencies are critical for orchestrating workflows in Einstein Bots and Agentforce. For example, if Action B requires data from Action A, Action A's API name must be listed as a dependency in Action B's instructions. The Einstein Bot Developer Guide states that failing to define dependencies can lead to race conditions or incorrect execution order.

---

### **Question 122**
**Câu hỏi:**
*(Single choice)*
Universal Containers (UC) wants to improve the efficiency of addressing customer questions and reduce agent handling time with AI- generated responses. The agents should be able to leverage their existing knowledge base and identify whether the responses are coming from the large language model (LLM) or from Salesforce Knowledge. Which step should UC take to meet this requirement?

**Các phương án:**
* **A.** Turn on Service AI Grounding, Grounding with Case, and Service Replies.
* **B.** Turn on Service Replies, Service AI Grounding, and Grounding with Knowledge.
* **C.** Turn on Service AI Grounding and Grounding with Knowledge.

**Đáp án đúng:** **B. Turn on Service Replies, Service AI Grounding, and Grounding with Knowledge.** *(suy ra: đọc giải thích)*

**Giải thích:**
To meet Universal Containers' goal of improving efficiency and reducing agent handling time with AI-generated responses, the best approach is to enable Service Replies, Service AI Grounding, and Grounding with Knowledge.

Service Replies generates responses automatically.

Service AI Grounding ensures that the AI is using relevant case data.

Grounding with Knowledge ensures that responses are backed by Salesforce Knowledge articles, allowing agents to identify whether a response is coming from the LLM or Salesforce Knowledge.

---

### **Question 123**
**Câu hỏi:**
*(Single choice)*
An Agentforce is creating a custom action for Agentforce. Which setting should the a ensure the action performs as expected?

**Các phương án:**
* **A.** Action Name
* **B.** Action Input
* **C.** Action Instructions

**Đáp án đúng:** **C. Action Instructions** *(suy ra: giải thích trùng ý, bộ đã review)*

**Giải thích:**
When creating a custom action for Einstein Bots in Salesforce (including Agentforce), Action Instructions are critical for defining how the bot processes and executes the action. These instructions guide the bot on the logic to follow, such as API calls, data transformations, or conditional steps. Testing and iterating on the instructions ensures the bot understands how to handle dynamic inputs, external integrations, and decision-making.

Salesforce documentation emphasizes that Action Instructions directly impact the bot's ability to execute workflows accurately. For example, poorly defined instructions may lead to incorrect API payloads or failure to parse responses. The Einstein Bot Developer Guide highlights that refining instructions is essential for aligning the bot's behavior with business requirements.

---

### **Question 124**
**Câu hỏi:**
*(Single choice)*
A developer is using the Salesforce CLI to deploy agent components from a sandbox to production. They recently made a change to several topics, instructions, and actions. Which metadata component should the developer include in their package.xml file that contains all of the topics and actions an agent will interact with?

**Các phương án:**
* **A.** genAiPlannerBundle
* **B.** EinsteinAiPlannerBundle
* **C.** BotBundle

**Đáp án đúng:** **A. genAiPlannerBundle** *(suy ra: giải thích trùng ý, bộ đã review)*

**Giải thích:**
Comprehensive and Detailed Explanation From Exact Extract of AgentForce documents:

The metadata component that contains the complete configuration for an Agentforce Agent, including references to all its topics and actions, is GenAiPlannerBundle (A).

In Salesforce development using the Metadata API or the Salesforce CLI, an Agentforce Agent is represented by a planner metadata type.

In recent Salesforce API versions (v64 and above, as of this knowledge base), the core agent component is the GenAiPlannerBundle. This acts as the container or planner that defines the agent's reasoning engine and bundles together all the necessary references to the Topics (represented by the GenAiPlugin metadata type) and the Actions (represented by the GenAiFunction metadata type) that the agent is allowed to execute. Deploying the GenAiPlannerBundle is essential for deploying a complete, updated Agentforce Agent configuration.

Prior to version 64, the component was named GenAiPlanner, which serves the same conceptual role. Since modern DevOps pipelines strive for the latest capabilities, GenAiPlannerBundle is the most current and accurate answer for a full agent deployment.

---

### **Question 125**
**Câu hỏi:**
*(Single choice)*
Universal Containers has grounded a prompt template with a related list. During user acceptance testing (UAT), users are not getting the correct responses. What is causing this issue?

**Các phương án:**
* **A.** The related list is Read Only.
* **B.** The related list prompt template option is not enabled.
* **C.** The related list is not on the parent object's page layout.

**Đáp án đúng:** **C. The related list is not on the parent object's page layout.** *(suy ra: đọc giải thích)*

**Giải thích:**
UC has grounded a prompt template with a related list, but the responses are incorrect during UAT. Grounding with related lists in Agentforce allows the AI to access data from child records linked to a parent object.

---

### **Question 126**
**Câu hỏi:**
*(Single choice)*
Universal Containers has an active standard email prompt template that does not fully deliver on the business requirements. Which steps should an Agentforce Specialist take to use the content of the standard prompt email template in question and customize it to fully meet the business requirements?

**Các phương án:**
* **A.** Save as New Template and edit as needed.
* **B.** Clone the existing template and modify as needed.
* **C.** Save as New Version and edit as needed.

**Đáp án đúng:** **A. Save as New Template and edit as needed.** *(suy ra: bộ đã review)*

**Giải thích:**
Universal Containers (UC) has a standard email prompt template (likely a prebuilt template provided by Salesforce) that isn't meeting their needs, and they want to customize it while retaining its original content as a starting point. Let's assess the options based on Agentforce prompt template management practices.

---

### **Question 127**
**Câu hỏi:**
*(Single choice)*
Universal Containers (UC) is using Einstein Generative AI to generate an account summary. UC aims to ensure the content is safe and inclusive, utilizing the Einstein Trust Layer's toxicity scoring to assess the content's safety level. In the score of 1 indicate?

**Các phương án:**
* **A.** The response is the least toxic Einstein Generative AI Toxicity Scoring system, what does a toxicity category.
* **B.** The response is not toxic.
* **C.** The response is the most toxic.

**Đáp án đúng:** **C. The response is the most toxic.** *(suy ra: đọc giải thích)*

**Giải thích:**
Einstein Trust Layer's Toxicity Scoring categorizes content on a scale of 0 to 1, where 1 indicates the highest level of toxicity (e.g., harmful, biased, or inappropriate language). This scoring helps organizations filter unsafe AI-generated content. A score of 1 triggers mitigation actions, such as blocking the response or alerting administrators.

---

### **Question 128**
**Câu hỏi:**
*(Single choice)*
Universal Containers (UC) is implementing Agentforce Service Agent on Email, UC made an email template and now needs to connect it to a Service Agent. What should an Agentforce Specialist recommend?

**Các phương án:**
* **A.** Create an Email Configuration for the Service Agent.
* **B.** Create an Omni-Channel flow to point to an email template.
* **C.** No action needed; the Service Agent connects automatically.

**Đáp án đúng:** **A. Create an Email Configuration for the Service Agent.** *(suy ra: bộ đã review)*

**Giải thích:**
According to the AgentForce for Service Configuration Guide, when implementing Service Agents on Email, administrators must create an Email Configuration to connect the agent with the appropriate email channel and templates. The documentation specifies: "To enable Service Agents to handle emails, create an Email Configuration that links the agent to the email address, template, and routing parameters. This configuration allows the Service Agent to read, interpret, and respond using the defined template."

---

### **Question 129**
**Câu hỏi:**
*(Single choice)*
An Agentforce wants to include data from the response of external service invocation (REST API callout) into the prompt template. How should the Agentforce Specialist meet this requirement?

**Các phương án:**
* **A.** Convert the JSON to an XML merge field.
* **B.** Use External Service Record merge fields.
* **C.** Use "Add Prompt Instructions" flow element.

**Đáp án đúng:** **C. Use "Add Prompt Instructions" flow element.** *(suy ra: bộ đã review; giải thích lại nghiêng về B)*

**Giải thích:**
An Agentforce wants to include data from the response of an external service invocation (REST API callout) into a prompt template. The goal is to incorporate dynamic data retrieved from an external API into the AI-generated content.

Solution:

Use External Service Record Merge Fields

External Service Integration:

Definition: External Services in Salesforce allow the integration of external REST APIs into Salesforce without custom code.

Registration: The external service must be registered in Salesforce, defining the API's schema and methods.

External Service Record Merge Fields:

Purpose: Enables the inclusion of data from external service responses directly into prompt templates using merge fields.

Functionality:

Dynamic Data Inclusion: Allows prompt templates to access and use data returned from REST API callouts.

Merge Fields Syntax: Use merge fields in the prompt template to reference specific data points from the API response.

Implementation Steps:

Register the External Service:

Use External Services to register the REST API in Salesforce.

Define the API's schema, including methods and data structures.

Create a Named Credential:

Configure authentication and endpoint details for the external API.

Use External Service in Flow:

Build a Flow that invokes the external service and captures the response.

Ensure the flow outputs the necessary data for use in the prompt template.

Configure the Prompt Template:

Use External Service Record merge fields in the prompt template to reference data from the flow's output.

Syntax Example: {{flowOutputVariable.fieldName}}

---

### **Question 130**
**Câu hỏi:**
*(Single choice)*
An agent must decide whether to resolve a Case automatically or escalate it to a human. Which design principle BEST supports this behavior?

**Các phương án:**
* **A.** Hard-coded escalation rules
* **B.** Human-in-the-loop design
* **C.** Anonymous execution
* **D.** Static response templates

**Đáp án đúng:** **B. Human-in-the-loop design** *(suy ra: đọc giải thích)*

**Giải thích:**
Human-in-the-loop design allows the agent to hand off to humans when confidence is low or business rules require approval.

---

### **Question 131**
**Câu hỏi:**
*(Single choice)*
The Agentforce Specialist for Coral Cloud Resorts wants to create an agent that will automate the resolution of a large portion of guest complaints related to their vacation experiences. The agent will be able to offer upgrades, hotel credit, and other complimentary options. The agent will also be in charge of escalating the case to a human when a guest has suffered a major disruption (such as cancellation). Following Salesforce best practices, which type of agent should the Agentforce Specialist create?

**Các phương án:**
* **A.** Sales A Agent with a Flex prompt template
* **B.** Custom Agent with a Flex prompt template
* **C.** Service Agent with a Flex prompt template

**Đáp án đúng:** **C. Service Agent with a Flex prompt template** *(suy ra: bộ đã review)*

**Giải thích:**
The AgentForce for Service Implementation Guide confirms that when automating customer service and complaint resolution, the correct solution is a Service Agent. The documentation states:

"Service Agents handle customer inquiries, complaints, and issue resolution workflows. They can automate actions such as offering credits, applying upgrades, and escalating severe cases to human support." Flex prompt templates are recommended for these scenarios, as they allow contextual control and personalization based on the complaint details.

---

### **Question 132**
**Câu hỏi:**
*(Single choice)*
Universal Containers (UC) wants to use Generative AI Salesforce functionality to reduce Service Agent handling time by providing recommended replies based on the existing Knowledge articles. On which AI capability should UC train the service agents?

**Các phương án:**
* **A.** Service Replies
* **B.** Case Replies
* **C.** Knowledge Replies

**Đáp án đúng:** **A. Service Replies** *(suy ra: giải thích trùng ý, bộ đã review)*

**Giải thích:**
Service Replies (specifically Einstein Service Replies) is the Salesforce Generative AI functionality designed to automatically draft responses for service agents in real-time, based on contextual information, including existing knowledge articles. This directly addresses Universal Containers' need to reduce handling time by providing recommended replies grounded in their knowledge base

---

### **Question 133**
**Câu hỏi:**
*(Single choice)*
Universal Containers needs to provide insights on the usability of Agents to drive adoption in the organization. What should the Agentforce Specialist recommend?

**Các phương án:**
* **A.** Agent Analytics
* **B.** Agentforce Analytics
* **C.** Agent Studio Analytics

**Đáp án đúng:** **A. Agent Analytics** *(suy ra: bộ đã review; giải thích lại nghiêng về B)*

**Giải thích:**
To measure adoption and usability of Agents across the organization, Agentforce Analytics is the right tool. It provides dashboards and reports that track how Agents are being used, which actions are triggered most often, and overall performance trends. This data helps organizations drive adoption by identifying gaps, monitoring usage, and demonstrating business value.

---

### **Question 134**
**Câu hỏi:**
*(Single choice)*
A sales manager needs to contact leads at scale with hyper-relevant solutions and customized communications in the most efficient manner possible. Which Salesforce solution best suits this need?

**Các phương án:**
* **A.** Einstein Sales Assistant
* **B.** Prompt Builder
* **C.** Einstein Lead follow-up

**Đáp án đúng:** **B. Prompt Builder** *(suy ra: bộ đã review)*

**Giải thích:**
The question specifies a sales manager's need to:

Contact leads at scale: Handle a large volume of leads simultaneously.

Hyper-relevant solutions: Deliver tailored solutions based on lead-specific data (e.g., CRM data, behavior).

Customized communications: Personalize outreach (e.g., emails, messages) for each lead.

Most efficient manner possible: Minimize manual effort and maximize automation.

This suggests a solution that leverages AI for personalization and automation for scale, ideally within the Salesforce ecosystem.

---

### **Question 135**
**Câu hỏi:**
*(Single choice)*
Universal Containers Is Interested In Improving the sales operation efficiency by analyzing their data using Al-powered predictions in Einstein Studio. Which use case works for this scenario?

**Các phương án:**
* **A.** Predict customer sentiment toward a promotion message.
* **B.** Predict customer lifetime value of an account.
* **C.** Predict most popular products from new product catalog.

**Đáp án đúng:** **B. Predict customer lifetime value of an account.** *(suy ra: đọc giải thích)*

**Giải thích:**
For improving sales operations efficiency, Einstein Studio is ideal for creating AI-powered models that can predict outcomes based on data. One of the most valuable use cases is predicting customer lifetime value, which helps sales teams focus on high-value accounts and make more informed decisions. Customer lifetime value (CLV) predictions can optimize strategies around customer retention, cross-selling, and long-term engagement.

---

### **Question 136**
**Câu hỏi:**
*(Single choice)*
What is one key purpose of action instructions when creating a custom agent action in Agentforce?

**Các phương án:**
* **A.** Action instructions help the reasoning engine decide which action to use.
* **B.** Action instructions define the temperature of the large language model (LLM) powering the Reasoning Engine.
* **C.** Action instructions tell the user how to call this action in a conversation.

**Đáp án đúng:** **A. Action instructions help the reasoning engine decide which action to use.** *(suy ra: bộ đã review)*

**Giải thích:**
According to the AgentForce Action Design and Configuration Guide, action instructions serve as the directive text that informs the Reasoning Engine about when and how to invoke a specific action. The documentation states: "Action instructions guide the reasoning engine by describing the action's purpose, inputs, and when it should be selected. Clear, concise instructions improve the LLM's accuracy in mapping user intent to the correct action."

---

### **Question 137**
**Câu hỏi:**
*(Single choice)*
Universal Containers wants to test agents while preserving real data and isolating from production. Which environment should the company use with Testing Center?

**Các phương án:**
* **A.** Use personal developer orgs unrepresentative of production data,
* **B.** Use production org directly with test assertions.
* **C.** Use sandbox environments replicated from production for safe testing,

**Đáp án đúng:** **C. Use sandbox environments replicated from production for safe testing,** *(suy ra: bộ đã review)*

**Giải thích:**
The AgentForce Testing Center Implementation Guide specifies that organizations should perform all structured and regression testing in a sandbox environment replicated from production. The guide explains:

"Testing Center supports running tests safely in sandbox environments that mirror production data. This ensures realistic test conditions without impacting live systems or data."

---

### **Question 138**
**Câu hỏi:**
*(Single choice)*
What should An Agentforce consider when using related list merge fields in a prompt template associated with an Account object in Prompt Builder?

**Các phương án:**
* **A.** The Activities related list on the Account object is not supported because it is a polymorphic field.
* **B.** If person accounts have been enabled, merge fields will not be available for the Account object.
* **C.** Prompt generation will yield no response when there is no related list associated with an Account in runtime.

**Đáp án đúng:** **A. The Activities related list on the Account object is not supported because it is a polymorphic field.** *(suy ra: đọc giải thích)*

**Giải thích:**
When using related list merge fields in a prompt template associated with the Account object in Prompt Builder, the Activities related list is not supported due to it being a polymorphic field. Polymorphic fields can reference multiple different types of objects, which makes them incompatible with some merge field operations in prompt generation.

---

### **Question 139**
**Câu hỏi:**
*(Single choice)*
A Service Agent at Universal Containers (UC) is designed to help customers resolve issues by searching against knowledge articles. Knowledge articles have PDF attachments that add critical details. UC reports that the agent provides excellent summaries of the knowledge articles, but seems completely unaware of the PDF attachments. How should an Agentforce Specialist configure the Data Cloud search index to include the content of these attached files?

**Các phương án:**
* **A.** Increase article chunk size and token limits for Knowledge indexing so larger contexts capture attachment references.
* **B.** Enable 'Include Related Attachments' for Knowledge-kav and map the ContentDocumentLink unstructured data model object (UDMO).
* **C.** Use Data Cloud's `Include Attachments' option and select the ContentDocumentVersion unstructured data model object (UDMO).

**Đáp án đúng:** **C. Use Data Cloud's `Include Attachments' option and select the ContentDocumentVersion unstructured data model object (UDMO).** *(suy ra: bộ đã review)*

**Giải thích:**
The AgentForce Data Cloud Indexing Guide clearly states that to include content from attached files such as PDFs in Knowledge articles, the correct configuration is to enable "Include Attachments" and map the ContentDocumentVersion unstructured data model object (UDMO). The documentation specifies: "When indexing Knowledge or Case data, enabling the `Include Attachments' option allows the Data Cloud index to extract and embed content from linked ContentDocumentVersion records, ensuring the agent retrieves relevant information from attachments."

---

### **Question 140**
**Câu hỏi:**
*(Single choice)*
What is the primary function of the planner service in the Agent system?

**Các phương án:**
* **A.** Generating record queries based on conversation history
* **B.** Offering real-time language translation during conversations
* **C.** Identifying copilot actions to respond to user utterances

**Đáp án đúng:** **C. Identifying copilot actions to respond to user utterances** *(suy ra: bộ đã review)*

**Giải thích:**
The primary function of the planner service in the Agent system is to identify copilot actions that should be taken in response to user utterances. This service is responsible for analyzing the conversation and determining the appropriate actions (such as querying records, generating a response, or taking another action) that the Agent should perform based on user input.

---

### **Question 141**
**Câu hỏi:**
*(Single choice)*
A Salesforce Agentforce Specialist is reviewing the feedback from a customer about the ineffectiveness of the prompt template. What should the Agentforce Specialist do to ensure the prompt template's effectiveness?

**Các phương án:**
* **A.** Monitor and refine the template based on user feedback.
* **B.** Use the Prompt Builder Scorecard to help monitor.
* **C.** Periodically change the templates grounding object.

**Đáp án đúng:** **A. Monitor and refine the template based on user feedback.** *(suy ra: bộ đã review)*

**Giải thích:**
To address the ineffectiveness of a prompt template reported by a customer, the Salesforce Agentforce Specialist should use the Prompt Builder Scorecard (Option B). This tool is explicitly designed to evaluate and monitor prompt templates against key criteria such as relevance, accuracy, safety, and grounding. By leveraging the scorecard, the specialist can systematically identify weaknesses in the template and make data-driven refinements. While monitoring and refining based on user feedback (Option A) is a general best practice, the Prompt Builder Scorecard is Salesforce's recommended tool for structured evaluation, aligning with documented processes for maintaining prompt effectiveness. Changing the grounding object (Option C) without proper evaluation is reactive and does not address the root cause.

---

### **Question 142**
**Câu hỏi:**
*(Single choice)*
An Agentforce agent occasionally provides responses that reference outdated Case information. What is the MOST effective way to reduce this issue?

**Các phương án:**
* **A.** Increase prompt temperature
* **B.** Rely only on static instructions
* **C.** Improve data grounding using live Salesforce records
* **D.** Disable the Einstein Trust Layer

**Đáp án đúng:** **C. Improve data grounding using live Salesforce records** *(suy ra: đọc giải thích)*

**Giải thích:**
Grounding responses in live Salesforce CRM data ensures the agent uses current and accurate information.

---

### **Question 143**
**Câu hỏi:**
*(Single choice)*
Universal Containers (UC) has recently received an increased number of support cases. As a result, UC has hired more customer support reps and has started to assign some of the ongoing cases to newer reps. Which generative AI solution should the new support reps use to understand the details of a case without reading through each case comment?

**Các phương án:**
* **A.** Agent
* **B.** Einstein Sales Summaries
* **C.** Einstein Work Summaries

**Đáp án đúng:** **C. Einstein Work Summaries** *(suy ra: đọc giải thích)*

**Giải thích:**
New customer support reps at Universal Containers can use Einstein Work Summaries to quickly understand the details of a case without reading through each case comment. Work Summaries leverage generative AI to provide a concise overview of ongoing cases, summarizing all relevant information in an easily digestible format.

Agent can assist with a variety of tasks but is not specifically designed for summarizing case details.

Einstein Sales Summaries are focused on summarizing sales-related activities, which is not applicable for support cases.

---

### **Question 144**
**Câu hỏi:**
*(Single choice)*
After configuring and saving a Salesforce Agentforce Data Library (regardless of the data source), which components are automatically created and available in Data Cloud?

**Các phương án:**
* **A.** A data pipeline, an indexing engine, and a query processor
* **B.** A data connector, an analytics dashboard, and a workflow rule
* **C.** A data stream, a search index, and a retriever

**Đáp án đúng:** **C. A data stream, a search index, and a retriever** *(suy ra: đọc giải thích)*

**Giải thích:**
Why is "A data stream, a search index, and a retriever" the correct answer?

When a Salesforce Agentforce Data Library is configured and saved, it automatically creates three essential components in Data Cloud to facilitate AI-driven search and retrieval.

Key Components Created in Data Cloud:

Data Stream

This acts as the pipeline that brings data into Data Cloud.

It enables real-time data ingestion from sources such as Salesforce records, PDFs, or external databases.

Search Index

After ingestion, data is indexed for efficient search and retrieval.

This allows AI models to perform structured queries and retrieve relevant data faster.

Retriever

The retriever is an AI-powered search mechanism that uses the search index to fetch the most relevant data.

It ensures that AI-generated responses are grounded in structured, reliable data.

---

### **Question 145**
**Câu hỏi:**
*(Single choice)*
For an Agentforce Data Library that contains uploaded files, what occurs once it is created and configured?

**Các phương án:**
* **A.** Indexes the uploaded files in a location specified by the user
* **B.** Indexes the uploaded files into Data Cloud
* **C.** Indexes the uploaded files in Salesforce File Storage

**Đáp án đúng:** **B. Indexes the uploaded files into Data Cloud** *(suy ra: bộ đã review)*

**Giải thích:**
In Salesforce Agentforce, a Data Library is a feature that allows organizations to upload files (e.g., PDFs, documents) to be used as grounding data for AI-driven agents. Once the Data Library is created and configured, the uploaded files are indexed to make their content searchable and usable by the AI (e.g., for retrieval-augmented generation or prompt enhancement). The key question is where this indexing occurs. Salesforce Agentforce integrates tightly with Data Cloud, a unified data platform that includes a vector database optimized for storing and indexing unstructured data like uploaded files. When a Data Library is set up, the files are ingested and indexed into Data Cloud's vector database, enabling the AI to efficiently retrieve relevant information from them during conversations or actions.

---

### **Question 146**
**Câu hỏi:**
*(Single choice)*
A business stakeholder wants to use Al to generate a summary based on Data Cloud data. Which method(s) should the stakeholder use to access Data Cloud data from Prompt Builder?

**Các phương án:**
* **A.** Accessing data model objects (DMQs) directly in Flex templates, using Data Cloud related lists, and fetching Data Cloud data using prompt-initiated flows
* **B.** Using Data Cloud related lists and fetching Data Cloud data using prompt-initiated flows
* **C.** Using only external APIs to import Data Cloud data into Prompt Builder

**Đáp án đúng:** **B. Using Data Cloud related lists and fetching Data Cloud data using prompt-initiated flows** *(suy ra: bộ đã review)*

**Giải thích:**
The Prompt Builder and Data Cloud Integration Guide explains that Data Cloud information can be accessed directly through Data Cloud related lists or prompt-initiated flows, which fetch relevant data dynamically. The documentation states: "Prompt Builder supports retrieving Data Cloud data using related lists for contextual grounding or invoking flows that query Data Cloud objects at runtime. This enables AI prompts to generate summaries, recommendations, or insights directly from unified customer profiles."

---

### **Question 147**
**Câu hỏi:**
*(Single choice)*
Universal Containers needs its sales reps to be able to only execute prompt templates. What should the company use to achieve this requirement?

**Các phương án:**
* **A.** Prompt Execute Template permission set
* **B.** Prompt Template User permission set
* **C.** Prompt Template Manager permission set

**Đáp án đúng:** **B. Prompt Template User permission set** *(suy ra: Prompt Template User chỉ cho chạy template; khớp Link9 câu 11)*

**Giải thích:**
Salesforce Agentforce leverages Prompt Builder, a powerful tool that allows administrators to create and manage prompt templates, which are reusable frameworks for generating AI-driven responses. These templates can be invoked by users to perform specific tasks, such as generating sales emails or summarizing records, based on predefined instructions and grounded data. In this scenario, Universal Containers wants its sales reps to have the ability to only execute these prompt templates, meaning they should be able to run them but not create, edit, or manage them.

---
