// The on-device model exactly as a learner gets it: loaded by js/core/localai.js in a blank Chrome profile, offered on a local
// port so that partner_eval.mjs can question it. A model that does well in another runner can still fail here (8 December 2026:
// Qwen3.5-9B passed French under llama.cpp, while its browser build answered with invented words).
//   node scripts/report/browser_model.mjs <WebLLM model id> <profile dir> [port 8097] [app URL http://localhost:5173]
import { spawn } from 'node:child_process';
import { createServer } from 'node:http';
const [model, profile, port = '8097', app = 'http://localhost:5173'] = process.argv.slice(2), debug = +port + 1000, wait = ms => new Promise(r => setTimeout(r, ms));
const chrome = spawn(process.env.CHROME || 'C:/Program Files/Google/Chrome/Application/chrome.exe', [...(process.env.CHROME_FLAGS || '--headless=new --enable-unsafe-webgpu').split(' ').filter(Boolean), '--no-first-run', '--no-default-browser-check', '--disable-sync', '--disable-extensions', '--disable-background-timer-throttling', '--disable-renderer-backgrounding', `--remote-debugging-port=${debug}`, `--user-data-dir=${profile}`, `${app}/manifest.webmanifest`], { stdio: 'ignore' });
const stop = () => { spawn('taskkill', ['/PID', String(chrome.pid), '/T', '/F']); setTimeout(() => process.exit(0), 1500); };
process.on('SIGINT', stop);
let tab; for (let i = 0; i < 60 && !tab; i++) { await wait(1000); tab = await fetch(`http://127.0.0.1:${debug}/json`).then(r => r.json()).then(l => l.find(x => x.type === 'page' && x.url.startsWith(app))).catch(() => null); }
const ws = new WebSocket(tab.webSocketDebuggerUrl); await new Promise(r => { ws.onopen = r; });
let n = 0; const open = new Map(); ws.onmessage = m => { const d = JSON.parse(m.data); open.get(d.id)?.(d.result); open.delete(d.id); };
const run = code => new Promise((ok, no) => { open.set(++n, r => (r?.exceptionDetails ? no(new Error(r.exceptionDetails.exception?.description || r.exceptionDetails.text)) : ok(r?.result?.value))); ws.send(JSON.stringify({ id: n, method: 'Runtime.evaluate', params: { expression: `(async()=>{${code}})()`, awaitPromise: true, returnByValue: true } })); });
for (let i = 0; !(await run('return location.origin').catch(() => '')).startsWith(app); i++) { if (i > 20) { console.log('the app is not reachable'); stop(); } await wait(1000); }
await run(`window.L=await import('/js/core/localai.js?x='+Date.now());window.T={};L.loadLocal(${JSON.stringify(model)},p=>{T.p=p.text}).then(()=>{T.ready=1}).catch(e=>{T.err=String(e)})`);
for (let i = 0, last = ''; ; i++) { await wait(5000); const s = JSON.parse(await run('return JSON.stringify(T)')); if (i % 24 === 0 && s.p !== last) console.log((last = s.p)?.slice(0, 70)); if (s.err) { console.log(s.err); stop(); await wait(9e9); } if (s.ready) break; }
createServer(async (q, r) => {
  if (q.url === '/health') return r.end('{"status":"ok"}');
  if (q.url === '/stop') { r.end('ok'); return stop(); }
  let b = ''; for await (const c of q) b += c;
  try { const { messages, max_tokens } = JSON.parse(b), a = JSON.parse(await run(`return JSON.stringify(await L.askLocal({model:${JSON.stringify(model)},system:${JSON.stringify(messages[0].content)},messages:${JSON.stringify(messages.slice(1))},maxTokens:${max_tokens}}))`)); r.end(JSON.stringify({ choices: [{ message: { content: a.text } }] })); }
  catch (e) { r.statusCode = 500; r.end(JSON.stringify({ error: String(e) })); }
}).listen(+port, '127.0.0.1', () => console.log('READY', model));
