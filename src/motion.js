/* Page motion: content arriving as it is scrolled to, panels with depth, and the change of page */
import {flushSync} from 'react-dom';
import {still} from './pointer.js';

/* What arrives, on every page. Hidden by script only, so nothing can stay hidden without it */
const RISE='.title,.duo h2,.lede,.actions,.frame,.cap>:not(ul),.pix li,.langs p,.step,.mail';
export function reveal(main){
  if(still.matches)return;
  const all=[...main.querySelectorAll(RISE)];
  for(const el of all)el.dataset.rise='';
  const eye=new IntersectionObserver(list=>{
    let n=0;
    for(const e of list)if(e.isIntersecting){
      e.target.style.setProperty('--wait',Math.min(n++,8)*70+'ms'); /* things that arrive together come one after another */
      e.target.dataset.rise='in';eye.unobserve(e.target);
    }
  },{rootMargin:'0px 0px -6% 0px'});
  for(const el of all)eye.observe(el);
  return()=>{eye.disconnect();for(const el of all)delete el.dataset.rise};
}

/* --mx and --my run from -1 to 1 across the panel under the mouse; the stylesheet decides what they move */
export function depth(main){
  let on=null;
  const drop=()=>{if(on){on.style.removeProperty('--mx');on.style.removeProperty('--my');on=null}};
  const move=e=>{
    if(still.matches||e.pointerType!=='mouse')return;
    const el=e.target.closest('.frame,.contact');
    if(el!==on)drop();
    if(!el)return;
    on=el;const r=el.getBoundingClientRect();
    el.style.setProperty('--mx',((e.clientX-r.left)/r.width*2-1).toFixed(3));
    el.style.setProperty('--my',((e.clientY-r.top)/r.height*2-1).toFixed(3));
  };
  main.addEventListener('pointermove',move,{passive:true});main.addEventListener('pointerleave',drop);
  return()=>{main.removeEventListener('pointermove',move);main.removeEventListener('pointerleave',drop)};
}

/* Changes page behind a staircase wipe (the look is in the stylesheet), or at once where that isn't possible */
export function turnPage(change){
  if(still.matches||!document.startViewTransition)return change();
  const t=document.startViewTransition(()=>flushSync(change));
  for(const p of[t.ready,t.finished])p.catch(()=>{}); /* a quicker second click skips the first wipe */
}
