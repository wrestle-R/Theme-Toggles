import { OpeningMark, useOpening } from './Opening'
import { sunburst } from './sunburst'
import { Brand, Guide, Landscape, repo } from './Landing'
import { Characters } from './Characters'
import { useMotion } from './Motion'
import { useEffect, useRef, useState } from 'react'
import { createRoot } from 'react-dom/client'
import { flushSync } from 'react-dom'
import { MarkGithubIcon } from '@primer/octicons-react'
import { SpeedPicker } from './SpeedPicker'
import { Menu, X, Moon, Sun, Volume2, VolumeX } from 'lucide-react'
import { SkeuoKeyButton } from './ui/skeuo-key-button'
import { Code } from './Code'
import { clack } from './sound'
import { banks, effectCount } from './banks'
import { transition } from '../skills/theme-toggle/engine/transition'
import '../skills/theme-toggle/engine/transition.css'
import './style.css'

function App() {
  useOpening()
  useMotion()
  const [menu, setMenu] = useState(false)
  const [night, setNight] = useState(false)
  const code = useRef<()=>void>(()=>{})
  const [sound, setSound] = useState(false)
  const [speed, setSpeed] = useState(1)
  const [{ bank, index }, setSelection] = useState({ bank: 0, index: 0 })
  const skipReveal = useRef<(() => void) | undefined>(undefined)
  const { effects } = banks[bank]
  const selected = effects[index]
  const keys = useRef<HTMLDivElement>(null)
  const dark = useRef(false)

  useEffect(() => {
    function onKey(event: KeyboardEvent) {
      if (event.repeat || event.altKey || event.ctrlKey || event.metaKey || document.querySelector('dialog[open]')) return
      if (event.key === 'ArrowRight' || event.key === 'ArrowLeft') {
        event.preventDefault()
        const picker = document.activeElement?.closest('.guide, .hero')?.querySelector('.banks')
          ?? document.querySelector('.banks')
        const buttons = Array.from(picker?.querySelectorAll('button') ?? [])
        const current = buttons.findIndex(button => button.getAttribute('aria-pressed') === 'true')
        const direction = event.key === 'ArrowRight' ? 1 : -1
        const button = buttons[(current + direction + buttons.length) % buttons.length]
        button?.click()
        // Stop an in-flight focus scroll from the previous card before moving focus.
        window.scrollTo({top: window.scrollY, behavior: 'instant'})
        button?.focus({preventScroll:true})
        button?.scrollIntoView({block: 'nearest', behavior: 'instant'})
      }
      if (/^[1-6]$/.test(event.key)) {
        keys.current?.querySelectorAll('button')[Number(event.key) - 1].click()
      }
    }
    // Some browsers send pointer events to <html> while a snapshot is on top.
    // The controls stay in place between themes, so their bounds still apply.
    // WebKit can also deliver a native click to the control after this fallback.
    let forwarded = false
    function clearForwarded() { forwarded = false }
    function guardMouseDown(event: MouseEvent) {
      // A tap can synthesize a mouse press after the forwarded click has moved focus.
      if (forwarded && event.isTrusted) event.preventDefault()
    }
    function guardClick(event: MouseEvent) {
      if (!event.isTrusted || !event.detail || !forwarded) return
      // The native click can land on a dialog just opened by this same tap.
      event.preventDefault()
      event.stopPropagation()
      clearForwarded()
    }
    function onSnapshotRelease(event: PointerEvent) {
      if (event.button !== 0 || !event.isPrimary || event.target !== document.documentElement || !document.documentElement.dataset.reveal) return
      for (const control of document.querySelectorAll<HTMLElement>('header :is(a, button), main button:not(dialog button)')) {
        const box = control.getBoundingClientRect()
        if (event.clientX >= box.left && event.clientX <= box.right &&
            event.clientY >= box.top && event.clientY <= box.bottom) {
          forwarded = true
          control.click()
          break
        }
      }
    }
    document.addEventListener('keydown', onKey)
    document.addEventListener('pointerdown', clearForwarded, true)
    document.addEventListener('mousedown', guardMouseDown, true)
    document.addEventListener('click', guardClick, true)
    document.addEventListener('pointerup', onSnapshotRelease)
    return () => {
      document.removeEventListener('keydown', onKey)
      document.removeEventListener('pointerdown', clearForwarded, true)
      document.removeEventListener('mousedown', guardMouseDown, true)
      document.removeEventListener('click', guardClick, true)
      document.removeEventListener('pointerup', onSnapshotRelease)
    }
  }, [])

  function play(i: number, event: React.MouseEvent<HTMLButtonElement>, signature = false) {
    if (sound) clack()
    const rect = event.currentTarget.getBoundingClientRect()
    const x = event.detail ? event.clientX : rect.left + rect.width / 2
    const y = event.detail ? event.clientY : rect.top + rect.height / 2
    const next = !dark.current
    dark.current = next
    // Both snapshots should highlight the same effect, even during a slow wipe.
    if (!signature && i !== index) flushSync(() => setSelection({ bank, index: i }))
    document.documentElement.toggleAttribute('data-sunburst',signature)
    skipReveal.current = transition(signature ? sunburst : effects[i].frames, { dark: next, x, y, speed }, () => {
      document.documentElement.dataset.theme = next ? 'dark' : 'light'
      document.querySelector('meta[name=theme-color]')?.setAttribute('content', next ? '#101820' : '#faf9f5')
      flushSync(() => setNight(next))
    })
  }

  const picker = <div className="banks" role="group" aria-label="Effect groups">
    {banks.map(({ name }, i) => (
      <button key={name} type="button" aria-pressed={bank === i} onClick={() => {
        if (bank === i) return
        if (sound) clack()
        skipReveal.current?.()
        setSelection({ bank: i, index: 0 })
      }}>{name}</button>
    ))}
  </div>

  return <>
    <header id="top" onKeyDown={e=>{
      if (e.key === 'Escape' && menu) {
        setMenu(false)
        document.querySelector<HTMLButtonElement>('.menu')?.focus()
      }
    }} onBlur={e=>{if (!e.currentTarget.contains(e.relatedTarget)) setMenu(false)}}>
      <Brand/>
      <button className="tool menu" aria-label="Navigation" aria-expanded={menu} aria-controls="links" onClick={()=>{
        skipReveal.current?.()
        setMenu(!menu)
      }}>
        {menu ? <X size={19}/> : <Menu size={19}/>}
      </button>
      <nav id="links" className={menu ? 'open' : ''} onClick={()=>setMenu(false)}><a href="#playground">Playground</a><a href="#usage">Snippets</a><a href="#skill">Agent skill</a></nav>
      <div className="tools">
        <button className="tool sound" aria-label="Dark mode" aria-pressed={night} onClick={e=>play(index,e,true)}>
          {night ? <Sun/> : <Moon/>}
        </button>
        <a className="tool" href={repo} aria-label="GitHub repository">
          <MarkGithubIcon size={19} /><span>GitHub</span>
        </a>
      </div>
    </header>
    <main>
      <div className="stage" id="playground">
      <div className="hero">
        <div className="panorama" aria-hidden="true">
          <div className="sky-art"/>
          <div className="clouds-near">
            <div className="bank west"/>
            <div className="bank east"/>
            <div className="bank foreground"/>
          </div>
        </div>
        <Characters toggle={e=>play(index,e,true)} night={night}/>

        <div className="intro">
          <h1 aria-label="Theme Toggles"><span>Theme</span> <button className="landscape" aria-label="Switch theme" aria-pressed={night} onClick={e=>play(index,e,true)}><Landscape/><OpeningMark/></button> <span>Toggles</span></h1>
          <p className="subtitle">{effectCount} playful transitions for light and dark mode.<br/>Try them here, then copy the code for your site.</p>
        </div>
        <p className="reduced">Reduced motion is on. Themes switch instantly.</p>
        <section className="deck" data-sk-root="" aria-label="Theme transitions">
          <div className="panel">
            <div className="plate">
              <span className="legend"><span className="led" />{effectCount} effects</span>
              {picker}
              <span className="vents" aria-hidden="true">{Array.from({length: 13}, (_, i) => <i key={i}/>)}</span>
            </div>
            <div className="tray" ref={keys}>
              <div className="sockets" aria-hidden="true">
                {effects.map(effect => <i key={effect.name}/>)}
              </div>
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
        <div className="details" onClickCapture={()=>skipReveal.current?.()}>
          <button className="code-link sound" aria-label="Key sounds" title={sound ? 'Mute keys' : 'Enable key sounds'}
            aria-pressed={sound} onClick={() => {
              if (!sound) clack()
              setSound(!sound)
            }}>{sound ? <Volume2 /> : <VolumeX />}<span>Sound {sound ? 'on' : 'off'}</span></button>
          <SpeedPicker speed={speed} onChange={setSpeed} />
          <Code effect={selected.name} openRef={code} />
        </div>
      </div>
      </div>
      <Guide picker={picker} toggle={e=>play(index,e,true)} night={night} effects={effects} index={index} play={play} openCode={()=>{
        skipReveal.current?.()
        code.current()
      }}/>
    </main>
  </>
}

createRoot(document.getElementById('root')!).render(<App />)
