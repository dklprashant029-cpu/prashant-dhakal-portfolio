import {useEffect,useRef,useState} from 'react';

const EMAIL='dklprashant94@gmail.com';

export default function Contact(){
  const [note,setNote]=useState(''),timer=useRef(0);
  useEffect(()=>()=>clearTimeout(timer.current),[]);
  const copy=async()=>{
    let ok=true;try{await navigator.clipboard.writeText(EMAIL)}catch{ok=false}
    setNote(ok?'Email copied':'Select the address above');
    clearTimeout(timer.current);timer.current=setTimeout(()=>setNote(''),2500);
  };
  return <section className="timber contact"><div className="wrap">
    <h1 className="title">Have a place for a keen beginner?</h1>
    <p className="lede">I’m open to opportunities where I can apply what I know and grow in IT. References are available on request.</p>
    <a className="mail" href={'mailto:'+EMAIL}>{EMAIL}</a>
    <div className="actions">
      <button className="btn" id="copy" type="button" onClick={copy}>{note||'Copy email'}</button>
      <a className="btn" href="https://www.linkedin.com/in/prashant-dhakal-b04060352" target="_blank" rel="noopener">LinkedIn</a>
      <a className="btn" href="https://github.com/dklprashant029-cpu" target="_blank" rel="noopener">GitHub</a>
    </div>
  </div></section>;
}
