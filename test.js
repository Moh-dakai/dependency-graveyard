const test = require('node:test');
const assert = require('node:assert');
const { classify, parsePackageJson, epitaph } = require('./classify');

const now = Date.parse('2026-11-28');

test('recent release is alive', () => assert.equal(classify({ lastPublish: '2026-09-01' }, now).status, 'alive'));
test('1-2 years is sickly', () => assert.equal(classify({ lastPublish: '2025-06-01' }, now).status, 'sickly'));
test('2+ years is dead', () => assert.equal(classify({ lastPublish: '2023-01-01' }, now).status, 'dead'));
test('deprecated is dead even if recent', () => {
  const c = classify({ lastPublish: '2026-10-01', deprecated: 'use other' }, now);
  assert.equal(c.status, 'dead');
  assert.match(c.reason, /use other/);
});
test('fetch error is unknown', () => assert.equal(classify({ error: 'HTTP 404' }, now).status, 'unknown'));
test('property: age is monotonic - older never healthier', () => {
  const rank = { alive: 0, sickly: 1, dead: 2 };
  let prev = -1;
  for (let d = 0; d < 4000; d += 37) {
    const iso = new Date(now - d * 86400000).toISOString();
    const r = rank[classify({ lastPublish: iso }, now).status];
    assert.ok(r >= prev);
    prev = r;
  }
});
test('parse merges dev deps and drops invalid names', () => {
  const names = parsePackageJson('{"dependencies":{"react":"1","../evil":"1"},"devDependencies":{"@x/y":"1"}}');
  assert.deepEqual(names, ['react', '@x/y']);
});
test('parse rejects bad json', () => assert.throws(() => parsePackageJson('nope'), /not valid JSON/));
test('epitaph exists for every status', () => {
  for (const s of ['alive', 'sickly', 'dead', 'unknown']) assert.ok(epitaph('x', { status: s }).length > 5);
});

const { alternative } = require('./classify');
test('alternative returns suggestion for known package', () => assert.ok(alternative('request').includes('fetch')));
test('alternative returns suggestion for moment', () => assert.ok(alternative('moment').includes('dayjs')));
test('alternative is case-insensitive', () => assert.equal(alternative('Moment'), alternative('moment')));
test('alternative returns null for unknown package', () => assert.equal(alternative('some-obscure-pkg'), null));
test('alternative returns null for empty input', () => assert.equal(alternative(''), null));
