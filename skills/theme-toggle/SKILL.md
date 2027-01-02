---
name: theme-toggle
description: Add an animated light/dark theme toggle that fits the project it lands in. Reads the project's styling, motion and stack, picks one of 42 View Transition effects, tunes its speed and easing to match, and wires it into the existing theme setup. Use when the user wants a theme toggle, a dark mode switch, a light/dark transition, or a better animation on a toggle they already have.
---

# Theme toggle

Add one theme toggle to the project in the current directory. It should look and move as if the project's own team built it.

If this skill arrived without a separate request, adding the toggle is the request. Start now. If the user named an effect, speed or location, use it and skip that decision.

Paths below are relative to this skill's folder:

- `engine/switch.js` and `engine/switch.css`: what the toggle calls. Handles the press position, quick second presses, keyboard focus and reduced motion.
- `engine/transition.js` and `engine/transition.css`: the runner behind it.
- `engine/effects/<name>.js`: 42 effects. Copy the one you choose as `effect.js`.
- `engine/*.d.ts`: types. Copy them if the project runs the TypeScript compiler, and skip them otherwise.
- `references/effects.md`: what each effect looks like, suits and costs. Read it in step 2.
- `references/wiring.md`: recipes for each stack and the bugs to avoid. Read it in step 4.

## 1. Read the project

Look before choosing. Open the files that define its look: global CSS, the Tailwind config or `@theme` block, token files, the main layout, the home page and two or three core components. Start the app and look at it if you can.

Write down an answer to each, with the file it came from:

| Find | Where to look |
| --- | --- |
| Stack | `package.json`, lockfile, entry file, server rendering or not, TypeScript or not |
| Theme setup | `next-themes`, a theme context or store, `.dark`, `data-theme`, `prefers-color-scheme`, `light-dark()` |
| Existing toggle | search `setTheme`, `dark`, `Moon`, `Sun`. List every place that changes the theme, including settings pages and shortcuts |
| Existing animation | search `startViewTransition`, `view-transition` |
| Shape | the radius used most, grids, pixel or monospace type, rules and borders, blobs, depth and shadows |
| Tone | what the product is, and who uses it how often |
| Tempo | the transition duration used most on buttons, menus and dialogs |
| Easing | the named curve or the `cubic-bezier` used most |
| Controls | the icon button component, icon library, tooltip, focus ring, label and translation conventions |

For tempo, count what the interface really uses. The second command finds durations kept in variables. Count how often each variable is used before trusting it, and remember that one default can drive every component. Curves may also be written as arrays, such as `[0.65, 0, 0.35, 1]`:

```sh
set -- --include='*.css' --include='*.scss' --include='*.[jt]s' --include='*.[jt]sx' --include='*.vue' --include='*.svelte' --include='*.astro' --exclude-dir=node_modules --exclude-dir=dist --exclude-dir=.next
grep -rhoE "$@" 'duration-(\[[^]]+\]|[0-9]+)|cubic-bezier\([^)]*\)|(transition|duration)[^;{}]*[0-9.]+m?s|duration: ?[0-9.]+' . | sort | uniq -c | sort -rn | head -30
grep -rhoE "$@" -e '--[a-zA-Z0-9-]+: *([0-9.]+m?s|cubic-bezier\([^)]*\))' . | sort | uniq -c | sort -rn | head -30
```

Ignore loops, skeletons, page intros and decorative keyframes. Skip vendored demo components that no page uses. Bare Tailwind `transition` classes mean `--default-transition-duration`, or 150ms if the project doesn't set it. With no evidence, use 200ms.

## 2. Choose the effect

Read `references/effects.md`. Then:

1. **Rule out.** Drop effects that fight the shape (round bubbles on a square, ruled interface), that the tone can't carry (Heart in a bank), or that are too heavy for how often the toggle gets used. Work out the target time from step 3 now and drop effects that can't reach it.
2. **Shortlist three.** Each needs a reason you can point to in the project: "the landing page is built on a visible 12-column grid", not "it feels modern".
3. **Pick one.** Prefer the effect that repeats a shape already on screen. On a tie, take the quieter one for a tool people use daily, and the bolder one for a landing page, portfolio or game.

Radial is the default everybody ships. Choose it when a quiet effect that starts at the button is the right answer, not because nothing else came to mind.

Don't add a picker, a random effect or a second effect unless asked.

## 3. Match the speed and easing

