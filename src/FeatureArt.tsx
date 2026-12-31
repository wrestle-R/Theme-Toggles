import { Music, Music2, Sparkle } from 'lucide-react'

export function SpeedDial() {
  return <div className="demo dial" aria-hidden="true">
    <svg viewBox="0 0 300 174" stroke="#321323" strokeWidth="4" strokeLinejoin="round" fill="none">
      <path d="M28 142a122 122 0 1 1 244 0v8a14 14 0 0 1-14 14H42a14 14 0 0 1-14-14Z" fill="#e64857"/>
      <path d="M28 136a122 122 0 1 1 244 0v6a14 14 0 0 1-14 14H42a14 14 0 0 1-14-14Z" fill="#fff4d5"/>
      <path d="M47 136a103 103 0 0 1 206 0" stroke="#ffc061" strokeWidth="13"/>
      <path d="M150 33a103 103 0 0 1 103 103" stroke="#ff7996" strokeWidth="13"/>
      {Array.from({length:29},(_,i)=><path key={i} d={i%4===0?'M150 25v18':'M150 28v9'}
        transform={`rotate(${i*180/28-90} 150 136)`} strokeWidth={i%4===0?4:2}/>)}
      <g stroke="none" textAnchor="middle" fill="#321323" fontSize="20" fontWeight="750">
        <text x="81" y="112">¼×</text><text x="150" y="73">½×</text><text x="219" y="112">1×</text>
      </g>
      <path className="needle" d="M141 136L150 91L159 136Z" fill="#f0246a" strokeWidth="3"/>
      <circle cx="150" cy="136" r="12" fill="#f9c476"/>
      <path d="M12 102l11 6M15 79l12 11m245-37 14-16m-3 34 12-4" strokeLinecap="round"/>
    </svg>
  </div>
}

export function SoundKeys() {
  return <div className="demo piano" aria-hidden="true">
    <Music2/><Music/><Music2/>
    <div>{Array.from('123456',n=><kbd key={n}>{n}</kbd>)}</div>
  </div>
}

export function Orbit() {
  return <div className="demo eclipse" aria-hidden="true">
    {[0,1,2,3,4].map(n=><Sparkle key={n}/>)}
    <svg viewBox="0 0 270 164">
      <defs>
        <linearGradient id="light-disc" x2="0" y2="1">
          <stop stopColor="#fff7ac"/><stop offset="1" stopColor="#ff9037"/>
        </linearGradient>
        <linearGradient id="dark-disc" x2="1" y2=".8">
          <stop stopColor="#952053"/><stop offset="1" stopColor="#250e2f"/>
        </linearGradient>
      </defs>
      <g transform="rotate(-14 135 82)" strokeWidth="3">
        <ellipse cx="135" cy="82" rx="133" ry="37" fill="none" stroke="#ff99b2" strokeDasharray="5 6"/>
        <circle cx="104" cy="82" r="58" fill="url(#light-disc)" stroke="#fffac9"/>
        <g className="satellite">
          <circle cx="164" cy="82" r="57" fill="url(#dark-disc)" stroke="#ff92b0"/>
          <path d="M166 48a34 34 0 1 0 27 52c-29 6-48-30-27-52Z" fill="#ffe2a7"/>
          <path d="M183 60q1 14 14 15-13 1-14 15-1-14-14-15 13-1 14-15" fill="#fff3dc"/>
        </g>
      </g>
    </svg>
  </div>
}

export function Stillness() {
  return <div className="demo bars" aria-hidden="true">
    {Array.from({length:23},(_,i)=><i key={i} style={{
      height: (26 + 55*Math.sin(i*Math.PI/22)**2)+'%',
      animationDelay: -i*.13+'s'
    }}/>)}
    <span/>
  </div>
}
