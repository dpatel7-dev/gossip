'use strict';
// npm test: every test file, with node's own test runner. On a Node that has them, a test that takes
// longer than two minutes fails (rather than waiting for ever), and the run ends when the tests have,
// even if something a test started is still holding on.
const { spawnSync } = require('child_process');
const [major, minor] = process.versions.node.split('.').map(Number);
const extra = major > 22 || major === 22 || (major === 20 && minor >= 14) ? ['--test-timeout=120000', '--test-force-exit'] : [];
const r = spawnSync(process.execPath, ['--test', ...extra, ...process.argv.slice(2)], { stdio: 'inherit' });
process.exit(r.status === null ? 1 : r.status);
