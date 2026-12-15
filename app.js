"use strict";
const $=(q,base=document)=>base.querySelector(q);
const $$=(q,base=document)=>[...base.querySelectorAll(q)];
const esc=x=>String(x??'').replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const disk={
 get(k,initial){try{return JSON.parse(localStorage.getItem('kiwisafe.'+k))??initial}catch{return initial}},
 set(k,data){try{localStorage.setItem('kiwisafe.'+k,JSON.stringify(data));return true}catch{return false}}
};
let en=disk.get('en',false)===true;
const t=s=>{const a=String(s??'').split('|');return en?a[1]||a[0]:a[0]};
let saved=new Set(disk.get('saved',[])),showAll=false,toastTimer,dialogReturn='',previousPage='';
const paths={
 globe:'M22 12a10 10 0 1 1-20 0 10 10 0 1 1 20 0ZM2 12h20M12 2c-5.6 5.3-5.6 14.7 0 20 5.6-5.3 5.6-14.7 0-20Z',
 down:'m6 9 6 6 6-6',
 phone:'M5.5 3h2a1.6 1.6 0 0 1 1.6 1.4c.15 1.2.46 2.3.9 3.25.3.67.16 1.37-.32 1.9l-1.37 1.4a15 15 0 0 0 5.05 5.05l1.45-1.4a1.7 1.7 0 0 1 1.92-.3c1 .46 2.04.75 3.18.9 1.03.14 1.5.87 1.5 1.72v2.24c0 1.2-.95 2.3-2.29 2.16A19.2 19.2 0 0 1 2.65 5.2C2.5 3.9 3.45 3 4.7 3Z',
 search:'M18 10.6a7.4 7.4 0 1 1-14.8 0 7.4 7.4 0 1 1 14.8 0Zm-2.15 5.25L21 21',
 siren:'M5 17v-5a7 7 0 0 1 14 0v5M4 17h16a1 1 0 0 1 1 1v3H3v-3a1 1 0 0 1 1-1Zm5-5a3 3 0 0 1 3-3M12 1v1M3 4l1.2 1M21 4l-1.2 1',
 shield:'M12 2C9 4 6 5 3.8 5v6C3.8 16 7 19.8 12 22c5-2.2 8.2-6 8.2-11V5C18 5 15 4 12 2Zm-3.6 9.8 2.4 2.4 5-5.1',
 triangle:'M10.3 4a2 2 0 0 1 3.4 0l8 14a2 2 0 0 1-1.7 3H4a2 2 0 0 1-1.7-3ZM12 9v4.5m0 3.4v.1',
 heart:'M20.2 13.5 12 21l-8.2-7.5C-1.8 7.6 5.5-.9 12 5.9c6.4-6.8 13.7 1.7 8.2 7.6ZM3 12h5l2-3 3 6 2-3h3',
 keypad:'M5 5h.01M12 5h.01M19 5h.01M5 12h.01M12 12h.01M19 12h.01M5 19h.01M12 19h.01M19 19h.01',
 bookmark:'M6 3h12a1 1 0 0 1 1 1v17l-7-4.5L5 21V4a1 1 0 0 1 1-1Z',
 grid:'M4 3h5a1 1 0 0 1 1 1v5a1 1 0 0 1-1 1H4a1 1 0 0 1-1-1V4a1 1 0 0 1 1-1Zm11 0h5a1 1 0 0 1 1 1v5a1 1 0 0 1-1 1h-5a1 1 0 0 1-1-1V4a1 1 0 0 1 1-1ZM4 14h5a1 1 0 0 1 1 1v5a1 1 0 0 1-1 1H4a1 1 0 0 1-1-1v-5a1 1 0 0 1 1-1Zm11 0h5a1 1 0 0 1 1 1v5a1 1 0 0 1-1 1h-5a1 1 0 0 1-1-1v-5a1 1 0 0 1 1-1Z',
 home:'m2 11 10-8 10 8M5 9v12h5v-7h4v7h5V9',
 book:'M12 6Q8 3 2 5v15q6-2 10 1 4-3 10-1V5Q16 3 12 6v15',
 x:'M6 6l12 12M18 6 6 18',
 check:'m4.5 12 5 5 10-11',
 cross:'M9 3h6v6h6v6h-6v6H9v-6H3V9h6Z',
 building:'m2 9 10-6 10 6H2Zm2 11h16M6 12v5m6-5v5m6-5v5',
 car:'M5 10 7 5h10l2 5m-14 0h14l2 3v5H3v-5l2-3Zm0 8v2m14-2v2M7 14h1m8 0h1M3 9h1m16 0h1',
 radio:'M14 10a2 2 0 1 1-4 0 2 2 0 0 1 4 0Zm-2 2v10M7 5a7 7 0 0 0 0 10m10 0a7 7 0 0 0 0-10M4 2a11 11 0 0 0 0 16m16 0a11 11 0 0 0 0-16',
 message:'M5 4h14a2 2 0 0 1 2 2v11a2 2 0 0 1-2 2H9l-6 3V6a2 2 0 0 1 2-2Zm3 6h8m-8 4h5',
 wheel:'M22 12a10 10 0 1 1-20 0 10 10 0 0 1 20 0Zm-8 0a2 2 0 1 1-4 0 2 2 0 0 1 4 0ZM3 10q9-4 18 0M3 13q7 0 7 8m11-8q-7 0-7 8',
 bag:'M9 5V4a2 2 0 0 1 2-2h2a2 2 0 0 1 2 2v1M5 21a1 1 0 0 1-1-1v-7a8 8 0 0 1 16 0v7a1 1 0 0 1-1 1Zm3 0v-6h8v6M10 10h4',
 id:'M4 4h16a2 2 0 0 1 2 2v12a2 2 0 0 1-2 2H4a2 2 0 0 1-2-2V6a2 2 0 0 1 2-2Zm6 6a2 2 0 1 1-4 0 2 2 0 0 1 4 0Zm-5 6q3-5 6 0m3-6h5m-5 4h3',
 map:'m3 6 6-3 6 3 6-3v15l-6 3-6-3-6 3Zm6-3v15m6-12v15',
 cloud:'M7 11a5 5 0 0 1 10 0 4.5 4.5 0 1 1 .5 9H7a4.5 4.5 0 1 1 0-9ZM5 11a4 4 0 0 1 5-5M2 4l1 1m4-3v1M1 9h1',
 mountain:'m2 20 8-16 5 10 3-6 5 12ZM7 10l3 2 2-2',
 wave:'M2 6q2.5-3 5 0t5 0 5 0 5 0M2 12q2.5-3 5 0t5 0 5 0 5 0M2 18q2.5-3 5 0t5 0 5 0 5 0',
 compass:'M22 12a10 10 0 1 1-20 0 10 10 0 1 1 20 0Zm-5.8-4.2-6 2.4-2.4 6 6-2.4Z',
 activity:'M2 12h5l3-9 4 18 3-9h5',
 copy:'M9 8h10a2 2 0 0 1 2 2v10a1 1 0 0 1-1 1H9a1 1 0 0 1-1-1V9a1 1 0 0 1 1-1Zm-5 8H3V4a1 1 0 0 1 1-1h12v1',
 pin:'M19 10c0 5-7 12-7 12S5 15 5 10a7 7 0 0 1 14 0Zm-4.5 0a2.5 2.5 0 1 1-5 0 2.5 2.5 0 1 1 5 0Z',
 download:'M12 3v12m-5-5 5 5 5-5M4 16v4h16v-4',
 info:'M22 12a10 10 0 1 1-20 0 10 10 0 1 1 20 0ZM12 11v5m0-9v.3',
 plus:'M12 4v16M4 12h16',
 list:'M9 6h12M9 12h12M9 18h12M3 6h.5M3 12h.5M3 18h.5'
};
const ico=(key,size=22)=>'<svg class="ico '+key+'" aria-hidden="true" width="'+size+'" height="'+size+'" viewBox="0 0 24 24" stroke="currentColor" stroke-width="'+(key==='keypad'?3.6:1.9)+'" fill="none" stroke-linecap="round" stroke-linejoin="round"><path d="'+(paths[key]||paths.info)+'"/></svg>';
const logo=()=>'<a href="#home" class="brand" aria-label="KiwiSafe '+t('首页|Home')+'"><img src="mark.svg" alt="" width="46" height="40"><span>Kiwi<b>Safe</b></span></a>';
const navs=[['home','首页|Home','home'],['guides','安全指南|Guides','book'],['tools','实用工具|Tools','grid'],['saved','我的收藏|Saved','bookmark']];
const panel=$('#panel'),main=$('#main');
function notify(msg){
 const n=$('#notice');n.textContent=msg;n.classList.add('in');
 clearTimeout(toastTimer);toastTimer=setTimeout(()=>n.classList.remove('in'),2600);
}
function links(list){
 return '<div class="links">'+list.map(k=>{const [name,href,alt]=official[k];return ext(en&&alt?alt:href,t(name))}).join('')+'</div>';
}
const ext=(href,txt)=>'<a href="'+esc(href)+'" target="_blank" rel="noopener noreferrer">'+esc(txt)+'</a>';
const route=()=>location.hash.slice(1)||'home';
const navActive=()=>route().startsWith('guide/')?'guides':route().startsWith('tool/')?'tools':route().split('/')[0];
function chromeLayout(){
 const renderNav=mobile=>navs.map(([k,n,i])=>`<a href="#${k}" data-nav="${k}" ${navActive()===k?'aria-current="page"':''}>${mobile?ico(i,21):''}${t(n)}</a>`).join('');
 document.documentElement.lang=en?'en':'zh-CN';
 $('#skip').textContent=t('跳至正文|Skip to content');
 $('#masthead').innerHTML=`<div class="wrap bar">${logo()}<nav aria-label="${t('主导航|Main navigation')}">${renderNav(false)}</nav>
 <div class="controls"><div class="lang"><button type="button" class="langButton" data-action="language" aria-expanded="false" aria-label="${t('切换语言|Select language')}">${ico('globe',19)}<span>${en?'English':'简体中文'}</span><b>${en?'EN':'中'}</b>${ico('down',15)}</button>
 <div class="languages" hidden><button data-lang="zh">简体中文${en?'':ico('check',17)}</button><button data-lang="en">English${en?ico('check',17):''}</button></div></div>
 <button class="sos" data-contact="emergency">${ico('phone',19)}${t('紧急求助|Emergency')}</button></div></div>`;
 $('#bottom').innerHTML=renderNav(true);
 $('#bottom').setAttribute('aria-label',t('移动导航|Mobile navigation'));
 $('footer').innerHTML=`<div class="wrap foot"><div>${logo()}<p>${t('为来新西兰旅行的你准备的独立安全指南。|An independent safety guide for visitors to New Zealand.')}</p></div>
 <div class="footLinks"><a href="#numbers">${t('求助电话|Helplines')}</a><a href="#tool/conditions">${t('天气与路况|Travel conditions')}</a><button data-action="about">${t('资料来源与隐私|Sources & privacy')}</button></div></div>
 <div class="wrap disclaimer">${t('本指南仅供参考。请遵从当地标志和官方指示，紧急情况请直接拨打 111。|For general guidance only. Follow local signs and official instructions. In an emergency call 111 in New Zealand.')}</div>`;
}


