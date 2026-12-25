import { spawn } from 'node:child_process';
import { existsSync } from 'node:fs';
import { dirname, resolve } from 'node:path';
import { fileURLToPath } from 'node:url';

const root = resolve(dirname(fileURLToPath(import.meta.url)), '..');
const candidates = [
  resolve(root, 'node_modules/.bin/playwright'),
  resolve(root, '../node_modules/.bin/playwright')
];

const executable = candidates.find((p) => existsSync(p)) || 'playwright';
const args = ['test', '--config=playwright.config.js', ...process.argv.slice(2)];

const child = spawn(executable, args, {
  cwd: root,
  stdio: 'inherit'
});

child.on('exit', (code, signal) => {
  if (signal) {
    process.kill(process.pid, signal);
    return;
  }
  process.exit(code ?? 1);
});

child.on('error', (err) => {
  console.error(`Failed to run Playwright (${executable}): ${err.message}`);
  process.exit(1);
});
