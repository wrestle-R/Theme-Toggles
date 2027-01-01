import { useEffect } from 'react'

const clamp = (n: number) => Math.min(1, Math.max(0,n))

export function useMotion() {
  useEffect(() => {
    const observer = new IntersectionObserver(entries => {
      for (const {target, isIntersecting} of entries) {
        if (!isIntersecting) continue
        target.classList.add('shown')
        observer.unobserve(target)
      }
    }, {rootMargin:'0px 0px -4%'})
    document.querySelectorAll('[data-enter]').forEach(item => observer.observe(item))
    const stage = document.querySelector<HTMLElement>('.stage')!
    const hero = stage.querySelector<HTMLElement>('.hero')!
    const reduced = matchMedia('(prefers-reduced-motion: reduce)')
    const panorama = stage.querySelector<HTMLElement>('.panorama')!
    const keys = stage.querySelectorAll<HTMLElement>('.key')
    const title = stage.querySelectorAll<HTMLElement>('h1 span')
    const stickers = stage.querySelectorAll<HTMLElement>('.sticker')
    const deck = stage.querySelector<HTMLElement>('.deck')!
    const groups = deck.querySelector<HTMLElement>('.banks')!
    const legend = deck.querySelector<HTMLElement>('.legend')!
    const landscape = stage.querySelector<HTMLElement>('.landscape')!
    const intro = stage.querySelector<HTMLElement>('.subtitle')!
    let pending = 0
    let overflow = 0
    let maxRise = 0
    function measure() {
      // On short displays, make the bottom controls reachable before pinning.
      overflow = Math.max(0,hero.offsetHeight - innerHeight)
      hero.style.top = -overflow+'px'
      // Leave space above the floating picker on short landscape screens.
      maxRise = Math.min(innerWidth < 740 ? 44 : 104, Math.max(0, deck.offsetTop - overflow) / 1.1)
      schedule()
    }
    const size = new ResizeObserver(measure)
    size.observe(hero)
    function update() {
      pending = 0
      const travel = Math.max(1,stage.offsetHeight - hero.offsetHeight)
      const progress = reduced.matches ? 0 : clamp((-stage.getBoundingClientRect().top-overflow)/travel)
      const p = progress*progress*(3-2*progress)
      const mobile = innerWidth < 740
      panorama.style.setProperty('--zoom', String(1+p*.08))
      panorama.style.setProperty('--lift', -p*8+'%')
      panorama.style.setProperty('--spread', p*7+'vw')
      title.forEach((word,i) => {
        const side = i ? 1 : -1
        word.style.translate = `${side*p*68}vw ${-p*8}vh`
        word.style.rotate = side*p*24+'deg'
      })
      landscape.style.scale = String(1+p*(mobile?1.4:.55))
      stickers.forEach((item,i) => {
        const side = i ? -1 : 1
        item.style.translate = `${side*p*p*(mobile?3:15)}vw ${p*(mobile?1:innerWidth<1000?-11:-25)}vh`
        item.style.rotate = side*p*350+'deg'
      })
      deck.style.translate = '0 '+p*2+'vh'
      deck.style.scale = String(1-.1*p)
      let highest = 0
      keys.forEach((key,i) => {
        // Lift both rows together on narrow screens so the lower labels stay clear.
        const slot = innerWidth <= 620 ? i%3 : i
        const lift = clamp((progress-slot*.064)/.64)
        const arc = Math.sin(lift*Math.PI)
        const rise = arc*maxRise
        highest = Math.max(highest, rise)
        key.style.translate = `${(i%3-1)*arc*6}px ${-rise}px`
        key.style.rotate = (slot%2?1:-1)*arc*14+'deg'
        key.style.zIndex = String(10-i)
      })
      // Keep the group buttons above the moving keycaps, including their tilted corners.
      groups.style.translate = `0 ${-highest*1.1}px`
      legend.style.opacity = String(1-clamp(highest/24))
      intro.style.opacity = String(1-clamp(Math.max(p*2.4, highest/38)))
    }
    function schedule() { if (!pending) pending=requestAnimationFrame(update) }
    measure()
    window.addEventListener('scroll',schedule)
    window.addEventListener('resize',measure)
    reduced.addEventListener('change',schedule)
    return () => {
      observer.disconnect()
      cancelAnimationFrame(pending)
      window.removeEventListener('scroll',schedule)
      window.removeEventListener('resize',measure)
      size.disconnect()
      reduced.removeEventListener('change',schedule)
    }
  },[])
}
