import {useEffect,useLayoutEffect,useRef,useState} from 'react';
import {Link,NavLink,Outlet,Route,Routes,useLocation,useNavigationType} from 'react-router';
import {PAGES} from './pages.js';
import {depth,reveal,turnPage} from './motion.js';
import {draw,flip,mountField,useNight} from './sky.js';
import NightLabel from './NightLabel.jsx';
import Home from './pages/Home.jsx';
import Skills from './pages/Skills.jsx';
import Projects from './pages/Projects.jsx';
import Leadership from './pages/Leadership.jsx';
import Education from './pages/Education.jsx';
import Contact from './pages/Contact.jsx';
import NotFound from './pages/NotFound.jsx';

function Layout({how}){
  const {pathname}=useLocation(),night=useNight();
  const field=useRef(null),main=useRef(null),last=useRef(pathname);
  const path=pathname.replace(/\/+$/,'')||'/';
  useEffect(()=>mountField(field.current),[]);
  useEffect(()=>depth(main.current),[]);
  useLayoutEffect(()=>reveal(main.current),[pathname]);
  useLayoutEffect(()=>{
    document.title=PAGES.find(p=>p.path===path)?.title??'Page not found | Prashant Dhakal';
    if(last.current===pathname)return;
    last.current=pathname;
    if(how!=='POP')scrollTo({top:0,behavior:'instant'}); /* Back and Forward keep the browser's own position */
    main.current.focus({preventScroll:true}); /* so screen readers and the Tab key start from the new page */
    draw();
  },[pathname]);
  return <>
    <canvas id="field" ref={field} aria-hidden="true"/>
    <a className="skip" href="#main">Skip to content</a>
    <header><div className="wrap">
      <Link className="sign" to="/">Prashant Dhakal</Link>
      <nav aria-label="Main">
        <NavLink to="/skills">Skills</NavLink><NavLink to="/projects">Projects</NavLink><NavLink to="/leadership">Leadership</NavLink><NavLink to="/education">Education</NavLink><NavLink to="/contact">Contact</NavLink>
      </nav>
    </div></header>
    <main id="main" ref={main} tabIndex={-1}><Outlet/></main>
    <footer className="timber"><div className="wrap foot">
      <span>Prashant Dhakal, Kathmandu, Nepal</span>
      {path!=='/'&&<button type="button" aria-label={night?'Switch to day':'Switch to night'} onClick={flip}><NightLabel/></button>}
      <a className="text-brass-light" href="#top">Back to top</a>
    </div></footer>
  </>;
}

/* The page on screen follows the address, a moment later when there is a wipe between them */
export default function App(){
  const wanted=useLocation(),how=useNavigationType(),[shown,setShown]=useState({at:wanted,how});
  const next=useRef(null);
  useLayoutEffect(()=>{
    next.current={at:wanted,how};
    if(wanted===shown.at)return;
    const change=()=>setShown(next.current); /* always the latest address, even if a wipe was still on its way */
    /* Back and Forward change at once, so the browser can put the scroll position back */
    if(how==='POP'||wanted.pathname===shown.at.pathname)change();else turnPage(change);
  },[wanted]);
  return <Routes location={shown.at}><Route element={<Layout how={shown.how}/>}>
    <Route index element={<Home/>}/>
    <Route path="skills" element={<Skills/>}/>
    <Route path="projects" element={<Projects/>}/>
    <Route path="leadership" element={<Leadership/>}/>
    <Route path="education" element={<Education/>}/>
    <Route path="contact" element={<Contact/>}/>
    <Route path="*" element={<NotFound/>}/>
  </Route></Routes>;
}
