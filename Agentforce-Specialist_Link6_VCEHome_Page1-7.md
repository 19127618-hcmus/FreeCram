# Salesforce Certified Agentforce Specialist (AI-201) — VCEHome (Page 1 & Page 7)

**Nguồn:** VCEHome (`https://www.vcehome.com/exam/agentforce-specialist.html`)
**Số lượng câu hỏi:** 20 câu (Q1–Q10 từ Page 1; Q61–Q70 từ Page 7; tổng bộ 417 câu, 42 trang).
**Lưu ý truy cập:** Page 6 trở đi yêu cầu xác minh; Page 8 trở đi là paywall.

---

### **Question 1**
**Câu hỏi:**
*(Single choice)*
Universal Containers (UC) wants to make a marketing newsletter and directly use data from five unrelated objects (two standard and three custom) in a prompt template.
How should UC accomplish this?

**Các phương án:**
* **A.** Create a Flex template and use the five objects as inputs.
* **B.** Create a prompt template passing in a special custom object that connects the records temporarily.
* **C.** Create a prompt#template#triggered flow to access the data from five objects.

**Đáp án đúng:** **A. Create a Flex template and use the five objects as inputs.**

**Giải thích:**
The newsletter needs data from five unrelated objects as inputs to one prompt. A Flex template is suited to a prompt assembled from multiple supplied inputs, including the two standard and three custom objects here. This lets the marketing content use each object's data without requiring a temporary linking object.

---

### **Question 2**
**Câu hỏi:**
*(Single choice)*
Universal Containers (UC) has a Flex prompt template that has been used for the last three months to answer questions based on user input. Now, UC wants to give a PDF as a second input.
What is the best approach for the Agentforce Specialist to meet this requirement?

**Các phương án:**
* **A.** Reindex in order to add a new resource to an existing template.
* **B.** Add a resource anytime by navigating to the Resources section and configuring inputs.
* **C.** Discard the current Flex template and create a new one with a resource.

**Đáp án đúng:** **C. Discard the current Flex template and create a new one with a resource.**

**Giải thích:**
The existing Flex template was built around its original user input, while the new requirement adds a PDF as a second resource input. Create a new Flex template with that resource configured as part of its inputs. Reindexing concerns indexed content, not the template's input definition, and does not add the new resource to the existing template.

---

### **Question 3**
**Câu hỏi:**
*(Single choice)*
How does Secure Data Retrieval ensure that only authorized users can access necessary Salesforce data for dynamic grounding?

**Các phương án:**
* **A.** Retrieves Salesforce data based on the 'Run As" users permissions.
* **B.** Retrieves Salesforce data based on the user's permissions executing the prompt.
* **C.** Retrieves Salesforces data based on the Prompt template's object permissions.

**Đáp án đúng:** **B. Retrieves Salesforce data based on the user's permissions executing the prompt.**

**Giải thích:**
Secure Data Retrieval uses the permissions of the user executing the prompt to determine which Salesforce data can be retrieved for grounding. That ties the prompt's available data to the person making the request. A template's object settings or a separate Run As user's permissions do not define the access boundary described here.

---

### **Question 4**
**Câu hỏi:**
*(Single choice)*
An Agentforce Specialist is trying to troubleshoot a reported issue from an end user, and they do not see the session in the Processed Sessions tab of Agentforce Observability.
What should the specialist take into consideration?

**Các phương án:**
* **A.** The agent has not yet been registered in the Observability app, so no sessions are processed.
* **B.** The session is queued to be processed and can be viewed on the Unprocessed Sessions tab.
* **C.** Sessions are batched on a 24-hour rolling process, and the logs must be checked again the next day.

**Đáp án đúng:** **B. The session is queued to be processed and can be viewed on the Unprocessed Sessions tab.**

**Giải thích:**
Processed Sessions contains sessions after processing has completed. A recently reported interaction can still be queued, which explains its absence there without implying the session is missing. The specialist should look on the Unprocessed Sessions tab to find it while processing is pending.

---

### **Question 5**
**Câu hỏi:**
*(Single choice)*
Which setting in Agentforce Slack Integration improves response efficiency?

**Các phương án:**
* **A.** AI Channel Prioritization
* **B.** Einstein Trust Mode
* **C.** Smart Routing for Messages
* **D.** Real-time User Monitoring

**Đáp án đúng:** **C. Smart Routing for Messages**

**Giải thích:**
Smart Routing for Messages addresses response efficiency by directing an incoming Slack message to the appropriate handling path. That reduces time spent getting the request to where it can be answered. The setting concerns message movement; monitoring users or changing a trust setting would not perform that routing function.

---

### **Question 6**
**Câu hỏi:**
*(Single choice)*
Universal Containers (UC) needs to save agents time with AI-generated case summaries. UC has implemented the Work Summary feature.
What does Einstein consider when generating a summary?

**Các phương án:**
* **A.** Generation is grounded with conversation context, Knowledge articles, and cases.
* **B.** Generation is grounded with existing conversation context only.
* **C.** Generation is grounded with conversation context and Knowledge articles.

**Đáp án đúng:** **B. Generation is grounded with existing conversation context only.**

**Giải thích:**
Work Summary draws on the existing conversation context for its generated summary. That boundary matters here: implementing Work Summary does not, by itself, make Knowledge articles or separate case records part of the summary's grounding. The agent saves time by receiving a recap of the interaction already captured in the conversation.

---

### **Question 7**
**Câu hỏi:**
*(Single choice)*
Universal Containers' administrator has developed a new agent in a sandbox environment and now wants to deploy it to production.
What should the administrator do to deploy an agent?

**Các phương án:**
* **A.** Manually recreate the agent configuration, topics, and actions in production because change sets cannot be used,
* **B.** Export agent components as JSON files and manually import them inte production using the Metadata API.
* **C.** Create an outbound change set with all the necessary agent components, then upload to production.

**Đáp án đúng:** **C. Create an outbound change set with all the necessary agent components, then upload to production.**

**Giải thích:**
The agent was built in a sandbox, so its required components must move together to production. An outbound change set packages the necessary agent components for upload to the target org. Including the components avoids deploying an agent without the configuration, topics, or actions it needs.

---

### **Question 8**
**Câu hỏi:**
*(Single choice)*
Which useful metrics does Agentforce Observability provide to a customer service team related to a Customer Service Agent?

**Các phương án:**
* **A.** Call deflection rates, cost per interaction, and memory consumption
* **B.** Call deflection rates, productivity, and abandoned session rates
* **C.** Call deflection rates, abandoned session rates, and user intent ratings

**Đáp án đúng:** **B. Call deflection rates, productivity, and abandoned session rates**

