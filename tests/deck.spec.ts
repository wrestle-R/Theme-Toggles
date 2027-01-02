import { test, expect, type Page } from '@playwright/test'
import AxeBuilder from '@axe-core/playwright'

const groups = {
  Classic: ['Pixel', 'Radial', 'Curtain', 'Blinds', 'Diagonal', 'Wave'],
  Shapes: ['Spiral', 'Heart', 'Iris', 'Star', 'Sweep', 'Fan'],
  Tiles: ['Dots', 'Checker', 'Hive', 'Weave', 'Domino', 'Dissolve'],
  Fluid: ['Ink', 'Drip', 'Ripple', 'Bloom', 'Bubbles', 'Tide'],
  Film: ['TV', 'Glitch', 'Tear', 'Flip', 'Slide', 'Tunnel'],
  Depth: ['Parallax', 'Cube', 'Stack', 'Focus', 'Orbit', 'Zoom'],
  Lens: ['Blink', 'Leaf', 'Loupe', 'Polaroid', 'Fracture', 'Diopter'],
}

async function theme(page: Page) {
  return page.evaluate(() => getComputedStyle(document.documentElement).colorScheme)
}

async function reveal(page: Page) {
  await page.waitForFunction(() => document.getAnimations().some(a =>
    a instanceof CSSAnimation && a.animationName === 'reveal-theme' && a.effect instanceof KeyframeEffect &&
    a.effect.getKeyframes().some(frame => frame.clipPath || frame.transform)
  ), undefined, {timeout: 8000})
  await page.waitForFunction(() => !document.documentElement.dataset.reveal)
}

test.beforeEach(async ({ page }) => {
  await page.goto('/#top')
  await page.locator('html:not([data-opening])').waitFor()
  await expect(page.getByRole('heading', {level: 1})).toHaveText("Theme Toggles")
})

