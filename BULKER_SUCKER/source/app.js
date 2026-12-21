'use strict';
const $=id=>document.getElementById(id),show=(id,v=true)=>{let el=$(id);if(el.hidden!==!v)el.hidden=!v},html=(id,s)=>{if($(id)._v!==s){$(id)._v=s;$(id).innerHTML=s}},click=(id,f)=>$(id).onclick=f,clamp=B.clamp
let role='h',mode=0,phase='home',s,render,acc=0,last=0,yaw=0,pitch=-.12,held={},acts=[],tac=false,selection=[],drag=null,cmd=null,noted=0,gradeUntil=0,noticeUntil=0,audio,vol,beat=0,noteTime=0,net=null,lockTime=0,training=false,seenHp=0,hurt=0,commanded=false,prepared=false
let cfg={sound:true,sense:1,music:true,assist:false,level:1,lite:false,steady:false,skin:0,kit:0,wing:0}
try{Object.assign(cfg,JSON.parse(localStorage.getItem('bulk-config')||'{}'))}catch{}
delete cfg.auto
function save(){try{localStorage.setItem('bulk-config',JSON.stringify(cfg))}catch{}}
const nameOf=r=>r==='h'?'헬창':'모기',opposite=()=>role==='h'?'m':'h',online=()=>location.protocol.startsWith('http')
function soundIcon(){$('sound').setAttribute('aria-pressed',cfg.sound);$('sound').title=cfg.sound?'소리 끄기':'소리 켜기';html('sound','<svg viewBox="0 0 24 24"><path d="M3 9H7L12 5V19L7 15H3Z"/><path d="'+(cfg.sound?'M15 9Q18 12 15 15 M18 5Q25 12 18 19':'M16 9L22 15 M22 9L16 15')+'"/></svg>')}
soundIcon()
function unlock(){try{if(!audio){audio=new AudioContext();vol=audio.createGain();vol.connect(audio.destination)}vol.gain.value=cfg.sound?.19:0;if(audio.state==='suspended')audio.resume()}catch{}}
function tone(f,d=.09,type='sine',gain=.5,end=f,delay=0){
if(!audio||!cfg.sound)return
let o=audio.createOscillator(),a=audio.createGain(),t=audio.currentTime+delay;o.type=type;o.frequency.setValueAtTime(f,t);o.frequency.exponentialRampToValueAtTime(end,t+d);a.gain.setValueAtTime(.001,t);a.gain.exponentialRampToValueAtTime(gain,t+.009);a.gain.exponentialRampToValueAtTime(.001,t+d);o.connect(a);a.connect(vol);o.start(t);o.stop(t+d+.01)}
function music(now){
if(!audio||!cfg.sound||phase!=='play'||now<noteTime)return
noteTime=now+250
if(cfg.music){let step=beat%16,zone=training?0:s.zone,root=[98,77.78,65.405,73.42][Math.floor(beat/16)%4],n=[196,185,196,185,155.56,130.81,0,0,0,0,0,0,196,0,293.66,0][step]
if(n)tone(n*(zone===2?2:1),.19,'triangle',.16)
if(step%4===0||step===10)tone(root,.37,'triangle',.25,root*.98)
if(beat%4===0||step===10&&zone>0)tone(120,.18,'sine',.63,40)
if(step%4===2)noise(.12,2500,760,.24)
if(step%2===1||zone>0)noise(.061,8000,6300,.095)
if(zone===2&&step%2===0)tone(root*(step%4===0?3:4),.14,'triangle',.13)}
if((s.m.latched||s.m.meal)&&beat%2===0){tone(240,.13,'sine',.3,98);tone(95,.15,'sine',.44,54,.095)}
else if(role==='h'&&B.dis(s.h,s.m)<4)tone(338,.18,'triangle',.12,370)
beat++}
function choose(r){role=r;for(let [id,v] of [['man','h'],['mos','m']]){$(id).classList.toggle('chosen',v===role);$(id).setAttribute('aria-pressed',v===role)}tone(r==='h'?160:430,.12,'triangle',.6,r==='h'?270:650)}
function renderChoices(){
 for(let b of document.querySelectorAll('[data-time]'))b.setAttribute('aria-pressed',+b.dataset.time===mode)
 for(let b of document.querySelectorAll('[data-level]'))b.setAttribute('aria-pressed',+b.dataset.level===cfg.level)
}
click('man',()=>choose('h'));click('mos',()=>choose('m'))
for(let b of document.querySelectorAll('[data-time]'))b.onclick=()=>{mode=+b.dataset.time;renderChoices();tone(405)}
for(let b of document.querySelectorAll('[data-level]'))b.onclick=()=>{cfg.level=+b.dataset.level;renderChoices();save();tone(380+cfg.level*120)}
renderChoices()
click('sound',()=>{cfg.sound=!cfg.sound;unlock();save();soundIcon();tone(640)})
click('full',()=>{if(document.fullscreenElement)document.exitFullscreen();else document.documentElement.requestFullscreen().catch(()=>{})})
function dialog(title,content){
 html('dialog','<div class="overline">BULKER SUCKER</div><h2 id="dialogTitle">'+title+'</h2>'+content)
 $('home').inert=$('pause').inert=true
 show('shade');$('shade').firstElementChild.scrollTop=0
 $('close').focus({preventScroll:true})
}
function closeDialog(){show('shade',false);$('dialog')._v=null;$('home').inert=$('pause').inert=false}
$('home').addEventListener('click',e=>{if(e.detail>0&&e.target.closest('button')===document.activeElement)document.activeElement.blur()})
click('close',closeDialog);$('shade').onclick=e=>{if(e.target===$('shade'))closeDialog()}
function help(){
 const pairs=items=>items.map(([key,desc])=>'<div class="binding"><kbd>'+key+'</kbd><span>'+desc+'</span></div>').join('')
 const lifter=pairs([['E','운동 시작 · 종료'],['좌클릭 / C','박수 · 장풍'],['Shift','몸에 붙은 모기 전부 밀쳐내기'],['Q','물건 집기 · 길게 눌렀다 놓아 던지기'],['Space','기본 점프 · 스쿼트 10회 후 충전 점프'],['Space ×2','광배 비행 시작 · 취소']])
 const bug=pairs([['좌클릭','흡혈 시작 · 이탈'],['우클릭','침 발사'],['Space / Shift','상승 · 하강'],['F','벽에 붙기 · 착지 · 다시 날기'],['E','자식모기 생성'],['Q','전술 지도 · 자식모기 CCTV'],['X','즉시 이탈 · 지도에서도 사용 가능']])
 dialog('조작법',`<p class="rules">상대의 혈액을 0으로 만들면 승리합니다. 연장전이 끝나면 남은 혈액 비율로 승부를 가립니다.</p>
 <div class="commonKeys">${pairs([['WASD','이동'],['마우스 / 방향키','시점'],['Esc','메뉴'],['G','훈련장 만렙']])}</div>
 <div class="guide">
 <section><h3>헬창</h3>${lifter}<details><summary>운동과 스킬 성장</summary>
 <p><em>운동</em>　기구를 조준하고 E를 누르세요. 모든 운동에서 표시된 W·A·S·D 키를 미리 누르고 있다가 초록 칸에서 떼세요. 기본 체력은 ${B.startingHP}입니다. 초록 칸은 GOOD으로 현재 체력과 최대 체력이 ${B.repHP}씩, 노란 칸은 PERFECT로 ${B.repHP*2}씩 오릅니다. 키나 타이밍이 틀리면 MISS입니다. 기존에 잃은 체력은 그대로 남습니다. 흡혈 중에는 판정 구간의 중심이 고정되고, 흡혈하는 모기가 많을수록 초록색과 노란색 구간이 좁아집니다. AI 헬창은 흡혈하는 모기가 많을수록 운동 키를 잘못 누를 확률이 높아집니다.</p>
 <p><em>전신 진화</em>　운동 종류에 상관없이 누적 140회까지 20회마다 몸 전체가 커집니다. 네 번째 진화인 누적 80회에 천장과 벽이 차례로 무너집니다. 부위별 능력은 각 10·20·30회에 해금됩니다.</p>
 <p><em>야외 운동</em>　빈손 E는 푸쉬업입니다. 닿을 만큼 낮은 건물에 다가가 정면을 보고 E를 누르면 옥상 모서리로 풀업합니다. Q로 물건을 들고 F는 컬, R은 숄더프레스입니다. 나무나 전봇대를 뽑아 들면 E로 스쿼트를 합니다. 운동 중 E로 중단하고 V로 자세를 확인하세요.</p>
 <p><em>팔</em>　기본 박수 사거리는 1.4m입니다. 팔 운동 10·20·30회마다 장풍 기본 사거리가 8·10·12m로 늘며 시전 시간은 0.13·0.27·0.40초입니다. 키가 커지면 사거리도 함께 늘어납니다. 장풍은 모기의 이동을 방해하지 않습니다. 공격 키를 길게 누르면 이동 중에도 반복 공격합니다.</p>
 <p><em>가슴</em>　Shift로 붙은 모기를 전부 털어 최대 ${B.shakeDistance}m 밀어냅니다. 피해는 없습니다. 처음에는 3초간 제자리에서 몸을 털고, 벤치프레스 10회부터 즉시 발동합니다. 20회부터 0.5초, 30회부터 1초 동안 모기를 기절시킵니다. 재사용 대기시간은 0·10·20·30회에 각각 6·6·5·4초입니다.</p>
 <p><em>어깨</em>　처음엔 안전콘과 타이어를 들 수 있습니다. 숄더프레스 10회에 드럼통과 벤치, 20회에 자판기·스쿠터·자동차, 30회에 대형 쓰레기통과 블록이 열립니다. Q를 오래 누를수록 속도·피해·넉백이 커지고, 덤벨 컬 30회부터 직선으로 날아갑니다.</p>
 <p><em>거리 전투</em>　박수·장풍·투척은 행인에게도 피해를 줍니다. 헬스장을 무너뜨릴 만큼 커지면 걸어서 가로등을 부술 수 있습니다. 나무·전봇대·벤치는 창처럼 앞으로 던집니다. 던진 물건은 찌그러진 채 남고 다시 집을 수 있습니다. 드럼통은 첫 충돌 시 반경 3.5m 안에 최대 5 피해를 주며 모기와 행인을 밀어냅니다. 충전해도 폭발 피해는 늘지 않습니다.</p>
 <p><em>등과 하체</em>　등 운동 10·20·30회에 비행 시간이 1.5·3·5초로 늘어납니다. 착지하면 게이지가 다시 차고 비행을 멈춰도 잔량은 유지됩니다. Space로 상승하고 Shift로 하강합니다. 처음에는 Space로 기본 점프만 가능합니다. 스쿼트 10회부터 Space를 길게 눌렀다 떼면 충전 점프가 발동합니다. 20% 이상 충전하면 착지할 때 주변의 모기와 행인이 피해를 받습니다. 충전 점프를 해금하기 전에도 ${B.heavyDrop}m 이상 떨어지면 주변에 착지 피해를 줍니다. 낙하 높이에 따라 피해와 범위가 커지며 헬창에게 붙은 모기는 제외됩니다. 위를 보면 더 높이 뜁니다. 운동 중 V로 시점을 전환합니다.</p>
 </details></section>
 <section><h3>모기</h3>${bug}<details><summary>흡혈과 자식모기 지휘</summary>
 <p><em>비행</em>　모기는 시간 제한 없이 날 수 있습니다. F를 누르면 가까운 벽에 붙거나 지면과 옥상에 내려앉습니다. F나 이동 키로 다시 이륙합니다.</p>
 <p><em>흡혈</em>　${B.biteRange}m 안에서 행인이나 헬창을 조준하세요. 행인은 혈액이 20이며 흡혈 중 절반 속도로 걷다가 피가 다 떨어지면 쓰러집니다. 헬창은 물린 시간이 길수록 크게 붓습니다. 머리와 목은 어깨로 판정합니다.</p>
 <p><em>진화</em>　누적 흡혈량이 25·65·120에 도달할 때마다 진화합니다. 2단계부터 침을 쏘고 혈액 8을 써서 자식모기를 만들 수 있습니다. 최대 체력을 채우고 남은 흡혈량이 20 쌓일 때마다 자식 모기 1마리가 자동으로 태어납니다. 자식이 전달한 피도 포함됩니다. 단계별 한도는 1·4·8·16마리이며, 한도가 차면 빈자리가 생길 때까지 보류됩니다. 어미의 독침은 ${B.dartDamage}, 자식의 독침은 ${B.childDartDamage}의 피해를 줍니다. 독침에 맞은 헬창은 2초간 이동 속도가 55% 감소합니다.</p>
 <p><em>전술 지도</em>　번호나 원을 눌러 자식을 선택합니다. Shift를 누르면 여러 마리를 선택할 수 있습니다. 헬창을 좌클릭하면 흡혈하고 우클릭하면 침을 쏩니다. 지면을 우클릭하면 이동 후 자동 사격합니다.</p>
 <p><em>CCTV</em>　본체나 자식이 15m 안에서 헬창을 보면 위치가 공유됩니다. CCTV 번호로 시점을 바꾸고 화면을 드래그해 둘러보세요. 자식모기는 15m 안에서 헬창이 보이면 뒤에 있어도 돌아봅니다. 벽과 엄폐물로 완전히 가려지면 추적이 풀립니다.</p>
 </details></section></div>`)
 for(let d of $('dialog').querySelectorAll('details'))d.ontoggle=()=>{if(d.open)d.scrollIntoView({block:'nearest'})}
}
click('help',help);click('controls',help)
click('options',()=>{dialog('설정',`<label class="row">마우스 감도<input type="range" id="sense" min=".25" max="2.5" step=".05" value="${cfg.sense}"></label>`+[['sound','전체 소리'],['music','배경 음악'],['assist','색각 보조 · 타이밍 구간 무늬'],['steady','화면 흔들림 줄이기'],['lite','저사양 모드 · 그림자와 해상도 낮추기']].map(([k,v])=>'<label class="row">'+v+'<input type="checkbox" id="cfg'+k+'" '+(cfg[k]?'checked':'')+'></label>').join('')+'<h3 style="margin-top:2vmin">외형 설정</h3>'+[['skin','헬창 피부색',['브론즈','딥 브라운','라이트']],['kit','헬창 운동복',['코발트','에메랄드','바이올렛','크림슨']],['wing','모기 몸통과 날개',['레드 · 아이스','오렌지 · 골드','퍼플 · 라일락','그린 · 민트']]].map(([k,v,list])=>'<label class="row">'+v+'<select id="style'+k+'">'+list.map((label,i)=>'<option value="'+i+'" '+(cfg[k]===i?'selected':'')+'>'+label+'</option>').join('')+'</select></label>').join('')+'<p style="margin-top:2vmin">외형은 내 화면에만 적용됩니다. 설정은 자동 저장됩니다.</p>');for(let k of ['skin','kit','wing'])$('style'+k).onchange=e=>{cfg[k]=+e.target.value;save();render?.dispose();render=null};$('sense').oninput=e=>{cfg.sense=+e.target.value;save()};for(let k of ['sound','music','assist','steady','lite'])$('cfg'+k).onchange=e=>{cfg[k]=e.target.checked;if(k==='lite'){render?.dispose();render=null}unlock();soundIcon();save()}})
function lock(){lockTime=performance.now();try{$('arena').requestPointerLock()?.catch(()=>{})}catch{}}
function release(){if(document.pointerLockElement)document.exitPointerLock()}
let mouseYaw=0,mousePitch=0,lastSpace=-Infinity,press=null,shown=null,prior=null,arrived=0
function clean(){mouseYaw=mousePitch=0;held={};acts=role==='h'&&s?.h.casts.throw?['cancelQ']:[];cmd=null;drag=null;lastSpace=-Infinity;press=shown=prior=null}
function rememberAim(){
let p=shown||{yaw,pitch}
press={yaw:p.yaw,pitch:p.pitch}
if(role==='m')press.site=p.site||null
if(!net&&p.ray){press.ray=p.ray;press.start=p.start;press.hit=p.hit}
}
// Only positions are interpolated. Mouse yaw and pitch are sampled on every draw.
function snapshot(state){
let {h,m,t}=state
let sample=p=>({x:p.x,y:p.y,z:p.z,id:p.id,a:p.a,u:p.u,meal:p.meal,approach:p.approach,latched:p.latched})
return {pre:state.pre,people:state.people.map(sample),h:{...sample(h),ex:h.ex,cycle:h.cycle,air:h.air,pace:h.pace||0,stride:h.stride||0,advance:h.advance||0,side:h.side||0,motions:{...h.motions}},m:sample(m),shots:state.shots.map(sample),kids:state.kids.map(sample),drops:state.drops.map(sample),t}
}
function present(state,f){
if(prior&&state.pre>0&&prior.pre>=state.pre)return {...state,pre:prior.pre+(state.pre-prior.pre)*f}
if(!prior||state.pre>0||state.win||state.t<=prior.t||f>=1)return state
function mix(p,q){
if(!q||B.dist(p,q)>1.55||p.latched!==q.latched||p.meal!==q.meal)return p
let r={...p}
for(let key of ['x','y','z'])r[key]=q[key]+(p[key]-q[key])*f
if(p.meal)r.approach=q.approach+B.wrap(p.approach-q.approach)*f
if(p.u!=null){r.a=q.a+B.wrap(p.a-q.a)*f;r.u=q.u+(p.u-q.u)*f}
if(p.ex>=0&&q.ex===p.ex){r.cycle=(q.cycle+((p.cycle-q.cycle+1.5)%1.5)*f)%1.5}
if(q.air>0&&p.air>0)r.air=q.air+(p.air-q.air)*f
if(p.casts){
r.casts={}
for(let name in p.casts){let c=p.casts[name];r.casts[name]={...c,left:Math.min(c.total,c.left+1-f)}}
}
if(q.motions){
for(let name of ['pace','stride','advance','side'])r[name]=q[name]+((p[name]||0)-q[name])*f
r.motions={...p.motions}
for(let name in q.motions)if(q.motions[name]>=(p.motions[name]||0))r.motions[name]=q.motions[name]+((p.motions[name]||0)-q.motions[name])*f
}
return r
}
function group(items,priorItems){return items.length?items.map(p=>mix(p,priorItems.find(q=>q.id===p.id))):items}
return {...state,people:group(state.people,prior.people),drops:group(state.drops,prior.drops),kids:group(state.kids,prior.kids),shots:group(state.shots,prior.shots),h:mix(state.h,prior.h),m:mix(state.m,prior.m),t:prior.t+(state.t-prior.t)*f}
}
function init(st){
monitor();observe=false;s=st;training=s.train;lastCount=-1;finishAt=0;hapticUntil=0;gradeUntil=0;show('judgement',false);html('notice','');$('impact').textContent='';html('record','');commanded=false;prepared=false;phase='play';noted=s.eid;noticeUntil=0;hurt=0;seenHp=s[role].hp;acc=0;pitch=-.045;yaw=s[role].a;clean();selection=[];tac=false;show('map',false);show('hud');$('hud').className=role+(cfg.steady?' steady':'');for(let x of ['home','wait','end','pause','shade'])show(x,false)
try{render??=makeWorld($('arena'),cfg)}catch(error){console.error(error);home();dialog('3D 화면을 열 수 없습니다','<p>Chrome 또는 Edge에서 하드웨어 가속과 WebGL 사용을 켠 뒤 다시 열어 주세요.</p>');return}
tone(260,.3,'triangle',.65,520);last=performance.now()
}
function play(practice=false){unlock();net=null;init(B.start(mode===1?720:180,practice,cfg.level));if(phase==='play')lock()}
click('play',()=>play());click('practice',()=>play(true))
function home(){
if(net){let n=net;net=null;stopStream(n);post('leave',{token:n.token}).catch(()=>{})}
phase='home';release();clean();monitor();tac=false;for(let x of ['hud','pause','end','wait','shade'])show(x,false);show('home');$('arena').style.visibility='hidden'
}
function pause(){if(phase!=='play'||s.win)return;phase='pause';clean();release();show('pause');html('pauseTitle',net?'대전 메뉴':'일시 정지');html('pauseMsg',net?'친구 대전은 메뉴를 열어도 계속 진행됩니다.':'계속하려면 아래 버튼을 누르세요.')}
function resume(){if(phase!=='pause')return;phase='play';show('pause',false);if(!tac)lock();last=performance.now()}
click('resume',resume);click('quit',home);click('lobby',home);click('cancel',home)
function finish(){
if(phase==='end')return
phase='end';monitor();tac=false;release();clean();show('hud',false);show('end');show('pause',false);closeDialog()
let me=s[role],won=s.win===role;html('result',s.win==='draw'?'무승부':won?'승리!':'패배');$('result').style.color=won?'#ffdc39':'#fff'
recordResult(won);html('stats',[['진영 / 상대',nameOf(role)+' · '+(net?'친구 대전':training?'훈련':'AI '+levels[s.bot.level])],['경기 시간',time(s.t)],['남은 혈액',Math.ceil(me.hp)+' / '+me.max],['가한 피해',Math.round(me.dmg)],['헬창 운동 / 최고 연속 성공',s.h.rep.reduce((a,b)=>a+b,0)+'회 / '+s.h.record+'회'],['PERFECT 판정',s.h.perfect+'회'],['모기 누적 흡혈',Math.floor(s.m.blood)+' · '+stages[s.m.l]]].map(([a,b])=>'<div class="row">'+a+'<b>'+b+'</b></div>').join(''))
tone(won?330:294,.55,'triangle',.7,won?660:98)
}
click('again',()=>{if(net){let code=net.code;home();join(code)}else play(training)})
let cameraId=0,pan=null,observe=false
function monitor(id=0){
 let kid=id&&s?.kids.find(p=>p.id===id&&p.hp>0)
 cameraId=kid?kid.id:0;pan=null
 show('surveillance',!!cameraId)
 const canvas=$('arena')
 if(cameraId){
  if(canvas.parentNode!==$('lens'))$('lens').prepend(canvas)
 }else if(canvas.parentNode===$('lens'))document.body.prepend(canvas)
}
function updateCamera(){
 if(!tac)return
 if(!s.kids.some(p=>p.id===cameraId))monitor(s.kids.find(p=>selection.includes(p.id))?.id||s.kids[0]?.id)
}
function tactical(){
 tac=!tac;show('map',tac);$('hud').classList.toggle('mapping',tac)
 acts=[];held.left=held.right=false;drag=null
 if(tac){held.shift=false;release();radarPins.clear();mapRadius=s.r;mapTime=performance.now();selection=s.kids.map(p=>p.id);drawMap(s,mapTime)}
 else{monitor();mapFrame=null;lock()}
}
$('channels').onclick=e=>{
 const b=e.target.closest('button')
 if(tac&&b){monitor(Number(b.dataset.cam));drawMap()}
}
click('camReset',()=>{if(tac&&cameraId)cmd={ids:[cameraId],mode:'auto'}})
$('lens').onpointerdown=e=>{
 const p=s.kids.find(p=>p.id===cameraId)
 if(!p||p.latched||p.lifterAim||e.button!==0||!tac)return
 pan={...B.scoutAim(p),x:e.clientX,y:e.clientY,id:e.pointerId}
 $('lens').setPointerCapture(e.pointerId)
}
$('lens').onpointermove=e=>{
 if(!pan||pan.id!==e.pointerId||!tac)return
 let speed=3.4/$('lens').clientWidth
 cmd={ids:[cameraId],mode:'look',x:pan.yaw+(e.clientX-pan.x)*speed,z:clamp(pan.pitch-(e.clientY-pan.y)*speed,-1.4,1.4)}
}
$('lens').onlostpointercapture=()=>{pan=null}
function cameraUI(eyes,s){
 let p=s.kids.find(p=>p.id===cameraId)
 if(!p)return
 html('channels',s.kids.map(k=>'<button data-cam="'+k.id+'" aria-pressed="'+(k===p)+'" data-found="'+eyes.includes(k)+'" title="카메라 '+k.id+'">'+k.id+'</button>').join(''))
 html('camNumber','CAM '+String(p.id).padStart(2,'0'))
 html('camRange',eyes.includes(p)?'헬창 포착　'+B.dist(p,B.lockPoint(s,'m')).toFixed(1)+' m':'시야 내 목표 없음')
 html('camState',p.latched?'흡혈 중':p.stun?'기절':({go:'이동 중',bite:'흡혈 대기',fire:'자동 사격',return:'본체 복귀',post:'사격 위치로 이동'})[p.mode]||'정찰 대기')
 html('camHealth','HP '+Math.ceil(p.hp)+' / 6')
 if(p.lifterAim||p.latched)pan=null
 html('camHint',p.latched?'흡혈 중에는 시선 고정':p.lifterAim?'헬창 방향 · 자동 시선 고정':p.watchYaw!=null?'수동 시선　·　드래그로 회전':'화면을 드래그해 둘러보세요')
 $('camReset').disabled=!!(p.latched||p.lifterAim)
 $('intel').classList.toggle('found',!!eyes.length)
 html('intel',eyes.length?'헬창 발견　·　'+(eyes.length>5?eyes.length+'곳에서 포착':eyes.map(k=>k===s.m?'본체':k.id+'번').join(' / ')):'헬창 미발견　·　15m 안에서 시야를 확보하세요')
}
const keys={ArrowLeft:'lookLeft',ArrowRight:'lookRight',ArrowUp:'lookUp',ArrowDown:'lookDown',KeyC:'c',KeyW:'w',KeyA:'a',KeyS:'s',KeyD:'d',KeyE:'e',KeyQ:'q',Space:'space',ShiftLeft:'shift',ShiftRight:'shift'}
addEventListener('keydown',e=>{
if(!e.repeat)unlock()
if(phase==='trailer'){
 if(e.code==='Escape'||e.code==='Space'){e.preventDefault();if(!e.repeat)e.code==='Escape'?endFilm():pauseFilm()}
 return
}
if(!$('shade').hidden){
 if(e.code==='Escape')closeDialog()
 if(e.code==='Tab'){
  const controls=[...$('shade').querySelectorAll('button:not(:disabled),input,select,summary')]
  const from=e.shiftKey?controls.at(0):controls.at(-1)
  if(document.activeElement===from){e.preventDefault();(e.shiftKey?controls.at(-1):controls.at(0)).focus()}
 }
 return
}
if(phase==='play'&&e.code==='Tab'){e.preventDefault();return}
if(e.repeat){if(phase==='play'&&keys[e.code])e.preventDefault();return}
let c=e.code
if(phase==='home'){if(c==='ArrowLeft'||c==='ArrowRight'){e.preventDefault();document.activeElement.blur();choose(c==='ArrowLeft'?'h':'m')}
if(c==='Enter'&&!e.target.matches('input,select,button')){e.preventDefault();play()}
if(c==='KeyH')help();if(c==='KeyT')play(true);if(c==='KeyP')friends();return}
if(phase==='pause'&&c==='Escape'){resume();return}
if(phase!=='play')return
if(c==='Escape'){if(tac){if(selection.length)selection=[];else tactical()}else pause();return}
if(s.pre>0)return
if(role==='m'&&c==='KeyF'&&!s.m.latched&&!s.m.meal){acts.push('rest');return}
if(role==='h'&&c==='KeyV'&&s.h.ex>=0){observe=!observe;return}
if(role==='h'&&s.ruined&&s.h.ex<0&&(c==='KeyR'||c==='KeyF')){acts.push(c==='KeyR'?'press':'curl');return}
if(c==='KeyG'&&training){supportTraining();return}
if(c==='KeyX'&&role==='m'&&(s.m.latched||s.m.meal)){if(!e.repeat)acts.push('left');return}
if(c==='KeyQ'&&role==='m'){tactical();return}
if(tac&&keys[c]==='shift')return
let k=keys[c];if(k){
e.preventDefault()
if(held[k])return
if(k.startsWith('look')){held[k]=true;return}
if(role==='h'&&k==='space'){
let now=e.timeStamp
if(s.h.ex>=0||s.h.air<=0&&(B.lv(s.h.rep[3])<1||s.h.energy<.2))lastSpace=-Infinity
else if(now-lastSpace<=320){acts.push('fly');lastSpace=-Infinity}
else lastSpace=now
}
if(role==='h'&&['q','e'].includes(k)){rememberAim();if(k==='e')lastSpace=-Infinity}
held[k]=true
if(k==='c'&&role==='h'&&s.h.ex<0){rememberAim();acts.push('left')}
else acts.push(k)}
})
addEventListener('keyup',e=>{let k=keys[e.code];if(k){held[k]=false;if(phase==='play'&&!k.startsWith('look'))acts.push('up'+k)}})
addEventListener('contextmenu',e=>e.preventDefault())
// Capture the button edge separately from WASD and keep the held state across simulation ticks.
function combatDown(e){
if(phase!=='play'||s.pre>0||tac||!$('shade').hidden||e.pointerType==='touch')return
let k=e.button===0?'left':e.button===2?'right':''
if(!k||held[k])return
held[k]=true;rememberAim();acts.push(k)
if(!document.pointerLockElement)lock()
}
function combatUp(e){if(e.button===0)held.left=false;if(e.button===2)held.right=false}
for(let type of ['pointerdown','mousedown'])addEventListener(type,combatDown,true)
for(let type of ['pointerup','mouseup'])addEventListener(type,combatUp,true)
addEventListener('pointercancel',()=>{held.left=held.right=false})
// Space also permits mouse look while charging a jump without pointer lock.
function canLook(){return phase==='play'&&!s.pre&&!tac&&!(role==='h'?s.h.ex>=0:s.m.latched||s.m.meal)}
function preparingJump(){return role==='h'&&s.h.air<=0&&B.lv(s.h.rep[4])>0&&(held.space||s.h.jump>0)}
addEventListener('mousemove',e=>{
 if(!canLook())return
 const charging=preparingJump()
 if(!document.pointerLockElement&&!e.buttons&&!charging)return
 let dx=e.movementX,dy=e.movementY
 if(!dx&&!dy)return
 mouseYaw+=dx*.0024*cfg.sense;mousePitch-=dy*.0024*cfg.sense
})
addEventListener('blur',()=>{if(phase==='play'&&!net&&!s.win)pause();clean()})
document.addEventListener('pointerlockchange',()=>{if(!document.pointerLockElement&&phase==='play'&&!tac&&performance.now()-lockTime>300)pause()})
function consume(){
let I={aspect:innerWidth/Math.max(1,innerHeight),k:{...held,left:!!(held.left||role==='h'&&held.c)},a:acts,yaw,pitch,cmd,press};cmd=null;press=null;acts=[];return I}
function time(n){n=Math.max(0,Math.floor(n));return String(Math.floor(n/60)).padStart(2,'0')+':'+String(n%60).padStart(2,'0')}
const stages=['탐색자','진화체','군단장','여왕체']
const icons={
'박수':'M3 14l3-2 4 6-3 3z M21 14l-3-2-4 6 3 3z M7 12l1-6 4 6 3-6 2 6 M12 2v3 M3 5l2 3 M21 5l-2 3',
'장풍':'M2 8h10a3 3 0 1 0-3-3 M2 12h17a2.8 2.8 0 1 0-2-4 M4 16h9a3 3 0 1 1-3 3',
'떨쳐내기':'M5 12V6a1.6 1.6 0 013.2 0v5-7a1.6 1.6 0 013.2 0v7-8a1.6 1.6 0 013.2 0v8-6a1.6 1.6 0 013.2 0v9l1-2a1.6 1.6 0 013 1.3l-3.4 6.3Q17 22 14 22H11Q5 21 5 15Z',
'집기':'M6 9h12v12H6z M6 13h12 M12 2v7 M8 6l4-4 4 4',
'투척':'M3 18l6-6 M3 12l3-3 M9 21l3-3 M11 4h9v9h-9z M12 12l7-7',
'충전 점프':'M12 16V3M6 9l6-6 6 6M3 15l4 3-4 2M21 15l-4 3 4 2M8 21h8',
'비행':'M12 19L2 6l9 3 1 4 1-4 9-3z M4 12l4 5 M20 12l-4 5',
'흡혈':'M12 2C10 6 5 11 5 15a7 7 0 0 0 14 0c0-4-5-9-7-13z M9 14q-1 3 2 4',
'이탈':'M12 3l6 6-6 6 M18 9H7q-4 0-4 5v6 M16 18h6',
'침 발사':'M3 21l8-10 M7 11L21 3l-8 14z M5 5l2 2 M18 18l2 2',
'자식 생성':'M12 21C1 21 5 4 12 3c7 1 11 18 0 18z M8 13h8 M12 9v8',
'전술 지도':'M2 6l7-3 6 3 7-3v15l-7 3-6-3-7 3z M9 3v15 M15 6v15',
}
const levels=['쉬움','보통','어려움']

