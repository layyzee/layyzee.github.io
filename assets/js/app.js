// Extracted & modularized portfolio runtime

// ==========================================
// DESIGN SYSTEM ENGINE (IMPECCABLE vs. AMICRO)
// ==========================================
let currentDesignMode = localStorage.getItem('agile_design_mode') || 'impeccable';

function toggleDesignMode() {
  const nextMode = currentDesignMode === 'impeccable' ? 'amicro' : 'impeccable';
  setDesignMode(nextMode);
}

function setDesignMode(mode, showNotification = true) {
  currentDesignMode = mode;
  localStorage.setItem('agile_design_mode', mode);

  const body = document.body;
  const btnImpeccable = document.getElementById('btn-mode-impeccable');
  const btnAmicro = document.getElementById('btn-mode-amicro');
  const quickIcon = document.getElementById('quick-toggle-icon');
  const quickLabel = document.getElementById('quick-toggle-label');
  const quickBtn = document.getElementById('btn-mode-quick-toggle');
  const drawerImp = document.getElementById('drawer-btn-impeccable');
  const drawerAmi = document.getElementById('drawer-btn-amicro');

  if (mode === 'amicro') {
    body.classList.remove('mode-impeccable');
    body.classList.add('mode-amicro');

    if (btnAmicro) {
      btnAmicro.className = 'switcher-btn-active px-2 py-1 rounded-md transition-all flex items-center gap-1 font-medium';
    }
    if (btnImpeccable) {
      btnImpeccable.className = 'text-ink-muted hover:text-ink px-2 py-1 rounded-md transition-all flex items-center gap-1 font-medium';
    }
    if (quickIcon) quickIcon.textContent = 'auto_awesome';
    if (quickLabel) quickLabel.textContent = 'Motion';
    if (quickBtn) quickBtn.className = 'xl:hidden h-8 px-2 sm:px-2.5 rounded-md bg-[#244B39] text-white border border-[#244B39] shadow-xs flex items-center gap-1 font-mono text-xs transition-colors shrink-0';
    if (drawerAmi) drawerAmi.className = 'py-2 px-2.5 rounded-lg bg-[#244B39] text-white font-bold flex items-center justify-center gap-1.5 transition-all shadow-xs';
    if (drawerImp) drawerImp.className = 'py-2 px-2.5 rounded-lg bg-canvas-warm border border-sand-border text-ink-muted flex items-center justify-center gap-1.5 transition-all';

    initAmicroListeners();
  } else {
    body.classList.remove('mode-amicro');
    body.classList.add('mode-impeccable');

    if (btnImpeccable) {
      btnImpeccable.className = 'switcher-btn-active px-2 py-1 rounded-md transition-all flex items-center gap-1 font-medium';
    }
    if (btnAmicro) {
      btnAmicro.className = 'text-ink-muted hover:text-ink px-2 py-1 rounded-md transition-all flex items-center gap-1 font-medium';
    }
    if (quickIcon) quickIcon.textContent = 'menu_book';
    if (quickLabel) quickLabel.textContent = 'Calm';
    if (quickBtn) quickBtn.className = 'xl:hidden h-8 px-2 sm:px-2.5 rounded-md bg-canvas-warm hover:bg-sand-border/40 text-ink border border-sand-border shadow-xs flex items-center gap-1 font-mono text-xs transition-colors shrink-0';
    if (drawerImp) drawerImp.className = 'py-2 px-2.5 rounded-lg bg-[#244B39] text-white font-bold flex items-center justify-center gap-1.5 transition-all shadow-xs';
    if (drawerAmi) drawerAmi.className = 'py-2 px-2.5 rounded-lg bg-canvas-warm border border-sand-border text-ink-muted flex items-center justify-center gap-1.5 transition-all';

    resetAmicroTransforms();
  }
}

let amicroInitialized = false;
function initAmicroListeners() {
  if (amicroInitialized) return;
  amicroInitialized = true;

  const isTouch = window.matchMedia('(pointer: coarse)').matches;

  document.addEventListener('mousemove', (e) => {
    if (currentDesignMode !== 'amicro' || isTouch) return;

    const spotlights = document.querySelectorAll('.mode-amicro .amicro-spotlight');
    spotlights.forEach(el => {
      const rect = el.getBoundingClientRect();
      if (
        e.clientX >= rect.left - 50 &&
        e.clientX <= rect.right + 50 &&
        e.clientY >= rect.top - 50 &&
        e.clientY <= rect.bottom + 50
      ) {
        const x = e.clientX - rect.left;
        const y = e.clientY - rect.top;
        el.style.setProperty('--mouse-x', `${x}px`);
        el.style.setProperty('--mouse-y', `${y}px`);
      }
    });

    const tilts = document.querySelectorAll('.mode-amicro .amicro-tilt');
    tilts.forEach(card => {
      const rect = card.getBoundingClientRect();
      if (
        e.clientX >= rect.left &&
        e.clientX <= rect.right &&
        e.clientY >= rect.top &&
        e.clientY <= rect.bottom
      ) {
        const x = e.clientX - rect.left;
        const y = e.clientY - rect.top;
        const centerX = rect.width / 2;
        const centerY = rect.height / 2;
        const rotateX = ((y - centerY) / centerY) * -5;
        const rotateY = ((x - centerX) / centerX) * 5;
        card.style.transform = `perspective(900px) rotateX(${rotateX.toFixed(2)}deg) rotateY(${rotateY.toFixed(2)}deg) scale3d(1.015, 1.015, 1.015)`;
      } else if (card.style.transform && card.style.transform !== 'none') {
        card.style.transform = 'perspective(900px) rotateX(0deg) rotateY(0deg) scale3d(1, 1, 1)';
      }
    });
  });

  document.querySelectorAll('.amicro-tilt').forEach(card => {
    card.addEventListener('mouseleave', () => {
      card.style.transform = 'perspective(900px) rotateX(0deg) rotateY(0deg) scale3d(1, 1, 1)';
    });
  });

  document.addEventListener('click', (e) => {
    if (currentDesignMode !== 'amicro') return;
    const host = e.target.closest('.amicro-ripple-host');
    if (!host) return;

    const rect = host.getBoundingClientRect();
    const ripple = document.createElement('span');
    const size = Math.max(rect.width, rect.height) * 1.5;
    const x = e.clientX - rect.left - size / 2;
    const y = e.clientY - rect.top - size / 2;

    ripple.className = 'amicro-ripple-wave';
    ripple.style.width = `${size}px`;
    ripple.style.height = `${size}px`;
    ripple.style.left = `${x}px`;
    ripple.style.top = `${y}px`;

    host.appendChild(ripple);
    setTimeout(() => ripple.remove(), 600);
  });
}

function resetAmicroTransforms() {
  document.querySelectorAll('.amicro-tilt').forEach(card => {
    card.style.transform = 'none';
  });
}

window.addEventListener('DOMContentLoaded', () => {
  setDesignMode(currentDesignMode, false);
});

