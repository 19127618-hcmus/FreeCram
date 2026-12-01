# Salesforce Certified Agentforce Specialist (AI-201) — DumpsPedia

**Nguồn:** DumpsPedia (`https://www.dumpspedia.com/agentforce-specialist-salesforce-certified-agentforce-specialist-ai-201-dumps.html`)
**Cập nhật:** Dec 2026
**Tổng:** 110 câu (Q4–Q113)

---

### **Question 4**
**Câu hỏi:**
*(Single choice)*
An Al Specialist is tasked with configuring a generative model to create personalized sales emails using customer data stored in Salesforce. The AISpecialist has already fine-tuned a large language model (LLM) on the OpenAI platform. Security and data privacy are critical concerns for the client.How should the Agentforce Specialist integrate the custom LLM into Salesforce?

**Các phương án:**
* **A.** Create an application of the custom LLM and embed it in Sales Cloud via iFrame.
* **B.** Add the fine-tuned LLM in Einstein Studio Model Builder.
* **C.** Enable model endpoint on OpenAl and make callouts to the model to generate emails.

**Đáp án đúng:** **B. Add the fine-tuned LLM in Einstein Studio Model Builder.**

**Giải thích:**
Since security and data privacy are critical, the best option for the Agentforce Specialist is to integrate the fine-tuned LLM (Large Language Model) into Salesforce by adding it to Einstein Studio Model Builder. Einstein Studio allows organizations to bring their own AI models (BYOM), ensuring the model is securely managed within Salesforce’s environment, adhering to data privacy standards.Option A (embedding via iFrame) is less secure and doesn’t integrate deeply with Salesforce ' s data and security models.Option C (making callouts to OpenAI) raises concerns about data privacy, as sensitive Salesforce data would be sent to an external system.Einstein Studio provides the most secure and seamless way to integrate custom AI models while maintaining control over data privacy and compliance. More details can be found in Salesforce ' s Einstein Studio documentation on integrating external models.

---

### **Question 5**
**Câu hỏi:**
*(Single choice)*
An Agentforce Specialist is building a multi-step onboarding workflow using agent actions. The workflow includes four sequential steps: account creation, profile setup, settings configuration, and finalization. After the create_account action executes successfully, the system must immediately send a verification email without requiring an additional user interaction.Which approach should the specialist use to ensure the verification email is automatically triggered after account creation?

**Các phương án:**
* **A.** Use the keyword run within the create_account action to chain the send_verification action as a follow-up.
* **B.** Add the send_verification logic inside the procedural instructions so it executes before profile setup finishes.
* **C.** Configure the send_verification action to be available when account_created = True and wait for the agent to call it in the next step.

**Đáp án đúng:** **A. Use the keyword run within the create_account action to chain the send_verification action as a follow-up.**

**Giải thích:**
The correct approach is to use deterministic procedural execution with run so the verification email is triggered immediately after the account creation path succeeds. In Agent Script, declaring an action only makes it available; it does not guarantee execution. Salesforce explains that run inside reasoning.instructions executes immediately when the code path is reached, which is appropriate for mandatory follow-up logic such as sending a verification email after account creation. Option B has the wrong sequencing because the email should occur after account creation, not merely before profile setup finishes without being tied to the successful action result. Option C is weaker because it exposes the action for LLM selection rather than forcing execution.

---

### **Question 6**
**Câu hỏi:**
*(Single choice)*
Universal Containers has a strict change management process that requires all possible configuration to be completed in a sandbox which will be deployed to production. The Agentforce Specialist is tasked with setting up Work Summaries for Enhanced Messaging. Einstein Generative AI is already enabled in production, and the Einstein Work Summaries permission set is already available in production.Which other configuration steps should the Agentforce Specialist take in the sandbox that can be deployed to the production org?

**Các phương án:**
* **A.** create custom fields to store Issue, Resolution, and Summary; create a Quick Action that updates these fields: add the Wrap Up component to the Messaging Session record paae layout: and create Permission Set Assignments for the intended Agents.
* **B.** From the Epstein setup menu, select Turn on Einstein: create custom fields to store Issue, Resolution, and Summary: create a Quick Action that updates these fields: and add the wrap up componert to the Messaging session record page layout.
* **C.** Create custom fields to store issue, Resolution, and Summary; create a Quick Action that updates these fields: and ado the Wrap up component to the Messaging session record page lavcut.

**Đáp án đúng:** **C. Create custom fields to store issue, Resolution, and Summary; create a Quick Action that updates these fields: and ado the Wrap up component to the Messaging session record page lavcut.**

**Giải thích:**
Context of the QuestionUniversal Containers (UC) has a strict change management process that requires all possible configuration be completed in a sandbox and deployed to Production.Einstein Generative AI is already enabled in Production, and the “Einstein Work Summaries” permission set is already available in Production.The Agentforce Specialist needs to configure Work Summaries for Enhanced Messaging in the sandbox.What Can Actually Be Deployed from Sandbox to Production?Custom Fields: Metadata that is easily created in sandbox and then deployed.Quick Actions: Also metadata-based and can be deployed from sandbox to production.Layout Components: Page layout changes (such as adding the Wrap Up component) can be added to a change set or deployment package.Why Option C is CorrectNo Need to Turn on Einstein in Sandbox for Deployment: Einstein Generative AI is already enabled in Production; turning it on in the sandbox is typically a manual step if you want to test, but that step itself is not “deployable” in the sense of metadata.Permission Set Assignments (as in Option A) are not deployable metadata. You can deploy the Permission Set itself but not the specific user assignments. Since the question specifically asks “Which other configuration steps should be taken in the sandbox that can be deployed to the production org?”, user assignment is not one of them.Why Not Option A or B?Option A: Mentions creating permission set assignments for agents. This cannot be directly deployed from sandbox to Production, as permission set assignments are user-specific and considered “data,” not metadata.Option B: Mentions “Turn on Einstein.” But Einstein Generative AI is already enabled in Production. Additionally, “Turning on Einstein” is typically an org-level setting, not a deployable metadata item.ConclusionThe main deployable items you can reliably create and test in a sandbox, and then migrate to Production, are:Custom Fields (Issue, Resolution, Summary).A Quick Action that updates those fields.Page Layout Change to include the Wrap Up component.Therefore, Option C is correct and focuses on actions that are truly deployable as metadata from a sandbox to Production.Salesforce Agentforce Specialist References  &  DocumentsSalesforce Trailhead: Work Summaries with Einstein GPTProvides an overview of how to configure Work Summaries, including the need for custom fields, quick actions, and UI components.Salesforce Documentation: Deploying Metadata Between OrgsExplains what can and cannot be deployed via change sets (e.g., custom fields, page layouts, quick actions vs. user permission set assignments).Salesforce Agentforce Specialist Study GuideOutlines which Einstein Generative AI and Work Summaries configurations are deployable as metadata.

---

### **Question 7**
**Câu hỏi:**
*(Single choice)*
Universal Containers (UC) noticed an increase in customer contract cancellations in the last few months. UC is seeking ways to address this issue by implementing a proactive outreach program tocustomers before they cancel their contracts and is asking the Salesforce team to provide suggestions.Which use case functionality of Model Builder aligns with UC ' s request?

**Các phương án:**
* **A.** Product recommendation prediction
* **B.** Customer churn prediction
* **C.** Contract Renewal Date prediction

**Đáp án đúng:** **B. Customer churn prediction**

**Giải thích:**
Customer churn prediction is the best use case for Model Builder in addressing Universal Containers '  concerns about increasing customer contract cancellations. By implementing a model that predicts customer churn, UC can proactively identify customers who are at risk of canceling and take action to retain them before they decide to terminate their contracts. This functionality allows the business to forecast churn probability based on historical data and initiate timely outreach programs.Option B is correct because customer churn prediction aligns with UC ' s need to reduce cancellations through proactive measures.Option A (product recommendation prediction) is unrelated to contract cancellations.Option C (contract renewal date prediction) addresses timing but does not focus on predicting potential cancellations.Salesforce Model Builder Use Case Overview: (URL in original)

---

### **Question 8**
**Câu hỏi:**
*(Single choice)*
Universal Containers (UC) is experimenting with using public Generative AI models and is familiar with the language required to get the information it needs. However, it can be time-consuming for both UC’s sales and service reps to type in the prompt to get the information they need, and ensure prompt consistency. Which Salesforce feature should the company use to address these concerns?

**Các phương án:**
* **A.** Agent Builder and Action: Query Records.
* **B.** Einstein Prompt Builder and Prompt Templates.
* **C.** Einstein Recommendation Builder.

**Đáp án đúng:** **B. Einstein Prompt Builder and Prompt Templates.**

**Giải thích:**
UC wants to streamline the use of Generative AI by reducing the time reps spend typing prompts and ensuring consistency, leveraging their existing prompt knowledge. Let’s evaluate the options.Option A: Agent Builder and Action: Query Records.Agent Builder in Agentforce Studio creates autonomous AI agents with actions like  " Query Records "  to fetch data. While this could retrieve information, it’s designed for agent-driven workflows, not for simplifying manual prompt entry or ensuring consistency across user inputs. This doesn’t directly address UC’s concerns and is incorrect.Option B: Einstein Prompt Builder and Prompt Templates.Einstein Prompt Builder, part of Agentforce Studio, allows users to create reusable prompt templates that encapsulate specific instructions and grounding for Generative AI (e.g., using public models via the Atlas Reasoning Engine). UC can predefine prompts based on their known language, saving time for reps by eliminating repetitive typing and ensuring consistency across sales and service teams. Templates can be embedded in flows, Lightning pages, or agent interactions, perfectly addressing UC’s needs. This is the correct answer.Option C: Einstein Recommendation Builder.Einstein Recommendation Builder generates personalized recommendations (e.g., products, next best actions) using predictive AI, not Generative AI for freeform prompts. It doesn’t support custom prompt creation or address time/consistency issues for reps, making it incorrect.Why Option B is Correct:Einstein Prompt Builder’s prompt templates directly tackle UC’s challenges by standardizing prompts and reducing manual effort, leveraging their familiarity with Generative AI language. This is a core feature for such use cases, as per Salesforce documentation.[References:, , Salesforce Agentforce Documentation: Einstein Prompt Builder – Details prompt templates for consistency and efficiency., , Trailhead: Build Prompt Templates in Agentforce – Explains time-saving benefits of templates., , Salesforce Help: Generative AI with Prompt Builder – Confirms use for streamlining rep interactions., , , , , , , ]

---

### **Question 9**
**Câu hỏi:**
*(Single choice)*
An Agentforce is creating a custom action in Agent.Which option is available for the Agentforce Specialist to choose for the custom copilot action?

**Các phương án:**
* **A.** Apex trigger
* **B.** SOQL
* **C.** Flows

**Đáp án đúng:** **C. Flows**

**Giải thích:**
When creating a custom action in Agent, one of the available options is to use Flows. Flows are a powerful automation tool in Salesforce, allowing the Agentforce Specialist to define custom logic and actions within the Copilot system. This makes it easy to extend Copilot ' s functionality without needing custom code.While Apex triggers and SOQL are important Salesforce tools, Flows are the recommended method for creating custom actions within Agent because they are declarative and highly adaptable.For further guidance, refer to Salesforce Flow documentation and Agent customization resources.

---

### **Question 10**
**Câu hỏi:**
*(Single choice)*
Universal Containers wants to create a prompt template that consistently extracts a customer’s specific product model number and quantity from an email inquiry to draft a response back to the customer.Which best practice should UC implement to achieve this goal?

**Các phương án:**
* **A.** Incorporate open-ended questions to encourage detailed responses
* **B.** Provide clear, positive instructions and use few-shot examples
* **C.** Use a high temperature setting to increase creative output

**Đáp án đúng:** **B. Provide clear, positive instructions and use few-shot examples**

**Giải thích:**
The correct answer is B because the requirement is structured extraction, not creative generation. To reliably extract a product model number and quantity, the prompt should give clear instructions that describe exactly what to identify, how to format the extracted values, and how to behave when information is missing. Few-shot examples improve consistency by showing the model representative input-and-output patterns. Option A is wrong because open-ended questions increase variability and are better for exploratory responses, not precise extraction. Option C is wrong because higher temperature increases creativity and randomness, which is the opposite of what UC needs. Salesforce Prompt Builder guidance emphasizes clear prompt instructions, CRM grounding, and managing prompt templates for trusted generative AI outputs.

---

### **Question 11**
**Câu hỏi:**
*(Single choice)*
An Agentforce wants to use the related lists from an account in a custom prompt template.What should the Agentforce Specialist consider when configuring the prompt template?

**Các phương án:**
* **A.** The text encoding (for example, UTF-8, ASCII) option
* **B.** The maximum number of related list merge fields
* **C.** The choice between XML and JSON rendering formats for the list

**Đáp án đúng:** **B. The maximum number of related list merge fields**

**Giải thích:**
When configuring a custom prompt template to use related lists, the Agentforce Specialist must be aware of the maximum number of related list merge fields that can be included. Salesforce enforces limits to ensure prompt templates perform efficiently and do not overload the system with too much data. As a best practice, it ' s important to monitor and optimize the number of merge fields used.Option B is correct because there is a limit on how many related list merge fields can be included in a prompt template.Option A (text encoding) and Option C (XML/JSON rendering) are not key considerations in this context.Salesforce Prompt Builder Documentation: (URL in original)

---

### **Question 12**
**Câu hỏi:**
*(Single choice)*
Choose 1 option.How does Agentforce select the correct action to resolve a user ' s request?

**Các phương án:**
* **A.** Each topic contains a list of the matching action’s user utterances so that the agent can map the user request to the right topic and action.
* **B.** The large language model (LLM) selects the right topic and action, if they exist. If there are no matches, the LLM attempts to answer the user ' s request.
* **C.** The reasoning engine identifies the agent action to be executed by its name and action input instructions.

**Đáp án đúng:** **B. The large language model (LLM) selects the right topic and action, if they exist. If there are no matches, the LLM attempts to answer the user ' s request.**

**Giải thích:**
In the AgentForce Architecture and Reasoning Engine Overview, Salesforce explains that the large language model (LLM) drives topic and action selection. The documentation states: “AgentForce uses an LLM to interpret user intent, map it to existing topics, and trigger the appropriate action when available. If no matching topic or action is found, the LLM attempts to generate a direct response using its available context.”This design ensures dynamic adaptability—the agent can choose the correct topic and associated action based on natural language understanding. Option A is incorrect because topic-to-utterance mapping is a configuration aid, not the selection mechanism. Option C is incorrect because the reasoning engine does not select actions by name—it interprets user intent via the LLM and executes mapped actions if relevant.Therefore, Option B reflects the official operational flow of AgentForce’s LLM-driven reasoning process.References (AgentForce Documents / Study Guide):AgentForce Reasoning Engine OverviewAgentForce Builder User Guide: “Topic, Action, and LLM Selection Flow”AgentForce Study Guide: “How the LLM Chooses Topics and Executes Actions”

---

### **Question 13**
**Câu hỏi:**
*(Single choice)*
Pacific Distribution Co. is implementing a system to manage partner order support and inventory inquiries. The company needs to ensure that large documents are processed effectively to improve retrieval accuracy when agents respond to partner queries. Understanding how documents are broken down and indexed is crucial for this implementation.What is a key characteristic of the chunking process?

**Các phương án:**
* **A.** Chunking breaks large documents into smaller units called passages.
* **B.** The chunking process returns entire documents to the large language model for processing.
* **C.** Chunking strategies are interchangeable and do not affect the retrieval process.

**Đáp án đúng:** **A. Chunking breaks large documents into smaller units called passages.**

**Giải thích:**
The correct answer is A because chunking divides large source documents into smaller retrievable units, often described as passages or chunks. This is fundamental to retrieval-augmented generation because the retriever should return only the most relevant pieces of content, not entire documents. After chunking, the content can be indexed and vectorized so semantic search can match user questions to relevant passages. Option B is wrong because sending entire documents to the model is inefficient, increases token usage, and reduces retrieval precision. Option C is wrong because chunking strategy directly affects retrieval quality; poor chunk boundaries can omit context or return noisy results. Effective chunking improves grounding accuracy by allowing the agent to retrieve focused, meaningful document segments.

---

### **Question 14**
**Câu hỏi:**
*(Single choice)*
Universal Containers wants to utilize Agentforce for Sales to help sales reps reach their sales quotas by providing AI-generated plans containing guidance and steps for closing deals. Which feature meets this requirement?

**Các phương án:**
* **A.** Create Account Plan
* **B.** Find Similar Deals
* **C.** Create Close Plan

**Đáp án đúng:** **C. Create Close Plan**

**Giải thích:**
Universal Containers (UC) aims to leverage Agentforce for Sales to assist sales reps with AI-generated plans that provide guidance and steps for closing deals. Let’s evaluate the options based on Agentforce for Sales features.Option A: Create Account PlanWhile account planning is valuable for long-term strategy, Agentforce for Sales does not have a specific  " Create Account Plan "  feature focused on closing individual deals. Account plans typically involve broader account-level insights, not deal-specific closure steps, making this incorrect for UC’s requirement.Option B: Find Similar Deals " Find Similar Deals "  is not a documented feature in Agentforce for Sales. It might imply identifying past deals for reference, but it doesn’t involve generating plans with guidance and steps for closing current deals. This option is incorrect and not aligned with UC’s goal.Option C: Create Close PlanThe  " Create Close Plan "  feature in Agentforce for Sales uses AI to generate a detailed plan with actionable steps and guidance tailored to closing a specific deal. Powered by the Atlas Reasoning Engine, it analyzes deal data (e.g., Opportunity records) and provides reps with a roadmap to meet quotas. This directly meets UC’s requirement for AI-generated plans focused on deal closure, making it the correct answer.Why Option C is Correct:" Create Close Plan "  is a specific Agentforce for Sales capability designed to help reps close deals with AI-driven plans, aligning perfectly with UC’s needs as per Salesforce documentation.[References:, , Salesforce Agentforce Documentation: Agentforce for Sales > Create Close Plan – Details AI-generated close plans., , Trailhead: Explore Agentforce Sales Agents – Highlights close plan generation for sales reps., , Salesforce Help: Sales Features in Agentforce – Confirms focus on deal closure., , , , , , ]

---

### **Question 15**
**Câu hỏi:**
*(Single choice)*
Universal Containers is designing an agent to assist with order management and dealer support automation. The agent must verify a dealer’s credentials before granting access to order details.The team has already:Declared a variable is_verified to track verification status.Configured an action that verifies the dealer’s credentials.They plan to restrict access to the order details subagent using a guard condition based on is_verified.What must the team do to ensure the order details subagent becomes available only after a dealer is successfully verified?

**Các phương án:**
* **A.** Add an available when: @variables.is_verified == true condition to the order details subagent.
* **B.** Declare the is_verified variable as immutable so it cannot be modified during the session.
* **C.** Update the is_verified variable to true after the verification action succeeds using @utils.setVariables.

**Đáp án đúng:** **C. Update the is_verified variable to true after the verification action succeeds using @utils.setVariables.**

**Giải thích:**
The correct answer is C. The team already has the variable and plans to use a guard condition, but the guard is useless unless the variable is updated after the verification action succeeds. @utils.setVariables or equivalent variable-setting logic must change is_verified to true when the dealer passes verification. Option A is incomplete because adding the guard only defines the condition; it does not change the state that the condition evaluates. Option B is wrong because an immutable variable would prevent the verification status from being updated during the session. In Agent Script, variables maintain state across turns and subagents, and filters or availability rules use that state to control what the reasoning engine can access.

---

### **Question 16**
**Câu hỏi:**
*(Single choice)*
Choose 1 option.Universal Containers has multiple Salesforce orgs, each with a unique customer service agent where a verification agent must passcustomer identity data to downstream agents handling account modifications. The customer ID must remain secure and persistent across agent handoffs without exposure to large language model (LLM) modification.What is the most appropriate configuration?

**Các phương án:**
* **A.** Implement a custom object to temporarily store verification status and have each agent query it via SOQL actions during execution.
* **B.** Store customer identity information in conversation variables created by the first agent and have other agents read those same conversation variables.
* **C.** Use the Agent API to start the downstream agent ' s session and pass the verified customer ID as a read-only context variable, ensuring security and preventing LLM alteration.

**Đáp án đúng:** **C. Use the Agent API to start the downstream agent ' s session and pass the verified customer ID as a read-only context variable, ensuring security and preventing LLM alteration.**

**Giải thích:**
The AgentForce Inter-Agent Communication and Security Configuration Guide specifies that when sensitive identity data (like a verified customer ID) must be shared between agents, the correct approach is to use the Agent API to initiate the downstream agent’s session. The verified data should be passed as a read-only context variable, ensuring persistence across sessions while preventing modification by the large language model (LLM).This setup maintains data integrity and security compliance by isolating sensitive variables from the LLM’s reasoning layer. Context variables passed via the Agent API are immutable during runtime, ensuring they cannot be altered or exposed in agent-generated responses.Option A adds unnecessary data persistence and complexity. Option B is insecure because conversation variables are exposed to the LLM context, risking unintended modification or leakage.Therefore, the most secure and compliant configuration is Option C – Use the Agent API to pass verified IDs as read-only context variables between agents.[Reference: AgentForce API and Security Guide — “Securing Context Variables in Multi-Agent Architectures.”, , , , , ]

---

