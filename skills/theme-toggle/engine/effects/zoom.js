export function frames({ x, y, dark }) {
  const at = `transform-origin: ${x}px ${y}px`
  const near = `${at}; transform: scale(2.4); opacity: 0`
  const far = `${at}; transform: scale(.48); opacity: 0`
  const normal = `${at}; transform: scale(1); opacity: 1`
  return {
    enter: `from { ${dark ? far : near} } to { ${normal} }`,
    exit: `from { ${normal} } to { ${dark ? near : far} }`,
    duration: 760,
    easing: 'cubic-bezier(.65,0,.25,1)'
  }
}