function updateAuditMailto() {
          const checked = Array.from(document.querySelectorAll('.audit-symptom:checked')).map(el => '- ' + el.value);
          const cta = document.getElementById('audit-mailto-cta');
          if (!cta) return;
          const body = checked.length
            ? 'Hi Balaji,%0D%0A%0D%0AWe would like to request a Free 5-Day Sprint Health Audit. Our main bottlenecks right now:%0D%0A' + encodeURIComponent(checked.join('\n')) + '%0D%0A%0D%0ATeam size:%20%0D%0ABest time for a 10-min chat:%20'
            : 'Hi Balaji,%0D%0A%0D%0AWe would like to request a Free 5-Day Sprint Health Audit for our engineering team.';
          cta.href = 'mailto:balajinia@gmail.com?subject=5-Day%20Sprint%20Health%20Audit%20Request&body=' + body;
        }

const scaleConfigs = {
  1: {
    squadCount: 1,
    devCount: "8 Devs",
    baselineSP: 48,
    name: "1 Squad (8 Devs • 48 SP)",
    indicator: "Baseline: 48 SP Target · 0% Spillover SLA",
    gridLabels: { top: "48SP", midHigh: "32SP", midLow: "16SP" },
    hours: "50 hrs / mo",
    velocity: "+36 Story Pts",
    value: "$48,000 / yr",
    days: {
      1: { spLeft: 48, spBurned: 0, pctBurned: 0, cy: 20 },
      2: { spLeft: 45, spBurned: 3, pctBurned: 6, cy: 28 },
      3: { spLeft: 42, spBurned: 6, pctBurned: 13, cy: 35 },
      4: { spLeft: 34, spBurned: 14, pctBurned: 29, cy: 55 },
      5: { spLeft: 26, spBurned: 22, pctBurned: 46, cy: 75 },
      6: { spLeft: 19, spBurned: 29, pctBurned: 60, cy: 93 },
      7: { spLeft: 14, spBurned: 34, pctBurned: 71, cy: 105 },
      8: { spLeft: 9,  spBurned: 39, pctBurned: 81, cy: 118 },
      9: { spLeft: 3,  spBurned: 45, pctBurned: 94, cy: 133 },
      10:{ spLeft: 0,  spBurned: 48, pctBurned: 100, cy: 140 }
    }
  },
  3: {
    squadCount: 3,
    devCount: "25 Devs",
    baselineSP: 150,
    name: "3 Squads (25 Devs • 150 SP)",
    indicator: "Baseline: 150 SP Target · 0% Spillover SLA",
    gridLabels: { top: "150SP", midHigh: "100SP", midLow: "50SP" },
    hours: "150 hrs / mo",
    velocity: "+108 Story Pts",
    value: "$144,000 / yr",
    days: {
      1: { spLeft: 150, spBurned: 0, pctBurned: 0, cy: 20 },
      2: { spLeft: 141, spBurned: 9, pctBurned: 6, cy: 27 },
      3: { spLeft: 132, spBurned: 18, pctBurned: 12, cy: 34 },
      4: { spLeft: 106, spBurned: 44, pctBurned: 29, cy: 55 },
      5: { spLeft: 82,  spBurned: 68, pctBurned: 45, cy: 74 },
      6: { spLeft: 60,  spBurned: 90, pctBurned: 60, cy: 92 },
      7: { spLeft: 44,  spBurned: 106, pctBurned: 71, cy: 105 },
      8: { spLeft: 28,  spBurned: 122, pctBurned: 81, cy: 118 },
      9: { spLeft: 9,   spBurned: 141, pctBurned: 94, cy: 133 },
      10:{ spLeft: 0,   spBurned: 150, pctBurned: 100, cy: 140 }
    }
  },
  5: {
    squadCount: 5,
    devCount: "40 Devs",
    baselineSP: 240,
    name: "5 Squads (40 Devs • 240 SP)",
    indicator: "Baseline: 240 SP Target · 0% Spillover SLA",
    gridLabels: { top: "240SP", midHigh: "160SP", midLow: "80SP" },
    hours: "240 hrs / mo",
    velocity: "+180 Story Pts",
    value: "$230,000 / yr",
    days: {
      1: { spLeft: 240, spBurned: 0, pctBurned: 0, cy: 20 },
      2: { spLeft: 226, spBurned: 14, pctBurned: 6, cy: 27 },
      3: { spLeft: 211, spBurned: 29, pctBurned: 12, cy: 35 },
      4: { spLeft: 170, spBurned: 70, pctBurned: 29, cy: 55 },
      5: { spLeft: 132, spBurned: 108, pctBurned: 45, cy: 74 },
      6: { spLeft: 96,  spBurned: 144, pctBurned: 60, cy: 92 },
      7: { spLeft: 70,  spBurned: 170, pctBurned: 71, cy: 105 },
      8: { spLeft: 44,  spBurned: 196, pctBurned: 82, cy: 118 },
      9: { spLeft: 15,  spBurned: 225, pctBurned: 94, cy: 133 },
      10:{ spLeft: 0,   spBurned: 240, pctBurned: 100, cy: 140 }
    }
  }
};

