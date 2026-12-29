import {Fragment,useEffect,useRef,useState} from 'react';
import {Link} from 'react-router';
import NightLabel from '../NightLabel.jsx';
import {still} from '../pointer.js';
import {flip,mountHero,type,useNight} from '../sky.js';

/* The name in letters, so each can move. Screen readers get it whole, from the label */
const NAME='Prashant Dhakal';
const KERN=[-30,-30,-30,0,-20,-30,-40,0,0,-20,-40,-60,-30,0]; /* separate letters lose the font's kerning, so this puts it back: space after each, in thousandths of an em */
let n=0;
const LETTERS=NAME.split(' ').map((word,w)=><Fragment key={w}>{w?' ':''}<b>{[...word].map(c=><i key={n} style={{'--i':n,marginRight:KERN[n++]/1000+'em'}}>{c}</i>)}</b></Fragment>);

/* Point at the student, tap them or reach them with Tab, and they type a greeting. sky.js places this over the drawing */
const HELLO='Namaste, welcome to my portfolio!';
function Coder(){
  const [open,setOpen]=useState(false),[n,setN]=useState(0),timers=useRef([]);
  const clear=()=>{for(const t of timers.current)clearTimeout(t);timers.current=[]};
  const later=(f,ms)=>timers.current.push(setTimeout(f,ms));
  const start=()=>{
    clear();setOpen(true);
    if(still.matches)return setN(HELLO.length);
    setN(0);type(true);
    const key=i=>{setN(i);if(i<HELLO.length)later(()=>key(i+1),HELLO[i-1]===','?260:55);else later(()=>type(false),250)};
    later(()=>key(1),250);
  };
  const stop=ms=>later(()=>{clear();type(false);setOpen(false)},ms);
  useEffect(()=>clear,[]);
  return <div className={open?'coder open':'coder'}>
    <button type="button" aria-label={'Student with a laptop. They say: '+HELLO}
      onPointerEnter={e=>{if(e.pointerType==='mouse')start()}} onPointerLeave={e=>{if(e.pointerType==='mouse')stop(500)}}
      onFocus={e=>{if(e.target.matches(':focus-visible'))start()}} onBlur={()=>stop(0)}
      onClick={()=>{start();if(matchMedia('(hover:none)').matches)stop(5500)}}/>
    <div className="say" aria-hidden="true"><p>{HELLO.slice(0,n)}<i/><span>{HELLO.slice(n)}</span></p></div>
  </div>;
}

export default function Home(){
  const hero=useRef(null),label=useNight()?'Switch to day':'Switch to night';
  useEffect(()=>mountHero(hero.current),[]);
  return <div className="hero" ref={hero}>
    <div className="dusk" id="dusk"/>
    <button className="sun" id="sun" type="button" aria-label={label} onClick={flip}>
      <span className="orb day"><svg viewBox="0 0 16 16" shapeRendering="crispEdges" aria-hidden="true">
        <path className="ray" d="M7 0h2v2H7zM7 14h2v2H7zM0 7h2v2H0zM14 7h2v2h-2z"/>
        <path className="ray blink" d="M2 2h2v2H2zM12 2h2v2h-2zM2 12h2v2H2zM12 12h2v2h-2z"/>
        <path className="core" d="M6 4h4v1h1v1h1v4h-1v1h-1v1H6v-1H5v-1H4V6h1V5h1z"/>
        <path className="hi" d="M6 6h2v1H7v1H6z"/>
      </svg></span>
      <span className="orb moon"><svg viewBox="0 0 16 16" shapeRendering="crispEdges" aria-hidden="true">
        <path fill="#fff8e6" d="M6 3h4v1h2v2h1v4h-1v2h-2v1H6v-1H4v-2H3V6h1V4h2z"/>
        <path fill="#d3ccb8" d="M6 5h2v2H6zM9 8h2v2H9zM5 9h1v1H5zM10 5h1v1h-1z"/>
        <path className="wisp" fill="#8a8fb8" d="M4 9h5v1h3v1H1v-1h3z"/>
        <path className="wisp high" fill="#6470ab" d="M6 5h4v1h2v1H4V6h2z"/>
        <path className="spark" d="M1 0h1v1h1v1H2v1H1V2H0V1h1z"/><path className="spark s2" d="M14 2h1v1h-1z"/>
        <path className="spark s3" d="M14 12h1v1h1v1h-1v1h-1v-1h-1v-1h1z"/><path className="spark s4" d="M1 13h1v1H1z"/>
      </svg></span>
    </button>
    <div className="wrap copy">
      <h1 aria-label={NAME}><span aria-hidden="true">{LETTERS}</span></h1>
      <p className="lede">BCA student in Kathmandu, learning C, Java, HTML, CSS and JavaScript. I helped manage school assemblies for two years, and I’m looking for a first role in IT.</p>
      <div className="actions">
        <Link className="btn main" to="/contact">Get in touch</Link>
        <button className="btn" id="night" type="button" aria-label={label} onClick={flip}><NightLabel/></button>
      </div>
    </div>
    <canvas id="scene" width="320" height="110" role="img" aria-label="Pixel-art view of Kathmandu: snowy Himalayan peaks, a white stupa with prayer flags, and a student with a laptop on a brick rooftop"/>
    <Coder/>
  </div>;
}
