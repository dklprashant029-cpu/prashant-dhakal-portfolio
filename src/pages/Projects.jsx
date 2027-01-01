import shop from '../assets/mini-shop.png';
import chess from '../assets/chess.webp';
import carrom from '../assets/carrom.webp';

/* Only projects and wording confirmed in AGENTS.md */
const PROJECTS=[
  {name:'Mini Shop',state:'E-commerce site, in progress',img:shop,c:'#365639',alt:'Mini Shop’s home page: the words “Everyday tech, priced in rupees.” above photos of a keyboard, a smartwatch and a charger',
    text:'A small online shop for buyers in Nepal, built from a class starter kit with the help of an AI coding assistant.'},
  {name:'Chess with a friend',img:chess,c:'#a64823',alt:'A chess game after a few moves, with the board on the left and buttons for a new game on the right',
    text:'A chess game for two people, on one screen or online. Built with the help of an AI coding assistant.'},
  {name:'Carrom with friends',img:carrom,c:'#222562',alt:'A carrom board after the first shot, with the coins scattered and the score on the right',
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
        <p>{p.text}</p>
      </div>
    </article>)}
  </div></section>;
}
