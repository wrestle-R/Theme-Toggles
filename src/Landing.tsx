import { ArrowDown, ArrowUp, ArrowUpRight, CodeXml, Moon, Sun } from 'lucide-react'

export const repo = 'https://github.com/wrestle-R/Theme-Toggles'

export function Brand() {
  return <a href="#top" className="brand"><img src="/mark.svg" width="40" height="32" alt="" />Theme Toggles</a>
}

export function Landscape() {
  return <svg viewBox="0 0 160 84" aria-hidden="true">
    <defs>
      <linearGradient id="sky" x2="0" y2="1">
        <stop stopColor="var(--sky)"/><stop offset="1" stopColor="var(--horizon)"/>
      </linearGradient>
      <linearGradient id="sun" x2=".25" y2="1">
        <stop stopColor="#fff7d9"/><stop offset="1" stopColor="#f9c476"/>
      </linearGradient>
      <filter id="shadow" x="-40%" y="-40%" width="180%" height="180%">
        <feDropShadow dx="0" dy="3" stdDeviation="3" floodColor="#271900" floodOpacity=".34"/>
      </filter>
    </defs>
    <rect width="160" height="84" fill="url(#sky)"/>
    <g className="clouds" fill="white">
      <path d="M69 39q0-7 9-7 3-14 15-9 10-17 23 1 9-1 11 8 8 0 9 7Z"/>
      <path d="M127 17q1-5 7-5 5-11 12-1 7 0 8 6Z"/>
    </g>
    <g className="stars" fill="#fff">
      {[12,30,49,65,84,95,21,57].map((x,i)=><circle key={x} cx={x} cy={9+i*17%36} r={i%2+1}/>)}
    </g>
    <path fill="var(--far)" d="M0 58Q30 35 74 56T160 37V84H0"/>
    <path fill="var(--mid)" d="M0 66Q50 81 92 56T160 54V84H0"/>
    <path fill="var(--near)" d="M0 54Q39 37 91 66T160 60V84H0"/>
    <g filter="url(#shadow)" className="orb">
      <circle cx="42" cy="42" r="33" fill="url(#sun)" stroke="#fff0c7" strokeWidth="2"/>
      <g className="moon">
        <circle cx="42" cy="42" r="34" fill="#faf9ee"/>
        <path fill="#dadce4" d="M24 15a34 34 0 0 0 45 47A34 34 0 0 1 24 15"/>
        <circle cx="48" cy="27" r="6" fill="#dadce4"/><circle cx="58" cy="46" r="4" fill="#dadce4"/>
      </g>
    </g>
  </svg>
}

export function Guide({effect, openCode}: {effect:string, openCode:()=>void}) {
  return <div className="guide">
    <section id="features">
      <h2 data-enter>Get a feel for the motion.</h2>
      <div className="grid">
        <article data-enter>
          <div className="demo dial" aria-hidden="true"><span>¼×</span><span>½×</span><span>1×</span></div>
          <h3>Slow it down</h3>
          <p>Click the speed control to watch each frame at half or quarter speed. One more click gets you back to full speed.</p>
        </article>
        <article data-enter>
          <div className="demo piano" aria-hidden="true">{Array.from('123456',n=><kbd key={n}>{n}</kbd>)}</div>
          <h3>Play it by ear</h3>
          <p>Turn on key sounds and press 1 through 6. Each key gives you a little mechanical click as the page changes.</p>
        </article>
        <article data-enter>
          <div className="demo eclipse" aria-hidden="true"><Sun/><Moon/></div>
          <h3>Try the return trip</h3>
          <p>Hit the same key twice to see how it feels going from light to dark and back again.</p>
        </article>
        <article data-enter>
          <div className="demo bars" aria-hidden="true">{Array.from({length:18},(_,i)=><i key={i}/>)}</div>
          <h3>Skip the animation</h3>
          <p>Prefer less movement? The switch is instant when reduced motion is on or your browser lacks View Transitions.</p>
        </article>
      </div>
    </section>
    <section id="usage">
      <div data-enter>
        <h2>Make it yours.</h2>
        <p>Add a button with the ID <code>toggle</code>. Set your light and dark colors, then paste in the CSS and JavaScript for your favorite effect.</p>
        <button className="primary" onClick={event => { event.currentTarget.focus(); openCode() }}><CodeXml size={19}/> Get {effect} code</button>
      </div>
      <div className="sample" data-enter>
        <div><i/><i/><i/>index.html</div>
        <pre>{'<button id="toggle">\n  Switch theme\n</button>\n\n'}<b>{'<style>'}</b>{'\n  [data-theme="light"] {\n    background: white;\n    color: black;\n  }\n  [data-theme="dark"] {\n    background: black;\n    color: white;\n  }\n'}<b>{'</style>'}</b></pre>
      </div>
    </section>
    <footer data-enter><Brand/><a href={repo}>GitHub <ArrowUpRight size={16}/></a><a href="#top">Back to top <ArrowUp size={16}/></a></footer>
  </div>
}

export function ScrollCue() {
  return <a className="cue" href="#features"><ArrowDown size={16}/> Scroll to explore</a>
}
