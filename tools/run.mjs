// One command for macOS, Linux and Windows: prepares the packages and runs the task.
// Usage: node tools/run.mjs [dev | build | preview | check | test | update]
import { spawn, spawnSync } from 'node:child_process';
import { createHash } from 'node:crypto';
import { appendFileSync, existsSync, mkdirSync, readFileSync, writeFileSync } from 'node:fs';
import { dirname, join } from 'node:path';
import { fileURLToPath } from 'node:url';
import { stripVTControlCharacters } from 'node:util';
import { isSupportedNode, packageTask } from './freshness.js';

const root = dirname(dirname(fileURLToPath(import.meta.url)));
const isWindows = process.platform === 'win32';
// The state lives inside node_modules: if the folder is deleted, the packages are installed again.
const stateDir = join(root, 'node_modules', '.start');
const stateFile = join(stateDir, 'state.json');
const logFile = join(stateDir, 'packages.log');
const viteFile = join(root, 'node_modules', 'vite', 'bin', 'vite.js');
const TASKS = ['dev', 'build', 'preview', 'check', 'test', 'update'];

const say = (text) => console.log(`• ${text}`);
const fail = (text) => {
  console.error(`✗ ${text}`);
  process.exit(1);
};
// npm is a .cmd file on Windows, and Node.js starts such files only through the shell. The arguments are fixed.
const npm = (args, options) => spawnSync(isWindows ? 'npm.cmd' : 'npm', args, { cwd: root, shell: isWindows, ...options });

function readState() {
  try {
    return JSON.parse(readFileSync(stateFile, 'utf8'));
  } catch {
    return null;
  }
}

function preparePackages(isForced) {
  const packageText = readFileSync(join(root, 'package.json'));
  const { engines } = JSON.parse(packageText);
  const minimum = engines.node.replace('>=', '');
  if (!isSupportedNode(process.versions.node, minimum)) {
    fail(`Node.js ${minimum} or later is needed, this one is ${process.versions.node}. Download: https://nodejs.org/`);
  }

  const packageHash = createHash('sha256').update(packageText).digest('hex');
  const isInstalled = existsSync(viteFile);
  let task = packageTask({ isInstalled, state: readState(), packageHash, now: Date.now() });
  if (isForced) task ??= 'update';
  if (!task) return;

  say(task === 'install' ? 'Installing packages…' : 'Daily check of the packages…');
  const { status, stdout, stderr, error } = npm([task, '--no-audit', '--no-fund'], { encoding: 'utf8' });
  const output = `${stdout ?? ''}${stderr ?? ''}${error?.message ?? ''}`.trim();
  mkdirSync(stateDir, { recursive: true });
  appendFileSync(logFile, `[${new Date().toISOString()}] npm ${task}, exit code ${status}\n${output}\n\n`);

  if (status === 0) {
    writeFileSync(stateFile, JSON.stringify({ packageHash, checkedAt: Date.now() }));
    say('Packages are ready.');
  } else if (task === 'update' && !isForced) {
    say('Could not check the packages, probably there is no internet. Starting with the installed ones.');
  } else {
    fail(`npm ${task} did not work:\n${output}`);
  }
}

function openBrowser(url) {
  const [command, args] = { darwin: ['open', [url]], win32: ['cmd', ['/c', 'start', '', url]] }[process.platform] ?? ['xdg-open', [url]];
  spawn(command, args, { stdio: 'ignore', detached: true }).on('error', () => {}).unref();
}

function startServer() {
  // Ctrl+C reaches the server too; this process only waits for it to finish.
  let isStopped = false;
  process.on('SIGINT', () => {
    isStopped = true;
  });
  const server = spawn(process.execPath, [viteFile, '--open'], {
    cwd: root,
    stdio: ['inherit', 'inherit', 'pipe'],
    env: { ...process.env, ...(process.stderr.isTTY && { FORCE_COLOR: '1' }) },
  });
  let runningUrl = null;
  server.stderr.on('data', (chunk) => {
    const [, url] = stripVTControlCharacters(String(chunk)).match(/Found another Vite dev process for this project at (https?:\/\/\S+)/) ?? [];
    if (url) runningUrl = url;
    else process.stderr.write(chunk);
  });
  server.on('close', (code) => {
    if (runningUrl) {
      say(`The site is already running: ${runningUrl}`);
      openBrowser(runningUrl);
    }
    process.exit(runningUrl || isStopped ? 0 : (code ?? 1));
  });
}

const [task = 'dev'] = process.argv.slice(2);
if (!TASKS.includes(task)) fail(`Unknown task "${task}". Choose one of: ${TASKS.join(', ')}.`);
preparePackages(task === 'update');
if (task === 'dev') startServer();
else if (task !== 'update') process.exit(npm(['run', task], { stdio: 'inherit' }).status ?? 1);
