import { useEffect, useRef } from 'react'

const colors = ['#f0246a','#f75d8a','#f9c476','#915f06']
const clamp = (n: number) => Math.min(1, Math.max(0,n))

// A single viewport layer keeps the switches continuous across section boundaries.
export function SwitchField() {
  const field = useRef<HTMLCanvasElement>(null)
  const cursor = useRef<HTMLCanvasElement>(null)
  useEffect(() => {
    const bg = field.current!, fg = cursor.current!
    const ctx = bg.getContext('2d')!, pen = fg.getContext('2d')!
    const reduce = matchMedia('(prefers-reduced-motion: reduce)')
    const tail: {x:number, y:number, time:number}[] = []
    const switches = new Map<number, number>()
    let x = -500, y = -500, w = 0, h = 0, frame = 0, dirty = true
    function wake() {
      if (!frame) frame = requestAnimationFrame(draw)
    }
    function resize() {
      w = innerWidth
      h = innerHeight
      const ratio = Math.min(2, devicePixelRatio)
      for (const canvas of [bg,fg]) {
        canvas.width = w*ratio
        canvas.height = h*ratio
        canvas.getContext('2d')!.scale(ratio,ratio)
      }
      dirty = true
      wake()
    }
    function move(event: PointerEvent) {
      if (reduce.matches || event.pointerType !== 'mouse') return
      x = event.clientX
      y = event.clientY
      tail.push({x,y,time:performance.now()})
      dirty = true
      wake()
    }
    function leave() { x = y = -500; wake() }
    function paintField() {
      const cell = w < 650 ? 76 : 105
      const offset = reduce.matches ? 0 : scrollY*.29
      const first = Math.floor(offset/cell)
      for (const id of switches.keys()) {
        if (Math.floor(id/1000)<first || Math.floor(id/1000)>first+h/cell+1) switches.delete(id)
      }
      ctx.clearRect(0,0,w,h)
      for (let row = first; row <= first + h/cell + 1; row++) {
        for (let col = 0; col < w/cell+1; col++) {
          const id = row*1000 + col
          const seed = Math.abs(Math.sin(id*73+31)*5731)
          const cx = (col + .15 + seed%1*.64) * cell
          const cy = (row + .12 + seed*7%1*.7) * cell - offset
          const distance = Math.hypot(cx-x,cy-y)
          const heat = reduce.matches ? 0 : Math.max(clamp(1-distance/126), (switches.get(id) || 0)-.026)
          if (heat > 0) switches.set(id,heat)
          else switches.delete(id)
          ctx.save()
          ctx.translate(cx,cy)
          ctx.rotate((seed%2-1)*.9 + heat*1.6)
          ctx.scale(1+heat,1+heat)
          ctx.strokeStyle = ctx.fillStyle = colors[Math.floor(seed)%4]
          ctx.globalAlpha = .18+heat*.75
          ctx.lineWidth = 1.7
          ctx.lineCap = 'round'
          ctx.beginPath()
          if (seed%3 < 1) {
            ctx.roundRect(-11,-6,22,12,6)
            ctx.stroke()
            ctx.beginPath()
            ctx.arc((seed%2<1 ? 1:-1)*5*(1-2*clamp(heat*2)),0,3.6,0,2*Math.PI)
            ctx.fill()
          } else if (seed%3 < 2) {
            ctx.moveTo(0,-8)
            for(let i=0;i<4;i++) {
              ctx.quadraticCurveTo(0,0,8,0)
              ctx.rotate(Math.PI/2)
            }
            ctx.fill()
          } else {
            ctx.moveTo(-7,4)
            ctx.bezierCurveTo(-1,4,-5,-6,1,-3)
            ctx.bezierCurveTo(6,1,5,-6,9,-5)
            ctx.stroke()
          }
          ctx.restore()
        }
      }
    }
    function draw(now:number) {
      frame = 0
      if (dirty || switches.size) paintField()
      dirty = false
      pen.clearRect(0,0,w,h)
      while (tail.length && (reduce.matches || now-tail[0].time>390)) tail.shift()
      // Sample by distance so quick swipes and slow gestures both leave a trail.
      let gap = 0
      for (let i=tail.length-1; i>0; i--) {
        const a = tail[i], b = tail[i-1]
        const length = Math.hypot(a.x-b.x,a.y-b.y)
        if (length>Math.max(260,w*.4)) break
        for (; gap<length; gap+=2) {
          const f = gap/length
          const age = clamp((now-a.time+(a.time-b.time)*f)/390)
          pen.fillStyle = `hsl(${335+65*age} 94% ${54+18*age}%)`
          pen.globalAlpha = 1-age*age
          pen.beginPath()
          pen.arc(a.x+(b.x-a.x)*f,a.y+(b.y-a.y)*f+age*age*14,7*(1-age),0,2*Math.PI)
          pen.fill()
        }
        gap-=length
      }
      if (tail.length || (switches.size && x<0)) wake()
    }
    function scroll() { dirty = true; wake() }
    resize()
    window.addEventListener('pointermove',move)
    document.addEventListener('pointerleave',leave)
    window.addEventListener('resize',resize)
    window.addEventListener('scroll',scroll)
    reduce.addEventListener('change',scroll)
    return () => {
      cancelAnimationFrame(frame)
      window.removeEventListener('pointermove',move)
      document.removeEventListener('pointerleave',leave)
      window.removeEventListener('resize',resize)
      window.removeEventListener('scroll',scroll)
      reduce.removeEventListener('change',scroll)
    }
  },[])
  return <><canvas ref={field} className="field" aria-hidden="true"/><canvas ref={cursor} className="cursor" aria-hidden="true"/></>
}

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
    const landscape = stage.querySelector<HTMLElement>('.landscape')!
    const intro = stage.querySelector<HTMLElement>('.subtitle')!
    let pending = 0
    let overflow = 0
    function measure() {
      // On short displays, make the bottom controls reachable before pinning.
      overflow = Math.max(0,hero.offsetHeight - innerHeight)
      hero.style.top = -overflow+'px'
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
      panorama.style.setProperty('--zoom', String(1+p*.14))
      title.forEach((word,i) => {
        const side = i ? 1 : -1
        word.style.translate = `${side*p*68}vw ${-p*8}vh`
        word.style.rotate = side*p*24+'deg'
      })
      intro.style.opacity = String(1-clamp(p*2.4))
      landscape.style.scale = String(1+p*(mobile?1.4:.55))
      stickers.forEach((item,i) => {
        const side = i ? -1 : 1
        item.style.translate = `${side*p*p*(mobile?3:15)}vw ${p*(mobile?1:innerWidth<1000?-11:-25)}vh`
        item.style.rotate = side*(p*350-15)+'deg'
      })
      deck.style.translate = '0 '+p*2+'vh'
      deck.style.scale = String(1-.1*p)
      keys.forEach((key,i) => {
        const lift = clamp((progress-i*.064)/.64)
        const arc = Math.sin(lift*Math.PI)
        key.style.translate = `${(i%3-1)*arc*6}px ${-arc*(mobile?44:135)}px`
        key.style.rotate = (i%2?1:-1)*arc*14+'deg'
        key.style.zIndex = String(10-i)
      })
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
