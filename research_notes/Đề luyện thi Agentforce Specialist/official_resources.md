# Official Salesforce Resources: Salesforce Certified Agentforce Specialist (AI-201)

Research date: 2026-11-30. I checked the main facts live on the official pages: the Trailhead Academy page, the exam guide on Salesforce Help, Trailhead credential pages and the Agentblazer page. Those pages render with JavaScript, so I read them in a browser. Anything from third-party sites is labeled.

## 1. Exam format, fees, delivery, prerequisites, outline, and history

### Takeaway
AI-201 has 60 scored multiple-choice questions plus up to 5 unscored ones. You get 105 minutes and need 72% to pass. It costs USD 200 (JPY 30,000), and a retake costs USD 100 (JPY 15,000), plus applicable taxes. You can take it at a testing center or online with a proctor, and there is no prerequisite. The current outline has six sections, with AI Agents the largest at 35%. The official guide still says questions align to the Spring '26 release, even though Winter '27 is the current release.

### Cited Findings
**Official Trailhead Academy product page (checked live 2026-11-30)** — [Trailhead Academy AI-201](https://trailheadacademy.salesforce.com/certificate/exam-agentforce-specialist---AI-201)
- Title is "Salesforce Certified Agentforce Specialist", with exam slug `exam-agentforce-specialist---AI-201`. Role: Administrator. Level: Intermediate.
- Languages listed: English, Japanese, French, Spanish. The exam guide lists only English, French and Japanese. See the conflict note below.
- Price: $200.00 / ¥30,000. Retake: USD 100 / JPY 15,000, plus applicable taxes. Prerequisite: None.
- Content: "60 multiple-choice questions and up to five unscored questions". Time: 105 minutes.
- Skills tagged on the page: "Data Governance, Ethics, and Privacy" and "Generative Artificial Intelligence".
- Related or recommended certifications: [Platform Administrator (Plat-Admn-201)](https://trailheadacademy.salesforce.com/certificate/exam-platform-admin---Plat-Admn-201) and [Platform App Builder (Plat-Admn-202)](https://trailheadacademy.salesforce.com/certificate/exam-app-builder---Plat-Admn-202).
- Operational notice shown on the page as a banner: from Dec 7, 2026 12:00 a.m. PT to Dec 9, 2026 11:59 p.m. PT, Salesforce exams can't be scheduled or launched during the move to Winter '27, and exam results will be delayed. This matters for anyone booking in early December 2026.
- Resources linked from the page:
  - [How to Schedule an Online-Proctored Certification Exam (video)](https://salesforce.vidyard.com/watch/aJGzQ7ghEM5Xu7oP3ACsqT)
  - [Schedule a Salesforce Certification Exam](https://trailhead.salesforce.com/en/help?article=Scheduling-an-Exam)
  - [Certification Voucher Policies FAQ](https://trailhead.salesforce.com/en/help?article=Certification-Voucher-Policies-FAQ)
  - [Certification Program Agreement and Code of Conduct](https://trailhead.salesforce.com/en/help?article=User-Agreement)
  - [Program Terms for Learning and Credential Programs](https://www.salesforce.com/company/legal/program-terms-for-learning-and-credential-programs/)

**Official exam guide (checked live 2026-11-30).** The "Get Exam Guide" button opens [trailhead.salesforce.com/help?article=Salesforce-Certified-Agentforce-Specialist-Exam-Guide](https://trailhead.salesforce.com/help?article=Salesforce-Certified-Agentforce-Specialist-Exam-Guide), which redirects to [Salesforce Help article 005298924](https://help.salesforce.com/s/articleView?id=005298924&type=1).
- Content: 60 multiple-choice questions plus up to 5 unscored. Time: 105 min. **Passing score: 72%.** Version: "Exam questions align to the Spring '26 release."
- Fees: registration USD 200 / JPY 30,000, retake USD 100 / JPY 15,000, plus applicable taxes.
- Delivery: proctored onsite at a testing center or online-proctored. No hard-copy or online reference materials are allowed. Prerequisite: None. Languages: English, French, Japanese.
- Audience: the exam is for people who design and implement prompt templates and agents, including admins, developers and architects. It covers configuring Prompt Builder for grounding, using Data 360 for retrieval, and managing the agent lifecycle from testing to production. The typical candidate has about 1 year of Salesforce platform configuration experience, including Data 360, plus hands-on work in Agentforce Agent Builder, Prompt Builder and Agentforce Testing Center.
- Listed candidate skills include:
  - Engineering agents with next-generation authoring (NGA)
  - Managing the agent and prompt template lifecycle
  - Grounding with Data 360 (chunking, indexing, retrievers)
  - Applying the Trust Layer and model-access governance
  - Orchestrating with MCP and Agent-to-Agent (A2A)
  - Choosing multi-agent architectures
- Out of scope: LLM fine-tuning, coding in Apex or Python, transformer architecture, ROI or white-space analysis, and Marketing Cloud, Heroku, Agentforce Commerce, MuleSoft, Tableau, Slack, Quip and Industry solutions.
- **Exam outline (current, as published):**
  - **Prompt Engineering: 20%**
    - When to use Prompt Builder
    - Access controls on prompt templates
    - Template types such as field generation and flex
    - Grounding techniques
    - How templates are created, activated and executed
    - Best practices for writing prompts
    - Trust Layer security and privacy features
    - Managing or preventing access to specific models
  - **Data 360 Fundamentals: 20%**
    - Agentforce Data Library considerations
    - Chunking, indexing and retrievers
  - **AI Agents: 35%**
    - How an agent works and the building blocks of Agent Script
    - Hybrid reasoning, and how Agent Script works in Canvas and Script View
    - Deterministic behavior through filters, variables and template expressions
    - Standard and custom topics and actions
    - Channels: digital experience, email, voice, Slack
    - The security context the agent runs in
    - Employee agents vs Service agents
    - When to use the Agent API
  - **Testing, Deployment, and Maintenance: 10%**
    - Testing with Testing Center, and how its evaluations work
    - Deploying agents and templates from sandbox to production
  - **Governance and Observability: 10%**
    - Managing and monitoring agents
    - Agent analytics and optimization
  - **Multi-Agent Orchestration: 5%**
    - When a multi-agent architecture is appropriate
    - Purpose of MCP and A2A
- Recommended training listed in the guide: "Earn Agentblazer Status." Platform Administrator and Platform App Builder are recommended but not required.
- Maintenance: complete the Agentforce Specialist certification maintenance module on Trailhead once a year, or the certification expires.

**Legacy credential page:** [trailhead.salesforce.com/credentials/agentforcespecialist](https://trailhead.salesforce.com/credentials/agentforcespecialist) now shows a short description and a "See New Experience" link to the Trailhead Academy page. Its "Study & Prepare" card ("Trail - Salesforce Trailhead") had no working link when I checked.

**History and earlier versions (OUTDATED information to be aware of):**
- The credential was first called "Salesforce Certified AI Specialist" ([trailhead.salesforce.com/credentials/aispecialist](https://trailhead.salesforce.com/credentials/aispecialist), still linked from the Agentblazer page). A Udemy course listing says it was renamed Agentforce Specialist in March 2025 and existing holders were converted automatically. That is a third-party claim: [Udemy listing](https://www.udemy.com/course/agentforce-specialist-ai-201-5-practice-tests/).
- **OUTDATED:** The 2024 Salesforce Admins blog covered the AI Specialist exam with different objectives, such as Prompt Engineering at 30%: [admin.salesforce.com 2024 post](https://admin.salesforce.com/blog/2024/prepare-for-the-salesforce-ai-specialist-exam-and-agentforce).
- **OUTDATED, intermediate version:** Salesforce Ben (published Jan 18, 2026, updated Apr 28, 2026) gave a five-section outline: AI Agents 35%, Prompt Engineering 20%, Data Cloud for Agentforce 20%, Development Lifecycle 20%, Multi-Agent Interoperability 5%. It also gave a 73% passing score. The live guide now says 72% and has six sections. In the current guide, "Development Lifecycle 20%" became "Testing, Deployment, and Maintenance 10%" plus "Governance and Observability 10%", and "Data Cloud" became "Data 360": [Salesforce Ben](https://www.salesforceben.com/salesforce-agentforce-specialist-certification/).
- **OUTDATED promotion:** Search results show an older Trailhead page offering a free first attempt through the end of 2025. That offer has expired. It was found via search on the [Trailhead cert prep module](https://trailhead.salesforce.com/content/learn/modules/cert-prep-agentforce-specialist), which now returns 404.
- Some third-party sites still give unrelated or older formats, such as 40 questions, 70 minutes and 63%, or four 25% domains labeled "Summer '26". These do not match the official guide and should be ignored. Example aggregators: [certifyforce](https://www.certifyforce.com/blog/agentforce-specialist-certification-guide), [trailblazeprep](https://www.trailblazeprep.com/agentforce-specialist-study-guide).

### Inferences
- The six-section outline is the authoritative one as of November 2026. Most of the change from the early-2026 outline is a split of "Development Lifecycle" into testing/deployment and governance/observability. There is also new emphasis on Agent Script, NGA, hybrid reasoning, Canvas/Script View, MCP and A2A.
- The guide still pins questions to Spring '26 while the platform is moving to Winter '27. The outline or version note may change after the Dec 7–9, 2026 Winter '27 transition.
- I did not find an official "AI-201 replaced X" announcement. The exam code AI-201 appears on the Trailhead Academy URL, and the older "aispecialist" credential slug still exists, which suggests a continuation and rename rather than a brand-new exam.

### Gaps
- No official dated changelog for when the outline moved from five to six sections.
- Language conflict: the Trailhead Academy page lists Spanish, but the exam guide does not.
- No official press note on the AI Specialist to Agentforce Specialist rename date. The March 2025 date comes only from a third party.

## 2. Official practice tests

### Takeaway
I found no official Salesforce practice exam for AI-201. Neither the Trailhead Academy exam page nor the exam guide lists or links one, and the related Trailhead Academy catalog pages I checked showed no practice-test product.

### Cited Findings
- The [Trailhead Academy AI-201 page](https://trailheadacademy.salesforce.com/certificate/exam-agentforce-specialist---AI-201) lists only the registration fee, retake fee, scheduling and policy articles, and Agentblazer Status. It has no practice exam.
- The [official exam guide](https://help.salesforce.com/s/articleView?id=005298924&type=1) "Recommended Training and Resources" section lists only Agentblazer Status, the recommended certifications and Salesforce Help documentation. It does not mention a practice test or sample questions.
- One third-party guide mentions an "official $20 practice exam" on Trailhead Credentials. I could not confirm this on any Salesforce page, so treat it as unverified, probably a leftover from the old Webassessor-era practice tests: [salesforcedictionary.com](https://salesforcedictionary.com/how-to/agentforce-specialist-certification).
- Most "AI-201 practice test" results are third-party sites such as Udemy, Coursera, certshield and examcert. One Udemy course states it is not affiliated with Salesforce: [Udemy](https://www.udemy.com/course/salesforce-certified-agentforce-specialist-practice-tests).

### Inferences
- The only free official way to self-check is the Trailhead module quizzes and hands-on challenges in the Agentblazer trails. There are no official mock exams.

### Gaps
- I could not search the full Trailhead Academy catalog by keyword, because the search hash did not filter the results.

## 3. Official prep resources: Trailmix/trails, sample questions, superbadges, Trailhead Academy courses, Cert Days, community

### Takeaway
Salesforce now points AI-201 candidates to **Agentblazer Status**: three 2026 trails called Champion, Innovator and Legend. Legend includes "Earn the Agentforce certification". The older "Cert Prep: Agentforce Specialist" Trailhead module and the "Cert Days" page both return 404 now. I found no official sample questions and no AI-201-specific superbadge. Trailhead Academy runs paid instructor-led Agentforce classes but has no dedicated AI-201 prep class that I could find.

### Cited Findings
**Agentblazer Status (official recommended prep)** — [trailhead.salesforce.com/agentblazer](https://trailhead.salesforce.com/agentblazer). I checked it live.
- Level 1, Champion 2026 (foundations, build an agent, use cases): [Become an Agentblazer Champion 2026 trail](https://trailhead.salesforce.com/content/learn/trails/become-an-agentblazer-champion-2026)
- Level 2, Innovator 2026 (build sales and service agents, lead AI initiatives): [Become an Agentblazer Innovator 2026 trail](https://trailhead.salesforce.com/content/learn/trails/become-an-agentblazer-innovator-2026)
- Level 3, Legend 2026 ("Manage the full agent lifecycle", "Build advanced customizations", "Earn the Agentforce certification"): [Become an Agentblazer Legend 2026 trail](https://trailhead.salesforce.com/content/learn/trails/become-an-agentblazer-legend-2026)
- Statuses renew every year, and new modules are added through the year.

**Retired official prep content (OUTDATED, now 404 when checked 2026-11-30):**
- [Cert Prep: Agentforce Specialist module](https://trailhead.salesforce.com/content/learn/modules/cert-prep-agentforce-specialist) and its unit [Get Started with Salesforce Agentforce Specialist Certification Prep](https://trailhead.salesforce.com/content/learn/modules/cert-prep-agentforce-specialist/get-started-with-salesforce-agentforce-specialist-certification-prep) both return HTTP 404. Earlier search snippets described it as a free module of about 55 minutes with units per exam section, for example [Review AI Agents](https://trailhead.salesforce.com/content/learn/modules/cert-prep-agentforce-specialist/review-ai-agents).
- [Cert Days page](https://trailhead.salesforce.com/credentials/cert-days) returns 404. Old snippets tied it to TDX on March 5–6 of an earlier year.
- The "Agentforce Days" two-part webinar included a 2-hour "Certification prep for AI Specialist" session. It uses the old name and is likely outdated: [cloud.mail.salesforce.com/agentforce-days](https://cloud.mail.salesforce.com/agentforce-days).
- Salesforce 360 blog on AI certification (older): [salesforce.com/blog/ai-certification](https://www.salesforce.com/blog/ai-certification/).

**Trailhead Academy instructor-led classes** (paid, not AI-201-specific). These came from the [Agentforce product listing](https://trailheadacademy.salesforce.com/products/agentforce#f-products=Agentforce), checked live:
- [Agentforce Observability – AGT505](https://trailheadacademy.salesforce.com/classes/agt505-agentforce-observability---agt505), which maps to the Governance & Observability section
- [Activate Enterprise Knowledge for Agentforce with Data 360 – SDC017](https://trailheadacademy.salesforce.com/classes/sdc017-activate-enterprise-knowledge-for-agentforce-with-data-360---sdc017), which maps to the Data 360 section
- Japanese and Korean workshops:
  - Prompt Builder: [AFS001J](https://trailheadacademy.salesforce.com/classes/afs001j-get-started-with-prompt-builder)
  - Service Agent: [AFS002J](https://trailheadacademy.salesforce.com/classes/afs002j-get-started-with-agentforce-for-service)
  - RAG: [AFS003J](https://trailheadacademy.salesforce.com/classes/afs003j-elevate-agentforce-for-service-with-rag--afs003-)
  - New Agentforce Builder / Agent Script: [AFS010J](https://trailheadacademy.salesforce.com/classes/afs010j-get-started-with-agent-script-to-create-a-service-agent---afs010j)
  - Agentforce basics: [AFS201J](https://trailheadacademy.salesforce.com/classes/afs201j-build-agentic-experiences-using-agentforce)
  - Employee Agent: [AGT402J](https://trailheadacademy.salesforce.com/classes/agt402j-employee-agent-activation-workshop---agt402j)

**Other official links:**
- Certification overview: [trailheadacademy.salesforce.com/certification-overview](https://trailheadacademy.salesforce.com/certification-overview)
- Maintenance trail: [Maintain Your Salesforce Certifications](https://trailhead.salesforce.com/content/learn/trails/maintain-your-salesforce-certifications)
- Maintenance schedule: [Certification Release Maintenance Schedule](https://trailhead.salesforce.com/help?article=Certification-Release-Maintenance-Schedule)
- An older maintenance module example: [Agentforce Specialist Certification Maintenance (Summer '25)](https://trailhead.salesforce.com/content/learn/modules/agentforce-specialist-certification-maintenance-summer-25). It shows the maintenance-module naming pattern but is outdated.
- Hands-on practice org: [Developer Edition signup](https://www.salesforce.com/form/developer-signup/?d=pb)
- Agentforce Testing Center docs (Help): [ai.agent_testing_center](https://help.salesforce.com/s/articleView?id=ai.agent_testing_center.htm&language=en_US&type=5), cited by [Salesforce Ben](https://www.salesforceben.com/salesforce-agentforce-specialist-certification/)

**Community:**
- Trailblazer Community: [feed](https://trailhead.salesforce.com/trailblazer-community/feed) and [groups](https://trailhead.salesforce.com/trailblazer-community/groups). The Trailblazer Community in Slack is in Open Beta, per the banner on Trailhead pages.
- A community post recommends the "Get Ready for Agentforce" trail, "Design and Implement AI Agents with Agentforce", and "Agentforce for Admins", plus the exam guide. This is user-generated, so verify it: [Trailblazer Community post](https://trailhead.salesforce.com/trailblazer-community/feed/0D5KX00000mlhw70AA).
- A non-Salesforce study group, "Trailblazer Chain: Agentforce Specialist Training", was held December 2025: [slackcommunity.com](https://slackcommunity.com/events/details/slack-delhi-presents-trailblazer-chain-agentforce-specialist-training-day-2/).

### Inferences
- Salesforce has consolidated official AI-201 prep into Agentblazer Status (Legend especially) plus the exam guide. The standalone Cert Prep module appears to be retired.
- For a practice-question product, the useful "official" mapping is the exam guide outline, which has six sections and bullet-level objectives.

### Gaps
- No official sample questions were found anywhere.
- No AI-201-specific superbadge was found. Search results mention superbadges as a prerequisite, but that contradicts the official "Prerequisite: None".
- I did not find an official 2026 Trailmix titled "Prepare for Your Agentforce Specialist Credential". It may exist but is not linked from the exam page or the guide.
- I found no current Certification Days or official cert-prep webinar schedule for late 2026.
- I did not verify the module lists inside each Agentblazer 2026 trail.