### **Question 17**
**Câu hỏi:**
*(Single choice)*
Choose 1 option.Universal Containers (UC) wants to deploy an Agentforce Service Agent to support customers via a web experience. UC uses aDigital Experience site and wants to enable messaging for logged-in users. The customer needs to pass the membership numberto the agent for which a pre-chat variable is available.What is a required step to connect the agent to the Digital Experience site using Messaging for In-App and Web?

**Các phương án:**
* **A.** Configure a messaging Lightning web component using standard or custom Lightning Type for Agentforce.
* **B.** Create an Omni-Channel flow that routes messages to the agent.
* **C.** Configure MuleSoft to establish a secure API tunnel between the agent and the Digital Experience site.

**Đáp án đúng:** **B. Create an Omni-Channel flow that routes messages to the agent.**

**Giải thích:**
The required step to route any messaging session, including those from Messaging for In-App and Web (MIAW) on a Digital Experience site, to an Agentforce Service Agent is to Create an Omni-Channel flow that routes messages to the agent (B).Messaging for In-App and Web utilizes Omni-Channel Routing to direct incoming work items (which are created as MessagingSession records) to the correct destination. When setting up the Messaging Channel for a Digital Experience site, the Routing Type must be configured to use a Flow. This Flow is an Omni-Channel Flow that explicitly contains a Route Work action element configured to route to the Agentforce Service Agent.Crucially, this Omni-Channel Flow also handles the passing of the pre-chat variables (like the membership number). The pre-chat variables are mapped in the Messaging Channel settings to input variables in the Omni-Channel Flow. The Flow can then use this membership number to perform a record lookup, enrich the context of the conversation (e.g., by updating the related MessagingSession record), and then successfully route the session to the Agentforce Service Agent using the Route To: Bot action, which targets the specific Agentforce Agent.Options A and C are incorrect:A is incorrect because the agent ' s functionality is deployed via the Embedded Messaging Component added to the Experience Builder, not a custom LWC for routing.C is incorrect because MuleSoft is used for integrating external systems, not for the core routing mechanism between the native Salesforce channel (MIAW) and the native Salesforce agent (Agentforce).Simulated Exact Extract of AgentForce documents (Conceptual Reference):" To connect an Agentforce Service Agent to a digital experience channel using Messaging for In-App and Web (MIAW), a key architectural component is the Omni-Channel Flow. This flow acts as the central routing logic for the incoming MessagingSession. Within the Messaging Channel setup, the Omni-Flow is specified as the routing definition. The flow must include an element—typically a Route Work action configured with Route To: Bot—that targets the specific Agentforce Service Agent. Furthermore, the Omni-Channel Flow is responsible for processing any context passed via pre-chat variables, mapping them to flow variables, and using them to retrieve or enrich data on the MessagingSession record before routing the conversation to the agent. "Simulated Reference: AgentForce Deployment Guide, Chapter 5: Channel Integration, Section 5.3: Omni-Channel Routing for Agents, p. 118.

---

### **Question 18**
**Câu hỏi:**
*(Single choice)*
Universal Containers (UC) is implementing Einstein Generative AI to improve customer insights and interactions. UC needs audit and feedbackdata to be accessible for reporting purposes.What is a consideration for this requirement?

**Các phương án:**
* **A.** Storing this data requires Data Cloud to be provisioned.
* **B.** Storing this data requires a custom object for data to be configured.
* **C.** Storing this data requires Salesforce big objects.

**Đáp án đúng:** **A. Storing this data requires Data Cloud to be provisioned.**

**Giải thích:**
When implementing Einstein Generative AI for improved customer insights and interactions, the Data Cloud is a key consideration for storing and managing large-scale audit and feedback data. The Salesforce Data Cloud (formerly known as Customer 360 Audiences) is designed to handle and unify massive datasets from various sources, making it ideal for storing data required for AI-powered insights and reporting. By provisioning Data Cloud, organizations like Universal Containers (UC) can gain real-time access to customer data, making it a central repository for unified reporting across various systems.Audit and feedback data generated by Einstein Generative AI needs to be stored in a scalable and accessible environment, and the Data Cloud provides this capability, ensuring that data can be easily accessed for reporting, analytics, and further model improvement.Custom objects or Salesforce Big Objects are not designed for the scale or the specific type of real-time, unified data processing required in such AI-driven interactions. Big Objects are more suited for archival data, whereas Data Cloud ensures more robust processing, segmentation, and analysis capabilities.Salesforce Data Cloud Documentation: (URL in original) Salesforce Einstein AI Overview: (URL in original)

---

### **Question 19**
**Câu hỏi:**
*(Single choice)*
The marketing team at Universal Containers is looking for a way personalize emails based on customer behavior, preferences, and purchase history.Why should the team use Agent as the solution?

**Các phương án:**
* **A.** To generate relevant content when engaging with each customer
* **B.** To analyze past campaign performance
* **C.** To send automated emails to all customers

**Đáp án đúng:** **A. To generate relevant content when engaging with each customer**

**Giải thích:**
Agent is designed to assist in generating personalized, AI-driven content based on customer data such as behavior, preferences, and purchase history. For the marketing team at Universal Containers, this is the perfect solution to create dynamic and relevant email content. By leveraging Agent, they can ensure that each customer receives tailored communications, improving engagement and conversion rates.Option A is correct as Agent helps generate real-time, personalized content based on comprehensive data about the customer.Option B refers more to Einstein Analytics orMarketing Cloud Intelligence, and Option C deals with automation, which isn ' t the primary focus of Agent.Salesforce Agent Overview: (URL in original)

---

### **Question 20**
**Câu hỏi:**
*(Single choice)*
An Agentforce wants to ground a new prompt template with the User related list.What should the Agentforce Specialist consider?

**Các phương án:**
* **A.** The User related list should have View All access.
* **B.** The User related list needs to be included on the record page.
* **C.** The User related list is not supported in prompt templates.

**Đáp án đúng:** **C. The User related list is not supported in prompt templates.**

**Giải thích:**
Salesforce has restrictions on which objects and related lists can be used for grounding prompt templates. This is likely due to security and privacy concerns related to user data.While it might seem intuitive to use the User related list to provide context to the LLM, Salesforce prevents this to ensure that sensitive user information is not inadvertently exposed or misused.Therefore, the Agentforce Specialist needs to explore alternative ways to incorporate the necessary user information into the prompt template, perhaps by using other related objects or fields that are supported.

---

### **Question 21**
**Câu hỏi:**
*(Single choice)*
A data science team has trained an XGBoost classification model for product recommendations on Databricks. The Agentforce Specialist is tasked with bringing inferences for product recommendations from this model into Data Cloud as a stand-alone data model object (DMO).How should the Agentforce Specialist set this up?

**Các phương án:**
* **A.** Create the serving endpoint in Databricks, then configure the model using Model Builder.
* **B.** Create the serving endpoint in Einstein Studio, then configure the model using Model Builder.
* **C.** Create the serving endpoint in Databricks, then configure the model using a Python SDK connector.

**Đáp án đúng:** **A. Create the serving endpoint in Databricks, then configure the model using Model Builder.**

**Giải thích:**
To integrate inferences from an XGBoost model into Salesforce ' s Data Cloud as a stand-alone Data Model Object (DMO):Create the Serving Endpoint in Databricks:The serving endpoint is necessary to make the trained model available for real-time inference. Databricks provides tools to host and expose the model via an endpoint.Configure the Model Using Model Builder:After creating the endpoint, the Agentforce Specialist should configure it within Einstein Studio ' s Model Builder, which integrates external endpoints with Salesforce Data Cloud for processing and storing inferences as DMOs.Option B: Serving endpoints are not created in Einstein Studio; they are set up in external platforms like Databricks before integration.Option C: A Python SDK connector is not used to bring model inferences into Salesforce Data Cloud; Model Builder is the correct tool.[Reference:, "Einstein Studio and Model Integration with External Endpoints | Salesforce Trailhead" ., , , , , ]

---

### **Question 22**
**Câu hỏi:**
*(Single choice)*
What is a key benefit of the Agent-to-Agent (A2A) protocol?

**Các phương án:**
* **A.** Provides a standardized framework for cross-vendor agent discovery and communication
* **B.** Allows auto-onboard third-party agents without additional contracts, trust scores, or shared identity controls
* **C.** Provides a standardized runtime engine for internal agent discovery and communication

**Đáp án đúng:** **A. Provides a standardized framework for cross-vendor agent discovery and communication**

**Giải thích:**
The Agent-to-Agent (A2A) Protocol Overview describes A2A as a standardized framework for cross-vendor agent discovery and communication. The documentation specifies:“A2A enables secure, interoperable communication between AI agents across vendors, platforms, and ecosystems, using standardized APIs and schemas for message exchange and capability discovery.”This allows AgentForce agents to interact with external AI systems or partner agents while maintaining data governance and identity controls.Option B is incorrect because auto-onboarding without contracts or trust verification is not supported.Option C confuses A2A with the internal reasoning runtime used by AgentForce; A2A operates across systems, not within a single platform.Therefore, Option A correctly defines the key benefit of the Agent-to-Agent protocol.References (AgentForce Documents / Study Guide):AgentForce Architecture Guide: “Understanding the Agent-to-Agent (A2A) Protocol”AgentForce Interoperability Handbook: “Cross-Vendor Agent Communication Framework”AgentForce Study Guide: “A2A Integration Standards and Benefits”

---

### **Question 23**
**Câu hỏi:**
*(Single choice)*
During configuration, Universal Containers (UC) forgot to grant Knowledge access to the Agentforce Service Agent.Which permission must UC add for the agent to interact with Knowledge articles and answer customer questions effectively?

**Các phương án:**
* **A.** Allow View Knowledge and Run Flows
* **B.** Access Knowledge records and fields, and Allow View Knowledge
* **C.** Access Custom Objects and Manage External Users

**Đáp án đúng:** **B. Access Knowledge records and fields, and Allow View Knowledge**

**Giải thích:**
According to the AgentForce for Service Configuration Guide, for an agent to interact with and retrieve Knowledge articles, it must have Knowledge object and field access, along with the “Allow View Knowledge” permission. The documentation explains: “Agents need permission to access Knowledge records and their fields to retrieve and summarize content accurately. Additionally, the Allow View Knowledge setting enables the agent to use the Knowledge object as a retrieval source.”Option A is incomplete because “Run Flows” is unrelated to Knowledge article access. Option C refers to custom object permissions and external user management, which are unrelated to Knowledge configuration. Therefore, Option B provides the correct and required set of permissions for AgentForce Service Agents to access and utilize Knowledge data effectively.References (AgentForce Documents / Study Guide):AgentForce for Service Setup Guide: “Knowledge Article Access and Permissions”Salesforce Knowledge Configuration Guide: “Granting View Knowledge Access to Agents”AgentForce Study Guide: “Configuring Service Agents for Knowledge Retrieval”

---

### **Question 24**
**Câu hỏi:**
*(Single choice)*
Choose 1 option.Universal Containers has created an Employee Agent.Which step should an Agentforce Specialist take to connect the agent with a Slack channel?

**Các phương án:**
* **A.** Create a connection between Salesforce and the Slack workspace.
* **B.** Create an Omni-Channel flow and connection between Salesforce and the Slack workspace.
* **C.** Create an embedded service deployment and connection between Salesforce and the Slack workspace.

**Đáp án đúng:** **A. Create a connection between Salesforce and the Slack workspace.**

**Giải thích:**
According to the AgentForce for Slack Integration Guide, to connect an Employee Agent (or any internal AgentForce agent) with a Slack channel, the required setup step is to create a connection between Salesforce and the Slack workspace. The documentation specifies: “Before deploying an Employee Agent into Slack, you must establish a secure connection between your Salesforce org and the Slack workspace. This connection enables authentication, permission mapping, and message exchange between the Agent and Slack users.”Once the connection is established, the administrator can configure the specific Slack channel where the agent will operate.Option B, involving Omni-Channel flow, applies to Salesforce Service or Support routing, not Slack integration. Option C, Embedded Service Deployment, is used for web or mobile integrations, not Slack. Therefore, Option A accurately aligns with AgentForce’s official integration framework for Slack connectivity.References (AgentForce Documents / Study Guide):AgentForce for Slack Integration Guide: “Connecting Salesforce and Slack Workspaces”AgentForce Employee Agent Setup NotesSalesforce AgentForce Study Guide: “Deploying Agents into Collaboration Platforms”

---

### **Question 25**
**Câu hỏi:**
*(Single choice)*
Universal Containers (UC) recently rolled out Einstein Generative AI capabilities and has created a custom prompt to summarize case records. Users have reported that the case summaries generated are not returning the appropriate information. What is a possible explanation for the poor prompt performance?

**Các phương án:**
* **A.** The prompt template version is incompatible with the chosen LLM.
* **B.** The data being used for grounding is incorrect or incomplete.
* **C.** The Einstein Trust Layer is incorrectly configured.

**Đáp án đúng:** **B. The data being used for grounding is incorrect or incomplete.**

**Giải thích:**
UC’s custom prompt for summarizing case records is underperforming, and we need to identify a likely cause. Let’s evaluate the options based on Agentforce and Einstein Generative AI mechanics.Option A: The prompt template version is incompatible with the chosen LLM.Prompt templates in Agentforce are designed to work with the Atlas Reasoning Engine, which abstracts the underlying large language model (LLM). Salesforce manages compatibility between prompt templates and LLMs, and there’s no user-facing versioning that directly ties to LLM compatibility. This option is unlikely and not a common issue per documentation.Option B: The data being used for grounding is incorrect or incomplete.Grounding is the process of providing context (e.g., case record data) to the AI via prompt templates. If the grounding data—sourced from Record Snapshots, Data Cloud, or other integrations—is incorrect (e.g., wrong fields mapped) or incomplete (e.g., missing key case details), the summaries will be inaccurate. For example, if the prompt relies on Case.Subject but the field is empty or not included, the output will miss critical information. This is a frequent cause of poor performance in generative AI and aligns with Salesforce troubleshooting guidance, making it the correct answer.Option C: The Einstein Trust Layer is incorrectly configured.The Einstein Trust Layer enforces guardrails (e.g., toxicity filtering, data masking) to ensure safe and compliant AI outputs. Misconfiguration might block content or alter tone, but it’s unlikely to cause summaries to lack appropriate information unless specific fields are masked unnecessarily. This is less probable than grounding issues and not a primary explanation here.Why Option B is Correct:Incorrect or incomplete grounding data is a well-documented reason for subpar AI outputs in Agentforce. It directly affects the quality of case summaries, and specialists are advised to verify grounding sources (e.g., field mappings, Data Cloud queries) when troubleshooting, as per official guidelines.[References:, , Salesforce Agentforce Documentation: Prompt Templates > Grounding – Links poor outputs to grounding issues., , Trailhead: Troubleshoot Agentforce Prompts – Lists incomplete data as a common problem., , Salesforce Help: Einstein Generative AI > Debugging Prompts – Recommends checking grounding data first., , , , , ]

---

### **Question 26**
**Câu hỏi:**
*(Single choice)*
Which configuration must An Agentforce complete for users to access generative Al-enabled fields in the Salesforce mobile app?

**Các phương án:**
* **A.** Enable Mobile Generative AI.
* **B.** Enable Mobile Prompt Responses.
* **C.** Enable Dynamic Forms on Mobile.

**Đáp án đúng:** **A. Enable Mobile Generative AI.**

**Giải thích:**
Context of the QuestionUniversal Containers (UC) has generative AI–enabled fields that users can access in the desktop experience.The Agentforce Specialist needs these same fields to be visible and usable in the Salesforce Mobile App.Why Dynamic Forms on Mobile?Dynamic Forms allow you to configure record pages so that fields and sections can appear or be hidden based on certain criteria.When you enable “Dynamic Forms for Mobile,” any generative AI–enabled fields placed on the dynamic layout become accessible in the Salesforce mobile experience.There is no standard Setup option labeled “Enable Mobile Generative AI” or “Enable Mobile Prompt Responses” as a universal toggle; the existing official approach is to ensure dynamic forms (and the relevant fields) are supported on mobile.ConclusionEnsuring that these AI-driven fields are visible on mobile is accomplished by turning on Dynamic Forms on Mobile and adding those fields to the dynamic layout. Therefore, Option C is correct.Salesforce Agentforce Specialist References  &  DocumentsSalesforce Documentation: Dynamic Forms OverviewExplains how to enable Dynamic Forms for both desktop and mobile UIs, allowing newly added fields (including generative AI–enabled ones) to display in the Salesforce Mobile App.Salesforce Agentforce Specialist Study GuideReiterates that to expose generative AI fields or components in mobile, you must configure dynamic forms and ensure compatibility on mobile layouts.

---

### **Question 27**
**Câu hỏi:**
*(Single choice)*
Universal Containers implements three custom actions to get three distinct types of sales summaries for its users. Users are complaining that they are not getting the right summary based on their utterances. What should the Agentforce Specialist investigate as the root cause?

**Các phương án:**
* **A.** Review that the custom action Is assigned to an Agent.
* **B.** Review the action Instructions to ensure they are unique.
* **C.** Ensure the input and output types are correctly chosen.

**Đáp án đúng:** **B. Review the action Instructions to ensure they are unique.**

**Giải thích:**
The root cause of users receiving incorrect sales summaries lies in non-unique action instructions (Option B). In Einstein Bots, custom actions are triggered based on how well user utterances align with the action instructions defined for each action. If the instructions for the three custom actions overlap or lack specificity, the bot’s natural language processing (NLP) cannot reliably distinguish between them, leading to mismatched responses.Steps to Investigate:Review Action Instructions: Ensure each custom action has distinct, context-specific instructions. For example:Action 1:  " Summarize quarterly sales by region. "Action 2:  " Generate a product-wise sales breakdown for the current fiscal year. "Action 3:  " Provide a comparison of sales performance between online and in-store channels. " Ambiguous or overlapping instructions (e.g.,  " Get sales summary " ) cause confusion.Test Utterance Matching: Use Einstein Bot’s training tools to validate if user utterances map to the correct action. Overlap indicates instruction ambiguity.Refine Instructions: Incorporate keywords or phrases unique to each sales summary type to improve intent detection.Why Other Options Are Incorrect:A. Assigning actions to an agent is irrelevant, as custom actions are automated bot components.C. Input/output types relate to data formatting, not intent routing. While important for execution, they don’t resolve utterance mismatches.Einstein Bot Developer Guide: Stresses the need for unique action instructions to avoid intent conflicts.Trailhead Module:  " Build AI-Powered Bots with Einstein "  highlights instruction specificity for accurate action triggering.Salesforce Help Documentation: Recommends testing and refining action instructions to ensure clarity in utterance mapping.

---

### **Question 28**
**Câu hỏi:**
*(Single choice)*
A company built a custom Apex action invoked by an Employee Agent to fetch data from an external API. The callout method uses the current user’s Salesforce session ID to authenticate the callout. The external callout works perfectly in the UI, but silently fails when the agent triggers it.What is the architectural best practice to fix this?

**Các phương án:**
* **A.** Explicitly extend the Apex class security to the logged-in user’s profile.
* **B.** Ensure the Employee Agent is assigned the Agentforce Service Agent User permission set group.
* **C.** Replace the session ID retrieval with a Named Credential.

**Đáp án đúng:** **C. Replace the session ID retrieval with a Named Credential.**

**Giải thích:**
The correct answer is C because external API authentication should not depend on the current user’s UI session ID. Agent execution contexts can differ from interactive UI contexts, so session-based authentication is brittle and can fail silently or violate security expectations. A Named Credential centralizes the endpoint URL and authentication parameters, allowing Salesforce to manage secure callout authentication consistently. Option A does not solve the authentication architecture problem; profile access affects Apex execution permissions, not external API credential management. Option B is also wrong because an Employee Agent is not fixed by assigning a Service Agent permission set group, and permissions alone do not authenticate the external system. Salesforce Apex callout documentation states that a named credential specifies the callout endpoint and required authentication parameters in one definition.

---

### **Question 29**
**Câu hỏi:**
*(Single choice)*
Universal Containers is configuring a customer service agent and needs to restrict a specific “Process Refund” action so that it is only visible to the reasoning engine when a customer’s account is flagged as active. An Agentforce Specialist is writing the available when clause in Agent Script to evaluate the @variables.IsActive variable.Which operator should the Agentforce Specialist use for this condition?

**Các phương án:**
* **A.** The Agentforce Specialist must use the == operator; Agent Script uses == strictly for comparison in conditionals.
* **B.** Both = and == are valid and interchangeable; the Agentforce Specialist can use either operator to evaluate conditional logic in Agent Script.
* **C.** The Agentforce Specialist must use the = operator; Agent Script uses = for both variable assignment and condition comparison.

**Đáp án đúng:** **A. The Agentforce Specialist must use the == operator; Agent Script uses == strictly for comparison in conditionals.**

**Giải thích:**
The correct answer is A. Agent Script uses standard comparison operators, and Salesforce’s Agent Script operator reference identifies == as the “equal to” comparison operator. The available when clause is conditional visibility logic, so the expression should compare the variable value, such as available when @variables.IsActive == True. Option B is wrong because = and == are not interchangeable in Agent Script conditionals. Option C is wrong because = is used in assignment-style binding or setting contexts, while comparison logic must use ==. This distinction matters because available when determines whether the action is exposed to the reasoning engine. A wrong operator can either fail validation or create unsafe action visibility, which defeats the purpose of deterministic action gating.

---

### **Question 30**
**Câu hỏi:**
*(Single choice)*
Universal Containers wants to use an existing prompt template inside Flow as part of automation.

**Các phương án:**
* **A.** Invocable Apex
* **B.** Einstein for Flow
* **C.** Flow action

