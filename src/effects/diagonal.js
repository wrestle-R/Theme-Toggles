export function frames({ dark }) {
  return {
    clip: [
      'polygon(0 0, 0 0, 0 0)',
      'polygon(0 0, 200% 0, 0 200%)'
    ],
    reverse: !dark,
    duration: 500,
    easing: 'ease-in-out'
  }
}
