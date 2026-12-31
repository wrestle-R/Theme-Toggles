export function frames({ dark }) {
  const cx = innerWidth / 2, cy = innerHeight / 2
  const pitch = Math.hypot(cx, cy) / 3
  // Trace both edges of a single coil. Adjacent turns meet at full width.
  function coil(width) {
    const outer = [], inner = []
    for (let i = 0; i <= 200; i++) {
      const turns = i / 50
      const a = turns * 2 * Math.PI
      function point(r) {
        return (cx + r * Math.cos(a)).toFixed(1) + 'px ' +
          (cy + r * Math.sin(a)).toFixed(1) + 'px'
      }
      outer.push(point(pitch * turns))
      inner.push(point(Math.max(0, pitch * turns - width)))
    }
    return 'polygon(' + outer.concat(inner.reverse()).join(',') + ')'
  }
  return { clip: [coil(0), coil(pitch + 3)], reverse: !dark, duration: 750, easing: 'ease-in-out' }
}
