export function frames({ dark }) {
  // Dark enters from the left. Light enters from the right.
  const side = dark ? -1 : 1
  return {
    enter: `
      from { transform: translateX(${100 * side}%); box-shadow: 0 0 80px 10px #0000004d }
      to   { transform: translateX(0); box-shadow: 0 0 80px 10px #0000004d }`,
    exit: `
      from { transform: translateX(0); filter: brightness(1) }
      to   { transform: translateX(${-30 * side}%); filter: brightness(.6) }`,
    duration: 1600,
    easing: 'cubic-bezier(.76,0,.24,1)'
  }
}
