export function frames({ dark }) {
  function crest(offset) {
    const edge = ['0 0', '0 100%']
    for (let i = 0; i <= 80; i++) {
      const x = offset + 12 * Math.sin(i * Math.PI / 40)
      edge.push(`${x}% ${100 - i * 1.25}%`)
    }
    return `polygon(${edge.join(',')})`
  }
  return {
    clip: [crest(-13), crest(113)],
    reverse: !dark,
    duration: 550,
    easing: 'ease-in-out'
  }
}
