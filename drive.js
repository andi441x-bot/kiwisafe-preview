"use strict";

const habits=[
 ['驶出停车场，路上暂时没车|Leaving a quiet car park','靠习惯直接驶向右侧。|Drift to the right out of habit.','先找中心线，确认来车，转弯后留在左侧车道。|Check approaching traffic and the centre line. Finish your turn in the left lane.','left'],
 ['环岛前，左边的车停下了|A car on the left stops at a roundabout','只看左边就准备进入。|Check only the left and enter.','观察右侧是否有车将穿过你的路线，先让行，并检查出口附近的行人。|Look for traffic crossing from your right and give way. Check for people near the exit.','circle'],
 ['准备换到旁边的车道|About to change lanes','只看后视镜就开始变道。|Move after checking only your mirrors.','先看镜、打灯至少 3 秒，快速过肩看盲区。再次确认安全后平稳变道。|Check mirrors, signal for at least three seconds, then look over your shoulder. Move smoothly when safe.','lane'],
 ['前方有车，路面开始湿滑|The road turns wet','沿用干路的 2 秒跟车距离。|Keep the normal two-second gap.','湿滑路面至少留 4 秒。以前车通过固定物的时间为起点，数到 4 秒后再到达该处。|Allow at least four seconds on wet roads. Start counting as the car ahead passes a fixed object.','distance']
];
const junctions=[
 ['环岛|Roundabout','直行穿过环岛|Straight through a roundabout','从图下方靠左驶入。先让右侧穿过你路线的车。直行入环岛时不打灯，经过左侧出口后打左灯，从对面驶出。|Approach from below on the left. Give way to crossing traffic from the right. Enter without signalling, then signal left after the left exit to leave straight ahead.','circle'],
 ['停车与让行|Stop and give way','同一路口，不同要求|One intersection, two rules','STOP 必须在线前完全停稳。GIVE WAY 先减速，必要时停车。两者都要看清、按规则让行，不能靠固定等待秒数判断。|At STOP come to a full stop at the line. At GIVE WAY slow down and stop if needed. Check traffic and yield as required. A fixed number of seconds never guarantees safety.','stop'],
 ['单线桥|One-lane bridge','先看标志，再看桥面|Check the sign and the bridge','小红箭头向前表示你让行，大白箭头向前表示你有优先权。两种情况都要先减速，不能和桥上车辆抢行。|A small forward red arrow means yield. A large forward white arrow means you have priority. Slow down either way. Wait for vehicles already on the bridge.','bridge']
];
const hotspots=[
 [20.5,32,'牲畜警示牌|Livestock sign','牧场附近可能有牲畜进入道路，放慢车速，留意路边动静。|Livestock may enter the road. Slow down and watch the verges.'],
 [55.5,46,'右侧盲弯|Blind right bend','岩壁挡住视线。提前观察后方、松油减速，靠左行驶并准备停车。|The rock face obscures the road. Check behind, ease off early, keep left and be ready to stop.'],
 [25,77,'路肩碎石|Loose gravel','碎石蔓延到车道边缘，抓地力可能改变。提前平稳减速，避免突然转向。|Gravel extends onto the lane and may reduce grip. Slow smoothly in advance and avoid abrupt steering.']
];
const quiz=[
 ['从观景台回到双向公路，应该驶入哪一侧？|Which side do you use on a two-way road after leaving a lookout?',['道路右侧|Right side','道路左侧|Left side','跨着中线|Straddle the centre line'],1,'在新西兰靠左行驶。即使暂时没车，也要确认车道和方向。|Keep left in New Zealand. Check your lane even when the road is empty.','left'],
 ['看到 STOP 标志，路口暂时没有车。你会怎么做？|You see a STOP sign at an empty intersection. What do you do?',['在线前完全停稳并观察|Stop fully at the line and check','减速滑行通过|Roll through slowly','鸣笛后通过|Sound the horn and go'],0,'STOP 必须完全停稳，确认让行义务和路况后再走。|Come to a complete stop, give way as required and proceed when safe.','stop'],
 ['准备直行通过四出口环岛。什么时候打灯？|Going straight through a four-exit roundabout. When do you signal?',['进环岛时一直打右灯|Signal right on approach','全程不打灯|Never signal','进入时不打灯，过前一个出口时打左灯|No signal on entry, then left as you pass the preceding exit'],2,'直行入环岛时不打灯。经过目标出口前一个出口时，打左灯示意驶出。|Enter without signalling. Signal left as you pass the exit before yours.','circle'],
 ['从支路接近 GIVE WAY，主路上有车正横穿你的路径。|At GIVE WAY, traffic on the main road is crossing your path.',['加速抢先通过|Speed up and go first','减速让行，必要时停车|Slow down and yield, stopping if needed','等 3 秒后直接开走|Wait three seconds then go'],1,'减速、做好停车准备，等对方通过并确认安全。|Slow down, be ready to stop, and wait until the way is clear.','stop'],
 ['单线桥入口，标志中朝前的是小红箭头。对向有车接近，谁先过？|A small red arrow points ahead on a one-lane bridge sign. An oncoming vehicle is approaching. Who goes first?',['我先过|I go first','并排通过|Cross side by side','我让对向车先过|I give way to oncoming traffic'],2,'小红箭头所指方向要让行。减速并确认桥面安全。|The direction shown by the small red arrow gives way. Slow down and check the bridge.','bridge'],
 ['准备变道，打灯前看过后视镜，下一步是什么？|After checking mirrors, what should you do before changing lanes?',['打灯至少 3 秒，再过肩检查盲区|Signal for at least three seconds and check the blind spot','打灯同时转方向盘|Signal as you steer','只看车内后视镜|Use only the interior mirror'],0,'后视镜有盲区。变道前要过肩检查，再确认安全。|Mirrors have blind spots. Look over your shoulder before moving when safe.','lane'],
 ['下雨路滑时，跟车至少留多久？|What minimum gap should you leave in wet conditions?',['1 秒|One second','2 秒|Two seconds','4 秒|Four seconds'],2,'正常情况至少 2 秒。路湿、天气差或拖挂时增加至至少 4 秒。|Allow at least two seconds normally and at least four in poor weather, on wet roads or while towing.','distance'],
 ['山路前方视线被弯道遮住，应该怎么做？|The road disappears around a blind bend. What is the safest approach?',['借用对向车道看得更远|Cross the centre line to see farther','提前观察减速，在自己的车道内准备停车|Check, slow early and be ready to stop in your lane','保持原速，直到看清障碍再刹车|Keep speed until a hazard appears'],1,'提前预判可能被遮挡的车辆或障碍，不要等危险出现才行动。|Anticipate hidden traffic or obstacles and adjust your speed early.','hazards']
];
const study=disk.get('study2',{step:0,habits:[],junction:0,viewed:[],spots:[],answers:[],at:0});
const chapters=['习惯诊断|Habits','路口图解|Junctions','隐患识别|Hazards','情景自测|Quiz'];
function driveTool(){
 return `<div class="training"><div class="chapters">${chapters.map((name,i)=>`<button data-stage="${i}" aria-pressed="${study.step===i}">${ico(['wheel','map','search','list'][i],20)}${t(name)}</button>`).join('')}</div>
 <div id="lesson" tabindex="-1">${lesson()}</div>
 <p class="muted">${t('停车后再练习。仅供自学，不是官方课程、驾照考试或驾驶资格证明。|Practise only while parked. For self-study, not an official course, licence test or qualification.')}</p>${links(['roadcode','road'])}</div>`;
}
function lesson(){
 const i=study.step;
 const info=[
 ['哪些习惯需要调整？|Which habits need changing?','点开每个情境，对照你的第一反应。|Open each situation and compare your first instinct.'],
 ['看懂路口优先权|Read the right of way','选择一种场景，结合示意图理解规则。|Choose a situation to explore the rule.'],
 ['找出路上的 3 个隐患|Spot three hazards','点选画面中的隐患，想想自己应提前做什么。|Select hazards in the image and consider what to do early.'],
 ['自驾情景自测|Driving self-check','共 8 题，答对 7 题可保存个人练习记录。|Answer eight questions. Save a practice record with seven or more correct.']
 ][i];
 return `<div class="box lessonBox"><h2>${t(info[0])}</h2><p>${t(info[1])}</p>
 ${[habitView,junctionView,spotView,testView][i]()}
 ${i<3?`<div class="actions spread"><span class="muted">${t('已查看|Reviewed')} ${[study.habits.length,study.viewed.length,study.spots.length][i]} / ${[habits.length,junctions.length,hotspots.length][i]}</span><button class="primary" data-stage="${i+1}">${t('继续 · |Next · ')}${t(chapters[i+1])}</button></div>`:''}</div>`;
}
function habitView(){
 return habits.map(([title,old,rule,link],j)=>`<details data-habit="${j}"><summary>${t(title)}${ico(study.habits.includes(j)?'check':'down',20)}</summary>
 <div class="compare"><div><b>${t('容易犯的错|Common mistake')}</b><p>${t(old)}</p></div><div><b>${t('应该怎么做|Safer habit')}</b><p>${t(rule)}</p>${links([link])}</div></div></details>`).join('');
}
function junctionView(){
 const i=study.junction;
 if(!study.viewed.includes(i))study.viewed.push(i);
 return `<div class="pills">${junctions.map(([n],j)=>`<button aria-pressed="${i===j}" data-junction="${j}">${t(n)}</button>`).join('')}</div>
 <div class="junction"><div class="scene">${diagram(i)}</div><div><h3>${t(junctions[i][1])}</h3><p>${t(junctions[i][2])}</p>${links([junctions[i][3]])}</div></div>`;
}
function diagram(i){
 const car=(x,y,r=0,color='#ffb32c')=>`<g transform="translate(${x},${y}) rotate(${r})"><rect x="-14" y="-24" width="28" height="48" rx="7" fill="${color}" stroke="#28454a" stroke-width="2"/><path d="M-11-14h22L9-5H-9ZM-9 8H9l2 8h-22Z" fill="#203e49"/><path d="M-10-21h5M5-21h5" stroke="#fff" stroke-width="3"/></g>`;
 const content=[
 `<path d="M218 0v340M0 170h500" fill="none" stroke="#536569" stroke-width="88"/>
 <path d="M218 0v340M0 170h500" stroke="white" stroke-width="2" stroke-dasharray="11 9"/>
 <circle cx="218" cy="170" r="102" fill="#536569"/><circle cx="218" cy="170" r="57" fill="#8bb585" stroke="#fff" stroke-width="4"/>
 <path d="M196 315V274Q196 261 181 253C109 213 111 132 177 92Q196 81 196 58V17" stroke="#85ffe0" fill="none" stroke-width="6" stroke-linecap="round" stroke-dasharray="9 9"/><path d="m184 32 12-18 12 18" fill="none" stroke="#85ffe0" stroke-width="6"/>
 ${car(196,304)}${car(415,192,-90,'#fa6b54')}<path d="M380 192h-44l10 9m-10-9 10-9" stroke="white" stroke-width="4" fill="none"/><text x="372" y="267">${t('右侧来车|From right')}</text>`,
 `<path d="M130 160v195M370 160v195M0 125h500" fill="none" stroke="#536569" stroke-width="88"/>
 <path d="M130 173v165M370 173v165M0 125h500" stroke="white" stroke-width="2" stroke-dasharray="11 9"/>
 <path d="M88 175h41" stroke="white" stroke-width="6"/><path d="M327 175h41" stroke="white" stroke-width="5" stroke-dasharray="9 5"/>
 ${car(108,213)}${car(348,213)}${car(237,102,90,'#fa6b54')}
 <path d="M42 199h29l19 19v29l-19 19H42l-19-19v-29Z" fill="#c43535" stroke="white" stroke-width="4"/><text x="56" y="239" style="font-size:17px;fill:white">STOP</text>
 <path d="M251 202h78l-39 67Z" stroke="#c43535" stroke-width="7" stroke-linejoin="round" fill="white"/><text x="290" y="224" style="font-size:12px">GIVE</text><text x="290" y="240" style="font-size:12px">WAY</text>
 <text x="63" y="307">${t('停稳|Stop')}</text><text x="271" y="307">${t('让行|Yield')}</text>`,
 `<path fill="#87cdda" d="M0 96q100 24 200 0t300 0v128q-125-24-250 0T0 224Z"/>
 <path d="M210 0h120v52l-30 52v115l30 55v66H210v-66l30-55V104l-30-52Z" fill="#536569"/>
 <path d="M241 104v115M299 104v115" stroke="white" stroke-width="5"/>
 ${car(240,303)}${car(300,35,180,'#fa6b54')}
 <circle cx="107" cy="149" r="65" fill="#fff" stroke="#c43535" stroke-width="9"/>
 <path d="M86 181v-46l-11 12m11-12 11 12" fill="none" stroke="#c43535" stroke-width="7"/><path d="M126 105v84l-17-18m17 18 17-18" stroke="#263e40" stroke-width="10" fill="none"/>
 <rect x="357" y="81" width="122" height="134" rx="5" fill="#25649d" stroke="white" stroke-width="5"/>
 <path d="M398 190v-83l-15 17m15-17 15 17" stroke="white" stroke-width="10" fill="none"/><path d="M444 115v48l-12-13m12 13 12-13" stroke="#ff7467" stroke-width="8" fill="none"/>
 <text x="107" y="273">${t('我方让行|Yield')}</text><text x="418" y="273">${t('我方优先|Priority')}</text>`
 ][i];
 return `<svg viewBox="0 0 500 340" role="img" aria-label="${t(junctions[i][1])}"><rect width="500" height="340" fill="#d7eadc"/>${content}</svg>`;
}


