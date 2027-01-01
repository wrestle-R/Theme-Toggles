import { useImperativeHandle, useRef, useState } from 'react'
import { Check, CodeXml, Copy, X } from 'lucide-react'
import css from '../skills/theme-toggle/engine/transition.css?raw'
import run from '../skills/theme-toggle/engine/transition.js?raw'

const files = import.meta.glob('../skills/theme-toggle/engine/effects/*.js', { query: '?raw', import: 'default', eager: true })

export function Code({ effect, openRef }: { effect: string, openRef?: React.Ref<()=>void> }) {
  const dialog = useRef<HTMLDialogElement>(null)
  const [tab, setTab] = useState<'JavaScript' | 'CSS'>('JavaScript')
  const [opening, setOpening] = useState(0)
  const [result, setResult] = useState('')
  const js = `// Load this script after a <button id="toggle">.
// Add the CSS from the other tab and your [data-theme] colors.
${files['../skills/theme-toggle/engine/effects/' + effect.toLowerCase() + '.js']}
${run}
const button = document.getElementById('toggle')
const root = document.documentElement
let dark = root.dataset.theme === 'dark'
button.addEventListener('click', event => {
  dark = !dark
  const next = dark
  const rect = button.getBoundingClientRect()
  const x = event.detail ? event.clientX : rect.left + rect.width / 2
  const y = event.detail ? event.clientY : rect.top + rect.height / 2
  transition(frames, { dark: next, x, y }, () => {
    root.dataset.theme = next ? 'dark' : 'light'
  })
})`.replaceAll('export function', 'function')
  const content = tab === 'CSS' ? css : js

  async function copy() {
    // Clipboard permission can resolve after switching tabs or reopening the dialog.
    const code = dialog.current?.querySelector('code')
    if (!code) return
    try {
      await navigator.clipboard.writeText(content)
      if (code.isConnected && dialog.current?.open) setResult('Copied')
    } catch {
      if (!code.isConnected || !dialog.current?.open) return
      window.getSelection()?.selectAllChildren(code)
      setResult('Copy selection manually')
    }
  }

  function open() {
    // A rapid reopen can precede the previous native close event.
    setOpening(n => n + 1)
    setTab('JavaScript')
    setResult('')
    dialog.current?.showModal()
    dialog.current?.scrollTo(0, 0)
  }
  useImperativeHandle(openRef, () => open)
  return <>
    <button className="code-link" onClick={event => { event.currentTarget.focus(); open() }}><CodeXml size={17} />View code</button>
    <dialog ref={dialog} aria-labelledby="code-title" onClick={event => {
      if (event.target === dialog.current) dialog.current?.close()
    }}>
      <div className="modal">
        <div className="row">
          <h2 id="code-title">{effect} transition</h2>
          <button aria-label="Close code" onClick={() => dialog.current?.close()}><X size={22} /></button>
        </div>
        <div className="row">
          {(['JavaScript','CSS'] as const).map(name =>
            <button key={name} aria-pressed={name === tab} onClick={() => {
              setTab(name)
              setResult('')
            }}>{name}</button>
          )}
          <button className="copy" onClick={copy}>
            {result === 'Copied' ? <Check size={16} /> : <Copy size={16} />}
            <span aria-live="polite">{result || 'Copy'}</span>
          </button>
        </div>
        <pre key={opening + tab} tabIndex={0}><code>{content}</code></pre>
      </div>
    </dialog>
  </>
}
