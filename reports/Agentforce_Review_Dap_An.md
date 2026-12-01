# Rà soát đáp án và giải thích — bộ câu hỏi Agentforce Specialist (AI-201)

**Ngày rà soát:** 01/12/2026
**Phạm vi:** 8 file trong `agentforce/` (DumpsPedia–DumpsPedia (bản 2)), tổng **477 câu**. Sau khi gộp các câu trùng nhau giữa các nguồn còn khoảng **253 câu khác nhau**.
**Cách làm:** đọc toàn bộ câu hỏi, phương án, đáp án và giải thích; so sánh chéo đáp án giữa các nguồn có cùng câu; đối chiếu những câu còn nghi vấn với tài liệu công khai của Salesforce (Help, Developer Docs, Trailhead).

> Mức tin cậy: **Cao** = khớp tài liệu Salesforce hoặc tự mâu thuẫn rõ ràng trong file. **Trung bình** = theo kiến thức sản phẩm và đồng thuận của đa số nguồn, chưa tìm được câu chữ chính thức. **Thấp** = không xác minh được, chỉ nêu để bạn lưu ý.

## Danh sách nguồn

| Nguồn | Link |
|---|---|
| DumpsPedia | [https://www.dumpspedia.com/agentforce-specialist-salesforce-certified-agentforce-specialist-ai-201-dumps.html](https://www.dumpspedia.com/agentforce-specialist-salesforce-certified-agentforce-specialist-ai-201-dumps.html) |
| P2PExams – Riley | [https://www.p2pexams.com/free-questions/free-salesforce-certified-agentforce-specialist-ai-201-practice-questions-by-riley.pdf](https://www.p2pexams.com/free-questions/free-salesforce-certified-agentforce-specialist-ai-201-practice-questions-by-riley.pdf) |
| P2PExams – Ramirez | [https://www.p2pexams.com/free-questions/salesforce-certified-agentforce-specialist-ai-201-mock-exam-by-ramirez.pdf](https://www.p2pexams.com/free-questions/salesforce-certified-agentforce-specialist-ai-201-mock-exam-by-ramirez.pdf) |
| P2PExams – Peck | [https://www.p2pexams.com/free/real-salesforce-certified-agentforce-specialist-exam-prep-material-by-peck.pdf](https://www.p2pexams.com/free/real-salesforce-certified-agentforce-specialist-exam-prep-material-by-peck.pdf) |
| SalesforceExams | [https://www.salesforceexams.com/Agentforce-Specialist-Practice-Questions/](https://www.salesforceexams.com/Agentforce-Specialist-Practice-Questions/) |
| VCEHome | [https://www.vcehome.com/exam/agentforce-specialist.html](https://www.vcehome.com/exam/agentforce-specialist.html) |
| CertSteps | [https://www.certsteps.com/exams/Salesforce/agentforce-specialist/test/](https://www.certsteps.com/exams/Salesforce/agentforce-specialist/test/) |

---

## Tóm tắt

| Loại vấn đề | Số câu (đã gộp trùng) |
|---|---|
| Đáp án sai, độ tin cậy cao | 16 |
| Đáp án sai, độ tin cậy trung bình | 10 |
| Đáp án đúng nhưng giải thích sai hoặc tự mâu thuẫn | 6 |
| Lỗi định dạng / thiếu nội dung câu hỏi | 5 |
| Câu đáng ngờ, không xác minh được | 7 |

Khoảng **215 câu còn lại có đáp án hợp lý**. DumpsPedia và DumpsPedia (bản 2) là cùng nguồn DumpsPedia (110 câu giống nhau), nên mọi lỗi ở DumpsPedia cũng có ở DumpsPedia (bản 2).

**Vấn đề chung về giải thích:**
- Rất nhiều giải thích của DumpsPedia/CertSteps/DumpsPedia (bản 2) trích dẫn tài liệu **không có thật**, ví dụ "AgentForce Testing Center Operations Guide" hay "AgentForce Security and Deterministic Logic Guide", kèm câu trích "nguyên văn" do người viết bịa ra. Kết luận của các giải thích này thường vẫn đúng, nhưng **đừng học thuộc tên tài liệu hay câu trích**.
- Nhiều giải thích dùng thuật ngữ cũ như Einstein Copilot, Copilot action, Einstein Bots hay Planner Service. Từ tháng 4/2026 Salesforce đổi **Topic → Subagent** và **Topic Selector → Agent Router**. Đề thi hiện tại có thể dùng tên mới.
- Một số giải thích của SalesforceExams (SalesforceExams) được viết theo kiểu "biện hộ" cho đáp án sai, nên càng dễ gây hiểu nhầm.

---

## 1. Đáp án SAI — độ tin cậy cao

| # | File : dòng | Câu hỏi (rút gọn) | Đáp án trong file | Đáp án đúng | Lý do |
|---|---|---|---|---|---|
| 1 | [DumpsPedia Q26](../agentforce/Agentforce-Specialist_Link1_DumpsPedia.md#L596), [DumpsPedia (bản 2) Q26](../agentforce/Agentforce-Specialist_Link8_Dumpspedia_ALL.md#L383) | Dùng field generative AI trên Salesforce mobile | A. Enable Mobile Generative AI | **C. Enable Dynamic Forms on Mobile** | Chính giải thích trong file kết luận "Option C is correct". SalesforceExams Q84 cũng chọn C. Không có setting "Enable Mobile Generative AI". |
| 2 | [DumpsPedia Q48](../agentforce/Agentforce-Specialist_Link1_DumpsPedia.md#L1160), [DumpsPedia (bản 2) Q48](../agentforce/Agentforce-Specialist_Link8_Dumpspedia_ALL.md#L757) | Service agent cần đọc Knowledge về huỷ/đổi chuyến bay | C. Generate a Knowledge article… | **A. Execute tasks based on available actions, answering questions using Knowledge** | Giải thích trong file mô tả đúng A và còn ghi rõ "C … is not the immediate need". |
| 3 | [DumpsPedia Q52](../agentforce/Agentforce-Specialist_Link1_DumpsPedia.md#L1255), [DumpsPedia (bản 2) Q52](../agentforce/Agentforce-Specialist_Link8_Dumpspedia_ALL.md#L824) | Sales rep không được tạo/sửa prompt template | A. Prompt Execute User | **C. Prompt Template User** | Không tồn tại permission set "Prompt Execute User". Salesforce chỉ có Prompt Template **Manager** (tạo/sửa) và Prompt Template **User** (chạy). Giải thích trong file là bịa. |
| 4 | [SalesforceExams Q76](../agentforce/Agentforce-Specialist_Link5_SalesforceExams_All92.md#L2528) | Dùng dữ liệu từ nhiều object không liên quan trong prompt | B. Prompt template-triggered flow | **C. Flex template với các object làm input** | Flex template hỗ trợ tối đa 5 input là object tuỳ chọn. DumpsPedia Q60 và VCEHome Q1 (cùng câu) đều chọn Flex. |
| 5 | [SalesforceExams Q77](../agentforce/Agentforce-Specialist_Link5_SalesforceExams_All92.md#L2566) | Chuẩn bị gì để dùng Record Snapshots | B. Create a field set | **A. Configure page layout** | Record snapshot lấy các field trên page layout của user. DumpsPedia/DumpsPedia (bản 2) Q67 chọn A. |
| 6 | [SalesforceExams Q66](../agentforce/Agentforce-Specialist_Link5_SalesforceExams_All92.md#L2190) | "Show me other opportunities like this one" | B. Custom action gọi flow | **A. Standard action** | Có sẵn standard action Find Similar Opportunities. DumpsPedia Q71, P2PExams – Ramirez Q2 và DumpsPedia (bản 2) Q71 đều chọn A. |
| 7 | [SalesforceExams Q90](../agentforce/Agentforce-Specialist_Link5_SalesforceExams_All92.md#L2963) | Giới hạn của Prompt Builder | C. Custom objects chỉ hỗ trợ cho Flex | **B. Tạo/sửa prompt template không được ghi vào Setup Audit Trail** | Field Generation, Record Summary… đều dùng được custom object. B là consideration có trong tài liệu Prompt Builder. DumpsPedia, P2PExams – Ramirez và DumpsPedia (bản 2) đều chọn B. |
| 8 | [P2PExams – Peck Q2](../agentforce/Agentforce-Specialist_Link4_P2PExams_Peck.md#L33) | Search index trả nhiều kết quả cũ, không liên quan | C. Dùng default retriever | **B. Custom retriever trong Einstein Studio, lọc theo ngày và product line** | Default retriever chính là nguyên nhân gây kết quả rộng. Giải thích trong file tự nhận C "misaligned" và còn khẳng định sai rằng "không có Einstein Studio". |
| 9 | [SalesforceExams Q20](../agentforce/Agentforce-Specialist_Link5_SalesforceExams_All92.md#L633) | Dùng dữ liệu flow trả về trong Flex template | C. Add Flow Instructions | **B. Add Prompt Instructions** | Template-triggered prompt flow dùng element "Add Prompt Instructions". Không có element "Add Flow Instructions". |
| 10 | [SalesforceExams Q88](../agentforce/Agentforce-Specialist_Link5_SalesforceExams_All92.md#L2911), [CertSteps Q71](../agentforce/Agentforce-Specialist_Link7_CertSteps_ALL.md#L1409) | Đưa response của External Service (REST) vào prompt | B/A. External Service Record merge fields | **C. Add Prompt Instructions flow element** | Không có loại merge field "External Service Record". Phải gọi external service trong template-triggered prompt flow rồi dùng Add Prompt Instructions. VCEHome Q53 chọn đúng C. |
| 11 | [SalesforceExams Q36](../agentforce/Agentforce-Specialist_Link5_SalesforceExams_All92.md#L1158) | Gọi prompt template từ Flow | C. Einstein for Flow | **B. Flow Action** (Prompt Template action) | DumpsPedia/DumpsPedia (bản 2) Q30 (cùng câu) giải thích đúng là Flow Action. Hai file đang mâu thuẫn nhau. |
| 12 | [SalesforceExams Q78](../agentforce/Agentforce-Specialist_Link5_SalesforceExams_All92.md#L2590) | Prompt template điền field + consideration | A. Field Generation + Dynamic **Fields** | **B. Field Generation + Dynamic Forms** | Field Generation yêu cầu record page dùng Dynamic Forms (xem VCEHome Q20, CertSteps Q7). Không có tính năng "Dynamic Fields". |
| 13 | [CertSteps Q40](../agentforce/Agentforce-Specialist_Link7_CertSteps_ALL.md#L829) | Lưu sở thích khách thu thập được để dùng suốt session | C. Context variable | **A. Custom variables** | Context variable (`$Context`) là **read-only**, lấy từ field của MessagingSession, nên không gán được từ output của action. Custom variable mới nhận được giá trị từ action output. VCEHome Q9 chọn đúng A. |
| 14 | [CertSteps Q24](../agentforce/Agentforce-Specialist_Link7_CertSteps_ALL.md#L508) | Reasoning engine dùng gì để chọn topic | C. Classification Description + Scope | **A. Topic Name + Classification Description** | Name và Classification Description dùng để định tuyến topic/subagent. Scope và Instructions chỉ áp dụng *sau khi* topic đã được chọn. |
| 15 | [SalesforceExams Q72](../agentforce/Agentforce-Specialist_Link5_SalesforceExams_All92.md#L2410) | Work Summary được ground từ đâu | A. Conversation + Knowledge + Cases | **B. Existing conversation context only** | Trailhead: Einstein soạn summary, issue và resolution "using the conversation context". VCEHome Q6 chọn B. |
| 16 | [SalesforceExams Q23](../agentforce/Agentforce-Specialist_Link5_SalesforceExams_All92.md#L748) | Lấy order status từ ERP bên ngoài vào prompt | B. External Services Merge Fields | **C. Apex Merge Fields** | Prompt Builder không có loại merge field "External Services". Callout tới ERP được thực hiện trong Apex (hoặc flow) rồi trả về merge field. |

## 2. Đáp án SAI — độ tin cậy trung bình

| # | File : dòng | Câu hỏi (rút gọn) | Đáp án trong file | Đáp án nên chọn | Lý do |
|---|---|---|---|---|---|
| 1 | [SalesforceExams Q33](../agentforce/Agentforce-Specialist_Link5_SalesforceExams_All92.md#L1048) | Einstein Conversation Insights cho tên sản phẩm/đối thủ | C (enable sales recording, 50 products) | **A** (connect recording provider, 25 products) | ECI cần kết nối recording provider. Đa số nguồn (DumpsPedia, DumpsPedia (bản 2)) chọn A. |
| 2 | [SalesforceExams Q58](../agentforce/Agentforce-Specialist_Link5_SalesforceExams_All92.md#L1903) | Gợi ý reply dựa trên Knowledge | C. Knowledge Replies | **A. Service Replies** | Einstein Service Replies được ground bằng Knowledge. "Knowledge Replies" không phải tên tính năng chuẩn. |
| 3 | [SalesforceExams Q16](../agentforce/Agentforce-Specialist_Link5_SalesforceExams_All92.md#L511) | Chat cần reply nhanh, ground trên knowledge base | B. Reply Recommendations | **A. Einstein Service Replies** | Reply Recommendations là AI dự đoán, học từ transcript cũ, không ground vào Knowledge. |
| 4 | [SalesforceExams Q14](../agentforce/Agentforce-Specialist_Link5_SalesforceExams_All92.md#L424) | Chọn 1 trong 3 email và phải giải thích được lý do | A. Predictive + Generative | **C. Predictive model** | Đây là bài toán chọn/phân loại, không cần sinh nội dung mới. Model dự đoán có khả năng giải thích được lựa chọn. |
| 5 | [SalesforceExams Q82](../agentforce/Agentforce-Specialist_Link5_SalesforceExams_All92.md#L2737) | Một user (cùng profile) không thấy icon generative AI trên field | C. "Generative AI User" permission set | **A. Prompt Template User** | Muốn chạy Field Generation template thì user cần Prompt Template User. Cùng profile mà khác kết quả thì nguyên nhân nằm ở permission set. |
| 6 | [CertSteps Q12](../agentforce/Agentforce-Specialist_Link7_CertSteps_ALL.md#L292) | Kiểm soát *deterministic* thứ tự action | C. Specify the order of actions | **B. Custom variables + filters** | Ghi thứ tự vào instruction vẫn phụ thuộc LLM. Cách deterministic là dùng variable và filter (CertSteps Q27, Q29 và DumpsPedia Q65 đều theo hướng này). |
| 7 | [VCEHome Q49](../agentforce/Agentforce-Specialist_Link6_VCEHome_Page1-7.md#L867) | Bắt buộc thứ tự: lấy session → kiểm tra eligibility → booking | A. Topic instructions đánh số | **B. Custom variables + conditional filters** | Cùng lý do như mục trên: đề yêu cầu tránh để LLM tự chọn thứ tự. |
| 8 | [CertSteps Q42](../agentforce/Agentforce-Specialist_Link7_CertSteps_ALL.md#L867) | Trả lời dựa trên các case đã giải quyết | C. UDMO dựa trên Case | **B. DMO dựa trên Case + search index** | Case là dữ liệu CRM có cấu trúc, được map vào DMO. UDMO dành cho file không cấu trúc (PDF…). VCEHome Q42 chọn B. |
| 9 | [CertSteps Q26](../agentforce/Agentforce-Specialist_Link7_CertSteps_ALL.md#L550) | Xem credit tiêu thụ cho việc testing | C. Testing Center | **B. Digital Wallet** | Digital Wallet là nơi theo dõi mức tiêu thụ credit/consumption. |
| 10 | [VCEHome Q25](../agentforce/Agentforce-Specialist_Link6_VCEHome_Page1-7.md#L436) | Liên hệ leads quy mô lớn, cá nhân hoá | C. Einstein Lead follow-up | **B. Prompt Builder** | "Einstein Lead follow-up" không phải sản phẩm. DumpsPedia/DumpsPedia (bản 2) Q104 chọn B. |

## 3. Đáp án ĐÚNG nhưng giải thích SAI hoặc tự mâu thuẫn

| File : dòng | Vấn đề |
|---|---|
| [DumpsPedia Q58](../agentforce/Agentforce-Specialist_Link1_DumpsPedia.md#L1428) / [DumpsPedia (bản 2) Q58](../agentforce/Agentforce-Specialist_Link8_Dumpspedia_ALL.md#L926) | Đáp án C (bật thu thập Audit Data ở trang Einstein Feedback) là đúng, nhưng giải thích lại bảo vệ B và viết "Option B is correct". Cần viết lại giải thích. |
| [SalesforceExams Q13](../agentforce/Agentforce-Specialist_Link5_SalesforceExams_All92.md#L381) | Đáp án C (audit report trong Data Cloud lọc theo toxicity detector type) là đúng, nhưng giải thích kết luận "Hence, Option A is correct". |
| [P2PExams – Riley Q1](../agentforce/Agentforce-Specialist_Link2_P2PExams_Riley.md#L9) | Đáp án C (Prompt Defense) đúng, nhưng giải thích nói về Data Masking/GDPR, tức bị ghép từ câu khác. File đã có ghi chú về lỗi này. |
| [P2PExams – Ramirez Q4](../agentforce/Agentforce-Specialist_Link3_P2PExams_Ramirez.md#L74) / [SalesforceExams Q5](../agentforce/Agentforce-Specialist_Link5_SalesforceExams_All92.md#L123) | Đáp án B đúng, nhưng giải thích khẳng định "không có permission set Prompt Template Manager/User", điều này **sai**. Hai permission set này đều tồn tại. |
| [SalesforceExams Q25](../agentforce/Agentforce-Specialist_Link5_SalesforceExams_All92.md#L806) (BYO-LLM) | Giải thích ghi "no external callouts" và "deploy as a Prompt Template", cả hai đều sai. BYOLLM vẫn gọi tới endpoint bên ngoài, chỉ là đi qua Einstein Trust Layer. |
| [DumpsPedia Q27](../agentforce/Agentforce-Specialist_Link1_DumpsPedia.md#L634) và nhiều câu khác | Giải thích nhắc tới "Einstein Bots" hay "Copilot", là sản phẩm/thuật ngữ cũ. Kết luận đúng, chỉ cần cập nhật thuật ngữ. |

## 4. Lỗi định dạng / thiếu nội dung

- [DumpsPedia Q50](../agentforce/Agentforce-Specialist_Link1_DumpsPedia.md#L1216) / [DumpsPedia (bản 2) Q50](../agentforce/Agentforce-Specialist_Link8_Dumpspedia_ALL.md#L791): phương án C bị dính vào B (chỉ còn 2 phương án). Phương án C đúng ra là: "The Agent will always run flows in system mode so the running user's data access will not affect the data returned." Đáp án đúng vẫn là B.
- [DumpsPedia Q30](../agentforce/Agentforce-Specialist_Link1_DumpsPedia.md#L710) và [DumpsPedia Q33](../agentforce/Agentforce-Specialist_Link1_DumpsPedia.md#L776) (DumpsPedia (bản 2) cũng vậy): thiếu câu hỏi, chỉ có phần bối cảnh.
- [VCEHome Q10](../agentforce/Agentforce-Specialist_Link6_VCEHome_Page1-7.md#L169): câu hỏi và phương án A bị trộn chữ. Câu gốc là: "In the Einstein Generative AI Toxicity Scoring system, what does a toxicity category score of 1 indicate?" Phương án A gốc là "The response is the least toxic". Đáp án C (most toxic) đúng. Lưu ý phân biệt với DumpsPedia Q54: **safety** category score = 1 nghĩa là *Safe*, còn **toxicity** category score = 1 nghĩa là *most toxic*.
- Header [Link6](../agentforce/Agentforce-Specialist_Link6_VCEHome_Page1-7.md) ghi "20 câu" nhưng file thực tế có 70 câu. Header CertSteps ghi 289 câu nhưng mới scrape được 76.
- Nhiều câu ở SalesforceExams bị cắt cụt phương án khi xuống dòng (ví dụ Q21, Q22, Q44, Q45), nên đọc không trọn câu.

## 5. Câu đáng ngờ, không xác minh được (chỉ để lưu ý)

| File : dòng | Ghi chú |
|---|---|
| [DumpsPedia Q51](../agentforce/Agentforce-Specialist_Link1_DumpsPedia.md#L1238) / DumpsPedia (bản 2) Q51 | "Agent Inspection" không xuất hiện trong tài liệu Agentforce Observability tìm được. Tài liệu chỉ có Agent Analytics, Agent Optimization, Health Monitoring và Session Tracing. Theo mô tả công khai, Agent Optimization mới là tính năng cho "end-to-end visibility of every interaction". Nên cẩn thận với câu này. |
| [DumpsPedia Q105](../agentforce/Agentforce-Specialist_Link1_DumpsPedia.md#L2705) / DumpsPedia (bản 2) Q105 | Danh sách Standard Lightning Types chính thức có `lightning__textType` chứ không có `lightning__stringType`. Tuy nhiên một trang khác của Salesforce lại nhắc `lightning__stringType` khi map kiểu Apex, nên đáp án A chưa chắc chắn. |
| [VCEHome Q5](../agentforce/Agentforce-Specialist_Link6_VCEHome_Page1-7.md#L80), [Q8](../agentforce/Agentforce-Specialist_Link6_VCEHome_Page1-7.md#L134), [Q27](../agentforce/Agentforce-Specialist_Link6_VCEHome_Page1-7.md#L472), [Q38](../agentforce/Agentforce-Specialist_Link6_VCEHome_Page1-7.md#L670), [Q58](../agentforce/Agentforce-Specialist_Link6_VCEHome_Page1-7.md#L1029) | Các câu 4 phương án dùng tên tính năng không có thật, như "Smart Routing for Messages", "Agentforce External API Calls" hay "Predictive Product Matching". Nhiều khả năng là câu do AI sinh ra, **không nên dùng để học**. |
| [CertSteps Q50](../agentforce/Agentforce-Specialist_Link7_CertSteps_ALL.md#L1019) | "Mỗi agent chỉ gán được 1 data library" đúng với các bản phát hành 2025, nhưng có thể đã thay đổi. Kiểm tra lại release notes mới nhất. |
| [P2PExams – Riley Q6](../agentforce/Agentforce-Specialist_Link2_P2PExams_Riley.md#L136) / [CertSteps Q74](../agentforce/Agentforce-Specialist_Link7_CertSteps_ALL.md#L1463) | "Mô tả sản phẩm chi tiết cho tài liệu marketing": file chọn Record Summary. Một số nguồn chọn Field Generation. Không có câu chữ chính thức để kết luận. |

---

## Các câu trùng giữa nhiều nguồn nhưng KHÔNG mâu thuẫn

Một số câu trông như "khác đáp án" nhưng thực ra chỉ do **thứ tự phương án bị xáo**, nên đáp án vẫn nhất quán:
- Field Generation (VCEHome Q54 = C, DumpsPedia Q34 = A)
- Knowledge attachments / ContentDocumentVersion
- AIAgentSession
- Delete Record action
- Prompt template grounded on CRM + Data Cloud (DumpsPedia Q90 = A, SalesforceExams Q3 = C)
- Copilot Builder vs Testing Center: đây là hai phiên bản cũ/mới của cùng một câu. Với đề hiện tại, ưu tiên **Testing Center**.

## Nguồn đối chiếu
- [Agent Script Reference: Variables](https://developer.salesforce.com/docs/ai/agentforce/guide/ascript-ref-variables.html), [Send Agent Variables with the Agent API](https://developer.salesforce.com/docs/ai/agentforce/guide/agent-api-variables.html): context variable là read-only
- [Legacy Guide: Agentforce Reasoning, Subagents, Instructions, and Actions](https://www.salesforce.com/agentforce/legacy-guide/): đổi tên Topic → Subagent, classification description
- [Trailhead: Configure & Activate Work Summaries](https://trailhead.salesforce.com/content/learn/modules/einstein-work-summaries-service/configure-activate-work-summaries)
- [Salesforce Ben: Understanding AI Grounding](https://www.salesforceben.com/understanding-ai-grounding-linking-prompt-templates-to-salesforce-data/): record snapshot dựa trên page layout
- [Standard Lightning Types](https://developer.salesforce.com/docs/ai/agentforce/guide/lightning-types-standard.html)
- [Agentforce Observability](https://www.salesforce.com/agentforce/observability/), [Observability tools announcement](https://www.salesforce.com/news/stories/agentforce-studio-observability-tools-announcement/)
- [Data 360 Retrievers (open-exam-prep)](https://open-exam-prep.com/study-guides/sf-agentforce/data-360-fundamentals/data-360-retrievers): Retriever Playground, nguồn bên thứ ba