**Giải thích:**
A service team needs to see whether the agent handles contacts effectively and whether users leave sessions unfinished. Agentforce Observability provides call deflection rates, productivity, and abandoned session rates for that view. Together these cover avoided calls, work accomplished, and conversations that end without completion.

---

### **Question 9**
**Câu hỏi:**
*(Single choice)*
Coral Cloud Resorts (CCR) sees the agent forgot the dietary/activity preferences gathered earlier. They need those preferences to persist throughout the session.
What should CCR implement?

**Các phương án:**
* **A.** Configure custom variables to capture/store customer preferences from action outputs.
* **B.** Rely on natural conversation memory and instruct the agent to look back.
* **C.** Create a context variable to capture/store customer preferences as action outputs.

**Đáp án đúng:** **A. Configure custom variables to capture/store customer preferences from action outputs.**

**Giải thích:**
The preferences have already been gathered, but the agent needs a durable place to keep them for later turns in the same session. Custom variables can capture the dietary and activity preferences from action outputs and store those values for subsequent steps. This gives later responses explicit session values to use instead of depending on the agent to recall earlier wording.

---

### **Question 10**
**Câu hỏi:**
*(Single choice)*
Universal Containers (UC) is using Einstein Generative AI to generate an account summary. UC aims to ensure the content is safe and inclusive, utilizing the Einstein Trust Layer's toxicity scoring to assess the content's safety level.
In the score of 1 indicate?

**Các phương án:**
* **A.** The response is the least toxic Einstein Generative AI Toxicity Scoring system, what does a toxicity category.
* **B.** The response is not toxic.
* **C.** The response is the most toxic.

**Đáp án đúng:** **C. The response is the most toxic.**

**Giải thích:**
The toxicity score describes the safety of generated content, so its direction matters when interpreting the account summary. A score of 1 represents the most toxic response in this scoring interpretation. It signals the highest toxicity level, not an absence of toxic language or the safest possible response.

---

### **Question 11**
**Câu hỏi:**
*(Single choice)*
Universal Container's internal auditing team asks An Agentforce to verify that address information is properly masked in the prompt being generated.
How should the Agentforce Specialist verify the privacy of the masked data in the Einstein Trust Layer?

**Các phương án:**
* **A.** Enable data encryption on the address field
* **B.** Review the platform event logs
* **C.** Inspect the AI audit trail

**Đáp án đúng:** **C. Inspect the AI audit trail**

**Giải thích:**
The auditing team needs to check how address information appears in prompts after masking. The AI audit trail is the place to inspect prompt activity and confirm the masked data presented there. Encryption of the address field is a different control and would not by itself show what the generated prompt contained.

---

### **Question 12**
**Câu hỏi:**
*(Single choice)*
Which feature in the Einstein Trust Layer helps to minimize the risks of jailbreaking and prompt injection attacks?

**Các phương án:**
* **A.** Secure Data Retrieval and Grounding
* **B.** Data Masking
* **C.** Prompt Defense

**Đáp án đúng:** **C. Prompt Defense**

**Giải thích:**
Prompt Defense is the Trust Layer feature aimed at hostile instructions in prompts, including attempts to override intended behavior through jailbreaking or prompt injection. It addresses how the model treats those instructions. Grounding supplies relevant data, and masking protects sensitive values; those functions do not target the instruction attack itself.

---

### **Question 13**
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
Consistent pass/fail results require an explicit check for each user utterance. Structured batch testing runs a set of cases, with validation attached to each case, so outcomes are judged against defined expectations. Customer ratings and a list of failed utterances do not themselves provide that per-case validation logic.

---

### **Question 14**
**Câu hỏi:**
*(Single choice)*
Which mechanism within the Einstein Trust Layer helps to ensure that personal data is handled in compliance with data protection regulations like GDPR?

**Các phương án:**
* **A.** Toxicity Scoring
* **B.** Data Masking
* **C.** Prompt Defense

**Đáp án đúng:** **B. Data Masking**

**Giải thích:**
Personal data can enter a prompt when Salesforce records provide context for an AI response. Data Masking protects that information by obscuring sensitive values before they are exposed to the model. That directly addresses the privacy concern behind handling personal data under regulations such as GDPR.

---

### **Question 15**
**Câu hỏi:**
*(Single choice)*
Universal Containers (UC) has recently received an increased number of support cases. As a result, UC has hired more customer support reps and has started to assign some of the ongoing cases to newer reps.
Which generative AI solution should the new support reps use to understand the details of a case without reading through each case comment?

**Các phương án:**
* **A.** Agent
* **B.** Einstein Sales Summaries
* **C.** Einstein Work Summaries

**Đáp án đúng:** **C. Einstein Work Summaries**

**Giải thích:**
The new reps need a condensed account of work on an ongoing support case. Einstein Work Summaries addresses that need by summarizing the case work, allowing a rep to grasp its details without reading each comment in sequence. The relevant scope is the support case being handed to a new rep, rather than a summary of sales work.

---

### **Question 16**
**Câu hỏi:**
*(Single choice)*
Which Salesforce feature allows service agents to automatically generate summaries of case details?

**Các phương án:**
* **A.** Case Summaries
* **B.** Prompt Builder
* **C.** Model Builder
* **D.** Einstein Copilot

**Đáp án đúng:** **A. Case Summaries**

**Giải thích:**
Service agents need a concise account of what a case contains without drafting it from scratch. Case Summaries generates a summary from case details for that purpose. The resulting text helps the agent review the case information quickly before continuing customer support work.

---

### **Question 17**
**Câu hỏi:**
*(Single choice)*
Universal Containers would like to route SMS text messages to a service rep from an Agentforce Service Agent.
Which Service Channel should the company use in the flow to ensure it's routed properly?

**Các phương án:**
* **A.** Messaging
* **B.** Route Work Action
* **C.** Live Agent

**Đáp án đúng:** **A. Messaging**

**Giải thích:**
SMS is a messaging conversation, so the flow needs the Messaging Service Channel when handing it from the service agent to a rep. The channel identifies the kind of work being routed. Choosing a flow action name or a live-agent label in place of the channel would not identify the SMS conversation correctly.

---

### **Question 18**
**Câu hỏi:**
*(Single choice)*
Universal Containers wants support agents to use Agentforce to ask questions about its product tutorials and product guides.
What should the Agentforce Specialist do to meet this requirement?

**Các phương án:**
* **A.** Create a prompt template for product tutorials and guides.
* **B.** Add an Answer Questions custom field in the product object for tutorial instructions.
* **C.** Publish product tutorials and guides as Knowledge articles.

