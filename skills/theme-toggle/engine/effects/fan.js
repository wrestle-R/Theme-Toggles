export function frames({ dark }) {
  const x = innerWidth / 2, y = innerHeight / 2
  const r = Math.hypot(x, y) * 1.02
  function draw(t) {
    const parts = []
    for (let blade = 0; blade < 8; blade++) {
      parts.push('50% 50%')
      for (let i = 0; i <= 6; i++) {
        const a = Math.PI / 4 * (blade + t * i / 6) + t
        parts.push((x + r * Math.cos(a)) + 'px ' + (y + r * Math.sin(a)) + 'px')
      }
    }
    return 'polygon(' + parts.join(',') + ')'
  }
  return { draw, reverse: !dark, duration: 700, steps: 18 }
}
