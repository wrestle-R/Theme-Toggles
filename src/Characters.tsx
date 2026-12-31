export type ThemeControls = {toggle: React.MouseEventHandler<HTMLButtonElement>, night: boolean}

const moonShape = 'M139 22C92 78 133 151 198 137Q212 134 205 148A96 96 0 1 1 133 10Q149 11 139 22Z'

// Round, swept-back tips keep the silhouette readable at phone sizes.
function petal(step:number, radius:number) {
  const angle = step * Math.PI / 6
  return [110+Math.cos(angle)*radius, 110+Math.sin(angle)*radius].join(' ')
}
const sunShape = 'M'+petal(0,79) + Array.from({length:12}, (_,i) =>
  `C${petal(i+.15,81)} ${petal(i+.23,103)} ${petal(i+.49,103)}
   C${petal(i+.75,103)} ${petal(i+.66,79)} ${petal(i+1,79)}`
).join(' ')+'Z'

function Inks() {
  return <svg width="0" height="0" aria-hidden="true" className="inks">
    <defs>
      <linearGradient id="day" x1=".35" y1="0" x2=".65" y2="1">
        <stop stopColor="#ffdf63"/><stop offset=".55" stopColor="#ffae39"/><stop offset="1" stopColor="#ff734e"/>
      </linearGradient>
      <radialGradient id="honey" cx=".41" cy=".32" r=".72">
        <stop stopColor="#fff4a7"/><stop offset=".73" stopColor="#ffcf5c"/><stop offset="1" stopColor="#ff9c49"/>
      </radialGradient>
      <linearGradient id="night" x1=".3" y1="0" x2=".7" y2="1">
        <stop stopColor="#ffc3ce"/><stop offset=".52" stopColor="#ff739f"/><stop offset="1" stopColor="#ec236b"/>
      </linearGradient>
      <linearGradient id="marshmallow" x2="0" y2="1">
        <stop stopColor="#fffdf8"/><stop offset=".7" stopColor="#ffeed2"/><stop offset="1" stopColor="#ffb299"/>
      </linearGradient>
      <linearGradient id="glass" x2=".25" y2="1">
        <stop stopColor="#762748"/><stop offset=".7" stopColor="#251224"/>
      </linearGradient>
      <pattern id="screenprint" patternUnits="userSpaceOnUse" width="5" height="5">
        <circle cx="2" cy="2" r="1.1" fill="#8c1547" stroke="none"/>
      </pattern>
    </defs>
  </svg>
}

function Cheeks({sun}: {sun:boolean}) {
  return <>{[-1,1].map(side=><g key={side} transform={`translate(${side*37} 9)`}>
    <ellipse rx="11" ry="7" fill={sun?'#ff8061':'#f44677'} stroke="none"/>
    <path d="M-5 0l2-3m3 5 2-4" stroke="#ffe9cf" strokeWidth="2.3"/>
  </g>)}</>
}

function SunFace() {
  return <>
    <circle cx="110" cy="110" r="70" fill="url(#honey)" strokeWidth="3.5"/>
    <path d="M54 85Q61 66 85 55M96 52l6-1" stroke="#fffbdc" strokeWidth="6"/>
    <path d="M57 140Q117 195 172 124Q160 169 115 177Q77 178 57 140" fill="url(#screenprint)" opacity=".35" stroke="none"/>
    <g transform="translate(115 111)">
      <Cheeks sun/>
      <path d="M-32-29q5-6 12-5M13-34q8-2 13 4" strokeWidth="3.3"/>
      <g className="eyes">
        {[-19,19].map(x=><g key={x} transform={`translate(${x} -10)`} stroke="none">
          <ellipse rx="9.5" ry="15" fill="#270e22"/>
          <circle cx="2" cy="-6" r="4" fill="white"/>
          <circle cx="-3" cy="5" r="2" fill="#ffaebd"/>
        </g>)}
      </g>
      <path className="happy-eyes" d="M-29-7q10-16 20 0M9-7q10-16 20 0" strokeWidth="5"/>
      <path d="M-22 10Q1 19 23 8Q19 34 2 35Q-15 36-22 10Z" fill="#361023"/>
      <path d="M-12 26Q1 18 15 26Q3 42-12 26" fill="#ff708d" stroke="none"/>
    </g>
  </>
}

function MoonFace() {
  return <>
    <path d="M20 121Q61 203 192 150C147 222 36 202 20 121" fill="url(#screenprint)" opacity=".46" stroke="none"/>
    <path d="M32 78Q48 36 97 25M29 91l-1 6" stroke="#ffe8df" strokeWidth="6"/>
    <g transform="translate(70 106) rotate(16)">
      <Cheeks sun={false}/>
      <g className="eyes">
        <ellipse cx="-16" cy="-10" rx="8" ry="14" fill="#270e22" stroke="none"/>
        <circle cx="-18" cy="-16" r="3.6" fill="#fff" stroke="none"/>
        <path d="M-22-16q-6 1-9-6m10 12q-5 2-11-2" strokeWidth="3"/>
      </g>
      <path className="happy-eyes" d="M-25-7q9-15 19 0"/>
      <path d="M8-7q9-15 19-3l5-4M-11 12q12 18 25-2m-3-2 6 4"/>
      <path d="M-24-32q5-4 12-3M10-28q5-4 11-2" strokeWidth="3"/>
    </g>
    <g className="buddy">
      <path d="M171 37C177 34 181 55 183 57Q218 60 194 78Q202 110 172 92Q144 110 152 79Q125 56 160 57Z" fill="#fff" stroke="white" strokeWidth="13"/>
      <path d="M171 37C177 34 181 55 183 57Q218 60 194 78Q202 110 172 92Q144 110 152 79Q125 56 160 57Z" fill="url(#honey)"/>
      <path d="M166 68v5m13-5v5m-10 6q4 4 8 0" strokeWidth="3.4"/>
    </g>
    <path d="M198 12l4 9 8 4-8 3-4 10-3-10-9-3 9-4Z" fill="#fff9ca" strokeWidth="2.5"/>
  </>
}

