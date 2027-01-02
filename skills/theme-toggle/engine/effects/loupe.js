export function frames({ dark }) {
  const w = innerWidth
  const h = innerHeight
  const reach = Math.hypot(w / 2, h / 2)
  const mask = 'radial-gradient(circle closest-side,#000 0 90%,rgba(0,0,0,.6) 95%,transparent 100%)'
  const steps = 24
  const loupeD = Math.min(w, h) * 0.44
  const fullD = (reach / 0.9) * 2 * 1.06

  const enter = Array.from({ length: steps + 1 }, (_, i) => {
    const t = i / steps
    let d, cx, cy, scale, bright
    if (t < 0.62) {
      const u = t / 0.62
      const ease = u * u * (3 - 2 * u)
      d = loupeD * (0.4 + 0.6 * Math.min(1, u * 3.5))
      const x0 = dark ? w * 0.22 : w * 0.78
      cx = x0 + (w * 0.5 - x0) * ease
      cy = h * (0.52 - 0.08 * Math.sin(Math.PI * u))
      scale = 1.15 - 0.04 * u
      bright = 1.1
    } else {
      const u = (t - 0.62) / 0.38
      const ease = u * u * (3 - 2 * u)
      d = loupeD + (fullD - loupeD) * ease
      cx = w * 0.5
      cy = h * 0.5
      scale = 1.11 - 0.11 * ease
      bright = 1.1 - 0.1 * ease
    }
    const contrast = 1.06 - 0.06 * Math.max(0, (t - 0.62) / 0.38)
    const size = `${d.toFixed(1)}px ${d.toFixed(1)}px`
    const pos = `${(cx - d / 2).toFixed(1)}px ${(cy - d / 2).toFixed(1)}px`
    return `${(t * 100).toFixed(2)}%{-webkit-mask-image:${mask};mask-image:${mask};-webkit-mask-repeat:no-repeat;mask-repeat:no-repeat;-webkit-mask-size:${size};mask-size:${size};-webkit-mask-position:${pos};mask-position:${pos};transform:scale(${scale.toFixed(4)});filter:brightness(${bright.toFixed(3)}) contrast(${contrast.toFixed(3)})}`
  }).join('\n')

  return {
    enter,
    exit: `
      0% { filter:brightness(1) blur(0px); transform:scale(1) }
      25% { filter:brightness(.58) blur(3px); transform:scale(.99) }
      100% { filter:brightness(.48) blur(4px); transform:scale(.98) }`,
    duration: 1260,
    easing: 'linear',
  }
}
