// The old and new snapshots leave a narrow opening for the painted sky between them.
export function sunburst({x,y,dark}: {x:number,y:number,dark:boolean}) {
  const root = document.documentElement
  const reach = Math.hypot(Math.max(x, innerWidth-x), Math.max(y, innerHeight-y))
  function shape(radius: number, turn: number, outside = false) {
    const points = Array.from({length: 361}, (_, i) => {
      const a = i * 2 * Math.PI / 360
      const r = radius * (1.14 + .13 * Math.cos(10*a))
      return `${(x + r*Math.cos(a+turn)).toFixed(2)}px ${(y + r*Math.sin(a+turn)).toFixed(2)}px`
    })
    const frame = outside ? '0 0,100% 0,100% 100%,0 100%,0 0,' : ''
    return `polygon(evenodd,${frame}${points.join(',')})`
  }
  const angle = dark ? .28 : -.28
  for (const [step,scale,turn,gap] of [
    ['start',0,0,0], ['mid',.28,.7,21], ['end',1.04,1,0]
  ] as const) {
    root.style.setProperty('--sky-'+step,shape(reach*scale+gap,angle*turn,true))
  }
  return {
    enter: `
      from { clip-path: ${shape(0,0)} }
      46%  { clip-path: ${shape(reach*.28,angle*.7)} }
      to   { clip-path: ${shape(reach*1.04,angle)} }`,
    duration: 825,
    easing: 'cubic-bezier(.42,.22,.58,.78)'
  }
}
