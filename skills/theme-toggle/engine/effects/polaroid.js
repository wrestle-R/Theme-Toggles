export function frames({ dark }) {
  const side = dark ? -1 : 1
  return {
    exit: `
      0% { transform:scale(1) translateY(0); filter:brightness(1) blur(0px) }
      35% { transform:scale(.95) translateY(2%); filter:brightness(.55) blur(3px) }
      100% { transform:scale(.92) translateY(4%); filter:brightness(.32) blur(6px) }`,
    enter: `
      0% { transform:translateY(108%) rotate(${9 * side}deg) scale(.58); box-sizing:border-box; border-style:solid; border-color:#f6f2e7; border-width:26px 26px 96px 26px; border-radius:8px; box-shadow:0 36px 80px #0009; filter:sepia(.48) saturate(.62) brightness(1.08) contrast(.92) }
      44% { transform:translateY(2%) rotate(${-5 * side}deg) scale(.62); box-sizing:border-box; border-style:solid; border-color:#f6f2e7; border-width:26px 26px 96px 26px; border-radius:8px; box-shadow:0 36px 80px #0008; filter:sepia(.34) saturate(.75) brightness(1.04) contrast(.96) }
      64% { transform:translateY(0%) rotate(${-2 * side}deg) scale(.64); box-sizing:border-box; border-style:solid; border-color:#f6f2e7; border-width:26px 26px 96px 26px; border-radius:8px; box-shadow:0 30px 70px #0007; filter:sepia(.12) saturate(.92) brightness(1.02) contrast(1) }
      100% { transform:translateY(0%) rotate(0deg) scale(1); box-sizing:border-box; border-style:solid; border-color:#f6f2e700; border-width:0px; border-radius:0px; box-shadow:0 0 0 #0000; filter:sepia(0) saturate(1) brightness(1) contrast(1) }`,
    duration: 1280,
    easing: 'cubic-bezier(.28,.82,.26,1)',
  }
}