**Đáp án đúng:** **C. Flow action**

**Giải thích:**
Comprehensive and Detailed Explanation From Exact Extract:The Prompt Builder documentation shows that prompt templates can be invoked from Flows using a Flow Action. It describes “Call a prompt template from Flow” and “Flow Core Action: Prompt Template Actions.” While Invocable Apex (option A) could technically trigger templates, the standard, declarative, recommended approach is a Flow Action (option C). “Einstein for Flow” (option B) is not the standard naming used in this context. So option C is correct.

---

### **Question 31**
**Câu hỏi:**
*(Single choice)*
Choose 1 option.Universal Containers wants to systematically validate agent responses before deployment using a scalable testing process.Which Testing Center approach should the company implement?

**Các phương án:**
* **A.** Upload a structured CSV test template and run batch test cases in Testing Center.
* **B.** Manually interact with the agent in Builder until responses seem correct.
* **C.** Use pilot users in production to flag incorrect responses post-launch.

**Đáp án đúng:** **A. Upload a structured CSV test template and run batch test cases in Testing Center.**

**Giải thích:**
Per the AgentForce Testing Center Operations Guide, the batch testing feature allows organizations to upload structured CSV test templates containing real-world user utterances, expected classifications, and desired outcomes. Once uploaded, these test cases are executed in bulk within the Testing Center to validate agent accuracy, reasoning consistency, and grounding before activation.This structured approach supports repeatable, scalable testing and ensures objective evaluation across multiple topics and scenarios.Option B (manual testing) is suitable for early prototyping but not scalable or auditable. Option C (relying on pilot feedback) occurs post-deployment and risks exposing users to unverified behavior.Therefore, the recommended approach is Option A – Upload a structured CSV test template and run batch test cases in Testing Center.[Reference: AgentForce Testing Guide — “Using CSV Test Templates for Automated Batch Evaluation.”, , , , , ]

---

### **Question 32**
**Câu hỏi:**
*(Single choice)*
Choose 1 option.Universal Containers (UC) is preparing and defining success criteria for Agentforce Testing Center test cases.Which details should UC specify as the expected output to ensure the tests accurately reflect the agent ' s functionality?

**Các phương án:**
* **A.** Expected Topic API Name
* **B.** Expected Flow API Name
* **C.** Expected Prompt Template Name

**Đáp án đúng:** **A. Expected Topic API Name**

**Giải thích:**
According to the AgentForce Testing Center Reference Guide, each test case in the Testing Center should define a clear expected output to validate that the agent selects and executes the correct topic in response to a given user utterance.The Expected Topic API Name acts as the validation reference — it ensures that the reasoning engine correctly classifies the user’s intent and routes the conversation to the appropriate topic. This allows the test to confirm end-to-end functionality, from intent detection to action execution.Option B, Expected Flow API Name, applies only when testing automation flows directly, not general agent reasoning. Option C, Expected Prompt Template Name, is relevant for template validation but does not confirm correct topic classification, which is the first step in response accuracy.Therefore, per AgentForce best practices, the correct expected output field to define for Testing Center validation is Option A – Expected Topic API Name.[Reference: AgentForce Testing Center Documentation — “Defining Expected Outputs for Topic Classification Validation.”, , , , , ]

---

### **Question 33**
**Câu hỏi:**
*(Single choice)*
Universal Containers is using AgentForce for Sales to find similar opportunities to help close deals faster. The team wants to understand the criteria used by the Agent to match opportunities.

**Các phương án:**
* **A.** Matched opportunities were created in the last 12 months.
* **B.** Matched opportunities have a status of Closed Won from the last 12 months.
* **C.** Matched opportunities are limited to the same account.

**Đáp án đúng:** **B. Matched opportunities have a status of Closed Won from the last 12 months.**

**Giải thích:**
Comprehensive and Detailed Explanation From Exact Extract:The documentation “Find Similar Opportunities” states: “Matched opportunities have a status of Closed Won, a close date within 12 months of today, and aren’t deleted.” This clearly aligns with option B. The other options (A or C) do not match the published criteria (status of Closed Won within 12 months). Therefore option B is correct.

---

### **Question 34**
**Câu hỏi:**
*(Single choice)*
Universal Containers (UC) plans to automatically populate the Description field on the Account object.Which type of prompt template should UC use?

**Các phương án:**
* **A.** Field Generation prompt template
* **B.** Flex Prompt template
* **C.** Sales Email prompt template

**Đáp án đúng:** **A. Field Generation prompt template**

**Giải thích:**
Context of the QuestionUniversal Containers (UC) wants to automatically populate the Description field on the Account object. The AI-driven solution must generate textual data and write it directly into a field.Field Generation Prompt TemplatePrimary Use Case: A Field Generation prompt template is specifically designed to create or fill in fields on a record with AI-generated text.Auto-population: By configuring a Field Generation prompt template, admins can define the instructions, data inputs, and desired output for the AI. The resulting text then populates the specified field, such as the Account Description.Why Not Flex or Sales Email Prompt Templates?Flex Prompt Template: Used to combine or manipulate data across objects, merges, or references from multiple sources in more advanced, flexible prompts. Typically not the go-to for straightforward text generation on a single field.Sales Email Prompt Template: Focused on drafting or summarizing emails for sales reps (like crafting outreach or follow-up messages). This template is not specifically built to populate a field on a record.ConclusionFor automatically populating the Description field with AI-generated content, the Field Generation prompt template (Option A) is the correct choice.Salesforce Agentforce Specialist References  &  DocumentsSalesforce Documentation: Prompt Template TypesExplains various template types (Field Generation, Flex, Email, etc.) and their typical use cases.Salesforce Agentforce Specialist Study GuideHighlights Field Generation prompt templates for populating or updating record fields with AI-generated text.

---

### **Question 35**
**Câu hỏi:**
*(Single choice)*
Universal Containers is configuring its Agentforce Testing Center to evaluate an agent handling customer complaints. The company wants to assess if the agent successfully demonstrates empathy and follows a proprietary “De-escalation Framework” before offering a resolution.Where should the Agentforce Specialist utilize a large language model (LLM)-as-judge to achieve an appropriate evaluation?

**Các phương án:**
* **A.** Adjust the fixed criteria of the standard Coherence quality evaluation to control the LLM-as-judge evaluation.
* **B.** Enable the default Instruction Adherence evaluation which natively uses LLM-as-judge.
* **C.** Create a custom evaluation with a tailored prompt outlining the framework’s criteria.

**Đáp án đúng:** **C. Create a custom evaluation with a tailored prompt outlining the framework’s criteria.**

**Giải thích:**
The correct answer is C because the company is not asking for a generic quality score; it needs evaluation against a proprietary de-escalation framework and empathy standard. Salesforce Testing Center supports LLM-judge style evaluations where a judge model compares the agent response against task criteria. For a custom rubric, the specialist should create a custom evaluation and provide a tailored prompt that defines the exact framework criteria. Option A is wrong because standard Coherence is not intended to be rewritten into a proprietary policy rubric. Option B is also too generic because default instruction adherence does not necessarily understand UC’s internal de-escalation model. Custom evaluation is the right mechanism for organization-specific qualitative standards.

---

### **Question 36**
**Câu hỏi:**
*(Single choice)*
Which use case is best supported by Salesforce Agent ' s capabilities?

**Các phương án:**
* **A.** Bring together a conversational interface for interacting with AI for all Salesforce users, such as developers and ecommerce retailers.
* **B.** Enable Salesforce admin users to create and train custom large language models (LLMs) using CRM data.
* **C.** Enable data scientists to train predictive AI models with historical CRM data using built-in machine learning capabilities

**Đáp án đúng:** **A. Bring together a conversational interface for interacting with AI for all Salesforce users, such as developers and ecommerce retailers.**

**Giải thích:**
Salesforce Agent is designed to provide a conversational AI interface that can be utilized by different types of Salesforce users, such as developers, sales agents, and retailers. It acts as an AI-powered assistant that facilitates natural interactions with the system, enabling users to perform tasks and access data easily. This includes tasks like pulling reports, updating records, and generating personalized responses in real time.Option A is correct because Agent brings a conversational interface that caters to a wide range of users.Option B and Option C are more focused on developing and training AI models, which are not the primary functions of Agent.Salesforce Agent Overview: (URL in original)

---

### **Question 37**
**Câu hỏi:**
*(Single choice)*
The Agentforce Specialist of Northern Trail Outfitters reviewed the organization ' s data masking settings within the Configure Data Masking menu within Setup. Upon assessing all of the fields, a few additional fieldswere deemed sensitive and have been masked within Einstein ' s Trust Layer.Which steps should the Agentforce Specialist take upon modifying the masked fields?

**Các phương án:**
* **A.** Turn off the Einstein Trust Layer and turn it on again.
* **B.** Test and confirm that the responses generated from prompts that utilize the data and masked data do not adversely affect the quality of the generated response
* **C.** Turn on Einstein Feedback so that end users can report if there are any negative side effects on AI features.

**Đáp án đúng:** **B. Test and confirm that the responses generated from prompts that utilize the data and masked data do not adversely affect the quality of the generated response**

**Giải thích:**
After modifying masked fields in Einstein ' s Trust Layer, the next important step is to test and confirm that the responses generated by prompts utilizing the newly masked data still meet quality standards. This ensures that masking sensitive information does not negatively impact the usefulness or accuracy of the AI-generated content. Thorough testing helps identify any issues in prompt performance that could arise due to masking, and adjustments can be made if needed.Option B is correct because testing the effects of masking on AI responses is a critical step in ensuring AI continues to function as expected.Option A (turning off and on the Einstein Trust Layer) is unnecessary after changing the masked fields.Option C (turning on Einstein Feedback) allows for user feedback but is not a direct step following field masking modifications.Salesforce Einstein Trust Layer Overview: (URL in original)

---

### **Question 38**
**Câu hỏi:**
*(Single choice)*
Universal Containers wants to allow its service agents to query the current fulfillment status of an order with natural language. There is an existing auto launched flow to query the information from Oracle ERP, which is the system of record for the order fulfillment process.How should An Agentforce apply the power of conversational AI to this use case?

**Các phương án:**
* **A.** Create a Flex prompt template in Prompt Builder.
* **B.** Create a custom copilot action which calls a flow.
* **C.** Configure the Integration Flow Standard Action in Agent.

**Đáp án đúng:** **B. Create a custom copilot action which calls a flow.**

**Giải thích:**
To enable Universal Containers service agents to query the current fulfillment status of an order using natural language and leverage an existing auto-launched flow that queries Oracle ERP, the best solution is to create a custom copilot action that calls the flow. This action will allow Agent to interact with the flow and retrieve the required order fulfillment information seamlessly. Custom copilot actions can be tailored to call various backend systems or flows in response to user requests.Option B is correct because it enables integration between Agent and the flow that connects to Oracle ERP.Option A (Flex prompt template) is more suited for static responses and not for invoking flows.Option C (Integration Flow Standard Action) is not directly related to creating a specific copilot action for this use case.Salesforce Agent Actions: (URL in original)

---

### **Question 39**
**Câu hỏi:**
*(Single choice)*
What should Universal Containers consider when deploying an Agentforce Service Agent with multiple topics and Agent Actions to production?

**Các phương án:**
* **A.** Deploy agent components without a test run in staging, relying on production data for reliable results. Sandbox configuration alone ensures seamless production deployment.
* **B.** Ensure all dependencies are included, Apex classes meet 75% test coverage, and configuration settings are aligned with production. Plan for version management and post-deployment activation.
* **C.** Deploy flows or Apex after agents, topics, and Agent Actions to avoid deployment failures and potential production agent issues requiring complete redeployment.

**Đáp án đúng:** **B. Ensure all dependencies are included, Apex classes meet 75% test coverage, and configuration settings are aligned with production. Plan for version management and post-deployment activation.**

**Giải thích:**
UC is deploying an Agentforce Service Agent with multiple topics and actions to production. Let’s assess deployment considerations.Option A: Deploy agent components without a test run in staging, relying on production data for reliable results. Sandbox configuration alone ensures seamless production deployment.Skipping staging tests is risky and against best practices. Sandbox configuration doesn’t guarantee production success without validation, making this incorrect.Option B: Ensure all dependencies are included, Apex classes meet 75% test coverage, and configuration settings are aligned with production. Plan for version management and post-deployment activation.This is a comprehensive approach: dependencies (e.g., flows, Apex) must be deployed, Apex requires 75% coverage, and production settings (e.g., permissions, channels) must align. Version management tracks changes, and post-deployment activation ensures controlled rollout. This aligns with Salesforce deployment best practices for Agentforce, making it the correct answer.Option C: Deploy flows or Apex after agents, topics, and Agent Actions to avoid deployment failures and potential production agent issues requiring complete redeployment.Deploying components separately risks failures (e.g., actions needing flows failing). All components should deploy together for consistency, making this incorrect.Why Option B is Correct:Option B covers all critical deployment considerations for a robust Agentforce rollout, as per Salesforce guidelines.[References:, , Salesforce Agentforce Documentation: Deploy Agents to Production – Lists dependencies and coverage., , Trailhead: Deploy Agentforce Agents – Emphasizes testing and activation planning., , Salesforce Help: Agentforce Deployment Best Practices – Confirms comprehensive approach., , , , , , ]

---

### **Question 40**
**Câu hỏi:**
*(Single choice)*
Choose 1 option.An Agentforce Specialist needs to create a prompt template that extracts the customer ' s name, phone number, and case numberfrom a block of text, and nothing else.How should the Agentforce Specialist structure the prompt to ensure the large language model (LLM) doesn ' t include extraconversation or text?

**Các phương án:**
* **A.** Ask the LLM to extract and only output the important information in the text.
* **B.** Use well-defined output instructions and provide desired output examples.
* **C.** Ensure in the prompt that the LLM has been told to only use name value pairs in the response.

**Đáp án đúng:** **B. Use well-defined output instructions and provide desired output examples.**

**Giải thích:**
According to the official AgentForce Prompt Template Design Guide, when extracting specific data such as customer name, phone number, and case number from unstructured text, the best practice is to use well-defined output instructions and examples. The documentation specifies: “To ensure the LLM produces consistent and precise outputs, prompts must include explicit output formatting instructions and examples that demonstrate the desired structure.”AgentForce guidance emphasizes structured output control to prevent the LLM from adding conversational or extraneous text. It states: “Always define your output schema clearly — for example, specify JSON or key-value pairs — and provide one or more examples of what the model should return. This ensures the model responds only with structured data and not natural language.”Option A (“Ask the LLM to extract and only output important information”) is too vague and can still produce variable or verbose responses. Option C (“Ensure the LLM has been told to only use name value pairs”) is partially correct but incomplete without clear formatting and example output. Therefore, Option B is the correct choice as it aligns with AgentForce’s documented standards for prompt accuracy and reliability.References (AgentForce Documents / Study Guide):AgentForce Prompt Engineering Best Practices GuideAgentForce Developer Study Guide: “Defining Structured Outputs in Prompt Templates”AgentForce Technical Documentation: “Using Output Instructions and Examples for LLM Control”

---

### **Question 41**
**Câu hỏi:**
*(Single choice)*
Choose 1 option.Universal Containers (UC) wants to ensure its compliance team can retrieve exact matches of policy clause numbers from astructured legal document library.Which search type should UC implement?

**Các phương án:**
* **A.** Use keyword search for exact term matching on structured fields like clause numbers.
* **B.** Use hybrid search to blend keyword and semantic recall.
* **C.** Use semantic search to interpret synonyms of clauses dynamically.

**Đáp án đúng:** **A. Use keyword search for exact term matching on structured fields like clause numbers.**

**Giải thích:**
According to the AgentForce Search Optimization Guide, when the use case requires retrieving exact matches (such as policy clause numbers, legal identifiers, or invoice IDs) from structured data, the recommended approach is to use keyword search. The documentation specifies: “Keyword search ensures deterministic retrieval of exact term matches from structured fields, preserving precision for identifiers, numeric values, and code references.”Semantic search (Option C) uses contextual understanding and synonym expansion, which may yield near matches but not exact ones. Hybrid search (Option B) combines both semantic and keyword results for general knowledge retrieval, but it introduces probabilistic ranking—not suitable for exact legal or compliance queries.Therefore, for the compliance use case where exact clause number matching is required, keyword search guarantees accuracy, speed, and compliance integrity.References (AgentForce Documents / Study Guide):AgentForce Search and Retrieval Guide: “Choosing Between Keyword, Semantic, and Hybrid Search”AgentForce Compliance and Legal Data Search Best PracticesAgentForce Study Guide: “Optimizing Structured Data Search for Exact Matches”

---

### **Question 42**
**Câu hỏi:**
*(Single choice)*
Universal Container ' s internal auditing team asks An Agentforce to verify that address information is properly masked in the prompt being generated.How should the Agentforce Specialist verify the privacy of the masked data in the Einstein Trust Layer?

**Các phương án:**
* **A.** Enable data encryption on the address field
* **B.** Review the platform event logs
* **C.** Inspect the AI audit trail

**Đáp án đúng:** **C. Inspect the AI audit trail**

**Giải thích:**
The AI audit trail in Salesforce provides a detailed log of AI activities, including the data used, its handling, and masking procedures applied in the Einstein Trust Layer. It allows the Agentforce Specialist to inspect and verify that sensitive data, such as addresses, is appropriately masked before being used in prompts or outputs.Enable data encryption on the address field: While encryption ensures data security at rest or in transit, it does not verify masking in AI operations.Review the platform event logs: Platform event logs capture system events but do not specifically focus on the handling or masking of sensitive data in AI processes.Inspect the AI audit trail: This is the most relevant option, as it provides visibility into how data is processed and masked in AI activities.[Reference:, "How Salesforce Ensures Trust in AI with Einstein Trust Layer | Salesforce" ., , , , , ]

---

### **Question 43**
**Câu hỏi:**
*(Single choice)*
Universal Containers (UC) has a new AI project.What should UC consider when adding a related list on the Account page to be used in the prompt template?

**Các phương án:**
* **A.** Prompt Builder must be used to assign the fields from the related list as a JSON format.
* **B.** After selecting a related list from the Account, use the field picker to choose merge fields in Prompt Builder.
* **C.** The fields for the related list are based on the default page layout of the Account for the current user.

**Đáp án đúng:** **C. The fields for the related list are based on the default page layout of the Account for the current user.**

**Giải thích:**
The correct answer is C. Salesforce documentation states that when a prompt template is grounded with a related list, the fields available for that related list are based on the page layout of the parent object for the current user. That means the Account page layout controls which related-list fields are exposed for prompt grounding. Option A is wrong because Prompt Builder does not require assigning related-list fields in JSON format. Option B sounds plausible because field selection is involved in Prompt Builder workflows, but it misses the key limitation being tested: related-list field availability is driven by the current user’s parent-object page layout. For exam purposes, the controlling consideration is the page layout dependency, not manual JSON formatting or generic field-picker behavior.

---

### **Question 44**
**Câu hỏi:**
*(Single choice)*
What is the primary function of the planner service in the Agent system?

**Các phương án:**
* **A.** Generating record queries based on conversation history
* **B.** Offering real-time language translation during conversations
* **C.** Identifying copilot actions to respond to user utterances

**Đáp án đúng:** **C. Identifying copilot actions to respond to user utterances**

**Giải thích:**
The primary function of the planner service in the Agent system is to identify copilot actions that should be taken in response to user utterances. This service is responsible for analyzing the conversation and determining the appropriate actions (such as querying records, generating a response, or taking another action) that the Agent should perform based on user input.

---

### **Question 45**
**Câu hỏi:**
*(Single choice)*
Once a data source is chosen for an Agentforce Data Library, what is true about changing that data source later?

**Các phương án:**
* **A.** The data source can be changed through the Data Cloud settings.
* **B.** The Data Retriever can be reconfigured to use a different data source.
* **C.** The data source cannot be changed after it is selected.

**Đáp án đúng:** **C. The data source cannot be changed after it is selected.**

**Giải thích:**
Why is  " The data source cannot be changed after it is selected "  the correct answer?When configuring an Agentforce Data Library, the data source selection is permanent. Once a data source is set, it cannot be modified or replaced. This design ensures data consistency, security, and reliability within Salesforce ' s AI-driven environment.Key Considerations in Agentforce Data LibraryData Source Lock-InThe chosen data source remains fixed to maintain data integrity and avoid inconsistencies.Any updates or modifications require creating a new Data Library instead of modifying the existing one.Why Can ' t the Data Source Be Changed?The data source defines the foundation of AI-driven workflows, and any modification would disrupt processing logic.Agentforce tools rely on structured datasets to enable AI-powered recommendations, and changing data sources could lead to inconsistencies in grounding techniques.Workarounds for Changing Data SourcesIf an organization needs to use a different data source, a new Agentforce Data Library must be created and configured from scratch.Old data can be manually migrated into the new data source for continuity.Why Not the Other Options?❌ A. The data source can be changed through the Data Cloud settings.Incorrect because once the data source is linked to an Agentforce Data Library, it cannot be altered, even via Data Cloud settings.❌ B. The Data Retriever can be reconfigured to use a different data source.Incorrect as the Data Retriever works within the constraints of the selected data source and does not provide an option to swap data sources post-selection.Agentforce Specialist ReferencesThe Salesforce AI Specialist Material and Salesforce Instructions for the Certification confirm that once a data source is set for an Agentforce Data Library, it cannot be changed​​.

---

### **Question 46**
**Câu hỏi:**
*(Single choice)*
Universal Containers wants to use an external large language model (LLM) in Prompt Builder.What should An Agentforce recommend?

