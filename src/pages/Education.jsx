import {useEffect,useRef} from 'react';
import {still} from '../pointer.js';

/* The student from the home page climbs to where they are now, and goes to whichever step is pointed at or tapped.
   They move one step at a time along a path through open air, so they never pass through a box */
const WIDE=28,TALL=56;
function climb(steps){
  const man=steps.querySelector('.walker'),all=[...steps.querySelectorAll('.step')];
  let on=still.matches?2:0,goal=on,built=still.matches?3:0,held=false,busy=false,gone=false,timer=0;
  const stacked=()=>all[0].offsetLeft===all[1].offsetLeft;
  const spot=i=>{
    const s=all[i],big=s.querySelector('.big');
    /* side by side: on top of the step. Stacked on a phone: beside the big text, where there is room */
    return[s.offsetLeft+s.offsetWidth-WIDE-Math.round(s.offsetWidth*.12),stacked()?big.offsetTop+big.offsetHeight-TALL-8:s.offsetTop-TALL];
  };
  const place=()=>{if(!busy){const[x,y]=spot(on);man.style.translate=x+'px '+y+'px'}};
  /* [x, y, milliseconds to get there, easing] */
  const path=to=>{
    const[x,y]=spot(to);
    if(to>on){const edge=all[to].offsetLeft;return[[edge-WIDE,y-14,200,'ease-out'],[edge+8,y,110,'ease-in'],[x,y,260,'linear']]} /* jump clear of the top, land on it, walk on */
    return[[all[on].offsetLeft-WIDE,spot(on)[1],280,'linear'],[x,y,200,'ease-in']]; /* walk right off the edge, then fall */
  };
  const hop=async to=>{
    if(stacked()){ /* one box above another leaves no open air, so fade out and in instead */
      await man.animate({opacity:[1,0]},150).finished;
      const[x,y]=spot(to);man.style.translate=x+'px '+y+'px';
      return man.animate({opacity:[0,1]},200).finished;
    }
    man.classList.toggle('left',to<on);
    let from=spot(on);
    for(const[x,y,ms,easing]of path(to)){
      await man.animate({translate:[from[0]+'px '+from[1]+'px',x+'px '+y+'px']},{duration:ms,easing,fill:'forwards'}).finished;
      from=[x,y];
    }
  };
  const go=async()=>{
    if(busy)return; /* already moving: the loop below picks up the new goal at the next step */
    if(still.matches){on=goal;return place()}
    busy=true;man.classList.add('walk');
    try{while(on!==goal&&!gone){const to=on+Math.sign(goal-on);await hop(to);on=to}}catch{} /* cancelled when the page is left */
    busy=false;man.classList.remove('walk','left');place();for(const m of man.getAnimations())m.cancel();
  };
  const later=ms=>{clearTimeout(timer);timer=setTimeout(()=>{held=false;goal=built-1;go()},ms)};
  /* appears once the first step has been built, then climbs only onto steps that are there */
  const rise=e=>{
    if(e.animationName!=='build')return;
    built=Math.max(built,all.indexOf(e.target)+1);
    if(!man.classList.contains('here'))man.classList.add('here');
    if(!held)later(600);
  };
  const point=e=>{const i=all.indexOf(e.target.closest('.step'));if(i>=0&&i<built){clearTimeout(timer);held=e.pointerType==='mouse';goal=i;go()}};
  const back=e=>{if(e.pointerType==='mouse'&&built)later(500)};
  place();
  if(still.matches)man.classList.add('here');
  steps.addEventListener('animationend',rise);steps.addEventListener('pointerover',point);steps.addEventListener('pointerleave',back);
  const fit=new ResizeObserver(place);fit.observe(steps);
  return()=>{
    gone=true;clearTimeout(timer);fit.disconnect();for(const m of man.getAnimations())m.cancel();
    steps.removeEventListener('animationend',rise);steps.removeEventListener('pointerover',point);steps.removeEventListener('pointerleave',back);
  };
}

export default function Education(){
  const steps=useRef(null);
  useEffect(()=>climb(steps.current),[]);
  return <section className="band"><div className="wrap">
    <h1 className="title">Education, one step at a time</h1>
    <div className="steps" ref={steps}>
      <div className="step"><span className="big">3.30 GPA</span><h3>SEE</h3><p>Secondary Education Examination</p><p>New Little Buddha Secondary School</p></div>
      <div className="step"><span className="big">3.44 GPA</span><h3>+2</h3><p>Higher Secondary Education</p><p>Manimukunda College</p></div>
      <div className="step"><span className="big">Now</span><h3>BCA</h3><p>Bachelor of Computer Applications</p><p>Ambition Guru</p></div>
      <div className="walker" aria-hidden="true"><span><svg viewBox="0 0 8 16" shapeRendering="crispEdges">
        <path fill="#3b2718" d="M1 0h6v2H1zM0 1h2v4H0z"/><path fill="#c99470" d="M2 2h5v4H2zM6 9h2v1H6z"/><path fill="#16110e" d="M5 3h1v1H5z"/>
        <path fill="#2f6fb5" d="M1 6h6v5H1z"/><path fill="#a64823" d="M0 6h2v4H0z"/>
        <path className="a" fill="#5a3d27" d="M2 11h2v5H2zM5 11h2v5H5z"/><path className="b" fill="#5a3d27" d="M2 11h5v2H2zM1 13h2v3H1zM6 13h2v2H6z"/>
      </svg></span></div>
    </div>
  </div></section>;
}
