// What is special to the Braze study map: sources, rows, pictures and pages.
// scripts/build_study_pages.py puts each "//# name" part in place of the same part of the Personalization map.
// Every text on a page is 'English|Vietnamese'.
//# sources
const B = (title, path) => ['help', title, 'https://www.braze.com/docs/user_guide/' + path];
const A = {};
const S = {
  start:B('Get started: Braze overview','get_started'),
  users:B('Get started: Users and segments','get_started/users_and_segments'),
  campaigns:B('Get started: Campaigns and Canvases','get_started/campaigns_and_canvases'),
  workspace:B('Get started: Workspaces','get_started/workspaces'),
  sales:B('Manage leads with Salesforce Sales Cloud','get_started/b2b_use_cases/b2b_salesforce_sales_cloud'),
  bdp:B('Braze Data Platform','data'),
  points:B('Data points (legacy)','data/infrastructure/data_points'),
  billing:B('Billing','administer/global/billing'),
  attrs:B('Custom attributes','data/activation/attributes/custom_attributes'),
  props:B('Custom event properties','data/activation/events/custom_events/custom_event_properties'),
  purchase:B('Purchase events','data/activation/events/purchase_events'),
  profile:B('User profiles','audience/manage_audience/user_profiles'),
  lifecycle:B('User profile lifecycle','data/unification/user_data/user_profile_lifecycle'),
  anon:B('Anonymous users','data/unification/user_data/user_profile_lifecycle/anonymous_users'),
  merge:B('User merge behavior','audience/manage_audience/merge_duplicate_users/merge_behavior'),
  mergeApi:['dev','POST: Merge users','https://www.braze.com/docs/api/endpoints/user_data/post_users_merge'],
  import:B('Import users','audience/manage_audience/import_users'),
  cdi:B('Cloud Data Ingestion','data/unification/cloud_ingestion'),
  zero:B('Zero-copy personalization using CDI','data/unification/cloud_ingestion/zero_copy_sync'),
  transform:B('Data Transformation','data/unification/data_transformation'),
  currents:B('Braze Currents','data/distribution/braze_currents'),
  export:B('Export Braze data','data/distribution/export_braze_data'),
  catalog:B('Catalogs','data/activation/catalogs'),
  catNew:B('Create a catalog','data/activation/catalogs/create'),
  selection:B('Selections','data/activation/catalogs/selections'),
  segment:B('Create a segment','audience/segments/creating_a_segment'),
  segFilter:B('Segments','audience/segments'),
  ext:B('Segment Extensions','audience/segments/segment_extension'),
  semantics:B('Segmentation filter semantics','audience/segments/segmentation_filter_semantics'),
  subs:B('Subscription status','audience/subscription_preferences/subscription_status'),
  groups:B('Subscription groups','audience/subscription_preferences/subscription_groups'),
  gcg:B('Global Control Group','audience/global_control_group'),
  suppress:B('Suppressions','audience/suppression_lists'),
  delivery:B('Delivery and entry types','messaging/messaging_fundamentals/delivery_and_entry_types'),
  trigger:B('Action-based delivery','messaging/campaigns/schedule_your_campaign/triggered_delivery'),
  reelig:B('Re-eligibility','messaging/messaging_fundamentals/re_eligibility'),
  conv:B('Conversion events','messaging/messaging_fundamentals/conversion_events'),
  caps:B('Frequency capping','messaging/messaging_fundamentals/frequency_capping'),
  rate:B('Rate limiting','messaging/messaging_fundamentals/rate_limiting'),
  quiet:B('Quiet hours','messaging/messaging_fundamentals/quiet_hours'),
  priority:B('Message Prioritization','messaging/messaging_fundamentals/message_prioritization'),
  know:B('Know before you send','messaging/messaging_fundamentals/know_before_you_send'),
  test:B('Send test messages','messaging/messaging_fundamentals/sending_test_messages'),
  canvasBasics:B('Canvas basics','messaging/canvas/canvas_basics'),
  canvasNew:B('Create a Canvas','messaging/canvas/create_a_canvas'),
  canvasEdit:B('Edit Canvases after launch','messaging/canvas/managing_canvases/change_your_canvas_after_launch'),
  exit:B('Exit criteria','messaging/canvas/create_a_canvas/exit_criteria'),
  steps:B('Canvas components','messaging/canvas/canvas_components'),
  action:B('Action Paths','messaging/canvas/canvas_components/action_paths'),
  audience:B('Audience Paths','messaging/canvas/canvas_components/audience_paths'),
  delay:B('Delay','messaging/canvas/canvas_components/delay_step'),
  experiment:B('Experiment Paths','messaging/canvas/canvas_components/experiment_step'),
  update:B('User Update','messaging/canvas/canvas_components/user_update'),
  context:B('Context','messaging/canvas/canvas_components/context'),
  push:B('Push','channels/push'),
  email:B('Email setup','channels/email/email_setup'),
  sms:B('SMS, MMS, and RCS','channels/sms_mms_and_rcs'),
  whatsapp:B('WhatsApp','channels/whatsapp'),
  line:B('LINE','channels/line'),
  webhook:B('Webhooks','channels/webhooks'),
  iam:B('In-app messages','channels/in_app_messages'),
  cards:B('Content Cards','channels/content_cards'),
  banners:B('Banners','channels/banners'),
  liquid:B('Liquid','messaging/design_and_edit/personalize/liquid'),
  fallback:B('Set default values','messaging/design_and_edit/personalize/liquid/setting_default_values'),
  abort:B('Abort messages','messaging/design_and_edit/personalize/liquid/aborting_messages'),
  cc:B('Make a Connected Content API call','messaging/design_and_edit/personalize/connected_content/making_an_api_call'),
  ccRetry:B('Connected Content retries','messaging/design_and_edit/personalize/connected_content/connected_content_retries'),
  ccCache:B('Cache Connected Content responses','messaging/design_and_edit/personalize/connected_content/caching_responses'),
  blocks:B('Content Blocks','messaging/design_and_edit/content_blocks'),
  promo:B('Promotion codes','messaging/design_and_edit/personalize/sources/promotion_codes'),
  ai:B('BrazeAI','brazeai'),
  timing:B('Intelligent Timing','brazeai/intelligence_suite/intelligent_timing'),
  channel:B('Intelligent Channel filter','brazeai/intelligence_suite/intelligent_channel'),
  churn:B('Predictive Churn','brazeai/predictive_suite/predictive_churn'),
  events:B('Predictive Events','brazeai/predictive_suite/predictive_events'),
  operator:B('BrazeAI Operator','brazeai/operator'),
  agents:B('Braze Agents','brazeai/agents'),
  standards:B('Agentic Standards','brazeai/agents/agentic_standards'),
  conversation:B('Conversational Agent','brazeai/agents/conversational_agent'),
  connect:B('Operator Connect','brazeai/mcp_server/operator_connect'),
  optimizer:B('Content Optimizer','brazeai/content_optimizer'),
  go:B('Decisioning Studio Go','brazeai/decisioning_studio_go'),
  pro:B('Decisioning Studio Pro','brazeai/decisioning_studio'),
  ab:B('Create multivariate and A/B tests','messaging/ab_testing/create_tests'),
  abOpt:B('Optimizing A/B tests','messaging/ab_testing/optimizations'),
  abRead:B('A/B test analytics','messaging/ab_testing/analytics'),
  canvasRep:B('Canvas analytics','analytics/reports/canvas_analytics'),
  funnel:B('Funnel reports','analytics/reports/funnel_reports'),
  query:B('Query Builder','analytics/reports/query_builder'),
  influenced:B('Influenced opens','analytics/tracking/influenced_opens'),
  certDocs:B('Braze Certification (Docs)','administer/personal/braze_certification'),
  cert:['ext','Braze Certification','https://learning.braze.com/page/certification'],
  path:['ext','Practitioner learning path','https://learning.braze.com/page/practitioner'],
  bootcamp:['ext','Practitioner bootcamp','https://learning.braze.com/page/braze-certified-practitioner-bootcamp'],
  credly:['ext','Credly · Braze Certified Practitioner','https://www.credly.com/org/braze/badge/braze-certified-practitioner-ap'],
  release:['ext','Braze release notes','https://www.braze.com/docs/releases/home'],
  deal:['ext','Press release, 20 October 2026 (SEC)','https://www.sec.gov/Archives/edgar/data/0001108524/000119312526425881/d516983dex991.htm'],
  proxy:['ext','Proxy statement, 30 November 2026 (SEC)','https://www.sec.gov/Archives/edgar/data/0001676238/000114036126045933/ny20084397x2_defm14a.htm'],
};
//# stages
const STAGES = [['Understand',[16,0,1],'Tìm hiểu'],['Know the customer',[2,3,4,5],'Hiểu khách hàng'],['Send',[7,8,9,6],'Gửi tin'],['Make it better',[10,11,12],'Làm cho hay hơn'],['Plan',[13,14,15],'Lên kế hoạch']];
//# flow
const loopHTML = () => {
  const box = (g, k, im, name, what, eg) => { found?.push([im, name, what]);
    return `<button class="box card s${g}" data-go="${cardId('how-it-works', name)}">${pic(im)}<em>${k}</em><h3>${t(name)}</h3><p>${t(what)}</p><small><b>${L('Example', 'Ví dụ')}</b> ${t(eg)}</small>${see()}</button>`; };
  return `<div class="cycle"><div class="boxes">` +
    box(1, 1, 'watch', 'Listen|Lắng nghe', 'The app and website report what each person does.|App và website báo lại từng việc khách làm.', 'Lan puts a tent in the cart and leaves.|Lan bỏ lều vào giỏ rồi thoát ra.') +
    box(2, 2, 'person', 'Understand|Hiểu', 'Braze adds it to that person’s profile and groups.|Braze ghi vào hồ sơ của người đó và xếp nhóm.', 'Lan is now in “left something in the cart”.|Lan vào nhóm “bỏ quên giỏ hàng”.') +
    box(3, 3, 'mail', 'Act|Hành động', 'A message goes out on a channel that suits the person.|Một tin được gửi qua kênh hợp với người đó.', 'One hour later: “Your tent is still here.”|Một giờ sau: “Lều của bạn vẫn còn đây.”') +
    box(4, 4, 'loop', 'Learn|Rút kinh nghiệm', 'What the person does next comes back as new information.|Việc khách làm tiếp theo quay về thành thông tin mới.', 'Lan buys. No more reminders.|Lan mua rồi. Không nhắc nữa.') +
    `</div><div class="back"><span>${L('Starts again with everything the person does', 'Lặp lại mỗi khi khách làm điều gì đó')}</span></div></div>`; };
