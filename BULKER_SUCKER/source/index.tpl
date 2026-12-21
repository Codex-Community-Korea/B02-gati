<!doctype html><html lang="ko"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width, initial-scale=1"><link rel="icon" href="data:,"><title>BULKER SUCKER  |  모기 vs 헬창</title>
<style>
@font-face{font-family:Black;src:url(data:font/ttf;base64,~FONT~)}*{box-sizing:border-box}body{background:#050815;color:#fff;margin:0;font:600 max(13px,1.68vmin) 'Malgun Gothic',sans-serif;overflow:hidden;user-select:none;--yellow:#ffdb39;--ice:#46d5ff;--fire:#ff4455;--edge:#323951;--panel:#0d1323}button,select,input{font:inherit;color:inherit;cursor:pointer}button{background:transparent;border:0;transition:filter .15s,transform .15s}button:hover{filter:brightness(1.24);transform:translateY(-2px)}button:active{transform:translateY(1px)}button:focus-visible{outline:3px solid white;outline-offset:3px}[hidden]{display:none!important}h1,h2,h3,p{margin:0}b,strong{font-weight:900}em{font-style:normal;color:var(--yellow)}.fill,#arena,#home,#hud,#shade,#pause,#end,#wait{position:fixed;inset:0}#arena{display:block;width:100%;height:100%}
/* Lobby */
:root{color-scheme:dark;--base:#090b11;--rule:#252932}
#duel,#end,#wait,.portrait{background:#0b1222 center/cover no-repeat;background-image:url(data:image/png;base64,~ART~)}
#end:before,#wait:before{content:'';position:absolute;inset:0;pointer-events:none}
#home{--gutter:4.1vw;--label:clamp(12px,1.88vmin,23px);display:grid;grid-template-rows:10.4% minmax(0,1fr) 21.2% 7.4%;color:#f4f6fc;background:var(--base);letter-spacing:-.02em}
#home svg{display:block;flex-shrink:0}
#home :is(nav,button,.optTitle) svg{width:1.33em;height:1.33em;fill:none;stroke:currentColor;stroke-width:1.8;stroke-linecap:round;stroke-linejoin:round}
#home button{padding:0;transform:none;filter:none;transition:background .18s,color .18s,box-shadow .18s}
#home button:focus-visible{outline:2px solid #fff;outline-offset:-3px}
.mast,.tools,.mast nav,.mast nav>*,.tools button,.mast h1,.keys,.keys div,.keys span,.keys small,.optTitle,.segments,.segments button,#play,.code,.identity,.picked{display:flex;align-items:center}
.mast{position:relative;justify-content:space-between;padding:0 var(--gutter);background:#0a0c12;border-bottom:1px solid #ffffff13;z-index:2}
.mast h1{font:normal min(4.8vmin,3.02vw)/1 Impact,'Arial Black',Black;letter-spacing:-.022em;color:#fff;transform:skewX(-9deg);white-space:nowrap}
.mast h1 span{font-size:1em;color:var(--yellow);margin-left:.13em}
.mast .brandMark{fill:var(--yellow);width:.88em;height:1em;margin-right:.24em;transform:skewX(9deg)}
.mast nav{position:absolute;left:50%;top:0;height:100%;transform:translateX(-50%);gap:clamp(12px,2.35vw,60px);color:#a1a7b5;font-size:clamp(12px,2vmin,26px);font-weight:800;white-space:nowrap}
.mast nav>*{height:100%;gap:.57em;justify-content:center;position:relative;min-width:5.7em}
.mast nav>span{color:var(--yellow)}
.mast nav>span:after{content:'';position:absolute;height:max(3px,.4vh);inset:auto 0 0;background:currentColor;box-shadow:0 -3px 19px #ffda3830}
#home nav button:hover,#home .tools button:hover{color:white}
.tools{gap:.42em;font-size:var(--label);color:#cbd0dd}
.tools>i{height:1.36em;width:1px;background:#ffffff2b;margin:0 .67em}
.tools button{justify-content:center;width:2.52em;height:2.52em;border-radius:.45em}
#home .tools button:hover{background:#ffffff13}
#home #help{gap:.56em;width:auto;padding:0 .4em}
#home .tools .tool svg{width:1.46em;height:1.46em}
#duel{position:relative;isolation:isolate;background-position:50% 38%;overflow:hidden}
#duel:before{content:'';position:absolute;inset:0;pointer-events:none;background:linear-gradient(180deg,#04061440,transparent 19%,transparent 52%,#06091550 67%,#070a13cd 93%,#080b12f7),linear-gradient(90deg,#03071140,transparent 40% 60%,#05061442)}
.side{--tone:#59d9ff;--spill:#008cff;position:absolute;top:0;bottom:0;width:100%;left:0;text-align:left;clip-path:polygon(0 0,64% 0,35% 100%,0 100%);isolation:isolate}
.side#mos{--tone:#ff5969;--spill:#ff174e;text-align:right;clip-path:polygon(64% 0,100% 0,100% 100%,35% 100%)}
.side:before,.side:after{content:'';position:absolute;inset:0;z-index:-1;pointer-events:none;transition:opacity .26s}
.side:before{background:linear-gradient(90deg,#07091466,#07091440);opacity:.93}
#mos:before{background:linear-gradient(-90deg,#07091466,#07091440)}
.side.chosen:before,.side:hover:before{opacity:0}
.side:after{background:radial-gradient(ellipse 42% 40% at 10% 110%,color-mix(in srgb,var(--spill) 35%,transparent),transparent),linear-gradient(90deg,var(--tone),var(--spill) 39%,transparent 62%) left bottom/100% max(3px,.44vh) no-repeat;opacity:0}
#mos:after{transform:scaleX(-1)}
.side.chosen:after{opacity:1}
.side:not(.chosen):hover:after{opacity:.48}
.bio{display:flex;flex-direction:column;align-items:flex-start;position:absolute;bottom:7.6%;left:var(--gutter);text-shadow:0 .26vmin .9vmin #000b;gap:.65vmin;transition:transform .23s}
#mos .bio{align-items:flex-end;left:auto;right:var(--gutter)}
.side:hover .bio{transform:translateY(-.6vh)}
.code{color:var(--tone);font:italic 2.2vmin/1 Impact,Black;letter-spacing:.19em;gap:.68em}
.code:before{content:'';background:currentColor;height:.16em;width:2em}
.identity{gap:1.75vmin;margin-block:.44vmin -.5vmin}
#mos .identity,#mos .code{flex-direction:row-reverse}
.identity strong{color:#fff;font:normal 8.25vmin/1.05 Black;transform:skewX(-8deg);letter-spacing:-.055em;text-shadow:0 .48vmin .8vmin #04060fa1}
#home .picked{background:var(--tone);color:#060f1d;font-size:clamp(11px,1.62vmin,22px);letter-spacing:-.04em;font-weight:900;padding:.34em .68em .38em .52em;gap:.2em;border-radius:.32em;text-shadow:none;transition:opacity .15s,transform .25s}
#home .picked svg{width:1.13em;height:1.13em;stroke-width:3.3}
.side:not(.chosen) .picked{opacity:0;transform:scale(.84)}
.trait{font-size:clamp(12px,1.92vmin,24px);font-weight:600;color:#dce2ef;line-height:1.5;letter-spacing:-.035em;word-break:keep-all}
.duelMark{position:absolute;inset:47% auto auto 50%;width:18.7vmin;transform:translate(-50%,-50%) rotate(-5deg);filter:drop-shadow(0 .44vmin 0 #090c1b) drop-shadow(0 0 1.2vmin #020513);pointer-events:none}
.duelMark svg{width:100%}
.setup{display:grid;place-items:center;background:linear-gradient(135deg,#111521,#0c0f17 61%,#11131a);border-bottom:1px solid var(--rule)}
.choices{display:grid;grid-template-columns:1fr 1.5fr 1.21fr;align-items:center;gap:4.4vw;width:min(89vw,165vh)}
.setting{min-width:0}
.optTitle{gap:.54em;color:#c7cbd6;font-size:var(--label);font-weight:800;margin-bottom:1.45vh}
#home .optTitle svg{width:1.23em;height:1.23em;color:#a1adbf}
.segments{background:#080a10;padding:.48vmin;border:1px solid #2a2e3b;border-radius:1vmin;gap:.38vmin;height:7.55vh}
.segments button{flex:1;height:100%;justify-content:center;gap:.68em;color:#939baa;white-space:nowrap;font-weight:800;font-size:clamp(13px,2.01vmin,28px);border-radius:.64vmin}
#home .segments button:hover{color:#fff;background:#1e2330}
#home .segments button[aria-pressed=true]{background:#292f3d;box-shadow:inset 0 0 0 1px #ffffff21,0 2px 5px #0004;color:#fff}
.strength{display:flex;align-items:flex-end;gap:.13em;height:.88em;transform:skewX(-8deg)}
.strength i{width:.23em;height:100%;background:currentColor;opacity:.24}
.strength i:first-child{height:44%;opacity:1}.strength i:nth-child(2){height:72%}
[data-level="1"] .strength i:nth-child(2),[data-level="2"] .strength i{opacity:1}
[aria-pressed=true] .strength{color:var(--yellow)}
#home #play{position:relative;justify-content:center;gap:1.4vw;height:10.5vh;isolation:isolate;color:#101014;overflow:hidden;background:#ffdc39;letter-spacing:-.035em;font:normal 3.85vmin/1 Black;border-radius:.92vmin;box-shadow:inset 0 -3px 0 #c3961466}
#play span{transform:skewX(-7deg);padding-top:.08em}
#home #play svg{width:.91em;height:.91em;stroke-width:3}
#play:before{content:'';position:absolute;inset:0 auto 0 -2%;width:16%;background:repeating-linear-gradient(-63deg,#452c001b 0 5%,transparent 5% 11%);transform:skewX(-19deg);z-index:-1}
#home #play:hover{background:#ffeb7a;box-shadow:0 .4em 1.6em #ffcc2220}
#home #play:active{transform:translateY(2px)}
.keys{padding:0 var(--gutter);justify-content:space-between;background:#090b11;color:#a2aaba;font-size:clamp(11px,1.56vmin,20px)}
.keys div{gap:2.25vw}
kbd{display:inline-grid;place-items:center;border:1px solid #ffffff38;border-radius:.32em;padding:.18em .49em;min-width:1.82em;line-height:1.23;margin-right:.3em;color:#e0e4ec;background:#191e29;font:700 .94em 'Segoe UI','Malgun Gothic',sans-serif}
.keys kbd:last-of-type{margin-right:.62em}
.keys small{color:#70798d;letter-spacing:.11em;font-size:.91em;gap:1em}
.keys small b{width:1px;background:#373d4a;height:.88em}
@media(max-aspect-ratio:3/2){
 .mast nav{gap:1.7vw;font-size:clamp(12px,1.6vw,20px)}.mast nav>*{min-width:unset}
 #help span{display:none}.tools{font-size:clamp(12px,1.5vw,22px)}
 .identity strong{font-size:6.1vw}.trait{font-size:1.52vw}.choices{width:92vw;gap:3.3vw}
 .segments button{font-size:1.7vw}
 #duel{background-position:50% 39%}
}
@media(min-aspect-ratio:21/10){#duel{background-size:100% 165%}.choices{gap:7vh}.bio{bottom:6%}}
@media(max-height:520px) and (orientation:landscape){
 #home{--label:clamp(10px,2.5vh,13px);grid-template-rows:12% 57% 23% 8%}
 .mast nav{font-size:2.75vh}.mast h1{font-size:4.7vh}.tools{font-size:2.75vh}
 .trait,.keys{font-size:2.42vh}.segments button{font-size:2.72vh}.segments{height:9vh}
 #home .picked{font-size:2.3vh}.keys kbd{line-height:1.13}.code{font-size:2.8vh}
}
@media(max-aspect-ratio:1/1){
 #home{grid-template-rows:13% minmax(0,1fr) 23% 5.5%;--gutter:5vw;--label:clamp(11px,2.5vw,18px)}
 .mast{align-items:flex-start;padding-top:1.45vh}.mast h1{font-size:min(7.1vw,4.7vh)}
 .mast nav{top:auto;bottom:0;gap:0;width:100%;justify-content:space-evenly;font-size:min(3.26vw,2.18vh);height:49%}
 .tools{font-size:min(3.3vw,2vh)}.tools i{margin:0 .22em}
 #duel{display:grid;grid-template-rows:1fr 1fr;background-color:#0a0c11}
 .side,.side#mos{position:relative;width:100%;clip-path:none;background-image:inherit;background-repeat:no-repeat;background-size:154% auto;background-position:0 41%}
 .side#mos{background-position:100% 48%;background-size:145% auto}
 .side:before,#mos:before{opacity:1;background:linear-gradient(90deg,#070916de,transparent 65%),#05091640}
 #mos:before{background:linear-gradient(-90deg,#070915ed,transparent 70%),#05091640}
 .side.chosen:before,#mos.chosen:before,.side:hover:before,#mos:hover:before{opacity:.75;filter:none}
 .side:after{background:linear-gradient(transparent 60%,#070914a6),linear-gradient(var(--tone),var(--tone)) bottom/100% 3px no-repeat}
 .trait{font-size:min(2.6vw,1.45vh);max-width:42vw}.bio{bottom:11%}.identity strong{font-size:min(9vw,5.4vh)}
 .code{font-size:min(3vw,1.8vh)}.duelMark{top:50%;width:min(17vw,10vh)}
 .choices{grid-template-columns:1fr 1.53fr;gap:2vh 3vw}.segments{height:5.6vh}.optTitle{margin-bottom:.8vh}
 .segments button{font-size:min(3vw,1.8vh);gap:1vw}.segments,.segments button{border-radius:.65vh}
 #home #play{grid-column:1/-1;height:7vh;font-size:min(5vw,3.3vh);border-radius:.8vh}
 .keys{font-size:2.25vw}.keys small{display:none}.keys div{width:100%;justify-content:space-between}
}
@media(prefers-reduced-motion:reduce){#home *{transition:none!important;animation:none!important}}

.primary,.secondary{display:inline-flex;align-items:center;justify-content:center;min-height:max(44px,5.6vmin);padding:1.2vmin 2.8vmin;background:var(--yellow);color:#090b10;border-radius:.6vmin;font-size:max(14px,1.96vmin);font-weight:900;letter-spacing:-.035em}
.secondary{background:#212734;border:1px solid #ffffff18;color:#f0f4ff}
#shade,#pause,#end,#wait{display:grid;place-items:center;z-index:20;background-color:#030710b8;backdrop-filter:blur(9px)}
#shade{z-index:30}#end:before,#wait:before{background:#030610ce;backdrop-filter:blur(12px)}
.panel{position:relative;width:min(550px,90vw);max-height:89vh;padding:clamp(21px,4.3vmin,54px);border-radius:1.5vmin;border:1px solid #333b4b;background:linear-gradient(135deg,#171c28,#0d1018 75%);box-shadow:0 3vmin 10vmin #0009;overflow:auto;scrollbar-color:#414b60 transparent;font-size:clamp(13px,1.82vmin,20px);letter-spacing:-.02em}
.panel.centered{text-align:center}
.panel:has(#sense){width:min(580px,92vw);font-size:clamp(12px,1.86vmin,18px);padding-block:3.1vmin}
.panel:has(#sense) .row{padding-block:.61vmin;min-height:5.2vmin}
.panel:has(#sense) select{padding:.42em .8em}
.panel:has(#sense) p{font-size:.94em;color:#9da9ba;margin-top:.78em}
.panel:has(.guide){width:min(1000px,94vw)}
.panel h2{font:normal max(25px,4vmin)/1.23 Black;letter-spacing:-.035em;margin:.4em 0 .65em}
.panel h3{font:normal max(17px,2.42vmin) Black;color:var(--ice);margin:0 0 .5em}
.panel p,.panel li{line-height:1.77;color:#c9d0de;word-break:keep-all}
.panel p+p{margin-top:1em}
.panel .close{position:absolute;right:2.35vmin;top:2.35vmin;font:normal max(22px,3vmin)/1 Arial;width:1.48em;height:1.48em;color:#cbd2df;background:#ffffff0b;border:1px solid #ffffff19;border-radius:.25em}
.flex{display:flex;gap:1.12vmin;justify-content:center;flex-wrap:wrap;margin-top:3.1vmin}
.guide{display:grid;grid-template-columns:1fr 1fr;align-items:start;gap:2vmin}
.guide section{padding:2vmin;background:#0a0e18;border-radius:.8vmin;border:1px solid #ffffff10}
.row{display:flex;justify-content:space-between;min-height:5.45vmin;gap:1em;padding:.86vmin 0;border-bottom:1px solid #ffffff14;align-items:center}
.row:last-child{border-bottom:0}.row select,.row input[type=text]{border:1px solid #3c4354;padding:.63em .9em;background:#0b1019;color:#fff;border-radius:.45em;min-width:8.4em}
.row input[type=range]{width:45%}.row input{accent-color:var(--yellow)}.row input[type=checkbox]{appearance:none;background:#383f50;padding:.21em;width:2.62em;border-radius:2em;margin:0;transition:background .2s}
.row input[type=checkbox]:before{content:'';display:block;width:1.08em;height:1.08em;background:#fff;border-radius:50%;transition:transform .17s}
.row input[type=checkbox]:checked{background:var(--yellow)}
.row input[type=checkbox]:checked:before{transform:translateX(1.12em);background:#0b0e14}
.overline{font:italic max(13px,1.9vmin) Impact,Black;letter-spacing:.1em;color:var(--yellow)}
@media(max-width:680px){.guide{grid-template-columns:1fr}.panel{border-radius:12px}.flex button{flex-grow:1}}
#hud{pointer-events:none;text-shadow:1px 2px 3px #010312;font-weight:800;--own:var(--ice);--foe:var(--fire)}#hud.m{--own:var(--fire);--foe:var(--ice)}.glass{background:#070e20e8;border:1px solid #9cacd539;padding:1vmin 1.6vmin}
#health,#enemy{position:absolute;top:3%;width:32vw;left:3%;border-left:5px solid var(--own);transform:skew(-7deg)}#enemy{left:auto;right:3%;border:1px solid #9cacd539;border-right:5px solid var(--foe);transform:skew(7deg)}.hpTitle{display:flex;justify-content:space-between;align-items:center;font:2.65vmin Black}.hpTitle b{font:2.65vmin Impact;letter-spacing:.05em}.bar{background:#34405b;height:1.4vmin;position:relative;overflow:hidden}.bar i{display:block;background:var(--own);height:100%;transition:width .1s}#enemy i{background:var(--foe);float:right}#timer{position:absolute;top:2%;left:50%;transform:translateX(-50%);text-align:center;min-width:18vmin;clip-path:polygon(0 0,100% 0,91% 100%,9% 100%)}#time{font:italic 4.5vmin Impact}#area{color:#ffd937;font-size:1.6vmin}
#progress{position:absolute;left:2.4%;bottom:4%;width:22vmin;font-size:1.62vmin}.prow{display:flex;justify-content:space-between;margin:.5vmin 0;align-items:center}.pips{display:flex;gap:.36vmin}.pips i{width:2.4vmin;height:.9vmin;background:#3b4762}.pips i.on{background:var(--own)}#skills{position:absolute;bottom:4%;left:50%;transform:translateX(-50%);display:flex;gap:.65vmin}.skill{min-width:8.7vmin;white-space:nowrap;text-align:center;border-bottom:.36vmin solid var(--own);font-size:1.62vmin;padding:.83vmin}.skill b{display:block;color:var(--yellow);margin-bottom:.5vmin}.skill.muted{opacity:.58}
#prompt,#notice,#training,#warn{position:absolute;left:50%;transform:translateX(-50%);text-align:center;white-space:nowrap}#prompt{bottom:17%;font-size:2.05vmin;border-bottom:3px solid var(--yellow)}#notice{top:20%;font:italic 3.6vmin Black;color:var(--yellow);text-shadow:0 3px 1px black,0 0 12px #060711}#warn{top:13.6%;color:#ffdc66}#training{bottom:26%;background:#071022d9;padding:.9vmin 1.7vmin}#training:empty,#prompt:empty{display:none}
#enemyTag{position:absolute;left:0;top:0;will-change:transform;transform:translate(-50%,-100%);font-size:1.6vmin;text-align:center;color:white;white-space:nowrap;background:#0a0d1bda;padding:.48vmin .95vmin;border-top:3px solid var(--foe)}#enemyTag:after{content:'';position:absolute;bottom:-.88vmin;left:42%;border-top:.9vmin solid var(--foe);border-inline:.7vmin solid transparent}
#cross{position:absolute;top:50%;left:50%;transform:translate(-50%,-50%);width:2.55vmin;height:2.55vmin;border:2px solid white;border-radius:50%;box-shadow:0 0 4px #000;display:grid;place-items:center}#cross:before{content:'';height:4px;width:4px;border-radius:50%;background:white}
#timing{position:absolute;top:53%;left:50%;transform:translate(-50%,-50%);width:46vw;text-align:center;padding:2.5vmin}#exercise{font:3.8vmin Black}#rail{height:3.5vmin;margin:2vmin 0;background:#354463;position:relative}#zone,#needle{height:100%;position:absolute;top:0;background:#37d89d}#needle{background:white;width:5px;box-shadow:0 0 12px #fff;top:-20%;height:140%}#cue{font:2.7vmin Black;color:var(--yellow)}#map{position:absolute;inset:50% auto auto 50%;width:74vmin;transform:translate(-50%,-50%);background:#050f20e8;padding:1.7vmin;pointer-events:auto;text-align:center}#radar{width:58vmin;height:58vmin;margin:1vmin;cursor:crosshair}#corner{position:absolute;right:2.3%;bottom:4%;text-align:right;font-size:1.58vmin;line-height:1.85}#flash{position:absolute;inset:0;pointer-events:none}#count{position:absolute;top:33%;left:50%;transform:translateX(-50%);text-align:center;font:italic 4vmin Black;color:var(--yellow)}#count b{font:italic 12vmin Impact;display:block;color:white}
@media(max-aspect-ratio:5/4){#corner{display:none}}

/* Match presentation */
#hud{background:radial-gradient(ellipse at 50% 44%,transparent 47%,#04091b41 78%,#010414ba 120%),linear-gradient(#03071e6b,transparent 20%,transparent 76%,#02051788)}
#health,#enemy{top:3.1%;width:35.7%;left:2.4%;height:8.5vmin;min-height:46px;border:0;background:linear-gradient(90deg,#040918f7,#0a1326da);padding:1vmin 1.6vmin 1vmin 10.8vmin;clip-path:polygon(0 0,100% 0,97% 100%,0 100%);transform:none;box-shadow:inset 0 2px #ffffff32}
#enemy{left:auto;right:2.4%;padding:1vmin 10.8vmin 1vmin 1.6vmin;clip-path:polygon(0 0,100% 0,100% 100%,3% 100%);background:linear-gradient(270deg,#040918f7,#0a1326da)}
.portrait{position:absolute;top:0;left:0;width:9.8vmin;height:100%;background-color:#0b162e;background-size:332% auto;background-position:23% 42%;clip-path:polygon(0 0,100% 0,81% 100%,0 100%);border-left:.6vmin solid var(--own);filter:saturate(1.13)}
.portrait.bug{background-position:78% 47%}
#enemy .portrait{left:auto;right:0;clip-path:polygon(0 0,100% 0,100% 100%,19% 100%);border-right:.6vmin solid var(--foe);border-left:none}
.hpTitle{font:italic 2.7vmin Black;height:3.35vmin;margin-bottom:.55vmin}.hpTitle b{font:italic 2.65vmin Impact;letter-spacing:.03em}
.hpTitle b small{color:#aab9d0;font-size:78%}.hpTitle span small{font:1.6vmin Impact;color:var(--own);margin-inline:1.2vmin;letter-spacing:.08em}
#enemy .hpTitle{flex-direction:row-reverse}#enemy .hpTitle span{display:flex;flex-direction:row-reverse;align-items:center}#enemy .hpTitle span small{color:var(--foe)}
#health .bar,#enemy .bar{height:1.95vmin;transform:skew(-12deg);box-shadow:inset 0 0 1px 1px #fff2;background:#27344b}
#enemy .bar{transform:skew(12deg)}.bar i{background:linear-gradient(160deg,#d9ffff 0%,var(--own) 32%,var(--own) 75%,color-mix(in srgb,var(--own) 78%,#fff) 100%)}#enemy .bar i{background:linear-gradient(200deg,#fff 0%,var(--foe) 30%,var(--foe))}
#enemy .bar:after,#health .bar:after{content:'';inset:0;position:absolute;background:repeating-linear-gradient(90deg,transparent 0 calc(10% - 2px),#04091b70 calc(10% - 2px) 10%);box-shadow:inset 0 3px #ffffff4a}
#timer{top:1.7%;min-width:19vmin;background:#060b1bf2;border:0;border-top:.38vmin solid var(--yellow);padding:.46vmin 1vmin 1vmin;clip-path:polygon(0 0,100% 0,90% 91%,50% 100%,10% 91%)}
#time{font-size:4.8vmin;letter-spacing:.04em}#area{letter-spacing:.1em;font-size:1.53vmin}
#progress,#corner{bottom:3.2%}#progress{width:22.7vmin;padding:1.12vmin 1.42vmin;background:linear-gradient(90deg,#060c1cf5,#0a1226bd);border:0;border-left:.39vmin solid var(--own);border-top:1px solid #ffffff40}
#progress:before{content:'근육 성장';color:var(--own);letter-spacing:.07em;display:block;font:italic 1.95vmin Black;margin-bottom:.75vmin}
.m #progress:before{content:'모기 진화'}.prow{font-size:1.53vmin;line-height:1.34}.pips{transform:skew(-13deg)}.pips i{background:#38445c;width:2.65vmin;height:.93vmin}
#skills{bottom:3.2%;gap:.7vmin}.skill{position:relative;border:none;border-bottom:.34vmin solid var(--own);padding:1.1vmin .35vmin .68vmin;min-width:9.3vmin;box-shadow:inset 0 1px #ffffff49;display:flex;flex-direction:column;align-items:center;background:linear-gradient(#17233bf5,#070c1df0);clip-path:polygon(10% 0,100% 0,100% 91%,90% 100%,0 100%,0 9%);line-height:1.35}
.skill svg{width:3.4vmin;height:3.4vmin;display:block;color:#fbfcff;stroke:currentColor;stroke-width:1.8;stroke-linecap:round;stroke-linejoin:round;fill:none;margin-bottom:.36vmin}
.skill b{margin:0;color:#ffdf54;font-size:1.5vmin}.skill span{font-size:1.56vmin;font-weight:700;color:#eaf2ff}.skill.muted{opacity:.7}.skill.muted svg{color:#a9b5ce}.skill.muted b{color:#fff}.skill.cool{background:linear-gradient(to top,#112942 0 var(--cool),#060a16 var(--cool) 100%)}
#corner{font-size:1.52vmin;color:#d6e2f3;line-height:2.14}#corner kbd{background:#080f23c9}
#prompt{bottom:17.1%;padding:.89vmin 1.72vmin;font-size:1.86vmin;background:#060b1cef;clip-path:polygon(1vmin 0,100% 0,calc(100% - 1vmin) 100%,0 100%);border:0;border-bottom:.3vmin solid var(--yellow)}
#training{bottom:24.5%;font-size:1.76vmin}
#enemyTag{border-top:0;border-left:.34vmin solid var(--foe);padding:.45vmin .91vmin;background:#030817e8;font-size:1.57vmin;font-weight:700;letter-spacing:.03em}#enemyTag:after{left:46%}
#cross{border:none;box-shadow:none;width:3.5vmin;height:3.5vmin;background:linear-gradient(white,white) center top/2px 25% no-repeat,linear-gradient(white,white) center bottom/2px 25% no-repeat,linear-gradient(white,white) left center/25% 2px no-repeat,linear-gradient(white,white) right center/25% 2px no-repeat;filter:drop-shadow(0 1px 2px #01010d);transition:transform .12s}
#casting{position:absolute;top:54%;left:50%;transform:translateX(-50%);width:16vmin;text-align:center;font-size:1.56vmin;color:white}#casting div{background:#050d20db;padding:.5vmin .85vmin .76vmin;clip-path:polygon(.65vmin 0,100% 0,calc(100% - .65vmin) 100%,0 100%);margin-bottom:.3vmin}#casting i,#casting b{display:block;height:.49vmin}#casting i{background:#344361;margin-top:.45vmin}#casting b{background:#ffda38;box-shadow:0 0 7px #ffc713aa}#cross.hot{transform:translate(-50%,-50%) rotate(45deg) scale(1.22);filter:drop-shadow(0 0 4px #ffb401)}#cross.hot:before{background:#ffe23c}
#timing{top:53%;background:linear-gradient(110deg,#070e20fa,#0b1731e8);border:1px solid #8bbef244;border-top:.38vmin solid var(--ice);clip-path:polygon(1.8vmin 0,100% 0,100% calc(100% - 1.8vmin),calc(100% - 1.8vmin) 100%,0 100%,0 1.8vmin)}
#needle{z-index:2}#zone:after{content:'';position:absolute;top:0;left:37.77778%;width:24.44444%;height:100%;background:#ffeb70;box-shadow:0 0 20px #f7d92d80}
#rail{height:3.15vmin;transform:skew(-8deg);background:repeating-linear-gradient(90deg,#2d3c56 0 calc(5% - 1px),#52617b calc(5% - 1px) 5%)}#rail:after{content:'';position:absolute;left:calc(var(--goal,58%) - .67vmin);top:-1.14vmin;border-inline:.67vmin solid transparent;border-top:.9vmin solid #ffee85}
#cue{font:2.18vmin Black;display:flex;align-items:center;justify-content:center;gap:1.65vmin}#cue span{width:15vmin;text-align:left}#cue span:first-child{text-align:right}.keycap{font:900 3.9vmin Arial;color:#06152b;background:#f2f7ff;box-shadow:0 .43vmin #90aed0,inset 0 0 0 .2vmin #fff;border-radius:.95vmin;text-shadow:none;display:grid;place-items:center;width:6.5vmin;height:5.9vmin}.keycap.active{background:#ffe344;box-shadow:0 .42vmin #b98700,0 0 2.4vmin #ffd50066}#exercise{font:italic 3.5vmin Black}#combo{color:#a8bfdb;font-size:1.65vmin;margin-top:.85vmin}
#impact{position:absolute;left:50%;top:42%;transform:translate(-50%,-50%) rotate(-5deg);color:#fff9de;font:italic 6.3vmin Impact;-webkit-text-stroke:.45vmin #071021;paint-order:stroke fill;text-shadow:.3vmin .35vmin #e11239}
#impact.pop{animation:hitPop .58s ease-out both}@keyframes hitPop{0%{opacity:0;transform:translate(-50%,-30%) scale(1.9)}12%,58%{opacity:1}100%{opacity:0;transform:translate(-50%,-112%) rotate(-7deg) scale(.87)}}
#notice{top:17.5%;font-size:3.5vmin;paint-order:stroke fill;-webkit-text-stroke:.62vmin #060a18}#warn{top:13.5%}
#count{color:#ffdf41;text-shadow:.35vmin .4vmin #060814;-webkit-text-stroke:.7vmin #070919;paint-order:stroke fill}#count b{font-size:14vmin}
#end .panel{border-top-color:var(--yellow)}#end h2{font-size:7.1vmin;line-height:1.12;transform:rotate(-3deg);text-shadow:.28vmin .3vmin #070b19}.record{color:#ffda4d;margin:.35vmin 0 1vmin}
#end .panel,#pause .panel,#shade .panel{animation:openUp .2s ease-out}
@keyframes openUp{from{opacity:0;transform:translateY(1.5vh) scale(.98)}to{opacity:1;transform:none}}
#map{background:#071224f5;border:1px solid #68bdff89;border-top:4px solid var(--ice)}
#map>div{font-size:1.7vmin;line-height:1.6}#map .legend{color:#9fb7d8;font-size:1.6vmin}
#hud.steady *{animation-duration:.01ms!important}
@media(max-aspect-ratio:5/4){.skill{min-width:7.85vmin}#progress{width:19vmin}.pips i{width:1.9vmin}#health,#enemy{width:38%;padding-inline:1.7vmin}.portrait{display:none}}
@media(max-height:500px){#health,#enemy{min-height:0}.hpTitle span small{display:none}}
/* A compact timing strip keeps both hands and the bar visible. */
#hud.lifting #skills,#hud.lifting #corner,#hud.lifting #training{display:none}
#hud.lifting #timing{top:auto;bottom:2.5%;left:50%;transform:translateX(-50%);width:min(58vw,76vmin);padding:1.32vmin 2.4vmin;display:grid;grid-template-columns:1fr auto;align-items:center;gap:.8vmin 1vmin}
#hud.lifting #exercise{font-size:2.55vmin;text-align:left}
#hud.lifting #cue{grid-column:2;grid-row:1;gap:1vmin;font-size:1.86vmin}
#hud.lifting #cue span{width:auto}
#hud.lifting .keycap{font-size:2.8vmin;min-width:4.7vmin;padding:.18vmin 1vmin}
#hud.lifting #rail{grid-column:1/-1;grid-row:2;height:2.1vmin;margin:.6vmin 0 0}
#hud.lifting #combo{grid-column:1/-1;margin:0;font-size:1.42vmin}
#hud.lifting #prompt{left:auto;right:2.5%;transform:none;bottom:4%;font-size:1.65vmin}
#hud.lifting #notice{top:16%;font-size:2vmin}
#condition{position:absolute;top:13.5%;left:2.6%;text-align:left;font:1.8vmin Black;display:flex;gap:.55vmin;flex-direction:column;align-items:flex-start}
#condition b{display:block;background:#230e23e8;border-left:.35vmin solid #ff4160;color:#ffbbbf;padding:.55vmin 1.12vmin}
#condition b.chill{background:#091f38e8;color:#a0eeff;border-color:#54d9ff}
#progress .swollen{color:#ff7587}
@media(max-aspect-ratio:5/4){#hud.lifting #timing{width:72vw}#hud.lifting #progress{display:none}#hud.lifting #prompt{bottom:21%}}
#casting.grabbing{width:24vmin}
#casting .catchBar{border-top:.24vmin solid var(--yellow);background:#141326ed;padding:.8vmin 1.2vmin 1.1vmin;font-weight:900;color:#fff1ad}
#casting .catchBar i,#casting .catchBar b{height:.72vmin}
#hud.m #casting .catchBar{color:#fff;border-color:#ff465c;background:#420a22ef}
#hud.m #casting .catchBar b{background:#ff5365;box-shadow:0 0 8px #ff3c43}
#combo strong{color:#ff9b9f}#rail.drained{outline:1px solid #ff5875aa;box-shadow:0 0 1.4vmin #ee174833}#rail.drained #zone{box-shadow:0 0 1.1vmin #32ffbb77}
#threat{position:absolute;inset:0;pointer-events:none;box-shadow:inset 0 0 7vmin #ff623960;border:.27vmin solid #ff883455}
#threat.direct{box-shadow:inset 0 0 13vmin #ff1534a6;border-color:#ff4056}
#hud.m #casting.danger{top:23%;width:34vmin;z-index:6;pointer-events:none;filter:drop-shadow(0 .5vmin 1vmin #15011885)}
#hud.m #casting.danger.mapped{top:12%}
#hud.m #casting.danger .catchBar{background:linear-gradient(105deg,#461518f7,#261221f7);border-top:.42vmin solid #ffa45a;padding:1vmin 2vmin 1.24vmin}
#hud.m #casting.danger.direct .catchBar{border-color:#ff3b56;background:linear-gradient(110deg,#9e102aff,#340c23f7)}
#casting.danger strong{font-size:2.4vmin;line-height:1.25;font-variant-numeric:tabular-nums}#casting.danger em{display:inline-grid;place-items:center;color:#5d0922;background:#ffdb71;font:italic 2.3vmin Black;width:2.65vmin;height:2.65vmin;border-radius:50%}
#casting.danger small{display:block;font-size:1.72vmin;color:#ffe7bf;padding:.52vmin 0 .33vmin}#hud.m #casting.danger .catchBar b{background:linear-gradient(90deg,#ff2848,#ffab66)}
#casting.throwing{width:23vmin;left:calc(50% + 24vmin);top:51%}#casting.throwing strong{display:block;color:#ffdf44;font-size:2.1vmin;padding:.22vmin}#casting.throwing small{font-size:1.48vmin;display:block;padding-bottom:.23vmin}#casting.throwing i,#casting.throwing b{height:.71vmin}
#map #kidList{display:flex;justify-content:center;gap:.65vmin;align-items:center;height:4.5vmin;margin:.7vmin auto .1vmin;color:#b9d6f3;font-weight:700}
#kidList button{font:800 1.85vmin/1 system-ui;letter-spacing:0;color:#eaf6ff;background:#1c3552;border:1px solid #5686a7;min-width:4.15vmin;height:4vmin;padding:.45vmin .82vmin;clip-path:none;border-radius:.45vmin}
#kidList button[aria-pressed="true"]{background:#ffe459;color:#1a1931;border-color:#ffc734}#kidList button:hover{outline:2px solid white;filter:brightness(1.12)}
#map{max-height:96vh}#radar{display:block;margin:1vmin auto}

#hud.mapping{background:radial-gradient(ellipse at 55% 38%,#182b47,#060d1e 75%);background-color:#060d1e}
#hud.mapping :is(#progress,#corner,#skills,#prompt,#training,#notice,#condition,#impact){display:none}
#hud.mapping #casting,#hud.mapping #warn,#hud.mapping #threat{z-index:7}
#hud.mapping #warn{top:auto;bottom:1%}
#map{--size:min(58vh,44vw);top:54%;width:auto;max-width:98vw;max-height:none;display:flex;align-items:center;gap:2vmin;background:transparent;border:0;padding:0;filter:drop-shadow(0 .7vmin 3vmin #0006)}
#map section{width:calc(var(--size) + 3.4vmin);flex-shrink:0;padding:1.45vmin 1.6vmin;border:1px solid #385778;border-top:.4vmin solid #5adaff;background:linear-gradient(140deg,#132842,#091529 68%);text-align:left}
#map header,.camInfo,.camHelp{display:flex;align-items:center;justify-content:space-between;gap:.7vmin}
#map header{font-size:1.72vmin;color:#ffdc51;white-space:nowrap}
#map strong{font-size:2.15vmin;color:#eff9ff;font-style:italic}
#map #kidList,#channels{display:flex;align-items:center;justify-content:center;gap:.65vmin;margin:1vmin 0 .5vmin;font-size:1.55vmin}
#map button{font:800 1.8vmin/1 system-ui;letter-spacing:0;min-width:4vmin;height:3.9vmin;background:#182f4c;color:#d9edff;border:1px solid #476a8d;border-radius:.35vmin;padding:0 .8vmin;clip-path:none}
#map button:hover{border-color:white}
#map #kidList button[aria-pressed=true]{color:#101734;background:#ffdf45;border-color:#fff6b0}
#map #channels button[aria-pressed=true]{color:#041824;background:#67e7ff;border-color:#e3ffff}
#map #channels button[data-found=true]{box-shadow:0 .28vmin 0 #56f1ad}
#radar{width:var(--size);height:var(--size);margin:.65vmin auto}
.orders,#intel,.camHelp,.camInfo{font-size:1.61vmin;line-height:1.6;color:#ccdef1}
.orders{text-align:center}
#map #surveillance{width:calc(min(70vh,44vw) + 3.4vmin);border-top-color:#fa576e}
#live{font:900 1.75vmin system-ui;color:#ff627c;letter-spacing:.12em}
#lens{aspect-ratio:16/9;position:relative;overflow:hidden;cursor:grab;touch-action:none;background:#020816;border:1px solid #577d96;margin:1.45vmin 0 1vmin}
#lens:active{cursor:grabbing}
#lens #arena{position:absolute;inset:0;width:100%;height:100%;pointer-events:none}
#lens:after{content:'';position:absolute;inset:0;background:repeating-linear-gradient(0deg,#07142614 0 1px,transparent 1px 4px);box-shadow:inset 0 0 5vmin #02041688;pointer-events:none}
#lens span{position:absolute;z-index:1;padding:.45vmin .8vmin;background:#040f23c9;font:800 1.65vmin/1.25 system-ui;color:white;pointer-events:none}
#camNumber{top:1.3vmin;left:1.3vmin}#camRange{bottom:1.3vmin;right:1.3vmin}
#lens i{position:absolute;inset:46% 47.75%;z-index:1;border:.25vmin solid #ffffffad;border-radius:50%;pointer-events:none}
#camHealth{color:#73efbd}#camState{color:#8eddff}
#map #camReset{font-size:1.58vmin;height:3.5vmin}#map #camReset:disabled{opacity:.46}
.camHelp{margin:.9vmin 0 1.45vmin;color:#b6cadf}
#intel{padding:1vmin 1.3vmin;border-left:.36vmin solid #7893b3;background:#071326;color:#c6d8ee}
#intel.found{border-color:#56edbd;color:#8dffdc}
@media(max-aspect-ratio:11/10){
 #map{--size:min(39vh,79vw);flex-direction:column;gap:1vh;top:55%}
 #map section,#map #surveillance{width:min(94vw,60vh);padding:1vmin 1.5vmin}
 #map #surveillance{display:grid;grid-template-columns:54% 44%;gap:.45vh 2%}
 #surveillance header,#channels,#intel{grid-column:1/-1}
 #lens{grid-column:1;grid-row:3/5;margin:0}
 .camInfo,.camHelp{flex-direction:column;justify-content:center;margin:0}
 #map #kidList,#channels{margin:.25vh auto}
}

#hud.opening>:not(#intro){display:none!important}
#intro{display:none;position:absolute;inset:0;overflow:hidden;--accent:#66dfff;background:linear-gradient(0deg,#020610ad,transparent 36%),linear-gradient(90deg,#06091d66,transparent 50%)}
.opening #intro{display:block}
#intro:before,#intro:after{content:'';position:absolute;left:0;right:0;height:7.3%;background:#040711}
#intro:after{bottom:0}#intro:before{top:0}
#introTop{position:absolute;top:2.15%;left:4.2%;font:italic 2.15vmin Black;letter-spacing:.11em;color:#f9faff}
#introClock{position:absolute;top:2%;right:4.2%;font:800 1.85vmin system-ui;letter-spacing:.14em;color:#deebff}
#introLabel{position:absolute;bottom:15vh;left:6vw;padding:0 0 0 2.6vmin;border-left:.69vmin solid var(--accent);text-align:left;transform:skew(-7deg)}
#introSide{font:900 2.25vmin system-ui;letter-spacing:.08em;color:var(--accent)}
#introName{font:italic 9vmin/1.16 Black;text-shadow:.42vmin .42vmin #0d1020}
#introPlace{font-weight:800;color:#edecff;font-size:2.03vmin;letter-spacing:.12em;margin-top:.5vmin}
#introLine{position:absolute;z-index:1;bottom:7.03%;left:0;height:.38vmin;background:var(--accent);box-shadow:0 0 1.5vmin var(--accent)}
#food{position:absolute;top:58%;left:50%;transform:translateX(-50%) skew(-6deg);width:22vmin;border:1px solid #fd7d6d66;background:#130e22ed;padding:.85vmin 1.2vmin;color:#fff;box-shadow:0 .35vmin 1.7vmin #05041455;font-size:1.69vmin}
#food div{display:flex;justify-content:space-between;align-items:center;gap:.6vmin;white-space:nowrap}#food strong{color:#ffab8a}
#food i{height:.7vmin;display:block;background:#553549;margin-top:.65vmin}#food b{height:100%;display:block;background:linear-gradient(90deg,#f32f51,#ff9460)}
#hud.mapping #food{display:none}

/* Shared chrome for the arena, live cameras and training. */
#hud{--hudPlate:#090e19e8;--hudStroke:#ffffff21;text-shadow:0 1px 3px #0009}
#health,#enemy,#timer,#progress,.skill,#prompt,#timing,#training,#food,#map section{border-radius:.85vmin;clip-path:none;background:var(--hudPlate);box-shadow:inset 0 0 0 1px var(--hudStroke),0 .4vmin 1.5vmin #0002}
#health,#enemy{overflow:hidden;height:8.35vmin;padding-block:1vmin}
#health .portrait,#enemy .portrait{clip-path:none;width:9vmin}
#health .portrait{background-position:22% 40%}
#health .portrait.bug,#enemy .portrait.bug{background-position:77% 48%}
.hpTitle{font:normal 2.26vmin Black;align-items:center;line-height:1.35}
.hpTitle b{font:800 2.05vmin 'Segoe UI',sans-serif;letter-spacing:0}
.hpTitle b small{font-size:82%;font-weight:650}
.hpTitle span small{font:800 1.42vmin 'Segoe UI',sans-serif;letter-spacing:.04em;vertical-align:.12em}
#health .bar,#enemy .bar{height:1.48vmin;transform:none;border-radius:.28vmin;box-shadow:none}
#health .bar i{background:var(--own)}#enemy .bar i{background:var(--foe)}
#health .bar:after,#enemy .bar:after{box-shadow:none;background:repeating-linear-gradient(90deg,transparent 0 calc(10% - 1px),#04091b6b calc(10% - 1px) 10%)}
#timer{top:3.1%;min-width:16vmin;border:0;padding:.65vmin 2vmin;height:8.35vmin;display:grid;place-items:center}
#time{font:normal 4.1vmin/1 Impact,Black;letter-spacing:.045em;font-variant-numeric:tabular-nums}
#area{font-size:1.55vmin;color:var(--yellow);letter-spacing:.025em}
#progress{padding:1.4vmin 1.65vmin;border:none;width:24.7vmin;font-size:1.55vmin}
#progress:before{font:normal 1.94vmin Black;letter-spacing:.01em;margin-bottom:.9vmin}
.prow{margin:.63vmin 0;font-size:1.57vmin;color:#f2f5fa}
.h .prow{display:grid;grid-template-columns:1fr 42% 20%}
.h .prow span:last-child{text-align:right;color:#c5cfde;font-variant-numeric:tabular-nums}
.pips{transform:none;gap:.4vmin}.pips i{height:.78vmin;border-radius:.2vmin;flex:1}
#progress small{font-size:1.41vmin;line-height:1.58;color:#d2dbe7}
#skills{gap:.84vmin}
.skill{min-width:9.7vmin;line-height:1.38;gap:.16vmin;padding:1vmin .58vmin .85vmin;border:none}
.skill svg{width:3.15vmin;height:3.15vmin;margin-bottom:.24vmin}
.skill b{font-size:1.55vmin;color:#ffe273;font-weight:800}
.skill span{font-size:1.52vmin;font-weight:700;color:#e5ecf8}
.skill.muted{opacity:.83}.skill.muted span,.skill.muted b,.skill.muted svg{color:#9aa9bd}
.skill.cool{background:linear-gradient(to top,#20374bf2 0 var(--cool),#080d1bed var(--cool) 100%)}
#prompt,#training{border:none;font-weight:700;letter-spacing:-.02em;padding:1.12vmin 1.8vmin;font-size:1.82vmin;color:#eef2fc}
#training{top:13.4%;bottom:auto;color:#fce384;font-size:1.65vmin}
#hud:has(#warn:not(:empty),#notice:not(:empty),#casting.danger) #training{display:none}
#corner{font-size:1.5vmin;color:#d3ddea;line-height:2.29}
#corner kbd,#prompt kbd{background:#141b29eb;border-radius:.36em;border:1px solid #b8c8de55}
#prompt kbd{color:var(--yellow)}
#enemyTag,#condition b,#casting div,#lens,#intel{border-radius:.56vmin}
#hud.lifting #timing{background:#0a101ded;border:1px solid #ffffff24;padding:1.6vmin 2.4vmin}
#hud.lifting #rail{transform:none;border-radius:.32vmin}
#hud.lifting #exercise{font-style:normal}
#map section{background:#101928;border-color:#ffffff1a}
#map #board{border-top-color:#63d6ff}
#map #surveillance{border-top-color:#ff6576}
#map #channels button,#map #kidList button{border-radius:.62vmin}
#progress .brood small{display:block}
#progress .brood.compact{display:grid;grid-template-columns:1fr 1fr;column-gap:1vmin;margin-top:.6vmin}
#progress .brood.compact small{display:flex;align-items:center;gap:.42vmin;white-space:nowrap;font:600 1.32vmin/1.78 system-ui;font-variant-numeric:tabular-nums;color:#c1cada}
#progress .brood b{min-width:1.85vmin;color:#fff;text-align:center}
#progress .brood i{width:2.45vmin;height:.46vmin;background:linear-gradient(to right,#66e4b6 var(--hp),#38425a var(--hp));border-radius:1vmin}
#progress .brood .picked b{color:#ffdb47}
#map #kidList,#map #channels{flex-wrap:wrap;height:auto;min-height:3.9vmin}
#map #kidList:has(button:nth-child(10)),#map #channels:has(button:nth-child(9)){width:100%;display:grid;grid-template-columns:repeat(8,minmax(0,1fr));gap:.48vmin}
#map #kidList:has(button:nth-child(10)){grid-template-columns:1.3fr repeat(8,minmax(0,1fr))}
#map #kidList:has(button:nth-child(10)) button:first-child{grid-row:1/3;height:100%}
#map #kidList button,#map #channels button{min-width:3.9vmin;padding-inline:.58vmin}
#map #kidList:has(button:nth-child(10)) button,#map #channels:has(button:nth-child(9)) button{height:3.52vmin;min-width:0;padding-inline:0}
@media(max-aspect-ratio:11/10){
 #map:has(#kidList button:nth-child(10)){--size:min(34vh,76vw);gap:.65vh;top:54%}
 #map #kidList:has(button:nth-child(10)) button,#map #channels:has(button:nth-child(9)) button{height:3.07vmin}
}
#end .panel{border-top-color:#333b4b}
#end h2{transform:none;text-shadow:none;letter-spacing:-.04em}
#pause .flex,#end .flex{gap:.9em}
#pause .flex button,#end .flex button{padding-inline:1.3em;flex:1;white-space:nowrap}
@media(max-aspect-ratio:5/4){
 #progress{width:22vmin}#progress .prow{font-size:1.46vmin}
 .skill{min-width:8.35vmin}
 #health,#enemy{width:37%;padding-inline:1.5vmin}
}
@media(max-height:520px) and (orientation:landscape){
 #timer{min-width:18vmin}#progress{width:26.5vmin}
 #progress .prow,#corner,.skill span,.skill b{font-size:1.92vmin}.skill{min-width:11.5vmin}
 #training{font-size:2vmin}#prompt{bottom:18.8%}
}
.commonKeys{display:flex;flex-wrap:wrap;gap:.6em 1.8em;padding:1.1em 0 1.5em;color:#ccd4e4}
.binding{display:flex;align-items:center;gap:.85em;font-size:.97em;word-break:keep-all}
.binding kbd{font-size:.92em;margin:0;color:#f0f4ff;background:#20283a;border-color:#364259;white-space:nowrap}
.guide section{--team:#65dfff;background:#0b101b}
.guide section+section{--team:#ff667b}
.guide h3{color:var(--team)}
.guide .binding{padding:.54em 0;border-bottom:1px solid #ffffff0d;display:grid;grid-template-columns:7em 1fr}
.guide .binding kbd{justify-self:start}
.guide details{margin-top:.84em;line-height:1.66}
.guide summary{color:var(--team);cursor:pointer;outline-offset:4px}
.guide details p{margin-top:.85em}
@media(max-width:680px){.commonKeys{gap:.65em 1em}.guide section{padding:1em}}
#home .mast nav button:focus-visible{outline:0;color:white;box-shadow:inset 0 -3px #fff}
#home .side:focus-visible{outline:0}
#home .side:focus-visible .bio{outline:2px solid #fff;outline-offset:1.4vmin;border-radius:.25em}
@media(min-aspect-ratio:1001/1000){
 .side{width:64%;clip-path:polygon(0 0,100% 0,54.7% 100%,0 100%)}
 .side#mos{width:65%;left:auto;right:0;clip-path:polygon(44.6% 0,100% 0,100% 100%,0 100%)}
 .side:after{background-size:155% 100%,155% max(3px,.44vh)}
}
@media(max-aspect-ratio:1/1){
 .side,.side#mos{background-size:183% auto}
 .side#mos{background-position:93% 48%}
}
#bulkStage{position:absolute;left:2.4%;top:12.3%;width:min(33vmin,33vw);padding:.9vmin 1.4vmin;border-radius:.7vmin;color:#edf6ff;background:#080f1fe8;box-shadow:inset 0 0 0 1px #aecbff38;font:700 1.4vmin/1.6 system-ui}
#bulkStage div{display:flex;justify-content:space-between;align-items:baseline}#bulkStage strong{color:#ffdc53;font-size:1.8vmin}#bulkStage i{height:.45vmin;display:block;margin:.45vmin 0;background:linear-gradient(90deg,#ffda47 var(--fill),#ffffff26 var(--fill));border-radius:.5vmin}#bulkStage small{font-size:1.32vmin;color:#a9dfff}
#hud.mapping #bulkStage{display:none}#hud.lifting #bulkStage{top:13%}
#endurance{position:absolute;left:2.4%;top:12.3%;box-sizing:border-box;width:min(33vmin,33vw);padding:1vmin 1.4vmin;background:#080f1fe8;border:1px solid #aecbff38;border-radius:.7vmin;color:#e4f1ff;font:700 1.53vmin/1.3 system-ui;font-variant-numeric:tabular-nums;--wing:#f997a7}
#endurance.human{top:21.6%;--wing:#68deff}
#endurance.rest{--wing:#66edb4}#endurance.low{--wing:#ffbe40}
#endurance div{display:flex;justify-content:space-between}#wingLabel{color:var(--wing)}
#endurance i{display:block;margin-top:.65vmin;height:.62vmin;background:#ffffff25;border-radius:1vmin;overflow:hidden}
#wingFill{display:block;background:var(--wing);height:100%;transform-origin:left;transition:transform 85ms linear}
#hud.mapping #endurance{z-index:12;top:13.4%;left:2.4%}
#timing.holding #rail{box-shadow:0 0 0 1px #6ccaff8a,0 0 1.4vmin #4aabff4d}
#timing.holding .keycap{background:#65cffa;color:#041526;transform:translateY(.12em)}
#timing.releaseReady .keycap{background:#ffd850;color:#251900;box-shadow:0 0 1vmin #ffc72066}
#timing.releaseReady #rail{box-shadow:0 0 0 1px #60efb3,0 0 1.6vmin #60efb34d}
@media(max-aspect-ratio:3/2){#hud.h #skills{gap:.42vmin}#hud.h .skill{min-width:8.6vmin;padding-inline:.25vmin}}
#judgement{position:absolute;bottom:22.8%;left:50%;transform:translateX(-50%);z-index:8;text-align:center;pointer-events:none;white-space:nowrap;--grade:#ffdb4f}
#judgement[data-grade=GOOD]{--grade:#55f1b1}
#judgement[data-grade=MISS]{--grade:#ff667f}
#grade{display:block;font:italic 5.6vmin/1.05 Black,Impact,sans-serif;color:var(--grade);paint-order:stroke fill;-webkit-text-stroke:.85vmin #09101e;text-shadow:0 .52vmin #09101e,0 0 2vmin #000a;letter-spacing:.05em}
#gradeDetail{display:inline-block;color:white;background:#080e1de8;border-bottom:.25vmin solid var(--grade);border-radius:.38vmin;margin-top:.9vmin;padding:.42vmin 1.4vmin;font:800 1.6vmin/1.25 system-ui}
#hud:not(.lifting) #judgement{bottom:32%}
#hud.steady #judgement{transition:none}
#home .mast #trailer{color:#ffdd58}
#home .mast #trailer:hover{color:#fff}
@media(min-aspect-ratio:1/1){.mast nav{gap:1.7vw;font-size:min(1.88vmin,1.24vw);left:52%}}
#film{position:fixed;inset:0;z-index:10;background:radial-gradient(ellipse at center,transparent 48%,#00061080 100%);overflow:hidden}
#filmOverlay{width:100%;height:100%;position:absolute;inset:0;pointer-events:none}
#filmControls{display:flex;align-items:center;gap:1.6em;color:#fff;position:absolute;bottom:0;left:3%;right:3%;height:7.4%;font-size:clamp(11px,1.57vmin,20px);font-weight:800;font-variant-numeric:tabular-nums}
#filmControls button{padding:.55em .2em;white-space:nowrap}
#filmControls button:hover{color:var(--yellow)}
#filmControls #filmBar{flex:1;height:3px;background:#34353a}
#filmProgress{display:block;transform-origin:left;height:100%;background:var(--yellow)}
#filmControls #filmTime{color:#a9acb9;white-space:nowrap}
#filmControls #filmExit{color:#ffdd58}
@media(max-width:560px){#filmControls{gap:.8em}#filmTime{display:none}}
</style></head><body>
<canvas id="arena"></canvas>
<section id="film" hidden aria-label="BULKER SUCKER 트레일러">
 <canvas id="filmOverlay"></canvas>
 <div id="filmControls"><button id="filmPause">Ⅱ　일시정지</button><button id="filmReplay">↺　처음부터</button><div id="filmBar"><i id="filmProgress"></i></div><span id="filmTime"></span><button id="filmExit">로비로　ESC</button></div>
</section>
<main id="home">
<header class="mast">
 <h1 aria-label="BULKER SUCKER"><svg viewBox="0 0 42 36" class="brandMark" aria-hidden="true"><path d="M12 2h8L8 34H0ZM23 2h8L19 34h-8ZM34 2h8L30 34h-8Z"/></svg>BULKER <span>SUCKER</span></h1>
 <nav aria-label="플레이 모드"><span aria-current="page"><svg viewBox="0 0 24 24" aria-hidden="true"><path d="m3 3 4.2 1.1L18 15l-3 3L4.1 7.2 3 3ZM14 19l5-5m-2.5 2.5L21 21M14.2 8.7l4.4-4.6L22 3l-1 3.7-4.7 4.6M9.7 13.8 6 17.5M5 14l5 5m-2.5-2.5L3 21"/></svg>AI 대전</span><button id="friends" title="친구 대전 (P)"><svg viewBox="0 0 24 24" aria-hidden="true"><path d="M14 20v-1.7a4.3 4.3 0 0 0-4.3-4.3H6.3A4.3 4.3 0 0 0 2 18.3V20M11.5 7.4a3.5 3.5 0 1 1-7 0 3.5 3.5 0 0 1 7 0ZM16 4a3.5 3.5 0 0 1 0 6.8M17 14a5 5 0 0 1 5 5v1"/></svg>친구 대전</button><button id="practice" title="훈련장 (T)"><svg viewBox="0 0 24 24" aria-hidden="true"><path d="M7 12h10M2 10v4m20-4v4M4 7h3v10H4zM17 7h3v10h-3zM7 5v14M17 5v14"/></svg>훈련장</button><button id="trailer" title="트레일러 보기"><svg viewBox="0 0 24 24" aria-hidden="true"><rect x="2" y="4" width="20" height="16" rx="3"/><path d="m10 9 5 3-5 3z" fill="currentColor"/></svg>트레일러 보기</button></nav>
 <div class="tools"><button id="help" title="조작법 (H)"><svg viewBox="0 0 24 24" aria-hidden="true"><path d="M3 5q5-2 9 1 4-3 9-1v14q-5-2-9 1-4-3-9-1V5Zm9 1v14"/></svg><span>조작법</span></button><i></i><button class="tool" id="sound" title="소리 켜기 / 끄기" aria-label="소리"></button>
<button class="tool" id="options" title="설정" aria-label="설정"><svg viewBox="0 0 24 24"><path d="M9 3l.6-1h4.8L15 5l2 1 3-.5 2 4-2 2v2l2 2-2 4-3-.5-2 1-1 2h-4l-1-2-2-1-3 .5-2-4 2-2v-2l-2-2 2-4L7 6l2-1Z"/><circle cx="12" cy="12" r="3.3"/></svg></button>
<button class="tool" id="full" title="전체 화면" aria-label="전체 화면"><svg viewBox="0 0 24 24"><path d="M3 9V3H9 M15 3H21V9 M21 15V21H15 M9 21H3V15"/></svg></button></div>
</header>
<section id="duel" aria-label="진영 선택">
 <button id="man" class="side chosen" aria-pressed="true" aria-label="헬창 선택">
  <span class="bio"><span class="code">BULKER</span><span class="identity"><strong>헬창</strong><span class="picked"><svg viewBox="0 0 24 24" aria-hidden="true"><path d="m5 12 4.5 4.5L19 7"/></svg>내 진영</span></span><span class="trait">근육을 키워 모기를 제압하세요.</span></span>
 </button>
 <button id="mos" class="side" aria-pressed="false" aria-label="모기 선택">
  <span class="bio"><span class="code">SUCKER</span><span class="identity"><strong>모기</strong><span class="picked"><svg viewBox="0 0 24 24" aria-hidden="true"><path d="m5 12 4.5 4.5L19 7"/></svg>내 진영</span></span><span class="trait">피를 빨아 진화하고 모기 군단을 지휘하세요.</span></span>
 </button>
 <div class="duelMark" aria-hidden="true">
  <svg viewBox="0 0 160 166"><path fill="#ffdb37" d="M126 0 72 71 90 69 31 166 99 88 82 90Z"/>
  <g fill="#fff" transform="skewX(-14) translate(21 0)"><path d="M22 47H43L46 94 58 47H79L53 118H27Z"/><path d="M83 96H103V102H115V89L89 82Q83 80 83 74V58Q83 46 95 46H123Q135 46 135 58V68H115V62H103V73L128 80Q135 82 135 89V106Q135 119 122 119H95Q83 119 83 107Z"/></g>
 </svg>
 </div>
</section>
<section class="setup" aria-label="AI 대전 설정">
 <div class="choices">
  <div class="setting"><div class="optTitle" id="timeTitle"><svg viewBox="0 0 24 24" aria-hidden="true"><path d="M20.5 13.6a8.5 8.5 0 1 1-17 0 8.5 8.5 0 0 1 17 0ZM10 2h4m-2 0v3m6.5 2.5L20.7 5M12 13.5l3.3-3.4"/></svg>대전 시간</div>
   <div class="segments" id="duration" role="group" aria-labelledby="timeTitle"><button data-time="0" aria-pressed="true">3분</button><button data-time="1" aria-pressed="false">12분</button></div>
  </div>
  <div class="setting"><div class="optTitle" id="levelTitle"><svg viewBox="0 0 24 24" aria-hidden="true"><path d="M3 17a9.5 9.5 0 1 1 18 0ZM12 15l4.5-5.5M5.5 10l1.6 1.1M12 6v1.6"/></svg>AI 난이도</div>
   <div class="segments" id="difficulty" role="group" aria-labelledby="levelTitle"><button data-level="0"><i class="strength" aria-hidden="true"><i></i><i></i><i></i></i>쉬움</button><button data-level="1"><i class="strength" aria-hidden="true"><i></i><i></i><i></i></i>보통</button><button data-level="2"><i class="strength" aria-hidden="true"><i></i><i></i><i></i></i>어려움</button></div>
  </div>
  <button id="play"><span>게임 시작</span><svg viewBox="0 0 24 24" aria-hidden="true"><path d="M4 4l8 8-8 8M13 4l8 8-8 8"/></svg></button>
 </div>
</section>
<footer class="keys"><div><span><kbd>←</kbd><kbd>→</kbd>진영 선택</span><span><kbd>Enter</kbd>게임 시작</span><span><kbd>P</kbd>친구 대전</span><span><kbd>T</kbd>훈련장</span></div><small>GATTI <b></b> V4.0</small></footer>
</main>
<div id="hud" hidden><div id="flash"></div><div id="impact"></div><div id="health" class="glass"></div><div id="enemy" class="glass"></div><div id="timer" class="glass"><div id="time"></div><div id="area"></div></div><div id="bulkStage"></div><div id="endurance" hidden><div><span id="wingLabel"></span><b id="wingTime"></b></div><i><b id="wingFill"></b></i></div><div id="progress" class="glass"></div><div id="skills"></div><div id="prompt" class="glass"></div><div id="notice"></div><div id="warn"></div><div id="condition"></div><div id="training"></div><div id="enemyTag"></div><div id="cross"></div><div id="threat" hidden></div><div id="casting" hidden></div><div id="judgement" role="status" aria-live="polite" hidden><strong id="grade"></strong><span id="gradeDetail"></span></div><div id="timing" class="glass" hidden><div id="exercise"></div><div id="rail"><i id="zone"></i><i id="needle"></i></div><div id="cue"></div><div id="combo"></div></div><div id="corner"></div><div id="count"></div>
<div id="food" hidden><div><strong id="foodName">행인</strong><span id="foodValue"></span></div><i><b id="foodFill"></b></i></div>
<div id="intro"><span id="introTop">BULKER SUCKER</span><span id="introClock"></span><div id="introLabel"><div id="introSide"></div><div id="introName"></div><div id="introPlace"></div></div><i id="introLine"></i></div>
<div id="map" hidden>
<section id="board">
 <header><strong>전술 지도</strong><span id="selected"></span></header>
 <div id="kidList"></div>
 <canvas id="radar" width="640" height="640"></canvas>
 <div class="orders">좌클릭 이동 / 흡혈　·　우클릭 자동 사격<br>Shift 추가 선택　·　Esc 선택 해제　·　Q 닫기</div>
</section>
<section id="surveillance" hidden>
 <header><strong>자식모기 CCTV</strong><span id="live">● LIVE</span></header>
 <div id="channels"></div>
 <div id="lens"><span id="camNumber"></span><span id="camRange"></span><i></i></div>
 <div class="camInfo"><b id="camState"></b><span id="camHealth"></span></div>
 <div class="camHelp"><span id="camHint">화면을 드래그해 둘러보세요</span><button id="camReset">시선 복귀</button></div>
 <div id="intel"></div>
</section>
</div></div>
<div id="pause" hidden><div class="panel centered"><div class="overline">BULKER SUCKER</div><h2 id="pauseTitle">일시 정지</h2><p id="pauseMsg"></p><div class="flex"><button class="primary" id="resume">계속하기</button><button class="secondary" id="controls">조작법</button><button class="secondary" id="quit">로비로</button></div></div></div>
<div id="end" hidden><div class="panel centered"><div class="overline">MATCH RESULT</div><h2 id="result"></h2><div id="record" class="record"></div><div id="stats"></div><div class="flex"><button class="primary" id="again">재대결</button><button class="secondary" id="lobby">로비로</button></div></div></div>
<div id="wait" hidden><div class="panel centered"><div class="overline">FRIEND MATCH</div><h2 id="waitTitle">친구를 기다리는 중</h2><p id="waitText"></p><div class="flex"><button class="primary" id="copyRoom" hidden>초대 링크 복사</button><button class="secondary" id="cancel">로비로</button></div></div></div>
<div id="shade" role="dialog" aria-modal="true" aria-labelledby="dialogTitle" hidden><div class="panel"><button class="close" aria-label="닫기" id="close">×</button><div id="dialog"></div></div></div>
<script>~THREE~</script><script>~SIM~</script><script>~WORLD~</script><script>~APP~</script><script>~TRAILER~</script></body></html>
