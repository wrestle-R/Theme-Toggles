import { effectCount } from './banks'
import { Orbit, SoundKeys, SpeedDial, Stillness } from './FeatureArt'
import { DayDreamers, type ThemeControls } from './Characters'
import { ArrowUp, ArrowUpRight, CodeXml } from 'lucide-react'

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

type GuideProps = ThemeControls & {
  picker: React.ReactNode
  effects: {name:string, icon:React.ReactNode}[]
  index: number
  play: (index:number, event:React.MouseEvent<HTMLButtonElement>)=>void
  openCode: ()=>void
}

export function Guide({picker, effects, index, play, openCode, toggle, night}: GuideProps) {
  return <div className="guide">
    <section id="features">
      <h2 data-enter>Get a feel for the motion.</h2>
      <div className="grid">
        <article className="dial-card" data-enter>
          <SpeedDial/>
          <h3>Slow it down</h3>
          <p>Watch a transition at half or quarter speed to see where the motion starts and how it settles.</p>
        </article>
        <article className="piano-card" data-enter>
          <SoundKeys/>
          <h3>Play it by ear</h3>
          <p>Each key has a mechanical click. Turn on sound and play the deck with number keys 1 through 6.</p>
        </article>
        <article className="eclipse-card" data-enter>
          <Orbit/>
          <h3>Try the return trip</h3>
          <p>Hit the same key twice to see how it feels going from light to dark and back again.</p>
        </article>
        <article className="bars-card" data-enter>
          <Stillness/>
          <h3>Skip the animation</h3>
          <p>The theme switches instantly if you prefer reduced motion or your browser doesn’t support View Transitions.</p>
        </article>
      </div>
    </section>
    <section id="usage">
      <DayDreamers toggle={toggle} night={night}/>
      <div className="card-groups" data-enter>{picker}</div>
      <div className="hand" data-enter role="group" aria-label="Choose a snippet">
        {effects.map(({name, icon},i) => (
          <button key={name} aria-label={`Select ${name} snippet`} aria-pressed={i===index}
            onClick={event=>play(i,event)} style={{'--i':i} as React.CSSProperties}>
            <span>{i+1}</span>
            <svg viewBox="0 0 42 42" aria-hidden="true">{icon}</svg>
            <strong>{name}</strong>
          </button>
        ))}
      </div>
      <div data-enter>
        <h2>Take your pick.</h2>
        <p>Play a card to switch themes. Found a favorite? Grab the JavaScript and CSS for your own switch.</p>
        <button className="primary" onClick={event => { event.currentTarget.focus(); openCode() }}>
          <CodeXml size={21}/> Get {effects[index].name} code
        </button>
      </div>
    </section>
    <footer>
      <div className="footer-sky" aria-hidden="true"><div/><div/></div>
      <div className="foot-links" data-enter>
        <div>
          <Brand/>
          <p>{effectCount} ways to get from day to night, and back again.</p>
        </div>
        <div>
          <h3>Explore</h3>
          <a href="#playground">Playground</a>
          <a href="#features">Features</a>
          <a href="#usage">Snippets</a>
        </div>
        <div>
          <h3>Project</h3>
          <a href={repo}>GitHub <ArrowUpRight size={15}/></a>
          <a href={repo+'/issues'}>Report an issue <ArrowUpRight size={15}/></a>
          <a href="#top">Back to top <ArrowUp size={15}/></a>
        </div>
      </div>
      <a data-enter className="wordmark" href="#top" aria-label="Theme Toggles home">
        {Array.from('Theme Toggles',(letter,i)=>
          <span key={i} style={{'--order':i} as React.CSSProperties}>{letter===' ' ? <img src="/mark.svg" alt=""/> : letter}</span>
        )}
      </a>
    </footer>
  </div>
}
