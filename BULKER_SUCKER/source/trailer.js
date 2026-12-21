'use strict'
// A separate stage lets the trailer share the arena and character rigs without
// advancing a match, borrowing its inputs or changing the player's saved record.
let film=null
const filmLength=47
const clip01=x=>Math.max(0,Math.min(1,x))
function easeFilm(x){x=clip01(x);return x*x*(3-2*x)}
function playFilm(){
 if(phase!=='home'&&phase!=='trailer')return
 unlock()
 try{render??=makeWorld($('arena'),cfg)}catch(e){console.error(e);dialog('3D 화면을 열 수 없습니다','<p>브라우저에서 하드웨어 가속을 켜 주세요.</p>');return}
 const stage=B.start(180,true)
 stage.cinematic=true;stage.pre=0;stage.people=[];stage.r=54
 const tree=stage.objects.find(o=>o.k===11)
 Object.assign(tree,{x:6.55,z:-16.25})
 film={stage,tree,dt:0,elapsed:0,prev:-1,paused:false,baseH:stage.h,baseM:stage.m,ctx:$('filmOverlay').getContext('2d')}
 phase='trailer';show('home',false);show('film');$('arena').style.visibility='visible'
 $('filmPause').textContent='Ⅱ　일시정지';document.activeElement.blur()
 filmFrame(0);last=performance.now()
}
function endFilm(){
 if(!film)return
 film=null;show('film',false);home();$('trailer').focus({preventScroll:true})
}
function pauseFilm(){
 if(!film)return
 film.paused=!film.paused;last=performance.now()
 $('filmPause').textContent=film.paused?'▶　계속 보기':'Ⅱ　일시정지'
}
click('trailer',playFilm);click('filmReplay',playFilm);click('filmExit',endFilm);click('filmPause',pauseFilm)
document.addEventListener('visibilitychange',()=>{if(document.hidden&&film&&!film.paused)pauseFilm()})
function filmFrame(delta){
 if(!film||film.paused)return
 const f=film,t=f.elapsed+=delta
 if(t>=filmLength){endFilm();return}
 const s=f.stage,h=s.h={...f.baseH,casts:{},motions:{},rep:[0,0,0,0,0],welts:[0,0,0,0,0]},m=s.m={...f.baseM,casts:{},motions:{}}
 s.t=t;s.kids=[];s.shots=[];s.events=[];s.collapse=null;s.ruined=false
 const cut=(start,dur)=>clip01((t-start)/dur),blend=(start,dur)=>easeFilm(cut(start,dur))
 const passed=when=>f.prev<when&&t>=when
 const fx=(type,p,more={})=>s.events.push({id:++s.eid,t,type,x:p.x,y:p.y,z:p.z,...more})
 const fly=(x,y,z,a=0,l=1)=>Object.assign(m,{x,y,z,a,facing:a,l})
 const hero=(x,y,z,a,g=1)=>Object.assign(h,{x,y,z,a,facing:a,size:g})
 const walk=(x,z,a,rate=5)=>{hero(x,0,z,a);Object.assign(h,{pace:1,advance:1,stride:t*rate,walk:1})}
 const lift=(i,cycle)=>{const st=B.stations[i];hero(st.x,0,st.z,Math.PI);h.ex=i;h.cycle=cycle;h.curlSide=1}
 const attach=(part,amount)=>{Object.assign(m,B.point(h,part),{part,latched:true,l:1});h.welts[part]=amount}
 const kid=(x,y,z,a)=>s.kids.push({...m,x,y,z,id:s.kids.length+1,latched:false,a,facing:a,mode:'bite',hp:6,max:6})
 let camera={hideBug:false},overlay='',progress=0
 const shot=(eye,look,fov=42,roll=0)=>Object.assign(camera,{eye,look,fov,roll:cfg.steady?0:roll})
 for(const o of s.objects)o.used=+(o===f.tree?t<39.6||t>=40.28:(Math.abs(o.x)<12&&Math.abs(o.z)<21)||(t>=39.6&&o.k===11&&o.z<0&&o.x>0))
 if(t<2.4){
  const u=blend(0,2.4)
  lift(0,(t*.94+.14)%1.5)
  fly(-1.1-1.4*blend(.25,1.25),1.66+.13*Math.sin(6*t),6.2-.95*u,-1.3)
  if(t>1.47)attach(0,blend(1.47,.65))
  shot([-1.18+.33*u,1.63-.25*u,8.65-2.55*u],[-2.87+.18*u,1.25+.12*u,5.39],42-5*u)
 }else if(t<10){
  // Three passes along one sight line. The last exit pulls the title after it.
  const pass=t<4.1?0:t<5.9?1:2,dir=pass===1?-1:1
  const q=(t-[2.4,4.1,5.9][pass])/[1.7,1.8,1.85][pass],x=dir*(-7+14*q),a=dir*Math.PI/2
  const lead=pass===1?1.08:-1.12
  walk(x+dir*lead,-2,a,5.6)
  fly(x-dir*lead,1.42+.23*Math.sin(12*t),-1.84,a,pass===0?1:3)
  if(pass)for(let i=0;i<16;i++){
   const ix=i%4,iy=Math.floor(i/4)
   kid(m.x+dir*(pass===1?-1:1)*(.55+.48*ix),.52+.42*iy+.2*Math.sin(i+t*11),-1.95+.53*Math.cos(i*2.38+t*4),a)
  }
  if(pass===2){h.size=1.25;h.rep[0]=10}
  shot([0,1.05,4.5],[0,1.15,-2],46)
  if(t>=6.95)overlay='title'
 }else if(t<13.6){
  const q=t-10,u=blend(10,3.6)
  lift(2,q%1.5)
  shot([3.27+2.9*u,1.06+.63*u,-.52-.65*u],[5,1.31,-4],41)
  overlay='rhythm';progress=q
  fly(8-2.12*blend(12.1,1.5),1.38+.11*Math.sin(9*t),-3.53,-1.5)
  if(passed(10.87)||passed(12.37)){const p=B.liftPose(h);fx('rep',p.chest,{hands:p.arms.map(a=>a.hand),perfect:true,scale:1})}
 }else if(t<15){
  const u=blend(13.6,1.4)
  lift(2,(t-13)%1.5);attach(1,.12+.52*u)
  shot([6.53-.64*u,1.05,-1.83-.27*u],[4.97,1.19,-3.52],37)
  overlay='bite'
 }else if(t<16.6){
  const q=t-15,u=blend(15.83,.54)
  hero(4.86,0,-3.58,Math.PI)
  h.welts[1]=.54
  if(q<.83)attach(1,.54)
  else fly(4.69-1.62*u,1.4+.37*u,-2.78+.92*u,-1.2)
  if(q<1.09)h.casts.shake={left:33-30*q,total:33,ids:[0],parts:[1]}
  else{h.caughtParts=[1];h.motions.shake=Math.max(0,.38-(q-1.09))}
  shot([3.36-.65*u,1.32,-.81+.64*u],[4.65-1.02*u,1.35,-3.4+u],38,.035*u)
  if(q>=1.09)overlay='miss'
 }else if(t<18.4){
  const q=t-16.6,bob=.5-.5*Math.cos(q*12)
  hero(4.85,0,-3.48,Math.PI+.5)
  fly(3.88+.09*Math.sin(7*q),1.56-.45*bob,-1.58,Math.PI+.28*Math.sin(11*q),2)
  m.tilt=.07+.35*bob;camera.gaze=m
  shot([3.79,1.22,-.31+.28*q],[4.12,1.38,-1.98],41,-.032*Math.sin(q*12))
  overlay='taunt'
 }else if(t<21){
  const q=t-18.4,u=blend(18.4,2.6)
  lift(3,q*1.18%1.5);h.rep[3]=9
  shot([-1.86-3.7*u,1.38+.64*u,-2.37+.48*Math.sin(u*Math.PI)],[-4,1.25,-5],44)
  camera.hideBug=true;overlay='back';progress=q*1.18
  if(passed(19.14)||passed(20.41)){const p=B.liftPose(h);fx('rep',p.chest,{hands:p.arms.map(a=>a.hand),perfect:true,scale:1})}
 }else if(t<23){
  const u=blend(21,.63),z=blend(21.45,1.55)
  hero(-2,1.52*z,-2,0,1+.45*u);h.rep[3]=30;h.stage=2
  h.airFor=5;h.air=5-Math.max(0,t-21.32)
  camera.hideBug=true;shot([-1.55-1.23*z,1.34+.62*z,1.53+2.6*z],[-2,1.88+1.52*z,-2],45+9*z)
  if(passed(21.1))fx('launch',h)
  overlay='evolve'
 }else if(t<25.8){
  const q=t-23,u=q/2.8,x=-6+11*u
  hero(x,2.46+1.14*u+.14*Math.sin(q*7),-18.6,Math.PI/2,1.45)
  h.rep[3]=30;h.airFor=5;h.air=4.55-q
  fly(x+2.65+u,3.92+u+.31*Math.cos(q*6),-18.02,1.57,3)
  shot([x+4.45-4.6*u,3.97-1.75*u,-11.75],[x+1.37,3.74+1.14*u,-18.6],44,-.11+.16*u)
 }else if(t<28.4){
  const q=t-25.8,u=q/2.6
  hero(-7,2.4,-14,Math.PI/2,1.45);h.air=3-u;h.airFor=4;h.rep[3]=30
  fly(2+1.3*u,3.68+.1*Math.sin(q*5),-14,Math.PI/2,3)
  for(let i=0;i<12;i++){
   const a=i*2.4+.32*q,r=easeFilm((q-.15-.123*i)/.75)
   if(!r)continue
   kid(m.x-.25*r+Math.sin(a)*1.69*r,m.y+.85*Math.cos(a)*r,m.z+.41*r*Math.sin(i),-1.57)
   if(passed(25.95+.123*i))fx('born',s.kids.at(-1))
  }
  shot([m.x+1.2-1.5*u,3.9,-12.6+2.14*u],[m.x,3.67,-14],43)
 }else if(t<31.6){
  fly(1,3,-15,Math.PI,3);hero(0,0,0,0,1.75)
  shot([0,4,-7],[0,1.5,0],47)
  overlay='map';progress=t-28.4
 }else if(t<33){
  const u=cut(31.6,1.4)
  hero(0,0,-1,0,1.75);fly(0,2.6,-6+u*3,Math.PI,3)
  for(let i=0;i<16;i++){
   let a=i*2.4,r=1.8-.92*u
   kid(r*Math.cos(a),2.2+r*.68*Math.sin(a),m.z-(i%4)*.63,Math.PI)
  }
  shot([.27,2.4,-9+3.95*u],[0,2.5,-1],47,.07*Math.sin(4*u))
 }else if(t<36.6){
  const u=blend(33,1.29),z=blend(33.73,2.87),shake=cfg.steady?0:.11*Math.sin(t*53)*Math.sin(z*Math.PI)
  hero(0,0,-1,0,1.75+1.5*u);h.stage=4;h.rep.fill(20)
  camera.hideBug=true
  if(t>=33.66){s.collapse=33.66;s.ruined=t>34.48}
  if(passed(33.66))fx('collapse',h)
  if(passed(34.48))fx('slam',h,{radius:8})
  shot([-.84-4.86*z+shake,1.3+5.45*z+shake,-7.35-10.7*z],[0,2.36+1.29*u,-1],56+6*z,shake*.22)
 }else if(t<39.6){
  const u=cut(36.6,3)
  s.ruined=true;s.collapse=33.66
  hero(9,0,-22.72,0,3.25);h.ex=3;h.rep.fill(20)
  h.field={i:3,yaw:0,edge:{x:9,z:-24.5,top:6.8}}
  h.cycle=(t-36.6)%1.5
  camera.hideBug=true
  shot([1.4+10.8*u,5.85+4.5*u,-14.3+1.85*Math.sin(Math.PI*u)],[9,5.35,-23.55],52,-.045)
  if(passed(37.47)||passed(38.97)){const p=B.liftPose(h);fx('rep',p.chest,{hands:p.arms.map(a=>a.hand),perfect:true,scale:h.size})}
 }else{
  s.ruined=true;s.collapse=33.66
  const z=blend(39.6,2.78),charge=blend(40.88,1.21),release=blend(42.08,.34)
  hero(7.98,0,-18.28,Math.PI,3.25);h.rep.fill(30)
  h.jump=.83*blend(39.6,.63)*(1-blend(40.22,.81))
  fly(7.15,4.85,-6.9,0,3)
  if(t>=40.28&&t<42.42){
   h.held=f.tree.id;camera.lift=blend(40.28,.77)
   h.casts.throw={total:10,left:release?5*(1-release):10*(1-charge),held:37*charge,full:37,released:release>0,swing:5}
  }
  if(passed(40.48))fx('slam',f.tree,{radius:2.4})
  if(t>=42.42){
   const r=cut(42.42,1.23)
   h.tossKind=11;h.tossYaw=Math.PI;h.tossPitch=0
   h.motions.throw=Math.max(0,.38-(t-42.42))
   s.shots=[{x:7.18,y:4.95-.17*r,z:-16.5+12.65*r,dx:0,dy:-.15,dz:20,life:.82-r*.7,kind:'throw11'}]
  }
  if(t<42.42)shot([17.08-1.65*z,3.45+1.33*z,-11.85+1.91*z],[7.28,3.02+1.27*z,-17.21],48-4*z,-.055)
  else{
   const q=cut(42.42,1.1)
   shot([4.55+2.63*easeFilm(q*1.45),5.41-.63*q,-4.2],[7.18,4.8,-16],40+17*q,-.035*q)
   m.x+=.62*blend(42.6,.5)-.76*blend(43.08,.26)
  }
  if(t>=43.38)overlay='final'
 }
 const v=B.sight(s,'m',m.a,m.tilt||0);v.film=camera
 render(s,'m',m.a,0,delta,v)
 filmOverlay(f,t,overlay,progress)
 filmScore(f,t,passed)
 $('filmProgress').style.transform='scaleX('+t/filmLength+')'
 $('filmTime').textContent='0:'+String(Math.floor(t)).padStart(2,'0')+' / 0:47'
 f.prev=t
}

