import { useEffect, useRef, useState, type KeyboardEvent } from 'react'
import { ChevronDown, Gauge } from 'lucide-react'
import './speed.css'

const rates = [0.25, 0.5, 1, 1.25, 1.5, 2]

export function SpeedPicker({speed, onChange}: {speed: number, onChange: (speed: number) => void}) {
  const root = useRef<HTMLDivElement>(null)
  const trigger = useRef<HTMLButtonElement>(null)
  const [open, setOpen] = useState(false)
  const [cursor, setCursor] = useState(0)

  useEffect(() => {
    if (!open) return
    const list = root.current!.querySelector<HTMLElement>('[role=listbox]')!
    list.focus({preventScroll:true})
    list.scrollIntoView({block:'nearest', behavior:'instant'})
    // Scrolling away must release the list's keyboard shortcuts.
    const visibility = new IntersectionObserver(entries => {
      if (entries.some(entry => entry.intersectionRatio < .5)) setOpen(false)
    }, {threshold:.5})
    visibility.observe(list)
    visibility.observe(trigger.current!)
    function dismiss(event: PointerEvent) {
      if (!root.current?.contains(event.target as Node)) setOpen(false)
    }
    document.addEventListener('pointerdown', dismiss)
    return () => {
      visibility.disconnect()
      document.removeEventListener('pointerdown', dismiss)
    }
  }, [open])

  function show() {
    setCursor(rates.indexOf(speed))
    setOpen(true)
  }

  function close() {
    setOpen(false)
    trigger.current?.focus({preventScroll:true})
  }

  function handleKey(event: KeyboardEvent) {
    // Keep the deck's group and number shortcuts out of the speed selector.
    event.stopPropagation()
    switch (event.key) {
      case 'ArrowLeft': case 'ArrowUp': setCursor(i => Math.max(0, i-1)); break
      case 'ArrowRight': case 'ArrowDown': setCursor(i => Math.min(rates.length-1, i+1)); break
      case 'Home': setCursor(0); break
      case 'End': setCursor(rates.length-1); break
      case 'Enter': case ' ': onChange(rates[cursor]); close(); break
      case 'Escape': close(); break
      case 'Tab': setOpen(false); return
      default: return
    }
    event.preventDefault()
  }

  return <div className="speed" ref={root} onBlur={event => {
    if (!event.currentTarget.contains(event.relatedTarget)) setOpen(false)
  }}>
    <button ref={trigger} className="code-link" aria-haspopup="listbox" aria-expanded={open}
      aria-controls={open ? 'speeds' : undefined} onClick={() => open ? close() : show()}
      onKeyDown={event => {
        if (event.key === 'ArrowDown' || event.key === 'ArrowUp') {
          event.preventDefault()
          show()
        }
      }}>
      <Gauge/>{speed}× speed<ChevronDown/>
    </button>
    {open && <div id="speeds" role="listbox" aria-label="Transition speed" aria-orientation="horizontal"
      aria-activedescendant={'rate-'+cursor} tabIndex={-1} onKeyDown={handleKey}
      onMouseDown={event => event.preventDefault()}>
      <div className="speed-scale" aria-hidden="true">
        <i style={{translate:cursor*100+'%'}}/>
      </div>
      {rates.map((rate, i) =>
        <div key={rate} id={'rate-'+i} role="option" aria-selected={rate === speed} data-active={i === cursor}
          onMouseEnter={() => setCursor(i)} onClick={() => {onChange(rate); close()}}>
          {rate}×
        </div>
      )}
    </div>}
  </div>
}
