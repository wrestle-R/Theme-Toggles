export function frames({ dark }) {
  const x = innerWidth / 2, y = innerHeight / 2
  function draw(t) {
    const petals = Array.from({length: 128}, (_, i) => {
      const a = Math.PI * i / 64
      const petal = Math.sqrt(.02 + Math.cos(a * 4) ** 2)
      const r = Math.hypot(x, y) * t * (t + (1 - t) * petal + .01)
      return (x + r * Math.cos(a - t * .65)) + 'px ' + (y + r * Math.sin(a - t * .65)) + 'px'
    })
    return 'polygon(' + petals.join(',') + ')'
  }
  return { draw, duration: 750, reverse: !dark }
}
