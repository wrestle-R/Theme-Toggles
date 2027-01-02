export function frames({ dark }) {
  function eyelid(open) {
    const pad = Math.max(0, open - 0.85) * 85
    const top = []
    const bot = []
    for (let i = 0; i <= 24; i++) {
      const u = i / 24
      const x = (u * 100).toFixed(2)
      const half = Math.max(0, open * 50 * Math.sin(u * Math.PI) ** 0.72 + pad)
      top.push(`${x}% ${(50 - half).toFixed(2)}%`)
      bot.push(`${x}% ${(50 + half).toFixed(2)}%`)
    }
    return `polygon(${top.concat(bot.reverse()).join(',')})`
  }
  const shut = eyelid(0)
  const slit = eyelid(0.05)
  const open = eyelid(1.5)
  const flash = dark ? 0.72 : 1.18
  return {
    exit: `
      0% { clip-path:${open}; transform:scaleY(1); filter:brightness(1); opacity:1 }
      40% { clip-path:${slit}; transform:scaleY(.92); filter:brightness(.42); opacity:1 }
      48% { clip-path:${shut}; transform:scaleY(.88); filter:brightness(.2); opacity:0 }
      100% { clip-path:${shut}; opacity:0 }`,
    enter: `
      0%,52% { clip-path:${shut}; transform:scaleY(.88); filter:brightness(${flash}); opacity:0 }
      58% { clip-path:${slit}; transform:scaleY(.92); filter:brightness(${flash}); opacity:1 }
      100% { clip-path:${open}; transform:scaleY(1); filter:brightness(1); opacity:1 }`,
    duration: 880,
    easing: 'cubic-bezier(.44,.04,.24,1)',
  }
}
