// Property-based tests using only Node built-ins: a seeded generator produces
// many random inputs and each property must hold for all of them.
// On failure the seed and the counterexample are printed so it can be replayed.
const test = require('node:test');
const assert = require('node:assert');
const { classify, buildReport, parsePackageJson } = require('./classify');

const NOW = Date.parse('2026-11-28');
const RUNS = 500;
const RANK = { alive: 0, sickly: 1, dead: 2 };

function rng(seed) { // mulberry32: small, deterministic
  return () => { seed |= 0; seed = (seed + 0x6d2b79f5) | 0; let t = Math.imul(seed ^ (seed >>> 15), 1 | seed);
    t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t; return ((t ^ (t >>> 14)) >>> 0) / 4294967296; };
}
const SEED = Number(process.env.PBT_SEED) || 20261128;
const int = (r, a, b) => a + Math.floor(r() * (b - a + 1));
const pick = (r, xs) => xs[int(r, 0, xs.length - 1)];
const name = r => (r() < 0.2 ? '@s' + int(r, 0, 99) + '/' : '') + 'pkg-' + int(r, 0, 1e6).toString(36);
const isoDaysAgo = d => new Date(NOW - d * 86400000).toISOString();
const meta = r => {
  const k = r();
  if (k < 0.1) return { error: 'HTTP ' + pick(r, [404, 500, 503]) };
  return { lastPublish: isoDaysAgo(int(r, 0, 4000)), deprecated: r() < 0.25 ? 'use something else' : undefined };
};

function forAll(gen, prop) {
  const r = rng(SEED);
  for (let i = 0; i < RUNS; i++) {
    const input = gen(r);
    try { prop(input); } catch (e) {
      e.message += `\n  counterexample #${i} (PBT_SEED=${SEED}): ${JSON.stringify(input)}`;
      throw e;
    }
  }
}

test('PBT: a deprecated package is never classified healthier than the same package not deprecated', () => {
  forAll(r => isoDaysAgo(int(r, 0, 4000)), (lastPublish) => {
    const dep = classify({ lastPublish, deprecated: 'x' }, NOW).status;
    const plain = classify({ lastPublish }, NOW).status;
    assert.ok(RANK[dep] >= RANK[plain], `${dep} < ${plain}`);
  });
});

test('PBT: classification is monotonic in age (older is never healthier)', () => {
  forAll(r => [int(r, 0, 4000), int(r, 0, 4000)].sort((a, b) => a - b), ([newer, older]) => {
    const a = classify({ lastPublish: isoDaysAgo(newer) }, NOW).status;
    const b = classify({ lastPublish: isoDaysAgo(older) }, NOW).status;
    assert.ok(RANK[b] >= RANK[a]);
  });
});

test('PBT: classify always returns a known status and a non-empty reason', () => {
  forAll(meta, (m) => {
    const c = classify(m, NOW);
    assert.ok(['alive', 'sickly', 'dead', 'unknown'].includes(c.status));
    assert.ok(typeof c.reason === 'string' && c.reason.length > 0);
  });
});

test('PBT: the obituary report contains every package exactly once and correct counts', () => {
  forAll(r => {
    const n = int(r, 0, 40), seen = new Set(), out = [];
    while (out.length < n) { const nm = name(r); if (seen.has(nm)) continue; seen.add(nm);
      const m = meta(r); out.push({ name: nm, meta: m, c: classify(m, NOW) }); }
    return out;
  }, (results) => {
    const md = buildReport(results, NOW);
    for (const x of results) {
      const heads = md.split('\n').filter(l => l.startsWith('## ') && l.includes(' ' + x.name + ' — '));
      assert.equal(heads.length, 1, x.name);
    }
    assert.match(md, new RegExp('Packages: ' + results.length + '\\b'));
    const dead = results.filter(x => x.c.status === 'dead').length;
    assert.match(md, new RegExp('Dead: ' + dead + '\\b'));
  });
});

test('PBT: parsePackageJson never returns more than 60 names, never invalid ones', () => {
  forAll(r => {
    const deps = {}; const n = int(r, 1, 120);
    for (let i = 0; i < n; i++) deps[r() < 0.15 ? '../bad' + i : name(r)] = '1.0.0';
    return deps;
  }, (deps) => {
    let names; try { names = parsePackageJson(JSON.stringify({ dependencies: deps })); } catch { return; }
    assert.ok(names.length <= 60);
    for (const n of names) assert.ok(!n.includes('..'), n);
  });
});
