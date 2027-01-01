export function frames({ dark }) {
  const size = Math.ceil(Math.max(innerWidth, innerHeight) / 12)
  function draw(t) {
    let squares = ''
    for (let i = 0; i * size < innerWidth; i++) {
      for (let j = 0; j * size < innerHeight; j++) {
        const progress = Math.max(0, Math.min(1, 2 * t - (i + j) % 2))
        const side = Math.ceil((size + 1) * progress)
        const inset = (size - side) / 2
        squares += `M${i*size+inset},${j*size+inset}h${side}v${side}h-${side}Z`
      }
    }
    return 'path("' + squares + '")'
  }
  return { draw, duration: 700, reverse: !dark }
}
