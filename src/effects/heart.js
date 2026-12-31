export function frames({ dark }) {
  const x = innerWidth / 2, y = innerHeight / 2
  const full = Math.hypot(x, y) / 5
  const beat = Math.min(x, y) / 24
  function draw(t) {
    // Open to a small heart, pulse once, then fill the corners.
    const s = t < .5 ? beat * (Math.min(1, 4 * t) + .16 * Math.sin(4 * Math.PI * t))
      : beat + (full - beat) * (2 * t - 1) ** 2
    const points = Array.from({ length: 96 }, (_, i) => {
      const a = Math.PI * i / 48
      const h = 13 * Math.cos(a) - 5 * Math.cos(2*a) - 2 * Math.cos(3*a) - Math.cos(4*a)
      return (x + 16 * s * Math.sin(a) ** 3).toFixed(1) + 'px ' + (y - s * h).toFixed(1) + 'px'
    })
    return 'polygon(' + points.join(',') + ')'
  }
  return { draw, reverse: !dark, duration: 900, steps: 20 }
}