**Đáp án đúng:** **C. Publish product tutorials and guides as Knowledge articles.**

**Giải thích:**
Support agents need the product tutorials and guides to be available as information the agent can use when answering questions. Publishing that content as Knowledge articles places it in the Knowledge source for those inquiries. A prompt template alone would not make the tutorial content available, and a product field is not the selected source for these guides.

---

### **Question 19**
**Câu hỏi:**
*(Single choice)*
What is the importance of Action Instructions when creating a custom Agent action?

**Các phương án:**
* **A.** Action Instructions define the expected user experience of an action.
* **B.** Action Instructions tell the user how to call this action in a conversation.
* **C.** Action Instructions tell the large language model (LLM) which action to use.

**Đáp án đúng:** **C. Action Instructions tell the large language model (LLM) which action to use.**

**Giải thích:**
Action Instructions guide the large language model in deciding which custom Agent action fits a request. They describe when the action is appropriate so that the model can select it in a conversation. Their role is action selection by the model, rather than directions for the user to invoke it manually.

---

### **Question 20**
**Câu hỏi:**
*(Single choice)*
An Agentforce is considering using a Field Generation prompt template type.
What should the Agentforce Specialist check before creating the Field Generation prompt to ensure it is possible for the field to be enabled for generative AI?

**Các phương án:**
* **A.** That the field chosen must be a rich text field with 255 characters or more.
* **B.** That the org is set to API version 59 or higher.
* **C.** That the Lightning page layout where the field will reside has been upgraded to Dynamic Forms.

**Đáp án đúng:** **C. That the Lightning page layout where the field will reside has been upgraded to Dynamic Forms.**

**Giải thích:**
Field Generation targets an output field on a Lightning record page. To make that field available for generative AI, the specialist should check that the page where it resides uses Dynamic Forms before creating the prompt. The field's character capacity and the org's API version do not establish that page configuration.

---

### **Question 21**
**Câu hỏi:**
*(Single choice)*
Universal Containers implemented Agent for its users.
One user complains that Agent is not deleting activities from the past 7 days.
What is the reason for this issue?

**Các phương án:**
* **A.** Agent Delete Record Action permission is not associated to the user.
* **B.** Agent does not have the permission to delete the user's records.
* **C.** Agent does not support the Delete Record action.

**Đáp án đúng:** **C. Agent does not support the Delete Record action.**

**Giải thích:**
The requested operation is deletion of activity records. Agent does not support the Delete Record action, so it cannot carry out that operation through such an action, even when the activities are only seven days old. Adding a permission for an unsupported action would not make the deletion available.

---

### **Question 22**
**Câu hỏi:**
*(Single choice)*
When using a prompt template, what should an Agentforce Specialist consider with their grounding data and chosen model?

**Các phương án:**
* **A.** Review the token limit in the Einstein Trust Layer.
* **B.** Ensure queries used for grounding employ offset so the token limits of models are not exceeded.
* **C.** Review the model limitation in Prompt Builder versus the grounding data size.

**Đáp án đúng:** **C. Review the model limitation in Prompt Builder versus the grounding data size.**

**Giải thích:**
Grounding content becomes part of the prompt sent to the chosen model. The specialist should compare the grounding data size with the model limitation shown in Prompt Builder, because a large resolved prompt can exceed what that model accepts. This check concerns the model's capacity relative to the data supplied.

---

### **Question 23**
**Câu hỏi:**
*(Single choice)*
Universal Containers recently added a custom flow for processing returns and created a new Agent Action.
Which action should the company take to ensure the Agentforce Service Agent can run this new flow as part of the new Agent Action?

**Các phương án:**
* **A.** Recreate the flow using the Agentforce agent user.
* **B.** Assign the Manage Users permission to the Agentforce Agent user.
* **C.** Assign the Run Flows permission to the Agentforce Agent user.

**Đáp án đúng:** **C. Assign the Run Flows permission to the Agentforce Agent user.**

**Giải thích:**
The custom flow exists and the Agent Action has been created, but the Agentforce Agent user must be able to execute the flow. Assigning Run Flows permission supplies that execution access. Recreating the flow does not grant the running user permission to invoke it through the new action.

---

### **Question 24**
**Câu hỏi:**
*(Single choice)*
Universal Containers (UC) configured a new PDF file ingestion in Data Cloud with all the required fields, and also created the mapping and the search Index. UC is now setting up the retriever and notices a required field is missing.
How should UC resolve this?

**Các phương án:**
* **A.** Create a new custom Data Cloud object that includes the desired field.
* **B.** Update the search index to include the desired field.
* **C.** Modify the retriever's configuration to include the desired field.

**Đáp án đúng:** **B. Update the search index to include the desired field.**

**Giải thích:**
The PDF ingestion and field mapping are already in place, but a field is missing when UC configures the retriever. The retriever can use fields made available through the search index, so UC must update that index to include the desired field. Changing the retriever alone cannot select a field absent from the index.

---

### **Question 25**
**Câu hỏi:**
*(Single choice)*
A sales manager needs to contact leads at scale with hyper-relevant solutions and customized communications in the most efficient manner possible.
Which Salesforce solution best suits this need?

**Các phương án:**
* **A.** Einstein Sales Assistant
* **B.** Prompt Builder
* **C.** Einstein Lead follow-up

**Đáp án đúng:** **C. Einstein Lead follow-up**

**Giải thích:**
The manager needs an outreach process centered on leads: contact many of them efficiently while tailoring communication to each lead. Einstein Lead follow-up matches that lead engagement task. Prompt Builder creates prompts, but the requirement extends beyond drafting a message to carrying out follow-up across the lead population.

---

### **Question 26**
**Câu hỏi:**
*(Single choice)*
Universal Containers' service team wants to customize the standard case summary response from Agentforce.
What should the Agentforce Specialist do to achieve this?

**Các phương án:**
* **A.** Create a custom Record Summary prompt template for the Case object.
* **B.** Summarize the Case with a standard Agent action.
* **C.** Customize the standard Record Summary template for the Case object.

**Đáp án đúng:** **A. Create a custom Record Summary prompt template for the Case object.**

**Giải thích:**
To change what a Case summary says, the team needs control over the prompt that generates that summary. A custom Record Summary prompt template for the Case object provides that tailored instruction. Running the standard summary action would produce a summary, but would not supply the requested customization of its response.

---

### **Question 27**
**Câu hỏi:**
*(Single choice)*
Which method should be used to connect Agentforce-generated AI responses with external data sources such as an ERP system?

