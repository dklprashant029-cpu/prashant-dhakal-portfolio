import {Link} from 'react-router';

export default function NotFound(){
  return <section className="band"><div className="wrap">
    <h1 className="title">This page doesn’t exist</h1>
    <p className="lede">The address may be mistyped, or the page may have moved.</p>
    <div className="actions"><Link className="btn main" to="/">Go to the home page</Link></div>
  </div></section>;
}
