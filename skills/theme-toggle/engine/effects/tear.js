export function frames({ dark }) {
  const width = innerWidth
  function draw(t) {
    const left = [], right = []
    for (let i = 0; i <= 140; i++) {
      const crease = .07 * Math.sin(i / 17) + .025 * Math.cos(i / 4) + .016 * Math.sin(i * 23)
      const center = width * (.5 + crease)
      const half = Math.max(0, 1.6 * t - i / 140) * width * 1.1
      left.push((center - half).toFixed(1) + 'px ' + i / 1.4 + '%')
      right.push((center + half).toFixed(1) + 'px ' + i / 1.4 + '%')
    }
    return 'polygon(' + left.concat(right.reverse()).join(',') + ')'
  }
  return { draw, reverse: !dark, duration: 780, steps: 20 }
}
