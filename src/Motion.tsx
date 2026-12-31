import { useEffect, useRef } from 'react'

// Each strand follows the same moving curve, with a phase shift across the band.
export function Ribbon() {
  const canvas = useRef<HTMLCanvasElement>(null)
  useEffect(() => {
    const el = canvas.current!
    const ctx = el.getContext('2d')!
    const reduce = matchMedia('(prefers-reduced-motion: reduce)')
    let frame = 0, visible = true, last = -100
    let w = 0, h = 0, pointer = 0, target = 0
    function draw(now: number) {
      if (!reduce.matches && visible) frame = requestAnimationFrame(draw)
      if (now - last < 32) return
      last = now
      const t = reduce.matches ? 0 : now / 1700
      pointer += (target - pointer) * .06
      ctx.clearRect(0, 0, w, h)
      const small = w < 700
      const span = small ? 110 : Math.min(w * .18, 310)
      const base = h * (small ? .47 : .55)
      const count = small ? 60 : 116
      for (let i = 0; i < count; i++) {
        const f = i / count
        const drift = Math.sin(t + f * 3) * 23 + pointer * 30
        const left = base + (f-.6)*span + drift
        const right = base + (f-.38)*span - drift
        const bend = span * (.6 + .16 * Math.cos(t*.8 + f*2))
        ctx.beginPath()
        ctx.moveTo(-2,left)
        ctx.bezierCurveTo(w*.145,left-bend,w*.16,base+span*(.38+f*.73),w*.43,base+span*(f-.15))
        ctx.bezierCurveTo(w*.73,base-span*(.95-f),w*.77,right+.98*bend,w+2,right-bend*.65)
        ctx.lineWidth = i%12 === 0 ? 1.65 : .85
        ctx.strokeStyle = f < .12 ? '#f75d8a' : f < .26 ? '#f9c476' : f < .67 ? '#f75d8a' : f < .8 ? '#f0246a' : '#f75d8a'
        ctx.globalAlpha = Math.min(1, f*10, (1-f)*7) * .86
        ctx.stroke()
      }
    }
    function reset() {
      cancelAnimationFrame(frame)
      w = el.clientWidth
      h = el.clientHeight
      const scale = Math.min(devicePixelRatio, 2)
      el.width = w*scale
      el.height = h*scale
      ctx.scale(scale, scale)
      last = -100
      draw(performance.now())
    }
    const size = new ResizeObserver(reset)
    size.observe(el)
    const observer = new IntersectionObserver(([entry]) => {
      visible = entry.isIntersecting
      if (visible) reset()
    })
    observer.observe(el)
    function move(e: PointerEvent) { target = e.clientX / innerWidth - .5 }
    window.addEventListener('pointermove', move)
    reduce.addEventListener('change',reset)
    return () => {
      size.disconnect()
      observer.disconnect()
      cancelAnimationFrame(frame)
      window.removeEventListener('pointermove',move)
      reduce.removeEventListener('change',reset)
    }
  }, [])
  return <canvas className="ribbon" aria-hidden="true" ref={canvas}/>
}

export function useMotion() {
  useEffect(() => {
    const reduce = matchMedia('(prefers-reduced-motion: reduce)')
    const observer = new IntersectionObserver(entries => {
      for (const {target, isIntersecting} of entries) {
        if (!isIntersecting) continue
        target.classList.add('shown')
        observer.unobserve(target)
      }
    }, {rootMargin:'0px 0px -4%'})
    document.querySelectorAll('[data-enter]').forEach(item => observer.observe(item))
    let x = 0, y = 0
    function trail(e: PointerEvent) {
      if (reduce.matches || e.pointerType !== 'mouse' || Math.hypot(x-e.clientX,y-e.clientY)<34) return
      x = e.clientX
      y = e.clientY
      const star = document.createElement('i')
      star.className = 'trail'
      star.style.left = x+'px'
      star.style.top = y+'px'
      document.body.append(star)
      star.animate([{transform:'scale(1)'},{transform:'translateY(15px) rotate(90deg) scale(0)'}],420)
        .finished.finally(() => star.remove())
    }
    window.addEventListener('pointermove',trail)
    return () => {
      observer.disconnect()
      window.removeEventListener('pointermove',trail)
    }
  },[])
}
