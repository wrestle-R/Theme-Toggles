import { useEffect, useRef, useState } from 'react'
import { createRoot } from 'react-dom/client'
import { flushSync } from 'react-dom'
import { MarkGithubIcon } from '@primer/octicons-react'
import { Gauge, Volume2, VolumeX } from 'lucide-react'
import { SkeuoKeyButton } from './ui/skeuo-key-button'
import { Code } from './Code'
import { clack } from './sound'
import { banks, effectCount } from './banks'
import { transition } from './transition'
import './transition.css'
import './style.css'

function App() {
  const [sound, setSound] = useState(false)
  const [speed, setSpeed] = useState(1)
  const [{ bank, index }, setSelection] = useState({ bank: 0, index: 0 })
  const skipReveal = useRef<(() => void) | undefined>(undefined)
  const { effects } = banks[bank]
  const selected = effects[index]
  const keys = useRef<HTMLDivElement>(null)
  const groups = useRef<HTMLDivElement>(null)
  const dark = useRef(false)

  useEffect(() => {
    function onKey(event: KeyboardEvent) {
      if (event.repeat || event.altKey || event.ctrlKey || event.metaKey || document.querySelector('dialog[open]')) return
      if (event.key === 'ArrowRight' || event.key === 'ArrowLeft') {
        event.preventDefault()
        const next = (bank + (event.key === 'ArrowRight' ? 1 : -1) + banks.length) % banks.length
        const button = groups.current?.querySelectorAll('button')[next]
        button?.click()
        button?.focus({preventScroll: true})
      }
      if (/^[1-6]$/.test(event.key)) {
        keys.current?.querySelectorAll('button')[Number(event.key) - 1].click()
      }
    }
    // Some browsers send pointer events to <html> while a snapshot is on top.
    // The controls stay in place between themes, so their bounds still apply.
    function onSnapshotRelease(event: PointerEvent | TouchEvent) {
      if (event.target !== document.documentElement || !document.documentElement.dataset.reveal) return
      // WebKit can send a native click to the underlying key after pointerup.
      // Handle a tap once at touchend, where we can cancel that extra click.
      if ('pointerType' in event && (event.pointerType === 'touch' || event.button !== 0 || !event.isPrimary)) return
      if ('touches' in event && (event.touches.length || event.changedTouches.length !== 1)) return
      const point = 'changedTouches' in event ? event.changedTouches[0] : event
      for (const control of document.querySelectorAll<HTMLElement>('header :is(a, button), main button:not(dialog button)')) {
        const box = control.getBoundingClientRect()
        if (point.clientX >= box.left && point.clientX <= box.right &&
            point.clientY >= box.top && point.clientY <= box.bottom) {
          event.preventDefault()
          control.click()
          break
        }
      }
    }
    document.addEventListener('keydown', onKey)
    document.addEventListener('pointerup', onSnapshotRelease)
    document.addEventListener('touchend', onSnapshotRelease, { passive: false })
    return () => {
      document.removeEventListener('keydown', onKey)
      document.removeEventListener('pointerup', onSnapshotRelease)
      document.removeEventListener('touchend', onSnapshotRelease)
    }
  }, [bank])

  function play(i: number, event: React.MouseEvent<HTMLButtonElement>) {
    if (sound) clack()
    const rect = event.currentTarget.getBoundingClientRect()
    const x = event.detail ? event.clientX : rect.left + rect.width / 2
    const y = event.detail ? event.clientY : rect.top + rect.height / 2
    const next = !dark.current
    dark.current = next
    skipReveal.current = transition(effects[i].frames, { dark: next, x, y, speed }, () => {
      document.documentElement.dataset.theme = next ? 'dark' : 'light'
      document.querySelector('meta[name=theme-color]')?.setAttribute('content', next ? '#1c1c1b' : '#f6f5f0')
      // A group change can land before the browser finishes its snapshot.
      flushSync(() => setSelection(current => current.bank === bank ? { bank, index: i } : current))
    })
  }

  return <>
    <header>
      <div className="brand"><img src="/mark.svg" width="44" height="32" alt="" />Theme Toggles</div>
      <div className="tools">
        <button className="tool sound" aria-label="Key sounds" title={sound ? 'Mute keys' : 'Enable key sounds'}
          aria-pressed={sound} onClick={() => {
            if (!sound) clack()
            setSound(!sound)
          }}>{sound ? <Volume2 /> : <VolumeX />}</button>
        <a className="tool" href="https://github.com/wrestle-R/Theme-Toggles" aria-label="GitHub repository">
          <MarkGithubIcon size={19} /><span>GitHub</span>
        </a>
      </div>
    </header>
    <main>
      <h1>Gaywin told me he'll<br /> make the <em>Landing<svg viewBox="0 0 340 22" preserveAspectRatio="none" aria-hidden="true">
        <path d="M2 19Q82 -4 246 4Q317 7 337 14C340 16 338 17 334 17Q178 3 8 22Q1 23 2 19Z" />
      </svg></em></h1>
      <p className="instruction"><span>Click a key or press <kbd>1</kbd> to <kbd>6</kbd></span><span className="touch">Tap a key</span> to switch themes.</p>
      <p className="reduced">Reduced motion is on. Themes switch instantly.</p>
      <section className="deck" data-sk-root="" aria-label="Theme transitions">
        <div className="panel">
          <div className="plate">
            <span className="legend"><span className="led" />{effectCount} effects</span>
            <div className="banks" ref={groups} role="group" aria-label="Effect groups">
              {banks.map(({ name }, i) => (
                <button key={name} type="button" aria-pressed={bank === i} onClick={() => {
                  if (bank === i) return
                  if (sound) clack()
                  skipReveal.current?.()
                  setSelection({ bank: i, index: 0 })
                }}>{name}</button>
              ))}
            </div>
            <span className="vents" aria-hidden="true">{Array.from({length: 13}, (_, i) => <i key={i}/>)}</span>
          </div>
          <div className="tray" ref={keys}>
            {effects.map((effect, i) => (
              <SkeuoKeyButton key={i} className="key" tone={index === i ? 'accent' : 'neutral'}
                aria-pressed={index === i} aria-keyshortcuts={String(i + 1)} onClick={event => play(i, event)}>
                <span aria-hidden="true" className="number">{i + 1}</span>
                <svg viewBox="0 0 42 42" aria-hidden="true">{effect.icon}</svg>
                {effect.name}
              </SkeuoKeyButton>
            ))}
          </div>
        </div>
      </section>
      <div className="details">
        <button className="code-link speed" title="Change animation speed"
          onClick={() => setSpeed(speed === 1 ? 0.5 : speed === 0.5 ? 0.25 : 1)}>
          <Gauge size={17} />{speed}× speed
        </button>
        <span className="separator" />
        <Code effect={selected.name} />
      </div>
    </main>
  </>
}

createRoot(document.getElementById('root')!).render(<App />)