const cadenceProtocolMeta = {
  1: {
    title: "DAY 1: SPRINT COMMITMENT & DOR",
    phase: "Phase: Inception & Commit",
    sliderText: "Timeline: Day 1 (Commitment & DoR)",
    pace: "On Track",
    paceSub: "0 Spillover Forecast",
    blockers: 0,
    headline: "DoR Gate Enforced & Sprint Backlog Locked",
    desc: "Every story admitted into the sprint must have fully signed-off acceptance criteria, Figma mocks, and documented API payload contracts. Unready dependencies are rejected before planning concludes.",
    ceremony: "Sprint Planning Part I & II",
    action: "Fist-of-Five Confidence Polling",
    proof: "100% Stories Comply with DoR Before Sprint Kickoff",
    cx: 30
  },
  2: {
    title: "DAY 2: WIP LIMIT & SCHEMA DECOUPLING",
    phase: "Phase: Swarming & Mock Contracts",
    sliderText: "Timeline: Day 2 (Mock Contracts & Test Stubs)",
    pace: "On Track",
    paceSub: "Lead Time < 4.2h",
    blockers: 0,
    headline: "Frontend-Backend Schema Decoupling & Stubs",
    desc: "Architectural alignment day. Wire mock OpenAPI specs and MSW endpoints to allow frontend engineers to code without waiting for backend microservice PR approvals. Strict 2-task WIP limit per developer enforced.",
    ceremony: "Async Standup & Schema Check",
    action: "OpenAPI Contract Validation",
    proof: "Zero Cross-Squad Blocker Friction on APIs",
    cx: 69
  },
  3: {
    title: "DAY 3: MICRO-SLICES & PIPELINE GATE",
    phase: "Phase: Early Merges & Slicing",
    sliderText: "Timeline: Day 3 (First PR Merge & Early CI)",
    pace: "Ahead of Pace",
    paceSub: "Early CI/CD Verification",
    blockers: 0,
    headline: "First PR Merge & Early CI Pipeline Validation",
    desc: "Prevent big-bang merges on sprint end. Force developers to push 3-point vertical slices to staging behind feature flags for automated SonarQube verification and zero merge conflicts.",
    ceremony: "Right-to-Left Standup Walking",
    action: "Feature Flag Rollout Triage",
    proof: "DORA Lead Time for Changes Under 4 Hours",
    cx: 108
  },
  4: {
    title: "DAY 4: BLOCKER SLA BLITZ (<24H)",
    phase: "Phase: Cross-Squad Scrum of Scrums",
    sliderText: "Timeline: Day 4 (Blocker SLA Escalation)",
    pace: "On Track",
    paceSub: "Zero Stalled Tickets",
    blockers: 0,
    headline: "Cross-Dependency API Contract Mock Verification",
    desc: "Any Jira blocker marked longer than 6 hours triggers an immediate pairing call with the dependency owner. Uncompromising adherence to the <24h resolution SLA and immediate resolution swarming.",
    ceremony: "Cross-Squad Scrum of Scrums",
    action: "Executive Escalation Protocol",
    proof: "100% Blockers Cleared Within 24-Hour SLA",
    cx: 148
  },
  5: {
    title: "DAY 5: MID-SPRINT REFINEMENT CHECKPOINT",
    phase: "Phase: Mid-Sprint Health Check",
    sliderText: "Timeline: Day 5 (Refinement & Re-slicing)",
    pace: "On Track",
    paceSub: "Velocity 102% of Forecast",
    blockers: 0,
    headline: "Mid-Sprint Refinement & Vertical Slicing Checkpoint",
    desc: "Verify the burndown trajectory is on track. Run 45-minute Fibonacci refinement for Sprint N+1 so upcoming stories are groomed 2 sprints in advance with zero developer cognitive overload.",
    ceremony: "Backlog Refinement Poker",
    action: "Variance & Burnup Trend Audit",
    proof: "Sprint N+1 Ready with 100% DoR Compliance",
    cx: 187
  },
  6: {
    title: "DAY 6: AUTOMATED REGRESSION SHIELD",
    phase: "Phase: Testing & Quality Gates",
    sliderText: "Timeline: Day 6 (Automated Regression Shield)",
    pace: "On Track",
    paceSub: "High Test Pass Rate",
    blockers: 0,
    headline: "Test Automation Suite Run & Regression Shield",
    desc: "Core functionality is merged. Test suites, Playwright E2E suites, and OWASP ZAP scans run continuously in GitHub Actions to catch vulnerability regressions early before hardening.",
    ceremony: "Automated QA Gate Walkthrough",
    action: "Security DoD Sign-off",
    proof: "Zero High/Critical OWASP Security Findings",
    cx: 227
  },
  7: {
    title: "DAY 7: PO ACCEPTANCE VERIFICATION",
    phase: "Phase: Product Owner Sign-off",
    sliderText: "Timeline: Day 7 (UAT Acceptance Gates)",
    pace: "On Track",
    paceSub: "PO Sign-off at 88%",
    blockers: 0,
    headline: "Blocker Resolution Blitz & Swarm Protocol",
    desc: "PO reviews feature flags on staging environment. Any minor cosmetic adjustments are handled within a 4-hour window, bypassing formal rework loops and preventing last-minute scope creep.",
    ceremony: "Pre-Review Showcase with PO",
    action: "Acceptance Criteria Validation",
    proof: "Product Owner Sign-off Completed Early",
    cx: 266
  },
  8: {
    title: "DAY 8: RELEASE CANDIDATE FREEZE",
    phase: "Phase: Hardening & Canary",
    sliderText: "Timeline: Day 8 (Release Candidate Freeze)",
    pace: "Ahead of Pace",
    paceSub: "Stabilized Canary Pipeline",
    blockers: 0,
    headline: "Code Freeze on Major Epics & Hardening",
    desc: "Release candidate branch cut. Soak testing and performance latency checks executed under simulated production traffic (820 tps peak tolerance) with automated canary rollouts prepped.",
    ceremony: "DevOps Release Alignment",
    action: "Rollback Plan Verification",
    proof: "Automated Canaries Prepared for Deployment",
    cx: 306
  },
  9: {
    title: "DAY 9: SPRINT REVIEW & SHOWCASE GATE",
    phase: "Phase: Live Demo & Stakeholder Gate",
    sliderText: "Timeline: Day 9 (Sprint Review & Demo)",
    pace: "Near Target",
    paceSub: "98.4% Predictability",
    blockers: 0,
    headline: "Sprint Review Readiness & Stakeholder Demo Sandbox",
    desc: "Engineers present functional, tested software directly to executive stakeholders. All accepted user stories validated live with real data. Zero carryover stories allowed to pollute the next sprint.",
    ceremony: "Sprint Review Ceremony",
    action: "Formal Acceptance Verification",
    proof: "Zero Stories Spilled Across Review Gate",
    cx: 345
  },
  10: {
    title: "DAY 10: ZERO-SPILLOVER RELEASE & RETRO",
    phase: "Phase: Production Ship & Kaizen",
    sliderText: "Timeline: Day 10 (Zero-Spillover Release)",
    pace: "100% Fulfilled",
    paceSub: "Zero Spillover Guaranteed",
    blockers: 0,
    headline: "Zero-Spillover Release & Data-Driven Retrospective",
    desc: "Production release completed cleanly via blue/green deployment. Team runs retrospective powered by BalaBoard with maximum 2 high-impact continuous improvement items assigned with quantifiable KPIs.",
    ceremony: "Sprint Retrospective (BalaBoard)",
    action: "Process Kaizen Ownership Assignment",
    proof: "Action Items Tracked and Resolved in Next Sprint",
    cx: 385
  }
};

let currentScale = 3;
let currentCadenceDay = 1;
let cadenceTimer = null;

function setSquadScale(scale) {
  const targetScale = parseInt(scale, 10);
  if (!scaleConfigs[targetScale]) return;
  currentScale = targetScale;
  const cfg = scaleConfigs[targetScale];

  [1, 3, 5].forEach(s => {
    const capBtn = document.getElementById(`cap-btn-${s}`);
    if (capBtn) {
      capBtn.className = s === targetScale
        ? "cap-btn px-2.5 py-1 rounded bg-ink text-canvas font-mono text-xs font-semibold transition-colors"
        : "cap-btn px-2.5 py-1 rounded text-ink-muted font-mono text-xs font-medium transition-colors hover:text-ink";
    }

    const scaleBtn = document.getElementById(`scale-btn-${s}`);
    if (scaleBtn) {
      scaleBtn.className = s === targetScale
        ? "scale-btn px-3 py-1.5 rounded bg-ink text-canvas font-mono text-xs font-semibold transition-colors"
        : "scale-btn px-3 py-1.5 rounded text-ink-muted font-mono text-xs font-medium transition-colors hover:text-ink";
    }
  });

  const burndownSyncBadge = document.getElementById('burndown-sync-badge');
  if (burndownSyncBadge) {
    burndownSyncBadge.innerText = `Synchronized to ${cfg.squadCount} Squad${cfg.squadCount > 1 ? 's' : ''} (${cfg.baselineSP} SP)`;
  }

  const roiBurndownBadge = document.getElementById('roi-burndown-sync-badge');
  if (roiBurndownBadge) {
    roiBurndownBadge.innerHTML = `<span class="material-symbols-outlined text-[13px]">tune</span><span>Sprint Burndown Target: ${cfg.baselineSP} SP / Sprint</span>`;
  }

  const calcHours = document.getElementById('calc-hours');
  if (calcHours) calcHours.innerText = cfg.hours;
  const calcVelocity = document.getElementById('calc-velocity');
  if (calcVelocity) calcVelocity.innerText = cfg.velocity;
  const calcValue = document.getElementById('calc-value');
  if (calcValue) calcValue.innerText = cfg.value;

  const indicator = document.getElementById('engine-baseline-indicator');
  if (indicator) indicator.innerHTML = `<span class="w-1.5 h-1.5 rounded-full bg-sage"></span> ${cfg.indicator}`;

  const timeboxLabel = document.getElementById('cadence-timebox-label');
  if (timeboxLabel) timeboxLabel.innerText = `10-Day Timebox · ${cfg.baselineSP} SP Baseline`;

  const denom = document.getElementById('counter-sp-total-denom');
  if (denom) denom.innerText = `/ ${cfg.baselineSP} SP`;

  const gridTop = document.getElementById('svg-grid-top');
  if (gridTop) gridTop.innerText = cfg.gridLabels.top;
  const gridMidHigh = document.getElementById('svg-grid-midhigh');
  if (gridMidHigh) gridMidHigh.innerText = cfg.gridLabels.midHigh;
  const gridMidLow = document.getElementById('svg-grid-midlow');
  if (gridMidLow) gridMidLow.innerText = cfg.gridLabels.midLow;

  const footD1 = document.getElementById('footer-sp-d1');
  if (footD1) footD1.innerHTML = `<span class="w-1.5 h-1.5 rounded-full bg-terracotta"></span> Day 1 (${cfg.baselineSP} SP)`;

  const ghostPts = [];
  for (let d = 1; d <= 10; d++) {
    ghostPts.push(`L ${cadenceProtocolMeta[d].cx} ${cfg.days[d].cy}`);
  }
  const ghostPath = document.getElementById('burndown-ghost-path');
  if (ghostPath) {
    ghostPath.setAttribute('d', `M ${cadenceProtocolMeta[1].cx} ${cfg.days[1].cy} ` + ghostPts.slice(1).join(' '));
  }

  selectDay(currentCadenceDay);
}

