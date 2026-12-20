'use strict'
const http=require('node:http'),fs=require('node:fs'),os=require('node:os'),crypto=require('node:crypto'),path=require('node:path'),B=require('./sim.js')
const game=fs.readFileSync(path.join(__dirname,'BULKER_SUCKER.html')),port=Number(process.env.PORT||process.env.BULK_PORT)||8765,rooms=new Map(),players=new Map()
const empty=()=>({a:[],k:{}})
function drop(r){if(rooms.get(r.code)===r)rooms.delete(r.code);for(let p of [r.h,r.m])if(p)players.delete(p.token)}
function leave(p){let r=p.room;if(!r.s)return drop(r)
if(!r.s.win)r.s.win=p.role==='h'?'m':'h'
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
return{token,role}}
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
return json({s:p.room.s})}
catch{return json({error:true})}})})
setInterval(()=>{
let now=Date.now()
for(let p of players.values()){
if(now-p.last>30000)leave(p)
else if(now-p.last>450)p.i=empty()}
for(let r of rooms.values())if(r.s&&!r.s.win){
B.tick(r.s,r.h.i,r.m.i)
for(let p of [r.h,r.m]){p.i.a=[];p.i.cmd=null;p.i.press=null}
}
},1000/30)
server.listen(port,process.env.BULK_HOST||'0.0.0.0',()=>{
console.log('BULKER SUCKER   |   Local network server\nThis computer: http://127.0.0.1:'+port)
for(let list of Object.values(os.networkInterfaces()))for(let a of list)if(a.family==='IPv4'&&!a.internal)console.log('LAN: http://'+a.address+':'+port)
console.log('Keep this window open while playing. Press Ctrl+C to stop.')})
