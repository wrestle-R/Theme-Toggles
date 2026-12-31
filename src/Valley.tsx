import { memo } from 'react'
import './valley.css'

// The same ridgeline anchors the tree trunks and fills the ground beneath them.
function Forest({ fill, count, height, ridge }: {
  fill: string
  count: number
  height: number
  ridge: (x: number) => number
}) {
  const trees = Array.from({ length: count + 1 }, (_, i) => {
    const x = 1440 * i / count
    const size = height * (.68 + .23 * Math.sin(i * 37) + .19 * Math.cos(i * 73))
    return { x, y: ridge(x), size }
  })
  return <g fill={fill}>
    <polygon points={'0,540 ' + trees.map(({x,y}) => x+','+y).join(' ') + ' 1440,540'}/>
    {trees.map(({x,y,size}, i) =>
      <use key={i} href="#pine" transform={`translate(${x} ${y+2}) scale(${size / 100})`}/>
    )}
  </g>
}

function Gondola() {
  return <g className="carriage">
    <g className="cabin">
      <path d="M0 0l-9 21 9 10v9" fill="none" stroke="#172a39" strokeWidth="5"/>
      <path d="M-35 40Q-33 34-20 34H20Q33 34 35 40L41 72Q38 95 28 98H-28Q-38 95-41 72Z"
        stroke="#192f40" strokeWidth="3" fill="#ec6527"/>
      <path d="M-34 41H34L39 70H-39Z" fill="var(--glass)"/>
      <path d="M-37 73H37" stroke="#ffddac" strokeWidth="4"/>
      <path d="M-34 41H34M-14 41L-16 70M14 41L16 70M-39 70H39M-26 98H26"
        stroke="#182c39" strokeWidth="4"/>
      <path d="M-28 45L-35 58V65L-23 45M3 45L-9 66H-4L9 45" fill="#fff" opacity=".3"/>
      <rect x="-9" y="80" rx="5" width="18" height="10" fill="#fff6e0"/>
      <circle cx="4" cy="85" r="3.5" fill="#cb5122"/>
      <path d="M-30 89H-17M17 89H30" stroke="#912e15" strokeWidth="2"/>
    </g>
    <path d="M-14-2L13 1" stroke="#152734" strokeWidth="7" strokeLinecap="round"/>
    <circle cx="-10" cy="-4" r="4" fill="#182c39"/><circle cx="10" cy="-2" r="4" fill="#182c39"/>
  </g>
}

export const Valley = memo(function Valley() {
  return <svg className="valley" viewBox="0 0 1440 540" aria-hidden="true">
    <defs>
      <path id="pine" d="M0-100L-8-70-4-72-14-50-8-53-19-31-10-34-23-8-3-12-3 0H3V-12L22-8 9-36 18-32 7-55 14-52 4-74 8-71Z"/>
      <linearGradient id="peak" x2="0" y2="1">
        <stop stopColor="var(--peak)"/><stop offset="1" stopColor="var(--mist)"/>
      </linearGradient>
      <linearGradient id="light" x2="0" y2="1">
        <stop stopColor="#fff9dc"/><stop offset="1" stopColor="#ffae54"/>
      </linearGradient>
    </defs>
    <g className="constellation" fill="#fff4d2">
      {Array.from({length: 65}, (_,i) =>
        <circle key={i} cx={i*347%1440} cy={20+i*i*119%300} r={i%4===0 ? 1.8 : 1} opacity={.3+i%5*.15}/>)}
    </g>
    <circle className="setting-sun" cx="914" cy="304" r="72" fill="url(#light)"/>
    <path className="valley-moon" d="M943 240a55 55 0 1 0 32 87A53 53 0 0 1 943 240" fill="#fff4d4"/>
    <g className="mist" fill="var(--mist)">
      <path d="M91 246h394l-128-6-51-6-29 3-72-4-25 6Z"/>
      <path d="M805 294h303l-66-6-59 1-51-5-24 5Z"/>
      <path d="M1087 220h244l-112-9-40 5Z"/>
    </g>
    <path fill="url(#peak)" d="M0 312l122-65 22 5 63-37 39 27 20-3 95 70 50 2 87-55 19 9 28-20 42 35 26-4 76 53 27-10 31 14 59-31 56 31 62-22 37 18 83-68 15 4 62-52 49 39 22-3 66 41 90-34 92 36V540H0Z"/>
    <path fill="var(--snow)" d="M113 265l94-50 39 27 20-3 60 45-65-29-15 7-36-24-22 32 1-25Z
      M453 285l45-29 19 9 28-20 42 35 26-4 40 29-48-14-18 5-43-33-11 24-15-11-13 12-8-17Z
      M997 301l47-40 15 4 62-52 49 39 22-3 43 27-48-13-26 7-40-35-7 32-11-12-35 30-21-11Z"/>
    <path fill="var(--ridge)" d="M0 238l76 29 84 51 95-21 21 12 26-5 133 68 90-32 68 11 135 48 100-57 26 9 76-16 91 30 125-58 91 11 100-66 103-22V540H0Z"/>
    <path fill="var(--hill)" d="M0 309Q150 370 243 366T546 446Q717 444 865 391T1130 377Q1290 337 1440 258V540H0Z"/>
    <Forest fill="var(--wood)" count={178} height={39}
      ridge={x=>422 - 87*Math.cos(x/252) + 24*Math.sin(x/81)}/>
    <path d="M0 226L1440 370" fill="none" stroke="var(--cable)" strokeWidth="2"/>
    <Gondola/>
    <Forest fill="var(--pine)" count={94} height={96}
      ridge={x=>540 - 162*Math.pow(Math.abs(x-720)/720,1.7) + 17*Math.sin(x/70)}/>
    <Forest fill="var(--front)" count={56} height={136}
      ridge={x=>613 - 170*Math.pow(Math.abs(x-720)/720,1.4) - 10*Math.cos(x/57)}/>
  </svg>
})