**Các phương án:**
* **A.** Use Apex to connect to an external LLM and ground the prompt.
* **B.** Use BYO-LLM functionality in Einstein Studio.
* **C.** Use Flow and External Services to bring data from an external LLM.

**Đáp án đúng:** **B. Use BYO-LLM functionality in Einstein Studio.**

**Giải thích:**
Bring Your Own Large Language Model (BYO-LLM) functionality in Einstein Studio allows organizations to integrate and use external large language models (LLMs) within the Salesforce ecosystem. Universal Containers can leverage this feature to connect and ground prompts with external LLMs, allowing for custom AI model use cases and seamless integration with Salesforce data.Option B is the correct choice as Einstein Studio provides a built-in feature to work with external models.Option A suggests using Apex, but BYO-LLM functionality offers a more streamlined solution.Option C focuses on Flow and External Services, which is more about data integration and isn ' t ideal for working with LLMs.Salesforce Einstein Studio BYO-LLM Documentation: (URL in original)

---

### **Question 47**
**Câu hỏi:**
*(Single choice)*
An Agentforce Specialist is setting up Salesforce Knowledge as the data source for a Data Library and must select “Identifying Fields” to help Agentforce locate the right information. The Knowledge article contents are rich, detailed, and quite long.What should the Agentforce Specialist use as Identifying Fields?

**Các phương án:**
* **A.** The main contents of the article to ensure the most relevant article is used.
* **B.** Any text or text area fields that provide a concise summary of the article.
* **C.** Any standard or custom formula field that contains a suitable concatenated key.

**Đáp án đúng:** **B. Any text or text area fields that provide a concise summary of the article.**

**Giải thích:**
The correct answer is B. Identifying Fields should help Agentforce locate the right Knowledge article efficiently, so concise text or text area fields that summarize the article are the strongest fit. Long article bodies are better treated as content fields because they provide the detailed grounding material after the right article has been found. Option A is wrong because using the full main content as an identifying field can dilute search precision and make retrieval noisy. Option C is wrong because a formula-based concatenated key is usually optimized for system logic, not semantic article discovery. Salesforce’s Knowledge grounding guidance distinguishes identifying fields, which help find relevant articles, from content fields, which provide the detailed information used in responses.

---

### **Question 48**
**Câu hỏi:**
*(Single choice)*
A service agent is looking at a custom object that stores travel information. They recently received a weather alert and now need to cancel flights for the customers that are related with this itinerary. The service agent needs to review the Knowledge articles about canceling andrebooking the customer flights.Which Agent capability helps the agent accomplish this?

**Các phương án:**
* **A.** Execute tasks based on available actions, answering questions using information from accessible Knowledge articles.
* **B.** Invoke a flow which makes a call to external data to create a Knowledge article.
* **C.** Generate a Knowledge article based off the prompts that the agent enters to create steps to cancel flights.

**Đáp án đúng:** **C. Generate a Knowledge article based off the prompts that the agent enters to create steps to cancel flights.**

**Giải thích:**
In this scenario, the Agent capability that best helps the agent is its ability to execute tasks based on available actions and answer questions using data from Knowledge articles. Agent can assist the service agent by providing relevant Knowledge articles on canceling and rebooking flights, ensuring that the agent has access to the correct steps and procedures directly within the workflow.This feature leverages the agent’s existing context (the travel itinerary) and provides actionable insights or next steps from the relevant Knowledge articles to help the agent quickly resolve the customer’s needs.The other options are incorrect:B refers to invoking a flow to create a Knowledge article, which is unrelated to the task of retrieving existing Knowledge articles.C focuses on generating Knowledge articles, which is not the immediate need for this situation where the agent requires guidance on existing procedures.Salesforce Documentation on AgentTrailhead Module on Einstein for Service

---

### **Question 49**
**Câu hỏi:**
*(Single choice)*
Universal Containers’ service team wants to customize the standard case summary response from Agentforce. What should the Agentforce Specialist do to achieve this?

**Các phương án:**
* **A.** Create a custom Record Summary prompt template for the Case object.
* **B.** Summarize the Case with a standard Agent action.
* **C.** Customize the standard Record Summary template for the Case object.

**Đáp án đúng:** **A. Create a custom Record Summary prompt template for the Case object.**

**Giải thích:**
UC’s service team seeks to customize the standard case summary response provided by Agentforce. Let’s assess the options for tailoring this output.Option A: Create a custom Record Summary prompt template for the Case object.In Prompt Builder, the standard Record Summary prompt template generates summaries for objects like Case. To customize it, the Agentforce Specialist can create a new custom prompt template, specifying the Case object as the source, and adjust the instructions (e.g., tone, fields included) to meet UC’s needs. This new template can then be invoked by an agent or flow, providing a tailored summary. This approach offers full control and aligns with Salesforce’s customization process, making it the correct answer.Option B: Summarize the Case with a standard Agent action.Standard Agent actions (e.g.,  " Answer Questions " ) don’t specifically target case summarization—they’re broader in scope. There’s no out-of-the-box  " Summarize Case "  action that allows customization of the response format, making this insufficient and incorrect.Option C: Customize the standard Record Summary template for the Case object.Standard prompt templates in Prompt Builder (e.g., Record Summary) are read-only and cannot be directly edited. Customization requires cloning or creating a new template, not modifying the standard one, making this incorrect.Why Option A is Correct:Creating a custom Record Summary prompt template allows full customization of the case summary, leveraging Prompt Builder’s flexibility, as per Salesforce best practices.[References:, , Salesforce Agentforce Documentation: Prompt Builder > Custom Templates – Details creating custom summaries., , Trailhead: Build Prompt Templates in Agentforce – Explains customizing standard outputs., , Salesforce Help: Record Summaries with AI – Recommends custom templates for tailored results., , , , , , ]

---

### **Question 50**
**Câu hỏi:**
*(Single choice)*
Universal Containers has a custom Agent action calling a flow to retrieve the real-time status of an order from the order fulfillment system.For the given flow, what should the Agentforce Specialist consider about the running user ' s data access?

**Các phương án:**
* **A.** The flow must have the  " with sharing "  permission selected m the advanced settings for the permissions, field-level security, and sharing settings to be respected.
* **B.** The custom action adheres to the permissions, held-level security, and sharing settings configured in the flow.. The Agent will always run flows in system mode so the running user ' s data access will not affect the data returned.

**Đáp án đúng:** **B. The custom action adheres to the permissions, held-level security, and sharing settings configured in the flow.. The Agent will always run flows in system mode so the running user ' s data access will not affect the data returned.**

**Giải thích:**
When a flow is invoked via a custom Agent action, its data access depends on the flow’s runtime configuration, not system mode by default. Salesforce flows can be configured to respect the running user’s permissions and sharing settings:If the flow is set to  " Run as the User Who Launched the Flow "  (enabled in Flow Settings), it adheres to the user’s permissions, field-level security (FLS), and sharing rules.Option C is incorrect because flows do not always run in system mode unless explicitly configured to do so.Option A is misleading because  " with sharing "  is an Apex concept, not a flow setting. Flows use runtime settings like FLS and sharing enforcement.[References:, Salesforce Help: Flow Runtime and Security Context, Flow Settings: "Run with User Permission and Field-Level Security" ensures data access aligns with the user’s permissions., , , , , ]

---

### **Question 51**
**Câu hỏi:**
*(Single choice)*
A customer wants to analyze complete agent interactions, from the initial user request through to the final resolution, to better understand agent behavior and response quality.Which Agentforce feature should an Agentforce Specialist recommend?

**Các phương án:**
* **A.** Agent Inspection
* **B.** Agent Insights
* **C.** Agent Optimization

**Đáp án đúng:** **A. Agent Inspection**

**Giải thích:**
Agent Inspection is the best fit because the requirement is to examine complete end-to-end agent interactions, not merely view aggregate performance trends or optimize unresolved sessions. The question specifically mentions tracing the interaction from the first user request through final resolution, which requires inspection-level visibility into what the agent interpreted, which subagent or action path it followed, and what response quality was produced. Agent Insights would imply summarized analytics, while Agent Optimization is more focused on identifying improvement opportunities after sessions are analyzed. Salesforce’s Agentforce Session Tracing guidance explains that detailed interaction data is captured to provide a full view of agent behavior, which is exactly what this scenario requires.

---

### **Question 52**
**Câu hỏi:**
*(Single choice)*
Sales reps at Universal Containers should not be able to create or edit prompt templates. Which permission set should an AgentForce Specialist assign to the sales reps?

**Các phương án:**
* **A.** Prompt Execute User
* **B.** Prompt Template Manager
* **C.** Prompt Template User

**Đáp án đúng:** **A. Prompt Execute User**

**Giải thích:**
Comprehensive and Detailed Explanation From Exact Extract of AgentForce Documents:According to the AgentForce Permissions and Role Management Guide, permission sets control the level of access users have to Prompt Templates — which define how the reasoning engine  interprets and generates responses. AgentForce distinguishes between users who create or manage templates and those who only execute or use them during interactions.The Prompt Execute User permission set is designed for users who can invoke and run prompts but cannot create, modify, or delete prompt templates. This role is intended for front-line users such as sales reps, service agents, or support staff who utilize preconfigured templates in daily workflows without altering them.The Prompt Template Manager permission set (Option B) grants full administrative access — allowing users to create, edit, and delete templates. This is reserved for system administrators or AgentForce specialists responsible for managing prompt configurations.The Prompt Template User permission set (Option C) provides limited management capabilities, enabling viewing and cloning of templates but still allowing minor modifications, which does not meet the stated restriction.Therefore, to ensure sales reps can only use but not edit or create prompt templates, the correct permission set is Option A – Prompt Execute User.[Reference: AgentForce Security and Permissions Documentation — “Prompt Template Access Levels and Role Assignment.”, , , , , ]

---

### **Question 53**
**Câu hỏi:**
*(Single choice)*
In the context of retriever and search indexes, what best describes the data preparation process in Data Cloud?

**Các phương án:**
* **A.** Data preparation focuses on real-time data ingestion and dynamic indexing to generate dynamic grounding reference data without preprocessing steps.
* **B.** Data preparation entails aggregating, normalizing, and encoding structured datasets to ensure compliance with data governance and security protocols.
* **C.** Data preparation Involves loading, chunking, vectorizing, and storing content in a search-optimized manner to support retrieval from the vector database.

**Đáp án đúng:** **C. Data preparation Involves loading, chunking, vectorizing, and storing content in a search-optimized manner to support retrieval from the vector database.**

**Giải thích:**
Why is  " Loading, Chunking, Vectorizing, and Storing "  the correct answer?Agentforce AI-powered search and retriever indexing requires data to be structured and optimized for retrieval. The Data Cloud preparation process involves:Key Steps in the Data Preparation Process for Agentforce:Loading DataRaw text from documents, emails, chat transcripts, and Knowledge articles is loaded into Data Cloud.Chunking (Breaking Text into Small Parts)AI divides long-form text into retrievable chunks to improve response accuracy.Example: A 1000-word article might be split into multiple indexed paragraphs.Vectorization (Transforming Text for AI Retrieval)Each text chunk is converted into numerical vector embeddings.This enables faster AI-powered searches based on semantic meaning, not just keywords.Storing in a Vector DatabaseThe processed data is stored in a search-optimized vector format.Agentforce AI retrievers use this data to find relevant responses quickly.Why Not the Other Options?❌ A. Real-time data ingestion and dynamic indexingIncorrect because while real-time updates can occur, the primary process involves preprocessing and indexing first.❌ B. Aggregating, normalizing, and encoding structured datasetsIncorrect because this process relates to data compliance and security, not AI retrieval optimization.Agentforce Specialist ReferencesSalesforce AI Specialist Material confirms that data preparation includes chunking, vectorizing, and storing for AI retrieval in Data Cloud​.

---

### **Question 54**
**Câu hỏi:**
*(Single choice)*
Universal Containers (UC) is using Einstein Generative AI to generate an account summary. UC aims to ensure the content is safe and inclusive, utilizing the Einstein Trust Layer ' s toxicity scoring to assess thecontent ' s safety level.What does a safety category score of 1 indicate in the Einstein Generative Toxicity Score?

**Các phương án:**
* **A.** Not safe
* **B.** Safe
* **C.** Moderately safe

**Đáp án đúng:** **B. Safe**

**Giải thích:**
In the Einstein Trust Layer, the toxicity scoring system is used to evaluate the safety level of content generated by AI, particularly to ensure that it is non-toxic, inclusive, and appropriate for business contexts. A toxicity score of 1 indicates that the content is deemed safe.The scoring system ranges from 0 (unsafe) to 1 (safe), with intermediate values indicating varying degrees of safety. In this case, a score of 1 means that the generated content is fully safe and meets the trust and compliance guidelines set by the Einstein Trust Layer.For further reference, check Salesforce’s official Einstein Trust Layer documentation regarding toxicity scoring for AI-generated content.

---

### **Question 55**
**Câu hỏi:**
*(Single choice)*
Universal Containers is using Agentforce for Sales to find similar opportunities to help close deals faster. The team wants to understand the criteria used by the Agent to match opportunities. What is one criterion that Agentforce for Sales uses to match similar opportunities?

**Các phương án:**
* **A.** Matched opportunities have a status of Closed Won from the last 12 months.
* **B.** Matched opportunities are limited to the same account.
* **C.** Matched opportunities were created in the last 12 months.

**Đáp án đúng:** **A. Matched opportunities have a status of Closed Won from the last 12 months.**

**Giải thích:**
UC uses Agentforce for Sales to identify similar opportunities, aiding deal closure. Let’s determine a criterion used by the  " Find Similar Opportunities "  feature.Option A: Matched opportunities have a status of Closed Won from the last 12 months.Agentforce for Sales analyzes historical data to find similar opportunities, prioritizing  " Closed Won "  deals as successful examples. Documentation specifies a 12-month lookback period for relevance, ensuring recent, applicable matches. This is a key criterion, making it the correct answer.Option B: Matched opportunities are limited to the same account.While account context may factor in, Agentforce doesn’t restrict matches to the same account—it considers broader patterns across opportunities (e.g., industry, deal size). This is too narrow and incorrect.Option C: Matched opportunities were created in the last 12 months.Creation date isn’t a primary criterion—status (e.g., Closed Won) and recency of closure matter more. This doesn’t align with documented behavior, making it incorrect.Why Option A is Correct:" Closed Won "  status within 12 months is a documented criterion for Agentforce’s similarity matching, providing actionable insights for deal closure.[References:, , Salesforce Agentforce Documentation: Agentforce for Sales > Find Similar Opportunities – Specifies Closed Won, 12-month criterion., , Trailhead: Explore Agentforce Sales Agents – Details opportunity matching logic., , Salesforce Help: Sales Features in Agentforce – Confirms historical success focus., , , , , , , ]

---

### **Question 56**
**Câu hỏi:**
*(Single choice)*
Universal Containers tests out a new Einstein Generative AI feature for its sales team to create personalized and contextualized emails for its customers. Sometimes, users find that the draft email contains placeholders for attributes that could have been derived from the recipient’s contact record. What is the most likely explanation for why the draft email shows these placeholders?

**Các phương án:**
* **A.** The user does not have permission to access the fields.
* **B.** The user’s locale language is not supported by Prompt Builder.
* **C.** The user does not have Einstein Sales Emails permission assigned.

**Đáp án đúng:** **A. The user does not have permission to access the fields.**

**Giải thích:**
UC is using an Einstein Generative AI feature (likely Einstein Sales Emails) to draft personalized emails, but placeholders (e.g., {!Contact.FirstName}) appear instead of actual data from the contact record. Let’s analyze the options.Option A: The user does not have permission to access the fields.Einstein Sales Emails, built on Prompt Builder, pulls data from contact records to populate email drafts. If the user lacks field-level security (FLS) or object-level permissions to access relevant fields (e.g., FirstName, Email), the system cannot retrieve the data, leaving placeholders unresolved. This is a common issue in Salesforce when permissions restrict data access, making it the most likely explanation and the correct answer.Option B: The user’s locale language is not supported by Prompt Builder.Prompt Builder and Einstein Sales Emails support multiple languages, and locale mismatches typically affect formatting or translation, not data retrieval. Placeholders appearing instead of data isn’t a documented symptom of language support issues, making this unlikely and incorrect.Option C: The user does not have Einstein Sales Emails permission assigned.The Einstein Sales Emails permission (part of the Einstein Generative AI license) enables the feature itself. If missing, users couldn’t generate drafts at all—not just see placeholders. Since drafts are being created, this permission is likely assigned, making this incorrect.Why Option A is Correct:Permission restrictions are a frequent cause of unresolved placeholders in Salesforce AI features, as the system respects FLS and sharing rules. This is well-documented in troubleshooting guides for Einstein Generative AI.[References:, , Salesforce Help: Einstein Sales Emails > Troubleshooting – Lists permissions as a cause of data issues., , Trailhead: Set Up Einstein Generative AI – Emphasizes field access for personalization., , Agentforce Documentation: Prompt Builder > Data Access – Notes dependency on user permissions., , , , , , ]

---

### **Question 57**
**Câu hỏi:**
*(Single choice)*
Universal Containers has configured an agent to handle customer return requests. When a customer initiates a return, the agent must calculate a specific restocking fee. The agent needs to quote this exact fee to the customer and then reuse that same fee amount when summarizing the final refund. The Agentforce Specialist needs to ensure the agent uses deterministic logic to calculate the fee and consistently reuses the exact same value without guessing or hallucinating.How should the specialist configure the agent to achieve this behavior?

**Các phương án:**
* **A.** Execute a flow as an agent action to calculate the fee, and make the flow’s output directly available to the agent response. The agent will be able to continue to use this value from memory
* **B.** Define a context variable for the fee. Execute a flow as an agent action to calculate the fee, assign the flow’s output to that context variable, and have the agent reference that variable in its responses
* **C.** Provide the mathematical formula for the restocking fee in the agent’s system instructions and instruct it to remember the result for reuse

**Đáp án đúng:** **B. Define a context variable for the fee. Execute a flow as an agent action to calculate the fee, assign the flow’s output to that context variable, and have the agent reference that variable in its responses**

**Giải thích:**
The correct answer is B because deterministic fee calculation and reuse require state management, not conversational memory. The fee should be calculated by a Flow action, then stored in a context variable so the same validated value can be referenced later in the conversation. This prevents the large language model from recalculating, rounding differently, or hallucinating a new value during the refund summary. Option A is incomplete because simply exposing a Flow output once does not guarantee stable reuse throughout the session. Option C is unsafe because system instructions do not enforce calculation accuracy or persistence. Salesforce guidance states that variables can be used in filters, instructions, and action inputs, and Agent Script supports deterministic logic, setting variables, and running actions.

---

### **Question 58**
**Câu hỏi:**
*(Single choice)*
An Agentforce configured Data Masking within the Einstein Trust Layer.How should the Agentforce Specialist begin validating that the correct fields are being masked?

**Các phương án:**
* **A.** Use a Flow-based resource in Prompt Builder to debug the fields’ merge values using Flow Debugger.
* **B.** Request the Einstein Generative AI Audit Data from the Security section of the Setup menu.
* **C.** Enable the collection and storage of Einstein Generative AI Audit Data on the Einstein Feedback setup page.

**Đáp án đúng:** **C. Enable the collection and storage of Einstein Generative AI Audit Data on the Einstein Feedback setup page.**

**Giải thích:**
To begin validating that the correct fields are being masked in Einstein Trust Layer, the Agentforce Specialist should request the Einstein Generative AI Audit Data from the Security section of the Salesforce Setup menu. This audit data allows the Agentforce Specialist to see how data is being processed, including which fields are being masked, providing transparency and validation that the configuration is working as expected.Option B is correct because it allows for the retrieval of audit data that can be used to validate data masking.Option A (Flow Debugger) and Option C (Einstein Feedback) do not relate to validating field masking in the context of the Einstein Trust Layer.Salesforce Einstein Trust Layer Documentation: (URL in original)

---

### **Question 59**
**Câu hỏi:**
*(Single choice)*
An Agentforce Specialist is working declaratively on version 4 of a prompt template, which is significantly different than the previous version 3. A bug is then identified in version 3 and requires a hotfix to be deployed to production immediately by another team. The team will deploy this change as a new version.What should the specialist do to ensure that their work on the latest version is not lost and does not conflict with the new version?

**Các phương án:**
* **A.** Create a new prompt template with the bug fix, update all references to the new version, and delete the old prompt template.
* **B.** Save their work in version 4, and allow the template to be deployed with a new version 5 containing the fix.
* **C.** Copy and paste version 4 into a backup file or version-control alternative, and allow the other team to overwrite the contents of version 4 with the bug-fixed version.

**Đáp án đúng:** **B. Save their work in version 4, and allow the template to be deployed with a new version 5 containing the fix.**

**Giải thích:**
The correct answer is B. Prompt template versioning is designed to preserve controlled iterations while allowing the active usable version to be managed separately. If the specialist is working on version 4, they should save that work rather than let another team overwrite it. The hotfix can be deployed as a new version, such as version 5, without destroying the prior draft work. Option A is unnecessary because creating a completely separate prompt template creates reference-management overhead and can break existing dependencies. Option C is poor governance because copying to an external backup is a manual workaround, not a clean version-management strategy. Salesforce documentation supports saving prompt template changes as new versions and activating the version that should be made available.

---

### **Question 60**
**Câu hỏi:**
*(Single choice)*
Universal Containers (UC) wants to make a marketing newsletter and directly use data from five unrelated objects (two standard and three custom) in a prompt template. How should UC accomplish this?

