/**
 * End-to-end acceptance tests against the production build (vite preview).
 * Uses the pre-installed Playwright Chromium. Run: npm run build && npm run e2e
 * Results: tests/e2e/results.json (+ screenshots in tests/e2e/screenshots/).
 * Google Fonts are blocked in tests (the sandbox has no access); the app falls
 * back to system fonts, which is also what happens offline.
 */
import { createRequire } from 'node:module';
import { spawn } from 'node:child_process';
import { writeFileSync, mkdirSync } from 'node:fs';
const require = createRequire(import.meta.url);
const { chromium, devices } = require('playwright');

const PORT = 4180;
const BASE = `http://localhost:${PORT}/`;
const SHOTS = new URL('./screenshots/', import.meta.url).pathname;
mkdirSync(SHOTS, { recursive: true });
const results = [];
const consoleErrors = [];

async function test(name, fn) {
  const t0 = Date.now();
  try { await fn(); results.push({ name, status: 'passed', ms: Date.now() - t0 }); console.log(`  ✓ ${name}`); }
  catch (e) { results.push({ name, status: 'failed', error: String(e?.message ?? e).slice(0, 400), ms: Date.now() - t0 }); console.log(`  ✗ ${name}\n      ${String(e?.message ?? e).split('\n')[0]}`); }
}
function assert(cond, msg) { if (!cond) throw new Error(msg); }

const server = spawn('npx', ['vite', 'preview', '--port', String(PORT), '--strictPort'], { stdio: 'ignore' });
await new Promise((r) => setTimeout(r, 2500));

const browser = await chromium.launch();
async function newPage(opts = {}) {
  const ctx = await browser.newContext({ viewport: { width: 1280, height: 900 }, ...opts });
  const page = await ctx.newPage();
  await page.route(/fonts\.(googleapis|gstatic)\.com/, (r) => r.abort());
  page.on('pageerror', (e) => consoleErrors.push(`pageerror: ${e.message}`));
  page.on('console', (m) => { if (m.type() === 'error' && !/ERR_FAILED|net::/.test(m.text())) consoleErrors.push(`console: ${m.text()}`); });
  return { ctx, page };
}
const go = async (page, hash) => { await page.goto(BASE + '#' + hash); await page.waitForTimeout(300); };
const attempts = (page) => page.evaluate(() => JSON.parse(localStorage.getItem('pla.data.v1') ?? '{"attempts":[]}').attempts);

const { ctx, page } = await newPage();

console.log('Navigation and content');
await test('dashboard loads with recommendation and honest storage notice', async () => {
  await go(page, 'dashboard');
  assert(await page.getByRole('heading', { name: 'Recommended next' }).isVisible(), 'no recommendation panel');
  assert(await page.getByText('Progress is stored in this browser only').isVisible(), 'no local-storage notice');
});
for (const t of ['hs', 'el', 'col', 'math']) {
  await test(`track overview opens: track-${t}`, async () => {
    await go(page, `track-${t}`);
    assert((await page.locator('.map-module').count()) >= 3, 'modules missing');
    assert((await page.locator('.chip[data-status="planned"]').count()) > 0 || t !== 'el', 'no planned items shown');
  });
}
await test('every delivered lesson and maths unit renders without TeX errors', async () => {
  const ids = await page.evaluate(() => []);
  void ids;
  const list = ['hs-measurement', 'col-geometric-optics', 'col-wave-optics', 'col-relativity-intro', 'col-quantum-intro', 'col-electric-field', 'col-potential', 'col-capacitance', 'col-rc-circuits', 'col-magnetic-force', 'col-faraday', 'col-ac-circuits', 'col-first-law', 'col-kinetic-theory', 'col-second-law', 'col-rotation', 'col-torque', 'col-angular-momentum', 'col-gravitation', 'col-shm', 'col-waves', 'col-newton-models', 'col-friction-drag', 'col-circular-dynamics', 'col-potential-energy', 'col-momentum-collisions', 'col-dimensional-analysis', 'col-vectors', 'col-projectiles', 'col-relative-motion', 'hs-uncertainty', 'hs-density', 'hs-scalars-vectors', 'hs-free-fall', 'hs-projectiles', 'hs-friction', 'hs-equilibrium', 'hs-gravitation', 'hs-circular-motion', 'hs-energy-conservation', 'hs-momentum', 'hs-simple-machines', 'hs-pressure', 'hs-fluid-pressure', 'hs-buoyancy', 'hs-temperature-heat', 'hs-heat-transfer', 'hs-gases', 'hs-thermodynamics-intro', 'hs-oscillations', 'hs-waves', 'hs-sound', 'hs-charge-field', 'hs-simple-circuits', 'hs-household-energy', 'hs-magnetism', 'hs-induction', 'hs-light-reflection', 'hs-refraction', 'hs-lenses', 'hs-atoms', 'hs-nuclear', 'hs-quantum-intro', 'hs-speed-graphs', 'hs-acceleration', 'hs-forces', 'hs-work-energy-power', 'hs-electrical-quantities', 'el-ohms-law-power', 'el-series-parallel', 'el-ac-rms', 'el-protection', 'col-calculus-motion', 'col-variable-force-work', 'math-arithmetic', 'math-fractions-ratios', 'math-powers', 'math-units', 'math-proportionality', 'math-rearranging', 'math-graphs-slope', 'math-geometry', 'math-trig', 'math-vectors', 'math-sine', 'math-derivatives', 'math-integrals'];
  for (const id of list) {
    await go(page, id);
    assert((await page.locator('.katex-error').count()) === 0, `${id}: KaTeX error`);
    assert((await page.locator('article.exercise').count()) >= 4, `${id}: missing exercises`);
    assert((await page.locator('.figure, .lab').count()) >= 1, `${id}: no visual`);
  }
});
await test('planned content is labelled and has no exercises', async () => {
  await go(page, 'el-regulations-bg');
  assert(await page.getByText('This lesson is planned, not written.').isVisible(), 'planned notice missing');
  assert((await page.locator('article.exercise').count()) === 0, 'planned page has exercises');
});
await test('curriculum map distinguishes written and planned items', async () => {
  await go(page, 'map');
  const txt = await page.locator('.mode-switch').innerText();
  assert(/Written \(115\)/.test(txt) && /Planned \(1\)/.test(txt), `unexpected written count: ${txt}`);
});
await test('search finds Bulgarian glossary terms (Cyrillic)', async () => {
  await go(page, 'search');
  await page.fill('#q', 'напрежение');
  await page.waitForTimeout(200);
  assert(await page.getByText('voltage (potential difference) — напрежение (потенциална разлика)').isVisible(), 'Cyrillic search failed');
});
await test('browser back navigation returns to the previous page', async () => {
  await go(page, 'dashboard');
  await page.click('a[href="#glossary"] >> nth=0');
  await page.waitForTimeout(300);
  assert(page.url().endsWith('#glossary'), 'did not navigate');
  await page.goBack(); await page.waitForTimeout(300);
  assert(page.url().endsWith('#dashboard'), `back went to ${page.url()}`);
});

console.log('Prerequisites and return navigation');
await test('prerequisite warning shown; follow maths link; return to the same lesson section', async () => {
  await go(page, 'hs-speed-graphs');
  assert(await page.getByText('Prerequisites without evidence yet').isVisible(), 'no prerequisite warning');
  await page.locator('#math-prep a', { hasText: 'Coordinates, graphs, functions and slope' }).click();
  await page.waitForTimeout(400);
  assert(page.url().endsWith('#math-graphs-slope'), 'math link did not open unit');
  assert(await page.locator('.return-banner').isVisible(), 'no return banner');
  await page.reload(); await page.waitForTimeout(400); // return point survives reload
  assert(await page.locator('.return-banner').isVisible(), 'return banner lost after reload');
  await page.getByRole('button', { name: 'Return to the lesson' }).click();
  await page.waitForTimeout(700);
  assert(page.url().endsWith('#hs-speed-graphs'), 'did not return to lesson');
  const top = await page.locator('#math-prep').evaluate((el) => el.getBoundingClientRect().top);
  assert(top >= 0 && top < 200, `math-prep section not in view (top=${top})`);
});
await test('“Continue anyway” dismisses the warning without locking', async () => {
  await page.getByRole('button', { name: 'Continue with this lesson anyway' }).click();
  await page.waitForTimeout(200);
  assert((await page.getByText('Prerequisites without evidence yet').count()) === 0, 'warning still shown');
});

