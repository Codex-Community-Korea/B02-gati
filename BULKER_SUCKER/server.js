'use strict'
const http=require('node:http'),fs=require('node:fs'),os=require('node:os'),crypto=require('node:crypto'),path=require('node:path')
let B=require('./sim.js'),game=fs.readFileSync(path.join(__dirname,'BULKER_SUCKER.html'))
const port=Number(process.env.PORT||process.env.BULK_PORT)||8765,rooms=new Map(),players=new Map()
const empty=()=>({a:[],k:{}})
function drop(r){if(rooms.get(r.code)===r)rooms.delete(r.code);for(let p of [r.h,r.m])if(p){players.delete(p.token);p.ws?.close()}}
function leave(p){let r=p.room;if(!r.s)return drop(r)
if(!r.s.win){r.s.win=p.role==='h'?'m':'h';publish(r)}
p.ws?.close()
players.delete(p.token);if(rooms.get(r.code)===r)rooms.delete(r.code)}
function join(body){
let code=body.code,role=body.role==='m'?'m':'h'
if(typeof code!=='string'||(!/^\d{4}$/.test(code)&&code!=='quick'))return{error:true}
if(code==='quick')code=Array.from(rooms.keys()).find(k=>k.startsWith('q')&&!rooms.get(k).s)||'q'+crypto.randomUUID()
let r=rooms.get(code)
if(r?.s?.win)r=null
if(r?.s||rooms.size>=48||players.size>=96)return {error:true}
if(!r){r={code,duration:body.duration===720?720:180};rooms.set(code,r)}
if(r[role])role=role==='h'?'m':'h'
let token=crypto.randomUUID(),p={role,token,last:Date.now(),room:r,i:empty()};r[role]=p;players.set(token,p)
if(r.h&&r.m)r.s=B.start(r.duration)
return{token,role,stream:1}}
const server=http.createServer((req,res)=>{
res.setHeader('X-Content-Type-Options','nosniff');res.setHeader('Referrer-Policy','no-referrer');res.setHeader('X-Robots-Tag','noindex, nofollow');res.setHeader('Cache-Control','no-store')
const json=obj=>{res.writeHead(200,{'Content-Type':'application/json','Cache-Control':'no-store'});res.end(JSON.stringify(obj))}
if(req.method==='GET'&&req.url==='/'){res.writeHead(200,{'Content-Type':'text/html; charset=utf-8','X-Frame-Options':'DENY'});return res.end(game)}
if(!['/join','/step','/leave'].includes(req.url)||req.method!=='POST'||req.headers['content-type']!=='application/json'||(req.headers.origin&&req.headers.origin!=='http://'+req.headers.host&&req.headers.origin!=='https://'+req.headers.host)){res.writeHead(403);return res.end()}
let raw='';req.on('data',b=>{raw+=b;if(raw.length>8192)req.destroy()});req.on('end',()=>{
try{
let body=JSON.parse(raw)
if(req.url==='/join')return json(join(body))
let p=players.get(body.token);if(!p)return json({error:true})
if(req.url==='/leave'){leave(p);return json({})}
if(req.url!=='/step')return json({error:true})
ingest(p,body)
return json({s:p.room.s})}
catch{return json({error:true})}})})
function ingest(p,body){
p.last=Date.now()
let i=body.input||{},k={}
for(let key of [...B.exerciseKeys,'space','shift','right','left','q'])k[key]=!!i.k?.[key]
p.i.k=k;p.i.a.push(...(Array.isArray(i.a)?i.a.filter(a=>typeof a==='string').slice(0,16):[]));p.i.a=p.i.a.slice(-24)
if(Number.isFinite(i.yaw))p.i.yaw=B.wrap(i.yaw)
p.i.pitch=Number.isFinite(i.pitch)?i.pitch:0
if(Number.isFinite(i.aspect))p.i.aspect=B.clamp(i.aspect,.3,4)
if(i.press&&!p.i.press&&Number.isFinite(i.press.yaw)&&Number.isFinite(i.press.pitch)){
p.i.press={site:B.cleanSite(i.press.site),yaw:B.wrap(i.press.yaw),pitch:B.clamp(i.press.pitch,-1.4,1.4)}
}
if(i.cmd&&Array.isArray(i.cmd.ids)&&typeof i.cmd.mode==='string')p.i.cmd={ids:i.cmd.ids.filter(Number.isInteger).slice(0,B.brood.at(-1)),mode:i.cmd.mode,x:Number.isFinite(i.cmd.x)?i.cmd.x:0,z:Number.isFinite(i.cmd.z)?i.cmd.z:0}
if(Number.isSafeInteger(body.seq))p.seq=body.seq
}
// Ordered frames share an immutable baseline. Arrays are patched by index and length.
function diff(a,b){
 if(a===b)return
 if(!a||!b||typeof a!=='object'||typeof b!=='object'||Array.isArray(a)!==Array.isArray(b))return b
 let patch
 for(let k of Object.keys(b)){
  let v=diff(a[k],b[k])
  if(v!==undefined)(patch??={})[k]=v
 }
 if(Array.isArray(b)){
  if(a.length!==b.length)(patch??={}).length=b.length
 }else for(let k of Object.keys(a))if(!Object.hasOwn(b,k))(patch??={})[k]={$delete:1}
 return patch
}
function publish(r){
 const list=[r.h,r.m].filter(p=>p?.ws?.readyState===1)
 if(!list.length){r.base=null;return}
 const full=JSON.stringify(r.s),next=JSON.parse(full),ver=r.ver=(r.ver||0)+1
 let delta=r.base&&ver%90?JSON.stringify(diff(r.base,next)||{}):null
 r.base=next
 for(let p of list){
  if(p.ws.bufferedAmount>32768&&!r.s.win){p.ver=0;continue}
  const data=delta&&p.ver===ver-1&&delta.length<full.length?'"d":'+delta:'"s":'+full
  p.ws.send('{"v":'+ver+',"ack":'+(p.ack||0)+','+data+'}')
  p.ver=ver
 }
}
const wss=new (require('./vendor/ws').WebSocketServer)({noServer:true,maxPayload:8192,perMessageDeflate:false,clientTracking:false})
server.on('upgrade',(req,socket,head)=>{
 const origin=req.headers.origin
 if(req.url!=='/live'||(origin&&origin!=='https://'+req.headers.host&&origin!=='http://'+req.headers.host))return socket.destroy()
 wss.handleUpgrade(req,socket,head,ws=>{
  let p,timeout=setTimeout(()=>ws.terminate(),5000)
  ws.on('error',()=>ws.terminate())
  ws.on('close',()=>{clearTimeout(timeout);if(p?.ws===ws){p.ws=null;p.ver=0}})
  ws.on('message',(bytes,binary)=>{
   try{
    if(binary)return ws.close(1003)
    const msg=JSON.parse(bytes.toString())
    if(!p){
     p=players.get(msg.token)
     if(!p)return ws.close(1008)
     clearTimeout(timeout);p.ws?.terminate();p.ws=ws;p.last=Date.now();p.ver=0
     ws.send('{"ready":true}')
     if(p.room.s)publish(p.room)
    }else if(p.ws===ws&&players.get(p.token)===p){
     ingest(p,msg)
    }else ws.close(1008)
   }catch{ws.close(1007)}
  })
 })
})
const step=1000/30
let prev=performance.now(),bank=0
setInterval(()=>{
 const clock=performance.now()
 bank=Math.min(150,bank+clock-prev);prev=clock
 const count=Math.floor(bank/step)
 if(!count)return
 bank-=count*step
 const now=Date.now()
 for(let p of players.values()){
  if(now-p.last>30000)leave(p)
  else if(now-p.last>450)p.i=empty()
 }
 for(let r of rooms.values())if(r.s&&!r.s.win){
  for(let n=0;n<count&&!r.s.win;n++){
   B.tick(r.s,r.h.i,r.m.i)
   for(let p of [r.h,r.m]){p.ack=p.seq;p.i.a=[];p.i.cmd=null;p.i.press=null}
  }
  publish(r)
 }
},6)
// Called only by the local launcher. No network administration endpoint.
server.replaceBuild=(html,rules)=>{
 if(players.size||rooms.size)return false
 if(!Buffer.isBuffer(html)||typeof rules?.tick!=='function'||typeof rules?.start!=='function')throw Error('Invalid build')
 game=html;B=rules
 return true
}
module.exports=server
server.listen(port,process.env.BULK_HOST||'0.0.0.0',()=>{
console.log('BULKER SUCKER   |   Local network server\nThis computer: http://127.0.0.1:'+port)
for(let list of Object.values(os.networkInterfaces()))for(let a of list)if(a.family==='IPv4'&&!a.internal)console.log('LAN: http://'+a.address+':'+port)
console.log('Keep this window open while playing. Press Ctrl+C to stop.')})
