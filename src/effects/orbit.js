export function frames({ dark }) {
  const side = dark ? 1 : -1
  const pivot = dark ? '0 100%' : '100% 100%'
  const page = angle => `transform-origin: ${pivot}; transform: rotate(${side * angle}deg)`
  return {
    enter: `
      from { ${page(90)}; box-shadow: 0 0 64px #0008 }
      to   { ${page(0)}; box-shadow: 0 0 64px #0008 }`,
    exit: `
      from { ${page(0)}; filter: brightness(1) }
      to   { ${page(-25)}; filter: brightness(.55) }`,
    duration: 900,
    easing: 'cubic-bezier(.77,0,.175,1)'
  }
}
