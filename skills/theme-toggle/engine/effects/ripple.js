export function frames({ x, y }) {
  const reach = Math.hypot(Math.max(x, innerWidth-x), Math.max(y, innerHeight-y))
  const gap = reach / 11
  function draw(t) {
    let rings = ''
    // Alternating inner and outer circles leave gaps between the ripples.
    for (const lag of [0, .38, 1, 1.5, 2]) {
      const r = Math.max(0, t * (reach + gap * 2 + 2) - gap * lag)
      rings += `M${x-r},${y}a${r},${r} 0 1 0 ${2*r},0a${r},${r} 0 1 0 ${-2*r},0Z`
    }
    return 'path(evenodd, "' + rings + '")'
  }
  return { draw, duration: 800, steps: 20 }
}
