export function frames({ dark }) {
  function draw(t) {
    const x = 50 * (1 - Math.min(1, t / .32))
    const y = 49.7 * (1 - Math.max(0, (t - .32) / .68))
    return {
      'clip-path': `inset(${y}% ${x}% round ${Math.sin(Math.PI*t)*12}%)`,
      transform: `scaleY(${.25 + .75 * t})`,
      filter: `brightness(${1 + (1-t)**3 * 1.1})`
    }
  }
  return { draw, duration: 680, reverse: dark }
}
