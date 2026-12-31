const rays = Array.from({length: 13}, (_, i) => {
  function point(step: number, radius: number) {
    const angle = (i + step) * Math.PI * 2 / 13
    return [110 + Math.cos(angle) * radius, 110 + Math.sin(angle) * radius].join(' ')
  }
  return `Q${point(.5, 50)} ${point(.86, 92)} Q${point(1, 111)} ${point(1.14, 92)}`
}).join(' ')

export type ThemeControls = {toggle: React.MouseEventHandler<HTMLButtonElement>, night: boolean}

function Sticker({sun,toggle,night}: ThemeControls & {sun:boolean}) {
  const shape = sun ? `M${110+92*Math.cos(.14*2*Math.PI/13)} ${110+92*Math.sin(.14*2*Math.PI/13)} ${rays} Z`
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
