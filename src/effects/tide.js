export function frames({ dark }) {
  function draw(t) {
    const rim = ['0 100%', '100% 100%']
    for (let i = 100; i >= 0; i--) {
      const a = i / 100 * 2 * Math.PI
      const swell = 10 * Math.sin(a + t * 8) + 5 * Math.sin(a * 2.5 - t * 9)
      rim.push(i + '% ' + (100 - 100*t + Math.sin(t * Math.PI) * swell) + '%')
    }
    return 'polygon(' + rim.join(',') + ')'
  }
  return { draw, duration: 880, steps: 18, reverse: !dark }
}
