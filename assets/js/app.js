(function () {
  // 1. Mobile Navigation Drawer (Animated)
  const mobileBtn = document.getElementById('mobile-nav-btn');
  const mobilePanel = document.getElementById('mobile-nav-panel');
  if (mobileBtn && mobilePanel) {
    const closeMobile = () => {
      mobilePanel.classList.remove('is-open');
      mobilePanel.setAttribute('aria-hidden', 'true');
      mobilePanel.setAttribute('inert', '');
      mobileBtn.setAttribute('aria-expanded', 'false');
    };
    const openMobile = () => {
      mobilePanel.classList.add('is-open');
      mobilePanel.setAttribute('aria-hidden', 'false');
      mobilePanel.removeAttribute('inert');
      mobileBtn.setAttribute('aria-expanded', 'true');
    };
    mobileBtn.addEventListener('click', () => {
      const isOpen = mobilePanel.classList.contains('is-open');
      if (isOpen) {
        closeMobile();
      } else {
        openMobile();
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

  // 6b. Hero shortcut for Recruiter Brief & Audit email fallback
  const heroCopyBrief = document.getElementById('hero-copy-brief');
  if (heroCopyBrief && copyBriefBtn) {
    heroCopyBrief.addEventListener('click', () => {
      copyBriefBtn.click();
      const orig = heroCopyBrief.textContent;
      heroCopyBrief.textContent = 'Brief copied';
      setTimeout(() => { heroCopyBrief.textContent = orig; }, 2000);
    });
  }

  const copyEmailBtn = document.getElementById('copy-email-btn');
  if (copyEmailBtn) {
    copyEmailBtn.addEventListener('click', () => {
      const label = copyEmailBtn.querySelector('span:last-child');
      const orig = label ? label.textContent : '';
      const done = () => {
        if (label) {
          label.textContent = 'Copied balajinia@gmail.com';
          setTimeout(() => { label.textContent = orig; }, 2200);
        }
      };
      if (navigator.clipboard && navigator.clipboard.writeText) {
        navigator.clipboard.writeText('balajinia@gmail.com').then(done).catch(done);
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

  // 7b. Recruiter & CTO FAQ Accordion
  document.querySelectorAll('.faq-toggle').forEach((btn) => {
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

  // 8. GPU-composited 2px Reading Progress Bar (native smooth scroll, zero wheel lag)
  const progressEl = document.getElementById('scroll-progress');
  let progressTicking = false;
  const updateProgress = () => {
    progressTicking = false;
    if (!progressEl) return;
    const max = document.documentElement.scrollHeight - window.innerHeight;
    const ratio = max > 0 ? Math.min(1, Math.max(0, window.scrollY / max)) : 0;
    progressEl.style.transform = `scaleX(${ratio})`;
  };
  window.addEventListener('scroll', () => {
    if (!progressTicking) {
      progressTicking = true;
      requestAnimationFrame(updateProgress);
    }
  }, { passive: true });
  updateProgress();

  // 10. Subtle Section Reveal (below-the-fold sections)
  if (!prefersReduced && 'IntersectionObserver' in window) {
    const sections = document.querySelectorAll('main > section');
    const obs = new IntersectionObserver((entries, observer) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add('is-visible');
          observer.unobserve(entry.target);
        }
      });
    }, { threshold: 0.08 });
    sections.forEach((sec) => {
      sec.classList.add('reveal-up');
      obs.observe(sec);
    });
  }

  // 11. ⌘K Quick-Jump & Recruiter Actions Palette
  const cmdkModal = document.getElementById('cmdk-modal');
  const cmdkTrigger = document.getElementById('cmdk-trigger');
  const cmdkClose = document.getElementById('cmdk-close');
  const cmdkSearch = document.getElementById('cmdk-search');
  const cmdkEmpty = document.getElementById('cmdk-empty');
  const cmdkCopyBtn = document.getElementById('cmdk-copy-brief');
  let lastFocusedEl = null;

  const filterCmdk = (q) => {
    const term = q.toLowerCase().trim();
    let count = 0;
    document.querySelectorAll('.cmdk-item').forEach((item) => {
      const match = !term || item.innerText.toLowerCase().includes(term);
      if (match) {
        item.removeAttribute('hidden');
        count++;
      } else {
        item.setAttribute('hidden', '');
      }
    });
    if (cmdkEmpty) {
      if (count === 0) cmdkEmpty.removeAttribute('hidden');
      else cmdkEmpty.setAttribute('hidden', '');
    }
  };

  const openCmdk = () => {
    if (!cmdkModal) return;
    lastFocusedEl = document.activeElement;
    cmdkModal.removeAttribute('hidden');
    if (cmdkSearch) {
      cmdkSearch.value = '';
      filterCmdk('');
      cmdkSearch.focus();
    }
  };

  const closeCmdk = () => {
    if (!cmdkModal || cmdkModal.hasAttribute('hidden')) return;
    cmdkModal.setAttribute('hidden', '');
    if (lastFocusedEl && typeof lastFocusedEl.focus === 'function') {
      lastFocusedEl.focus();
      lastFocusedEl = null;
    }
  };

  if (cmdkTrigger) cmdkTrigger.addEventListener('click', openCmdk);
  if (cmdkClose) cmdkClose.addEventListener('click', closeCmdk);
  if (cmdkSearch) cmdkSearch.addEventListener('input', (e) => filterCmdk(e.target.value));
  if (cmdkModal) {
    cmdkModal.addEventListener('click', (e) => {
      if (e.target === cmdkModal) closeCmdk();
    });
  }
  document.querySelectorAll('.cmdk-jump').forEach((link) => {
    link.addEventListener('click', closeCmdk);
  });
  if (cmdkCopyBtn && copyBriefBtn) {
    cmdkCopyBtn.addEventListener('click', () => {
      copyBriefBtn.click();
      closeCmdk();
    });
  }

  document.addEventListener('keydown', (e) => {
    if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === 'k') {
      e.preventDefault();
      if (cmdkModal && cmdkModal.hasAttribute('hidden')) openCmdk();
      else closeCmdk();
    } else if (e.key === 'Escape') {
      closeCmdk();
    } else if (e.key === 'Tab' && cmdkModal && !cmdkModal.hasAttribute('hidden')) {
      const focusable = Array.from(cmdkModal.querySelectorAll('a[href], button:not([disabled]), input:not([disabled])'))
        .filter((el) => !el.hasAttribute('hidden') && el.offsetParent !== null);
      if (!focusable.length) return;
      const first = focusable[0];
      const last = focusable[focusable.length - 1];
      if (e.shiftKey && document.activeElement === first) {
        e.preventDefault();
        last.focus();
      } else if (!e.shiftKey && document.activeElement === last) {
        e.preventDefault();
        first.focus();
      }
    }
  });

  // 12. Gliding Pill Navigation + Scroll-Spy
  const primaryNav = document.getElementById('primary-nav');
  const navPill = document.getElementById('nav-pill');
  const navLinks = Array.from(document.querySelectorAll('#primary-nav .nav-link'));
  let activeNavId = 'experience';

  const movePillTo = (linkEl) => {
    if (!navPill || !primaryNav || !linkEl) return;
    navPill.style.opacity = '1';
    navPill.style.width = `${linkEl.offsetWidth}px`;
    navPill.style.transform = `translateX(${linkEl.offsetLeft}px)`;
  };

  if (primaryNav && navPill && navLinks.length) {
    navLinks.forEach((link) => {
      link.addEventListener('mouseenter', () => movePillTo(link));
    });
    primaryNav.addEventListener('mouseleave', () => {
      const activeEl = navLinks.find((l) => l.dataset.nav === activeNavId) || navLinks[0];
      movePillTo(activeEl);
    });

    if ('IntersectionObserver' in window) {
      const spyTargets = navLinks.map((l) => document.getElementById(l.dataset.nav)).filter(Boolean);
      const spyObserver = new IntersectionObserver((entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            activeNavId = entry.target.id;
            const activeEl = navLinks.find((l) => l.dataset.nav === activeNavId);
            if (activeEl) movePillTo(activeEl);
          }
        });
      }, { rootMargin: '-35% 0px -55% 0px' });
      spyTargets.forEach((sec) => spyObserver.observe(sec));
    }
    requestAnimationFrame(() => movePillTo(navLinks[0]));
  }

  // 13. Live WIP Limit & Flow Simulator
  const wipStates = {
    on: {
      buildCap: '2 / 3 WIP',
      buildCapClass: 'text-teal font-semibold',
      qaCap: '1 / 2 WIP',
      qaCapClass: 'text-teal font-semibold',
      doneCap: '4 Done',
      cycle: '2.1 days',
      pred: '88%+',
      spill: '0 stories',
      build: ['APEX-201 · Auth Token Refresh', 'APEX-204 · PSD2 Webhook Retry'],
      qa: ['APEX-198 · OWASP DoD Gate'],
      done: ['APEX-191 · JQL Query Engine', 'APEX-192 · 1-Click CAB Notes', 'APEX-195 · Mock API Contract', 'APEX-196 · Standup Flow View']
    },
    off: {
      buildCap: '5 / ∞ WIP',
      buildCapClass: 'text-steel font-semibold',
      qaCap: '3 / ∞ WIP',
      qaCapClass: 'text-steel font-semibold',
      doneCap: '1 Done',
      cycle: '7.4 days',
      pred: '68%',
      spill: '4 stories',
      build: ['APEX-201 · Context Switching', 'APEX-202 · Unrefined Scope', 'APEX-203 · Stalled PR', 'APEX-204 · Blocked API', 'APEX-205 · Half-Started UI'],
      qa: ['APEX-198 · Queue Bottleneck', 'APEX-199 · Missing AC', 'APEX-200 · Late Regression'],
      done: ['APEX-191 · JQL Query Engine']
    }
  };

  const renderWip = (mode) => {
    const s = wipStates[mode];
    if (!s) return;
    const makeCards = (items, isDone) => items.map((t) => (
      `<div class="px-3 py-2 rounded-lg bg-white border ${isDone ? 'border-sand text-ink' : 'border-mist text-ink'} font-mono">${t}</div>`
    )).join('');

    const colBuild = document.getElementById('wip-col-build');
    const colQa = document.getElementById('wip-col-qa');
    const colDone = document.getElementById('wip-col-done');
    if (colBuild) colBuild.innerHTML = makeCards(s.build, false);
    if (colQa) colQa.innerHTML = makeCards(s.qa, false);
    if (colDone) colDone.innerHTML = makeCards(s.done, true);

    const bCap = document.getElementById('wip-col-build-cap');
    const qCap = document.getElementById('wip-col-qa-cap');
    const dCap = document.getElementById('wip-col-done-cap');
    if (bCap) { bCap.textContent = s.buildCap; bCap.className = s.buildCapClass; }
    if (qCap) { qCap.textContent = s.qaCap; qCap.className = s.qaCapClass; }
    if (dCap) { dCap.textContent = s.doneCap; }

    document.getElementById('wip-cycle').textContent = s.cycle;
    document.getElementById('wip-pred').textContent = s.pred;
    document.getElementById('wip-spill').textContent = s.spill;
  };

  document.querySelectorAll('.wip-btn').forEach((btn) => {
    btn.addEventListener('click', () => {
      document.querySelectorAll('.wip-btn').forEach((b) => {
        b.classList.remove('bg-teal', 'text-white', 'font-semibold');
        b.classList.add('text-slateText');
        b.setAttribute('aria-pressed', 'false');
      });
      btn.classList.add('bg-teal', 'text-white', 'font-semibold');
      btn.classList.remove('text-slateText');
      btn.setAttribute('aria-pressed', 'true');
      renderWip(btn.dataset.wip);
    });
  });
  renderWip('on');

  // 14. Pointer-driven Gradient Border Flashlight (across adjacent cards)
  const canHoverFine = window.matchMedia('(hover: hover) and (pointer: fine)').matches;
  const beamCards = Array.from(document.querySelectorAll('.border-beam'));
  if (canHoverFine && beamCards.length) {
    const visibleCards = new Set();
    const pointer = { x: 0, y: 0, active: false };
    let rafId = 0;
    const radius = 240;

    if ('IntersectionObserver' in window) {
      const io = new IntersectionObserver((entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) visibleCards.add(entry.target);
          else {
            visibleCards.delete(entry.target);
            entry.target.style.setProperty('--fx-on', '0');
          }
        });
      });
      beamCards.forEach((card) => io.observe(card));
    } else {
      beamCards.forEach((card) => visibleCards.add(card));
    }

    const updateFlashlight = () => {
      rafId = 0;
      if (!pointer.active) {
        visibleCards.forEach((card) => card.style.setProperty('--fx-on', '0'));
        return;
      }
      // Batch DOM reads before writes to avoid layout thrashing
      const targets = Array.from(visibleCards);
      const rects = targets.map((card) => card.getBoundingClientRect());

      for (let i = 0; i < targets.length; i++) {
        const rect = rects[i];
        const x = pointer.x - rect.left;
        const y = pointer.y - rect.top;
        const dx = Math.max(0, -x, x - rect.width);
        const dy = Math.max(0, -y, y - rect.height);
        const lit = Math.hypot(dx, dy) < radius;
        const style = targets[i].style;
        if (lit) {
          style.setProperty('--fx-x', `${x.toFixed(1)}px`);
          style.setProperty('--fx-y', `${y.toFixed(1)}px`);
          style.setProperty('--fx-on', '1');
        } else {
          style.setProperty('--fx-on', '0');
        }
      }
    };

    const scheduleUpdate = () => {
      if (!rafId) rafId = requestAnimationFrame(updateFlashlight);
    };

    const clearFlashlight = () => {
      pointer.active = false;
      scheduleUpdate();
    };

    document.addEventListener('pointermove', (e) => {
      if (e.pointerType && e.pointerType !== 'mouse' && e.pointerType !== 'pen') return;
      pointer.x = e.clientX;
      pointer.y = e.clientY;
      pointer.active = true;
      scheduleUpdate();
    }, { passive: true });

    window.addEventListener('scroll', () => {
      if (pointer.active) scheduleUpdate();
    }, { passive: true });
    window.addEventListener('resize', () => {
      if (pointer.active) scheduleUpdate();
    }, { passive: true });
    window.addEventListener('blur', clearFlashlight);
    document.documentElement.addEventListener('mouseleave', clearFlashlight);
    document.addEventListener('pointercancel', clearFlashlight);
  }

})();