function selectDay(dayNum) {
  const day = Math.max(1, Math.min(10, parseInt(dayNum, 10)));
  currentCadenceDay = day;
  const cfg = scaleConfigs[currentScale];
  const meta = cadenceProtocolMeta[day];
  const dayData = cfg.days[day];
  if (!cfg || !meta || !dayData) return;

  document.querySelectorAll('.day-btn').forEach((btn, idx) => {
    btn.className = idx + 1 === day
      ? "day-btn h-9 px-3 rounded-md bg-terracotta text-canvas font-mono text-xs font-semibold shadow-xs transition-colors"
      : "day-btn h-9 px-3 rounded-md bg-card hover:bg-canvas-warm text-ink border border-sand-border font-mono text-xs transition-colors";
  });

  const slider = document.getElementById('sprint-slider');
  if (slider && parseInt(slider.value, 10) !== day) {
    slider.value = day;
  }
  const sliderInd = document.getElementById('slider-day-indicator');
  if (sliderInd) sliderInd.innerText = meta.sliderText;

  const spLeft = document.getElementById('counter-sp-left');
  if (spLeft) spLeft.innerText = dayData.spLeft;
  const spSub = document.getElementById('counter-sp-sub');
  if (spSub) spSub.innerText = `${dayData.spBurned} SP Completed`;

  const pctBurned = document.getElementById('counter-pct-burned');
  if (pctBurned) pctBurned.innerText = `${dayData.pctBurned}%`;
  const progBar = document.getElementById('counter-progress-bar');
  if (progBar) progBar.style.width = `${dayData.pctBurned}%`;

  const pace = document.getElementById('counter-pace');
  if (pace) pace.innerText = meta.pace;
  const paceSub = document.getElementById('counter-pace-sub');
  if (paceSub) paceSub.innerText = meta.paceSub;

  const tag = document.getElementById('burndown-status-tag');
  if (tag) tag.innerText = `${dayData.pctBurned}% BURNED`;

  const pts = [];
  for (let d = 1; d <= day; d++) {
    pts.push(`${cadenceProtocolMeta[d].cx},${cfg.days[d].cy}`);
  }
  const polyline = document.getElementById('burndown-realized-line');
  if (polyline) polyline.setAttribute('points', pts.join(' '));

  const area = document.getElementById('burndown-area');
  if (area) {
    const areaPts = [...pts, `${meta.cx},140`, `${cadenceProtocolMeta[1].cx},140`];
    area.setAttribute('points', areaPts.join(' '));
  }

  const node = document.getElementById('day-node');
  if (node) { node.setAttribute('cx', meta.cx); node.setAttribute('cy', dayData.cy); }
  const pulse = document.getElementById('day-node-pulse');
  if (pulse) { pulse.setAttribute('cx', meta.cx); pulse.setAttribute('cy', dayData.cy); }

  const badge = document.getElementById('day-node-badge');
  const badgeText = document.getElementById('day-node-text');
  if (badge && badgeText) {
    badge.setAttribute('transform', `translate(${meta.cx}, ${dayData.cy})`);
    badgeText.innerText = `${dayData.spLeft} SP`;
  }

  const dayBadge = document.getElementById('cadence-day-badge');
  if (dayBadge) dayBadge.innerText = meta.title;
  const phaseBadge = document.getElementById('cadence-phase-badge');
  if (phaseBadge) phaseBadge.innerText = meta.phase;
  const spBadge = document.getElementById('cadence-sp-badge');
  if (spBadge) spBadge.innerText = `${dayData.spLeft} SP Remaining`;

  const headline = document.getElementById('cadence-headline');
  if (headline) headline.innerText = meta.headline;
  const desc = document.getElementById('cadence-description');
  if (desc) desc.innerText = meta.desc;

  const ceremony = document.getElementById('cadence-ceremony');
  if (ceremony) ceremony.innerText = meta.ceremony;
  const action = document.getElementById('cadence-action');
  if (action) action.innerText = meta.action;
  const artifact = document.getElementById('cadence-artifact');
  if (artifact) {
    if (day === 1) {
      artifact.innerText = `Committed Sprint Backlog (${cfg.baselineSP} SP)`;
    } else {
      artifact.innerText = (day === 2 ? 'Contract Schema & Swagger DTOs' :
                           day === 3 ? 'Initial Vertical Slices on Staging' :
                           day === 4 ? 'Bézier Dependency Matrix Updates' :
                           day === 5 ? '2 Refined Backlog Sprints Buffered' :
                           day === 6 ? 'Playwright E2E & OWASP Scan Report' :
                           day === 7 ? 'PO Acceptance Sign-off Matrix' :
                           day === 8 ? 'Candidate Build Signed & Tagged' :
                           day === 9 ? 'Executive Showcase Summary' : 'Action Items & Production Tag v2.4');
    }
  }
  const proof = document.getElementById('cadence-proof');
  if (proof) proof.innerText = meta.proof;
}

function onSliderInput(val) {
  selectDay(val);
}

function toggleSprintSimulation() {
  const icon = document.getElementById('sim-toggle-icon');
  const text = document.getElementById('sim-toggle-text');
  const btn = document.getElementById('btn-toggle-sim');

  if (cadenceTimer) {
    clearInterval(cadenceTimer);
    cadenceTimer = null;
    if (icon) icon.innerText = "play_arrow";
    if (text) text.innerText = "Resume Cadence Auto-Run";
    if (btn) btn.className = "h-9 px-4 rounded-md bg-ink hover:bg-terracotta text-canvas font-mono text-xs font-medium flex items-center gap-1.5 transition-colors shadow-xs";
  } else {
    if (currentCadenceDay >= 10) selectDay(1);
    if (icon) icon.innerText = "pause";
    if (text) text.innerText = "Pause Simulation";
    if (btn) btn.className = "h-9 px-4 rounded-md bg-terracotta text-canvas font-mono text-xs font-medium flex items-center gap-1.5 transition-colors shadow-xs";

    cadenceTimer = setInterval(() => {
      let next = currentCadenceDay + 1;
      if (next > 10) next = 1;
      selectDay(next);
    }, 1400);
  }
}

