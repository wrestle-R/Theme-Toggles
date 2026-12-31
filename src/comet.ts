// The three strands share a chain of points with progressively more lag.
const inks = ['#f0246a', '#ff8ba7', '#f9c476']
type Point = {x:number, y:number}
type Spark = Point & {vx:number, vy:number, size:number, life:number, color:string}

export function comet(ctx: CanvasRenderingContext2D) {
  const chain: Point[] = []
  const dust: Spark[] = []
  let target: Point = {x:0,y:0}
  let last = 0, distance = 0

  function scatter(point:Point, count:number) {
    for (let i=0; i<count; i++) {
      const angle = Math.random()*Math.PI*2
      const speed = (count>1 ? 3 : 1.3)*(.6+Math.random())
      dust.push({...point, vx:Math.cos(angle)*speed, vy:Math.sin(angle)*speed,
        size:3+Math.random()*5, life:1, color:inks[Math.floor(Math.random()*3)]})
    }
  }
  function move(x:number,y:number,burst=false) {
    const length = Math.hypot(x-target.x,y-target.y)
    target = {x,y}
    if (!chain.length || length>260) {
      for(let i=0;i<20;i++) chain[i]={x,y}
      distance=0
    }
    distance += length
    if (burst || distance>38) {
      scatter(target,burst?12:1)
      distance=0
    }
  }
  function reset() {
    chain.length = dust.length = 0
    last=0
  }
  function paint(now:number) {
    if (!chain.length) return false
    const dt = last ? Math.min(2.4,(now-last)/16.67) : 1
    last=now
    let length=0
    const follow = 1-Math.pow(.34,dt)
    chain.forEach((p,i)=>{
      const ahead = i ? chain[i-1] : target
      p.x+=(ahead.x-p.x)*follow
      p.y+=(ahead.y-p.y)*follow
      length+=Math.hypot(ahead.x-p.x,ahead.y-p.y)
    })
    ctx.save()
    ctx.lineCap='round'
    if (length>1) {
      for (let strand=0;strand<3;strand++) {
        ctx.strokeStyle=inks[strand]
        let prev=target
        chain.forEach((p,i)=>{
          const ahead=i ? chain[i-1] : target
          const angle=Math.atan2(p.y-ahead.y,p.x-ahead.x)
          const t=(i+1)/chain.length
          const spread=(strand-1)*Math.min(9,length*.09)*Math.sin(t*Math.PI)
          const point={x:p.x+Math.sin(angle)*spread,y:p.y-Math.cos(angle)*spread}
          ctx.lineWidth=(1-t)*3.8+.25
          ctx.globalAlpha=Math.min(1,length/25)*(1-t*t)
          ctx.beginPath()
          ctx.moveTo(prev.x,prev.y)
          ctx.lineTo(point.x,point.y)
          ctx.stroke()
          prev=point
        })
      }
    }
    for(let i=dust.length-1;i>=0;i--) {
      const star=dust[i]
      star.life-=dt*.031
      if(star.life<=0) { dust.splice(i,1);continue }
      star.x+=star.vx*dt
      star.y+=star.vy*dt
      star.vy+=.055*dt
      ctx.save()
      ctx.translate(star.x,star.y)
      ctx.rotate(star.life*1.8)
      const r=star.size*Math.sin(star.life*Math.PI)
      ctx.fillStyle=star.color
      ctx.globalAlpha=Math.min(1,star.life*3)
      ctx.beginPath()
      ctx.moveTo(0,-r)
      for(let j=0;j<4;j++) {
        ctx.quadraticCurveTo(0,0,r,0)
        ctx.rotate(Math.PI/2)
      }
      ctx.fill()
      ctx.restore()
    }
    ctx.restore()
    if (length>.5 || dust.length) return true
    reset()
    return false
  }
  return {move,paint,reset}
}
