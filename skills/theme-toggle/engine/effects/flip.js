export function frames({ dark }) {
  function draw(t) {
    const angle = (1 - t) * (dark ? -90 : 90)
    return {
      'clip-path': 'inset(0)',
      'transform-origin': dark ? 'left center' : 'right center',
      transform: `perspective(${innerWidth * 1.7}px) rotateY(${angle}deg)`,
      filter: `brightness(${.58 + .42 * t})`
    }
  }
  return { draw, duration: 650 }
}
