export function frames({ dark }) {
  const count = 8
  function slats(open) {
    const points = []
    for (let i = 0; i < count; i++) {
      const top = 100 * i / count
      const bottom = 100 * (i + open) / count
      points.push(`0 ${top}%`, `100% ${top}%`,
        `100% ${bottom}%`, `0 ${bottom}%`)
    }
    return `polygon(${points.join(',')})`
  }
  return {
    clip: [slats(0), slats(1)],
    reverse: !dark,
    duration: 500,
    easing: 'cubic-bezier(.77,0,.175,1)'
  }
}
