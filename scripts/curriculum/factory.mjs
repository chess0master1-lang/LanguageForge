// Curriculum factory driver (docs/MISSION.md): brief → authoring agent (Codex CLI) → attestation gate → install.
// Usage: node scripts/curriculum/factory.mjs <id,id,...|@file> [--workers 3] [--dir <work dir>] [--no-install] [--retries 1]
// Each course gets <dir>/<id>/PROMPT.md and brief.json (brief.mjs); the agent writes sections.json in that directory
// (sandboxed to it: workspace-write, nothing else is writable); attest.mjs validates and, when it passes, installs the
// block. Results are appended to <dir>/results.jsonl. A failed attestation is retried once with the gate's error list
// appended to the prompt, so the agent can correct unattested strings instead of guessing again.
import { spawn } from 'node:child_process';
import { readFileSync, writeFileSync, existsSync, mkdirSync, appendFileSync } from 'node:fs';
import { resolve } from 'node:path';
const args = process.argv.slice(2);
const opt = (k, d) => { const i = args.indexOf(k); return i >= 0 ? args[i + 1] : d; };
const ids = args[0].startsWith('@') ? readFileSync(args[0].slice(1), 'utf8').split(/\s+/).filter(Boolean) : args[0].split(',');
const WORKERS = +opt('--workers', 3), DIR = resolve(opt('--dir', 'scratch/factory')), RETRIES = +opt('--retries', 1), INSTALL = !args.includes('--no-install');
const TIMEOUT = +opt('--timeout', 25) * 60000;
const BLOCK = opt('--block', null);
const KIND = opt('--kind', 'sections');   // 'culture': culture_brief.mjs → culture.json → culture_attest.mjs   // 'auto' for cell-gap blocks added to courses that already have blocks
const run = (cmd, cargs, { cwd, input, timeout }) => new Promise(res => {
  const p = spawn(cmd, cargs, { cwd, shell: process.platform === 'win32', windowsHide: true });
  let out = '', err = '';
  p.stdout.on('data', d => { out += d; }); p.stderr.on('data', d => { err += d; });
  const t = setTimeout(() => { p.kill(); }, timeout);
  p.on('close', code => { clearTimeout(t); res({ code, out, err }); });
  if (input) p.stdin.end(input); else p.stdin.end();
});
const log = o => { appendFileSync(`${DIR}/results.jsonl`, JSON.stringify({ when: new Date().toISOString(), ...o }) + '\n'); console.log(JSON.stringify(o)); };

async function one(id) {
  const wd = `${DIR}/${id}`;
  mkdirSync(wd, { recursive: true });
  if (KIND === 'culture') return cultureOne(id, wd);
  const b = await run('node', ['scripts/curriculum/brief.mjs', id, wd], { timeout: 180000 });
  if (b.code !== 0) return log({ id, stage: 'brief', ok: false, err: (b.err || b.out).slice(-400) });
  // another agent (for example a Claude subagent) may already have authored a passing block here: do not duplicate it
  if (existsSync(`${wd}/report.json`) && existsSync(`${wd}/sections.json`)) { try { if (JSON.parse(readFileSync(`${wd}/report.json`, 'utf8')).ok) return log({ id, stage: 'skip', ok: true, skipped: 'a passing sections.json already exists' }); } catch { /* re-author */ } }
  const brief = JSON.parse(readFileSync(`${wd}/brief.json`, 'utf8'));
  if (!brief.sections.length) return log({ id, stage: 'brief', ok: true, skipped: 'no B1–C2 gaps measured' });
  let prompt = readFileSync(`${wd}/PROMPT.md`, 'utf8');
  for (let attempt = 0; attempt <= RETRIES; attempt++) {
    const t0 = Date.now();
    const c = await run('codex', ['exec', '--skip-git-repo-check', '--ephemeral', '--color', 'never', '-s', 'workspace-write', '-C', wd, '-o', `${wd}/last.txt`, '-'], { cwd: wd, input: prompt, timeout: TIMEOUT });
    writeFileSync(`${wd}/codex-${attempt}.log`, c.out + '\n' + c.err);
    // bounded failure: a usage limit stops the whole batch (the remaining courses go to another authoring agent)
    if (/usage limit|rate limit|quota exceeded/i.test(c.out + c.err)) { STOP = true; return log({ id, stage: 'author', attempt, ok: false, limit: true, err: 'codex usage limit: batch stopped; resume later or author with Claude subagents' }); }
    if (!existsSync(`${wd}/sections.json`)) { log({ id, stage: 'author', attempt, ok: false, minutes: +((Date.now() - t0) / 60000).toFixed(1), err: (c.err || c.out).slice(-300) }); continue; }
    const a = await run('node', ['scripts/curriculum/attest.mjs', id, `${wd}/sections.json`, ...(INSTALL ? ['--install'] : []), ...(BLOCK ? ['--block', BLOCK] : [])], { timeout: 300000 });
    const report = existsSync(`${wd}/report.json`) ? JSON.parse(readFileSync(`${wd}/report.json`, 'utf8')) : null;
    log({ id, stage: 'attest', attempt, ok: a.code === 0, minutes: +((Date.now() - t0) / 60000).toFixed(1), sections: report?.sections, words: report?.words, attested: report?.attested, errors: report?.errors?.length, installed: a.code === 0 && INSTALL, first: report?.first, summary: a.out.split('\n')[0] });
    if (a.code === 0) return;
    if (attempt < RETRIES && report) prompt += `\n\n## Your previous sections.json was rejected by the gate. Fix these and rewrite the whole file:\n${report.errors.slice(0, 40).map(e => `- ${e}`).join('\n')}\n(Keep everything that was not listed; replace unattested strings with attested sentences from the lists above.)`;
  }
}

