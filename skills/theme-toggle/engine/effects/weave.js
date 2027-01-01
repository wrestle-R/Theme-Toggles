export function frames({ dark }) {
  function strips(t) {
    let path = ''
    for (let i = 0; i < 12; i++) {
      const y = i * innerHeight / 12
      const x = i % 2 ? innerWidth * (1 - t) : 0
      path += `M${x},${y}h${innerWidth*t}v${innerHeight/12+1}H${x}Z`
    }
    return 'path("' + path + '")'
  }
  return { clip: [strips(0), strips(1)], duration: 600, easing: 'ease-in-out', reverse: !dark }
}
