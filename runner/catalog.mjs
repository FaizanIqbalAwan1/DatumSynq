import { spawn } from 'node:child_process';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

export const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
export const playwrightCli = path.join(root, 'node_modules/@playwright/test/cli.js');

const projectOrder = ['gate', 'sign-in', 'user', 'admin'];
const linePattern = /^ {2}\[([^\]]+)\] › (\S+?):(\d+):\d+ › (.+)$/;

export function spawnPlaywright(args, { detached = false, stdio = 'pipe', env = process.env } = {}) {
  return spawn(process.execPath, [playwrightCli, ...args], {
    cwd: root,
    env,
    detached,
    stdio,
  });
}

export function splitWatch(command) {
  const tokens = tokenize(command);
  return {
    headed: tokens.includes('--headed'),
    command: tokens.filter((token) => token !== '--headed').join(' '),
  };
}

export function listTests() {
  return new Promise((resolve, reject) => {
    const child = spawnPlaywright(['test', '--list']);
    let out = '';
    let err = '';
    child.stdout.on('data', (chunk) => {
      out += chunk;
    });
    child.stderr.on('data', (chunk) => {
      err += chunk;
    });
    child.on('error', reject);
    child.on('close', (code) => {
      if (code !== 0) {
        reject(new Error((err || out).trim() || `playwright test --list exited ${code}`));
        return;
      }
      resolve(parseList(out));
    });
  });
}

export function parseList(output) {
  const tests = [];
  for (const line of output.split('\n')) {
    const match = line.match(linePattern);
    if (!match) continue;
    const [, project, file, lineNo, titlePath] = match;
    if (!/^[\w./-]+\.spec\.ts$/.test(file) || file.includes('..')) continue;
    if (!/^[a-z0-9-]+$/.test(project)) continue;
    const parts = titlePath.split(' › ');
    tests.push({
      n: tests.length + 1,
      id: `${project}\n${file}\n${lineNo}\n${titlePath}`,
      project,
      file,
      line: Number(lineNo),
      title: parts.at(-1),
      suite: parts.slice(0, -1).join(' › '),
      grep: `${file} ${parts.join(' ')}`,
    });
  }
  return tests;
}

function escapeRegExp(value) {
  return value.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');
}

export function buildArgs(selected, all) {
  if (selected.length === all.length) return ['test'];

  const selectedIds = new Set(selected.map((test) => test.id));
  const projects = projectOrder
    .filter((project) => selected.some((test) => test.project === project))
    .concat(
      [...new Set(selected.map((test) => test.project))].filter(
        (project) => !projectOrder.includes(project),
      ),
    );

  const args = ['test', ...projects.map((project) => `--project=${project}`)];
  const wholeProjects = projects.every((project) =>
    all.filter((test) => test.project === project).every((test) => selectedIds.has(test.id)),
  );
  if (wholeProjects) return args;

  args.push('--grep', `(?:${selected.map((test) => escapeRegExp(test.grep)).join('|')})$`);
  return args;
}

export function commandText(args) {
  const shown = args.slice(1).map((arg) => (/\s/.test(arg) ? JSON.stringify(arg) : arg));
  return `playwright test ${shown.join(' ')}`.trim();
}

export function tokenize(command) {
  const tokens = [];
  for (const match of String(command).matchAll(/"([^"]*)"|'([^']*)'|(\S+)/g)) {
    tokens.push(match[1] ?? match[2] ?? match[3]);
  }
  return tokens;
}

/** Same selection the page command box and `npm run cases -- run` accept. */
export function selectTests(tests, command) {
  const tokens = tokenize(command);
  const projects = [];
  const numbers = [];
  const words = [];

  for (let i = 0; i < tokens.length; i += 1) {
    const token = tokens[i];
    if (token === '--project' || token === '-p') {
      const name = tokens[i + 1];
      if (!name) throw new Error('--project needs a name.');
      i += 1;
      projects.push(name);
      continue;
    }
    if (/^\d+(,\d+)*$/.test(token)) {
      numbers.push(...token.split(',').map(Number));
      continue;
    }
    words.push(token);
  }

  if (projects.length === 0 && numbers.length === 0 && words.length === 0) {
    throw new Error('Give test numbers, --project, or words from a test name.');
  }

  const known = new Set(tests.map((test) => test.project));
  for (const project of projects) {
    if (!known.has(project)) throw new Error(`No project named ${project}.`);
  }

  if (numbers.length > 0) {
    return numbers.map((n) => {
      const test = tests[n - 1];
      if (!test) throw new Error(`No test numbered ${n}. Run npm run cases to see the list.`);
      if (projects.length > 0 && !projects.includes(test.project)) {
        throw new Error(`Test ${n} is not in ${projects.join(', ')}.`);
      }
      return test;
    });
  }

  let pool = tests;
  if (projects.length > 0) pool = tests.filter((test) => projects.includes(test.project));
  if (words.length === 0) return pool;

  const query = words.join(' ').toLowerCase();
  const selected = pool.filter((test) =>
    `${test.n} ${test.project} ${test.file} ${test.suite} ${test.title}`.toLowerCase().includes(query),
  );
  if (selected.length === 0) throw new Error(`No test matches "${words.join(' ')}".`);
  return selected;
}