function hp(r){
let p=s[r],label=r===role?'1P':net?'2P':training?'BOT':'CPU'
return '<div class="portrait '+(r==='m'?'bug':'')+'"></div><div class="hpTitle"><span>'+nameOf(r)+'<small>'+label+'</small></span><b>'+Math.ceil(p.hp)+'<small> / '+p.max+'</small></b></div><div class="bar"><i style="width:'+clamp(p.hp/p.max*100,0,100)+'%"></i></div>'
}
function broodPanel(kids){
 if(!kids.length)return ''
 const compact=kids.length>8
 return '<div class="brood'+(compact?' compact':'')+'">'+kids.map(k=>{
  const tag=k.sipping?'흡혈':k.mode==='post'?(compact?'배치':'사격 위치로'):k.mode==='fire'?(k.cd.dart?(compact?'':'침 ')+k.cd.dart.toFixed(1)+'초':'조준'):k.mode==='bite'?'접근':k.mode==='go'?'이동':k.mode==='return'?'복귀':'대기'
  const hp=Math.ceil(k.hp)
  if(!compact)return '<small>'+(selection.includes(k.id)?'◆':'◇')+' '+k.id+'　'+hp+' HP　'+tag+'</small>'
  return '<small class="'+(selection.includes(k.id)?'picked':'')+'"><b>'+k.id+'</b><i style="--hp:'+clamp(k.hp/6*100,0,100)+'%"></i>'+tag+'</small>'
 }).join('')+'</div>'
}
function skill(k,name,cd=0,off=false,lockLabel='잠김'){ 
let total=({'박수':.8,'장풍':.8,'떨쳐내기':B.catchStats(s.h).cooldown,'비행':12,'침 발사':2,'자식 생성':4,'최대 수 도달':4})[name]||1
return '<div style="--cool:'+Math.round(100*(1-Math.round(cd*10)/(10*total)))+'%" class="skill '+(off||cd>0?'muted':'')+(cd>0?' cool':'')+'"><svg viewBox="0 0 24 24"><path d="'+icons[name==='비행 취소'?'비행':name==='최대 수 도달'?'자식 생성':name]+'"/></svg><b>'+(off?lockLabel:cd>0?cd.toFixed(1)+'초':k)+'</b><span>'+name+'</span></div>'
}
let whiteNoise,lastCount=-1,finishAt=0,hapticUntil=0
function noise(duration,from,to,amount,delay=0){
if(!cfg.sound||!audio)return
if(!whiteNoise){whiteNoise=audio.createBuffer(1,audio.sampleRate,audio.sampleRate);let samp=whiteNoise.getChannelData(0);for(let i=0;i<samp.length;i++)samp[i]=2*Math.random()-1}
let t=audio.currentTime+delay,n=audio.createBufferSource(),f=audio.createBiquadFilter(),a=audio.createGain()
n.buffer=whiteNoise;f.type='bandpass';f.frequency.setValueAtTime(from,t);f.frequency.exponentialRampToValueAtTime(to,t+duration);f.Q.value=.8
a.gain.setValueAtTime(.001,t);a.gain.linearRampToValueAtTime(amount,t+.008);a.gain.exponentialRampToValueAtTime(.001,t+duration)
n.connect(f);f.connect(a);a.connect(vol);n.start(t);n.stop(t+duration)}
function impact(e,now){
switch(e.type){
case 'clap':noise(.14,4800,520,1.9);noise(.12,1750,160,.67,.027);tone(145,.16,'sine',1.18,42);if(e.level){noise(.31,3100,180,1.14);tone(165,.24,'triangle',.58,48)}break
case 'lampBreak':noise(.22,5700,470,.96);tone(590,.21,'triangle',.33,130);noise(.32,2200,125,.52,.09);break
case 'blast':noise(.47,2100,70,1.45);noise(.31,460,80,.8,.06);tone(112,.41,'sine',1.55,30);break
case 'walkerHit':tone(165,.14,'triangle',.44,62);break
case 'break':case 'hit':case 'sting':noise(.26,3100,140,.89);tone(178,.27,'triangle',.91,38);break
case 'reach':tone(465,.12,'triangle',.48,750);break
case 'throw':case 'shake':noise(.33,330,2600,1);tone(280,.2,'triangle',.5,53);break
case 'dart':tone(1300,.145,'sine',.45,177);noise(.17,5600,2400,.49);break
case 'bite':tone(450,.21,'sine',.54,85);break
case 'evolve':for(let i=0;i<4;i++)tone([196,294,392,587][i],.4,'triangle',.65,undefined,i*.083);break
case 'rep':noise(.12,3500,1100,.32);tone(995,.167,'sine',.33,1168,.09);break
}
if(((e.type==='hit'||e.type==='walkerHit')&&role==='h'||e.type==='sting'&&role==='m')&&e.txt){
let el=$('impact');el.textContent=e.txt;if(e.knock)notify('명중　·　넉백',now);el.classList.remove('pop');void el.offsetWidth;el.classList.add('pop');hapticUntil=now+580
}}
function recordResult(won){
if(training)return
let data=cfg.record??={h:[0,0],m:[0,0]},r=data[role];r[0]+=+won;r[1]++;save()
html('record',nameOf(role)+' 누적 기록　'+r[1]+'전 '+r[0]+'승　·　승률 '+Math.round(100*r[0]/r[1])+'%')
}
function supportTraining(){
if(!training||phase!=='play'||net)return
let h=s.h,m=s.m
if(role==='h'){h.rep=h.rep.map(n=>Math.max(n,30));B.evolveAthlete(s);h.field=null;h.hp+=Math.max(0,430-h.max);h.max=Math.max(h.max,430);h.loss.fill(0);h.cd={};h.casts={};h.ex=-1}
else{m.l=3;m.blood=Math.max(120,m.blood);m.max=m.hp=60;m.cd={};m.casts={};m.stun=0}
notify(role==='h'?'전 부위 레벨 3':'여왕체 진화 완료',performance.now());tone(380,.27,'triangle',.7,820)
}
function gradeFeedback(e,now){
 const el=$('judgement')
 $('grade').textContent=e.grade
 $('gradeDetail').textContent=e.gain?'현재·최대 체력 +'+e.gain:e.txt
 el.dataset.grade=e.grade
 show('judgement');gradeUntil=now+955
 for(const animation of el.getAnimations())animation.cancel()
 el.animate(cfg.steady?[{opacity:1,offset:0},{opacity:1,offset:.76},{opacity:0}]:[
  {opacity:.3,transform:'translateX(-50%) scale(.82)'},
  {opacity:1,transform:'translateX(-50%) scale(1.09)',offset:.11},
  {opacity:1,transform:'translateX(-50%) scale(1)',offset:.23},
  {opacity:1,transform:'translateX(-50%) scale(1)',offset:.73},
  {opacity:0,transform:'translate(-50%,-.8vmin)'}
 ],{duration:950,fill:'forwards'})
}
function notify(txt,now){html('notice',txt);noticeUntil=now+1080}
function introHUD(s){
 let u=1-s.pre/B.introLength(s.limit),mine=u>.61,side=mine?role:opposite()
 let b=$('introLabel'),f=mine?Math.min((u-.61)*5.7,(1-u)*15):Math.min(u*12,(.43-u)*9)
 f=clamp(f,0,1)
 b.style.opacity=f;b.style.transform='translateX('+(-6*(1-f))+'vmin) skew(-7deg)'
 $('intro').style.setProperty('--accent',side==='h'?'#57d9ff':'#ff636d')
 $('introLine').style.width=100*u+'%'
 html('introSide',mine?'내 캐릭터':net?'상대 플레이어':'상대 CPU')
 html('introName',nameOf(side));html('introPlace',side==='h'?'블루 짐':'붉은 달 광장')
 html('introClock',(net?'친구 대전':'AI 대전')+'　 /　 '+Math.ceil(s.pre))
}
function hud(now,pos,state=s){
let s=state
let {h,m,t,limit}=s,H=role==='h',p=s[role],other=!H&&h.ex>=0?B.liftPose(h).chest:s[opposite()],d=B.dis(p,other),site=pos.view.site,part=m.latched||m.dive>0?m.part:site?.part,reach=B.dist(site||B.lockPoint(s,'m'),m),ex=H&&h.ex>=0,v=pos.view,a=H?B.near(s,v):-1,item=H&&h.held<0?B.item(s,v):null,bite=!H&&B.canBite(s,site,v),bitten=m.latched||s.kids.some(k=>k.latched)
let evolved=B.lv(h.rep[0])>0,attackName=evolved?'장풍':'박수',inClap=H&&(v.hit.type==='walker'?B.walkerClap(s,B.streetTarget(s,v),v)>0:v.hit.type==='bug'&&B.clapContact(s,v.hit.id?s.kids.find(k=>k.id===v.hit.id)||m:m,v)>0)
html('health',hp(role));html('enemy',hp(opposite()));html('time',training?time(t):time(Math.ceil((t<limit?limit:limit+s.ot)-t)))
html('area',t>=limit&&!training?'연장전':s.ruined&&B.dis(p,{x:0,z:0})<11?'짐 폐허':B.insideGym(p,s)?'블루 짐':B.surface(p.x,p.z,p.y,s)>0?'옥상 · '+B.surface(p.x,p.z,p.y,s).toFixed(1)+'m':'붉은 달 광장')
let countdown=Math.ceil(s.pre)
$('hud').classList.toggle('opening',s.pre>0)
if(s.pre>0)introHUD(s)
let meal=!H&&(m.meal||m.seek),civilian=meal?s.people[meal-1]:B.streetTarget(s,v)
let sipping=!H&&!!(m.latched||m.meal),close=!H&&B.canSip(s,v)
show('bulkStage',H&&!countdown)
show('endurance',H&&!countdown&&!s.win)
if(H){
 const endurance=B.capacity(h),remaining=Math.min(endurance,h.energy||0)
 const resting=!h.air&&(h.y<.01||h.onRoof)
 $('endurance').className='human'
 $('endurance').classList.toggle('low',!!endurance&&!resting&&remaining<endurance*.22)
 $('endurance').classList.toggle('rest',!!resting&&remaining<endurance)
 $('wingLabel').textContent=!endurance?'등 운동 10회에 해금':resting&&remaining<endurance?'지상 충전':'광배 비행'
 $('wingTime').textContent=endurance?remaining.toFixed(1)+' / '+endurance+'초':'비행 잠김'
 $('wingFill').style.transform='scaleX('+(endurance?remaining/endurance:0)+')'
 const cap=h.stage>=B.stages.length-1,goal=(h.stage+1)*B.stageReps
 html('bulkStage','<div><strong>'+B.ranks[h.stage]+'</strong><span>키 '+(1.95*B.sizeOf(h)+1e-6).toFixed(1)+' m</span></div><i style="--fill:'+(cap?100:h.total%B.stageReps*100/B.stageReps)+'%"></i><div><span>누적 '+h.total+'회</span><small>'+(cap?'최종 진화':goal+'회 · '+(goal===B.stageReps*B.ruinStage?'헬스장 붕괴':B.ranks[h.stage+1]))+'</small></div>')
}
show('food',!!civilian&&(!!meal||B.dist(H?v.eye:m,v.hit.point)<12))
if(civilian){if($('foodName').textContent!==civilian.name)$('foodName').textContent=civilian.name;html('foodValue',Math.ceil(civilian.hp-1e-7)+' / 20');$('foodFill').style.width=clamp(civilian.hp*5,0,100)+'%'}
if(countdown!==lastCount){if(countdown>0&&countdown<=3)tone(442,.13,'triangle',.52);if(!countdown&&lastCount>0)tone(659,.26,'sine',.66,988);lastCount=countdown}
html('count',countdown>0?(net?'친구 대전':'AI 대전 · '+levels[s.bot.level])+'<b>'+countdown+'</b>':!training&&s.t<.64?'<b>FIGHT!</b>':'')
$('cross').classList.toggle('hot',H?inClap&&!h.cd.clap||a>=0||!!item:close||bite||m.l>0&&v.hit.type==='human'&&B.dist(v.eye,v.point)<=12)
if(H){
html('progress',B.parts.map((n,i)=>'<div class="prow"><span class="'+(h.welts[i]>.025?'swollen':'')+'">'+n+(h.loss[i]>=12?' <em>−'+Math.min(3,Math.floor(h.loss[i]/12))*10+'%</em>':'')+'</span><span class="pips">'+[1,2,3].map(j=>'<i class="'+(B.lv(h.rep[i])>=j?'on':'')+'"></i>').join('')+'</span><span>'+h.rep[i]+'회</span></div>').join('')+'<div style="border-top:1px solid #ffffff40;padding-top:.6vmin;color:var(--ice)">'+(evolved?'장풍 사거리　'+Number(B.clapRange(h).toFixed(2))+'m':'장풍 진화　'+h.rep[0]+' / 10회')+'</div>')
let caught=h.casts.shake,grab=B.catchStats(h),attached=Number(m.latched)+s.kids.filter(k=>k.latched).length
html('skills',skill('좌클릭 / C',attackName,h.cd.clap)+skill(grab.ticks?'Shift　3초':'Shift　즉시','떨쳐내기',h.cd.shake)+skill('Q',h.held<0?'집기':'투척')+skill(h.jump?Math.round(h.jump*100)+'%':'Space 길게','충전 점프',0,!B.lv(h.rep[4]),'하체 '+h.rep[4]+'/10')+skill(h.air>0?h.air.toFixed(1)+'초':'Space ×2',h.air>0?'비행 취소':'비행',0,B.lv(h.rep[3])<1))
let defend=caught?'제자리에서 몸 터는 중　·　'+attached+'마리':h.cd.shake?'흡혈 중 '+attached+'마리　·　떨쳐내기 대기 '+h.cd.shake.toFixed(1)+'초':'<kbd>Shift</kbd> 전부 밀쳐내기　·　'+(grab.ticks?'제자리 3초':grab.stun?'즉시 기절 '+grab.stun+'초':'즉시')
let prompt=bitten?defend:ex?'<kbd>E</kbd> 운동 중단':h.jump?'충전 점프　'+Math.round(h.jump*100)+'%　·　'+(h.jump>=.2?'착지 공격 준비 완료':'20%부터 착지 공격'):inClap&&!h.cd.clap?'<kbd>좌클릭</kbd> '+attackName+'!':h.held>=0?B.loot[s.objects[h.held].k].name+(s.objects[h.held].k===B.drumKind?' · 충돌 시 폭발':'')+'　<kbd>Q</kbd> 길게 눌러 충전 후 놓기':''
if(!prompt&&!bitten&&t<12&&h.air<=0&&!training)prompt='기구를 조준하고 <kbd>E</kbd> 운동 시작'
if(!ex&&!bitten&&h.held<0&&!h.casts.clap&&s.collapse==null){
if(a>=0&&s.collapse==null)prompt='<kbd>E</kbd> '+B.gym[B.stations[a].i]+' · '+B.parts[B.stations[a].i]+' 운동'
else if(item)prompt='<kbd>Q</kbd> '+B.loot[item.k].name+' 집기'
else if(v.hit.type==='object'&&B.dist(v.eye,v.point)<3.8){
 let spec=B.loot[s.objects[v.hit.id].k]
 prompt=spec.name+'　·　'+(B.lv(h.rep[2])<spec.tier?'숄더프레스 '+[0,10,20,30][spec.tier]+'회 필요':'조금 더 가까이')
}else if(!h.jump&&!B.insideGym(h,s)&&h.y<.1&&v.hit.type==='wall'&&B.dist(v.eye,v.point)<9){
 let b=B.blockAt(v.point.x,v.point.z,.08)
 if(b)prompt='옥상 '+b.top.toFixed(1)+'m　·　'+(B.lv(h.rep[4])?'위를 보고 <kbd>Space</kbd> 길게 눌러 도약':'스쿼트 10회로 충전 점프 해금')
}
}
if(!bitten&&!ex&&s.collapse!=null){
 const held=h.held>=0?s.objects[h.held]:null,edge=B.ledge(s,v)
 if(!s.ruined)prompt=h.afterCollapse?'붕괴가 끝나면 운동 시작':'천장 붕괴 중　·　<kbd>E</kbd> 운동 예약'
 else if(h.air||h.y>.1)prompt='지상에 착지하면 야외 운동 가능'
 else if(held)prompt=(held.k>=11?'<kbd>E</kbd> 스쿼트　':'')+'<kbd>F</kbd> 컬　<kbd>R</kbd> 숄더프레스　<kbd>Q</kbd> 투척'
 else if(item)prompt='<kbd>Q</kbd> '+(item.wreck?'찌그러진 ':'')+B.loot[item.k].name+(item.k>=11&&!item.wreck?' 뽑기':' 집기')+'　·　<kbd>E</kbd> '+(edge?.ok?'풀업':'푸쉬업')
 else if(edge)prompt=edge.ok?'<kbd>E</kbd> '+B.blocks[edge.id].name+' 옥상 풀업':'옥상 '+edge.top.toFixed(1)+'m · 키가 더 필요합니다　<kbd>E</kbd> 푸쉬업'
 else if(v.hit.type==='object'&&B.lv(h.rep[2])<B.loot[s.objects[v.hit.id].k].tier&&s.objects[v.hit.id].k<11)prompt='어깨 '+B.loot[s.objects[v.hit.id].k].tier*10+'회 필요　·　<kbd>E</kbd> 푸쉬업'
 else prompt='<kbd>E</kbd> 푸쉬업　·　건물 앞에서 풀업　·　<kbd>Q</kbd> 물건 들기'
}else if(!ex&&v.hit.type==='object'&&s.objects[v.hit.id].k>=11&&!bitten)prompt='전신 누적 80회부터 뽑기 가능'
if(ex&&!bitten)prompt='<kbd>E</kbd> 중단　<kbd>V</kbd> '+(observe?'1인칭':'자세 보기')
html('prompt',!bitten&&(h.casts.clap||h.casts.throw)?'':prompt)
if(ex){let i=B.stations[h.ex].i,req=B.required(h),target=B.timing(h),zone=target.green*200/1.5,center=target.center*100/1.5
$('rail').style.setProperty('--goal',center+'%');$('rail').classList.toggle('drained',h.sapped>0)
html('combo',(h.sappers?'<strong>흡혈 '+h.sappers+'마리 · 판정 폭 −'+Math.round(target.pressure*100)+'%</strong>':'연속 성공 '+h.combo+'회')+'　·　GOOD +'+B.repHP+'　·　PERFECT +'+B.repHP*2);html('exercise',(h.field?.name||B.gym[i])+'　'+h.rep[i]+'회 · V 시점');$('zone').style.cssText='left:'+(center-zone/2)+'%;width:'+zone+'%;'+(cfg.assist?'background:repeating-linear-gradient(45deg,#ffd836 0 6px,#4a3b10 6px 9px)':'')
$('needle').style.left=100*h.cycle/1.5+'%'
let verb=h.hold?'떼기':'누르고 대기'
let ready=B.ready(h),current=h.attempt?h.nextKey:req
let title=h.attempt?'다음 박자':!h.hold?'준비':ready?'지금!':'초록 칸에서'
$('timing').classList.toggle('holding',!!h.hold&&!h.attempt);$('timing').classList.toggle('releaseReady',!!h.hold&&ready&&!h.attempt)
html('cue','<span>'+title+'</span><b class="keycap'+(ready&&!h.attempt?' active':'')+'">'+current.toUpperCase()+'</b><span>'+(h.attempt?'누르고 대기':verb)+'</span>')
if(!prepared&&B.ready(h)){tone(780,.065);prepared=true}if(h.cycle<.4)prepared=false}
}else{
let next=B.evo[m.l+1],extra=Math.floor((m.overflow||0)+1e-8),waiting=Math.floor(extra/B.bonusStep)
let bonus='<div class="prow">추가 흡혈<em>'+extra%B.bonusStep+' / '+B.bonusStep+(waiting?' · 대기 '+waiting:'')+'</em></div>'
html('progress','<div class="prow"><em>'+['I','II','III','IV'][m.l]+'　'+stages[m.l]+'</em><b>'+Math.floor(m.blood+1e-8)+(next?' / '+next:'')+'</b></div><div class="bar"><i style="width:'+(next?100*m.blood/next:100)+'%"></i></div><div class="prow">'+(civilian?'흡혈 대상':'흡혈 부위')+'　<em>'+(civilian?civilian.name:B.parts[part]||'조준 중')+'</em></div><div class="prow">자식 모기　'+s.kids.length+' / '+B.brood[m.l]+'</div>'+bonus+broodPanel(s.kids))
html('skills',skill('좌클릭',sipping?'이탈':'흡혈')+skill('우클릭','침 발사',m.cd.dart,!m.l)+skill('E',m.l&&s.kids.length>=B.brood[m.l]?'최대 수 도달':'자식 생성',m.cd.birth,!m.l)+skill('Q','전술 지도'))
html('prompt',h.casts.shake?.ids.includes(0)?'':m.stun?'기절　'+m.stun.toFixed(1)+'초':civilian?(m.meal?civilian.name+' 흡혈 중　·　<kbd>좌클릭</kbd> 이탈':m.seek?civilian.name+' 접근 중':close?'<kbd>좌클릭</kbd> '+civilian.name+' 흡혈':civilian.name+'　·　'+B.dist(m,v.hit.point).toFixed(1)+' m'):m.latched?B.parts[m.part]+' 흡혈 중　+'+[4,4,5,6][m.l]+'/초　·　<kbd>좌클릭</kbd> 이탈':m.dive>0?B.parts[part]+' 접근 중':m.spawn>0?'자식 생성　'+m.spawn.toFixed(1)+'초':bite?'<kbd>좌클릭</kbd> '+B.parts[part]+' 흡혈':reach>B.biteRange?!m.l&&!B.insideGym(m,s)?'행인에게 접근해 <kbd>좌클릭</kbd> 흡혈':'헬창에게 접근　'+reach.toFixed(1)+' m':'십자선을 헬창에게 맞추세요')
}
let danger=h.casts.shake,alert=!H&&!!danger&&!s.win,threatened=alert&&danger.ids.includes(0)
if(alert&&$('threat').hidden){tone(threatened?790:520,.13,'triangle',.6,290);tone(530,.12,'triangle',.4,220,.14)}
show('threat',alert);$('threat').classList.toggle('direct',threatened)
$('casting').classList.toggle('danger',alert);$('casting').classList.toggle('direct',threatened)
$('casting').classList.toggle('mapped',tac)
let labels={clap:attackName,throw:'투척',dart:'침 발사',bite:'흡혈',shake:'떨쳐내기'}
let bars=Object.keys(p.casts).filter(k=>labels[k])
if(alert)bars.push('shake')
show('casting',!ex&&(!tac||alert)&&bars.length>0)
$('casting').classList.toggle('grabbing',bars.includes('shake'))
$('casting').classList.toggle('throwing',bars.includes('throw'))
html('casting',bars.map(k=>{
 let grab=k==='shake',owner=grab?h:p,secs=grab?Math.max(.1,Math.ceil(danger.left*B.dt*10)/10).toFixed(1):''
 let title=grab?'떨쳐내기　'+secs+'초':labels[k]+' 준비'
 if(k==='throw'){
  let pct=Math.round(B.charge(h,k)*100)
  title='<strong>'+(h.casts.throw.released?'투척 준비':pct===100?'최대 충전':(B.spear(s.objects[h.held]?.k)?'창 던지기 ':'투척 ')+pct+'%')+'</strong><small>'+(B.lv(h.rep[0])===3?'직선':'포물선')+(h.casts.throw.released?'':'　·　Q 떼기')+'</small>'
 }
 if(grab&&alert){
  let n=s.kids.filter(p=>p.latched).length
  title='<strong><em>!</em> '+(threatened?'밀쳐내기 임박':'자식 모기 이탈 임박')+'　'+secs+'초</strong><small>'+(threatened?(tac?'X 키로 즉시 이탈':'좌클릭 이탈　/　X 키')+(n?'　·　자식 '+n+'마리':''):'붙은 모기 전부 이탈'+(n?'　·　자식 '+n+'마리':''))+'</small>'
 }
 return '<div'+(grab?' class="catchBar"':'')+'><span>'+title+'</span><i><b style="width:'+Math.round((grab&&alert?1-B.charge(owner,k):B.charge(owner,k))*100)+'%"></b></i></div>'
}).join(''))
$('hud').classList.toggle('lifting',ex);show('timing',ex);show('cross',!ex&&!tac&&!sipping)
html('corner',(training?'<kbd>G</kbd> 스킬 만렙 체험<br>':'')+(H&&h.air<=0?'<kbd>Space</kbd> 점프'+(B.lv(h.rep[3])?'　<kbd>두 번</kbd> 비행':''):'<kbd>Space</kbd> 상승　<kbd>Shift</kbd> 하강'+(H?'<br><kbd>Space ×2</kbd> 비행 취소':'<br><kbd>F</kbd> '+(m.perch?'이륙':m.descent?'착지 취소':B.restWall(s,m)?'벽에 붙기':'내려앉기')))+'<br><kbd>Esc</kbd> 메뉴')
let bad=h.welts.map((v,i)=>v>.025?B.parts[i]:'').filter(Boolean)
let flow=new Set([...s.kids.filter(p=>p.sipping).map(p=>p.id),...s.drops.map(d=>d.source),...Object.keys(m.inbox).map(Number)]).size
html('condition',(h.slow>0?'<b class="chill">'+(H?'':'헬창 ')+'이동 속도 −55%　'+h.slow.toFixed(1)+'초</b>':'')+(H&&bad.length?'<b>물린 부위　'+bad.join(' · ')+'</b>':'')+(!H&&flow?'<b>자식 '+flow+'마리　혈액 전달 중</b>':''))
html('warn',p.out?'전장 이탈!　'+(2-p.out).toFixed(1)+'초 안에 복귀':t>=limit&&!training?'혈액 감소 중　·　중앙으로 이동하세요':'')
html('training',training&&!ex&&!danger&&!(H&&(a>=0||item||h.air>0||h.held>=0))?(H?(!evolved?'① 팔 운동 10회로 박수를 장풍으로 진화시키세요':!h.dmg?'② 운동 종료 후 '+Number(B.clapRange(h).toFixed(2))+'m 안에서 십자선을 맞추고 좌클릭하세요':'훈련 성공　·　다른 운동과 기술도 연습해 보세요'):(!m.l?'① 행인이나 헬창을 조준하고 좌클릭으로 총 25를 흡혈하세요':!s.kids.length?'② E로 자식 모기를 생성하세요':commanded?'훈련 성공　·　침 발사와 진화를 연습해 보세요':!tac?'③ Q로 지도를 열고 자식 모기를 지휘하세요':'')):'')
let tag=$('enemyTag'),visible=s.pre<=0&&(!s.win)&&!ex&&!tac&&!meal&&!(m.latched&&(!H||d<.65))
show('enemyTag',visible)
if(visible){let onscreen=pos.front&&pos.x>5&&pos.x<95&&pos.y>11&&pos.y<89,delta=B.wrap(B.angle(p,other)-yaw),left=delta<0
tag.style.transform='translate3d('+(onscreen?pos.x:left?7:93)+'vw,'+(onscreen?pos.y:48)+'vh,0) translate(-50%,-100%)'
html('enemyTag',(onscreen?'':left?'◀ ':'')+nameOf(opposite())+'　'+d.toFixed(1)+'m'+(!onscreen&&!left?' ▶':''))}
for(let e of s.events)if(e.id>noted){noted=e.id
impact(e,now)
if(H&&e.grade){
 gradeFeedback(e,now)
 if(e.milestone)notify(e.milestone,now)
}
if(e.txt&&(['area','evolve','out','bulk','collapse','ruin'].includes(e.type)||H&&['gym','pickup','land','shake','escape'].includes(e.type)||!H&&['egg','born','bite','drained','shake'].includes(e.type)))notify(e.txt,now)
if(e.type==='collapse'||e.type==='ruin'){noise(.91,1800,54,1.6);tone(92,.87,'triangle',1,23)}
if(['bulk','rep','evolve','born'].includes(e.type)){tone(440,.15);tone(720,.22,'sine',.55,880,.09)}
if(e.type==='slam'){noise(.35,1200,45,.85);tone(128,.34,'triangle',.85,26)}
if(e.type==='launch'||e.type==='touchdown'){let vol=role==='h'?.56:.41/(1+B.dis(s.h,s.m)*.3);noise(.22,1050,65,vol);tone(e.type==='launch'?88:110,.21,'triangle',vol,e.type==='launch'?250:36)}
if(e.type==='miss'){
 tone(120,.15,'triangle',.5,65)
 if(!H&&h.cpu&&h.sappers>0)notify('흡혈 방해 · 헬창 MISS',now)
}
}
if(now>gradeUntil||s.win)show('judgement',false)
if(now>noticeUntil)html('notice','');if(now>hapticUntil&&$('impact').textContent)$('impact').textContent=''
if(p.hp<seenHp-.01)hurt=.42;seenHp=p.hp;hurt=Math.max(0,hurt-.016)
$('flash').style.background=hurt>0?'radial-gradient(transparent 36%,rgba(255,0,32,'+hurt+'))':''
if(tac)drawMap(s,now)
}
function mapXY(e){let r=$('radar').getBoundingClientRect();return{x:640*(e.clientX-r.left)/r.width,z:640*(e.clientY-r.top)/r.height}}
let radarPins=new Map(),mapFrame=null,mapTime=0,mapRadius=0
function xy(o){const scale=300/(mapRadius||s.r);return {x:320+o.x*scale,z:320+o.z*scale}}
function inSight(){return B.known(s)}
// The actual dot never leaves its world coordinate. Only labels move to make room.
function spreadPins(state,enemy,dt){
 const reserved=[xy(state.m)]
 if(enemy)reserved.push(enemy)
 const pins=[],next=new Map(),gap=46
 function keepInside(p){
  p.x=clamp(p.x,40,600);p.z=clamp(p.z,40,597)
 }
 // Only new IDs need an initial free slot. Never reassign an existing number.
 function spawnPin(p,id){
  const free=(x,z)=>x>=40&&x<=600&&z>=40&&z<=597&&reserved.every(q=>(x-q.x)**2+(z-q.z)**2>=gap*gap)&&pins.every(q=>(x-q.x)**2+(z-q.z)**2>=gap*gap)
  if(free(p.x,p.z))return
  for(let r=48;r<=350;r+=16)for(let j=0;j<48;j++){
   const a=id*2.399963+j*Math.PI/24,x=p.x+r*Math.cos(a),z=p.z+r*Math.sin(a)
   if(free(x,z)){p.x=x;p.z=z;return}
  }
 }
 for(const kid of state.kids){
  const anchor=xy(kid),old=radarPins.get(kid.id)
  const p={id:kid.id,x:anchor.x,z:anchor.z,anchor}
  keepInside(p);keepInside(anchor)
  if(old){
   // Carry the old offset with the insect and ease it back to zero in free space.
   const dx=old.x-old.anchor.x,dz=old.z-old.anchor.z
   const f=1-Math.min(1-Math.exp(-dt*7),dt*94/(Math.hypot(dx,dz)||1))
   p.x+=dx*f;p.z+=dz*f;keepInside(p)
  }else spawnPin(p,kid.id)
  pins.push(p);next.set(kid.id,p)
 }
 function separate(p,q,fixed){
  let x=p.x-q.x,z=p.z-q.z,d=x*x+z*z
  if(d>=gap*gap)return
  if(d<1e-8){const a=2.399963*p.id;x=Math.cos(a);z=Math.sin(a);d=1}
  const k=(gap/Math.sqrt(d)-1)*(fixed?1:.5)
  p.x+=x*k;p.z+=z*k
  if(!fixed){q.x-=x*k;q.z-=z*k}
 }
 // Local separation keeps neighboring labels in order as a group splits or merges.
 for(let pass=0;pass<16;pass++){
  for(let i=0;i<pins.length;i++){
   const p=pins[i]
   for(let j=0;j<i;j++)separate(p,pins[j],false)
   for(const q of reserved)separate(p,q,true)
   keepInside(p)
  }
 }
 for(const p of pins){
  const old=radarPins.get(p.id)
  if(!old)continue
  const dx=p.x-old.x,dz=p.z-old.z,d=Math.hypot(dx,dz)
  const step=Math.min(dt*155,9)
  if(d>step){p.x=old.x+dx*step/d;p.z=old.z+dz*step/d}
 }
 radarPins=next
}
function radarChild(p){return radarPins.get(p.id)||xy(p)}
function selectChild(id,append){
 if(!s.kids.some(p=>p.id===id))return
 selection=append?(selection.includes(id)?selection.filter(n=>n!==id):[...selection,id]):[id]
 if(selection.includes(id))monitor(id)
}
$('kidList').onpointerdown=e=>{
 let b=e.target.closest('button');if(!b||!tac)return
 e.preventDefault()
 if(b.dataset.id==='all')selection=s.kids.map(p=>p.id)
 else selectChild(Number(b.dataset.id),e.shiftKey||e.ctrlKey)
 drawMap()
}
function pickChild(a){
 let closest=21,id
 for(const p of s.kids){
  const d=B.dis(a,radarChild(p))
  if(d<closest){closest=d;id=p.id}
 }
 return id
}
function drawMap(state=mapFrame||s,now=performance.now()){
 const s=state
 updateCamera()
 const dt=clamp((now-mapTime)/1000,0,.06)
 mapTime=Math.max(now,mapTime);mapFrame=s
 mapRadius=mapRadius?mapRadius+(s.r-mapRadius)*(1-Math.exp(-dt*4)):s.r
 if(Math.abs(mapRadius-s.r)<.002)mapRadius=s.r
 const eyes=[s.m,...s.kids].filter(p=>B.sees(s,p)),found=eyes.length>0
 const e=found?xy(B.lockPoint(s,'m')):null
 spreadPins(s,e,dt)
 html('kidList',s.kids.length?'<button data-id="all">전체</button>'+s.kids.map(p=>'<button data-id="'+p.id+'" aria-pressed="'+selection.includes(p.id)+'" title="자식 모기 '+p.id+' 선택">'+p.id+'</button>').join(''):'자식 모기를 생성하면 번호로 선택할 수 있습니다')
selection=selection.filter(id=>s.kids.some(p=>p.id===id))
let c=$('radar').getContext('2d'),u=300/mapRadius
c.clearRect(0,0,640,640);c.lineWidth=1
let bg=c.createRadialGradient(320,320,0,320,320,455);bg.addColorStop(0,'#491e34');bg.addColorStop(1,'#150e20');c.fillStyle=bg;c.fillRect(0,0,640,640)
const line=(x,y,a,b,col,w=1)=>{c.strokeStyle=col;c.lineWidth=w;c.beginPath();c.moveTo(x,y);c.lineTo(a,b);c.stroke()}
const circle=(a,r,col,border='',w=1)=>{c.beginPath();c.arc(a.x,a.z,r,0,Math.PI*2);if(col){c.fillStyle=col;c.fill()}if(border){c.lineWidth=w;c.strokeStyle=border;c.stroke()}}
function word(str,x,z,col,size=17){c.font='bold '+size+'px Malgun Gothic';c.textAlign='center';c.fillStyle=col;c.fillText(str,x,z)}
c.save();c.beginPath();c.rect(20,20,600,600);c.clip()
for(let i=20;i<=620;i+=30){line(i,20,i,620,'#8badde1c');line(20,i,620,i,'#8badde1c')}
c.fillStyle='#0b3153';c.fillRect(320-10*u,320-10*u,20*u,20*u)
if(!s.ruined)for(let n of [-1,1])for(let side of [-1,1]){
 let wall=320+n*10*u,x=320+side*10*u,edge=320+side*B.doorWidth*u
 line(x,wall,edge,wall,'#78caff',3);line(wall,x,wall,edge,'#78caff',3)
 line(edge,wall-5,edge,wall+5,'#b1edff',3);line(wall-5,edge,wall+5,edge,'#b1edff',3)
}
circle({x:320,z:320},1.6*u,'','#7894b94a',2)
for(let b of B.blocks){
 let p=xy(b),w=b.w*u,d=b.l*u
 c.fillStyle='#39273e';c.fillRect(p.x-w,p.z-d,w*2,d*2)
 c.strokeStyle=b.top>7?'#ed8276':'#93c9cc';c.lineWidth=1.6;c.strokeRect(p.x-w,p.z-d,w*2,d*2)
 if(w>18)word(Math.round(b.top)+'m',p.x,p.z+4,'#efdcdb',12)
}
if(s.collapse==null)for(let st of B.stations){
let p=xy(st),w=clamp(2*u,17,55),col='#4cd2ff'
c.fillStyle='#0b1527';c.fillRect(p.x-w/2,p.z-w*.31,w,w*.62)
line(p.x-w/2,p.z+w*.31,p.x+w/2,p.z+w*.31,col,2)
if(w>=34)word(B.parts[st.i],p.x,p.z+5,'#becde5',15)
}
cameraUI(eyes,s)
let a=xy(s.m)
for(let p of [s.m,...s.kids]){
 let pos=xy(p),look=B.scoutAim(p),focused=p.id===cameraId
 let half=Math.atan(Math.tan(B.scoutFov*Math.PI/360)*16/9)
 c.beginPath();c.moveTo(pos.x,pos.z)
 if(p.latched){circle(pos,21,null,'#64f8bb',2);continue}
 for(let n=0;n<=20;n++){
  let ray=B.vector(look.yaw+half*(n/10-1),look.pitch)
  let tip=xy(B.trace(s,p,ray,B.sightRange,'bounds').point)
  c.lineTo(tip.x,tip.z)
 }
 c.closePath();c.fillStyle=eyes.includes(p)?'#51eab62b':p===s.m?'#ff526528':focused?'#75dfff29':'#9ca7eb10';c.fill()
 c.lineWidth=focused?2:1;c.strokeStyle=eyes.includes(p)?'#4de6ad99':focused?'#7ddfffaa':p===s.m?'#ff808577':'#bbccff30';c.stroke()
}
for(let p of s.kids){
 let q=radarChild(p),post=p.mode==='post',fire=p.mode==='fire',real=xy(p)
 if(B.dis(real,q)>3){line(q.x,q.z,real.x,real.z,'#eaf7ff88',1.5);circle(real,4.5,selection.includes(p.id)?'#ffda36':'#f3f7ff','#141823',1.5)}
 if(selection.includes(p.id)){
 let dest=p.mode==='go'||post?xy({x:p.tx,z:p.tz}):['bite','fire'].includes(p.mode)&&found?e:null
 if(dest){let color=fire||post?'#ff8566':'#ffda36';c.setLineDash([6,5]);line(real.x,real.z,dest.x,dest.z,color,2);c.setLineDash([]);if(p.mode==='go'||post)circle(dest,9,null,color,2)}
 }
 if(p.sipping){
 line(real.x,real.z,a.x,a.z,'#ff345477',3)
 for(let j=0;j<3;j++){let f=(performance.now()*.00075+p.id*.2+j/3)%1;circle({x:real.x+(a.x-real.x)*f,z:real.z+(a.z-real.z)*f},4,'#ff2849','#ffd5cb',1)}
 }
 if(fire||post)circle(q,16,null,'#ff7958',2)
}
for(let d of s.drops)circle(xy(d),3.3,'#ff2849','#ffd5cb',1)
for(let shot of s.events)if(found&&shot.type==='kidDart'&&s.t-shot.t<.48){
 let src=xy(shot),dst=xy({x:shot.tx,z:shot.tz})
 c.globalAlpha=Math.max(0,1-(s.t-shot.t)/.48);line(src.x,src.z,dst.x,dst.z,'#ff4931',5);circle(src,15,null,'#ffb787',3);c.globalAlpha=1
}
for(let b of s.shots)if(b.kind==='dart'){
 let at=xy(b);line(at.x,at.z,at.x-b.dx*u*.086,at.z-b.dz*u*.086,'#ff614c',4);circle(at,3,'#ffefd5')
}
if(found){
circle(e,19,'#021526','#9beaff',2);circle(e,12,'#4bd5ff');word('헬창',e.x,e.z-29,'#85eaff')
}
c.save();c.translate(a.x,a.z);c.rotate(B.scoutAim(s.m).yaw)
c.beginPath();c.moveTo(0,-18);c.lineTo(13,12);c.lineTo(0,6);c.lineTo(-13,12);c.closePath();c.fillStyle='#ff344f';c.fill();c.lineWidth=2;c.strokeStyle='white';c.stroke();c.restore()
if(!found||B.dis(a,e)>55)word('본체',a.x,a.z+34,'#ff9fa6')
for(let p of s.kids){let q=radarChild(p),sel=selection.includes(p.id);if(p.id===cameraId)circle(q,19,null,'#62eaff',3);circle(q,15,sel?'#ffdc39':'#f3f4ff','#060a1c',2);word(p.id,q.x,q.z+6,'#101828',17)
line(q.x-11,q.z+16,q.x+11,q.z+16,'#0b1324',4);line(q.x-11,q.z+16,q.x-11+22*p.hp/6,q.z+16,'#6df7ab',3)}
c.restore();c.strokeStyle='#5483b6';c.lineWidth=2;c.strokeRect(20,20,600,600)
if(drag){c.fillStyle='#ffdb3928';c.fillRect(drag.x,drag.z,drag.b.x-drag.x,drag.b.z-drag.z);c.strokeStyle='#ffdb39';c.strokeRect(drag.x,drag.z,drag.b.x-drag.x,drag.b.z-drag.z)}
let selected=s.kids.filter(k=>selection.includes(k.id)),status=selected.some(k=>k.mode==='post')?'사격 위치로 이동':selected.some(k=>k.mode==='fire')?(found?'침 자동 사격':'사격 대기'):selected.some(k=>k.sipping)?'혈액 전달 중':found?'헬창 발견':'헬창 미발견'
html('selected','선택 '+selection.length+' / '+s.kids.length+'　·　'+status)
}
$('radar').onpointerdown=e=>{let a=mapXY(e);drag={...a,b:a,child:pickChild(a)};$('radar').setPointerCapture(e.pointerId)}
$('radar').onpointermove=e=>{if(drag)drag.b=mapXY(e)}
$('radar').onpointerup=e=>{if(!drag)return;let a=mapXY(e),b=drag;drag=null
if(e.button===0&&B.dis(a,b)>9){selection=s.kids.filter(p=>{let q=radarChild(p);return (q.x-a.x)*(q.x-b.x)<=0&&(q.z-a.z)*(q.z-b.z)<=0}).map(p=>p.id);if(selection.length===1)monitor(selection[0]);return}
let enemy=inSight()&&B.dis(a,xy(B.lockPoint(mapFrame||s,'m')))<26,child=b.child??pickChild(a)
if(child&&e.button===0){selectChild(child,e.shiftKey||e.ctrlKey);return}
if(!selection.length){tone(142,.14);return}
commanded=true;cmd={ids:selection,mode:e.button===2?(enemy?'fire':'post'):(enemy?'bite':'go'),x:(a.x-320)*mapRadius/300,z:(a.z-320)*mapRadius/300};tone(540)}
let lastFlap=-1
function frame(now){
let delta=Math.min(.15,Math.max(0,(now-last)/1000));last=now
if(phase==='trailer')filmFrame(delta)
if(phase==='play'){
$('arena').style.visibility='visible'
if(canLook()){
 const dx=+!!held.lookRight-!!held.lookLeft,dy=+!!held.lookUp-!!held.lookDown
 if(dx||dy){
  yaw+=dx*delta*2.6*cfg.sense
  pitch=clamp(pitch+dy*delta*1.96*cfg.sense,-1.4,1.4)
 }
}
// Consume an elapsed-time fraction of accumulated input, even on frames with no new events.
if(tac||s.pre>0||role==='h'&&s.h.ex>=0||role==='m'&&(s.m.latched||s.m.meal))mouseYaw=mousePitch=0
else if(mouseYaw||mousePitch){
let f=1-Math.exp(-delta/.018)
yaw+=mouseYaw*f;pitch=clamp(pitch+mousePitch*f,-1.4,1.4)
mouseYaw*=1-f;mousePitch*=1-f
if(Math.abs(mouseYaw)<.00001){yaw+=mouseYaw;mouseYaw=0}
if(Math.abs(mousePitch)<.00001){pitch=clamp(pitch+mousePitch,-1.4,1.4);mousePitch=0}
}
if(net?.ready)sendControls(net,performance.now())
if(!net){acc+=delta;while(acc>=B.dt){prior=snapshot(s);let I=consume(),dummy={a:[],k:{}},bot=training?dummy:null;B.tick(s,role==='h'?I:bot,role==='m'?I:bot);acc-=B.dt}}
if(s.h.air>0){let wingBeat=Math.floor((B.flight(s.h).phase+.25)/(2*Math.PI));if(wingBeat!==lastFlap){lastFlap=wingBeat;noise(.19,1280,160,role==='h'?.52:.44/(1+B.dis(s.h,s.m)*.42))}}else lastFlap=-1
if(s.win&&!finishAt)finishAt=now+(cfg.steady?100:490)
if(s.win&&now>=finishAt)finish()
else{
let f=acc/B.dt
let display=s.win?B.finishMotion(s,clamp((now-finishAt+(cfg.steady?100:490))/1000,0,.49)):net?networkView(net,now,delta):present(s,f),view=B.sight(display,role,yaw,pitch)
shown={yaw,pitch,ray:view.ray,start:view.start,hit:view.hit}
if(s.h.ex<0)observe=false;view.observe=role==='h'&&observe
if(tac){updateCamera();view.monitor=cameraId}
let pt=render(display,role,yaw,pitch,s.win?delta*.52:delta,view)
shown.site=view.site;hud(now,pt,display);if(s.win)html('count',s.win==='draw'?'DRAW':s.h.hp<=0||s.m.hp<=0?'<b>K.O.</b>':'<b>TIME</b>');else music(now)}
}
requestAnimationFrame(frame)}
requestAnimationFrame(frame)

