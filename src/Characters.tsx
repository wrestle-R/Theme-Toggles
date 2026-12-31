export type ThemeControls = {toggle: React.MouseEventHandler<HTMLButtonElement>, night: boolean}

function Celestial({sun,toggle,night,horizon=false}: ThemeControls & {sun:boolean,horizon?:boolean}) {
  const label = (horizon ? 'Horizon ' : '') + (sun ? 'Sun' : 'Moon')
  return <button className={horizon ? 'dreamer' : `sticker ${sun ? 'day':'night'}`} onClick={toggle}
    aria-label={`${label} · switch to ${night?'light':'dark'} mode`}>
    <span className={sun ? 'solar-disc' : 'lunar-disc'} aria-hidden="true"/>
  </button>
}

export function Characters(props: ThemeControls) {
  return <div className="characters"><Celestial sun {...props}/><Celestial sun={false} {...props}/></div>
}

export function DayDreamers(props: ThemeControls) {
  return <div className="dreamers"><Celestial horizon sun {...props}/><Celestial horizon sun={false} {...props}/></div>
}