const flowHTML = () => {
  const step = (k, name, what, part, a) => `<section class="step"><div class="what"><em>${k}</em><h3>${t(name)}</h3><p>${t(what)}</p><small>${L('Braze name', 'Tên trong Braze')}: ${part}</small></div><div class="lane both"><div>${t(a)}</div></div></section>`;
  const when = (name, who, ...items) => `<div><h3>${t(name)}</h3><small>${t(who)}</small><ul>${items.map(x => `<li>${t(x)}</li>`).join('')}</ul></div>`;
  const word = (name, like, is) => `<div><b>${name}</b><span>${t(like)}</span><p>${t(is)}</p></div>`;
  return `<div class="flow">${h2('What is it?|Nó là gì?', 'Think of a good shop assistant. They notice what you look at, remember what you like, and speak up at the right moment. Braze does this for thousands of customers at once, in the app, by email, by push and by text message.|Hãy nghĩ tới một người bán hàng giỏi. Họ để ý bạn xem gì, nhớ bạn thích gì, và lên tiếng đúng lúc. Braze làm việc đó cho hàng nghìn khách cùng lúc, trong app, qua email, push và tin nhắn.')}${loopHTML()}` +
  h2('Example: the forgotten tent|Ví dụ: chiếc lều bị bỏ quên', 'An example outdoor shop. Read from top to bottom.|Một shop đồ dã ngoại làm ví dụ. Đọc từ trên xuống.') +
  step(1, 'Something happens|Có chuyện xảy ra', 'The app tells Braze at once.|App báo cho Braze ngay.', 'SDK, custom event', 'Lan adds a tent to the cart|Lan thêm lều vào giỏ') +
  step(2, 'The journey starts|Hành trình bắt đầu', 'That action is the way in.|Hành động đó là cửa vào.', 'Canvas, action-based entry', 'Lan enters “Forgotten cart”|Lan vào “Bỏ quên giỏ hàng”') +
  step(3, 'Wait a little|Chờ một chút', 'Maybe the person buys without help.|Có thể khách tự mua, không cần nhắc.', 'Delay', 'One hour|Một giờ') +
  step(4, 'Leave if done|Mua rồi thì dừng', 'Whoever buys drops out of the journey.|Ai đã mua thì rời hành trình.', 'Exit criteria', 'Minh bought: no message. Lan did not: go on|Minh đã mua: không gửi. Lan chưa mua: đi tiếp') +
  step(5, 'Write it for one person|Viết riêng cho một người', 'Name and product are filled in.|Điền sẵn tên và sản phẩm.', 'Liquid, catalog', '“Hi Lan, your four-person tent is still here”|“Chào Lan, chiếc lều 4 người vẫn còn đây”') +
  step(6, 'Respect the limits|Tôn trọng giới hạn', 'Not at night, not too often.|Không gửi ban đêm, không gửi quá nhiều.', 'Quiet hours, frequency capping', 'It is 23:00: wait until morning|Đang 23 giờ: chờ tới sáng') +
  step(7, 'Count the result|Đếm kết quả', 'Did the person buy in time?|Khách có mua trong hạn không?', 'Conversion event', 'Lan buys the next day|Hôm sau Lan mua') +
  `<p class="loop"><svg viewBox="0 0 24 24" aria-hidden="true"><path d="M20 12a8 8 0 1 1-2.5-5.800M20 3v4.500h-4.500"/></svg><span><b>${L('Then back to listening.', 'Rồi quay lại lắng nghe.')}</b> ${L('The purchase is new information too. It can start another journey, for example tips for the first camping trip.', 'Lần mua này cũng là thông tin mới. Nó có thể mở ra hành trình khác, ví dụ mẹo cho chuyến cắm trại đầu tiên.')}</span></p>` +
  h2('Who does what?|Ai làm gì?') + `<div class="when">` +
  when('At the start|Lúc ban đầu', 'Developers, with you|Lập trình viên, cùng với bạn', 'Put the SDK into app and website|Gắn SDK vào app và website', 'Agree which actions to report|Thống nhất cần báo những hành động nào', 'Set up the email domain|Cài đặt domain gửi email') +
  when('For each idea|Với mỗi ý tưởng', 'Marketers|Người làm marketing', 'Choose the people|Chọn người nhận', 'Build the message or journey|Dựng tin nhắn hoặc hành trình', 'Test and launch|Thử rồi chạy') +
  when('All day long|Suốt cả ngày', 'Braze, by itself|Braze tự chạy', 'Update profiles and groups|Cập nhật hồ sơ và nhóm', 'Send, wait, or hold back|Gửi, chờ, hoặc giữ lại', 'Count the results|Đếm kết quả') + '</div>' +
  h2('Braze names, in plain words|Các tên trong Braze, giải thích dễ hiểu', 'You will meet these names in the rest of the map.|Bạn sẽ gặp những tên này ở các phần khác của bản đồ.') + `<div class="words">` +
  word('SDK', 'The ears|Đôi tai', 'A piece of code in your app or website that reports what people do.|Đoạn mã trong app hoặc website, báo lại khách làm gì.') +
  word('User profile', 'The index card|Tấm thẻ khách hàng', 'Everything known about one person.|Mọi điều đã biết về một người.') +
  word('Segment', 'A group with a rule|Nhóm có quy tắc', 'People move in and out by themselves.|Khách tự vào, tự ra khỏi nhóm.') +
  word('Campaign', 'One message|Một tin nhắn', 'For a single purpose, on one or more channels.|Cho một mục đích, trên một hoặc nhiều kênh.') +
  word('Canvas', 'A whole conversation|Cả một cuộc trò chuyện', 'Several steps with waiting and branches.|Nhiều bước, có chờ và có rẽ nhánh.') +
  word('Liquid', 'The blanks in the letter|Chỗ trống trong lá thư', 'Fills in name, product and more for each person.|Điền tên, sản phẩm và thông tin khác cho từng người.') +
  word('Currents', 'The pipe going out|Đường ống đi ra', 'Sends the results on to your data warehouse.|Chuyển kết quả sang kho dữ liệu của bạn.') + '</div></div>'; };
