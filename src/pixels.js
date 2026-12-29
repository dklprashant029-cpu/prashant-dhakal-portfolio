/* Pixel drawing shared by the scenes */
export const painter=cv=>{const g=cv.getContext('2d');return(c,x,y,w=1,h=1)=>{g.fillStyle=c;g.fillRect(Math.round(x),Math.round(y),Math.round(w),Math.round(h))}};
export const FLAGS=['#2f6fb5','#fffdf8','#c62f3a','#3f8a4a','#ffd509'];

/* Assembly stage. open: how far the curtains are drawn, 0 to 1. t: seconds, 0 for a still picture. hands: how high each student's hand is, 0 to 1 */
export const CROWD=[0,1].flatMap(r=>Array.from({length:13+r},(_,i)=>({i,x:(r?2:9)+i*14.4,y:68+r*12})));
export function drawStage(cv,{open=1,t=0,hands=[]}={}){
  const p=painter(cv),wave=t&&Math.sin(t*1.3)>.2?Math.round(Math.sin(t*6)):0,blow=i=>t?Math.round(Math.sin(t*2+i*.7)*.8):0;
  p('#f7e7c4',0,0,200,92);for(let y=0;y<60;y+=6)p('#f1dcb0',0,y,200,1);
  p('#8a3a1b',0,0,200,8);for(let x=0;x<200;x+=8)p('#a64823',x,8,6,4);
  for(let i=0;i<13;i++)p(FLAGS[i%5]==='#fffdf8'?'#e98a3a':FLAGS[i%5],26+i*12,14+Math.round(Math.sin(i/12*Math.PI)*5)+blow(i),6,5);
  p('#7a5233',0,54,200,8);p('#c9a24a',0,54,200,1);p('#5a3d27',0,61,200,2);
  p('#16110e',95,24,10,4);p('#16110e',94,26,2,5);p('#c99470',96,27,8,7);p('#16110e',98,29);p('#16110e',102,29);p('#a5512f',99,32,3,1);
  p('#fffdf8',93,34,14,12);p('#222562',99,34,2,8);p('#c99470',88,36,5,2);p('#c99470',86,31+wave,3,6);p('#c99470',107,37,3,6);
  p('#222562',94,46,5,8);p('#222562',101,46,5,8);
  p('#3b2718',112,34,1,20);p('#1f1f1f',109,31,4,4);p('#3b2718',109,53,7,1);
  const w=Math.round(100-80*open);
  p('#a64823',0,8,w,46);p('#a64823',200-w,8,w,46);for(let x=4;x<w;x+=6){p('#8a3a1b',x,8,2,46);p('#8a3a1b',200-x,8,2,46)}
  p('#49734d',0,63,200,29);
  CROWD.forEach(({i,x,y},n)=>{
    const up=Math.round((hands[n]||0)*9);
    if(up){p('#fffdf8',x+7,y+8-up,3,up);p('#c99470',x+7,y+5-up,3,3)}
    p(i%4===1?'#3a2418':'#16110e',x,y,7,6);p('#c99470',x+1,y+5,5,2);p('#fffdf8',x-2,y+7,11,9);
  });
}
