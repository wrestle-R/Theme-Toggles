export function frames({ x, y }) {
  const w = innerWidth
  const h = innerHeight
  const reach = Math.hypot(Math.max(x, w - x), Math.max(y, h - y)) * 1.12
  const sectors = 18
  const layers = 3
  const wedges = []
  for (let s = 0; s < sectors; s++) {
    const a0 = (s / sectors) * Math.PI * 2 + Math.sin(s * 7.3) * 0.08
    const a1 = ((s + 1) / sectors) * Math.PI * 2 + Math.sin((s + 1) * 7.3) * 0.08
    for (let l = 0; l < layers; l++) {
      const r0 = l === 0 ? 0 : reach * (0.28 * l + Math.sin(s * 5 + l * 9) * 0.06)
      const r1 = l === layers - 1 ? reach : reach * (0.28 * (l + 1) + Math.sin(s * 5 + (l + 1) * 9) * 0.06)
      const seed = Math.abs(Math.sin(s * 19.7 + l * 43.1))
      wedges.push({ a0, a1, r0, r1, delay: 0.14 * l + 0.42 * seed })
    }
  }

  function shardPath(t) {
    let d = ''
    for (const wdg of wedges) {
      const p = Math.min(1, Math.max(0, (t - wdg.delay) / 0.24))
      const sc = 1 - p ** 1.6
      const cx = x + (Math.cos((wdg.a0 + wdg.a1) / 2) * (wdg.r0 + wdg.r1)) / 2
      const cy = y + (Math.sin((wdg.a0 + wdg.a1) / 2) * (wdg.r0 + wdg.r1)) / 2 + p * p * 120
      const pts = [
        [x + Math.cos(wdg.a0) * wdg.r0, y + Math.sin(wdg.a0) * wdg.r0],
        [x + Math.cos(wdg.a0) * wdg.r1, y + Math.sin(wdg.a0) * wdg.r1],
        [x + Math.cos(wdg.a1) * wdg.r1, y + Math.sin(wdg.a1) * wdg.r1],
        [x + Math.cos(wdg.a1) * wdg.r0, y + Math.sin(wdg.a1) * wdg.r0],
      ].map(([px, py]) => [cx + (px - cx) * sc, cy + (py - cy) * sc])
      d += `M${pts[0][0].toFixed(1)},${pts[0][1].toFixed(1)}L${pts[1][0].toFixed(1)},${pts[1][1].toFixed(1)}L${pts[2][0].toFixed(1)},${pts[2][1].toFixed(1)}L${pts[3][0].toFixed(1)},${pts[3][1].toFixed(1)}Z`
    }
    return `path("${d}")`
  }

  const steps = 20
  const exit = Array.from({ length: steps + 1 }, (_, k) => {
    const t = k / steps
    const glint = k === 1 || k === 2 ? 1.32 : 1 - 0.1 * t
    return `${(t * 100).toFixed(1)}%{clip-path:${shardPath(t)};filter:brightness(${glint.toFixed(2)})}`
  }).join('\n')

  return {
    over: true,
    exit,
    enter: 'from{transform:scale(1.03)}to{transform:scale(1)}',
    duration: 1120,
    easing: 'cubic-bezier(.4,.05,.25,1)',
  }
}