async function post(action,data){let r=await fetch('/'+action,{method:'POST',headers:{'Content-Type':'application/json'},body:JSON.stringify(data),signal:AbortSignal.timeout(4000)});if(!r.ok)throw Error('연결을 확인하세요.');return r.json()}
function friends(){
if(!online()){dialog('친구 대전','<p>같은 네트워크에서 두 PC로 대결할 수 있습니다.</p><p>친구 대전용 ZIP의 압축을 풀고 <em>Start-LAN.cmd</em>를 실행하세요. 두 사람 모두 서버 창에 표시된 주소를 브라우저로 연 뒤, 이 메뉴에서 같은 방 번호를 입력하세요.</p><p>서버는 Node.js 18 이상이 필요합니다. 혼자 플레이할 때는 서버가 필요 없습니다.</p>');return}
dialog('친구 대전','<p>방에 먼저 들어간 뒤 초대 링크를 복사해 친구에게 보내세요. 친구가 같은 방 번호로 입장하면 대전이 시작됩니다.</p><label class="row">방 번호 (숫자 4자리)<input type="text" inputmode="numeric" id="room" maxlength="4" value="1234"></label><div class="flex"><button class="primary" id="join">방 입장</button><button class="secondary" id="quick">빠른 대전</button></div><p id="error"></p>')
$('room').value=location.hash.match(/^#room=(\d{4})$/)?.[1]||(location.protocol==='https:'?String(1000+Math.floor(Math.random()*9000)):'1234')
click('join',()=>{let c=$('room').value;if(!/^\d{4}$/.test(c))return html('error','숫자 4자리를 입력하세요.');join(c)});click('quick',()=>join('quick'))
}
click('friends',friends)
click('copyRoom',async()=>{
 const n=net;if(!n||!/^\d{4}$/.test(n.code))return
 const invite=location.origin+location.pathname+'#room='+n.code
 try{await navigator.clipboard.writeText(invite);html('copyRoom','복사 완료')}
 catch{window.prompt('친구에게 보낼 초대 링크를 복사하세요.',invite)}
})
if(online()&&/^#room=\d{4}$/.test(location.hash))friends()
async function join(code){
closeDialog();unlock();phase='wait';show('copyRoom',false);html('copyRoom','초대 링크 복사');show('wait');show('home',false);html('waitText','방 '+(code==='quick'?'자동 매칭':code)+'　·　'+nameOf(role)+' 선택');html('waitTitle','친구를 기다리는 중')
try{let r=await post('join',{role,code,duration:mode===1?720:180});if(phase!=='wait'){if(r.token)post('leave',{token:r.token}).catch(()=>{});return}
if(r.error)throw Error(r.error);net={...r,code,seq:0,ack:0,lag:30,sent:-Infinity,history:[],samples:[],jitter:0};role=r.role;choose(role);show('copyRoom',code!=='quick');startStream(net)}
catch(e){home();dialog('입장 실패','<p>방이 가득 찼거나 서버에 연결할 수 없습니다. 방 번호와 서버 상태를 확인하세요.</p>')}}
// Copy only changed branches. Old samples remain immutable for interpolation.
function mergeFrame(base,patch){
 if(!patch||typeof patch!=='object'||Array.isArray(patch))return patch
 let out=Array.isArray(base)?base.slice():{...base}
 for(let k of Object.keys(patch)){
  if(k==='__proto__'||k==='constructor'||k==='prototype')continue
  if(patch[k]?.$delete)delete out[k]
  else out[k]=mergeFrame(base?.[k],patch[k])
 }
 return out
}
function stopStream(n){
 clearInterval(n.timer);clearTimeout(n.deadline)
 const ws=n.socket;n.socket=null;n.ready=false;ws?.close()
}
function startStream(n){
 if(!n.stream)return poll(n)
 let ws
 const fallback=()=>{
  if(net!==n||n.socket!==ws)return
  stopStream(n);n.history=[];n.samples=[];n.pred=null
  if(phase==='wait'||!s?.win)poll(n)
 }
 try{ws=n.socket=new WebSocket((location.protocol==='https:'?'wss://':'ws://')+location.host+'/live')}
 catch{return poll(n)}
 n.deadline=setTimeout(fallback,3500)
 ws.onclose=fallback
 ws.onopen=()=>{if(n.socket===ws)ws.send(JSON.stringify({token:n.token}))}
 ws.onmessage=e=>{
  if(net!==n||n.socket!==ws)return
  try{
   const msg=JSON.parse(e.data),now=performance.now()
   if(msg.ready){
    clearTimeout(n.deadline);n.ready=true;n.receive=now
    n.timer=setInterval(()=>{
     if(n.socket!==ws)return
     if((phase==='play'||phase==='pause')&&performance.now()-n.receive>2200)return fallback()
     sendControls(n,performance.now())
    },50)
    sendControls(n,now);return
   }
   if(!msg.s&&(!msg.d||msg.v!==n.ver+1))return fallback()
   n.receive=now;n.ver=msg.v
   n.base=msg.s||mergeFrame(n.base,msg.d)
   if(msg.ack>n.ack){
    n.ack=msg.ack
    const item=n.history.find(x=>x.seq===msg.ack)
    if(item)n.lag=.75*n.lag+.25*clamp(now-item.at-16,0,180)
    n.history=n.history.filter(x=>x.seq>=msg.ack)
   }
   acceptState(n,n.base,now)
  }catch(error){console.error(error);fallback()}
 }
}
function sendControls(n,now){
 const ws=n.socket
 if(!n.ready||ws?.readyState!==1||ws.bufferedAmount>8192||phase==='end')return
 const active=phase==='play',sig=active?[yaw,pitch,...Object.keys(held).filter(k=>held[k])].join('|'):phase
 const elapsed=now-n.sent
 if(!acts.length&&!cmd&&!press&&sig===n.sig&&elapsed<(active?45:220))return
 if(sig!==n.sig&&elapsed<8&&!acts.length&&!cmd&&!press)return
 const input=active?consume():{k:{},a:['cancelQ']}
 n.sent=now;n.sig=sig
 const seq=++n.seq
 n.history.push({at:now,seq,k:input.k,yaw:input.yaw??yaw})
 if(n.history.length>60)n.history.shift()
 ws.send(JSON.stringify({input,seq}))
}
function acceptState(n,state,now){
 if(phase==='wait'){
  init(state);if(net!==n)return
  notify('클릭하여 마우스 조준 시작',now)
 }else if(state.t===s.t&&state.pre===s.pre&&!state.win)return
 const stamp=(state.t-state.pre)*1000,buf=n.samples
 const prev=buf.at(-1)
 if(prev){
  n.jitter=.9*n.jitter+.1*Math.abs(now-arrived-(stamp-prev.stamp))
  if(stamp-prev.stamp>210||now-arrived>300){buf.length=0;n.pred=null}
 }
 s=state;arrived=now
 buf.push({state,stamp,sample:snapshot(s)})
 if(buf.length>10)buf.shift()
 if(s.win){stopStream(n);if(phase==='pause')finish()}
}
function networkView(n,now,delta){
 const buf=n.samples
 if(!buf.length)return s
 const age=Math.max(0,now-arrived),lastSample=buf.at(-1)
 const delay=clamp((n.ready?38:54)+1.35*n.jitter,38,115)
 const target=n.cursor=Math.min(lastSample.stamp,Math.max(n.cursor??-Infinity,lastSample.stamp+age-delay))
 let i=0
 while(i<buf.length-1&&buf[i+1].stamp<=target)i++
 let a=buf[i],b=buf[i+1],out=a.state
 if(b){prior=a.sample;out=present(b.state,clamp((target-a.stamp)/(b.stamp-a.stamp),0,1))}
 if(s.pre>0||s.win)return out
 const player=s[role]
 if(role==='h'&&player.ex>=0){
  n.pred=null
  return {...out,h:{...player,cycle:(player.cycle+Math.min(100,age+n.lag)/1000)%1.5}}
 }
 // Estimate only free movement, reconciling against the latest server position.
 // Replay recent input changes so a release or a reversal takes effect immediately.
 const move=(p,k,angle,ms)=>B.predictMove(s,role,p,k,angle,ms/1000)
 let predicted=move(n.pred||player,held,yaw,Math.min(50,delta*1000))
 if(!predicted||age>240){n.pred=null;return {...out,[role]:player}}
 let at=now-Math.min(155,age+n.lag*.5),goal=player,keys=n.history[0]
 for(const entry of n.history){
  if(entry.at>at&&keys){goal=move(goal,keys.k,keys.yaw,entry.at-at);at=entry.at}
  keys=entry
 }
 goal=move(goal,keys?.k||held,keys?.yaw??yaw,Math.max(0,now-at))
 let error=B.dist(predicted,goal)
 if(error>1.5)predicted=goal
 else{
  const f=1-Math.exp(-delta*(error>.45?19:8))
  for(const k of ['x','y','z'])predicted[k]+=(goal[k]-predicted[k])*f
 }
 n.pred=predicted
 return {...out,[role]:{...player,...predicted}}
}
async function poll(n){
 if(net!==n)return
 try{
  const started=performance.now(),r=await post('step',{token:n.token,input:phase==='play'?consume():{k:{},a:['cancelQ']}})
  if(net!==n)return
  if(r.error){home();dialog('연결 종료','<p>방이 닫혔습니다. 다시 입장하세요.</p>');return}
  const now=performance.now()
  n.lag=.75*n.lag+.25*Math.min(180,now-started)
  if(r.s){acceptState(n,r.s,now);if(r.s.win)return}
  n.lost=0
 }catch{
  if(net!==n)return
  n.lost=n.lost||performance.now()
  if(performance.now()-n.lost>30000){home();dialog('연결 종료','<p>서버와 연결이 끊겼습니다.</p>');return}
  if(phase==='play')notify('서버 재연결 중',performance.now())
 }
 if(net===n)setTimeout(()=>poll(n),phase==='wait'?250:n.lost?350:8)
}