**Các phương án:**
* **A.** Data Cloud Synchronization
* **B.** Agentforce External API Calls
* **C.** SOQL Queries inside Apex Actions
* **D.** Trust Layer Dynamic Grounding

**Đáp án đúng:** **B. Agentforce External API Calls**

**Giải thích:**
Agentforce External API Calls provide a way to request data from an external system such as an ERP and use the returned information in an AI response. The key requirement is crossing the boundary from Salesforce to that outside system. SOQL queries inside Apex address Salesforce record queries, not that external data exchange by themselves.

---

### **Question 28**
**Câu hỏi:**
*(Single choice)*
Universal Containers (UC) uses a file upload-based data library and custom prompt to support AI-driven training content. However, users report that the AI frequently returns outdated documents.
Which corrective action should UC implement to improve content relevancy?

**Các phương án:**
* **A.** Switch the data library source from file uploads to a Knowledge-based data library, because Salesforce Knowledge bases automatically manage document recency, ensuring current documents are returned.
* **B.** Configure a custom retriever that includes a filter condition limiting retrieval to documents updated within a defined recent period, ensuring that only current content is used for AI responses.
* **C.** Continue using the default retriever without filters, because periodic re-uploads will eventually phase out outdated documents without further configuration or the need for custom retrievers.

**Đáp án đúng:** **B. Configure a custom retriever that includes a filter condition limiting retrieval to documents updated within a defined recent period.**

**Giải thích:**
The library already supplies documents, but retrieval is returning outdated ones. A custom retriever with a filter limiting results to recently updated documents addresses the recency problem directly. Switching the library type or relying on re-uploads does not establish a targeted filter on document freshness at retrieval time.

---

### **Question 29**
**Câu hỏi:**
*(Single choice)*
Universal Containers has a custom Agent action calling a flow to retrieve the real-time status of an order from the order fulfillment system.
For the given flow, what should the Agentforce Specialist consider about the running user's data access?

**Các phương án:**
* **A.** The flow must have the "with sharing" permission selected in the advanced settings for the permissions, field-level security, and sharing settings to be respected.
* **B.** The custom action adheres to the permissions, field-level security, and sharing settings configured in the flow.
* **C.** The Agent will always run flows in system mode so the running user's data access will not affect the data returned.

**Đáp án đúng:** **B. The custom action adheres to the permissions, field-level security, and sharing settings configured in the flow.**

**Giải thích:**
The custom Agent action invokes a flow, so the flow's configured permissions, field-level security, and sharing settings govern how that action accesses data. The running user's effective access must be considered in light of those flow settings when order status is returned.

---

### **Question 30**
**Câu hỏi:**
*(Single choice)*
Universal Containers has an active standard email prompt template that does not fully deliver on the business requirements.
Which steps should an Agentforce Specialist take to use the content of the standard prompt email template in question and customize it to fully meet the business requirements?

**Các phương án:**
* **A.** Save as New Template and edit as needed.
* **B.** Clone the existing template and modify as needed.
* **C.** Save as New Version and edit as needed.

**Đáp án đúng:** **A. Save as New Template and edit as needed.**

**Giải thích:**
The standard email prompt template is active, and UC needs customized content based on it. Save as New Template creates a separate template from that starting point, which the specialist can then edit to meet the business requirements. This gives UC an editable version while retaining the existing standard template as the source of its initial content.

---

### **Question 31**
**Câu hỏi:**
*(Single choice)*
An AgentForce Specialist wants to troubleshoot an agent that is hallucinating weblinks. The agent has an action that uses a prompt template, which is using a knowledge retriever, to generate the output text that the agent will use.
Which process is appropriate to find the root cause of the hallucination behavior?

**Các phương án:**
* **A.** Examine the topic name and classification description for hallucination guardrails.
* **B.** Examine the prompt instructions and contents of the chunks shown in the resolved prompt output.
* **C.** Examine the topic instructions and ensure the word "ALWAYS" is used in the hallucination guardrails.

**Đáp án đúng:** **B. Examine the prompt instructions and contents of the chunks shown in the resolved prompt output.**

**Giải thích:**
The generated links depend on both the prompt instructions and the knowledge chunks supplied to the prompt. Inspecting the resolved prompt output reveals what source content the model received and what it was told to do with it. That is the point in this process where an unsupported link can be traced.

---

### **Question 32**
**Câu hỏi:**
*(Single choice)*
Which Agentforce feature ensures AI-generated emails are grounded in real-time Salesforce data?

**Các phương án:**
* **A.** AI-generated Drafts
* **B.** Record Merge Fields
* **C.** Einstein Email Composer
* **D.** Predictive Sales Emails

**Đáp án đúng:** **B. Record Merge Fields**

**Giải thích:**
Record Merge Fields insert current Salesforce record values into the prompt used to generate an email. Those values give the model timely customer context, so the draft can be grounded in the record rather than produced from generic instructions alone. Creating an AI draft does not by itself establish which Salesforce data the draft uses.

---

### **Question 33**
**Câu hỏi:**
*(Single choice)*
A Service Agent at Universal Containers (UC) is designed to help customers resolve issues by searching against knowledge articles. Knowledge articles have PDF attachments that add critical details. UC reports that the agent provides excellent summaries of the knowledge articles, but seems completely unaware of the PDF attachments.
How should an Agentforce Specialist configure the Data Cloud search index to include the content of these attached files?

**Các phương án:**
* **A.** Increase article chunk size and token limits for Knowledge indexing so larger contexts capture attachment references.
* **B.** Enable 'Include Related Attachments' for Knowledge--kav and map the ContentDocumentLink unstructured data model object (UDMO).
* **C.** Use Data Cloud's 'Include Attachments' option and select the ContentDocumentVersion unstructured data model object (UDMO).

**Đáp án đúng:** **C. Use Data Cloud's 'Include Attachments' option and select the ContentDocumentVersion unstructured data model object (UDMO).**

**Giải thích:**
The agent already summarizes the knowledge article text, so the missing material is the content of the PDF attachments. Using Data Cloud's Include Attachments option and selecting the ContentDocumentVersion UDMO makes attachment content available in the index for retrieval.

---

### **Question 34**
**Câu hỏi:**
*(Single choice)*
Universal Containers' sales team engages in numerous video sales calls with prospects across the nation. Sales management wants an easy way to understand key information such as deal terms or customer sentiments.
Which Einstein Generative AI feature should An Agentforce recommend for this request?

**Các phương án:**
* **A.** Einstein Call Summaries
* **B.** Einstein Conversation Insights
* **C.** Einstein Video KPI

**Đáp án đúng:** **A. Einstein Call Summaries**

