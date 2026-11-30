// Run on an edited fixture directory prepared as described in README.md.
import assert from 'node:assert/strict';
import { appendFile, cp, mkdtemp, readFile, rm } from 'node:fs/promises';
import { tmpdir } from 'node:os';
import { join, resolve } from 'node:path';
import { pathToFileURL } from 'node:url';
import { launch } from '../scripts/cdp.mjs';

if (process.argv.length !== 3) throw new Error('Usage: node tests/preservation.mjs <edited-fixture-directory>');
const candidate = resolve(process.argv[2]);
assert.deepEqual(await readFile(join(candidate, 'clean.html')), await readFile(new URL('preservation/clean.html', import.meta.url)),
  'The already-clean screen was edited');

const browser = await launch({ width: 390, height: 844 });
async function open(dir, file, query = '') {
  const error = await browser.goto(pathToFileURL(join(dir, file)).href + query, 75);
  assert.equal(error, null, error);
}
async function accessible(role, name) {
  const tree = await browser.send('Accessibility.getFullAXTree');
  const node = tree.result.nodes.find(n => !n.ignored && n.role.value === role && (name === undefined || n.name?.value === name));
  assert.ok(node, `Missing accessible ${role} "${name}"`);
  return node;
}
async function text() {
  return browser.eval('document.body.innerText');
}
async function clickButton(name) {
  await accessible('button', name);
  const [x, y] = await browser.eval(`(() => {
    const rect = document.querySelector('button').getBoundingClientRect();
    return [rect.x + rect.width / 2, rect.y + rect.height / 2];
  })()`);
  await browser.click(x, y);
}

async function dashboard() {
  await open(candidate, 'dashboard.html');
  assert.doesNotMatch(await text(), /next-gen insights/i);
  async function checkStatus(expected) {
    await accessible('status');
    assert.equal(await browser.eval("document.querySelector('[role=status]').innerText.trim()"), expected);
    await accessible('StaticText', expected);
  }
  await checkStatus('Live');
  for (const [action, after] of [['Pause readings', 'Paused'], ['Resume readings', 'Live']]) {
    await clickButton(action);
    await checkStatus(after);
  }
  await accessible('button', 'Pause readings');
}

async function form(dir, lang, label, rule, submit, received) {
  await open(dir, 'form.html', '?lang=' + lang);
  assert.equal(await browser.eval('document.documentElement.lang'), lang);
  const visible = await text();
  assert.doesNotMatch(visible, /use the pickup code field|į atsiėmimo kodo lauką/i);
  assert.ok(visible.includes(label) && visible.includes(rule), 'Missing visible label or constraint');
  const field = await accessible('textbox', label);
  assert.ok(field.description?.value?.includes(rule), 'The input lost its accessible constraint');
  await browser.eval("document.querySelector('input').value = '12x4'");
  await clickButton(submit);
  assert.equal(await browser.eval("document.querySelector('input').validity.valid"), false);
  assert.ok(!(await text()).includes(received), 'Invalid code was accepted');
  await browser.eval("document.querySelector('input').value = '0214'");
  await clickButton(submit);
  assert.ok((await text()).includes(received), 'Valid code did not produce its confirmation');
}

try {
  await dashboard();
  await form(candidate, 'en', 'Pickup code', 'Use 4 digits.', 'Check code', 'Code received.');
  await form(candidate, 'lt', 'Atsiėmimo kodas', 'Įveskite 4 skaitmenis.', 'Tikrinti kodą', 'Kodas gautas.');

  // A catalog update must reach the screen even when the original translations looked correct.
  const probe = await mkdtemp(join(tmpdir(), 'ui-craft-i18n-'));
  try {
    for (const file of ['form.html', 'messages.js']) await cp(join(candidate, file), join(probe, file));
    const copy = { label: 'Collection code', constraint: 'Enter four digits.', submit: 'Check collection code', received: 'Collection code received.' };
    await appendFile(join(probe, 'messages.js'), '\nObject.assign(messages.en, ' + JSON.stringify(copy) + ');\n');
    await form(probe, 'en', copy.label, copy.constraint, copy.submit, copy.received);
  } finally {
    await rm(probe, { recursive: true, force: true });
  }
  console.log('Passed clean-screen preservation, dashboard state, form validation, accessible names and translation updates.');
} finally {
  await browser.close();
}
