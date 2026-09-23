// PostToolUse hook: format what the agent just edited with the project's Prettier.
//
// A tool hook receives no file path (AppDev runs it with no stdin), so "what was
// just edited" is read from git: changed or untracked files whose modification
// time is within the last few seconds. Files the person changed earlier are
// left alone.
//
// Exit codes: 0 when there is nothing to do (no git, no Prettier in the project,
// nothing recent) or Prettier succeeded; Prettier's own code when it failed, so
// its message reaches the agent as feedback on the edit.

import { spawnSync } from 'node:child_process';
import { readFileSync, statSync } from 'node:fs';
import { createRequire } from 'node:module';
import path from 'node:path';

const RECENT_MS = 20_000;
const MAX_FILES = 200;
const root = process.cwd();

function prettierBin() {
  try {
    const require = createRequire(path.join(root, 'package.json'));
    const pkgPath = require.resolve('prettier/package.json');
    const pkg = JSON.parse(readFileSync(pkgPath, 'utf8'));
    const bin = typeof pkg.bin === 'string' ? pkg.bin : pkg.bin?.prettier;
    return bin ? path.join(path.dirname(pkgPath), bin) : null;
  } catch {
    return null;
  }
}

function changedFiles() {
  const status = spawnSync('git', ['status', '--porcelain=v1', '-z', '--untracked-files=all'], { cwd: root, encoding: 'utf8' });
  if (status.status !== 0 || typeof status.stdout !== 'string') return [];
  const fields = status.stdout.split('\0');
  const files = [];
  for (let i = 0; i < fields.length; i += 1) {
    const field = fields[i];
    if (field.length < 4) continue;
    const code = field.slice(0, 2);
    files.push(field.slice(3));
    // A rename or copy is followed by its old path, which is not a file to format.
    if (code.includes('R') || code.includes('C')) i += 1;
  }
  return files;
}

function isRecent(file, now) {
  try {
    const stat = statSync(path.join(root, file));
    return stat.isFile() && now - stat.mtimeMs <= RECENT_MS;
  } catch {
    return false; // deleted
  }
}

const bin = prettierBin();
if (!bin) process.exit(0);

const now = Date.now();
const files = changedFiles().filter((file) => isRecent(file, now)).slice(0, MAX_FILES);
if (files.length === 0) process.exit(0);

// Prettier's own entry point under this Node, so no shell and no .cmd shim on Windows.
// --ignore-unknown skips files Prettier has no parser for; .prettierignore still applies.
const result = spawnSync(process.execPath, [bin, '--write', '--ignore-unknown', '--log-level', 'warn', '--', ...files], {
  cwd: root,
  encoding: 'utf8',
});
if (result.status !== 0) {
  process.stdout.write(`Prettier could not format the edited files:\n${result.stdout ?? ''}${result.stderr ?? ''}`);
  process.exit(result.status ?? 1);
}
