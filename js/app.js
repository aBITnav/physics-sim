/*
 * Copyright (c) 2018-2026 eAbhiSoft — Abhinav Jha (aBITnav)
 * Licensed under the eAbhiSoft Public License v1.0 (EASL-1.0)
 * SPDX-License-Identifier: LicenseRef-EASL-1.0
 * https://eabhisoft.github.io/eAbhiSoft/license.html
 */

/* ==========================================================================
   Physics Sim — Unified 5-Mode Controller
     Modes: shaders | advanced | irodov | quiz | curriculum
   ========================================================================== */
(() => {
  const shellEl = document.getElementById('workspaceShell');
  const modeTabsEl = document.getElementById('modeTabs');
  const toggleSidebarBtn = document.getElementById('toggleSidebarBtn');

  const searchWrapEl = document.getElementById('searchWrap');
  const searchEl = document.getElementById('sidebarSearch');
  const filtersEl = document.getElementById('sidebarFilters');
  const listEl = document.getElementById('sidebarList');

  // Mode panes
  const panes = {
    shaders: document.getElementById('view-shaders'),
    sim: document.getElementById('view-sim'),
    irodov: document.getElementById('view-irodov'),
    quiz: document.getElementById('view-quiz'),
  };

  // Shader DOM
  const webglCanvas = document.getElementById('webglCanvas');
  const shaderBadge = document.getElementById('shaderBadge');
  const shaderTitle = document.getElementById('shaderTitle');
  const shaderEq = document.getElementById('shaderEq');
  const shaderControls = document.getElementById('shaderControls');
  const shaderDesc = document.getElementById('shaderDesc');
  const shaderHcv = document.getElementById('shaderHcv');
  const shPlayBtn = document.getElementById('shPlayBtn');
  const shResetBtn = document.getElementById('shResetBtn');

  // Sim DOM (shared by Advanced & 26-Ch Curriculum)
  const badgeEl = document.getElementById('chapterBadge');
  const titleEl = document.getElementById('chapterTitle');
  const simLabelEl = document.getElementById('simCanvasLabel');
  const graphLabelEl = document.getElementById('graphCanvasLabel');
  const eqEl = document.getElementById('mainEquation');
  const readoutEl = document.getElementById('liveReadout');
  const controlsEl = document.getElementById('controlsContainer');
  const metricsEl = document.getElementById('metricsStrip');
  const hcvEl = document.getElementById('hcvContainer');
  const chapterQuizBox = document.getElementById('chapterQuizBox');
  const simCanvas = document.getElementById('simCanvas');
  const graphCanvas = document.getElementById('graphCanvas');
  const btnPlayPause = document.getElementById('btnPlayPause');
  const btnReset = document.getElementById('btnReset');
  const btnSlowMo = document.getElementById('btnSlowMo');
  const btnAutoSpin = document.getElementById('btnAutoSpin');
  const btnPrev = document.getElementById('btnPrev');
  const btnNext = document.getElementById('btnNext');
  const inspectorTabsEl = document.getElementById('inspectorTabs');

  // Irodov DOM
  const irodovCanvas = document.getElementById('irodovCanvas');
  const irRankBadge = document.getElementById('irRankBadge');
  const irPartBadge = document.getElementById('irPartBadge');
  const irDiffBadge = document.getElementById('irDiffBadge');
  const irTitle = document.getElementById('irTitle');
  const irVizLabel = document.getElementById('irVizLabel');
  const irSliderLabel = document.getElementById('irSliderLabel');
  const irSlider = document.getElementById('irSlider');
  const irSliderVal = document.getElementById('irSliderVal');
  const irTopicTag = document.getElementById('irTopicTag');
  const irStatement = document.getElementById('irStatement');
  const irTrick = document.getElementById('irTrick');
  const irSteps = document.getElementById('irSteps');
  const irAnswer = document.getElementById('irAnswer');
  const irRevealBtn = document.getElementById('irRevealBtn');
  const irSolutionBody = document.getElementById('irSolutionBody');
  const irPrevBtn = document.getElementById('irPrevBtn');
  const irNextBtn = document.getElementById('irNextBtn');

  // Quiz Arena DOM
  const qzScore = document.getElementById('qzScore');
  const qzStreak = document.getElementById('qzStreak');
  const qzResetBtn = document.getElementById('qzResetBtn');
  const quizFiltersEl = document.getElementById('quizFilters');
  const quizStageCard = document.getElementById('quizStageCard');

  const SECTION_NAMES = {
    1: 'Section I · Mechanics',
    2: 'Section II · Thermal & Waves',
    3: 'Section III · Electromagnetism',
    4: 'Section IV · Optics & Modern',
  };

  // Global state
  let currentMode = 'shaders';
  let sidebarFilter = 'all';
  let playing = true;
  let slowMo = false;
  let lastTs = 0;

  // Shader state
  let activeShader = PhysSim.shaders[0];
  let shaderParams = {};
  let shaderTime = 0;
  const shaderMouse = { x: 0.5, y: 0.5 };

  // Sim state (Advanced or Curriculum)
  let activeChapter = null;
  let params = {};
  let simState = {};

  // Irodov state
  let activeIrodov = PhysSim.irodov[0];
  let irodovTime = 0;
  let irodovParamVal = 1.0;
  let irodovSolutionVisible = true;

  // Quiz state
  let quizFilter = 'all';
  let quizIdx = 0;
  let quizAnswered = {};
  let quizCorrectCount = 0;
  let quizTotalAnswered = 0;
  let quizStreakCount = 0;

  /* ------------------------------------------------------------------------
     Mode Switching & Context Sidebar Rendering
     ------------------------------------------------------------------------ */
  function setMode(mode, skipHash) {
    currentMode = mode;
    sidebarFilter = 'all';
    searchEl.value = '';

    modeTabsEl.querySelectorAll('.mode-tab').forEach((b) => {
      b.classList.toggle('active', b.dataset.mode === mode);
    });
    Object.values(panes).forEach((p) => p.classList.remove('active'));

    if (mode === 'shaders') {
      panes.shaders.classList.add('active');
      shellEl.classList.remove('sidebar-collapsed');
      selectShader(activeShader.id, skipHash);
    } else if (mode === 'advanced') {
      panes.sim.classList.add('active');
      shellEl.classList.remove('sidebar-collapsed');
      const cur = (activeChapter && activeChapter.isAdvanced) ? activeChapter.id : PhysSim.advanced[0].id;
      selectChapter(cur, skipHash);
    } else if (mode === 'curriculum') {
      panes.sim.classList.add('active');
      shellEl.classList.remove('sidebar-collapsed');
      const cur = (activeChapter && !activeChapter.isAdvanced) ? activeChapter.id : PhysSim.chapters[0].id;
      selectChapter(cur, skipHash);
    } else if (mode === 'irodov') {
      panes.irodov.classList.add('active');
      shellEl.classList.remove('sidebar-collapsed');
      selectIrodov(activeIrodov.rank, skipHash);
    } else if (mode === 'quiz') {
      panes.quiz.classList.add('active');
      shellEl.classList.add('sidebar-collapsed');
      if (!skipHash) window.history.replaceState(null, '', '#quiz');
      renderQuizArena();
    }
    renderSidebarFilters();
    renderSidebarList();
  }

  function renderSidebarFilters() {
    filtersEl.innerHTML = '';
    searchWrapEl.style.display = (currentMode === 'curriculum' || currentMode === 'irodov') ? 'block' : 'none';

    if (currentMode === 'curriculum') {
      const opts = [
        { k: 'all', l: 'All (26)' }, { k: '1', l: 'I · Mech' }, { k: '2', l: 'II · Therm' },
        { k: '3', l: 'III · EM' }, { k: '4', l: 'IV · Modern' },
      ];
      opts.forEach((o) => addFilterPill(o.k, o.l));
    } else if (currentMode === 'irodov') {
      const opts = [
        { k: 'all', l: 'All (100)' }, { k: '1', l: 'I · Mech (32)' }, { k: '2', l: 'II · Therm (16)' },
        { k: '3', l: 'III · EM (22)' }, { k: '4', l: 'IV · Waves (12)' }, { k: '5', l: 'V · Optics (10)' },
        { k: '6', l: 'VI · Atomic (8)' },
      ];
      opts.forEach((o) => addFilterPill(o.k, o.l));
    }
  }

  function addFilterPill(key, label) {
    const b = document.createElement('button');
    b.className = 'sec-pill' + (sidebarFilter === key ? ' active' : '');
    b.textContent = label;
    b.addEventListener('click', () => {
      sidebarFilter = key;
      filtersEl.querySelectorAll('.sec-pill').forEach((p) => p.classList.remove('active'));
      b.classList.add('active');
      renderSidebarList();
    });
    filtersEl.appendChild(b);
  }

  function renderSidebarList() {
    listEl.innerHTML = '';
    const q = (searchEl.value || '').trim().toLowerCase();

    if (currentMode === 'shaders') {
      const hdr = document.createElement('div');
      hdr.className = 'nav-section-header';
      hdr.innerHTML = `<span>GPU GLSL Shaders</span><span>${PhysSim.shaders.length}</span>`;
      listEl.appendChild(hdr);
      PhysSim.shaders.forEach((sh, idx) => {
        const btn = document.createElement('button');
        btn.className = 'nav-item' + (activeShader && activeShader.id === sh.id ? ' active' : '');
        btn.innerHTML = `<span class="nav-num">GL${idx + 1}</span><span>${sh.title}</span>`;
        btn.addEventListener('click', () => { selectShader(sh.id); closeMobileSidebar(); });
        listEl.appendChild(btn);
      });
    } else if (currentMode === 'advanced') {
      const hdr = document.createElement('div');
      hdr.className = 'nav-section-header';
      hdr.innerHTML = `<span>RK4 Chaos &amp; Nonlinear</span><span>${PhysSim.advanced.length}</span>`;
      listEl.appendChild(hdr);
      PhysSim.advanced.forEach((ch) => {
        const btn = document.createElement('button');
        btn.className = 'nav-item' + (activeChapter && activeChapter.id === ch.id ? ' active' : '');
        btn.innerHTML = `<span class="nav-num">A${ch.num}</span><span>${ch.title}</span>`;
        btn.addEventListener('click', () => { selectChapter(ch.id); closeMobileSidebar(); });
        listEl.appendChild(btn);
      });
    } else if (currentMode === 'curriculum') {
      const grouped = { 1: [], 2: [], 3: [], 4: [] };
      for (const ch of PhysSim.chapters) {
        if (sidebarFilter !== 'all' && String(ch.section) !== sidebarFilter) continue;
        if (q && !(ch.title.toLowerCase().includes(q) || ch.keywords.toLowerCase().includes(q) || ch.id.includes(q))) continue;
        grouped[ch.section].push(ch);
      }
      for (const sec of [1, 2, 3, 4]) {
        if (!grouped[sec].length) continue;
        const hdr = document.createElement('div');
        hdr.className = 'nav-section-header';
        hdr.innerHTML = `<span>${SECTION_NAMES[sec]}</span><span>${grouped[sec].length}</span>`;
        listEl.appendChild(hdr);
        grouped[sec].forEach((ch) => {
          const btn = document.createElement('button');
          btn.className = 'nav-item' + (activeChapter && activeChapter.id === ch.id ? ' active' : '');
          btn.innerHTML = `<span class="nav-num">${String(ch.num).padStart(2, '0')}</span><span>${ch.title}</span>`;
          btn.addEventListener('click', () => { selectChapter(ch.id); closeMobileSidebar(); });
          listEl.appendChild(btn);
        });
      }
    } else if (currentMode === 'irodov') {
      const list = PhysSim.irodov.filter((p) => {
        if (sidebarFilter !== 'all' && String(p.part) !== sidebarFilter) return false;
        if (q && !(p.title.toLowerCase().includes(q) || p.num.includes(q) || p.topic.toLowerCase().includes(q) || p.statement.toLowerCase().includes(q))) return false;
        return true;
      });
      const hdr = document.createElement('div');
      hdr.className = 'nav-section-header';
      hdr.innerHTML = `<span>I.E. Irodov Curated</span><span>${list.length} / 100</span>`;
      listEl.appendChild(hdr);
      list.forEach((p) => {
        const btn = document.createElement('button');
        btn.className = 'nav-item' + (activeIrodov && activeIrodov.rank === p.rank ? ' active' : '');
        btn.innerHTML = `<span class="nav-num">${p.num}</span><span>${p.title}</span>`;
        btn.addEventListener('click', () => { selectIrodov(p.rank); closeMobileSidebar(); });
        listEl.appendChild(btn);
      });
    }
  }

  function closeMobileSidebar() {
    shellEl.classList.remove('mobile-sidebar-open');
  }

  /* ------------------------------------------------------------------------
     Mode 1: WebGL Shaders Selection & Controls
     ------------------------------------------------------------------------ */
  function selectShader(id, skipHash) {
    const sh = PhysSim.shaders.find((s) => s.id === id) || PhysSim.shaders[0];
    activeShader = sh;
    if (!skipHash) window.history.replaceState(null, '', '#' + sh.id);

    shaderBadge.textContent = sh.badge;
    shaderTitle.textContent = sh.title;
    shaderEq.textContent = sh.equation;
    shaderDesc.textContent = sh.description;
    shaderHcv.textContent = sh.hcvNote;

    shaderControls.innerHTML = '';
    shaderParams = {};
    sh.controls.forEach((c) => {
      shaderParams[c.key] = c.default;
      const row = document.createElement('div');
      row.className = 'control-row';
      if (c.type === 'select') {
        row.innerHTML = `
          <div class="control-top"><span class="control-label">${c.label}</span></div>
          <select class="control-select">
            ${c.options.map((o) => `<option value="${o.value}" ${o.value === c.default ? 'selected' : ''}>${o.label}</option>`).join('')}
          </select>`;
        const sel = row.querySelector('select');
        sel.addEventListener('change', () => { shaderParams[c.key] = sel.value; });
      } else {
        const fmt = (v) => `${Number(v).toFixed(c.step < 0.1 ? 2 : 1)}${c.unit ? ' ' + c.unit : ''}`;
        row.innerHTML = `
          <div class="control-top">
            <span class="control-label">${c.label}</span>
            <span class="control-val">${fmt(c.default)}</span>
          </div>
          <input type="range" min="${c.min}" max="${c.max}" step="${c.step}" value="${c.default}" />`;
        const inp = row.querySelector('input');
        const val = row.querySelector('.control-val');
        inp.addEventListener('input', () => {
          shaderParams[c.key] = parseFloat(inp.value);
          val.textContent = fmt(shaderParams[c.key]);
        });
      }
      shaderControls.appendChild(row);
    });
    renderSidebarList();
  }

  /* ------------------------------------------------------------------------
     Modes 2 & 5: Advanced & Curriculum Chapter Simulator
     ------------------------------------------------------------------------ */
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
        sel.addEventListener('change', () => { params[c.key] = sel.value; resetSim(); });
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

  function renderChapterQuickQuiz(ch) {
    const match = PhysSim.quizzes.find((q) => q.chapterId === ch.id)
      || PhysSim.quizzes.find((q) => q.section === ch.section)
      || PhysSim.quizzes[0];
    renderSingleQuizWidget(chapterQuizBox, match, false);
  }

  function resetSim() {
    if (!activeChapter) return;
    simState = activeChapter.init ? activeChapter.init(params) : { t: 0 };
  }

  function selectChapter(id, skipHash) {
    const pool = [...PhysSim.advanced, ...PhysSim.chapters];
    const ch = pool.find((c) => c.id === id) || pool[0];
    if (!ch) return;
    activeChapter = ch;
    if (!skipHash) window.history.replaceState(null, '', '#' + ch.id);

    badgeEl.textContent = ch.isAdvanced
      ? `Advanced 0${ch.num} · RK4 Nonlinear`
      : `Ch ${String(ch.num).padStart(2, '0')} · Class ${ch.grade} · Section ${['', 'I', 'II', 'III', 'IV'][ch.section]}`;
    titleEl.textContent = ch.title;
    simLabelEl.textContent = ch.simTitle;
    graphLabelEl.textContent = ch.graphTitle;
    eqEl.textContent = ch.equation;

    buildControls(ch);
    renderHCV(ch);
    renderChapterQuickQuiz(ch);
    metricsEl.innerHTML = '';
    resetSim();
    renderSidebarList();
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

  /* ------------------------------------------------------------------------
     Mode 3: Top 100 I.E. Irodov Explorer
     ------------------------------------------------------------------------ */
  function selectIrodov(rank, skipHash) {
    const p = PhysSim.irodov.find((x) => x.rank === rank) || PhysSim.irodov[0];
    activeIrodov = p;
    if (!skipHash) window.history.replaceState(null, '', `#irodov-${p.rank}`);

    irRankBadge.textContent = `#${String(p.rank).padStart(2, '0')} · Irodov ${p.num}`;
    irPartBadge.textContent = PhysSim.irodovParts[p.part];
    irDiffBadge.textContent = p.diff;
    irTitle.textContent = p.title;
    irTopicTag.textContent = p.topic;
    irStatement.textContent = p.statement;
    irTrick.textContent = p.trick;
    irSteps.innerHTML = p.steps.map((s) => `<li>${s}</li>`).join('');
    irAnswer.textContent = p.answer;
    irSolutionBody.style.display = irodovSolutionVisible ? 'block' : 'none';

    const meta = PhysSim.irodovVizMeta[p.viz] || PhysSim.irodovVizMeta.pursuit;
    const modeLabels = {
      bateman: 'Daughter Decay Ratio λ₂/λ₁',
      qwell: 'Quantum Level n',
      compton: 'Scattering Angle Scale',
      relativity: 'Lorentz Factor Scale',
      bohr_ps: 'Quantum Shell n',
    };
    irVizLabel.textContent = (p.vizCfg && p.vizCfg.label) ? p.vizCfg.label : `${p.topic} Visualizer`;
    irSliderLabel.textContent = (p.vizCfg && modeLabels[p.vizCfg.mode]) || meta.paramLabel;
    irSlider.min = meta.min;
    irSlider.max = meta.max;
    irSlider.step = meta.step;
    irSlider.value = meta.default;
    irodovParamVal = meta.default;
    irSliderVal.textContent = Number(meta.default).toFixed(meta.step < 1 ? 2 : 0);
    irodovTime = 0;

    renderSidebarList();
  }

  /* ------------------------------------------------------------------------
     Mode 4: Interactive Conceptual Quiz Engine
     ------------------------------------------------------------------------ */
  function getFilteredQuizzes() {
    if (quizFilter === 'all') return PhysSim.quizzes;
    return PhysSim.quizzes.filter((q) => q.tag === quizFilter);
  }

  function renderQuizArena() {
    const list = getFilteredQuizzes();
    if (!list.length) return;
    quizIdx = ((quizIdx % list.length) + list.length) % list.length;
    const item = list[quizIdx];
    qzScore.textContent = `${quizCorrectCount} / ${quizTotalAnswered}`;
    qzStreak.textContent = `${quizStreakCount} 🔥`;
    renderSingleQuizWidget(quizStageCard, item, true, quizIdx + 1, list.length);
  }

  function renderSingleQuizWidget(container, item, showNav, idxNum, totalNum) {
    const chosen = quizAnswered[item.id];
    const hasAnswered = chosen !== undefined;
    const letters = ['A', 'B', 'C', 'D'];
    container.innerHTML = `
      <div class="panel-header">
        <span class="pill-badge ${item.tag === 'Irodov Olympiad' ? 'purple' : item.tag === 'H.C. Verma Trap' ? 'coral' : 'green'}">${item.tag}</span>
        ${showNav ? `<span class="muted-tag">Question ${idxNum} of ${totalNum}</span>` : `<span class="muted-tag">Chapter Concept Check</span>`}
      </div>
      <div class="quiz-q-text">${item.q}</div>
      <div class="quiz-options">
        ${item.options.map((opt, i) => {
          let cls = 'quiz-opt';
          if (hasAnswered) {
            if (i === item.ans) cls += ' correct';
            else if (i === chosen) cls += ' wrong';
          }
          return `<button class="${cls}" data-idx="${i}" ${hasAnswered ? 'disabled' : ''}>
            <span class="opt-letter">${letters[i]}</span>
            <span>${opt}</span>
          </button>`;
        }).join('')}
      </div>
      ${hasAnswered ? `<div class="quiz-explain"><strong>${chosen === item.ans ? '✅ Correct! ' : '❌ Conceptual Trap! '}</strong>${item.explain}</div>` : ''}
      <div class="quiz-footer">
        <button class="ctrl-btn" data-jump="${item.chapterId}">🔬 Test in 3D Lab →</button>
        ${showNav ? `<div class="transport-bar">
          <button class="ctrl-btn" id="qzPrev">← Prev</button>
          <button class="ctrl-btn primary" id="qzNext">Next Question →</button>
        </div>` : ''}
      </div>
    `;

    container.querySelectorAll('.quiz-opt').forEach((btn) => {
      btn.addEventListener('click', () => {
        const pick = parseInt(btn.dataset.idx, 10);
        if (quizAnswered[item.id] === undefined) {
          quizAnswered[item.id] = pick;
          quizTotalAnswered++;
          if (pick === item.ans) { quizCorrectCount++; quizStreakCount++; }
          else { quizStreakCount = 0; }
        }
        if (showNav) renderQuizArena();
        else renderSingleQuizWidget(container, item, false);
      });
    });

    const jumpBtn = container.querySelector('[data-jump]');
    if (jumpBtn) {
      jumpBtn.addEventListener('click', () => {
        const target = jumpBtn.dataset.jump;
        setMode('curriculum', true);
        selectChapter(target);
      });
    }
    const qPrev = container.querySelector('#qzPrev');
    const qNext = container.querySelector('#qzNext');
    if (qPrev) qPrev.addEventListener('click', () => { quizIdx--; renderQuizArena(); });
    if (qNext) qNext.addEventListener('click', () => { quizIdx++; renderQuizArena(); });
  }

  /* ------------------------------------------------------------------------
     Main 60 FPS Animation Loop (Camera Inertia + Active Mode Renderer)
     ------------------------------------------------------------------------ */
  function tick(ts) {
    if (!lastTs) lastTs = ts;
    const rawDt = Math.min(0.05, (ts - lastTs) / 1000);
    lastTs = ts;
    const dt = playing ? rawDt * (slowMo ? 0.3 : 1.0) : 0;

    PhysSim.stepCamera(rawDt);

    if (currentMode === 'shaders' && activeShader) {
      shaderTime += dt;
      PhysSim.renderWebGL(webglCanvas, activeShader, shaderTime, shaderParams, shaderMouse);
    } else if ((currentMode === 'advanced' || currentMode === 'curriculum') && activeChapter) {
      if (activeChapter.step && dt > 0) activeChapter.step(simState, params, dt);
      const s = PhysSim.prepCanvas(simCanvas);
      const g = PhysSim.prepCanvas(graphCanvas);
      const out = activeChapter.render(s, g, simState, params) || {};
      if (out.readout) readoutEl.textContent = out.readout;
      if (out.metrics) updateMetrics(out.metrics);
    } else if (currentMode === 'irodov' && activeIrodov) {
      irodovTime += dt;
      PhysSim.renderIrodovViz(irodovCanvas, activeIrodov, irodovTime, irodovParamVal);
    }

    requestAnimationFrame(tick);
  }

  /* ------------------------------------------------------------------------
     Smooth Camera Orbit + Inertia + Scroll Zoom Helper
     ------------------------------------------------------------------------ */
  function attachOrbitAndZoom(canvas, trackMouseNorm) {
    let lastPos = null;
    canvas.addEventListener('pointerdown', (e) => {
      e.preventDefault();
      lastPos = { x: e.clientX, y: e.clientY };
      PhysSim.cam.dragging = true;
      PhysSim.cam.velYaw = 0;
      PhysSim.cam.velPitch = 0;
      canvas.style.cursor = 'grabbing';
      canvas.setPointerCapture(e.pointerId);
      if (trackMouseNorm) {
        const r = canvas.getBoundingClientRect();
        shaderMouse.x = (e.clientX - r.left) / r.width;
        shaderMouse.y = 1.0 - (e.clientY - r.top) / r.height;
      }
    });
    canvas.addEventListener('pointermove', (e) => {
      if (!lastPos) return;
      const dx = e.clientX - lastPos.x;
      const dy = e.clientY - lastPos.y;
      lastPos = { x: e.clientX, y: e.clientY };
      PhysSim.cam.yaw += dx * 0.0085;
      PhysSim.cam.pitch = Math.max(-1.25, Math.min(1.25, PhysSim.cam.pitch + dy * 0.0075));
      PhysSim.cam.velYaw = dx * 0.0022;
      PhysSim.cam.velPitch = dy * 0.0018;
      if (trackMouseNorm) {
        const r = canvas.getBoundingClientRect();
        shaderMouse.x = Math.max(0, Math.min(1, (e.clientX - r.left) / r.width));
        shaderMouse.y = Math.max(0, Math.min(1, 1.0 - (e.clientY - r.top) / r.height));
      }
    });
    const endDrag = () => {
      lastPos = null;
      PhysSim.cam.dragging = false;
      canvas.style.cursor = 'grab';
    };
    canvas.addEventListener('pointerup', endDrag);
    canvas.addEventListener('pointercancel', endDrag);
    canvas.addEventListener('wheel', (e) => {
      e.preventDefault();
      PhysSim.cam.targetZoom = Math.max(0.55, Math.min(2.2, PhysSim.cam.targetZoom * (e.deltaY > 0 ? 0.92 : 1.08)));
    }, { passive: false });
  }

  attachOrbitAndZoom(simCanvas, false);
  attachOrbitAndZoom(webglCanvas, true);

  /* ------------------------------------------------------------------------
     Event Wiring & Deep-Link Hash Routing
     ------------------------------------------------------------------------ */
  modeTabsEl.addEventListener('click', (e) => {
    const btn = e.target.closest('.mode-tab');
    if (btn) setMode(btn.dataset.mode);
  });

  toggleSidebarBtn.addEventListener('click', () => {
    if (window.innerWidth <= 860) shellEl.classList.toggle('mobile-sidebar-open');
    else shellEl.classList.toggle('sidebar-collapsed');
  });

  searchEl.addEventListener('input', renderSidebarList);

  inspectorTabsEl.addEventListener('click', (e) => {
    const btn = e.target.closest('.insp-tab');
    if (!btn) return;
    inspectorTabsEl.querySelectorAll('.insp-tab').forEach((b) => b.classList.remove('active'));
    btn.classList.add('active');
    document.querySelectorAll('.insp-body').forEach((p) => p.classList.remove('active'));
    const tgt = document.getElementById('insp-' + btn.dataset.tab);
    if (tgt) tgt.classList.add('active');
  });

  function togglePlay() {
    playing = !playing;
    const lbl = playing ? '⏸ Pause' : '▶ Play';
    btnPlayPause.textContent = lbl;
    shPlayBtn.textContent = lbl;
  }
  btnPlayPause.addEventListener('click', togglePlay);
  shPlayBtn.addEventListener('click', togglePlay);

  shResetBtn.addEventListener('click', () => {
    PhysSim.cam.yaw = 0.62; PhysSim.cam.pitch = 0.36; PhysSim.cam.targetZoom = 1.0;
    shaderTime = 0;
  });

  btnReset.addEventListener('click', () => {
    PhysSim.cam.yaw = 0.62; PhysSim.cam.pitch = 0.36; PhysSim.cam.targetZoom = 1.0;
    resetSim();
  });
  btnSlowMo.addEventListener('click', () => {
    slowMo = !slowMo;
    btnSlowMo.textContent = slowMo ? '🐢 0.3×' : '🐢 1.0×';
    btnSlowMo.classList.toggle('active-toggle', slowMo);
  });
  btnAutoSpin.addEventListener('click', () => {
    PhysSim.cam.autoSpin = !PhysSim.cam.autoSpin;
    btnAutoSpin.classList.toggle('active-toggle', PhysSim.cam.autoSpin);
  });

  function stepCurrentList(delta) {
    if (currentMode === 'advanced') {
      const idx = PhysSim.advanced.findIndex((c) => c.id === activeChapter.id);
      selectChapter(PhysSim.advanced[(idx + delta + PhysSim.advanced.length) % PhysSim.advanced.length].id);
    } else if (currentMode === 'curriculum') {
      const idx = PhysSim.chapters.findIndex((c) => c.id === activeChapter.id);
      selectChapter(PhysSim.chapters[(idx + delta + PhysSim.chapters.length) % PhysSim.chapters.length].id);
    } else if (currentMode === 'irodov') {
      const n = PhysSim.irodov.length;
      const nextRank = ((activeIrodov.rank - 1 + delta + n) % n) + 1;
      selectIrodov(nextRank);
    }
  }
  btnPrev.addEventListener('click', () => stepCurrentList(-1));
  btnNext.addEventListener('click', () => stepCurrentList(1));
  irPrevBtn.addEventListener('click', () => stepCurrentList(-1));
  irNextBtn.addEventListener('click', () => stepCurrentList(1));

  irSlider.addEventListener('input', () => {
    irodovParamVal = parseFloat(irSlider.value);
    const meta = PhysSim.irodovVizMeta[activeIrodov.viz] || { step: 0.05 };
    irSliderVal.textContent = irodovParamVal.toFixed(meta.step < 1 ? 2 : 0);
  });
  irRevealBtn.addEventListener('click', () => {
    irodovSolutionVisible = !irodovSolutionVisible;
    irSolutionBody.style.display = irodovSolutionVisible ? 'block' : 'none';
  });

  quizFiltersEl.addEventListener('click', (e) => {
    const btn = e.target.closest('.sec-pill');
    if (!btn) return;
    quizFiltersEl.querySelectorAll('.sec-pill').forEach((p) => p.classList.remove('active'));
    btn.classList.add('active');
    quizFilter = btn.dataset.qfilter;
    quizIdx = 0;
    renderQuizArena();
  });
  qzResetBtn.addEventListener('click', () => {
    quizAnswered = {}; quizCorrectCount = 0; quizTotalAnswered = 0; quizStreakCount = 0; quizIdx = 0;
    renderQuizArena();
  });

  window.addEventListener('keydown', (e) => {
    if (e.target.tagName === 'INPUT' || e.target.tagName === 'SELECT') return;
    if (e.code === 'Space') { e.preventDefault(); togglePlay(); }
    else if (e.key === 'r' || e.key === 'R') resetSim();
    else if (e.key === 'ArrowRight') stepCurrentList(1);
    else if (e.key === 'ArrowLeft') stepCurrentList(-1);
  });

  function routeFromHash() {
    const h = (window.location.hash || '').replace('#', '').trim();
    if (!h || h.startsWith('sh-')) {
      if (h) activeShader = PhysSim.shaders.find((s) => s.id === h) || PhysSim.shaders[0];
      setMode('shaders', true);
    } else if (h.startsWith('adv-')) {
      activeChapter = PhysSim.advanced.find((c) => c.id === h) || PhysSim.advanced[0];
      setMode('advanced', true);
    } else if (h.startsWith('ch-')) {
      activeChapter = PhysSim.chapters.find((c) => c.id === h) || PhysSim.chapters[0];
      setMode('curriculum', true);
    } else if (h.startsWith('irodov-')) {
      const r = parseInt(h.replace('irodov-', ''), 10) || 1;
      activeIrodov = PhysSim.irodov.find((p) => p.rank === r) || PhysSim.irodov[0];
      setMode('irodov', true);
    } else if (h === 'irodov') {
      setMode('irodov', true);
    } else if (h === 'quiz') {
      setMode('quiz', true);
    } else {
      setMode('shaders', true);
    }
  }

  window.addEventListener('hashchange', routeFromHash);
  routeFromHash();
  requestAnimationFrame(tick);
})();
