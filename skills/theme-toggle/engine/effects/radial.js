export function frames({ x, y }) {
  // Reach the most distant corner even on ultrawide screens.
  const radius = Math.hypot(
    Math.max(x, innerWidth - x),
    Math.max(y, innerHeight - y)
  )
  const circle = r => `circle(${r}px at ${x}px ${y}px)`
  return {
    clip: [circle(0), circle(radius)],
    duration: 550,
    easing: 'cubic-bezier(.2,.6,.3,1)'
  }
}
