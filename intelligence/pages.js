// What is special to the Intelligence study map: sources, rows, pictures and pages.
// scripts/build_study_pages.py puts each "//# name" part in place of the same part of the Personalization map.
// Every text on a page is 'English|Vietnamese'.
//# sources
const M = s => 'https://medium.com/@marketingcloudtips/' + s;
const H = id => `https://help.salesforce.com/s/articleView?id=${id}&language=en_US&type=5`;
const R = (id, rel = 264) => `https://help.salesforce.com/s/articleView?id=release-notes.${id}.htm&release=${rel}&type=5`;
const D = p => 'https://developer.salesforce.com/docs/data/agentic-memory-context/guide/' + p;
const W = p => 'https://www.salesforce.com/' + p;
const A = {};
const S = {
  mi:['help','Marketing Intelligence in Marketing Cloud Next',H('mktg.mc_mi_marketing_intelligence.htm')],
  miSetup:['help','Set Up Marketing Intelligence',H('mktg.mc_mi_setup.htm')],
  miPerm:['help','Marketing Intelligence Roles and Permissions',H('mktg.mc_mi_permissions.htm')],
  miLimits:['help','Limits in Marketing Intelligence',H('mktg.mc_mi_limits.htm')],
  miAgents:['help','Agents and Data Usage',H('mktg.mc_mi_agents_and_data_usage.htm')],
  miPage:['ext','Marketing Intelligence product page',W('marketing/analytics/')],
  budget:['help','Budget Reallocation (Beta)',H('mktg.mc_mi_budget_reallocation_overview.htm')],
  meridian:['help','Meridian',H('mktg.mc_mi_meridian.htm')],
  meridianSet:['help','Configure Meridian',H('mktg.mc_mi_meridian_configure.htm')],
  mpiSetup:['help','Set Up Marketing Performance Intelligence',H('mktg.mktg_admin_marketing_performance.htm')],
  mpiCompare:['help','Compare MPI and MI',H('mktg.mktg_marketing_performance_intelligence_compare.htm')],
  ai:['help','AI in Marketing Cloud Next',H('sf.mktg_einstein_main.htm')],
  score:['help','Score People and Accounts',H('mktg.mktg_data_scoring_parent.htm')],
  mceOver:['help','Einstein in Marketing Cloud Engagement: overview',H('mktg.mc_ees_einstein_feature_overview.htm')],
  mceUse:['help','Using Einstein in Marketing Cloud Engagement',H('mktg.marketing_cloud_einstein.htm')],
  ebs:['help','Einstein Behavior Scoring considerations',H('pardot_einstein_behavior_scoring_considerations.htm')],
  ic:['help','Intelligent Context in Data 360',H('data.c360_a_intelligent_context.htm')],
  icConfig:['help','Create an Intelligent Context Configuration',H('data.c360_a_intelligent_context_create_configuration.htm')],
  icBill:['help','Billing for Intelligent Context',H('data.c360_a_billing_considerations_for_intelligent_context.htm')],
  icKb:['help','Knowledge article 005388200',H('005388200')],
  unBill:['help','Billing for Unstructured Data and Search Index',H('data.c360_a_unstructured_data_billing_considerations.htm')],
  memCons:['help','Agent Memory Considerations (Agentforce)',H('ai.agent_memory_manage_considerations.htm')],
  insights:['help','Generate Campaign Insights',H('ai.agent_ref_generate_campaign_insights.htm')],
  rnPacks:['help','Release note · Context Packs for Agent Memory',R('rn_cdp_2027_winter_context_packs_for_agent_memory')],
  rnMemory:['help','Release note · Agent Memory',R('rn_einstein_agent_memory')],
  rnMi27:['help','Release note · Marketing Intelligence, Spring ’27',R('rn_mc_mi_marketing_intelligence', 266)],
  miRn:['help','Release notes · Marketing',H('release-notes.rn_marketing.htm')],
  guardian:['help','Release note · Data Guardian',R('rn_mc_mi_data_guardian')],
  rnScore:['help','Release note · AI Scoring, Spring ’27',R('rn_mktg_ai_scoring', 266)],
  rnIc:['help','Release note · Intelligent Context redesign',R('rn_cdp_2027_winter_intelligent_context_redesign')],
  rnCampaign:['help','Release note · Agentic Campaigns',R('rn_mktg_agentforce_AMGA')],
  rnBuyer:['help','Release note · Buyer Engagement Agent',R('rn_mktg_buyer_engagement_agent')],
  rnConv:['help','Release note · Conversation Insights',R('rn_mktg_conversation_insights')],
  rnLog:['help','Release Note Change Log',R('rn_change_log')],
  d360Agent:['help','Release note · Data 360 Marketing Agent',R('rn_cdp_2026_winter_marketing_agent_waterfall_realtime')],
  aceHome:['dev','Agent Memory of Data 360 · Developer guide',D('agentic-memory-context-home.md')],
  aceReg:['dev','Agent Registration',D('agentic-memory-agent-registration.html')],
  aceSetup:['dev','Set Up',D('agentic-memory-context-set-up.html')],
  aceBill:['dev','Billing',D('agentic-memory-billing.md')],
  aceBlog:['ext','Salesforce blog · Agent Context Engine',W('blog/agent-context-engine-trusted-shared-context/')],
  press:['ext','Press release · Agentforce 360',W('news/press-releases/2025/10/13/agentic-enterprise-announcement/')],
  news:['ext','Marketing Cloud · What’s New',W('marketing/whats-new/')],
  mcPrice:['ext','Marketing Cloud pricing',W('marketing/pricing/')],
  aePrice:['ext','Account Engagement pricing',W('marketing/b2b-automation/pricing/')],
  anPrice:['ext','Marketing analytics pricing',W('marketing/analytics/pricing/')],
  afPrice:['ext','Agentforce pricing',W('agentforce/pricing/')],
  rate:['ext','Flex Credits rate card, 15 December 2026',W('en-us/wp-content/uploads/sites/4/assets/pdf/agentforce/Flex-Credits-Rate-Card-12.15.2026.pdf')],
  vpoint:['ext','Customer story · V Point',W('jp/customer-stories/vpoint/')],
  f1:['ext','Customer story · Formula One',W('customer-stories/formula-one/agentic-fan-marketing/')],
  cmes:['ext','Salesforce Korea blog · CMES Robotics',W('kr/blog/agentforce-digital-summit-2026-korea-marketing-case-study/')],
  thAi:['th','Trailhead · AI in Marketing Cloud Next','https://trailhead.salesforce.com/content/learn/modules/ai-in-marketing-cloud-next/explore-ai-in-marketing-cloud-next'],
  thCampaign:['th','Trailhead · Configure Agentic Campaigns','https://trailhead.salesforce.com/content/learn/modules/agentic-campaigns/configure-agentic-campaigns'],
  n265:['blog','#265 · Journey Decisioning Agent',M('marketing-cloud-next-journey-decisioning-agent-0226e5f82cd2')],
  n396:['blog','#396 · How Agent Memory Works',M('agentforce-how-agent-memory-works-and-how-it-differs-from-variables-1d4f0ea34ef5')],
  n414:['blog','#414 · Agent Context Engine through the UI',M('agentforce-configure-agentic-memory-and-context-from-the-ui-58352a84ea4b')],
  n415:['blog','#415 · GetContext API and Memory API',M('agentforce-retrieve-memory-using-the-getcontext-api-and-memory-api-0c739e1893e6')],
  n422:['blog','#422 · Custom Memory Categories',M('agentforce-remember-custom-information-with-custom-memory-categories-f2b8e3fcc011')],
  n458:['blog','#458 · Spring ’27 Highlights',M('marketing-cloud-next-spring-27-new-feature-highlights-c8fbc1cb4068')],
};
//# stages
const STAGES = [['Understand',[16,0,1,2],'Tìm hiểu'],['Measure',[3,4,5],'Đo lường'],['Predict and remember',[6,7,8,9],'Dự đoán và ghi nhớ'],['Act',[10,12],'Hành động'],['Plan',[11,13,14,15],'Lên kế hoạch']];
//# flow
const loopHTML = () => {
  const box = (g, k, im, name, what, eg) => { found?.push([im, name, what]);
    return `<button class="box card s${g}" data-go="${cardId('how-it-works', name)}">${pic(im)}<em>${k}</em><h3>${t(name)}</h3><p>${t(what)}</p><small><b>${L('Example', 'Ví dụ')}</b> ${t(eg)}</small>${see()}</button>`; };
  return `<div class="cycle"><div class="boxes">` +
    box(1, 1, 'chart', 'Measure|Đo', 'Reports show what happened in your emails, website and ads.|Báo cáo cho thấy chuyện gì đã xảy ra với email, website và quảng cáo.', 'The tent campaign got many clicks, but few orders.|Chiến dịch lều có nhiều lượt bấm nhưng ít đơn hàng.') +
    box(2, 2, 'idea', 'Predict|Dự đoán', 'The system works out what each person is likely to do next.|Hệ thống tính xem mỗi khách dễ làm gì tiếp theo.', 'Lan usually opens emails at 8 in the evening.|Lan thường mở email lúc 8 giờ tối.') +
    box(3, 3, 'robot', 'Act|Hành động', 'An agent drafts or sends, using those numbers. A person approves.|Agent soạn hoặc gửi dựa trên các con số đó. Con người duyệt.', 'It drafts a tent email; you approve it.|Nó soạn email về lều, bạn duyệt.') +
    box(4, 4, 'loop', 'Improve|Cải thiện', 'New results come back and the next decision is better informed.|Kết quả mới quay về, giúp quyết định lần sau có cơ sở hơn.', 'More orders this time: keep this version.|Lần này nhiều đơn hơn: giữ phiên bản này.') +
    `</div><div class="back"><span>${L('Repeats with every campaign', 'Lặp lại sau mỗi chiến dịch')}</span></div></div>`; };
