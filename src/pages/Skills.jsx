import {Fragment,useState} from 'react';

/* Our own fixed markup, so it is safe to insert as HTML */
const CODE={
 c:`<span class="k">#include</span> <span class="s">&lt;stdio.h&gt;</span>

<span class="k">int</span> main(<span class="k">void</span>) {
    <span class="k">char</span> city[] = <span class="s">"Kathmandu"</span>;
    printf(<span class="s">"Namaste from %s!\\n"</span>, city);
    <span class="k">return</span> 0;
}`,
 java:`<span class="k">public class</span> Hello {
    <span class="k">public static void</span> main(String[] args) {
        String city = <span class="s">"Kathmandu"</span>;
        System.out.println(
            <span class="s">"Namaste from "</span> + city + <span class="s">"!"</span>);
    }
}`};
/* each line on its own, so it can type itself in */
for(const k in CODE)CODE[k]=CODE[k].split('\n').map((l,i)=>`<span class="line" style="--i:${i}">${l||' '}</span>`).join('');
const TABS=[['c','hello.c'],['java','Hello.java']];
const ROWS=[['Skill','Used for'],['Word','Documents'],['Excel','Spreadsheets'],['PowerPoint','Slides'],['Data entry','Records'],['File management','Organising files']];

function CodeTabs(){
  const [tab,setTab]=useState('c');
  const key=e=>{if(/^Arrow(Left|Right)$/.test(e.key)){const o=tab==='c'?'java':'c';setTab(o);document.getElementById('tab-'+o).focus()}};
  return <div className="win">
    <div className="tabs" role="tablist" aria-label="Language">
      {TABS.map(([k,name])=><button key={k} role="tab" type="button" id={'tab-'+k} aria-controls="code" aria-selected={k===tab} tabIndex={k===tab?0:-1} onClick={()=>setTab(k)} onKeyDown={key}>{name}</button>)}
    </div>
    <pre key={tab} id="code" role="tabpanel" aria-labelledby={'tab-'+tab} tabIndex={0} dangerouslySetInnerHTML={{__html:CODE[tab]}}/>
    <div className="out"><span key={tab}>Namaste from Kathmandu!</span></div>
  </div>;
}

function Sheet(){
  const [[row,col],setCell]=useState([1,0]);
  return <div className="win">
    <div className="fx"><b id="ref">{'AB'[col]}{row+1}</b><span id="val">{ROWS[row][col]}</span></div>
    <table aria-label="Office and computer skills"><thead><tr><th className="num"></th><th>A</th><th>B</th></tr></thead><tbody id="sheet">
      {ROWS.map((r,i)=><tr key={i} className={i?'':'head'}><th className="num">{i+1}</th>
        {r.map((v,j)=><td key={j}><button type="button" data-ref={'AB'[j]+(i+1)} aria-pressed={i===row&&j===col} onClick={()=>setCell([i,j])}>{v}</button></td>)}
      </tr>)}
    </tbody></table>
  </div>;
}

export default function Skills(){
  return <Fragment>
    <section className="band"><div className="wrap">
      <h1 className="title">What I can do, and what I’m learning</h1>
      <p className="lede">I can use everyday computer and office tools, and I’m still learning programming and web development.</p>
      <article className="panel">
        <div className="frame" style={{'--c':'var(--yellow)'}}><CodeTabs/></div>
        <div className="cap"><h3>Currently learning</h3><p>C and Java for programming, and HTML, CSS and JavaScript for the web.</p></div>
      </article>
      <article className="panel">
        <div className="frame" style={{'--c':'#49734d'}}><Sheet/></div>
        <div className="cap"><h3>Skills I can use</h3><p>Microsoft Word, Excel and PowerPoint, along with data entry, file management and basic computer operations.</p></div>
      </article>
    </div></section>
    <section className="band green"><div className="wrap duo">
      <div><h2>How I work with people</h2>
        <ul className="pix">
          <li>Clear communication and presenting</li>
          <li>Leading and coordinating a team</li>
          <li>Building relationships and networking</li>
          <li>Solving problems</li>
          <li>Managing time and taking responsibility</li>
          <li>Adapting and learning quickly</li>
        </ul></div>
      <div><h2>Languages</h2>
        <div className="langs"><p>Nepali</p><p>English</p><p>Hindi</p></div></div>
    </div></section>
  </Fragment>;
}
