import { test, expect, type Page } from '@playwright/test'
import AxeBuilder from '@axe-core/playwright'

const groups = {
  Classic: ['Pixel', 'Radial', 'Curtain', 'Blinds', 'Diagonal', 'Wave'],
  Shapes: ['Spiral', 'Heart', 'Iris', 'Star', 'Sweep', 'Fan'],
  Tiles: ['Dots', 'Checker', 'Hive', 'Weave', 'Domino', 'Dissolve'],
  Fluid: ['Ink', 'Drip', 'Ripple', 'Bloom', 'Bubbles', 'Tide'],
  Film: ['TV', 'Glitch', 'Tear', 'Flip', 'Slide', 'Tunnel'],
  Depth: ['Parallax', 'Cube', 'Stack', 'Focus', 'Orbit', 'Zoom'],
}

async function theme(page: Page) {
  return page.evaluate(() => getComputedStyle(document.documentElement).colorScheme)
}

async function reveal(page: Page) {
  await page.waitForFunction(() => document.getAnimations().some(a =>
    a instanceof CSSAnimation && a.effect instanceof KeyframeEffect &&
    a.effect.getKeyframes().some(frame => frame.clipPath || frame.transform)
  ), undefined, {timeout: 2200})
  await page.evaluate(() => Promise.allSettled(document.getAnimations().map(a => a.finished)))
}

test.beforeEach(async ({ page }) => {
  await page.goto('/')
  await expect(page.getByRole('heading', {level: 1})).toHaveText("Gaywin told me he'll make the Landing")
})

for (const [group, effects] of Object.entries(groups)) {
  test(`${group} keys reveal the opposite theme in both directions`, async ({page}) => {
    test.setTimeout(60_000)
    await page.getByRole('button', {name: group, exact: true}).click()
    const initial = await theme(page)
    for (const name of effects) {
      const key = page.getByRole('button', {name, exact: true})
      await key.click()
      await reveal(page)
      await expect(key).toHaveAttribute('aria-pressed', 'true')
      expect(await theme(page)).toBe('dark')
      await key.press('Enter')
      await reveal(page)
      expect(await theme(page)).toBe(initial)
    }
  })
}

test('arrow keys wrap between groups without changing the theme', async ({page}) => {
  const initial = await theme(page)
  await page.keyboard.press('ArrowLeft')
  await expect(page.getByRole('button', {name: 'Depth'})).toBeFocused()
  await page.keyboard.press('1')
  await reveal(page)
  await expect(page.getByRole('button', {name: 'Parallax'})).toHaveAttribute('aria-pressed', 'true')
  expect(await theme(page)).toBe('dark')
  await page.keyboard.press('ArrowRight')
  await expect(page.getByRole('button', {name: 'Classic'})).toBeFocused()
  expect(await theme(page)).toBe('dark')
  await page.keyboard.press('2')
  await reveal(page)
  expect(await theme(page)).toBe(initial)
})

test('a pending reveal cannot select a key in a different group', async ({page}) => {
  const wave = await page.getByRole('button', {name: 'Wave'}).elementHandle()
  const shapes = await page.getByRole('button', {name: 'Shapes'}).elementHandle()
  // Dispatch both clicks before the browser has captured the outgoing page.
  await page.evaluate(([key, group]) => {
    if (!(key instanceof HTMLButtonElement && group instanceof HTMLButtonElement)) throw Error('Missing buttons')
    key.click()
    group.click()
  }, [wave, shapes])
  await expect.poll(() => theme(page)).toBe('dark')
  await expect(page.getByRole('button', {name: 'Spiral'})).toHaveAttribute('aria-pressed', 'true')
})

test('quick shortcuts settle on the last choice and preserve tap count', async ({page}) => {
  for (const digit of '1234565') await page.keyboard.press(digit)
  await expect(page.getByRole('button', {name: 'Diagonal'})).toHaveAttribute('aria-pressed', 'true')
  await expect.poll(() => theme(page)).toBe('dark')
  await page.getByRole('button', {name: 'View code'}).click()
  await expect(page.getByRole('dialog')).toContainText('Diagonal transition')
  await page.keyboard.press('1')
  await page.keyboard.press('Escape')
  await expect(page.getByRole('button', {name: 'View code'})).toBeFocused()
  expect(await theme(page)).toBe('dark')
})