const flowHTML = () => {
  const step = (k, name, what, part, a) => `<section class="step"><div class="what"><em>${k}</em><h3>${t(name)}</h3><p>${t(what)}</p><small>${L('Salesforce name', 'Tên trong Salesforce')}: ${part}</small></div><div class="lane both"><div>${t(a)}</div></div></section>`;
  const when = (name, who, ...items) => `<div><h3>${t(name)}</h3><small>${t(who)}</small><ul>${items.map(x => `<li>${t(x)}</li>`).join('')}</ul></div>`;
  const word = (name, like, is) => `<div><b>${name}</b><span>${t(like)}</span><p>${t(is)}</p></div>`;
  return `<div class="flow">${h2('What is it?|Nó là gì?', 'Think of the team behind a shop. One person reads the sales figures, one guesses what customers will want, one keeps the notebooks. In Salesforce Marketing, “Intelligence” is these three jobs. The person who then goes and does the work is Agentforce.|Hãy nghĩ tới đội ngũ phía sau một cửa hàng. Một người đọc số liệu bán hàng, một người đoán khách sẽ muốn gì, một người giữ sổ ghi chép. Trong Salesforce Marketing, “Intelligence” là ba công việc này. Người bắt tay vào làm sau đó là Agentforce.')}${loopHTML()}` +
  h2('Example: one campaign from start to finish|Ví dụ: một chiến dịch từ đầu tới cuối', 'An example outdoor shop wants to sell more tents. Read from top to bottom.|Một shop đồ dã ngoại muốn bán thêm lều. Đọc từ trên xuống.') + play('campaign') +
  step(1, 'Look at the numbers|Xem số liệu', 'What worked last time?|Lần trước cái gì hiệu quả?', 'Marketing Performance Intelligence', 'Tent emails: many opens, few orders|Email về lều: nhiều người mở, ít đơn hàng') +
  step(2, 'Find the people|Tìm đúng người', 'Describe them in plain words.|Mô tả họ bằng lời.', 'Data 360 Marketing Agent', '“People who viewed a tent this month but did not buy”|“Khách đã xem lều trong tháng này nhưng chưa mua”') +
  step(3, 'Prepare the content|Soạn nội dung', 'The agent writes a first draft that follows your brand guide.|Agent viết bản nháp theo tài liệu thương hiệu của bạn.', 'Agentic Content, Intelligent Context', 'A draft email about tents|Một email nháp về lều') +
  step(4, 'Approve|Duyệt', 'A person reads it before anything goes out.|Có người đọc trước khi gửi đi.', 'Marketing Goals Approvals', 'You change one sentence and approve|Bạn sửa một câu rồi duyệt') +
  step(5, 'Pick the hour|Chọn giờ gửi', 'Each person gets the email when they usually read.|Mỗi người nhận email vào lúc họ hay đọc.', 'Einstein Send Time Optimization', 'Lan: 8 in the evening. Minh: 7 in the morning|Lan: 8 giờ tối. Minh: 7 giờ sáng') +
  step(6, 'Read the result|Đọc kết quả', 'The agent sums it up in a few sentences.|Agent tóm tắt trong vài câu.', 'Generate Campaign Insights', 'More orders than last time|Nhiều đơn hơn lần trước') +
  `<p class="loop"><svg viewBox="0 0 24 24" aria-hidden="true"><path d="M20 12a8 8 0 1 1-2.5-5.800M20 3v4.500h-4.500"/></svg><span><b>${L('Then back to step 1.', 'Rồi quay lại bước 1.')}</b> ${L('The new result becomes the starting point of the next campaign. You do not need every tool on this list: steps 1 and 5 already work without any agent.', 'Kết quả mới là điểm xuất phát của chiến dịch sau. Bạn không cần đủ mọi công cụ trên: bước 1 và bước 5 chạy được mà không cần agent.')}</span></p>` +
  h2('Who does what, and when?|Ai làm gì, vào lúc nào?') + `<div class="when">` +
  when('At the start|Lúc ban đầu', 'Your team, by hand|Team của bạn tự làm', 'Bring the data together|Gom dữ liệu về một chỗ', 'Switch on the predictions|Bật các tính năng dự đoán', 'Give people permissions|Cấp quyền cho mọi người') +
  when('While campaigns run|Khi chiến dịch đang chạy', 'The system, by itself|Hệ thống tự chạy', 'Choose the hour for each person|Chọn giờ gửi cho từng người', 'Leave out opens made by machines|Loại lượt mở do máy tạo ra', 'Update the reports|Cập nhật báo cáo') +
  when('When something must be decided|Khi cần quyết định', 'A person|Con người', 'Approve content|Duyệt nội dung', 'Approve budget changes|Duyệt thay đổi ngân sách', 'Choose the next goal|Chọn mục tiêu tiếp theo') + '</div>' +
  h2('Salesforce names, in plain words|Các tên trong Salesforce, giải thích dễ hiểu', 'You will meet these names in the rest of the map.|Bạn sẽ gặp những tên này ở các phần khác của bản đồ.') + `<div class="words">` +
  word('Data 360', 'The shared notebook|Cuốn sổ chung', 'Where customer data is kept. Everything else reads from it.|Nơi lưu dữ liệu khách. Mọi thứ khác đều đọc từ đây.') +
  word('MPI', 'The shop’s own sales report|Báo cáo của riêng cửa hàng', 'Results of your own channels, such as email. Included in Marketing Cloud Next.|Kết quả của các kênh bạn sở hữu, như email. Có sẵn trong Marketing Cloud Next.') +
  word('Marketing Intelligence', 'The report on everything|Báo cáo về mọi thứ', 'Adds ads on Google, Meta and others. Bought separately.|Thêm quảng cáo trên Google, Meta và nơi khác. Phải mua riêng.') +
  word('Einstein', 'The one who guesses well|Người đoán giỏi', 'Predictions: best hour, how often, how interested.|Các dự đoán: giờ nào tốt, gửi bao nhiêu là vừa, khách quan tâm tới đâu.') +
  word('Intelligent Context', 'The document reader|Người đọc tài liệu', 'Prepares your PDFs so the AI can find the right passage.|Chuẩn bị file PDF để AI tìm được đúng đoạn cần dùng.') +
  word('Agent Memory (Data 360)', 'The memory of past talks|Trí nhớ về các lần trò chuyện', 'Lets different AI assistants remember the same customer.|Giúp nhiều trợ lý AI cùng nhớ một khách.') +
  word('Agentforce', 'The worker|Người làm việc', 'Uses all of the above to draft, find, suggest and send.|Dùng tất cả những thứ trên để soạn, tìm, đề xuất và gửi.') + '</div></div>'; };