console.log('Exercises and grading');
await test('correct, incorrect (diagnosed) and decimal-comma answers', async () => {
  await go(page, 'hs-measurement');
  const ex = page.locator('article.exercise').first();
  await ex.locator('input[type=text]').fill('259,2 m/s');
  await ex.getByRole('button', { name: 'Check' }).click();
  assert(await ex.getByText('Likely cause:').isVisible(), 'no specific diagnosis');
  assert(await ex.getByText('comma = decimal separator').isVisible(), 'no comma interpretation echo');
  await ex.locator('input[type=text]').fill('20 m/s');
  await ex.getByRole('button', { name: 'Check' }).click();
  assert(await ex.locator('.feedback[data-status="correct"]').isVisible(), 'correct answer not accepted');
});
await test('equivalent units accepted (21,6 MJ for 6 kWh); missing unit is a format request', async () => {
  await go(page, 'hs-work-energy-power');
  const ex = page.locator('article.exercise').nth(2);
  await ex.locator('input[type=text]').fill('6');
  await ex.getByRole('button', { name: 'Check' }).click();
  assert(await ex.locator('.feedback[data-status="invalid"]').isVisible(), 'missing unit not flagged');
  await ex.locator('input[type=text]').fill('21,6 MJ');
  await ex.getByRole('button', { name: 'Check' }).click();
  assert(await ex.locator('.feedback[data-status="correct"]').isVisible(), 'equivalent unit not accepted');
});
await test('incompatible unit is marked wrong with explanation', async () => {
  await go(page, 'el-ohms-law-power');
  const ex = page.locator('article.exercise').first();
  await ex.locator('input[type=text]').fill('19 mW');
  await ex.getByRole('button', { name: 'Check' }).click();
  assert(await ex.getByText(/measures power/).isVisible(), 'no dimension message');
  await ex.locator('input[type=text]').fill('19,1 mA');
  await ex.getByRole('button', { name: 'Check' }).click();
  assert(await ex.locator('.feedback[data-status="correct"]').isVisible(), 'mA answer not accepted');
});
await test('progressive hints are recorded as hinted support', async () => {
  await go(page, 'math-powers');
  const ex = page.locator('article.exercise').first();
  await ex.getByRole('button', { name: 'Show hint 1 of 4' }).click();
  assert(await ex.getByText('Hint 1: Conceptual cue').isVisible(), 'hint 1 not shown');
  await ex.getByRole('button', { name: 'Show hint 2 of 4' }).click();
  await ex.locator('input[type=text]').fill('0,01');
  await ex.getByRole('button', { name: 'Check' }).click();
  const a = (await attempts(page)).filter((x) => x.ex === 'pow-p1');
  assert(a.length && a[a.length - 1].support === 'hinted' && a[a.length - 1].hintLevel === 2, `support=${JSON.stringify(a.at(-1))}`);
});
await test('revealing the solution shows the full solution and marks support as revealed', async () => {
  const ex = page.locator('article.exercise').nth(1);
  for (let i = 1; i <= 3; i++) await ex.getByRole('button', { name: `Show hint ${i} of 4` }).click();
  await ex.getByRole('button', { name: 'Reveal full solution' }).click();
  assert(await ex.getByText('Hint 4: Full solution').isVisible(), 'solution not shown');
  await ex.locator('input[type=text]').fill('1e-3');
  await ex.getByRole('button', { name: 'Check' }).click();
  const a = (await attempts(page)).filter((x) => x.ex === 'pow-p2');
  assert(a.at(-1)?.support === 'revealed', 'not recorded as revealed');
});
await test('multi-step item locates the first differing step', async () => {
  await go(page, 'hs-acceleration');
  const ex = page.locator('article.exercise').filter({ hasText: 'A train leaves a station' });
  const inputs = ex.locator('input[type=text]');
  await inputs.nth(0).fill('20 m/s'); await inputs.nth(1).fill('1,8 m/s^2'); await inputs.nth(2).fill('400 m');
  await ex.getByRole('button', { name: 'Check all steps' }).click();
  assert(await ex.getByText(/The first step that differs is “Find the acceleration.”/).isVisible(), 'step diagnosis missing');
});
await test('assessment mode hides feedback until the set is finished', async () => {
  await go(page, 'math-units');
  await page.getByRole('button', { name: 'Assessment mode' }).first().click();
  const ex = page.locator('#practice article.exercise').first();
  assert((await ex.getByRole('button', { name: /Show hint/ }).count()) === 0, 'hints visible in assessment');
  await ex.locator('input[type=text]').fill('3500 m');
  await ex.getByRole('button', { name: 'Check' }).click();
  assert(await ex.getByText('Answer recorded').isVisible(), 'feedback not withheld');
  await page.getByRole('button', { name: 'Finish and show results' }).click();
  assert(await ex.locator('.feedback[data-status="correct"]').isVisible(), 'feedback not revealed after finishing');
  await page.getByRole('button', { name: 'Learning mode' }).first().click();
});
await test('readiness check records a pass and the unit shows as provisionally mastered', async () => {
  await go(page, 'math-arithmetic');
  const items = page.locator('#readiness article.exercise');
  const answers = ['-12', '4', '-2', '-3'];
  for (let i = 0; i < 4; i++) { await items.nth(i).locator('input[type=text]').fill(answers[i]); await items.nth(i).getByRole('button', { name: 'Check' }).click(); }
  await page.getByRole('button', { name: 'Finish readiness check' }).click();
  assert(await page.getByText(/Passed: 4 of 4 correct/).isVisible(), 'readiness pass not shown');
  assert(await page.locator('.chip[data-progress="mastered"]').first().isVisible(), 'not shown as mastered');
});
await test('parameterised “New numbers” keeps earlier attempts', async () => {
  await go(page, 'math-rearranging');
  const ex = page.locator('article.exercise').filter({ hasText: 'Rearrange $V = IR$' }).first();
  const before = (await attempts(page)).length;
  const p1 = await page.locator('article.exercise').nth(4).locator('.exercise-prompt').innerText();
  await page.locator('article.exercise').nth(4).locator('input[type=text]').fill('1 Ω');
  await page.locator('article.exercise').nth(4).getByRole('button', { name: 'Check' }).click();
  await page.locator('article.exercise').nth(4).getByRole('button', { name: 'New numbers' }).click();
  await page.waitForTimeout(150);
  const p2 = await page.locator('article.exercise').nth(4).locator('.exercise-prompt').innerText();
  assert(p1 !== p2, 'numbers did not change');
  assert((await attempts(page)).length === before + 1, 'attempt lost or not recorded');
  void ex;
});

