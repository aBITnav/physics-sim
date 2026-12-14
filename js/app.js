/* ==========================================================================
   Physics Sim — Main Router, Controls Binder & Animation Loop
   ========================================================================== */
(() => {
  const navEl = document.getElementById('chapterNav');
  const searchEl = document.getElementById('chapterSearch');
  const pillsEl = document.getElementById('sectionPills');
  const sidebarEl = document.getElementById('sidebar');

  const badgeEl = document.getElementById('chapterBadge');
  const titleEl = document.getElementById('chapterTitle');
  const simLabelEl = document.getElementById('simCanvasLabel');
  const graphLabelEl = document.getElementById('graphCanvasLabel');
  const eqEl = document.getElementById('mainEquation');
  const readoutEl = document.getElementById('liveReadout');
  const controlsEl = document.getElementById('controlsContainer');
  const metricsEl = document.getElementById('metricsStrip');
  const hcvEl = document.getElementById('hcvContainer');

  const simCanvas = document.getElementById('simCanvas');
  const graphCanvas = document.getElementById('graphCanvas');

  const btnPlayPause = document.getElementById('btnPlayPause');
  const btnReset = document.getElementById('btnReset');
  const btnSlowMo = document.getElementById('btnSlowMo');
  const btnPrev = document.getElementById('btnPrev');
  const btnNext = document.getElementById('btnNext');
  const menuToggle = document.getElementById('menuToggle');

  const SECTION_NAMES = {
    1: 'Section I · Class 11 Mechanics',
    2: 'Section II · Class 11 Thermal & Waves',
    3: 'Section III · Class 12 Electromagnetism',
    4: 'Section IV · Class 12 Optics & Modern Physics',
  };

  let activeSectionFilter = 'all';
  let activeChapter = null;
  let params = {};
  let simState = {};
  let playing = true;
  let slowMo = false;
  let lastTs = 0;

  function renderNav() {
    const q = (searchEl.value || '').trim().toLowerCase();
    navEl.innerHTML = '';
    const grouped = { 1: [], 2: [], 3: [], 4: [] };
    for (const ch of PhysSim.chapters) {
      if (activeSectionFilter !== 'all' && String(ch.section) !== activeSectionFilter) continue;
      if (q && !(ch.title.toLowerCase().includes(q) || ch.keywords.toLowerCase().includes(q) || ch.id.includes(q))) continue;
      grouped[ch.section].push(ch);
    }

    for (const sec of [1, 2, 3, 4]) {
      const list = grouped[sec];
      if (!list.length) continue;
      const hdr = document.createElement('div');
      hdr.className = 'nav-section-header';
      hdr.innerHTML = `<span>${SECTION_NAMES[sec]}</span><span>${list.length}</span>`;
      navEl.appendChild(hdr);
      for (const ch of list) {
        const btn = document.createElement('button');
        btn.className = 'nav-item' + (activeChapter && activeChapter.id === ch.id ? ' active' : '');
        btn.innerHTML = `<span class="nav-num">${String(ch.num).padStart(2, '0')}</span><span>${ch.title}</span>`;
        btn.addEventListener('click', () => {
          selectChapter(ch.id);
          sidebarEl.classList.remove('open');
        });
        navEl.appendChild(btn);
      }
    }
  }

  function buildControls(ch) {
    controlsEl.innerHTML = '';
    params = {};
    for (const c of ch.controls) {
      params[c.key] = c.default;
      const row = document.createElement('div');
      row.className = 'control-row';
      if (c.type === 'select') {
        row.innerHTML = `
          <div class="control-top"><span class="control-label">${c.label}</span></div>
          <select class="control-select" data-key="${c.key}">
            ${c.options.map((o) => `<option value="${o.value}" ${o.value === c.default ? 'selected' : ''}>${o.label}</option>`).join('')}
          </select>`;
        const sel = row.querySelector('select');
        sel.addEventListener('change', () => {
          params[c.key] = sel.value;
          resetSim();
        });
      } else {
        const fmt = (v) => `${Number(v).toFixed(c.dec ?? (c.step < 1 ? 2 : 0))}${c.unit ? ' ' + c.unit : ''}`;
        row.innerHTML = `
          <div class="control-top">
            <span class="control-label">${c.label}</span>
            <span class="control-val" id="val-${c.key}">${fmt(c.default)}</span>
          </div>
          <input type="range" min="${c.min}" max="${c.max}" step="${c.step}" value="${c.default}" data-key="${c.key}" />`;
        const inp = row.querySelector('input');
        const valEl = row.querySelector(`#val-${c.key}`);
        inp.addEventListener('input', () => {
          params[c.key] = parseFloat(inp.value);
          valEl.textContent = fmt(params[c.key]);
          if (c.resetOnChange) resetSim();
        });
      }
      controlsEl.appendChild(row);
    }
  }

  function renderHCV(ch) {
    hcvEl.innerHTML = `
      <div class="hcv-block">
        <h4>Physical Intuition (Why It Happens)</h4>
        <p>${ch.hcv.intuition}</p>
      </div>
      <div class="hcv-block law">
        <h4>Fundamental Law &amp; Key Relations</h4>
        <p>${ch.hcv.law}</p>
        <div class="hcv-formula">${ch.hcv.formula}</div>
      </div>
      <div class="hcv-block trap">
        <h4>Classic H.C. Verma Conceptual Trap</h4>
        <p>${ch.hcv.trap}</p>
      </div>
    `;
  }

  function resetSim() {
    if (!activeChapter) return;
    simState = activeChapter.init ? activeChapter.init(params) : { t: 0 };
  }

  function selectChapter(id) {
    const ch = PhysSim.chapters.find((c) => c.id === id) || PhysSim.chapters[0];
    if (!ch) return;
    activeChapter = ch;
    window.history.replaceState(null, '', '#' + ch.id);

    badgeEl.textContent = `Ch ${String(ch.num).padStart(2, '0')} · Class ${ch.grade} · Section ${['', 'I', 'II', 'III', 'IV'][ch.section]}`;
    titleEl.textContent = ch.title;
    simLabelEl.textContent = ch.simTitle;
    graphLabelEl.textContent = ch.graphTitle;
    eqEl.textContent = ch.equation;

    buildControls(ch);
    renderHCV(ch);
    metricsEl.innerHTML = '';
    resetSim();
    renderNav();
  }

  function updateMetrics(items) {
    if (!items || !items.length) return;
    if (metricsEl.childElementCount !== items.length) {
      metricsEl.innerHTML = items.map((m, i) => `
        <div class="metric-chip">
          <div class="metric-k" id="mk-${i}">${m.k}</div>
          <div class="metric-v" id="mv-${i}">${m.v}</div>
        </div>`).join('');
    } else {
      items.forEach((m, i) => {
        const kel = document.getElementById(`mk-${i}`);
        if (kel && kel.textContent !== m.k) kel.textContent = m.k;
        const el = document.getElementById(`mv-${i}`);
        if (el) el.textContent = m.v;
      });
    }
  }

  function tick(ts) {
    if (!lastTs) lastTs = ts;
    const rawDt = Math.min(0.05, (ts - lastTs) / 1000);
    lastTs = ts;
    const dt = playing ? rawDt * (slowMo ? 0.3 : 1.0) : 0;

    if (activeChapter) {
      if (activeChapter.step && dt > 0) activeChapter.step(simState, params, dt);
      const s = PhysSim.prepCanvas(simCanvas);
      const g = PhysSim.prepCanvas(graphCanvas);
      const out = activeChapter.render(s, g, simState, params) || {};
      if (out.readout) readoutEl.textContent = out.readout;
      if (out.metrics) updateMetrics(out.metrics);
    }
    requestAnimationFrame(tick);
  }

  // Events
  btnPlayPause.addEventListener('click', () => {
    playing = !playing;
    btnPlayPause.textContent = playing ? '⏸ Pause' : '▶ Play';
  });
  btnReset.addEventListener('click', resetSim);
  btnSlowMo.addEventListener('click', () => {
    slowMo = !slowMo;
    btnSlowMo.textContent = slowMo ? '🐢 0.3×' : '🐢 1.0×';
    btnSlowMo.classList.toggle('active-toggle', slowMo);
  });
  btnPrev.addEventListener('click', () => {
    const idx = PhysSim.chapters.findIndex((c) => c.id === activeChapter.id);
    selectChapter(PhysSim.chapters[(idx - 1 + PhysSim.chapters.length) % PhysSim.chapters.length].id);
  });
  btnNext.addEventListener('click', () => {
    const idx = PhysSim.chapters.findIndex((c) => c.id === activeChapter.id);
    selectChapter(PhysSim.chapters[(idx + 1) % PhysSim.chapters.length].id);
  });
  menuToggle.addEventListener('click', () => sidebarEl.classList.toggle('open'));

  searchEl.addEventListener('input', renderNav);
  pillsEl.addEventListener('click', (e) => {
    const btn = e.target.closest('.sec-pill');
    if (!btn) return;
    pillsEl.querySelectorAll('.sec-pill').forEach((b) => b.classList.remove('active'));
    btn.classList.add('active');
    activeSectionFilter = btn.dataset.section;
    renderNav();
  });

  window.addEventListener('keydown', (e) => {
    if (e.target.tagName === 'INPUT' || e.target.tagName === 'SELECT') return;
    if (e.code === 'Space') { e.preventDefault(); btnPlayPause.click(); }
    else if (e.key === 'r' || e.key === 'R') resetSim();
    else if (e.key === 'ArrowRight') btnNext.click();
    else if (e.key === 'ArrowLeft') btnPrev.click();
  });

  // 3D Orbit Drag on main simulation canvas
  let dragStart = null;
  simCanvas.style.cursor = 'grab';
  simCanvas.addEventListener('pointerdown', (e) => {
    e.preventDefault();
    dragStart = { x: e.clientX, y: e.clientY, yaw: PhysSim.cam.yaw, pitch: PhysSim.cam.pitch };
    PhysSim.cam.dragging = true;
    simCanvas.style.cursor = 'grabbing';
    simCanvas.setPointerCapture(e.pointerId);
  });
  simCanvas.addEventListener('pointermove', (e) => {
    if (!dragStart) return;
    PhysSim.cam.yaw = dragStart.yaw + (e.clientX - dragStart.x) * 0.009;
    PhysSim.cam.pitch = Math.max(-1.15, Math.min(1.25, dragStart.pitch + (e.clientY - dragStart.y) * 0.008));
  });
  const endDrag = () => { dragStart = null; PhysSim.cam.dragging = false; simCanvas.style.cursor = 'grab'; };
  simCanvas.addEventListener('pointerup', endDrag);
  simCanvas.addEventListener('pointercancel', endDrag);

  window.addEventListener('hashchange', () => {
    const h = (window.location.hash || '').replace('#', '');
    if (h && (!activeChapter || activeChapter.id !== h)) selectChapter(h);
  });

  // Boot from URL hash or Ch 1
  const initialHash = (window.location.hash || '').replace('#', '');
  selectChapter(initialHash || (PhysSim.chapters[0] && PhysSim.chapters[0].id));
  requestAnimationFrame(tick);
})();