//# pages
const play = name => `<map-play name="${name}"></map-play>`; // drawn by quiz-app/learn/intelligence-play.js
const TILE = ['rank','frame','robot','sheet','chart','target','clock','box','lens','note','robot','coins','group','calendar','warn','idea','loop'];
const PAGES = [
/* 0 What Intelligence can do */ () =>
  lead('Intelligence tells you what worked, guesses what each customer will do next, and gives the AI what it needs to know. You and your agents then decide better.|Intelligence cho bạn biết cái gì hiệu quả, đoán mỗi khách sắp làm gì, và đưa cho AI những điều nó cần biết. Nhờ vậy bạn và các agent quyết định tốt hơn.') +
  play('off') +
  h2('Four things it does|Bốn việc nó làm được') +
  cards(['chart','Shows what worked|Cho thấy cái gì hiệu quả','Reports on emails, journeys, ads and sales.|Báo cáo về email, journey, quảng cáo và doanh thu.'],
    ['idea','Predicts what comes next|Đoán điều sắp xảy ra','The best hour to send, who is interested, how many emails are too many.|Giờ gửi tốt nhất, ai đang quan tâm, gửi bao nhiêu là quá nhiều.'],
    ['lens','Helps the AI understand|Giúp AI hiểu đúng','Prepares your documents and remembers past conversations.|Chuẩn bị tài liệu của bạn và nhớ các lần trò chuyện trước.'],
    ['coins','Suggests a better budget|Gợi ý chia ngân sách','Which ad deserves more money, which one less. Still Beta.|Quảng cáo nào nên thêm tiền, quảng cáo nào nên bớt. Còn là Beta.']) +
  h2('Where you see it|Bạn thấy nó ở đâu') +
  cards(['sheet','Dashboards|Dashboard','Ready-made pages with numbers and charts.|Các trang có sẵn số liệu và biểu đồ.'],
    ['split','Journeys|Journey','Predictions choose the hour or the branch.|Dự đoán giúp chọn giờ gửi hoặc chọn nhánh.'],
    ['target','Ad accounts|Tài khoản quảng cáo','Suggestions for Google Ads and Meta Ads.|Đề xuất cho Google Ads và Meta Ads.'],
    ['chat','Answers of the AI|Câu trả lời của AI','It quotes your documents and remembers the customer.|AI dẫn đúng tài liệu và nhớ được khách.']) +
  h2('Two ways of running|Hai cách chạy') +
  cards(['flash','By itself|Tự chạy','Switch it on once, and it works in every campaign.|Bật một lần, sau đó chạy trong mọi chiến dịch.'],
    ['person','Waiting for you|Chờ bạn quyết định','It shows or suggests; a person decides.|Nó đưa số liệu hoặc đề xuất, con người quyết định.']) +
  h2('What do you need to buy?|Cần mua gì?', 'Some of it comes with Marketing Cloud Next. The rest is a separate package or is paid by use.|Một phần đi kèm Marketing Cloud Next. Phần còn lại là gói riêng hoặc trả theo mức dùng.') +
  cards(['ok','Already included|Đã có sẵn','Basic reports and some predictions come with Marketing Cloud Next.|Báo cáo cơ bản và một số dự đoán đi kèm Marketing Cloud Next.'],
    ['bag','Bought separately|Mua riêng','Reports that also cover ads.|Báo cáo có cả quảng cáo.'],
    ['gauge','Paid by use|Trả theo mức dùng','Reading documents costs credits. Memory is charged for each request.|Đọc tài liệu thì tốn credit. Trí nhớ tính theo mỗi lần hỏi.']) +
  h2('Limits worth remembering|Giới hạn nên nhớ') +
  nums(['2','ad platforms for budget suggestions: Google Ads and Meta Ads|nền tảng quảng cáo có đề xuất ngân sách: Google Ads và Meta Ads'], ['1','report data model for each data space (Marketing Intelligence)|data model báo cáo cho mỗi data space (Marketing Intelligence)'], ['52','weeks of data at least for yearly budget planning (Meridian)|tuần dữ liệu tối thiểu để lập ngân sách năm (Meridian)'], ['30','sample files at most when you teach the AI to read|file mẫu tối đa khi dạy AI đọc tài liệu']),
/* 1 Foundations and concepts */ () =>
  lead('Everything has three parts: the data, the working out and the using. Remember these three and the many product names fall into place.|Mọi thứ chỉ gồm ba phần: dữ liệu, tính toán và sử dụng. Nhớ ba phần này thì các tên sản phẩm sẽ dễ hiểu hơn nhiều.') +
  play('names') +
  h2('The three parts|Ba phần') +
  steps(['tables','Data|Dữ liệu','What do we know about customers, campaigns and ads?|Mình biết gì về khách, chiến dịch và quảng cáo?'],
    ['idea','Working it out|Tính toán','What does the data tell us?|Dữ liệu đó nói lên điều gì?'],
    ['person','Using it|Sử dụng','Who acts on it: a person, a journey or an agent?|Ai dùng kết quả: con người, journey hay agent?']) +
  h2('What does each tool stand on?|Mỗi công cụ dựa trên nền nào?', 'Data 360 is where Salesforce keeps customer data. Tableau Next draws the charts.|Data 360 là nơi Salesforce lưu dữ liệu khách. Tableau Next là công cụ vẽ biểu đồ.') +
  ifs(['Marketing Performance Intelligence','Data 360 + Tableau Next'], ['Marketing Intelligence','Data 360 + Tableau Next + Data Governance'], ['Intelligent Context','Data 360 + Agentforce'], ['Agent Memory (Data 360)','Data 360 + Identity Resolution'], ['Einstein in the older products|Einstein trong sản phẩm đời trước','The history inside those products|Lịch sử nằm trong chính các sản phẩm đó']) +
  h2('Why three separate parts?|Vì sao tách làm ba?') +
  cards(['many','Use the data again|Dùng lại dữ liệu','One set of customer data serves reports, predictions and agents.|Một bộ dữ liệu khách dùng cho cả báo cáo, dự đoán và agent.'],
    ['ok','Start small|Bắt đầu nhỏ','Reports first, an agent later.|Có báo cáo trước, thêm agent sau.'],
    ['warn','Find mistakes faster|Tìm lỗi nhanh hơn','Is it the data, the working out or the use? Check one part at a time.|Sai ở dữ liệu, ở tính toán hay ở cách dùng? Kiểm tra từng phần một.']) +
  h2('Three kinds of intelligence|Ba loại Intelligence', '“Intelligence” is not one product. It is a word on three groups of tools.|“Intelligence” không phải một sản phẩm. Đó là chữ gắn với ba nhóm công cụ.') +
  cards(['chart','Numbers|Số liệu','What happened? Reports about emails, ads and sales. Official word: Analytics.|Chuyện gì đã xảy ra? Báo cáo về email, quảng cáo, doanh thu. Tên chính thức: Analytics.'],
    ['idea','Predictions|Dự đoán','What is likely to happen? The best hour, the most interested people. Called Einstein.|Điều gì dễ xảy ra? Giờ gửi tốt nhất, ai quan tâm nhất. Gọi là Einstein.'],
    ['lens','Context|Ngữ cảnh','What does the AI need to know? Your documents and past conversations.|AI cần biết những gì? Tài liệu của bạn và các lần trò chuyện trước.']) +
  h2('Which one answers your question?|Nhóm nào trả lời câu hỏi của bạn?') +
  ifs(['“Did the email campaign bring orders?”|“Chiến dịch email có ra đơn không?”','Marketing Performance Intelligence'], ['“Which ads are worth the money?”|“Quảng cáo nào đáng tiền?”','Marketing Intelligence'], ['“When should this email go out?”|“Nên gửi email này lúc nào?”','Einstein Send Time Optimization'], ['“What does our brand guide say?”|“Tài liệu thương hiệu của mình viết gì?”','Intelligent Context'], ['“What did this customer tell us last week?”|“Tuần trước khách này đã nói gì?”','Agent Memory (Data 360)']) +
  h2('Names that are easy to mix up|Những tên dễ nhầm') +
  pairs(['sheet','Marketing Performance Intelligence|Marketing Performance Intelligence','Your own channels only. Included.|Chỉ các kênh của bạn. Có sẵn.','chart','Marketing Intelligence|Marketing Intelligence','Also ads. $10,000 a month.|Có cả quảng cáo. $10.000 mỗi tháng.'],
    ['chart','Marketing Intelligence|Marketing Intelligence','The new product, on Data 360.|Sản phẩm mới, chạy trên Data 360.','box','Marketing Cloud Intelligence|Marketing Cloud Intelligence','The older platform, once called Datorama.|Nền tảng đời trước, từng tên là Datorama.'],
    ['lens','Intelligent Context|Intelligent Context','Reads your documents.|Đọc tài liệu của bạn.','calendar','Context Intelligence|Context Intelligence','A coming feature of Marketing Intelligence. Not about documents.|Tính năng sắp có của Marketing Intelligence. Không liên quan tới tài liệu.'],
    ['many','Agent Memory of Data 360|Agent Memory của Data 360','Shared by many assistants, even outside Salesforce.|Nhiều trợ lý dùng chung, kể cả ngoài Salesforce.','robot','Agent Memory of Agentforce|Agent Memory của Agentforce','Switched on for one Agentforce agent.|Bật riêng cho từng agent của Agentforce.']) +
  h2('Why is it so confusing?|Vì sao lại rối như vậy?') +
  cards(['hello','Products get new names|Sản phẩm hay đổi tên','Older articles still use the old ones.|Bài viết cũ vẫn dùng tên cũ.'],
    ['box','Old products stay|Sản phẩm cũ vẫn còn','Datorama has not been switched off.|Datorama chưa bị ngừng.'],
    ['form','Always say the full name|Luôn gọi tên đầy đủ','It prevents buying the wrong thing.|Để không mua nhầm.']),
/* 2 Intelligence and Agentforce */ () =>
  lead('Intelligence is the part that knows. Agentforce is the part that does. They are sold separately and work best together.|Intelligence là phần hiểu biết. Agentforce là phần làm việc. Hai bên bán riêng, và phát huy tốt nhất khi đi cùng nhau.') +
  h2('How they work together|Hai bên phối hợp thế nào') +
  steps(['tables','Collect the data|Gom dữ liệu','Data 360 keeps everything about the customer in one place.|Data 360 giữ mọi thứ về khách ở một chỗ.'],
    ['idea','Work it out|Tính toán','Intelligence turns data into numbers, scores and context.|Intelligence biến dữ liệu thành số liệu, điểm số và ngữ cảnh.'],
    ['robot','Do it|Làm','Agentforce drafts, finds or suggests.|Agentforce soạn, tìm hoặc đề xuất.'],
    ['shield','Check it|Kiểm tra','A person approves the important steps.|Con người duyệt các bước quan trọng.']) +
  h2('The difference in one look|Khác nhau ở đâu') +
  pairs(['chart','Intelligence|Intelligence','Gives you a number: “Ad B costs too much for each order.”|Đưa ra con số: “Quảng cáo B tốn quá nhiều cho mỗi đơn.”','robot','Agentforce|Agentforce','Does something with it: “Shall I move budget from B to A?”|Làm gì đó với con số: “Có chuyển ngân sách từ B sang A không?”']) +
  h2('Do you need both?|Có cần cả hai không?') +
  cards(['ok','Without an agent|Không cần agent','Reports and predictions already work.|Báo cáo và dự đoán vẫn chạy được.'],
    ['key','With an agent|Có agent','Data 360 is required, and every action costs credits.|Bắt buộc có Data 360, và mỗi hành động đều tốn credit.']) +
  h2('What does each agent lean on?|Mỗi agent dựa vào đâu?') +
  ifs(['Writes content|Viết nội dung','Your brand documents|Tài liệu thương hiệu'], ['Runs campaigns|Chạy chiến dịch','Customer groups, goals and results|Nhóm khách, mục tiêu và kết quả'], ['Suggests ad budgets|Đề xuất ngân sách quảng cáo','Marketing Intelligence'], ['Talks to customers|Trò chuyện với khách','Memory of past conversations|Trí nhớ về các lần trò chuyện trước']),
/* 3 Marketing Performance Intelligence */ () =>
  lead('These are the reports that come with Marketing Cloud Next. They show how your own emails, journeys and goals are doing. The short name is MPI.|Đây là bộ báo cáo đi kèm Marketing Cloud Next. Nó cho biết email, journey và mục tiêu của bạn đang ra sao. Tên tắt là MPI.') +
  h2('What can you see?|Xem được gì?') +
  cards(['mail','Campaigns and content|Chiến dịch và nội dung','Which emails and messages people respond to.|Khách phản hồi với email, tin nhắn nào.'],
    ['split','Journeys|Journey','Where people continue and where they stop.|Khách đi tiếp ở đâu, dừng ở đâu.'],
    ['target','Goals and return|Mục tiêu và hiệu quả','Did it reach the goal? Was it worth the money?|Có đạt mục tiêu không? Có đáng tiền không?']) +
  h2('What can you not see?|Không xem được gì?') +
  pairs(['ok','Included|Có','Your own channels: email, messages, journeys.|Các kênh của bạn: email, tin nhắn, journey.','off','Not included|Không có','Ads on Google, Meta and others. For those you need Marketing Intelligence.|Quảng cáo trên Google, Meta và nơi khác. Muốn xem phải có Marketing Intelligence.']) +
  h2('Setting it up|Cài đặt') +
  steps(['box','Add the data kits|Thêm data kit','Ready-made packages that prepare the data.|Các gói làm sẵn để chuẩn bị dữ liệu.'],
    ['save','Press Install|Bấm Install','By someone with two administrator permissions.|Người bấm cần có hai quyền quản trị.'],
    ['key','Give access|Cấp quyền xem','Readers need two permissions as well.|Người xem cũng cần hai quyền.']) +
  h2('Installed a long time ago?|Đã cài từ lâu?') +
  cards(['warn','Before Winter ’26|Trước Winter ’26','Remove it and install it again.|Gỡ ra rồi cài lại.']),
/* 4 Marketing Intelligence */ () =>
  lead('Marketing Intelligence brings ads, emails and sales into one report, so you can see which money brings customers. The short name is MI.|Marketing Intelligence gom quảng cáo, email và doanh thu vào một báo cáo, để bạn thấy khoản tiền nào mang khách về. Tên tắt là MI.') +
  play('tidy') +
  h2('From many reports to one|Từ nhiều báo cáo thành một') +
  steps(['plug','Collect|Thu thập','Connect Google, Meta, TikTok and others.|Kết nối Google, Meta, TikTok và nơi khác.'],
    ['sort','Tidy up|Dọn dẹp','The same campaign gets the same name everywhere.|Cùng một chiến dịch thì cùng một tên ở mọi nơi.'],
    ['merge','Join|Nối lại','Ads, emails and sales share one structure.|Quảng cáo, email và doanh thu dùng chung một cấu trúc.'],
    ['chart','Read|Đọc','Ready-made dashboards for all channels.|Dashboard có sẵn cho mọi kênh.']) +
  h2('Four useful views|Bốn góc nhìn hữu ích') +
  cards(['many','Anchor Campaign|Anchor Campaign','One campaign on several channels, seen as one.|Một chiến dịch trên nhiều kênh, xem như một.'],
    ['coins','Attribution|Attribution','Which touch deserves credit for the order?|Lần chạm nào góp phần ra đơn hàng?'],
    ['group','Segment Intelligence|Segment Intelligence','Compares groups of customers.|So sánh các nhóm khách.'],
    ['chat','Campaign Summaries|Campaign Summaries','The results told in a few sentences.|Kể lại kết quả trong vài câu.']) +
  h2('Is it for you?|Có hợp với bạn không?', 'The list price is $10,000 a month for one Salesforce org, billed yearly.|Giá list là $10.000 mỗi tháng cho một org Salesforce, trả theo năm.') +
  cards(['ok','A good fit|Hợp','You spend a lot on ads on several platforms.|Bạn chi nhiều tiền quảng cáo trên nhiều nền tảng.'],
    ['off','Probably not|Có lẽ chưa cần','You mostly send emails. MPI is enough.|Bạn chủ yếu gửi email. MPI là đủ.']) +
  h2('Limits worth remembering|Giới hạn nên nhớ') +
  nums(['1','data model for each data space|data model cho mỗi data space'], ['1,000|1.000','ad accounts in one pipeline|ad account trong một pipeline'], ['1 year|1 năm','how far back data can be loaded again|khoảng thời gian tối đa để nạp lại dữ liệu']),
/* 5 Ads and budgets */ () =>
  lead('These helpers of Marketing Intelligence watch your ads and suggest where the money should go. Most are still in Beta, so a person must stay in charge.|Các trợ lý này của Marketing Intelligence theo dõi quảng cáo và gợi ý nên đặt tiền vào đâu. Phần lớn còn là Beta, nên con người vẫn phải nắm quyền quyết định.') +
  play('budget') +
  h2('Three helpers|Ba trợ lý') +
  cards(['bin','Stops weak ads|Dừng quảng cáo kém','Pauses ads that fall below your limit. Called Paid Media Optimization.|Tạm dừng quảng cáo dưới mức bạn đặt. Gọi là Paid Media Optimization.'],
    ['coins','Moves the budget|Chuyển ngân sách','Suggests a new split every day. Called Budget Reallocation.|Đề xuất cách chia mới mỗi ngày. Gọi là Budget Reallocation.'],
    ['shield','Checks the names|Kiểm tra tên gọi','Finds campaigns with wrong names. Called Data Guardian.|Tìm chiến dịch đặt tên sai. Gọi là Data Guardian.']) +
  h2('How a budget suggestion works|Một đề xuất ngân sách diễn ra thế nào') +
  steps(['chart','Compare the ads|So sánh quảng cáo','Within one channel or between channels.|Trong một kênh hoặc giữa các kênh.'],
    ['chat','Suggest a change|Đề xuất thay đổi','“Move part of the budget from B to A.”|“Chuyển một phần ngân sách từ B sang A.”'],
    ['person','You decide|Bạn quyết định','Each suggestion waits for your approval.|Mỗi đề xuất đều chờ bạn duyệt.']) +
  h2('Planning a whole year|Lên kế hoạch cho cả năm') +
  cards(['calendar','Meridian|Meridian','An open-source model by Google that estimates what each channel brings, and helps plan next year’s budget.|Mô hình mã nguồn mở của Google, ước tính mỗi kênh mang lại bao nhiêu và giúp lập ngân sách năm sau.']) +
  nums(['52','weeks of data at least; two years is better|tuần dữ liệu tối thiểu; có hai năm thì tốt hơn'], ['2 h|2 giờ','of training at most|thời gian huấn luyện tối đa'], ['2','platforms for budget suggestions: Google Ads and Meta Ads|nền tảng có đề xuất ngân sách: Google Ads và Meta Ads']),
/* 6 Einstein in Marketing Cloud Next */ () =>
  lead('Einstein makes small predictions about each person: when they read, how interested they are, how many emails are too many. You use them inside a journey.|Einstein đưa ra các dự đoán nhỏ về từng người: đọc lúc nào, quan tâm tới đâu, gửi bao nhiêu là quá nhiều. Bạn dùng chúng ngay trong journey.') +
  play('hour') +
  h2('Four predictions|Bốn tính năng') +
  cards(['clock','Best time to send|Giờ gửi tốt nhất','For each person. Called Send Time Optimization.|Cho từng người. Gọi là Send Time Optimization.'],
    ['shield','Real opens only|Chỉ tính lượt mở thật','Leaves out opens and clicks made by machines. Called Metrics Guard.|Loại lượt mở, lượt bấm do máy tạo ra. Gọi là Metrics Guard.'],
    ['score','Who is interested?|Ai đang quan tâm?','Predicts who will open, click or buy. Called Engagement Scoring.|Dự đoán ai sẽ mở, bấm hoặc mua. Gọi là Engagement Scoring.'],
    ['mail','How many is too many?|Bao nhiêu là quá nhiều?','Finds a comfortable number of emails. Called Engagement Frequency.|Tìm số email vừa phải. Gọi là Engagement Frequency.']) +
  h2('Which edition do you have?|Bạn đang dùng edition nào?') +
  pairs(['ok','Growth|Growth','Best time to send, real opens only.|Giờ gửi tốt nhất, chỉ tính lượt mở thật.','target','Advanced|Advanced','All four.|Đủ cả bốn.']) +
  h2('Example inside a journey|Ví dụ trong một journey') +
  ifs(['Very interested|Rất quan tâm','Show the new tents|Giới thiệu lều mới'], ['A little interested|Hơi quan tâm','Send a buying guide|Gửi cẩm nang chọn mua'], ['Not interested lately|Gần đây ít quan tâm','Wait a few weeks|Chờ vài tuần']) +
  h2('Two relatives|Hai tính năng họ hàng') +
  cards(['split','A path for each person|Mỗi người một nhánh','AI picks the next step in the journey. Called Personalized Paths.|AI chọn bước tiếp theo trong journey. Gọi là Personalized Paths.'],
    ['rules','Points by your own rules|Chấm điểm theo quy tắc của bạn','Not AI: you decide how many points. Called Engagement and Fit scoring.|Không phải AI: bạn quyết định số điểm. Gọi là Engagement và Fit scoring.']),
/* 7 Einstein in the older products */ () =>
  lead('Marketing Cloud Engagement and Account Engagement have had Einstein for years. If your company uses them, you may already own these features.|Marketing Cloud Engagement và Account Engagement đã có Einstein từ nhiều năm. Nếu công ty bạn đang dùng, có thể bạn đã có sẵn các tính năng này.') +
  h2('Marketing Cloud Engagement: emails to consumers|Marketing Cloud Engagement: email cho người tiêu dùng') +
  cards(['clock','Score, time, frequency|Điểm, giờ gửi, tần suất','The same three ideas as in Marketing Cloud Next.|Cùng ba ý tưởng như ở Marketing Cloud Next.'],
    ['form','Better subject lines|Tiêu đề hay hơn','Shows which words work. Called Copy Insights.|Cho biết từ ngữ nào hiệu quả. Gọi là Copy Insights.'],
    ['image','Picks the picture|Chọn hình ảnh','Chosen when the email is opened. Called Content Selection.|Chọn ngay lúc email được mở. Gọi là Content Selection.'],
    ['warn','Tells you when things change|Báo khi có thay đổi','A badge when results go up or down. Called Messaging Insights.|Hiện dấu hiệu khi kết quả tăng hoặc giảm. Gọi là Messaging Insights.']) +
  h2('How much history does it need?|Cần bao nhiêu dữ liệu cũ?') +
  nums(['7','days at least|ngày là tối thiểu'], ['28','days recommended|ngày là mức nên có'], ['90','days for the best result|ngày để có kết quả tốt nhất']) +
  h2('Account Engagement: selling to companies|Account Engagement: bán cho doanh nghiệp') +
  cards(['score','Who is ready to talk?|Ai đã sẵn sàng nói chuyện?','A score from 0 to 100. Called Behavior Scoring.|Điểm từ 0 tới 100. Gọi là Behavior Scoring.'],
    ['funnel','Who may become a customer?|Ai dễ thành khách hàng?','Called Lead Scoring.|Gọi là Lead Scoring.'],
    ['chart','Why did it work?|Vì sao hiệu quả?','Called Campaign Insights and Attribution.|Gọi là Campaign Insights và Attribution.'],
    ['rank','Which companies first?|Ưu tiên công ty nào?','Called Key Accounts Identification.|Gọi là Key Accounts Identification.']),
/* 8 Intelligent Context */ () =>
  lead('An AI assistant is only as good as what it can read. Intelligent Context is a workshop where you test how your PDFs and documents are read, before the assistant uses them.|Trợ lý AI chỉ giỏi khi đọc được đúng thứ cần đọc. Intelligent Context là nơi bạn thử xem file PDF và tài liệu được đọc ra sao, trước khi giao cho trợ lý dùng.') +
  play('cut') +
  h2('From a pile of files to good answers|Từ đống file tới câu trả lời đúng') +
  steps(['sheet','Add samples|Thêm file mẫu','A few typical documents.|Vài tài liệu tiêu biểu.'],
    ['form','Check the questions|Duyệt câu hỏi','What will people ask?|Mọi người sẽ hỏi gì?'],
    ['lens','Adjust the reading|Chỉnh cách đọc','How to cut pages into passages.|Cách chia trang thành từng đoạn.'],
    ['score','Test|Thử','Look at the answers and the quality score.|Xem câu trả lời và điểm chất lượng.'],
    ['ok','Switch it on|Bật lên','Then connect it to the assistant.|Rồi nối với trợ lý.']) +
  h2('Example: the brand guide|Ví dụ: tài liệu thương hiệu') +
  ifs(['Question|Câu hỏi','“How do we address customers?”|“Mình xưng hô với khách thế nào?”'], ['Passage found|Đoạn tìm được','Brand guide, page 4|Tài liệu thương hiệu, trang 4'], ['Answer|Câu trả lời','“Friendly, by first name”, with a link to the page|“Thân thiện, gọi bằng tên”, kèm đường dẫn tới trang đó']) +
  h2('Three surprises|Ba điều dễ bất ngờ') +
  cards(['box','Samples are only samples|File mẫu chỉ là mẫu','Load the real documents separately.|Tài liệu thật phải nạp riêng.'],
    ['key','Locked once it is on|Bật rồi là khóa','To change it, make a copy.|Muốn sửa thì tạo bản sao.'],
    ['coins','Small change, full bill|Sửa nhỏ, tốn cả lượt','One change can make it read everything again.|Một thay đổi có thể khiến hệ thống đọc lại tất cả.']) +
  h2('Numbers worth remembering|Con số nên nhớ') +
  nums(['30','sample files at most, 20 MB each|file mẫu tối đa, mỗi file 20 MB'], ['100','test questions from one CSV file|câu hỏi thử từ một file CSV'], ['600','credits for each MB, before volume discounts|credit cho mỗi MB, trước khi giảm theo số lượng']),
/* 9 Agent Memory of Data 360 */ () =>
  lead('Customers do not like repeating themselves. This feature lets AI assistants remember earlier conversations, and share that memory. It used to be called Agent Context Engine, or ACE.|Khách không thích phải nhắc lại từ đầu. Tính năng này giúp các trợ lý AI nhớ những lần trò chuyện trước và dùng chung trí nhớ đó. Tên cũ là Agent Context Engine, viết tắt ACE.') +
  play('memory') +
  h2('How it remembers|Nó nhớ như thế nào') +
  steps(['chat','A conversation|Một cuộc trò chuyện','“I need a tent for four.”|“Mình cần lều cho bốn người.”'],
    ['funnel','Keep what matters|Giữ điều quan trọng','“Family of four, wants a tent.”|“Nhà bốn người, muốn mua lều.”'],
    ['pull','Prepare the summary|Chuẩn bị tóm tắt','Memory plus customer data, on request.|Trí nhớ kèm dữ liệu khách, khi được hỏi.'],
    ['robot','Answer better|Trả lời tốt hơn','“Still looking for a tent for four?”|“Anh chị vẫn đang tìm lều cho bốn người ạ?”']) +
  h2('Three things it keeps|Ba thứ nó giữ lại') +
  cards(['sheet','Summaries|Tóm tắt','What a conversation was about.|Cuộc trò chuyện nói về gì.'],
    ['person','Facts|Sự thật về khách','“Has two children.”|“Có hai con.”'],
    ['score','Preferences|Sở thích','“Likes light equipment.” Fades if not confirmed again.|“Thích đồ nhẹ.” Mờ dần nếu không được nhắc lại.']) +
  h2('Before you start|Trước khi bắt đầu') +
  cards(['key','Two names are final|Hai mục không sửa được','The agent’s technical name and its data space.|Tên kỹ thuật của agent và data space.'],
    ['code','A developer is needed|Cần lập trình viên','Conversations do not arrive by themselves.|Hội thoại không tự chảy vào.'],
    ['shield','Memory needs rules|Trí nhớ cần có quy tắc','Who may see it, and who checks it?|Ai được xem, ai kiểm tra?']) +
  h2('Not the same as|Đừng nhầm với') +
  pairs(['many','Agent Memory of Data 360|Agent Memory của Data 360','For many assistants, also outside Salesforce. Status not stated.|Cho nhiều trợ lý, cả ngoài Salesforce. Trạng thái chưa ghi rõ.','robot','Agent Memory of Agentforce|Agent Memory của Agentforce','For one agent and its users. Generally available.|Cho một agent và người dùng của nó. Đã phát hành chính thức.']),
/* 10 Marketing agents */ () =>
  lead('Agents are the ones who do the work: they draft, look for people and write reports. You give the goal and approve the result.|Agent là bên làm việc: soạn nháp, tìm khách, viết báo cáo. Bạn đưa mục tiêu và duyệt kết quả.') +
  h2('How you work with an agent|Làm việc với agent như thế nào') +
  steps(['target','Set a goal|Đặt mục tiêu','“More tent orders.”|“Thêm đơn hàng lều.”'],
    ['robot','It prepares|Nó chuẩn bị','People, content and channels.|Khách, nội dung và kênh gửi.'],
    ['person','You approve|Bạn duyệt','Or send it back with changes.|Hoặc trả lại kèm yêu cầu sửa.'],
    ['mail','It runs|Chạy','And adjusts along the way.|Và điều chỉnh trong lúc chạy.']) +
  h2('Who can help with what?|Ai giúp được việc gì?') +
  cards(['form','Writes the content|Viết nội dung','Called Agentic Content. From Growth.|Gọi là Agentic Content. Có từ Growth.'],
    ['calendar','Runs campaigns|Chạy chiến dịch','Called Agentic Campaigns.|Gọi là Agentic Campaigns.'],
    ['group','Finds the audience|Tìm nhóm khách','You describe it in words. Called Data 360 Marketing Agent.|Bạn mô tả bằng lời. Gọi là Data 360 Marketing Agent.'],
    ['chart','Explains the results|Giải thích kết quả','Called Generate Campaign Insights.|Gọi là Generate Campaign Insights.']) +
  h2('For companies that sell to companies|Cho doanh nghiệp bán hàng cho doanh nghiệp') +
  cards(['lens','Finds companies|Tìm công ty','Called Account Discovery Agent.|Gọi là Account Discovery Agent.'],
    ['chat','Talks to buyers|Trò chuyện với người mua','Called Buyer Engagement Agent.|Gọi là Buyer Engagement Agent.']),
/* 11 Cost and licenses */ () =>
  lead('There are three bills: a fixed price for the package, credits for what agents do, and credits for the data they use. Prices are US list prices of December 2026.|Có ba khoản tiền: giá cố định của gói, credit cho việc agent làm, và credit cho dữ liệu được dùng. Đây là giá list tại Mỹ, tháng 12/2026.') +
  play('bill') +
  h2('Three bills|Ba khoản tiền') +
  cards(['calendar','The package|Gói','A fixed price each month.|Giá cố định mỗi tháng.'],
    ['robot','Agent work|Việc của agent','Counted in Flex Credits.|Tính bằng Flex Credits.'],
    ['tables','Data use|Dùng dữ liệu','Counted in Data 360 credits.|Tính bằng Data 360 credits.']) +
  h2('Packages, per month|Các gói, mỗi tháng', 'For one Salesforce org, billed yearly.|Cho một org Salesforce, trả theo năm.') +
  nums(['$1,500|$1.500','Marketing Cloud Next Growth'], ['$3,250|$3.250','Marketing Cloud Next Advanced'], ['$10,000|$10.000','Marketing Intelligence'], ['$11,000|$11.000','Intelligence+, with the older Datorama platform|Intelligence+, kèm nền tảng Datorama đời trước']) +
  h2('What does use cost?|Dùng thì tốn bao nhiêu?', 'Worked out from the list price of $500 for 100,000 credits.|Tính từ giá list $500 cho 100.000 credit.') +
  ifs(['1 agent action|1 hành động của agent','20 credits, or $0.10|20 credit, tức $0,10'], ['1,000 agent actions|1.000 hành động','20,000 credits, or $100|20.000 credit, tức $100'], ['100 MB of documents|100 MB tài liệu','60,000 credits|60.000 credit']) +
  h2('Included or extra?|Có sẵn hay tính thêm?') +
  cards(['ok','Included|Có sẵn','MPI and, depending on the edition, Einstein.|MPI và Einstein, tùy theo edition.'],
    ['bag','Extra|Tính thêm','Marketing Intelligence and all credits you use.|Marketing Intelligence và mọi credit bạn dùng.'],
    ['form','Before asking for a price|Trước khi hỏi giá','Collect these six answers.|Chuẩn bị sẵn sáu câu trả lời.']),
/* 12 Real-life scenarios */ () =>
  lead('Start from the problem, not from the product. Find the picture closest to your situation. The combinations are suggestions, not official recipes.|Hãy bắt đầu từ vấn đề, không phải từ sản phẩm. Tìm hình giống tình huống của bạn nhất. Các cách kết hợp là gợi ý, không phải công thức chính thức.') +
  h2('Emails and messages|Email và tin nhắn') +
  cards(['mail','Everyone gets the same email|Ai cũng nhận cùng một email','And few people open it.|Và ít người mở.'],
    ['clock','Emails arrive at a bad time|Email đến không đúng lúc','They sink in the inbox.|Rồi chìm trong hộp thư.'],
    ['person','Small team, many campaigns|Team nhỏ, nhiều chiến dịch','There is no time to prepare them all.|Không đủ thời gian chuẩn bị hết.']) +
  h2('Money and customers|Tiền và khách hàng') +
  cards(['coins','Too many ads, no overview|Nhiều quảng cáo, không nắm được','Every platform has its own report.|Mỗi nền tảng một báo cáo riêng.'],
    ['funnel','Sales says the leads are poor|Đội bán hàng chê lead kém','Marketing and sales see different things.|Marketing và bán hàng nhìn hai kiểu.'],
    ['group','Waiting for the data team|Phải chờ đội dữ liệu','For every new group of customers.|Mỗi lần cần một nhóm khách mới.']) +
  h2('AI assistants|Trợ lý AI') +
  cards(['chat','The assistant forgets|Trợ lý hay quên','Customers repeat everything.|Khách phải nói lại từ đầu.'],
    ['form','AI texts sound wrong|AI viết không đúng giọng','They do not sound like your brand.|Không giống giọng thương hiệu của bạn.']) +
  h2('What others have reached|Những nơi khác đã đạt được', 'Published by Salesforce. Your results may differ.|Do Salesforce công bố. Kết quả của bạn có thể khác.') +
  nums(['+22%','click-through rate, Formula One|tỷ lệ bấm, Formula One'], ['80%','open rate at best, in a pilot by V Point, Japan|tỷ lệ mở cao nhất, thử nghiệm của V Point, Nhật'], ['2.5 → 0.5|2,5 → 0,5','days to hand over a lead, CMES Robotics, Korea|ngày để chuyển một lead, CMES Robotics, Hàn Quốc']),
/* 13 Release status and limits */ () =>
  lead('Salesforce shows many features before they are finished. Always check the label before you promise something. This page shows 23 December 2026.|Salesforce giới thiệu nhiều tính năng khi chưa hoàn thiện. Hãy luôn xem nhãn trước khi hứa điều gì. Trang này theo tình hình ngày 23/12/2026.') +
  h2('What do the labels mean?|Các nhãn nghĩa là gì?') +
  cards(['ok','GA|GA','Finished and supported.|Đã hoàn thiện và được hỗ trợ.'],
    ['ab','Beta|Beta','You can try it, but it can change.|Dùng thử được, nhưng có thể thay đổi.'],
    ['clock','Preview|Preview','Announced for a coming release.|Đã công bố cho bản sắp tới.'],
    ['newbie','No label|Không có nhãn','Ask before you rely on it.|Hãy hỏi trước khi dựa vào nó.']) +
  h2('Where do things stand?|Hiện đang ở đâu?') +
  ifs(['Agentic Campaigns','GA'], ['Personalized Paths','GA'], ['Budget Reallocation','Beta'], ['Data Guardian','Beta'], ['Agent Memory (Data 360)','No label|Không có nhãn'], ['Intelligent Context','No label|Không có nhãn'], ['AI Scoring','Preview, Spring ’27']) +
  h2('Things move|Mọi thứ còn thay đổi') +
  cards(['calendar','Coming in Spring ’27|Sắp có ở Spring ’27','Still a preview, so it can change.|Vẫn là preview, nên có thể đổi.'],
    ['bin','Taken back|Bị rút lại','Resetting scores with a flow was announced, then removed.|Reset điểm bằng flow đã được công bố rồi lại gỡ.']),
/* 14 Tips and troubleshooting */ () =>
  lead('Find the picture that matches your problem, then check the causes from top to bottom.|Tìm hình giống vấn đề bạn gặp, rồi kiểm tra các nguyên nhân từ trên xuống.') +
  h2('What is going wrong?|Bạn đang gặp chuyện gì?') +
  fixes(['off','The dashboard is empty or shows an error|Dashboard trống hoặc báo lỗi',['Was it installed before Winter ’26? Install it again.|Đã cài trước Winter ’26? Hãy cài lại.','Several currencies, but no exchange rates?|Dùng nhiều tiền tệ mà thiếu tỷ giá?','Does the reader have both permissions?|Người xem đã có đủ hai quyền chưa?']],
    ['score','Einstein shows no scores|Einstein không có điểm',['Is there enough history?|Đã có đủ dữ liệu cũ chưa?','Is it part of your edition?|Edition của bạn có tính năng đó không?','Is it switched on in Setup?|Đã bật trong Setup chưa?']],
    ['robot','The campaign agent will not start|Agent chiến dịch không chạy',['Is there a published group of customers?|Đã có nhóm khách được publish chưa?','Is the goal linked to a conversion?|Mục tiêu đã gắn với conversion chưa?','Are there credits left?|Còn credit không?']],
    ['chat','The assistant does not remember|Trợ lý không nhớ gì',['Does your application send the conversations?|Ứng dụng có gửi hội thoại sang không?','Is the agent Active?|Agent đã ở trạng thái Active chưa?','Is it the right customer record?|Có đúng hồ sơ khách không?']],
    ['coins','The bill is higher than expected|Hóa đơn cao hơn dự tính',['Were documents read again after a small change?|Tài liệu có bị đọc lại sau một thay đổi nhỏ?','Is the advanced reading used where simple reading is enough?|Có dùng cách đọc nâng cao trong khi cách thường là đủ?','How many actions do the agents take?|Các agent thực hiện bao nhiêu hành động?']]) +
  h2('Four good habits|Bốn thói quen tốt') +
  cards(['ok','Start with what you own|Bắt đầu từ thứ đã có','MPI and Einstein first.|Dùng MPI và Einstein trước.'],
    ['person','Keep a person in charge|Luôn có người chịu trách nhiệm','Above all for money and messages.|Nhất là với tiền và tin nhắn.'],
    ['form','Agree on names|Thống nhất cách đặt tên','Reports depend on it.|Báo cáo phụ thuộc vào đó.'],
    ['lens','Try it on a small scale|Thử ở quy mô nhỏ','Then look at the credits used.|Rồi xem đã tốn bao nhiêu credit.']),
/* 15 Learning path and sources */ () =>
  lead('New to this? Follow these steps from left to right. Click a picture to open the lesson.|Bạn mới bắt đầu? Đi theo các bước này từ trái sang phải. Bấm vào hình để mở bài.') +
  h2('Understand the idea|Hiểu ý tưởng') +
  road(['loop','how-it-works','How it works|Cách hoạt động','The whole picture.|Bức tranh tổng thể.'], ['rank','what-intelligence-can-do','What it can do|Nó làm được gì','And its limits.|Và các giới hạn.'], ['frame','foundations-and-concepts','The foundations|Nền tảng','Three parts and the names.|Ba phần và các tên gọi.'], ['robot','intelligence-and-agentforce','And Agentforce?|Còn Agentforce?','Knowing and doing.|Hiểu biết và hành động.']) +
  h2('Measure|Đo lường') +
  road(['sheet','marketing-performance-intelligence','Your own channels|Các kênh của bạn','The included reports.|Báo cáo có sẵn.'], ['chart','marketing-intelligence','All channels|Mọi kênh','With ads.|Có cả quảng cáo.'], ['target','ads-and-budgets','Budgets|Ngân sách','Where the money goes.|Tiền đi đâu.']) +
  h2('Predict and remember|Dự đoán và ghi nhớ') +
  road(['clock','einstein-in-marketing-cloud-next','Einstein|Einstein','Time, interest, frequency.|Giờ gửi, mức quan tâm, tần suất.'], ['lens','intelligent-context','Documents|Tài liệu','What the AI can read.|AI đọc được gì.'], ['note','agent-memory-of-data-360','Memory|Trí nhớ','What the AI remembers.|AI nhớ được gì.']) +
  h2('Put it to use|Đem ra dùng') +
  road(['robot','marketing-agents','Agents|Agent','Who does what.|Ai làm việc gì.'], ['group','real-life-scenarios','Scenarios|Tình huống','Start from a problem.|Bắt đầu từ vấn đề.'], ['coins','cost-and-licenses','Cost|Chi phí','Three bills.|Ba khoản tiền.'], ['calendar','release-status-and-limits','Status|Trạng thái','What is ready.|Cái gì đã sẵn sàng.']),
/* 16 How it works */ () => flowHTML(),
];
//# end
