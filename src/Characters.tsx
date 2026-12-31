export type ThemeControls = {toggle: React.MouseEventHandler<HTMLButtonElement>, night: boolean}

const crescent = 'M146 22A94 94 0 1 0 201 154A83 83 0 0 1 146 22Z'

function Inks() {
  return <svg width="0" height="0" aria-hidden="true" className="inks">
    <defs>
      <radialGradient id="honey" cx=".38" cy=".3" r=".72">
        <stop stopColor="#fff9ca"/><stop offset=".58" stopColor="#ffce70"/><stop offset="1" stopColor="#ed632e"/>
      </radialGradient>
      <linearGradient id="brass" x1="0" x2=".77" y2="1">
        <stop stopColor="#ffef93"/><stop offset=".45" stopColor="#ffa537"/><stop offset="1" stopColor="#dc492c"/>
      </linearGradient>
      <linearGradient id="lunar" x1=".22" y1="0" x2=".66" y2="1">
        <stop stopColor="#ffe9bf"/><stop offset=".35" stopColor="#ff9f89"/><stop offset=".7" stopColor="#ee4078"/><stop offset="1" stopColor="#9f1f52"/>
      </linearGradient>
      <pattern id="etch" width="3.8" height="3.8" patternUnits="userSpaceOnUse" patternTransform="rotate(32)">
        <path d="M0 0V4" stroke="#83163c" strokeWidth="1.4"/>
      </pattern>
      <clipPath id="waterline"><rect width="220" height="126"/></clipPath>
      <clipPath id="lunar-edge"><path d={crescent}/></clipPath>
    </defs>
  </svg>
}

function Sun() {
  return <>
    <g className="corona">
      {Array.from({length:32},(_,i)=><g key={i} transform={`rotate(${i*11.25} 110 110)`}>
        <path d={i%2 ? 'M106 47L110 21L114 47Z':'M105 47L110 3L115 47Z'} fill="url(#brass)" stroke="#97391c" strokeWidth=".9"/>
        <path d="M110 44V25" stroke="#fff6b2" strokeWidth="1.3"/>
        <path d="M103 46L100 18" stroke="#ab461b" strokeWidth=".9"/>
        {i%2===1 && <circle cx="110" cy="13" r="2.3" fill="#fff3b8" stroke="#b35326"/>}
      </g>)}
    </g>
    <circle cx="110" cy="110" r="60" fill="url(#honey)" stroke="#883418" strokeWidth="2"/>
    <circle cx="110" cy="110" r="56" fill="none" stroke="#fff4b6" strokeWidth="2"/>
    <path d="M60 138A57 57 0 0 0 165 98Q145 161 60 138" fill="url(#etch)" opacity=".55"/>
    <path d="M66 97A46 46 0 0 1 104 65" fill="none" stroke="#fff9cf" strokeWidth="2.5" strokeLinecap="round"/>
  </>
}

function Star({x,y,size}: {x:number,y:number,size:number}) {
  return <g transform={`translate(${x} ${y}) scale(${size})`}>
    <path d="M0-31Q2-3 22 0Q2 3 0 31Q-2 3-22 0Q-2-3 0-31Z" fill="#ffdb77" stroke="#a4541c" strokeWidth="1.1"/>
    <path d="M0-20V20M-11 0H11" stroke="#fffbee" strokeWidth="1.5"/>
  </g>
}

function Moon() {
  return <>
    <path d={crescent} fill="url(#lunar)" stroke="#86163c" strokeWidth="2"/>
    <g clipPath="url(#lunar-edge)">
      <path d="M7 0H98Q12 160 210 181V220H0Z" fill="url(#etch)" opacity=".52"/>
      {[[75,74,12],[53,112,6],[81,147,16],[100,119,5],[115,46,4],[124,175,7],[56,140,3],[95,57,4]].map(([x,y,r])=>
        <g key={x} opacity=".48">
          <circle cx={x} cy={y+1.6} r={r} fill="#ffd4a2"/>
          <circle cx={x} cy={y} r={r} fill="#b93355"/>
          <circle cx={x+1.2} cy={y+1.2} r={r*.86} fill="#f98088"/>
        </g>)}
      <path d={crescent} transform="translate(5 3)" stroke="#fff6cc" strokeWidth="3" fill="none" opacity=".85"/>
    </g>
    <g className="constellation">
      <Star x={157} y={90} size={1.25}/>
      <Star x={192} y={51} size={.56}/>
      <Star x={199} y={118} size={.38}/>
    </g>
  </>
}

function Celestial({sun,toggle,night,horizon=false}: ThemeControls & {sun:boolean,horizon?:boolean}) {
  const label = (horizon ? 'Horizon ' : '') + (sun ? 'Sun' : 'Moon')
  return <button className={horizon ? 'dreamer' : `sticker ${sun ? 'day':'night'}`} onClick={toggle}
    aria-label={`${label} · switch to ${night?'light':'dark'} mode`}>
    <svg viewBox={horizon ? '0 0 220 182':'0 0 220 220'} aria-hidden="true">
      <g className="celestial-body" clipPath={horizon ? 'url(#waterline)' : undefined}>
        {sun ? <Sun/> : <Moon/>}
      </g>
      {horizon && <g stroke={sun ? '#d66c26':'#e94173'} strokeLinecap="round" strokeWidth="2">
        <path d="M6 126H214m-186 9h68m11 0h69m-126 9h128m-103 9h24m8 0h43m-60 9h38"/>
        <path className="reflection" d="M60 131h86m-38 9h52m-77 9h48m-19 10h19" stroke="#f9c476" strokeWidth="3"/>
      </g>}
    </svg>
  </button>
}

export function Characters(props: ThemeControls) {
  return <div className="characters"><Inks/><Celestial sun {...props}/><Celestial sun={false} {...props}/></div>
}

export function DayDreamers(props: ThemeControls) {
  return <div className="dreamers"><Celestial horizon sun {...props}/><Celestial horizon sun={false} {...props}/></div>
}