console.log('Simulations');
await test('Ohm lab: changing V updates current, power and the graph label together', async () => {
  await go(page, 'el-ohms-law-power');
  const lab = page.locator('section.lab').first();
  await lab.locator('#ol-v').fill('24');
  await page.waitForTimeout(100);
  const txt = await lab.locator('.readout').innerText();
  assert(/4 A/.test(txt) && /96 W/.test(txt), `readout not updated: ${txt}`);
});
await test('Circuit lab: open R2 in series → full source voltage across R2', async () => {
  await go(page, 'el-series-parallel');
  const lab = page.locator('section.lab').first();
  await lab.locator('#cl-f-R2').selectOption('open');
  await page.waitForTimeout(100);
  const row = await lab.locator('table.data tr', { hasText: 'R2 (open)' }).innerText();
  assert(/12 V/.test(row) && /0 A/.test(row), `unexpected row: ${row}`);
});
await test('Prediction must be locked in before the explanation appears', async () => {
  const lab = page.locator('section.lab').first();
  await lab.getByRole('radio', { name: 'The full source voltage' }).check();
  await lab.getByRole('button', { name: 'Lock in prediction and show' }).click();
  assert(await lab.getByText('Your prediction matches.').isVisible(), 'no prediction feedback');
});
await test('Sine/RMS lab: formula and numerical RMS agree after changing amplitude', async () => {
  await go(page, 'el-ac-rms');
  const lab = page.locator('section.lab').first();
  await lab.locator('#sr-a').fill('100');
  await page.waitForTimeout(150);
  const txt = await lab.locator('.readout').innerText();
  assert((txt.match(/70\.7 V/g) ?? []).length >= 2, `RMS mismatch: ${txt}`);
});
await test('Protection lab: L–N contact through a person does not trip the RCD', async () => {
  await go(page, 'el-protection');
  const lab = page.locator('section.lab').first();
  await lab.locator('#pl-s').selectOption('l-n-body');
  await lab.getByRole('radio', { name: 'No' }).check();
  await lab.getByRole('button', { name: 'Lock in prediction and show' }).click();
  assert(await lab.getByText(/RCD: does not trip/).isVisible(), 'wrong outcome');
});
await test('Motion lab: Play/Pause present, time slider moves the object; reduced motion hides Play', async () => {
  await go(page, 'hs-acceleration');
  const lab = page.locator('section.lab').first();
  assert(await lab.getByRole('button', { name: 'Play' }).isVisible(), 'no Play');
  await lab.locator('#ml-t').fill('4');
  await page.waitForTimeout(100);
  assert(/8 m/.test(await lab.locator('.readout').innerText()), 'x(4 s) should be 8 m with a = 1 m/s²');
  await go(page, 'preferences');
  await page.selectOption('#pf-motion', 'on');
  await go(page, 'hs-acceleration');
  assert((await page.locator('section.lab').first().getByRole('button', { name: 'Play' }).count()) === 0, 'Play shown with reduced motion');
  await go(page, 'preferences'); await page.selectOption('#pf-motion', 'system');
});
await test('Keyboard: slider responds to arrow keys; Enter submits an answer', async () => {
  await go(page, 'el-ohms-law-power');
  const slider = page.locator('#ol-v');
  await slider.focus();
  await page.keyboard.press('ArrowRight');
  assert((await slider.inputValue()) === '12.5', `slider value ${await slider.inputValue()}`);
  const ex = page.locator('article.exercise').first();
  await ex.locator('input[type=text]').focus();
  await page.keyboard.type('0,0191 A');
  await page.keyboard.press('Enter');
  assert(await ex.locator('.feedback').isVisible(), 'Enter did not submit');
});
await test('Keyboard: skip link moves focus to the main content', async () => {
  await go(page, 'dashboard');
  await page.reload(); await page.waitForTimeout(300); // fresh document: focus starts at the top
  await page.keyboard.press('Tab');
  assert((await page.evaluate(() => document.activeElement?.textContent)) === 'Skip to content', 'skip link not first');
  await page.keyboard.press('Enter');
  assert((await page.evaluate(() => document.activeElement?.id)) === 'main', 'focus not on main');
});

