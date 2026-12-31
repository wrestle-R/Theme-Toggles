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
}
