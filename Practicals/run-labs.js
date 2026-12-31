import { spawn } from 'node:child_process';
import { fileURLToPath } from 'node:url';

const directory = fileURLToPath(new URL('.', import.meta.url));
const commands = [
  ['Week-05-REST-API/index.js'],
  ['Week-09-Employee-Management/server.js'],
  ['Week-10-Online-Library/server.js'],
  ['node_modules/vite/bin/vite.js', '--host', '127.0.0.1']
];
const sessions = commands.map(command => spawn(process.execPath, command, { cwd: directory, stdio: 'inherit' }));
let stopping = false;

function stop(code) {
  if (stopping) return;
  stopping = true;
  for (const session of sessions) session.kill();
  process.exitCode = code;
}

for (const session of sessions) {
  session.on('error', error => { console.error(error.message); stop(1); });
  session.on('exit', code => { if (!stopping) stop(code || 1); });
}
process.on('SIGINT', () => stop(0));
process.on('SIGTERM', () => stop(0));