function resetSprintSimulation() {
  if (cadenceTimer) {
    clearInterval(cadenceTimer);
    cadenceTimer = null;
  }
  const icon = document.getElementById('sim-toggle-icon');
  const text = document.getElementById('sim-toggle-text');
  const btn = document.getElementById('btn-toggle-sim');
  if (icon) icon.innerText = "play_arrow";
  if (text) text.innerText = "Play Cadence Auto-Run";
  if (btn) btn.className = "h-9 px-4 rounded-md bg-ink hover:bg-terracotta text-canvas font-mono text-xs font-medium flex items-center gap-1.5 transition-colors shadow-xs";
  selectDay(1);
}

const saasAppsDatabase = {
  'career-portal': {
    title: "Scrum Master Career Portal & 58+ Role CRM",
    category: "Enterprise Agile CRM",
    archBadge: "React 18 / Vite / TypeScript",
    innovation: "Eliminates recruiter and applicant misalignment through transparent capability-mapped matching. Embeds automated Section 44ADA $40k-$75k tax calculation shields, team Retro Studio, and a VC startup hiring directory.",
    tags: ["React 18", "TypeScript", "Section 44ADA Shield", "Retro Studio", "Kanban Engine"],
    metrics: [
      { label: "Pipeline Scale", desc: "58+ Curated Live Scrum Roles" },
      { label: "Tax Shield", desc: "Section 44ADA $40k-$75k Optimization" }
    ],
    launchUrl: "https://layyzee.github.io/scrum-master-career-portal/",
    sourceUrl: "https://github.com/layyzee/scrum-master-career-portal"
  },
  'balaboard': {
    title: "BalaBoard Agile Retrospective Studio",
    category: "Agile Ceremony Canvas",
    archBadge: "React 19 / TypeScript / Web Audio API",
    innovation: "Built to eliminate $15/user/mo Miro license sprawl while removing cloud vendor latency. Rebuilt in React 19 and TypeScript with 8 agile retrospective frameworks (Sailboat, 4Ls, DAKI, Mad/Sad/Glad), interactive sticky notes, live dot voting, zero-dependency Web Audio timer chimes, and 1-click Jira CSV commitment export.",
    tags: ["React 19", "TypeScript", "Tailwind CSS", "Web Audio API", "8 Retro Frameworks", "Jira RFC 4180"],
    metrics: [
      { label: "Agile Frameworks", desc: "8 Production templates (Sailboat, 4Ls, DAKI, etc.)" },
      { label: "Sprint Chimes", desc: "Zero-latency Web Audio API chord synthesizers" }
    ],
    launchUrl: "https://layyzee.github.io/scrum-master-career-portal/retro-studio/",
    sourceUrl: "https://github.com/layyzee/balaboard"
  },
  'specforge': {
    title: "SpecForge AI Requirement Diagnostic Studio",
    category: "Enterprise AI & BDD",
    archBadge: "React 19 / TypeScript / BDD Synthesizer",
    innovation: "Engineered to dismantle the #1 cause of sprint spillover: ambiguous, defect-ridden requirements. Built with modern React 19, TypeScript, and Tailwind, it executes real-time multi-axis INVEST compliance audits, detects missing negative error states, and synthesizes copy-ready BDD Gherkin test suites with 1-click Jira Cloud export.",
    tags: ["React 19", "TypeScript", "INVEST Audit", "BDD Gherkin", "Jira RFC 4180"],
    metrics: [
      { label: "Spillover Defense", desc: "Catches 5 vulnerability classes before dev coding" },
      { label: "Test Automation", desc: "Given-When-Then Gherkin scenarios with 1-click export" }
    ],
    launchUrl: "https://layyzee.github.io/scrum-master-career-portal/specforge/",
    sourceUrl: "https://github.com/layyzee/scrum-master-career-portal"
  },
  'sprintpoker': {
    title: "SprintPoker Precision Planning",
    category: "Estimation Engine",
    archBadge: "Web Audio API / RFC 4180",
    innovation: "Engineered to dismantle sprint planning fatigue and cognitive bias during estimation. Features 4 customizable sizing decks, live consensus deviation analysis, and an RFC 4180 CSV export pipeline.",
    tags: ["Web Audio API", "RFC 4180 Pipeline", "Fibonacci Engine", "Real-Time SSE"],
    metrics: [
      { label: "Estimation Decks", desc: "4 Standards (Fibonacci, T-Shirt, Risk, Modified)" },
      { label: "Synthesizer Chimes", desc: "Web Audio synth chords per round reveal" }
    ],
    launchUrl: "https://layyzee.github.io/scrum-master-career-portal/poker.html",
    sourceUrl: "https://github.com/layyzee/SprintPoker"
  },
  'apptracker': {
    title: "AppTracker Pro Enterprise Pipeline CRM",
    category: "Enterprise Recruitment CRM",
    archBadge: "React 19 / TypeScript / Vite / Tailwind",
    innovation: "Replaces fragmented spreadsheets with a high-fidelity recruitment CRM. Features 6-stage drag-and-drop Kanban with celebratory confetti, ⌘K command palette spotlight, Privacy Shield toggle (masking company names & salaries when screen-sharing with recruiters), and real-time conversion telemetry across 77 verified opportunities.",
    tags: ["React 19", "TypeScript", "Tailwind CSS", "Kanban Drag & Drop", "Privacy Shield", "⌘K Spotlight"],
    metrics: [
      { label: "Pipeline Scale", desc: "77 Real-world verified enterprise applications" },
      { label: "Privacy Protection", desc: "1-Click Client Privacy Shield for live recruiter screen-shares" }
    ],
    launchUrl: "https://layyzee.github.io/tracker.html",
    sourceUrl: "https://github.com/layyzee/scrum-master-career-portal"
  },
  'pi-planner': {
    title: "PI Planner SAFe® 6.0 Program Board",
    category: "Enterprise Scaled Agile",
    archBadge: "Bézier Math / Scaled Agile",
    innovation: "Solves cross-squad dependency bottlenecks in SAFe® Agile Release Trains. Computes dynamic Bézier curves between cross-team feature deliveries and binds to a 4-column ROAM risk categorization matrix.",
    tags: ["Bézier Curve Math", "ROAM Matrix", "SAFe® 6.0 ART", "Fist-of-Five"],
    metrics: [
      { label: "Dependency Math", desc: "Dynamic cubic Bézier curve collision detection" },
      { label: "Risk Management", desc: "Resolved, Owned, Accepted, Mitigated matrix" }
    ],
    launchUrl: "https://layyzee.github.io/scrum-master-career-portal/pi-planner.html",
    sourceUrl: "https://github.com/layyzee/PIPlanner"
  },
  'balagpt': {
    title: "BalaGPT Personal AI SaaS",
    category: "GenAI Platform",
    archBadge: "Groq Llama-3.3 70B / Node 22 SQLite",
    innovation: "Provides sprint masters and engineering squads with instantaneous spec extraction. Runs on Groq's LPUs delivering ultra-fast 820 tokens/sec streaming with Node 22 native SQLite vector persistence.",
    tags: ["Groq SDK", "Llama-3.3 70B", "Node 22 Native SQLite", "RAG Pipeline"],
    metrics: [
      { label: "Inference Speed", desc: "820 tokens/sec sustained streaming" },
      { label: "Vector Persistence", desc: "Native embedded Node 22 SQLite store" }
    ],
    launchUrl: "https://balagpt.onrender.com",
    sourceUrl: "https://github.com/layyzee/chatgpt-web"
  },
  'slotcraft': {
    title: "SlotCraft Smart Appointment & Queue SaaS",
    category: "Full-Stack Healthcare Queue SaaS",
    archBadge: "Next.js 16 / React 19 / Embedded SQLite / Web Audio",
    innovation: "Engineered to eliminate chaotic clinic waiting rooms and expensive $100+/mo cloud EHR software. Runs 100% locally with zero cloud subscription fees, powered by embedded node:sqlite. Features patient self-booking, live delay buffers with WhatsApp tracking, 80mm POS thermal slip printing, multi-doctor room routing, printable Rx letterheads, and a full-screen Waiting Room TV mode with auto-chimes.",
    tags: ["Next.js App Router", "React 19", "Tailwind CSS", "Embedded node:sqlite", "Web Audio Chimes", "POS Thermal Print", "WhatsApp Telemetry"],
    metrics: [
      { label: "Cost Efficiency", desc: "100% Zero Monthly Cloud Fees ($0/mo SQLite local)" },
      { label: "Patient Flow", desc: "Live self-service token tracking with QR & WhatsApp sync" }
    ],
    launchUrl: "https://github.com/layyzee/slotcraft",
    sourceUrl: "https://github.com/layyzee/slotcraft"
  },
  'apex-agile': {
    title: "Apex Agile — High-Performance Delivery Platform & Jira Evolution",
    category: "Agile Delivery Suite & Jira Evolution",
    archBadge: "Next.js 16 / React 19 / Embedded node:sqlite / Tailwind v4",
    innovation: "Sub-50ms local-first Jira alternative built for Senior Scrum Masters and Agile Delivery Leads. Delivers 100% of Atlassian Jira Software's core hierarchy and backlog mechanics with a high-craft Linear/Apple aesthetic and zero cloud database fees. Features full 3-tier issue hierarchy (Epics → Stories/Bugs/Tasks → Subtasks), sprint lifecycle engine with incomplete issue rollover ceremonies, real-time client-side JQL query engine, 1-click executive Change Advisory Board (CAB) release notes generator, and Live Daily Standup Mode with speaker turn timers and Web Audio synthesized chimes.",
    tags: ["Next.js 16", "React 19", "Embedded node:sqlite", "Tailwind CSS v4", "Jira 3-Tier Hierarchy", "JQL Real-Time Parser", "CAB Release Generator", "Daily Standup Zen Mode", "Web Audio API"],
    metrics: [
      { label: "Query Latency", desc: "Sub-5ms local SQLite query execution" },
      { label: "Cloud Cost", desc: "100% Free / ₹0 Cloud Database Monthly Fees" }
    ],
    launchUrl: "https://apex-agile.vercel.app",
    sourceUrl: "https://github.com/layyzee/apex-agile"
  },
  'sai-satcharitra': {
    title: "Sri Sai Satcharitra Holy Reader & Meditation Suite",
    category: "PWA & Native Cross-Platform Suite",
    archBadge: "Vanilla PWA / Web Audio API / Wi-Fi Sync / APK & macOS",
    innovation: "Complete 100% offline holy literature reader containing all 51 chapters, 52 Divine Sayings, and Daily Aartis. Features real-time Web Audio synthesized Tanpura meditation drone, temple bell chimes, 7-day Saptah Parayan schedule, responsive tablet/phone dual-column grid, floating ergonomic thumb toolbar, and Wi-Fi Cross-Device Auto-Sync with portable base64 sync keys across 3 liturgical reading modes.",
    tags: ["PWA", "Web Audio API", "Android APK", "macOS App", "Offline-First", "Tanpura Synthesizer", "Wi-Fi Cross-Device Sync"],
    metrics: [
      { label: "Offline Storage", desc: "100% Zero-Network full 51 chapter offline suite" },
      { label: "Audio Synthesis", desc: "Real-time zero-asset Web Audio Tanpura generator" }
    ],
    launchUrl: "https://layyzee.github.io/sai-satcharitra-reader/",
    sourceUrl: "https://github.com/layyzee/sai-satcharitra-reader"
  },
  'clash-3d': {
    title: "3D Clash of Clans Agile Citadel Portfolio",
    category: "Interactive 3D Three.js WebGL",
    archBadge: "Three.js / WebGL / Procedural Geometry / Web Audio",
    innovation: "Gamified 3D floating village island portfolio that visualizes enterprise Agile achievements and delivery roadmaps. Features an interactive 3D Town Hall, procedural waterfall, interactive project buildings, obstacle discovery revealing Agile engineering facts, and cinematic fly-through 3D camera tours.",
    tags: ["Three.js", "WebGL", "3D Camera Animation", "Sound FX Synthesis", "Gamified Portfolio", "Lilita One Game Typography"],
    metrics: [
      { label: "3D Engine", desc: "60fps WebGL floating island with real-time lighting" },
      { label: "Interactive Tour", desc: "Autonomous cinematic camera flight paths" }
    ],
    launchUrl: "https://github.com/layyzee/clash_portfolio_3d",
    sourceUrl: "https://github.com/layyzee/clash_portfolio_3d"
  }
};

