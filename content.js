"use strict";
// Local, bilingual content. A vertical bar separates Chinese and English strings.
const NZTA='https://www.nzta.govt.nz/driving-skills/learn-to-drive/roadcode/general-road-code/about-driving/';
const official={
 emergency:['新西兰警方 · 111|NZ Police · 111','https://www.police.govt.nz/call-111'],
 police:['警方在线报案|Report online to Police','https://www.police.govt.nz/use-105'],
 traffic:['警方 · 道路事件|NZ Police · Road incidents','https://www.police.govt.nz/advice/driving-and-road-safety/report-road-incident-unsafe-driver'],
 health:['Health NZ · Healthline','https://www.healthnz.govt.nz/online-phone-healthcare/healthline'],
 aa:['AA · 道路救援|AA Roadservice','https://www.aa.co.nz/membership/roadservice-breakdown-assistance/'],
 beacon:['RCCNZ · 信标误触|RCCNZ · Accidental activation','https://beacons.org.nz/using-a-beacon/accidental-activation/'],
 sms:['警方 · SAFE 行程短信|NZ Police · SAFE text','https://www.police.govt.nz/advice/personal-community/keeping-safe/out-about'],
 china:['中国驻新西兰使馆 · 领保联系|Chinese Embassy · Consular contacts','https://nz.china-embassy.gov.cn/zyxw/202609/t20260924_12030240.htm'],
 roadcode:['NZTA 驾驶手册（中文 PDF）|NZTA driving guide (PDF)','https://www.nzta.govt.nz/assets/resources/driving-in-nz/docs/driving-in-nz-simplified-chinese.pdf','https://www.nzta.govt.nz/assets/resources/driving-in-nz/docs/driving-in-nz.pdf'],
 road:['NZTA 国道路况|NZTA highway conditions','https://www.journeys.nzta.govt.nz/highway-conditions'],
 weather:['MetService 天气预警|MetService warnings','https://www.metservice.com/warnings/home'],
 forecast:['MetService 城镇预报|MetService forecast','https://www.metservice.com/'],
 tracks:['DOC 步道查询|DOC tracks','https://www.doc.govt.nz/parks-and-recreation/things-to-do/walking-and-tramping/'],
 alerts:['DOC 步道公告|DOC alerts','https://www.doc.govt.nz/parks-and-recreation/know-before-you-go/alerts/'],
 outdoor:['山地安全守则|Land Safety Code','https://www.mountainsafety.org.nz/learn/resources/land-safety-code'],
 clinics:['Healthpoint 诊所搜索|Healthpoint clinic finder','https://www.healthpoint.co.nz/gps-accident-urgent-medical-care/'],
 ed:['Healthpoint 急诊科|Healthpoint emergency departments','https://www.healthpoint.co.nz/public/emergency/'],
 acc:['ACC 游客保障范围|ACC cover for visitors','https://www.acc.co.nz/im-injured/what-we-cover/if-youre-a-visitor-injured-in-new-zealand'],
 claim:['ACC 申报步骤|Starting an ACC claim','https://www.acc.co.nz/im-injured/what-to-do'],
 surf:['Safeswim 海滩巡逻与水质|Safeswim patrols and water quality','https://www.safeswim.org.nz/'],
 boat:['水上活动安全|Water Safety NZ · Boating','https://www.watersafetynz.org/stay-safe/boating-safely'],
 quake:['民防局 · 地震|Civil Defence · Earthquakes','https://getready.govt.nz/emergency/earthquakes'],
 tsunami:['民防局 · 海啸|Civil Defence · Tsunami','https://getready.govt.nz/emergency/tsunami'],
 activities:['WorkSafe 运营商注册查询|WorkSafe operator register','https://services.worksafe.govt.nz/adventure-activities-public-register/'],
 left:['靠左行驶|Keeping left',NZTA+'key-driving-skills/keeping-left'],
 stop:['让行规则|Give way rules',NZTA+'giving-way/driving-up-to-an-intersection'],
 circle:['环岛|Roundabouts',NZTA+'giving-way/giving-way-at-roundabouts'],
 bridge:['单线桥|One-lane bridges',NZTA+'giving-way/giving-way-on-one-lane-bridges'],
 lane:['变道|Changing lanes',NZTA+'key-driving-skills/using-lanes-correctly'],
 distance:['跟车距离|Following distance',NZTA+'key-driving-skills/following-distance'],
 hazards:['识别危险|Dealing with hazards',NZTA+'hazards-and-emergencies/dealing-with-hazards']
};
const contacts={
 emergency:['紧急救援|Emergency','111','siren','red','警察、消防、救护车。有人身危险、严重事故、火灾或犯罪正在发生时拨打。拿不准是否紧急但仍担心安全，也请拨打。|For Police, Fire or Ambulance when anyone is in danger, there is a serious crash, fire or a crime in progress. If unsure and worried, call.','新西兰境内免费拨打，救护车服务可能收费。先说需要哪项服务，再报位置。|Free call in NZ. Ambulance services may cost extra. Name the service you need, then give your location.','Ambulance, please. I am at … I need a Mandarin interpreter.'],
 police:['非紧急报警|Non-emergency','105','shield','blue','事情已经发生、目前无人身危险，例如丢失护照、车辆被盗或财物失窃。|Report a past incident such as theft or a lost passport when nobody is in immediate danger.','新西兰境内免费，全天接听。也可在线报案。|Free in NZ, 24/7. You can also file a report online.','Police, please. I want to report an incident. There is no immediate danger. I need a Mandarin interpreter.'],
 traffic:['道路险情|Road incidents','*555','triangle','amber','急需处理但不危及生命的道路事件，例如路面障碍、危险驾驶或无人受伤的事故。有即时危险请拨 111。|Urgent road hazards, unsafe driving or a crash without injuries. Call 111 for immediate danger.','仅限手机，免费。请乘客拨打，或在安全地点停车后使用。|Free from a mobile. Ask a passenger to call or pull over safely first.','I need to report a road hazard. I am on … travelling towards …'],
 health:['医疗咨询|Healthline','0800 611 116','heart','teal','身体不适、不确定要不要就医或不知道去哪里，可向 Healthline 咨询。紧急情况请直接拨 111。|If unwell or unsure where to get care, call Healthline. In an emergency call 111.','新西兰境内全天免费，可申请普通话口译。|Free in NZ, 24/7. Ask for an interpreter.','I need health advice. Could I have a Mandarin interpreter, please?'],
 aa:['AA 道路救援|AA Roadservice','0800 500 222','car','blue','车辆抛锚、无法启动或轮胎故障。租车请先查看挡风玻璃贴纸和租赁合同，联系租车公司指定的救援。|For a breakdown, flat battery or flat tyre. Check your rental agreement and windscreen sticker for the rental company’s assistance first.','全天服务。非会员临时入会或救援可能收费，请先确认。|24/7. Membership or call-out charges may apply. Confirm costs first.','My car has broken down. I am at … My registration number is … Can you confirm the cost?'],
 sms:['行程留存短信|SAFE travel text','7233','message','teal','可用短信记录车牌、路线和预计到达时间。无人实时监看，不能用来报警，也不能替代给亲友留行程。|Text your vehicle registration, route and arrival time. Nobody monitors this service. It cannot call for help or replace telling a trusted contact.','Spark NZ 和 2degrees 支持免费短信，其他网络及漫游请先确认。|Free on Spark NZ and 2degrees. Check other networks and roaming first.','Travelling from … to … via … Vehicle registration: … Expected arrival: …'],
 beacon:['误触定位信标|Accidental beacon alert','0508 472 269','radio','amber','误触 PLB 等紧急信标后，立即通知 RCCNZ。即使暂时联系不上，也请保持信标开启，直到接到关闭指示。|Accidentally activated a beacon? Notify RCCNZ immediately. Leave it on until asked to switch it off, even if you cannot get through.','误触不罚款。备用号码 +64 4 577 8030。真实遇险且能通话时请拨 111。|No penalty for accidental activation. Alternative number +64 4 577 8030. In real danger call 111 if able.','My beacon was activated accidentally. Everyone is safe. My location is …'],
};
const consulates=[
 ['wlg','中国驻新西兰大使馆|Chinese Embassy · Wellington','+64 4 499 5022','北岛除北地、奥克兰、怀卡托以外地区|North Island excluding Northland, Auckland and Waikato'],
 ['akl','中国驻奥克兰总领馆|Chinese Consulate · Auckland','+64 9 525 1200','北地、奥克兰和怀卡托|Northland, Auckland and Waikato'],
 ['chc','中国驻基督城总领馆|Chinese Consulate · Christchurch','+64 3 341 1016','南岛|South Island']
];
consulates.forEach(([key,title,num,region])=>{
 const [z,e]=region.split('|');
 contacts[key]=[title,num,'building','blue','中国公民领事保护与协助 · '+z+'。人身危险先拨 111。|Consular help for Chinese citizens in the '+e+' region. In immediate danger, call 111 first.','通话费按运营商标准收取。|Carrier charges may apply.','I am a Chinese citizen in … and need consular assistance.','china'];
});
const toolkit={
 drive:['自驾安全自测|Driving practice','路口图解、找隐患与 8 道情景题|Diagrams, hazards and eight questions','wheel','blue','驾照 交规 考试 题库 环岛 路考 租车 开车 quiz driving'],
 care:['查找就医地点|Find medical care','8 个城镇的急诊与诊所|Hospitals and clinics in eight towns','cross','red','附近医院 就医 受伤 生病 看病 诊所 healthcare hospital doctor'],
 pack:['行李清单|Packing list','按季节和活动定制装备清单|Tailor your list by season and activity','bag','amber','天气 气候 季节 穿衣 打包 行前 luggage clothing checklist'],
 card:['双语急救卡|Emergency card','生成可离线查看的手机壁纸|Save a bilingual phone wallpaper','id','teal','急救 锁屏 联系人 过敏 手机 紧急 救援 保险 离线 壁纸 emergency contacts wallpaper'],
 plan:['行程报备|Share a trip plan','把路线和最晚报平安时间留给亲友|Tell a contact your route and check-in time','map','blue','短信 安全 登山 徒步 联系人 报平安 itinerary route'],
 conditions:['天气与路况|Weather and roads','查官方预警、国道和步道状态|Check warnings, roads and tracks','cloud','teal','天气 路况 下雨 暴雨 水灾 封路 气温 风雨 weather road closure']
};
const guides=[
 ['drive','自驾安全|Driving safely','靠左行驶、环岛让行与驾驶自测|Keep left, use roundabouts and practise','car','交通 租车 单线桥 交规 盲区 靠左行驶 停车 自驾 限速 开车 路考 驾驶 driving road rules'],
 ['hike','徒步与户外|Hiking and outdoors','选步道、备装备，做好失联预案|Plan a walk, pack and stay in touch','mountain','徒步安全 户外 远足 徒步 登山 爬山 搜救 山地 迷路 求救 信标 PLB DOC hiking tramping'],
 ['care','医疗与就诊|Medical care','查找医院，了解就诊流程与 ACC|Find care and understand ACC','cross','看病 就医 受伤 生病 医疗 保险 医院 诊所 急救 药房 Healthline ACC doctor hospital'],
 ['pack','行前准备|Before your trip','四季穿衣建议与个性化行李清单|Seasonal layers and a personal checklist','bag','出发 装备 衣服 打包 清单 气候 穿衣 旅行 行李 天气 出行 准备 packing checklist'],
 ['breakdown','抛锚与交通事故|Roadside trouble','租车救援、现场求助与信息留存|Rental assistance, reporting and records','triangle','车祸 故障 爆胎 租车 救援 事故 AA crash breakdown'],
 ['beach','海滩与水上安全|Water safety','辨认巡逻区，提前检查水上装备|Lifeguards, beach conditions and gear','wave','游泳 沙滩 海边 漂流 出海 皮划艇 海滩 救生 冲浪 水上 boating swimming'],
 ['quake','地震与海啸|Earthquakes and tsunami','记住避震动作和海岸撤离时机|Know when to take cover or move inland','activity','地震 海啸 灾害 避难 应急 撤离 tsunami earthquake'],
 ['adventure','冒险活动与保险|Adventure activities','核实运营商资质和保险范围|Check operators and insurance cover','compass','极限运动 运营商 蹦极 跳伞 滑雪 运动 保险 kayaking adventure']
];

