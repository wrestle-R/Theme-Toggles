export function frames({ dark }) {
  const cx = innerWidth / 2
  const cy = innerHeight / 2
  const r = Math.hypot(cx, cy) * 1.25
  const dir = dark ? 1 : -1

  function wedge(degStart, degSpan) {
    const pts = [`${cx}px ${cy}px`]
    for (let i = 0; i <= 24; i++) {
      const a = ((degStart + degSpan * (i / 24)) * Math.PI) / 180
      pts.push(`${(cx + r * Math.cos(a)).toFixed(1)}px ${(cy + r * Math.sin(a)).toFixed(1)}px`)
    }
    return `polygon(${pts.join(',')})`
  }

  const steps = 18
  const enter = Array.from({ length: steps + 1 }, (_, k) => {
    const u = k / steps
    const e = u * u * (3 - 2 * u)
    const deg = -90 + e * 180 * dir
    return `${(u * 100).toFixed(1)}%{clip-path:${wedge(deg, 360 * e * dir)};filter:brightness(${(1.18 - 0.18 * e).toFixed(2)}) contrast(${(1.08 - 0.08 * e).toFixed(2)});transform:scale(${(1.04 - 0.04 * e).toFixed(3)})}`
  }).join('\n')

  return {
    enter,
    exit: '0%{filter:blur(0px) brightness(1)}38%,100%{filter:blur(5px) brightness(.72) saturate(.65)}',
    duration: 1120,
    easing: 'cubic-bezier(.4,.04,.24,1)',
  }
}