function filterSaaS(category, activeBtn) {
  document.querySelectorAll('.saas-tab').forEach(tab => {
    tab.className = "saas-tab px-3 py-1.5 rounded text-xs font-mono font-medium text-ink-muted hover:text-ink transition-colors";
    tab.setAttribute('aria-pressed', 'false');
  });
  if (activeBtn) {
    activeBtn.className = "saas-tab px-3 py-1.5 rounded text-xs font-mono font-semibold bg-[#244B39] text-white transition-colors";
    activeBtn.setAttribute('aria-pressed', 'true');
  }

  document.querySelectorAll('.saas-card').forEach(card => {
    const cardCat = card.getAttribute('data-category');
    if (category === 'all' || cardCat === category) {
      card.style.display = "flex";
    } else {
      card.style.display = "none";
    }
  });
}

let lastFocusedBeforeModal = null;

function openSaaSModal(appId) {
  const data = saasAppsDatabase[appId];
  if (!data) return;
  lastFocusedBeforeModal = document.activeElement;

  document.getElementById('modal-app-title').innerText = data.title;
  document.getElementById('modal-app-category').innerText = data.category;
  document.getElementById('modal-app-arch').innerText = data.archBadge;
  document.getElementById('modal-app-innovation').innerText = data.innovation;

  const tagsContainer = document.getElementById('modal-app-tags');
  tagsContainer.innerHTML = '';
  data.tags.forEach(tag => {
    const span = document.createElement('span');
    span.className = "px-2.5 py-1 rounded bg-canvas-warm border border-sand-border font-mono text-xs text-ink";
    span.innerText = tag;
    tagsContainer.appendChild(span);
  });

  const metricsContainer = document.getElementById('modal-app-metrics');
  metricsContainer.innerHTML = '';
  data.metrics.forEach(m => {
    const div = document.createElement('div');
    div.className = "p-3 rounded-md bg-canvas-warm border border-sand-border flex flex-col";
    div.innerHTML = `<span class="font-mono text-xs uppercase text-ink-muted">${m.label}</span><span class="text-xs font-medium text-ink mt-0.5">${m.desc}</span>`;
    metricsContainer.appendChild(div);
  });

  document.getElementById('modal-btn-launch').href = data.launchUrl;
  document.getElementById('modal-btn-source').href = data.sourceUrl;

  const modal = document.getElementById('saas-modal');
  modal.classList.remove('hidden');
  const closeBtn = modal.querySelector('button[aria-label="Close project details"]');
  if (closeBtn) closeBtn.focus();
}

