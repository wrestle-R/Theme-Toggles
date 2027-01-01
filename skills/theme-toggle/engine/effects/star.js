export function frames({ dark }) {
  const x = innerWidth / 2, y = innerHeight / 2
  const size = Math.hypot(x, y)
  function draw(t) {
    const points = Array.from({length: 80}, (_, i) => {
      const a = i * Math.PI / 40
      const r = size * t * (.44 + .62 * t + (1 - t) * Math.cos(4 * a) ** 6)
      return (x + r * Math.cos(a + t)) + 'px ' + (y + r * Math.sin(a + t)) + 'px'
    })
    return 'polygon(' + points.join(',') + ')'
  }
  return { draw, reverse: !dark, duration: 700, steps: 18 }
}