function mark(id){
 const yes=saved.has(id);
 const label=t(yes?'取消收藏|Remove from saved':'收藏|Save')+' · '+t(guides.find(g=>g[0]===id)[1]);
 return `<button data-save="${id}" aria-label="${label}" title="${label}" class="mark" aria-pressed="${yes}">${ico('bookmark',19)}</button>`;
}
function cardGrid(arr){
 return `<div class="cards">${arr.map(g=>{
 const [key,name,desc]=g;
 return `<article class="guideCard"><a href="#guide/${key}"><div class="cover c${guides.indexOf(g)}"></div><div class="cardCopy"><h3>${t(name)}</h3><p>${t(desc)}</p></div></a>${mark(key)}</article>`;
 }).join('')}</div>`;
}
function toolbox(arr=Object.keys(toolkit)){
 return `<div class="toolGrid">${arr.map(k=>{
 const [title,desc,i,color]=toolkit[k];
 return `<a class="toolLink" href="#tool/${k}"><span class="bubble ${color}">${ico(i,25)}</span><span><strong>${t(title)}</strong><small>${t(desc)}</small></span></a>`;
 }).join('')}</div>`;
}
function helpline(key,mini=false){
 const [title,num,i,color]=contacts[key];
 return `<button class="${mini?'fast':'number'} ${color}" data-contact="${key}"><span class="bubble">${ico(i,mini?27:23)}</span><span><span class="numTitle">${t(title)}</span><strong>${num}</strong></span>${mini?'':ico(key==='sms'?'message':'phone',19)}</button>`;
}
function searchForm(q=''){
 const placeholder=t('搜索安全指南、求助电话…|Search guides or help…');
 return `<form id="search" role="search" autocomplete="off"><div class="searchbox">${ico('search',23)}<input type="search" name="query" id="query" value="${esc(q)}" placeholder="${placeholder}" maxlength="80" aria-label="${placeholder}" aria-controls="matches" aria-expanded="false"><button class="primary" type="submit">${t('搜索|Search')}</button></div><div id="matches" hidden></div></form>`;
}
function home(){
 return `<section id="home" class="hero"><div class="wrap"><div class="heroCopy">
 <h1>${en?'Travel safely in <em>New Zealand</em>':'新西兰旅行<em>安全指南</em>'}</h1>
 <p>${t('自驾、徒步、就医和紧急求助，随时查找。|Driving, hiking, healthcare and help when you need it.')}</p>
 ${searchForm()}
 <div class="hot"><span>${t('热门搜索|Popular')}</span><a href="#guide/drive">${t('靠左行驶|Keep left')}</a><a href="#guide/hike">${t('徒步安全|Hiking')}</a><a href="#tool/care">${t('查找医院|Find care')}</a></div>
 </div></div></section>
 <section class="wrap calls" aria-label="${t('常用求助电话|Essential phone numbers')}">${Object.keys(contacts).slice(0,4).map(k=>helpline(k,true)).join('')}
 <a class="allCalls" href="#numbers">${ico('keypad',23)}${t('全部号码|All contacts')}</a></section>
 <div class="wrap content">
 <section id="guides" class="section"><div class="sectionHead"><h2>${t('安全指南|Safety guides')}</h2><button class="textBtn" data-action="expand" aria-expanded="${showAll}" aria-controls="all-guides">${ico(showAll?'list':'grid',17)}${t(showAll?'收起指南|Show less':'全部指南|All guides')}</button></div>
 <div id="all-guides">${cardGrid(showAll?guides:guides.slice(0,4))}</div></section>
 <section id="tools" class="section"><div class="sectionHead"><h2>${t('实用工具|Travel tools')}</h2></div>${toolbox()}</section>
 ${offlineStrip()}
 </div>`;
}
function pageShell(title,subtitle,content,parent='home',extra=''){
 const parentTitle=t(navs.find(n=>n[0]===parent)[1]);
 return `<div class="wrap inner"><div class="crumb"><a href="#home">${t('首页|Home')}</a>${parent!=='home'?`<span>/</span><a href="#${parent}">${parentTitle}</a>`:''}<span>/</span>${esc(title)}</div><div class="pageHead"><div><h1>${esc(title)}</h1>${subtitle?`<p>${esc(subtitle)}</p>`:''}</div>${extra}</div>${content}</div>`;
}
function numbersPage(){
 return pageShell(t('求助电话|Help directory'),t('新西兰境内使用。选择场景，查看英文话术和拨号入口。|Within New Zealand, choose a situation for a call script and contact details.'),
 `<div class="numberGrid">${Object.keys(contacts).slice(0,7).map(k=>helpline(k)).join('')}</div>
 <h2>${t('中国公民领事保护|Chinese consular assistance')}</h2><div class="numberGrid">${consulates.map(c=>helpline(c[0])).join('')}</div>
 ${note(t('漫游或境外 SIM 卡可能无法拨通部分短号或免费号码，费用请咨询运营商。|Some short codes and freephone numbers may not work with roaming or international SIMs. Check your plan for charges.'))}${driverSupport()}`);
}
function savedPage(){
 const list=guides.filter(g=>saved.has(g[0]));
 return pageShell(t('我的收藏|Saved guides'),t('保存在当前浏览器，方便出发前回看。|Saved in this browser for your trip.'),list.length?cardGrid(list):`<div class="empty">${ico('bookmark',38)}<h2>${t('还没有收藏指南|No saved guides yet')}</h2><p>${t('点击指南右上角的书签，就能在这里找到它。|Use the bookmark on any guide to keep it here.')}</p><a class="primary" href="#guides">${t('浏览安全指南|Explore guides')}</a></div>`);
}
const norm=s=>s.toLowerCase().normalize('NFD').replace(/[\u0300-\u036f\s(),，。?!！？、.-]/g,'');
const searchWords={
 emergency:'急救电话 紧急电话 紧急求助 报警 救护车电话 救命 报警电话 紧急报警 火警 失火 火灾 救护车 严重车祸 救援电话 emergency sos fire ambulance police',
 health:'健康 医疗 看医生 生病 发烧 看病 不舒服 医院 health doctor nurse',
 traffic:'交通 路障 危险驾驶 路面 障碍 事故 路况 unsafe driving traffic incident *555',
 police:'报案 失窃 被偷 遗失 护照 被盗 护照被偷 护照丢了 丢护照 行李丢失 护照遗失 钱包丢了 车窗被砸 护照丢失 非紧急报警 theft stolen lost passport',
 aa:'爆胎 轮胎 汽车 没电 救援 拖车 车坏了 道路救援 breakdown roadside',
 sms:'行程报备 安全短信 travel plan SAFE',
 beacon:'PLB 信标 误触 定位器 RCCNZ',
 wlg:'领保电话 新西兰 惠灵顿 大使馆 领馆 领保',akl:'领保电话 奥克兰 领馆 领保',chc:'领保电话 基督城 克赖斯特彻奇 领馆 领保'
};
function find(q){
 const terms=norm(q);
 const rows=[...Object.entries(contacts).map(([k,a])=>[k,'number',a[0],a[1],a[2],[searchWords[k],a[4],a[1],a[5],'求助电话 Help']]),
 ...Object.entries(toolkit).map(([k,a])=>[k,'tool',a[0],a[1],a[2],[a[4]]]),
 ...guides.map(([id,title,desc,i,tags])=>[id,'guide',title,desc,i,[tags,...articles[id].sections.flat()]])];
 const rank=(s,n)=>{const name=norm(s);return name===terms?n+2:name.includes(terms)?n:0};
 if(terms&&['司导','司机','同行人','包车','接送','driver','pickup','翻译','沟通','语言协助'].some(x=>terms.includes(x)))rows.unshift(['numbers','help','联系司导或同行人|Contact your driver or companion','双语沟通模板|Bilingual messages','message',[terms]]);
 const ranked=rows.map(row=>[row,terms?Math.max(...row[2].split('|').map(s=>rank(s,9)),...row[3].split('|').map(s=>rank(s,7)),...row[5].map((s,j)=>rank(s,j?2:5))):1]).filter(pair=>pair[1]);
 if(terms)for(const [key,[name,sites]] of Object.entries(cities)){
 const names=[...name.split('|'),...sites.map(s=>s[0]),...({queenstown:['皇后鎮','女王镇','昆士敦'],christchurch:['克赖斯特彻奇'],wanaka:['瓦纳卡','瓦娜卡'],dunedin:['达尼丁']}[key]||[])];
 const alias=terms.replace(/医院|诊所|就医|急诊|医疗|doctor|clinic|hospital|附近|看病|找|nearest|在哪|哪里|怎么去|healthcare/g,'');
 if(names.some(n=>terms===norm(n)||(alias.length>=2&&norm(n).includes(alias)))){
 const [z,e]=name.split('|');
 ranked.push([[`care/${key}`,'tool',z+'就医地点|Care in '+e,sites.map(s=>s[0]).join(' · '),'cross'],12]);
 }
 }
 return ranked.sort((a,b)=>b[1]-a[1]).map(([row])=>row);
}
function foundRows(rows){
 return rows.map(([k,kind,name,desc,i])=>{
 const content=`${ico(i,21)}<span><b>${t(name)}</b><small>${t(desc)}</small></span>`;
 return kind==='number'?`<button class="result" data-contact="${k}">${content}</button>`:`<a class="result" href="#${kind==='help'?'support':kind+'/'+k}">${content}</a>`;
 }).join('');
}
function searchPage(q){
 const rows=find(q);
 const body=`${searchForm(q)}<div class="resultList"><p role="status">${q?en?`${rows.length} results for “${esc(q)}”`:`“${esc(q)}” 的搜索结果 · ${rows.length} 条`:t('所有内容|All resources')}</p>${foundRows(rows)||`<p>${t('试试「自驾」「就医」或「天气」，也可以直接打开求助电话。|Try “driving”, “clinic” or “weather”, or open the help directory.')}</p><a href="#numbers" class="primary">${t('求助电话|Help directory')}</a>`}</div>`;
 return pageShell(t('搜索|Search'),'','<div class="searchPage">'+body+'</div>');
}
const note=(s,alert=false)=>`<div class="note${alert?' alert':''}">${ico(alert?'triangle':'info',20)}<div>${s}</div></div>`;
function modal(title,body){
 panel.innerHTML=`<div class="dialogHead"><h2 id="panelName">${title}</h2><button class="round" data-action="close" aria-label="${t('关闭|Close')}">${ico('x')}</button></div><div class="dialogBody">${body}</div>`;
 if(!panel.open)panel.showModal();
 panel.scrollTop=0;
}
function contactPanel(k){
 const [title,num,i,color,desc,fee,phrase,src]=contacts[k];
 modal(t(title),`<div class="phoneBox ${color}"><a class="dial" href="${k==='sms'?'sms:':'tel:'}${num.replace(/ /g,'')}">${ico(k==='sms'?'message':'phone',26)}<strong>${num}</strong><span>${t(k==='sms'?'发短信|Text':'拨打|Call')}</span></a><p>${t(desc)}</p><small>${t(fee)}</small>${k==='beacon'?'<div><a class="textBtn" href="tel:+6445778030">'+ico('phone',17)+'+64 4 577 8030</a></div>':''}</div>
 <h3>${t(k==='sms'?'英文短信模板|Message template':'英文开场白|What to say')}</h3>
 ${k==='emergency'?`<div class="pills" id="services">${['救护车|Ambulance','警察|Police','消防|Fire'].map((name,j)=>`<button aria-pressed="${!j}" data-service="${name.split('|')[1]}">${t(name)}</button>`).join('')}</div>`:''}
 <div class="phrase"><p id="script" lang="en">${phrase}</p><div class="row spread"><button class="textBtn" data-copy="script">${ico('copy',17)}${t('复制英文|Copy English')}</button>${k==='emergency'?`<button class="textBtn" data-action="showCard">${ico('id',18)}${t('大字求助卡|Show help card')}</button>`:''}</div></div>
 ${k==='emergency'?`<p class="muted">${t('用街道、路口、附近地标或坐标替换省略号。位置不会自动发送。|Replace the dots with a street, intersection, landmark or coordinates. This guide does not send your location.')}</p><button class="outline wide" data-action="locate">${ico('pin',19)}${t('查看我的坐标|Show my coordinates')}</button><div id="coords" role="status"></div>`:''}
 <div class="dialogFoot"><a href="#numbers">${t('全部求助号码|All contacts')}</a>${links([src||k])}</div>`);
}


