// Pure logic, shared by browser (window.Classify) and node tests.
(function (root) {
  const YEAR = 365.25 * 86400000;

  // Returns {status:'alive'|'sickly'|'dead'|'unknown', reason, ageYears}
  function classify(meta, now) {
    now = now || Date.now();
    if (!meta || meta.error) return { status: 'unknown', reason: meta && meta.error ? meta.error : 'No data', ageYears: null };
    if (meta.deprecated) return { status: 'dead', reason: 'Deprecated: ' + String(meta.deprecated).slice(0, 140), ageYears: age(meta.lastPublish, now) };
    const a = age(meta.lastPublish, now);
    if (a === null) return { status: 'unknown', reason: 'No publish date', ageYears: null };
    if (a >= 2) return { status: 'dead', reason: 'No release in ' + a.toFixed(1) + ' years', ageYears: a };
    if (a >= 1) return { status: 'sickly', reason: 'Last release ' + a.toFixed(1) + ' years ago', ageYears: a };
    return { status: 'alive', reason: 'Released ' + Math.max(0, Math.round(a * 12)) + ' months ago', ageYears: a };
  }
  function age(iso, now) { const t = Date.parse(iso); return isNaN(t) ? null : (now - t) / YEAR; }

  function parsePackageJson(text) {
    let j; try { j = JSON.parse(text); } catch (e) { throw new Error('That is not valid JSON.'); }
    const deps = Object.assign({}, j.dependencies, j.devDependencies);
    const names = Object.keys(deps);
    if (!names.length) throw new Error('No dependencies found in that package.json.');
    return names.filter(n => /^(@[a-z0-9~-][a-z0-9._~-]*\/)?[a-z0-9~-][a-z0-9._~-]*$/.test(n)).slice(0, 60);
  }

  function epitaph(name, c) {
    if (c.status === 'dead') return 'Here lies ' + name + ', gone but still installed.';
    if (c.status === 'sickly') return name + ' coughs in the dark.';
    if (c.status === 'alive') return name + ' still walks among the living.';
    return name + ' vanished without a trace.';
  }

  const api = { classify, parsePackageJson, epitaph };
  if (typeof module !== 'undefined') module.exports = api; else root.Classify = api;
})(typeof window !== 'undefined' ? window : globalThis);
