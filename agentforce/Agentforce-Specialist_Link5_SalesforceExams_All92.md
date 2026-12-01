# Salesforce Certified Agentforce Specialist (AI-201) — SalesforceExams (All 92 Free Questions)

**Nguồn:** SalesforceExams (`https://www.salesforceexams.com/Agentforce-Specialist-Practice-Questions/1` – `/10`)
**Cập nhật trên trang:** 30-Nov-2026
**Số lượng câu hỏi công khai:** 92 câu (Page 1 – Page 10, chiếm 25% miễn phí trong tổng số 380 câu của bộ đầy đủ).

---

### **Question 1** *(Topic: Data 360 Fundamentals)*
**Câu hỏi:**
*(Choose 1)*
An Agentforce Specialist is setting up Salesforce Knowledge as the data source for a Data
Library and must select “Identifying Fields” to help Agentforce locate the right information.
The Knowledge article contents are rich, detailed, and quite long.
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

---

### **Question 2** *(Topic: Data 360 Fundamentals)*
**Câu hỏi:**
*(Choose 1)*
A company needs to ensure customers always receive answers based on the most current
version of support documentation.
What should an Agentforce Specialist recommend?

**Các phương án:**
* **A.** Use a file-based Agentforce Data Library (ADL) and enable the version management
setting to ensure the agent always retrieves the latest document.
* **B.** Use a knowledge-based Agentforce Data Library (ADL); knowledge articles have native
versioning built in, so agents automatically retrieve the current published version.
* **C.** Use either Agentforce Data Library (ADL) type; both automatically serve the most recent
content once the search index rebuilds.

**Đáp án đúng:** **B. Use a knowledge-based Agentforce Data Library (ADL); knowledge articles have native
versioning built in, so agents automatically retrieve the current published version.**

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

---

### **Question 3** *(Topic: Data 360 Fundamentals)*
**Câu hỏi:**
*(Choose 1)*
An Agentforce Specialist at Universal Containers (UC) is building with no-code tools only. They have many small accounts that are only touched periodically by a specialized sales team, and UC wants to maximize the sales operations team's time, UC wants to help prep the sales team for calls by:
* Summarizing past purchases
* Displaying products the contact has shown interest in (with data captured via Data Cloud)
* Providing a recap of past email and phone conversations that have transcripts
Which approach should the Agentforce Specialist recommend to achieve this goal?

**Các phương án:**
* **A.** Deploy UC's own custom foundational model on this data first.
* **B.** Fine-tune the standard foundational model due to the complexity of the data.
* **C.** Use a prompt template grounded on CRM and Data Cloud data using standard foundation models.

**Đáp án đúng:** **C. Use a prompt template grounded on CRM and Data Cloud data using standard foundation models.**

**Giải thích:**
Summary
This scenario requires a no-code solution to synthesize data from multiple sources (Sales, Marketing, Service) to create a pre-call summary for a sales team. The goal is to leverage Salesforce's out-of-the-box AI capabilities without the overhead of custom model development, which is complex and unnecessary for this straightforward data summarization task.
Correct Option
C. 🚀 Use a prompt template grounded on CRM and Data Cloud data using standard foundation models.
This is the ideal no-code approach. Prompt Templates in Einstein allow you to instruct a standard, pre-built foundation model to generate summaries based on specific, grounded data from your CRM and Data Cloud.
It directly meets the requirement to summarize past purchases, show product interests, and recap conversations without any custom coding or model training, maximizing the sales team's efficiency as requested.
Incorrect Options
A. 🛠️ Deploy UC's own custom foundational model on this data first.
Building and deploying a custom foundational model is a massive, resource-intensive project requiring deep AI expertise and significant data volume. It is completely unsuitable for a no-code requirement and is massive overkill for the task of generating simple call summaries.
B. ⚙️ Fine-tune the standard foundational model due to the complexity of the data.
Fine-tuning is a process to specialize a model for a unique domain or task, which is not the case here. The data described (purchases, interests, transcripts) is standard business data that Einstein's standard models are already designed to handle for summarization. Fine-tuning adds unnecessary complexity and violates the "no-code" constraint.
Reference
Salesforce Help: "Prompt Templates" - This resource explains how Prompt Templates work with standard Einstein models to generate dynamic content grounded in your Salesforce data, perfectly aligning with the use case of creating a pre-call summary.

---

### **Question 4** *(Topic: Data 360 Fundamentals)*
**Câu hỏi:**
*(Choose 1)*
How does the AI Retriever function within Data Cloud?

**Các phương án:**
* **A.** It performs contextual searches over an indexed repository to quickly fetch the most relevant documents, enabling grounding AI responses with trustworthy, verifiable information.
* **B.** It monitors and aggregates data quality metrics across various data pipelines to ensure only high- integrity data is used for strategic decision-making.
* **C.** It automatically extracts and reformats raw data from diverse sources into standardized datasets for use in historical trend analysis and forecasting.

**Đáp án đúng:** **A. It performs contextual searches over an indexed repository to quickly fetch the most relevant documents, enabling grounding AI responses with trustworthy, verifiable information.**

**Giải thích:**
Comprehensive and Detailed In-Depth Explanation:The AI Retriever is a key component in Salesforce Data Cloud, designed to support AI-driven processes like Agentforce by retrieving relevant data. Let’s evaluate each option based on its documented functionality.
Option A: It performs contextual searches over an indexed repository to quickly fetch the most relevant documents, enabling grounding AI responses with trustworthy, verifiable information. The AI Retriever in Data Cloud uses vector-based search technology to query an indexed repository (e.g., documents, records, or ingested data) and retrieve the most relevant results based on context. It employs embeddings to match user queries or prompts with stored data, ensuring AI responses (e.g., in Agentforce prompt templates) are grounded in accurate, verifiable information from Data Cloud. This enhances trustworthiness by linking outputs to source data, making it the primary function of the AI Retriever. This aligns with Salesforce documentation and is the correct answer.
Option B: It monitors and aggregates data quality metrics across various data pipelines to ensure only high-integrity data is used for strategic decision-making.Data quality monitoring is handled by other Data Cloud features, such as Data Quality Analysis or ingestion validation tools, not the AI Retriever. The Retriever’s role is retrieval, not quality assessment or pipeline management. This option is incorrect as it misattributes functionality unrelated to the AI Retriever.
Option C: It automatically extracts and reformats raw data from diverse sources into standardized datasets for use in historical trend analysis and forecasting.Data extraction and standardization are part of Data Cloud’s ingestion and harmonization processes (e.g., via Data Streams or Data Lake), not the AI Retriever’s function. The Retriever works with already-indexed data to fetch results, not to process or reformat raw data. This option is incorrect.
Why Option A is Correct: The AI Retriever’s core purpose is to perform contextual searches over indexed data, enabling AI grounding with reliable information. This is critical for Agentforce agents to provide accurate responses, as outlined in Data Cloud and Agentforce documentation.

---

### **Question 5** *(Topic: Data 360 Fundamentals)*
**Câu hỏi:**
*(Choose 1)*
A data scientist needs to view and manage models in Einstein Studio, and also needs to create prompt templates in Prompt Builder. Which permission sets should an Agentforce Specialist assign to the data scientist?

**Các phương án:**
* **A.** Prompt Template Manager and Prompt Template User
* **B.** Data Cloud Admin and Prompt Template Manager
* **C.** Prompt Template User and Data Cloud Admin

**Đáp án đúng:** **B. Data Cloud Admin and Prompt Template Manager**

**Giải thích:**
Comprehensive and Detailed In-Depth Explanation: The data scientist requires permissions for Einstein Studio (model management) and Prompt Builder (template creation). Note: "Einstein Studio" may be a misnomer for Data Cloud’s model management or a related tool, but we’ll interpret based on context. Let’s evaluate.
Option A: Prompt Template Manager and Prompt Template User There’s no distinct "Prompt Template Manager" or "Prompt Template User" permission set in Salesforce—Prompt Builder access is typically via "Einstein Generative AI User" or similar. This option lacks coverage for Einstein Studio/Data Cloud, making it incorrect.
Option B: Data Cloud Admin and Prompt Template Manager The "Data Cloud Admin" permission set grants access to manage models in Data Cloud (assumed as Einstein Studio’s context), including viewing and editing AI models. "Prompt Template Manager" isn’t a real set, but Prompt Builder creation is covered by "Einstein Generative AI Admin" or similar admin-level access (assumed intent). This combination approximates the needs, making it the closest correct answer despite naming ambiguity.
Option C: Prompt Template User and Data Cloud Admin "Prompt Template User" isn’t a standard set, and user-level access (e.g., Einstein Generative AI User) typically allows execution, not creation. The data scientist needs to create templates, so this lacks sufficient Prompt Builder rights, making it incorrect.
Why Option B is Correct (with Caveat): "Data Cloud Admin" covers model management in Data Cloud (likely intended as Einstein Studio), and "Prompt Template Manager" is interpreted as admin-level Prompt Builder access (e.g., Einstein Generative AI Admin). Despite naming inconsistencies, this fits the requirements per Salesforce permissions structure.
Implementation Steps:
1. In Setup, assign:
"Data Cloud Admin" → For Einstein Studio.
"Prompt Template Manager" → For Prompt Builder.
2. Optionally, add "Einstein Generative AI" for model execution permissions.
This ensures the data scientist can build models and prompts end-to-end.

---

### **Question 6** *(Topic: Data 360 Fundamentals)*
**Câu hỏi:**
*(Choose 1)*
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

---

### **Question 7** *(Topic: Data 360 Fundamentals)*
**Câu hỏi:**
*(Choose 1)*
Universal Containers (UC) implements a custom retriever to improve the accuracy of AI-generated responses. UC notices that the retriever is returning too many irrelevant results, making the responses less useful. What should UC do to ensure only relevant data is retrieved?

**Các phương án:**
* **A.** Define filters to narrow the search results based on specific conditions.
* **B.** Change the search index to a different data model object (DMO).
* **C.** Increase the maximum number of results returned to capture a broader dataset.

**Đáp án đúng:** **A. Define filters to narrow the search results based on specific conditions.**

