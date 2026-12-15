
"use strict";
// Clinic data: name, street address, access notes, provider page, local phone (clinic only).
const hosp='https://www.healthnz.govt.nz/hospitals-services/hospitals/';
const cities={
 auckland:['奥克兰|Auckland',[
 ['Auckland City Hospital','2 Park Road, Grafton, Auckland','跟随成人及儿童急诊标志。|Follow signs for Adult and Children’s Emergency.',hosp+'auckland/auckland-city-hospital'],
 ['White Cross Ascot','90 Green Lane East, Remuera, Auckland','24 小时接诊，出发前确认等候时间。|Open 24 hours. Check current wait times.','https://www.whitecross.co.nz/clinics/ascot-24-7-uc-1','09 520 9555']]],
 rotorua:['罗托鲁瓦|Rotorua',[
 ['Rotorua Hospital','Pukeroa Street, Rotorua','按院名导航，沿 ED 标志前往下客区。|Navigate by hospital name and follow ED signs.',hosp+'rotorua-taupo-lakes/rotorua-hospital'],
 ['Lakes PrimeCare','1165 Tutanekai Street, Rotorua','一般每日 08:00–20:00，出发前请确认。|Usually 8am–8pm daily. Confirm before travel.','https://lakesprimecare.nz/contact-us/','07 348 1000']]],
 wellington:['惠灵顿|Wellington',[
 ['Wellington Regional Hospital','69 Riddiford Street, Newtown, Wellington','急诊入口在 69 号，医院主入口在 49 号。|The ED is at No. 69, separate from the main entrance at No. 49.',hosp+'wellington-hutt-and-kapiti/wellington-regional-hospital'],
 ['Wellington Accident & Urgent Medical Centre','17 Adelaide Road, Mount Cook, Wellington','一般每日 08:00–21:00，出发前请确认。|Usually 8am–9pm daily. Check first.',hosp+'wellington-hutt-and-kapiti/wellington-regional-hospital','04 384 4944']]],
 christchurch:['基督城|Christchurch',[
 ['Christchurch Hospital','2 Riccarton Avenue, Christchurch','前往 Waipapa 楼前的独立急诊入口。|Use the separate ED entrance in front of Waipapa.',hosp+'canterbury/christchurch-hospital'],
 ['24 Hour Surgery','401 Madras Street, Christchurch','24 小时接诊，出发前请确认。|24-hour urgent care. Confirm before travel.','https://www.pegasus.health.nz/contact-us','03 365 7777']]],
 queenstown:['皇后镇|Queenstown',[
 ['Lakes District Hospital','20 Douglas Street, Frankton, Queenstown','急诊入口在 Lucas Place，按路标前往。|Follow ED signs on Lucas Place.',hosp+'otago-southland/lakes-district-hospital'],
 ['Queenstown Medical Centre','9 Isle Street, Queenstown','可现场求诊，请先确认急诊诊所的接诊时段。|Walk-in urgent care. Call to confirm service hours.','https://www.qmc.co.nz/locations/isle-street','03 441 0500']]],
 wanaka:['瓦纳卡|Wānaka',[
 ['Wānaka Medical Centre','23 Cardrona Valley Road, Wānaka','周末和节假日轮值，先电话确认。夜间提供电话分诊。|Weekend and holiday cover rotates. Call first for after-hours triage.','https://wanakamedical.co.nz/','03 443 0710']]],
 teanau:['蒂阿瑙|Te Anau',[
 ['Fiordland Medical Practice','25 Luxmore Drive, Te Anau','先电话联系，非营业时间听语音指引，可能有额外费用。|Phone first. Follow after-hours instructions. Extra charges may apply.','https://fiordlandmedical.health.nz/patient-information','03 249 7007']]],
 dunedin:['但尼丁|Dunedin',[
 ['Dunedin Hospital','201 Great King Street, Dunedin','从 Great King Street 进入急诊，避开新门诊楼。|Use Great King Street for ED, not the new outpatient building.',hosp+'otago-southland/dunedin-hospital'],
 ['Dunedin Urgent Doctors and Accident Centre','18 Filleul Street, Dunedin','24 小时接诊，22:00–08:00 有远程医疗支持。|Open 24 hours with telehealth support 10pm–8am.','https://www.dunedinurgentdoctors.co.nz/contact-us','03 479 2900']]]
};
let city='auckland';
function cityOptions(selected){
 return Object.entries(cities).map(([k,[name]])=>`<option value="${k}" ${k===selected?'selected':''}>${en?t(name):name.replace('|',' · ')}</option>`).join('');
}
function careBody(){
 const [name,places]=cities[city];
 return `${places.length===1?note(t('这里列的是当地诊所，不是全天医院急诊。遇到紧急情况，请拨打 111。|This listing is a local clinic, not a 24-hour emergency department. Call 111 in an emergency.'),true):''}
 <div class="places">${places.map(([place,address,access,url,num],j)=>{
 const dest=city==='rotorua'&&!num?'Rotorua Hospital, New Zealand':city==='queenstown'&&!num?'Lakes District Hospital Emergency Department, Lucas Place, Queenstown, New Zealand':address+', New Zealand';
 return `<article class="box"><strong class="tag ${num?'teal':'red'}">${t(num?(places.length===1?'当地诊所 · 请先电话确认|Clinic · Call first':'急症诊所 · Urgent Care|Urgent care clinic'):'医院急诊 · 24 小时 ED|24-hour emergency department')}</strong>
 <h3>${place}</h3><p class="address" id="addr${j}">${address}</p><p>${t(access)}</p>
 ${num?`<a class="textBtn" href="tel:+64${num.slice(1).replace(/ /g,'')}">${ico('phone',18)}${num}</a>`:''}
 <div class="actions"><a class="primary" href="https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(dest)}" target="_blank" rel="noopener noreferrer">${ico('pin',17)}${t('打开地图|Map')}</a><button class="outline" data-copy="addr${j}">${ico('copy',16)}${t('复制地址|Copy address')}</button></div>
 <div class="links">${ext(url,t('机构官网与接诊说明|Provider and service information'))}</div></article>`;
 }).join('')}</div>`;
}
function careTool(){
 return `<div class="numberGrid">${helpline('emergency')}${helpline('health')}</div>
 <label class="field city">${t('选择所在城镇|Choose a town or city')}<select id="careCity">${cityOptions(city)}</select></label>
 <div id="cityResults" aria-live="polite">${careBody()}</div>
 ${note(t('以上为部分机构，未按距离排序。营业时间、费用和接诊能力可能变化，非紧急情况请先致电确认。|Selected locations, not ranked by distance. Hours, fees and capacity can change. For non-emergencies, call first.'))}
 <h3>${t('其他地区与就诊流程|Other locations and care options')}</h3>${links(['clinics','ed'])}<a class="outline" href="#guide/care">${t('就医流程与 ACC 保障|Getting care and ACC cover')}</a>`;
}


