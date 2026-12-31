import { useLayoutEffect } from 'react'
import './opening.css'

function shouldOpen() {
  const navigation = performance.getEntriesByType('navigation')[0] as PerformanceNavigationTiming | undefined
  if (location.hash || scrollY || navigation?.type === 'back_forward') return false
  try {
    const key = 'theme-toggles:opened'
    if (sessionStorage.getItem(key) && navigation?.type !== 'reload') return false
    sessionStorage.setItem(key, '1')
  } catch {
    // The opening also works in browsers with storage disabled.
  }
  return true
}

// This is the face of the real hero switch until its landscape is revealed.
export function OpeningMark() {
  return <svg className="opening-mark" viewBox="0 0 160 84" aria-hidden="true">
    <rect width="160" height="84" rx="42" fill="#f0246a"/>
    <path d="M20 42h44M42 20v44M26.5 26.5l31 31m0-31-31 31"
      stroke="#fff6df" strokeWidth="8" strokeLinecap="round"/>
    <circle cx="118" cy="42" r="33" fill="#fff7e9"/>
  </svg>
}

export function useOpening() {
  useLayoutEffect(() => {
    const reduced = matchMedia('(prefers-reduced-motion: reduce)')
    if (reduced.matches || !shouldOpen()) return
    const root = document.documentElement
    const hero = document.querySelector<HTMLElement>('.hero')!
    const title = hero.querySelector('h1')!
    const toggle = title.querySelector('button')!
    const events = new AbortController()
    const options = { signal:events.signal, passive:true, capture:true }
    const finish = () => {
      events.abort()
      clearTimeout(timeout)
      clearTimeout(fallback)
      delete root.dataset.opening
    }
    root.dataset.opening = 'prepare'
    const timeout = window.setTimeout(finish,3400)
    const fallback = window.setTimeout(start,300)
    document.fonts.ready.then(start)
    for (const event of ['pointerdown','keydown','wheel','scroll','focusin','resize','hashchange','pagehide'])
      window.addEventListener(event,finish,options)
    reduced.addEventListener('change',finish,options)
    hero.querySelector('.details')!.addEventListener('animationend',finish,options)

    function start() {
      if (events.signal.aborted || root.dataset.opening !== 'prepare') return
      const mark = toggle.getBoundingClientRect()
      const heading = title.getBoundingClientRect()
      const dy = innerHeight/2 - mark.top - mark.height/2
      const dx = innerWidth/2 - mark.left - mark.width/2
      const compact = innerWidth < 650 ? .9 : .66
      // Heading scales about its center. Compensate for the asymmetric word lengths.
      const center = heading.left + heading.width/2
      const offset = (mark.left + mark.width/2 - center)*(1-compact)
      title.style.setProperty('--start-x',dx+offset+'px')
      title.style.setProperty('--start-y',dy+'px')
      title.style.setProperty('--compact',String(compact))
      title.style.setProperty('--logo-size',String(Math.min(172,innerWidth*.34)/(mark.width*compact)))
      root.dataset.opening = 'playing'
    }

    return finish
  },[])
}
