import {useEffect,useRef} from 'react';
import {CROWD,drawStage} from '../pixels.js';
import {still} from '../pointer.js';

/* The curtains open when the stage is first seen. Students near the mouse raise a hand; a tap or click raises them all */
function perform(cv){
  if(still.matches)return drawStage(cv);
  const hands=CROWD.map(()=>0);
  let seen=false,open=0,mx=-99,my=-99,cheer=0,raf=0,last=0;
  const frame=now=>{
    raf=seen?requestAnimationFrame(frame):0;
    if(now-last<50)return; /* 20 frames a second suits pixel art */
    const dt=Math.min(100,now-last);last=now;
    open=Math.min(1,open+dt/1100);
    CROWD.forEach(({x,y},n)=>{
      const want=now<cheer?.6+.4*Math.sin(now/90+n):Math.max(0,1-Math.hypot(x+3-mx,(y+6-my)*.8)/30);
      hands[n]+=(want-hands[n])*.35;
    });
    drawStage(cv,{open:open*open*(3-2*open),t:now/1000,hands});
  };
  const move=e=>{if(e.pointerType==='mouse'){const r=cv.getBoundingClientRect();mx=(e.clientX-r.left)/r.width*200;my=(e.clientY-r.top)/r.height*92}};
  const leave=()=>{mx=my=-99},tap=()=>{cheer=performance.now()+1600};
  drawStage(cv,{open:0});
  const eye=new IntersectionObserver(e=>{seen=e[0].isIntersecting;if(seen&&!raf)raf=requestAnimationFrame(frame)},{threshold:.3});
  eye.observe(cv);
  cv.addEventListener('pointermove',move,{passive:true});cv.addEventListener('pointerleave',leave);cv.addEventListener('click',tap);
  return()=>{eye.disconnect();cancelAnimationFrame(raf);cv.removeEventListener('pointermove',move);cv.removeEventListener('pointerleave',leave);cv.removeEventListener('click',tap)};
}

export default function Leadership(){
  const stage=useRef(null);
  useEffect(()=>perform(stage.current),[]);
  return <section className="band"><div className="wrap">
    <h1 className="title">Two years helping with school assemblies</h1>
    <div className="panel mt-9">
      <div className="frame" style={{'--c':'#a64823'}}><div className="win">
        <canvas id="stage" ref={stage} width="200" height="92" role="img" aria-label="Pixel-art school assembly: a speaker at a microphone in front of rows of students"/>
      </div></div>
      <div className="cap">
        <h3>Leadership at school</h3>
        <ul className="pix">
          <li>Helped manage school assemblies for two years</li>
          <li>Coordinated announcements, presentations and student programs</li>
          <li>Built confidence in public speaking and engaging an audience</li>
          <li>Kept daily assemblies disciplined and running smoothly</li>
        </ul>
      </div>
    </div>
  </div></section>;
}
