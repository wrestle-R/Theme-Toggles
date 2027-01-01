export function frames({ dark }) {
  function draw(t) {
    const lift = Math.min(1, 3 * (1-t))
    const offset = (dark ? 1 : -1) * 115 * (1 - t) ** 2
    return {
      'clip-path': `inset(${4*lift}% round ${24*lift}px)`,
      transform: `translateX(${offset}%) rotate(${-offset*.09}deg)`
    }
  }
  return { draw, duration: 720, reverse: true }
}
