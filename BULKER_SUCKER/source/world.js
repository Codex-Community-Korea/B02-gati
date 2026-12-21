// Procedural materials and the night gym. All textures are generated locally.
function dressArena(T,scene,indoor,ceiling,shell,base,city,outer,group,cube,bar,ball,batch,tex,plane,blue,red,white,gold,dark,iron,silver){
let seed=74132
const rand=()=>((seed=Math.imul(1664525,seed)+1013904223>>>0)/4294967296)
let hangar=group(indoor),street=group(scene)
const halo=tex(128,128,c=>{let g=c.createRadialGradient(64,64,0,64,64,64)
for(let [n,v] of [[0,1],[.14,.62],[.36,.26],[.7,.055],[1,0]])g.addColorStop(n,'rgba(255,255,255,'+v+')');c.fillStyle=g;c.fillRect(0,0,128,128)})
function glow(p,x,y,z,w,h,col,opacity,flat=false){let a=plane(p,halo,x,y,z,w,h,flat);a.material.color.set(col);a.material.blending=T.AdditiveBlending;a.material.opacity=opacity;a.renderOrder=3;return a}
let floor=tex(1536,1536,(c,w,h)=>{
c.fillStyle='#101626';c.fillRect(0,0,w,h)
for(let i=0;i<20;i++)for(let j=0;j<20;j++){
let x=i*w/20,y=j*h/20,v=17+Math.floor(rand()*7)
c.fillStyle='rgb('+v+','+(v+7)+','+(v+22)+')';c.fillRect(x+1,y+1,75.7,75.7)
c.fillStyle='#a8d7ff19';c.fillRect(x+1,y+1,74,.95)
if((i+j)%3===0){c.fillStyle='#c6dcff15';for(let k=0;k<4;k++)c.fillRect(x+5+k*4,y+5,2,5)}
}
for(let i=0;i<48000;i++){c.fillStyle=i%2?'#c7eaff0b':'#030b192f';c.fillRect(rand()*w,rand()*h,rand()*5+.5,rand()+.35)}
for(let i=0;i<140;i++){let x=rand()*w,y=rand()*h;c.save();c.translate(x,y);c.rotate(rand()*6);c.fillStyle='#9cabc71a';c.fillRect(0,0,rand()*70,rand()*1.5);c.restore()}
for(let n of [-1,1]){
c.save();c.translate(w/2+n*420,h/2);if(n===1)c.rotate(Math.PI)
c.textAlign='center';c.font='italic 64px Impact';c.fillStyle=n===1?'#506bff78':'#1cbbff78';c.fillText(n===1?'SUCKER':'BULKER',0,85,222)
for(let j=-2;j<=2;j++){c.save();c.translate(j*29,105);c.transform(1,0,-.4,1,0,0);c.fillRect(0,0,18,10);c.restore()}c.restore()
}
})
let mat=plane(scene,floor,0,-.0008,0,20,20,true);mat.material=new T.MeshStandardMaterial({map:floor,roughness:.6,metalness:.15});mat.receiveShadow=true
// Faux bounced light, fine line reflections and light pools stay inexpensive on laptops.
for(let n of [-1,1]){
let col=n<0?0x007aff:0x134eff,tint=n<0?blue:'!#698bff'
glow(scene,n*6,.012,0,14,31,col,.32,true)
for(let x of [1.85,8.9])glow(scene,n*x,.009,0,1.33,28,col,.52,true)
for(let z of [-8,0,8]){glow(scene,n*5,.015,z,8,9,col,.33,true);glow(indoor,n*7,3.9,z,7,7,col,.22)}
for(let j=-9;j<10;j+=3){
let x=j+.32
glow(ceiling,x,5.68,0,1.45,24,n<0?0x87cfff:0x819bff,.21,true)
for(let y of [2.05,5.1]){let a=glow(indoor,n*9.69,y,j,6,.96,col,.52);a.rotation.y=Math.PI/2}
cube(hangar,0x0b1120,j,5.54,n*9.58,2.97,.24,.34)
for(let k of [-1,1])bar(hangar,0x344360,[j,5.34,n*9.38],[j+k*1.36,5.87,n*9.38],.076)
}
for(let z of [-7.9,-3.8,3.8,7.9]){
cube(hangar,0x182539,n*8.72,5.51,z,1.85,.43,.4)
cube(hangar,tint,n*8.72,5.27,z,1.79,.052,.32)
}
for(let z of [-8.1,8.1]){let a=group(hangar,n*7.88,0,z)
bar(a,0x8894aa,[0,4.06,0],[0,5.88,0],.035)
for(let j of [-1,1])bar(a,0x8999b6,[0,4.06,0],[.32*j,3.42,0],.032)
bar(a,0x101827,[0,1.04,0],[0,3.45,0],.83)
for(let y of [1.2,2.94,3.12])bar(a,tint,[0,y,0],[0,y+.08,0],.85)
}
for(let z of [-9.1,9.1]){
let o=group(hangar,n*2.96,0,z)
for(let j=0;j<5;j++){let c=cube(o,tint,0,.5+j*.23,0,.88,.096,.065);c.rotation.z=-n*.35}
}

}
for(let j=0;j<34;j++){let x=(rand()-.5)*156,z=(rand()<.5?-1:1)*(77+rand()*13),h=15+rand()*37
if(z<0&&Math.abs(x)<16)h=2.6+rand()*2
cube(street,0x18223f,x,h*.5,z,4.6,h,5)
bar(street,0x4a5e8a,[x,h,z],[x,h+3.2,z],.12)
ball(street,red,x,h+3.2,z,.25,.25,.25)}
batch(street);batch(hangar)
// Merge static additive lights per visibility group while keeping per-vertex tint and opacity.
for(let parent of [scene,indoor]){
let list=parent.children.filter(o=>o.material?.map===halo),xyz=[],uv=[],rgba=[],v=new T.Vector3()
for(let o of list){
o.updateMatrix()
let {position,uv:src}=o.geometry.attributes,{color:c,opacity}=o.material
for(let i of o.geometry.index.array){
v.fromBufferAttribute(position,i).applyMatrix4(o.matrix)
xyz.push(v.x,v.y,v.z);uv.push(src.getX(i),src.getY(i));rgba.push(c.r,c.g,c.b,opacity)
}
parent.remove(o);o.geometry.dispose();o.material.dispose()
}
let geo=new T.BufferGeometry()
for(let [key,data,n] of [['position',xyz,3],['uv',uv,2],['color',rgba,4]])geo.setAttribute(key,new T.Float32BufferAttribute(data,n))
let m=new T.MeshBasicMaterial({map:halo,vertexColors:true,transparent:true,depthWrite:false,side:T.DoubleSide,blending:T.AdditiveBlending})
m.forceSinglePass=true
let lights=new T.Mesh(geo,m);lights.renderOrder=3;parent.add(lights)
}
// The sky follows the camera. The moon has a fixed direction and angular size.
let clouds=tex(512,512,(c,w,h)=>{
 let img=c.createImageData(w,h)
 let octaves=[4,8,16,32,64,128,256].map(n=>{
  let a=Float32Array.from({length:n*n},()=>rand())
  return (x,y)=>{
   let u=x*n/w,v=y*n/h,i=Math.floor(u),j=Math.floor(v),f=u-i,g=v-j
   f*=f*(3-2*f);g*=g*(3-2*g)
   let k=(i+1)%n,t=(j+1)%n
   return (1-g)*(a[j*n+i]*(1-f)+a[j*n+k]*f)+g*(a[t*n+i]*(1-f)+a[t*n+k]*f)
  }
 })
 for(let y=0;y<h;y++)for(let x=0;x<w;x++){
  let i=4*(y*w+x),q=0,v=0
  for(let k=0;k<7;k++){let f=octaves[k](x,y);q+=f*[.34,.23,.16,.11,.08,.05,.03][k];v+=Math.abs(f-.5)*.54}
  img.data[i]=q*255;img.data[i+1]=v*255;img.data[i+2]=rand()>.998?255:0;img.data[i+3]=255
 }
 c.putImageData(img,0,0)
})
clouds.colorSpace=T.NoColorSpace;clouds.wrapS=clouds.wrapT=T.RepeatWrapping
let sky=new T.Mesh(new T.SphereGeometry(176,32,24),new T.ShaderMaterial({
 side:T.BackSide,depthWrite:false,uniforms:{field:{value:clouds},time:{value:0}},
 vertexShader:'varying vec3 v;void main(){v=position;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}',
 fragmentShader:`varying vec3 v;
 uniform sampler2D field;
 uniform float time;
 void main(){
  vec3 p=normalize(v),axis=normalize(vec3(.055,.226,-1.));
  vec3 right=normalize(cross(axis,vec3(0.,1.,0.)));
  vec2 q=vec2(dot(p,right),dot(p,cross(right,axis)))/.151;
  float radius=length(p-axis)/.151;
  vec2 uv=vec2(atan(p.x,-p.z)*.63662,p.y*1.55);
  vec3 n=texture2D(field,uv*vec2(.86,1.65)+vec2(.0025*time,0.)).rgb;
  float f=texture2D(field,uv*vec2(1.6,4.)-vec2(.002*time,.08)).r;
  vec3 col=mix(vec3(.91,.115,.14),vec3(.105,.021,.126),smoothstep(-.14,.53,p.y));
  col=mix(col,vec3(.026,.014,.076),smoothstep(.4,.88,p.y));
  col+=vec3(.19,.045,.086)*(n.r-.44)*2.;
  col+=vec3(.41,.37,.32)*smoothstep(.24,.8,n.b);
  col+=vec3(.54,.085,.033)*exp(-max(0.,radius-1.)*1.54);
  col+=vec3(.43,.14,.062)*exp(-abs(radius-1.)*17.);
  if(radius<1.02){
   vec2 w=q*(.346+.085*radius*radius)+vec2(.37,.59);
   vec2 rock=texture2D(field,w).rg;
   float maria=smoothstep(.37,.57,rock.x+.1*rock.y);
   float grain=texture2D(field,w*3.8).r;
   vec3 moon=mix(vec3(.62,.055,.066),vec3(1.,.265,.155),maria);
   moon+=vec3(.34,.22,.12)*(grain-.43)+vec3(.2,.13,.08)*(rock.y-.58);
   moon+=vec3(.21,.086,.049)*max(0.,q.y)+vec3(.32,.29,.16)*pow(min(1.,radius),12.);
   col=mix(col,moon,1.-smoothstep(.987,1.007,radius));
  }
  float veil=smoothstep(.51,.69,.68*n.x+.32*f+.032*sin(38.*p.y+4.*n.x));
  col=mix(col,vec3(.21,.027,.082)+vec3(.25,.043,.025)*f,veil*.76);
  gl_FragColor=vec4(col,1.);
 }`
}))
sky.renderOrder=-100;sky.frustumCulled=false;scene.add(sky)
let geo=new T.BufferGeometry(),pos=[]
for(let j=0;j<330;j++)pos.push(rand()*20-10,rand()*5.3,rand()*20-10)
geo.setAttribute('position',new T.Float32BufferAttribute(pos,3))
let dust=new T.Points(geo,new T.PointsMaterial({color:0x9eebff,size:.026,transparent:true,opacity:.5,depthWrite:false,blending:T.AdditiveBlending}));scene.add(dust)
return {halo,glow,dispose(){clouds.dispose()},update(t,camera){sky.position.copy(camera.position);sky.material.uniforms.time.value=t;dust.position.y=.35*Math.sin(t*.75);dust.rotation.y=t*.031;}}
}
function makeWorld(canvas,style){
const T=THREE,g=new T.WebGLRenderer({canvas,antialias:!style.lite,alpha:false,powerPreference:'high-performance'}),scene=new T.Scene(),cam=new T.PerspectiveCamera(66,1,.035,215),V=T.Vector3
g.resetState();scene.background=new T.Color(0x172042);scene.fog=new T.FogExp2(0x20214a,.017)
let monitorMode=false,boom=0,lastRole='',quality=1,frameSum=0,frameCount=0
function resize(){
if(monitorMode){g.setDrawingBufferSize(style.lite?640:960,style.lite?360:540,1);cam.aspect=16/9;cam.updateProjectionMatrix();return}
let ratio=Math.min(devicePixelRatio,style.lite?1:1.5,Math.sqrt((style.lite?820000:1750000)/(innerWidth*innerHeight)))
g.setDrawingBufferSize(innerWidth,innerHeight,ratio*quality);cam.aspect=innerWidth/innerHeight;cam.updateProjectionMatrix()}resize();addEventListener('resize',resize)
const group=(p,x=0,y=0,z=0)=>{let a=new T.Group();p.add(a);a.position.set(x,y,z);return a}
const leaves=new T.IcosahedronGeometry(.5,1),box=new T.BoxGeometry(),orb=new T.SphereGeometry(.5,style.lite?10:16,style.lite?8:12),rod=new T.CylinderGeometry(.5,.5,1,style.lite?12:20),cone=new T.ConeGeometry(.5,1,14),mats={}
function mat(c){if(c.isMaterial)return c;return mats[c]??=(typeof c==='string'&&c[0]==='!'?new T.MeshBasicMaterial({color:c.slice(1)}):new T.MeshStandardMaterial({color:c,roughness:.59,flatShading:false}))}
function mesh(p,geo,c,x,y,z,w,h,d){let o=new T.Mesh(geo,mat(c));o.scale.set(w,h,d);o.position.set(x,y,z);p.add(o);return o}
function cube(p,...args){return mesh(p,box,...args)}
function ball(p,...args){return mesh(p,orb,...args)}
function bar(p,c,a,b,r,geo=rod){let v=new V(...a),u=new V(...b),mid=u.clone().lerp(v,.5),o=mesh(p,geo,c,...mid.toArray(),r,u.distanceTo(v),r);o.quaternion.setFromUnitVectors(new V(0,1,0),u.sub(v).normalize());return o}
// Keep the original smooth normals across the merged geometry. The material
// carries its own roughness and metal response in a small vertex attribute.
function finishSurface(m,kind){
 if(!m.isMeshStandardMaterial)return
 m.flatShading=false
 m.roughness=kind==='skin'?.54:kind==='metal'?.39:.59
 m.metalness=kind==='metal'?.34:.02
 if(style.lite)return
 m.onBeforeCompile=shader=>{
 const actor=kind==='skin'||kind==='insect',metal=kind==='metal'
 shader.fragmentShader=shader.fragmentShader.replace('#include <opaque_fragment>',[
 'vec3 N=normalize(normal);vec3 E=normalize(vViewPosition);',
 'float edge=pow(clamp(1.0-dot(N,E),0.0,1.0),3.2);',
 'vec3 refl=reflect(-E,N);',
 'vec3 border=mix(vec3(0.055,0.54,1.0),vec3(1.0,0.12,0.26),smoothstep(-.24,.38,N.x));',
 'vec3 strip=vec3(.68,.85,1.0)*pow(max(0.,1.-abs(refl.y-.58)*1.6),12.0);',
 actor?'outgoingLight+=edge*(.2+.72*smoothstep(-.55,.65,N.y))*border+strip*.06;':'outgoingLight+=edge*border*.13+strip*.12;',
 metal?'outgoingLight+=.19*strip+.039*vec3(.68,.77,1.)*smoothstep(.3,.37,refl.y);':'',
 '#include <opaque_fragment>'
 ].join('\n'))
 }
 m.customProgramCacheKey=()=>kind
}
function shadeGroup(p,kind){
 p.traverse(o=>{if(o.isMesh)finishSurface(o.material,kind)})
}
function batch(p){
 p.updateWorldMatrix(true,true)
 let inv=p.matrixWorld.clone().invert(),data=[[],[]],cols=[[],[]],nn=[]
 p.traverse(o=>{
  if(!o.isMesh||o.material.map)return
  let a=o.geometry.attributes.position,idx=o.geometry.index,c=o.material.color,j=o.material.isMeshBasicMaterial?1:0,mt=inv.clone().multiply(o.matrixWorld),v=new V(),normal=o.geometry.attributes.normal,nm=new T.Matrix3().getNormalMatrix(mt)
  let color=o.geometry.attributes.color
  for(let i=0;i<(idx?idx.count:a.count);i++){
   const k=idx?idx.getX(i):i
   v.fromBufferAttribute(a,k).applyMatrix4(mt);data[j].push(v.x,v.y,v.z)
   if(color)cols[j].push(color.getX(k),color.getY(k),color.getZ(k))
   else cols[j].push(c.r,c.g,c.b)
   if(!j){v.fromBufferAttribute(normal,k).applyNormalMatrix(nm);nn.push(v.x,v.y,v.z)}
  }
 })
 p.clear();data.forEach((arr,j)=>{
  if(!arr.length)return
  let geo=new T.BufferGeometry()
  geo.setAttribute('position',new T.Float32BufferAttribute(arr,3))
  geo.setAttribute('color',new T.Float32BufferAttribute(cols[j],3))
  if(!j)geo.setAttribute('normal',new T.Float32BufferAttribute(nn,3))
  p.add(new T.Mesh(geo,j?new T.MeshBasicMaterial({vertexColors:true}):new T.MeshStandardMaterial({vertexColors:true,roughness:.64})))
 })
}
function tex(w,h,draw){let a=document.createElement('canvas');a.width=w;a.height=h;draw(a.getContext('2d'),w,h);let t=new T.CanvasTexture(a);t.colorSpace=T.SRGBColorSpace;t.anisotropy=4;return t}
function plane(p,map,x,y,z,w,h,flat=false){let o=new T.Mesh(new T.PlaneGeometry(w,h),new T.MeshBasicMaterial({map,transparent:true,depthWrite:false,side:T.DoubleSide}));o.material.forceSinglePass=true;o.position.set(x,y,z);if(flat)o.rotation.x=-Math.PI/2;p.add(o);return o}
const dark=0x141d32,iron=0x465671,silver=0x9eabc5,blue='!#39cdff',red='!#ff344e',white='!#fff8ed',gold='!#ffcd38'
scene.add(new T.HemisphereLight(0xe8f1ff,0x8692d3,1.29));let sun=new T.DirectionalLight(0xffead4,2.37);sun.position.set(6,12,4);scene.add(sun)
if(!style.lite){g.shadowMap.enabled=true;g.shadowMap.autoUpdate=false;g.shadowMap.needsUpdate=true;g.shadowMap.type=T.PCFShadowMap;sun.castShadow=true;sun.shadow.mapSize.set(1024,1024);Object.assign(sun.shadow.camera,{left:-14,right:14,bottom:-14,top:14,near:.2,far:38});sun.shadow.camera.updateProjectionMatrix();sun.shadow.bias=-.0003;sun.shadow.normalBias=.017}
let rim=new T.DirectionalLight(0x7bd9ff,1.57);rim.position.set(-4,2,-6);scene.add(rim);let rim2=new T.DirectionalLight(0x507dff,1.12);rim2.position.set(5,1,-7);scene.add(rim2)
for(let side of [-1,1]){let l=new T.PointLight(side<0?0x198bff:0x2653ff,144,14);l.position.set(8*side,4,-2);scene.add(l)}
const twilight=new T.Color(0x65162e),blueFog=new T.Color(0x122957),iceRim=new T.Color(0x587cff),redRim=new T.Color(0xff132e),morning=new T.Color(0xe4edff),moonTint=new T.Color(0xff8479)
let base=group(scene),indoor=group(scene),shell=group(indoor),ceiling=group(indoor),outer=group(scene),city=group(scene),gate=group(scene)
cube(base,0x343e55,0,-.16,0,132,.26,132)

const ice='!#9af4ff'
for(let n of [-1,1]){
 let tint=n<0?blue:'!#468aff'
 for(let i of [1.85,8.9]){cube(base,tint,n*i,.002,0,.045,.008,17.8)
 for(let z of [-1,1])cube(base,tint,n*5.65,.002,z*8.9,6.5,.008,.044)}
 for(let i=-8;i<9;i++)cube(base,0x69809e,n*1.6,.002,i,.32,.007,.033)
 for(let j=-9;j<=9;j+=3){
  if(j){
   cube(shell,iron,n*9.92,3,j,.26,6,.29);cube(shell,tint,n*9.76,3,j,.04,4.5,.1)
   cube(shell,iron,j,3,n*9.92,.27,6,.25);cube(shell,tint,j,3.7,n*9.8,.07,2.65,.08)
  }
  cube(shell,0x172e52,j,5.47,n*9.96,3,1.06,.25)
  cube(shell,0x172e52,n*9.96,5.47,j,.25,1.06,3)
  cube(ceiling,0x1c365f,j,5.9,0,.25,.3,20)
  cube(ceiling,ice,j+.32,5.75,0,.11,.09,17)
 }
 for(let axis=0;axis<2;axis++){
  let wall=group(shell);wall.rotation.y=(axis?Math.PI/2:0)+(n>0?Math.PI:0)
  for(let j of [-1,1]){
   cube(wall,0x112745,j*6.23,1,-9.96,7.65,2,.22)
   cube(wall,0x193559,j*6.23,3.5,-9.98,7.65,3,.068)
   for(let y of [.3,1.98,5.12])cube(wall,tint,j*6.23,y,-9.8,7.65,.052,.056)
   for(let y of [2.17,2.24,3.95,4.82])cube(wall,0x47779f,j*6.23,y,-9.86,7.65,.032,.05)
   for(let k=0;k<3;k++)cube(wall,'!#0c558b',j*(3.93+k*2.1),3.53,-9.86,.025,2.82,.04)
   cube(wall,0x122140,j*2.54,2.1,-9.96,.48,4.2,.57)
   cube(wall,0x436a9c,j*2.51,2.12,-9.65,.24,4.24,.09)
   cube(wall,ice,j*2.33,2.06,-9.61,.055,4.12,.056)
   cube(wall,'!#ff7851',j*2.33,2.06,-10.27,.056,4.12,.055)
   for(let y of [.34,.58,.82,3.32,3.56,3.8])cube(wall,tint,j*2.57,y,-9.58,.19,.09,.034).rotation.z=j*.38
   cube(wall,0x1c273f,j*6.18,3.05,-10.14,7.74,6.1,.12)
   for(let h of [.28,2.12,5.78])cube(wall,'!#ff5247',j*6.19,h,-10.22,7.72,.045,.046)
   for(let x of [3.1,5.6,8.1,9.8])cube(wall,0x422239,x*j,3,-10.27,.135,6,.22)
   for(let k=0;k<3;k++)cube(wall,ice,j*(.46+k*.05),.022,-8.25-.5*k,.95,.014,.10).rotation.y=-j*.42
  }
  cube(wall,0x111d33,0,5.05,-9.96,5.43,1.94,.54)
  cube(wall,ice,0,4.12,-9.62,4.7,.067,.12)
  cube(wall,'!#ff7161',0,4.12,-10.26,4.7,.067,.12)
  cube(wall,0x486188,0,.01,-9.96,4.6,.021,.49)
  for(let i=-12;i<=12;i++)cube(wall,0x122e42,.18*i,.027,-9.96,.091,.015,.39).rotation.y=.42
 }
 for(let j=-8;j<9;j++){if(Math.abs(j)<4)continue;cube(shell,0x274772,j,1.14,n*9.48,.96,2.28,.54);for(let l=0;l<4;l++)cube(shell,dark,j,1.8+l*.074,n*9.19,.53,.032,.03);cube(shell,silver,j+.32,1,n*9.18,.065,.26,.035)}
 for(let z of [-6,6]){cube(shell,dark,n*9.22,.62,z,.85,1.22,3.6);for(let y of [.65,1.32])for(let i=-1.4;i<=1.4;i+=.55){bar(shell,silver,[n*8.8,y,z+i],[n*9.5,y,z+i],.07);for(let x of [8.87,9.39])bar(shell,iron,[n*x-.09,y,z+i],[n*x+.09,y,z+i],.34)}}
}
cube(ceiling,0x141e31,0,6.15,0,20,.25,20)
let wallLogo=tex(1024,220,(c,w,h)=>{c.fillStyle='#0c1425';c.fillRect(0,0,w,h);c.textAlign='center';c.fillStyle='#1a253c';for(let x=-90;x<1150;x+=38){c.beginPath();c.moveTo(x,0);c.lineTo(x-88,220);c.lineTo(x-70,220);c.lineTo(x+18,0);c.fill()}c.font='italic 150px Impact';c.textAlign='right';c.fillStyle='#fff4ee';c.fillText('BULKER',494,168,452);c.textAlign='left';c.fillStyle='#ffda39';c.fillText('SUCKER',524,168,450);c.fillStyle='#37d6ff';c.fillRect(0,208,512,10);c.fillStyle='#ff395e';c.fillRect(512,208,512,10)})
for(let n of [-1,1]){let a=plane(indoor,wallLogo,0,4.90,n*9.29,5.4,1.06);if(n>0)a.rotation.y=Math.PI}
plane(scene,tex(768,768,(c,w,h)=>{c.translate(384,384);c.strokeStyle='#71809a';c.lineWidth=9;c.beginPath();c.arc(0,0,360,0,7);c.stroke();c.font='italic 164px Impact';c.textAlign='center';c.fillStyle='#a9c9e8';c.fillText('BULKER',-8,-12,534);c.fillStyle='#e6b953';c.fillText('SUCKER',-8,145,540)}),0,.011,0,3.3,3.3,true)
for(let n of [-1,1])for(let j=-30;j<=30;j+=5){
cube(outer,0x95a2ac,n*11,.004,j,.12,.01,3);cube(outer,0x95a2ac,j,.004,n*11,3,.01,.12)
}
// Each building uses a different bay of the same illuminated facade atlas.
// Exterior marquee and lit glass strips make the same open portals easy to find on the return trip.
const marquee=tex(768,176,(c,w,h)=>{
 c.fillStyle='#0b1327';c.fillRect(0,0,w,h)
 c.fillStyle='#185b91';for(let i=-1;i<36;i++){c.beginPath();c.moveTo(i*24,0);c.lineTo(i*24-65,h);c.lineTo(i*24-55,h);c.lineTo(i*24+10,0);c.fill()}
 c.fillStyle='#081527';c.fillRect(96,0,576,h)
 c.textAlign='center';c.fillStyle='#d3faff';c.font='italic 108px Impact';c.fillText('GATTI GYM',w/2,122)
 c.fillStyle='#52dbff';c.fillRect(0,4,w,6);c.fillRect(0,166,w,6)
})
let windows=tex(768,300,(c,w,h)=>{
 c.fillStyle='#120e20';c.fillRect(0,0,w,h)
 for(let i=0;i<5;i++){
  let x=i*153+6,g=c.createLinearGradient(0,0,0,h)
  g.addColorStop(0,'#183959');g.addColorStop(.1,'#3179a1');g.addColorStop(.22,'#19396a');g.addColorStop(.65,'#171931');g.addColorStop(1,'#77283b')
  c.fillStyle=g;c.fillRect(x,7,142,283)
  c.fillStyle='#88ddff';c.fillRect(x+5,29,132,4)
  c.fillStyle='#090e20';for(let j=0;j<4;j++)c.fillRect(x,62+j*9,142,5)
  c.fillRect(x,208,142,7);c.fillRect(x,228,142,3);c.fillRect(x+70,0,3,300)
  c.fillStyle='#bcddff13';c.beginPath();c.moveTo(x+112,10);c.lineTo(x+140,10);c.lineTo(x+42,290);c.lineTo(x+10,290);c.fill()
 }
})
for(let i=0;i<4;i++){
 let f=group(indoor),panel=group(shell);f.rotation.y=panel.rotation.y=i*Math.PI/2
 plane(f,marquee,0,5.02,10.305,5.62,1.25)
 for(let n of [-1,1]){
  plane(f,windows,n*6.24,3.87,10.241,6.97,2.65)
  for(let j=0;j<3;j++){
   cube(panel,0x101123,n*6.26,.69+j*.32,10.225,6.87,.1,.14)
  }
 }
}
// All playable facades and roofs share one atlas and one draw call.
function district(){
 const labels=['GARAGE','ARCADE','HOTEL','MARKET','MART','STUDIO','SHOP','TOWER']
 const colors=['#ffb349','#ff4764','#53d4ff','#3cffc4']
 const sheet=tex(2048,2048,c=>{
  for(let tile=0;tile<16;tile++){
   let shade=colors[tile%4]
   c.save();c.translate(tile%4*512,Math.floor(tile/4)*512);c.beginPath();c.rect(0,0,512,512);c.clip()
   c.fillStyle='#171524';c.fillRect(0,0,512,512)
   if(tile<8){
    let g=c.createLinearGradient(0,0,0,512)
    g.addColorStop(0,'#151527');g.addColorStop(.45,'#33283b');g.addColorStop(1,'#130f20');c.fillStyle=g;c.fillRect(0,0,512,512)
    c.fillStyle='#0a0c17';c.fillRect(10,22,492,151)
    c.fillStyle=shade;c.fillRect(11,22,490,6);c.fillRect(11,165,490,5)
    c.save();c.translate(256,134);c.scale(.8,1.12);c.textAlign='center';c.font='italic 79px Impact'
    c.shadowColor=shade;c.shadowBlur=15;c.fillStyle=shade;c.fillText(labels[tile],0,0);c.restore()
    for(let n of [28,399])for(let k=0;k<4;k++){
     c.fillStyle=shade;c.beginPath();c.moveTo(n+k*18,130);c.lineTo(n+13+k*18,70);c.lineTo(n+22+k*18,70);c.lineTo(n+9+k*18,130);c.fill()
    }
    for(let j=0;j<5;j++){
     let x=j*95+24
     let win=c.createLinearGradient(0,198,0,485)
     win.addColorStop(0,shade);win.addColorStop(.13,'#5a374f');win.addColorStop(.61,'#151729');win.addColorStop(.94,shade+'55')
     c.fillStyle=win;c.fillRect(x,202,86,272)
     c.fillStyle='#0b1022';for(let k=0;k<3;k++)c.fillRect(x,264+k*72,86,6)
     c.fillRect(x+42,202,3,272)
     c.fillStyle='#ffffff12';c.beginPath();c.moveTo(x+59,205);c.lineTo(x+84,205);c.lineTo(x+26,435);c.lineTo(x,435);c.fill()
    }
    c.fillStyle='#101020';c.fillRect(188,212,136,283)
    if(tile===0||tile===3||tile===6){
     c.fillStyle='#201e2e';c.fillRect(111,193,290,304)
     for(let j=0;j<17;j++){c.fillStyle='#554459';c.fillRect(118,207+17*j,276,3);c.fillStyle='#15131e';c.fillRect(118,210+17*j,276,3)}
     c.fillStyle=shade;c.fillRect(118,372,276,11)
    }else{
     for(let n of [0,1]){c.fillStyle='#272e45';c.fillRect(195+63*n,217,59,269);c.fillStyle=shade;c.fillRect(243+19*n,324,5,65)}
    }
    c.fillStyle='#0a0f19';c.fillRect(0,179,512,17);c.fillRect(0,497,512,15)
    c.fillStyle=shade;c.fillRect(0,196,512,5)
   }else if(tile<12){
    for(let n=0;n<7;n++)for(let j=0;j<2;j++){
     let x=13+n*70,y=26+j*243
     c.fillStyle='#47344b';c.fillRect(x-4,y-8,68,217)
     c.fillStyle='#0e1328';c.fillRect(x,y,60,201)
     c.fillStyle=(n*5+j+tile)%4?shade+'51':shade+'cb';c.fillRect(x+4,y+5,52,165)
     c.fillStyle='#1a1a2f';for(let k=0;k<4;k++)c.fillRect(x,y+28+k*11,60,5)
     c.fillRect(x,y+101,60,7);c.fillRect(x+28,y,4,184)
    }
    c.fillStyle=shade;c.fillRect(0,7,512,5);c.fillRect(0,498,512,4)
   }else{
    c.fillStyle='#252439';c.fillRect(0,0,512,512)
    for(let x=0;x<512;x+=64)for(let y=0;y<512;y+=64){c.fillStyle=(x+y)%128?'#353147':'#39344c';c.fillRect(x+1,y+1,62,62)}
    c.strokeStyle=shade;c.lineWidth=6;c.strokeRect(8,8,496,496)
    c.strokeStyle='#ccc3ca83';c.lineWidth=2;c.setLineDash([14,9]);c.strokeRect(42,42,428,428);c.setLineDash([])
    c.translate(256,256)
    for(let j=0;j<4;j++){c.rotate(Math.PI/2);c.fillStyle=shade;for(let k=0;k<7;k++)c.fillRect(-48+14*k,-233,7,13)}
    c.strokeStyle='#ece0c7aa';c.lineWidth=7;c.beginPath();c.arc(0,0,120,0,Math.PI*2);c.stroke()
    c.fillStyle='#e8dacebb';c.textAlign='center';c.font='bold 145px Impact';c.fillText('H',0,55)
   }
   c.restore()
  }
 })
 let xyz=[],uv=[]
 function face(a,b,c,d,tile){
  let x=tile%4*512,y=Math.floor(tile/4)*512
  for(let i of [0,1,2,0,2,3]){
   xyz.push(...[a,b,c,d][i]);uv.push((x+(i===1||i===2?510:2))/2048,1-(y+(i<2?510:2))/2048)
  }
 }
 for(let b of B.blocks){
  let {x,z,w,l,top:h}=b,m=labels.indexOf(b.name),t=m%4
  let path=[[x-w,z+l],[x+w,z+l],[x+w,z-l],[x-w,z-l]]
  for(let i=0;i<4;i++){
   let [u,v]=path[i],[a,d]=path[(i+1)%4],n=Math.max(1,Math.round(h/3.8))
   for(let j=0;j<n;j++){
    let bottom=h*j/n,upper=h*(j+1)/n
    face([u,bottom,v],[a,bottom,d],[a,upper,d],[u,upper,v],j?8+t:m)
   }
   cube(city,'!'+colors[t],u,h/2,v,.072,h,.072)
  }
  face([x-w,h,z+l],[x+w,h,z+l],[x+w,h,z-l],[x-w,h,z-l],12+t)
  cube(city,0x221924,x,h-.17,z,2*w+.16,.21,2*l+.16)
  cube(city,'!'+colors[t],x,h-.078,z,2*w+.18,.044,2*l+.18)
  cube(city,0x181623,x,.066,z,2*w+.19,.132,2*l+.19)
 }
 const geom=new T.BufferGeometry()
 geom.setAttribute('position',new T.Float32BufferAttribute(xyz,3))
 geom.setAttribute('uv',new T.Float32BufferAttribute(uv,2))
 scene.add(new T.Mesh(geom,new T.MeshBasicMaterial({map:sheet,side:T.DoubleSide})))
}
function skyline(){
 let seed=10941,R=()=>((seed=Math.imul(seed,1664525)+1013904223>>>0)/4294967296)
 let atlas=tex(1536,1536,(c,w,h)=>{
  for(let b=0;b<8;b++){
   let x=192*b,base=['#33182e','#21152d','#381a32','#231d38'][b%4],a=c.createLinearGradient(0,0,0,h)
   a.addColorStop(0,'#552039');a.addColorStop(.32,base);a.addColorStop(1,'#081124')
   c.fillStyle=a;c.fillRect(x,0,192,h)
   for(let j=0;j<48;j++){
    let y=j*32,warm=R()<.18,dim=R()<.3
    c.fillStyle='#050a20';c.fillRect(x,y,192,5)
    for(let i=0;i<7;i++){
     let v=x+7+i*26,lit=R()>(dim?.9:.62)
     c.fillStyle=lit?warm?(R()<.5?'#ffd396':'#ffa979'):(R()<.62?'#ff5460':'#ff9490'):(R()>.58?'#542032':'#221328')
     c.fillRect(v,y+7,22,19)
     c.fillStyle='#0d1a3766';c.fillRect(v,y+13,22,13);c.fillRect(v+6,y+7,2,20)
     if(lit&&R()>.4){c.fillStyle='#0e19336b';c.fillRect(v+13,y+11,9,16)}
    }
    if(j%9===b){c.fillStyle=['#e44481','#56a9ff','#3c71e7','#feb783'][b%4];c.fillRect(x+3,y+1,185,2)}
   }
   c.fillStyle='#050d20';c.fillRect(x+1,0,5,h);c.fillRect(x+187,0,5,h)
  }
 })
 let xyz=[],uv=[],pt=(x,y,z,u,v)=>{xyz.push(x,y,z);uv.push(u,v)}
 for(let n of [-1,1])for(let j=-64;j<=64;j+=5.5)for(let axis=0;axis<2;axis++){
  let d=65.5+R()*4.5,h=6+R()**1.5*25,w=4.35+R()*.56,x=axis?j:d*n,z=axis?d*n:j
  if(z<0&&axis&&Math.abs(x)<=10)h=2.4+R()*1.55
  let a=group(city,x,0,z)
  if(!axis)a.rotation.y=Math.PI/2
  cube(a,0x111835,0,h/2,0,w,h,6)
  let wing=Math.floor(R()*8),lo=wing/8+.001,hi=(wing+1)/8-.001,vMax=h/39
  for(let [x0,z0,x1,z1] of [[-w/2,-3.016,w/2,-3.016],[-w/2,3.016,w/2,3.016],[w/2+.012,-3,w/2+.012,3],[-w/2-.012,-3,-w/2-.012,3]]){
   let u=axis?x0:z0,v=axis?z0:-x0,k=axis?x1:z1,l=axis?z1:-x1
   for(let i of [0,1,2,0,2,3])pt(x+(i===1||i===2?k:u),i>=2?h:.1,z+(i===1||i===2?l:v),i===1||i===2?hi:lo,i>=2?vMax:0)
  }
  cube(a,0x20263d,0,h+.26,0,w*.68,.6,4.1)
  if(R()<.46){bar(a,iron,[0,h,0],[0,h+2.2,0],.064);ball(a,red,0,h+2.2,0,.15,.15,.15)}
  if(R()<.45)cube(a,R()<.5?blue:red,w*.45,h*.54,-n*3.04,.046,h*.92,.055)
 }
 let g=new T.BufferGeometry();g.setAttribute('position',new T.Float32BufferAttribute(xyz,3));g.setAttribute('uv',new T.Float32BufferAttribute(uv,2))
 scene.add(new T.Mesh(g,new T.MeshBasicMaterial({map:atlas,side:T.DoubleSide})))
 // The street outside the gym has a different surface from the rubber mats.
 let road=tex(2048,2048,(c,w,h)=>{
  c.fillStyle='#412136';c.fillRect(0,0,w,h)
  for(let j=0;j<32;j++)for(let k=0;k<32;k++){c.fillStyle=R()<.5?'#482535':'#432331';c.fillRect(j*64+1,k*64+1,62,62)}
  c.translate(w/2,h/2)
  for(let k=0;k<4;k++){
   c.rotate(Math.PI/2)
   c.fillStyle='#28172a';c.fillRect(-1024,358,2048,247)
   for(let y of [367,591]){c.fillStyle='#7c8499';c.fillRect(-1024,y,2048,3)}
   c.fillStyle='#d5ac61';c.fillRect(-1024,475,2048,2);c.fillRect(-1024,482,2048,2)
   for(let j=-1024;j<1024;j+=98){c.fillStyle='#b3bdc9';c.fillRect(j,418,46,3);c.fillRect(j,532,46,3)}
   for(let j=-4;j<=4;j++){c.fillStyle='#c3c6ceaa';c.fillRect(j*19,375,10,52)}
   c.fillStyle='#172335';c.fillRect(-290,693,580,7)
   for(let j=-3;j<=3;j++) {c.fillStyle='#8395b5';c.fillRect(j*94,703,3,115)}
   for(let j=-9;j<10;j+=2){
    let col=j%3===0?'255,104,42':'247,21,51',g=c.createRadialGradient(j*87,690,0,j*87,690,194)
    g.addColorStop(0,'rgba('+col+',.24)');g.addColorStop(1,'rgba('+col+',0)')
    c.fillStyle=g;c.fillRect(j*87-200,492,400,399)
   }
  }
  for(let i=0;i<79000;i++){c.fillStyle=i%2?'#8c9abe22':'#00071d30';c.fillRect(R()*w-1024,R()*h-1024,1+R()*4,1+R())}
 })
 let pavement=plane(scene,road,0,-.015,0,64,64,true)
 pavement.material=new T.MeshStandardMaterial({map:road,metalness:.22,roughness:.46})
 pavement.receiveShadow=true
 for(let j=-18;j<20;j+=6)for(let n of [-1,1]){
  if(j===0)continue
   let tree=group(outer,j,0,18*n)
  cube(tree,0x202c44,0,.245,0,2,.5,1.67);cube(tree,silver,0,.48,0,2.04,.062,1.7)
  cube(tree,red,0,.363,-n*.84,1.72,.043,.025)

 }
}
district();skyline()
for(let p of [base,shell,ceiling,outer,city])batch(p)
const art=dressArena(T,scene,indoor,ceiling,shell,base,city,outer,group,cube,bar,ball,batch,tex,plane,blue,red,white,gold,dark,iron,silver)
// The roof and wall fragments follow the same match clock on both clients.
const rubble=new T.InstancedMesh(box,new T.MeshStandardMaterial({roughness:.85}),220)
rubble.frustumCulled=false;rubble.instanceMatrix.setUsage(T.DynamicDrawUsage);scene.add(rubble)
const fragment=new T.Object3D(),debris=[],debrisAxis=new V(),debrisOffset=new V()
for(let row=0;row<9;row++)for(let col=0;col<9;col++){
 const x=(col-4)*2.22,z=(row-4)*2.22
 debris.push({x,y:6.11,z,w:2.2,h:.23,l:2.2,delay:Math.hypot(x,z)*.026})
}
for(let side=0;side<4;side++)for(let i=-4;i<=4;i++)for(let j=0;j<3;j++){
 const sign=side<2?1:-1
 if(!i&&j<2)continue
 debris.push({x:side%2?i*2.22:sign*10,z:side%2?sign*10:i*2.22,y:1+2*j,w:side%2?2.18:.26,h:1.96,l:side%2?.26:2.18,delay:.82+(2-j)*.066,wall:true})
}
rubble.count=debris.length
debris.forEach((p,i)=>rubble.setColorAt(i,new T.Color([0x314463,0x617797,0x1c2844,0x435571,0x293e5e,0x3aaccd][i%6])))
let lastBreak=-1
function collapseGym(s){
 const age=s.collapse==null?-1:Math.max(0,s.t-s.collapse)
 const phase=age<0?0:s.ruined?2:1
 ceiling.visible=phase===0;indoor.visible=phase<2;rubble.visible=age>=0
 if(lastBreak!==phase){rubble.userData.settled=false;lastBreak=phase;g.shadowMap.needsUpdate=true}
 if(age<0||age>3.5&&rubble.userData.settled)return
 rubble.userData.settled=age>3.5
 cam.getWorldDirection(debrisAxis)
 for(let i=0;i<debris.length;i++){
  let d=debris[i],t=Math.max(0,age-d.delay)
  if(d.wall&&phase<2){fragment.scale.setScalar(0);fragment.updateMatrix();rubble.setMatrixAt(i,fragment.matrix);continue}
  const a=Math.atan2(d.z,d.x)+.33*Math.cos(i*9.37),v=d.wall?1.7+Math.sin(i)*.73:5.6+2.1*Math.cos(3*i)
  const up=d.wall?1.5:4.5+2*Math.sin(i*2.31),land=(up+Math.sqrt(up*up+32*d.y))/16
  let u=Math.min(1,t/land),travel=v*u,rest=Math.max(0,t-land)
  const shrink=1-.57*u,turn=.38*Math.sin(i*7.9)
  fragment.position.set(d.x+Math.cos(a)*travel,Math.max(.13,d.y+up*t-8*t*t)+.26*Math.abs(Math.sin(rest*15))*Math.exp(-rest*6),d.z+Math.sin(a)*travel)
  fragment.rotation.set(u*(d.wall&&d.h>d.l?Math.PI/2:Math.PI*2)+turn*u,Math.sin(i*5)*u*1.8,u*(d.wall&&d.h>d.w?Math.PI/2:0))
  fragment.scale.set(d.w*shrink,d.h*shrink,d.l*shrink)
  if(age<2.6&&u<1){
   debrisOffset.subVectors(fragment.position,cam.position)
   const depth=debrisOffset.dot(debrisAxis)
   const radius=debrisOffset.addScaledVector(debrisAxis,-Math.max(0,depth)).length()
   if(depth<11)fragment.scale.multiplyScalar(B.clamp((radius-1.25)/1.6,0,1))
  }
  fragment.updateMatrix();rubble.setMatrixAt(i,fragment.matrix)
 }
 rubble.instanceMatrix.needsUpdate=true
}
let ring=[]
for(let i=0;i<4;i++){let o=group(gate);o.rotation.y=i*Math.PI/2;let line=cube(o,gold,0,.055,1,2,.051,.045);ring.push(line)}
const trimRod=new T.CylinderGeometry(.5,.5,1,style.lite?10:16)
function buildModel(parent,list){
 for(let b of list){
  if(!b.axis){cube(parent,b.color,b.x,b.y,b.z,b.w,b.h,b.l);continue}
  bar(parent,b.color,b.a,b.b,b.r)
  const [x,y,z]=b.a,n=Math.sign(b.b[0]-x)
  const ring=(a,d,c,w=.012)=>bar(parent,c,[a,y,z],[a+w*n,y,z],d,trimRod)
  if(!n)continue
  if(b.r===.68&&Math.abs(x)===1.28){
   let edge=n*1.4
   ring(edge,.56,0x495676);ring(edge+.012*n,.53,0x1b253b)
   ring(edge+.024*n,.245,silver);ring(edge+.036*n,.168,0x303a52)
   if(!style.lite)for(let j=0;j<8;j++){
    let a=j*Math.PI/4
    cube(parent,j%2?0x53617a:0x8292af,n*1.427,y+.207*Math.cos(a),z+.207*Math.sin(a),.013,.048,.029).rotation.x=a
   }
  }else if(b.r===.07&&b.len>2){
   for(let side of [-1,1]){
    ring(side*.44-.11,.078,0x44506a,.22)
    for(let q of [.34,.52,.85,.91])ring(q*side,.083,0xd1e6ec,.024)
    ring(.951*side-.036,.142,0x667188,.072)
   }
  }else if(b.r>.4&&b.r<=.48&&b.len<.3){
   ring(b.b[0],b.r*.84,0x39425a,.009);ring(b.b[0]+n*.009,b.r*.73,dark,.008)
   ring(x+n*.042,b.r*1.01,0x39445e,.026)
  }
 }
}
function rackTrim(p,i,tint){
 for(let n of [-1,1]){
  cube(p,0x212a42,n*.84,.234,.61,.156,.022,.34)
  cube(p,silver,n*.84,.251,.704,.052,.012,.055)
  cube(p,0x0a0e19,n*.84,.158,.813,.17,.155,.038)
  cube(p,tint,n*.84,.155,.834,.11,.027,.012)
  for(let k=0;k<4;k++)cube(p,0xd2dfef,n*(.64+k*.094),.072,.728,.047,.005,.117).rotation.y=n*.41
  if(i===1)cube(p,0x4e5d78,n*.237,.555,-.15,.009,.014,1.18)
  if(i===2||i===3)cube(p,tint,n*.286,1.13,-.411,.018,.59,.014)
 }
}
function dumb(p,x,y,z,size=1){let a=group(p,x,y,z);a.scale.setScalar(size);buildModel(a,B.props[0]);return a}
// Soften obstructions behind the player without snapping the camera into first person.
function fadeBehind(group,faded,dt){
let before=group.userData.alpha??1,to=faded?.13:1
if(before===to)return
let alpha=to+(before-to)*Math.exp(-dt*(faded?36:11))
if(Math.abs(alpha-to)<.01)alpha=to
group.userData.alpha=alpha
for(let child of group.children){
let mat=child.material
if(mat.transparent!==(alpha<1)){mat.transparent=alpha<1;mat.depthWrite=alpha===1;mat.needsUpdate=true}
mat.opacity=alpha
}
}
function highlight(group,hot){
if(!!group.userData.focus===hot)return
group.userData.focus=hot
for(let child of group.children)child.material.emissive?.setHex(hot?0x795508:0)
}
const shadow=tex(96,96,c=>{let a=c.createRadialGradient(48,48,2,48,48,47);a.addColorStop(0,'#020411c0');a.addColorStop(1,'#02041100');c.fillStyle=a;c.fillRect(0,0,96,96)})
let machines=B.stations.map(({x,z,i},n)=>{
let p=group(scene,x,0,z),a=group(p)
let rest=group(p);buildModel(rest,B.rests[i]);batch(rest);buildModel(a,B.frames[i]);rackTrim(a,i,x<0?blue:red);batch(a);shadeGroup(a,'metal');shadeGroup(rest,'metal');plane(p,shadow,0,.022,0,4,3,true)
let map=tex(512,116,(c,w,h)=>{c.fillStyle='#07101eea';c.fillRect(0,0,w,h);c.fillStyle=x<0?'#52d6ff':'#96bfff';c.fillRect(0,0,13,h);c.font='49px Black, sans-serif';c.fillText(B.parts[i],37,80);c.fillStyle='white';c.font='bold 39px Malgun Gothic';c.fillText(B.gym[i],156,72)})
let tag=new T.Sprite(new T.SpriteMaterial({map,transparent:true,depthWrite:false}));p.add(tag);tag.position.y=[1.72,2.13,2.54,3,2.61][i];tag.scale.set(2.03,.46,1);return {p,tag,a,rest}})
const templates=[],objs=[]
function detailing(p,k){
 if(k===5){
  for(let j=0;j<12;j++){
   let a=j*Math.PI/6
   cube(p,0x272636,0,.424+.419*Math.cos(a),.419*Math.sin(a),.312,.024,.106).rotation.x=a
  }
  for(let n of [-1,1])for(let j=0;j<3;j++)cube(p,silver,n*.19,.424,0,.012,.443,.041).rotation.x=j*Math.PI/3
 }
 if(k===6){
  for(let n of [-1,1]){
   cube(p,0x231d26,0,.517,n*.373,.16,.16,.013).rotation.z=.785
   cube(p,'!#ffdf48',0,.542,n*.384,.024,.079,.012)
   cube(p,'!#ffdf48',0,.48,n*.384,.023,.018,.012)
  }
 }
 if(k===7){
  for(let n of [-1,1]){
   bar(p,iron,[n*.75,.49,.239],[n*.75,.72,.239],.055)
   bar(p,silver,[n*.75,.72,.239],[n*.75,.72,-.2],.064)
   for(let j=0;j<3;j++)cube(p,silver,n*.749,.616+j*.145,-.176,.031,.028,.012)
  }
 }
 if(k===8){
  for(let j=0;j<4;j++){
   for(let a=0;a<6;a++){
    let x=-.464+.134*a,y=.75+.285*j
    cube(p,[0xff4969,0x008fec,0xfbb12c,0x2ad6ae][(a+j)%4],x,y,.47,.099,.197,.067)
    cube(p,0xfff3dc,x,y+.037,.508,.097,.031,.012)
   }
   cube(p,0xa3c2d9,-.129,.636+.285*j,.472,.832,.035,.088)
  }
  cube(p,ice,-.126,1.811,.46,.828,.043,.025)
  cube(p,0x091722,.447,1.482,.468,.198,.38,.024)
  cube(p,blue,.447,1.57,.485,.166,.134,.01)
  cube(p,gold,.447,1.325,.487,.14,.035,.01)
  cube(p,0x0b243a,0,1.27,-.424,.94,.96,.027)
  for(let j=0;j<7;j++)cube(p,iron,0,.89+j*.127,-.445,.88,.042,.024)
 }
 if(k===9){
  cube(p,white,0,1.02,.572,.265,.159,.021);cube(p,red,0,.688,-.634,.38,.053,.038)
  for(let n of [-1,1]){
   cube(p,0xfff2cd,n*.316,1.05,-.68,.015,.086,.55)
   bar(p,iron,[n*.265,1.06,.37],[n*.33,1.244,.36],.019)
   cube(p,0x648da9,n*.33,1.247,.36,.125,.084,.036)
  }
 }
 if(k===10){
  for(let n of [-1,1]){
   for(let q=-3;q<=3;q++)cube(p,0x0a434e,q*.25,.77,n*.673,.066,1.02,.042)
   cube(p,gold,0,1.242,n*.70,1.94,.104,.025)
   for(let q=-6;q<=6;q++)cube(p,0x212632,q*.147,1.242,n*.72,.069,.117,.019).rotation.z=-.47
   cube(p,iron,n*.545,1.54,0,.88,.038,1.16)
  }
 }
 if(k===1||k===3){
  let width=k===1?.9:4,depth=k===1?.85:4,h=k===1?1.15:4
  for(let n of [-1,1]){
   cube(p,dark,n*width*.355,h*.5,0,width*.07,h+.022,depth+.024)
   cube(p,0x91a3bb,0,h*.21,n*depth*.504,width*.55,.067,.022)
   cube(p,0x263650,0,h*.65,n*depth*.505,width*.46,h*.19,.027)
   for(let j=-1;j<=1;j++)cube(p,0x8493a7,j*width*.098,h*.65,n*depth*.511,width*.049,h*.105,.028).rotation.z=-.38
  }
 }
 if(k!==2)return
 let black=0x121824,chrome=0xb1c3d5,trim=0xf57814
 for(let n of [-1,1]){
  cube(p,black,0,.424,1.91*n,1.96,.166,.077)
  cube(p,black,0,.662,1.908*n,1.77,.213,.044)
  cube(p,chrome,0,.422,1.953*n,.423,.134,.016)
  cube(p,0x182739,0,1.202,1.127*n,1.705,.456,.021)
  cube(p,0x395470,0,1.36,1.141*n,1.69,.105,.011)
  cube(p,black,.897*n,1.21,0,.025,.525,.135)
  cube(p,0x102036,.902*n,1.009,0,.03,.071,2.26)
  cube(p,0x222733,.981*n,.509,0,.02,.138,1.77)
  cube(p,black,.981*n,.735,0,.012,.433,.014)
  cube(p,0xd76c10,.992*n,.918,0,.035,.038,3.74)
  cube(p,black,.166*n,.972,0,.193,.018,3.798)
  cube(p,black,.166*n,1.58,0,.193,.017,2.25)
  cube(p,black,1.004*n,1.056,-.895,.232,.106,.164)
  for(let j of [-1,1]){
   cube(p,j<0?white:red,.64*n,.682,1.935*j,.389,.117,.031)
   cube(p,trim,.881*n,1.225,j*1.091,.065,.51,.085)
   cube(p,black,.986*n,.829,.527*j+.28,.029,.056,.22)
   let rim=(x,col,d)=>bar(p,col,[n*x,.41,j*1.24],[n*(x+.014),.41,j*1.24],d,trimRod)
   rim(1.12,chrome,.568);rim(1.135,black,.482);rim(1.151,silver,.18)
   if(!style.lite)for(let t=0;t<3;t++)cube(p,chrome,n*1.157,.41,j*1.24,.016,.069,.509).rotation.x=t*Math.PI/3
  }
 }
}
// Each dented mesh is derived once from the shared original, never from a prior dent.
function dent(p,o){
 if(!!p.userData.crumpled===!!o.wreck)return
 p.userData.crumpled=!!o.wreck
 const [w,h,l]=B.objectBounds[o.k],long=o.k>=11
 p.children.forEach((part,j)=>{
  const original=templates[o.k].children[j].geometry
  if(!o.wreck){part.geometry.dispose();part.geometry=original;return}
  const geo=part.geometry=original.clone(),pos=geo.attributes.position
  for(let n=0;n<pos.count;n++){
   const x=pos.getX(n),y=pos.getY(n),z=pos.getZ(n)
   if(long){
    const f=y/(h*2)
    pos.setXYZ((y-h)*.85,.24+.13*Math.sin(f*9)+x*.14,z*.24+.23*Math.abs(f-.43))
   }else{
    const f=y/(2*h),u=x/w,t=z/l
    const fold=.78+.13*Math.sin(u*5+t*4)+.12*Math.cos(t*6)
    pos.setXYZ(x*(.82-.14*f)+w*f*.12,y*.54*fold,z*(.82-.13*f)+l*f*.09*Math.sin(u*5))
   }
  }
  pos.needsUpdate=true;geo.computeVertexNormals();geo.computeBoundingSphere()
 })
}
function placeProp(a,o,h,held,pose){
 dent(a,o)
 const [w,mid,l]=o.wreck?B.wreckSize(o):B.objectBounds[o.k]
 const g=B.sizeOf(h)
 a.rotation.set(0,0,0);a.scale.setScalar(1)
 if(!held){a.position.set(o.x,o.y,o.z);return}
 const forward=B.dir(h.facing??h.a)
 if(pose?.field){
  let grip=pose.i===0?pose.arms[1].hand:pose.weight
  const size=pose.i===4?Math.max(1,1.48*g/(2*(o.wreck?w:mid))):Math.min(2.6,(pose.i===0?.26:.39)*g/Math.max(w,mid,l))
  a.scale.setScalar(size);a.position.copy(grip);a.rotation.order='YXZ';a.rotation.y=-pose.yaw
  if(pose.i===4&&!o.wreck){
   a.rotation.z=Math.PI/2
   const off=new V(0,-mid*size,0).applyQuaternion(a.quaternion)
   a.position.add(off)
  }else a.position.y-=mid*size
 }else{
  const draw=.44*B.charge(h,'throw')
  a.position.set(h.x-forward.x*draw*g,h.y+(2.16+.5*draw)*g,h.z-forward.z*draw*g)
  if(o.k>=11&&!o.wreck){
   a.rotation.order='YXZ';a.rotation.y=-h.facing;a.rotation.z=Math.PI/2
   a.position.add(new V(0,-mid,0).applyQuaternion(a.quaternion))
  }
 }
}
function makeObj(o){
 if(!templates[o.k]){
  let model=new T.Group()
  buildModel(model,o.k===11?B.props[11].filter(b=>b.r<1):B.props[o.k]);detailing(model,o.k)
  if(o.k===11)for(let j=0;j<5;j++)mesh(model,leaves,[0x521b35,0x8b263d,0x681331,0xaf243b,0xc24147][j],.6*Math.sin(j*2.399),2.58+.265*j,.58*Math.cos(j*2.399),1.58,1.59,1.55)
  batch(model);templates[o.k]=model
 }
 let p=templates[o.k].clone()
 // Geometry is shared by the arena and projectiles. Highlight and fade remain local.
 for(let child of p.children)child.material=child.material.clone()
 shadeGroup(p,'metal');p.position.set(o.x,o.y||0,o.z);scene.add(p);return p
}
const previewDots=new T.InstancedMesh(new T.SphereGeometry(.5,8,6),new T.MeshBasicMaterial({color:0xffda46,transparent:true,opacity:.9,depthWrite:false}),16)
previewDots.frustumCulled=false;previewDots.visible=false;scene.add(previewDots)
const arcPoints=Array.from({length:16},()=>new V()),arcMatrix=new T.Matrix4()
function guide(s,view,active){
 previewDots.visible=active
 if(!active)return
 let count=previewDots.count=B.previewThrow(s,view,arcPoints)
 for(let i=0;i<count;i++){
  let d=(i===count-1?.16:.062)+i*.003
  arcMatrix.makeScale(d,d,d).setPosition(arcPoints[i]);previewDots.setMatrixAt(i,arcMatrix)
 }
 previewDots.instanceMatrix.needsUpdate=true
}
const contacts=new T.InstancedMesh(new T.PlaneGeometry(1,1),new T.MeshBasicMaterial({map:shadow,transparent:true,depthWrite:false}),192)
contacts.frustumCulled=false;scene.add(contacts)
const pad=new T.Object3D()
pad.rotation.x=-Math.PI/2
// Articulated street characters share four instanced draws. Local -Z is forward.
const crowdBatches=[new T.SphereGeometry(.5,9,6),new T.BoxGeometry(),new T.CylinderGeometry(.46,.5,1,9),new T.IcosahedronGeometry(.5,1)].map(geo=>{
 let mesh=new T.InstancedMesh(geo,new T.MeshStandardMaterial({roughness:.74}),B.streetNames.length*28)
 mesh.frustumCulled=false;mesh.instanceMatrix.setUsage(T.DynamicDrawUsage)
 mesh.receiveShadow=true;scene.add(mesh);return mesh
})
const citizens=[]
// One cached, camera-facing nameplate per pedestrian. Depth testing keeps props in front.
const nameplates=[],visibleNames=[],placedNames=[]
function makeNameplate(name){
 const w=name.includes(' ')?274:name.length===2?146:192,h=88
 const map=tex(w,h,c=>{
  c.beginPath();c.roundRect(3,3,w-6,68,17)
  c.fillStyle='rgba(7,13,25,.90)';c.fill()
  c.strokeStyle='rgba(207,231,255,.55)';c.lineWidth=2.6;c.stroke()
  c.beginPath();c.moveTo(w/2-10,72);c.lineTo(w/2,84);c.lineTo(w/2+10,72)
  c.fillStyle='#ffe177';c.fill()
  c.textAlign='center';c.textBaseline='middle';c.font='bold 45px "Malgun Gothic",system-ui,sans-serif'
  c.fillStyle='#fff';c.fillText(name,w/2,38,w-28)
 })
 const tag=new T.Sprite(new T.SpriteMaterial({map,transparent:true,fog:false,depthTest:true,depthWrite:false,sizeAttenuation:false}))
 tag.name=name;tag.visible=false;tag.renderOrder=3;scene.add(tag)
 return {tag,aspect:w/h,screen:new V()}
}
function drawNames(s,focusId){
 cam.updateMatrixWorld()
 visibleNames.length=placedNames.length=0
 for(const label of nameplates)if(label)label.tag.visible=false
 if(s.pre>0||s.win||s.cinematic)return
 for(const p of s.people){
  if(p.hp<=0)continue
  const distance=cam.position.distanceTo({x:p.x,y:1.6,z:p.z})
  if(distance>18)continue
  const label=nameplates[p.id]??=makeNameplate(p.name)
  const {tag,screen}=label
  tag.position.set(p.x,1.97+.016*Math.cos(p.u*9.06)+.009*distance,p.z)
  screen.copy(tag.position).project(cam)
  if(screen.z< -1||screen.z>1||Math.abs(screen.x)>1.02||Math.abs(screen.y)>1.03)continue
  label.distance=distance;label.focus=p.id===focusId;visibleNames.push(label)
 }
 visibleNames.sort((a,b)=>Number(b.focus)-Number(a.focus)||a.distance-b.distance)
 const tan=Math.tan(cam.fov*Math.PI/360)
 for(const label of visibleNames){
  const {tag,screen,distance,focus,aspect}=label
  const height=(focus?.046:.041)*B.clamp(1.22-distance*.035,.75,1)
  label.h=height;label.w=height*aspect/cam.aspect
  if(placedNames.some(q=>Math.abs(q.screen.x-screen.x)<q.w+label.w+.008&&Math.abs(q.screen.y-screen.y)<q.h+height))continue
  const path=B.sub(tag.position,cam.position)
  if(B.trace(s,cam.position,B.unit(path),cam.position.distanceTo(tag.position),'').type!=='none')continue
  tag.visible=true;tag.material.opacity=B.clamp((18-distance)/5,0,1)
  tag.material.color.setHex(focus?0xffdd69:0xffffff)
  tag.scale.set(2*tan*height*aspect,2*tan*height,1)
  placedNames.push(label)
 }
}
function streetCharacter(id){
 const root=new T.Group(),hips=group(root,0,.86,0),chest=group(hips,0,.06,0),head=group(chest,0,.66,-.025),limbs=[],parts=[]
 function piece(parent,j,c,x,y,z,w,h,d,rx=0,rz=0){
  let q=group(parent,x,y,z);q.scale.set(w,h,d);q.rotation.set(rx,0,rz);parts.push({j,q,c:new T.Color(c)})
 }
 const skin=[0xd6996b,0xffbf90,0xbb7450,0xf2b48a,0x9e6047][id%5],hair=[0x21192a,0x332537,0x583325,0x252032,0x462c24,0xce8863][id%6]
 const shirt=[0x28b9a5,0xffaa1b,0x4a8edc,0xc44e78,0x9561ec,0x60abc4,0xefeade,0x65b87b,0xe96037][id%9]
 const pants=[0x1a2135,0x343e58,0x243259,0x283241][id%4],shoe=id%2?0xebe9dc:0x272434,ice=0xf9f3e8
 const coat=new T.Color(shirt).multiplyScalar(.53),beanie=id%4===1,bag=id%3===1
 piece(hips,0,pants,0,.015,0,.36,.24,.29)
 piece(chest,2,shirt,0,.23,0,.397,.506,.308)
 piece(chest,0,shirt,0,.436,0,.462,.202,.308)
 piece(chest,2,coat,0,.004,0,.386,.077,.30)
 piece(chest,2,skin,0,.528,0,.137,.154,.152)
 piece(chest,0,coat,0,.47,.052,.354,.145,.297)
 piece(chest,1,ice,0,.36,-.151,.127,.04,.015)
 if(id%2)piece(chest,1,coat,0,.134,-.146,.23,.101,.026)
 if(bag){
  piece(chest,1,0x18263c,0,.29,.191,.315,.415,.151)
  piece(chest,1,0x395069,0,.214,.274,.276,.17,.052)
  piece(chest,1,0xffbb56,0,.226,.305,.092,.027,.012)
 }
 piece(head,0,skin,0,0,0,.269,.333,.282)
 piece(head,3,hair,0,.073,.019,.294,.238,.31)
 piece(head,0,hair,0,.006,.072,.275,.258,.21)
 piece(head,3,skin,0,-.028,-.136,.047,.064,.054)
 if(beanie){
  piece(head,0,coat,0,.125,.018,.307,.223,.32)
  piece(head,2,shirt,0,.088,0,.305,.07,.325)
 }else if(id%3===0)piece(head,0,hair,0,.065,.155,.164,.162,.162)
 else piece(head,3,hair,.061,.084,-.092,.195,.102,.12,0,-.27)
 for(let n of [-1,1]){
  piece(head,0,skin,.132*n,-.013,.007,.052,.092,.061)
  piece(head,0,0x201822,.051*n,.001,-.127,.025,.031,.019)
  piece(head,1,hair,.051*n,.03,-.129,.044,.012,.012,0,.1*n)
  if(bag)piece(chest,1,0x222634,.143*n,.322,-.108,.039,.367,.05,-.076,.09*n)
  let arm=group(chest,.22*n,.431,0),elbow=group(arm,0,-.282,0)
  piece(arm,0,shirt,0,-.034,0,.148,.19,.165)
  piece(arm,2,shirt,0,-.157,0,.132,.244,.133)
  piece(elbow,0,shirt,0,0,0,.124,.139,.133)
  piece(elbow,2,shirt,0,-.116,0,.111,.249,.124)
  piece(elbow,2,coat,0,-.234,0,.106,.041,.119)
  piece(elbow,0,skin,0,-.285,0,.093,.14,.121)
  let hip=group(hips,.094*n,0,0),knee=group(hip,0,-.397,0),ankle=group(knee,0,-.39,0)
  piece(hip,2,pants,0,-.19,0,.17,.414,.208)
  piece(knee,0,pants,0,.004,0,.157,.17,.181)
  piece(knee,2,pants,0,-.166,0,.13,.364,.15)
  piece(ankle,0,shoe,0,.014,-.039,.154,.138,.28)
  piece(ankle,1,ice,0,-.026,-.046,.145,.05,.254)
  piece(ankle,1,shirt,0,.05,-.105,.115,.029,.074)
  limbs.push({n,arm,elbow,hip,knee,ankle})
 }
 return {root,hips,chest,head,limbs,parts}
}
function drawStreet(s,focus){
 let counts=[0,0,0,0]
 for(let p of s.people){
  let down=p.hp<=0,age=down?Math.max(0,s.t-p.fell):0
  if(age>4.4||Math.abs(p.x-focus.x)>46||Math.abs(p.z-focus.z)>46)continue
  let {root,hips,chest,head,limbs,parts}=citizens[p.id]??=streetCharacter(p.id)
  let still=down,phase=p.u*(p.id<=10?1:-1)*4.53
  let swing=still?0:Math.sin(phase),f=Math.min(1,age/.77),drop=f*f*(3-2*f)
  root.position.set(p.x,.012-Math.max(0,age-3.6)*.64,p.z);root.rotation.y=-p.a
  hips.position.y=.867-.69*drop-(still?0:.031*Math.cos(2*phase))-.09*Math.sin(f*Math.PI)
  hips.rotation.set(0,0,-1.52*drop)
  let flinch=still?0:Math.max(0,1-(p.recoil?.age??1)*3.5)
   chest.rotation.set(still?-.095+.07*drop:-.074+.44*flinch,-.12*swing,.036*swing+.16*Math.sin(f*Math.PI))
  head.rotation.set(still?-.105:.049,-.085*swing,.06*swing)
  for(let {n,arm,elbow,hip,knee,ankle} of limbs){
   let v=n*swing,k=still?0:Math.max(0,-Math.cos(phase)*n)
   arm.rotation.set(-.39*v-.095+drop*.54,0,n*(.105+.22*drop))
   elbow.rotation.x=still?.19:.33-.13*v
   hip.rotation.x=.405*v+.23*k+.43*drop
   knee.rotation.x=-.071-.62*k-.68*drop
   ankle.rotation.x=-hip.rotation.x-knee.rotation.x-.20*k
  }
  root.updateMatrixWorld(true)
  for(let {j,q,c} of parts){
   let mesh=crowdBatches[j],i=counts[j]++
   mesh.setMatrixAt(i,q.matrixWorld);mesh.setColorAt(i,c)
  }
 }
 crowdBatches.forEach((mesh,j)=>{mesh.count=counts[j];mesh.instanceMatrix.needsUpdate=true;if(mesh.instanceColor)mesh.instanceColor.needsUpdate=true})
}
function groundObjects(s){
 let count=0
 for(let o of s.objects){
  if(o.used||s.h.held===o.id)continue
  pad.position.set(o.x,o.y+.032,o.z)
  let [w,,d]=o.wreck?B.wreckSize(o):B.objectBounds[o.k];pad.scale.set(w*3.24,d*3.24,1)
  pad.updateMatrix();contacts.setMatrixAt(count++,pad.matrix)
 }
 for(let p of s.people)if(p.hp>0||s.t-p.fell<4.12){
  pad.position.set(p.x,.031,p.z);pad.scale.set(p.hp?.92:1.84,p.hp?.64:1,1)
  pad.updateMatrix();contacts.setMatrixAt(count++,pad.matrix)
 }
 contacts.count=count;contacts.instanceMatrix.needsUpdate=true
}
let body=group(scene),torso=group(body,0,.91,0),skin=[0xe79c67,0x995434,0xffc49c][style.skin],kit=[0x1356ed,0x00816b,0x7437dd,0xba3628][style.kit],hair=0x0b1220
const jersey=new T.Color(kit).multiplyScalar(.41).getHex(),band=new T.Color(kit).lerp(new T.Color(0x75e5ff),.36).getHex()
function form(p,c,profile,sides=24){
let vv=[],ii=[]
profile.forEach(([y,w,d,z=0],j)=>{for(let k=0;k<sides;k++){
const u=2*Math.PI*k/sides;vv.push(Math.cos(u)*w,y,Math.sin(u)*d+z)
if(j){let a=(j-1)*sides+k,b=(j-1)*sides+(k+1)%sides;ii.push(a,a+sides,b,b,a+sides,b+sides)}
}})
let geo=new T.BufferGeometry();geo.setAttribute('position',new T.Float32BufferAttribute(vv,3));geo.setIndex(ii);geo.computeVertexNormals()
let o=new T.Mesh(geo,mat(c));p.add(o);return o}
let spine=group(torso)
let chest=form(spine,kit,[[.025,.235,.158],[.17,.225,.155],[.3,.286,.184],[.446,.359,.218],[.543,.365,.189],[.616,.234,.151],[.648,.124,.123]])
form(spine,jersey,[[-.063,.236,.162],[.016,.247,.16],[.21,.227,.156],[.28,.256,.175]])
let back=group(spine),lats=[]
const neck=bar(torso,skin,[0,.58,0],[0,.788,-.02],.245)
form(body,dark,[[.75,.253,.196],[.86,.269,.192],[.947,.241,.168]])
bar(body,jersey,[0,.9,0],[0,.97,0],.48).scale.z=.339
for(let n of [-1,1]){
// The same fan of muscle stays attached from the lumbar region to the upper arm.
// Blend two flexed shapes across the rib cage, keeping the inner seam anchored.
const joint=group(back,0,0,0),lat=group(joint)
const rows=18,cols=24,faces=[],colors=[]
const cloth=new T.Color(kit),edge=new T.Color(band),seam=new T.Color(jersey)
function latShape(beat){
 const xyz=[]
 for(let r=0;r<=rows;r++){
  const u=r/rows,s=Math.sin(u*Math.PI),w=Math.pow(s,.62)
  for(let j=0;j<cols;j++){
   const a=j/cols*Math.PI*2,v=.5+.5*Math.cos(a),rear=Math.sin(a)
   const origin=.103-.044*s+.082*u*u
   const outer=.11+.176*u+.158*w*(.56+.66*u)
   const x=origin+(outer-origin)*v
   const pin=v*(.18+.93*u)*Math.pow(s,.45)
   const y=.086+.48*u+.045*v*s
   const z=.086+.053*s+.02*u+rear*(.01+.085*w)*(.84+.16*v)
   const flex=beat===0?0:pin
   const fan=beat>0?.245:.119
   xyz.push(n*(x+flex*fan),y+flex*(beat>0?.275:-.16),z+flex*(beat>0?.11:.196)+rear*flex*.018)
   if(!beat){
    const color=cloth.clone().lerp(seam,.15+.24*(1-v)+.11*Math.cos(15*u-4*v))
    if(j===2||j===3)color.lerp(edge,j===2?.78:.35)
    if(j===6)color.lerp(seam,.38)
    colors.push(color.r,color.g,color.b)
    if(r){
     let b=(r-1)*cols+j,c=(r-1)*cols+(j+1)%cols
     if(n>0)faces.push(b,b+cols,c,c,b+cols,c+cols)
     else faces.push(b,c,b+cols,c,c+cols,b+cols)
    }
   }
  }
 }
 const geo=new T.BufferGeometry()
 geo.setAttribute('position',new T.Float32BufferAttribute(xyz,3));geo.setIndex(faces);geo.computeVertexNormals()
 return geo
}
const muscle=latShape(0),high=latShape(1),low=latShape(-1)
muscle.setAttribute('color',new T.Float32BufferAttribute(colors,3))
for(const key of ['position','normal'])muscle.morphAttributes[key]=[high.attributes[key],low.attributes[key]]
const blade=new T.Mesh(muscle,new T.MeshStandardMaterial({vertexColors:true,roughness:.63,metalness:.04}))
lat.add(blade);lats.push({joint,lat,blade,n})
ball(back,jersey,.142*n,.435,-.095,.378,.298,.25)
bar(back,band,[n*.275,.567,.128],[n*.187,.626,-.125],.042)
bar(back,jersey,[n*.292,.496,.128],[n*.12,.281,.179],.041)
bar(back,band,[n*.283,.503,.143],[n*.111,.294,.19],.014)
bar(back,white,[n*.317,.525,.118],[n*.232,.612,-.109],.025)

}
const logoTex=tex(256,236,(c,w,h)=>{c.fillStyle='#eefbff';c.textAlign='center';c.font='italic 46px Impact';c.fillText('GATTI',128,57);c.font='italic 136px Impact';c.fillText('01',128,188);c.fillStyle='#5af4ff';c.fillRect(70,204,116,8)})
plane(spine,logoTex,0,.403,.24,.286,.272)
const collar=group(spine)
bar(collar,jersey,[0,.604,0],[0,.652,0],.344).scale.z=.313
bar(collar,band,[0,.641,0],[0,.656,0],.338).scale.z=.312
for(let n of [-1,1]){
 bar(collar,band,[n*.135,.602,.106],[n*.26,.528,.16],.022)
 bar(collar,white,[n*.16,.606,.102],[n*.286,.536,.142],.012)
 bar(collar,band,[n*.222,.05,.075],[n*.237,.217,.102],.018)
}
batch(collar)
let head=group(torso,0,.849,-.048)
form(head,skin,[[-.204,.071,.094,-.037],[-.161,.135,.143,-.025],[-.063,.174,.18,-.004],[.05,.18,.183],[.135,.152,.147],[.163,.05,.085]])
ball(head,hair,0,.09,.021,.4,.32,.395)
ball(head,hair,0,.013,.096,.337,.24,.205)
bar(head,white,[0,.046,0],[0,.119,0],.413);bar(head,band,[0,.091,0],[0,.106,0],.415)
for(let j=-4;j<=4;j++){let x=.035*j
bar(head,hair,[x,.147,-.06],[x+.045*Math.sign(j||1)-.022,.273+.044*Math.cos(j*2.1),.025+.043*Math.sin(j)],.112,cone)
bar(head,hair,[x,.175,.103],[x-.05,.218+.043*Math.sin(j),.209],.095,cone)}
for(let n of [-1,1]){
ball(head,0x542d38,n*.181,-.016,0,.065,.086,.049)
ball(head,skin,n*.176,-.017,0,.073,.111,.063)
let eye=group(head,n*.076,-.012,-.166);eye.rotation.y=-n*.3
ball(eye,white,0,0,0,.093,.042,.017);ball(eye,hair,-n*.01,0,-.01,.031,.04,.015)
cube(eye,hair,0,.021,-.01,.111,.023,.022).rotation.z=n*.235
ball(eye,white,-n*.016,.008,-.018,.011,.013,.009)
bar(eye,0x321c24,[-.045,-.014,-.01],[.04,-.014,-.01],.006)
bar(head,hair,[n*.175,.069,-.062],[n*.164,-.021,-.062],.038,cone)}
ball(head,skin,0,-.056,-.187,.042,.061,.054)
for(let i=-3;i<=3;i++){
 let x=i*.041,y=.206-Math.abs(i)*.009
 bar(head,i%2?0x172337:0x202e4b,[x,.127,.108],[x+.047,y+.05,.159],.083,cone)
}
bar(head,0x132138,[0,.064,0],[0,.074,0],.418)
cube(head,hair,0,-.113,-.165,.125,.038,.027);cube(head,white,0,-.111,-.181,.104,.021,.012)
batch(head)
const knot=group(head,0,.079,.193)
ball(knot,white,0,0,0,.083,.078,.078)
let ties=[]
for(let j of [-1,1]){let tail=group(head,0,.079,.195);cube(tail,white,0,0,.115,.058,.021,.24);tail.rotation.y=j*.56;tail.rotation.x=.28;ties.push(tail)}
let limbs=[-1,1].map(n=>{
let arm=group(torso,n*.34,.544,0),fore=group(arm,0,-.357,0),leg=group(body,n*.146,.85,0),calf=group(leg,0,-.387,0)
let cap=group(arm)
ball(cap,skin,0,-.052,0,.253,.267,.274)
form(arm,skin,[[-.391,.069,.076],[-.31,.08,.088],[-.226,.099,.118],[-.143,.103,.114],[-.062,.095,.093]])
ball(arm,skin,0,-.202,-.049,.17,.219,.151)
ball(arm,skin,n*.015,-.177,.041,.174,.221,.142)
bar(cap,jersey,[0,-.075,0],[0,-.109,0],.251)
bar(cap,band,[0,-.094,0],[0,-.102,0],.255)
ball(fore,skin,0,0,0,.154,.152,.157)
form(fore,skin,[[-.315,.058,.058],[-.198,.072,.072],[-.111,.091,.098],[-.056,.089,.094],[0,.071,.073]])
bar(fore,jersey,[0,-.195,0],[0,-.286,0],.162)
bar(fore,white,[0,-.204,0],[0,-.217,0],.165);bar(fore,band,[0,-.254,0],[0,-.268,0],.166)
ball(fore,skin,0,-.328,0,.147,.163,.162);ball(fore,skin,-n*.048,-.31,-.058,.073,.092,.089)
for(let j=0;j<4;j++)ball(fore,skin,n*(j-1.5)*.031,-.369,-.032,.04,.068,.068)
cube(fore,band,0,-.24,.082,.066,.036,.008)
form(leg,dark,[[-.362,.124,.139],[-.215,.141,.161],[-.07,.147,.17],[.025,.121,.144]])
bar(leg,kit,[0,-.337,0],[0,-.361,0],.281);cube(leg,band,n*.134,-.18,0,.021,.3,.042)
ball(calf,skin,0,0,0,.19,.193,.203)
form(calf,skin,[[-.345,.067,.066],[-.211,.079,.079],[-.124,.092,.112,.022],[-.037,.086,.093],[.034,.09,.094]])
bar(calf,white,[0,-.202,0],[0,-.366,0],.164);bar(calf,kit,[0,-.227,0],[0,-.25,0],.167)
let shoe=group(calf,0,-.366,0)
ball(shoe,jersey,0,-.032,.046,.221,.119,.197)
bar(shoe,band,[n*.1,.007,.045],[n*.096,.018,-.112],.028)
ball(shoe,kit,0,-.005,-.057,.216,.181,.344);ball(shoe,white,0,-.058,-.066,.224,.079,.375)
for(let j=0;j<3;j++)cube(shoe,white,0,.057-j*.008,-.068-j*.036,.136,.018,.018)
calf.remove(shoe);batch(shoe);batch(calf);batch(fore)
let shinMesh=calf.children[0];calf.add(shoe)
leg.remove(calf);batch(leg);let thighMesh=leg.children[0];leg.add(calf);arm.remove(fore,cap);batch(cap);batch(arm);let upperMesh=arm.children[0];arm.add(fore,cap)
return{arm,leg,fore,n,calf,shoe,cap,upperMesh,thighMesh,shinMesh}})
shadeGroup(body,"skin")
// Two-link leg solution. The supporting foot travels backwards at ground speed.
// During recovery the heel lifts, the knee leads and the foot rolls into contact.
const down=new V(0,-1,0),targetFoot=new V(),bend=new V(),thigh=new V(),shin=new V()
const qShin=new T.Quaternion(),qToe=new T.Quaternion(),toeEuler=new T.Euler()
function plant(leg,calf,shoe,n,h,pace,cycle,hip){
let phase=(cycle+(n>0?0:.5))%1,stance=.34,u=Math.max(0,(phase-stance)/(1-stance))
let swing=Math.sin(Math.PI*u),lift=swing*swing
let along=phase<stance?1.94*(stance/2-phase):1.94*(stance*(u*u*(3-2*u)-.5)-.60*u*(1-u)*(1-2*u))
let forward=h.advance||0,side=h.side||0
let x=pace*(side*along*.64+n*.04*lift),z=-pace*forward*along
let roll=pace*(.24*Math.sin(2*Math.PI*u)-.10*swing)
let y=.099+pace*.158*lift+Math.max(0,-roll)*.17
targetFoot.set(x,y-hip,z)
let reach=Math.min(.7529,targetFoot.length()),a=.387,b=.366
targetFoot.normalize()
let d=(a*a-b*b+reach*reach)/(2*reach)
bend.set(.13*n+.16*side,0,-1)
bend.addScaledVector(targetFoot,-bend.dot(targetFoot)).normalize()
thigh.copy(targetFoot).multiplyScalar(d).addScaledVector(bend,Math.sqrt(Math.max(0,a*a-d*d)))
shin.copy(targetFoot).multiplyScalar(reach).sub(thigh).normalize()
leg.quaternion.setFromUnitVectors(down,thigh.normalize())
qShin.setFromUnitVectors(down,shin)
calf.quaternion.copy(leg.quaternion).invert().multiply(qShin)
qToe.setFromEuler(toeEuler.set(roll,-n*.07-side*pace*.25,0,'YXZ'))
shoe.quaternion.copy(qShin).invert().multiply(qToe)
}
// Solve both hands against the same world-space line used by the hit test.
// The elbows bend outward, independent of torso sway, stride or flight.
function aimClap(h,weight){
 const f=new V().copy(B.vector(h.strikeYaw,h.strikePitch))
 const side=new V(Math.cos(h.strikeYaw),0,Math.sin(h.strikeYaw))
 const up=side.clone().cross(f)
 const origin=new V().copy(B.muzzle(h,true))
 const g=B.sizeOf(h),gap=.058*g*limbs[0].upperMesh.scale.x
 let reach=.62*g
 for(let {arm,n} of limbs){
  const offset=arm.getWorldPosition(new V()).sub(origin).addScaledVector(side,-n*gap)
  const along=offset.dot(f),perp=offset.lengthSq()-along*along
  reach=Math.min(reach,along+Math.sqrt(Math.max(0,(.677*g)**2-perp)))
 }
 const meeting=origin.addScaledVector(f,Math.max(.09,reach))
 for(let {arm,fore,n} of limbs){
  let start=arm.getWorldPosition(new V()),hand=meeting.clone().addScaledVector(side,n*gap)
  let pole=side.clone().multiplyScalar(n*.96).addScaledVector(up,-.72)
  let elbow=B.joint(start,hand,pole,.357*g,.328*g)
  let oldArm=arm.quaternion.clone(),oldFore=fore.quaternion.clone()
  aimBone(arm,start,elbow);aimBone(fore,elbow,hand)
  arm.quaternion.slerp(oldArm,1-weight);fore.quaternion.slerp(oldFore,1-weight)
 }
}
// Work in the athlete's local frame, then solve the wrist targets after the rib cage rotates.
function throwRig(h,prop,o){
 const c=h.casts.throw,release=h.held<0,rank=release?h.tossKind:o.k
 const spear=B.spear(rank),one=spear||rank===0||rank===4||rank===5
 const g=B.sizeOf(h),ease=x=>(x=B.clamp(x,0,1),x*x*(3-2*x))
 const through=release?1-(h.motions.throw||0)/.38:0
 const wind=release?1:c?Math.min(1,.28+.65*Math.max(0,1-c.left/c.total)+.38*c.held/c.full):0
 const fire=release?1:c?.released?ease(1-c.left/Math.max(1,c.swing)):0
 const follow=ease(through/.56),blend=release?1-ease((through-.42)/.58):1
 const load=wind*(1-fire),pitch=B.clamp(release?h.tossPitch:h.pitch||0,-1.22,1.22)
 const arc=new V(0,Math.sin(pitch),-Math.cos(pitch))
 const centre=new V(0,1.43,0)
 torso.rotation.y+=((one?.76:.24)*load-(one?.58:.22)*fire)*blend
 torso.rotation.x+=(.17*load-(.18+.26*follow)*fire)*blend
 torso.rotation.z+=(one?-.13*load+.21*fire:.025*load)*blend
 const side=one?.47:0
 let grip=new V(side,one?1.68:2.015,one?-.08:-.13)
 grip.lerp(new V(side+.08,one?1.68:1.96,one?.54:.39),load)
 const extended=centre.clone().addScaledVector(arc,.61)
 extended.x=one?.23:0;extended.y+=one?.11:.25
 grip.lerp(extended,fire)
 grip.lerp(new V(one?-.14:0,1.04,-.48),follow)
 let palm
 for(let {arm,fore,n} of limbs){
  const a=arm.getWorldPosition(new V()),start=arm.quaternion.clone(),old=fore.quaternion.clone()
  let hand=grip.clone()
  if(!one)hand.x=n*.275
  else if(n<0)hand.set(-.43-.12*fire,1.06+.41*load,-.27-.34*load+.45*fire)
  body.localToWorld(hand)
  let v=hand.sub(a),len=Math.min(v.length(),.684*g)
  hand=v.normalize().multiplyScalar(len).add(a)
  const pole=new V(n*.86,one&&n>0?.06:-.68,.64).applyQuaternion(body.quaternion)
  const elbow=B.joint(a,hand,pole,.357*g,.328*g)
  aimBone(arm,a,elbow);aimBone(fore,elbow,hand)
  arm.quaternion.slerp(start,1-blend);fore.quaternion.slerp(old,1-blend)
  if(n>0)palm=hand
 }
 if(release)return
 const [w,mid,l]=o.wreck?B.wreckSize(o):B.objectBounds[o.k]
 const scale=Math.min(1,Math.max(.35,(one?.43:.92)*g/Math.max(w,mid,l)))
 prop.scale.setScalar(spear?1:scale)
 prop.position.copy(one?palm:body.localToWorld(grip))
 if(spear){
  const axis=new V(0,Math.sin(pitch+.12*load),-Math.cos(pitch+.12*load)).applyQuaternion(body.quaternion)
  const upright=rank>=11&&!o.wreck
  prop.quaternion.setFromUnitVectors(upright?new V(0,1,0):new V(1,0,0),axis)
  prop.position.add(new V(0,-mid,0).applyQuaternion(prop.quaternion)).addScaledVector(axis,.10*g)
 }else{
  prop.rotation.set(-.26*load+.32*fire,-h.facing,one?.17*load:0,'YXZ')
  prop.position.add(new V(0,(one?-mid:.015)*scale,0).applyQuaternion(prop.quaternion))
 }
}
function pose(h,ex,act,t){
let flight=B.flight(h),flying=flight.open,flap=flight.phase,airborne=h.air>0
const size=B.build(h),stroke=Math.sin(flap-.18)+.12*Math.sin(2*flap)
for(let {joint,blade,n} of lats){
 const sweep=B.clamp(.5+.49*stroke,0,1)
 blade.morphTargetInfluences[0]=flying*sweep
 blade.morphTargetInfluences[1]=flying*(1-sweep)
 joint.rotation.set(-.036*flying*Math.cos(flap),-n*.058*flying,n*.039*flying*stroke,'YXZ')
}
let grounded=!airborne&&(h.y<.025||h.onRoof)&&!ex
let pace=grounded?(h.pace||0):0,cycle=((h.stride||0)/(1.94*B.sizeOf(h)))%1,wave=2*Math.PI*cycle
let stride=Math.cos(wave+.52)*pace,breath=Math.sin(t*3.55)*.012
const spring=ex||airborne?0:(h.burst||0)/.42,load=grounded?Math.pow(h.jump||0,.75):0
 const absorb=grounded&&h.impact?Math.sin(Math.PI*(h.impact/.32)**1.8)*h.weight:0
 const crouch=Math.max(load,absorb),drive=(h.launch||0)*spring
 let bob=pace*(-.086-.023*Math.cos(2*wave-1.7))-.32*crouch
let wind=B.charge(h,'clap'),toss=B.charge(h,'throw')
let clap=ex?0:Math.min(1,(h.motions.clap||0)/.25)
clap=clap*clap*(3-2*clap)
body.position.y+=bob*B.sizeOf(h)
torso.position.set(.021*pace*Math.sin(wave+.5),.91+breath-flying*.031*Math.sin(flap-.97),0)
torso.rotation.set(-.056-.12*pace-.11*act-flying*(.24+.038*Math.cos(flap))+.125*wind+.12*toss,.105*stride*(h.advance||0)*(1-wind),-.04*pace*Math.sin(wave)-.058*(h.side||0)*pace,'YXZ')
torso.rotation.x+=-.58*crouch+.22*drive
 torso.position.z+=.086*crouch
 if(clap){
  torso.rotation.x+=(Math.max(-.13,(h.strikePitch||0)*.31)-torso.rotation.x)*clap
 torso.rotation.y*=1-clap;torso.rotation.z*=1-clap
}
head.rotation.x=.026+breath*2+.09*pace;head.rotation.y=-torso.rotation.y*.48
ties.forEach((o,i)=>{o.rotation.x=.32+.21*Math.sin(t*7+i*1.8)-.36*pace;o.rotation.y=(i?-1:1)*.52+.22*Math.sin(t*5+i)})
let arms=size.arms
spine.scale.x=size.width;spine.scale.z=size.depth;back.scale.x=1
for(let {arm,fore,leg,n,calf,shoe,cap,upperMesh,thighMesh,shinMesh} of limbs){
 arm.position.x=n*(ex?B.liftPose(h).spread:size.spread)
 cap.scale.set(size.deltoid,1+.055*size.shoulders,size.deltoid)
 upperMesh.scale.x=upperMesh.scale.z=size.arm
 for(let piece of fore.children)if(piece.geometry!==weltShape)piece.scale.x=piece.scale.z=1+(size.arm-1)*.77
 let phase=stride*n*((h.advance||0)+.38*Math.abs(h.side||0))
let growthLeg=size.thigh
thighMesh.scale.x=thighMesh.scale.z=shinMesh.scale.x=shinMesh.scale.z=growthLeg
leg.position.x=n*size.hips
if(ex)continue
if(grounded)plant(leg,calf,shoe,n,h,pace,cycle,.85+bob)
else{
leg.rotation.set(h.y>.05?.45*n:0,0,.07*n)
calf.rotation.set(-.08-(h.y>.05?.53:0),0,0)
shoe.rotation.set(0,0,0)
}
arm.rotation.order='ZXY';arm.rotation.x=-.14-.59*phase+act*1.59+(h.held>=0?2.4:0)
arm.rotation.z=n*(.18+.045*arms)
arm.rotation.y=n*.097
fore.rotation.set(.4+.52*pace+.11*phase-.3*clap,0,-n*.12)
if(airborne){
leg.rotation.x=-.28+n*.12;calf.rotation.x=-1.01+n*.09
if(h.held<0&&!h.motions.throw){
arm.rotation.x=.08;arm.rotation.y=n*.12;arm.rotation.z=n*(.08+.025*arms)
fore.rotation.x=1.42;fore.rotation.z=-n*.53
}
}
if(wind){
arm.rotation.x+=(1.01+(h.tilt||0)*.79-arm.rotation.x)*wind
arm.rotation.z+=n*.94*wind
fore.rotation.x+=(.48-fore.rotation.x)*wind
}
if(!airborne&&!ex){
  if(!grounded){
   const rise=B.clamp((h.v+3)/9,0,1)
   const high=n>0?rise:1-rise
   leg.rotation.set(-.38+1.46*high+.31*drive,0,n*.12)
   calf.rotation.x=-.62-.81*high+.36*drive;shoe.rotation.x=.21-.39*rise
  }
  if(h.held<0&&!h.motions.throw&&!h.casts.clap){
   arm.rotation.x+=-1.08*load+.84*absorb+2.65*drive
   arm.rotation.z+=n*(.31*crouch+.22*drive)
   fore.rotation.x+=.17*load+.32*drive
   if(!grounded)arm.rotation.x+=n*.42*(1-drive)
  }
 }
}
if(clap)aimClap(h,clap)
}
// Translucent wings share one drawn membrane and vein atlas.
const wingArt=tex(512,192,(c,w,h)=>{
 let g=c.createLinearGradient(0,0,414,192)
 for(let [a,col] of [[0,'#a6efff77'],[.32,'#f2fcffbd'],[.48,'#85d2ff69'],[.69,'#c9c5ffb0'],[1,'#a7fff9a6']])g.addColorStop(a,col)
 c.beginPath();c.moveTo(8,48);c.bezierCurveTo(98,6,402,-8,491,69);c.bezierCurveTo(550,143,368,196,257,170);c.bezierCurveTo(140,152,76,89,8,48);c.closePath()
 c.fillStyle=g;c.fill();c.lineWidth=6;c.strokeStyle='#c5f9ff';c.stroke();c.clip()
 function vein(x,y,u,v,b,d){c.beginPath();c.moveTo(x,y);c.quadraticCurveTo(u,v,b,d);c.stroke()}
 c.lineWidth=3;c.strokeStyle='#e3fbfff0';vein(0,46,367,-5,517,92);vein(8,48,240,58,498,117);vein(8,48,230,84,425,180)
 c.strokeStyle='#405889a6';c.lineWidth=2;vein(6,50,224,69,472,136);vein(5,46,154,116,326,188)
 for(let i=0;i<8;i++){let x=53+i*50;vein(x,5,x-8,46,x+20,64+i*4);vein(x+20,64+i*4,x+54,124,x+96,189)}
 for(let i=0;i<18;i++){c.fillStyle='#f2ffffb0';c.fillRect(20+i*26,29+Math.sin(i*.56)*11,11,2)}
})
const wingMat=new T.MeshBasicMaterial({map:wingArt,transparent:true,side:T.DoubleSide,depthWrite:false,opacity:.91})
wingMat.forceSinglePass=true
const shellColors=[0xda1034,0xff6904,0x8b22f1,0x00be96]
function insect(){
 let p=group(scene),core=group(p),w=[],shellColor=shellColors[style.wing]
 ball(core,0x20203a,0,.004,0,.309,.334,.46)
 ball(core,0x21172b,0,.025,-.23,.305,.26,.24)
 bar(core,0xf0ccb0,[0,0,-.28],[0,-.013,-.85],.033,cone)
 bar(core,dark,[0,0,-.28],[0,-.002,-.43],.055)
 for(let n of [-1,1]){
  ball(core,0x520922,.117*n,.053,-.281,.184,.192,.168)
  ball(core,red,.122*n,.061,-.305,.158,.169,.17)
  ball(core,white,.135*n,.105,-.361,.048,.044,.042)
  ball(core,0xff8a54,.171*n,.055,-.364,.028,.026,.023)
  bar(core,dark,[.05*n,.1,-.28],[.183*n,.254,-.428],.019)
  bar(core,0x7185a7,[.183*n,.254,-.428],[.242*n,.29,-.57],.013)
  for(let i=-1;i<=1;i++){
   let a=[(.33+.05*i)*n,-.04,.34*i],b=[(.42+.12*i)*n,-.43,.61*i]
   bar(core,dark,[0,0,0],a,.037);bar(core,dark,a,b,.031)
   for(let k of [.12,.69])bar(core,0xd1e2e9,a.map((v,j)=>v+(b[j]-v)*k),a.map((v,j)=>v+(b[j]-v)*(k+.09)),.032)
   bar(core,dark,b,[b[0]+n*.12,-.46,b[2]-.03],.019)
   ball(core,0x627295,...a,.051,.052,.052)
  }
  for(let k=0;k<3;k++)bar(core,k===1?shellColor:0xd6e4ff,[n*.023,.162,-.101+k*.075],[n*.128,.076,-.056+k*.075],.023)
  let f=group(p,0,.12,.02),wing=new T.Mesh(new T.PlaneGeometry(1.08,.425),wingMat)
  wing.rotation.order='YXZ';wing.rotation.x=-Math.PI/2;wing.rotation.y=-n*.38
  wing.scale.x=n;wing.position.set(n*.496,.004,.247);f.add(wing);w.push(f)
 }
 batch(core);shadeGroup(core,'insect')
 let sac=group(p,0,0,.142)
 ball(sac,shellColor,0,0,.242,.301,.31,.573)
 for(let z of [.065,.176,.301,.424]){
  let r=.31*Math.sqrt(1-((z-.242)/.292)**2)
  bar(sac,dark,[0,0,z-.017],[0,0,z+.017],r+.009)
  bar(sac,0x939cba,[0,0,z-.016],[0,0,z-.009],r+.014)
 }
 for(let n of [-1,1])for(let j=0;j<3;j++)ball(sac,0xffc9ac,n*.076,.13-j*.013,.14+j*.102,.032,.014,.057)
 bar(sac,dark,[0,0,.453],[0,-.017,.609],.126,cone)
 batch(sac);shadeGroup(sac,'insect')
 return{p,w,sac}
}
let bugs=[insect()],sh=plane(scene,shadow,0,.035,0,1.65,1.65,true),shots=[],fx=[],last=0,clock=0
let rings=[],kick=0,seen=-1,blink=0
const ringGeo=new T.RingGeometry(.91,1,48),flareGeo=new T.RingGeometry(.982,1,48)
function shock(e,y,c,r,up=false){
let o=new T.Mesh(up?flareGeo:ringGeo,new T.MeshBasicMaterial({color:c,transparent:true,depthWrite:false,side:T.DoubleSide,blending:T.AdditiveBlending}))
scene.add(o);o.position.set(e.x,y,e.z);if(up)o.rotation.x=-Math.PI/2;else o.quaternion.copy(cam.quaternion);o.scale.setScalar(.01)
rings.push({o,life:.35,t:.35,r})}
// Reuse four billow textures. Moving particles cool from a bright core to smoke.
const fireClouds=[
 ['#ffffff','#fff6ad','#ffba28','#ff5000bb','#ff310000'],
 ['#fff28d','#ffb522','#ff5b0c','#ff291088','#dd210000'],
 ['#ff9736','#ee4210','#a92e19','#5e242690','#3b232300'],
 ['#665562bb','#503e50be','#36293999','#2b243344','#2b243300']
].map((palette,n)=>{
 const map=tex(128,128,c=>{
  const g=c.createRadialGradient(64,64,1,64,64,63)
  palette.forEach((color,i)=>g.addColorStop([0,.21,.45,.71,1][i],color))
  c.fillStyle=g;c.fillRect(0,0,128,128)
  const pixels=c.getImageData(0,0,128,128)
  for(let i=0;i<128*128;i++){
   const x=i%128-64,y=(i>>7)-64,a=Math.atan2(y,x),d=Math.hypot(x,y)
   const edge=50+5*Math.sin(5*a+n)+4*Math.sin(9*a)+2*Math.cos(14*a+n)+Math.sin(x*.5+y*.4)
   pixels.data[i*4+3]*=Math.min(1,Math.max(0,(edge-d)*.08))
  }
  c.putImageData(pixels,0,0)
 })
 return new T.SpriteMaterial({map,transparent:true,depthWrite:false,blending:n===0?T.AdditiveBlending:T.NormalBlending})
})
function drumBurst(e){
 const hot=0xffb328,r=e.radius||B.blastRadius
 shock(e,e.y,0xff6a12,r*.8)
 shock(e,e.y,hot,r,true)
 const glow=new T.Sprite(new T.SpriteMaterial({map:art.halo,color:0xff8023,transparent:true,depthWrite:false,blending:T.AdditiveBlending}))
 glow.position.set(e.x,e.y,e.z);glow.scale.setScalar(.1);scene.add(glow)
 rings.push({o:glow,t:.44,life:.44,r:r*2.45})
 for(let j=0;j<(style.lite?7:13);j++){
  const a=j*2.4,v=new V(Math.cos(a),.3+Math.random(),Math.sin(a)).multiplyScalar(j===0?0:2.7+Math.random()*3.2)
  const o=new T.Sprite(fireClouds[0]);o.position.set(e.x,e.y,e.z);o.renderOrder=j===0?4:2;scene.add(o)
  const life=.42+Math.random()*.26
  fx.push({o,v,t:life,life,core:j===0,fire:j===0?2.45:1.2+Math.random()*1.05})
 }
 for(let i=0;i<(style.lite?16:34);i++){
  const v=new V(Math.random()-.5,Math.random()-.24,Math.random()-.5).normalize().multiplyScalar(6+Math.random()*10)
  const o=cube(scene,i%3?'!#ff9916':'!#fff7c2',e.x,e.y,e.z,.026,.026,.16+Math.random()*.35)
  o.scale.x=o.scale.y=.044;o.scale.z*=1.8;o.lookAt(o.position.clone().add(v));fx.push({o,v,t:.24+Math.random()*.4})
 }
}
function fxAt(e,h,m,human,observe){
 if(e.type==='lampBreak'){
  const dir=new V(e.dx,0,e.dz).normalize()
  shock(e,e.y+.09,0xffd773,1.36,true)
  for(let i=0;i<(style.lite?12:26);i++){
   const spark=i%3!==0,y=spark?5.32:.4+(i%6)*.86
   const v=new V(Math.sin(i*2.4)*3,1.2+(i%5)*.83,Math.cos(i*2.4)*3).addScaledVector(dir,2+i%4)
   const a=cube(scene,spark?(i%2?'!#fff6ad':'!#8cecff'):iron,e.x,y,e.z,spark?.035:.13,spark?.035:.16,spark?.53:.82)
   a.lookAt(a.position.clone().add(v))
   fx.push({o:a,v,t:spark?.26+(i%4)*.047:.68,shard:!spark})
  }
  return
 }
 if(e.type==='slam'){
  shock(e,e.y+.09,0xffc651,e.radius,true)
  shock(e,e.y+.14,0xfff2c2,e.radius*.84,true)
  for(let j=0;j<24;j++){
   const a=j*Math.PI/12,v=new V(Math.cos(a),0,Math.sin(a))
   const o=cube(scene,j%3?gold:white,e.x+v.x*.46,e.y+.09,e.z+v.z*.46,.046,.048,.44)
   o.rotation.y=Math.PI/2-a;v.multiplyScalar(e.radius*2.85);v.y=.45+(j%4)*.33
   fx.push({o,v,t:.29})
  }
  return
 }
 if(e.type==='rep'&&e.hands){
  const center=e.squat&&human&&h.ex===4
  const size=e.scale||1,c=e.perfect?0xffd244:0x56f0bd
  const g=center?(observe?.65:.30)*size:size
  const depth=(observe?2.3:.72)*size
  const anchors=center?[new V(0,0,-depth).applyQuaternion(cam.quaternion).add(cam.position)]:e.hands
  for(const hand of anchors){
   shock(hand,hand.y,c,.39*g)
   for(let j=0;j<7;j++){
    const a=j*2.4,v=new V(Math.cos(a),.42+Math.sin(a)*.95,Math.sin(3*a)).normalize().multiplyScalar(g*2.1)
    const o=cube(scene,j%3?c:white,hand.x,hand.y,hand.z,.017*g,.02*g,.089*g)
    o.lookAt(o.position.clone().add(v));fx.push({o,v,t:.22})
   }
  }
  return
 }
 if(e.type==='launch'||e.type==='touchdown'){
  const launch=e.type==='launch',scale=Math.min(3,B.sizeOf(h))
  shock(e,e.y+.065,launch?0x77e7ff:0xffd495,(launch?1.5:2.3)*scale,true)
  for(let i=0;i<14;i++){
   const a=i*2.4,x=Math.cos(a),z=Math.sin(a),r=.24*scale
   const o=cube(scene,i%4?iron:launch?blue:gold,e.x+x*r,e.y+.06,e.z+z*r,.052*scale,.055,.093*scale)
   fx.push({o,v:new V(x*(2+i%4),1.1+i%3*.78,z*(2+i%4)),t:.24+.04*(i%4)})
  }
  return
 }
 if(e.type==='collapse'||e.type==='ruin'){
  kick=.32
  for(let i=0;i<48;i++){
   const a=i*2.4,r=e.type==='collapse'?Math.random()*8:9.8
   let o=cube(scene,i%4===0?gold:iron,Math.cos(a)*r,e.type==='collapse'?5.8:2.9,Math.sin(a)*r,.14,.23,.16)
   fx.push({o,v:new V(Math.cos(a)*4,Math.random()*6,Math.sin(a)*4),t:1.15})
  }
  return
 }
 if(e.type==='blast'){drumBurst(e);if(B.dis(e,human?h:m)<7)kick=.21;return}
 if(e.type==='walkerHit'){shock(e,e.y,0xffb14b,.68);return}
let c=['hit','bite','sting','evolve','born'].includes(e.type)?red:e.type==='rep'?gold:blue
if(e.type==='shake'){
 const scale=B.sizeOf(h)
 shock(e,e.y+1.24*scale,0x72edff,3.6*scale,true)
 shock(e,e.y+.78*scale,0xf4fcff,2.3*scale,true)
 if(human)kick=.11
 return
}
if(e.type==='kidDart'){shock(e,e.y,mat(red).color,.43);return}
if(!['clap','shake','bite','hit','sting','rep','break','evolve','born','dart','throw'].includes(e.type))return
let y=e.y+(['clap','shake','rep','throw'].includes(e.type)?1.36:0)
let origin=e.caught?welts[e.part].getWorldPosition(new V()):new V(e.x,y,e.z);y=origin.y
if(['clap','throw'].includes(e.type)){let a=B.vector(e.yaw??h.facing??h.a,e.pitch??h.tilt??0);origin.x+=a.x*.64;origin.z+=a.z*.64;origin.y+=a.y*.64;y=origin.y}
if(e.type==='evolve'||e.type==='rep')shock(e,y-.36,mat(c).color,2.6,true)
if(e.type!=='dart')shock(origin,y,mat(c).color,e.type==='clap'?1.25:.78)
if(e.type==='clap')rings.at(-1).o.quaternion.setFromUnitVectors(new V(0,0,1),new V().copy(B.vector(e.yaw,e.pitch)))
if(['clap','throw','hit','sting','shake','break'].includes(e.type)&&B.dis(e,human?h:m)<6)kick=.17
for(let j=0;j<13;j++){
let v=new V(Math.random()-.5,Math.random()-.45,Math.random()-.5).normalize().multiplyScalar(1.5+Math.random()*5)
let o=cube(scene,j%4===0?white:c,origin.x,y,origin.z,.032,.032,.23)
o.lookAt(o.position.clone().add(v));fx.push({o,v,t:.31})}}
// Reusable pressure streaks anchored to the clapping hands, never simulated as shots.
const palmBurst=group(scene)
let streaks=[],streakColor=[]
for(let j=0;j<22;j++){
let a=Math.PI*2*j/22,w=.005+.003*(j%3),r=.145+.056*(j%4),z=.64+.09*(j%5),x=Math.cos(a),y=Math.sin(a)
streaks.push(.006*x,.006*y,-.06,r*x-y*w,r*y+x*w,-z,r*x+y*w,r*y-x*w,-z)
streakColor.push(1,1,1,.06,.49,1,.02,.25,.84)
}
const strokeGeo=new T.BufferGeometry()
strokeGeo.setAttribute('position',new T.Float32BufferAttribute(streaks,3));strokeGeo.setAttribute('color',new T.Float32BufferAttribute(streakColor,3))
let pressure=new T.Mesh(strokeGeo,new T.MeshBasicMaterial({vertexColors:true,transparent:true,side:T.DoubleSide,depthWrite:false,blending:T.AdditiveBlending}))
pressure.position.z=-.55;palmBurst.add(pressure)
const shadowBug=plane(scene,shadow,0,.04,0,.89,.89,true)
function projectile(){let root=group(scene),dart=group(root),props=[]
bar(dart,red,[0,0,-.59],[0,0,.27],.117,cone);bar(dart,white,[0,0,-.45],[0,0,.19],.042,cone)
let spark=new T.Sprite(new T.SpriteMaterial({map:art.halo,color:0xff0833,transparent:true,depthWrite:false,blending:T.AdditiveBlending}));spark.scale.setScalar(1);dart.add(spark)
return{root,dart,props}}
function updateFx(s,h,m,human,delta,observe){
let floor=B.surface(m.x,m.z,m.y,s);shadowBug.position.set(m.x,floor+.042,m.z);shadowBug.material.opacity=.65/(1+(m.y-floor)*.22);shadowBug.visible=!m.latched&&!m.meal
palmBurst.visible=h.motions.clap>.055&&h.ex<0&&B.lv(h.rep[0])>0
if(palmBurst.visible){
palmBurst.position.copy(h.strikeOrigin||B.muzzle(h,true))
palmBurst.rotation.set(h.strikePitch,-h.strikeYaw,0,'YXZ')
let length=h.strikeLength??B.clapRange(h)
palmBurst.visible=length>.55
pressure.scale.setScalar(Math.max(.001,length-.55))
pressure.material.opacity=Math.min(1,(h.motions.clap-.055)*3.3)
}
while(shots.length<s.shots.length)shots.push(projectile())
shots.forEach(({root,dart,props},i)=>{let b=s.shots[i];root.visible=!!b;if(!b)return
root.position.set(b.x,b.y,b.z)
if(b.kind!=='dart'&&b.life>.86){
 const k=Number(b.kind.slice(5)),g=B.sizeOf(h),one=B.spear(k)||k===0||k===4||k===5
 const t=B.clamp((1-b.life)/.14,0,1)
 // Blend out the hand offset over the first four ticks. The centre ray remains authoritative.
 const offset=new V(one?.23:0,one?.18:.32,-.54).applyAxisAngle(new V(0,1,0),-(h.tossYaw??h.a))
 root.position.addScaledVector(offset,g*(1-t)**2)
}
root.lookAt(root.position.x-b.dx,root.position.y-b.dy,root.position.z-b.dz)
dart.visible=b.kind==='dart'
if(!dart.visible){
 let k=Number(b.kind.slice(5))
 if(!props[k]){
  let holder=props[k]=group(root),p=makeObj({x:0,z:0,k})
  holder.add(p);holder.scale.setScalar(B.throwScale[k])
 }
 const model=props[k].children[0]
 dent(model,{k,wreck:b.crushed});model.position.y=-(b.crushed?B.wreckSize({k}):B.objectBounds[k])[1]
}
props.forEach((o,j)=>{o.visible=b.kind==='throw'+j;if(o.visible&&B.spear(j)){
  // root's local -Z follows the instantaneous ballistic velocity, including gravity.
  const vertical=j>=11&&!b.crushed
  o.rotation.set(vertical?-Math.PI/2:0,vertical?0:Math.PI/2,0)
 }else if(j!==2)o.rotation.set(clock*11,clock*6,clock*4)})})
if(s.eid<last||s.t<seen){last=0;kick=0;for(let f of fx)scene.remove(f.o);fx=[];for(let f of rings){f.o.material.dispose();scene.remove(f.o)}rings=[]}
seen=s.t
for(let e of s.events)if(e.id>last){fxAt(e,h,m,human,observe);last=e.id}
fx=fx.filter(f=>{
 f.t-=delta
 if(f.t<=0){scene.remove(f.o);return false}
 if(f.fire){
  const a=1-f.t/f.life
  f.o.scale.setScalar(f.fire*Math.min(1,.28+a*4)*(1-a*a))
  f.o.material=fireClouds[a<(f.core?.36:.11)?0:a<.39?1:a<.62?2:3]
  f.v.multiplyScalar(Math.exp(-delta*2));f.v.y+=delta*3
 }else if(f.shard){
  f.v.y-=delta*27;f.o.rotation.x+=delta*9;f.o.rotation.z+=delta*5
  if(f.t<.22)f.o.scale.multiplyScalar(Math.pow(.00005,delta))
 }else{f.v.y-=delta*5;f.o.scale.multiplyScalar(Math.pow(.018,delta))}
 f.o.position.addScaledVector(f.v,delta)
 return true
})
rings=rings.filter(f=>{f.t-=delta;let v=Math.max(0,f.t/f.life);f.o.scale.setScalar(f.r*(1-v*v));f.o.material.opacity=v*.93;if(v<=0){scene.remove(f.o);f.o.material.dispose();return false}return true})
}

for(let p of machines.map(m=>m.p))p.traverse(a=>{if(a.isMesh&&!a.material.transparent){a.castShadow=true;a.receiveShadow=true}})
// First-person rigs follow the camera while a rep or a bite is in progress.
scene.add(cam)
const needleRig=group(cam),trainingKit=group(scene),loadedBar=group(trainingKit),pulley=group(trainingKit)
let collars=group(loadedBar,0,-1.32,.35)
buildModel(collars,B.rests[1]);batch(collars);shadeGroup(collars,'metal')
const bells=[-1,1].map(()=>{let p=group(trainingKit);dumb(p,0,-.24*.47,0,.47);batch(p);return p})
const handle=group(pulley),upAxis=new V(0,1,0)
bar(handle,dark,[-.79,0,0],[.79,0,0],.085)
for(let n of [-1,1])bar(handle,silver,[n*.44,0,0],[n*.71,0,0],.093)
const line=bar(pulley,silver,[0,0,0],[0,1,0],.043)
function aimBone(bone,a,b){
 let d=new V().subVectors(b,a).normalize(),inv=bone.parent.getWorldQuaternion(new T.Quaternion()).invert()
 bone.quaternion.setFromUnitVectors(down,d.applyQuaternion(inv))
}
function exerciseRig(p){
 trainingKit.visible=!!p&&!p.field
 if(!p)return
 const {i,tilt,arms,pelvis,weight}=p,st=B.stations[i]
 const g=p.g||1
 body.position.copy(pelvis);body.position.y-=.85*g
 loadedBar.scale.setScalar(g);handle.scale.setScalar(g);bells.forEach(b=>b.scale.setScalar(g))
 body.rotation.set(0,-(p.yaw??Math.PI),0);torso.position.set(0,.91,0);torso.rotation.set(tilt,0,0)
 head.rotation.set(B.liftCamera(p,cam.aspect).neck,0,0,'YXZ')
 loadedBar.visible=i!==0&&i!==3;loadedBar.position.copy(weight)
 pulley.visible=i===3
 if(i===3){
 let anchor=new V(st.x,2.29*g,st.z+.252*g)
 handle.position.copy(weight);line.position.copy(anchor).lerp(weight,.5)
 line.scale.y=anchor.distanceTo(weight);line.quaternion.setFromUnitVectors(upAxis,anchor.sub(weight).normalize())
 }
 for(let {n,arm,fore,leg,calf,shoe} of limbs){
 let k=n>0?0:1,q=arms[k]
 aimBone(arm,q.shoulder,q.elbow);aimBone(fore,q.elbow,q.hand)
 aimBone(leg,q.hip,q.knee);aimBone(calf,q.knee,q.foot)
 shoe.quaternion.copy(calf.getWorldQuaternion(qToe)).invert().multiply(qShin.setFromEuler(toeEuler.set(0,-(p.yaw??Math.PI)+n*(i===4?.28:.12),0)))
 bells[k].visible=i===0;bells[k].position.copy(q.hand)
 }
}
bar(needleRig,0x230d26,[0,-.123,-.143],[0,-.005,-.37],.045,cone)
bar(needleRig,red,[0,-.116,-.147],[0,-.007,-.368],.019,cone)
const droplets=Array.from({length:9},()=>ball(needleRig,red,0,0,0,.007,.007,.007))
let sip=new T.Sprite(new T.SpriteMaterial({map:art.halo,transparent:true,depthWrite:false,color:0xff1738,blending:T.AdditiveBlending}))
sip.position.set(0,-.007,-.359);needleRig.add(sip)
function firstPerson(m,human){
needleRig.visible=!human&&!!(m.latched||m.meal)
if(needleRig.visible){
sip.scale.setScalar(.103+.027*Math.sin(clock*16))
droplets.forEach((o,i)=>{let u=(clock*1.5+i/9)%1,r=.08*(1-u);o.position.set(Math.cos(4*i)*r,Math.sin(4*i)*r-.01,-.36-.032*(1-u));o.scale.setScalar(.004+u*.005)})
}}
// Each bite mark inherits its muscle's transform, including elbow and knee flexion.
// A low, soft-edged wheal. Vertex alpha feathers the flush into skin or fabric.
const weltShape=new T.BufferGeometry(),wp=[],wc=[],wi=[],segments=36
let tone=new T.Color(skin),rosy=tone.clone().lerp(new T.Color(0xdd4d46),.53)
let bands=[[0,.49,0x893c32,.94],[.047,.5,0xae5144,.9],[.09,.49,0xd98066,.82],[.21,.45,tone.clone().lerp(new T.Color(0xffdbb9),.31),.86],[.37,.315,rosy,.79],[.51,.19,rosy,.60],[.69,.086,0xd05c53,.36],[.84,.012,0xca6359,.13],[1,-.09,skin,0]]
bands.forEach(([r,z,col,alpha],j)=>{
 for(let k=0;k<segments;k++){
  let a=k*2*Math.PI/segments,b=a+.28,radius=.5*r*(1+.055*Math.sin(3*b)+.036*Math.sin(5*b)+.022*Math.cos(8*b))
  wp.push(radius*Math.cos(a),radius*Math.sin(a),z)
  let c=new T.Color(col);wc.push(c.r,c.g,c.b,alpha)
  if(j){let x=(j-1)*segments+k,y=(j-1)*segments+(k+1)%segments
   wi.push(x,x+segments,y+segments,x,y+segments,y)}
 }
})
weltShape.setAttribute('position',new T.Float32BufferAttribute(wp,3))
weltShape.setAttribute('color',new T.Float32BufferAttribute(wc,4))
weltShape.setIndex(wi);weltShape.computeVertexNormals()
// Stable indices let both clients follow a picked point without sending renderer objects.
const bones=[spine,head,torso,body,...lats.map(a=>a.lat),...limbs.flatMap(a=>[a.cap,a.arm,a.fore,a.leg,a.calf,a.shoe])]
const skinMeshes=[],picker=new T.Raycaster(),frontAxis=new V(0,0,1)
body.traverse(o=>{if(o.isMesh&&!o.material.map)skinMeshes.push(o)})
function siteAtCenter(s,view){
 if(s.m.latched||s.m.meal||view.hit.type==='walker'||s.m.dive>0||B.dist(s.m,s.h.ex>=0?B.liftPose(s.h).chest:s.h)>5*B.sizeOf(s.h))return null
 picker.ray.origin.copy(view.start);picker.ray.direction.copy(view.ray);picker.far=5
 let hit=picker.intersectObjects(skinMeshes,false)[0]
 if(!hit||!hit.face)return null
 let at=hit.point,o=hit.object
 for(;o&&!bones.includes(o);o=o.parent){}
 if(!o)return null
 let node=bones.indexOf(o),pos=o.worldToLocal(at.clone())
 let norm=hit.face.normal.clone().applyNormalMatrix(new T.Matrix3().getNormalMatrix(hit.object.matrixWorld))
 if(norm.dot(picker.ray.direction)>0)norm.negate()
 norm.applyQuaternion(o.getWorldQuaternion(new T.Quaternion()).invert()).normalize()
 let part=node===0?(pos.z>0?3:1):node===1||node===2?2:node===3?4:node<=5?3:[2,0,0,4,4,4][(node-6)%6]
 let site={node,part,pos:pos.toArray(),normal:norm.toArray(),x:at.x,y:at.y,z:at.z}
 let diff=B.sub(site,view.start),d=B.dist(site,view.start)
 if(B.trace(s,view.start,B.unit(diff),Math.max(0,d-.012),'').type!=='none')return null
 return site
}
const homeBones=[limbs[1].arm,spine,limbs[0].arm,spine,limbs[1].leg]
const welts=homeBones.map(parent=>{
 let mat=new T.MeshStandardMaterial({vertexColors:true,transparent:true,depthWrite:false,roughness:.8})
 let mark=new T.Mesh(weltShape,mat);parent.add(mark);mark.visible=false;mark.renderOrder=2;return mark
})
const droplet=new T.SphereGeometry(.5,8,6)
const bloodTrail=new T.InstancedMesh(droplet,new T.MeshBasicMaterial({color:0xff244c}),B.maxDrops*3)
const glints=new T.InstancedMesh(droplet,new T.MeshBasicMaterial({color:0xffeee1}),B.maxDrops)
for(let part of [bloodTrail,glints]){part.frustumCulled=false;part.instanceMatrix.setUsage(T.DynamicDrawUsage);scene.add(part)}
const dotMatrix=new T.Matrix4()
// Pin the proboscis and the start of each blood trail to the moving bite mark.
function attachedView(b){
 if(b.meal){
  let normal=new V(Math.sin(b.approach),0,-Math.cos(b.approach)),anchor=new V(b.x,b.y,b.z)
  let loc=anchor.clone().addScaledVector(normal,(.49+.113*b.l)*.77)
  return {...b,x:loc.x,y:loc.y,z:loc.z,anchor,normal}
 }
 if(!b.latched)return b
 let mark=welts[b.part],point=mark.getWorldPosition(new V()),normal=mark.getWorldDirection(new V())
 let size=b.id?.26:.49+.113*b.l
 let reach=.5*mark.scale.z+size*.65
 if(b.id){
  let angle=b.id*2.39996
  normal.add(new V(.39*Math.cos(angle),.32*Math.sin(angle),.33*Math.sin(angle+.45))).normalize()
 }
 let bodyPos=point.clone().addScaledVector(normal,reach)
 return {...b,x:bodyPos.x,y:bodyPos.y,z:bodyPos.z,anchor:point,normal}
}
function updateBlood(h,t){
 let growth=limbs[0].upperMesh.scale.x,shoulder=limbs[0].cap.scale.x,leg=limbs[0].thighMesh.scale.x
 let sites=[[.071*growth,-.20,-.084*growth,2.44,.205],[.074,.435,-.211,Math.PI,.24],[-.096*shoulder,-.039,-.076*shoulder,-2.21,.215],[-.012,.414,.222,0,.29],[.056*leg,-.188,-.136*leg,2.75,.245]]
 welts.forEach((mark,i)=>{
 let f=h.welts[i]
 mark.visible=f>.001
 // Anchors must already be valid on the contact frame, before swelling starts.
 let [x,y,z,a,d]=sites[i],k=.82+2.48*f
 mark.material.opacity=.94*Math.min(1,Math.sqrt(f*6))
 let site=h.sites?.[i],bone=site&&bones[site.node]||homeBones[i]
 if(mark.parent!==bone)bone.add(mark)
 if(site){
  mark.position.fromArray(site.pos)
  mark.quaternion.setFromUnitVectors(frontAxis,new V().fromArray(site.normal))
  mark.position.addScaledVector(new V().fromArray(site.normal),.002)
  d=Math.min(d,.205)
 }else{mark.position.set(x,y,z);mark.rotation.set(0,a,0)}
 mark.scale.set(d*k*.94,d*k*.82,.032+.218*f)
 })
}
// Feet stay planted while the rib cage twists and the bent arms flap in opposition.
function shakePose(h){
 const c=h.casts.shake,recover=h.motions.shake||0
 if(!(c||recover)||h.ex>=0)return
 const u=c?B.charge(h,'shake'):1
 const t=2*Math.PI*(7*u+3*u*u),beat=Math.sin(t),twist=Math.cos(t)
 const w=c?Math.min(1,u*12):Math.min(1,recover/.32)
 const burst=c?0:Math.sin(Math.PI*Math.min(1,recover/.38))
 torso.rotation.y+=.32*w*beat
 torso.rotation.x+=w*(.09+.082*Math.sin(2*t))-.24*burst
 torso.rotation.z+=.16*w*twist
 torso.position.y+=.038*w*(Math.cos(2*t)-1)
 if(h.casts.clap||h.motions.clap||h.casts.throw||h.motions.throw)return
 for(const {arm,fore,n} of limbs){
  if(h.held>=0&&n>0)continue
  arm.rotation.z+=n*w*(.85+n*.57*beat+.35*burst)
  arm.rotation.x+=w*(.3+n*.41*twist)
  fore.rotation.x+=w*(.69+.35*Math.sin(t-.63)*n)-.48*burst
  fore.rotation.z-=n*w*.25
 }
}
// The trailer's close-up is a separate scripted missed swat.
function grabPose(h){
 const c=h.casts.shake,recover=h.motions.shake||0
 if(!(c||recover)||h.ex>=0||h.motions.clap||h.casts.clap||h.casts.throw||h.motions.throw||h.held>=0)return
 let parts=c?c.parts:h.caughtParts
 if(!parts?.length)return
 let u=c?B.charge(h,'shake'):1,weight=c?Math.min(1,u*2.6):Math.min(1,recover/.31)
 weight=weight*weight*(3-2*weight)
 const used=new Set()
 for(let i of new Set(parts)){
  let node=h.sites?.[i]?.node
  let n=node>=6&&node<12?1:node>=12?-1:i===0||i===1||i===3?-1:1
  if(used.has(n)){if(i===0||i===2||used.has(-n))continue;n=-n}
  used.add(n)
  let {arm,fore}=limbs[n===1?1:0],mark=welts[i]
  let dir=mark.getWorldDirection(new V()),target=mark.getWorldPosition(new V())
  let snap=Math.max(0,Math.min(1,(u-.65)/.35))
  target.addScaledVector(dir,.085+.21*(1-snap*snap))
  let shoulder=arm.getWorldPosition(new V()),path=target.clone().sub(shoulder)
  if(path.length()>.675)target.copy(shoulder).addScaledVector(path.normalize(),.675)
  let outward=new V(n*.9,-.65,i===3?.7:-.85).applyQuaternion(body.quaternion)
  let elbow=B.joint(shoulder,target,outward,.357,.328)
  let a=arm.quaternion.clone(),f=fore.quaternion.clone()
  aimBone(arm,shoulder,elbow);aimBone(fore,elbow,target)
  arm.quaternion.slerp(a,1-weight);fore.quaternion.slerp(f,1-weight)
 }
}
const captureRings=Array.from({length:1+B.brood.at(-1)},()=>{
 let o=new T.Mesh(new T.RingGeometry(.89,1,36),new T.MeshBasicMaterial({color:0xffd04b,transparent:true,opacity:.95,depthTest:false,depthWrite:false,side:T.DoubleSide}))
 o.visible=false;o.renderOrder=12;scene.add(o);return o
})
function markTargets(h,swarm,human){
 let c=h.casts.shake
 captureRings.forEach((o,i)=>{
  let b=human&&c&&i<c.ids.length&&swarm.find(p=>(p.id||0)===c.ids[i]&&p.latched)
  o.visible=!!b
  if(!b)return
  let u=B.charge(h,'shake')
  o.position.copy(b);o.quaternion.copy(cam.quaternion)
  o.scale.setScalar((b.id?.155:.255)+.17*(1-u))
  o.material.color.setHex(u>.72?0xff7041:0xffdf52)
 })
}
function linkBlood(s){
 let count=0,lit=0
 for(let d of s.drops){
  let aim=B.unit(B.sub(s.m,d)),size=.084*Math.min(1,.32+d.age*3.5)
  for(let j=0;j<3;j++){
   let a=size*(1-j*.27),r=j*.042
   bloodTrail.setMatrixAt(count++,dotMatrix.makeScale(a,a,a).setPosition(d.x-r*aim.x,d.y-r*aim.y,d.z-r*aim.z))
  }
  glints.setMatrixAt(lit++,dotMatrix.makeScale(.027,.027,.027).setPosition(d.x,d.y+size*.42,d.z))
 }
 bloodTrail.count=count;glints.count=lit
 bloodTrail.visible=glints.visible=count>0
 if(count)bloodTrail.instanceMatrix.needsUpdate=glints.instanceMatrix.needsUpdate=true
}
function liftingView(p){
 const {eye,pitch}=B.liftCamera(p,cam.aspect)
 cam.position.copy(eye)
 cam.rotation.set(pitch,-(p.yaw??Math.PI),0,'YXZ')
}
// The approach travels through the open north doorway along the arena's centre line.
function introView(s,human,view){
 const u=B.clamp(1-s.pre/B.introLength(s.limit),0,1)
 const ease=x=>x*x*(3-2*x),r=ease(Math.min(1,u/.42)),p=ease(B.clamp((u-.29)/.66,0,1)),side=human?1:-1
 const opponent=human?s.m:s.h,range=human?.94+r*.38:2.16+r*.81
 const theta=(1-r)*.81-.09,pan=range*Math.sin(theta)
 let eye=new V(opponent.x+side*pan,human?opponent.y+.05+.12*r:1.06+.38*r,opponent.z+side*range*Math.cos(theta))
 let aim=new V(opponent.x,human?opponent.y+.012:1.24,opponent.z).sub(eye).normalize()
 eye.lerp(view.camera,p)
 eye.y+=.86*Math.sin(p*Math.PI)
 eye.x+=.29*side*Math.sin(p*2*Math.PI)
 let a=aim.lerp(view.ray,p).normalize()
 cam.position.copy(eye);cam.lookAt(eye.add(a))
 const lens=46+18*p+8*Math.sin(p*Math.PI)
 if(cam.fov!==lens){cam.fov=lens;cam.updateProjectionMatrix()}
 boom=view.back
}
// Follow the puncture in translation. The camera's axis is independent of
// hand gestures, breathing, animated surface normals and grab poses.
let sipView=null
function feedingCamera(b,h,delta){
 const key=(b.meal?'street'+b.meal:'athlete'+b.part)+'/'+(b.id||0)
 const pivot=b.anchor,base=b.meal?b.approach:h.facing??h.a
 if(!sipView||sipView.key!==key||b.feed<sipView.feed-.001){
  let axis=b.normal.clone(),outward=new V(pivot.x-h.x,0,pivot.z-h.z)
  if(!b.meal&&h.ex<0&&outward.length()>.10){
   outward.normalize()
   if(axis.dot(outward)<.12)axis.copy(outward)
   else axis.lerp(outward,.39)
  }
  if(Math.hypot(axis.x,axis.z)<.03)axis.set(Math.sin(base),.15,-Math.cos(base))
  let tilt=B.clamp(Math.atan2(axis.y,Math.hypot(axis.x,axis.z))+.094,-.54,.63)
  sipView={key,base,turn:0,azimuth:Math.atan2(axis.x,axis.z),tilt}
 }
 sipView.feed=b.feed
 let turn=B.wrap(base-sipView.base-sipView.turn)
 sipView.turn+=B.clamp(turn*(1-Math.exp(-delta*10)),-delta*2.8,delta*2.8)
 const a=sipView.azimuth-sipView.turn,r=b.meal?.70:.61
 const axis=new V(Math.sin(a)*Math.cos(sipView.tilt),Math.sin(sipView.tilt),Math.cos(a)*Math.cos(sipView.tilt))
 cam.position.copy(pivot).addScaledVector(axis,r)
 cam.lookAt(pivot)
}
const carriedBox=new T.Box3(),sightLine=new T.Ray()
function render(s,role,yaw,pitch,delta,view){
// Keep input responsive even on high-DPI screens. Adjust only after sustained load.
if(delta>0&&delta<=.15&&!s.win&&s.pre<=0){
frameSum+=delta;frameCount++
if(frameCount>=42){
let mean=frameSum/frameCount,old=quality
if(mean>.021)quality=Math.max(.65,quality-(mean>.034?.18:.08))
else if(mean<.011)quality=Math.min(1,quality+.04)
if(old!==quality)resize()
frameSum=frameCount=0
}}
if(s.pre>0)s={...s,people:s.people.map(p=>B.introWalker(p,s.pre))}
let {t}=s,h={...s.h},m={...s.m},human=role==='h',P=human?h:m;clock+=delta
const scout=!human&&view.monitor?s.kids.find(p=>p.id===view.monitor):null
if(!!scout!==monitorMode){monitorMode=!!scout;resize();boom=view.back;frameSum=frameCount=0}
if(scout){P={...scout};view.obstruction=null}
P.facing=view.yaw;P.tilt=view.pitch
const film=view.film
if(film){
 cam.position.set(...film.eye);cam.lookAt(...film.look)
 cam.rotateZ(film.roll||0)
 cam.fov=film.fov;cam.updateProjectionMatrix()
}else if(s.pre>0)introView(s,human,view)
let eyeLight=film||s.pre>0?cam.position:P
let out=s.ruined?1:B.clamp((Math.max(Math.abs(eyeLight.x),Math.abs(eyeLight.z),eyeLight.y+4.2)-8.6)/3.6,0,1)
scene.fog.color.copy(blueFog).lerp(twilight,out);scene.fog.density=.012+.001*out
rim.color.setRGB(.20+.76*out,.68-.60*out,1-.83*out);rim2.color.copy(iceRim).lerp(redRim,out);rim2.intensity=1.12+1.54*out
sun.color.copy(morning).lerp(moonTint,out)
for(let line of ring){line.position.z=s.r;line.scale.x=2*s.r}
let station=human&&h.ex<0?B.near(s,view):-1,pick=human&&h.held<0&&h.ex<0?B.item(s,view):null
machines.forEach(({p,tag,a,rest},i)=>{p.visible=s.collapse==null;p.scale.setScalar(h.ex===i?B.sizeOf(h):1);rest.visible=h.ex!==i;for(let o of [a,rest]){highlight(o,station===i);fadeBehind(o,!(human&&h.ex>=0)&&view.obstruction?.type==='gym'&&view.obstruction.id===i&&!(view.hit.type==='gym'&&view.hit.id===i),delta)}let range=B.dis(P,p.position);tag.visible=human&&h.ex<0&&range<6.8&&range>1.1&&Math.abs(B.wrap(B.angle(P,p.position)-yaw))<1.63;tag.material.opacity=Math.min(1,(6.8-range)/1.55);let k=Math.min(1,Math.max(.45,range*.31));tag.scale.set(1.42*k,.322*k,1)})
groundObjects(s);drawStreet(s,P)
guide(s,view,human&&h.held>=0&&!!h.casts.throw&&!s.win)
const lifting=h.ex>=0?B.liftPose(h):null
s.objects.forEach((o,i)=>{
let a=objs[i]??=makeObj(o),carried=(h.ex<0||h.field)&&h.held===i
a.visible=carried||(!o.used&&Math.abs(o.x-P.x)<45&&Math.abs(o.z-P.z)<45);if(!a.visible)return
highlight(a,pick?.id===i)
placeProp(a,o,h,carried,lifting)
if(!carried||!human||h.field)fadeBehind(a,view.obstruction?.type==='object'&&view.obstruction.id===i&&!(view.hit.type==='object'&&view.hit.id===i),delta)
})
let ex=h.ex>=0,trainingPose=lifting,actionTime=Math.max(h.motions.clap||0,h.motions.throw||0),act=Math.sin(actionTime/.38*Math.PI)
body.visible=true;body.scale.setScalar(B.sizeOf(h));body.position.set(h.x,h.y,h.z);body.rotation.y=-(h.facing??h.a)
pose(h,ex,act,t);exerciseRig(trainingPose)
if(!ex&&!h.motions.clap&&!h.casts.clap&&(h.held>=0||h.motions.throw))throwRig(h,objs[h.held],s.objects[h.held])
let levelY=B.surface(body.position.x,body.position.z,h.y,s);sh.scale.set(1.65*B.sizeOf(h),1.65*B.sizeOf(h),1);sh.position.set(body.position.x,ex?.071:levelY+.035,body.position.z);sh.material.opacity=.92/(1+Math.max(0,h.y-levelY)*.52)
head.visible=!(human&&ex&&!view.observe);neck.visible=head.visible
updateBlood(h,clock);if(film)grabPose(h);else shakePose(h)
if(!ex){
let target=film?film.gaze||B.add(B.muzzle(h,true),B.vector(h.a,h.pitch||0),6):(human?view:B.sight(s,'h')).point
let local=torso.worldToLocal(new V(target.x,target.y,target.z)).sub(head.position)
head.rotation.set(Math.atan2(local.y,Math.hypot(local.x,local.z)),-Math.atan2(local.x,-local.z),0,'YXZ')
}
let swarm=[m,...s.kids].map(attachedView);linkBlood(s);while(bugs.length<swarm.length)bugs.push(insect())
bugs.forEach(({p,w,sac},i)=>{let b=swarm[i];p.visible=!!b&&(i!==0||human||scout||!(b.latched||b.meal));if(!b)return
p.position.set(b.x,b.y,b.z);p.rotation.set(b.latched?-.12:B.scoutAim(b).pitch,-B.scoutAim(b).yaw,b.stun?.21*Math.sin(clock*35):.085*Math.sin(clock*4),'YXZ');if(b.perch){
 if(b.perch.floor)p.rotation.set(0,-b.a,0,'YXZ')
 else p.rotation.set(Math.PI/2,Math.atan2(b.perch.nx,b.perch.nz),0,'YXZ')
}
if(b.anchor){p.quaternion.setFromUnitVectors(new V(0,0,1),b.normal)}p.scale.setScalar(i?.26:.49+.113*m.l);sac.scale.setScalar(i?1:1+.12*m.l+(m.latched?.08*Math.sin(clock*16):0));w.forEach((o,j)=>o.rotation.z=(j?1:-1)*(b.perch?.13+.026*Math.sin(clock*3):.55+.55*Math.sin(clock*81)))})
if(!m.latched&&!m.meal||scout||human)sipView=null
if(film){
 lastRole=null;body.visible=true;bugs[0].p.visible=!film.hideBug
 if(film.lift!=null&&h.held>=0){
  const tree=objs[h.held],base=s.objects[h.held],u=film.lift
  tree.quaternion.slerp(new T.Quaternion(),1-u)
  tree.position.lerp(new V(base.x,base.y,base.z),1-u)
 }
}else if(s.pre>0){lastRole=role;body.visible=true;bugs[0].p.visible=true}
else if(scout){
 const i=swarm.findIndex(b=>b.id===scout.id),eye=swarm[i],aim=B.scoutAim(scout)
 bugs[i].p.visible=false
 if(eye.anchor){
  cam.position.copy(eye.anchor).addScaledVector(eye.normal,.48)
  cam.lookAt(eye.anchor)
 }else{
  cam.position.copy(eye)
  cam.lookAt(new V().copy(eye).add(B.vector(aim.yaw,aim.pitch)))
 }
 // Avoid looking through a wing or head when several scouts share a position.
 for(let j=0;j<swarm.length;j++)if(cam.position.distanceTo(bugs[j].p.position)<(j?.32:.54+.1*m.l))bugs[j].p.visible=false
}else if(!human&&(m.latched||m.meal))feedingCamera(swarm[0],h,delta)
else if(human&&ex){
 if(view.observe){
  const pose=trainingPose,y=pose.yaw??Math.PI,f=B.dir(y),g=B.sizeOf(h),c=pose.chest
  const aim=new V(c.x,c.y-.12*g,c.z)
  const d=new V(-f.z*3.35+f.x*(pose.i===3?-.6:1.8),1.1,f.x*3.35+f.z*(pose.i===3?-.6:1.8)).normalize()
  const hit=B.trace(s,aim,d,4.1*g,'bounds',.1)
  cam.position.copy(aim).addScaledVector(d,Math.max(.4,hit.t-.13));cam.lookAt(aim)
 }else liftingView(trainingPose)
}
else{
// Retract instantly at walls, then recover along the same optical axis.
if(lastRole!==role||seen>t||delta>.18)boom=view.back
lastRole=role;boom=Math.min(view.back,boom+(view.back-boom)*(1-Math.exp(-delta*13)))
cam.position.copy(view.camera).addScaledVector(view.ray,view.back-boom)
cam.lookAt(new V().copy(cam.position).add(view.ray))
body.visible=!human||boom>1;bugs[0].p.visible=human||boom>.72
// Switch out of third person when the character would mask a steep shot.
if(Math.abs(view.ray.y)>.72){
if(human&&body.visible&&B.trace(s,cam.position,view.ray,B.dist(cam.position,view.point),'m',.06).type==='human')body.visible=false
if(!human&&bugs[0].p.visible&&B.trace(s,cam.position,view.ray,B.dist(cam.position,view.point),'h',.035).type==='bug')bugs[0].p.visible=false
}}
if(human&&!ex&&h.held>=0){
 const prop=objs[h.held]
 cam.getWorldDirection(sightLine.direction);sightLine.origin.copy(cam.position)
 carriedBox.setFromObject(prop).expandByScalar(.035*B.sizeOf(h))
 fadeBehind(prop,sightLine.intersectsBox(carriedBox),delta)
}
firstPerson(scout||m,human||!!film);markTargets(h,swarm,human)
updateFx(s,h,m,human,delta,view.observe)
kick=Math.max(0,kick-delta)
if(!film&&!scout&&!sipView&&!s.pre&&!style.steady&&kick>0){cam.rotateZ(Math.sin(clock*42)*kick*.022)}
let zoom=scout?B.scoutFov:human&&ex&&view.observe?52:human?B.athleteFov(h,cam.aspect):64+(m.dive>0?7:0)
if(!film&&!s.pre&&Math.abs(cam.fov-zoom)>.01){cam.fov=scout||human&&ex?zoom:cam.fov+(zoom-cam.fov)*(1-Math.exp(-delta*10));cam.updateProjectionMatrix()}
drawNames(s,scout?0:!human&&(m.meal||m.seek)||B.streetTarget(s,view)?.id)
collapseGym(s);art.update(clock,cam);g.render(scene,cam)
if(!film&&!human&&!scout&&!s.pre)view.site=siteAtCenter(s,view)
let target=human?m:trainingPose?.head||h,v=new V(target.x,target.y+(human?.41:(ex?.47:2.37)*B.sizeOf(h)),target.z).project(cam)
return{x:(v.x+1)*50,y:(1-v.y)*50,front:v.z<1&&v.z>-1,view}
}
render.dispose=()=>{for(let m of fireClouds){m.map.dispose();m.dispose()}removeEventListener('resize',resize);scene.traverse(o=>{if(o.geometry)o.geometry.dispose();if(o.material){o.material.map?.dispose();o.material.dispose()}});sun.shadow.map?.dispose();art.dispose();g.resetState();g.dispose()}
return render
}
