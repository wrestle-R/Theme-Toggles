export function frames({ x, y }) {
  const reach = Math.hypot(Math.max(innerWidth-x, x), Math.max(innerHeight-y, y))
  function draw(t) {
    const rim = Array.from({length: 180}, (_, i) => {
      const a = i * Math.PI / 90
      const noise = .22 * Math.sin(6*a + 4*t) + .12 * Math.cos(11*a - 6*t) +
        .09 * Math.sin(19*a + t) + .07 * Math.cos(30*a)
      const r = t * reach * (1.01 + (1 - t) * noise)
      return (x + r * Math.cos(a)).toFixed(1) + 'px ' + (y + r * Math.sin(a)).toFixed(1) + 'px'
    })
    return 'polygon(' + rim.join(',') + ')'
  }
  return { draw, duration: 740, steps: 16 }
}