async function copyText(text,button){
 let copied=false;
 try{await navigator.clipboard.writeText(text);copied=true}catch{
 const field=document.createElement('textarea');
 field.value=text;field.className='copyField';(panel.open?panel:document.body).append(field);field.select();
 try{copied=document.execCommand('copy')}catch{}field.remove();button.focus({preventScroll:true});
 }
 if(copied){
 const old=button.innerHTML;button.innerHTML=ico('check',18)+t('已复制|Copied');button.disabled=true;
 setTimeout(()=>{button.innerHTML=old;button.disabled=false},1700);
 }else{modal(t('请手动复制|Copy manually'),`<textarea readonly rows="6">${esc(text)}</textarea>`);$('textarea',panel).select()}
}
function locate(b){
 const out=$('#coords');b.disabled=true;
 out.textContent=t('正在请求定位，请勿等待定位才拨打 111。|Locating… Do not wait to call 111.');
 const fail=()=>{out.textContent=t('无法定位。请直接说出街道、地标或最近的路牌。|No location available. Give a street, landmark or nearby road sign.');b.disabled=false};
 if(!navigator.geolocation)return fail();
 navigator.geolocation.getCurrentPosition(({coords:c})=>{
 if(!out.isConnected)return;
 b.disabled=false;
 out.innerHTML=`<span id="locationText">Latitude ${c.latitude.toFixed(5)}, longitude ${c.longitude.toFixed(5)}</span> (±${Math.round(c.accuracy)} m) <button class="textBtn" data-copy="locationText">${ico('copy',16)}${t('复制|Copy')}</button>`;
 },fail,{enableHighAccuracy:true,timeout:8500,maximumAge:0});
}
function about(){
 modal(t('资料来源与隐私|Sources and privacy'),`<p>${t('KiwiSafe 是独立旅行安全指南。我们无法派出救援、代为报警或实时监控路线。紧急情况请拨 111。|KiwiSafe is an independent travel guide. It does not dispatch help, file reports or monitor trips. In an emergency call 111.')}</p>
 <h3>${t('资料与时效|Information and updates')}</h3><p>${t('资料核对日期为 2026 年 12 月 15 日（新西兰时间）。号码、接诊安排、路况和天气可能变化。每篇指南附有查询入口，请以现场标志和官方最新发布为准。插画与练习路景由 AI 生成，用于示意。|Content checked 15 December 2026 (NZ time). Contacts, opening hours and conditions can change. Follow local signs and check the sources in each guide. Illustrations and practice scenes are AI-generated examples.')}</p>
 ${links(['emergency','health','roadcode','outdoor','alerts','weather','acc','china'])}
 <h3>${t('你的数据|Your data')}</h3><p>${t('语言、收藏、清单和练习进度保存在本浏览器。急救卡、行程和位置仅在设备上处理，网站不会将它们发给亲友或救援部门。下载的图片和复制的内容请自行保管。打开外部链接后适用对方的隐私条款。|This browser stores language, bookmarks, checklist and practice progress. Card details, travel plans and coordinates are processed on your device. We do not send them to contacts or responders. Keep copied or downloaded data safe. External sites have their own privacy terms.')}</p>`);
}
function setActive(k){
 $$('[data-nav]').forEach(a=>{if(a.dataset.nav===k)a.setAttribute('aria-current','page');else a.removeAttribute('aria-current')});
}
function render(keepScroll=false,r=route()){
 const [page,id,sub]=r.split('/'),homeView=['home','guides','tools'].includes(page);
 if(panel.open)panel.close();
 if(page==='tool'&&id==='care'&&Object.hasOwn(cities,sub))city=sub;
 chromeLayout();
 if(homeView){
 if(!['home','tools','guides'].includes(previousPage)||!$('.hero')||keepScroll)main.innerHTML=home();
 }else if(page==='numbers'||page==='support')main.innerHTML=numbersPage();
 else if(page==='saved')main.innerHTML=savedPage();
 else if(page==='search'){let q='';try{q=decodeURIComponent(id||'').slice(0,80)}catch{}main.innerHTML=searchPage(q)}
 else if(page==='guide'&&guides.some(g=>g[0]===id))main.innerHTML=guidePage(id);
 else if(page==='tool'&&Object.hasOwn(toolkit,id))main.innerHTML=toolPage(id);
 else {location.replace('#home');return}
 previousPage=page;
 if(page==='tool')mountTool();
 document.title=(homeView?t('新西兰旅行安全指南|New Zealand travel safety'):main.querySelector('h1')?.textContent)+' · KiwiSafe';
 if(!keepScroll){
 if(homeView&&page!=='home')$('#'+page).scrollIntoView({block:'start'});
 else if(page==='support')$('.driver').scrollIntoView({block:'start'});
 else window.scrollTo(0,0);
 }
 if(!homeView)main.focus({preventScroll:true});
}
function hideMatches(){
 if($('#matches')){$('#matches').hidden=true;$('#query').setAttribute('aria-expanded','false')}
}
function closeLang(){
 $('.languages').hidden=true;$('.langButton').setAttribute('aria-expanded','false');
}
document.addEventListener('click',e=>{
 const b=e.target.closest('a,button');
 if(!e.target.closest('#search'))hideMatches();
 if(!e.target.closest('.lang'))closeLang();
 if(e.target===panel){const r=panel.getBoundingClientRect();if(e.clientX<r.left||e.clientX>r.right||e.clientY<r.top||e.clientY>r.bottom)panel.close()}
 if(!b)return;
 const d=b.dataset;
 if(b.matches('a[href^="#"]')){
 if(panel.open)panel.close();
 hideMatches();
 if(b.hash===location.hash&&b.hash!=='#main'){e.preventDefault();render()}
 return;
 }
 if(d.lang){en=d.lang==='en';disk.set('en',en);render(true)}
 if(d.save){
 const key=d.save;
 if(saved.has(key))saved.delete(key);else saved.add(key);
 const persisted=disk.set('saved',[...saved]);
 notify(persisted?t(saved.has(key)?'已加入我的收藏|Guide saved':'已取消收藏|Removed from saved'):t('仅在本次访问中保留|Kept for this visit only'));
 if(route()==='saved')main.innerHTML=savedPage();
 else {b.outerHTML=mark(key);if(!e.detail)$('[data-save="'+key+'"]')?.focus()}
 }
 if(d.contact){hideMatches();contactPanel(d.contact)}
 if(d.copy)copyText($('#'+d.copy).textContent,b);
 if(d.service){
 $$('[data-service]').forEach(a=>a.setAttribute('aria-pressed',a===b));
 $('#script').textContent=contacts.emergency[6].replace('Ambulance',d.service);
 }
 switch(d.action){
 case 'language':$('.languages').hidden=!$('.languages').hidden;b.setAttribute('aria-expanded',!$('.languages').hidden);break;
 case 'close':panel.close();break;
 case 'expand':showAll=!showAll;$('#all-guides').innerHTML=cardGrid(showAll?guides:guides.slice(0,4));b.setAttribute('aria-expanded',showAll);b.innerHTML=ico(showAll?'list':'grid',17)+t(showAll?'收起指南|Show less':'全部指南|All guides');break;
 case 'locate':locate(b);break;
 case 'about':about();break;
 }
});
document.addEventListener('keydown',e=>{
 if(e.key==='Escape'){closeLang();hideMatches()}
 if(e.target.id==='query'&&e.key==='ArrowDown'&&!$('#matches').hidden){e.preventDefault();$('#matches .result')?.focus()}
});
document.addEventListener('input',e=>{
 if(e.target.id!=='query')return;
 const q=e.target.value.trim();
 if(!q)return hideMatches();
 const rows=find(q);
 $('#matches').innerHTML=foundRows(rows.slice(0,4))+`<button class="fullSearch" type="submit">${t(rows.length?'查看所有匹配项|View results':'没有找到？试试其他关键词|No matches. Try different keywords')}${rows.length?' ('+rows.length+')':''}</button>`;
 $('#matches').hidden=false;e.target.setAttribute('aria-expanded','true');
});
document.addEventListener('submit',e=>{
 if(e.target.id!=='search')return;
 e.preventDefault();hideMatches();
 const hash='#search/'+encodeURIComponent($('#query').value.trim());
 if(location.hash===hash)render();else location.hash=hash;
});
document.addEventListener('focusin',e=>{
 if(!e.target.closest('#search'))hideMatches();
 if(!e.target.closest('.lang'))closeLang();
});
window.addEventListener('hashchange',()=>render());
window.addEventListener('DOMContentLoaded',()=>render());


