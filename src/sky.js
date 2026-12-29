/* The day/night sky: the canvases, the page colours and the turn between them.
   It animates outside React, which only mounts the canvases and reads whether it is night. */
import {useSyncExternalStore} from 'react';
import {FLAGS,painter} from './pixels.js';
import {at,follow,still} from './pointer.js';

/* Hero scene, only there while the home page is open */
const W=320,H=110;
let hero=null;
/* Each part is painted on its own small canvas, and only when it changes. compose() then lays them over each other at
   screen size, so a frame costs a few image copies and everything glides between the art's big pixels */
const DEPTH={stars:1,clouds:2,far:3,mid:4,near:6,flags:6,roofs:9},EDGE=12,layers={}; /* back to front. The number is how far, in art pixels, a layer moves with the mouse */
let paint=null,P=null;
const px=(c,x,y,w,h)=>paint(c,x+EDGE,y,w,h);
/* gets a layer ready to paint, unless it already shows this state */
const stale=(name,state)=>{
  const l=layers[name]??={cv:Object.assign(document.createElement('canvas'),{width:W+EDGE*2,height:H})};
  if(l.state===state)return false;
  l.state=state;l.cv.getContext('2d').clearRect(0,0,W+EDGE*2,H);paint=l.paint??=painter(l.cv);return true;
};
const shift=k=>-(at.x/innerWidth*2-1)*at.near*k;
function compose(t){
  const{cv,coder,scale}=hero,S=cv.width/W,g=cv.getContext('2d');
  g.imageSmoothingEnabled=false;g.clearRect(0,0,cv.width,cv.height);
  for(const n in DEPTH){
    if(n!=='clouds'){g.drawImage(layers[n].cv,Math.round((shift(DEPTH[n])-EDGE)*S),0,(W+EDGE*2)*S,H*S);continue}
    g.fillStyle=P.cloud;
    for(const[a,y,w]of[[20,12,34],[130,6,26],[235,14,40]]){
      const x=Math.round(((a+t*1.5)%(W+60)-50+shift(DEPTH[n]))*S);
      g.fillRect(x,y*S,w*S,4*S);g.fillRect(x+6*S,(y-3)*S,(w-16)*S,3*S);
    }
  }
  coder.style.translate=(shift(9)*scale).toFixed(1)+'px 0'; /* the student's button stays on the student */
}
const DAY={cloud:'#efe3cc',far:'#b9cbd6',farShade:'#9db4c3',snow:'#ffffff',mid:'#7c9c7a',near:'#49734d',white:'#fffdf8',shade:'#dccfb8',win:'#5a3d27',brick:['#a64823','#b8643c','#8a3a1b']};
const NIGHT={cloud:'#2a2f5c',far:'#4a5488',farShade:'#3b4474',snow:'#cfd6f2',mid:'#2c4650',near:'#1f3a34',white:'#d9d6e6',shade:'#a6a3c0',win:'#ffd56a',brick:['#6d3426','#7d4330','#57281d']};
const PEAKS=[[18,46],[62,30],[104,40],[150,16],[196,34],[250,24],[300,42]];
const root=document.documentElement;
let night=root.classList.contains('night');
let q=night?1:0; /* 0 is day, 1 is night, and the turn passes through everything between */
const clamp=v=>Math.min(1,Math.max(0,v)),smooth=v=>{v=clamp(v);return v*v*(3-2*v)};
const rgb=h=>[1,3,5].map(i=>parseInt(h.slice(i,i+2),16));
const mix=(a,b,k)=>{const A=rgb(a),B=rgb(b);return'#'+A.map((v,i)=>Math.round(v+(B[i]-v)*k).toString(16).padStart(2,'0')).join('')};
const palette=k=>{const P={};for(const n in DAY)P[n]=Array.isArray(DAY[n])?DAY[n].map((c,i)=>mix(c,NIGHT[n][i],k)):mix(DAY[n],NIGHT[n],k);return P};
const ridge=x=>Math.min(...PEAKS.map(([a,b])=>b+Math.abs(x-a)*.85))+((x*7)%5>2?1:0);
function paintScene(t){
  P=palette(q);
  if(stale('stars',q>.4?q+'|'+Math.floor(t):''))for(let i=0;i<50;i++)if(q>.4+(i*83)%W/W*.5)px((i+Math.floor(t))%9?'#aab0dc':'#fff',(i*83)%W,(i*37)%44);
  /* the land runs on past both edges, so a shifted layer never shows a gap */
  if(stale('far',q))for(let x=-10;x<W+10;x++){
    const y=Math.round(ridge(x)),p=PEAKS.reduce((m,q)=>q[1]+Math.abs(q[0]-x)*.85<m[1]+Math.abs(m[0]-x)*.85?q:m);
    px(x>p[0]?P.farShade:P.far,x,y,1,H-y);
    const s=p[1]+13+[0,3,5,2,4,1][(x+12)%6]-y;if(s>0)px(P.snow,x,y,1,s);
  }
  if(stale('mid',q))for(let x=-10;x<W+10;x++){
    const m=68+Math.round(Math.sin(x/19)*5+Math.sin(x/7)*1.5);px(P.mid,x,m,1,H-m);
  }
  const c=230,b=96;
  if(stale('near',q)){
  for(let x=-10;x<W+10;x++){
    const n=82+Math.round(Math.sin(x/27+2)*4);px(P.near,x,n,1,H-n);
  }
  /* stupa */
  px(P.shade,c-38,b-6,76,20);px(P.white,c-38,b-6,76,2);
  px(P.white,c-31,b-13,62,7);px(P.shade,c-31,b-8,62,2);
  for(let i=0;i<24;i++){const w=Math.round(Math.sqrt(1-(i/24)**2)*25);px(P.white,c-w,b-14-i,w*2,1);px(P.shade,c+w-Math.ceil(w/4),b-14-i,Math.ceil(w/4),1)}
  px('#c9a24a',c-8,b-46,16,10);px('#ecd290',c-8,b-46,16,2);
  for(const e of[-6,2]){px('#fffdf8',c+e,b-42,4,2);px('#1f1f1f',c+e+1,b-42,2,2);px('#8a3a1b',c+e,b-43,4,1)}
  px('#8a3a1b',c-1,b-40,1,3);
  for(let i=0;i<9;i++)px(i%2?'#a5835c':'#c9a24a',c-7+i*.7,b-48-i*2,14-i*1.4,2);
  px('#ecd290',c-1,b-70,2,5);
  }
  if(stale('flags',q+'|'+t))for(const[ex,ey]of[[150,84],[312,82]])for(let i=1;i<24;i++){
    const f=i/24,x=c+(ex-c)*f,y=b-67+(ey-b+67)*f+Math.sin(f*Math.PI)*9;
    px(q>.5?'#8a8fb8':'#5a3d27',x,y,2,1);
    if(i%2)px(FLAGS[(i>>1)%5],x,y+1+(Math.sin(t*3+i)>.3?1:0),3,3);
  }
  /* rooftops */
  const tap=typing?Math.floor(t*9)%2:0;
  if(!stale('roofs',q+'|'+typing+tap))return;
  px(P.brick[0],-10,H-14,10,14);px(P.shade,-10,H-14,10,2);
  let x=0,i=0;
  while(x<W+10){
    const w=17+(i*11)%12,h=(x>180&&x<272)?7+(i*3)%4:14+(i*7)%13,y=H-h;
    px(P.brick[i%3],x,y,w-1,h);px(P.shade,x-1,y,w+1,2);
    for(let a=x+3;a<x+w-5;a+=6)for(let d=y+5;d<H-3;d+=7)px(q>.4+(a*7+d*3)%10*.05?((a+d)%5?NIGHT.win:'#3a231a'):DAY.win,a,d,3,4); /* lamps come on one by one */
    x+=w;i++;
  }
  /* student on the roof */
  const sx=MAN.x,sy=MAN.y;
  px(P.brick[0],sx-14,sy+7,40,20);px(P.shade,sx-15,sy+6,42,2);
  px('#16110e',sx,sy-12,7,3);px('#16110e',sx-1,sy-11,2,5);px('#c99470',sx+1,sy-9,6,5);px('#16110e',sx+5,sy-8);
  px('#2f6fb5',sx-1,sy-4,8,7);px('#c99470',sx+6,sy-tap,typing?3:4,2);if(typing)px('#c99470',sx+9,sy-1+tap,2,2);
  px('#2a1f17',sx,sy+3,11,3);
  px('#3b2718',sx+9,sy+2,6,1);px('#3b2718',sx+14,sy-3,1,5);if(q>.5||typing)px(tap?'#e4f3ff':'#bfe3ff',sx+13,sy-3,1,4);
}

