# Theme Toggles

The logo unfolds into the playground on first visit and reload. Tap, scroll or press a key to skip the opening.

Try 42 effects in seven groups. Choose a group above the keys or the cards, or use the left and right arrows. Both pickers stay in sync. For the sliding sky, choose **Depth** and press **1** for Parallax.

Tap a sun or moon, or use the illustrated switch to change themes without changing your selected effect. Click a key or press 1 through 6 to switch the whole page between light and dark. Press the same key again to see the way back.

![Theme Toggles in light mode with the Pixel key selected](public/share.jpg)

Enable **Sound** for mechanical clicks. Open **1× speed** to choose 0.25×, 0.5×, 1×, 1.25×, 1.5× or 2×. Use the arrow keys and Enter to pick a speed from the keyboard. **View code** gives you the JavaScript and CSS for the selected effect. Copy both, add a button with `id="toggle"`, and set your colors with `[data-theme="light"]` and `[data-theme="dark"]`.

Choose a card in **Pick a transition** to switch themes with that effect. The deck and code snippet will reflect your choice. The switch above the cable car plays the selected effect too.

The theme switches instantly if you use reduced motion or your browser lacks the View Transition API.

## Let your agent add one

Run this in your project:

```sh
npx skills use wrestle-R/Theme-Toggles@theme-toggle --agent claude-code
```

It opens Claude Code with the `theme-toggle` skill. The skill reads your styles and motion, picks the effect that fits, matches its speed and easing to yours, and wires it into your existing theme setup. Use `--agent codex` for Codex.

To keep the skill in your project, or to use it with another agent:

```sh
npx skills add wrestle-R/Theme-Toggles --skill theme-toggle
```

The effects and the code that runs them live in `skills/theme-toggle/engine`. The site imports them from there. When you add or retime an effect, update `skills/theme-toggle/references/effects.md` too.

## Run it locally

Use Node.js 22.22.2 or newer.

```sh
npm ci
npm run dev
```

## Test the production build

```sh
npm run build
npx playwright install chromium firefox webkit
npm test
```
