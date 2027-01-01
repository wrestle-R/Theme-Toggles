export function frames({ dark }) {
  const x = innerWidth / 2, y = innerHeight / 2
  function draw(t) {
    const r = Math.hypot(x, y) * t * 1.16
    const points = Array.from({length: 6}, (_, i) => {
      const angle = i * Math.PI / 3 + t * Math.PI * .65
      return (x + r * Math.cos(angle)) + 'px ' + (y + r * Math.sin(angle)) + 'px'
    })
    return 'polygon(' + points.join(',') + ')'
  }
  return { draw, reverse: !dark, duration: 650 }
}