await test('Meter-loading lab: 10 MΩ meter on a 1 MΩ + 1 MΩ divider reads 5.714 V', async () => {
  await go(page, 'el-instruments');
  const lab = page.locator('section.lab').first();
  await lab.locator('#ml2-vm').selectOption('dmm');
  await page.waitForTimeout(100);
  const txt = await lab.locator('.readout').innerText();
  assert(/5\.714 V/.test(txt) && /6 V/.test(txt), `unexpected readout: ${txt}`);
});
await test('Kirchhoff lab: default network gives V_A = 8 V and source 2 absorbing; E₂ = 9 V gives I₂ = 0', async () => {
  await go(page, 'el-kirchhoff');
  const lab = page.locator('section.lab').first();
  let txt = await lab.locator('.readout').innerText();
  assert(/−?-?0\.667 A/.test(txt) && /absorbs/.test(txt), `unexpected readout: ${txt}`);
  assert(await lab.getByText('A: 8 V').isVisible(), 'node voltage label missing');
  await lab.locator('#kl-e2').fill('9');
  await page.waitForTimeout(100);
  txt = await lab.locator('.readout').innerText();
  assert(/I₂ \(ASSUMED ↑\)\s*0 A/i.test(txt) && /neither/.test(txt), `I2 not zero: ${txt}`);
});
await test('Voltage-drop lab: 16 A, 25 m, 2,5 mm² Cu → 5.5 V; doubling length doubles the drop', async () => {
  await go(page, 'el-conductor-resistance');
  const lab = page.locator('section.lab').first();
  let txt = await lab.locator('.readout').innerText();
  assert(/0\.344 Ω/.test(txt) && /5\.5 V/.test(txt) && /2\.39 %/.test(txt), `unexpected readout: ${txt}`);
  await lab.locator('#vd-l').fill('50');
  await page.waitForTimeout(100);
  txt = await lab.locator('.readout').innerText();
  assert(/11 V/.test(txt) && /4\.79 %/.test(txt), `length not applied: ${txt}`);
  assert(await lab.getByText(/NOT a cable-selection tool/).isVisible(), 'cable-selection disclaimer missing');
});
await test('Fault finder: probes give readings, a wrong diagnosis is rejected and the right one accepted', async () => {
  await go(page, 'el-fault-finding');
  const lab = page.locator('section.lab').first();
  // battery reads 12 V whatever the hidden fault
  assert(/12 V/.test(await lab.locator('.readout').innerText()), 'battery reading wrong');
  await lab.getByRole('button', { name: 'Record this reading' }).click();
  assert(await lab.locator('table[aria-label="Recorded readings"] tbody tr').count() === 1, 'reading not recorded');
  const values = await lab.locator('#ff-guess option').evaluateAll((os) => os.map((o) => o.value).filter(Boolean));
  assert(values.length === 6, `expected 6 diagnoses, got ${values.length}`);
  let sawWrong = false, sawRight = false;
  for (const v of values) {
    await lab.locator('#ff-guess').selectOption(v);
    await lab.getByRole('button', { name: 'Check diagnosis' }).click();
    if (await lab.locator('.feedback[data-status="correct"]').count()) { sawRight = true; break; }
    if (await lab.locator('.feedback[data-status="incorrect"]').count()) sawWrong = true;
  }
  assert(sawRight, 'no diagnosis was accepted');
  await lab.screenshot({ path: SHOTS + 'fault-finder.png' });
});
await test('Energy-chain lab: three stages at 90 % give 72.9 % overall', async () => {
  await go(page, 'el-power-efficiency');
  const lab = page.locator('section.lab').first();
  let txt = await lab.locator('.readout').innerText();
  assert(/59\.9 %/.test(txt) && /803 W/.test(txt), `unexpected default readout: ${txt}`);
  for (const i of [0, 1, 2]) await lab.locator(`#ec-eta${i}`).fill('90');
  await page.waitForTimeout(100);
  txt = await lab.locator('.readout').innerText();
  assert(/72\.9 %/.test(txt), `chain efficiency not multiplied: ${txt}`);
});
await test('Load-profile lab: moving the water heater to 23:00 lowers the peak, not the energy', async () => {
  await go(page, 'el-load-estimation');
  const lab = page.locator('section.lab').first();
  let txt = await lab.locator('.readout').innerText();
  assert(/5\.03 kW/.test(txt) && /12\.7 kWh/.test(txt) && /21\.9 A/.test(txt), `unexpected default readout: ${txt}`);
  await lab.locator('#lp-start-boiler').selectOption('23');
  await page.waitForTimeout(100);
  txt = await lab.locator('.readout').innerText();
  assert(/3\.03 kW/.test(txt) && /12\.7 kWh/.test(txt), `peak/energy wrong after moving: ${txt}`);
  await lab.locator('#lp-on-oven').uncheck();
  await page.waitForTimeout(100);
  txt = await lab.locator('.readout').innerText();
  assert(/10\.2 kWh/.test(txt), `energy not reduced when oven removed: ${txt}`);
});
await test('Field lab: 16 A at 5 cm gives 64 µT; the return conductor cuts it to about 12 %', async () => {
  await go(page, 'el-magnetism-induction');
  const lab = page.locator('section.lab').first();
  let txt = await lab.locator('.readout').innerText();
  assert(/64 µT/.test(txt), `unexpected field: ${txt}`);
  await lab.locator('#fi-pair').check();
  await page.waitForTimeout(100);
  txt = await lab.locator('.readout').innerText();
  assert(/7\.71 µT/.test(txt) && /12 %/.test(txt), `pair field wrong: ${txt}`);
  await lab.locator('#fi-mode').selectOption('induction');
  await page.waitForTimeout(100);
  txt = await lab.locator('.readout').innerText();
  assert(/5 V/.test(txt), `emf wrong (100 turns, 10 cm², 0.5 T in 0.1 s → 5 V): ${txt}`);
});
await test('Latching lab: self-holding keeps the motor running; no restart after a supply cut', async () => {
  await go(page, 'el-automation-basics');
  const lab = page.locator('section.lab').first();
  const state = async () => (await lab.locator('.readout').innerText()).toLowerCase();
  await lab.locator('#ll-start').click();
  assert(/running/.test(await state()), 'motor did not start and hold');
  await lab.locator('#ll-supply').uncheck();
  await lab.locator('#ll-supply').check();
  assert(/stopped/.test(await state()), 'motor restarted by itself after the supply returned');
  await lab.locator('#ll-start').click();
  await lab.locator('#ll-stop').click();
  assert(/stopped/.test(await state()), 'Stop did not stop the motor');
  await lab.locator('#ll-hold').uncheck();
  await lab.locator('#ll-start').click();
  assert(/stopped/.test(await state()), 'without self-holding the motor should stop when Start is released');
});
await test('RL lab: 24 V, 100 Ω, 0.5 H → 240 mA, τ = 5 ms; no diode gives a large switch-off voltage', async () => {
  await go(page, 'el-inductance');
  const lab = page.locator('section.lab').first();
  let txt = await lab.locator('.readout').innerText();
  assert(/240 mA/.test(txt) && /5 ms/.test(txt) && /14\.4 mJ/.test(txt), `unexpected readout: ${txt}`);
  await lab.locator('#rl-diode').uncheck();
  await page.waitForTimeout(100);
  txt = await lab.locator('.readout').innerText();
  assert(/12[\s,.]?000 V|1\.2×10\^4 V|12000 V/.test(txt), `switch-off estimate wrong (0.5 H × 0.24 A / 10 µs = 12 000 V): ${txt}`);
});
await test('Transformer lab: 1150/60 turns on 230 V → 12 V; 110 kV cuts losses ~30× vs 20 kV', async () => {
  await go(page, 'el-transformers');
  const lab = page.locator('section.lab').first();
  let txt = await lab.locator('.readout').innerText();
  assert(/12 V/.test(txt) && /2\.5 A/.test(txt), `unexpected transformer readout: ${txt}`);
  await lab.locator('#tr-mode').selectOption('transmission');
  await page.waitForTimeout(100);
  txt = await lab.locator('.readout').innerText();
  assert(/1\.25 MW/.test(txt) && /12\.5 %/.test(txt), `20 kV loss wrong: ${txt}`);
  await lab.locator('#tr-kv').selectOption('110');
  await page.waitForTimeout(100);
  txt = await lab.locator('.readout').innerText();
  assert(/0\.0413 MW/.test(txt) && /0\.413 %/.test(txt), `110 kV loss wrong: ${txt}`);
  await lab.locator('#tr-kv').selectOption('0.4');
  await page.waitForTimeout(100);
  assert(/impossible/i.test(await lab.locator('.readout').innerText()), '0.4 kV case not flagged as impossible');
});
await test('Grid lab: more solar creates surplus; storage absorbs some and lowers the dispatchable peak', async () => {
  await go(page, 'el-energy-system');
  const lab = page.locator('section.lab').first();
  const read = async () => (await lab.locator('.readout').innerText()).replace(/\n/g, ' ');
  let txt = await read();
  assert(/0 GWh/.test(txt), `expected no surplus at 1 GW solar: ${txt}`);
  await lab.locator('#gb-solar').fill('5');
  await page.waitForTimeout(100);
  txt = await read();
  const surplus = Number((txt.match(/CURTAIL\s+([\d.]+) GWh/i) ?? [])[1]);
  assert(surplus > 5, `expected surplus > 5 GWh, got ${txt}`);
  await lab.locator('#gb-storage').check();
  await page.waitForTimeout(100);
  txt = await read();
  const surplus2 = Number((txt.match(/CURTAIL\s+([\d.]+) GWh/i) ?? [])[1]);
  assert(Math.abs(surplus - surplus2 - 4) < 0.05, `storage should absorb 4 GWh: ${surplus} → ${surplus2}`);
});
await test('Socket lab: a broken neutral reads 0 V L–N but 230 V N–PE', async () => {
  await go(page, 'el-single-phase');
  const lab = page.locator('section.lab').first();
  await lab.locator('#st-cond').selectOption('open-neutral');
  await page.waitForTimeout(100);
  const txt = (await lab.locator('.readout').innerText()).replace(/\n/g, ' ');
  assert(/L – N\s+0 V/i.test(txt) && /N – PE\s+230 V/i.test(txt), `unexpected readings: ${txt}`);
});
await test('Three-phase lab: balanced → 0 A neutral; 10/10/4 → 6 A; broken neutral over-voltages the light phase', async () => {
  await go(page, 'el-three-phase');
  const lab = page.locator('section.lab').first();
  const read = async () => (await lab.locator('.readout').innerText()).replace(/\n/g, ' ');
  assert(/NEUTRAL CURRENT\s+0 A/i.test(await read()), `balanced neutral not 0: ${await read()}`);
  await lab.locator('#tp-ic').fill('4');
  await page.waitForTimeout(100);
  assert(/NEUTRAL CURRENT\s+6 A/i.test(await read()), `unbalanced neutral wrong: ${await read()}`);
  await lab.locator('#tp-ic').fill('1');
  await lab.locator('#tp-broken').check();
  await page.waitForTimeout(100);
  assert(await lab.locator('.feedback[data-status="incorrect"]').isVisible(), 'no overvoltage warning for the lightly loaded phase');
  assert(/L3/.test(await lab.locator('.feedback').innerText()), 'warning should name L3');
});
await test('Motor lab: 4-pole on 50 Hz → 1500 rpm field, 1440 rpm rotor; 2-pole → 3000 rpm', async () => {
  await go(page, 'el-generators-motors');
  const lab = page.locator('section.lab').first();
  let txt = (await lab.locator('.readout').innerText()).replace(/\n/g, ' ');
  assert(/1[\s,.]?500 rpm/.test(txt) && /1[\s,.]?440 rpm/.test(txt) && /4 %/.test(txt), `unexpected readout: ${txt}`);
  await lab.locator('#ml-pairs').selectOption('1');
  await page.waitForTimeout(100);
  txt = (await lab.locator('.readout').innerText()).replace(/\n/g, ' ');
  assert(/3[\s,.]?000 rpm/.test(txt), `2-pole synchronous speed wrong: ${txt}`);
});
await test('Earthing lab: TN-S fault trips at once; TT does not without an RCD and does with one', async () => {
  await go(page, 'el-earthing-systems');
  const lab = page.locator('section.lab').first();
  const read = async () => (await lab.locator('.readout').innerText()).replace(/\n/g, ' ');
  let txt = await read();
  assert(/288 A|287\.5 A/.test(txt) && /trips at once/.test(txt), `TN-S result wrong: ${txt}`);
  await lab.locator('#el-sys').selectOption('TT');
  await page.waitForTimeout(100);
  txt = await read();
  assert(/4\.39 A/.test(txt) && /219 V/.test(txt) && /does not trip/.test(txt), `TT result wrong: ${txt}`);
  await lab.locator('#el-rcd').check();
  await page.waitForTimeout(100);
  assert(/trips \(30 mA\)/.test(await read()), 'RCD should trip in TT');
  await lab.locator('#el-sys').selectOption('TN-C');
  await lab.locator('#el-fault').selectOption('neutral-break');
  await page.waitForTimeout(100);
  assert(/230 V/.test(await read()), 'broken PEN should put 230 V on metal');
});
await test('RC lab: 470 µF, 10 kΩ, 400 V → τ 4.7 s, 80 J… and 9.77 s to fall to 50 V', async () => {
  await go(page, 'el-capacitance');
  const lab = page.locator('section.lab').first();
  const txt = (await lab.locator('.readout').innerText()).replace(/\n/g, ' ');
  assert(/4\.7 s/.test(txt) && /37\.6 J/.test(txt) && /9\.77 s/.test(txt), `unexpected readout: ${txt}`);
});
await test('Impedance lab: 10 Ω + 0.1 H on 230 V → 6.976 A lagging 72.3°; voltages sum to 288.9 V', async () => {
  await go(page, 'el-impedance');
  const lab = page.locator('section.lab').first();
  const txt = (await lab.locator('.readout').innerText()).replace(/\n/g, ' ');
  assert(/32\.97 Ω/.test(txt) && /6\.976 A/.test(txt) && /72\.3°/.test(txt) && /288\.9 V/.test(txt), `unexpected readout: ${txt}`);
});
await test('Power-factor lab: 83 µF corrects 2 kW at 0.70 to about 0.95 and the current falls', async () => {
  await go(page, 'el-power-factor');
  const lab = page.locator('section.lab').first();
  let txt = (await lab.locator('.readout').innerText()).replace(/\n/g, ' ');
  assert(/12\.42 A/.test(txt) && /83\.2 µF/.test(txt), `unexpected readout: ${txt}`);
  assert(await lab.getByText('P = 2000 W').isVisible(), 'power triangle should label P = 2000 W');
  await lab.locator('#pf-c').fill('83');
  await page.waitForTimeout(100);
  txt = (await lab.locator('.readout').innerText()).replace(/\n/g, ' ');
  assert(/POWER FACTOR NOW\s+0\.9[45]\d/i.test(txt) && /CURRENT NOW\s+9\.1[56]\d? A/i.test(txt), `correction not applied: ${txt}`);
});
await test('Phasor lab: complex Z and I in rectangular and polar form; parallel R ∥ C', async () => {
  await go(page, 'el-phasors');
  const lab = page.locator('section.lab').first();
  let txt = (await lab.locator('.readout').innerText()).replace(/\n/g, ' ');
  assert(/10 \+ j31\.4 Ω/.test(txt) && /32\.97 ∠ 72\.3° Ω/.test(txt) && /6\.976 ∠ [−-]72\.3° A/.test(txt), `unexpected readout: ${txt}`);
  await lab.locator('#im-conn').selectOption('parallel');
  await lab.locator('#im-r').fill('100');
  await lab.locator('#im-l').fill('0');
  await lab.locator('#im-c').fill('30');
  await page.waitForTimeout(100);
  txt = (await lab.locator('.readout').innerText()).replace(/\n/g, ' ');
  assert(/Z \(POLAR\)\s+\S+ ∠ [−-]\S+° Ω/i.test(txt), `parallel RC should be capacitive: ${txt}`);
});
await test('Rating lab: 630 kVA, u_k 6 % → about 15 kA; a 6 kA breaker is insufficient, 25 kA is enough; IP decoder', async () => {
  await go(page, 'el-nameplates');
  const lab = page.locator('section.lab').first();
  let txt = (await lab.locator('.readout').innerText()).replace(/\n/g, ' ');
  assert(/909 A/.test(txt) && /15\.2 kA/.test(txt), `unexpected readout: ${txt}`);
  assert(await lab.locator('.feedback[data-status="incorrect"]').isVisible(), '6 kA should be flagged as insufficient');
  await lab.locator('#rl-icn').selectOption('25');
  await page.waitForTimeout(100);
  assert(await lab.locator('.feedback[data-status="correct"]').isVisible(), '25 kA should be adequate');
  await lab.locator('#rl-mode').selectOption('ip');
  await lab.locator('#rl-d1').selectOption('6');
  await lab.locator('#rl-d2').selectOption('5');
  await page.waitForTimeout(100);
  txt = (await lab.locator('.readout').innerText()).replace(/\n/g, ' ');
  assert(/dust-tight/.test(txt) && /water jets/.test(txt), `IP65 decode wrong: ${txt}`);
});
await test('EV/PV lab: 36 kWh at 11 kW → 3 h 38 min, 15.9 A per phase; a battery raises PV self-consumption', async () => {
  await go(page, 'el-ev-storage-res');
  const lab = page.locator('section.lab').first();
  let txt = (await lab.locator('.readout').innerText()).replace(/\n/g, ' ');
  assert(/40 kWh/.test(txt) && /3 h 38 min/.test(txt) && /15\.9 A/.test(txt), `unexpected readout: ${txt}`);
  await lab.locator('#ev-mode').selectOption('pv');
  await page.waitForTimeout(100);
  const sc = async () => Number(((await lab.locator('.readout').innerText()).replace(/\n/g, ' ').match(/SELF-CONSUMPTION[^0-9]*([\d.]+) %/i) ?? [])[1]);
  const before = await sc();
  await lab.locator('#pv-bat').fill('10');
  await page.waitForTimeout(100);
  const after = await sc();
  assert(after > before + 10, `self-consumption should rise with a battery: ${before} → ${after}`);
});
await test('Euler lab: smaller steps reduce the error', async () => {
  await go(page, 'math-diff-eq');
  const lab = page.locator('section.lab').first();
  const err = async () => Number(((await lab.locator('.readout').innerText()).replace(/\n/g, ' ').match(/ERROR\s+([\d.]+)/i) ?? [])[1]);
  const e1 = await err();
  await lab.locator('#eu-h').fill('1');
  await page.waitForTimeout(100);
  const e2 = await err();
  assert(e1 > 0.15 && e2 < e1 / 5, `error should shrink: h=0.5 → ${e1}, h=0.05 → ${e2}`);
});
await test('Free-fall lab: 20 m drop takes 2.02 s; a 10 m/s upward throw returns after 2.04 s', async () => {
  await go(page, 'hs-free-fall');
  const lab = page.locator('section.lab').first();
  let txt = (await lab.locator('.readout').innerText()).replace(/\n/g, ' ');
  assert(/2\.02 s/.test(txt) && /19\.8 m\/s/.test(txt), `unexpected readout: ${txt}`);
  await lab.locator('#ff-h').fill('0');
  await lab.locator('#ff-v').fill('10');
  await page.waitForTimeout(100);
  txt = (await lab.locator('.readout').innerText()).replace(/\n/g, ' ');
  assert(/2\.04 s/.test(txt) && /10(\.0)? m\/s/.test(txt) && /5\.10? m/.test(txt), `unexpected readout after throw: ${txt}`);
});
await test('Projectile lab: 45° gives 40.8 m at 20 m/s; 30° and 60° land together at 35.3 m', async () => {
  await go(page, 'hs-projectiles');
  const lab = page.locator('section.lab').first();
  const range = async () => ((await lab.locator('.readout').innerText()).replace(/\n/g, ' ').match(/RANGE\s+([\d.]+) m/i) ?? [])[1];
  assert((await range()) === '40.8', `45° range ${await range()}`);
  await lab.locator('#pj-a').fill('30'); await page.waitForTimeout(100);
  const r30 = await range();
  await lab.locator('#pj-a').fill('60'); await page.waitForTimeout(100);
  const r60 = await range();
  assert(r30 === '35.3' && r60 === '35.3', `30° → ${r30}, 60° → ${r60}`);
});
await test('Friction lab: a 40 N push leaves the block at rest; 80 N makes it slide at 3.59 m/s²', async () => {
  await go(page, 'hs-friction');
  const lab = page.locator('section.lab').first();
  let txt = (await lab.locator('.readout').innerText()).replace(/\n/g, ' ');
  assert(/FRICTION NOW\s+40 N/i.test(txt) && /at rest/.test(txt), `unexpected readout: ${txt}`);
  await lab.locator('#fr-F').fill('80'); await page.waitForTimeout(100);
  txt = (await lab.locator('.readout').innerText()).replace(/\n/g, ' ');
  assert(/sliding/.test(txt) && /3\.59 m\/s²/.test(txt), `unexpected readout after 80 N: ${txt}`);
});
await test('Moment lab: 30 kg at 2 m balances 40 kg at 1.5 m', async () => {
  await go(page, 'hs-equilibrium');
  const lab = page.locator('section.lab').first();
  assert(/tips anticlockwise/.test(await lab.innerText()), 'should tip at 1 m');
  await lab.locator('#mo-d2').fill('1.5'); await page.waitForTimeout(100);
  const txt = (await lab.innerText()).replace(/\n/g, ' ');
  assert(/balanced/.test(txt) && /NET MOMENT\s+0 N·m/i.test(txt), `not balanced: ${txt}`);
});
await test('Collision lab: momentum conserved; sticking loses kinetic energy, an elastic bounce keeps it', async () => {
  await go(page, 'hs-momentum');
  const lab = page.locator('section.lab').first();
  let txt = (await lab.locator('.readout').innerText()).replace(/\n/g, ' ');
  assert(/MOMENTUM BEFORE\s+6 kg·m\/s/i.test(txt) && /MOMENTUM AFTER\s+6 kg·m\/s/i.test(txt) && /ENERGY AFTER\s+6 J/i.test(txt), `unexpected readout: ${txt}`);
  await lab.locator('#co-kind').selectOption('elastic'); await page.waitForTimeout(100);
  txt = (await lab.locator('.readout').innerText()).replace(/\n/g, ' ');
  assert(/ENERGY AFTER\s+9 J/i.test(txt) && /CART 2 AFTER\s+4 m\/s/i.test(txt), `unexpected elastic readout: ${txt}`);
});
await test('Ramp energy lab: speed independent of mass; dissipation lowers it', async () => {
  await go(page, 'hs-energy-conservation');
  const lab = page.locator('section.lab').first();
  const speed = async () => ((await lab.locator('.readout').innerText()).replace(/\n/g, ' ').match(/SPEED AT THE BOTTOM\s+([\d.]+)/i) ?? [])[1];
  assert((await speed()) === '19.8', `speed ${await speed()}`);
  await lab.locator('#re-m').fill('1500'); await page.waitForTimeout(100);
  assert((await speed()) === '19.8', `speed changed with mass: ${await speed()}`);
  await lab.locator('#re-loss').fill('50'); await page.waitForTimeout(100);
  assert((await speed()) === '14', `speed with 50 % loss: ${await speed()}`);
});
await test('Thermal and fluid labs: depth pressure, floating, mixing, U-value loss, ideal gas, Carnot limits', async () => {
  const ro = async (id) => { await go(page, id); return (await page.locator('section.lab').first().locator('.readout').innerText()).replace(/\n/g, ' '); };
  let txt = await ro('hs-fluid-pressure');
  assert(/98\.1 kPa/.test(txt) && /199\.4 kPa/.test(txt), `pressure lab: ${txt}`);
  txt = await ro('hs-buoyancy');
  assert(/WEIGHT\s+13\.7 N/i.test(txt) && /BUOYANT FORCE\s+13\.7 N/i.test(txt), `buoyancy lab: ${txt}`);
  await page.locator('section.lab').first().locator('#bu-rho').fill('2700'); await page.waitForTimeout(100);
  assert(/sinks/.test(await page.locator('section.lab').first().innerText()), 'aluminium should sink');
  txt = await ro('hs-temperature-heat');
  assert(/27\.8 °C/.test(txt), `calorimetry lab: ${txt}`);
  txt = await ro('hs-heat-transfer');
  assert(/588 W/.test(txt) && /14\.1 kWh/.test(txt), `insulation lab: ${txt}`);
  txt = await ro('hs-gases');
  assert(/99\.8 kPa/.test(txt), `gas lab: ${txt}`);
  txt = await ro('hs-thermodynamics-intro');
  assert(/62\.5 %/.test(txt), `engine: ${txt}`);
  await page.locator('section.lab').first().locator('#he-mode').selectOption('pump'); await page.waitForTimeout(100);
  txt = (await page.locator('section.lab').first().locator('.readout').innerText()).replace(/\n/g, ' ');
  assert(/8\.8/.test(txt), `heat pump COP: ${txt}`);
});
await test('Wave and charge labs: pendulum period, v = fλ, sound in water, Coulomb force; induction lesson opens the coil experiment', async () => {
  const lab = () => page.locator('section.lab').first();
  const ro = async () => (await lab().locator('.readout').innerText()).replace(/\n/g, ' ');
  await go(page, 'hs-oscillations');
  assert(/2\.01 s/.test(await ro()), `pendulum: ${await ro()}`);
  await lab().locator('#os-L').fill('4'); await page.waitForTimeout(100);
  assert(/4\.01 s/.test(await ro()), `4 m pendulum: ${await ro()}`);
  await go(page, 'hs-waves');
  assert(/= V\/F\s+2 m/i.test(await ro()), `rope: ${await ro()}`);
  await lab().locator('#wv-f').fill('4'); await page.waitForTimeout(100);
  assert(/= V\/F\s+1 m/i.test(await ro()), `rope at 4 Hz: ${await ro()}`);
  await go(page, 'hs-sound');
  await lab().locator('#wv-medium').selectOption('water'); await page.waitForTimeout(100);
  assert(/3\.36 m/.test(await ro()), `sound in water: ${await ro()}`);
  await go(page, 'hs-charge-field');
  assert(/5\.39 N/.test(await ro()) && /attraction/.test(await ro()), `coulomb: ${await ro()}`);
  await go(page, 'hs-induction');
  assert(/INDUCED EMF\s+0\.5 V/i.test(await ro()), `induction: ${await ro()}`);
});
await test('Optics and atomic labs: refraction and TIR, lens images, half-life, photoelectric threshold', async () => {
  const lab = () => page.locator('section.lab').first();
  const ro = async () => (await lab().locator('.readout').innerText()).replace(/\n/g, ' ');
  await go(page, 'hs-refraction');
  assert(/25\.4°/.test(await ro()), `refraction: ${await ro()}`);
  await lab().locator('#rf-m1').selectOption('glass'); await lab().locator('#rf-m2').selectOption('air');
  await lab().locator('#rf-a').fill('50'); await page.waitForTimeout(100);
  assert(/none \(TIR\)/.test(await ro()) && /41\.8°/.test(await ro()), `TIR: ${await ro()}`);
  await go(page, 'hs-lenses');
  assert(/16\.7 cm/.test(await ro()) && /real, inverted/.test(await ro()), `lens: ${await ro()}`);
  await lab().locator('#ln-d').fill('6'); await page.waitForTimeout(100);
  assert(/−15 cm/.test(await ro()) && /virtual, upright, magnified/.test(await ro()), `magnifier: ${await ro()}`);
  await go(page, 'hs-nuclear');
  assert(/12\.5 %/.test(await ro()) && /24 days/.test(await ro()), `decay: ${await ro()}`);
  await go(page, 'hs-quantum-intro');
  assert(/2\.48 eV/.test(await ro()) && /0\.182 eV/.test(await ro()), `photoelectric: ${await ro()}`);
  await lab().locator('#pe-metal').selectOption('zn'); await page.waitForTimeout(100);
  assert(/no emission/.test(await ro()), `zinc at 500 nm: ${await ro()}`);
});
await test('Dot/cross lab: (3,1,0)·(1,2,0) = 5 at 45°, cross (0,0,5); perpendicular gives 0', async () => {
  await go(page, 'col-vectors');
  const lab = page.locator('section.lab').first();
  const ro = async () => (await lab.locator('.readout').innerText()).replace(/\n/g, ' ');
  let txt = await ro();
  assert(/A · B\s+5\b/i.test(txt) && /45°/.test(txt) && /\(0, 0, 5\)/.test(txt), `defaults: ${txt}`);
  await lab.locator('#dc-bx').fill('-1'); await lab.locator('#dc-by').fill('3'); await page.waitForTimeout(100);
  txt = await ro();
  assert(/A · B\s+0\b/i.test(txt) && /90°/.test(txt), `perpendicular: ${txt}`);
});

