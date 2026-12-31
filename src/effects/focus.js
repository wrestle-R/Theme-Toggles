export function frames() {
  return {
    enter: `
      0%, 25% { opacity: 0; filter: blur(18px); transform: scale(1.09) }
      75% { opacity: 1 }
      100% { opacity: 1; filter: blur(0); transform: scale(1) }`,
    exit: `
      0% { filter: blur(0); transform: scale(1) }
      75%, 100% { filter: blur(18px); transform: scale(1.09) }`,
    duration: 680,
    easing: 'ease-in-out'
  }
}
