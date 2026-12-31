export function frames({ dark }) {
  const count = Math.max(5, Math.min(15, Math.round(innerWidth / 100)))
  const width = innerWidth / count
  function draw(t) {
    const base = t * t * innerHeight
    let path = 'M0,0'
    for (let i = 0; i < count; i++) {
      const x = i * width
      const length = (.24 + .17 * Math.cos(i * 23)) * innerHeight
      const bottom = base + length * Math.sin(Math.PI * t)
      const middle = (base + bottom) / 2
      path += `L${x},${base} q${width/4},0 ${width/4},${middle-base}
        C${x+width/4},${bottom} ${x+width*.75},${bottom} ${x+width*.75},${middle}
        Q${x+width*.75},${base} ${x+width},${base}`
    }
    return 'path("' + path.replaceAll('\n', ' ') + 'V0Z")'
  }
  return { draw, reverse: !dark, duration: 850 }
}