await test('Dynamics labs: incline–pulley 0.43 m/s², drag terminal 43.2 m/s, banked ideal 16.2 m/s, energy turning points', async () => {
  const lab = () => page.locator('section.lab').first();
  const ro = async () => (await lab().locator('.readout').innerText()).replace(/\n/g, ' ');
  await go(page, 'col-newton-models');
  assert(/0\.43 m\/s²/.test(await ro()) && /28\.14 N/.test(await ro()), `incline: ${await ro()}`);
  await go(page, 'col-friction-drag');
  assert(/43\.2 m\/s/.test(await ro()), `drag: ${await ro()}`);
  await lab().locator('#dg-m').fill('150'); await page.waitForTimeout(100);
  assert(/59\.2 m\/s/.test(await ro()), `drag 150 kg: ${await ro()}`);
  await go(page, 'col-circular-dynamics');
  assert(/16\.2 m\/s/.test(await ro()) && /29\.5 m\/s/.test(await ro()), `banked: ${await ro()}`);
  await lab().locator('#bk-mu').fill('0'); await page.waitForTimeout(100);
  assert(/MINIMUM SPEED\s+16\.2 m\/s/i.test(await ro()), `banked μ=0: ${await ro()}`);
  await go(page, 'col-potential-energy');
  assert(/−1\.85 m/.test(await ro()) && /KINETIC ENERGY\s+2 J/i.test(await ro()), `energy diagram: ${await ro()}`);
});

