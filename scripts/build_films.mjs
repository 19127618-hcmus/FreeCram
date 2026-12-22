// Turn personalization/films/films.html into the videos in quiz-app/learn/media/.
//   node scripts/build_films.mjs            all films, both languages
//   node scripts/build_films.mjs how vi     one film
// Needs Node 22+, ffmpeg and Google Chrome (CHROME=/path/to/chrome if it is somewhere else).
import { spawn } from 'node:child_process';
import { mkdirSync, mkdtempSync, rmSync, writeFileSync } from 'node:fs';
import { tmpdir } from 'node:os';
import { join } from 'node:path';
import { fileURLToPath, pathToFileURL } from 'node:url';

const POSTER = { how: 2.6, points: 2.6, pick: 2.6, who: 2.6 }; // second shown before the film is started
const FPS = 30, ROOT = fileURLToPath(new URL('..', import.meta.url)), OUT = join(ROOT, 'quiz-app/learn/media');
const CHROME = process.env.CHROME || '/Applications/Google Chrome.app/Contents/MacOS/Google Chrome';
const [only, onlyLang] = process.argv.slice(2);
mkdirSync(OUT, { recursive: true });

const profile = mkdtempSync(join(tmpdir(), 'films-'));
const chrome = spawn(CHROME, ['--headless=new', '--remote-debugging-port=0', `--user-data-dir=${profile}`, '--hide-scrollbars', '--no-first-run', 'about:blank'], { stdio: ['ignore', 'ignore', 'pipe'] });
const port = await new Promise((ok, no) => { chrome.stderr.on('data', d => { const m = String(d).match(/ws:\/\/[^:]+:(\d+)/); if (m) ok(m[1]); }); chrome.on('error', no); chrome.on('exit', () => no(new Error('Chrome did not start'))); });

async function openPage(url) {
  const tab = await (await fetch(`http://127.0.0.1:${port}/json/new?about:blank`, { method: 'PUT' })).json();
  const ws = new WebSocket(tab.webSocketDebuggerUrl), waiting = new Map(); let id = 0;
  await new Promise(ok => ws.onopen = ok);
  ws.onmessage = m => { const d = JSON.parse(m.data); if (waiting.has(d.id)) { const [ok, no] = waiting.get(d.id); waiting.delete(d.id); d.error ? no(new Error(d.error.message)) : ok(d.result); } };
  const send = (method, params = {}) => new Promise((ok, no) => { waiting.set(++id, [ok, no]); ws.send(JSON.stringify({ id, method, params })); });
  const run = async expression => { const r = await send('Runtime.evaluate', { expression, awaitPromise: true, returnByValue: true }); if (r.exceptionDetails) throw new Error(r.exceptionDetails.exception?.description || 'page error'); return r.result.value; };
  await send('Emulation.setDeviceMetricsOverride', { width: 1200, height: 900, deviceScaleFactor: 1, mobile: false });
  await send('Page.navigate', { url });
  for (let i = 0; !(await run('document.readyState === "complete" && !!window.film').catch(() => false)); i++) { if (i > 100) throw new Error('film did not load'); await new Promise(r => setTimeout(r, 100)); }
  await run('film.seek(1), Promise.all(["500", "700"].map(w => document.fonts.load(w + " 40px \\"Be Vietnam Pro\\"", "Aạ"))).then(f => { if (!f.every(x => x.length)) throw new Error("font did not load"); })');
  const shot = async t => { await run(`film.seek(${t})`); return Buffer.from((await send('Page.captureScreenshot', { format: 'jpeg', quality: 95 })).data, 'base64'); };
  return { run, shot, close: () => send('Page.close').catch(() => {}) };
}

async function make(name, lang) {
  const page = await openPage(`${pathToFileURL(join(ROOT, 'personalization/films/films.html'))}?render&film=${name}&lang=${lang}`);
  const total = await page.run('film.total'), file = join(OUT, `${name}-${lang}`);
  writeFileSync(file + '.jpg', await page.shot(POSTER[name]));
  const ff = spawn('ffmpeg', ['-y', '-loglevel', 'error', '-f', 'image2pipe', '-framerate', String(FPS), '-c:v', 'mjpeg', '-i', '-', '-vf', 'scale=out_color_matrix=bt709:out_range=tv,format=yuv420p', '-colorspace', 'bt709', '-color_primaries', 'bt709', '-color_trc', 'bt709', '-c:v', 'libx264', '-preset', 'slow', '-tune', 'animation', '-crf', '23', '-movflags', '+faststart', file + '.mp4'], { stdio: ['pipe', 'inherit', 'inherit'] });
  const done = new Promise((ok, no) => ff.on('exit', c => c ? no(new Error('ffmpeg failed')) : ok()));
  for (let i = 0; i < Math.round(total * FPS); i++) if (!ff.stdin.write(await page.shot(i / FPS))) await new Promise(r => ff.stdin.once('drain', r));
  ff.stdin.end(); await done; await page.close();
  console.log(`wrote ${name}-${lang}.mp4 (${total.toFixed(1)} s)`);
}

try {
  for (const name of Object.keys(POSTER)) if (!only || only === name)
    await Promise.all(['vi', 'en'].filter(l => !onlyLang || l === onlyLang).map(l => make(name, l)));
} finally {
  chrome.removeAllListeners('exit'); chrome.kill(); await new Promise(r => setTimeout(r, 500)); rmSync(profile, { recursive: true, force: true, maxRetries: 5 });
}