**Giải thích:**
Sales management wants a concise account of key information from video sales calls, such as deal terms and customer sentiment. Einstein Call Summaries turns call content into a summary that can be reviewed without working through the entire conversation. The requested output is a call summary rather than a video metric.

---

### **Question 35**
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
Extraction must return only the customer's name, phone number, and case number. Well-defined output instructions can specify those fields and exclude surrounding conversation; examples show the intended response shape. Together, they give the model a concrete format to follow instead of a vague request for important information.

---

### **Question 36**
**Câu hỏi:**
*(Single choice)*
Universal Containers (UC) stores case details and updates in several custom fields and custom objects related to the case. UC would like its Agentforce Service Agent to be able to provide information in these fields and related records as part of an answer back to its customers when the customer is asking for updates.
Which best practice should UC follow to grant access to this information for the Agentforce Service Agent?

**Các phương án:**
* **A.** Update the Object and Field access in the AgentforceServiceAgentUserPsg permission set group that is already assigned to the Agentforce Service Agent user.
* **B.** Create a new permission set with the Einstein Agent License and enable Read access to the custom fields and custom objects, and assign it to the Agentforce Service Agent user.
* **C.** Update the Object and Field access in the Einstein Agent User Profile so that the Agentforce Service Agent can access the custom fields and custom objects.

**Đáp án đúng:** **A. Update the Object and Field access in the AgentforceServiceAgentUserPsg permission set group that is already assigned to the Agentforce Service Agent user.**

**Giải thích:**
The Agentforce Service Agent user already has the AgentforceServiceAgentUserPsg permission set group assigned. The best practice is to update that existing group with the Object and Field access needed for the custom fields and objects. Creating a separate permission set or modifying a profile diverges from the recommended approach of extending the existing group.

---

### **Question 37**
**Câu hỏi:**
*(Single choice)*
Before activating a custom agent action, an AgentForce Specialist would like to evaluate multiple real-world user utterances to ensure the action is being selected appropriately.
Which tool should the AgentForce Specialist recommend?

**Các phương án:**
* **A.** Testing Center
* **B.** AgentForce Builder
* **C.** Prompt Builder

**Đáp án đúng:** **A. Testing Center**

**Giải thích:**
The specialist needs to check action selection across several realistic ways users may phrase requests before activation. Testing Center supports running those utterances as test cases and reviewing how the agent responds. This reveals whether the intended custom action is selected for the requests it should handle.

---

### **Question 38**
**Câu hỏi:**
*(Single choice)*
When setting up Agentforce for Service Cloud, which consideration should the Specialist prioritize?

**Các phương án:**
* **A.** Enabling Agentforce for Sales
* **B.** Defining customer interaction workflows
* **C.** Using Apex-based actions only
* **D.** Ensuring agents have Developer-level permissions

**Đáp án đúng:** **B. Defining customer interaction workflows**

**Giải thích:**
Service Cloud agents need to follow the paths that customer interactions require, such as recognizing a request and carrying out the appropriate service work. Defining those workflows gives Agentforce a clear connection between a customer's need and the actions that should follow. Sales enablement or developer-level access does not define that service behavior.

---

### **Question 39**
**Câu hỏi:**
*(Single choice)*
Universal Containers is interested in using Call Explorer to quickly gain insights from meetings recorded by its sales team.
What should the Agentforce Specialist be aware of before enabling this feature?

**Các phương án:**
* **A.** Call Explorer operates independently of Salesforce Knowledge, requiring no prior setup.
* **B.** Custom Call Explorer actions need to be built before it can be configured.
* **C.** Call Explorer requires the Einstein Conversation Insights permission set to be enabled.

**Đáp án đúng:** **C. Call Explorer requires the Einstein Conversation Insights permission set to be enabled.**

**Giải thích:**
Before Call Explorer can provide insights from recorded meetings, the relevant access must be enabled. The Einstein Conversation Insights permission set is the stated requirement for Call Explorer. Assigning that access addresses the prerequisite for users of the feature; creating custom actions is not the prerequisite identified here.

---

### **Question 40**
**Câu hỏi:**
*(Single choice)*
Universal Containers' current AI data masking rules do not align with organizational privacy and security policies and requirements.
What should An Agentforce recommend to resolve the issue?

**Các phương án:**
* **A.** Enable data masking for sandbox refreshes.
* **B.** Configure data masking in the Einstein Trust Layer setup.
* **C.** Add new data masking rules in LLM setup.

**Đáp án đúng:** **B. Configure data masking in the Einstein Trust Layer setup.**

**Giải thích:**
The mismatch concerns AI data masking rules applied through the Einstein Trust Layer. Configuring data masking in the Trust Layer setup lets UC align that masking behavior with its privacy and security requirements. Sandbox refresh masking addresses a different data-copy context, while LLM setup is not the selected place for these rules.

---

### **Question 41**
**Câu hỏi:**
*(Single choice)*
In Salesforce AI, what is the function of a grounding object in Prompt Builder?

**Các phương án:**
* **A.** Providing contextual data for AI prompts
* **B.** Enhancing the security of AI-generated responses
* **C.** Storing AI-generated content
* **D.** Managing AI permissions for users

**Đáp án đúng:** **A. Providing contextual data for AI prompts**

**Giải thích:**
A prompt needs relevant facts when its output should reflect Salesforce data. A grounding object provides contextual data to the prompt so the generated response can use information tied to the current task. Its purpose is to supply that context, rather than to store the resulting text.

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

**Đáp án đúng:** **B. Create a data model object (DMO) based on Case object and create an index on it.**

**Giải thích:**
Past resolved cases must be searchable before they can help answer a new question about a similar case. Creating a data model object (DMO) based on Case gives those structured case records a data model representation; indexing it supports retrieval of relevant past cases. Simply having historical cases does not make them available through that search approach.

---

### **Question 43**
**Câu hỏi:**
*(Single choice)*
Before activating a custom copilot action, An Agentforce would like to understand multiple real-world user utterances to ensure the action is being selected appropriately.
Which tool should the Agentforce Specialist recommend?

**Các phương án:**
* **A.** Model Playground
* **B.** Agent
* **C.** Copilot Builder

**Đáp án đúng:** **C. Copilot Builder**

**Giải thích:**
Copilot Builder is where the specialist can try different user utterances against the custom action before activation. Testing several ways a user might express the same intent reveals whether the copilot selects the intended action. Model Playground concerns model behavior rather than the copilot's choice of action for a request.

---

### **Question 44**
**Câu hỏi:**
*(Single choice)*
Universal Containers (UC) wants to offer personalized service experiences and reduce agent handling time with AI-generated email responses, grounded in Knowledge base.
Which AI capability should UC use?