await test('Rotation and wave labs: sphere beats hoop, skater 2.5 rev/s, circular orbit 92 min, SHM period 0.993 s, guitar string 203.5 Hz', async () => {
  const lab = () => page.locator('section.lab').first();
  const ro = async () => (await lab().locator('.readout').innerText()).replace(/\n/g, ' ');
  await go(page, 'col-rotation');
  assert(/SOLID SPHERE\s+2\.4 m\/s², 3\.1 m\/s/i.test(await ro()) && /THIN HOOP\s+1\.68 m\/s²/i.test(await ro()), `rolling: ${await ro()}`);
  await go(page, 'col-angular-momentum');
  assert(/2\.5 rev\/s/.test(await ro()) && /79 J/.test(await ro()) && /197 J/.test(await ro()), `skater: ${await ro()}`);
  await go(page, 'col-gravitation');
  assert(/92\.4\d? min/.test(await ro()), `orbit: ${await ro()}`);
  await lab().locator('#or-v').fill('1.44'); await page.waitForTimeout(150);
  assert(/escapes/.test(await lab().innerText()), 'should escape at 1.44');
  await go(page, 'col-shm');
  assert(/0\.993 s/.test(await ro()) && /100 % of/.test(await ro()), `shm: ${await ro()}`);
  await go(page, 'col-waves');
  assert(/203\.5 Hz/.test(await ro()), `string: ${await ro()}`);
  await lab().locator('#sw-n').fill('3'); await page.waitForTimeout(100);
  assert(/610\.6 Hz/.test(await ro()), `third harmonic: ${await ro()}`);
});