function closeSaaSModal() {
  const modal = document.getElementById('saas-modal');
  const wasOpen = modal && !modal.classList.contains('hidden');
  if (modal) modal.classList.add('hidden');
  if (wasOpen && lastFocusedBeforeModal && typeof lastFocusedBeforeModal.focus === 'function') {
    lastFocusedBeforeModal.focus();
    lastFocusedBeforeModal = null;
  }
}

function toggleVelocityTooltip(event, card) {
  event.stopPropagation();
  const isActive = card.classList.contains('active');
  document.querySelectorAll('.tooltip-trigger').forEach(c => {
    c.classList.remove('active');
    c.setAttribute('aria-expanded', 'false');
  });
  if (!isActive) {
    card.classList.add('active');
    card.setAttribute('aria-expanded', 'true');
  }
}

document.addEventListener('click', (e) => {
  if (!e.target.closest('.tooltip-trigger')) {
    document.querySelectorAll('.tooltip-trigger').forEach(c => {
      c.classList.remove('active');
      c.setAttribute('aria-expanded', 'false');
    });
  }
  const modal = document.getElementById('saas-modal');
  if (e.target === modal) {
    closeSaaSModal();
  }
});

document.addEventListener('keydown', (e) => {
  if (e.key === 'Escape') {
    closeSaaSModal();
    closeRecruiterModal();
    closeMobileDrawer();
  }
});

function copyToClipboard(text, btn) {
  function showSuccess() {
    if (!btn) return;
    const originalHTML = btn.innerHTML;
    btn.innerHTML = `<span class="material-symbols-outlined text-[15px] text-sage">check</span><span class="text-sage font-semibold">Copied!</span>`;
    setTimeout(() => {
      btn.innerHTML = originalHTML;
    }, 2000);
  }

  if (navigator.clipboard && navigator.clipboard.writeText) {
    navigator.clipboard.writeText(text).then(showSuccess).catch(() => {
      fallbackCopy(text);
      showSuccess();
    });
  } else {
    fallbackCopy(text);
    showSuccess();
  }

  function fallbackCopy(str) {
    try {
      const el = document.createElement("textarea");
      el.value = str;
      el.setAttribute("readonly", "");
      el.style.position = "absolute";
      el.style.left = "-9999px";
      document.body.appendChild(el);
      el.select();
      document.execCommand("copy");
      document.body.removeChild(el);
    } catch (e) {
      console.warn("Clipboard fallback failed", e);
    }
  }
}

// Initialize on page load
document.addEventListener('DOMContentLoaded', () => {
  setSquadScale(3);
});


// Mobile Navigation Drawer Functions
function toggleMobileDrawer() {
  const drawer = document.getElementById('mobileDrawer');
  const backdrop = document.getElementById('mobileDrawerBackdrop');
  const menuBtn = document.getElementById('mobile-menu-btn');
  if (drawer.classList.contains('translate-x-full')) {
    drawer.classList.remove('translate-x-full');
    backdrop.classList.remove('hidden');
    if (menuBtn) menuBtn.setAttribute('aria-expanded', 'true');
  } else {
    closeMobileDrawer();
  }
}

function closeMobileDrawer() {
  const drawer = document.getElementById('mobileDrawer');
  const backdrop = document.getElementById('mobileDrawerBackdrop');
  const menuBtn = document.getElementById('mobile-menu-btn');
  if (drawer) drawer.classList.add('translate-x-full');
  if (backdrop) backdrop.classList.add('hidden');
  if (menuBtn) menuBtn.setAttribute('aria-expanded', 'false');
}

window.addEventListener('resize', () => {
  if (window.innerWidth >= 1024) {
    closeMobileDrawer();
  }
});

// Recruiter Command Palette (⌘K) Functions
function openRecruiterModal() {
  lastFocusedBeforeModal = document.activeElement;
  const modal = document.getElementById('recruiter-modal');
  if (modal) {
    modal.classList.remove('hidden');
    modal.classList.add('flex');
    const input = document.getElementById('modal-search');
    if (input) {
      input.value = "";
      input.focus();
      filterModalCommands("");
    }
  }
}

function closeRecruiterModal() {
  const modal = document.getElementById('recruiter-modal');
  const wasOpen = modal && !modal.classList.contains('hidden');
  if (modal) {
    modal.classList.add('hidden');
    modal.classList.remove('flex');
  }
  if (wasOpen && lastFocusedBeforeModal && typeof lastFocusedBeforeModal.focus === 'function') {
    lastFocusedBeforeModal.focus();
    lastFocusedBeforeModal = null;
  }
}

function filterModalCommands(query) {
  const q = query.toLowerCase().trim();
  const items = document.querySelectorAll(".modal-item");
  let visibleCount = 0;
  items.forEach(item => {
    const text = item.innerText.toLowerCase();
    if (!q || text.includes(q)) {
      item.style.display = 'flex';
      visibleCount++;
    } else {
      item.style.display = 'none';
    }
  });
  const emptyState = document.getElementById('modal-empty-state');
  if (emptyState) {
    emptyState.classList.toggle('hidden', visibleCount > 0);
  }
}

function filterCaseStudies(domain, activeBtn) {
  document.querySelectorAll('.case-tab').forEach(tab => {
    tab.className = "case-tab px-3 py-1.5 rounded text-xs font-mono font-medium text-ink-muted hover:text-ink transition-colors";
    tab.setAttribute('aria-pressed', 'false');
  });
  if (activeBtn) {
    activeBtn.className = "case-tab px-3 py-1.5 rounded text-xs font-mono font-semibold bg-[#244B39] text-white transition-colors";
    activeBtn.setAttribute('aria-pressed', 'true');
  }
  document.querySelectorAll('.case-card').forEach(card => {
    const match = domain === 'all' || card.getAttribute('data-domain') === domain;
    card.style.display = match ? 'flex' : 'none';
  });
}

function copyRecruiterSummary(btn) {
  const summary = [
    "Balaji Palani — Senior Scrum Master & Agile Delivery Lead (CSM®, SAFe® 6.0 SSM)",
    "Experience: 7+ yrs IT (React, AWS, CI/CD) | 4+ yrs Dedicated Scrum Master",
    "Impact: +20% velocity, -40% mid-sprint blockers (UK BFSI); 10-team ART PI Planning (Verizon)",
    "Availability: 0 Days Notice (Immediate Joiner) | Mumbai / Remote / Hybrid",
    "Links: https://layyzee.github.io/ | https://linkedin.com/in/balajipalani92 | balajinia@gmail.com | +91-7540015522"
  ].join("\n");
  copyToClipboard(summary, btn);
}

