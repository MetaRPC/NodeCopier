'use strict';
const test = require('node:test');
const assert = require('node:assert/strict');
const { spawnSync } = require('node:child_process');
const path = require('node:path');
const { compareSymbols } = require('../examples/symbol-preflight.cjs');

test('fixture separates ambiguity, candidate, exact name and unmapped aliases', () => {
  const rows = compareSymbols(require('../examples/symbols.demo.json'));
  assert.deepEqual(rows.map(row => row.status), ['ambiguous', 'review_candidate', 'exact_name', 'no_name_match']);
  assert.deepEqual(rows[0].candidates, ['EURUSD', 'EURUSD.a']);
  assert.deepEqual(rows[3].candidates, []);
  assert.ok(rows.every(row => row.requiresSpecificationReview));
});

test('case differences and prefixes are suggestions, never verified mappings', () => {
  const rows = compareSymbols({ master: ['EURUSD', 'GBPUSD'], follower: ['eurusd', 'mGBPUSD'] });
  assert.deepEqual(rows.map(row => row.status), ['review_candidate', 'review_candidate']);
});

test('duplicate exported names do not create false ambiguity', () => {
  assert.equal(compareSymbols({ master: [' EURUSD ', 'EURUSD'], follower: ['EURUSD', 'EURUSD'] }).length, 1);
  assert.equal(compareSymbols({ master: ['EURUSD'], follower: ['EURUSD', 'EURUSD'] })[0].status, 'exact_name');
});

test('invalid inputs fail instead of silently omitting symbols', () => {
  for (const master of [[], [''], [null], ['USD\nJPY'], ['x'.repeat(101)], Array(251).fill('EURUSD')])
    assert.throws(() => compareSymbols({ master, follower: ['EURUSD'] }));
  assert.throws(() => compareSymbols(null));
  assert.throws(() => compareSymbols({ master: ['EURUSD'], follower: 'EURUSD' }));
});

test('documented CLI runs without SDK dependencies or credentials', () => {
  const root = path.resolve(__dirname, '..');
  const result = spawnSync(process.execPath, ['examples/symbol-preflight.cjs', 'examples/symbols.demo.json'], { cwd: root, encoding: 'utf8' });
  assert.equal(result.status, 0, result.stderr);
  assert.equal(JSON.parse(result.stdout).mode, 'offline_name_review');
  const bad = spawnSync(process.execPath, ['examples/symbol-preflight.cjs'], { cwd: root, encoding: 'utf8' });
  assert.equal(bad.status, 1);
  assert.match(bad.stderr, /Usage:/);
});