for (const [group, effects] of Object.entries(groups)) {
  test(`${group} keys reveal the opposite theme in both directions`, async ({page, browserName}) => {
    // Software-rendered WebKit can take several seconds per snapshot pair.
    test.setTimeout(browserName === 'webkit' ? 120_000 : 60_000)
    await page.getByRole('region').getByRole('button', {name: group, exact: true}).click()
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
  await expect(page.getByRole('region').getByRole('button', {name: 'Lens', exact: true})).toBeFocused()
  await page.keyboard.press('1')
  await reveal(page)
  await expect(page.getByRole('region').getByRole('button', {name: 'Blink', exact: true})).toHaveAttribute('aria-pressed', 'true')
  expect(await theme(page)).toBe('dark')
  await page.keyboard.press('ArrowRight')
  await expect(page.getByRole('region').getByRole('button', {name: 'Classic', exact: true})).toBeFocused()
  expect(await theme(page)).toBe('dark')
  await page.keyboard.press('2')
  await reveal(page)
  expect(await theme(page)).toBe(initial)
})

test('the outgoing and incoming themes highlight the same new effect', async ({page}) => {
  const wave = page.getByRole('button', {name:'Wave', exact:true})
  const beforeCapture = await wave.evaluate(button => {
    if (!(button instanceof HTMLButtonElement)) throw Error('Missing Wave key')
    button.click()
    return [...document.querySelectorAll('.tray [aria-pressed=true]')].map(key => key.textContent)
  })
  expect(beforeCapture).toHaveLength(1)
  expect(beforeCapture[0]).toContain('Wave')
  await reveal(page)
  await expect(wave).toHaveAttribute('aria-pressed', 'true')
})

test('a pending reveal cannot select a key in a different group', async ({page}) => {
  const wave = await page.getByRole('region').getByRole('button', {name: 'Wave', exact: true}).elementHandle()
  const shapes = await page.getByRole('region').getByRole('button', {name: 'Shapes', exact: true}).elementHandle()
  // Dispatch both clicks before the browser has captured the outgoing page.
  await page.evaluate(([key, group]) => {
    if (!(key instanceof HTMLButtonElement && group instanceof HTMLButtonElement)) throw Error('Missing buttons')
    key.click()
    group.click()
  }, [wave, shapes])
  await expect.poll(() => theme(page)).toBe('dark')
  await expect(page.getByRole('region').getByRole('button', {name: 'Spiral', exact: true})).toHaveAttribute('aria-pressed', 'true')
})

test('quick shortcuts settle on the last choice and preserve tap count', async ({page}) => {
  for (const digit of '1234565') await page.keyboard.press(digit)
  await expect(page.getByRole('button', {name: 'Diagonal', exact:true})).toHaveAttribute('aria-pressed', 'true')
  // Selection updates before snapshot capture. Check the theme once the last reveal settles.
  await page.waitForFunction(() => !document.documentElement.dataset.reveal)
  expect(await theme(page)).toBe('dark')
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
  test.setTimeout(60_000)
  for (const width of [320, 390, 620, 621, 681, 768, 821, 1024, 1440]) {
    await page.setViewportSize({width, height: 800})
    expect(await page.evaluate(() => document.documentElement.scrollWidth)).toBe(width)
    for (const group of Object.keys(groups)) {
      await page.getByRole('region').getByRole('button', {name: group, exact: true}).click()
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
    await page.getByRole('region').getByRole('button', {name: group, exact: true}).click()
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
  test('a slow reveal yields to the speed picker on the first tap', async ({ page }) => {
    const speed = page.getByRole('button', {name:/× speed$/})
    await speed.tap()
    await page.getByRole('option', {name:'0.25×', exact:true}).tap()
    await page.keyboard.press('ArrowLeft')
    const rect = (await speed.boundingBox())!
    await page.keyboard.press('1')
    await page.waitForFunction(() => document.getAnimations().some(a =>
      a instanceof CSSAnimation && a.animationName === 'reveal-theme'))
    await page.touchscreen.tap(rect.x+rect.width/2, rect.y+rect.height/2)
    await expect(page.locator('html')).not.toHaveAttribute('data-reveal', /.+/, {timeout:3000})
    await expect(page.getByRole('listbox')).toBeFocused()
    await page.getByRole('option', {name:'2×', exact:true}).tap()
    await expect(speed).toHaveText('2× speed')
    await expect(page.getByRole('button', {name:'Get Parallax code'})).toBeVisible()
  })

  test('the footer accepts a second tap during a reveal exactly once', async ({page}) => {
    const initial = await theme(page)
    await page.getByRole('button', {name:/× speed$/}).tap()
    await page.getByRole('option', {name:'0.25×', exact:true}).tap()
    const footer = page.getByRole('button', {name:/switch the valley theme/})
    await footer.scrollIntoViewIfNeeded()
    const box = (await footer.boundingBox())!
    await footer.tap()
    await page.waitForFunction(() => document.getAnimations().some(a =>
      a instanceof CSSAnimation && a.animationName === 'reveal-theme'))
    await page.touchscreen.tap(box.x+box.width/2, box.y+box.height/2)
    await page.waitForFunction(() => !document.documentElement.dataset.reveal)
    expect(await theme(page)).toBe(initial)
    await expect(footer).toHaveAttribute('aria-pressed','false')
  })

  test('a tap during a reveal opens View code without dismissing it again', async ({page}) => {
    await page.getByRole('button', {name:/× speed$/}).tap()
    await page.getByRole('option', {name:'0.25×', exact:true}).tap()
    const box = (await page.getByRole('button', {name:'View code'}).boundingBox())!
    await page.keyboard.press('6')
    await page.waitForFunction(() => document.getAnimations().some(a =>
      a instanceof CSSAnimation && a.animationName === 'reveal-theme'))
    await page.touchscreen.tap(box.x+box.width/2, box.y+box.height/2)
    await page.waitForFunction(() => !document.documentElement.dataset.reveal)
    await expect(page.getByRole('dialog')).toContainText('Wave transition')
    await page.keyboard.press('Escape')
    await expect(page.getByRole('button', {name:'View code'})).toBeFocused()
  })

  test('a second tap during the reveal reaches the next key', async ({page}) => {
    const initial = await theme(page)
    const wave = page.getByRole('button', { name: 'Wave', exact:true })
    const rect = (await wave.boundingBox())!
    await page.getByRole('button', {name: 'Pixel', exact:true}).tap()
    await expect.poll(() => theme(page)).toBe('dark')
    await page.touchscreen.tap(rect.x + rect.width / 2, rect.y + rect.height / 2)
    await expect(wave).toHaveAttribute('aria-pressed', 'true', {timeout: 1600})
    // A duplicate native click can start a third transition after Wave is selected.
    await page.waitForFunction(() => !document.documentElement.dataset.reveal)
    expect(await theme(page)).toBe(initial)
  })
})

test('sound is opt-in and the speed button changes the actual reveal duration', async ({page}) => {
  test.setTimeout(60_000)
  const sound = page.getByRole('button', {name: 'Key sounds'})
  await expect(sound).toHaveAttribute('aria-pressed', 'false')
  await sound.click()
  await expect(sound).toHaveAttribute('aria-pressed', 'true')
  const speed = page.getByRole('button', {name: /× speed$/})
  await expect(speed).toHaveText('1× speed')
  for (const rate of [0.25, 0.5, 1.25, 1.5, 2, 1]) {
    await speed.click()
    await page.getByRole('option', {name: rate+'×', exact:true}).click()
    await expect(speed).toHaveAttribute('aria-expanded','false')
    await expect(speed).toHaveText(`${rate}× speed`)
    // Measure the reveal itself. Snapshot preparation can take longer than the animation.
    const duration = page.evaluate(() => new Promise<number>(resolve => {
      function onEnd(event: AnimationEvent) {
        if (event.animationName !== 'reveal-theme') return
        document.removeEventListener('animationend', onEnd)
        resolve(event.elapsedTime)
      }
      document.addEventListener('animationend', onEnd)
    }))
    await page.keyboard.press('1')
    expect(await duration).toBeCloseTo(0.5 / rate, 3)
  }
})

test('speed picker supports arrows, cancellation and outside clicks on a narrow screen', async ({page}) => {
  await page.setViewportSize({width:320,height:800})
  const speed = page.getByRole('button', {name:/× speed$/})
  const list = page.getByRole('listbox', {name:'Transition speed'})
  await speed.press('Enter')
  await expect(list).toBeFocused()
  await expect(list.getByRole('option')).toHaveCount(6)
  await expect(list).toBeInViewport({ratio:1})
  await list.press('ArrowRight')
  await list.press('Enter')
  await expect(speed).toHaveText('1.25× speed')
  await expect(speed).toBeFocused()
  await expect(page.getByRole('button', {name:'Pixel',exact:true})).toHaveAttribute('aria-pressed','true')
  await speed.press('ArrowDown')
  await list.press('Home')
  await list.press('Escape')
  await expect(speed).toBeFocused()
  await expect(speed).toHaveText('1.25× speed')
  await speed.click()
  await expect(list.getByRole('option', {selected:true})).toHaveText('1.25×')
  await speed.click()
  await expect(list).toBeHidden()
  await speed.click()
  await page.locator('h1 span').first().click()
  await expect(list).toBeHidden()
})

test('the open speed list stays accessible and retains keyboard intent when the pointer leaves', async ({page}) => {
  await page.setViewportSize({width:390,height:844})
  const speed = page.getByRole('button', {name:/× speed$/})
  for (const theme of ['light', 'dark']) {
    if (theme === 'dark') {
      await page.keyboard.press('2')
      await reveal(page)
    }
    await speed.click()
    const list = page.getByRole('listbox')
    await expect(list).toBeFocused()
    const {violations} = await new AxeBuilder({page}).include('#speeds').analyze()
    expect(violations.map(v => v.id)).toEqual([])
    await list.getByRole('option', {name:'0.5×', exact:true}).hover()
    await page.keyboard.press('End')
    await page.mouse.move(0,0)
    await page.keyboard.press('Enter')
    await expect(speed).toHaveText('2× speed')
  }
})

test('the landscape preserves the selected snippet through a theme switch', async ({ page }) => {
  await page.keyboard.press('4')
  await reveal(page)
  await page.getByRole('button', { name: 'Switch theme' }).click()
  await reveal(page)
  await expect(page.getByRole('button', { name: 'Dark mode', exact: true })).toHaveAttribute('aria-pressed', 'false')
  const cta = page.getByRole('button', { name: 'Get Blinds code' })
  await cta.click()
  await expect(page.getByRole('dialog')).toContainText('Blinds transition')
  await page.keyboard.press('Escape')
  await expect(cta).toBeFocused()
})

test('a different snippet opens at the beginning on a short screen', async ({page}) => {
  await page.setViewportSize({width:568,height:320})
  await page.emulateMedia({reducedMotion:'reduce'})
  const view = page.getByRole('button', {name:'View code'})
  const dialog = page.getByRole('dialog')
  const pre = dialog.locator('pre')
  await view.click()
  await pre.evaluate(el => el.scrollTo(200,900))
  await dialog.evaluate(el => el.scrollTo(0,150))
  expect(await pre.evaluate(el => el.scrollTop)).toBeGreaterThan(0)
  await page.keyboard.press('Escape')
  await page.keyboard.press('3')
  await page.getByRole('button', {name:'Get Curtain code'}).click()
  await expect(dialog).toContainText('Curtain transition')
  await expect.poll(() => dialog.evaluate(el => el.scrollTop)).toBe(0)
  await expect.poll(() => pre.evaluate(el => [el.scrollLeft,el.scrollTop])).toEqual([0,0])
})

test('opening the same snippet before its queued close event resets the code pane', async ({page}) => {
  const view = page.getByRole('button', {name:'View code'})
  await page.keyboard.press('3')
  await view.click()
  const pre = page.getByRole('dialog').locator('pre')
  await pre.evaluate(el => el.scrollTo(100,500))
  expect(await pre.evaluate(el => el.scrollTop)).toBeGreaterThan(0)
  await view.evaluate(button => {
    if (!(button instanceof HTMLButtonElement)) throw Error('Missing code button')
    document.querySelector('dialog')!.close()
    button.click()
  })
  await expect.poll(() => pre.evaluate(el => [el.scrollLeft,el.scrollTop])).toEqual([0,0])
  await expect(page.getByRole('dialog')).toContainText('Curtain transition')
  await expect(page.getByRole('button', {name:'JavaScript'})).toHaveAttribute('aria-pressed','true')
  await page.keyboard.press('Escape')
  await expect(view).toBeFocused()
  await expect.poll(() => theme(page)).toBe('dark')
})

test('a late clipboard result cannot label or select another tab', async ({page}) => {
  await page.evaluate(() => {
    navigator.clipboard.writeText = () => new Promise<void>((resolve,reject) => {
      window.addEventListener('finish-copy', event => {
        if ((event as CustomEvent).detail) resolve()
        else reject(new Error('Permission denied'))
      }, {once:true})
    })
  })
  await page.getByRole('button', {name:'View code'}).click()
  const dialog = page.getByRole('dialog')
  for (const success of [true,false]) {
    await dialog.getByRole('button', {name:'Copy',exact:true}).click()
    await dialog.getByRole('button', {name:success?'CSS':'JavaScript'}).click()
    await page.evaluate(detail => window.dispatchEvent(new CustomEvent('finish-copy',{detail})), success)
    await expect(dialog.locator('.copy')).toHaveText('Copy')
    expect(await page.evaluate(() => window.getSelection()?.toString())).toBe('')
  }
})

test('landscape and tablet speed and code controls keep their positions and keyboard focus', async ({page}) => {
  for (const [width,height] of [[1024,640],[844,390],[768,1024]]) {
    await page.setViewportSize({width,height})
    await page.evaluate(() => scrollTo({top:0,behavior:'instant'}))
    const speed = page.getByRole('button', {name:/× speed$/})
    if (width === 1024) await expect(speed).toBeInViewport({ratio:1})
    await speed.scrollIntoViewIfNeeded()
    await speed.press('Enter')
    await expect(page.getByRole('listbox')).toBeInViewport({ratio:1})
    await page.keyboard.press('End')
    await page.keyboard.press('Enter')
    await expect(speed).toHaveText('2× speed')
    await expect(speed).toBeFocused()
    const view = page.getByRole('button', {name:'View code'})
    await view.press('Enter')
    const close = page.getByRole('button', {name:'Close code'})
    await expect(close).toBeFocused()
    const before = await close.boundingBox()
    await page.getByRole('button', {name:'CSS'}).press('Enter')
    await expect(page.getByRole('button', {name:'CSS'})).toHaveAttribute('aria-pressed','true')
    expect(await close.boundingBox()).toEqual(before)
    await page.keyboard.press('Escape')
    await expect(view).toBeFocused()
  }
})

test('the footer switch plays the selected effect without losing the selection', async ({page}) => {
  await page.keyboard.press('4')
  await reveal(page)
  await page.getByRole('button', {name:/× speed$/}).click()
  await page.getByRole('option', {name:'0.5×', exact:true}).click()
  const toggle = page.getByRole('button', {name: /switch the valley theme/})
  await toggle.click()
  await page.waitForFunction(() => document.getAnimations().some(a =>
    a instanceof CSSAnimation && a.animationName === 'reveal-theme' &&
    a.effect?.getTiming().duration === 1000 && a.effect.getTiming().direction === 'reverse'
  ))
  await page.waitForFunction(() => !document.documentElement.dataset.reveal)
  await expect(toggle).toHaveAttribute('aria-pressed', 'false')
  await expect(page.getByRole('button', {name: 'Get Blinds code'})).toBeVisible()
  await page.emulateMedia({reducedMotion: 'reduce'})
  await toggle.click()
  await expect(toggle).toHaveAttribute('aria-pressed', 'true')
  expect(await page.evaluate(() => document.getAnimations().length)).toBe(0)
})

test('scrolling to either end keeps the artwork against the viewport edge', async ({page}) => {
  expect(await page.evaluate(() => getComputedStyle(document.documentElement).overscrollBehaviorY)).toBe('none')
  await page.mouse.wheel(0, 5000)
  await expect.poll(() => page.locator('footer').evaluate(el =>
    Math.abs(el.getBoundingClientRect().bottom - innerHeight))).toBeLessThan(1)
  await page.mouse.wheel(0, -5000)
  await expect.poll(() => page.evaluate(() => window.scrollY)).toBe(0)
  expect(await page.locator('.panorama').evaluate(el => el.getBoundingClientRect().top)).toBeCloseTo(0, 0)
})

test('mobile navigation goes straight to the snippet picker', async ({ page }) => {
  await page.setViewportSize({ width: 390, height: 844 })
  const menu = page.getByRole('button', { name: 'Navigation' })
  await expect(page.getByRole('heading', {name:'How it works'})).toHaveCount(0)
  await expect(page.locator('a[href="#features"]')).toHaveCount(0)
  await menu.click()
  await page.getByRole('navigation').getByRole('link', { name: 'Snippets' }).click()
  await expect(menu).toHaveAttribute('aria-expanded', 'false')
  await expect(page.locator('#usage')).toBeInViewport()
})

test('scroll lifts the keycaps and rewinding returns them to their sockets', async ({ page }) => {
  const pixel = page.getByRole('button', {name: 'Pixel', exact: true})
  await page.evaluate(() => document.fonts.ready)
  await page.evaluate(() => Promise.allSettled(document.getAnimations()
    .filter(a => a.effect?.getTiming().iterations !== Infinity).map(a => a.finished)))
  const top = (await pixel.boundingBox())!.y
  await page.evaluate(() => scrollTo({top: innerHeight*.16, behavior:'instant'}))
  await expect.poll(async () => (await pixel.boundingBox())!.y).toBeLessThan(top-70)
  await page.evaluate(() => scrollTo({top: 0, behavior:'instant'}))
  await expect.poll(async () => (await pixel.boundingBox())!.y).toBeCloseTo(top,0)
})

test('lifted keys leave every group button reachable on desktop and mobile', async ({page}) => {
  for (const [width,height] of [[1280,844],[390,844],[320,568],[844,390],[568,320]]) {
    await page.setViewportSize({width,height})
    for (const fraction of [0, .16, .34]) {
      await page.locator('.hero').evaluate((hero, fraction) => scrollTo({
        top:Math.max(0, hero.getBoundingClientRect().height-innerHeight)+innerHeight*fraction, behavior:'instant'
      }), fraction)
      await page.evaluate(() => new Promise(resolve => requestAnimationFrame(() => requestAnimationFrame(resolve))))
      const blocked = await page.locator('.deck button, .details .code-link').evaluateAll(items => items.filter(button => {
        const box = button.getBoundingClientRect()
        return !button.contains(document.elementFromPoint(box.x + box.width/2, box.y + box.height/2))
      }).map(button => button.textContent))
      expect(blocked, `${width}px at ${fraction}`).toEqual([])
    }
  }
})

test('on a short screen the speed list stays usable and releases shortcuts after scrolling away', async ({page}) => {
  await page.setViewportSize({width:320, height:568})
  await page.goto('/')
  await expect(page.locator('html')).toHaveAttribute('data-opening','playing')
  await page.keyboard.press('2')
  await expect(page.locator('html')).not.toHaveAttribute('data-opening',/.+/)
  await reveal(page)
  await page.evaluate(() => scrollTo({top:280, behavior:'instant'}))
  const speed = page.getByRole('button', {name:/× speed$/})
  await expect(speed).toBeInViewport({ratio:1})
  await speed.press('Enter')
  const list = page.getByRole('listbox')
  await expect(list).toBeInViewport({ratio:1})
  await list.press('End')
  await list.press('Enter')
  await expect(speed).toHaveText('2× speed')
  await speed.press('Enter')
  await expect(list).toBeFocused()
  await page.locator('#usage').evaluate(el => el.scrollIntoView({behavior:'instant'}))
  await expect(list).toBeHidden()
  await page.keyboard.press('4')
  await expect(page.getByRole('button', {name:'Get Blinds code'})).toBeVisible()
})

test('narrow snippet cards show their names and keep group keyboard focus in Snippets', async ({page}) => {
  await page.setViewportSize({width:320,height:568})
  const guide = page.locator('#usage')
  await guide.evaluate(el => el.scrollIntoView({behavior:'instant'}))
  for (const [group,names] of Object.entries(groups)) {
    const picker = guide.getByRole('button', {name:group, exact:true})
    await expect(picker).toHaveAttribute('aria-pressed','true')
    await expect(page.getByRole('region').getByRole('button', {name:group,exact:true})).toHaveAttribute('aria-pressed','true')
    await expect(guide.getByRole('button', {name:'Get '+names[0]+' code'})).toBeVisible()
    const labels = await guide.locator('.hand strong').evaluateAll(items => items.filter(label => {
      const box = label.getBoundingClientRect()
      const card = label.parentElement!.getBoundingClientRect()
      return box.width > 0 && box.left >= card.left && box.right <= card.right
    }).map(label => label.textContent))
    expect(labels).toEqual(names)
    await guide.getByRole('button', {name:'Select '+names[0]+' snippet'}).press('ArrowRight')
    await expect(guide.locator('.banks [aria-pressed=true]')).toBeFocused()
    await expect(guide.locator('.banks [aria-pressed=true]')).toBeInViewport()
  }
})

test('each mobile card plays its transition and updates the deck and snippet', async ({page}) => {
  await page.setViewportSize({width: 360, height: 740})
  const initial = await theme(page)
  await page.locator('#usage').scrollIntoViewIfNeeded()
  for (const [i,name] of groups.Classic.entries()) {
    const card = page.getByRole('button', {name: 'Select ' + name + ' snippet'})
    await card.click()
    await reveal(page)
    expect(await theme(page)).toBe(i % 2 ? initial : 'dark')
    await expect(card).toHaveAttribute('aria-pressed','true')
    await expect(page.getByRole('button', {name, exact:true})).toHaveAttribute('aria-pressed','true')
  }
  expect(await theme(page)).toBe(initial)
  await page.getByRole('button', {name:'Get Wave code'}).click()
  await expect(page.getByRole('dialog')).toContainText('Wave transition')
})

test('the two group pickers share the selection, cards and code', async ({page}) => {
  await page.setViewportSize({width: 390, height: 844})
  const guide = page.locator('#usage')
  const deck = page.getByRole('region')
  await deck.getByRole('button', {name:'Fluid'}).click()
  await expect(guide.getByRole('button', {name:'Fluid'})).toHaveAttribute('aria-pressed','true')
  await guide.getByRole('button', {name:'Depth'}).click()
  await guide.getByRole('button', {name:'Select Cube snippet'}).click()
  await reveal(page)
  await expect(deck.getByRole('button', {name:'Depth'})).toHaveAttribute('aria-pressed','true')
  await expect(deck.getByRole('button', {name:'Cube'})).toHaveAttribute('aria-pressed','true')
  await guide.getByRole('button', {name:'Get Cube code'}).click()
  await expect(page.getByRole('dialog')).toContainText('Cube transition')
})

test('the sun and moon switch themes from the hero and snippet picker', async ({page}) => {
  const initial = await theme(page)
  for (const [i, name] of ['Sun','Moon','Horizon Sun','Horizon Moon'].entries()) {
    const button = page.getByRole('button', {name:new RegExp('^'+name+' · switch')})
    if (i%2) await button.press('Enter')
    else await button.click()
    await reveal(page)
    expect(await theme(page)).toBe(i%2 ? initial : 'dark')
  }
  await expect(page.getByRole('button', {name:'Pixel',exact:true})).toHaveAttribute('aria-pressed','true')
})

test('the opening hands off to the same switch and can be skipped', async ({ page }) => {
  await page.goto('/')
  await page.reload()
  const root = page.locator('html')
  await expect(root).toHaveAttribute('data-opening','playing')
  const toggle = await page.locator('.hero .landscape').elementHandle()
  await expect(root).not.toHaveAttribute('data-opening',/.+/)
  expect(await toggle!.evaluate(el => el === document.querySelector('.hero .landscape'))).toBe(true)
  await page.reload()
  await expect(root).toHaveAttribute('data-opening','playing')
  await page.keyboard.press('Escape')
  await expect(root).not.toHaveAttribute('data-opening',/.+/, {timeout:500})
  await page.emulateMedia({reducedMotion:'reduce'})
  await page.reload()
  await expect(root).not.toHaveAttribute('data-opening',/.+/)
})

test('the agent command follows the chosen agent and copies exactly', async ({page, context, browserName}) => {
  if (browserName === 'chromium') await context.grantPermissions(['clipboard-read', 'clipboard-write'])
  const skill = page.locator('#skill')
  await skill.scrollIntoViewIfNeeded()
  const command = skill.getByRole('group', {name: 'Command'})
  await expect(command).toHaveText('npx skills use wrestle-R/Theme-Toggles@theme-toggle --agent claude-code')
  await skill.getByRole('button', {name: 'Codex'}).click()
  await expect(command).toHaveText('npx skills use wrestle-R/Theme-Toggles@theme-toggle --agent codex')
  // Arrow keys here must not reach the deck's group shortcuts.
  await page.keyboard.press('ArrowRight')
  await expect(page.locator('.deck').getByRole('button', {name: 'Classic'})).toHaveAttribute('aria-pressed', 'true')
  await skill.getByRole('button', {name: 'Copy'}).click()
  await expect(skill.getByRole('button', {name: /^Cop(ied|y manually)$/})).toBeVisible()
  if (browserName === 'chromium')
    expect(await page.evaluate(() => navigator.clipboard.readText())).toBe(await command.textContent())
  await page.setViewportSize({width: 320, height: 700})
  expect(await page.evaluate(() => document.documentElement.scrollWidth <= innerWidth)).toBe(true)
  for (const dark of [false, true]) {
    await page.evaluate(next => { document.documentElement.dataset.theme = next ? 'dark' : 'light' }, dark)
    expect((await new AxeBuilder({page}).include('#skill').analyze()).violations).toEqual([])
  }
})