// Draw the motion graphics at the actual display resolution.
function filmOverlay(f,t,mode,q){
 const c=f.ctx,canvas=c.canvas,ratio=Math.min(1.5,devicePixelRatio)
 const w=Math.round(innerWidth*ratio),h=Math.round(innerHeight*ratio)
 if(canvas.width!==w||canvas.height!==h){canvas.width=w;canvas.height=h}
 c.setTransform(1,0,0,1,0,0);c.clearRect(0,0,w,h)
 const scale=Math.min(w/1280,h/720),W=w/scale,H=h/scale
 c.setTransform(scale,0,0,scale,w/2,h/2)
 const blend=(a,d)=>easeFilm((t-a)/d)
 const rect=(x,y,w,h,color)=>{c.fillStyle=color;c.fillRect(x,y,w,h)}
 const circle=(x,y,r,color,width=0)=>{c.beginPath();c.arc(x,y,r,0,Math.PI*2);if(width){c.strokeStyle=color;c.lineWidth=width;c.stroke()}else{c.fillStyle=color;c.fill()}}
 const label=(text,x,y,size,color='white',font='Black,Impact,sans-serif')=>{
  c.font='900 '+size+'px '+font;c.textAlign='center';c.textBaseline='middle';c.fillStyle=color;c.fillText(text,x,y)
 }
 const shade=(a,color='#03050a')=>{c.save();c.globalAlpha=clip01(a);rect(-W/2,-H/2,W,H,color);c.restore()}
 const gold='#ffdb39',ice='#68e3ff',red='#ff4157'
 function logo(x,sz){
  c.save();c.translate(x,0);c.scale(sz,sz);c.transform(1,0,-.135,1,0,0)
  c.font='900 114px Impact, Black,sans-serif'
  let l=c.measureText('BULKER').width,r=c.measureText('SUCKER').width
  const fit=990/(l+r+146);c.scale(fit,fit);c.translate(-(l+r+146)/2,0)
  c.shadowBlur=24*scale;c.shadowColor='#000a'
  c.save();c.transform(1,0,-.23,1,0,0)
  for(let i=0;i<3;i++)rect(15+i*30,-42,21,84,gold)
  c.restore()
  c.textAlign='left';c.textBaseline='middle';c.fillStyle='#fff';c.fillText('BULKER',119,6)
  c.fillStyle=gold;c.fillText('SUCKER',145+l,6)
  c.restore()
 }
 if(t<.48)shade(1-blend(0,.48))
 if(mode==='title'){
  const l=clip01((t-6.95)/1.06),u=1-(1-l)**2
  shade(.84*blend(7.3,.78));c.save();c.globalAlpha=1-blend(9.55,.28)
  logo(-1280*(1-u),.94+.065*blend(8,1.75));c.restore()
  shade(blend(9.54,.37))
 }
 if(mode==='final'){
  shade(1,'#000')
  if(t>43.95){
   c.save();c.globalAlpha=blend(43.95,.14)*(1-blend(46.32,.61))
   logo(0,1.28-.33*blend(43.95,.26)+.06*blend(44.21,2.1));c.restore()
  }
 }
 if(mode==='rhythm'||mode==='back'){
  const p=q%1.5,key=mode==='back'?'S':q<1.5?'W':'D'
  c.save();c.translate(0,212)
  rect(-248,-30,496,60,'#020711e8');rect(-170,-7,381,14,'#36465e')
  rect(-7,-7,114,14,'#48e7ac');rect(37,-7,28,14,gold)
  const x=-170+p/1.5*381
  rect(x-3,-14,6,28,'white')
  rect(-231,-19,40,38,p<.87?'#fff':'#28354c')
  label(key,-211,2,24,p<.87?'#09121b':'white')
  if(p>.87){
   c.globalAlpha=1-easeFilm((p-1.15)/.25)
   c.shadowColor='#000';c.shadowBlur=7
   label(mode==='back'&&q>1.5?'등 운동 10 / 10':'PERFECT',0,-62-12*easeFilm((p-.87)/.33),34,gold)
  }
  c.restore()
 }
 if(mode==='bite'){
  const a=1-(t*3%1)
  c.save();c.shadowColor='black';c.shadowBlur=8
  label('흡혈 중   +4',0,215,28,red);c.restore()
  shade(a*.095,'#ed153c')
 }
 if(mode==='miss'){
  c.save();c.rotate(-.09);c.shadowBlur=12;c.shadowColor='black'
  label('MISS',0,-135,73-18*blend(16.09,.22),red);c.restore()
 }
 if(mode==='taunt'){
  const k=t-16.6
  c.save();c.translate(-186,-104+12*Math.sin(k*11));c.rotate(-.13)
  label('ㅋ'.repeat(1+Math.floor(k*6)%3),0,0,42,gold);c.restore()
 }
 if(mode==='evolve'){
  c.save();c.globalAlpha=blend(21,.21)*(1-blend(22.55,.38))
  c.shadowColor='#002c58';c.shadowBlur=13
  label('광배 비행 해금',0,209,35,ice)
  c.restore()
 }
 if(mode==='map'){
  shade(.91,'#0c071a')
  c.save();c.scale(1+.08*easeFilm(q/3),1+.08*easeFilm(q/3))
  for(let i=-16;i<=16;i++){rect(i*42,-310,1,620,'#ffffff0d');rect(-700,i*42,1400,1,'#ffffff0d')}
  const u=easeFilm((q-1.06)/2.06)
  c.translate(-65*u,0)
  rect(68,-157,310,314,'#103253');c.strokeStyle=ice;c.lineWidth=3;c.strokeRect(68,-157,310,314)
  rect(65,-37,7,74,'#13132b')
  for(let st of B.stations)rect(211+st.x*14,-8+st.z*14,24,16,'#88c2e75e')
  circle(224,0,22,'#0a152c');circle(224,0,14,ice);label('헬창',224,-45,20,ice)
  circle(-377,0,25,'#451d35');circle(-377,0,16,red)
  label('어미',-377,-49,20,'#ff929c')
  for(let i=0;i<12;i++){
   const a=i*2.4,x=-234+(i%4)*55,y=(Math.floor(i/4)-1)*67,done=q>.26+i*.045
   const r=easeFilm((q-1.05-i*.033)/1.72),tx=224+Math.cos(a)*64,ty=Math.sin(a)*61
   const px=x+(tx-x)*r,py=y*(1-r)+ty*r+Math.sin(r*Math.PI)*y*.84
   if(q>1){c.strokeStyle='#ff4e6159';c.lineWidth=2;c.setLineDash([6,9]);c.beginPath();c.moveTo(px,py);c.lineTo(224,0);c.stroke();c.setLineDash([])}
   circle(px,py,18,done?gold:'white');label(i+1,px,py+1,15,'#091019')
  }
  if(q>=1){c.globalAlpha=1-clip01((q-1)/.66);circle(224,0,18+98*clip01((q-1)/.66),red,5)}
  c.restore()
  label('전술 지도',0,-227,30,'white')
  label(q<1?'자식 모기 전체 선택':'흡혈 명령  × 12',0,224,28,q<1?gold:'#ff6676')
 }
 if(!cfg.steady)for(const ts of [2.4,10,21.06,31.6,33.69,40.5])if(t>=ts&&t<ts+.16)shade(.32*(1-blend(ts,.16)),'#fff7df')
 const bar=H*.074
 rect(-W/2,-H/2,W,bar,'#020307');rect(-W/2,H/2-bar,W,bar+1,'#020307')
}
function filmScore(f,t,passed){
 if(!cfg.sound||!audio)return
 const beat=Math.floor(t*4)
 if(cfg.music&&beat!==Math.floor(f.prev*4)&&t<43.35&&(t<8.12||t>=10)){
  const n=beat%16,base=[55,65.41,49,41.2][Math.floor(beat/8)%4]
  if(n%2===0||n===7)tone(base*(n===6?2:1),.34,'triangle',.4)
  if(n%4===0||n===11)tone(145,.22,'sine',.66,37)
  if(n%4===2)noise(.105,3300,650,.29)
  if(t>18&&n%2)noise(.065,9700,4200,.11)
  if(t>20&&t<33)tone(base*[4,0,6,8,0,12,8,6][beat%8]||base,.14,'triangle',.105)
 }
 for(const at of [1.5,13.63,14.12,14.65,16.63,17.13,17.64,26,26.45,26.88,27.25,27.68])if(passed(at))tone(389,.21,'sawtooth',.082,at<16?206:644)
 for(const at of [2.4,4.1,5.9,7.36,15.75,22.6,25.7,31.51,40.47,42.16])if(passed(at))noise(.56,205,4600,.68)
 for(const at of [10.87,12.37,19.14,20.41,29.48,37.47,38.97])if(passed(at)){tone(587,.17,'sine',.36,884);tone(1174,.19,'sine',.22,1174,.08)}
 for(const at of [7.98,21.05,33.66,34.47,40.48,42.42,43.38,43.97])if(passed(at)){
  tone(128,.9,'sine',1,28);noise(.72,1290,97,.75)
  if(at===7.98||at===43.97)for(const hz of [110,164.81,220,329.63])tone(hz,1.75,'triangle',.29)
 }
 if(passed(16.08))tone(215,.35,'square',.16,61)
}