/* The student types while someone points at them */
const MAN={x:130,y:86};
let typing=false;
export const type=on=>{typing=on&&!still.matches;if(hero&&!run)draw()};

/* Background field: birds by day, stars by night */
const PX=3;
let fc=null,fg=null;
let FW=0,FH=0;
const rnd=i=>{const s=Math.sin(i*127.1+11.7)*43758.5453;return s-Math.floor(s)};
/* birds keep away from the pointer: gives how far to push something at x,y */
const push=(x,y,far)=>{const dx=x-at.x/PX,dy=y-at.y/PX,d=Math.hypot(dx,dy)||1,k=at.near*smooth(1-d/far);return{k,x:dx/d,y:dy/d}};
const wrap=(v,n)=>(v%n+n)%n;
/* the canvas has the screen's own pixels, so things drawn in big pixels can still move by small ones. U is the size of a big one */
let U=PX;
const size=()=>{U=PX*Math.min(2,devicePixelRatio);FW=fc.clientWidth/PX;FH=fc.clientHeight/PX;fc.width=Math.round(FW*U);fc.height=Math.round(FH*U)};
const sprite=(x,y,dots)=>{const X=Math.round(x*U),Y=Math.round(y*U);for(const[a,b,w,h]of dots)fg.fillRect(X+Math.round(a*U),Y+Math.round(b*U),Math.round(w*U),Math.round(h*U))};
const BIRD=[-1,1].map(up=>[[0,0,1,1],[-2,up,2,1],[1,up,2,1]]),STAR=[[0,0,1,1]],BRIGHT=[[-1,0,3,1],[0,-1,1,3]];
const flap=[]; /* each bird keeps its own wingbeat, so speeding up never makes it stutter */
let last=0;
/* where the words are on the page, measured a few times a second rather than every frame */
let words=[];
const measure=()=>{words=[...document.querySelectorAll('h1,h2,.lede,.cap>*')].map(el=>{const r=el.getBoundingClientRect();return[r.left/PX-2,(r.top+scrollY)/PX-1,r.width/PX+4,r.height/PX+2]})};
function drawField(t){
  fg.clearRect(0,0,fc.width,fc.height);
  const dt=Math.min(.2,Math.max(0,t-last));last=t;
  const sunk=still.matches?0:scrollY/PX; /* the sky scrolls slower than the page */
  const birds=Math.round(8+FW/45),stars=Math.round(FW*FH/900),away=smooth(q/.6);
  if(away<1){fg.fillStyle='#a5835c';fg.globalAlpha=.6*(1-away);
    for(let i=0;i<birds;i++){
      let x=(rnd(i)*(FW+40)+t*(1.5+rnd(i+50)*2)+away*FW*.5)%(FW+40)-20,y=wrap(rnd(i+99)*FH-sunk*.25,FH)-away*FH*.25;
      const p=push(x,y,46);x+=p.x*p.k*30;y+=p.y*p.k*30;
      flap[i]=(flap[i]??i*2)+dt*(5+9*Math.min(1,p.k*3));
      sprite(x,y,BIRD[Math.sin(flap[i])>0?0:1]);
    }}
  /* stars sweep in from the east, on the left */
  for(let i=0;i<stars;i++){
    const u=rnd(i+300),a=clamp((q-.35-u*.5)/.12);if(!a)continue;
    fg.fillStyle=i%6?'#aab0dc':'#fff8e6';const x=u*FW,y=wrap(rnd(i+700)*FH-sunk*.12,FH),{k}=push(x,y,48);
    fg.globalAlpha=a*Math.min(1,.3+.45*Math.abs(Math.sin(t*.8+i))+k*.7);
    sprite(x,y,i%17===0||k>.45?BRIGHT:STAR);
  }
  fg.globalAlpha=1;
  /* keep clear of the words, where a star would read as punctuation */
  for(const[x,y,w,h]of words){const top=y-scrollY/PX;if(top+h>0&&top<FH)fg.clearRect(x*U,top*U,w*U,h*U)}
}

