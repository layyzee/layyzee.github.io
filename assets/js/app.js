(function () {
  // 1. Mobile Navigation Drawer
  const mobileBtn = document.getElementById('mobile-nav-btn');
  const mobilePanel = document.getElementById('mobile-nav-panel');
  if (mobileBtn && mobilePanel) {
    const closeMobile = () => {
      mobilePanel.setAttribute('hidden', '');
      mobileBtn.setAttribute('aria-expanded', 'false');
    };
    mobileBtn.addEventListener('click', () => {
      const isHidden = mobilePanel.hasAttribute('hidden');
      if (isHidden) {
        mobilePanel.removeAttribute('hidden');
        mobileBtn.setAttribute('aria-expanded', 'true');
      } else {
        closeMobile();
      }
    });
    document.querySelectorAll('.mobile-nav-link').forEach((link) => {
      link.addEventListener('click', closeMobile);
    });
    document.addEventListener('keydown', (e) => {
      if (e.key === 'Escape') closeMobile();
    });
  }

  // 2. Interactive 10-Day Sprint Cadence
  const sprintData = {
    1: {
      left: '150 SP',
      burn: '0%',
      bar: 'w-1',
      label: 'Day 1 · Planning & Readiness Gate',
      title: 'Nothing enters the sprint half-baked',
      desc: "Every story committed on Day 1 has signed-off acceptance criteria, finalized Figma screens, and agreed API payload contracts. Anything blocked stays out until it's ready."
    },
    3: {
      left: '126 SP',
      burn: '16%',
      bar: 'w-1/6',
      label: 'Day 3 · Mock API Sync',
      title: 'Cross-squad dependencies unblocked early',
      desc: 'Mock API contract testing verified between backend and portal teams under our under-24-hour blocker escalation rule.'
    },
    5: {
      left: '82 SP',
      burn: '45%',
      bar: 'w-1/2',
      label: 'Day 5 · Mid-Sprint Check',
      title: 'Protected focus keeps PRs moving',
      desc: '3.5-hour daily uninterrupted focus blocks keep code review throughput ahead of the ideal burndown line.'
    },
    8: {
      left: '30 SP',
      burn: '80%',
      bar: 'w-4/5',
      label: 'Day 8 · Code Freeze & QA',
      title: 'Automated regression & security gates',
      desc: 'Feature branches merged to staging with BDD Gherkin suites and OWASP checks passing before release prep.'
    },
    10: {
      left: '0 SP',
      burn: '100%',
      bar: 'w-full',
      label: 'Day 10 · Clean Release',
      title: '150 SP shipped, 0 stories spilled',
      desc: 'All committed work demonstrated to stakeholders, CAB release notes exported, and retro actions assigned.'
    }
  };

  document.querySelectorAll('.j-day').forEach((btn) => {
    btn.addEventListener('click', () => {
      const d = sprintData[btn.dataset.day];
      if (!d) return;
      document.querySelectorAll('.j-day').forEach((b) => {
        b.classList.remove('border-teal', 'bg-white', 'font-semibold', 'text-ink');
        b.classList.add('border-transparent', 'text-slateText');
        b.setAttribute('aria-selected', 'false');
      });
      btn.classList.add('border-teal', 'bg-white', 'font-semibold', 'text-ink');
      btn.classList.remove('border-transparent', 'text-slateText');
      btn.setAttribute('aria-selected', 'true');
      document.getElementById('j-left').textContent = d.left;
      document.getElementById('j-burn').textContent = d.burn;
      document.getElementById('j-label').textContent = d.label;
      document.getElementById('j-title').textContent = d.title;
      document.getElementById('j-desc').textContent = d.desc;
      document.getElementById('j-bar').className = 'h-full bg-teal rounded-full transition-all ' + d.bar;
    });
  });

  // 3. Tools Tabs (Production Tools vs. Side Projects)
  document.querySelectorAll('.j-tab').forEach((t) => {
    t.addEventListener('click', () => {
      document.querySelectorAll('.j-tab').forEach((x) => {
        x.setAttribute('aria-selected', 'false');
        x.classList.remove('border-teal', 'font-semibold', 'text-ink');
        x.classList.add('border-transparent', 'text-slateText');
        document.getElementById(x.getAttribute('aria-controls')).setAttribute('hidden', '');
      });
      t.setAttribute('aria-selected', 'true');
      t.classList.add('border-teal', 'font-semibold', 'text-ink');
      t.classList.remove('border-transparent', 'text-slateText');
      document.getElementById(t.getAttribute('aria-controls')).removeAttribute('hidden');
    });
  });

  // 4. Honest ROI Estimator with smooth numeric tween
  const roiScales = {
    1: { hours: 50, sp: 36, value: 48 },
    3: { hours: 150, sp: 108, value: 144 },
    5: { hours: 250, sp: 180, value: 240 }
  };
  let currentRoi = { hours: 150, sp: 108, value: 144 };
  const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  const tweenValue = (el, from, to, formatFn) => {
    if (prefersReduced || from === to) {
      el.textContent = formatFn(to);
      return;
    }
    const start = performance.now();
    const duration = 280;
    const step = (now) => {
      const t = Math.min(1, (now - start) / duration);
      const eased = 1 - Math.pow(1 - t, 3);
      el.textContent = formatFn(Math.round(from + (to - from) * eased));
      if (t < 1) requestAnimationFrame(step);
    };
    requestAnimationFrame(step);
  };

  document.querySelectorAll('.roi-scale-btn').forEach((btn) => {
    btn.addEventListener('click', () => {
      const target = roiScales[btn.dataset.scale];
      if (!target) return;
      document.querySelectorAll('.roi-scale-btn').forEach((b) => {
        b.classList.remove('bg-navy', 'text-white', 'font-semibold');
        b.classList.add('text-slateText');
        b.setAttribute('aria-pressed', 'false');
      });
      btn.classList.add('bg-navy', 'text-white', 'font-semibold');
      btn.classList.remove('text-slateText');
      btn.setAttribute('aria-pressed', 'true');

      tweenValue(document.getElementById('roi-hours'), currentRoi.hours, target.hours, (v) => `${v} hrs/mo`);
      tweenValue(document.getElementById('roi-sp'), currentRoi.sp, target.sp, (v) => `+${v} SP`);
      tweenValue(document.getElementById('roi-value'), currentRoi.value, target.value, (v) => `$${v}k/yr`);
      currentRoi = { ...target };
    });
  });

  // 5. Wire 5-Day Audit checkboxes to the mailto link & live diagnostic preview
  const auditCta = document.getElementById('audit-cta');
  const auditPreview = document.getElementById('audit-preview');
  const auditChecks = document.querySelectorAll('.audit-check');
  const diagnosticHints = {
    'High sprint spillover': 'Automated DoR gate + WIP limits',
    'Long standups': '12-min flow-walk standup format',
    'Unclear tickets': 'INVEST story slicing + Gherkin AC',
    'Blocked PRs': '48h blocker SLA + mock API contracts'
  };
  if (auditCta && auditChecks.length) {
    const syncAuditLink = () => {
      const selected = Array.from(auditChecks)
        .filter((c) => c.checked)
        .map((c) => c.value);
      const base = 'mailto:balajinia@gmail.com?subject=' + encodeURIComponent('5-Day Sprint Health Audit');
      if (selected.length) {
        const body = 'Hi Balaji,\n\nWe would like to request a 5-day Sprint Health Audit.\nCurrent focus areas: ' + selected.join(', ') + '.\n';
        auditCta.href = base + '&body=' + encodeURIComponent(body);
        if (auditPreview) {
          const fixes = selected.map((s) => diagnosticHints[s]).filter(Boolean);
          auditPreview.textContent = 'Suggested Day-1 focus: ' + fixes.join(' · ');
          auditPreview.removeAttribute('hidden');
        }
      } else {
        auditCta.href = base;
        if (auditPreview) auditPreview.setAttribute('hidden', '');
      }
    };
    auditChecks.forEach((c) => c.addEventListener('change', syncAuditLink));
  }

  // 6. 1-Click Copy Recruiter Brief
  const copyBriefBtn = document.getElementById('copy-brief-btn');
  if (copyBriefBtn) {
    copyBriefBtn.addEventListener('click', () => {
      const summary = [
        'Balaji Palani — Senior Scrum Master & Agile Delivery Lead (CSM®, SAFe® 6.0 SSM)',
        'Experience: 7.5+ yrs IT (React, AWS, CI/CD) | 4.5+ yrs Dedicated Scrum Master',
        'Impact: 68% → 88%+ sprint predictability & -40% impediments (MITS Global); 10-team Verizon ART PI Planning (Incedo)',
        'Availability: 0 Days Notice (Immediate Joiner) | Remote, Hybrid, or Relocation',
        'Links: https://layyzee.github.io/ | https://linkedin.com/in/balajipalani92 | balajinia@gmail.com | +91-7540015522'
      ].join('\n');

      const original = copyBriefBtn.textContent;
      const done = () => {
        copyBriefBtn.textContent = 'Copied Brief ✓';
        setTimeout(() => { copyBriefBtn.textContent = original; }, 2000);
      };

      if (navigator.clipboard && navigator.clipboard.writeText) {
        navigator.clipboard.writeText(summary).then(done).catch(done);
      } else {
        done();
      }
    });
  }

  // 7. Expandable Key Deliverables per Experience Role
  document.querySelectorAll('.role-toggle').forEach((btn) => {
    btn.addEventListener('click', () => {
      const panel = document.getElementById(btn.getAttribute('aria-controls'));
      if (!panel) return;
      const isExpanded = btn.getAttribute('aria-expanded') === 'true';
      btn.setAttribute('aria-expanded', String(!isExpanded));
      const icon = btn.querySelector('.material-symbols-outlined');
      if (icon) icon.style.transform = !isExpanded ? 'rotate(180deg)' : 'rotate(0deg)';
      if (isExpanded) {
        panel.setAttribute('hidden', '');
      } else {
        panel.removeAttribute('hidden');
      }
    });
  });

  // 8. React Bits-style Cursor Spotlight (desktop fine pointer only)
  if (!prefersReduced && !window.matchMedia('(pointer: coarse)').matches) {
    document.querySelectorAll('.spotlight-card').forEach((card) => {
      card.addEventListener('mousemove', (e) => {
        const rect = card.getBoundingClientRect();
        card.style.setProperty('--mx', `${e.clientX - rect.left}px`);
        card.style.setProperty('--my', `${e.clientY - rect.top}px`);
      });
    });
  }

  // 9. Lenis Smooth Scroll + 2px Reading Progress Bar
  const progressEl = document.getElementById('scroll-progress');
  const updateProgress = () => {
    if (!progressEl) return;
    const max = document.documentElement.scrollHeight - window.innerHeight;
    const pct = max > 0 ? Math.min(100, Math.max(0, (window.scrollY / max) * 100)) : 0;
    progressEl.style.width = `${pct}%`;
  };
  window.addEventListener('scroll', updateProgress, { passive: true });
  updateProgress();

  if (!prefersReduced && window.Lenis) {
    const lenis = new window.Lenis({ duration: 1.05, smoothWheel: true });
    function raf(time) {
      lenis.raf(time);
      requestAnimationFrame(raf);
    }
    requestAnimationFrame(raf);
  }
})();