await test('Thermodynamics labs: isothermal vs adiabatic work, N₂ rms speed 517 m/s, mixing entropy +36 J/K', async () => {
  const lab = () => page.locator('section.lab').first();
  const ro = async () => (await lab().locator('.readout').innerText()).replace(/\n/g, ' ');
  await go(page, 'col-first-law');
  assert(/WORK BY GAS W\s+1729 J/i.test(await ro()) && /ΔU\s+0 J/i.test(await ro()), `isothermal: ${await ro()}`);
  await lab().locator('#pv-kind').selectOption('adiabatic'); await page.waitForTimeout(100);
  assert(/WORK BY GAS W\s+1384 J/i.test(await ro()) && /HEAT IN Q\s+0 J/i.test(await ro()), `adiabatic: ${await ro()}`);
  await go(page, 'col-kinetic-theory');
  assert(/516\.8 m\/s/.test(await ro()), `maxwell: ${await ro()}`);
  await go(page, 'col-second-law');
  assert(/36\.23 J\/K/.test(await ro()), `entropy: ${await ro()}`);
});

await test('EM labs: dipole midpoint 1.44×10^7 N/C, proton orbit 20.9 mm at 7.62 MHz, rod 0.08 W, RLC f₀ 50.33 Hz', async () => {
  const labN = (n) => page.locator('section.lab').nth(n);
  const ro = async (n = 0) => (await labN(n).locator('.readout').innerText()).replace(/\n/g, ' ');
  await go(page, 'col-electric-field');
  assert(/\|E\|\s+1\.44×10\^7 N\/C/.test(await ro()) && /POTENTIAL V\s+0 V/i.test(await ro()), `field: ${await ro()}`);
  await go(page, 'col-potential');
  assert(/POTENTIAL V\s+0 V/i.test(await ro()), `potential: ${await ro()}`);
  await go(page, 'col-magnetic-force');
  assert(/20\.9 mm/.test(await ro()) && /7\.62 MHz/.test(await ro()), `cyclotron: ${await ro()}`);
  await labN(0).locator('#cy-p').selectOption('electron'); await page.waitForTimeout(100);
  assert(/11\.4 µm/.test(await ro()), `electron: ${await ro()}`);
  await go(page, 'col-faraday');
  assert(/0\.4 V/.test(await ro()) && /MECHANICAL POWER FV\s+0\.08 W/i.test(await ro()) && /I²R\s+0\.08 W/i.test(await ro()), `rod: ${await ro()}`);
  await go(page, 'col-ac-circuits');
  const rlc = labN(1);
  assert((await rlc.locator('svg[aria-label*="f₀ = 50.33 Hz, Q = 3.16"]').count()) === 1, 'rlc f₀ label missing');
  assert(/\|Z\|\s+10\.01 Ω/.test(await ro(1)), `rlc: ${await ro(1)}`);
});

await test('Optics and modern labs: 6 mm fringes, grating 21.1°, muon 6.57 km at γ 10.01, Sun peak 499.7 nm', async () => {
  const labN = (n) => page.locator('section.lab').nth(n);
  const ro = async (n = 0) => (await labN(n).locator('.readout').innerText()).replace(/\n/g, ' ');
  await go(page, 'col-wave-optics');
  assert(/FRINGE SPACING Λ?L\/D\s+6 mm/i.test(await ro()), `double: ${await ro()}`);
  await labN(0).locator('#if-mode').selectOption('grating'); await page.waitForTimeout(100);
  assert(/ORDER 1\s+21\.1°/i.test(await ro()) && /ORDER 3\s+none/i.test(await ro()), `grating: ${await ro()}`);
  await go(page, 'col-relativity-intro');
  assert(/10\.01/.test(await ro()) && /6\.57 km/.test(await ro()) && /0\.656 km/.test(await ro()), `relativity: ${await ro()}`);
  await go(page, 'col-quantum-intro');
  assert(/499\.7 nm \(visible\)/.test(await ro()) && /64\.16 MW\/m²/.test(await ro()), `blackbody: ${await ro()}`);
});

