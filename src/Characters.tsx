import { useId } from 'react'

export type ThemeControls = {toggle: React.MouseEventHandler<HTMLButtonElement>, night: boolean}

function SolarDisc() {
  const id = useId()
  return <svg viewBox="0 0 120 120" className="solar-disc" aria-hidden="true">
    <defs>
      <linearGradient id={id} x2=".35" y2="1">
        <stop stopColor="#fff1b2"/>
        <stop offset=".55" stopColor="#ffc56b"/>
        <stop offset="1" stopColor="#ed7632"/>
      </linearGradient>
      <clipPath id={id+'-disc'}><circle cx="60" cy="60" r="28"/></clipPath>
    </defs>
    <g stroke="currentColor" strokeLinecap="round">
      {Array.from({length: 32}, (_, i) =>
        <path key={i} transform={`rotate(${i*11.25} 60 60)`} d={`M60 25V${i%2 ? 16 : i%4 ? 10 : 4}`}
          strokeWidth={i%2 ? 1.65 : 2.35}/>)}
    </g>
    <circle cx="60" cy="60" r="30" fill={`url(#${id})`} stroke="#ad5625" strokeWidth="1.5"/>
    <g clipPath={`url(#${id}-disc)`} fill="none" stroke="#b25621" transform="rotate(-24 60 60)">
      {Array.from({length: 9}, (_, i) =>
        <path key={i} d={`M26 ${39+i*5} Q60 ${75+i*3} 94 ${39+i*5}`} opacity={.16+i*.07} strokeWidth={.75+i*.1}/>)}
    </g>
    <path d="M33 60a27 27 0 0 1 49-16" stroke="#fff8d5" strokeWidth="2" fill="none"/>
  </svg>
}

function LunarDisc() {
  const id = useId()
  return <svg viewBox="0 0 120 120" className="lunar-disc" aria-hidden="true">
    <defs>
      <linearGradient id={id} x2=".4" y2="1">
        <stop stopColor="#fffff8"/>
        <stop offset="1" stopColor="#bcd0df"/>
      </linearGradient>
      <path id={id+'-edge'} d="M64 16a44 44 0 1 0 40 48A34 34 0 1 1 64 16Z"/>
      <clipPath id={id+'-clip'}><use href={'#'+id+'-edge'}/></clipPath>
    </defs>
    <use href={'#'+id+'-edge'} fill={`url(#${id})`} stroke="#405f77" strokeWidth="1.6" strokeLinejoin="round"/>
    <g clipPath={`url(#${id}-clip)`} fill="none" stroke="#476780">
      {Array.from({length: 8}, (_, i) =>
        <circle key={i} cx="67" cy="54" r={48-i*4.3} opacity={.85-i*.1} strokeWidth={1.5-i*.1}/>)}
    </g>
  </svg>
}

function Celestial({sun,toggle,night,horizon=false}: ThemeControls & {sun:boolean,horizon?:boolean}) {
  const label = (horizon ? 'Horizon ' : '') + (sun ? 'Sun' : 'Moon')
  return <button className={horizon ? 'dreamer' : `sticker ${sun ? 'day':'night'}`} onClick={toggle}
    aria-label={`${label} · switch to ${night?'light':'dark'} mode`}>
    {sun ? <SolarDisc/> : <LunarDisc/>}
  </button>
}

export function Characters(props: ThemeControls) {
  return <div className="characters"><Celestial sun {...props}/><Celestial sun={false} {...props}/></div>
}

export function DayDreamers(props: ThemeControls) {
  return <div className="dreamers"><Celestial horizon sun {...props}/><Celestial horizon sun={false} {...props}/></div>
}