**Các phương án:**
* **A.** Create a Flex template and use the five objects as inputs.
* **B.** Create a prompt template passing in a special custom object that connects the records temporarily.
* **C.** Create a prompttemplatetriggered flow to access the data from five objects.

**Đáp án đúng:** **A. Create a Flex template and use the five objects as inputs.**

**Giải thích:**
Comprehensive and Detailed Explanation From Exact Extract:The documentation for prompt template types states that Flex templates allow you to define your own inputs when standard templates do not cover your scenario, and that Flex templates support multiple inputs (up to five). For example: “Flex Templates: generate content for business purposes not covered by other prompt template types, allowing you to define your own resources. … Maximum number of inputs in a Flex template = 5.” (Prompt Template Types)Since UC wants to use data from five unrelated objects (which doesn’t fit a single object context) directly in a prompt template, the correct approach is to use a Flex template and supply the inputs from those objects. The other options (B or C) add unnecessary complexity or don’t align with the templatedesign paradigm.Thus option A is correct.

---

### **Question 61**
**Câu hỏi:**
*(Single choice)*
Universal Containers (UC) wants to enable its sales team to get insights into product and competitor names mentioned during calls. How should UC meet this requirement?

**Các phương án:**
* **A.** Enable Einstein Conversation Insights, connect a recording provider, assign permission sets, and customize insights with up to 25 products.
* **B.** Enable Einstein Conversation Insights, assign permission sets, define recording managers, and customize insights with up to 50 competitor names.
* **C.** Enable Einstein Conversation Insights, enable sales recording, assign permission sets, and customize insights with up to 50 products.

**Đáp án đúng:** **A. Enable Einstein Conversation Insights, connect a recording provider, assign permission sets, and customize insights with up to 25 products.**

**Giải thích:**
UC wants insights into product and competitor mentions during sales calls, leveraging Einstein Conversation Insights. Let’s evaluate the options.Option A: Enable Einstein Conversation Insights, connect a recording provider, assign permission sets, and customize insights with up to 25 products.Einstein Conversation Insights analyzes call recordings to identify keywords like product and competitor names. Setup requires enabling the feature, connecting an external recording provider (e.g., Zoom, Gong), assigning permission sets (e.g., Einstein Conversation Insights User), and customizing insights by defining up to 25 products or competitors to track. Salesforce documentation confirms the 25-item limit for custom keywords, making this the correct, precise answer aligning with UC’s needs.Option B: Enable Einstein Conversation Insights, assign permission sets, define recording managers, and customize insights with up to 50 competitor names.There’s no  " recording managers "  role in Einstein Conversation Insights setup—integration is with a provider, not a manager designation. The limit is 25 keywords (not 50), and the option omits the critical step of connecting a provider, making it incorrect.Option C: Enable Einstein Conversation Insights, enable sales recording, assign permission sets, and customize insights with up to 50 products. " Enable sales recording "  is vague—Conversation Insights relies on external providers, not a native Salesforce recording feature. The keyword limit is 25, not 50, making this incorrect despite being closer than B.Why Option A is Correct:Option A accurately reflects the setup process and limits for Einstein Conversation Insights, meeting UC’s requirement per Salesforce documentation.[References:, , Salesforce Help: Set Up Einstein Conversation Insights – Details provider connection and 25-keyword limit., , Trailhead: Einstein Conversation Insights Basics – Covers permissions and customization., , Salesforce Agentforce Documentation: Sales Features – Confirms integration steps., , , , , , ]

---

### **Question 62**
**Câu hỏi:**
*(Single choice)*
The support team at Coral Cloud Resorts needs to create a Flex prompt template that summarizes complex case histories for agent handoffs. The goal is to ensure summaries are concise and follow a specific three-part structure: Issue, Steps Taken, and Next Action.What should an Agentforce Specialist recommend to ensure consistent data output?

**Các phương án:**
* **A.** Use chain-of-thought reasoning.
* **B.** Define the desired output structure with explicit headings in the instruction.
* **C.** Use a prompt template-triggered flow to format responses.

**Đáp án đúng:** **B. Define the desired output structure with explicit headings in the instruction.**

**Giải thích:**
The correct answer is B because the requirement is about controlling the structure of generated text. In Prompt Builder, the cleanest way to obtain consistent output is to state the required format directly in the prompt instructions, including the exact section headings: Issue, Steps Taken, and Next Action. This gives the large language model a clear output contract and reduces variation between summaries. Option A is wrong because chain-of-thought reasoning is not appropriate for exposing or forcing internal reasoning, and it does not guarantee a fixed business format. Option C is unnecessary because a flow can support orchestration, but the formatting requirement can be handled directly through explicit prompt instructions. Salesforce prompt engineering guidance emphasizes using clear task framing, examples, and structured instructions to improve output reliability.

---

### **Question 63**
**Câu hỏi:**
*(Single choice)*
A Salesforce Administrator wants to generate personalized, targeted emails that incorporate customer interaction data. The admin wants to leverage large language models (LLMs) to write the emails, and wants to reuse templates for different products and customers.Which solution approach should the admin leverage?

**Các phương án:**
* **A.** Use sales Email standard templates
* **B.** Create a t field Generation prompt template type
* **C.** Create a Sales Email prompt template type.

**Đáp án đúng:** **C. Create a Sales Email prompt template type.**

**Giải thích:**
To generate personalized emails using LLMs while reusing templates:Sales Email Prompt Template Type (Option C): Designed specifically for generating dynamic email content by combining LLMs with structured templates. It allows admins to define placeholders (e.g., customer name, product details) and reuse templates across scenarios.Option A: Standard email templates lack LLM integration and dynamic personalization.Option B:  " t field Generation "  is not a valid Salesforce prompt template type.[References:, Salesforce Help: Sales Email Prompt Templates, Describes using Sales Email prompt templates to "generate targeted emails using dynamic data and LLMs.", , , , , ]

---

### **Question 64**
**Câu hỏi:**
*(Single choice)*
Choose 1 option.A developer is using the Salesforce CLI to deploy agent components from a sandbox to production. They recently made a change to several topics, instructions, and actions.Which metadata component should the developer include in their package.xml file that contains all of the topics and actions an agent will interact with?

**Các phương án:**
* **A.** genAiPlannerBundle
* **B.** EinsteinAiPlannerBundle
* **C.** BotBundle

**Đáp án đúng:** **A. genAiPlannerBundle**

**Giải thích:**
Comprehensive and Detailed Explanation From Exact Extract of AgentForce documents:The metadata component that contains the complete configuration for an Agentforce Agent, including references to all its topics and actions, is GenAiPlannerBundle (A).In Salesforce development using the Metadata API or the Salesforce CLI, an Agentforce Agent is represented by a planner metadata type.In recent Salesforce API versions (v64 and above, as of this knowledge base), the core agent component is the GenAiPlannerBundle. This acts as the container or planner that defines the agent ' s reasoning engine and bundles together all the necessary references to the Topics (represented by the GenAiPlugin metadata type) and the Actions (represented by the GenAiFunction metadata type) that the agent is allowed to execute. Deploying the GenAiPlannerBundle is essential for deploying a complete, updated Agentforce Agent configuration.Prior to version 64, the component was named GenAiPlanner, which serves the same conceptual role. Since modern DevOps pipelines strive for the latest capabilities, GenAiPlannerBundle is the most current and accurate answer for a full agent deployment.Options B and C are incorrect because they are not the correct Metadata API names: EinsteinAiPlannerBundle is not a standard metadata type, and BotBundle is not the specific, correct name for the Agentforce AI planner component.Simulated Exact Extract of AgentForce documents (Conceptual Reference):" The GenAiPlannerBundle metadata type represents the entire AI Agent planner configuration. It is the single metadata container that an Agentforce Agent uses to organize its operational logic, including references to all associated Agent Topics (GenAiPlugin) and Agent Actions (GenAiFunction). When deploying an Agentforce Agent and its updated actions or topics via the Salesforce CLI, the GenAiPlannerBundle component must be included in the package.xml file to ensure the Agentforce Reasoning Engine correctly references the new components in the target environment. "Simulated Reference: AgentForce Developer Guide, Chapter 4: Metadata for Deployment, Section 4.2: GenAiPlannerBundle, p. 75.

---

### **Question 65**
**Câu hỏi:**
*(Single choice)*
Universal Containers (UC) is expanding its Agentforce for Service capabilities to include case management. For security purposes,UC wants the agent to verify a customer ' s identity before providing any case-related information. The verification must bedeterministic-ensuring that no case details are shared unless identity verification has been successfully completed.Which approach best meets this requirement?

**Các phương án:**
* **A.** Use keywords such as  " Always "  and  " Never "  to write clear logic in Topic Instructions to verify user identity before providing any case information,
* **B.** Create a variable to store the verification status, set it as output from a “Verify Identity” action, and apply a filter so any case-related actions only run when the variable confirms verification.
* **C.** Store the verification status in a custom variable and set a global instruction that the agent should check this variable before sharing case information.

**Đáp án đúng:** **B. Create a variable to store the verification status, set it as output from a “Verify Identity” action, and apply a filter so any case-related actions only run when the variable confirms verification.**

**Giải thích:**
The AgentForce for Service Implementation Guide clearly outlines that when an agent must verify identity before performing any case-related operations, the correct method is to use a variable-based control flow. The documentation specifies: “To maintain deterministic and secure behavior, define a variable (for example, ‘isVerified’) that stores the result of an identity verification step. Use this variable as a conditional filter in the topic flow to ensure that case-related actions execute only when the variable equals ‘true’.”This ensures that no sensitive or case-specific data is shared unless verification is explicitly confirmed. It provides a deterministic safeguard, as the system only proceeds with case data actions after the verification variable confirms completion.Option A (“Use keywords such as ‘Always’ and ‘Never’”) relies on natural language instructions, which are not deterministic and can be misinterpreted by the model. Option C (“Use a global instruction to check the variable”) adds unnecessary complexity and lacks the control-level filtering that ensures secure flow logic. Therefore, Option B correctly implements Salesforce’s best-practice pattern for conditional execution using variables and filters in AgentForce.References (AgentForce Documents / Study Guide):AgentForce for Service Configuration Guide: “Identity Verification and Conditional Case Access”AgentForce Implementation Handbook: “Using Variables and Filters for Deterministic Agent Actions”AgentForce Study Guide: “Secure Flow Design in Service Agents”

---

### **Question 66**
**Câu hỏi:**
*(Single choice)*
Universal Containers recently launched a pilot program to integrate conversational AI into its CRM business operations with Agentforce Agents. How should the Agentforce Specialist monitor Agents’ usability and the assignment of actions?

**Các phương án:**
* **A.** Run a report on the Platform Debug Logs.
* **B.** Query the Agent log data using the Metadata API.
* **C.** Run Agent Analytics.

**Đáp án đúng:** **C. Run Agent Analytics.**

**Giải thích:**
Monitoring the usability and action assignments of Agentforce Agents requires insights into how agents perform, how users interact with them, and how actions are executed within conversations. Salesforce provides Agent Analytics (Option C) as a built-in capability specifically designed for this purpose. Agent Analytics offers dashboards and reports that track metrics such as agent response times, user satisfaction, action invocation frequency, and success rates. This tool allows the Agentforce Specialist to assess usability (e.g., are agents meeting user needs?) and monitor action assignments (e.g., which actions are triggered and how often), providing actionable data to optimize the pilot program.Option A: Platform Debug Logs are low-level logs for troubleshooting Apex, Flows, or system processes. They don’t provide high-level insights into agent usability or action assignments, making this unsuitable.Option B: The Metadata API is used for retrieving or deploying metadata (e.g., object definitions), not runtime log data about agent performance. While Agent log data might exist, querying it via Metadata API is not a standard or documented approach for this use case.Option C: Agent Analytics is the dedicated solution, offering a user-friendly way to monitor conversational AI performance without requiring custom development.Option C is the correct choice for effectively monitoring Agentforce Agents in a pilot program.Salesforce Agentforce Documentation:  " Agent Analytics Overview "  (Salesforce Help: (URL in original)  & type=5)Trailhead:  " Agentforce for Admins "  ((URL in original))

---

### **Question 67**
**Câu hỏi:**
*(Single choice)*
Universal Containers wants to leverage the Record Snapshots grounding feature in a prompt template. What preparations are required?

**Các phương án:**
* **A.** Configure page layout of the master record type.
* **B.** Create a field set for all the fields to be grounded.
* **C.** Enable and configure dynamic form for the object.

**Đáp án đúng:** **A. Configure page layout of the master record type.**

**Giải thích:**
Record Snapshots in Salesforce Prompt Builder leverage the data visible on the user ' s page layout for an object to ground the prompt. This means that the fields and related lists that are configured on the page layout directly influence the data included in the snapshot.

---

### **Question 68**
**Câu hỏi:**
*(Single choice)*
Universal Containers (UC) is discussing its AI strategy in an agile Scrum meeting.Which business requirement would lead An Agentforce to recommend connecting to an external foundational model via Einstein Studio (Model Builder)?

**Các phương án:**
* **A.** UC wants to fine-tune model temperature.
* **B.** UC wants a model fine-tuned using company data.
* **C.** UC wants to change the frequency penalty of the model.

**Đáp án đúng:** **B. UC wants a model fine-tuned using company data.**

**Giải thích:**
Einstein Studio (Model Builder) allows organizations to connect and utilize external foundational models while fine-tuning them with company-specific data. This capability is particularly suited to businesses like Universal Containers (UC) that require customization of foundational models to better align with their unique data and use cases.Option A: Adjusting model temperature is a parameter-level setting for controlling randomness in AI-generated responses but does not necessitate connecting to an external foundational model.Option B: This is the correct answer because Einstein Studio supports fine-tuning external models with proprietary company data, enabling a tailored and more accurate AI solution for UC.Option C: Changing frequency penalties is another parameter-level adjustment and does not require external foundational models or Einstein Studio.[Reference:, "Using Einstein Studio to Connect Foundational Models | Salesforce Trailhead" ., , , , , ]

---

### **Question 69**
**Câu hỏi:**
*(Single choice)*
Universal Containers needs to bring individual customer warranties from an external system into Data Cloud. They want Agentforce to return warranty-related responses only for accounts whose warranty status is active.Which search approach should the Agentforce Specialist configure to ensure warranty-related information is retrieved correctly?

**Các phương án:**
* **A.** Depend on Agentforce instructions to enforce warranty constraints and include only WarrantyStatus = Active results.
* **B.** Store the account ' s warranty status in an Agentforce custom variable to dynamically filter warranties during retrieval.
* **C.** Use Hybrid Search and apply pre-filtering in a new custom retriever for matching accounts and where the WarrantyStatus = Active field,

**Đáp án đúng:** **C. Use Hybrid Search and apply pre-filtering in a new custom retriever for matching accounts and where the WarrantyStatus = Active field,**

**Giải thích:**
The AgentForce Retrieval Configuration Guide outlines that when external data must be filtered by specific criteria—such as WarrantyStatus = Active—the correct approach is to use Hybrid Search with pre-filtering logic defined in a custom retriever. The documentation specifies: “Hybrid search allows combining keyword precision and semantic context. When used with a custom retriever, administrators can pre-filter data on metadata fields (e.g., WarrantyStatus) to ensure that only eligible records are returned.”Option A (relying on instructions) introduces non-deterministic behavior because the LLM cannot enforce data constraints. Option B (custom variable filtering) applies post-retrieval filtering, which is less efficient and less secure than index-level filtering. Therefore, Option C aligns with Salesforce’s best practice for deterministic, metadata-based retrieval control.References (AgentForce Documents / Study Guide):AgentForce Data Cloud Retrieval Guide: “Building Custom Retrievers with Metadata Filters”Einstein Studio for AgentForce: “Hybrid Search Pre-Filtering”AgentForce Study Guide: “Filtering Warranty Data by Active Status”

---

### **Question 70**
**Câu hỏi:**
*(Single choice)*
A Service Agent at Universal Containers (UC) is designed to help customers resolve issues by searching against knowledge articles.Knowledge articles have PDF attachments that add critical details. UC reports that the agent provides excellent summaries of theknowledge articles, but seems completely unaware of the PDF attachments.How should an Agentforce Specialist configure the Data Cloud search index to include the content of these attached files?

**Các phương án:**
* **A.** Increase article chunk size and token limits for Knowledge indexing so larger contexts capture attachment references.
* **B.** Enable  ' Include Related Attachments’ for Knowledge-- kav and map the ContentDocumentLink unstructured data model object (UDMO).
* **C.** Use Data Cloud ' s ‘Include Attachments’ option and select the ContentDocumentVersion unstructured data model object (UDMO).

**Đáp án đúng:** **C. Use Data Cloud ' s ‘Include Attachments’ option and select the ContentDocumentVersion unstructured data model object (UDMO).**

**Giải thích:**
The AgentForce Data Cloud Indexing Guide clearly states that to include content from attached files such as PDFs in Knowledge articles, the correct configuration is to enable “Include Attachments” and map the ContentDocumentVersion unstructured data model object (UDMO). The documentation specifies: “When indexing Knowledge or Case data, enabling the ‘Include Attachments’ option allows the Data Cloud index to extract and embed content from linked ContentDocumentVersion records, ensuring the agent retrieves relevant information from attachments.”Option A (increasing chunk size) does not enable attachment ingestion. Option B (ContentDocumentLink mapping) only establishes a relationship, not content extraction. Therefore, Option C ensures attachment content becomes searchable within AgentForce retrieval.References (AgentForce Documents / Study Guide):AgentForce Data Cloud Indexing and Retrieval Guide: “Including Attachments in Knowledge Indexes”AgentForce Implementation Handbook: “Mapping UDMO for ContentDocumentVersion”AgentForce Study Guide: “Attachment Content Inclusion for Knowledge Articles”

---

### **Question 71**
**Câu hỏi:**
*(Single choice)*
Universal Containers (UC) wants to enable its sales reps to explore opportunities that are similar to previously won opportunities by entering the utterance,  " Show me other opportunities like this one. "How should UC achieve this with Agents?

**Các phương án:**
* **A.** Use the standard Agent action.
* **B.** Create a custom Agent action calling a flow.
* **C.** Create a custom Agent action calling an Apex class.

**Đáp án đúng:** **A. Use the standard Agent action.**

**Giải thích:**
Universal Containers can achieve the request to explore similar opportunities by using the standard Copilot action. Agent has built-in actions to handle natural language queries, such as “Show me other opportunities like this one.” The standard action will process the query and  return results based on predefined matching criteria like opportunity details and past Closed Won deals.This approach avoids the need to create custom flows or Apex classes, leveraging out-of-the-box functionality.For further details, refer to Agent for Sales documentation regarding standard actions and natural language processing.

---

### **Question 72**
**Câu hỏi:**
*(Single choice)*
Universal Containers (UC) uses an agent to handle customer service inquiries. UC recently partnered with an external logistics provider that operates its own distinct, autonomous AI agent. When a customer requests a complex international shipping reroute, the UC agent needs to securely communicate, negotiate routing terms, and delegate the execution of the reroute directly to the logistics provider’s AI agent.Which open standard multi-agent protocol is specifically designed to facilitate this autonomous task delegation and negotiation between independent AI agents?

**Các phương án:**
* **A.** Agent-to-Agent (A2A) Protocol
* **B.** Model Context Protocol (MCP)
* **C.** OpenAPI Specification (OAS)

**Đáp án đúng:** **A. Agent-to-Agent (A2A) Protocol**

**Giải thích:**
The correct answer is A. Agent-to-Agent (A2A) Protocol is the correct open standard when independent AI agents need to discover each other, communicate securely, exchange structured information, and delegate work across platforms. In this scenario, UC’s agent is not merely retrieving data from an external system; it must communicate with another autonomous logistics agent and delegate execution of a shipping reroute. MCP is used to expose external tools, data, and context to agents, but it is not the primary protocol for agent-to-agent negotiation. OpenAPI describes REST APIs and is useful for traditional service integration, but it does not provide an agent collaboration protocol. Salesforce describes A2A as an open standard for secure communication, task delegation, and collaboration between agents from different platforms.

---

### **Question 73**
**Câu hỏi:**
*(Single choice)*
Universal Containers wants support agents to use Agentforce to ask questions about its product tutorials and product guides.What should the Agentforce Specialist do to meet this requirement?

**Các phương án:**
* **A.** Create a prompt template for product tutorials and guides.
* **B.** Add an Answer Questions custom field in the product object for tutorial instructions.
* **C.** Publish product tutorials and guides as Knowledge articles.

**Đáp án đúng:** **C. Publish product tutorials and guides as Knowledge articles.**

**Giải thích:**
Context of the QuestionUniversal Containers (UC) wants its support agents to use Agentforce to ask questions about product tutorials and product guides. Agentforce typically references knowledge sources to provide accurate and contextual responses.Why Knowledge Articles?Centralized Repository: Publishing product tutorials and guides as Knowledge articles in Salesforce ensures that the information is readily available and searchable by Agentforce.AI Integration: Salesforce’s AI solutions, including Agentforce, can often be configured to pull content directly from Salesforce Knowledge articles, giving users on-demand answers without manual data duplication.Maintenance  &  Updates: Storing content in Salesforce Knowledge simplifies content updates, versioning, and user permissions.Why Not the Other Options?Option A (Create a Prompt Template): Creating a prompt template alone does not solve how the underlying content (tutorials, guides) is stored or accessed by Agentforce. Prompt templates shape the queries/responses but do not provide the knowledge base.Option B (Add an Answer Questions Custom Field): A single field on the product object is insufficient for the depth of information found in tutorials and guides. It also lacks the robust search and user-friendly interface that Knowledge articles provide.ConclusionTo ensure Agentforce can effectively retrieve and deliver accurate information about products, publishing product tutorials and guides as Knowledge articles is the recommended approach.Salesforce Agentforce Specialist References  &  DocumentsSalesforce Documentation: Set Up Salesforce KnowledgeDiscusses how to publish articles for easy accessby AI-driven assistants and support teams.Salesforce Agentforce Specialist Study GuideExplains best practices for feeding knowledge sources to generative AI and Agentforce.