//# pages
const TILE = ['chat','double','person','merge','plug','group','shield','mail','split','phone','hello','robot','chart','rules','warn','target','loop'];
const PAGES = [
/* 0 What Braze is */ () =>
  lead('Braze helps companies talk to their customers. It watches what people do in the app and on the website, and sends each one a fitting message.|Braze giúp công ty trò chuyện với khách hàng. Nó theo dõi khách làm gì trong app và trên website, rồi gửi cho mỗi người một tin phù hợp.') +
  h2('Three jobs|Ba việc chính') +
  steps(['tables','Bring data together|Gom dữ liệu','From app, website, files and data warehouse.|Từ app, website, file và kho dữ liệu.'],
    ['group','Put it to use|Đem ra dùng','Profiles, groups and personal messages.|Hồ sơ, nhóm khách và tin nhắn riêng.'],
    ['chart','Pass it on|Chuyển tiếp','Results go to your other systems.|Kết quả chạy sang các hệ thống khác.']) +
  h2('Two ways to send|Hai cách gửi') +
  pairs(['mail','Campaign|Campaign','One step: “Sale starts today.”|Một bước: “Hôm nay bắt đầu sale.”','split','Canvas|Canvas','Many steps: welcome, wait, tip, offer.|Nhiều bước: chào mừng, chờ, mẹo, ưu đãi.']) +
  h2('How is work organized?|Công việc được sắp xếp thế nào?') +
  cards(['box','Workspace|Workspace','A closed box with its own users and messages.|Một hộp kín, có khách và tin nhắn riêng.'],
    ['phone','App instance|App instance','One version of your app on one platform.|Một phiên bản app trên một nền tảng.'],
    ['ab','Testing workspace|Workspace để test','A copy to practice in, without real customers.|Bản sao để tập làm, không có khách thật.']) +
  h2('What do you pay for?|Trả tiền cho cái gì?') +
  cards(['coins','Credits today|Hiện nay: credit','Counted by messages and agent work.|Tính theo tin gửi và việc của agent.'],
    ['calendar','Data points before|Trước đây: data point','Only on older contracts.|Chỉ còn ở hợp đồng cũ.']),
/* 1 Braze and Salesforce */ () =>
  lead('If you know Marketing Cloud, you already know most ideas in Braze. Learn the new names, and the one big difference: Braze starts from events, not from tables.|Nếu biết Marketing Cloud, bạn đã hiểu phần lớn ý tưởng của Braze. Hãy học tên mới, và một khác biệt lớn: Braze bắt đầu từ sự kiện, không phải từ bảng dữ liệu.') +
  h2('What is it called in Braze?|Trong Braze gọi là gì?', 'Closest match in Marketing Cloud Engagement. Not an official table.|Tên gần nhất trong Marketing Cloud Engagement. Không phải bảng chính thức.') +
  ifs(['Journey Builder','Canvas'], ['Filtered data extension|Data extension đã lọc','Segment'], ['AMPscript','Liquid'], ['HTTPGet','Connected Content'], ['Lookup in a product table|Lookup trong bảng sản phẩm','Catalog'], ['Subscriber Key','external_id'], ['Data extracts|Data extract','Currents']) +
  h2('Where they differ|Khác nhau ở đâu') +
  pairs(['tables','Marketing Cloud Engagement|Marketing Cloud Engagement','Grew up with email: tables, SQL, schedules.|Lớn lên từ email: bảng, SQL, lịch chạy.','flash','Braze|Braze','Grew up with apps: events and quick reactions.|Lớn lên từ app: sự kiện và phản ứng nhanh.']) +
  h2('Salesforce is buying Braze|Salesforce đang mua Braze', 'As of 23 December 2026. The deal is signed, but not closed.|Tính đến 23/12/2026. Đã ký, nhưng chưa hoàn tất.') +
  steps(['form','Signed|Đã ký','October 2026.|Tháng 10/2026.'],
    ['person','Vote|Bỏ phiếu','Braze stockholders, 12 January 2027.|Cổ đông Braze, 12/01/2027.'],
    ['calendar','Closing|Hoàn tất','Expected February 2027 to January 2028.|Dự kiến từ 02/2027 đến 01/2028.']) +
  h2('What does it mean for you?|Với bạn thì sao?') +
  cards(['newbie','Nothing is decided yet|Chưa có gì chốt','No shared product plan has been published.|Chưa công bố kế hoạch sản phẩm chung.'],
    ['idea','What stays useful|Kiến thức luôn dùng được','Events, identity, consent, journeys.|Sự kiện, định danh, sự đồng ý, hành trình.']),
/* 2 User profiles */ () =>
  lead('Each customer has one card in Braze: the user profile. Everything else in Braze, from groups to messages, reads from this card.|Mỗi khách có một tấm thẻ trong Braze: user profile. Mọi thứ khác trong Braze, từ nhóm khách tới tin nhắn, đều đọc từ tấm thẻ này.') +
  h2('What is on the card?|Trên thẻ có gì?') +
  cards(['person','Who they are|Khách là ai','Name, city, loyalty tier. Called attributes.|Tên, thành phố, hạng thành viên. Gọi là attribute.'],
    ['flash','What they do|Khách làm gì','Opened the app, added to cart. Called events.|Mở app, thêm vào giỏ. Gọi là event.'],
    ['bag','What they buy|Khách mua gì','Product, price, time. Called purchases.|Sản phẩm, giá, thời điểm. Gọi là purchase.'],
    ['mail','What they received|Khách đã nhận gì','Messages, opens, clicks.|Tin đã gửi, lượt mở, lượt bấm.']) +
  h2('Attribute or event?|Attribute hay event?', 'The most common question when you plan your data.|Câu hỏi hay gặp nhất khi lên kế hoạch dữ liệu.') +
  pairs(['person','Attribute|Attribute','How things are now: “Favorite: tents”.|Hiện trạng: “Thích: lều”.','flash','Event|Event','What happened, and when: “Viewed a tent, 8 pm”.|Chuyện đã xảy ra, vào lúc nào: “Xem lều, 20 giờ”.']) +
  h2('Two kinds of each|Mỗi loại có hai kiểu') +
  cards(['ok','Standard|Standard','Braze collects them by itself after the SDK is in.|Gắn SDK xong là Braze tự thu thập.'],
    ['code','Custom|Custom','You define them; developers send them.|Bạn định nghĩa, lập trình viên gửi vào.'],
    ['note','Event properties|Event property','Details of one event: which tent, what size.|Chi tiết của một event: lều nào, cỡ nào.']),
/* 3 Who is who */ () =>
  lead('A person may visit your website, install the app and buy a new phone. Braze has to know that all of this is one person. The key is an ID called external_id.|Một người có thể vào website, cài app, rồi đổi điện thoại. Braze phải biết tất cả là cùng một người. Chìa khóa là một mã tên external_id.') +
  h2('From stranger to customer|Từ khách lạ thành khách quen') +
  steps(['newbie','A stranger visits|Khách lạ ghé vào','Braze opens an anonymous card.|Braze mở một thẻ ẩn danh.'],
    ['key','They log in|Khách đăng nhập','The app tells Braze the external_id.|App báo external_id cho Braze.'],
    ['merge','One card|Một tấm thẻ','What was known before is kept or joined.|Điều đã biết trước đó được giữ hoặc ghép vào.']) +
  h2('What happens at login?|Khi đăng nhập thì sao?') +
  ifs(['The ID is new|Mã chưa từng có','The anonymous card becomes the customer’s card|Thẻ ẩn danh trở thành thẻ của khách'], ['The ID already exists|Mã đã có','Only the blanks on the known card are filled|Chỉ điền vào chỗ trống trên thẻ đã có'], ['Both cards say something different|Hai thẻ ghi khác nhau','The known card wins|Giữ theo thẻ đã có']) +
  h2('Names for one person|Các mã của một người') +
  cards(['robot','braze_id|braze_id','Given by Braze. You cannot change it.|Do Braze cấp. Bạn không đổi được.'],
    ['key','external_id|external_id','Your own customer number.|Mã khách hàng của bạn.'],
    ['note','User alias|User alias','A second name for people not logged in.|Tên phụ cho người chưa đăng nhập.']) +
  h2('Be careful|Cẩn thận') +
  cards(['warn','Do not use email as the ID|Đừng dùng email làm mã','Others can guess it.|Người khác đoán được.'],
    ['double','Merging is final|Gộp rồi là xong','There is no undo.|Không hoàn tác được.']),
/* 4 Getting data in and out */ () =>
  lead('Braze is only as good as the data it receives. There are four main doors in, and one big pipe out.|Braze chỉ tốt khi dữ liệu nhận vào tốt. Có bốn cửa vào chính và một đường ống lớn đi ra.') +
  h2('Four doors in|Bốn cửa vào') +
  cards(['phone','SDK|SDK','Code in the app or website. Reports at once.|Đoạn mã trong app hoặc web. Báo ngay lập tức.'],
    ['code','API|API','Your server sends updates.|Server của bạn gửi cập nhật.'],
    ['tables','Cloud Data Ingestion|Cloud Data Ingestion','Reads from your data warehouse on a schedule. Short: CDI.|Đọc từ kho dữ liệu theo lịch. Viết tắt: CDI.'],
    ['sheet','CSV file|File CSV','Uploaded by hand, for a one-time job.|Tải lên bằng tay, cho việc làm một lần.']) +
  h2('Which door for what?|Việc nào dùng cửa nào?') +
  ifs(['Taps in the app|Thao tác trong app','SDK'], ['An order from the cash register|Đơn hàng từ máy tính tiền','API'], ['Loyalty points in Snowflake|Điểm thưởng trong Snowflake','CDI'], ['A guest list from an event|Danh sách khách của một sự kiện','CSV'], ['A survey tool with webhooks|Công cụ khảo sát có webhook','Data Transformation']) +
  h2('The way out|Đường đi ra') +
  cards(['pull','Currents|Currents','A constant stream of results to your warehouse.|Dòng kết quả liên tục tới kho dữ liệu.'],
    ['save','Exports|Export','A file or API call when you need one.|Một file hoặc một lần gọi API khi cần.']) +
  h2('Numbers worth remembering|Con số nên nhớ') +
  nums(['15 min|15 phút','shortest CDI schedule in the dashboard|lịch CDI ngắn nhất trên dashboard'], ['500 MB','largest CSV file for attributes|file CSV lớn nhất cho attribute'], ['50 MB','largest CSV file for custom events|file CSV lớn nhất cho custom event']),
/* 5 Segments */ () =>
  lead('A segment is a group with a rule, such as “looked at tents this week but did not buy”. People join and leave by themselves as their behavior changes.|Segment là nhóm khách có quy tắc, ví dụ “tuần này xem lều nhưng chưa mua”. Khách tự vào, tự ra khi hành vi thay đổi.') +
  h2('Build one|Tạo một segment') +
  steps(['form','Name it|Đặt tên','So that others understand it.|Để người khác hiểu.'],
    ['funnel','Add filters|Thêm filter','Who they are, what they did.|Khách là ai, đã làm gì.'],
    ['merge','Combine|Kết hợp','With AND or OR.|Bằng AND hoặc OR.'],
    ['score','Check the size|Xem số người','Does the number make sense?|Con số có hợp lý không?']) +
  h2('AND or OR?|AND hay OR?') +
  pairs(['funnel','AND|AND','All must be true. The group gets smaller.|Phải đúng tất cả. Nhóm nhỏ lại.','many','OR|OR','One is enough. The group gets bigger.|Đúng một cái là đủ. Nhóm lớn lên.']) +
  h2('How far back can you look?|Nhìn lại được bao xa?') +
  pairs(['calendar','Normal segment|Segment thường','“Bought twice in the last 30 days”: 30 days at most.|“Mua hai lần trong 30 ngày qua”: tối đa 30 ngày.','lens','Segment Extension|Segment Extension','Up to two years, with details such as color or size.|Tới hai năm, có chi tiết như màu hoặc cỡ.']) +
  h2('Easy to get wrong|Dễ nhầm') +
  cards(['clock','“Less than 1 day ago”|“Less than 1 day ago”','It means 24 hours, not today.|Nghĩa là 24 giờ qua, không phải hôm nay.'],
    ['frame','Moving or fixed?|Động hay cố định?','Segments move. For a fixed list, use an extension.|Segment luôn thay đổi. Cần danh sách cố định thì dùng extension.'],
    ['bin','Archiving|Archive','It also stops the messages that use the segment.|Các tin dùng segment đó cũng dừng theo.']),
/* 6 Permission and pressure */ () =>
  lead('Two questions before every send: may we write to this person, and have we written enough already? Braze has a tool for each.|Hai câu hỏi trước mỗi lần gửi: mình có được phép gửi cho người này không, và đã gửi đủ nhiều chưa? Braze có công cụ cho từng câu.') +
  h2('May we write?|Có được gửi không?') +
  cards(['ok','Opted-in|Opted-in','The person clearly said yes.|Khách đã đồng ý rõ ràng.'],
    ['person','Subscribed|Subscribed','Never said no. The normal state of a new profile.|Chưa từng từ chối. Trạng thái mặc định của hồ sơ mới.'],
    ['off','Unsubscribed|Unsubscribed','The person said no.|Khách đã từ chối.'],
    ['list','Subscription groups|Subscription group','Yes to news, no to offers.|Nhận tin tức, không nhận khuyến mãi.']) +
  h2('Have we written enough?|Đã gửi đủ chưa?') +
  cards(['gauge','Frequency capping|Frequency capping','A limit for each person.|Giới hạn cho từng người.'],
    ['clock','Quiet hours|Quiet hours','Nothing at night.|Không gửi ban đêm.'],
    ['funnel','Rate limiting|Rate limiting','A limit on the speed and size of a send.|Giới hạn tốc độ và số lượng gửi.'],
    ['rank','Message Prioritization|Message Prioritization','The important message goes first.|Tin quan trọng được ưu tiên.']) +
  h2('Two limits that sound alike|Hai giới hạn dễ nhầm') +
  pairs(['person','Frequency capping|Frequency capping','Protects the customer: “3 pushes a week”.|Bảo vệ khách: “3 push mỗi tuần”.','gauge','Rate limiting|Rate limiting','Protects your servers and stock: “5,000 a minute”.|Bảo vệ server và kho hàng: “5.000 tin mỗi phút”.']) +
  h2('People who get nothing|Những người không nhận gì') +
  cards(['newbie','Global Control Group|Global Control Group','Kept out on purpose, to compare.|Cố ý không gửi, để so sánh.'],
    ['bin','Suppression list|Suppression list','Kept out by a rule you set.|Bị loại theo quy tắc bạn đặt.']),
/* 7 Campaigns */ () =>
  lead('A campaign is one message for one purpose. It can go to a phone, an inbox, or both at once.|Campaign là một tin nhắn cho một mục đích. Nó có thể tới điện thoại, hộp thư, hoặc cả hai cùng lúc.') +
  h2('From idea to send|Từ ý tưởng tới lúc gửi') +
  steps(['form','Write|Soạn','Choose the channel and the text.|Chọn kênh và nội dung.'],
    ['clock','Choose when|Chọn lúc gửi','By time, by action or by API.|Theo giờ, theo hành động hoặc theo API.'],
    ['group','Choose who|Chọn người nhận','One or more segments.|Một hoặc nhiều segment.'],
    ['target','Choose the goal|Chọn mục tiêu','What counts as success?|Thế nào là thành công?'],
    ['ok','Test and launch|Thử và chạy','Send it to yourself first.|Gửi thử cho mình trước.']) +
  h2('Three ways to start|Ba cách bắt đầu') +
  cards(['calendar','Scheduled|Theo lịch','“Friday at 9.”|“Thứ Sáu lúc 9 giờ.”'],
    ['flash','Action-based|Theo hành động','“When someone signs up.”|“Khi có người đăng ký.”'],
    ['code','API-triggered|Theo API','“When our server says so.”|“Khi server của mình gọi.”']) +
  h2('Which one fits?|Chọn cách nào?') +
  ifs(['Weekly newsletter|Bản tin hằng tuần','Scheduled'], ['Welcome after sign-up|Chào mừng sau khi đăng ký','Action-based'], ['“Your parcel has arrived”|“Đơn hàng đã tới”','API-triggered']) +
  h2('Can someone get it twice?|Có ai nhận hai lần không?') +
  cards(['repeat','Re-eligibility|Re-eligibility','Off at first: each person gets it once.|Ban đầu tắt: mỗi người nhận một lần.']) +
  nums(['4','goals at most in one campaign|mục tiêu tối đa trong một campaign'], ['8','versions at most in one test|phiên bản tối đa trong một lần thử'], ['720','days at most before someone can get it again|ngày tối đa trước khi được nhận lại']),
/* 8 Canvas */ () =>
  lead('A Canvas is a journey. People enter, wait, take different roads, and leave when the goal is reached.|Canvas là một hành trình. Khách đi vào, chờ, rẽ theo các hướng khác nhau, và rời đi khi đạt mục tiêu.') +
  h2('The life of a journey|Một hành trình diễn ra thế nào') +
  steps(['hello','Enter|Đi vào','By schedule, by action or by API.|Theo lịch, theo hành động hoặc API.'],
    ['mail','Get a message|Nhận tin','On any channel.|Trên bất kỳ kênh nào.'],
    ['clock','Wait|Chờ','Hours, days, or until a date.|Vài giờ, vài ngày, hoặc tới một ngày cụ thể.'],
    ['split','Branch|Rẽ nhánh','By behavior or by group.|Theo hành vi hoặc theo nhóm.'],
    ['ok','Leave|Rời đi','At the end, or as soon as the goal is met.|Khi hết hành trình, hoặc ngay khi đạt mục tiêu.']) +
  h2('Four ways to branch|Bốn cách rẽ nhánh') +
  cards(['flash','Action Paths|Action Paths','What did they do after arriving here?|Tới đây rồi, khách làm gì?'],
    ['group','Audience Paths|Audience Paths','Who are they right now?|Ngay lúc này, khách là ai?'],
    ['split','Decision Split|Decision Split','One question, yes or no.|Một câu hỏi, có hoặc không.'],
    ['ab','Experiment Paths|Experiment Paths','By chance, to compare.|Chia ngẫu nhiên, để so sánh.']) +
  h2('The pair everyone mixes up|Cặp ai cũng nhầm') +
  pairs(['flash','Action Paths|Action Paths','Waits and watches: “Did they open the app within a day?”|Chờ và theo dõi: “Trong một ngày có mở app không?”','group','Audience Paths|Audience Paths','Decides at once: “Is this a gold member?”|Quyết định ngay: “Đây có phải khách hạng vàng không?”']) +
  h2('Two quiet helpers|Hai bước hỗ trợ') +
  cards(['person','User Update|User Update','Writes something on the customer’s card.|Ghi thêm thông tin lên thẻ của khách.'],
    ['note','Context|Context','Remembers something for this journey only.|Chỉ nhớ trong hành trình này.']) +
  h2('Numbers worth remembering|Con số nên nhớ') +
  nums(['8','variants at most, plus a control group|variant tối đa, cộng một control group'], ['31','days at most in Action Paths|ngày chờ tối đa ở Action Paths'], ['730','days at most in a Delay|ngày chờ tối đa ở Delay']),
/* 9 Channels */ () =>
  lead('Some channels reach people wherever they are. Others only appear while they use your app or website. Good journeys combine both.|Có kênh tới được khách dù họ ở đâu. Có kênh chỉ hiện khi khách đang dùng app hoặc website. Hành trình tốt kết hợp cả hai.') +
  h2('Reaches people anywhere|Tới khách ở bất cứ đâu') +
  cards(['mail','Email|Email','Room for long content.|Đủ chỗ cho nội dung dài.'],
    ['phone','Push|Push','Short and quick. Needs permission.|Ngắn và nhanh. Cần xin phép.'],
    ['chat','SMS and WhatsApp|SMS và WhatsApp','Very direct. Needs a clear yes.|Rất trực tiếp. Cần khách đồng ý rõ ràng.'],
    ['plug','Webhook|Webhook','Talks to other systems.|Nói chuyện với hệ thống khác.']) +
  h2('Appears in your app or website|Hiện trong app hoặc website') +
  cards(['popup','In-app message|In-app message','Opens over the page, once.|Hiện đè lên trang, một lần.'],
    ['list','Content Card|Content Card','Waits in a list, like a small inbox.|Nằm chờ trong danh sách, như hộp thư nhỏ.'],
    ['banner','Banner|Banner','Has a fixed place in the page.|Có chỗ cố định trong trang.']) +
  h2('What fits the moment?|Lúc nào dùng kênh nào?') +
  ifs(['Sale ends in two hours|Sale còn hai giờ','Push'], ['Monthly tips|Mẹo hằng tháng','Email'], ['Ask for push permission|Xin phép gửi push','In-app message'], ['An offer for the whole week|Ưu đãi cả tuần','Content Card, Banner'], ['Update your CRM|Cập nhật CRM','Webhook']) +
  h2('Before the first send|Trước lần gửi đầu tiên') +
  cards(['gauge','IP warming|IP warming','Start with few emails, then more each day.|Bắt đầu với ít email, rồi tăng dần mỗi ngày.'],
    ['hello','Push primer|Push primer','Explain first, then ask.|Giải thích trước, rồi mới xin phép.']) +
  nums(['30','days at most for a Content Card|ngày tối đa của một Content Card'], ['160','characters in an SMS, 70 with Vietnamese accents|ký tự trong một SMS, 70 nếu có dấu tiếng Việt'], ['4 KB','for a whole push message|cho toàn bộ một tin push']),
/* 10 Personal content */ () =>
  lead('One template, a different message for everyone. Braze fills in the blanks at the moment of sending.|Một mẫu tin, mỗi người đọc một bản khác nhau. Braze điền vào chỗ trống ngay lúc gửi.') +
  h2('Where does the content come from?|Nội dung lấy từ đâu?') +
  cards(['person','The profile|Hồ sơ khách','Name, points, favorite. With Liquid.|Tên, điểm, sở thích. Dùng Liquid.'],
    ['shelf','A catalog|Catalog','Products, prices, shops.|Sản phẩm, giá, cửa hàng.'],
    ['globe','Another system|Hệ thống khác','Weather, stock. With Connected Content.|Thời tiết, tồn kho. Dùng Connected Content.'],
    ['flash','The event itself|Chính event đó','“You just looked at…”|“Bạn vừa xem…”']) +
  h2('How a blank is filled|Chỗ trống được điền thế nào') +
  steps(['form','You write|Bạn viết','Hi {{${first_name}}}!|Chào {{${first_name}}}!'],
    ['lens','Braze looks it up|Braze tra cứu','On Lan’s card.|Trên thẻ của Lan.'],
    ['hello','Lan reads|Lan đọc','Hi Lan!|Chào Lan!']) +
  h2('What if something is missing?|Nếu thiếu thông tin thì sao?') +
  cards(['fill','Set a default|Đặt giá trị mặc định','“Hi friend” instead of “Hi ”.|“Chào bạn” thay vì “Chào ”.'],
    ['off','Do not send|Không gửi','Stop when the message makes no sense. Called abort.|Dừng khi tin không còn ý nghĩa. Gọi là abort.']) +
  h2('Use it again|Dùng lại nhiều lần') +
  cards(['save','Content Blocks|Content Block','Header, footer or offer, kept in one place.|Phần đầu, phần cuối hoặc ưu đãi, để một chỗ.'],
    ['coupon','Promotion codes|Promotion code','A different code for each person.|Mỗi người một mã khác nhau.']) +
  h2('Catalog or Connected Content?|Catalog hay Connected Content?') +
  pairs(['shelf','Catalog|Catalog','Stored in Braze. Fast and steady.|Lưu trong Braze. Nhanh và ổn định.','globe','Connected Content|Connected Content','Asked at the last second. Always fresh, but the other system must keep up.|Hỏi vào phút cuối. Luôn mới, nhưng hệ thống kia phải chịu được tải.']),
/* 11 BrazeAI */ () =>
  lead('BrazeAI is a family of tools. Some learn from what thousands of people did. Others read one case and write or decide. Choose by the job, not by the name.|BrazeAI là một nhóm công cụ. Có loại học từ việc hàng nghìn người đã làm. Có loại đọc một trường hợp rồi viết hoặc quyết định. Hãy chọn theo việc cần làm, đừng chọn theo tên.') +
  h2('Two kinds|Hai loại') +
  pairs(['chart','Learns from results|Học từ kết quả','Best hour, chance of leaving, products to suggest.|Giờ gửi tốt nhất, khả năng rời bỏ, sản phẩm nên gợi ý.','robot','Reads and writes|Đọc và viết','Text, sorting, answers. Does not learn from results.|Viết, phân loại, trả lời. Không học từ kết quả.']) +
  h2('Easy to start with|Dễ bắt đầu') +
  cards(['clock','Intelligent Timing|Intelligent Timing','The best hour for each person.|Giờ tốt nhất cho từng người.'],
    ['phone','Intelligent Channel|Intelligent Channel','The channel each person reacts to.|Kênh mà mỗi người hay phản hồi.'],
    ['chat','Operator|Operator','A helper inside the dashboard.|Trợ lý ngay trong dashboard.']) +
  h2('For bigger plans|Cho kế hoạch lớn hơn') +
  cards(['score','Predictions|Dự đoán','Who may leave, who may buy: 0 to 100.|Ai dễ rời bỏ, ai dễ mua: từ 0 tới 100.'],
    ['shelf','Item recommendations|Gợi ý sản phẩm','Picks from your catalog.|Chọn từ catalog của bạn.'],
    ['robot','Braze Agents|Braze Agents','Write or sort for each person while sending.|Viết hoặc phân loại cho từng người lúc gửi.'],
    ['target','Decisioning Studio|Decisioning Studio','Chooses for each person and keeps learning.|Chọn cho từng người và học liên tục.']) +
  h2('Decisioning Studio: Go or Pro?|Decisioning Studio: Go hay Pro?') +
  pairs(['mail','Go|Go','Recurring emails, more clicks. You set it up yourself.|Email định kỳ, tăng lượt bấm. Bạn tự cài.','coins','Pro|Pro','Any channel, also offers and profit. A Braze team helps.|Mọi kênh, cả ưu đãi và lợi nhuận. Có đội Braze hỗ trợ.']) +
  h2('Keep it safe|Giữ an toàn') +
  cards(['shield','Agentic Standards|Agentic Standards','Checks your rules before launch.|Kiểm tra quy tắc của bạn trước khi chạy.'],
    ['newbie','Still in beta|Còn đang beta','Conversational Agent, Operator Connect, Content Optimizer.|Conversational Agent, Operator Connect, Content Optimizer.']),
/* 12 Testing and results */ () =>
  lead('Many people buy after a message. Some would have bought anyway. Testing shows the difference.|Nhiều người mua sau khi nhận tin. Có người đằng nào cũng mua. Thử nghiệm cho thấy phần khác biệt.') +
  h2('Three ways to compare|Ba cách so sánh') +
  cards(['ab','A/B test|A/B test','Version A or B of one message?|Bản A hay bản B của một tin?'],
    ['split','Experiment Paths|Experiment Paths','Which road in a Canvas?|Nhánh nào trong Canvas?'],
    ['newbie','Control group|Control group','What if we send nothing?|Nếu không gửi gì thì sao?']) +
  h2('What counts as success?|Thế nào là thành công?') +
  steps(['target','Choose the action|Chọn hành động','For example: buys something.|Ví dụ: mua hàng.'],
    ['clock','Set a deadline|Đặt thời hạn','For example: within three days.|Ví dụ: trong ba ngày.'],
    ['chart','Read the rate|Đọc tỷ lệ','How many of those reached did it?|Bao nhiêu người nhận tin đã làm?']) +
  h2('Where do you look?|Xem ở đâu?') +
  ifs(['How did this message do?|Tin này ra sao?','Campaign Analytics'], ['Where do people drop out?|Khách rơi rụng ở đâu?','Funnel report'], ['Do people come back?|Khách có quay lại không?','Retention report'], ['A question no report answers|Câu hỏi không báo cáo nào trả lời','Query Builder (SQL)']) +
  h2('Numbers that fool people|Con số dễ gây hiểu lầm') +
  cards(['mail','Machine opens|Machine open','Opened by software, not by a person.|Do phần mềm mở, không phải người.'],
    ['phone','Influenced opens|Influenced open','Opened the app, but did not tap the push.|Mở app nhưng không bấm vào push.'],
    ['warn','More than 100%|Hơn 100%','Possible with several channels.|Có thể xảy ra khi dùng nhiều kênh.']),
/* 13 The Practitioner exam */ () =>
  lead('Braze Certified Practitioner is the entry exam. It asks whether you know the parts of Braze and when to use which.|Braze Certified Practitioner là kỳ thi nhập môn. Đề hỏi bạn có biết các phần của Braze và khi nào dùng phần nào.') +
  h2('The exam in numbers|Kỳ thi qua các con số', 'Collected in December 2026. The official page has the last word, so look there before you book.|Tổng hợp tháng 12/2026. Trang chính thức mới là căn cứ cuối cùng, hãy xem lại trước khi đăng ký.') +
  nums(['30','questions|câu hỏi'], ['60','minutes|phút'], ['70%','to pass|để đậu'], ['$50','for each attempt|cho mỗi lần thi']) +
  h2('How to prepare|Chuẩn bị thế nào') +
  steps(['sheet','Get the study guide|Lấy study guide','It shows how much each topic counts.|Tài liệu này ghi tỷ trọng từng phần.'],
    ['idea','Take the free path|Học lộ trình miễn phí','On Braze Learning, no login needed.|Trên Braze Learning, không cần đăng nhập.'],
    ['double','Learn the pairs|Học các cặp dễ nhầm','Exam questions love them.|Rất hợp để ra câu hỏi.'],
    ['ok','Book the exam|Đăng ký thi','Online, with a proctor.|Thi online, có giám sát.']) +
  h2('Pairs to know by heart|Các cặp cần thuộc') +
  ifs(['One step or many?|Một bước hay nhiều bước?','Campaign / Canvas'], ['How they are, or what they did?|Hiện trạng hay hành động?','Attribute / Event'], ['What they do, or who they are?|Khách làm gì hay khách là ai?','Action Paths / Audience Paths'], ['Per person, or per send?|Theo người hay theo lần gửi?','Frequency capping / Rate limiting'], ['30 days or two years?|30 ngày hay hai năm?','Segment / Segment Extension'], ['Stored, or asked live?|Lưu sẵn hay hỏi trực tiếp?','Catalog / Connected Content']) +
  h2('Test yourself|Tự kiểm tra', 'Self-written questions. Open a picture to see the answer.|Câu hỏi tự soạn. Bấm vào hình để xem đáp án.') +
  cards(['cart','The cart|Giỏ hàng','Remind after one hour, but not those who bought. What do you use?|Nhắc sau một giờ, trừ người đã mua. Dùng gì?'],
    ['bag','The blue tent|Chiếc lều xanh','Find who bought a blue tent a year ago. How?|Tìm người mua lều xanh một năm trước. Làm sao?'],
    ['gauge','The missing 200|200 tin bị thiếu','Limit 500, but only 300 were sent. Why?|Giới hạn 500 nhưng chỉ gửi 300. Vì sao?'],
    ['phone','The new phone|Điện thoại mới','Lan logs in on a new phone. What happens to her profile?|Lan đăng nhập trên máy mới. Hồ sơ của Lan ra sao?']) +
  h2('If it does not work out|Nếu chưa đậu') +
  cards(['calendar','Trying again|Thi lại','Wait 14 days, three attempts a year.|Chờ 14 ngày, mỗi năm ba lần.'],
    ['ok','After you pass|Sau khi đậu','Valid for three years.|Hiệu lực ba năm.']),
/* 14 Tips and troubleshooting */ () =>
  lead('Find the picture that matches your problem, then check the causes from top to bottom.|Tìm hình giống vấn đề bạn gặp, rồi kiểm tra các nguyên nhân từ trên xuống.') +
  h2('What is going wrong?|Bạn đang gặp chuyện gì?') +
  fixes(['mail','Someone did not get the message|Có người không nhận được tin',['Are they subscribed?|Họ có đang subscribed không?','Did they reach the limit for this week?|Đã chạm giới hạn của tuần này chưa?','Did they get it once before?|Trước đó đã nhận một lần chưa?']],
    ['score','Fewer sends than expected|Số tin gửi ít hơn dự tính',['Is there a rate limit?|Có đặt rate limit không?','How many were frequency capped?|Bao nhiêu người bị frequency capping?','Does Liquid stop some messages?|Liquid có dừng một số tin không?']],
    ['hello','“Hi ,” without a name|“Chào ,” mà không có tên',['Is there a default value?|Đã đặt giá trị mặc định chưa?','Is the attribute name spelled exactly right?|Tên attribute viết đúng từng chữ chưa?']],
    ['double','One person, two profiles|Một người, hai hồ sơ',['Does the app send the external_id at login?|App có gửi external_id khi đăng nhập không?','Is the ID written the same way everywhere?|Mã có viết giống nhau ở mọi nơi không?']],
    ['split','People are stuck in a Canvas|Khách bị kẹt trong Canvas',['Are they still in a Delay?|Có đang ở bước Delay không?','Is the Action Paths window still open?|Action Paths còn đang chờ không?']],
    ['bin','Emails land in spam|Email vào thư rác',['Was the IP warmed up?|Đã làm IP warming chưa?','Do you write to people who never open?|Có gửi cho người không bao giờ mở không?']]) +
  h2('Four good habits|Bốn thói quen tốt') +
  cards(['form','Agree on names|Thống nhất cách đặt tên','Upper and lower case matter.|Chữ hoa, chữ thường là khác nhau.'],
    ['ab','Try it on yourself|Thử trên chính mình','Before every launch.|Trước mỗi lần chạy.'],
    ['target','Set the goal first|Đặt mục tiêu trước','In a Canvas you cannot add it later.|Trong Canvas, sau này không thêm được.'],
    ['save','Copy, do not repair|Sao chép thay vì sửa','Avoid big changes to a live Canvas.|Tránh sửa lớn trên Canvas đang chạy.']),
/* 15 Learning path and sources */ () =>
  lead('New to this? Follow these steps from left to right. Click a picture to open the lesson.|Bạn mới bắt đầu? Đi theo các bước này từ trái sang phải. Bấm vào hình để mở bài.') +
  h2('Understand the idea|Hiểu ý tưởng') +
  road(['loop','how-it-works','How it works|Cách hoạt động','The whole picture.|Bức tranh tổng thể.'], ['chat','what-braze-is','What it is|Braze là gì','Campaign, Canvas, workspace.|Campaign, Canvas, workspace.'], ['double','braze-and-salesforce','And Salesforce?|Còn Salesforce?','Names you already know.|Những tên bạn đã biết.']) +
  h2('Know the customer|Hiểu khách hàng') +
  road(['person','user-profiles','The profile|Hồ sơ','What is known.|Biết được gì.'], ['merge','who-is-who','Identity|Định danh','One person, one card.|Một người, một thẻ.'], ['plug','getting-data-in-and-out','Data|Dữ liệu','Doors in, pipe out.|Cửa vào, đường ra.'], ['group','segments','Segments|Segment','The right people.|Đúng người.']) +
  h2('Send|Gửi tin') +
  road(['mail','campaigns','Campaigns|Campaign','One message.|Một tin.'], ['split','canvas','Canvas|Canvas','A journey.|Một hành trình.'], ['phone','channels','Channels|Kênh gửi','Where it appears.|Hiện ở đâu.'], ['shield','permission-and-pressure','Limits|Giới hạn','Who, and how often.|Ai, và bao nhiêu.']) +
  h2('Make it better, then take the exam|Làm cho hay hơn, rồi đi thi') +
  road(['hello','personal-content','Personal content|Nội dung riêng','Liquid and more.|Liquid và hơn thế.'], ['robot','brazeai','BrazeAI|BrazeAI','Which tool for what.|Việc nào, công cụ nào.'], ['chart','testing-and-results','Results|Kết quả','Did it help?|Có hiệu quả không?'], ['rules','the-practitioner-exam','The exam|Kỳ thi','Facts and practice.|Thông tin và luyện tập.']),
/* 16 How it works */ () => flowHTML(),
];
//# end
