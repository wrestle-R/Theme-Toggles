export function frames({ dark }) {
  const side = dark ? 1 : -1
  return {
    enter: `
      0%, 18% { transform: translateY(${side * 105}%) scale(.88); border-radius: 36px }
      82% { transform: translateY(0) scale(.94); border-radius: 36px }
      100% { transform: translateY(0) scale(1); border-radius: 0 }`,
    exit: `
      0% { transform: scale(1); filter: brightness(1); border-radius: 0 }
      40%, 100% { transform: scale(.88); filter: brightness(.58); border-radius: 36px }`,
    duration: 920,
    easing: 'cubic-bezier(.4,0,.2,1)'
  }
}