function guidePage(k){
 const g=guides.find(x=>x[0]===k),a=articles[k];
 const lead=`<a class="primary" href="#tool/${a.action[0]}">${ico(toolkit[a.action[0]][2],20)}${t(a.action[1])}</a>`;
 return pageShell(t(g[1]),t(g[2]),`<div class="reader">
 <article class="article"><div class="cover c${guides.indexOf(g)}"></div>
 <div class="leadTools">${lead}</div>
 ${a.sections.map(([header,body])=>`<section><h2>${t(header)}</h2><p>${t(body)}</p></section>`).join('')}
 <section><h3>${t('资料与查询入口|Sources and services')}</h3>${links(a.sources)}</section></article>
 <aside><div class="box"><h3>${t('常用工具|Useful tools')}</h3>${lead}${toolbox(a.tools)}</div>
 <div class="asideCalls"><h3>${t('相关电话|Relevant numbers')}</h3>${a.numbers.map(k=>helpline(k)).join('')}<a class="textBtn" href="#numbers">${ico('keypad',18)}${t('全部号码|All contacts')}</a></div></aside></div>
 <section class="related"><h2>${t('继续阅读|Read more')}</h2>${cardGrid([...guides.slice(guides.indexOf(g)+1),...guides].slice(0,4))}</section>`,'guides',mark(k));
}
function toolPage(k){
 const titles=toolkit[k],view={care:careTool,conditions:conditionsTool,plan:planTool,pack:packTool,card:cardTool,drive:driveTool}[k];
 return pageShell(t(titles[0]),t(titles[1]),`<div class="workArea">${view()}</div>`,'tools');
}
const options=(arr,sel)=>arr.map(([key,label])=>`<option value="${key}" ${key===sel?'selected':''}>${t(label)}</option>`).join('');
const field=(label,id,example='',required=false,kind='text',limit=80,value='')=>`<label class="field">${t(label)}<input type="${kind}" maxlength="${limit}" placeholder="${esc(t(example))}" id="${id}" name="${id}" value="${esc(value)}" ${required?'required':''} autocomplete="off"></label>`;
function conditionsTool(){
 const linksList=[
 ['weather','cloud','amber','天气预警|Weather warnings','出发前确认目的地和沿途区域的预警等级、影响时段与建议。|Check warnings, affected areas, timing and guidance along your route.'],
 ['road','car','blue','国道路况|State highways','查看施工、封路和绕行提示。地方道路另查当地市议会公告。|Check works, closures and detours. Check local council updates for local roads.'],
 ['alerts','mountain','teal','步道与保护区|Tracks and parks','按地区查看 DOC 公告，再打开具体步道页核对路线。|Review DOC regional alerts and the page for your specific track.'],
 ['surf','wave','blue','海滩与水质|Beach conditions','查看救生员巡逻时间、海滩风险和水质信息。|Check lifeguard patrol times, hazards and water quality.']];
 return `<div class="conditionGrid">${linksList.map(([k,i,c,n,s])=>`<div class="box"><span class="bubble ${c}">${ico(i,25)}</span><h3>${t(n)}</h3><p>${t(s)}</p>${links(k==='weather'?[k,'forecast']:k==='alerts'?[k,'tracks']:[k])}</div>`).join('')}</div>
 ${note(t('本站不显示实时数据。请联网打开上方来源，并核对预警生效时间。|This page does not show live data. Go online and check the sources and alert times above.'))}
 <section class="box"><h2>${t('原计划受影响？|Plans disrupted?')}</h2><p>${t('选出受影响的行程，准备一份可调整的备用方案。|Choose a disrupted activity to see a fallback plan.')}</p>
 <div class="pills" id="backup">${['自驾|Drive','徒步|Hike','水上活动|Water activity'].map((v,i)=>`<button data-alt="${i}" aria-pressed="${i===0}">${t(v)}</button>`).join('')}</div><div id="altPlan" aria-live="polite">${alternate(0)}</div></section>`;
}
function alternate(i){
 return `<p>${t([
 '道路关闭时，先联系住宿方调整入住时间。只走道路管理部门确认开放的路线，额外留出白天行车时间。没有安全路线，就在安全地点停留并通知亲友。|For a closure, update your accommodation. Only use routes confirmed open by road authorities and allow extra daylight. If there is no safe route, stay somewhere safe and update your contact.',
 '步道关闭或天气超出能力时，取消上山。确认附近游客中心或博物馆开放且往返安全，再改成室内行程。同步更新留给亲友的路线和返回时间。|Cancel the hike if the track is closed or conditions are beyond your ability. Consider a visitor centre or museum only if open and safe to reach. Update your contact with your new route and return time.',
 '先联系运营方确认改期或退款。遵从现场封闭和海岸警报，不要擅自换到陌生水域。若交通安全，可改成附近的室内活动。|Ask about rebooking or refunds. Follow coastal alerts and closures. Avoid switching to unfamiliar waters. If travel is safe, consider an indoor activity nearby.'
 ][i])}</p><div class="actions"><a class="outline" href="#tool/plan">${t('更新行程报备|Update trip plan')}</a></div>`;
}
const seasons=[
 ['summer','夏季 · 12–2 月|Summer · Dec–Feb','轻薄排汗，注意防晒。山地和夜间另备保暖衣。|Wear breathable layers and sun protection. Carry warmth for evenings and the hills.'],
 ['autumn','秋季 · 3–5 月|Autumn · Mar–May','白天逐渐缩短，准备应对早晚温差。|Days get shorter. Prepare for cooler mornings and evenings.'],
 ['winter','冬季 · 6–8 月|Winter · Jun–Aug','注意保暖、防风和防滑，出发前查积雪与结冰预警。|Pack warm, windproof layers and grippy footwear. Check for snow and ice warnings.'],
 ['spring','春季 · 9–11 月|Spring · Sep–Nov','天气多变，带易穿脱的中间层和防风雨外套。|Conditions can change quickly. Add removable mid-layers and a shell.']
];
const things={
 base:['护照与入境文件|Passport and entry documents','保险凭证与紧急联系电话|Insurance and emergency contacts','住宿地址与离线地图|Accommodation details and offline maps','个人药物及处方资料|Personal medicines and prescriptions','充电器、转换插头和移动电源|Charger, adapter and power bank','防风防水外套|Windproof waterproof jacket','保暖中间层与排汗内层|Warm mid-layer and wicking base layer','防晒霜、太阳镜与遮阳帽|Sunscreen, sunglasses and sun hat','舒适的鞋与备用袜|Comfortable shoes and spare socks'],
 summer:['轻薄长袖防晒衣|Light long-sleeved shirt','可重复灌装的水瓶|Refillable water bottle'],
 autumn:['挡风帽与围巾|Windproof hat and scarf','适合清晨的厚抓绒|Warm fleece for early starts'],
 winter:['保暖内衣和加厚外套|Thermals and insulated jacket','手套、保暖帽和羊毛袜|Gloves, beanie and wool socks','防滑防水鞋|Grippy waterproof boots'],
 spring:['轻便抓绒和防雨裤|Light fleece and rain trousers','防风帽与替换衣物|Windproof hat and spare clothes'],
 drive:['有效驾驶证与所需翻译文件|Valid licence and any required translation','租车合同与指定救援号码|Rental agreement and assistance number','车载充电器与手机支架|Car charger and phone mount'],
 hike:['查步道开放状态与山地天气|Check track alerts and mountain forecast','向亲友报备路线和返回时间|Leave a trip plan and return time','合脚徒步鞋、头灯和备用电池|Hiking shoes, headlamp and batteries','足够饮水与额外食物|Water and extra food','急救包与应急遮蔽物|First aid kit and emergency shelter','离线地形图与适用求救设备（如 PLB）|Offline topo map and distress device such as a PLB'],
 beach:['泳衣、速干毛巾和干衣服|Swimwear, towel and dry clothes','查巡逻旗与水质，乘船备合身救生衣|Check patrols and water quality. Pack a lifejacket for boating']
};
const actTypes=[['drive','自驾|Driving'],['hike','徒步|Hiking'],['beach','海滩|Beach']];
let pack=disk.get('pack',{season:seasons[Math.floor((new Date().getMonth()+1)%12/3)][0],acts:['drive'],done:[],custom:[]});
function packTool(){
 return `<div class="split"><div class="box optionsBox"><h2>${t('你的行程|Your trip')}</h2><label class="field">${t('出发季节|Travel season')}<select id="season">${options(seasons,pack.season)}</select></label>
 <p id="seasonTip">${t(seasons.find(a=>a[0]===pack.season)[2])}</p><h3>${t('计划活动（可多选）|Activities (choose any)')}</h3>
 <div class="pills">${actTypes.map(([key,n])=>`<button data-activity="${key}" aria-pressed="${pack.acts.includes(key)}">${t(n)}</button>`).join('')}</div>
 <p class="muted">${t('根据行程增减物品。勾选进度保存在本浏览器。|Adapt this list to your plans. Progress stays in this browser.')}</p>${links(['forecast','outdoor'])}</div>
 <div class="box"><div class="row spread"><h2>${t('打包进度|Packing progress')}</h2><strong id="packed" aria-live="polite"></strong></div>
 <progress id="progress" aria-label="${t('打包进度|Packing progress')}"></progress>
 <div id="packing"></div>
 <form id="addItem" class="row"><input id="extraItem" maxlength="55" autocomplete="off" required placeholder="${t('添加自定义物品|Add another item')}" aria-label="${t('自定义物品|Custom item')}"><button class="outline">${ico('plus',17)}${t('添加|Add')}</button></form>
 <div class="actions spread"><button data-do="saveList" class="textBtn">${ico('download',18)}${t('下载清单|Download list')}</button><button data-do="resetList" class="textBtn">${t('清除勾选|Clear checks')}</button></div></div></div>`;
}
function itemList(){
 const list=[['base',t('基础物品|Essentials')],[pack.season,t('当季建议|Seasonal items')],...actTypes.filter(([k])=>pack.acts.includes(k))];
 return [...list.map(([k,name])=>[t(name),things[k].map((item,i)=>[k+i,t(item)])]),...(pack.custom.length?[[t('我的补充|My items'),pack.custom]]:[])];
}
function packingList(){
 const items=itemList();
 $('#packing').innerHTML=items.map(([label,group])=>`<h3>${label}</h3>${group.map(([id,name])=>`<div class="checkItem"><label><input type="checkbox" data-item="${esc(id)}" ${pack.done.includes(id)?'checked':''}><span>${esc(name)}</span></label>${id.startsWith('x')?`<button data-remove="${esc(id)}" aria-label="${t('移除|Remove')} ${esc(name)}">${ico('x',18)}</button>`:''}</div>`).join('')}`).join('');
 packCount();
}
function packCount(save=false){
 const all=itemList().flatMap(a=>a[1]),done=all.filter(([id])=>pack.done.includes(id)).length;
 $('#packed').textContent=done+' / '+all.length;$('#progress').max=all.length;$('#progress').value=done;
 if(save&&!disk.set('pack',pack))notify(t('当前浏览器无法保存清单|Unable to save in this browser'));
}
function downloadFile(name,url){
 const a=document.createElement('a');a.download=name;a.href=url;
 document.body.append(a);a.click();a.remove();
}
function downloadText(name,text){
 const url=URL.createObjectURL(new Blob(['\ufeff',text],{type:'text/plain;charset=utf-8'}));downloadFile(name,url);setTimeout(()=>URL.revokeObjectURL(url),30000);
}