async function cultureOne(id, wd) {
  if (existsSync(`${wd}/culture-report.json`)) { try { if (JSON.parse(readFileSync(`${wd}/culture-report.json`, 'utf8')).ok) return log({ id, stage: 'skip', ok: true }); } catch { /* re-author */ } }
  const b = await run('node', ['scripts/curriculum/culture_brief.mjs', id, wd], { timeout: 180000 });
  if (b.code !== 0) return log({ id, stage: 'brief', ok: false, err: (b.err || b.out).slice(-300) });
  let prompt = readFileSync(`${wd}/CULTURE.md`, 'utf8');
  for (let attempt = 0; attempt <= RETRIES; attempt++) {
    const c = await run('codex', ['exec', '--skip-git-repo-check', '--ephemeral', '--color', 'never', '-s', 'workspace-write', '-C', wd, '-o', `${wd}/last.txt`, '-'], { cwd: wd, input: prompt, timeout: TIMEOUT });
    writeFileSync(`${wd}/codex-${attempt}.log`, `${c.out}\n${c.err}`);
    if (/usage limit|rate limit|quota exceeded/i.test(c.out + c.err)) { STOP = true; return log({ id, stage: 'author', ok: false, limit: true }); }
    if (!existsSync(`${wd}/culture.json`)) { log({ id, stage: 'author', attempt, ok: false }); continue; }
    const a = await run('node', ['scripts/curriculum/culture_attest.mjs', id, `${wd}/culture.json`, ...(INSTALL ? ['--install'] : [])], { timeout: 300000 });
    log({ id, stage: 'attest', kind: 'culture', attempt, ok: a.code === 0, summary: a.out.split(/\r?\n/)[0] });
    if (a.code === 0) return;
    const rep = existsSync(`${wd}/culture-report.json`) ? JSON.parse(readFileSync(`${wd}/culture-report.json`, 'utf8')) : null;
    if (rep) prompt += `\n\n## Your previous culture.json was rejected. Fix these and rewrite the whole file:\n${rep.errors.slice(0, 40).map(e => `- ${e}`).join('\n')}`;
  }
}

mkdirSync(DIR, { recursive: true });
let next = 0, STOP = false;
await Promise.all(Array.from({ length: Math.min(WORKERS, ids.length) }, async () => { while (next < ids.length && !STOP) { const id = ids[next++]; try { await one(id); } catch (e) { log({ id, stage: 'driver', ok: false, err: String(e).slice(0, 300) }); } } }));
console.log('factory done');
