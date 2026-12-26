// Pure graph cycle-detection and ROAM summary metrics for Dependency Radar.

export function detectCycles(edges = []) {
  const adj = new Map();
  edges.forEach((e) => {
    if (e.roam === 'Resolved') return;
    if (!adj.has(e.from)) adj.set(e.from, []);
    adj.get(e.from).push(e.to);
  });

  const cycleIds = new Set();
  edges.forEach((e) => {
    if (e.roam === 'Resolved') return;
    const visited = new Set();
    const stack = [e.to];
    while (stack.length > 0) {
      const cur = stack.pop();
      if (cur === e.from) {
        cycleIds.add(e.id);
        break;
      }
      if (visited.has(cur)) continue;
      visited.add(cur);
      (adj.get(cur) || []).forEach((next) => stack.push(next));
    }
  });
  return cycleIds;
}

export function computeRoamMetrics(edges = []) {
  const total = edges.length;
  const blocked = edges.filter((d) => d.roam === 'Owned' || d.roam === 'Accepted').length;
  const safe = edges.filter((d) => d.roam === 'Resolved' || d.roam === 'Mitigated').length;
  const cycles = detectCycles(edges);
  return {
    total,
    blocked,
    mitigatedPct: total ? Math.round((safe / total) * 100) : 0,
    cycleCount: Math.ceil(cycles.size / 2),
    cycleIds: cycles
  };
}
