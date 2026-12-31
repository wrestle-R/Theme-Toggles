export function frames({ dark }) {
  const radius = Math.max(innerWidth, innerHeight) / 16
  const height = Math.sqrt(3) * radius
  function draw(t) {
    let cells = ''
    for (let i = 0; i * 1.5 * radius < innerWidth + radius; i++) {
      const x = i * 1.5 * radius
      for (let y = i % 2 * height / 2; y < innerHeight + height; y += height) {
        const d = Math.hypot(x - innerWidth / 2, y - innerHeight / 2)
        const delay = 1.2 * d / (Math.hypot(innerWidth, innerHeight) + 3 * radius)
        const r = (radius + 1) * Math.min(1, Math.max(0, (t - delay) / .4))
        for (let k = 0; k < 6; k++) {
          const a = k * Math.PI / 3
          cells += (k ? 'L' : 'M') + (x + r * Math.cos(a)).toFixed(1) + ',' + (y + r * Math.sin(a)).toFixed(1)
        }
        cells += 'Z'
      }
    }
    return 'path("' + cells + '")'
  }
  return { draw, duration: 750, reverse: !dark }
}
