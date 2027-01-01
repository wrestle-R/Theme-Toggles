import { useRef, useState } from 'react'
import { Check, Copy } from 'lucide-react'
import './agent.css'

const source = 'wrestle-R/Theme-Toggles'
const agents = [
  {
    name: 'Claude Code',
    command: `npx skills use ${source}@theme-toggle --agent claude-code`,
    note: 'Opens Claude Code and gets to work. The skill itself isn’t installed.',
  },
  {
    name: 'Codex',
    command: `npx skills use ${source}@theme-toggle --agent codex`,
    note: 'Opens Codex and gets to work. The skill itself isn’t installed.',
  },
  {
    name: 'Other agents',
    command: `npx skills add ${source} --skill theme-toggle`,
    note: 'Installs the skill. Then ask your agent to add a theme toggle.',
  },
]

export function Agent() {
  const [index, setIndex] = useState(0)
  const [result, setResult] = useState('')
  const text = useRef<HTMLElement>(null)
  const { command, note } = agents[index]

  async function copy() {
    const code = text.current!
    try {
      await navigator.clipboard.writeText(command)
      // Permission can resolve after choosing another agent.
      if (code.textContent === command) setResult('Copied')
    } catch {
      if (code.textContent !== command) return
      window.getSelection()?.selectAllChildren(code)
      setResult('Copy manually')
    }
  }

  // Arrow keys scroll the command here instead of changing the effect group.
  return <section id="skill" aria-labelledby="skill-title" onKeyDown={event => {
    if (event.key.startsWith('Arrow')) event.stopPropagation()
  }}>
    <div data-enter>
      <h2 id="skill-title">Let your agent pick</h2>
      <p>Run this in your project. The skill reads your colors, corners and motion, picks the transition that fits, and matches its speed to yours.</p>
    </div>
    <div className="console" data-enter>
      <div className="banks" role="group" aria-label="Coding agent">
        {agents.map(({ name }, i) =>
          <button key={name} type="button" aria-pressed={i === index} onClick={event => {
            // Safari leaves focus on the page when a button is clicked.
            event.currentTarget.focus()
            setIndex(i)
            setResult('')
          }}>{name}</button>
        )}
      </div>
      <div className="prompt">
        <code ref={text} tabIndex={0} role="group" aria-label="Command">{command}</code>
        <button className="primary" onClick={copy}>
          {result === 'Copied' ? <Check size={18}/> : <Copy size={18}/>}
          <span aria-live="polite">{result || 'Copy'}</span>
        </button>
      </div>
      <p className="note">{note}</p>
    </div>
  </section>
}
