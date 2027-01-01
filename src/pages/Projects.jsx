import shop from '../assets/shop.webp';
import chess from '../assets/chess.webp';
import carrom from '../assets/carrom.webp';

/* Only projects and wording confirmed in AGENTS.md. The pictures are free Unsplash photos, by the owner's choice, not screenshots:
   unsplash.com/photos/Q59HmzK38eQ, yXAuWd4nX6c and 0RIEyCTxz4I */
const PROJECTS=[
  {name:'Mini Shop',state:'E-commerce site, in progress',img:shop,c:'#365639',by:'rupixen',alt:'A person holding a bank card while typing on a laptop',
    text:'A small online shop for buyers in Nepal, built from a class starter kit with the help of an AI coding assistant.'},
  {name:'Chess with a friend',img:chess,c:'#a64823',by:'Kevin Hessey',alt:'A chess set on a wooden board, with the pieces lined up in the middle of a game',
    text:'A chess game for two people, on one screen or online. Built with the help of an AI coding assistant.'},
  {name:'Carrom with friends',img:carrom,c:'#222562',by:'Nusry N',alt:'An empty carrom board seen from above',
    text:'Carrom for up to four players, on one screen or online. Built with the help of an AI coding assistant.'},
];

export default function Projects(){
  return <section className="band"><div className="wrap">
    <h1 className="title">Projects</h1>
    {PROJECTS.map(p=><article className="panel" key={p.name}>
      <div className="frame" style={{'--c':p.c}}><div className="win">
        <img className="block h-auto w-full" src={p.img} width="1650" height="930" alt={p.alt}/>
      </div></div>
      <div className="cap">
        <div><h3>{p.name}</h3>{p.state&&<p className="mt-2 font-bold text-clay-dark">{p.state}</p>}</div>
        <div><p>{p.text}</p><p className="mt-2 text-[14px] text-muted">Photo: {p.by} on Unsplash</p></div>
      </div>
    </article>)}
  </div></section>;
}
