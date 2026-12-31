export function frames({ dark }) {
  function draw(t) {
    let path = ''
    for (const lag of [0, .07, .13, .21, .26]) {
      const f = Math.max(0, (1.26 * t - lag))
      const x = f * innerWidth / 2, y = f * innerHeight / 2
      path += `M${innerWidth/2-x},${innerHeight/2-y}h${x*2}v${y*2}h${-x*2}Z`
    }
    return {
      'clip-path': 'path(evenodd, "' + path + '")',
      transform: `scale(${1 + (1-t)**2 * .4}) rotate(${(1-t)**2 * 18}deg)`
    }
  }
  return { draw, reverse: !dark, duration: 760, steps: 20 }
}
