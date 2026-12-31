const rays = Array.from({length: 13}, (_, i) => {
  function point(step: number, radius: number) {
    const angle = (i + step) * Math.PI * 2 / 13
    return [110 + Math.cos(angle) * radius, 110 + Math.sin(angle) * radius].join(' ')
  }
  return `Q${point(.5, 50)} ${point(.86, 92)} Q${point(1, 111)} ${point(1.14, 92)}`
}).join(' ')

const sunShape = `M${110+92*Math.cos(.14*2*Math.PI/13)} ${110+92*Math.sin(.14*2*Math.PI/13)} ${rays} Z`

export type ThemeControls = {toggle: React.MouseEventHandler<HTMLButtonElement>, night: boolean}

function Sticker({sun,toggle,night}: ThemeControls & {sun:boolean}) {
  const shape = sun ? sunShape
    : 'M139 22C92 78 133 151 198 137Q212 134 205 148A96 96 0 1 1 133 10Q149 11 139 22Z'
  const id = sun ? 'day' : 'night'
  return <button className={`sticker ${id}`} onClick={toggle}
    aria-label={`${sun ? 'Sun' : 'Moon'} · switch to ${night?'light':'dark'} mode`}>
    <svg viewBox="0 0 220 220" fill="none" stroke="#210716" strokeWidth="4" strokeLinejoin="round" strokeLinecap="round">
      <defs>
        <linearGradient id={id} x1=".35" y1="0" x2=".65" y2="1">
          <stop stopColor={sun ? '#ffe998' : '#ff9eb9'}/>
          <stop offset=".56" stopColor={sun ? '#f9c476' : '#f75d8a'}/>
          <stop offset="1" stopColor={sun ? '#f99651' : '#f0246a'}/>
        </linearGradient>
      </defs>
      <path d={shape} stroke="white" strokeWidth="15" fill="white"/>
      <path d={shape} fill={`url(#${id})`}/>
      {sun ? <circle cx="110" cy="110" r="64" strokeWidth="2.5"/> :
        <path d="M33 83Q44 49 80 35M29 98l-1 5" stroke="white" strokeWidth="6" opacity=".7"/>}
      <g transform={sun ? 'translate(116 111)' : 'translate(72 111) rotate(20)'}>
        <g className="eyes">
          {[-17,17].map(x=><g key={x} transform={`translate(${x} -9)`}>
            <ellipse rx="7.5" ry="15" fill="#210716" stroke="none"/>
            <ellipse rx="2.5" ry="4" cx="2" cy="-6" fill="white" stroke="none"/>
          </g>)}
        </g>
        <path d="M-22 13Q0 43 22 13M-26 16l7-6M19 10l7 6"/>
        {[-34,34].map(x=><ellipse key={x} cx={x} cy="8" rx="9" ry="6" fill={sun?'#ff7881':'#ffb6be'} stroke="none"/>)}
      </g>
      {!sun && <path d="M171 38Q174 64 201 68Q174 71 171 98Q167 71 141 68Q168 64 171 38Z" fill="#f9c476"/>}
    </svg>
  </button>
}

export function Characters(props: ThemeControls) {
  return <div className="characters"><Sticker sun {...props}/><Sticker sun={false} {...props}/></div>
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
            <circle cx="110" cy="110" r="66" fill="#ffcd73"/>
            <path d="M41 86Q77 78 110 86Q148 78 179 86L174 99Q171 124 143 120Q125 120 119 100Q110 92 102 100Q96 121 76 120Q51 121 46 99Z" fill="#251224"/>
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
          <path d="M42 69Q79 38 140 42Q150 52 141 64Q89 61 51 86Q38 85 42 69Z" fill="#fff4d9"/>
          <path d="M95 22l3 7 8 1-6 6 1 6-7-3-7 4 1-8-5-4 8-2Z" fill="#f9c476" strokeWidth="2"/>
          <circle cx="181" cy="62" r="12" fill="#f9c476"/>
        </g>
        <path className="zzz" d="M19 51h13L19 65h13M32 20h18L32 39h18" stroke="currentColor"/>
        <Cloud/>
      </svg>
    </button>
  </div>
}

function Cloud() {
  return <g>
    <path d="M31 176C-2 175 2 137 32 140C38 111 73 118 79 142Q99 128 118 146C143 108 181 119 182 143C215 133 222 175 196 176Z" fill="#fff5e4"/>
    <path d="M28 160q8 5 27 4m91-25q10-8 20 2" stroke="#f9c476"/>
  </g>
}
