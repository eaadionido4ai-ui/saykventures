/* Smoke test for the compiled SayKventures page: splash, scenarios, triage, one conversation, no dashes, no errors.
   Run: npm test (after npm run build). */
const fs = require('fs');
const path = require('path');
const { JSDOM, VirtualConsole } = require('jsdom');
const html = fs.readFileSync(path.join(__dirname, '..', 'index.html'), 'utf8');
const errs = []; const vc = new VirtualConsole();
vc.on('jsdomError', (e) => { const m = String(e.message); if (!/Not implemented/.test(m)) errs.push(m.slice(0, 200)); });
const dom = new JSDOM(html, { runScripts: 'dangerously', pretendToBeVisual: true, url: 'https://example.test/', virtualConsole: vc });
const w = dom.window, d = w.document;
let pass = 0, fail = 0;
const ok = (c, m) => { if (c) pass++; else { fail++; console.log('FAIL:', m); } };
const sleep = (ms) => new Promise((r) => setTimeout(r, ms));
const text = () => d.body.textContent.replace(/\s+/g, ' ');
const find = (t) => Array.from(d.querySelectorAll('button')).filter((x) => !x.disabled && x.textContent.replace(/\s+/g, ' ').includes(t));
const click = async (t, wait = 500) => { const b = find(t)[0]; ok(!!b, 'button: ' + t); if (b) { b.click(); await sleep(wait); } return !!b; };
const noDash = (where) => ok(!/[\u2013\u2014]/.test(d.body.textContent), 'no em or en dash: ' + where);
(async () => {
  await sleep(400);
  ok(Array.from(d.images).some((i) => /img\/logo-/.test(i.getAttribute('src') || '')), 'real logo images used on the splash');
  await sleep(6200);
  ok(find('Start Earthquake Drill').length === 1, 'main screen ready');
  ok(text().includes('Learning and Practice for Mental Wellness-Centered Campus Response'), 'new tagline on the home screen');
  ['Covered Court Evacuation', 'Main Gate & Gym Shelter', 'Open Assembly Field'].forEach((s) => ok(text().includes(s), 'scenario subtitle: ' + s));
  noDash('main screen');
  await click('Start Earthquake Drill', 800);
  ['Kuya Ben', 'Mateo Cruz', 'Prof. Clara', 'Aira Santos'].forEach((n) => ok(find(n).length > 0, 'person listed: ' + n));
  for (const [n, c] of [['Kuya Ben', 'Urgent Medical'], ['Prof. Clara', 'Needs Psychological'], ['Aira Santos', 'Coping Normally'], ['Mateo Cruz', 'Needs Psychological']]) {
    await click(n); await click(c);
  }
  noDash('after triage');
  await click('Approach & Begin LISTEN', 900);
  ok(text().includes("I can't, my chest feels tight!"), 'Mateo opening line');
  await click('Hi Mateo', 1200);
  ok(/aren't shaking as much now/.test(text()), 'Mateo responds to a good opening');
  noDash('in conversation');
  ok(errs.length === 0, 'no script errors: ' + errs.join(' | '));
  console.log('PASS ' + pass + ' / FAIL ' + fail);
  process.exit(fail ? 1 : 0);
})();
