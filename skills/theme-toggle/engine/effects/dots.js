export function frames({ dark }) {
  const size = Math.ceil(Math.max(innerWidth, innerHeight) / 16)
  function draw(t) {
    let dots = ''
    for (let y = size / 2; y < innerHeight + size / 2; y += size) {
      for (let x = size / 2; x < innerWidth + size / 2; x += size) {
        const delay = .55 * x / (innerWidth + size) + .15 * y / (innerHeight + size)
        const r = Math.round(size * .73 * Math.max(0, Math.min(1, (t - delay) / .3)))
        dots += `M${x-r},${y}a${r},${r} 0 1 0 ${2*r},0a${r},${r} 0 1 0 ${-2*r},0Z`
      }
    }
    return 'path("' + dots + '")'
  }
  return { draw, reverse: !dark, duration: 800 }
}
