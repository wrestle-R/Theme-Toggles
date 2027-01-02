export function frames() {
  const cx = innerWidth / 2
  const cy = innerHeight / 2
  const maxR = Math.hypot(cx, cy) * 1.18
  const blades = 8
  const segs = 6

  function shutter(open, twist) {
    const pts = []
    const r = Math.max(0.5, maxR * open)
    for (let b = 0; b < blades; b++) {
      const a0 = b * ((2 * Math.PI) / blades) + twist
      for (let s = 0; s < segs; s++) {
        const u = s / segs
        const ang = a0 + u * ((2 * Math.PI) / blades)
        const pinch = 1 - (1 - Math.min(1, open * 1.1)) * 0.22 * Math.sin(u * Math.PI)
        const rad = r * pinch
        pts.push(`${(cx + rad * Math.cos(ang)).toFixed(1)}px ${(cy + rad * Math.sin(ang)).toFixed(1)}px`)
      }
    }
    return `polygon(${pts.join(',')})`
  }

  const keyframe = (closing) =>
    Array.from({ length: 13 }, (_, k) => {
      const u = k / 12
      const t = u * u * (3 - 2 * u)
      const open = closing ? 1 - t : t
      const twist = closing ? t * 1.35 : (1 - t) * -1.35
      const pct = closing ? u * 46 : 54 + u * 46
      const bright = closing ? 1 - 0.65 * t : 1.16 - 0.16 * t
      const scale = closing ? 1 - 0.05 * t : 1.05 - 0.05 * t
      return `${pct.toFixed(1)}%{clip-path:${shutter(open, twist)};transform:scale(${scale.toFixed(3)});filter:brightness(${bright.toFixed(2)});opacity:${open < 0.02 ? 0 : 1}}`
    }).join('\n')

  return {
    exit: `${keyframe(true)}\n47%,100%{clip-path:${shutter(0, 1.35)};opacity:0}`,
    enter: `0%,53%{clip-path:${shutter(0, -1.35)};opacity:0}\n${keyframe(false)}`,
    duration: 980,
    easing: 'cubic-bezier(.42,0,.22,1)',
  }
}