const cardFields=[
 ['name','称呼 / Name|Name','如 Li Hua|e.g. Alex',24],
 ['ice','紧急联系人 / Contact|Emergency contact','姓名和带区号的电话|Name and international phone',36],
 ['allergies','过敏与医疗提示 / Medical notes|Allergies or medical notes','请用英文填写，方便当地人阅读|Use English so local responders can read it',40],
 ['insurance','保险援助电话 / Insurer|Insurer helpline','保险公司的联系电话|Insurance provider phone',28]
];
const personal={};
function cardTool(){
 return `<div class="split wallpaper"><section class="box"><h2>${t('填写卡片|Card details')}</h2>
 <p>${t('全部选填。英文内容可让当地人更快看懂，输入的文字会原样显示。|All fields are optional. Details appear exactly as typed. English is recommended.')}</p>
 ${cardFields.map(([k,n,ph,limit])=>field(n,'ice_'+k,ph,false,k==='insurance'?'tel':'text',limit,personal[k])).join('')}
 ${note(t('锁屏上的信息任何人都能看到。不要填写证件号、住址或其他不想公开的信息。本站不会保存表单，刷新后清空。|Anyone can see your lock screen. Leave out IDs, addresses and private details. Entries stay in memory until you refresh.'))}
 <div class="actions"><button class="primary" data-do="downloadCard">${ico('download',20)}${t('下载急救卡 PNG|Download PNG')}</button><button class="textBtn" data-do="wipeCard">${t('清空信息|Clear fields')}</button></div></section>
 <div class="cardDemo"><canvas id="iceCanvas" width="1080" height="2340" aria-label="${t('急救卡预览|Emergency card preview')}"></canvas><p class="muted">${t('保存后可离线查看。设为锁屏时，请检查时间和通知是否遮挡号码。|Keep offline after saving. Check that your clock and notifications do not hide any numbers.')}</p></div></div>`;
}
function drawCard(){
 const c=$('#iceCanvas'),ctx=c.getContext('2d');
 const bg=ctx.createLinearGradient(0,0,0,2340);bg.addColorStop(0,'#0a4248');bg.addColorStop(.7,'#11675e');bg.addColorStop(1,'#062f39');
 ctx.fillStyle=bg;ctx.fillRect(0,0,1080,2340);
 function txt(str,x,y,size,color,weight=600,width=922){
  ctx.fillStyle=color;ctx.font=weight+' '+size+'px "Segoe UI","Microsoft Yahei",sans-serif';
  ctx.fillText(str,x,y,width);
 }
 function box(x,y,w,h,r,color){ctx.fillStyle=color;ctx.beginPath();ctx.roundRect(x,y,w,h,r);ctx.fill()}
 function mountain(arr,color){ctx.fillStyle=color;ctx.beginPath();ctx.moveTo(0,2340);arr.forEach(([x,y])=>ctx.lineTo(x,y));ctx.lineTo(1080,2340);ctx.fill()}
 ctx.fillStyle='#ffbe55';ctx.beginPath();ctx.arc(824,461,92,0,Math.PI*2);ctx.fill();
 mountain([[0,474],[160,359],[335,493],[587,267],[764,440],[862,407],[1080,522]],'#6ab2ac');
 mountain([[0,461],[120,510],[242,400],[397,553],[681,414],[742,477],[925,381],[1080,459]],'#23847c');
 mountain([[0,580],[300,495],[523,580],[900,491],[1080,510]],'#0f544f');
 box(48,554,984,1486,62,'#f5fcfa');
 txt('KiwiSafe     /     NEW ZEALAND',98,648,42,'#17695e',800);
 txt('紧急求助    EMERGENCY',98,744,55,'#143c3c',750);
 box(94,794,892,239,35,'#c93632');
 txt('111',135,960,154,'white',800);txt('警察 · 消防 · 救护车',462,900,46,'white',650,480);txt('Police · Fire · Ambulance',462,962,37,'white',500,480);
 txt('Mandarin interpreter, please.',99,1121,55,'#153d3c',700);
 txt('请帮我联系普通话口译员',99,1184,42,'#466b67',500);
 const labels=['姓名 / NAME','紧急联系人 / EMERGENCY CONTACT','医疗提示 / MEDICAL NOTES','保险援助 / INSURER'];
 const data=cardFields.map(([k],j)=>[labels[j],personal[k]?.trim()]).filter(a=>a[1]);
 const extra=[['医疗咨询 / HEALTHLINE','0800 611 116'],['非紧急报警 / POLICE','105'],['道路险情 / ROAD HAZARDS','*555'],['AA 道路救援 / ROADSIDE','0800 500 222']];
 data.push(...extra.slice(0,4-data.length));
 data.forEach(([name,value],i)=>{
 const y=1240+i*188;box(100,y,880,3,1,'#d2e9e5');
 txt(name,100,y+58,35,'#31736c',650);
 const chars=Array.from(value);
 ctx.font='700 48px "Segoe UI","Microsoft Yahei",sans-serif';
 if(ctx.measureText(value).width>1050){
 let mid=Math.ceil(chars.length/2);
 for(let j=0;j<6;j++)if(chars[mid+j]===' '||chars[mid-j]===' '){mid=chars[mid+j]===' '?mid+j:mid-j;break}
 txt(chars.slice(0,mid).join(''),100,y+112,43,'#102f34',700,873);
 txt(chars.slice(mid).join('').trim(),100,y+160,43,'#102f34',700,873);
 }else txt(value,100,y+132,51,'#102f34',700,873);
 });
}
let trip={};
const tripFields=[
 ['who','出行人和人数|Group and party size','如 Li Hua 等 2 人|e.g. Li Hua, 2 people'],
 ['route','路线与目的地|Route and destination','起点、途经点、终点或步道名|Start, waypoints, destination or track name'],
 ['depart','出发时间（新西兰当地时间）|Departure (NZ local time)',''],
 ['due','最晚报平安时间（新西兰当地时间）|Check-in deadline (NZ local time)',''],
 ['ride','交通方式或车牌（选填）|Transport or number plate (optional)','如自驾、车牌|e.g. rental car and plate'],
 ['phone','本人联系方式|Your phone number','含国家或地区代码|Include country code']
];
function planTool(){
 return `<div class="split"><form id="tripForm" class="box" autocomplete="off"><h2>${t('行程信息|Trip details')}</h2>
 ${tripFields.map(([k,n,ph])=>field(n,'trip_'+k,ph,k!=='ride',['depart','due'].includes(k)?'datetime-local':k==='phone'?'tel':'text',k==='route'?160:55,trip[k])).join('')}
 <div class="actions"><button class="primary" type="submit">${t('生成双语行程|Create bilingual plan')}</button><button type="button" data-do="wipeTrip" class="textBtn">${t('清空|Clear')}</button></div></form>
 <div><div class="box" id="tripOutput" aria-live="polite">${tripAdvice()}</div>
 ${note(t('网站不会发送消息或跟踪你。请把生成的内容交给可信赖的联系人，对方需知道何时、如何求助。|Nothing is sent or tracked. Give the plan to a trusted contact who knows when and how to raise the alarm.'))}
 ${links(['outdoor','sms'])}</div></div>`;
}
function tripAdvice(){
 return `<h2>${t('和联系人说好三件事|Agree with your contact')}</h2><ol class="steps"><li>${t('去哪里、和谁同行、走哪条路线。|Where you are going, who is with you and your route.')}</li><li>${t('何时会报平安，路线变化时怎么更新。|When to expect a check-in and how plans will be updated.')}</li><li>${t('逾期联系不上时采取什么行动。选择能在新西兰报警的联系人。|Decide what to do if overdue. Choose someone who can call emergency services in New Zealand.')}</li></ol>`;
}
function makePlan(){
 const form=$('#tripForm');
 if(!form)return;
 const due=$('#trip_due');due.setCustomValidity('');
 for(const [k] of tripFields){
 const input=$('#trip_'+k);
 if(input.required&&!input.value.trim()){input.value='';input.reportValidity();return}
 trip[k]=input.value.trim();
 }
 if(trip.due<=trip.depart){due.setCustomValidity(t('报平安时间必须晚于出发时间。|Check-in must be after departure.'));due.reportValidity();return}
 const z=trip.depart.replace('T',' '),d=trip.due.replace('T',' ');
 const result=`新西兰行程 / NZ trip plan\n\n出行人 / Group: ${trip.who}\n路线 / Route: ${trip.route}\n出发 / Depart (NZ): ${z}\n报平安截止 / Check-in by (NZ): ${d}\n${trip.ride?'交通 / Transport: '+trip.ride+'\n':''}电话 / Phone: ${trip.phone}\n\n若我逾期未报平安，请马上联系我。联系不上且担心安全时，请在新西兰拨 111 找警察并提供本行程。\nIf I miss check-in, try to contact me immediately. If you cannot reach me and are worried about my safety, call 111 in NZ, ask for Police and give them this plan.`;
 $('#tripOutput').innerHTML=`<h2>${t('请发给联系人|Send to your contact')}</h2><div id="planText">${esc(result)}</div><div class="actions"><button class="primary" data-copy="planText">${ico('copy',18)}${t('复制行程|Copy plan')}</button><button class="outline" data-do="downloadPlan">${ico('download',18)}${t('下载|Download')}</button></div>`;
 if(innerWidth<851)$('#tripOutput').scrollIntoView({block:'start'});
}
function mountTool(){
 if($('#packing'))packingList();
 if($('#iceCanvas'))drawCard();
}
document.addEventListener('input',e=>{
 const id=e.target.id;
 if(id.startsWith('ice_')){personal[id.slice(4)]=e.target.value;drawCard()}
 if(id.startsWith('trip_')){trip[id.slice(5)]=e.target.value;$('#trip_due').setCustomValidity('');if($('#planText'))$('#tripOutput').innerHTML=tripAdvice()}
});
document.addEventListener('change',e=>{
 const el=e.target;
 if(el.id==='careCity'){city=el.value;$('#cityResults').innerHTML=careBody();try{history.replaceState(null,'','#tool/care/'+city)}catch{}}
 if(el.id==='season'){
 pack.season=el.value;$('#seasonTip').textContent=t(seasons.find(a=>a[0]===pack.season)[2]);packingList();packCount(true)
 }
 if(el.dataset.item){const id=el.dataset.item;pack.done=el.checked?[...new Set([...pack.done,id])]:pack.done.filter(x=>x!==id);packCount(true)}
});
document.addEventListener('submit',e=>{
 if(e.target.id==='tripForm'){e.preventDefault();makePlan()}
 if(e.target.id==='addItem'){
 e.preventDefault();
 const text=$('#extraItem').value.trim();
 if(!text)return;
 pack.custom.push(['x'+Date.now(),text]);$('#extraItem').value='';packingList();packCount(true);$('#extraItem').focus();
 }
});
document.addEventListener('click',e=>{
 const b=e.target.closest('button');if(!b)return;
 const d=b.dataset;
 if(d.alt!==undefined){$$('[data-alt]').forEach(el=>el.setAttribute('aria-pressed',el===b));$('#altPlan').innerHTML=alternate(+d.alt)}
 if(d.activity){const k=d.activity,active=pack.acts.includes(k);pack.acts=active?pack.acts.filter(a=>a!==k):[...pack.acts,k];b.setAttribute('aria-pressed',!active);packingList();packCount(true)}
 if(d.remove){pack.custom=pack.custom.filter(a=>a[0]!==d.remove);pack.done=pack.done.filter(k=>k!==d.remove);packingList();packCount(true)}
 switch(d.do){
 case 'saveList':downloadText('KiwiSafe-packing.txt',itemList().map(([title,items])=>title+'\n'+items.map(([k,n])=>(pack.done.includes(k)?'[x] ':'[ ] ')+n).join('\n')).join('\n\n'));break;
 case 'resetList':modal(t('清除所有季节和活动的勾选？|Clear checks for every season and activity?'),`<p>${t('自定义物品会保留。|Your custom items will remain.')}</p><div class="actions"><button class="outline" data-action="close">${t('取消|Cancel')}</button><button class="primary" data-do="clearChecks">${t('确认清除|Clear checks')}</button></div>`);break;
 case 'clearChecks':pack.done=[];packingList();packCount(true);panel.close();break;
 case 'downloadCard':downloadFile('KiwiSafe-emergency.png',$('#iceCanvas').toDataURL('image/png'));break;
 case 'wipeCard':cardFields.forEach(([k])=>{$('#ice_'+k).value=personal[k]=''});drawCard();break;
 case 'wipeTrip':trip={};tripFields.forEach(([k])=>$('#trip_'+k).value='');$('#trip_due').setCustomValidity('');$('#tripOutput').innerHTML=tripAdvice();break;
 case 'downloadPlan':downloadText('KiwiSafe-trip.txt',$('#planText').textContent);break;
 }
});