// Trap Tab focus inside open modals for WCAG 2.1 AA compliance
document.addEventListener("keydown", (e) => {
  if (e.key !== "Tab") return;
  const openModal = ['recruiter-modal', 'saas-modal']
    .map(id => document.getElementById(id))
    .find(el => el && !el.classList.contains('hidden'));
  if (!openModal) return;

  const focusable = Array.from(openModal.querySelectorAll(
    'a[href], button:not([disabled]), input:not([disabled]), [tabindex]:not([tabindex="-1"])'
  )).filter(el => el.offsetParent !== null);
  if (focusable.length === 0) return;

  const first = focusable[0];
  const last = focusable[focusable.length - 1];
  if (e.shiftKey && document.activeElement === first) {
    e.preventDefault();
    last.focus();
  } else if (!e.shiftKey && document.activeElement === last) {
    e.preventDefault();
    first.focus();
  }
});

// Global Keyboard Shortcut: ⌘K or Ctrl+K & Escape
document.addEventListener("keydown", (e) => {
  if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === "k") {
    e.preventDefault();
    const modal = document.getElementById('recruiter-modal');
    if (modal && !modal.classList.contains('hidden')) {
      closeRecruiterModal();
    } else {
      openRecruiterModal();
    }
  }
  if (e.key === "Escape") {
    closeRecruiterModal();
    closeMobileDrawer();
    closeSaaSModal();
  }
});

// Close modal when clicking outside
document.addEventListener("click", (e) => {
  const recModal = document.getElementById('recruiter-modal');
  if (e.target === recModal) {
    closeRecruiterModal();
  }
});

let lenisInstance = null;

  function initLenis() {
    lenisInstance = new Lenis({
      duration: 1.2,
      easing: (t) => Math.min(1, 1.001 - Math.pow(2, -10 * t)),
      orientation: 'vertical',
      gestureOrientation: 'vertical',
      smoothWheel: true,
      wheelMultiplier: 1.0,
      touchMultiplier: 1.5,
    });
    window.lenis = lenisInstance;

    function raf(time) {
      lenisInstance.raf(time);
      requestAnimationFrame(raf);
    }
    requestAnimationFrame(raf);

    // 1. Reading Progress Bar (linked to scroll)
    const progressBar = document.getElementById('scroll-progress-bar');
    if (progressBar) {
      lenisInstance.on('scroll', ({ progress }) => {
        progressBar.style.width = `${Math.min(100, Math.max(0, progress * 100))}%`;
      });
    }

    // 2. Prevent background scroll interference inside all modals and drawers
    document.querySelectorAll('#saas-modal, #recruiter-modal, #mobileDrawer').forEach(el => {
      el.setAttribute('data-lenis-prevent', '');
    });

    // Pause Lenis when any modal opens, resume when closed
    const modalOpeners = ['openSaaSModal', 'openRecruiterModal'];
    modalOpeners.forEach(fn => {
      if (window[fn]) {
        const orig = window[fn];
        window[fn] = function(...args) {
          if (lenisInstance) lenisInstance.stop();
          return orig.apply(this, args);
        };
      }
    });

    const modalClosers = ['closeSaaSModal', 'closeRecruiterModal', 'closeMobileDrawer'];
    modalClosers.forEach(fn => {
      if (window[fn]) {
        const orig = window[fn];
        window[fn] = function(...args) {
          if (lenisInstance) lenisInstance.start();
          return orig.apply(this, args);
        };
      }
    });

    if (window.toggleMobileDrawer) {
      const origToggle = window.toggleMobileDrawer;
      window.toggleMobileDrawer = function(...args) {
        origToggle.apply(this, args);
        const drawer = document.getElementById('mobileDrawer');
        if (drawer && !drawer.classList.contains('translate-x-full')) {
          if (lenisInstance) lenisInstance.stop();
        } else {
          if (lenisInstance) lenisInstance.start();
        }
      };
    }

    // Header hairline border only when scrolled past top
    const siteHeader = document.getElementById('site-header');
    if (siteHeader) {
      const syncHeaderBorder = () => {
        if (window.scrollY > 8) {
          siteHeader.classList.remove('border-transparent');
          siteHeader.classList.add('border-sand-border/80', 'shadow-xs');
        } else {
          siteHeader.classList.add('border-transparent');
          siteHeader.classList.remove('border-sand-border/80', 'shadow-xs');
        }
      };
      window.addEventListener('scroll', syncHeaderBorder, { passive: true });
      syncHeaderBorder();
    }

    // Smooth anchor navigation with header offset (respects reduced motion)
    const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    document.querySelectorAll('a[href^="#"]').forEach(anchor => {
      anchor.addEventListener('click', function(e) {
        const targetId = this.getAttribute('href');
        if (targetId && targetId !== '#' && document.querySelector(targetId)) {
          e.preventDefault();
          lenisInstance.scrollTo(targetId, { offset: -70, duration: prefersReducedMotion ? 0 : 1.2 });
        }
      });
    });

    // Initialize GSAP Stat Counters & React Bits Scramble Text
    initStatCounters();
    initDecryptedText();
  }

  // 3. GSAP Scroll-Triggered Stat Number Roll-Ups
  function initStatCounters() {
    const counterElements = document.querySelectorAll('.stat-counter');
    if (!counterElements.length) return;

    const observer = new IntersectionObserver((entries, obs) => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          const el = entry.target;
          obs.unobserve(el);

          const target = parseFloat(el.getAttribute('data-target') || '0');
          const prefix = el.getAttribute('data-prefix') || '';
          const suffix = el.getAttribute('data-suffix') || '';
          const decimals = parseInt(el.getAttribute('data-decimals') || '0', 10);

          const state = { val: 0 };
          if (window.gsap) {
            gsap.to(state, {
              val: target,
              duration: 1.5,
              ease: 'power2.out',
              onUpdate: () => {
                const formatted = decimals > 0 ? state.val.toFixed(decimals) : Math.round(state.val).toString();
                el.textContent = `${prefix}${formatted}${suffix}`;
              }
            });
          }
        }
      });
    }, { threshold: 0.15 });

    counterElements.forEach(el => observer.observe(el));
  }

  // 4. React Bits Style: Decrypted / Scramble Text Effect on Page Load
  function initDecryptedText() {
    const badge = document.getElementById('scramble-cert-badge');
    if (!badge) return;

    const targetText = badge.textContent.trim();
    const chars = '!/[]{}—=+*^?#01';
    const duration = 850;
    const startTime = performance.now();
    const len = targetText.length;

    function frame(now) {
      const elapsed = now - startTime;
      const progress = Math.min(1, elapsed / duration);
      const solved = Math.floor(progress * len);

      let str = '';
      for (let i = 0; i < len; i++) {
        if (i < solved || targetText[i] === ' ' || targetText[i] === '·') {
          str += targetText[i];
        } else {
          str += chars[Math.floor(Math.random() * chars.length)];
        }
      }
      badge.textContent = str;

      if (progress < 1) {
        requestAnimationFrame(frame);
      } else {
        badge.textContent = targetText;
      }
    }
    requestAnimationFrame(frame);
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', initLenis);
  } else {
    initLenis();
  }
