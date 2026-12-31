export function frames({ dark }) {
  const size = Math.max(innerWidth, innerHeight) / 6
  function draw(t) {
    let path = ''
    for (let i = 0; i * size < innerWidth; i++) {
      for (let j = 0; j * size < innerHeight; j++) {
        const seed = i * 47 + j * 29
        const delay = .35 * (1 - j * size / innerHeight) + .1 * (1 + Math.cos(seed))
        const p = Math.min(1, Math.max(0, (t - delay) / .45))
        const r = p * size * .91
        const x = (i + .5 + .13 * Math.cos(seed)) * size
        const y = (j + .5 + .6 * (1 - p) + .13 * Math.sin(seed)) * size
        path += `M${x-r},${y}a${r},${r} 0 1 0 ${2*r},0a${r},${r} 0 1 0 ${-2*r},0Z`
      }
    }
    return 'path("' + path + '")'
  }
  return { draw, duration: 850, steps: 16, reverse: !dark }
}
