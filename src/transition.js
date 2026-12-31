// Pass a synchronous theme update and the origin in viewport coordinates.
export function transition(frames, options, applyTheme) {
  const reduced = matchMedia('(prefers-reduced-motion: reduce)')
  if (reduced.matches || !document.startViewTransition) {
    applyTheme()
    return
  }

  const { clip, duration, easing, reverse } = frames(options)
  const root = document.documentElement
  root.style.setProperty('--clip-start', clip[0])
  root.style.setProperty('--clip-end', clip[1])
  root.style.setProperty('--timing', duration / (options.speed ?? 1) + 'ms ' + easing)
  root.dataset.reveal = reverse ? 'old' : 'new'
  const change = document.startViewTransition(applyTheme)
  change.ready.catch(() => {}) // A resize or another tap can skip a capture.
  const skip = () => change.skipTransition()
  reduced.addEventListener('change', skip)
  change.finished.finally(() => {
    reduced.removeEventListener('change', skip)
    if (current !== change) return
    current = undefined
    delete root.dataset.reveal
    for (const key of ['--clip-start', '--clip-end', '--timing']) {
      root.style.removeProperty(key)
    }
  })
  current = change
}
let current