**Giải thích:**
Comprehensive and Detailed In-Depth Explanation: In Salesforce Agentforce, acustom retriever is used to fetch relevant data (e.g., from Data Cloud’s vector database or Salesforce records) to ground AI responses. UC’s issue is that their retriever returns too many irrelevant results, reducing response accuracy. The best solution is to define filters(Option A) to refine the retriever’s search criteria. Filters allow UC to specify conditions (e.g., "only retrieve documents from the ‘Policy’ category” or “records created after a certain date”) that narrow the dataset, ensuring the retriever returns only relevant results. This directly improves the precision of AI-generated responses by excluding extraneous data, addressing UC’s problem effectively.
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

---

### **Question 8** *(Topic: Data 360 Fundamentals)*
**Câu hỏi:**
*(Choose 1)*
Universal Containers (UC) uses a file upload-based data library and custom prompt to support AI-driven training content. However, users report that the AI frequently returns outdated documents. Which corrective action should UC implement to improve content relevancy?

**Các phương án:**
* **A.** Switch the data library source from file uploads to a Knowledge-based data library, because Salesforce Knowledge bases automatically manage document recency, ensuring current documents are returned.
* **B.** Configure a custom retriever that includes a filter condition limiting retrieval to documents updated within a defined recent period, ensuring that only current content is used for AI responses.
* **C.** Continue using the default retriever without filters, because periodic re-uploads will eventually phase out outdated documents without further configuration or the need for custom retrievers.

**Đáp án đúng:** **B. Configure a custom retriever that includes a filter condition limiting retrieval to documents updated within a defined recent period, ensuring that only current content is used for AI responses.**

**Giải thích:**
Comprehensive and Detailed In-Depth Explanation: UC’s issue is that theirfile upload-based Data Library (where PDFs or documents are uploaded and indexed into Data Cloud’s vector database) is returning outdated training content in AI responses. To improve relevancy by ensuring only current documents are retrieved, the most effective solution is to configure a custom retriever with a filter(Option B). In Agentforce, a custom retriever allows UC to define specific conditions—such as a filter on a "Last Modified Date" or similar timestamp field—to limit retrieval to documents updated within a recent period (e.g., last 6 months). This ensures the AI grounds its responses in the most current content, directly addressing the problem of outdated documents without requiring a complete overhaul of the data source.
Option A: Switching to a Knowledge-based Data Library(using Salesforce Knowledge articles) could work, as Knowledge articles have versioning and expiration features to manage recency. However, this assumes UC’s training content is already in Knowledge articles (not PDFs) and requires migrating all uploaded files, which is a significant shift not justified by the question’s context. File-based libraries are still viable with proper filtering.
Option B: This is the best corrective action. A custom retriever with a date filter leverages the existing file-based library, refining retrieval without changing the data source, making it practical and targeted.
Option C: Relying on periodic re-uploads with the default retriever is passive and inefficient. It doesn’t guarantee recency (old files remain indexed until manually removed)and requires ongoing manual effort, failing to proactively solve the issue.
Option B provides a precise, scalable solution to ensure content relevancy in UC’s AI-driven training system.

---

### **Question 9** *(Topic: Data 360 Fundamentals)*
**Câu hỏi:**
*(Choose 1)*
Universal Containers (UC) noticed an increase in customer contract cancellations in the last few months. UC is seeking ways to address this issue by implementing a proactive outreach program to customers before they cancel their contracts and is asking the Salesforce team to provide suggestions. Which use case functionality of Model Builder aligns with UC's request?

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

---

### **Question 10** *(Topic: Data 360 Fundamentals)*
**Câu hỏi:**
*(Choose 1)*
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

---

### **Question 11** *(Topic: Data 360 Fundamentals)*
**Câu hỏi:**
*(Choose 1)*
What is automatically created when a custom search index is created in Data Cloud?

**Các phương án:**
* **A.** A retriever that shares the name of the custom search index.
* **B.** A dynamic retriever to allow runtime selection of retriever parameters without manual configuration.
* **C.** A predefined Apex retriever class that can be edited by a developer to meet specific needs.

**Đáp án đúng:** **A. A retriever that shares the name of the custom search index.**

**Giải thích:**
Comprehensive and Detailed In-Depth Explanation: In Salesforce Data Cloud, a custom search index is created to enable efficient retrieval of data (e.g., documents, records) for AI-driven processes, such as grounding Agentforce responses. Let’s evaluate the options based on Data Cloud’s functionality.
Option A: A retriever that shares the name of the custom search index. When a custom search index is created in Data Cloud, a corresponding retriever is automatically generated with the same name as the index. This retriever leverages the index to perform contextual searches (e.g., vector-based lookups) and fetch relevant data for AI applications, such as Agentforce prompt templates. The retriever is tied to the indexed data and is ready to use without additional configuration, aligning with Data Cloud’s streamlined approach to AI integration. This is explicitly documented in Salesforce resources and is the correct answer.
Option B: A dynamic retriever to allow runtime selection of retriever parameters without manual configuration. While dynamic behavior sounds appealing, there’s no concept of a "dynamic retriever" in Data Cloud that adjusts parameters at runtime without configuration. Retrievers are tied to specific indexes and operate based on predefined settings established during index creation. This option is not supported by official documentation and is incorrect.
Option C: A predefined Apex retriever class that can be edited by a developer to meet specific needs. Data Cloud does not generate Apex classes for retrievers. Retrievers are managed within the Data Cloud platform as part of its native AI retrieval system, not as customizable Apex code. While developers can extend functionality via Apex for other purposes, this is not an automatic outcome of creating a search index, making this option incorrect.
Why Option A is Correct: The automatic creation of a retriever named after the custom search index is a core feature of Data Cloud’s search and retrieval system. It ensures seamless integration with AI tools like Agentforce by providing a ready-to-use mechanism for data retrieval, as confirmed in official documentation.

---

### **Question 12** *(Topic: Data 360 Fundamentals)*
**Câu hỏi:**
*(Choose 1)*
When creating a custom retriever in Einstein Studio, which step is considered essential?

**Các phương án:**
* **A.** Select the search index, specify the associated data model object (DMO) and data space, and optionally define filters to narrow search results.
* **B.** Define the output configuration by specifying the maximum number of results to return, and map the output fields that will ground the prompt.
* **C.** Configure the search index, choose vector or hybrid search, choose the fields for filtering, the data space and model, then define the ranking method.

**Đáp án đúng:** **A. Select the search index, specify the associated data model object (DMO) and data space, and optionally define filters to narrow search results.**

**Giải thích:**
Comprehensive and Detailed In-Depth Explanation: In Salesforce’s Einstein Studio (part of the Agentforce ecosystem), creating a custom retriever involves setting up a mechanism to fetch data for AI prompts or responses. The essential step is defining the foundation of the retriever: selecting the search index, specifying the data model object (DMO), and identifying the data space(Option A). These elements establish where and what the retriever searches:
Search Index: Determines the indexed dataset (e.g., a vector database in Data Cloud) the retriever queries.
Data Model Object (DMO): Specifies the object (e.g., Knowledge Articles, Custom Objects) containing the data to retrieve.
Data Space: Defines the scope or environment (e.g., a specific Data Cloud instance) for the data.
Filters are noted as optional in Option A, which is accurate—they enhance precision but aren’t mandatory for the retriever to function. This step is foundational because without it, the retriever lacks a target dataset, rendering it unusable.
Option B: Defining output configuration (e.g., max results, field mapping) is important for shaping the retriever’s output, but it’s a secondary step. The retriever must first know where to search (A) before output can be configured.
Option C: This option includes advanced configurations (vector/hybrid search, filtering fields, ranking method), which are valuable but not essential. A basic retriever can operate without specifying search type or ranking, as defaults apply, but it cannot function without a search index, DMO, and data space.
Option A: This is the minimum required step to create a functional retriever, making it essential.
Option A is the correct answer as it captures the core, mandatory components of retriever setup in Einstein Studio.

---

### **Question 13** *(Topic: Data 360 Fundamentals)*
**Câu hỏi:**
*(Choose 1)*
Universal Containers wants to be able to detect with a high level confidence if content generated by a large language model (LLM) contains toxic language.
Which action should an Al Specialist take in the Trust Layer to confirm toxicity is being appropriately managed?

**Các phương án:**
* **A.** Access the Toxicity Detection log in Setup and export all entries where isToxicityDetected is true.
* **B.** Create a flow that sends an email to a specified address each time the toxicity score from the response exceeds a predefined threshold.
* **C.** Create a Trust Layer audit report within Data Cloud that uses a toxicity detector type filter to display toxic responses and their respective scores.

**Đáp án đúng:** **C. Create a Trust Layer audit report within Data Cloud that uses a toxicity detector type filter to display toxic responses and their respective scores.**

**Giải thích:**
Toxicity detection is one of the core capabilities of the Einstein Trust Layer. Its purpose is to identify:
. Hateful, violent, or otherwise toxic content.
. Whether generated output from an LLM is unsafe or inappropriate.
Salesforce logs all toxicity detection events in the Trust Layer audit trail, including:
✅ Each prompt and response.
✅ A flag indicating if toxicity was detected (e.g. isToxicityDetected = true).
✅ Toxicity score or classification details.
The correct way to confirm that toxicity is being detected and managed is to:
Access the toxicity detection logs in Setup (via the Generative AI Audit page).
Export entries where toxicity was detected for:
. Auditing and compliance review.
. Follow-up training or mitigation.
Hence, Option A is correct.
Option B (Create a flow to email someone on each toxic response) is:
Potentially helpful as a downstream action.
But it does not confirm whether toxicity detection itself is working.
It’s more of an alerting mechanism, not a verification method.
Option C (Create a Trust Layer audit report in Data Cloud) is incorrect because:
While audit logs exist, they’re not Data Cloud objects.
The Trust Layer audit data is accessed via Setup, not as Data Cloud tables.
There’s no native “Trust Layer audit report” object in Data Cloud itself.
Therefore, the correct action is:
A. Access the Toxicity Detection log in Setup and export all entries where isToxicityDetected is true.
🔗 Reference
Salesforce Help — Einstein Trust Layer Overview
Salesforce Blog — How Salesforce’s Trust Layer Protects Generative AI

---

### **Question 14** *(Topic: Data 360 Fundamentals)*
**Câu hỏi:**
*(Choose 1)*
Universal Containers (UC) plans to send one of three different emails to its customers based on the customer's lifetime value score and their market segment.
Considering that UC are required to explain why an e-mail was selected, which AI model should UC use to achieve this?

**Các phương án:**
* **A.** Predictive model and generative model
* **B.** Generative model
* **C.** Predictive model

**Đáp án đúng:** **A. Predictive model and generative model**

**Giải thích:**
Let’s break this down:
✅ UC’s business need:
They want to choose among 3 emails for each customer.
The choice depends on:
. Lifetime value score (numeric prediction)
. Market segment (categorical attribute)
They must explain WHY a particular email was selected.
This scenario needs two capabilities working together:
1. Predictive Model
✅ A predictive model is required to:
Calculate the Customer Lifetime Value (CLV) score.
Possibly determine the likelihood of churn or purchase.
Classify customers into market segments if that’s also predicted dynamically.
This model produces structured outputs (scores, categories) that drive the logic for email selection.
2. Generative Model
✅ A generative model is required to:
Generate the explanatory text that tells the customer (or an internal user) why a specific email was chosen.
For example:
“This email was selected because the customer has a high lifetime value and belongs to the Premium Market Segment.”
Generative AI excels at natural language explanations. This satisfies UC’s requirement to explain why an email was selected.
Hence, UC needs both:
A predictive model → to calculate scores and drive the decision logic.
A generative model → to generate the explanation text.
Therefore, Option A is correct.
Why the other options are incorrect:
Option B (Generative model only)
A generative model alone can produce text but cannot generate numeric predictions like CLV scores.
You still need a predictive model to generate the data that drives the email selection logic.
Option C (Predictive model only)
A predictive model can produce scores or classifications but cannot generate explanations in natural language.
Thus, UC should:
A. Use a predictive model and a generative model.
🔗 Reference
Salesforce Help — Einstein Prediction Builder Overview
Salesforce Help — Prompt Builder Overview

---

### **Question 15** *(Topic: Data 360 Fundamentals)*
**Câu hỏi:**
*(Choose 1)*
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

---

### **Question 16** *(Topic: Data 360 Fundamentals)*
**Câu hỏi:**
*(Choose 1)*
A support team handles a high volume of chat interactions and needs a solution to provide quick, relevant responses to customer inquiries.
Responses must be grounded in the organization's knowledge base to maintain consistency and accuracy. Which feature in Einstein for Service should the support team use?

**Các phương án:**
* **A.** Einstein Service Replies
* **B.** Einstein Reply Recommendations
* **C.** Einstein Knowledge Recommendations

**Đáp án đúng:** **B. Einstein Reply Recommendations**

**Giải thích:**
The support team should use Einstein Reply Recommendations to provide quick, relevant responses to customer inquiries that are grounded in the organization’s knowledge base. This feature leverages AI to recommend accurate and consistent replies based on historical interactions and the knowledge stored in the system, ensuring that responses are aligned with organizational standards.
Einstein Service Replies(Option A) is focused on generating replies but doesn't have the same emphasis on grounding responses in the knowledge base.
Einstein Knowledge Recommendations(Option C) suggests knowledge articles to agents, which is more about assisting the agent in finding relevant articles than providing automated or AI-generated responses to customers.

---

### **Question 17** *(Topic: Data 360 Fundamentals)*
**Câu hỏi:**
*(Choose 1)*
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

---

### **Question 18** *(Topic: Data 360 Fundamentals)*
**Câu hỏi:**
*(Choose 1)*
Universal Containers (UC) is implementing Einstein Generative AI to improve customer insights and interactions. UC needs audit and feedback data to be accessible for reporting purposes. What is a consideration for this requirement?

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

---

### **Question 19** *(Topic: Data 360 Fundamentals)*
**Câu hỏi:**
*(Choose 1)*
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

---

### **Question 20** *(Topic: Data 360 Fundamentals)*
**Câu hỏi:**
*(Choose 1)*
Universal Containers (UC) is building a Flex prompt template. UC needs to use data returned by the flow in the prompt template.
Which flow element should UC use?

**Các phương án:**
* **A.** Add Flex Instructions
* **B.** Add Prompt Instructions
* **C.** Add Flow Instructions

**Đáp án đúng:** **C. Add Flow Instructions**

**Giải thích:**
When building a Flex Prompt Template in Salesforce and you want to use data returned by a Flow, you need to use the "Add Flow Instructions" option.
This step allows the Flex Prompt Template to:
1. Invoke a Flow (such as an autolaunched Flow),
2. Pass parameters to the Flow (if needed),
3. Receive the output from the Flow,
4. And then use that Flow output in the prompt generation.
A. Add Flex Instructions
❌ Incorrect – This is not an actual option in the Flex Prompt Template configuration. It seems to be a distractor based on the name "Flex."
B. Add Prompt Instructions
❌ Incorrect – This step defines the actual prompt that gets sent to the LLM, including merge fields and prompt logic. However, it does not handle data retrieval or Flow interaction.
C. Add Flow Instructions
✅ Correct – This is the element used to connect a Flow to your Flex Prompt Template so that its data can be incorporated into the AI response.

---

### **Question 21** *(Topic: Multi-Agent Orchestration)*
**Câu hỏi:**
*(Choose 1)*
A company’s support agent is inconsistently executing a mandatory fraud check action
before processing refunds. In some conversations the fraud check fires, but in others the
agent skips directly to issuing the refund. Upon review, an Agentforce Specialist
recommends placing the instruction guideline with run @actions.fraud_check followed by
run @actions.process_refund.
What is the effect of this configuration change?

**Các phương án:**
* **A.** The fraud-check action will be more strongly suggested to the large language model
(LLM), but it may still be skipped if the LLM determines it is not relevant to the
conversation.
* **B.** The fraud-check action will execute after the large language model (LLM) check if it
missed it in the process step execution, but the agent will lose its ability to use an
empathetic tone.
* **C.** The fraud-check action will be forced to execute before the refund action in every
conversation, because procedural instructions provide deterministic control over the
execution order.

**Đáp án đúng:** **C. The fraud-check action will be forced to execute before the refund action in every
conversation, because procedural instructions provide deterministic control over the
execution order.**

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

---

### **Question 22** *(Topic: Multi-Agent Orchestration)*
**Câu hỏi:**
*(Choose 1)*
Universal Containers is designing an agent to assist with order management and dealer
support automation. The agent must verify a dealer’s credentials before granting access to
order details.
The team has already:
Declared a variable is_verified to track verification status.
Configured an action that verifies the dealer’s credentials.
They plan to restrict access to the order details subagent using a guard condition based on
is_verified.
What must the team do to ensure the order details subagent becomes available only after a
dealer is successfully verified?

**Các phương án:**
* **A.** Add an available when: @variables.is_verified == true condition to the order details
subagent.
* **B.** Declare the is_verified variable as immutable so it cannot be modified during the
session.
* **C.** Update the is_verified variable to true after the verification action succeeds using
@utils.setVariables.

**Đáp án đúng:** **C. Update the is_verified variable to true after the verification action succeeds using
@utils.setVariables.**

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

---

### **Question 23** *(Topic: Multi-Agent Orchestration)*
**Câu hỏi:**
*(Choose 1)*
Universal Containers wants to incorporate the current order fulfillment status into a prompt for a large language model (LLM). The order status is stored in the external enterprise resource planning (ERP) system.
Which data grounding technique should the Agentforce Specialist recommend?

**Các phương án:**
* **A.** Eternal Object Record Merge Fields
* **B.** External Services Merge Fields
* **C.** Apex Merge Fields

**Đáp án đúng:** **B. External Services Merge Fields**

**Giải thích:**
When the data you want to ground into a prompt is stored in an external system (like an ERP), and you want to call that external service in real-time to get data, the correct grounding technique in Salesforce Agentforce is: External Services Merge Fields
A. Eternal Object Record Merge Fields
❌ Incorrect – There's a typo here (likely meant to be "External Object Record Merge Fields"). Even so, External Objects are used for Salesforce Connect, which virtually maps external data but does not call the external service in real-time during prompt execution. It also doesn't support dynamic fetch during prompt generation.
B. External Services Merge Fields
✅ Correct – This feature allows prompt templates to invoke an API call to an external system (like ERP) and use that data directly in the prompt context. It's real-time, secure, and the proper way to get dynamic external data into LLM prompts.
C. Apex Merge Fields
❌ Incorrect – Apex Merge Fields are useful for custom logic and custom data manipulation within Salesforce, but they don’t inherently connect to external systems unless you write custom callouts in Apex (which would then be abstracted behind an Apex class, not recommended for direct grounding unless needed).

---

### **Question 24** *(Topic: Multi-Agent Orchestration)*
**Câu hỏi:**
*(Choose 1)*
Where should the Agentforce Specialist go to add/update actions assigned to a copilot?

**Các phương án:**
* **A.** Copilot Actions page, the record page for the copilot action, or the Copilot Action Library tab
* **B.** Copilot Actions page or Global Actions
* **C.** Copilot Detail page, Global Actions, or the record page for the copilot action

**Đáp án đúng:** **A. Copilot Actions page, the record page for the copilot action, or the Copilot Action Library tab**

**Giải thích:**
Copilot Actions Page
Primary interface for managing all Copilot actions
"Use the Copilot Actions page to view, create, and manage actions for your copilot."
Record Page for Copilot Action
Edit specific action details and grounding
"Each action has its own record page where you can configure instructions, inputs, and outputs."
Copilot Action Library Tab
Browse and select from pre-built actions
"The Action Library provides reusable actions that can be assigned to your copilot."
Why Other Options Are Incorrect:
B. Global Actions
Global Actions are for page-level quick actions, not Copilot integration
"Global Actions appear across all pages in the global publisher layout."
C. Copilot Detail Page
Used for high-level settings, not action management
"The Copilot detail page shows basic information and activation status."
Implementation Note:
Always test actions in Sandbox first before deployment to production, as recommended in the Copilot Best Practices Guide.

---

### **Question 25** *(Topic: Multi-Agent Orchestration)*
**Câu hỏi:**
*(Choose 1)*
An Al Specialist is tasked with configuring a generative model to create personalized sales emails using customer data stored in Salesforce. The AI Specialist has already fine-tuned a large language model (LLM) on the OpenAI platform. Security and data privacy are critical concerns for the client.
How should the Agentforce Specialist integrate the custom LLM into Salesforce?

**Các phương án:**
* **A.** Create an application of the custom LLM and embed it in Sales Cloud via iFrame.
* **B.** Add the fine-tuned LLM in Einstein Studio Model Builder.
* **C.** Enable model endpoint on OpenAl and make callouts to the model to generate emails.

**Đáp án đúng:** **B. Add the fine-tuned LLM in Einstein Studio Model Builder.**

**Giải thích:**
To safely integrate a custom LLM into Salesforce while addressing security and privacy concerns, the AgentForce Specialist should:
Use Einstein Studio Model Builder
Why? Einstein Studio provides:
Secure, native integration with Salesforce data (no external callouts).
Compliance with the Einstein Trust Layer (data masking, audit trails).
Direct grounding in CRM data (e.g., {{Account.Name}}).
Steps:
Import the fine-tuned LLM into Einstein Studio.
Configure data access permissions.
Deploy as a Prompt Template in Salesforce.
Why Not the Other Options?
A. "iFrame embedding":
Security risk: Exposes Salesforce data to external systems.
Poor UX: iFrames are clunky and lack native integration.
C. "OpenAI callouts":
Violates data privacy: Raw customer data leaves Salesforce.
No Trust Layer protection: Masking/auditing isn’t automatic.
Reference:
Salesforce Help - Einstein Studio

---

### **Question 26** *(Topic: Multi-Agent Orchestration)*
**Câu hỏi:**
*(Choose 1)*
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

---

### **Question 27** *(Topic: Multi-Agent Orchestration)*
**Câu hỏi:**
*(Choose 1)*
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

---

### **Question 28** *(Topic: Testing, Deployment, and Maintenance)*
**Câu hỏi:**
*(Choose 1)*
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

---

### **Question 29** *(Topic: Testing, Deployment, and Maintenance)*
**Câu hỏi:**
*(Choose 1)*
Universal Containers deploys a new Agentforce Service Agent into the company’s website but is getting feedback that the Agentforce Service Agent is not providing answers to customer questions that are found in the company's Salesforce Knowledge articles. What is the likely issue?

**Các phương án:**
* **A.** The Agentforce Service Agent user is not assigned the correct Agent Type License.
* **B.** The Agentforce Service Agent user needs to be created under the standard Agent Knowledge profile.
* **C.** The Agentforce Service Agent user was not given the Allow View Knowledge permission set.

**Đáp án đúng:** **C. The Agentforce Service Agent user was not given the Allow View Knowledge permission set.**

**Giải thích:**
Comprehensive and Detailed In-Depth Explanation:Universal Containers (UC) has deployed an Agentforce Service Agent on its website, but it’s failing to provide answers from Salesforce Knowledge articles. Let’s troubleshoot the issue.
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

---

### **Question 30** *(Topic: Testing, Deployment, and Maintenance)*
**Câu hỏi:**
*(Choose 1)*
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

---

### **Question 31** *(Topic: Testing, Deployment, and Maintenance)*
**Câu hỏi:**
*(Choose 1)*
Universal Containers tests out a new Einstein Generative AI feature for its sales team to create personalized and contextualized emails for its customers. Sometimes, users find that the draft email contains placeholders for attributes that could have been derived from the recipient’s contact record. What is the most likely explanation for why the draft email shows these placeholders?

**Các phương án:**
* **A.** The user does not have permission to access the fields.
* **B.** The user’s locale language is not supported by Prompt Builder.
* **C.** The user does not have Einstein Sales Emails permission assigned.

**Đáp án đúng:** **A. The user does not have permission to access the fields.**

**Giải thích:**
In Salesforce Einstein Generative AI features — such as personalized email generation — the system can pull data dynamically from related records like Contact, Opportunity, or Account. However, if the user lacks field-level security (FLS) access to specific fields, then:
1. Those fields cannot be included in the AI prompt grounding.
2. The output may display placeholders (e.g., {FirstName}, {CompanyName}) instead of actual values.
This behavior ensures data security by adhering to Salesforce’s Trust Layer, which prevents the AI from accessing or displaying data the user is not authorized to see.
🔐 Example:
If the user doesn't have access to the "Contact.FirstName" field, the AI draft email may show:
"Hello {FirstName},"
instead of
"Hello Alice,"
📘 Salesforce Documentation Reference:
"Einstein features honor user-level security and field-level access. If a user doesn’t have access to a field, the AI model will not be able to use that data."
— Salesforce Trust Layer Overview
❌ Why the other options are incorrect:
B. The user’s locale language is not supported by Prompt Builder
❌ Incorrect – Locale support affects language output, not whether data is retrieved from fields or replaced by placeholders.
C. The user does not have Einstein Sales Emails permission assigned
❌ Incorrect – Without this permission, the user wouldn’t be able to use the feature at all. Since the user can see the draft (with placeholders), this isn’t the root cause.
✅ Summary:
When draft emails show unresolved placeholders instead of actual values, it’s most likely because the user lacks permission to access the relevant fields used in the prompt.

---

### **Question 32** *(Topic: Testing, Deployment, and Maintenance)*
**Câu hỏi:**
*(Choose 1)*
Universal Containers wants to reduce overall customer support handling time by minimizing the time spent typing routine answers for common questions in-chat, and reducing the post-chat analysis by suggesting values for case fields. Which combination of Agentforce for Service features enables this effort?

**Các phương án:**
* **A.** Einstein Reply Recommendations and Case Classification
* **B.** Einstein Reply Recommendations and Case Summaries
* **C.** Einstein Service Replies and Work Summaries

**Đáp án đúng:** **A. Einstein Reply Recommendations and Case Classification**

**Giải thích:**
Comprehensive and Detailed In-Depth Explanation: Universal Containers (UC) aims to streamline customer support by addressing two goals: reducing in-chat typing time for routine answers and minimizing post-chat analysis by auto-suggesting case field values. In Salesforce Agentforce for Service, Einstein Reply Recommendations and Case Classification(Option A) are the ideal combination to achieve this.
Einstein Reply Recommendations: This feature uses AI to suggest pre-formulated responses based on chat context, historical data, and Knowledge articles. By providing agents with ready-to-use replies for common questions, it significantly reduces the time spent typing routine answers, directly addressing UC’s first goal.
Case Classification: This capability leverages AI to analyze case details (e.g., chat transcripts) and suggest values for case fields (e.g., Subject, Priority, Resolution) during or after the interaction. By automating field population, it reduces post-chat analysis time, fulfilling UC’s second goal.
Option B: While "Einstein Reply Recommendations" is correct for the first part, "Case Summaries" generates a summary of the case rather than suggesting specific field values. Summaries are useful for documentation but don’t directly reduce post-chat field entry time.
Option C: "Einstein Service Replies" is not a distinct, documented feature in Agentforce (possibly a distractor for Reply Recommendations), and "Work Summaries" applies more to summarizing work orders or broader tasks, not case field suggestions in a chat context.
Option A: This combination precisely targets both in-chat efficiency (Reply Recommendations) and post- chat automation (Case Classification).
🔗 Reference
Salesforce Help — Einstein Reply Recommendations
Salesforce Help — Einstein Case Classification Overview

---

### **Question 33** *(Topic: Testing, Deployment, and Maintenance)*
**Câu hỏi:**
*(Choose 1)*
Universal Containers (UC) wants to enable its sales team to get insights into product and competitor names mentioned during calls. How should UC meet this requirement?

**Các phương án:**
* **A.** Enable Einstein Conversation Insights, connect a recording provider, assign permission sets, and customize insights with up to 25 products.
* **B.** Enable Einstein Conversation Insights, assign permission sets, define recording managers, and customize insights with up to 50 competitor names.
* **C.** Enable Einstein Conversation Insights, enable sales recording, assign permission sets, and customize insights with up to 50 products.

**Đáp án đúng:** **C. Enable Einstein Conversation Insights, enable sales recording, assign permission sets, and customize insights with up to 50 products.**

**Giải thích:**
Universal Containers wants insights into mentions of products and competitors in sales calls. That’s exactly what Einstein Conversation Insights (ECI) is built for. Let’s break down how to configure it:
✅ Steps to meet UC’s requirement:
1. Enable Einstein Conversation Insights (ECI)
This feature uses AI to analyze call transcripts and audio to detect:
Product mentions
Competitor mentions
Next steps
Pricing discussions
Custom keywords
2. Enable Sales Call Recording
To analyze conversations, Salesforce needs:
. Call recordings from integrated tools (like Zoom, Dialpad, Sales Engagement tools).
. Or transcription files.
Enabling sales recording ensures these calls are captured for AI analysis.
3. Assign Permission Sets
Users need the correct permissions to:
. View Conversation Insights.
. Access call summaries, keyword highlights, and analytics dashboards.
4. Customize Insights for Products and Competitors
1. Einstein Conversation Insights allows you to define:
. Up to 50 custom products.
. Up to 50 custom competitors.
2. When any of these terms are mentioned in a call:
. ECI highlights them in the transcript.
. Displays analytics for frequency and trends.
Hence, Option C is correct because it:
✅ Enables Einstein Conversation Insights.
✅ Enables sales call recording (required for insights).
✅ Assigns permission sets.
✅ Supports up to 50 custom product names for keyword detection.
Why the others are incorrect:
Option A (up to 25 products):
Incorrect limit. Salesforce supports up to 50 products in custom keywords for Conversation Insights.
Option B (up to 50 competitor names only):
Only mentions competitors and leaves out products.
The requirement includes both products and competitors.
Also, defining recording managers is optional, not a core step for enabling insights.
Therefore, the correct configuration for UC is:
C. Enable Einstein Conversation Insights, enable sales recording, assign permission sets, and customize insights with up to 50 products.
🔗 Reference
Salesforce Help — Einstein Conversation Insights Overview
Salesforce Help — Customize Keywords for Conversation Insights
Salesforce Blog — How Einstein Conversation Insights Boosts Sales Productivity

---

### **Question 34** *(Topic: Testing, Deployment, and Maintenance)*
**Câu hỏi:**
*(Choose 1)*
Universal Containers wants to implement a solution in Salesforce with a custom UX that allows users to enter a sales order number. Subsequently, the system will invoke a custom prompt template to create and display a summary of the sales order header and sales order details. Which solution should an Agentforce Specialist implement to meet this requirement?

**Các phương án:**
* **A.** Create an autolaunched flow and invoke the prompt template using the standard "Prompt Template" flow action.
* **B.** Create a template-triggered prompt flow and invoke the prompt template using the standard "Prompt Template" flow action.
* **C.** Create a screen flow to collect the sales order number and invoke the prompt template using the standard "Prompt Template" flow action.

**Đáp án đúng:** **C. Create a screen flow to collect the sales order number and invoke the prompt template using the standard "Prompt Template" flow action.**

**Giải thích:**
Comprehensive and Detailed In-Depth Explanation: Universal Containers (UC) requires a solution with a custom UXfor users to input a sales order number, followed by invoking a custom prompt template to generate and display a summary. Let’s evaluate each option based on this requirement and Salesforce Agentforce capabilities.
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

---

### **Question 35** *(Topic: Testing, Deployment, and Maintenance)*
**Câu hỏi:**
*(Choose 1)*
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

---

### **Question 36** *(Topic: Testing, Deployment, and Maintenance)*
**Câu hỏi:**
*(Choose 1)*
Universal Container (UC) has effectively utilized prompt templates to update summary fields on Lightning record pages. An admin now wishes to incorporate similar functionality into UC's automation process using Flow.
How can the admin get a response from this prompt template from within a flow to use as part of UC's automation?

**Các phương án:**
* **A.** Invocable Apex
* **B.** Flow Action
* **C.** Einstein for Flow

**Đáp án đúng:** **C. Einstein for Flow**

**Giải thích:**
Einstein for Flow allows you to leverage prompt templates within Salesforce Flows, enabling generative AI responses to be used directly in automation.
Why Einstein for Flow is Correct:
1. Einstein for Flow enables Flow Builders to call LLMs (Large Language Models) using prompt templates.
2. You can pass flow variables to the prompt and then use the response in the flow logic, such as updating records, sending emails, or making decisions.
3. This is the officially supported way to integrate prompt template responses into Flows as part of Salesforce's native generative AI tooling.
Breakdown of Other Options:
A. Invocable Apex
❌ Incorrect – While technically possible (you could build an Apex class to call an LLM and expose it to Flow), this is not necessary or recommended when Einstein for Flow is available. It adds unnecessary complexity.
B. Flow Action
❌ Misleading/Incomplete – This is a vague term. While Einstein for Flow uses custom Flow Actions under the hood, just saying “Flow Action” doesn’t capture the full capability or explain the integration with prompt templates. Also, standard Flow Actions don't provide AI integration unless powered by Einstein features.

---

### **Question 37** *(Topic: Testing, Deployment, and Maintenance)*
**Câu hỏi:**
*(Choose 1)*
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

---

### **Question 38** *(Topic: Testing, Deployment, and Maintenance)*
**Câu hỏi:**
*(Choose 1)*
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

---

### **Question 39** *(Topic: Testing, Deployment, and Maintenance)*
**Câu hỏi:**
*(Choose 1)*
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

---

### **Question 40** *(Topic: Testing, Deployment, and Maintenance)*
**Câu hỏi:**
*(Choose 1)*
An Agentforce at Universal Containers is trying to set up a new Field Generation prompt template. They take the following steps.
1. Create a new Field Generation prompt template.
2. Choose Case as the object type.
3. Select the custom field AI Analysis c as the target field.
After creating the prompt template, the Agentforce Specialist saves, tests, and activates it.
Howsoever, when they go to a case record, the AI Analysis field does not show the (Sparkle) icon on the Edit pencil. When the Agentforce Specialist was editing the field, it was behaving as a normal field.
Which critical step did the Agentforce Specialist miss?

**Các phương án:**
* **A.** They forgot to reactivate the Lightning page layout for the Case object after activating their Field Generation prompt template.
* **B.** They forgot that the Case Object is not supported for Add generation as Feinstein Service Replies should be used instead.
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

---

### **Question 41** *(Topic: Testing, Deployment, and Maintenance)*
**Câu hỏi:**
*(Choose 1)*
Universal Containers implemented Agentforce for its users. One user complains that an Agent is not deleting activities from the past 7 days. What is the reason for this issue?

**Các phương án:**
* **A.** Agentforce does not have the permission to delete the user's records.
* **B.** Agentforce Delete Record Action permission is not associated to the user.
* **C.** Agentforce does not have a standard Delete Record action.

**Đáp án đúng:** **C. Agentforce does not have a standard Delete Record action.**

**Giải thích:**
Agentforce, like other Salesforce generative AI agents, operates based on available agent actions. These actions define what the agent can and cannot do. By default, Agentforce does not include a
A. Agentforce does not have the permission to delete the user's records
❌ Incorrect – Permissions to delete records are governed by the user's profile or permission set, and the agent executes actions as itself, not as the user. So this isn’t the root cause of the issue.
B. Agentforce Delete Record Action permission is not associated to the user
❌ Incorrect/misleading – There is no specific "Delete Record Action permission" that needs to be associated to a user. Instead, the agent must be explicitly configured with a custom delete action, as deletion is not part of the out-of-the-box actions for Agentforce.
C. Agentforce does not have a standard Delete Record action
✅ Correct – The out-of-the-box Agentforce configuration does not include a delete action, for safety and governance reasons. If deletion is required, a custom action must be created and added to the agent's configuration explicitly.

---

### **Question 42** *(Topic: Testing, Deployment, and Maintenance)*
**Câu hỏi:**
*(Choose 1)*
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

---

### **Question 43** *(Topic: Testing, Deployment, and Maintenance)*
**Câu hỏi:**
*(Choose 1)*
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

---

### **Question 44** *(Topic: Governance and Observability)*
**Câu hỏi:**
*(Choose 1)*
Universal Containers recently deployed a customer service agent to handle common
inquiries. After a month of usage, the support manager wants to analyze the agent’s
performance. They need to view aggregated metrics such as the escalation rate to human
agents, average session duration, and which topics have the lowest resolution scores so
they can prioritize which agent actions need optimization.
Which native Salesforce capability should the Agentforce Specialist use to provide these
insights and guide the optimization strategy?

**Các phương án:**
* **A.** Agentforce Observability, leveraging Agent Analytics dashboards and the Session
Tracing Data Model to review aggregate performance and drill into specific
underperforming interactions.
* **B.** The Einstein Trust Layer Audit Trail, exporting the raw JSON logs to measure the token
usage and temperature settings of every user session.
* **C.** The Salesforce Optimization report, scheduling a monthly scan to identify deprecated
subagents and unused agent actions across the org.

**Đáp án đúng:** **A. Agentforce Observability, leveraging Agent Analytics dashboards and the Session
Tracing Data Model to review aggregate performance and drill into specific
underperforming interactions.**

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

---

### **Question 45** *(Topic: Governance and Observability)*
**Câu hỏi:**
*(Choose 1)*
An Agentforce Specialist deployed a Service Agent to an Experience Cloud site and enabled Credential-Based User Verification. The specialist notices that all Data
Manipulation Language (DML) record updates are showing the “Last Modified By” user as
the authenticated Community User instead of the Agent User.
What should the specialist explain to the business about the effect on audit fields?

**Các phương án:**
* **A.** Credential-Based User Verification has been enabled, which in turn respects all sharing
and field-level security.
* **B.** The Flow execution mode for the agent is set to System Context Without Sharing.
* **C.** Token-Based User Verification has been enabled, which in turn respects all sharing and
field-level security.

**Đáp án đúng:** **A. Credential-Based User Verification has been enabled, which in turn respects all sharing
and field-level security.**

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

---

### **Question 46** *(Topic: Governance and Observability)*
**Câu hỏi:**
*(Choose 1)*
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
Agentforce Specialist References
Salesforce AI Specialist Material explains that the reasoning engine identifies topics and selects agent actions.
Salesforce Instructions for the Certification confirm that the reasoning engine determines AI workflow execution.

---

### **Question 47** *(Topic: AI Agents)*
**Câu hỏi:**
*(Choose 1)*
Universal Containers (UC) is experimenting with using public Generative AI models and is familiar with
the language required to get the information it needs. However, it can be time-consuming for both UC’s
sales and service reps to type in the prompt to get the information they need, and ensure prompt
consistency.
Which Salesforce feature should the company use to address these concerns?

**Các phương án:**
* **A.** Agent Builder and Action: Query Records.
* **B.** Einstein Prompt Builder and Prompt Templates.
* **C.** Einstein Recommendation Builder.

**Đáp án đúng:** **B. Einstein Prompt Builder and Prompt Templates.**

**Giải thích:**
Universal Containers (UC) wants to:
1. Use Generative AI with public LLMs
2. Avoid requiring sales and service reps to manually type prompts
3. Ensure consistency and efficiency in how prompts are structured and executed
The best Salesforce feature to address these needs is:
✅ Einstein Prompt Builder and Prompt Templates
These allow UC to:
1. Create reusable, standardized prompt templates for both sales and service use cases
2. Incorporate Salesforce data directly into the prompt via merge fields and grounding
3. Ensure that users don't have to manually craft prompts — they just trigger the AI via a button, flow, or automation
📘 Salesforce Reference:
“Use Einstein Prompt Builder to create prompt templates that automate the process of crafting and sending prompts to large language models. Templates ensure consistency and context in responses.”
— Salesforce Help: Prompt Builder Overview
❌ Why the other options are incorrect:
A. Agent Builder and Action: Query Records
❌ Incorrect – This is used for retrieving Salesforce data using agents, not for generating consistent AI-powered messaging or content.
C. Einstein Recommendation Builder
❌ Incorrect – This is used for generating product or content recommendations, not for automating or standardizing the use of prompts with generative AI.
✅ Summary:
To reduce manual prompt entry and ensure consistency when using Generative AI, UC should use Einstein Prompt Builder and Prompt Templates.

---

### **Question 48** *(Topic: AI Agents)*
**Câu hỏi:**
*(Choose 1)*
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

---

### **Question 49** *(Topic: AI Agents)*
**Câu hỏi:**
*(Choose 1)*
What is the role of the large language model (LLM) in understanding intent and executing an Agent Action?

**Các phương án:**
* **A.** Find similar requested topics and provide the actions that need to be executed.
* **B.** Identify the best matching topic and actions and correct order of execution.
* **C.** Determine a user’s topic access and sort actions by priority to be executed.

**Đáp án đúng:** **B. Identify the best matching topic and actions and correct order of execution.**

**Giải thích:**
Comprehensive and Detailed In-Depth Explanation: In Agentforce, the large language model (LLM), powered by the Atlas Reasoning Engine, interprets user requests and drives Agent Actions. Let’s evaluate its role.
Option A: Find similar requested topics and provide the actions that need to be executed. While the LLM can identify similar topics, its role extends beyond merely finding them—it matches intents to specific topics and determines execution. This option understates the LLM’s responsibility for ordering actions, making it incomplete and incorrect.
Option B: Identify the best matching topic and actions and correct order of execution. The LLM analyzes user input to understand intent, matches it to the best-fitting topic (configured in Agent Builder), and selects associated actions. It also determines the correct sequence of execution based on the agent’s plan (e.g., retrieve data before updating a record). This end-to-end process—from intent recognition to action orchestration—is the LLM’s core role in Agentforce, making this the correct answer.
Option C: Determine a user’s topic access and sort actions by priority to be executed. Topic access is governed by Salesforce permissions (e.g., user profiles), not the LLM. While the LLM prioritizes actions within its plan, its primary role is intent matching and execution ordering, not access control, making this incorrect.
Why Option B is Correct: The LLM’s role in identifying topics, selecting actions, and ordering execution is central to Agentforce’s autonomous functionality, as detailed in Salesforce documentation.
Reference:
Salesforce Help - How Agent Actions Work

---

### **Question 50** *(Topic: AI Agents)*
**Câu hỏi:**
*(Choose 1)*
The sales team at a hotel resort would like to generate a guest summary about the guests’ interests and provide recommendations based on their activity preferences captured in each guest profile. They want the summary to be available only on the contact record page. Which AI capability should the team use?

**Các phương án:**
* **A.** Model Builder
* **B.** Agent Builder
* **C.** Prompt Builder

**Đáp án đúng:** **C. Prompt Builder**

**Giải thích:**
Comprehensive and Detailed In-Depth Explanation: The hotel resort team needs an AI-generated guest summary with recommendations, displayed exclusively on the contact record page. Let’s assess the options.
Option A: Model BuilderModel Builder in Salesforce creates custom predictive AI models (e.g., for scoring or classification) using Data Cloud or Einstein Platform data. It’s not designed for generating text summaries or embedding them on record pages, making it incorrect.
Option B: Agent BuilderAgent Builder in Agentforce Studio creates autonomous AI agents for tasks like lead qualification or customer service. While agents can provide summaries, they operate in conversational interfaces (e.g., chat), not as static content on a record page. This doesn’t meet the location-specific requirement, making it incorrect.
Option C: Prompt BuilderEinstein Prompt Builder allows creation of prompt templates that generate text (e.g., summaries, recommendations) using Generative AI. The template can pull data from contact records (e.g., activity preferences) and be embedded as a Lightning component on the contact record page via a Flow or Lightning App Builder. This ensures the summary is available only where specified, meeting the team’s needs perfectly and making it the correct answer.
Why Option C is Correct: Prompt Builder’s ability to generate contextual summaries and integrate them into specific record pages via Lightning components aligns with the team’s requirements, as supported by Salesforce documentation.

---

### **Question 51** *(Topic: AI Agents)*
**Câu hỏi:**
*(Choose 1)*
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

---

### **Question 52** *(Topic: AI Agents)*
**Câu hỏi:**
*(Choose 1)*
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

---

### **Question 53** *(Topic: AI Agents)*
**Câu hỏi:**
*(Choose 1)*
Universal Containers has implemented an agent that answers questions based on Knowledge articles. Which topic and Agent Action will be shown in the Agent Builder?

**Các phương án:**
* **A.** General Q&A topic and Knowledge Article Answers action.
* **B.** General CRM topic and Answers Questions with LLM Action.
* **C.** General FAQ topic and Answers Questions with Knowledge Action.

**Đáp án đúng:** **C. General FAQ topic and Answers Questions with Knowledge Action.**

**Giải thích:**
Comprehensive and Detailed In-Depth Explanation: UC’s agent answers questions using Knowledge articles, configured in Agent Builder. Let’s identify the topic and action.
Option A: General Q&A topic and Knowledge Article Answers action. "General Q&A" is not a standard topic name in Agentforce, and "Knowledge Article Answers" isn’t a predefined action. This lacks specificity and doesn’t match documentation, making it incorrect.
Option B: General CRM topic and Answers Questions with LLM Action. "General CRM" isn’t a default topic, and "Answers Questions with LLM" suggests raw LLM responses, not Knowledge-grounded ones. This doesn’t align with the Knowledge focus, making it incorrect.
Option C: General FAQ topic and Answers Questions with Knowledge Action. In Agent Builder, the "General FAQ" topic is a common default or starting point for question-answering agents. The "Answers Questions with Knowledge" action (sometimes styled as "Answer with Knowledge") is a prebuilt action that retrieves and grounds responses with Knowledge articles. This matches UC’s implementation and is explicitly supported in documentation, making it the correct answer.
Why Option C is Correct: "General FAQ" and "Answers Questions with Knowledge" are the standard topic-action pair for Knowledge-based question answering in Agentforce, per Salesforce resources.
Steps to Configure:
1. In Agent Builder, select the General Q&A topic.
2. Add the Knowledge Article Answers action.
3. Map the action to Knowledge article fields (e.g., title, summary).
This ensures the Agent provides accurate, article-based answers to customer questions.

---

### **Question 54** *(Topic: AI Agents)*
**Câu hỏi:**
*(Choose 1)*
Universal Containers wants to utilize Agentforce for Sales to help sales reps reach their sales quotas by providing AI-generated plans containing guidance and steps for closing deals. Which feature meets this requirement?

**Các phương án:**
* **A.** Create Account Plan
* **B.** Find Similar Deals
* **C.** Create Close Plan

**Đáp án đúng:** **C. Create Close Plan**

**Giải thích:**
Comprehensive and Detailed In-Depth Explanation: Universal Containers (UC) aims to leverage Agentforce for Sales to assist sales reps with AI-generated plans that provide guidance and steps for closing deals. Let’s evaluate the options based on Agentforce for Sales features.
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

---

### **Question 55** *(Topic: AI Agents)*
**Câu hỏi:**
*(Choose 1)*
Universal Containers (UC) currently tracks Leads with a custom object. UC is preparing to implement the Sales Development Representative (SDR) Agent. Which consideration should UC keep in mind?

**Các phương án:**
* **A.** Agentforce SDR only works with the standard Lead object.
* **B.** Agentforce SDR only works on Opportunities.
* **C.** Agentforce SDR only supports custom objects associated with Accounts.

**Đáp án đúng:** **A. Agentforce SDR only works with the standard Lead object.**

**Giải thích:**
Comprehensive and Detailed In-Depth Explanation: Universal Containers (UC) uses a custom object for Leads and plans to implement the Agentforce Sales Development Representative (SDR) Agent. The SDR Agent is a prebuilt, configurable AI agent designed to assist sales teams by qualifying leads and scheduling meetings. Let’s evaluate the options based on its functionality and limitations.
Option A: Agentforce SDR only works with the standard Lead object. Per Salesforce documentation, the Agentforce SDR Agent is specifically designed to interact with the standard Lead object in Salesforce. It includes preconfigured logic to qualify leads, update lead statuses, and schedule meetings, all of which rely on standard Lead fields (e.g., Lead Status, Email, Phone). Since UC tracks leads in a custom object, this is a critical consideration—they would need to migrate data to the standard Lead object or create awork around (e.g., mapping custom object data to Leads) to leverage the SDR Agent effectively. This limitation is accurate and aligns with the SDR Agent’s out-of-the-box capabilities.
Option B: Agentforce SDR only works on Opportunities. The SDR Agent’s primary focus is lead qualification and initial engagement, not opportunity management. Opportunities are handled by other roles (e.g., Account Executives) and potentially other Agentforce agents (e.g., Sales Agent), not the SDR Agent. This option is incorrect, as it misaligns with the SDR Agent’s purpose.
Option C: Agentforce SDR only supports custom objects associated with Accounts. There’s no evidence in Salesforce documentation that the SDR Agent supports custom objects, even those related to Accounts. The SDR Agent is tightly coupled with the standard Lead object and does not natively extend to custom objects, regardless of their relationships. This option is incorrect.
Why Option A is Correct: The Agentforce SDR Agent’s reliance on the standard Lead object is a documented constraint. UC must consider this when planning implementation, potentially requiring data migration or process adjustments to align their custom object with the SDR Agent’s capabilities. This ensures the agent can perform its intended functions, such as lead qualification and meeting scheduling.
Reference:
Salesforce Help - SDR Agent Setup

---

### **Question 56** *(Topic: AI Agents)*
**Câu hỏi:**
*(Choose 1)*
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

---

### **Question 57** *(Topic: AI Agents)*
**Câu hỏi:**
*(Choose 1)*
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

---

### **Question 58** *(Topic: AI Agents)*
**Câu hỏi:**
*(Choose 1)*
Universal Containers (UC) wants to use Generative AI Salesforce functionality to reduce Service Agent handling time by providing recommended replies based on the existing Knowledge articles. On which AI capability should UC train the service agents?

**Các phương án:**
* **A.** Service Replies
* **B.** Case Replies
* **C.** Knowledge Replies

**Đáp án đúng:** **C. Knowledge Replies**

**Giải thích:**
Comprehensive and Detailed In-Depth Explanation: Salesforce Agentforce leverages generative AI to enhance service agent efficiency, particularly through capabilities that generate recommended replies. In this scenario, Universal Containers aims to reduce handling time by providing replies based on existing Knowledge articles, which are a core component of Salesforce Knowledge. The Knowledge Replies capability is specifically designed for this purpose—it uses generative AI to analyze Knowledge articles, match them to the context of a customer inquiry (e.g., a case or chat), and suggest relevant, pre-formulated responses for service agents to use or adapt. This aligns directly with UC’s goal of leveraging existing content to streamline agent workflows.
Option A (Service Replies): While "Service Replies" might sound plausible, it is not a specific, documented capability in Agentforce. It appears to be a generic distractor and does not tie directly to Knowledge articles.
Option B (Case Replies): "Case Replies" is not a recognized AI capability in Agentforce either. While replies can be generated for cases, the focus here is on Knowledge article integration, which points to Knowledge Replies.
Option C (Knowledge Replies): This is the correct capability, as it explicitly connects generative AI with Knowledge articles to produce recommended replies, reducing agent effort and handling time.
Training service agents on Knowledge Replies ensures they can effectively use AI-suggested responses, review them for accuracy, and integrate them into their workflows, fulfilling UC’s objective.
💡 To reduce agent handling time by generating AI-powered responses based on Knowledge Articles, train agents on how to use and leverage Knowledge Replies.
🔗 Reference>
Salesforce Help — Einstein Knowledge Replies
Salesforce Release Notes — Knowledge Replies Overview

---

### **Question 59** *(Topic: AI Agents)*
**Câu hỏi:**
*(Choose 1)*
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

---

### **Question 60** *(Topic: AI Agents)*
**Câu hỏi:**
*(Choose 1)*
Universal Containers (UC) wants to build an Agentforce Service Agent that provides the latest, active, and relevant policy and compliance information to customers. The agent must:
Semantically search HR policies, compliance guidelines, and company procedures. Ensure responses are grounded on published Knowledge. Allow Knowledge updates to be reflected immediately without manual reconfiguration. What should UC do to ensure the agent retrieves the right information?

**Các phương án:**
* **A.** Enable the agent to search all internal records and past customer inquiries.
* **B.** Set up an Agentforce Data Library to store and index policy documents for AI retrieval.
* **C.** Manually add policy responses into the AI model to prevent hallucinations.

**Đáp án đúng:** **B. Set up an Agentforce Data Library to store and index policy documents for AI retrieval.**

**Giải thích:**
Comprehensive and Detailed In-Depth Explanation: UC requires an Agentforce Service Agent to deliver accurate, up-to-date policy and compliance info with specific criteria. Let’s evaluate.
Option A: Enable the agent to search all internal records and past customer inquiries. Searching all records and inquiries risks irrelevant or outdated responses, conflicting with the need for published Knowledge grounding and immediate updates. This lacks specificity, making it incorrect.
Option B: Set up an Agentforce Data Library to store and index policy documents for AI retrieval. The Agentforce Data Library integrates with Salesforce Knowledge, indexing HR policies, compliance guidelines, and procedures for semantic search. It ensures grounding in published Knowledge articles, and updates (e.g., new article versions) are reflected instantly without reconfiguration, as the library syncs with Knowledge automatically. This meets all UC requirements, making it the correct answer.
Option C: Manually add policy responses into the AI model to prevent hallucinations. Manually embedding responses into the model isn’t feasible—Agentforce uses pretrained LLMs, not custom training. It also doesn’t support real-time updates, making this incorrect.
Why Option B is Correct: The Data Library meets all criteria—semantic search, Knowledge grounding, and instant updates—per Salesforce’s recommended approach.
Steps to Implement:
1. Upload policy documents to the Data Library (e.g., PDFs, FAQs).
2. Configure semantic search (Einstein Search) for natural language queries.
3. Ground the Agent’s prompts in the Data Library (e.g., {{DataLibrary.HR_Policies}}).
This ensures trusted, self-updating responses aligned with company standards.

---

### **Question 61** *(Topic: AI Agents)*
**Câu hỏi:**
*(Choose 1)*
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

---

### **Question 62** *(Topic: AI Agents)*
**Câu hỏi:**
*(Choose 1)*
An Agentforce Specialist is tasked with analyzing Agent interactions, looking into user inputs, requests, and queries to identify patterns and trends. What functionality allows the Agentforce Specialist to achieve this?

**Các phương án:**
* **A.** Agent Event Logs dashboard.
* **B.** AI Audit and Feedback Data dashboard.
* **C.** User Utterances dashboard.

**Đáp án đúng:** **C. User Utterances dashboard.**

**Giải thích:**
Comprehensive and Detailed In-Depth Explanation: The task requires analyzing user inputs, requests, and queries to identify patterns and trends in Agentforce interactions. Let’s assess the options based on Agentforce’ s analytics capabilities.
Option A: Agent Event Logs dashboard. Agent Event Logs capture detailed technical events (e.g., API calls, errors, or system-level actions) related to agent operations. While useful for troubleshooting or monitoring system performance, they are not designed to analyze user inputs or conversational trends. This option does not meet the requirement and is incorrect.
Option B: AI Audit and Feedback Data dashboard. There’s no specific "AI Audit and Feedback Data dashboard" in Agentforce documentation. Feedback mechanisms exist (e.g., user feedback on responses), and audit trails may track changes, but no single dashboard combines these for analyzing user queries and trends. This option appears to be a misnomer and is incorrect.
Option C: User Utterances dashboard. The User Utterances dashboard in Agentforce Analytics is specifically designed to analyze user inputs, requests, and queries. It aggregates and visualizes what users are asking the agent, identifying patterns (e.g., common topics) and trends (e.g., rising query types). Specialists can use this to refine agent instructions or topics, making it the perfect tool for this task. This is the correct answer per Salesforce documentation.
Why Option C is Correct: The User Utterances dashboard is tailored for conversational analysis, offering insights into user interactions that align with the specialist’s goal of identifying patterns and trends. It’s a documented feature of Agentforce Analytics for post-deployment optimization.

---

### **Question 63** *(Topic: AI Agents)*
**Câu hỏi:**
*(Choose 1)*
After a successful implementation of Agentforce Sates Agent with sales users. Universal Containers now aims to deploy it to the service team.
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

---

### **Question 64** *(Topic: AI Agents)*
**Câu hỏi:**
*(Choose 1)*
Which use case is best supported by Salesforce Einstein Copilot's capabilities?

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

---

### **Question 65** *(Topic: AI Agents)*
**Câu hỏi:**
*(Choose 1)*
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

---

### **Question 66** *(Topic: AI Agents)*
**Câu hỏi:**
*(Choose 1)*
Universal Containers (UC) wants to enable its sales reps to explore opportunities that are similar to previously won opportunities by entering the utterance, "Show me other opportunities like this one."
How should UC achieve this in Einstein Copilot?

**Các phương án:**
* **A.** Use the standard Copilot action.
* **B.** Create a custom Copilot action calling a flow.
* **C.** Create a custom Copilot action calling an Apex class.

**Đáp án đúng:** **B. Create a custom Copilot action calling a flow.**

**Giải thích:**
UC wants to implement semantic similarity or “find similar records” functionality for Opportunities. Let’s see why Option B is correct:
Why a Custom Action is Needed
1. The utterance “Show me other opportunities like this one” implies:
Fetching opportunities based on similar attributes:
. Industry
. Deal size
. Products
. Close date range
. Win reasons
Possibly even vector similarity search if using embeddings for advanced matching.
2. There’s no standard Copilot action that automatically searches for “similar records.”
Out-of-the-box Copilot actions handle CRUD tasks, summaries, and basic lookups.
More complex logic like finding similar records requires custom logic.
✅ Therefore, a custom Copilot action is needed.
Why Call a Flow
✅ A custom Copilot action calling a Flow is the recommended pattern for:
1. Querying Salesforce data:
Using Get Records to find Opportunities matching similar criteria.
2. Handling business logic declaratively:
Compare fields like Stage, Amount, Products.
3. Returning results:
Passing record data back to the Copilot prompt workspace.
Advantages of using a Flow:
No code required.
Easy to maintain and adjust criteria.
Simple to expose as a Copilot action.
Hence, Option B is the best solution.
Why the other options are incorrect:
Option A (Use standard Copilot action):
No standard action provides “find similar records” logic.
A custom action is necessary for this specific use case.
Option C (Call an Apex class):
Apex could implement this logic.
However, Salesforce best practices recommend using Flows first wherever possible.
Apex should be used only if:
. The logic is too complex for Flow.
. Performance requirements demand custom code.
For most similarity searches, a Flow is sufficient and preferred.
Therefore, the correct approach for UC is:
B. Create a custom Copilot action calling a flow.
🔗 Reference
Salesforce Help — Build Custom Copilot Actions

---

### **Question 67** *(Topic: AI Agents)*
**Câu hỏi:**
*(Choose 1)*
A sales manager is using Agent Assistant to streamline their daily tasks. They ask the agent to Show me a list of my open opportunities.
How does the large language model (LLM) in Agentforce identify and execute the action to show the sales manager a list of open opportunities?

**Các phương án:**
* **A.** The LLM interprets the user's request, generates a plan by identifying the apcMopnete topics and actions, and executes the actions to retrieve and display the open opportunities
* **B.** The LLM uses a static set of rules to match the user's request with predefined topics and actions, bypassing the need for dynamic interpretation and planning.
* **C.** Using a dialog pattern. the LLM matches the user query to the available topic, action and steps then performs the steps for each action, such as retrieving a fast of open opportunities.

**Đáp án đúng:** **A. The LLM interprets the user's request, generates a plan by identifying the apcMopnete topics and actions, and executes the actions to retrieve and display the open opportunities**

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

---

### **Question 68** *(Topic: AI Agents)*
**Câu hỏi:**
*(Choose 1)*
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

---

### **Question 69** *(Topic: AI Agents)*
**Câu hỏi:**
*(Choose 1)*
What is the primary function of the planner service in the Einstein Copilot system?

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

---

### **Question 70** *(Topic: AI Agents)*
**Câu hỏi:**
*(Choose 1)*
Universal Containers is interested in using Call Explorer to quickly gain insights from meetings recorded by its sales team.
What should theAgentforce Specialistbe aware of before enabling this feature?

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

---

### **Question 71** *(Topic: AI Agents)*
**Câu hỏi:**
*(Choose 1)*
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

---

### **Question 72** *(Topic: AI Agents)*
**Câu hỏi:**
*(Choose 1)*
Universal Containers (UC) needs to save agents time with AI-generated case summaries. UC has implemented the Work Summary feature.
What does Einstein consider when generating a summary?

**Các phương án:**
* **A.** Generation is grounded with conversation context, Knowledge articles, and cases.
* **B.** Generation is grounded with existing conversation context only.
* **C.** Generation is grounded with conversation context and Knowledge articles.

**Đáp án đúng:** **A. Generation is grounded with conversation context, Knowledge articles, and cases.**

**Giải thích:**
When Einstein generates a Work Summary for cases, it dynamically grounds the summary in multiple data sources to ensure accuracy and relevance:
Conversation Context
Includes chat/email transcripts between the agent and customer.
Captures key details like customer intent, issues discussed, and resolutions proposed.
Knowledge Articles
References relevant Salesforce Knowledge articles linked to the case.
Ensures summaries align with approved solutions.
Case Data
Pulls structured case details (e.g., status, priority, custom fields).
Provides context like case history or related records (e.g., Account/Contact).
Why Not the Other Options?
B. "Existing conversation context only" → Too limited. Omits critical Knowledge and case data.
C. "Conversation context and Knowledge articles" → Misses structured case data, which is essential for summaries.

---

### **Question 73** *(Topic: AI Agents)*
**Câu hỏi:**
*(Choose 1)*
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

---

### **Question 74** *(Topic: AI Agents)*
**Câu hỏi:**
*(Choose 1)*
Universal Containers recently launched a pilot program to integrate conversational AI into its CRM business operations with Agentforce Agents. How should the Agentforce Specialist monitor Agents’ usability and the assignment of actions?

**Các phương án:**
* **A.** Run a report on the Platform Debug Logs.
* **B.** Query the Agent log data using the Metadata API.
* **C.** Run Agent Analytics.

**Đáp án đúng:** **C. Run Agent Analytics.**

**Giải thích:**
Comprehensive and Detailed In-Depth Explanation: Monitoring the usability and action assignments of Agentforce Agents requires insights into how agents perform, how users interact with them, and how actions are executed within conversations. Salesforce provides Agent Analytics(Option C) as a built-in capability specifically designed for this purpose. Agent Analytics offers dashboards and reports that track metrics such as agent response times, user satisfaction, action invocation frequency, and success rates. This tool allows the Agentforce Specialist to assess usability (e.g., are agents meeting user needs?) and monitor action assignments (e.g., which actions are triggered and how often), providing actionable data to optimize the pilot program.
Option A: Platform Debug Logs are low-level logs for troubleshooting Apex, Flows, or system processes. They don’t provide high-level insights into agent usability or action assignments, making this unsuitable.
Option B: The Metadata API is used for retrieving or deploying metadata (e.g., object definitions), not runtime log data about agent performance. While Agent log data might exist, querying it via Metadata API is not a standard or documented approach for this use case.
Option C: Agent Analytics is the dedicated solution, offering a user-friendly way to monitor conversational AI performance without requiring custom development.
Option C is the correct choice for effectively monitoring Agentforce Agents in a pilot program.

---

### **Question 75** *(Topic: AI Agents)*
**Câu hỏi:**
*(Choose 1)*
Universal Containers’ service team wants to customize the standard case summary response from Agentforce. What should the Agentforce Specialist do to achieve this?

**Các phương án:**
* **A.** Create a custom Record Summary prompt template for the Case object.
* **B.** Summarize the Case with a standard Agent action.
* **C.** Customize the standard Record Summary template for the Case object.

**Đáp án đúng:** **A. Create a custom Record Summary prompt template for the Case object.**

**Giải thích:**
To customize the standard case summary response in AgentForce, the AgentForce Specialist should:
Create a Custom Record Summary Prompt Template
This allows the team to define the exact format, tone, and content of the summary (e.g., include specific fields, exclude irrelevant details, or add branding).
Custom templates override default summaries while leveraging grounding (e.g., {{Case.Description}}).
Why Not the Other Options?
B. "Summarize the Case with a standard Agent action":
Standard actions provide fixed, non-customizable outputs. They won’t meet unique business requirements.
C. "Customize the standard Record Summary template":
Standard templates cannot be edited. You must create a new custom template instead.
Steps to Implement:
. Navigate to Prompt Templates in Setup.
. Select "Record Summary" as the template type.
. Choose the Case object and define the prompt (e.g., "Summarize this case, prioritizing the last 3 comments and status changes.").
. Test and deploy to agents.
This ensures summaries align with team workflows and customer needs.

---

### **Question 76** *(Topic: Prompt Engineering)*
**Câu hỏi:**
*(Choose 1)*
Universal Containers (UC) wants to make a sales proposal and directly use data from multiple unrelated objects (standard and custom) in a prompt template. How should UC accomplish this?

**Các phương án:**
* **A.** Create a prompt template passing in a special custom object that connects the records temporarily.
* **B.** Create a prompt template-triggered flow to access the data from standard and custom objects.
* **C.** Create a Flex template to add resources with standard and custom objects as inputs.
* **D.** Use a Record Snapshot to combine data from unrelated objects into a single prompt.

**Đáp án đúng:** **B. Create a prompt template-triggered flow to access the data from standard and custom objects.**

**Giải thích:**
To combine data from multiple unrelated objects (standard and custom) in a prompt template, Universal Containers (UC) should:
Use a Flow with Prompt Template Integration
Why? Flows can:
Query multiple unrelated objects (e.g., Opportunity, Custom_Product_Spec__c).
Transform/format data (e.g., JSON, concatenated text).
Pass the processed data to the prompt template via merge fields.
Implementation Steps:
Create an autolaunched Flow to:
1. Query records from all required objects.
2. Structure the data (e.g., combine fields into a summary).
3. Call the prompt template with the merged data.
Trigger the Flow via Quick Action or Process Builder.
Why Not the Other Options?
A. "Custom object to connect records":
Overly complex. Requires maintaining a temporary object.
C. "Flex template with resources":
Flex templates don’t directly query objects—they rely on pre-processed inputs.
D. "Record Snapshot":
Snapshots only ground data from a single record, not multiple unrelated objects.
Reference:
Salesforce Help - Flows with Prompt Templates

---

### **Question 77** *(Topic: Prompt Engineering)*
**Câu hỏi:**
*(Choose 1)*
Universal Containers wants to leverage the Record Snapshots grounding feature in a prompt template. What preparations are required?

**Các phương án:**
* **A.** Configure page layout of the master record type.
* **B.** Create a field set for all the fields to be grounded.
* **C.** Enable and configure dynamic form for the object.

**Đáp án đúng:** **B. Create a field set for all the fields to be grounded.**

**Giải thích:**
Record Snapshots grounding in Salesforce's Einstein for Agentforce (or more broadly, for generative AI features in Salesforce) allows AI prompts to include real-time data from Salesforce records. To control which fields are included when grounding a prompt with a record snapshot, you use a field set.
Here's a breakdown of the options:
A. Configure page layout of the master record type
❌ Incorrect – Page layouts control UI, not AI data grounding. They don’t influence what data is used in prompt templates.
B. Create a field set for all the fields to be grounded
✅ Correct – Salesforce uses field sets to define which fields from the record are included in the prompt context. This is a key step when configuring Record Snapshots grounding for prompt templates.
C. Enable and configure dynamic form for the object
❌ Incorrect – Dynamic forms also relate to UI behavior and layout on Lightning pages. They don't control what data is used for AI grounding.

---

### **Question 78** *(Topic: Prompt Engineering)*
**Câu hỏi:**
*(Choose 1)*
Universal Containers (UC) is creating a new custom prompt template to populate a field with generated output. UC enabled the Einstein Trust Layer to ensure AI Audit data is captured and monitored for adoption and possible enhancements. Which prompt template type should UC use and which consideration should UC review?

**Các phương án:**
* **A.** Field Generation, and that Dynamic Fields is enabled
* **B.** Field Generation, and that Dynamic Forms is enabled
* **C.** Flex, and that Dynamic Fields is enabled

**Đáp án đúng:** **A. Field Generation, and that Dynamic Fields is enabled**

**Giải thích:**
Comprehensive and Detailed In-Depth Explanation: Salesforce Agentforce provides various prompt template types to support AI-driven tasks, such as generating text or populating fields. In this case, UC needs a custom prompt template to populate a field with generated output, which directly aligns with the Field Generation prompt template type. This type is designed to use generative AI to create field values (e.g., summaries, descriptions) based on input data or prompts, making it the ideal choice for UC’s requirement.
Additionally, UC has enabled the Einstein Trust Layer, a governance framework that ensures AI outputs are safe, explainable, and auditable, capturing AI Audit data for monitoring adoption and identifying improvement areas. The consideration UC should review is whether Dynamic Fields is enabled. Dynamic Fields allow the prompt template to incorporate variable data from Salesforce records (e.g., case details, customer info) into the prompt, ensuring the generated output is contextually relevant to each record. This is critical for field population tasks, as static prompts wouldn’t adapt to record-specific needs. The Einstein Trust Layer further benefits from this, as it can track how dynamic inputs influence outputs for audit purposes.
Option A: Correct. "Field Generation" matches the use case, and "Dynamic Fields" is a key consideration to ensure flexibility and auditability with the Trust Layer.
Option B: "Field Generation" is correct, but "Dynamic Forms" is unrelated. Dynamic Forms is a UI feature for customizing page layouts, not a prompt template setting, making this option incorrect.
Option C: "Flex" templates are more general-purpose and not specifically tailored for field population tasks. While Dynamic Fields could apply, Field Generation is the better fit for UC’s stated goal.
Option A is the best choice, as it pairs the appropriate template type (Field Generation) with a relevant consideration (Dynamic Fields) for UC’s scenario with the Einstein Trust Layer.

---

### **Question 79** *(Topic: Prompt Engineering)*
**Câu hỏi:**
*(Choose 1)*
An Al Specialist is tasked with creating a prompt template for a sales team. The template needs to generate a summary of all related opportunities for a given Account.
Which grounding technique should the Al Specialist use to include data from the related list of opportunities in the prompt template?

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

---

### **Question 80** *(Topic: Prompt Engineering)*
**Câu hỏi:**
*(Choose 1)*
Universal Containers aims to streamline the sales team's daily tasks by using AI.
When considering these new workflows, which improvement requires the use of Prompt Builder?

**Các phương án:**
* **A.** Populate an Al-generated time-to close estimation to opportunities
* **B.** Populate an AI generated summary field for sales contracts.
* **C.** Populate an Al generated lead score for new leads.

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

---

### **Question 81** *(Topic: Prompt Engineering)*
**Câu hỏi:**
*(Choose 1)*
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

---

### **Question 82** *(Topic: Prompt Engineering)*
**Câu hỏi:**
*(Choose 1)*
Universal Containers has seen a high adoption rate of a new feature that uses generative AI to populate a summary field of a custom object, Competitor Analysis. All sales users have the same profile but one user cannot see the generative AlI-enabled field icon next to the summary
field.
What is the most likely cause of the issue?

**Các phương án:**
* **A.** The user does not have the Prompt Template User permission set assigned.
* **B.** The prompt template associated with summary field is not activated for that user.
* **C.** The user does not have the field Generative AI User permission set assigned.

**Đáp án đúng:** **C. The user does not have the field Generative AI User permission set assigned.**

**Giải thích:**
In Salesforce, Generative AI capabilities are controlled by specific permission sets. To use features such as generating summaries with AI, users need to have the correct permission sets that allow access to these functionalities.
Generative AI User Permission Set: This is a key permission set required to enable the generative AI capabilities for a user. In this case, the missing Generative AI User permission set prevents the user from seeing the generative AI-enabled field icon. Without this permission, the generative AI feature in the Competitor Analysis custom object won't be accessible.
Why not A?
The Prompt Template User permission set relates specifically to users who need access to prompt templates for interacting with Einstein GPT, but it's not directly related to the visibility of AI- enabled field icons.
Why not B?
While a prompt template might need to be activated, this is not the primary issue here. The question states that other users with the same profile can see the icon, so the problem is more likely to be permissions-based for this particular user.
For more detailed information, you can review Salesforce documentation on permission sets related to AI capabilities at Salesforce AI Documentation and Einstein GPT permissioning guidelines.

---

### **Question 83** *(Topic: Prompt Engineering)*
**Câu hỏi:**
*(Choose 1)*
Universal Containers (UC) recently rolled out Einstein Generative AI capabilities and has created a custom prompt to summarize case records. Users have reported that the case summaries generated are not returning the appropriate information. What is a possible explanation for the poor prompt performance?

**Các phương án:**
* **A.** The prompt template version is incompatible with the chosen LLM.
* **B.** The data being used for grounding is incorrect or incomplete.
* **C.** The Einstein Trust Layer is incorrectly configured.

**Đáp án đúng:** **B. The data being used for grounding is incorrect or incomplete.**

**Giải thích:**
Comprehensive and Detailed In-Depth Explanation: UC’s custom prompt for summarizing case records is underperforming, and we need to identify a likely cause. Let’s evaluate the options based on Agentforce and Einstein Generative AI mechanics.
Option A: The prompt template version is incompatible with the chosen LLM.Prompt templates in Agentforce are designed to work with the Atlas Reasoning Engine, which abstracts the underlying large language model (LLM). Salesforce manages compatibility between prompt templates and LLMs, and there’s no user-facing versioning that directly ties to LLM compatibility. This option is unlikely and not a common issue per documentation.
Option B: The data being used for grounding is incorrect or incomplete. Grounding is the process of providing context (e.g., case record data) to the AI via prompt templates. If the grounding data— sourced from Record Snapshots, Data Cloud, or other integrations—is incorrect (e.g., wrong fields mapped) or incomplete (e.g., missing key case details), the summaries will be inaccurate. For example, if the prompt relies on Case. Subject but the field is empty or not included, the output will miss critical information. This is a frequent cause of poor performance in generative AI and aligns with Salesforce troubleshooting guidance, making it the correct answer.
Option C: The Einstein Trust Layer is incorrectly configured. The Einstein Trust Layer enforces guardrails (e.g., toxicity filtering, data masking) to ensure safe and compliant AI outputs.
Misconfiguration might block content or alter tone, but it’s unlikely to cause summaries to lack appropriate information unless specific fields are masked unnecessarily. This is less probable than grounding issues and not a primary explanation here.
Why Option B is Correct: Incorrect or incomplete grounding data is a well-documented reason for subpar AI outputs in Agentforce. It directly affects the quality of case summaries, and specialists are advised to verify grounding sources (e.g., field mappings, Data Cloud queries) when troubleshooting, as per official guidelines.
🔗 Reference
Salesforce Help — Grounding Prompt Templates with Record Snapshots

---

### **Question 84** *(Topic: Prompt Engineering)*
**Câu hỏi:**
*(Choose 1)*
Which configuration must An Agentforce complete for users to access generative Al-enabled fields in the Salesforce mobile app?

**Các phương án:**
* **A.** Enable Mobile Generative AI.
* **B.** Enable Mobile Prompt Responses.
* **C.** Enable Dynamic Forms on Mobile.

**Đáp án đúng:** **C. Enable Dynamic Forms on Mobile.**

**Giải thích:**
✅ Why C. Enable Dynamic Forms on Mobile is correct
For generative AI–enabled fields (like Agentforce responses, prompts, etc.) to be available in the Salesforce mobile app, those fields must actually render on the mobile record page.
Salesforce does this by using Dynamic Forms on Mobile:
1. Generative AI fields are usually dynamic, configurable fields on Lightning record pages.
2. When you enable “Dynamic Forms on Mobile” for that Lightning record page, Salesforce allows those dynamic field sections (including AI-enabled ones) to appear in the Salesforce mobile app.
3. Without Dynamic Forms on Mobile, the page layout used on desktop may not behave the same way on mobile, and the generative AI-enabled fields won’t be accessible to the user in the app.
So the key idea:
To see AI-enabled fields on mobile, you must let Dynamic Forms render on mobile → hence C.
❌ Why A. Enable Mobile Generative AI is wrong
. There is no standard Salesforce setup feature literally named “Mobile Generative AI”.
. Salesforce enables generative AI (Agentforce, Einstein features, etc.) through other settings: permissions, Einstein/Agentforce setup, enabling specific features, assigning permission sets, and configuring pages.
. Since “Enable Mobile Generative AI” is not a real config toggle, it’s a distractor.
❌ Why B. Enable Mobile Prompt Responses is wrong
Similarly:
1. There is no setup option called “Mobile Prompt Responses”.
2. “Prompt responses” describes what generative AI does (responding to prompts), but not an actual Salesforce mobile config setting.
3. Access to prompt-based AI features in mobile is controlled by:
. Permissions / licenses
. Enabling the feature org-wide
. Page configuration (Dynamic Forms on Mobile) to show the AI-enabled fields
So B is just a plausible-sounding name, but not a real configuration item you can enable in Setup.

---

### **Question 85** *(Topic: Prompt Engineering)*
**Câu hỏi:**
*(Choose 1)*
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

---

### **Question 86** *(Topic: Prompt Engineering)*
**Câu hỏi:**
*(Choose 1)*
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

---

### **Question 87** *(Topic: Prompt Engineering)*
**Câu hỏi:**
*(Choose 1)*
Universal Containers wants support agents to use Agentforce to ask questions about its product tutorials and product guides.
What should the Agentforce Specialist do to meet this requirement?

**Các phương án:**
* **A.** Create a prompt template for product tutorials and guides.
* **B.** Add an Answer Questions custom field in the product object for tutorial instructions.
* **C.** Publish product tutorials and guides as Knowledge articles.

**Đáp án đúng:** **C. Publish product tutorials and guides as Knowledge articles.**

**Giải thích:**
Context of the Question Universal Containers (UC) wants its support agents to use Agentforce to ask questions about product tutorials and product guides. Agentforce typically references knowledge sources to provide accurate and contextual responses.
Why Knowledge Articles?
Centralized Repository: Publishing product tutorials and guides as Knowledge articles in Salesforce ensures that the information is readily available and searchable by Agentforce.
AI Integration: Salesforce’s AI solutions, including Agentforce, can often be configured to pull content directly from Salesforce Knowledge articles, giving users on-demand answers without manual data duplication.
Maintenance & Updates: Storing content in Salesforce Knowledge simplifies content updates, versioning, and user permissions.
Why Not the Other Options?
Option A (Create a Prompt Template): Creating a prompt template alone does not solve how the underlying content (tutorials, guides) is stored or accessed by Agentforce. Prompt templates shape the queries/responses but do not provide the knowledge base.
Option B (Add an Answer Questions Custom Field): A single field on the product object is insufficient for the depth of information found in tutorials and guides. It also lacks the robust search and user-friendly interface that Knowledge articles provide.
Conclusion To ensure Agentforce can effectively retrieve and deliver accurate information about products, publishing product tutorials and guides as Knowledge articles is the recommended approach.
Salesforce Agentforce Specialist References & Documents Salesforce Documentation: Set Up Salesforce Knowledge Discusses how to publish articles for easy access by AI-driven assistants and support teams.
Salesforce Agentforce Specialist Study Guide Explains best practices for feeding knowledge sources to generative AI and Agentforce.

---

### **Question 88** *(Topic: Prompt Engineering)*
**Câu hỏi:**
*(Choose 1)*
An Agentforce wants to include data from the response of external service invocation (REST API callout) into the prompt template.
How should the Agentforce Specialist meet this requirement?

**Các phương án:**
* **A.** Convert the JSON to an XML merge field.
* **B.** Use External Service Record merge fields.
* **C.** Use “Add Prompt Instructions” flow element.

**Đáp án đúng:** **B. Use External Service Record merge fields.**

**Giải thích:**
To include external REST API response data in a Prompt Template, the External Service Record merge fields feature is the correct approach. Here’s why:
External Service Record Merge Fields
When you configure an External Service in Salesforce (via Named Credentials + OpenAPI spec), the response data can be directly referenced in Prompt Templates using merge fields like:
{{ExternalService.MyAPIResponse.Data}}
This dynamically injects the API response into the prompt without manual JSON parsing.
Why Not the Other Options?
A. Convert JSON to XML merge fields:
Unnecessary complexity. Salesforce supports native JSON parsing via External Services, eliminating the need for manual conversion.
C. "Add Prompt Instructions" flow element:
This is used to statically add instructions to a prompt (e.g., rules for AI behavior), not to inject dynamic API data.

---

### **Question 89** *(Topic: Prompt Engineering)*
**Câu hỏi:**
*(Choose 1)*
How does Secure Data Retrieval ensure that only authorized users can access necessary Salesforce data for dynamic grounding?

**Các phương án:**
* **A.** Retrieves Salesforce data based on the 'Run As" users permissions.
* **B.** Retrieves Salesforce data based on the user’s permissions executing the prompt.
* **C.** Retrieves Salesforces data based on the Prompt template's object permissions.

**Đáp án đúng:** **B. Retrieves Salesforce data based on the user’s permissions executing the prompt.**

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

---

### **Question 90** *(Topic: Prompt Engineering)*
**Câu hỏi:**
*(Choose 1)*
Universal Containers is rolling out a new generative AI initiative.
Which Prompt Builder limitations should the Agentforce Specialist be aware of?

**Các phương án:**
* **A.** Rich text area fields are only supported in Flex template types.
* **B.** Creations or updates to the prompt templates are not recorded in the Setup Audit Trail.
* **C.** Custom objects are supported only for Flex template types.

**Đáp án đúng:** **C. Custom objects are supported only for Flex template types.**

**Giải thích:**
ThePrompt Builder in Salesforce has some specific limitations, one of which is that custom objects are supported only for Flex template types. This means that users must rely on Flex templates to integrate custom objects into their prompts.
Option A: While rich text area fields have certain restrictions, this does not pertain to the core limitation of integrating custom objects.
Option B: Updates and creations for prompt templates are indeed recorded in the Setup Audit Trail, so this statement is incorrect.
Option C: This is the correct answer as it reflects a documented limitation of the Prompt Builder.

---

### **Question 91** *(Topic: Prompt Engineering)*
**Câu hỏi:**
*(Choose 1)*
An Agentforce at Universal Containers is working on a prompt template to generate personalized emails for product demonstration requests from customers. It is important for the Al-generated email to adhere strictly to the guidelines, using only associated opportunity information, and to encourage the recipient to take the desired action.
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

---

### **Question 92** *(Topic: Prompt Engineering)*
**Câu hỏi:**
*(Choose 1)*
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

---
