# Wiring

Jump to your stack, then read **Bugs to avoid**.

Put the engine where the project keeps shared code, for example `src/lib/theme-switch/`. Copy `switch.js`, `switch.css`, `transition.js`, `transition.css`, and your chosen effect renamed to `effect.js`. If the project runs the TypeScript compiler, copy `switch.d.ts` and `effect.d.ts` next to them. The JavaScript then needs no renaming and no `allowJs`.

Load both CSS files once, from the global stylesheet or the root layout.

## The API

```js
switchTheme(event, frames, dark, applyTheme)
upcoming(dark)
```

- `event` is the click event. Its position sets where the effect starts.
- `frames` comes from `effect.js`.
- `dark` is the theme you are going **to**.
- `applyTheme` must finish changing the DOM before it returns, or return a promise that settles when it has.
- `upcoming(dark)` is the theme a press is already heading to. Use it to work out the next one, so two quick presses don't both read the old theme.

Call it straight from the click handler, while `event.currentTarget` is still set.

## React

State updates wait by default, so wrap them in `flushSync`:

```jsx
function onClick(event) {
  const next = !upcoming(dark)
  switchTheme(event, frames, next, () => {
    flushSync(() => setTheme(next ? 'dark' : 'light'))
  })
}
```

If the context sets the class inside `useEffect`, this still works in React 18 and later, because `flushSync` runs those effects before it returns. In React 17 and earlier, set the class directly in the callback as well.

## React or Next.js with next-themes

```tsx
'use client'
const { resolvedTheme, setTheme } = useTheme()

function onClick(event: React.MouseEvent<HTMLButtonElement>) {
  const next = !upcoming(resolvedTheme === 'dark')
  switchTheme(event, frames, next, () => {
    flushSync(() => setTheme(next ? 'dark' : 'light'))
  })
}
```

- Read `resolvedTheme`. `theme` can be `"system"`.
- On a server-rendered page, keep `suppressHydrationWarning` on `<html>`. The server doesn't know the theme, so show both icons and let CSS hide one, or wait for mount and keep the button's size reserved.

## A light / dark / system choice

Work out which theme the choice leads to, and animate only if the page will change:

```js
const next = choice === 'system' ? matchMedia('(prefers-color-scheme: dark)').matches : choice === 'dark'
const apply = () => flushSync(() => setTheme(choice))
if (next === upcoming(resolvedTheme === 'dark')) apply()
else switchTheme(event, frames, next, apply)
```

If the select or menu component gives you a value without an event, pass its trigger instead: `{ currentTarget: triggerRef.current, detail: 0 }`. A keyboard shortcut can pass its own `keydown` event, and the effect starts from the middle of the window.

While the effect runs, a second press is only passed on to the control that started it. A press on a different option is missed, so keep the effect short here.

## Vue and Nuxt

Vue updates the DOM on the next tick, so return a promise:

```js
const next = !upcoming(isDark.value)
switchTheme(event, frames, next, async () => {
  isDark.value = next
  await nextTick()
})
```

With `@nuxtjs/color-mode`, set `colorMode.preference`. With VueUse, set the `useDark()` ref.

## Svelte and SvelteKit

Svelte 5: `flushSync(() => { dark = next })` from `svelte`. Svelte 4: make the callback async and `await tick()`.

## Astro, plain HTML and everything else

Change the attribute in the callback. Store the choice under the project's own key:

```js
const root = document.documentElement
const next = !upcoming(root.dataset.theme === 'dark')
switchTheme(event, frames, next, () => {
  root.dataset.theme = next ? 'dark' : 'light'
  localStorage.setItem('theme', root.dataset.theme)
})
```

With Astro's `<ClientRouter />`, page swaps replace the `<html>` attributes. Set the theme again on `astro:after-swap`, and attach the click handler on `astro:page-load`.

## No theme setup yet

Set the theme in `<head>`, before the first paint and before any stylesheet that depends on it:

```html
<script>
  let theme
  try { theme = localStorage.getItem('theme') } catch {}
  theme ??= matchMedia('(prefers-color-scheme: dark)').matches ? 'dark' : 'light'
  document.documentElement.dataset.theme = theme
</script>
```

Add `color-scheme: light` and `color-scheme: dark` beside the tokens so scrollbars and form controls follow. If the page has a `theme-color` meta tag, update it in the callback.

## The button

- A real `<button type="button">`, at least 24px square, and 44px where people tap.
- For a new button, one name that stays the same, with the state separate: `aria-label="Dark mode"` and `aria-pressed={dark}`. If the project's other toggles change the label instead, follow them and leave out `aria-pressed`.
- Show the icon the project's convention calls for. Without one, show the theme you'll switch to.

## Bugs to avoid

**Colors fade after the effect ends, or the header moves on its own.** `switch.css` isn't loaded. It holds the project's own fades and `view-transition-name`s still during the change.

**Nothing animates.** The update wasn't synchronous, reduced motion is on, or the browser has no View Transition API. The last two are meant to switch instantly.

**A quick second press goes the wrong way.** `next` came from a stale value. Wrap the current theme in `upcoming()`.

**A quick second press does nothing.** Something else blocks it, usually a leftover "already animating" lock in the project.

**A strict Content Security Policy blocks the effect.** The engine adds a `<style>` element. Set `style.nonce` to the page's nonce in `transition.js`, the same way the project does for its other inline styles.

**The server build fails on `innerWidth` or `document`.** Only call `switchTheme` from an event handler. Importing the files is safe.

**Two toggles disagree.** A header toggle and a menu toggle must read the same store. Don't keep the theme in local component state.