Object.assign(official,{
 beach:['海滩安全守则|Surf Life Saving NZ','https://www.surflifesaving.org.nz/stay-safe/five-beach-safety-messages'],
 crash:['警方 · 事故报案|Police · Crash report','https://www.police.govt.nz/use-105/traffic-crash-report'],
 nav:['山地导航（PDF）|Navigation guide (PDF)','https://www.mountainsafety.org.nz/assets/230419.MSC.One-pager-infosheets-navigation.pdf'],
 seasonal:['新西兰旅游局 · 季节|Tourism NZ · Seasons','https://www.newzealand.com/us/utilities/frequently-asked-questions/'],
 layers:['山地天气与准备|Mountain weather','https://www.mountainsafety.org.nz/learn/skills/weather']
});
const articles={
 drive:{
 action:['drive','开始驾驶练习|Start practice'],tools:['conditions','plan'],numbers:['traffic','aa'],sources:['roadcode','left','stop','lane','distance','circle','bridge'],
 sections:[
 ['坐上右舵车，先找左侧车道|Find the left lane','在新西兰靠左行驶。每次从停车场、加油站或观景点驶回公路时，先看清分隔线和来车方向。转弯后也要回到正确的左侧车道。|Drive on the left in New Zealand. Before leaving a car park, fuel stop or lookout, check the centre line and the direction of traffic. Keep left after turning.'],
 ['停车线前，看清 STOP 和 GIVE WAY|STOP or GIVE WAY?','STOP 要在停止线前完全停稳，观察并让行，安全后再走。GIVE WAY 要减速、准备停车，把路让给有优先权的道路使用者。不要靠默数几秒判断安全。|At STOP, come to a complete stop at the line, check and give way. At GIVE WAY, slow down, prepare to stop and yield when required. Move only when safe, not by counting seconds.'],
 ['环岛看右，驶出打左灯|Look right at roundabouts','顺时针行驶，进入前让行将穿过你路径的右侧车流。直行入环岛时不打灯，经过目标出口前一个出口后打左灯。走第一出口左转，进入前就打左灯。|Travel clockwise. Give way to traffic from the right crossing your path. Going straight, enter without signalling and signal left after passing the exit before yours. Taking the first exit left, signal left before entering.'],
 ['留出反应时间|Allow time to react','变道前看后视镜、打灯至少 3 秒，再过肩检查盲区。选路旁固定物计时，正常条件至少跟车 2 秒，湿滑、恶劣天气或拖挂时至少 4 秒。|Check mirrors, signal for at least three seconds, then check over your shoulder before changing lanes. Use a fixed roadside marker to keep at least two seconds behind, or four in wet or poor conditions or when towing.'],
 ['遇到单线桥|One-lane bridges','提前减速。圆形红边标志上，朝前的小红箭头表示你要让行。蓝底标志上朝前的大白箭头表示你有优先权，但也要等桥上对向车驶离。|Slow down. A small forward red arrow on a red circle sign means give way. A large forward white arrow on blue means priority, but still wait for oncoming vehicles already on the bridge.']
 ]},
 hike:{
 action:['plan','生成行程报备|Create trip plan'],tools:['pack','conditions'],numbers:['emergency','beacon'],sources:['tracks','alerts','outdoor','nav','beacon','sms'],
 sections:[
 ['先看最慢的那个人能走多远|Plan around the least experienced walker','在 DOC 页面确认路线等级、往返时间、爬升和关闭提示。根据全队体力和经验选择路线，预留天黑前返程的时间。提前约好折返点，赶不上就缩短行程。|Check the DOC track grade, return time, elevation and alerts. Choose for the whole group, allow daylight for the return and agree a turnaround time. Shorten the trip if you fall behind.'],
 ['手机没信号时，靠什么联系？|Plan for no phone signal','把路线、同伴、车牌和最晚报平安时间交给可信赖的人，约定逾期怎么办。带离线地图、备用电源和适合路线的求救设备，例如个人定位信标（PLB）。7233 短信无人实时监看。|Leave your route, companions, registration, check-in time and overdue instructions with someone reliable. Bring offline maps, backup power and an appropriate distress device such as a PLB. SAFE texts are not monitored.'],
 ['天晴也带保暖层和防雨层|Pack for a change in weather','山里天气变化快。携带保暖衣、防水外套、额外食物和水、头灯及应急遮蔽物。出发当天再查天气和步道公告，条件超出能力就改期。|Bring warm layers, a waterproof shell, extra food and water, a headlamp and emergency shelter. Recheck forecasts and track alerts on the day. Postpone if conditions exceed your ability.'],
 ['看不到下一个路标时|If the next trail marker disappears','先停下，和同伴一起核对位置，不要凭感觉抄近路。若迷失且无法安全返回，找安全处保暖避风并求助。紧急时能通话就拨 111 要求 Police，报告最后确认的位置；严重遇险无法通话时按设备说明启用 PLB。|Stop and check your position together. Avoid guessed shortcuts. If lost and unable to return safely, shelter, keep warm and seek help. In an emergency call 111 for Police and give your last known location. In grave danger without phone coverage, use your PLB as instructed.']
 ]},
 care:{
 action:['care','选择城镇查医院|Find care by town'],tools:['card'],numbers:['emergency','health'],sources:['health','ed','clinics','acc','claim'],
 sections:[
 ['先判断是否紧急|Choose the right service','严重事故、危及生命或需要紧急救护时，拨 111 要求 Ambulance。若身体不适又不确定去哪，Healthline 全天提供免费电话咨询，可以要求普通话口译。|Call 111 for an ambulance for a serious accident, life-threatening illness or emergency. If unsure where to go for non-emergency care, call Healthline any time, free of charge, and request an interpreter.'],
 ['看懂 GP、Urgent Care 和 ED|GP, urgent care or ED?','GP 是全科医生，常规问题可先电话预约。非危及生命但等不到下次预约，可咨询 Urgent Care 急症诊所。ED 是医院急诊科，会按病情紧急程度安排处理。|A GP handles routine concerns, usually by appointment. Urgent care clinics see non-life-threatening problems that cannot wait. Hospital emergency departments (EDs) prioritise patients by clinical urgency.'],
 ['告诉医护人员发生了什么|Explain what happened','说清症状或受伤的时间、地点和经过，并告知已知的过敏史和正在使用的药物。带好身份证件和保险信息，不要为了找材料耽误紧急求助。|Explain symptoms or how, where and when the injury happened. Mention known allergies and current medicines. Bring ID and insurance details if available, without delaying emergency help.'],
 ['游客受伤可以申请 ACC 吗？|Can visitors use ACC?','新西兰意外赔偿局（ACC）可为访客在境内发生、符合条件的意外伤害提供保障。由医护人员协助申报，获批后仍可能有自付费用。保留申报编号、账单和收据。|ACC may cover eligible accidental injuries in New Zealand, including for visitors. A treatment provider can lodge a claim. You may still pay part of the cost. Keep your claim number, bills and receipts.'],
 ['哪些要另外确认？|Check your travel policy','普通疾病、旅行中断、紧急遣返和回国后的康复通常不在 ACC 保障内。向旅行保险公司确认承保项目和理赔材料。|Ordinary illness, trip disruption, emergency repatriation and rehabilitation back home are outside visitor ACC cover. Check your travel insurer’s terms and documentation requirements.']
 ]},
 pack:{
 action:['pack','定制行李清单|Build a packing list'],tools:['card','conditions'],numbers:['health','aa'],sources:['seasonal','layers','outdoor','weather','road'],
 sections:[
 ['按南半球的季节收拾行李|Pack for Southern Hemisphere seasons','12 至 2 月是夏季，3 至 5 月是秋季，6 至 8 月是冬季，9 至 11 月是春季。具体温度会受纬度、海拔和风雨影响，出发前看目的地预报。|Summer runs December–February, autumn March–May, winter June–August and spring September–November. Latitude, altitude, wind and rain matter too. Check the destination forecast.'],
 ['把衣服分成三层|Use three layers','贴身穿排汗层，中间用抓绒或羊毛保暖，外层选择能防风防雨的外套。即使城里很暖，走山路也随身带上保暖层。|Start with a moisture-wicking base, add fleece or wool for insulation and carry a windproof, waterproof outer shell. Bring warmth into the hills even on a mild city day.'],
 ['把重要信息留一份离线副本|Save essentials offline','把住宿地址、租车救援号码、保险电话和行程存在离线可读的位置。出发前在飞行模式下试着打开。锁屏只放愿意公开的信息。|Keep offline copies of accommodation addresses, rental help numbers, insurance contacts and your itinerary. Test them in flight mode. Only put public-safe details on a lock screen.']
 ]},
 breakdown:{
 action:['conditions','查询道路状态|Check road conditions'],tools:['card','plan'],numbers:['emergency','aa','traffic','police'],sources:['emergency','traffic','crash','aa','sms'],
 sections:[
 ['先确认有没有人处在危险中|Check for immediate danger','发生碰撞要停车，检查是否有人受伤。在确保自身安全的前提下提供帮助。有人受伤需要紧急救护、有火情或存在即时危险，拨 111。给出路名、方向和最近的地标。|Stop after a crash and check for injuries. Help if safe to do so. Call 111 for urgent medical help, fire or immediate danger. Give the road, direction of travel and nearest landmark.'],
 ['车坏了，先找租车公司的号码|Find the rental company’s number','能安全操作时把车停到远离车流的位置，开危险警示灯。查看挡风玻璃贴纸、钥匙扣或合同上的救援号码。联系 AA 前先确认是否有保障和可能产生的费用。|If safe, get clear of traffic and use hazard lights. Check the windscreen, key tag or rental agreement for the assistance number. Confirm cover and costs before requesting AA help.'],
 ['分清道路险情和报案|Road hazards and reports','有紧迫道路危险但不危及生命，可用手机拨 *555。碰撞后在安全条件下交换联系方式和车牌，通知租车方。有人受伤应尽快向警方报告，最迟不超过 24 小时。|For urgent non-life-threatening road hazards call *555 from a mobile. When safe, exchange details and vehicle registrations and notify your rental provider. Report injury crashes to Police as soon as possible and within 24 hours.'],
 ['车窗被砸或财物被盗|Theft from your vehicle','犯罪正在发生或有人面临危险时拨 111。事后现场已安全，可拨 105 或在线报案，保留报案编号供保险公司查询。|If a crime is in progress or someone is in danger call 111. Once safe, report a past theft on 105 or online. Keep the report reference for insurance.']
 ]},
 beach:{
 action:['conditions','查询出行条件|Check conditions'],tools:['pack','plan'],numbers:['emergency'],sources:['surf','beach','boat'],
 sections:[
 ['先找红黄旗|Find the red and yellow flags','通过 Safeswim 确认巡逻时段和水质。到场后在救生员设置的两面红黄旗之间游泳，听从现场指示。不确定是否安全就留在岸上。|Check patrol times and water quality on Safeswim. Swim between the red and yellow flags under lifeguard supervision. Follow local advice and stay out if in doubt.'],
 ['遇到离岸流|Caught in a rip?','保持冷静，放松漂浮，举手示意求救，顺流漂浮以保存体力，不要逆流硬游。看到他人遇险，提醒救生员；紧急情况拨 111 要求 Police。|Relax and float, raise a hand for help and ride the rip to conserve energy. Do not swim against it. If someone is in trouble, alert lifeguards. In an emergency call 111 for Police.'],
 ['乘船或划艇|Before boating','每人穿好合身的救生衣，准备两种独立且防水的通信方式。先查天气和水况，把航行计划留给岸上联系人。|Wear a correctly fitted lifejacket and take two independent waterproof ways to call for help. Check weather and water conditions and leave your plan with someone ashore.']
 ]},
 quake:{
 action:['card','保存离线急救卡|Save an emergency card'],tools:['plan'],numbers:['emergency'],sources:['quake','tsunami'],
 sections:[
 ['正在摇晃，先保护头颈|While the ground shakes','在室内趴下、掩护、抓牢。就近躲到结实的桌子下，护住头颈，抓住掩护物直到震动结束。远离玻璃，不要在摇晃时往外跑。|Indoors, drop, cover and hold. Protect your head and neck under a sturdy table if nearby. Hold on until shaking stops. Stay away from glass and do not run outside during shaking.'],
 ['在海边，震得久或强就撤离|Near the coast: long or strong, get gone','若地震持续超过一分钟，或强到难以站稳，震动停止后立即向最近的高地或尽可能远的内陆撤离，不要等待官方警报。海水突然涨退或听到海面异常轰鸣也要立即撤离。|After shaking lasting over a minute or strong enough to make standing difficult, move to high ground or as far inland as possible as soon as shaking stops. Do not wait for a warning. A sudden sea change or an unusual ocean roar also means leave immediately.'],
 ['第一波过后仍要等|Stay out of the evacuation zone','可能有多波海啸。听从当地民防部门指示，收到官方安全通知后再返回。出发前和同伴约好高处的集合点。|More waves can follow. Follow Civil Defence guidance and only return after the official all-clear. Agree on a high-ground meeting point in advance.']
 ]},
 adventure:{
 action:['plan','留下活动计划|Make an activity plan'],tools:['conditions','pack'],numbers:['emergency','health'],sources:['activities','acc','weather'],
 sections:[
 ['看清谁在实际带队|Identify the actual operator','预订前索取实际运营公司的名字。对受监管的冒险活动，在 WorkSafe 名册中核对注册状态、活动种类和有效期。部分活动适用其他规定或豁免，查不到时请向运营方核实。|Ask who actually runs the experience. For regulated activities check the operator, current status, activity and dates on WorkSafe’s register. Some activities have exemptions or other rules. Clarify any gaps before booking.'],
 ['把活动名称说给保险公司听|Name the activity to your insurer','别只问有没有旅行险。说明活动、地点和计划高度或深度，确认除外责任、救援转运和自付额，保存书面答复。ACC 不能替代旅行保险。|Tell your insurer the activity, location, height or depth. Check exclusions, evacuation and excess, and keep written confirmation. ACC does not replace travel insurance.'],
 ['出发前再做一次决定|Make a final decision on the day','确认天气、取消条件、所需体能和装备。向向导说明可能影响参与的健康情况。没听懂安全说明就要求再演示；不适合继续时可以退出。|Check the forecast, cancellation terms, fitness demands and equipment. Tell your guide about relevant limitations. Ask for a demonstration if unclear and opt out if conditions are unsuitable.']
 ]}
};

