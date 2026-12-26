// Pure Monte Carlo forecasting & DoR/INVEST readiness auditing logic for SprintFlight.

export function parseThroughput(raw = '') {
  return String(raw)
    .split(/[\s,;]+/)
    .map(Number)
    .filter((n) => Number.isFinite(n) && n > 0);
}

export function runMonteCarlo({ samples, scope, trials = 10000, rng = Math.random }) {
  if (!Array.isArray(samples) || samples.length === 0) {
    throw new Error('Provide at least one positive throughput value.');
  }
  const target = Math.max(1, Number(scope) || 1);
  const results = new Array(trials);
  const counts = new Map();

  for (let t = 0; t < trials; t++) {
    let done = 0;
    let sprints = 0;
    while (done < target && sprints < 100) {
      done += samples[Math.floor(rng() * samples.length)];
      sprints++;
    }
    results[t] = sprints;
    counts.set(sprints, (counts.get(sprints) || 0) + 1);
  }

  results.sort((a, b) => a - b);
  return {
    p50: results[Math.floor(trials * 0.5)],
    p85: results[Math.floor(trials * 0.85)],
    p95: results[Math.floor(trials * 0.95)],
    mean: samples.reduce((a, b) => a + b, 0) / samples.length,
    min: Math.min(...samples),
    max: Math.max(...samples),
    counts,
    trials
  };
}

export function auditBacklogLine(line = '') {
  const [titleRaw = '', ptsRaw = '0', acRaw = 'no'] = String(line).split('|').map((s) => s.trim());
  const pts = Number(ptsRaw) || 0;
  const hasAc = /^y(es)?|true|1$/i.test(acRaw);
  const flags = [];
  if (!hasAc) flags.push('Missing AC');
  if (pts >= 8) flags.push(`Oversized (${pts} pts — split)`);
  if (titleRaw.split(/\s+/).filter(Boolean).length < 3) flags.push('Title too vague');

  return {
    title: titleRaw,
    points: pts,
    hasAc,
    flags,
    isReady: flags.length === 0
  };
}
