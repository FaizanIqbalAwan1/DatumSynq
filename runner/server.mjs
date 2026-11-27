import { readFileSync } from 'node:fs';
import http from 'node:http';
import { buildArgs, commandText, listTests, selectTests, spawnPlaywright, splitWatch } from './catalog.mjs';

const page = readFileSync(new URL('./index.html', import.meta.url));
const port = Number(process.env.PORT) || 4173;

let active = null;

function playwright(args, env) {
  return spawnPlaywright(args, { detached: true, env });
}

function stopActive() {
  if (!active || active.exited) return;
  const { child } = active;
  try {
    process.kill(-child.pid, 'SIGINT');
  } catch {
    child.kill('SIGINT');
  }
  const timer = setTimeout(() => {
    if (active && !active.exited) {
      try {
        process.kill(-child.pid, 'SIGKILL');
      } catch {
        child.kill('SIGKILL');
      }
    }
  }, 4000);
  timer.unref();
}

function send(res, event, data) {
  res.write(`event: ${event}\ndata: ${JSON.stringify(data)}\n\n`);
}

function readJson(req) {
  return new Promise((resolve, reject) => {
    const chunks = [];
    let size = 0;
    req.on('data', (chunk) => {
      size += chunk.length;
      if (size > 1_000_000) {
        reject(new Error('Request body is too large.'));
        req.destroy();
        return;
      }
      chunks.push(chunk);
    });
    req.on('end', () => {
      try {
        const raw = Buffer.concat(chunks).toString() || '{}';
        resolve(JSON.parse(raw));
      } catch {
        reject(new Error('Request body must be JSON.'));
      }
    });
    req.on('error', reject);
  });
}

async function handleRun(req, res) {
  if (active && !active.exited) {
    res.writeHead(409, { 'Content-Type': 'application/json' });
    res.end(JSON.stringify({ error: 'A test run is already in progress.' }));
    return;
  }

  const body = await readJson(req);
  const tests = await listTests();
  let selected;
  const requested = typeof body.command === 'string' ? body.command.trim() : '';
  const watchFlag = splitWatch(requested);
  const command = watchFlag.command;
  const watch = body.headed === true || watchFlag.headed;
  if (command) {
    try {
      selected = selectTests(tests, command);
    } catch (error) {
      res.writeHead(400, { 'Content-Type': 'application/json' });
      res.end(JSON.stringify({ error: error instanceof Error ? error.message : 'Could not choose tests.' }));
      return;
    }
  } else {
    const ids = Array.isArray(body.ids) ? body.ids.filter((id) => typeof id === 'string') : [];
    if (ids.length === 0) {
      res.writeHead(400, { 'Content-Type': 'application/json' });
      res.end(JSON.stringify({ error: 'Choose at least one test.' }));
      return;
    }
    const byId = new Map(tests.map((test) => [test.id, test]));
    selected = [];
    for (const id of ids) {
      const test = byId.get(id);
      if (!test) {
        res.writeHead(400, { 'Content-Type': 'application/json' });
        res.end(JSON.stringify({ error: 'The test list changed. Refresh and choose again.' }));
        return;
      }
      selected.push(test);
    }
  }

  const args = buildArgs(selected, tests);
  if (watch) args.push('--headed');
  const env = { ...process.env };
  if (watch) env.WATCH = '1';
  const child = playwright(args, env);
  active = { child, exited: false };
  child.on('close', () => {
    if (active && active.child === child) active.exited = true;
  });

  res.writeHead(200, {
    'Content-Type': 'text/event-stream',
    'Cache-Control': 'no-cache',
    Connection: 'keep-alive',
  });
  send(res, 'start', { command: commandText(args), count: selected.length });

  const writeLog = (stream, chunk) => {
    if (!res.writableEnded) send(res, 'log', { stream, text: chunk.toString() });
  };
  child.stdout.on('data', (chunk) => writeLog('stdout', chunk));
  child.stderr.on('data', (chunk) => writeLog('stderr', chunk));
  child.on('close', (code, signal) => {
    if (!res.writableEnded) {
      send(res, 'done', { code, signal });
      res.end();
    }
  });
  res.on('close', () => {
    if (!res.writableEnded) stopActive();
  });
}

const server = http.createServer(async (req, res) => {
  const url = new URL(req.url || '/', `http://127.0.0.1:${port}`);
  try {
    if (req.method === 'GET' && url.pathname === '/') {
      res.writeHead(200, { 'Content-Type': 'text/html; charset=utf-8', 'Cache-Control': 'no-store' });
      res.end(page);
      return;
    }
    if (req.method === 'GET' && url.pathname === '/api/tests') {
      const tests = await listTests();
      res.writeHead(200, { 'Content-Type': 'application/json', 'Cache-Control': 'no-store' });
      res.end(JSON.stringify({ tests }));
      return;
    }
    if (req.method === 'POST' && url.pathname === '/api/run') {
      await handleRun(req, res);
      return;
    }
    if (req.method === 'POST' && url.pathname === '/api/stop') {
      stopActive();
      res.writeHead(204);
      res.end();
      return;
    }
    res.writeHead(404, { 'Content-Type': 'application/json' });
    res.end(JSON.stringify({ error: 'Not found' }));
  } catch (error) {
    if (!res.headersSent) {
      res.writeHead(500, { 'Content-Type': 'application/json' });
    }
    if (!res.writableEnded) {
      res.end(JSON.stringify({ error: error instanceof Error ? error.message : 'Runner failed.' }));
    }
  }
});

server.requestTimeout = 0;
server.headersTimeout = 0;
server.listen(port, '127.0.0.1', () => {
  console.log(`Test runner at http://127.0.0.1:${port}`);
});
