# Theme Toggles

Try 36 ways to switch the whole page between light and dark. Pick a group, then click a key or press 1 through 6. Press the same key again to see the way back.

Use the left and right arrow keys to switch groups. Try **Depth** and press **1** for Parallax, or pick **Fluid** and press **3** for Ripple.

![Theme Toggles in light mode with the Pixel key selected](public/share.jpg)

Click **1× speed** to slow the next transition down. **View code** gives you the JavaScript and CSS for the selected effect. Copy both, add a button with `id="toggle"`, and set your colors with `[data-theme="light"]` and `[data-theme="dark"]`.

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