function offlineStrip(){
 const local=document.documentElement.hasAttribute('data-offline');
 return `<section class="offlineStrip"><div><h2>${t(local?'正在使用离线版|Offline edition':'没信号，也能查指南|Take the guide offline')}</h2>
 <p>${t(local?'这是 2026 年 12 月 15 日的副本。地图、官方更新需要联网，拨号和短信需要可用的通信服务。|Copy dated 15 December 2026. Maps and live sources require internet. Calls and texts need network service.':'把网站存成一个 HTML 文件，用浏览器打开。地图和最新公告仍需联网。|Save one HTML file and open it in a browser. Maps and official updates need internet.')}</p></div>
 ${local?`<a class="outline" href="#numbers">${ico('phone',18)}${t('求助电话|Helplines')}</a>`:`<a class="primary" href="KiwiSafe.html" download="KiwiSafe.html">${ico('download',19)}${t('下载离线版|Download guide')}</a>`}</section>`;
}


const messages=[
 ['接送地点|Pickup','请帮我确认接送地点和时间。','Could you confirm where and when to meet for pickup?'],
 ['车辆故障|Breakdown','车辆发生故障，请帮我联系租车公司的道路救援。','My vehicle has broken down. Could you help me contact the rental company’s roadside assistance?'],
 ['行程调整|Change of plan','行程需要调整，请和我确认新的集合时间和地点。','My plans have changed. Could we agree on a new meeting time and place?'],
 ['协助沟通|Language help','我需要普通话沟通协助，方便时请联系我。','I need help communicating in Mandarin. Please contact me when you can.']
];
function messageText(i){
 return `<div class="messageText" id="driverMessage">${messages[i][1]}\n\n${messages[i][2]}</div><button class="outline" data-copy="driverMessage">${ico('copy',17)}${t('复制双语消息|Copy message')}</button>`;
}
function driverSupport(){
 return `<section class="box driver"><h2>${t('联系司导或同行人|Contact your driver or companion')}</h2><p>${t('选择一条消息，复制后补充地点和时间，发给你自己的联系人。这是沟通模板，不会自动呼叫救援。|Choose a message, copy it and add your location and time before sending it to your own contact. This does not request rescue.')}</p><div class="pills">${messages.map(([name],i)=>`<button data-message="${i}" aria-pressed="${i===0}">${t(name)}</button>`).join('')}</div><div id="driverText">${messageText(0)}</div></section>`;
}
function assistanceCard(service){
 const zh={Ambulance:'救护车',Police:'警察',Fire:'消防队'}[service];
 modal(t('出示给身边的人|Show someone nearby'),`<div class="askHelp"><b lang="en">Please call 111.</b><p lang="en">I need ${service==='Ambulance'?'an ambulance':service==='Police'?'the police':'the fire service'}. I speak Mandarin. Please tell them where we are.</p>
 <p lang="zh-CN">请帮忙拨打 111，我需要${zh}。我说普通话，请告知接线员我们的位置。</p></div>
 <div class="actions spread"><button class="outline" data-backservice="${service}">${t('返回话术|Call script')}</button><a href="tel:111" class="sos">${ico('phone',18)}${t('拨打 111|Call 111')}</a></div>`);
}
document.addEventListener('click',e=>{
 const b=e.target.closest('button');if(!b)return;
 const d=b.dataset;
 if(d.message!==undefined){
 $$('[data-message]').forEach(x=>x.setAttribute('aria-pressed',x===b));$('#driverText').innerHTML=messageText(+d.message)
 }
 if(d.action==='showCard')assistanceCard($('#services [aria-pressed=true]').dataset.service);
 if(d.backservice){
 contactPanel('emergency');
 $$('[data-service]').forEach(el=>el.setAttribute('aria-pressed',el.dataset.service===d.backservice));
 $('#script').textContent=contacts.emergency[6].replace('Ambulance',d.backservice);
 }
});