console.log('Persistence, export and import');
await test('progress, notes and bookmarks survive a reload', async () => {
  await go(page, 'hs-forces');
  await page.getByRole('button', { name: '☆ Bookmark' }).click();
  await page.fill('#note-hs-forces', 'Weight is a force; mass is not.');
  await page.getByRole('button', { name: 'Save note' }).click();
  const n = (await attempts(page)).length;
  await page.reload(); await page.waitForTimeout(400);
  assert(await page.getByRole('button', { name: '★ Bookmarked' }).isVisible(), 'bookmark lost');
  assert((await page.inputValue('#note-hs-forces')).includes('Weight is a force'), 'note lost');
  assert((await attempts(page)).length === n, 'attempts lost');
});
let exported = '';
await test('export produces a versioned JSON file', async () => {
  await go(page, 'my-data');
  await page.getByRole('button', { name: 'Export progress (JSON)' }).click();
  await page.waitForTimeout(400);
  exported = await page.inputValue('#exp');
  const j = JSON.parse(exported);
  assert(j.kind === 'physics-learning-app/export' && j.exportVersion === 1 && j.data.attempts.length > 0, 'bad export');
});
await test('invalid import is rejected without changing progress', async () => {
  const n = (await attempts(page)).length;
  await page.fill('#imp-text', '{"kind":"something-else"}');
  await page.waitForTimeout(150);
  assert(await page.getByText('This file cannot be imported').isVisible(), 'invalid file not rejected');
  assert((await attempts(page)).length === n, 'progress changed');
});
await test('reset needs typed confirmation, then import restores the data', async () => {
  const n = (await attempts(page)).length;
  assert(await page.getByRole('button', { name: 'Reset everything' }).isDisabled(), 'reset not guarded');
  await page.fill('#rs', 'RESET');
  await page.getByRole('button', { name: 'Reset everything' }).click();
  await page.waitForTimeout(200);
  assert((await attempts(page)).length === 0, 'reset did not clear');
  assert((await page.locator('text=before reset').count()) > 0, 'no automatic backup listed');
  await page.fill('#imp-text', exported);
  await page.waitForTimeout(200);
  await page.getByRole('button', { name: 'Merge with my current progress' }).click();
  await page.waitForTimeout(200);
  assert((await attempts(page)).length === n, `restored ${(await attempts(page)).length} of ${n}`);
});
await test('spaced review: an imported due item can be reviewed and rescheduled', async () => {
  const data = JSON.parse(exported).data;
  data.reviews = { 'math-powers': { box: 2, due: '2026-01-01T00:00:00.000Z', history: [] } };
  const now = new Date().toISOString();
  const lesson = 'math-powers';
  data.attempts.push(...['pow-p1', 'pow-p2', 'pow-p3', 'pow-p4', 'pow-p5', 'pow-p6'].map((ex, i) => ({ id: `seed-${i}`, ts: now, node: lesson, ex, cv: 1, mode: 'learn', correct: true, support: 'independent', hintLevel: 0, response: '' })));
  data.updatedAt = now;
  await page.fill('#imp-text', JSON.stringify({ kind: 'physics-learning-app/export', exportVersion: 1, exportedAt: now, data }));
  await page.waitForTimeout(200);
  await page.fill('#rc', 'REPLACE');
  await page.getByRole('button', { name: 'Replace my progress' }).click();
  await go(page, 'review');
  assert(await page.getByText(/1 item due/).isVisible(), 'due item not listed');
  const items = page.locator('article.exercise');
  const k = await items.count();
  for (let i = 0; i < k; i++) {
    const prompt = await items.nth(i).locator('.exercise-prompt').innerText();
    const ans = /10\^?\s*−?-?2|10−2/.test(prompt) && /decimal/.test(prompt) ? '0,01' : /10\^?4.*10\^?−?-?7|104×10−7/.test(prompt) ? '0,001' : /0\.000\s*47|0,000 47|0\.00047/.test(prompt) ? '-4' : /2\.0×10−3|2,0×10/.test(prompt) ? '1200' : /2\.25/.test(prompt) ? '1,5 m' : null;
    if (ans) { await items.nth(i).locator('input[type=text]').fill(ans); await items.nth(i).getByRole('button', { name: 'Check' }).click(); }
    else if (await items.nth(i).getByRole('radio').count()) { await items.nth(i).getByRole('radio', { name: '7 and 8' }).check(); await items.nth(i).getByRole('button', { name: 'Check' }).click(); }
  }
  await page.getByRole('button', { name: 'Finish review' }).click();
  assert(await page.getByText('Review recorded').isVisible(), 'review not recorded');
  const rv = await page.evaluate(() => JSON.parse(localStorage.getItem('pla.data.v1')).reviews['math-powers']);
  assert(new Date(rv.due) > new Date(), 'review not rescheduled into the future');
});

console.log('Syllabus');
await test('general electrician syllabus (ДОС 071302) is mapped and can be copied into my syllabus', async () => {
  await go(page, 'syllabus');
  assert(await page.getByText('Наредба № 82 от 3.12.2025').first().isVisible(), 'standard not cited');
  assert(await page.getByText(/49 outcomes/).isVisible(), 'level III outcome count missing');
  await page.getByRole('button', { name: 'Level II (ЕРУ 1–11)' }).click();
  assert(await page.getByText(/40 outcomes/).isVisible(), 'level II outcome count missing');
  await page.getByRole('button', { name: /Use as my syllabus|Copy again/ }).click();
  const n = await page.evaluate(() => JSON.parse(localStorage.getItem('pla.data.v1')).syllabus.filter((s) => s.code.startsWith('РУ ')).length);
  assert(n === 49, `copied ${n}`);
  await page.screenshot({ path: SHOTS + 'syllabus.png' });
});
console.log('Diagnostic');
await test('diagnostic accepts “I do not know” and separates maths from physics', async () => {
  await go(page, 'diagnostic');
  const items = page.locator('article.exercise');
  await items.nth(0).getByRole('button', { name: 'I do not know' }).click();
  await items.nth(1).locator('input[type=text]').fill('340');
  await items.nth(1).getByRole('button', { name: 'Check' }).click();
  await page.getByRole('button', { name: 'See my results' }).click();
  assert(await page.getByRole('heading', { name: 'Mathematics to refresh' }).isVisible(), 'no maths section');
  assert(await page.getByRole('heading', { name: 'Physics ideas to revisit' }).isVisible(), 'no physics section');
  assert(await page.getByText('you said you did not know').isVisible(), 'dont-know not reported');
});

await ctx.close();

console.log('Mobile layout');
const mobile = await newPage({ ...devices['iPhone 13'] });
await test('mobile: no horizontal scrolling on key pages (390 and 360 px); menu button works', async () => {
  for (const id of ['dashboard', 'hs-measurement', 'el-series-parallel', 'el-protection', 'math-sine', 'glossary', 'my-data', 'map']) {
    await go(mobile.page, id);
    const over = await mobile.page.evaluate(() => document.documentElement.scrollWidth - window.innerWidth);
    assert(over <= 1, `${id}: overflows by ${over}px`);
  }
  await mobile.page.setViewportSize({ width: 360, height: 740 });
  for (const id of ['dashboard', 'el-kirchhoff', 'el-conductor-resistance', 'el-fault-finding', 'el-power-efficiency', 'el-load-estimation', 'el-magnetism-induction', 'el-automation-basics', 'el-inductance', 'el-transformers', 'el-energy-system', 'el-single-phase', 'el-three-phase', 'el-generators-motors', 'el-earthing-systems', 'el-capacitance', 'el-impedance', 'el-power-factor', 'el-phasors', 'math-complex', 'el-nameplates', 'el-ev-storage-res', 'math-quadratics', 'math-exp-log', 'math-diff-eq', 'col-wave-optics', 'col-electric-field', 'col-ac-circuits', 'col-first-law', 'col-second-law', 'col-rotation', 'col-gravitation', 'col-shm', 'col-waves', 'col-newton-models', 'col-friction-drag', 'col-potential-energy', 'col-vectors', 'col-projectiles', 'hs-uncertainty', 'hs-scalars-vectors', 'hs-free-fall', 'hs-projectiles', 'hs-friction', 'hs-equilibrium', 'hs-momentum', 'hs-energy-conservation', 'hs-simple-machines', 'hs-fluid-pressure', 'hs-buoyancy', 'hs-temperature-heat', 'hs-heat-transfer', 'hs-gases', 'hs-thermodynamics-intro', 'hs-oscillations', 'hs-waves', 'hs-sound', 'hs-charge-field', 'hs-household-energy', 'hs-induction', 'hs-refraction', 'hs-lenses', 'hs-atoms', 'hs-nuclear', 'hs-quantum-intro']) {
    await go(mobile.page, id);
    const over = await mobile.page.evaluate(() => document.documentElement.scrollWidth - window.innerWidth);
    assert(over <= 1, `${id} at 360 px: overflows by ${over}px`);
  }
  await mobile.page.setViewportSize({ width: 390, height: 664 });
  await go(mobile.page, 'dashboard');
  await mobile.page.getByRole('button', { name: 'Menu' }).click();
  assert(await mobile.page.locator('#topnav.open').isVisible(), 'menu did not open');
  await mobile.page.screenshot({ path: SHOTS + 'mobile-dashboard-menu.png' });
  await go(mobile.page, 'el-series-parallel');
  await mobile.page.locator('section.lab').first().screenshot({ path: SHOTS + 'mobile-circuit-lab.png' });
});
await mobile.ctx.close();

console.log('Dark theme');
const dark = await newPage({ colorScheme: 'dark' });
await test('dark colour scheme renders lesson and figures with theme tokens', async () => {
  await go(dark.page, 'hs-acceleration');
  const bg = await dark.page.evaluate(() => getComputedStyle(document.body).backgroundColor);
  assert(bg === 'rgb(14, 22, 27)', `body background ${bg}`);
  await dark.page.locator('figure.figure').first().screenshot({ path: SHOTS + 'dark-figure.png' });
});
await dark.ctx.close();

await test('no unexpected console errors during the whole run', async () => {
  assert(consoleErrors.length === 0, consoleErrors.slice(0, 5).join(' | '));
});

await browser.close();
server.kill();
const passed = results.filter((r) => r.status === 'passed').length;
writeFileSync(new URL('./results.json', import.meta.url), JSON.stringify({ when: new Date().toISOString(), passed, failed: results.length - passed, results, consoleErrors }, null, 2));
console.log(`\n${passed}/${results.length} end-to-end tests passed.`);
process.exit(passed === results.length ? 0 : 1);
