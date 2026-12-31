# Theme Toggles

The logo unfolds into the playground on first visit and reload. Tap, scroll or press a key to skip the opening.

Tap a sun or moon, or use the illustrated switch to change themes without changing your selected effect. Click a key or press 1 through 6 to switch the whole page between light and dark. Press the same key again to see the way back.

![Theme Toggles in light mode with the Pixel key selected](public/share.jpg)

Enable **Sound** for mechanical clicks. Click **1× speed** to slow the next transition down. **View code** gives you the JavaScript and CSS for the selected effect. Copy both, add a button with `id="toggle"`, and set your colors with `[data-theme="light"]` and `[data-theme="dark"]`.

Choose a card in **Take your pick** to switch themes with that effect. The deck and code snippet will reflect your choice.

The theme switches instantly if you use reduced motion or your browser lacks the View Transition API.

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