test('reduced motion and missing browser support still switch themes', async ({page}) => {
  await page.emulateMedia({reducedMotion: 'reduce'})
  await page.keyboard.press('2')
  expect(await theme(page)).toBe('dark')
  expect(await page.evaluate(() => document.getAnimations().length)).toBe(0)
  await page.emulateMedia({reducedMotion: 'no-preference'})
  await page.evaluate(() => Object.defineProperty(document, 'startViewTransition', {value: undefined}))
  await page.keyboard.press('2')
  expect(await theme(page)).not.toBe('dark')
})

test('the deck fits narrow screens and both themes pass automated accessibility checks', async ({page}) => {
  for (const width of [320, 390, 620, 621, 681, 768, 821, 1024, 1440]) {
    await page.setViewportSize({width, height: 800})
    expect(await page.evaluate(() => document.documentElement.scrollWidth)).toBe(width)
    for (const group of Object.keys(groups)) {
      await page.getByRole('button', {name: group, exact: true}).click()
      const clipped = await page.getByRole('region').getByRole('button').evaluateAll(keys =>
        keys.filter(el => el.scrollWidth > el.clientWidth || el.clientHeight < 44).map(el => el.textContent))
      expect(clipped, group + ' at ' + width).toEqual([])
    }
  }
  for (const state of ['light', 'dark', 'dialog']) {
    if (state === 'dark') {
      await page.keyboard.press('3')
      await reveal(page)
    }
    if (state === 'dialog') await page.getByRole('button', {name:'View code'}).click()
    const { violations } = await new AxeBuilder({page}).analyze()
    expect(violations.map(v => [v.id, v.nodes.map(n => [n.target, n.failureSummary])])).toEqual([])
  }
})

for (const [group, effects] of Object.entries(groups)) {
  test(`${group} JavaScript and CSS examples run on an independent page`, async ({ page, context, browserName }) => {
    await page.getByRole('button', {name: group, exact: true}).click()
    if (browserName === 'chromium') await context.grantPermissions(['clipboard-read', 'clipboard-write'])
    await page.emulateMedia({reducedMotion: 'reduce'})
    const dialog = page.getByRole('dialog')
    async function snippet() {
      const source = await dialog.locator('code').innerText()
      if (browserName === 'chromium') {
        await dialog.getByRole('button', {name:'Copy'}).click()
        await expect(dialog).toContainText('Copied')
        expect(await page.evaluate(() => navigator.clipboard.readText())).toBe(source)
      }
      return source
    }
    const example = await context.newPage()
    for (const name of effects) {
      await page.bringToFront()
      await page.getByRole('button', {name, exact: true}).click()
      await page.getByRole('button', {name:'View code'}).click()
      await expect(dialog.getByRole('heading')).toHaveText(name + ' transition')
      const js = await snippet()
      await dialog.getByRole('button', {name:'CSS'}).click()
      const css = await snippet()
      await page.keyboard.press('Escape')
      await example.bringToFront()
      await example.goto('about:blank#' + name)
      await example.reload()
      await example.setContent(`<style>${css} [data-theme=dark]{color-scheme:dark}</style>
        <button id="toggle">Toggle</button><script>${js}</script>`)
      await example.getByRole('button').click()
      await reveal(example)
      expect(await theme(example)).toBe('dark')
    }
  })
}

test.describe('touch input', () => {
  test.use({ hasTouch: true, viewport: {width: 390, height: 844} })
  test('a second tap during the reveal reaches the next key', async ({page}) => {
    const initial = await theme(page)
    const wave = page.getByRole('button', { name: 'Wave' })
    const rect = (await wave.boundingBox())!
    await page.getByRole('button', {name: 'Pixel'}).tap()
    await expect.poll(() => theme(page)).toBe('dark')
    await page.touchscreen.tap(rect.x + rect.width / 2, rect.y + rect.height / 2)
    await expect(wave).toHaveAttribute('aria-pressed', 'true', {timeout: 1600})
    // A duplicate native click can start a third transition after Wave is selected.
    await page.waitForFunction(() => document.getAnimations().length === 0)
    expect(await theme(page)).toBe(initial)
  })
})

test('sound is opt-in and half speed doubles the animation duration', async ({page}) => {
  const sound = page.getByRole('button', {name: 'Key sounds'})
  await expect(sound).toHaveAttribute('aria-pressed', 'false')
  await sound.click()
  await expect(sound).toHaveAttribute('aria-pressed', 'true')
  await page.getByRole('button', {name: '1× speed'}).click()
  await expect(page.getByRole('button', {name: '0.5× speed'})).toBeVisible()
  await page.keyboard.press('1')
  await page.waitForFunction(() => document.getAnimations().some(a =>
    a.effect?.getComputedTiming().duration === 1000
  ), undefined, {timeout: 2500})
})
