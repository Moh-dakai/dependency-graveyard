// Pure logic, shared by browser (window.Classify) and node tests.
(function (root) {
  const YEAR = 365.25 * 86400000;

  // Curated maintained alternatives for commonly dead/sickly packages.
  const ALTERNATIVES = {
    'request':    'undici or native fetch',
    'moment':     'dayjs or date-fns',
    'node-uuid':  'uuid',
    'left-pad':   'String.prototype.padStart',
    'bower':      'npm',
    'underscore': 'lodash or native ES6+',
    'q':          'native Promise',
    'bluebird':   'native Promise',
    'grunt':      'npm scripts or vite',
    'gulp':       'npm scripts or vite',
  };

  // Returns the suggested alternative string, or null if none known.
  function alternative(name) {
    if (!name) return null;
    return ALTERNATIVES[String(name).toLowerCase()] || null;
  }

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

  // Markdown obituary report (R6). Pure: `now` is injectable for tests.
  function buildReport(results, now) {
    const when = new Date(now || Date.now()).toISOString();
    const count = s => results.filter(r => r.c.status === s).length;
    const emoji = { dead: '⚰', sickly: '🤒', alive: '✅', unknown: '❓' };
    const lines = [
      '# Dependency Obituary Report', '',
      'Scanned: ' + when,
      'Packages: ' + results.length + '  |  Dead: ' + count('dead') + '  |  Sickly: ' + count('sickly') +
        '  |  Alive: ' + count('alive') + '  |  Unknown: ' + count('unknown'),
      '', '---', '',
    ];
    for (const r of results) {
      lines.push('## ' + (emoji[r.c.status] || '•') + ' ' + r.name + ' — ' + r.c.status.toUpperCase());
      lines.push('**Reason:** ' + r.c.reason);
      if (r.meta && r.meta.deprecated) lines.push('**Deprecated:** ' + r.meta.deprecated);
      const alt = alternative(r.name);
      if (alt) lines.push('**Alternative:** ' + alt);
      lines.push('');
    }
    return lines.join('\n');
  }

  const api = { classify, parsePackageJson, epitaph, alternative, buildReport, ALTERNATIVES };
  if (typeof module !== 'undefined') module.exports = api; else root.Classify = api;
})(typeof window !== 'undefined' ? window : globalThis);