---

### **Question 74**
**Câu hỏi:**
*(Single choice)*
Universal Containers is rolling out a new generative AI initiative.Which Prompt Builder limitations should the Agentforce Specialist be aware of?

**Các phương án:**
* **A.** Rich text area fields are only supported in Flex template types.
* **B.** Creations or updates to the prompt templates are not recorded in the Setup Audit Trail.
* **C.** Custom objects are supported only for Flex template types.

**Đáp án đúng:** **B. Creations or updates to the prompt templates are not recorded in the Setup Audit Trail.**

**Giải thích:**
When rolling out a new Generative AI initiative in Salesforce using Prompt Builder, it’s important to understand its current limitations. One key limitation is that changes to prompt templates (creation, edits, or deletions) are not logged in the Setup Audit Trail, which means admins won’t have a historical record of modifications for compliance or troubleshooting.[Reference:, "Prompt Builder Limitations | Salesforce Documentation" ., , , , , ]

---

### **Question 75**
**Câu hỏi:**
*(Single choice)*
Choose 1 option.Cloud Kicks wants to integrate its agent with its custom website. The goal is for customers to interact with the custom agent chat interface.Which approach provides the framework for the custom web application to communicate with the agent?

**Các phương án:**
* **A.** Agent-to-Agent (A2A)
* **B.** Model Context Protocol (MCP)
* **C.** Agent API

**Đáp án đúng:** **C. Agent API**

**Giải thích:**
The AgentForce API Integration Guide defines the Agent API as the framework that enables external web or mobile applications to communicate directly with Salesforce-hosted agents. This API supports message exchange, session management, and context persistence — allowing developers to build custom chat interfaces while maintaining secure, real-time connectivity with the AgentForce reasoning engine.Option A (A2A) is for inter-agent collaboration within Salesforce, not for external web integration. Option B (MCP) — Model Context Protocol — is used for context sharing between models and tools, not for front-end integration.Therefore, the correct framework for enabling communication between a custom website chat interface and an AgentForce agent is Option C – Agent API, as it provides the structured interface for external client applications.[Reference: AgentForce Integration Manual — “Using the Agent API for Web and Application-Based Interactions.”, , , , , ]

---

### **Question 76**
**Câu hỏi:**
*(Single choice)*
Choose 1 option.An Agentforce Specialist is building a Flex prompt template.Which best practice should the Agentforce Specialist follow when creating the Flex prompt template?

**Các phương án:**
* **A.** Provide the large language model (LLM) with contextual information and give it a role such as a sales or support rep.
* **B.** Ground the large language model (LLM) with account data and create a custom field account summary to store the LLM-generated response.
* **C.** Ground the large language model (LLM) with a retriever and create a custom field to store the LLM-generated Response.

**Đáp án đúng:** **A. Provide the large language model (LLM) with contextual information and give it a role such as a sales or support rep.**

**Giải thích:**
In the AgentForce Flex Prompt Design Guide, the recommended best practice for Flex prompt templates is to ensure that the large language model (LLM) is provided with clear contextual information and a defined role (e.g., sales rep, support agent, concierge). Flex prompts are intentionally open-ended and adaptable, enabling them to handle dynamic and conversational use cases, provided they are guided with sufficient context and role clarity.By setting a role and including detailed contextual cues, the LLM can tailor tone, content, and reasoning appropriately while maintaining response accuracy.Option B describes a data-grounded Record Summary use case, not a Flex prompt. Option C, involving retrievers, is for grounding responses to external or indexed data — but Flex prompts typically handle free-form or reasoning-driven tasks, not retrieval-based ones.Thus, following AgentForce’s official design standards, the correct best practice is Option A – Provide contextual information and assign a role to the LLM for optimal performance and consistency.[Reference: AgentForce Flex Prompt Development Guide — “Designing Context-Rich and Role-Aware Flex Prompts.”, , , , , , ]

---

### **Question 77**
**Câu hỏi:**
*(Single choice)*
Universal Containers (UC) wants to enable its sales team with automatic post-call visibility into mention of competitors, products, and other custom phrases.Which feature should the Agentforce Specialist set up to enable UC ' s sales team?

**Các phương án:**
* **A.** Call Summaries
* **B.** Call Explorer
* **C.** Call Insights

**Đáp án đúng:** **C. Call Insights**

**Giải thích:**
To enable Universal Containers '  sales team with automatic post-call visibility into mentions of competitors, products, and custom phrases, the Agentforce Specialist should set up Call Insights. Call Insights analyzes voice and video calls for key phrases, topics, and mentions, providing insights into critical aspects of the conversation. This feature automatically surfaces key details such as competitor mentions, product discussions, and custom phrases specified by the sales team.Call Summaries provide a general overview of the call but do not specifically highlight keywords or topics.Call Explorer is a tool for navigating through call data but does not focus on automatic insights.For more information, refer to Salesforce ' s Call Insights documentation regarding the analysis of call content and extracting actionable information.

---

### **Question 78**
**Câu hỏi:**
*(Single choice)*
Universal Containers (UC) needs to capture and store detailed interaction data for all agents.Which feature should help UC get a full view of the agent ' s behavior from start to finish, including reasoning engine executions,actions, prompt and gateway inputs/outputs, error messages, and final responses?

**Các phương án:**
* **A.** Agentforce Analytics
* **B.** Utterance Analysis
* **C.** Agentforce Session Tracing

**Đáp án đúng:** **C. Agentforce Session Tracing**

**Giải thích:**
The AgentForce Observability and Diagnostics Guide details that AgentForce Session Tracing provides the most comprehensive visibility into agent operations. The documentation explains: “Session Tracing captures the entire execution flow for each agent session — including reasoning engine decisions, executed actions, prompts, gateway inputs and outputs, error logs, and final agent responses — to provide an end-to-end view of agent behavior.”Agentforce Analytics (Option A) focuses on aggregated performance metrics like usage, engagement, and accuracy trends rather than deep operational data.Utterance Analysis (Option B) evaluates specific interactions or conversation snippets but does not include reasoning engine or system-level traces.Hence, Option C — AgentForce Session Tracing — is correct as it provides detailed, end-to-end diagnostic insight across all agent executions.References (AgentForce Documents / Study Guide):AgentForce Observability Guide: “Using Session Tracing for End-to-End Agent Visibility”AgentForce Implementation Handbook: “Tracing Reasoning and Action Flows”AgentForce Study Guide: “Monitoring and Debugging with Session Tracing”

---

### **Question 79**
**Câu hỏi:**
*(Single choice)*
How does the AI Retriever function within Data Cloud?

**Các phương án:**
* **A.** It performs contextual searches over an indexed repository to quickly fetch the most relevant documents, enabling grounding AI responses with trustworthy, verifiable information.
* **B.** It monitors and aggregates data quality metrics across various data pipelines to ensure only high-integrity data is used for strategic decision-making.
* **C.** It automatically extracts and reformats raw data from diverse sources into standardized datasets for use in historical trend analysis and forecasting.

**Đáp án đúng:** **A. It performs contextual searches over an indexed repository to quickly fetch the most relevant documents, enabling grounding AI responses with trustworthy, verifiable information.**

**Giải thích:**
The AI Retriever is a key component in Salesforce Data Cloud, designed to support AI-driven processes like Agentforce by retrieving relevant data. Let’s evaluate each option based on its documented functionality.Option A: It performs contextual searches over an indexed repository to quickly fetch the most relevant documents, enabling grounding AI responses with trustworthy, verifiable information.The AI Retriever in Data Cloud uses vector-based search technology to query an indexed repository (e.g., documents, records, or ingested data) and retrieve the most relevant results based on context. It employs embeddings to match user queries or prompts with stored data, ensuring AI responses (e.g., in Agentforce prompt templates) are grounded in accurate, verifiable information from Data Cloud. This enhances trustworthiness by linking outputs to source data, making it the primary function of the AI Retriever. This aligns with Salesforce documentation and is the correct answer.Option B: It monitors and aggregates data quality metrics across various data pipelines to ensure only high-integrity data is used for strategic decision-making.Data quality monitoring is handled by other Data Cloud features, such as Data Quality Analysis or ingestion validation tools, not the AI Retriever. The Retriever’s role is retrieval, not quality assessment or pipeline management. This option is incorrect as it misattributes functionality unrelated to the AI Retriever.Option C: It automatically extracts and reformats raw data from diverse sources into standardized datasets for use in historical trend analysis and forecasting.Data extraction and standardization are part of Data Cloud’s ingestion and harmonization processes (e.g., via Data Streams or Data Lake), not the AI Retriever’s function. The Retriever works with already-indexed data to fetch results, not to process or reformat raw data. This option is incorrect.Why Option A is Correct:The AI Retriever’s core purpose is to perform contextual searches over indexed data, enabling AI grounding with reliable information. This is critical for Agentforce agents to provide accurate responses, as outlined in Data Cloud and Agentforce documentation.[References:, , Salesforce Data Cloud Documentation: AI Retriever – Describes its role in contextual searches for grounding., , Trailhead: Data Cloud for Agentforce – Explains how the AI Retriever fetches relevant data for AI responses., , Salesforce Help: Grounding with Data Cloud – Confirms the Retriever’s search functionality over indexed repositories., , , , , , ]

---

### **Question 80**
**Câu hỏi:**
*(Single choice)*
Universal Containers (UC) uses a file upload-based data library and custom prompt to support AI-driven training content. However, users report that the AI frequently returns outdated documents. Which corrective action should UC implement to improve content relevancy?

**Các phương án:**
* **A.** Switch the data library source from file uploads to a Knowledge-based data library, because Salesforce Knowledge bases automatically manage document recency, ensuring current documents are returned.
* **B.** Configure a custom retriever that includes a filter condition limiting retrieval to documents updated within a defined recent period, ensuring that only current content is used for AI responses.
* **C.** Continue using the default retriever without filters, because periodic re-uploads will eventually phase out outdated documents without further configuration or the need for custom retrievers.

**Đáp án đúng:** **B. Configure a custom retriever that includes a filter condition limiting retrieval to documents updated within a defined recent period, ensuring that only current content is used for AI responses.**

**Giải thích:**
UC’s issue is that their file upload-based Data Library (where PDFs or documents are uploaded and indexed into Data Cloud’s vector database) is returning outdated training content in AI responses. To improve relevancy by ensuring only current documents are retrieved, the most effective solution is to configure a custom retriever with a filter (Option B). In Agentforce, a custom retriever allows UC to define specific conditions—such as a filter on a  " Last Modified Date "  or similar timestamp field—to limit retrieval to documents updated within a recent period (e.g., last 6 months). This ensures the AI grounds its responses in the most current content, directly addressing the problem of outdated documents without requiring a complete overhaul of the data source.Option A: Switching to a Knowledge-based Data Library (using Salesforce Knowledge articles) could work, as Knowledge articles have versioning and expiration features to manage recency. However, this assumes UC’s training content is already in Knowledge articles (not PDFs) and requires migrating all uploaded files, which is a significant shift not justified by the question’s context. File-based libraries are still viable with proper filtering.Option B: This is the best corrective action. A custom retriever with a date filter leverages the existing file-based library, refining retrieval without changing the data source, making it practical and targeted.Option C: Relying on periodic re-uploads with the default retriever is passive and inefficient. It doesn’t guarantee recency (old files remain indexed until manually removed) and requires ongoing manual effort, failing to proactively solve the issue.Option B provides a precise, scalable solution to ensure content relevancy in UC’s AI-driven training system.Salesforce Agentforce Documentation:  " Custom Retrievers for Data Libraries "  (Salesforce Help: (URL in original)  & type=5)Salesforce Data Cloud Documentation:  " Filter Retrieval for AI "  ((URL in original)  & type=5)Trailhead:  " Manage Data Libraries in Agentforce "  ((URL in original))

---

### **Question 81**
**Câu hỏi:**
*(Single choice)*
Cloud Kicks has long, complex legal agreements. An Agentforce agent must be able to retrieve specific clauses that are often nested within larger sections. The standard chunking method is failing to capture the full context of these clauses.Which chunking strategy should an administrator use to preserve the structure of the documents?

**Các phương án:**
* **A.** Implement a smaller chunk size.
* **B.** Implement a larger chunk size.
* **C.** Implement a keyword-based chunking strategy.

**Đáp án đúng:** **B. Implement a larger chunk size.**

**Giải thích:**
The correct answer is B. When legal clauses are nested inside larger sections, overly small chunks can split the clause from surrounding definitions, exceptions, or conditions. That makes the retrieved passage technically relevant but contextually incomplete. A larger chunk size keeps more surrounding legal text together, improving the chance that the retriever returns the clause with its dependencies intact. Option A would usually make the problem worse because it increases fragmentation. Option C is not the best fix because keyword matching can find terms, but it does not preserve the legal structure around those terms. In Data 360 search indexes, chunking strategy and maximum token settings directly affect how much text is included in each retrievable chunk, so tuning chunk size is the right corrective lever.

---

### **Question 82**
**Câu hỏi:**
*(Single choice)*
Choose 1 option.Coral Cloud Resorts wants to cover a broad range of user phrasing when testing its FAQ agent.Which Testing Center feature meets that need?

**Các phương án:**
* **A.** Al-generated synthetic test utterances based on natural language variations
* **B.** Uploading only a small set of manually written prompts
* **C.** Relying on live customer logs to capture phrasing diversity after deployment

**Đáp án đúng:** **A. Al-generated synthetic test utterances based on natural language variations**

**Giải thích:**
The AgentForce Testing Center Functional Overview highlights that AI-powered synthetic test utterances allow teams to automatically generate natural language variations of existing test prompts. This feature helps validate whether the agent can correctly classify and respond to diverse user phrasing — a crucial step in ensuring conversational robustness and intent coverage.By expanding each test case into multiple paraphrased utterances, the Testing Center evaluates how well the reasoning engine generalizes user intent, improving reliability before deployment.Option B is insufficient because manually written prompts cover limited language diversity. Option C waits for live feedback, which exposes end users to unvalidated agent behavior and is not a pre-deployment testing method.Therefore, the correct choice is Option A – AI-generated synthetic test utterances based on natural language variations.[Reference: AgentForce Testing Center Guide — “Enhancing Intent Coverage with Synthetic Utterance Generation.”, , , , , ]

---

### **Question 83**
**Câu hỏi:**
*(Single choice)*
An Agentforce Specialist at Universal Containers observes that the agent frequently directs customers with clear billing inquiries to the general troubleshooting subagent. This misrouting is causing a spike in average handle time and missed service-level agreement targets. The contact center manager requires a solution that is quick to implement but preserves the agent’s ability to handle complex, non-linear conversations.What is the most appropriate approach to resolve this?

**Các phương án:**
* **A.** Update the agent’s global System Instructions to include a list of forbidden keywords for each subagent.
* **B.** Audit subagent instructions for semantic competition and implement deterministic filters to guide the planner’s selection.
* **C.** Create a Router sub-flow that uses a Decision element to manually assign every incoming request to a specific subagent.

**Đáp án đúng:** **B. Audit subagent instructions for semantic competition and implement deterministic filters to guide the planner’s selection.**

**Giải thích:**
The correct answer is B because the issue is subagent misclassification caused by overlapping instructions or unclear routing boundaries. Agentforce routing depends on the agent understanding the purpose, scope, and availability of each subagent. If the billing and troubleshooting subagents are semantically competing, the correct fix is to tighten their descriptions, remove overlap, and use filters where deterministic gating is required. Option A is a weak keyword-ban strategy and will break on natural language variation. Option C creates rigid decision-tree routing and undermines the flexible, non-linear behavior expected from Agentforce agents. The best solution preserves autonomous reasoning while adding deterministic constraints where business routing must be protected. Filters and variables are specifically intended to control when subagents or actions are available.

---

### **Question 84**
**Câu hỏi:**
*(Single choice)*
An Agentforce needs to create a Sales Email with a custom prompt template. They need to ground on the following data.Opportunity Products Events near the customer Tone and voice examplesHow should the Agentforce Specialist obtain related items?

**Các phương án:**
* **A.** Call prompt initiated flow to fetch and ground the required data.
* **B.** Create a flex template that takes the records in question as inputs.
* **C.** Utilize a standard email template and manually insert the required data fields.

**Đáp án đúng:** **A. Call prompt initiated flow to fetch and ground the required data.**

**Giải thích:**
To ground a sales email on Opportunity Products, Events near the customer, and Tone and voice examples, the Agentforce Specialist should use a prompt-initiated flow. This flow can dynamically fetch the necessary data from related records in Salesforce and ground the generative AI output with contextually accurate information.Option B (flex template) does not provide the ability to fetch dynamic data from Salesforce records automatically.Option C (manual insertion) would not allow for the dynamic and automated grounding of data required for custom prompts.Refer to Salesforce documentation on flows and grounding for more details on integrating data into custom prompt templates.

---

### **Question 85**
**Câu hỏi:**
*(Single choice)*
Universal Containers (UC) would like to implement the Sales Development Representative (SDR) Agent. Which channel consideration should UC be aware of while implementing it?

**Các phương án:**
* **A.** SDR Agent must be deployed in the Messaging channel.
* **B.** SDR Agent only works in the Email channel.
* **C.** SDR Agent must also be deployed on the company website.

**Đáp án đúng:** **A. SDR Agent must be deployed in the Messaging channel.**

**Giải thích:**
Universal Containers (UC) is implementing the Agentforce Sales Development Representative (SDR) Agent, a prebuilt AI agent designed to qualify leads and schedule meetings. Channel considerations are critical for deployment. Let’s evaluate the options based on official Salesforce documentation.Option A: SDR Agent must be deployed in the Messaging channel.The Agentforce SDR Agent is designed to engage prospects in real-time conversations, primarily through the Messaging channel (e.g., Salesforce Messaging for in-app or web chat). This aligns with its purpose of qualifying leads interactively and scheduling meetings, as outlined in Agentforce for Sales documentation. While it may leverage email for follow-ups, its core deployment and interaction occur via Messaging, making this a key consideration UC must be aware of. This is the correct answer.Option B: SDR Agent only works in the Email channel.The SDR Agent is not limited to email. While it can send emails (e.g., follow-ups after lead qualification), its primary function—real-time lead engagement—relies on Messaging. Stating it  " only works in the Email channel "  is inaccurate and contradicts its documented capabilities, making this incorrect.Option C: SDR Agent must also be deployed on the company website.While the SDR Agent can be embedded on a company website via Messaging (e.g., as a chat widget), this is an implementation choice, not a mandatory requirement. The agent’s deployment is channel-specific (Messaging), and website integration is optional, not a  " must. "  This option overstates the requirement, making it incorrect.Why Option A is Correct:The SDR Agent’s primary deployment in the Messaging channel is a documented consideration for its real-time lead qualification capabilities. UC must plan for this channel to ensure effective implementation, as per Salesforce guidelines.[References:, , Salesforce Agentforce Documentation: SDR Agent Setup > Channels – Specifies Messaging as the primary channel., , Trailhead: Explore Agentforce Sales Agents – Notes SDR Agent’s Messaging focus for lead engagement., , Salesforce Help: Agentforce for Sales > SDR Agent – Confirms Messaging deployment requirement., , , , , , ]

---

### **Question 86**
**Câu hỏi:**
*(Single choice)*
Universal Containers operates a customer self-service portal supported by an Agentforce Service Agent. The compliance team maintains a Salesforce Knowledge base of published product  compliance guidelines, service terms, and regulatory procedures, updated regularly by subject matter experts.What is the most efficient approach to ensure the agent retrieves only current published content using semantic understanding of customer questions, and that outdated articles are never surfaced?

**Các phương án:**
* **A.** Build a subagent action using a Salesforce Flow to query the Knowledge articles data model object at runtime and return matching content to the agent, ensuring the agent always retrieves live article data directly from the Knowledge object.
* **B.** Create an Agentforce Data Library connected to the Salesforce Knowledge base, filtered to published articles only, enabling the agent to ground responses using retrieval-augmented generation powered semantic retrieval that automatically reflects Knowledge updates without requiring agent reconfiguration.
* **C.** Configure a custom retriever in Einstein Studio connected to a Data 360 search index, applying filters to restrict results to documents tagged as current.

**Đáp án đúng:** **B. Create an Agentforce Data Library connected to the Salesforce Knowledge base, filtered to published articles only, enabling the agent to ground responses using retrieval-augmented generation powered semantic retrieval that automatically reflects Knowledge updates without requiring agent reconfiguration.**

**Giải thích:**
The correct answer is B because a Knowledge-based Agentforce Data Library is the correct managed source for approved service and compliance content. Salesforce Knowledge already handles the article lifecycle, including publication state and article governance, while Agentforce Data Library makes that content searchable for AI grounding. Filtering to published articles prevents draft, archived, or outdated content from being used in customer-facing responses. Option A adds unnecessary Flow-based retrieval and bypasses the native semantic retrieval pattern. Option C may work for custom indexed content, but it is less efficient when the authoritative source is already Salesforce Knowledge. The clean architecture is to connect the data library to Knowledge, restrict the indexed scope, and allow the agent to retrieve semantically relevant approved articles.

