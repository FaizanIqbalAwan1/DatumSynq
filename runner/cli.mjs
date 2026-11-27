import { buildArgs, commandText, listTests, selectTests, spawnPlaywright, splitWatch } from './catalog.mjs';

const [action, ...rest] = process.argv.slice(2);

function printHelp() {
  console.log(`List and run the same tests as the page.

  npm run cases
  npm run cases -- run 1
  npm run cases -- run 1,4
  npm run cases -- run --project gate
  npm run cases -- run access code
  npm run cases -- run 1 --headed

  npm run ui
`);
}

function printList(tests) {
  const width = String(tests.length).length;
  for (const test of tests) {
    const name = test.suite ? `${test.suite} › ${test.title}` : test.title;
    console.log(`${String(test.n).padStart(width)}  ${test.project.padEnd(8)} ${name}`);
  }
  console.log(`\n${tests.length} tests. Run some with: npm run cases -- run 1`);
}

if (!action || action === 'list' || action === '--help' || action === '-h') {
  const tests = await listTests();
  if (action === '--help' || action === '-h') printHelp();
  printList(tests);
} else if (action === 'run') {
  const tests = await listTests();
  const watchFlag = splitWatch(rest.join(' '));
  let selected;
  try {
    selected = selectTests(tests, watchFlag.command);
  } catch (error) {
    console.error(error instanceof Error ? error.message : 'Could not choose tests.');
    process.exit(1);
  }
  const args = buildArgs(selected, tests);
  if (watchFlag.headed) args.push('--headed');
  const env = { ...process.env };
  if (watchFlag.headed) env.WATCH = '1';
  console.log(commandText(args));
  const child = spawnPlaywright(args, { stdio: 'inherit', env });
  child.on('close', (code, signal) => {
    if (signal) process.exit(1);
    process.exit(code ?? 1);
  });
} else {
  console.error(`Unknown command "${action}".`);
  printHelp();
  process.exit(1);
}
