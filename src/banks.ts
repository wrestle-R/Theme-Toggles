import { glyphs } from './glyphs'

const modules = import.meta.glob('../skills/theme-toggle/engine/effects/*.js', { eager: true, import: 'frames' })

function bank(name: string, keys: (keyof typeof glyphs)[]) {
  return {
    name,
    effects: keys.map(id => ({
      name: id === 'tv' ? 'TV' : id[0].toUpperCase() + id.slice(1),
      icon: glyphs[id],
      frames: modules[`../skills/theme-toggle/engine/effects/${id}.js`],
    })),
  }
}

export const banks = [
  bank('Classic', ['pixel', 'radial', 'curtain', 'blinds', 'diagonal', 'wave']),
  bank('Shapes', ['spiral', 'heart', 'iris', 'star', 'sweep', 'fan']),
  bank('Tiles', ['dots', 'checker', 'hive', 'weave', 'domino', 'dissolve']),
  bank('Fluid', ['ink', 'drip', 'ripple', 'bloom', 'bubbles', 'tide']),
  bank('Film', ['tv', 'glitch', 'tear', 'flip', 'slide', 'tunnel']),
  bank('Depth', ['parallax', 'cube', 'stack', 'focus', 'orbit', 'zoom']),
  bank('Lens', ['blink', 'leaf', 'loupe', 'polaroid', 'fracture', 'diopter']),
]

export const effectCount = banks.reduce((count, bank) => count + bank.effects.length, 0)