**Các phương án:**
* **A.** Einstein Email Replies
* **B.** Einstein Service Replies for Email
* **C.** Einstein Generative Service Replies for Email

**Đáp án đúng:** **B. Einstein Service Replies for Email**

**Giải thích:**
Einstein Service Replies for Email addresses the email channel directly: it generates a service reply using relevant Knowledge information as grounding. That gives an agent a personalized draft tied to the customer's issue, reducing the writing effort during handling. The Knowledge grounding is the link between the approved service content and the generated response.

---

### **Question 45**
**Câu hỏi:**
*(Single choice)*
What is the correct process to leverage Prompt Builder in a Salesforce org?

**Các phương án:**
* **A.** Select the appropriate prompt template type to use, select one of Salesforce's standard prompts, determine the object to associate the prompt, select a record to validate against, and associate the prompt to an action.
* **B.** Select the appropriate prompt template type to use, develop the prompt within the prompt workspace, select resources to dynamically insert CRM-derived grounding data, pick the model to use, and test and validate the generated responses.
* **C.** Enable the target object for generative prompting, develop the prompt within the prompt workspace, select records to fine-tune and ground the response, enable the Trust Layer, and associate the prompt to an action.

**Đáp án đúng:** **B. Select the appropriate prompt template type, develop the prompt, select resources for CRM-derived grounding data, pick the model, and test the generated responses.**

**Giải thích:**
Prompt Builder begins with a template type suited to the intended output, followed by instructions written in the prompt workspace. Resources dynamically insert CRM-derived grounding data, and the specialist then picks the model and validates the generated responses. Selecting a standard prompt or manually enabling the Trust Layer is not the described process.

---

### **Question 46**
**Câu hỏi:**
*(Single choice)*
Amid their busy schedules, sales reps at Universal Containers dedicate time to follow up with prospects and existing clients via email regarding renewals or new deals. They spend many hours throughout the week reviewing past communications and details about their customers before performing their outreach.
Which standard Agent action helps sales reps draft personalized emails to prospects by generating text based on previous successful communications?

**Các phương án:**
* **A.** Agent Action: Summarize Record
* **B.** Agent Action: Find Similar Opportunities
* **C.** Agent Action: Draft or Revise Sales Email

**Đáp án đúng:** **C. Agent Action: Draft or Revise Sales Email**

**Giải thích:**
The reps need help producing personalized outreach, using prior successful communications as context for a new message. Draft or Revise Sales Email is the standard Agent action directed at creating or improving that email text. Summarizing a record or finding similar opportunities addresses related research tasks, but neither is the requested email drafting action.

---

### **Question 47**
**Câu hỏi:**
*(Single choice)*
Universal Containers (UC) has implemented Generative AI within Salesforce to enable summarization of a custom object called Guest. Users have reported mismatches in the generated information.
In refining its prompt design strategy, which key practices should UC prioritize?

**Các phương án:**
* **A.** Enable prompt test mode, allocate different prompt variations to a subset of users for evaluation, and standardize the most effective model based on performance feedback.
* **B.** Create concise, clear, and consistent prompt templates with effective grounding, contextual role-playing, clear instructions, and iterative feedback.
* **C.** Submit a prompt review case to Salesforce and conduct thorough testing in the playground to refine outputs until they meet user expectations.

**Đáp án đúng:** **B. Create concise, clear, and consistent prompt templates with effective grounding, contextual role-playing, clear instructions, and iterative feedback.**

**Giải thích:**
Mismatches in a Guest summary call for a prompt that clearly defines the task and grounds it in the relevant Guest data. Concise, consistent templates with contextual role instructions and iterative refinement address the quality problem at the design level. Submitting a support case or distributing variations to users does not directly improve the prompt's grounding and clarity.

---

### **Question 48**
**Câu hỏi:**
*(Single choice)*
Universal Containers would like to route a service agent conversation to a human agent queue.
Which tool connects the service agent to the human agent queue for escalation?

**Các phương án:**
* **A.** Outbound Omni-Channel Flow
* **B.** Screen Flow
* **C.** Prompt Flow

**Đáp án đúng:** **A. Outbound Omni-Channel Flow**

**Giải thích:**
Escalation requires a route from the service agent conversation into a human agent queue. An Outbound Omni-Channel Flow provides that connection, allowing the conversation to be handed off for human handling. A screen flow or prompt flow does not name the outbound queue-routing tool requested here.

---

### **Question 49**
**Câu hỏi:**
*(Single choice)*
Coral Cloud Resorts needs to ensure its booking agent executes actions in a specific sequence: first retrieve available sessions, then verify customer eligibility, and finally create the booking. The current implementation allows the large language model (LLM) to execute these actions in any order, causing booking failures.
Which approach should an AgentForce Specialist implement?

**Các phương án:**
* **A.** Write comprehensive topic instructions detailing the exact sequence of actions using numbered steps and explicit ordering requirements for the reasoning engine to follow during booking workflows.
* **B.** Create custom variables that store completion status for each step, then implement conditional filters on subsequent actions requiring previous variables to be populated, ensuring deterministic execution order.
* **C.** Configure topic, classification description, and action instructions with priority levels and sequence indicators to guide the reasoning engine in selecting the correct order.

**Đáp án đúng:** **A. Write comprehensive topic instructions detailing the exact sequence of actions using numbered steps and explicit ordering requirements.**

**Giải thích:**
The LLM's reasoning engine follows topic instructions when deciding how to proceed. Writing numbered steps and explicit sequence requirements in the topic instructions tells the engine the order in which actions must occur for the booking workflow. This constrains the engine's choices without requiring custom variables or separate configuration of priority flags.

---

### **Question 50**
**Câu hỏi:**
*(Single choice)*
Universal Containers deploys a new Agentforce Service Agent into the company's website but is getting feedback that the Agentforce Service Agent is not providing answers to customer questions that are found in the company's Salesforce Knowledge articles.
What is the likely issue?

**Các phương án:**
* **A.** The Agentforce Service Agent user is not assigned the correct Agent Type License.
* **B.** The Agentforce Service Agent user needs to be created under the standard Agent Knowledge profile.
* **C.** The Agentforce Service Agent user was not given the Allow View Knowledge permission set.

**Đáp án đúng:** **C. The Agentforce Service Agent user was not given the Allow View Knowledge permission set.**

**Giải thích:**
The service agent's website answers depend on its user being able to view the relevant Knowledge articles. Without the Allow View Knowledge permission set, the Agentforce Service Agent user lacks that access, so article-backed answers are unavailable to it. Granting that permission addresses the gap between published Knowledge content and the agent's responses.

---

