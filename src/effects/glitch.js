export function frames({ dark }) {
  function draw(t) {
    const edge = []
    for (let row = 0; row < 40; row++) {
      const shift = Math.sin(row * 19 + Math.floor(t * 18)) * Math.sin(row * 73)
      const x = 100 * t + shift * 28 * Math.sin(Math.PI * t)
      edge.push(`${x}% ${row*2.5}%`, `${x}% ${(row+1)*2.5}%`)
    }
    return {
      'clip-path': 'polygon(0 0,' + edge.join(',') + ',0 100%)',
      transform: `translateX(${-1.5 * Math.sin(t * 42) * (1-t)}%)`
    }
  }
  return { draw, duration: 560, steps: 22, reverse: !dark }
}
