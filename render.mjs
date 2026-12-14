// Renders every screen in src/screen.html to png/ via headless Chrome (CDP). Usage: node render.mjs [filter]
import { spawn } from 'node:child_process';
import { writeFileSync, mkdirSync, mkdtempSync } from 'node:fs';
import { join, dirname } from 'node:path';
import { tmpdir } from 'node:os';
import { fileURLToPath, pathToFileURL } from 'node:url';

const here = dirname(fileURLToPath(import.meta.url));
const page = pathToFileURL(join(here, 'src', 'screen.html')).href;
const out = join(here, 'png'); mkdirSync(out, { recursive: true });
const filter = process.argv[2] || '';
const CHROME = 'C:/Program Files/Google/Chrome/Application/chrome.exe';
const port = 9333;
const chrome = spawn(CHROME, ['--headless=new', `--remote-debugging-port=${port}`, `--user-data-dir=${mkdtempSync(join(tmpdir(), 'prp-'))}`, '--hide-scrollbars', '--no-first-run', 'about:blank'], { stdio: 'ignore' });
const sleep = ms => new Promise(r => setTimeout(r, ms));
let target;
for (let i = 0; i < 50 && !target; i++) { try { const l = await (await fetch(`http://127.0.0.1:${port}/json/list`)).json(); target = l.find(t => t.type === 'page'); } catch { } if (!target) await sleep(200); }
const ws = new WebSocket(target.webSocketDebuggerUrl);
await new Promise(r => ws.addEventListener('open', r));
let id = 0; const pend = new Map(); const waiters = [];
ws.addEventListener('message', e => { const m = JSON.parse(e.data); if (m.id && pend.has(m.id)) { pend.get(m.id)(m); pend.delete(m.id); } else if (m.method) waiters.filter(w => w.ev === m.method).forEach(w => { w.r(m); waiters.splice(waiters.indexOf(w), 1); }); });
const send = (method, params = {}) => new Promise(r => { const i = ++id; pend.set(i, r); ws.send(JSON.stringify({ id: i, method, params })); });
const once = ev => new Promise(r => waiters.push({ ev, r }));
const evalJS = async expr => (await send('Runtime.evaluate', { expression: expr, awaitPromise: true, returnByValue: true })).result?.result?.value;
await send('Page.enable');
const go = async url => { const l = once('Page.loadEventFired'); await send('Page.navigate', { url }); await l; await evalJS('document.fonts.ready.then(()=>1)'); await sleep(150); };
await send('Emulation.setDeviceMetricsOverride', { width: 1440, height: 900, deviceScaleFactor: 1, mobile: false });
await go(page);
const list = await evalJS('Object.entries(S).map(([k,v])=>({k,w:v.w,h:v.h||0,dsf:v.dsf||1}))');
let n = 0;
for (const s of list) {
  if (filter && !s.k.includes(filter)) continue;
  await send('Emulation.setDeviceMetricsOverride', { width: s.w, height: s.h || 900, deviceScaleFactor: s.dsf, mobile: false });
  await go(`${page}?s=${s.k}`);
  const h = s.h || await evalJS('Math.ceil(document.body.getBoundingClientRect().height)');
  await send('Emulation.setDeviceMetricsOverride', { width: s.w, height: h, deviceScaleFactor: s.dsf, mobile: false });
  await sleep(100);
  const shot = await send('Page.captureScreenshot', { format: 'png', clip: { x: 0, y: 0, width: s.w, height: h, scale: 1 }, captureBeyondViewport: true });
  writeFileSync(join(out, `${s.k}.png`), Buffer.from(shot.result.data, 'base64'));
  console.log(`${s.k}.png  ${s.w}x${h} @${s.dsf}x`); n++;
}
ws.close(); chrome.kill();
console.log(`done: ${n} images`);
