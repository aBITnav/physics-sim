/*
 * Copyright (c) 2018-2026 eAbhiSoft — Abhinav Jha (aBITnav)
 * Licensed under the eAbhiSoft Public License v1.0 (EASL-1.0)
 * SPDX-License-Identifier: LicenseRef-EASL-1.0
 * https://eabhisoft.github.io/eAbhiSoft/license.html
 */

/* ==========================================================================
   Section V — Advanced Physics, Chaos & Nonlinear Dynamics (RK4 + Advanced Graphs)
     adv-01: Double Pendulum Chaos & Twin Lyapunov Divergence (Phase Portrait)
     adv-02: 3-Body Gravitational Choreography (Figure-8 / Slingshot in 3D)
     adv-03: 3D Coupled Oscillators, Normal Modes & Real-Time FFT Spectrum
     adv-04: Relativistic Crossed E × B Cycloid Drift & Lorentz Factor γ(t)
     adv-05: Calculus of Variations: Brachistochrone vs. Tautochrone Race (3D)
     adv-06: Nonlinear Driven Duffing Oscillator & Fractal Poincaré Section
   ========================================================================== */
(() => {
  const C = PhysSim.COLORS;

  PhysSim.advanced = [];
  PhysSim.registerAdvanced = function (ch) {
    ch.isAdvanced = true;
    PhysSim.advanced.push(ch);
  };

  /* ------------------------------------------------------------------------
     ADV 01 — Double Pendulum Chaos & Lyapunov Sensitivity (RK4)
     ------------------------------------------------------------------------ */
  function dpDeriv(s, p) {
    const [t1, w1, t2, w2] = s;
    const m1 = 1.0, m2 = p.mRatio, L1 = 1.0, L2 = 1.0, g = 9.81;
    const d = t1 - t2;
    const sd = Math.sin(d), cd = Math.cos(d);
    const den1 = (2 * m1 + m2 - m2 * Math.cos(2 * d));
    const a1 = (-g * (2 * m1 + m2) * Math.sin(t1)
      - m2 * g * Math.sin(t1 - 2 * t2)
      - 2 * sd * m2 * (w2 * w2 * L2 + w1 * w1 * L1 * cd)) / (L1 * den1);
    const a2 = (2 * sd * (w1 * w1 * L1 * (m1 + m2)
      + g * (m1 + m2) * Math.cos(t1)
      + w2 * w2 * L2 * m2 * cd)) / (L2 * den1);
    return [w1, a1, w2, a2];
  }

  PhysSim.registerAdvanced({
    id: 'adv-01', num: 1, grade: 'Adv', section: 5,
    title: 'Double Pendulum Chaos & Lyapunov Divergence',
    keywords: 'chaos double pendulum lagrangian rk4 lyapunov phase space',
    simTitle: 'Twin Double Pendulums (Δθ₀ = 0.001 rad) · Additive Comet Trails',
    graphTitle: 'Phase-Space Portrait (θ₂ vs ω₂) & Twin Divergence',
    equation: 'd/dt(∂L/∂q̇ᵢ) − ∂L/∂qᵢ = 0   |   |δx(t)| ~ |δx₀| e^{λt}',
    controls: [
      { key: 'theta1', label: 'Initial Angle θ₁', min: 30, max: 175, step: 1, default: 132, unit: '°', resetOnChange: true },
      { key: 'theta2', label: 'Initial Angle θ₂', min: 30, max: 175, step: 1, default: 145, unit: '°', resetOnChange: true },
      { key: 'mRatio', label: 'Mass Ratio m₂/m₁', min: 0.3, max: 2.5, step: 0.1, default: 1.0, unit: '', resetOnChange: true },
      { key: 'twinEps', label: 'Twin Perturbation Δθ₀', min: 0.0005, max: 0.05, step: 0.0005, default: 0.002, dec: 4, unit: 'rad', resetOnChange: true },
    ],
    hcv: {
      intuition: 'Two pendulums released just 0.002 radians apart look visually identical for the first few swings—then suddenly diverge into completely uncorrelated trajectories. The system is 100% deterministic (zero noise), yet practically unpredictable beyond the Lyapunov horizon!',
      law: 'Derived from the Euler–Lagrange equations with coupled nonlinear terms sin(θ₁−θ₂) and cos(θ₁−θ₂). Total mechanical energy H = T + V is conserved to machine precision under RK4.',
      formula: 'L = ½(m₁+m₂)L₁²θ̇₁² + ½m₂L₂²θ̇₂² + m₂L₁L₂θ̇₁θ̇₂cos(θ₁−θ₂) − V(θ₁,θ₂)',
      trap: 'Chaos is NOT randomness! Every trajectory is uniquely fixed by initial conditions, yet nearby phase-space trajectories separate exponentially at rate λ > 0 (positive Lyapunov exponent).',
    },
    init: (p) => {
      const a1 = (p.theta1 * Math.PI) / 180;
      const a2 = (p.theta2 * Math.PI) / 180;
      return {
        t: 0,
        sA: [a1, 0, a2, 0],
        sB: [a1 + p.twinEps, 0, a2, 0],
        trailA: [],
        trailB: [],
        phaseA: [],
        phaseB: [],
      };
    },
    step: (st, p, dt) => {
      const sub = 6;
      const h = dt / sub;
      for (let i = 0; i < sub; i++) {
        st.sA = PhysSim.rk4(st.sA, h, (s) => dpDeriv(s, p));
        st.sB = PhysSim.rk4(st.sB, h, (s) => dpDeriv(s, p));
      }
      st.t += dt;
      const pos2 = (s) => [Math.sin(s[0]) + Math.sin(s[2]), -Math.cos(s[0]) - Math.cos(s[2])];
      st.trailA.push(pos2(st.sA));
      st.trailB.push(pos2(st.sB));
      if (st.trailA.length > 260) { st.trailA.shift(); st.trailB.shift(); }
      const wrap = (a) => ((a + Math.PI) % (2 * Math.PI) + 2 * Math.PI) % (2 * Math.PI) - Math.PI;
      st.phaseA.push([wrap(st.sA[2]), st.sA[3]]);
      st.phaseB.push([wrap(st.sB[2]), st.sB[3]]);
      if (st.phaseA.length > 350) { st.phaseA.shift(); st.phaseB.shift(); }
    },
    render: (sim, gr, st, p) => {
      const { ctx, w, h } = sim;
      PhysSim.clearGrid(ctx, w, h, 36);
      const cx = w * 0.5, cy = h * 0.36;
      const L = Math.min(w, h) * 0.23;

      // Glowing trails
      const mapTrail = (tr) => tr.map(([x, y]) => [cx + x * L, cy - y * L]);
      PhysSim.drawTrail2D(ctx, mapTrail(st.trailB), C.coral, 2.6);
      PhysSim.drawTrail2D(ctx, mapTrail(st.trailA), C.cyan, 3.0);

      const drawArm = (s, col, alpha) => {
        const x1 = cx + L * Math.sin(s[0]), y1 = cy + L * Math.cos(s[0]);
        const x2 = x1 + L * Math.sin(s[2]), y2 = y1 + L * Math.cos(s[2]);
        ctx.save();
        ctx.globalAlpha = alpha;
        ctx.strokeStyle = 'rgba(226, 232, 240, 0.72)';
        ctx.lineWidth = 2.4;
        ctx.beginPath(); ctx.moveTo(cx, cy); ctx.lineTo(x1, y1); ctx.lineTo(x2, y2); ctx.stroke();
        PhysSim.drawGlowDot(ctx, x1, y1, 6.5, col);
        PhysSim.drawGlowDot(ctx, x2, y2, 7.5 + p.mRatio * 2, col, '#eef2ff');
        ctx.restore();
      };
      drawArm(st.sB, C.coral, 0.85);
      drawArm(st.sA, C.cyan, 1.0);
      PhysSim.drawGlowDot(ctx, cx, cy, 4.5, C.gold);

      // Legend badge
      ctx.fillStyle = C.cyan; ctx.font = '600 11px "JetBrains Mono", monospace';
      ctx.fillText('● Primary (θ₁)', 14, 22);
      ctx.fillStyle = C.coral;
      ctx.fillText(`● Twin (θ₁ + ${p.twinEps.toFixed(4)} rad)`, 14, 38);

      // Phase-Space Portrait (θ2 vs ω2)
      PhysSim.drawPlot(gr.ctx, gr.w, gr.h, {
        xMin: -Math.PI, xMax: Math.PI, yMin: -12, yMax: 12,
        xLabel: 'Angle θ₂ (rad)', yLabel: 'Angular Velocity ω₂ (rad/s)',
        series: [
          { pts: st.phaseB, color: C.coral, width: 1.7, label: 'Twin B' },
          { pts: st.phaseA, color: C.cyan, width: 2.0, label: 'Primary A' },
        ],
        markers: [
          { x: st.phaseA[st.phaseA.length - 1]?.[0] ?? 0, y: st.phaseA[st.phaseA.length - 1]?.[1] ?? 0, color: C.cyan, r: 4.5 },
          { x: st.phaseB[st.phaseB.length - 1]?.[0] ?? 0, y: st.phaseB[st.phaseB.length - 1]?.[1] ?? 0, color: C.coral, r: 4.5 },
        ],
      });

      const sep = Math.hypot(st.sA[0] - st.sB[0], st.sA[2] - st.sB[2]);
      const lyap = st.t > 0.3 ? Math.log(Math.max(1e-6, sep / p.twinEps)) / st.t : 0;
      const energy = (s) => {
        const [t1, w1, t2, w2] = s;
        const m2 = p.mRatio;
        const T = 0.5 * (1 + m2) * w1 * w1 + 0.5 * m2 * w2 * w2 + m2 * w1 * w2 * Math.cos(t1 - t2);
        const V = -(1 + m2) * 9.81 * Math.cos(t1) - m2 * 9.81 * Math.cos(t2);
        return T + V;
      };
      return {
        readout: `t = ${st.t.toFixed(1)}s · Δθ = ${sep.toFixed(3)} rad`,
        metrics: [
          { k: 'Phase Separation Δθ', v: `${sep.toFixed(3)} rad` },
          { k: 'Est. Lyapunov λ', v: `${lyap.toFixed(2)} s⁻¹` },
          { k: 'Energy H (RK4)', v: `${energy(st.sA).toFixed(2)} J` },
          { k: 'Regime', v: sep > 0.5 ? 'CHAOTIC DIVERGENCE' : 'TRACKING' },
        ],
      };
    },
  });

  /* ------------------------------------------------------------------------
     ADV 02 — 3-Body Gravitational Choreography in 3D (RK4)
     ------------------------------------------------------------------------ */
  function threeBodyDeriv(y, masses, soft) {
    // 3 bodies × (x, y, z, vx, vy, vz) = 18 vars
    const out = new Array(18).fill(0);
    for (let i = 0; i < 3; i++) {
      out[i * 6 + 0] = y[i * 6 + 3];
      out[i * 6 + 1] = y[i * 6 + 4];
      out[i * 6 + 2] = y[i * 6 + 5];
      let ax = 0, ay = 0, az = 0;
      for (let j = 0; j < 3; j++) {
        if (i === j) continue;
        const dx = y[j * 6 + 0] - y[i * 6 + 0];
        const dy = y[j * 6 + 1] - y[i * 6 + 1];
        const dz = y[j * 6 + 2] - y[i * 6 + 2];
        const r2 = dx * dx + dy * dy + dz * dz + soft * soft;
        const inv = masses[j] / (r2 * Math.sqrt(r2));
        ax += dx * inv; ay += dy * inv; az += dz * inv;
      }
      out[i * 6 + 3] = ax; out[i * 6 + 4] = ay; out[i * 6 + 5] = az;
    }
    return out;
  }

  PhysSim.registerAdvanced({
    id: 'adv-02', num: 2, grade: 'Adv', section: 5,
    title: '3-Body Gravitational Choreography (3D RK4)',
    keywords: 'three body problem figure 8 gravity chaos choreography orbits',
    simTitle: '3D N-Body Gravity · Drag to Orbit · Glowing Orbital Trails',
    graphTitle: 'Energy Partition: Kinetic K(t), Potential U(t) & Total E(t)',
    equation: 'mᵢ r̈ᵢ = Σ_{j≠i} G mᵢ mⱼ (rⱼ − rᵢ) / |rⱼ − rᵢ|³',
    controls: [
      { key: 'preset', label: '3-Body Preset', type: 'select', default: 'fig8', options: [
        { value: 'fig8', label: 'Chenciner–Montgomery Figure-8 (Periodic!)' },
        { value: 'tri', label: 'Tilted 3D Equilateral Triangle Dance' },
        { value: 'chaos', label: 'Chaotic Gravitational Slingshot' },
      ]},
      { key: 'perturb', label: 'Velocity Perturbation', min: 0.0, max: 0.25, step: 0.01, default: 0.0, unit: 'v₀', resetOnChange: true },
      { key: 'speed', label: 'Time Scale', min: 0.3, max: 2.2, step: 0.1, default: 1.0, unit: '×' },
    ],
    hcv: {
      intuition: 'Newton solved the 2-body problem completely in 1687 (clean conic sections). Add just ONE more gravitating mass and no general closed-form solution exists—yet exquisite periodic choreographies like the Figure-8 emerge from exact symmetry!',
      law: 'Despite wild close encounters, ten conserved integrals hold strictly: total energy E, 3 components of linear momentum P (COM stays fixed), and 3 components of total angular momentum L.',
      formula: 'E = Σ ½mᵢvᵢ² − Σ_{i<j} Gmᵢmⱼ/rᵢⱼ = const,   L = Σ rᵢ × pᵢ = const',
      trap: 'Add even a 0.05 perturbation to the Figure-8 preset and watch the symmetric braid fracture into an asymmetric binary + ejected third star (gravitational slingshot)!',
    },
    init: (p) => {
      let y;
      const dp = p.perturb || 0;
      if (p.preset === 'fig8') {
        const vx3 = -0.93240737, vy3 = -0.86473146;
        y = [
           0.97000436, -0.24308753,  0.0, -vx3 / 2 + dp, -vy3 / 2,  dp * 0.6,
          -0.97000436,  0.24308753,  0.0, -vx3 / 2,      -vy3 / 2, -dp * 0.6,
           0.0,         0.0,         0.0,  vx3 - dp,      vy3,      0.0,
        ];
      } else if (p.preset === 'tri') {
        const r = 1.2, v = 0.62 + dp * 0.5;
        y = [];
        for (let i = 0; i < 3; i++) {
          const a = (i * 2 * Math.PI) / 3;
          y.push(r * Math.cos(a), 0.28 * Math.sin(a * 2), r * Math.sin(a),
            -v * Math.sin(a), 0.22 * Math.cos(a), v * Math.cos(a));
        }
      } else {
        y = [
          -1.2,  0.2,  0.3,  0.25 + dp,  0.42, -0.15,
           1.1, -0.3, -0.2, -0.35,       0.25,  0.22,
           0.1,  0.1, -0.1,  0.10 - dp, -0.67, -0.07,
        ];
      }
      return { t: 0, y, masses: [1, 1, 1], trails: [[], [], []], histK: [], histU: [], histE: [] };
    },
    step: (st, p, dt) => {
      const stepDt = dt * p.speed;
      const sub = 8;
      const h = stepDt / sub;
      for (let i = 0; i < sub; i++) {
        st.y = PhysSim.rk4(st.y, h, (s) => threeBodyDeriv(s, st.masses, 0.08));
      }
      st.t += stepDt;
      for (let i = 0; i < 3; i++) {
        st.trails[i].push([st.y[i * 6], st.y[i * 6 + 1], st.y[i * 6 + 2]]);
        if (st.trails[i].length > 210) st.trails[i].shift();
      }
      let K = 0, U = 0;
      for (let i = 0; i < 3; i++) {
        const vx = st.y[i * 6 + 3], vy = st.y[i * 6 + 4], vz = st.y[i * 6 + 5];
        K += 0.5 * st.masses[i] * (vx * vx + vy * vy + vz * vz);
        for (let j = i + 1; j < 3; j++) {
          const r = Math.hypot(
            st.y[j * 6] - st.y[i * 6],
            st.y[j * 6 + 1] - st.y[i * 6 + 1],
            st.y[j * 6 + 2] - st.y[i * 6 + 2], 0.08
          );
          U -= (st.masses[i] * st.masses[j]) / r;
        }
      }
      st.histK.push([st.t, K]); st.histU.push([st.t, U]); st.histE.push([st.t, K + U]);
      if (st.histK.length > 180) { st.histK.shift(); st.histU.shift(); st.histE.shift(); }
    },
    render: (sim, gr, st) => {
      const { ctx, w, h } = sim;
      PhysSim.clearGrid(ctx, w, h, 36);
      const cam = { dist: 6.4, fov: 490 };
      PhysSim.drawFloorGrid3D(ctx, w, h, 2.5, 0.8, -1.4, cam);

      const cols = [C.cyan, C.gold, C.coral];
      for (let i = 0; i < 3; i++) {
        PhysSim.drawTrail3D(ctx, w, h, st.trails[i], cols[i], 3.2, cam);
      }
      const bodies = [0, 1, 2].map((i) => ({
        i,
        p: [st.y[i * 6], st.y[i * 6 + 1], st.y[i * 6 + 2]],
        depth: PhysSim.project3D(st.y[i * 6], st.y[i * 6 + 1], st.y[i * 6 + 2], w, h, cam).depth,
      })).sort((a, b) => b.depth - a.depth);
      bodies.forEach((b) => PhysSim.drawSphere3D(ctx, w, h, b.p, 0.14, cols[b.i], `m${b.i + 1}`, cam));
      PhysSim.draw3DHint(ctx, w, h);

      const tMin = st.histK.length ? st.histK[0][0] : 0;
      const tMax = Math.max(tMin + 4, st.t);
      PhysSim.drawPlot(gr.ctx, gr.w, gr.h, {
        xMin: tMin, xMax: tMax, yMin: -4.5, yMax: 3.5,
        xLabel: 'Time t', yLabel: 'Energy (G = m = 1)',
        series: [
          { pts: st.histK, color: C.cyan, width: 2.0, label: 'Kinetic K' },
          { pts: st.histU, color: C.coral, width: 2.0, label: 'Potential U' },
          { pts: st.histE, color: C.gold, width: 2.2, dashed: true, label: 'Total E' },
        ],
      });

      const lastK = st.histK[st.histK.length - 1]?.[1] ?? 0;
      const lastU = st.histU[st.histU.length - 1]?.[1] ?? 0;
      const lastE = lastK + lastU;
      return {
        readout: `t = ${st.t.toFixed(1)} · E = ${lastE.toFixed(3)}`,
        metrics: [
          { k: 'Kinetic K', v: lastK.toFixed(3) },
          { k: 'Potential U', v: lastU.toFixed(3) },
          { k: 'Total E (Const)', v: lastE.toFixed(3) },
          { k: 'Virial 2K+U', v: (2 * lastK + lastU).toFixed(2) },
        ],
      };
    },
  });

  /* ------------------------------------------------------------------------
     ADV 03 — 3D Coupled Oscillators, Normal Modes & Live FFT Spectrum
     ------------------------------------------------------------------------ */
  PhysSim.registerAdvanced({
    id: 'adv-03', num: 3, grade: 'Adv', section: 5,
    title: 'Coupled Oscillators, Normal Modes & Live FFT',
    keywords: 'coupled oscillators normal modes eigenfrequencies fft fourier beats',
    simTitle: '3D 3-Mass Coupled Spring Chain · Energy Transfer & Modes',
    graphTitle: 'Live Discrete Fourier Spectrum |X₁(f)| (Eigenfrequencies)',
    equation: 'M ẍ = −K x   ⇒   ω₁ = √(k/m),  ω₂ = √((k+k_c)/m),  ω₃ = √((k+3k_c)/m)',
    controls: [
      { key: 'mode', label: 'Initial Excitation', type: 'select', default: 'beat', options: [
        { value: 'beat', label: 'Single-Mass Pluck (Energy Beats — All Modes)' },
        { value: 'sym', label: 'Mode 1: Symmetric In-Phase (ω₁)' },
        { value: 'anti', label: 'Mode 2: Antisymmetric (ω₂)' },
        { value: 'opt', label: 'Mode 3: Optical Alternating (ω₃)' },
      ]},
      { key: 'kc', label: 'Coupling Stiffness k_c', min: 0.4, max: 6.0, step: 0.1, default: 2.2, unit: 'N/m' },
      { key: 'k0', label: 'Anchor Stiffness k₀', min: 1.0, max: 6.0, step: 0.1, default: 3.0, unit: 'N/m' },
    ],
    hcv: {
      intuition: 'Pluck only Mass 1 and watch its oscillation energy completely drain into Masses 2 and 3, then flow back again! In normal-mode coordinates, that messy beating decomposes into pure independent sine peaks on the live FFT graph.',
      law: 'Any motion of N coupled harmonic oscillators is a unique linear superposition of N orthogonal normal modes, each oscillating at a sharp eigenfrequency found from det(K − ω²M) = 0.',
      formula: 'f_n = (1/2π)√(λ_n / m),   X(f) = |∫ x₁(t) e^{-i2πft} dt|',
      trap: 'Stronger coupling k_c splits the normal-mode frequencies farther apart in the FFT spectrum, causing faster energy exchange (higher beat frequency) between the masses!',
    },
    init: (p) => {
      let x = [1.0, 0.0, 0.0];
      if (p.mode === 'sym') x = [0.85, 0.85, 0.85];
      else if (p.mode === 'anti') x = [0.95, 0.0, -0.95];
      else if (p.mode === 'opt') x = [0.65, -1.0, 0.65];
      return { t: 0, s: [x[0], x[1], x[2], 0, 0, 0], samples: [], sampleTimer: 0 };
    },
    step: (st, p, dt) => {
      const deriv = (s) => {
        const [x1, x2, x3, v1, v2, v3] = s;
        const k0 = p.k0, kc = p.kc;
        const a1 = -k0 * x1 - kc * (x1 - x2);
        const a2 = -k0 * x2 - kc * (x2 - x1) - kc * (x2 - x3);
        const a3 = -k0 * x3 - kc * (x3 - x2);
        return [v1, v2, v3, a1, a2, a3];
      };
      const sub = 4;
      for (let i = 0; i < sub; i++) st.s = PhysSim.rk4(st.s, dt / sub, deriv);
      st.t += dt;
      st.sampleTimer += dt;
      if (st.sampleTimer >= 0.04) {
        st.sampleTimer -= 0.04;
        st.samples.push(st.s[0]);
        if (st.samples.length > 160) st.samples.shift();
      }
    },
    render: (sim, gr, st, p) => {
      const { ctx, w, h } = sim;
      PhysSim.clearGrid(ctx, w, h, 36);
      const cam = { dist: 7.4, fov: 500 };
      PhysSim.drawFloorGrid3D(ctx, w, h, 3.2, 0.8, -1.2, cam);

      // Anchor walls + 3 masses oscillating vertically (transverse view) & along x
      const xPos = [-1.8, 0, 1.8];
      const cols = [C.cyan, C.gold, C.coral];
      const pts3 = [0, 1, 2].map((i) => [xPos[i], st.s[i] * 0.95, 0]);

      // Vertical anchor springs to floor + horizontal coupling springs
      for (let i = 0; i < 3; i++) {
        const b = PhysSim.project3D(xPos[i], -1.2, 0, w, h, cam);
        const m = PhysSim.project3D(pts3[i][0], pts3[i][1], 0, w, h, cam);
        PhysSim.drawSpring(ctx, b.sx, b.sy, m.sx, m.sy, 7, 6, 'rgba(148,163,184,0.55)');
      }
      for (let i = 0; i < 2; i++) {
        const a = PhysSim.project3D(pts3[i][0], pts3[i][1], 0, w, h, cam);
        const b = PhysSim.project3D(pts3[i + 1][0], pts3[i + 1][1], 0, w, h, cam);
        PhysSim.drawSpring(ctx, a.sx, a.sy, b.sx, b.sy, 9, 8, C.purple);
      }
      for (let i = 0; i < 3; i++) {
        PhysSim.drawSphere3D(ctx, w, h, pts3[i], 0.24, cols[i], `m${i + 1}`, cam);
      }
      PhysSim.draw3DHint(ctx, w, h);

      // Compute analytical eigenfrequencies f1, f2, f3 (Hz)
      const f1 = Math.sqrt(p.k0) / (2 * Math.PI);
      const f2 = Math.sqrt(p.k0 + p.kc) / (2 * Math.PI);
      const f3 = Math.sqrt(p.k0 + 3 * p.kc) / (2 * Math.PI);
      const spec = PhysSim.computeSpectrum(st.samples, 25.0, 48);
      const maxMag = Math.max(0.4, ...spec.map((q) => q[1]));

      PhysSim.drawPlot(gr.ctx, gr.w, gr.h, {
        xMin: 0, xMax: Math.max(1.2, f3 * 1.45), yMin: 0, yMax: maxMag * 1.18,
        xLabel: 'Frequency f (Hz)', yLabel: 'Live FFT Amplitude |X₁(f)|',
        vLines: [
          { x: f1, color: C.green, label: 'f₁' },
          { x: f2, color: C.gold, label: 'f₂' },
          { x: f3, color: C.coral, label: 'f₃' },
        ],
        series: [{ pts: spec, color: C.cyan, width: 2.4, label: 'FFT Spectrum' }],
      });

      return {
        readout: `f₁=${f1.toFixed(2)} · f₂=${f2.toFixed(2)} · f₃=${f3.toFixed(2)} Hz`,
        metrics: [
          { k: 'Mode 1 (Sym) f₁', v: `${f1.toFixed(2)} Hz` },
          { k: 'Mode 2 (Anti) f₂', v: `${f2.toFixed(2)} Hz` },
          { k: 'Mode 3 (Opt) f₃', v: `${f3.toFixed(2)} Hz` },
          { k: 'FFT Window', v: `${st.samples.length} pts` },
        ],
      };
    },
  });

  /* ------------------------------------------------------------------------
     ADV 04 — Relativistic Crossed E × B Cycloid Drift (3D RK4)
     ------------------------------------------------------------------------ */
  PhysSim.registerAdvanced({
    id: 'adv-04', num: 4, grade: 'Adv', section: 5,
    title: 'Relativistic Crossed E × B Drift (3D)',
    keywords: 'relativistic lorentz cycloid hall drift gamma magnetron crossed fields',
    simTitle: '3D Relativistic Cycloid / Trochoid · E (Gold +Y) ⊥ B (Cyan +Z)',
    graphTitle: 'Relativistic Lorentz Factor γ(t) & Drift Velocity v_x(t)',
    equation: 'dp/dt = q(E + v × B),   p = γmv,   v_drift = (E × B) / B²',
    controls: [
      { key: 'E', label: 'Electric Field E (along +Y)', min: 0.2, max: 1.8, step: 0.05, default: 0.9, unit: 'E₀', resetOnChange: true },
      { key: 'B', label: 'Magnetic Field B (along +Z)', min: 0.8, max: 3.0, step: 0.05, default: 1.6, unit: 'B₀', resetOnChange: true },
      { key: 'v0', label: 'Initial Speed v₀x', min: -0.6, max: 0.6, step: 0.05, default: 0.0, unit: 'c', resetOnChange: true },
    ],
    hcv: {
      intuition: 'Release a charge from rest in crossed E (up) and B (into screen). E accelerates it upward; as speed grows, q(v×B) bends it right and back down into a repeating cycloid arch drifting sideways at v_d = E/B—independent of mass AND sign of charge!',
      law: 'In special relativity, momentum is p = γmv with γ = √(1 + |p|²/m²c²). Whenever E < cB, there exists a Lorentz boost frame moving at v_d = E/B where the electric field vanishes completely and the orbit becomes a pure circle!',
      formula: 'v_d = E/B (for E < cB),   γ(t) = 1 / √(1 − v²/c²)',
      trap: 'What happens if E ≥ cB? No subluminal frame can eliminate E—the particle stops looping and accelerates relentlessly toward c with unbounded γ(t)! Try pushing E > B here!',
    },
    init: (p) => {
      const c = 1.0;
      const g0 = 1 / Math.sqrt(Math.max(0.05, 1 - p.v0 * p.v0));
      return { t: 0, s: [-2.4, 0, 0, g0 * p.v0, 0, 0], trail: [], histG: [], histVx: [] };
    },
    step: (st, p, dt) => {
      const deriv = (s) => {
        const [, , , px, py, pz] = s;
        const g = Math.sqrt(1 + px * px + py * py + pz * pz);
        const vx = px / g, vy = py / g, vz = pz / g;
        // E = (0, E, 0), B = (0, 0, B), v × B = (vy*B, -vx*B, 0)
        return [vx, vy, vz, vy * p.B, p.E - vx * p.B, 0];
      };
      const sub = 6;
      for (let i = 0; i < sub; i++) st.s = PhysSim.rk4(st.s, dt / sub, deriv);
      st.t += dt;
      if (st.s[0] > 3.2) { st.s[0] = -2.8; st.trail = []; }
      st.trail.push([st.s[0], st.s[1], st.s[2]]);
      if (st.trail.length > 260) st.trail.shift();
      const g = Math.sqrt(1 + st.s[3] ** 2 + st.s[4] ** 2 + st.s[5] ** 2);
      st.histG.push([st.t, g]);
      st.histVx.push([st.t, st.s[3] / g]);
      if (st.histG.length > 180) { st.histG.shift(); st.histVx.shift(); }
    },
    render: (sim, gr, st, p) => {
      const { ctx, w, h } = sim;
      PhysSim.clearGrid(ctx, w, h, 36);
      const cam = { dist: 7.4, fov: 500 };
      PhysSim.drawFloorGrid3D(ctx, w, h, 3.2, 0.8, -0.5, cam);
      PhysSim.drawAxes3D(ctx, w, h, 2.2, ['x (E×B)', 'y (E)', 'z (B)'], cam);

      // Field reference vectors
      PhysSim.drawVector3D(ctx, w, h, [-2.5, -0.4, -1.6], [-2.5, 0.9, -1.6], C.gold, 'E', 2.4, cam);
      PhysSim.drawVector3D(ctx, w, h, [-2.5, -0.4, -1.6], [-2.5, -0.4, -0.3], C.cyan, 'B', 2.4, cam);

      PhysSim.drawTrail3D(ctx, w, h, st.trail, C.coral, 3.1, cam);
      const pos = [st.s[0], st.s[1], st.s[2]];
      PhysSim.drawSphere3D(ctx, w, h, pos, 0.14, C.gold, '+q', cam);
      PhysSim.draw3DHint(ctx, w, h);

      const gNow = st.histG[st.histG.length - 1]?.[1] ?? 1;
      const vxNow = st.histVx[st.histVx.length - 1]?.[1] ?? 0;
      const vd = p.E / p.B;
      const tMin = st.histG.length ? st.histG[0][0] : 0;

      PhysSim.drawPlot(gr.ctx, gr.w, gr.h, {
        xMin: tMin, xMax: Math.max(tMin + 4, st.t), yMin: -0.5, yMax: Math.max(2.6, gNow * 1.15),
        xLabel: 'Time t', yLabel: 'Lorentz γ(t) & v_x/c',
        hLines: vd < 1 ? [{ y: vd, color: C.green, label: `v_drift = E/B = ${vd.toFixed(2)}c` }] : [],
        series: [
          { pts: st.histG, color: C.gold, width: 2.3, label: 'γ(t)' },
          { pts: st.histVx, color: C.cyan, width: 2.0, label: 'v_x(t)/c' },
        ],
      });

      return {
        readout: `E/B = ${vd.toFixed(2)}c · γ = ${gNow.toFixed(2)}`,
        metrics: [
          { k: 'Drift E/B', v: `${vd.toFixed(2)} c` },
          { k: 'Lorentz γ', v: gNow.toFixed(3) },
          { k: 'Speed v/c', v: `${Math.sqrt(Math.max(0, 1 - 1 / (gNow * gNow))).toFixed(3)} c` },
          { k: 'Regime', v: vd < 1 ? 'CYCLOID DRIFT' : 'UNBOUNDED ACCEL' },
        ],
      };
    },
  });

  /* ------------------------------------------------------------------------
     ADV 05 — Calculus of Variations: Brachistochrone vs. Tautochrone (3D)
     ------------------------------------------------------------------------ */
  PhysSim.registerAdvanced({
    id: 'adv-05', num: 5, grade: 'Adv', section: 5,
    title: 'Brachistochrone & Tautochrone Race (3D)',
    keywords: 'brachistochrone tautochrone cycloid calculus of variations fermat',
    simTitle: '3D Frictionless Track Race: Cycloid vs. Circle vs. Straight Line',
    graphTitle: 'Instantaneous Speed v(t) Along Each Track',
    equation: 'T = ∫ √(1 + y′²) / √(2gy) dx  ⇒  Minimized by Inverted Cycloid',
    controls: [
      { key: 'mode', label: 'Experiment Mode', type: 'select', default: 'brach', options: [
        { value: 'brach', label: 'Brachistochrone Race (Fastest Descent)' },
        { value: 'tauto', label: 'Tautochrone Property (3 Heights Arrive Together!)' },
      ]},
      { key: 'g', label: 'Gravity g', min: 3.0, max: 20.0, step: 0.5, default: 9.8, unit: 'm/s²', resetOnChange: true },
    ],
    hcv: {
      intuition: 'The shortest path (straight line) is NOT the fastest path! By diving steeply first, the inverted cycloid converts potential energy into high speed early—winning every single race from A to B!',
      law: 'Solved by Johann Bernoulli (1696) via Fermat’s optical analogy (Snell’s Law sin θ / √(2gy) = const) and Euler–Lagrange. Even more miraculously, the same cycloid is a Tautochrone: beads released from ANY height reach the bottom at the exact same instant T = π√(R/g)!',
      formula: 'x(φ) = R(φ − sin φ),   y(φ) = R(1 − cos φ),   T_min = π√(R/g)',
      trap: 'Switch to Tautochrone mode: a bead dropped halfway down the cycloid has half the distance to travel, yet reaches the bottom at the EXACT same millisecond as the bead dropped from the top!',
    },
    init: (p) => {
      // Cycloid radius R = 1.0 -> from (0,0) to (pi, -2)
      return { t: 0, histC: [], histS: [], histA: [] };
    },
    step: (st, p, dt) => {
      const Tcyc = Math.PI * Math.sqrt(1.0 / p.g);
      st.t += dt;
      if (st.t > Tcyc * 1.95) { st.t = 0; st.histC = []; st.histS = []; st.histA = []; }
      const R = 1.0;
      const wC = Math.sqrt(p.g / R);
      const phi = Math.min(Math.PI, wC * st.t);
      const vCyc = Math.sqrt(2 * p.g * R * (1 - Math.cos(phi)));
      // Straight line from (0,0) to (pi, -2): length L = sqrt(pi^2 + 4), sin a = 2/L
      const L = Math.hypot(Math.PI, 2);
      const aLin = p.g * (2 / L);
      const sLin = Math.min(L, 0.5 * aLin * st.t * st.t);
      const vLin = sLin < L ? aLin * st.t : 0;
      // Circular arc approximation
      const sArc = Math.min(1, st.t / (Tcyc * 1.09));
      const vArc = sArc < 1 ? Math.sqrt(2 * p.g * 2 * Math.sin(sArc * Math.PI * 0.5)) : 0;
      st.histC.push([st.t, phi < Math.PI ? vCyc : 0]);
      st.histS.push([st.t, vLin]);
      st.histA.push([st.t, vArc]);
    },
    render: (sim, gr, st, p) => {
      const { ctx, w, h } = sim;
      PhysSim.clearGrid(ctx, w, h, 36);
      const cam = { dist: 7.2, fov: 500 };
      PhysSim.drawFloorGrid3D(ctx, w, h, 3.0, 0.8, -1.2, cam);

      const R = 1.0;
      const ox = -1.6, oy = 1.1;
      const wC = Math.sqrt(p.g / R);
      const Tcyc = Math.PI * Math.sqrt(R / p.g);

      if (p.mode === 'brach') {
        // 3 parallel tracks separated in z: Cycloid (z=0.8), Arc (z=0), Straight (z=-0.8)
        const cycPts = [], arcPts = [], linPts = [];
        for (let i = 0; i <= 40; i++) {
          const u = i / 40;
          const ph = u * Math.PI;
          cycPts.push([ox + R * (ph - Math.sin(ph)), oy - R * (1 - Math.cos(ph)), 0.85]);
          const ang = u * Math.PI * 0.5;
          arcPts.push([ox + Math.PI * Math.sin(ang), oy - 2 * (1 - Math.cos(ang)), 0]);
          linPts.push([ox + Math.PI * u, oy - 2 * u, -0.85]);
        }
        PhysSim.drawPolyline3D(ctx, w, h, cycPts, C.cyan, 2.8, true, cam);
        PhysSim.drawPolyline3D(ctx, w, h, arcPts, C.gold, 2.2, true, cam);
        PhysSim.drawPolyline3D(ctx, w, h, linPts, C.coral, 2.2, true, cam);

        const phi = Math.min(Math.PI, wC * st.t);
        const L = Math.hypot(Math.PI, 2);
        const uLin = Math.min(1, (0.5 * p.g * (2 / L) * st.t * st.t) / L);
        const uArc = Math.min(1, st.t / (Tcyc * 1.09));

        PhysSim.drawSphere3D(ctx, w, h, [ox + R * (phi - Math.sin(phi)), oy - R * (1 - Math.cos(phi)), 0.85], 0.14, C.cyan, 'Cycloid', cam);
        PhysSim.drawSphere3D(ctx, w, h, [ox + Math.PI * Math.sin(uArc * Math.PI * 0.5), oy - 2 * (1 - Math.cos(uArc * Math.PI * 0.5)), 0], 0.13, C.gold, 'Arc', cam);
        PhysSim.drawSphere3D(ctx, w, h, [ox + Math.PI * uLin, oy - 2 * uLin, -0.85], 0.13, C.coral, 'Straight', cam);
      } else {
        // Tautochrone: 3 beads on identical cycloids released at different heights arrive simultaneously!
        const starts = [0.05, 0.9, 1.85];
        const cols = [C.cyan, C.gold, C.green];
        const zs = [0.85, 0, -0.85];
        starts.forEach((phi0, idx) => {
          const pts = [];
          for (let i = 0; i <= 40; i++) {
            const ph = (i / 40) * Math.PI;
            pts.push([ox + R * (ph - Math.sin(ph)), oy - R * (1 - Math.cos(ph)), zs[idx]]);
          }
          PhysSim.drawPolyline3D(ctx, w, h, pts, cols[idx], 2.4, true, cam);
          // Exact cycloid pendulum: cos(phi/2) = cos(phi0/2) * cos(w_t * t)
          const wt = Math.sqrt(p.g / (4 * R));
          const cVal = Math.cos(phi0 / 2) * Math.cos(Math.min(Math.PI / 2, wt * st.t));
          const ph = 2 * Math.acos(Math.max(0, Math.min(1, cVal)));
          PhysSim.drawSphere3D(ctx, w, h, [ox + R * (ph - Math.sin(ph)), oy - R * (1 - Math.cos(ph)), zs[idx]], 0.14, cols[idx], `h${idx + 1}`, cam);
        });
      }
      PhysSim.draw3DHint(ctx, w, h);

      const Tlin = Math.sqrt((2 * Math.hypot(Math.PI, 2) ** 2) / (p.g * 2));
      PhysSim.drawPlot(gr.ctx, gr.w, gr.h, {
        xMin: 0, xMax: Math.max(1.2, Tlin * 1.15), yMin: 0, yMax: Math.sqrt(4 * p.g) * 1.15,
        xLabel: 'Elapsed Time t (s)', yLabel: 'Bead Speed v(t) (m/s)',
        vLines: [{ x: Tcyc, color: C.cyan, label: `T_cyc=${Tcyc.toFixed(2)}s` }],
        series: [
          { pts: st.histC, color: C.cyan, width: 2.4, label: 'Cycloid' },
          { pts: st.histA, color: C.gold, width: 1.9, label: 'Arc' },
          { pts: st.histS, color: C.coral, width: 1.9, label: 'Straight' },
        ],
      });

      return {
        readout: `T_cycloid = ${Tcyc.toFixed(2)}s vs T_straight = ${Tlin.toFixed(2)}s`,
        metrics: [
          { k: 'Cycloid Time', v: `${Tcyc.toFixed(3)} s` },
          { k: 'Straight Time', v: `${Tlin.toFixed(3)} s` },
          { k: 'Speedup', v: `${(((Tlin - Tcyc) / Tlin) * 100).toFixed(1)}% faster` },
          { k: 'Elapsed t', v: `${st.t.toFixed(2)} s` },
        ],
      };
    },
  });

  /* ------------------------------------------------------------------------
     ADV 06 — Driven Duffing Oscillator & Fractal Poincaré Section
     ------------------------------------------------------------------------ */
  PhysSim.registerAdvanced({
    id: 'adv-06', num: 6, grade: 'Adv', section: 5,
    title: 'Duffing Strange Attractor & Poincaré Section',
    keywords: 'duffing nonlinear chaos strange attractor poincare section fractal',
    simTitle: '3D Phase-Space Attractor (x, v, cos ωt) · Drag to Orbit',
    graphTitle: 'Stroboscopic Poincaré Section (Sampled Every Drive Period T)',
    equation: 'ẍ + δẋ − x + x³ = Γ cos(ωt)',
    controls: [
      { key: 'gamma', label: 'Drive Amplitude Γ', min: 0.15, max: 0.65, step: 0.01, default: 0.37, unit: '', resetOnChange: true },
      { key: 'delta', label: 'Damping δ', min: 0.1, max: 0.5, step: 0.01, default: 0.25, unit: '', resetOnChange: true },
      { key: 'omega', label: 'Drive Frequency ω', min: 0.8, max: 1.6, step: 0.02, default: 1.2, unit: 'rad/s', resetOnChange: true },
    ],
    hcv: {
      intuition: 'A damped particle in a double-well potential V(x) = −½x² + ¼x⁴ periodically kicked by Γcos(ωt) hops unpredictably between the left and right wells. Yet strobe it once per drive period and an intricate fractal fingerprint—a Strange Attractor—crystallizes!',
      law: 'Unlike a linear spring (ω_0 independent of amplitude), the cubic restoring force +x³ couples amplitude and frequency, creating period-doubling bifurcations into deterministic chaos around Γ ≈ 0.30–0.50.',
      formula: 'T_drive = 2π/ω,   Poincaré Map: P(x_n, v_n) → (x_{n+1}, v_{n+1})',
      trap: 'Try Γ = 0.22 (clean periodic limit cycle: 1 single dot on the Poincaré section!), Γ = 0.29 (period-2 doubling: 2 dots!), then Γ = 0.37 (fractal strange attractor!).',
    },
    init: () => ({ t: 0, s: [0.5, 0.0], nextStrobe: 0, trail3D: [], poincare: [] }),
    step: (st, p, dt) => {
      const T = (2 * Math.PI) / p.omega;
      // Fast-forward integration so the fractal Poincare section blooms vividly!
      const totalStep = dt * 6.5;
      const steps = 40;
      const h = totalStep / steps;
      for (let i = 0; i < steps; i++) {
        const tc = st.t;
        const deriv = (s) => [s[1], p.gamma * Math.cos(p.omega * tc) - p.delta * s[1] + s[0] - s[0] * s[0] * s[0]];
        st.s = PhysSim.rk4(st.s, h, deriv);
        st.t += h;
        if (st.t >= st.nextStrobe) {
          st.nextStrobe += T;
          if (st.t > T * 3) {
            st.poincare.push([st.s[0], st.s[1]]);
            if (st.poincare.length > 900) st.poincare.shift();
          }
        }
        if (i % 4 === 0) {
          st.trail3D.push([st.s[0] * 1.15, st.s[1] * 1.15, Math.cos(p.omega * st.t) * 1.1]);
          if (st.trail3D.length > 340) st.trail3D.shift();
        }
      }
    },
    render: (sim, gr, st, p) => {
      const { ctx, w, h } = sim;
      PhysSim.clearGrid(ctx, w, h, 36);
      const cam = { dist: 6.2, fov: 490 };
      PhysSim.drawAxes3D(ctx, w, h, 1.9, ['x', 'v', 'cos ωt'], cam);
      PhysSim.drawTrail3D(ctx, w, h, st.trail3D, C.purple, 2.8, cam);
      const cur = st.trail3D[st.trail3D.length - 1] || [0, 0, 0];
      PhysSim.drawSphere3D(ctx, w, h, cur, 0.11, C.gold, '', cam);
      PhysSim.draw3DHint(ctx, w, h);

      PhysSim.drawPlot(gr.ctx, gr.w, gr.h, {
        xMin: -1.75, xMax: 1.75, yMin: -1.45, yMax: 1.45,
        xLabel: 'Position x(nT)', yLabel: 'Velocity v(nT) · Poincaré Map',
        scatter: [{ pts: st.poincare, color: C.gold, r: 2.1, glow: true }],
        markers: [{ x: st.s[0], y: st.s[1], color: C.cyan, r: 4.5 }],
      });

      const regime = p.gamma < 0.27 ? 'PERIOD-1 LIMIT' : p.gamma < 0.31 ? 'PERIOD-DOUBLING' : 'STRANGE ATTRACTOR';
      return {
        readout: `Γ = ${p.gamma.toFixed(2)} · ${st.poincare.length} Poincaré pts`,
        metrics: [
          { k: 'State x(t)', v: st.s[0].toFixed(3) },
          { k: 'Velocity v(t)', v: st.s[1].toFixed(3) },
          { k: 'Strobe Samples', v: `${st.poincare.length}` },
          { k: 'Attractor Type', v: regime },
        ],
      };
    },
  });
})();