function Sticker({sun,toggle,night}: ThemeControls & {sun:boolean}) {
  const shape = sun ? sunShape : moonShape
  const id = sun ? 'day' : 'night'
  return <button className={`sticker ${id}`} onClick={toggle}
    aria-label={`${sun ? 'Sun' : 'Moon'} · switch to ${night?'light':'dark'} mode`}>
    <svg viewBox="0 0 220 220" fill="none" stroke="#260d1d" strokeWidth="4" strokeLinejoin="round" strokeLinecap="round">
      <path d={shape} stroke="#fffcf3" strokeWidth="16" fill="#fffcf3"/>
      <path d={shape} fill={`url(#${id})`}/>
      {sun ? <SunFace/> : <MoonFace/>}
    </svg>
  </button>
}

export function Characters(props: ThemeControls) {
  return <div className="characters"><Inks/><Sticker sun {...props}/><Sticker sun={false} {...props}/></div>
}

// A second pair lounges beside the snippet cards.
export function DayDreamers({toggle,night}: ThemeControls) {
  const next = night ? 'light' : 'dark'
  return <div className="dreamers">
    <button className="dreamer sunny" onClick={toggle} aria-label={`Sun in shades · switch to ${next} mode`}>
      <svg viewBox="0 0 220 190" stroke="#220b15" strokeWidth="4" strokeLinecap="round" strokeLinejoin="round" fill="none">
        <g className="lounger">
          <g transform="translate(4 1) scale(.88)">
            <path d={sunShape} fill="url(#day)"/>
            <circle cx="110" cy="110" r="66" fill="url(#honey)"/>
            <path d="M41 86Q77 78 110 86Q148 78 179 86L174 99Q171 124 143 120Q125 120 119 100Q110 92 102 100Q96 121 76 120Q51 121 46 99Z" fill="url(#glass)"/>
            <path d="M62 103L73 91M76 103l9-10M134 104l10-12M148 104l9-10" stroke="white" strokeWidth="5"/>
            <path d="M101 127Q121 150 142 126M138 122l9 7"/>
            <ellipse cx="79" cy="130" rx="10" ry="6" fill="#f75d8a" stroke="none"/>
          </g>
        </g>
        <Cloud/>
      </svg>
    </button>
    <button className="dreamer sleepy" onClick={toggle} aria-label={`Sleeping moon · switch to ${next} mode`}>
      <svg viewBox="0 0 220 190" stroke="#220b15" strokeWidth="4" strokeLinecap="round" strokeLinejoin="round" fill="none">
        <g className="lounger">
          <path d="M188 100C160 125 105 83 141 29Q144 20 132 20A75 75 0 1 0 197 107Q200 89 188 100Z" fill="url(#night)"/>
          <g transform="rotate(-11 112 90)">
            <path d="M62 92q10 12 19 0m10 0q10 12 19 0m-31 14q7 8 15 0"/>
            <ellipse cx="63" cy="107" rx="9" ry="5" fill="#ffbbc7" stroke="none"/>
          </g>
          <path d="M49 70Q48 8 122 10Q177 11 181 62Q151 34 133 56Z" fill="#732049"/>
          <path d="M60 50Q95 6 152 28" stroke="#cc4a79" strokeWidth="6"/>
          <path d="M42 69Q79 38 140 42Q150 52 141 64Q89 61 51 86Q38 85 42 69Z" fill="#fff4d9"/>
          <path d="M95 22l3 7 8 1-6 6 1 6-7-3-7 4 1-8-5-4 8-2Z" fill="#f9c476" strokeWidth="2"/>
          <circle cx="181" cy="62" r="12" fill="url(#honey)"/>
          <path d="M177 58l3-2" stroke="#fffbdc" strokeWidth="3"/>
        </g>
        <path className="zzz" d="M19 51h13L19 65h13M32 20h18L32 39h18" stroke="currentColor"/>
        <Cloud/>
      </svg>
    </button>
  </div>
}

function Cloud() {
  return <g>
    <path d="M31 176C-2 175 2 137 32 140C38 111 73 118 79 142Q99 128 118 146C143 108 181 119 182 143C215 133 222 175 196 176Z" fill="url(#marshmallow)"/>
    <path d="M19 154q4-9 15-6m12-10q8-12 20-4m80 5q10-8 20 2" stroke="#fff"/>
  </g>
}
