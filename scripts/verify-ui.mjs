import { chromium } from 'playwright'
import fs from 'node:fs'

const BASE = 'http://127.0.0.1:43123'
const outDir = '/tmp/fluentflow-verify'
fs.mkdirSync(outDir, { recursive: true })

const errors = []
const notes = []

function attach(page) {
  page.on('console', (msg) => {
    if (msg.type() === 'error') errors.push(msg.text())
  })
  page.on('pageerror', (err) => errors.push(String(err)))
}

async function shot(page, name) {
  await page.screenshot({ path: `${outDir}/${name}.png`, fullPage: true })
}

async function skipOnboarding(page) {
  await page.getByRole('button', { name: 'המשך' }).click()
  await page.getByRole('button', { name: 'דלג והתחל ב־Pre-A1' }).click()
  await page.getByRole('button', { name: "התחל אימון יומי (~4 דק')" }).waitFor()
}

async function checkLtrIsolation(page) {
  const samples = await page.locator('[lang="en"][dir="ltr"]').evaluateAll((nodes) =>
    nodes.slice(0, 12).map((node) => {
      const style = getComputedStyle(node)
      return {
        text: (node.textContent || '').slice(0, 80),
        dir: node.getAttribute('dir'),
        lang: node.getAttribute('lang'),
        unicodeBidi: style.unicodeBidi,
        direction: style.direction,
      }
    }),
  )
  const bad = samples.filter((item) => item.unicodeBidi !== 'isolate' || item.direction !== 'ltr')
  return { count: samples.length, bad, samples }
}

async function checkSafeAreas(page) {
  return page.evaluate(() => {
    const nav = document.querySelector('.bottom-nav')
    const buttons = [...document.querySelectorAll('button')]
    const navBox = nav?.getBoundingClientRect()
    const overflowing = buttons
      .map((btn) => {
        const box = btn.getBoundingClientRect()
        return { text: btn.textContent?.trim().slice(0, 40), box, tooSmall: box.width < 44 || box.height < 44 }
      })
      .filter((item) => item.tooSmall && item.box.width > 0)
    return {
      width: window.innerWidth,
      height: window.innerHeight,
      navBox,
      overflowing: overflowing.slice(0, 12),
      htmlDir: document.documentElement.dir,
      htmlLang: document.documentElement.lang,
    }
  })
}

const browser = await chromium.launch({
  executablePath: '/usr/bin/google-chrome',
  args: ['--use-fake-ui-for-media-stream', '--deny-permission-prompts'],
})

try {
  const mobile = await browser.newContext({
    viewport: { width: 390, height: 844 },
    locale: 'he-IL',
    permissions: [],
  })
  const page = await mobile.newPage()
  attach(page)
  await page.goto(BASE, { waitUntil: 'networkidle' })
  await shot(page, '01-onboarding-390')

  const html = await page.evaluate(() => ({
    lang: document.documentElement.lang,
    dir: document.documentElement.dir,
  }))
  notes.push({ html })

  await skipOnboarding(page)
  await shot(page, '02-home-390')
  notes.push({ dueText: await page.getByText(/ממתינים לחזרה/).textContent() })

  const homeLtr = await checkLtrIsolation(page)
  notes.push({ homeLtr })
  const safe = await checkSafeAreas(page)
  notes.push({ safe390: safe })

  for (const tab of ['אקדמי', 'יום יום', 'חזרות', 'פרופיל', 'היום']) {
    await page.getByRole('button', { name: tab, exact: true }).click()
    await page.waitForTimeout(200)
  }
  await shot(page, '03-home-after-tabs-390')

  await page.getByRole('button', { name: 'אקדמי', exact: true }).click()
  await page.getByRole('heading', { name: 'מעבדת קריאה' }).waitFor()
  await page.getByText('הספרייה בקמפוס').click()
  await page.locator('.word-token').first().click()
  await shot(page, '04-reading-translate-390')
  const readingLtr = await checkLtrIsolation(page)
  notes.push({ readingLtr })

  await page.getByRole('button', { name: 'סגירה' }).click()
  await page.getByRole('button', { name: 'יום יום', exact: true }).click()
  await page.getByRole('button', { name: /מעבדת הגייה/ }).click()
  await page.getByRole('button', { name: 'השמע' }).click()
  await page.getByRole('button', { name: 'דברו עכשיו' }).click().catch(() => {})
  await page.waitForTimeout(800)
  const fallbackVisible = await page.getByText('האזינו, חזרו בקול, ואז דרגו את עצמכם.').isVisible().catch(() => false)
  const manualToggle = await page.getByRole('button', { name: 'דירוג ידני' }).isVisible().catch(() => false)
  if (!fallbackVisible && manualToggle) {
    await page.getByRole('button', { name: 'דירוג ידני' }).click()
  }
  await shot(page, '05-shadowing-fallback-390')
  notes.push({
    shadowFallback: await page.getByText('האזינו, חזרו בקול, ואז דרגו את עצמכם.').isVisible().catch(() => false),
  })

  await page.getByRole('button', { name: 'סגירה' }).click()
  await page.getByRole('button', { name: 'היום', exact: true }).click()
  await page.getByRole('button', { name: "התחל אימון יומי (~4 דק')" }).click()
  await page.getByText('לחצו לחשיפת התרגום').click()
  await page.getByRole('button', { name: 'טוב' }).click()
  await shot(page, '06-daily-session-390')

  await page.getByRole('button', { name: 'סגירה' }).click()
  await page.getByRole('button', { name: 'פרופיל', exact: true }).click()
  await page.getByRole('button', { name: 'בהיר' }).click()
  await shot(page, '07-profile-light-390')
  await page.getByRole('button', { name: 'כהה' }).click()

  const punctuation = await page.evaluate(() => {
    const probe = document.createElement('div')
    probe.dir = 'rtl'
    probe.innerHTML = 'דוגמה: <span dir="ltr" lang="en" class="en">Hello, world.</span>'
    document.body.appendChild(probe)
    const span = probe.querySelector('span')
    const text = span?.textContent || ''
    const endsWithPeriod = text.endsWith('.')
    probe.remove()
    return { text, endsWithPeriod }
  })
  notes.push({ punctuation })

  await mobile.close()

  const desktop = await browser.newContext({ viewport: { width: 1280, height: 900 }, locale: 'he-IL' })
  const desk = await desktop.newPage()
  attach(desk)
  await desk.goto(BASE, { waitUntil: 'networkidle' })
  await desk.evaluate(() => localStorage.clear())
  await desk.reload({ waitUntil: 'networkidle' })
  await skipOnboarding(desk)
  await shot(desk, '08-home-desktop')
  const frame = await desk.evaluate(() => {
    const el = document.querySelector('.app-frame')
    const box = el?.getBoundingClientRect()
    return { box, width: window.innerWidth }
  })
  notes.push({ desktopFrame: frame })
  await desktop.close()
} finally {
  await browser.close()
}

const report = { errors, notes }
fs.writeFileSync(`${outDir}/report.json`, JSON.stringify(report, null, 2))
console.log(JSON.stringify(report, null, 2))
if (errors.length) process.exit(1)