Full-screen motion needs longer than a button hover, but it should keep the same beat.

```
target = tempo × 2.6, kept between 320ms and 900ms
```

So 100ms gives 320ms, 150ms gives 390ms, 200ms gives 520ms and 300ms gives 780ms.

Compare that with the effect's own `duration`:

- Don't run an effect at under 60% of its own duration. Detail turns to flicker. If the target is up to 50ms short of that, use the 60% figure. If it's further off, choose a shorter effect.
- Don't stretch one past 140%.
- For a tool used all day, stay at 550ms or less.

Write the result into `duration` in the copied effect file, rounded to 10ms. If the project has duration tokens, name the token you worked from in a short comment. `easing` accepts a token directly, such as `var(--ease)`.

Easing depends on how the effect is built:

- **Returns `clip`:** set `easing` to the project's curve. If it also sets `reverse`, one direction plays backwards and the curve flips with it, so a strong ease-out becomes a slow start. An in-out curve is fine there, even a slightly lopsided one such as `cubic-bezier(.4,0,.2,1)`. With several in-out curves, take the one used for the largest movement. If the project only has ease-out curves, keep the original.
- **Returns `enter` with only `from` and `to`:** set `easing` to the project's curve.
- **Returns `draw`, or `enter` with percentage steps:** leave easing alone. CSS applies it between every pair of keyframes, so a custom curve makes the motion stutter.

Leave an effect's shape alone. Its angles and sizes follow the window on purpose.

Never use a curve that overshoots (a `cubic-bezier` y value below 0 or above 1) on `clip`. It exposes the old theme at the edges.

## 4. Wire it in

Read the section of `references/wiring.md` for this stack. These hold everywhere:

- **Keep the existing theme setup.** Same attribute or class, same storage key, same provider. Add one only if the project has none.
- **Keep an existing toggle.** Change what its click does, and leave its look and markup alone. Don't add a second toggle. If it never announces its state to screen readers, mention that in the report.
- **Replace an existing theme animation.** Delete its helper, its click lock and its `::view-transition-old(root)` and `::view-transition-new(root)` rules, unless route changes use them too. Two sets of rules fight each other.
- **Cover every place that changes the theme.** A settings page that switches instantly while the header animates feels broken. The exception is a path the code says is instant on purpose, such as a keyboard shortcut. Leave it and mention it.
- **Fix a light flash on reload.** If a saved dark theme shows a light page first, a small script in `<head>` using the same storage key is enough. Say in the report that you added it.
- **Keep an existing `theme-color` meta tag in step** with the page background if the project already manages it. Otherwise leave it.
- **A new toggle uses the project's own parts:** its icon button, icon library, tooltip, radius, focus ring and hover. Place it with the other header or settings actions. Check the narrow layout, where the header may collapse into a menu.
- **No new dependencies.**
- **Update the theme synchronously** inside the `switchTheme` callback, or return a promise. Otherwise the browser photographs the old theme twice and nothing animates.

Then adapt the parts of the engine that carry color:

- `transition.css` uses `#111110` behind effects that move both pages (`exit` in the effect file). Replace it with the project's darkest background token, or delete the `both` rules if the effect has no `exit`.
- Shadows in Parallax and Orbit should use the project's shadow color if it has one.

If the project has no dark theme at all, build one from its own tokens: keep the brand hue, keep the contrast between layers, and check body text at 4.5:1. Redefine tokens in one place instead of adding overrides to each component. If colors are hardcoded across more than a handful of files, stop and tell the user how many before you touch them.

## 5. Check it

Run the project's typecheck, lint and build. Then use a browser if you have one:

1. Toggle both ways. The effect plays each way, and nothing of the old theme flashes at the end. To be sure, set the duration to 5000 for a moment and watch the last stretch, then set it back.
2. Press twice, fast, with a real pointer. It settles on the theme you started with. The second press cuts the first effect short and plays the way back from the start, so a jump between the two is expected.
3. Reload in dark. No flash of light, and the control matches the theme.
4. Turn on reduced motion. The theme switches instantly, with no color fades.
5. Press it with the keyboard. Focus stays on the button.
6. Scroll halfway down a long page and toggle. Sticky headers and dialogs stay put.

If you couldn't run one of these, say which.

## 6. Report

Keep it short:

- the effect, and the detail in the project that decided it
- the final duration, and the project duration it came from
- the files you added or changed
- two runners-up, each with a few words on how the feel would change
