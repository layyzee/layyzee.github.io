// Pure MTTD/MTTR duration math for IncidentOps (handles overnight midnight wrap).

export function toMinutes(hhmm = '00:00') {
  const [h = 0, m = 0] = String(hhmm).split(':').map(Number);
  if (!Number.isFinite(h) || !Number.isFinite(m)) return 0;
  return h * 60 + m;
}

export function diffMinutes(startHHMM, endHHMM) {
  const start = toMinutes(startHHMM);
  let end = toMinutes(endHHMM);
  if (end < start) end += 24 * 60; // handle overnight incidents crossing midnight
  return end - start;
}

export function computeIncidentMetrics({ start, detect, mitigate, resolve }) {
  return {
    mttd: diffMinutes(start, detect),
    mitigatedIn: diffMinutes(start, mitigate),
    mttr: diffMinutes(start, resolve)
  };
}