### **Question 51**
**Câu hỏi:**
*(Single choice)*
An administrator wants to check the response of the Flex prompt template they've built, but the preview button is greyed out.
What is the reason for this?

**Các phương án:**
* **A.** The records related to the prompt have not been selected.
* **B.** The prompt has not been saved and activated.
* **C.** A merge field has not been inserted in the prompt.

**Đáp án đúng:** **A. The records related to the prompt have not been selected.**

**Giải thích:**
A Flex prompt preview needs the records that will supply its runtime context. Until the administrator selects the records related to the prompt, the preview lacks the inputs needed to generate a representative response and remains unavailable. Saving, activating, or adding a merge field does not replace selecting those records.

---

### **Question 52**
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
Patient history may include personally identifiable information, and retrieved content can influence an agent's response. Masking sensitive fields and indexing only non-PII data reduces the chance that such information enters the searchable material. This applies protection before retrieval supplies context to the agent.

---

### **Question 53**
**Câu hỏi:**
*(Single choice)*
An Agentforce wants to include data from the response of external service invocation (REST API callout) into the prompt template.
How should the Agentforce Specialist meet this requirement?

**Các phương án:**
* **A.** Convert the JSON to an XML merge field.
* **B.** Use External Service Record merge fields.
* **C.** Use "Add Prompt Instructions" flow element.

**Đáp án đúng:** **C. Use "Add Prompt Instructions" flow element.**

**Giải thích:**
The external service invocation returns information that needs to become part of the prompt. The Add Prompt Instructions flow element lets the flow contribute that returned content to the prompt instructions used by the template. This provides the connection between the REST response and the prompt text; changing the response into another data format does not make that connection.

---

### **Question 54**
**Câu hỏi:**
*(Single choice)*
Universal Containers wants to automatically populate the Description field on the Account object.
Which prompt template type should be used?

**Các phương án:**
* **A.** Sales Email
* **B.** Flex
* **C.** Field Generation

**Đáp án đúng:** **C. Field Generation**

**Giải thích:**
The requested output belongs in a specific Salesforce field: Description on Account. Field Generation is the prompt template type for producing content to populate a record field. It aligns the generated text with that field-level task rather than producing an email or a general flexible response.

---

### **Question 55**
**Câu hỏi:**
*(Single choice)*
Universal Containers is implementing a Retrieval-Augmented Generation (RAG) solution where the knowledge store contains Spanish articles, but users will query the agent in French and English. The Agentforce Specialist needs to ensure the retriever can accurately find relevant articles despite the language differences.
What should the specialist do to meet this requirement?

**Các phương án:**
* **A.** Use the multilingual-e5-large embedding model for French and Spanish language users.
* **B.** Use the multilingual-e5-large embedding model for French and English language users.
* **C.** Use the multilingual-e5-large embedding model to handle all languages.

**Đáp án đúng:** **C. Use the multilingual-e5-large embedding model to handle all languages.**

**Giải thích:**
The Spanish articles and the French and English queries need embeddings that can be compared across languages. Use multilingual-e5-large to handle all three languages, including the language of the stored articles. Embedding both the articles and queries with the multilingual model lets the retriever match content across the language boundary.

---

### **Question 56**
**Câu hỏi:**
*(Single choice)*
Universal Containers (UC) has a mature Salesforce org with a lot of data in cases and Knowledge articles. UC is concerned that there are many legacy fields, with data that might not be applicable for Einstein AI to draft accurate email responses.
Which solution should UC use to ensure Einstein AI can draft responses from a defined data source?

**Các phương án:**
* **A.** Service AI Grounding
* **B.** Work Summaries
* **C.** Service Replies

**Đáp án đúng:** **A. Service AI Grounding**

**Giải thích:**
UC's problem is which case and Knowledge information should inform an email draft. Service AI Grounding defines the data source used to ground the generated response, so legacy fields that are not relevant need not drive the draft. This addresses the accuracy concern at the point where context is supplied to Einstein AI.

---

### **Question 57**
**Câu hỏi:**
*(Single choice)*
An Agentforce Specialist is setting up Salesforce Knowledge as the data source for a Data Library and must select "Identifying Fields" to help Agentforce locate the right information. The Knowledge article contents are rich, detailed, and quite long.
What should the Agentforce Specialist use as Identifying Fields?

**Các phương án:**
* **A.** The main contents of the article to ensure the most relevant article is used.
* **B.** Any text or text area fields that provide a concise summary of the article.
* **C.** Any standard or custom formula field that contains a suitable concatenated key.

**Đáp án đúng:** **B. Any text or text area fields that provide a concise summary of the article.**

**Giải thích:**
Identifying Fields help distinguish the right Knowledge article, so they should carry a compact description of what the article covers. Text or text area fields containing a concise summary provide that signal without using the entire long article body. The detailed contents can remain the material retrieved after the article is identified.

---

### **Question 58**
**Câu hỏi:**
*(Single choice)*
A Retail Store wants Agentforce AI to suggest next-best product recommendations.
Which AI capability should be used?

**Các phương án:**
* **A.** Predictive Product Matching
* **B.** AI-powered Order Insights
* **C.** Einstein Service Replies
* **D.** Smart Routing for AI Actions

**Đáp án đúng:** **A. Predictive Product Matching**

**Giải thích:**
Predictive Product Matching addresses which product is the best fit for a next-best recommendation. It connects available product choices with the shopper's context so Agentforce can suggest a relevant item. Order insights describe orders, while action routing decides where work goes; neither performs the product matching the store needs.

---

### **Question 59**
**Câu hỏi:**
*(Single choice)*
In addition to Recipient and Sender, which object should An Agentforce utilize for inserting merge fields into a Sales email template prompt?

**Các phương án:**
* **A.** Recipient Opportunities
* **B.** Recipient Account
* **C.** User Organization

**Đáp án đúng:** **B. Recipient Account**

**Giải thích:**
Recipient and Sender identify the people involved in the Sales email, but the prompt also needs business context associated with the recipient. Recipient Account supplies that account context as a merge field source. It lets the generated email incorporate information about the recipient's account alongside the recipient and sender details.

---

### **Question 60**
**Câu hỏi:**
*(Single choice)*
How is Data Cloud leveraged by the Answer Questions with Knowledge action in Agentforce?

**Các phương án:**
* **A.** Data Cloud is not required; the articles can be accessed directly from the CRM by the agent.
* **B.** Data Cloud stores and manages the Indexed Knowledge articles.
* **C.** Data Cloud provides the real-time data streams that update the Knowledge articles.

**Đáp án đúng:** **B. Data Cloud stores and manages the Indexed Knowledge articles.**

