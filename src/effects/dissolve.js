export function frames({ dark }) {
  const cell = Math.ceil(Math.max(innerWidth, innerHeight) / 22)
  // Assign each square a consistent delay so the return trip retraces it.
  function draw(t) {
    let path = ''
    for (let x = 0; x < innerWidth; x += cell) {
      for (let y = 0; y < innerHeight; y += cell) {
        const seed = Math.sin(x * 3.1 + y * 7.8) * 43758
        const start = .82 * (seed - Math.floor(seed))
        const h = Math.round((cell + 1) * Math.min(1, Math.max(0, (t - start) / .18)))
        path += `M${x},${y}h${cell+1}v${h}H${x}Z`
      }
    }
    return 'path("' + path + '")'
  }
  return { draw, duration: 750, reverse: !dark }
}