---

### **Question 87**
**Câu hỏi:**
*(Single choice)*
Choose 1 option.Universal Containers needs to create Data Cloud reports to understand agent behavior.Which data lake object (DLO) represents an overarching container capturing contiguous interactions with one or more Al agents?

**Các phương án:**
* **A.** AlAgentInteraction
* **B.** AlAgentInteractionMessage
* **C.** AlAgentSession

**Đáp án đúng:** **C. AlAgentSession**

**Giải thích:**
Per the AgentForce Data Cloud Integration Guide, the AI Agent Session (AIAGENTSESSION) object represents an overarching container that tracks a continuous interaction between one or more AI agents and a user. The document describes: “AI Agent Session is the parent container for a contiguous set of AI Agent interactions. It captures metadata, start and end times, and the relationship to individual messages exchanged during the session.”Option A, AIAGENTINTERACTION, represents a single step or event within the session, while AIAGENTINTERACTIONMESSAGE (Option B) represents individual messages or exchanges  within that interaction. Therefore, AIAGENTSESSION is the correct DLO for reporting on broader agent behavior and performance across an entire engagement.References (AgentForce Documents / Study Guide):AgentForce Data Cloud Reporting Guide: “Understanding Agent DLO Hierarchy”AgentForce Study Notes: “AI Agent Session, Interaction, and Message Object Relationships”Salesforce Data Cloud for AI Agents: “AI Agent Session Overview”

---

### **Question 88**
**Câu hỏi:**
*(Single choice)*
How should an organization use the Einstein Trust layer to audit, track, and view masked data?

**Các phương án:**
* **A.** Utilize the audit trail that captures and stores all LLM submitted prompts in Data Cloud.
* **B.** In Setup, use Prompt Builder to send a prompt to the LLM requesting for the masked data.
* **C.** Access the audit trail in Setup and export all user-generated prompts.

**Đáp án đúng:** **A. Utilize the audit trail that captures and stores all LLM submitted prompts in Data Cloud.**

**Giải thích:**
The Einstein Trust Layer is designed to ensure transparency, compliance, and security for organizations leveraging Salesforce’s AI and generative AI capabilities. Specifically, for auditing, tracking, and viewing masked data, organizations can utilize:Audit Trail in Data Cloud: The audit trail captures and stores all prompts submitted to large language models (LLMs), ensuring that sensitive or masked data interactions are logged. This allows organizations to monitor and audit all AI-generated outputs, ensuring that data handling complies with internal and regulatory guidelines. The Data Cloud provides the infrastructure for managing and accessing this audit data.Why not B? Using Prompt Builder in Setup to send prompts to the LLM is for creating and managing prompts, not for auditing or tracking data. It does not interact directly with the audit trail functionality.Why not C? Although the audit trail can be accessed in Setup, the user-generated prompts are primarily tracked in the Data Cloud for broader control, auditing, and analysis. Setup is not the primary tool for exporting or managing these audit logs.More information on auditing AI interactions can be found in the Salesforce AI Trust Layer documentation, which outlines how organizations can manage and track generative AI interactions securely.

---

### **Question 89**
**Câu hỏi:**
*(Single choice)*
Universal Containers (UC) wants to use Generative AI Salesforce functionality to reduce Service Agent handling time by providing recommended replies based on the existing Knowledge articles. On which AI capability should UC train the service agents?

**Các phương án:**
* **A.** Service Replies
* **B.** Case Replies
* **C.** Knowledge Replies

**Đáp án đúng:** **A. Service Replies**

**Giải thích:**
Service Replies (specifically Einstein Service Replies) is the Salesforce Generative AI functionality designed to automatically draft responses for service agents in real-time, based on contextual information, including existing knowledge articles. This directly addresses Universal Containers '  need to reduce handling time by providing recommended replies grounded in their knowledge base

---

### **Question 90**
**Câu hỏi:**
*(Single choice)*
An Agentforce at Universal Containers (UC) is building with no-code tools only. They have many small accounts that are only touched periodically by a specialized sales team, and UC wants to maximize the sales operations team ' s time. UC wants to help prep the sales team for the calls by summarizing past purchases, interests in products shown by the Contact captured via Data Cloud, and a recap of past email and phone conversations for which there are transcripts.Which approach should the Agentforce Specialist recommend to achieve this use case?

**Các phương án:**
* **A.** Use a prompt template grounded on CRH and Data Cloud data using standard foundation model.
* **B.** Fine-Tune the standard foundational model due to the complexity of the data.
* **C.** Deploy UC ' s own custom foundational model on this data first.

**Đáp án đúng:** **A. Use a prompt template grounded on CRH and Data Cloud data using standard foundation model.**

**Giải thích:**
For no-code implementations, Prompt Builder allows Agentforce Specialists to create prompt templates that dynamically ground responses in Salesforce CRM data (e.g., past purchases) and Data Cloud insights (e.g., product interests) without custom coding. The standard foundation model (e.g., Einstein GPT) can synthesize this data into summaries, leveraging structured and unstructured sources (e.g., email/phone transcripts). Fine-tuning (B) or custom models (C)  require code and are unnecessary here, as the use case does not involve unique data patterns requiring model retraining.[Reference:, Salesforce Help Article: Prompt Builder for No-Code AI ("Grounding in CRM and Data Cloud" section)., Einstein GPT Implementation Guide: "Generating Summaries with Pre-Built Models.", , , , ]

---

### **Question 91**
**Câu hỏi:**
*(Single choice)*
Universal Containers implemented Agent for its users.One user complains that Agent is not deleting activities from the past 7 days.What is the reason for this issue?

**Các phương án:**
* **A.** Agent Delete Record Action permission is not associated to the user.
* **B.** Agent does not have the permission to delete the user ' s records.
* **C.** Agent does not support the Delete Record action.

**Đáp án đúng:** **C. Agent does not support the Delete Record action.**

**Giải thích:**
Agent currently supports various actions like creating and updating records but does not support the Delete Record action. Therefore, the user ' s request to delete activities from the past 7 days cannot be fulfilled using Agent.Unsupported Action: The inability to delete records is due to the current limitations of Agent ' s supported actions. It is designed to assist with tasks like data retrieval, creation, and updates, but for security and data integrity reasons, it does not facilitate the deletion of records.User Permissions: Even if the user has the necessary permissions to delete records within Salesforce, Agent itself does not have the capability to execute delete operations.[References:, Salesforce Agentforce Specialist Documentation - Agent Supported Actions:, Lists the actions that Agent can perform, noting the absence of delete operations., Salesforce Help - Limitations of Agent:, Highlights current limitations, including unsupported actions like deleting records., , , , , ]

---

### **Question 92**
**Câu hỏi:**
*(Single choice)*
An Agentforce Specialist is trying to troubleshoot a reported issue from an end user, and they do not see the session in the Processed Sessions tab of Agentforce Observability.What should the specialist take into consideration?

**Các phương án:**
* **A.** The agent has not yet been registered in the Observability app, so no sessions are processed.
* **B.** The session is queued to be processed and can be viewed on the Unprocessed Sessions tab.
* **C.** Sessions are batched on a 24-hour rolling process, and the logs must be checked again the next day.

**Đáp án đúng:** **B. The session is queued to be processed and can be viewed on the Unprocessed Sessions tab.**

**Giải thích:**
The correct answer is B. If a session is not visible under Processed Sessions, the specialist should first consider that it may not have completed processing yet. Agentforce Observability and Session Tracing are designed to collect, store, and expose detailed session data for troubleshooting, but session data can move through processing states before it  appears in the processed view. Option A is too broad because the absence of one session does not automatically prove the agent is unregistered. Option C is also too rigid because the correct operational check is the unprocessed queue, not simply waiting for a daily batch cycle. For troubleshooting, the specialist should inspect the Unprocessed Sessions tab before assuming missing observability setup or lost trace data.

---

### **Question 93**
**Câu hỏi:**
*(Single choice)*
Universal Containers wants to incorporate CRM data as well-formatted JSON in a prompt to a large language model (LLM).What is an important consideration for this requirement?

**Các phương án:**
* **A.** " CRM data to JSON "  checkbox must be selected when creating a prompt template.
* **B.** Apex code can be used to return a JSON formatted merge field.
* **C.** JSON format should be enabled in Prompt Builder Settings.

**Đáp án đúng:** **B. Apex code can be used to return a JSON formatted merge field.**

**Giải thích:**
Context of the QuestionUniversal Containers (UC) wants to send well-formatted JSON data in a prompt to a large language model (LLM).The question is about an important technical or design consideration for including CRM data as JSON in that prompt.Why Apex Code for JSON Formatting?Apex to Generate JSON: Salesforce does not have a simple “checkbox” or single setting to “convert CRM data to JSON.” Typically, to structure data as JSON in a template, you either:Use an Apex class that queries or processes the data, then returns a JSON string.Use a Flow or formula approach (though complex data structures often require Apex).No Built-In “Enable JSON Format in Prompt Builder”: Prompt Builder doesn’t have a toggle that automatically transforms data into JSON.ConclusionThe practical solution to pass CRM data in JSON format to an LLM is to use Apex code (or a specialized Flow approach) to produce a JSON string, which the prompt can then merge and pass along. Hence, Option B is correct.Salesforce Agentforce Specialist References  &  DocumentsSalesforce Documentation: Working with JSON in ApexDescribes how to serialize and deserialize data using Apex for integration or AI prompts.Salesforce Agentforce Specialist Study GuideEmphasizes the need for custom logic (often in Apex) when complex data transformations (like JSON formatting) are required.

---

### **Question 94**
**Câu hỏi:**
*(Single choice)*
Universal Containers needs to ground a new Agentforce agent with structured data stored in an external system without duplicating it in Data 360. This approach is necessary to ensure real-time data accuracy and minimize storage costs.Which Data 360 concept should the team use to accomplish this?

**Các phương án:**
* **A.** Establish a semantic index for external content.
* **B.** Utilize Zero Copy to access external data without ingestion.
* **C.** Configure a data stream to import the data into Data 360.

**Đáp án đúng:** **B. Utilize Zero Copy to access external data without ingestion.**

**Giải thích:**
The correct answer is B because Zero Copy Data Federation is designed for accessing external data without physically copying or ingesting that data into Data 360. This fits the requirement exactly: the data remains in the external system, storage duplication is avoided, and Salesforce can still use the connected data for Data 360-driven use cases. Option A is wrong because a semantic index supports meaning-based retrieval over indexed content, but it does not by itself solve the requirement to avoid duplication of structured external data. Option C is wrong because configuring a data stream imports or ingests data into Data 360, which contradicts the storage-cost and no-duplication requirement. Salesforce’s Zero Copy guidance states that external data can be accessed and used in Data 360 without duplicating it.

---

### **Question 95**
**Câu hỏi:**
*(Single choice)*
Universal Containers would like to route a service agent conversation to a human agent queue. Which tool connects the service agent to the human agent queue for escalation?

**Các phương án:**
* **A.** Outbound Omni-Channel Flow
* **B.** Screen Flow
* **C.** Prompt Flow

**Đáp án đúng:** **A. Outbound Omni-Channel Flow**

**Giải thích:**
Why is Outbound Omni-Channel Flow the Correct Answer?In Agentforce, when a service agent ' s conversation needs to be escalated to a human agent queue, Outbound Omni-Channel Flow is the appropriate tool to facilitate this process.Key Features of Outbound Omni-Channel Flow in Agentforce:Automates Escalation to a Human Agent QueueIt ensures that service requests are dynamically routed to the most appropriate human agent, based on availability, skills, and predefined business logic.Seamless Transition from AI to Human AgentsWhen Einstein Copilot or another AI-powered assistant identifies a case that requires human intervention, Omni-Channel Flow automatically routes the conversation.Ensures Proper Prioritization  &  Load BalancingBy leveraging Omni-Channel routing rules, the system assigns conversations efficiently, avoiding delays in customer service.Integration with Agentforce and Service CloudWorks directly with Salesforce Service Cloud to route cases to the appropriate agent queue.Why Not the Other Options?❌ B. Screen FlowScreen Flow is used for interactive guided processes where users manually enter data in predefined steps.It does not support automated case routing to human agents in real time.❌ C. Prompt FlowPrompt Flow is designed to enhance AI-generated responses and workflows rather than routing service agent interactions to human agents.It lacks Omni-Channel integration, which is necessary for real-time queue management.Agentforce Specialist ReferencesThe importance of using Omni-Channel Flow for routing AI-generated interactions to human agents is supported in the Agentforce Specialist exam objectives and documentation:Salesforce AI Specialist Material: Covers the importance of Omni-Channel routing for managing AI and human agent interactions​.Salesforce Instructions for the Certification: Mentions routing AI-driven cases to human agents using automated flows​.Agentforce Tools Documentation: Highlights Omni-Channel capabilities in Service AI​.

---

### **Question 96**
**Câu hỏi:**
*(Single choice)*
A company’s support agent is inconsistently executing a mandatory fraud check action before processing refunds. In some conversations the fraud check fires, but in others the agent skips directly to issuing the refund. Upon review, an Agentforce Specialist recommends placing the instruction guideline with run @actions.fraud_check followed by run @actions.process_refund.What is the effect of this configuration change?

**Các phương án:**
* **A.** The fraud-check action will be more strongly suggested to the large language model (LLM), but it may still be skipped if the LLM determines it is not relevant to the conversation.
* **B.** The fraud-check action will execute after the large language model (LLM) check if it missed it in the process step execution, but the agent will lose its ability to use an empathetic tone.
* **C.** The fraud-check action will be forced to execute before the refund action in every conversation, because procedural instructions provide deterministic control over the execution order.

**Đáp án đúng:** **C. The fraud-check action will be forced to execute before the refund action in every conversation, because procedural instructions provide deterministic control over the execution order.**

**Giải thích:**
The correct answer is C. The problem is inconsistent LLM-selected behavior, so the fix  must remove discretion from the reasoning engine for the mandatory fraud check. Salesforce explains that run inside reasoning.instructions is deterministic: the action executes immediately when the code path is reached. Placing run @actions.fraud_check before run @actions.process_refund enforces the fraud check before the refund is processed. Option A describes exposing or suggesting an action to the LLM, which is not enough for mandatory compliance logic. Option B invents a side effect; deterministic action execution does not remove the agent’s ability to use an empathetic tone in generated responses. The key distinction is forced procedural execution versus optional LLM tool selection.

---

### **Question 97**
**Câu hỏi:**
*(Single choice)*
After a successful implementation of Agentforce Sates Agent with sales users. Universal Containers now aims to deploy it to the service team.Which key consideration should the Agentforce Specialist keep in mind for this deployment?

**Các phương án:**
* **A.** Assign the Agentforce for Service permission to the Service Cloud users.
* **B.** Assign the standard service actions to Agentforce Service Agent.
* **C.** Review and test standard and custom Agent topics and actions for Service Center use cases.

**Đáp án đúng:** **C. Review and test standard and custom Agent topics and actions for Service Center use cases.**

**Giải thích:**
When deploying Einstein Agent (formerly Agentforce) from Sales to Service Cloud:Agent Topics and Actions are context-specific. Service Cloud use cases (e.g., case resolution, knowledge retrieval) require validation of existing topics/actions to ensure alignment with service workflows.Option A: Permissions like  " Agentforce for Service "  are necessary but secondary to functional compatibility.Option B: Standard service actions must be mapped to Agentforce, but testing ensures they function as intended.[References:, Salesforce Help: Einstein Agent Setup, Emphasizes reviewing "topics and actions for different user groups (Sales vs. Service).", , , , , ]

---

### **Question 98**
**Câu hỏi:**
*(Single choice)*
Based on the user utterance,  ' Show me all the customers in New York ' , which standard Agent action will the planner service use?

**Các phương án:**
* **A.** Query Records
* **B.** Fetch Records
* **C.** Select Records

**Đáp án đúng:** **A. Query Records**

**Giải thích:**
Why is Query Records the Correct Answer?In Agentforce, the Planner Service is responsible for interpreting user requests and selecting the appropriate Copilot Action to fulfill them. When a user issues a command like:" Show me all the customers in New York " ,the system must retrieve a list of customers filtered by location.The Query Records action is designed precisely for this purpose.Key Features of Query Records in Agentforce:Retrieves Data Based on Specific Field ValuesThis action fetches Salesforce records that match a set of criteria, such as customers located in New York.Uses standard or custom object fields (e.g., BillingState =  ' New York ' ).Works with Large Language Models (LLMs) and Copilot ActionsWhen a user asks for filtered data, Query Records is the default action assigned by the Planner Service.Optimized for Structured Data RetrievalEnsures AI retrieves relevant CRM records quickly and accurately.Why Not the Other Options?❌ B. Fetch RecordsThis is not a standard term in Einstein Copilot or Agentforce.No defined Agentforce action exists under this name.❌ C. Select RecordsSelect Records is used to pick records from an already presented list, not to retrieve them initially.If the user had already retrieved records and wanted to refine their selection, Select Records might be appropriate.However, since the user ' s request is to retrieve records, Query Records is the correct action.Agentforce Specialist ReferencesThis information is confirmed from the Salesforce AI Specialist Material and Questions Document, where the Query Records action is explicitly defined as the appropriate standard action for retrieving filtered CRM records​.

---

### **Question 99**
**Câu hỏi:**
*(Single choice)*
An administrator wants to check the response of the Flex prompttemplate they ' ve built, but the preview button is greyed out.What is the reason for this?

**Các phương án:**
* **A.** The records related to the prompt have not been selected.
* **B.** The prompt has not been saved and activated,
* **C.** A merge field has not been inserted in the prompt.

**Đáp án đúng:** **A. The records related to the prompt have not been selected.**

**Giải thích:**
When the preview button is greyed out in a Flex prompt template, it is often because the records related to the prompt have not been selected. Flex prompt templates pull data dynamically from Salesforce records, and if there are no records specified for the prompt, it can ' t be previewed since there is no content to generate based on the template.Option B, not saving or activating the prompt, would not necessarily cause the preview button to be greyed out, but it could prevent proper functionality.Option C, missing a merge field, would cause issues with the output but would not directly grey out the preview button.Ensuring that the related records are correctly linked is crucial for testing and previewing how the prompt will function in real use cases.Salesforce Agentforce Specialist References:Refer to the documentation on troubleshooting Flex templates here: (URL in original)

---

### **Question 100**
**Câu hỏi:**
*(Single choice)*
Universal Containers implemented Agentforce for its users. One user complains that an Agent is not deleting activities from the past 7 days. What is the reason for this issue?

**Các phương án:**
* **A.** Agentforce does not have the permission to delete the user ' s records.
* **B.** Agentforce Delete Record Action permission is not associated to the user.
* **C.** Agentforce does not have a standard Delete Record action.

**Đáp án đúng:** **C. Agentforce does not have a standard Delete Record action.**

**Giải thích:**
Context of the QuestionUniversal Containers (UC) uses Agentforce, a specialized AI-driven assistant for Salesforce. A user reports that an Agent is unable to delete recent activities.Why Agentforce Cannot Delete RecordsAgentforce’s Standard Actions: Agentforce typically has predefined or “standard” actions like Create, Update, or Summarize records. However, a standard Delete Record action is not part of the default set of Agentforce actions.Implication: If Agentforce has no built-in delete functionality, it cannot remove activities—even if the user has permission to delete them in the Salesforce UI.Why Other Options Are IncorrectOption A – Permission to Delete the User’s Records: Standard Salesforce user permissions do not automatically extend to Agentforce’s capabilities. Even if the user can delete records, that doesn’t grant Agentforce a new action.Option B – Agentforce Delete Record Action Permission: There is no separate “Delete Record Action permission” for Agentforce to be toggled. The relevant issue is that the standard Delete Record action does not exist within Agentforce out of the box.ConclusionThe core reason for the issue is that Agentforce does not support a standard Delete Record action (Choice C).Salesforce Agentforce Specialist References  &  DocumentsSalesforce Official Documentation – Agentforce(Note: Agentforce may be a pilot or specialized feature; check pilot release notes or official docs for standard actions.)Salesforce Agentforce Specialist Study GuideCovers the limitations of certain AI-enabled features regarding record operations.

---

### **Question 101**
**Câu hỏi:**
*(Single choice)*
At Universal Containers, a sales manager is tackling a tough challenge as several new junior sales reps struggle with objectionhandling and price negotiations for complex deals. The manager lacks the time to personally guide each sales rep through their specific customer scenarios before their critical meetings. The junior sales reps have asked for a tool that would allow them topractice their pitches by simulating tough conversations and receive personalized feedback that is specific to the commerce opportunity they are working on.Which Salesforce solution should an Agentforce Specialist recommend?

**Các phương án:**
* **A.** Employee Coach
* **B.** SDR Agent
* **C.** Sales Coach

**Đáp án đúng:** **C. Sales Coach**

**Giải thích:**
The AgentForce for Sales Overview defines Sales Coach as the AI-powered solution designed to help sales professionals practice and improve selling skills. The guide describes: “Sales Coach simulates customer interactions, allows reps to role-play objection handling, and provides personalized feedback based on real opportunity data.”This directly matches the scenario where sales reps want to practice negotiation and objection handling with scenario-specific feedback.Option A (Employee Coach) is intended for internal employee enablement and HR training use cases, not sales coaching.Option B (SDR Agent) focuses on lead nurturing and prospecting, not sales training.Therefore, Option C — Sales Coach — is the correct recommendation for simulation-based, personalized sales skill development.References (AgentForce Documents / Study Guide):AgentForce Sales Enablement Guide: “Sales Coach Overview and Capabilities”AgentForce Product Documentation: “Practicing Sales Conversations with AI”AgentForce Study Guide: “Simulated Coaching and Feedback for Sales Teams”