let seen=true,run=null;
let art=0,soft=0,busy=0,raf=0;
/* repaint is false for the frames in between, which only move what is already painted */
export const draw=(repaint=true)=>{
  const now=performance.now(),t=still.matches?0:now/1000;soft=now;
  if(repaint){art=now;if(fc)measure();if(hero&&seen)paintScene(t)}
  if(hero&&seen)compose(t);
  if(fc)drawField(t);
};
/* every frame while the pointer or the page moves. Otherwise 30 a second, enough for birds and clouds this slow */
const stir=()=>{busy=performance.now()+150};
const live=now=>{
  raf=requestAnimationFrame(live);
  if(run||still.matches||now>busy&&now-soft<30)return;
  draw(now-art>(typing?110:160));
};

/* Mounting: each returns its own clean-up, for useEffect */
export function mountField(el){
  fc=el;fg=el.getContext('2d');
  const fit=()=>{size();draw()};
  fit();addEventListener('resize',fit);addEventListener('scroll',stir,{passive:true});
  const quiet=follow(stir);
  raf=requestAnimationFrame(live);
  return()=>{quiet();removeEventListener('scroll',stir);removeEventListener('resize',fit);cancelAnimationFrame(raf);fc=fg=null};
}
export function mountHero(el){
  const $=s=>el.querySelector(s),cv=$('#scene');
  hero={cv,sun:$('#sun'),orbs:[$('.orb.day'),$('.orb.moon')],dusk:$('#dusk'),name:$('h1'),coder:$('.coder'),scale:1};seen=true;
  /* the drawing covers the canvas's box (object-fit in the stylesheet), so work out where that puts the student */
  const fit=()=>{
    const w=cv.offsetWidth,h=cv.offsetHeight,scale=hero.scale=Math.max(w/W,h/H),left=(w-W*scale)*.72,top=cv.offsetTop+h-H*scale;
    const S=Math.min(8,Math.max(2,Math.ceil(scale*Math.min(devicePixelRatio,2))));
    if(cv.width!==W*S){cv.width=W*S;cv.height=H*S}
    const x=left+(MAN.x-4)*scale,box=Math.min(330,w-32);
    const put=(n,v)=>hero.coder.style.setProperty(n,v.toFixed(1)+'px');
    put('--x',x);put('--y',top+(MAN.y-14)*scale);put('--w',22*scale);put('--h',19*scale);
    put('--box',box);put('--say',Math.min(Math.max(16,x-box*.3),w-box-16)-x);put('--tail',18*scale); /* keeps the window on the screen */
    draw();
  };
  fit();const size=new ResizeObserver(fit);size.observe(cv);size.observe(el);
  const eye=new IntersectionObserver(e=>{seen=e[0].isIntersecting;if(seen)draw()});
  eye.observe(cv);
  return()=>{type(false);eye.disconnect();size.disconnect();hero=null};
}

