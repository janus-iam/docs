import { spawn } from 'node:child_process';
import { syncReadmes } from './sync-readmes';

await syncReadmes();
const args = process.argv.slice(2);
const hasPort = args.some((arg) => arg === '--port' || arg === '-p' || arg.startsWith('--port='));
if (!hasPort) args.push('--port', process.env.PORT ?? '3000');
const next = spawn(process.execPath, ['node_modules/next/dist/bin/next', 'dev', ...args], {
  stdio: 'inherit',
  cwd: process.cwd(),
});

// Poll sibling READMEs and their referenced assets. Unchanged files are left untouched.
let syncing = false;
const timer = setInterval(async () => {
  if (syncing) return;
  syncing = true;
  try { await syncReadmes(); } catch (error) { console.error('README sync failed:', error); }
  finally { syncing = false; }
}, 2000);

for (const signal of ['SIGINT', 'SIGTERM'] as const) {
  process.on(signal, () => { clearInterval(timer); next.kill(signal); });
}
next.on('exit', (code) => { clearInterval(timer); process.exit(code ?? 0); });
