export function frames({ dark }) {
  const x = innerWidth / 2, y = innerHeight / 2
  const r = Math.hypot(x, y) + 8
  function draw(t) {
    const arc = Array.from({length: 49}, (_, i) => {
      const a = Math.PI * 2 * Math.min(i / 48, t)
      return (x + r * Math.sin(a)) + 'px ' + (y - r * Math.cos(a)) + 'px'
    })
    return 'polygon(50% 50%,' + arc.join(',') + ')'
  }
  return { draw, duration: 800, steps: 36, reverse: !dark }
}
