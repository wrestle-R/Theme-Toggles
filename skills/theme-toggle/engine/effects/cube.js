export function frames({ dark }) {
  // Both snapshots pivot around the same axis half a screen behind the page.
  const depth = innerWidth / 2
  const turn = dark ? 90 : -90
  const face = angle => `perspective(${4 * depth}px) translateZ(-${depth}px)
    rotateY(${angle}deg) translateZ(${depth}px)`
  const front = `backface-visibility: hidden; transform: ${face(0)}; filter: brightness(1)`
  const side = angle => `backface-visibility: hidden; transform: ${face(angle)}; filter: brightness(.48)`
  return {
    enter: `from { ${side(turn)} } to { ${front} }`,
    exit: `from { ${front} } to { ${side(-turn)} }`,
    duration: 960,
    easing: 'cubic-bezier(.65,0,.25,1)'
  }
}
