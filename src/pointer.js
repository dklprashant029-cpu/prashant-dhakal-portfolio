/* One shared pointer for the canvases. It glides after the real one, and runs only while there is something to catch up with */
export const still=matchMedia('(prefers-reduced-motion:reduce)');
export const at={x:0,y:0,near:0}; /* near runs from 0 (no pointer) to 1 */
const to={x:0,y:0,near:0},ears=new Set();
let raf=0,last=0,lift=0;
export const follow=f=>{ears.add(f);return()=>ears.delete(f)};

function step(now){
  const k=1-Math.exp(-Math.min(64,now-last)/65);last=now;
  for(const n in at)at[n]+=(to[n]-at[n])*k;
  const done=Math.abs(to.x-at.x)+Math.abs(to.y-at.y)<.5&&Math.abs(to.near-at.near)<.01;
  if(done)Object.assign(at,to);
  ears.forEach(f=>f());
  raf=done?0:requestAnimationFrame(step);
}
const wake=()=>{if(!raf){last=performance.now();raf=requestAnimationFrame(step)}};
const move=e=>{
  if(still.matches)return;
  clearTimeout(lift);
  if(at.near<.02){at.x=e.clientX;at.y=e.clientY} /* arrive where the pointer is, not from the last place it was */
  to.x=e.clientX;to.y=e.clientY;to.near=1;wake();
};
const leave=()=>{to.near=0;wake()};
addEventListener('pointermove',move,{passive:true});
addEventListener('pointerdown',move,{passive:true});
/* a finger leaves no pointer behind, so a tap's effect fades by itself */
for(const n of['pointerup','pointercancel'])addEventListener(n,e=>{if(e.pointerType!=='mouse'){clearTimeout(lift);lift=setTimeout(leave,900)}},{passive:true});
document.documentElement.addEventListener('pointerleave',leave);
