const range = (n: number) => Array.from({length: n}, (_, i) => i)

export const glyphs = {
  pixel: (
    <path d="M4 4h9v9H4zm12 0h9v9h-9zm15 2h7v7h-7zM4 16h9v9H4zm12 0h9v9h-9zm12 2h8v8h-8zM4 28h9v9H4zm14 2h8v8h-8zm15 3h5v5h-5z"/>
  ),
  radial: (
    <g fill="none" stroke="currentColor" strokeWidth="2.6">
      {[5, 11, 17].map(r => <circle key={r} cx="21" cy="21" r={r} />)}
    </g>
  ),
  curtain: (
    <path d="M3 5h7v32H3zm10 3 5 3v20l-5 3zm26-3h-7v32h7zM29 8l-5 3v20l5 3z"/>
  ),
  blinds: (
    <g>{range(5).map(i => <path key={i} d={`M4 ${4 + i * 7.5}h34l-3 4H1z`} />)}</g>
  ),
  diagonal: (
    <path d="M4 16 16 4h6L4 22zm0 12L28 4h6L4 34zm4 10L38 8v6L14 38zm12 0 18-18v6L26 38z"/>
  ),
  wave: (
    <g fill="none" stroke="currentColor" strokeWidth="3.3" strokeLinecap="round">
      {[11,21,31].map(y => <path key={y} d={`M4 ${y} q8.5 -9 17 0t17 0`} />)}
    </g>
  ),
  spiral: <path fill="none" stroke="currentColor" strokeWidth="3" strokeLinecap="round"
    d="M21 21c0-4 6-4 6 0 0 8-12 8-12 0 0-12 18-12 18 0 0 16-24 16-24 0 0-20 30-20 30 0 0 24-36 24-36 0C3 11 11 3 21 3"/>,
  heart: <path d="M21 37 6 22C-5 10 11-2 21 10 31-2 47 10 36 22Z"/>,
  iris: <g>{range(6).map(i => <path key={i} transform={`rotate(${60*i} 21 21)`} d="M12 5.5H30L35 14H7Z"/>)}</g>,
  star: <path d="M21 1 25 13 35 7 29 17 41 21 29 25 35 35 25 29 21 41 17 29 7 35 13 25 1 21 13 17 7 7 17 13Z"/>,
  sweep: <g><circle cx="21" cy="21" r="16.5" stroke="currentColor" strokeWidth="3" fill="none"/><path d="M21 4a17 17 0 0 1 12 29L21 21Z"/></g>,
  fan: <g>{range(8).map(i => <path key={i} d="M21 21 21 3Q25 2 29 5Z" transform={`rotate(${45*i} 21 21)`}/>)}</g>,
  dots: <g>{range(16).map(i => <circle key={i} cx={7.5+i%4*9} cy={7.5+Math.floor(i/4)*9} r={4.2-(i%4)*.78}/>)}</g>,
  checker: <g>{range(16).filter(i => (i + Math.floor(i/4)) % 2 === 0).map(i =>
    <rect key={i} x={5+i%4*8} y={5+Math.floor(i/4)*8} width="8" height="8"/>)}</g>,
  hive: <g>{range(7).map(i => <path key={i} d="M15 21 18 16 24 16 27 21 24 26 18 26Z"
    transform={i ? `rotate(${i*60} 21 21) translate(0 -12)` : undefined}/>)}</g>,
  weave: <path d="M3 5h27v6H3zm9 9h27v6H12zM3 23h27v6H3zm9 9h27v6H12z"/>,
  domino: <g>{range(5).map(i => <rect key={i} x={4+7*i} y={5} width="5" height={32-i*5}/>)}</g>,
  dissolve: <g>{range(25).filter(i => ![1,4,8,10,12,14,17,19,23].includes(i)).map(i =>
    <rect key={i} x={4+i%5*7} y={4+Math.floor(i/5)*7} width={6-i%3} height={6-i%3}/>)}</g>,
  ink: <path d="M10 10Q18 16 17 6C17 1 24 0 24 7Q24 17 31 11C39 5 41 16 34 17Q26 20 36 24C43 29 37 34 31 30Q24 26 24 36C23 42 15 40 17 34Q18 25 10 32C5 37-1 28 7 25Q14 22 6 18C0 15 4 6 10 10M32 6a2.4 2.4 0 1 1-4.8 0 2.4 2.4 0 1 1 4.8 0"/>,
  drip: <path d="M5 5H37V23a4 4 0 0 1-8 0v-7a2 2 0 0 0-4 0v18a4 4 0 0 1-8 0V21a2 2 0 0 0-4 0v6a4 4 0 0 1-8 0Z"/>,
  ripple: <g><path d="M21 2Q8 18 21 19Q34 18 21 2"/><g fill="none" stroke="currentColor" strokeWidth="3">
    <ellipse cx="21" cy="26" rx="8" ry="3.5"/><path d="M10 19C-13 30 23 43 36 31Q44 23 32 19"/></g></g>,
  bloom: <g>{range(8).map(i => <ellipse key={i} cx="21" cy="11" rx="4.6" ry="8.3" transform={`rotate(${45*i} 21 21)`}/>)}</g>,
  bubbles: <g><circle cx="14" cy="25" r="11"/><circle cx="28" cy="12" r="8"/><circle cx="33" cy="29" r="5"/><circle cx="11" cy="7" r="3"/></g>,
  tide: <path d="M3 22C16 25 17 1 37 9Q24 12 30 22Q33 26 39 23Q36 31 27 28C18 23 12 36 3 31ZM3 35Q9 38 18 33T39 32V37H3Z"/>,
  tv: <g><rect x="4" y="9" width="34" height="24" rx="6" fill="none" stroke="currentColor" strokeWidth="3.5"/><path d="M9 21Q21 17 33 21Q21 25 9 21"/></g>,
  glitch: <path d="M7 5H35V10H7zM2 12H28V15H2zM11 17H40V24H11zM5 26H32V29H5zM9 31H37V36H9z"/>,
  tear: <path d="M5 5H22L15 18 20 20 13 37H5ZM27 5H37V37H17L28 18 22 16Z"/>,
  flip: <path d="M3 9 19 3V39L3 33ZM23 9H39V33H23V29H35V13H23Z"/>,
  slide: <path d="M3 10H8V32H26V37H3ZM16 4 39 9 34 32 11 27Z"/>,
  tunnel: <g fill="none" stroke="currentColor" strokeWidth="2.6">{[32,22,13,5].map((size,i) =>
    <rect key={i} x={21-size/2} y={21-size/2} width={size} height={size} transform={`rotate(${i*12} 21 21)`}/>)}</g>,
  parallax: <path d="M3 5H22V37H3ZM25 9H32V33H25ZM35 13H39V29H35Z"/>,
  cube: <path d="M21 2 38 11 21 20 4 11ZM4 15 19 23V40L4 31ZM23 23 38 15V31L23 40Z"/>,
  stack: <path d="M21 3 40 13 21 23 2 13ZM2 21 6 19 21 27 36 19 40 21 21 31ZM2 29 6 27 21 35 36 27 40 29 21 39Z"/>,
  focus: <g><circle cx="21" cy="21" r="8"/>{range(4).map(i =>
    <path key={i} transform={`rotate(${90*i} 21 21)`} d="M4 16V4H16V8H8V16Z"/>)}</g>,
  orbit: <g transform="rotate(-32 21 21)"><circle cx="21" cy="21" r="9"/>
    <ellipse cx="21" cy="21" rx="20" ry="5" fill="none" stroke="currentColor" strokeWidth="2.5"/></g>,
  zoom: <path d="M3 3H17V7H10L18 15 15 18 7 10V17H3ZM39 3V17H35V10L27 18 24 15 32 7H25V3ZM3 39V25H7V32L15 24 18 27 10 35H17V39ZM39 39H25V35H32L24 27 27 24 35 32V25H39Z"/>,
  blink: <g><path d="M3 21C9 10 33 10 39 21 33 32 9 32 3 21Z" fill="none" stroke="currentColor" strokeWidth="3.2" strokeLinejoin="round"/><circle cx="21" cy="21" r="6"/></g>,
  leaf: <g fill="none" stroke="currentColor" strokeWidth="2.7" strokeLinecap="round"><circle cx="21" cy="21" r="16.5"/>{range(8).map(i =>
    <path key={i} d="M21 5Q29 14 25 22" transform={`rotate(${i * 45} 21 21)`}/>)}</g>,
  loupe: <g fill="none" stroke="currentColor" strokeWidth="3.2" strokeLinecap="round"><circle cx="18" cy="18" r="12"/><path d="M27 27 38 38"/><path d="M12.5 14a6 6 0 0 1 6-2" strokeWidth="2.2"/></g>,
  polaroid: <g fill="none" stroke="currentColor" strokeWidth="2.9" strokeLinejoin="round"><rect x="7" y="4" width="28" height="34" rx="2.5"/><rect x="11" y="8" width="20" height="19" fill="currentColor"/></g>,
  fracture: <path fill="none" stroke="currentColor" strokeWidth="2.7" strokeLinejoin="round" d="M21 21 6 5M21 21 36 7M21 21 39 27M21 21 23 39M21 21 4 29M12 12l16-3 7 15-13 9-12-8Z"/>,
  diopter: <g fill="none" stroke="currentColor" strokeWidth="2.8"><circle cx="21" cy="21" r="16.5"/><path d="M9 33 33 9" strokeWidth="3.2"/><path d="M12 16a10 10 0 0 1 6-5" strokeWidth="2.2" opacity=".7"/></g>,
}