/* Page colours, read from the stylesheet so they live in one place */
const VARS=['--page','--ink','--muted','--clay','--clay-dark','--rule','--rule-dark','--parch','--navy','--band'];
const hex=c=>{const g=document.createElement('canvas').getContext('2d');g.fillStyle=c;return g.fillStyle}; /* the build may shorten colours, and mix() needs #rrggbb */
const read=on=>{root.classList.toggle('night',on);const c=getComputedStyle(root);return VARS.map(v=>hex(c.getPropertyValue(v).trim()))};
const LOOK=[read(false),read(true)];root.classList.toggle('night',night);

/* Tells React when night changes */
const ears=new Set();
const listen=f=>{ears.add(f);return()=>ears.delete(f)};
export const useNight=()=>useSyncExternalStore(listen,()=>night);
const label=()=>{
  document.querySelector('meta[name=theme-color]').content=night?'#151b2d':'#57391f';
  ears.forEach(f=>f());
};
label();

/* The turn: p runs 0 to 1. One body sets in the west behind the mountains, the other rises in the east */
const SPAN=3800;
function poseOrbs(p,dusk){
  const {sun,cv,orbs}=hero;
  const d=sun.offsetWidth,D=Math.max(d,cv.offsetTop+cv.offsetHeight*.5-sun.offsetTop-d/2),rest=.35;
  const low=Math.acos(clamp((.5*D-.85*d)/(1.6*D)));
  const put=(el,a)=>{el.style.opacity=1;el.style.transform=`translate(${(.3*D*(Math.sin(a)-Math.sin(rest))).toFixed(1)}px,${(1.5*D-1.6*D*Math.cos(a)).toFixed(1)}px)`};
  put(orbs[dusk?0:1],rest+(low-rest)*smooth(p/.56));
  put(orbs[dusk?1:0],-low+(rest+low)*smooth((p-.36)/.64));
}
function pose(p){
  const dusk=run.to;
  if(hero)poseOrbs(p,dusk);
  const k=smooth((p-.2)/.6),gold=Math.sin(Math.PI*k);
  q=dusk?k:1-k;
  root.classList.toggle('night',q>.5);
  VARS.forEach((v,i)=>{
    /* text melts into the page and out again in about a second. Any slower and it would be unreadable for too long */
    const k=/ink|muted|clay/.test(v)?smooth((q-.2)/.6):q;
    let c=mix(LOOK[0][i],LOOK[1][i],k);
    if(v==='--page')c=mix(c,dusk?'#d98a5a':'#dba0a0',gold*.38);
    root.style.setProperty(v,c);
  });
  if(hero){ /* the name turns letter by letter, in motion.css */
    hero.dusk.style.opacity=gold;
    hero.name.classList.add('turning');
    const ink=VARS.indexOf('--ink');
    for(const[n,v]of[['--turn',q.toFixed(4)],['--ink-day',LOOK[0][ink]],['--ink-night',LOOK[1][ink]]])hero.name.style.setProperty(n,v);
  }
}
function finish(){
  if(hero){for(const o of hero.orbs)o.style.opacity=o.style.transform='';hero.dusk.style.opacity='';hero.name.classList.remove('turning')}
  VARS.forEach(v=>root.style.removeProperty(v));
  run=null;q=night?1:0;root.classList.toggle('night',night);draw();
}
function tick(now){
  if(!run)return;
  const dt=Math.min(48,now-(run.t||now));run.t=now;
  run.p=clamp(run.p+run.dir*dt/SPAN);
  if(run.dir>0?run.p>=1:run.p<=0&&dt)return finish();
  pose(run.p);draw(now-art>40);requestAnimationFrame(tick);
}
export const flip=()=>{
  night=!night;label();
  try{localStorage.setItem('theme',night?'night':'day')}catch{}
  if(run){run.dir=-run.dir;return} /* pressed again on the way: the sky turns back */
  if(still.matches)return finish();
  run={to:night,p:0,dir:1,t:0};requestAnimationFrame(tick);
};