**Giải thích:**
Answer Questions with Knowledge depends on Knowledge content being available for retrieval. Data Cloud stores and manages the indexed Knowledge articles used by that action. Indexing makes the article content searchable for relevant answers; Data Cloud's role here is managing that indexed source, not updating the articles through live streams.

---

### **Question 61**
**Câu hỏi:**
*(Single choice)*
Universal Containers (UC) is looking to enhance its operational efficiency. UC has recently adopted Salesforce and is considering implementing Agent to improve its processes.
What is a key reason for implementing Agent?

**Các phương án:**
* **A.** Improving data entry and data cleansing
* **B.** Allowing AI to perform tasks without user interaction
* **C.** Streamlining workflows and automating repetitive tasks

**Đáp án đúng:** **C. Streamlining workflows and automating repetitive tasks**

**Giải thích:**
The stated goal is better operational efficiency across UC's processes. Agent can streamline workflows by handling repetitive tasks, reducing the routine work users must perform during those workflows. Data cleansing is a narrower activity, and the requirement does not call for every task to run without user interaction.

---

### **Question 62**
**Câu hỏi:**
*(Single choice)*
Universal Containers (UC) is setting up a new Agentforce Service Agent. The company has sensitive medical product research stored internally and wants to ensure the agent cannot access it.
What should UC da?

**Các phương án:**
* **A.** Assign the Agentforce Service Agent user the lowest possible role in the organization's hierarchy to block access.
* **B.** Disable the Agentforce Service Agent's ability to use any Salesforce custom object or related fields.
* **C.** Follow the principle of least privilege and avoid granting permission to view the Medical Product object or related

**Đáp án đúng:** **C. Follow the principle of least privilege and avoid granting permission to view the Medical Product object or related**

**Giải thích:**
The Service Agent should receive only the access required for its service work. Applying least privilege means avoiding permission to view the Medical Product object and related research data. Removing that access at the permission level addresses the requirement that the agent cannot retrieve the sensitive material.

---

### **Question 63**
**Câu hỏi:**
*(Single choice)*
Universal Containers wants to incorporate CRM data as well-formatted JSON in a prompt to a large language model (LLM).
What is an important consideration for this requirement?

**Các phương án:**
* **A.** "CRM data to JSON" checkbox must be selected when creating a prompt template.
* **B.** Apex code can be used to return a JSON formatted merge field.
* **C.** JSON format should be enabled in Prompt Builder Settings.

**Đáp án đúng:** **B. Apex code can be used to return a JSON formatted merge field.**

**Giải thích:**
Apex code can prepare CRM values in the required JSON structure and return them as a formatted merge field for the prompt. The merge field inserts that structured content where the LLM needs it, preserving the intended formatting of the CRM data. This is a data-formatting step for the prompt, rather than a general setting on every template.

---

### **Question 64**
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
The Service Agent needs access to the Knowledge content it will use to answer customers. Access to Knowledge records and fields makes the article data available, while Allow View Knowledge permits viewing Knowledge content. Both parts support the agent's ability to interact with the articles.

---

### **Question 65**
**Câu hỏi:**
*(Single choice)*
Universal Containers (UC) wants its AI agent to return responses quickly. UC needs to optimize the retriever's configuration to ensure minimal latency when grounding AI responses.
Which configuration aspect should UC prioritize?

**Các phương án:**
* **A.** Configure the retriever to operate in dynamic mode so that it modifies the search Index structure at runtime.
* **B.** Ensure the retriever's filters are defined to limit the scope of each search efficiently.
* **C.** Increase the recency bias setting for the retriever limiting scope to more recent data.

**Đáp án đúng:** **B. Ensure the retriever's filters are defined to limit the scope of each search efficiently.**

**Giải thích:**
The retriever must search for grounding content before the agent can respond. Well-defined filters narrow the scope of each search to relevant data, reducing the amount the retriever must examine and helping minimize latency. The key configuration choice is the search scope itself, rather than changing the index structure at runtime.

---

### **Question 66**
**Câu hỏi:**
*(Single choice)*
In a Knowledge-based data library, which capability does enabling the "Filter by Knowledge Data Categories" option provide?

**Các phương án:**
* **A.** It applies custom metadata from the selected data categories to the Knowledge articles, aiming to enhance search relevance.
* **B.** It organizes the indexed Knowledge articles into separate sections based on their assigned data categories.
* **C.** It limits the indexed articles to only those belonging to selected data categories, thereby improving indexing precision.

**Đáp án đúng:** **C. It limits the indexed articles to only those belonging to selected data categories, thereby improving indexing precision.**

**Giải thích:**
The selected Knowledge data categories define which articles are eligible to enter the index. Enabling the filter limits indexed articles to those belonging to those categories, narrowing the material available for retrieval. It does not merely arrange articles into sections or attach extra descriptive metadata to every article.

---

### **Question 67**
**Câu hỏi:**
*(Single choice)*
Which Salesforce feature is used to evaluate the safety of AI-generated content by analyzing for toxicity?

**Các phương án:**
* **A.** Einstein Trust Layer
* **B.** Prompt Builder
* **C.** Secure Data Retrieval
* **D.** Planner Service

**Đáp án đúng:** **A. Einstein Trust Layer**

**Giải thích:**
Toxicity analysis evaluates whether generated content contains harmful language. The Einstein Trust Layer is the Salesforce feature that applies this kind of safety evaluation to AI output. That makes it the relevant control when the question asks specifically about checking the safety of a response.

---

### **Question 68**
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
Action instructions should give the agent a concise description of when and how to use the custom action. Testing the action in Agentforce Builder then checks whether real conversational requests lead to the expected selection and behavior. Clear instructions and conversation testing address both parts of that goal.

---

### **Question 69**
**Câu hỏi:**
*(Single choice)*
Universal Containers is very concerned about security compliance and wants to understand: Which prompt text is sent to the large language model (LLM) How it is masked The masked response.
What should the Agentforce Specialist recommend?

**Các phương án:**
* **A.** Ingest the Einstein Shield Event logs into CRM Analytics.
* **B.** Review the debug logs of the running user.
* **C.** Enable audit trail in the Einstein Trust Layer.

**Đáp án đúng:** **C. Enable audit trail in the Einstein Trust Layer.**

**Giải thích:**
The security review concerns the prompt sent to the LLM, the masking applied to it, and the masked response. Enabling the audit trail in the Einstein Trust Layer provides a record of that generative AI exchange for inspection. Ordinary user debug logs do not address the same prompt and masking trail.

---

### **Question 70**
**Câu hỏi:**
*(Single choice)*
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

---
