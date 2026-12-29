import {useRef} from 'react';
import {useNight} from './sky.js';

/* The words on a day/night button. The last one rolls over and the button eases to its new width, instead of jumping */
export default function NightLabel(){
  const night=useNight(),was=useRef(night),moved=useRef(false);
  if(was.current!==night){was.current=night;moved.current=true} /* no roll when the page first opens */
  const word=night?'day':'night',old=night?'night':'day';
  return <span>Switch to <span className={moved.current?'word roll':'word'} data-old={old} style={{width:word.length+'ch'}}><span key={word}>{word}</span></span></span>;
}
