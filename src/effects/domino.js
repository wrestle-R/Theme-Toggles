export function frames({ dark }) {
  function draw(t) {
    const points = []
    for (let i = 0; i < 14; i++) {
      const offset = Math.min(1, Math.max(0, t * 2 - i / 13))
      const y = offset * 100
      const x = i * 100 / 14
      const right = (i + 1) * 100 / 14
      points.push(`${x}% 0`, `${x}% ${y}%`, `${right}% ${y}%`, `${right}% 0`)
    }
    return 'polygon(' + points.join(',') + ')'
  }
  return { draw, duration: 700, steps: 20, reverse: !dark }
}