function spotView(){
 return `<div class="hotspots" data-scene><img src="hazard.webp" alt="${t('乡村道路，左边是牧场，右侧是山岩和弯道|A rural road with pastures to the left and rocks and a bend on the right')}">
 ${hotspots.map(([x,y,n],i)=>`<button data-spot="${i}" class="spot ${study.spots.includes(i)?'found':''}" style="left:${x}%;top:${y}%" aria-label="${t(n)}" aria-pressed="${study.spots.includes(i)}">${ico('check',24)}</button>`).join('')}</div>
 <small>${t('AI 模拟路景，仅作观察练习。|AI-generated scene for practice only.')}</small><div id="spotHint" role="status"></div>
 ${study.spots.map(i=>`<div class="note">${ico('check',20)}<span><b>${t(hotspots[i][2])}</b> · ${t(hotspots[i][3])}</span></div>`).join('')}
 ${study.spots.length<3?`<button class="textBtn" data-study="hint">${ico('search',18)}${t('给我提示|Show a hint')}</button>`:`<p>${t('已找到全部隐患。试着说出你看到的变化、可能发生的事和下一步动作。|You found all three. Say what changed, what could happen, and what you would do.')}</p>`}${links(['hazards'])}`;
}
const score=()=>study.answers.filter((v,i)=>v===quiz[i]?.[2]).length;
function testView(){
 const i=study.at;
 if(i>=quiz.length){
 const passed=score()>=7;
 return `<div class="score"><strong>${score()} / ${quiz.length}</strong><h3>${t(passed?'已通过本次自测|Self-check passed':'再练习一下薄弱环节|Keep practising')}</h3>
 ${passed?`<button class="primary" data-study="cert">${ico('download',19)}${t('保存练习记录 PNG|Save result PNG')}</button>`:''}
 <button class="outline" data-study="again">${t('重新自测|Try again')}</button></div>
 <h3>${t('答案回顾|Review your answers')}</h3>${quiz.map(([q,opts,correct,ex,src],n)=>`<details><summary>${ico(study.answers[n]===correct?'check':'x',18)}${t(q)}${ico('down',19)}</summary><p><b>${t(opts[correct])}</b></p><p>${t(ex)}</p>${links([src])}</details>`).join('')}`;
 }
 const [question,opts,correct,exp,source]=quiz[i];
 const given=study.answers[i],answered=given!==undefined;
 return `<div class="quiz"><div class="row spread"><b>${i+1} / ${quiz.length}</b><span>${t('答对|Correct')} ${score()}</span></div><progress max="${quiz.length}" value="${study.answers.length}" aria-label="${t('已答题数|Answered')}"></progress>
 <h3>${t(question)}</h3>${opts.map((n,j)=>`<button class="answer ${answered?(correct===j?'right':given===j?'wrong':''):''}" data-answer="${j}" ${answered?'disabled':''}><span>${'ABC'[j]}</span>${t(n)}${answered&&(correct===j||given===j)?ico(correct===j?'check':'x',21):''}</button>`).join('')}
 ${answered?`<div role="status">${note(`<strong>${t(given===correct?'回答正确。|Correct. ':'答错了。|Not quite. ')}</strong>${t(exp)}`,given!==correct)}</div><div class="actions spread">${links([source])}<button class="primary" data-study="next">${t(i===quiz.length-1?'查看成绩|View results':'下一题|Next question')}</button></div>`:''}</div>`;
}
function saveResult(){
 const canvas=document.createElement('canvas');canvas.width=1550;canvas.height=940;
 const ctx=canvas.getContext('2d');
 ctx.fillStyle='#edf8f5';ctx.fillRect(0,0,1550,940);ctx.strokeStyle='#087568';ctx.lineWidth=6;ctx.strokeRect(40,40,1470,860);
 ctx.textAlign='center';
 for(const [msg,y,size,colour] of [
 ['KiwiSafe   /   NEW ZEALAND',160,39,'#087568'],[t('新西兰自驾安全练习记录|New Zealand driving practice'),303,77,'#113f3a'],
 [score()+' / '+quiz.length,525,169,'#087568'],[t('情景自测通过|Self-check passed'),630,52,'#113f3a'],
 [study.date||new Date().toLocaleDateString(),730,35,'#405b56'],[t('仅作个人学习记录，不是官方证书或驾驶资格证明。|For self-study only. Not an official certificate or driving qualification.'),826,32,'#405b56']]){
 ctx.fillStyle=colour;ctx.font='700 '+size+'px "Segoe UI","Microsoft YaHei",sans-serif';ctx.fillText(msg,775,y,1380)
 }
 downloadFile('KiwiSafe-practice.png',canvas.toDataURL());
}
const saveStudy=()=>disk.set('study2',study);
function nextView(focusSelector,scroll=false){
 const el=$('#lesson');el.innerHTML=lesson();
 $$('[data-stage]',$('.chapters')).forEach(b=>b.setAttribute('aria-pressed',Number(b.dataset.stage)===study.step));
 saveStudy();
 if(scroll)$('.chapters').scrollIntoView({block:'start'});
 if(focusSelector)$(focusSelector)?.focus({preventScroll:true});
}
document.addEventListener('toggle',e=>{
 if(!e.target.open||e.target.dataset.habit===undefined||!e.target.isConnected)return;
 const n=Number(e.target.dataset.habit);
 if(!study.habits.includes(n)){
 study.habits.push(n);saveStudy();
 $('#lesson .actions .muted').textContent=t('已查看|Reviewed')+' '+study.habits.length+' / '+habits.length;
 $('summary',e.target).innerHTML=t(habits[n][0])+ico('check',20);
 }
},true);
document.addEventListener('click',e=>{
 if(!$('#lesson'))return;
 const b=e.target.closest('button');
 const d=b?.dataset||{};
 if(d.stage!==undefined){study.step=Number(d.stage);nextView('#lesson',true)}
 if(d.junction!==undefined){study.junction=Number(d.junction);nextView(`[data-junction="${d.junction}"]`)}
 if(d.spot!==undefined){
 const i=Number(d.spot);
 if(!study.spots.includes(i)){study.spots.push(i);nextView(`[data-spot="${i}"]`)}
 else $('#spotHint').textContent=t(hotspots[i][3]);
 }else if(e.target.closest('[data-scene]')){
 $('#spotHint').textContent=t(study.spots.length===3?'已找到三处隐患。|All three found.':'再看看路边、前方和路面，点击可能影响驾驶的地方。|Look at the roadside, the road ahead and the surface.');
 }
 if(d.answer!==undefined&&study.answers[study.at]===undefined){
 study.answers.push(+d.answer);nextView('[data-study="next"]');
 $('#lesson .note').scrollIntoView({block:'nearest'});
 }
 if(d.study==='hint'){
 const i=hotspots.findIndex((x,j)=>!study.spots.includes(j));
 const spot=$('[data-spot="'+i+'"]');
 spot.classList.add('hint');$('#spotHint').textContent=t(['留意左侧的黄色标志。|Look at the yellow sign on the left.','前面的路在哪里消失了？|Where does the road disappear?','看看左侧路肩有什么。|Check the left shoulder.'][i]);
 }
 if(d.study==='next'&&study.at<study.answers.length){study.at++;if(study.at===quiz.length)study.date=new Date().toLocaleDateString('en-NZ',{timeZone:'Pacific/Auckland',day:'2-digit',month:'short',year:'numeric'});nextView('#lesson',true)}
 if(d.study==='again'){study.answers=[];study.at=0;nextView('#lesson',true)}
 if(d.study==='cert'&&score()>=7)saveResult();
});