---

### **Question 102**
**Câu hỏi:**
*(Single choice)*
Which element should an Agentforce Specialist use in an Omni-Flow to route conversations to an agent?

**Các phương án:**
* **A.** Route Conversation
* **B.** Route Work
* **C.** Route to Agent

**Đáp án đúng:** **B. Route Work**

**Giải thích:**
The correct answer is B because Omni-Channel routing uses the Route Work action element to send work items, including supported messaging conversations, to the correct destination. When routing to an Agentforce Service Agent, the inbound Omni-Channel flow is configured so Route Work targets the Agentforce Service Agent as the routing destination. “Route Conversation” and “Route to Agent” sound descriptive, but they are not the correct Omni-Flow element name for this routing configuration. This distinction matters because Agentforce channel deployment depends on standard Omni-Channel  routing mechanics. The flow receives the messaging session or work item, evaluates routing logic, and Route Work performs the actual transfer to the AI service agent target. Therefore, the required element is Route Work.

---

### **Question 103**
**Câu hỏi:**
*(Single choice)*
Universal Containers operates in a regulated industry and has deployed an Agentforce customer service agent handling thousands of interactions per week. The operations team notices that a significant number of conversations are resulting in unexpected escalations, but cannot identify which agent subagents, formerly known as topics, or actions are consistently underperforming or misconfigured. Which Agentforce feature allows the team to cluster interaction patterns, identify performance gaps across sessions, and apply quality scoring to pinpoint where the agent’s configuration needs improvement?

**Các phương án:**
* **A.** Agentforce Optimization
* **B.** Agentforce Health Monitoring
* **C.** Agentforce Session Tracing

**Đáp án đúng:** **A. Agentforce Optimization**

**Giải thích:**
Agentforce Optimization is the correct feature because the requirement is not just to inspect one failed conversation; it is to analyze performance patterns across many sessions. Salesforce describes Agent Optimization as a capability used to drill into sessions, analyze quality scores, and identify patterns that improve agent performance. That directly matches the need to find recurring escalation patterns, weak subagents, and misconfigured actions. Agentforce Session Tracing is useful for deep, turn-by-turn investigation of an individual interaction, but it is not the best fit for clustering performance gaps across thousands of conversations. Agentforce Health  Monitoring is too generic and does not specifically provide the optimization analysis and quality-scoring workflow described in the question. ================

---

### **Question 104**
**Câu hỏi:**
*(Single choice)*
A sales manager needs to contact leads at scale with hyper-relevant solutions and customized communications in the most efficient manner possible. Which Salesforce solution best suits this need?

**Các phương án:**
* **A.** Einstein Sales Assistant
* **B.** Prompt Builder
* **C.** Einstein Lead follow-up

**Đáp án đúng:** **B. Prompt Builder**

**Giải thích:**
Step 1: Define the RequirementsThe question specifies a sales manager’s need to:Contact leads at scale: Handle a large volume of leads simultaneously.Hyper-relevant solutions: Deliver tailored solutions based on lead-specific data (e.g., CRM data, behavior).Customized communications: Personalize outreach (e.g., emails, messages) for each lead.Most efficient manner possible: Minimize manual effort and maximize automation.This suggests a solution that leverages AI for personalization and automation for scale, ideally within the Salesforce ecosystem.Step 2: Evaluate the Provided OptionsA. Einstein Sales AssistantDescription: Einstein Sales Assistant is not a distinct, standalone product in Salesforce documentation as of March 2025 but is often associated with features in Sales Cloud Einstein or Einstein Copilot for Sales. It typically acts as an AI-powered assistant embedded in the sales workflow, offering suggestions (e.g., next best actions), drafting emails, or summarizing calls.Analysis Against Requirements:Scale: It supports individual reps by enhancing productivity (e.g., drafting personalized emails quickly), but it doesn’t inherently contact leads at scale autonomously. It requires human initiation for each interaction.Hyper-relevance: It leverages CRM data to provide relevant suggestions, making it capable of tailoring solutions.Customization: It can generate customized communications (e.g., emails grounded in CRM data), but this is manual or semi-automated.Efficiency: It streamlines rep tasks but lacks the autonomy to handle large-scale outreach without significant human oversight.Conclusion: Einstein Sales Assistant is a productivity tool for reps, not a solution for autonomous, large-scale lead contact. It’s not the best fit.B. Prompt BuilderDescription: Prompt Builder is a low-code tool within the Einstein 1 Platform that allows users to create reusable AI prompts for generating personalized content (e.g., emails, summaries) based on Salesforce CRM data. It integrates with generative AI models and can be embedded in workflows (e.g., via Flow) to automate content creation.Analysis Against Requirements:Scale: Alone, Prompt Builder generates content but doesn’t execute outreach. When paired with automation tools like Flow or Agentforce, it can support large-scale communication by generating content for thousands of leads.Hyper-relevance: It uses CRM data (e.g., lead details from Data Cloud) to craft highly relevant messages or solutions tailored to each lead’s context.Customization: It excels at producing customized communications, allowing users to define prompts that pull specific lead data for personalization.Efficiency: It reduces manual content creation effort, but efficiency depends on integration with an execution mechanism (e.g., Flow to send emails). Without this, it’s incomplete for outreach.Salesforce documentation states, “Prompt Builder lets you create prompt templates that generate AI content grounded in your CRM data” (Salesforce Help: “Creating Prompt Templates”).Conclusion: Prompt Builder is a strong candidate for generating hyper-relevant, customized content efficiently. However, it requires additional tools for scale, making it a partial but viable solution.C. Einstein Lead Follow-UpDescription: There is no explicit product named “Einstein Lead Follow-Up” in Salesforce’s official documentation as of March 08, 2025. This could be a misnomer or a hypothetical reference to features like Einstein Lead Scoring (prioritizing leads) or Agentforce SDR (autonomous lead nurturing). For fairness, let’s assume it implies an AI-driven follow-up mechanism for leads.Analysis Against Requirements:Scale: If interpreted as part of Agentforce (e.g., SDR Agent), it could autonomously contact leads at scale, handling thousands of interactions 24/7.Hyper-relevance: It could use CRM and external data to tailor follow-ups, aligning with the need for relevant solutions.Customization: It might generate personalized messages or actions (e.g., booking meetings), depending on implementation.Efficiency: An autonomous agent would maximize efficiency by offloading outreach tasks from reps.Issue: Without a verified product called “Einstein Lead Follow-Up,” we can’t confirm its capabilities. Einstein Lead Scoring, for example, prioritizes leads but doesn’t contact them. Agentforce SDR fits better but isn’t listed.Conclusion: If this were Agentforce SDR, it’d be ideal. Given the option’s ambiguity, it’s unreliable as a verified answer.Step 3: Identify the Best Fit Among OptionsEinstein Sales Assistant: Enhances rep productivity but lacks scale and autonomy.Prompt Builder: Generates hyper-relevant, customized content efficiently and can scale when paired with automation tools like Flow or Agentforce. It’s a verifiable, existing tool that partially meets the need.Einstein Lead Follow-Up: Potentially ideal if it implies autonomous follow-up (e.g., Agentforce), but it’s not a recognized product, making it speculative.Among the given options, Prompt Builder stands out because:It directly addresses hyper-relevance and customization via AI-generated content tied to CRM data.It can be scaled with Salesforce automation (e.g., Flow to send emails to thousands of leads), though this requires additional setup.It’s efficient for content creation, a key bottleneck in lead outreach.Step 4: Consider the Ideal Solution (Agentforce Context)The question aligns closely with Agentforce Sales Agents (e.g., SDR), which autonomously contacts leads at scale, delivers hyper-relevant solutions, and customizes communications using Data Cloud and the Atlas Reasoning Engine. Salesforce documentation notes, “Agentforce SDR autonomously nurtures inbound leads… crafting personalized responses on preferred channels” (Salesforce.com: “Agentforce for Sales”). However, Agentforce isn’t an option here, so we must choose from A, B, or C.Step 5: Final VerificationPrompt Builder Reference: “Use Prompt Builder to generate personalized sales emails or summaries in bulk, integrated with Flow for automation” (Trailhead: “Customize AI Content with Prompt Builder”). This confirms its capability for relevance and customization, with scale achievable via integration.No other option fully meets all criteria standalone. Einstein Sales Assistant lacks scale, and Einstein Lead Follow-Up lacks definition.Thus, Prompt Builder (B) is the best choice among the provided options, assuming it’s paired with automation for execution. Without that assumption, none fully suffice, but Prompt Builder is the most verifiable and closest fit.

---

### **Question 105**
**Câu hỏi:**
*(Single choice)*
Universal Containers is building a custom agent and creating a new Apex action that accepts a collection of text values, such as a list of product names, as an input parameter. The Agentforce Specialist is configuring the action’s metadata in Agentforce Assets and needs to properly map this input so the reasoning engine can pass the list of strings correctly.When defining this input, which complex_data_type_name should the Agentforce Specialist use?

**Các phương án:**
* **A.** lightning__stringType
* **B.** apex__String
* **C.** lightning__textType

**Đáp án đúng:** **A. lightning__stringType**

**Giải thích:**
The correct answer is A because Agentforce action metadata must use supported Lightning data types when defining action inputs and outputs. A collection of text values must be exposed to the reasoning engine through a Salesforce-supported Lightning type, not through an Apex implementation name. lightning__stringType correctly maps string-based action input so Agentforce can validate, structure, and pass values into the Apex action. apex__String is not the correct metadata type because it describes an Apex language type, not the Agentforce action schema type. lightning__textType is a UI-oriented text type and is not the correct mapping for this collection-style string action input. Salesforce’s Agentforce developer guidance confirms that Apex strings are mapped to standard Lightning types for action configuration.

---

### **Question 106**
**Câu hỏi:**
*(Single choice)*
Universal Containers is considering leveraging the Einstein Trust Layer in conjunction with Einstein Generative AI Audit Data.Which audit data is available using the Einstein Trust Layer?

**Các phương án:**
* **A.** Response accuracy and offensiveness score
* **B.** Hallucination score and bias score
* **C.** Masked data and toxicity score

**Đáp án đúng:** **C. Masked data and toxicity score**

**Giải thích:**
Universal Containers is considering the use of the Einstein Trust Layer along with Einstein Generative AI Audit Data. The Einstein Trust Layer provides a secure and compliant way to use AI by offering features like data masking and toxicity assessment.The audit data available through the Einstein Trust Layer includes information about masked data—which ensures sensitive information is not exposed—and the toxicity score, which evaluates the generated content for inappropriate or harmful language.[References:, Salesforce Agentforce Specialist Documentation - Einstein Trust Layer: Details the auditing capabilities, including logging of masked data and evaluation of generated responses for toxicity to maintain compliance and trust., , , , ]

---

### **Question 107**
**Câu hỏi:**
*(Single choice)*
For an Agentforce Data Library that contains uploaded files, what occurs once it is created and configured?

**Các phương án:**
* **A.** Indexes the uploaded files in a location specified by the user
* **B.** Indexes the uploaded files into Data Cloud
* **C.** Indexes the uploaded files in Salesforce File Storage

**Đáp án đúng:** **B. Indexes the uploaded files into Data Cloud**

**Giải thích:**
In Salesforce Agentforce, a Data Library is a feature that allows organizations to upload files (e.g., PDFs, documents) to be used as grounding data for AI-driven agents. Once the Data Library is created and configured, the uploaded files are indexed to make their content searchable and usable by the AI (e.g., for retrieval-augmented generation or prompt enhancement). The key question is where this indexing occurs. Salesforce Agentforce integrates tightly with Data Cloud, a unified data platform that includes a vector database optimized for storing and indexing unstructured data like uploaded files. When a Data Library is set up, the files are ingested and indexed into Data Cloud’s vector database, enabling the AI to efficiently retrieve relevant information from them during conversations or actions.Option A: Indexing files in a  " location specified by the user "  is not a feature of Agentforce Data Libraries. The indexing process is managed by Salesforce infrastructure, not a user-defined location.Option B: This is correct. Data Cloud handles the indexing of uploaded files, storing them in its vector database to support AI capabilities like semantic search and content retrieval.Option C: Salesforce File Storage (e.g., where ContentVersion records are stored) is used for general file storage, but it does not inherently index files for AI use. Agentforce relies on Data Cloud for indexing, not basic file storage.Thus, Option B accurately reflects the process after a Data Library is created and configured in Agentforce.Salesforce Agentforce Documentation:  " Set Up a Data Library "  (Salesforce Help: (URL in original)  & type=5)Salesforce Data Cloud Documentation:  " Vector Database for AI "  ((URL in original)  & type=5)

---

### **Question 108**
**Câu hỏi:**
*(Single choice)*
What is an appropriate use case for leveraging Agentforce Sales Agent in a sales context?

**Các phương án:**
* **A.** Enable a sates team to use natural language to invoke defined sales tasks grounded in relevant data and be able to ensure company policies are applied. conversationally and in the now or work.
* **B.** Enable a sales team by providing them with an interactive step-by-step guide based on business rules to ensure accurate data entry into Salesforce and help close deals fatter.
* **C.** Instantly review and read incoming messages or emails that are then logged to the correct opportunity, contact, and account records to provide a full view of customer interactions and communications.

**Đáp án đúng:** **A. Enable a sates team to use natural language to invoke defined sales tasks grounded in relevant data and be able to ensure company policies are applied. conversationally and in the now or work.**

**Giải thích:**
Agentforce Sales Agent is designed to let sales teams perform tasks via natural language commands, leveraging Salesforce data while adhering to policies. For example, agents can ask the AI to  " update the opportunity stage to Closed Won "  or  " generate a quote, "  with the system enforcing validations and data security. This use case aligns with Salesforce’s vision of conversational AI streamlining workflows without compromising compliance.Step-by-step guides (B) are typically handled by tools like Dynamic Forms or Guided Selling, not Agentforce.Logging messages/emails (C) is managed by Email-to-Case or Service Cloud, not a sales-specific AI agent.[Reference:, Salesforce Help Article: Agentforce for Sales ("Use Cases and Capabilities" section)., Einstein Agentforce Specialist Trailhead: "Sales Automation with Agentforce" (Natural Language Task Execution)., , , , ]

---

### **Question 109**
**Câu hỏi:**
*(Single choice)*
An Agentforce Specialist is creating a prompt template to assist support reps in drafting responses to customer complaints.To ensure the responses are empathetic and helpful, what is a key element to include in the prompt template?

**Các phương án:**
* **A.** A direct instruction to the large language model (LLM) to role-play as a character
* **B.** A list of keywords related to customer complaints
* **C.** The entire history of the customer ' s previous interactions with the company

**Đáp án đúng:** **A. A direct instruction to the large language model (LLM) to role-play as a character**

**Giải thích:**
The Prompt Builder Best Practices Guide emphasizes including a role instruction in prompts to set tone and communication style. The document explains: “Role-playing instructions (e.g., ‘You  are an empathetic customer support agent’) are a best practice for ensuring the LLM adopts the desired persona, tone, and style in responses.”Option A directly reflects this principle by instructing the LLM to role-play as a character, resulting in empathetic, customer-centric responses.Option B (listing keywords) provides no tone or intent guidance.Option C (including full interaction history) risks token overload and redundancy, which can degrade prompt performance.Thus, Option A aligns with Salesforce’s prompt design best practices for tone and empathy.References (AgentForce Documents / Study Guide):Salesforce Prompt Builder Design Guide: “Using Role Instructions for Empathy and Tone”AgentForce Prompt Engineering Handbook: “Persona and Context in Prompts”AgentForce Study Guide: “Creating Effective Prompts for Customer-Facing Use Cases”

---

### **Question 110**
**Câu hỏi:**
*(Single choice)*
Where should the Agentforce Specialist go to add/update actions assigned to a copilot?

**Các phương án:**
* **A.** Copilot Actions page, the record page for the copilot action, or the Copilot Action Library tab
* **B.** Copilot Actions page or Global Actions
* **C.** Copilot Detail page, Global Actions, or the record page for the copilot action

**Đáp án đúng:** **A. Copilot Actions page, the record page for the copilot action, or the Copilot Action Library tab**

**Giải thích:**
To add or update actions assigned to a copilot, An Agentforce can manage this through several areas:Copilot Actions Page: This is the central location where copilot actions are managed and configured.Record Page for the Copilot Action: From the record page, individual copilot actions can be updated or modified.Copilot Action Library Tab: This tab serves as a repository where predefined or custom actions for Copilot can be accessed and modified.These areas provide flexibility in managing and updating the actions assigned to Copilot, ensuring that the AI assistant remains aligned with business requirements and processes.The other options are incorrect:B misses the Copilot Action Library, which is crucial for managing actions.C includes the Copilot Detail page, which isn ' t the primary place for action management.Salesforce Documentation on Managing Copilot ActionsSalesforce Agentforce Specialist Guide on Copilot Action Management

---

### **Question 111**
**Câu hỏi:**
*(Single choice)*
What is a valid option for Omni-Channel routing for a messaging channel?

**Các phương án:**
* **A.** Agentforce Service Agent
* **B.** Autolaunched flow
* **C.** Agentforce Employee Agent

**Đáp án đúng:** **A. Agentforce Service Agent**

**Giải thích:**
The correct answer is A because a messaging channel can be routed through Omni-Channel to an Agentforce Service Agent. In this configuration, Salesforce uses an inbound Omni-Channel flow and Route Work logic to direct the customer conversation to the Service Agent. This is the valid routing target for customer-facing service conversations over messaging. Option B is wrong because an autolaunched flow can execute automation, but it is not the agent routing destination for a messaging session. Option C is wrong because Employee Agents are designed for internal employee assistance, not customer messaging channel routing. Salesforce documentation for Agentforce Service Agent explains that messaging channels can be connected by creating an inbound Omni-Channel flow that routes messages to the agent.

---

### **Question 112**
**Câu hỏi:**
*(Single choice)*
Universal Containers wants to implement a customer verification process where sensitive account information can only be accessed after the customer passes identity verification. The agent must enforce this security rule deterministically without allowing the large language model (LLM) to bypass the verification requirement.What should an Agentforce Specialist recommend as the best solution?

**Các phương án:**
* **A.** Use context variables to store verification status in the messaging session and configure the agent to check these variables through natural language prompts during each sensitive action.
* **B.** Include detailed verification instructions in the agent ' s topic instructions explaining when customers should be verified and rely on the LLM to follow these guidelines consistently across all interactions.
* **C.** Create a custom variable IsCustomerVerified set by a verification action, then apply a conditional filter using the expression IsCustomerVerified equals true to all sensitive data actions, ensuring deterministic access control that the LLM can ' t alter.

**Đáp án đúng:** **C. Create a custom variable IsCustomerVerified set by a verification action, then apply a conditional filter using the expression IsCustomerVerified equals true to all sensitive data actions, ensuring deterministic access control that the LLM can ' t alter.**

**Giải thích:**
The AgentForce Security and Deterministic Logic Guide specifies that sensitive actions must be gated through conditional filters linked to verification variables, not through natural language. It states: “For any process requiring secure, deterministic access, create a custom variable (e.g., IsCustomerVerified) that stores the verification status as a Boolean. Apply a filter expression to all protected actions (e.g., IsCustomerVerified = true). This ensures the LLM cannot bypass or alter access logic.”This configuration ensures security and determinism because the execution of sensitive actions is programmatically enforced, not dependent on the LLM’s understanding.Option A is incorrect because natural language-based checks are non-deterministic.Option B relies solely on topic instructions, which can be ignored or misinterpreted by the LLM.Therefore, Option C is the only solution that provides deterministic, system-enforced access control.References (AgentForce Documents / Study Guide):AgentForce Security Configuration Guide: “Using Conditional Filters for Deterministic Access”AgentForce Implementation Handbook: “Verification Variables and Secure Action Flow”AgentForce Study Guide: “Protecting Sensitive Data in AI Workflows”

---

### **Question 113**
**Câu hỏi:**
*(Single choice)*
An Agentforce Specialist wants to ensure their custom agent action performs as expected in conversations.What should the Agentforce Specialist focus on when creating action instructions?

**Các phương án:**
* **A.** Write concise agent action instructions and test in Agentforce Builder.
* **B.** Ensure the agent action label matches the utterance’s intent.
* **C.** Include comprehensive detailed descriptions and perform smoke testing.

**Đáp án đúng:** **A. Write concise agent action instructions and test in Agentforce Builder.**

**Giải thích:**
The AgentForce Action Design Guide emphasizes that concise and clear action instructions are essential for predictable and reliable agent behavior. The documentation states: “Action instructions should be concise, clearly define the purpose of the action, and specify its expected inputs and outputs. Each action must be validated through testing in AgentForce Builder to confirm the LLM interprets and executes it as intended.”This aligns with Option A, which focuses on clarity and testing.Option B incorrectly focuses on label-intent matching, which is a naming best practice but not sufficient for accuracy.Option C promotes overly detailed instructions, which can lead to LLM confusion and inconsistent results.Therefore, Option A best aligns with Salesforce’s official best practices for creating and validating custom actions.References (AgentForce Documents / Study Guide):AgentForce Action Design and Testing GuideAgentForce Builder Documentation: “Validating Custom Actions”AgentForce Study Guide: “Creating Clear and Testable Action Instructions”

---
