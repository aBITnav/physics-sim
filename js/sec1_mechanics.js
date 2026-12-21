/*
 * Copyright (c) 2018-2026 eAbhiSoft — Abhinav Jha (aBITnav)
 * Licensed under the eAbhiSoft Public License v1.0 (EASL-1.0)
 * SPDX-License-Identifier: LicenseRef-EASL-1.0
 * https://eabhisoft.github.io/eAbhiSoft/license.html
 */

/* ==========================================================================
   SECTION I — Class 11: Mechanics (Chapters 1 – 8, 3D Interactive)
   ========================================================================== */
(() => {
  const C = PhysSim.COLORS;

  // -------------------------------------------------------------------------
  // Ch 01: Units, Dimensions & Error Propagation (3D Volume Box + Uncertainty)
  // -------------------------------------------------------------------------
  PhysSim.register({
    id: 'ch-01', num: 1, grade: 11, section: 1,
    title: 'Units, Dimensions & Error Propagation',
    keywords: 'units dimensions error vernier uncertainty propagation volume',
    simTitle: '3D Uncertainty Envelope — V = L × B × H',
    graphTitle: 'Fractional Error & Monte Carlo Distribution of V',
    equation: 'ΔV/V = ΔL/L + ΔB/B + ΔH/H',
    controls: [
      { key: 'L', label: 'Length L', min: 1.0, max: 3.0, step: 0.1, default: 2.2, unit: 'm', dec: 1 },
      { key: 'dL', label: 'Uncertainty ±ΔL', min: 0.02, max: 0.35, step: 0.01, default: 0.14, unit: 'm', dec: 2 },
      { key: 'B', label: 'Breadth B', min: 1.0, max: 2.5, step: 0.1, default: 1.6, unit: 'm', dec: 1 },
      { key: 'H', label: 'Height H', min: 1.0, max: 2.5, step: 0.1, default: 1.4, unit: 'm', dec: 1 },
    ],
    hcv: {
      intuition: 'Every physical measurement carries a finite least-count uncertainty. When quantities multiply (V = L·B·H), the outer uncertainty shell grows along every face—so relative errors ADD, not absolute errors!',
      law: 'For Z = Aᵃ Bᵇ / Cᶜ, maximum fractional error is ΔZ/Z = |a|ΔA/A + |b|ΔB/B + |c|ΔC/C (worst-case), while independent random errors combine in quadrature (RMS).',
      formula: 'ΔV/V = ΔL/L + ΔB/B + ΔH/H  |  RMS: √((ΔL/L)² + ...)',
      trap: 'Errors NEVER subtract even when quantities are divided (Z = A/B still adds ΔA/A + ΔB/B) because worst-case errors can push numerator up and denominator down simultaneously.',
    },
    init: () => ({ t: 0 }),
    step: (st, p, dt) => { st.t += dt; },
    render(s, g, st, p) {
      const { ctx, w, h } = s;
      PhysSim.clearGrid(ctx, w, h, 40);
      const cam = { yaw: PhysSim.cam.yaw + (PhysSim.cam.dragging ? 0 : st.t * 0.22), dist: 6.8 };
      PhysSim.drawFloorGrid3D(ctx, w, h, 3, 1, -1.2, cam);
      PhysSim.drawAxes3D(ctx, w, h, 2.4, ['L', 'H', 'B'], cam);

      // Nominal 3D block
      PhysSim.drawBox3D(ctx, w, h, 0, 0, 0, p.L, p.H, p.B, C.cyan, 'rgba(88,196,221,0.18)', cam);
      // Max uncertainty outer shell
      const d = p.dL;
      PhysSim.drawBox3D(ctx, w, h, 0, 0, 0, p.L + 2 * d, p.H + 2 * d, p.B + 2 * d, C.coral, 'rgba(252,98,85,0.08)', cam);
      // Min inner core
      PhysSim.drawBox3D(ctx, w, h, 0, 0, 0, Math.max(0.2, p.L - 2 * d), Math.max(0.2, p.H - 2 * d), Math.max(0.2, p.B - 2 * d), C.green, null, cam);
      PhysSim.draw3DHint(ctx, w, h);

      // Graph: Gaussian vs Worst-case error spread of V
      const V = p.L * p.B * p.H;
      const fracMax = d / p.L + d / p.B + d / p.H;
      const fracRms = Math.hypot(d / p.L, d / p.B, d / p.H);
      const dVmax = V * fracMax;
      const sigma = V * fracRms * 0.6;
      const pts = [];
      const xMin = Math.max(0, V - dVmax * 1.4), xMax = V + dVmax * 1.4;
      for (let i = 0; i <= 120; i++) {
        const x = xMin + (i / 120) * (xMax - xMin);
        const y = Math.exp(-0.5 * ((x - V) / (sigma || 0.01)) ** 2);
        pts.push([x, y]);
      }
      PhysSim.drawPlot(g.ctx, g.w, g.h, {
        xMin, xMax, yMin: 0, yMax: 1.15, xLabel: 'Volume V (m³)', yLabel: 'P(V)',
        series: [
          { pts, color: C.cyan, label: 'RMS Dist' },
          { pts: [[V - dVmax, 0], [V - dVmax, 1.05]], color: C.coral, dashed: true, label: '±ΔV Max' },
          { pts: [[V + dVmax, 0], [V + dVmax, 1.05]], color: C.coral, dashed: true },
          { pts: [[V, 0], [V, 1.05]], color: C.gold, dashed: true, label: 'Nominal V' },
        ],
      });
      return {
        readout: `V = ${V.toFixed(2)} ± ${dVmax.toFixed(2)} m³`,
        metrics: [
          { k: 'Nominal V', v: `${V.toFixed(2)} m³` },
          { k: 'Max ΔV/V', v: `${(fracMax * 100).toFixed(1)}%` },
          { k: 'RMS ΔV/V', v: `${(fracRms * 100).toFixed(1)}%` },
          { k: 'Range', v: `[${(V - dVmax).toFixed(2)}, ${(V + dVmax).toFixed(2)}]` },
        ],
      };
    },
  });

  // -------------------------------------------------------------------------
  // Ch 02: Kinematics — 3D Projectile Motion with Air Drag & Crosswind
  // -------------------------------------------------------------------------
  PhysSim.register({
    id: 'ch-02', num: 2, grade: 11, section: 1,
    title: 'Kinematics: 3D Projectile & Air Drag',
    keywords: 'kinematics projectile parabola range drag crosswind trajectory velocity',
    simTitle: '3D Projectile Arena — Ideal vs Drag + Crosswind',
    graphTitle: 'Vertical Velocity vᵧ(t) & Altitude y(t)',
    equation: 'r(t) = v₀t + ½gt²',
    controls: [
      { key: 'v0', label: 'Launch Speed v₀', min: 10, max: 35, step: 1, default: 24, unit: 'm/s', resetOnChange: true },
      { key: 'theta', label: 'Launch Angle θ', min: 15, max: 80, step: 1, default: 48, unit: '°', resetOnChange: true },
      { key: 'drag', label: 'Air Drag Coeff k', min: 0, max: 0.12, step: 0.01, default: 0.03, dec: 2, resetOnChange: true },
      { key: 'wind', label: '3D Crosswind w_z', min: -6, max: 6, step: 0.5, default: 2.5, unit: 'm/s', dec: 1, resetOnChange: true },
    ],
    hcv: {
      intuition: 'Without drag, horizontal and vertical motions are completely independent: constant vₓ paired with uniform vertical deceleration g traces a symmetric parabola. Adding air drag breaks symmetry—the descent becomes steeper than the ascent!',
      law: 'Ideal range R = v₀² sin(2θ)/g peaks at 45°; complementary angles (θ and 90°−θ) hit the exact same range. With drag, optimal angle drops below 45°.',
      formula: 'T = 2v₀sinθ/g  |  H = v₀²sin²θ/(2g)  |  R = v₀²sin(2θ)/g',
      trap: 'At the highest point, velocity is NOT zero (v = v₀cosθ horizontally) and acceleration is STILL g downward—only vᵧ = 0 instantaneously.',
    },
    init(p) {
      const rad = p.theta * Math.PI / 180;
      const vx = p.v0 * Math.cos(rad), vy = p.v0 * Math.sin(rad);
      return {
        t: 0, x: 0, y: 0, z: 0, vx, vy, vz: 0,
        ix: 0, iy: 0, ivx: vx, ivy: vy,
        trail: [[0, 0, 0]], ideal: [[0, 0, 0]], hist: [[0, 0, vy]],
      };
    },
    step(st, p, dt) {
      const g = 9.8;
      if (st.y < 0 && st.t > 0.1) {
        if (st.t > 6.5) Object.assign(st, this.init(p));
        else st.t += dt;
        return;
      }
      const sub = 4, h = dt / sub;
      for (let i = 0; i < sub; i++) {
        st.t += h;
        const spd = Math.hypot(st.vx, st.vy, st.vz - p.wind);
        const ax = -p.drag * spd * st.vx;
        const ay = -g - p.drag * spd * st.vy;
        const az = -p.drag * spd * (st.vz - p.wind) + (p.drag === 0 ? p.wind * 0.25 : 0);
        st.vx += ax * h; st.vy += ay * h; st.vz += az * h;
        st.x += st.vx * h; st.y += st.vy * h; st.z += st.vz * h;
        st.iy = Math.max(0, st.ivy * st.t - 0.5 * g * st.t * st.t);
        st.ix = st.ivx * st.t;
        if (st.y < 0) { st.y = 0; break; }
      }
      st.trail.push([st.x, st.y, st.z]);
      st.ideal.push([st.ix, st.iy, 0]);
      st.hist.push([st.t, st.y, st.vy]);
    },
    render(s, g, st, p) {
      const { ctx, w, h } = s;
      PhysSim.clearGrid(ctx, w, h, 40);
      const scale = 0.085;
      const toW = ([x, y, z]) => [x * scale - 2.4, y * scale - 0.9, z * scale];
      const cam = { dist: 7.4 };
      PhysSim.drawFloorGrid3D(ctx, w, h, 3, 1, -0.9, cam);
      PhysSim.drawAxes3D(ctx, w, h, 2.2, ['x', 'y', 'z (wind)'], cam);

      PhysSim.drawPolyline3D(ctx, w, h, st.ideal.map(toW), 'rgba(240,196,25,0.45)', 2, false, cam);
      PhysSim.drawPolyline3D(ctx, w, h, st.trail.map(toW), C.cyan, 2.8, true, cam);
      const cur = toW([st.x, st.y, st.z]);
      PhysSim.drawSphere3D(ctx, w, h, cur, 0.14, C.cyan, 'real', cam);
      PhysSim.drawSphere3D(ctx, w, h, toW([st.ix, st.iy, 0]), 0.1, C.gold, 'ideal', cam);
      PhysSim.drawVector3D(ctx, w, h, cur, [cur[0] + st.vx * 0.035, cur[1] + st.vy * 0.035, cur[2] + st.vz * 0.035], C.green, 'v', 2.2, cam);
      PhysSim.draw3DHint(ctx, w, h);

      const T = Math.max(2.5, (2 * p.v0 * Math.sin(p.theta * Math.PI / 180)) / 9.8);
      const Hmax = (p.v0 ** 2 * Math.sin(p.theta * Math.PI / 180) ** 2) / (2 * 9.8);
      PhysSim.drawPlot(g.ctx, g.w, g.h, {
        xMin: 0, xMax: T * 1.05, yMin: -p.v0, yMax: Math.max(p.v0, Hmax * 1.15),
        xLabel: 'Time t (s)', yLabel: 'y(m) & vᵧ(m/s)',
        series: [
          { pts: st.hist.map(([t, y]) => [t, y]), color: C.cyan, label: 'y(t)' },
          { pts: st.hist.map(([t, , vy]) => [t, vy]), color: C.coral, label: 'vᵧ(t)' },
        ],
      });
      const R_ideal = (p.v0 ** 2 * Math.sin(2 * p.theta * Math.PI / 180)) / 9.8;
      return {
        readout: `t = ${st.t.toFixed(2)} s · x = ${st.x.toFixed(1)} m`,
        metrics: [
          { k: 'Ideal Range', v: `${R_ideal.toFixed(1)} m` },
          { k: 'Current x', v: `${st.x.toFixed(1)} m` },
          { k: 'Max H (ideal)', v: `${Hmax.toFixed(1)} m` },
          { k: 'Z Drift', v: `${st.z.toFixed(2)} m` },
        ],
      };
    },
  });

  // -------------------------------------------------------------------------
  // Ch 03: Laws of Motion & Friction — 3D Inclined Plane & FBD Vectors
  // -------------------------------------------------------------------------
  PhysSim.register({
    id: 'ch-03', num: 3, grade: 11, section: 1,
    title: 'Laws of Motion & Friction (FBD)',
    keywords: 'newton laws friction incline fbd static kinetic normal force',
    simTitle: '3D Inclined Wedge — Live Force Vectors (N, mg, f)',
    graphTitle: 'Friction Force f vs Incline Angle θ (Static → Kinetic Drop)',
    equation: 'fₛ ≤ μₛN,  fₖ = μₖN',
    controls: [
      { key: 'theta', label: 'Incline Angle θ', min: 5, max: 60, step: 1, default: 32, unit: '°' },
      { key: 'mus', label: 'Static μₛ', min: 0.1, max: 1.0, step: 0.05, default: 0.55, dec: 2 },
      { key: 'muk', label: 'Kinetic μₖ', min: 0.05, max: 0.9, step: 0.05, default: 0.35, dec: 2 },
      { key: 'm', label: 'Block Mass m', min: 1, max: 10, step: 0.5, default: 4, unit: 'kg', dec: 1 },
    ],
    hcv: {
      intuition: 'Static friction is self-adjusting: it matches mg sinθ up to the threshold angle θ_r = arctan(μₛ) (angle of repose). The instant θ crosses θ_r, the block breaks loose and friction drops abruptly from μₛN down to μₖN!',
      law: 'Along incline: ma = mg sinθ − f. Normal force N = mg cosθ. Sliding starts when tanθ > μₛ.',
      formula: 'θ_repose = arctan(μₛ)  |  a = g(sinθ − μₖcosθ)',
      trap: 'Static friction does NOT always equal μₛN! When θ < arctan(μₛ), f = mg sinθ strictly—writing f = μₛN gives an absurd uphill acceleration.',
    },
    init: () => ({ s: -1.6, v: 0, sliding: false }),
    step(st, p, dt) {
      const g = 9.8, rad = p.theta * Math.PI / 180;
      const drive = Math.sin(rad);
      const maxStatic = p.mus * Math.cos(rad);
      if (!st.sliding && drive > maxStatic) st.sliding = true;
      if (st.sliding) {
        const a = g * (drive - p.muk * Math.cos(rad));
        st.v += a * dt * 0.55;
        if (st.v < 0) { st.v = 0; st.sliding = false; }
        st.s += st.v * dt * 0.55;
        if (st.s > 1.7) { st.s = -1.6; st.v = 0; }
      } else {
        st.v = 0;
      }
    },
    render(s, g, st, p) {
      const { ctx, w, h } = s;
      PhysSim.clearGrid(ctx, w, h, 40);
      const cam = { dist: 7.2 };
      const rad = p.theta * Math.PI / 180;
      const cosT = Math.cos(rad), sinT = Math.sin(rad);
      PhysSim.drawFloorGrid3D(ctx, w, h, 3, 1, -1.2, cam);

      // 3D Wedge wireframe
      const L = 4.2, Ww = 1.4, baseY = -1.2;
      const x0 = -2.0, x1 = x0 + L * cosT, yTop = baseY + L * sinT;
      const ptsF = [[x0, yTop, -Ww / 2], [x1, baseY, -Ww / 2], [x0, baseY, -Ww / 2]];
      const ptsB = [[x0, yTop, Ww / 2], [x1, baseY, Ww / 2], [x0, baseY, Ww / 2]];
      PhysSim.drawPolyline3D(ctx, w, h, [...ptsF, ptsF[0]], C.blue, 2.2, false, cam);
      PhysSim.drawPolyline3D(ctx, w, h, [...ptsB, ptsB[0]], C.blue, 2.2, false, cam);
      for (let i = 0; i < 3; i++) PhysSim.drawLine3D(ctx, w, h, ptsF[i], ptsB[i], 'rgba(59,130,246,0.55)', 1.5, false, cam);

      // Block position along slope
      const frac = (st.s + 1.8) / 3.6;
      const bx = x0 + frac * (x1 - x0) + 0.28 * sinT;
      const by = yTop + frac * (baseY - yTop) + 0.28 * cosT;
      PhysSim.drawBox3D(ctx, w, h, bx, by, 0, 0.55, 0.45, 0.55, C.cyan, 'rgba(88,196,221,0.32)', cam);

      // Live FBD Force Vectors from block center
      const fScale = 0.035;
      const mg = p.m * 9.8, N = mg * cosT;
      const fMag = st.sliding ? p.muk * N : Math.min(mg * sinT, p.mus * N);
      PhysSim.drawVector3D(ctx, w, h, [bx, by, 0], [bx, by - mg * fScale, 0], C.coral, 'mg', 2.4, cam);
      PhysSim.drawVector3D(ctx, w, h, [bx, by, 0], [bx + N * fScale * sinT, by + N * fScale * cosT, 0], C.green, 'N', 2.4, cam);
      PhysSim.drawVector3D(ctx, w, h, [bx, by, 0], [bx - fMag * fScale * cosT, by + fMag * fScale * sinT, 0], C.gold, st.sliding ? 'fₖ' : 'fₛ', 2.6, cam);
      PhysSim.draw3DHint(ctx, w, h);

      // Graph: Friction vs Angle θ (showing static ramp -> sharp drop to kinetic!)
      const repose = Math.atan(p.mus) * 180 / Math.PI;
      const staticPts = [], kinPts = [];
      for (let deg = 0; deg <= 60; deg += 0.5) {
        const r = deg * Math.PI / 180;
        if (deg <= repose) staticPts.push([deg, p.m * 9.8 * Math.sin(r)]);
        else kinPts.push([deg, p.muk * p.m * 9.8 * Math.cos(r)]);
      }
      PhysSim.drawPlot(g.ctx, g.w, g.h, {
        xMin: 0, xMax: 60, yMin: 0, yMax: p.m * 9.8 * 0.9,
        xLabel: 'Angle θ (deg)', yLabel: 'Friction f (N)',
        series: [
          { pts: staticPts, color: C.green, label: 'Static fₛ' },
          { pts: kinPts, color: C.coral, label: 'Kinetic fₖ' },
        ],
        markers: [{ x: p.theta, y: fMag, color: C.gold, label: st.sliding ? 'SLIDING' : 'STATIC' }],
      });
      const acc = st.sliding ? Math.max(0, 9.8 * (sinT - p.muk * cosT)) : 0;
      return {
        readout: st.sliding ? `SLIDING · a = ${acc.toFixed(2)} m/s²` : `STATIC · fₛ = ${fMag.toFixed(1)} N`,
        metrics: [
          { k: 'Repose θᵣ', v: `${repose.toFixed(1)}°` },
          { k: 'Normal N', v: `${N.toFixed(1)} N` },
          { k: 'Friction f', v: `${fMag.toFixed(1)} N` },
          { k: 'Accel a', v: `${acc.toFixed(2)} m/s²` },
        ],
      };
    },
  });

  // -------------------------------------------------------------------------
  // Ch 04: Work, Energy & Power — 3D Potential Well U(x) & Phase Space
  // -------------------------------------------------------------------------
  PhysSim.register({
    id: 'ch-04', num: 4, grade: 11, section: 1,
    title: 'Work, Energy & Potential Wells',
    keywords: 'work energy potential well kinetic conservation phase space equilibrium',
    simTitle: '3D Double-Well Potential Surface U(x) = x⁴/4 − a·x²/2',
    graphTitle: 'Phase Space Portrait (x vs v) & Energy Conservation',
    equation: 'F = −dU/dx,  K + U = E',
    controls: [
      { key: 'E', label: 'Total Energy E', min: -0.6, max: 2.2, step: 0.05, default: 0.45, unit: 'J', dec: 2, resetOnChange: true },
      { key: 'a', label: 'Barrier Height a', min: 0.5, max: 2.4, step: 0.1, default: 1.8, dec: 1, resetOnChange: true },
      { key: 'damp', label: 'Friction γ', min: 0, max: 0.25, step: 0.01, default: 0.02, dec: 2 },
    ],
    hcv: {
      intuition: 'A particle moves on a potential-energy landscape like a marble rolling in a valley: Force F = −dU/dx always pushes downhill. Minima are STABLE equilibria (x = ±√a), while the central peak (x = 0) is UNSTABLE!',
      law: 'When only conservative forces act, K + U = E stays strictly constant. Turning points occur where U(x) = E (K = 0). Adding damping spirals the trajectory down into one of the two stable wells.',
      formula: 'U(x) = ¼x⁴ − ½ax²  |  K = ½mv² = E − U(x)',
      trap: 'Zero force (dU/dx = 0) does NOT guarantee stability! Check d²U/dx² > 0 for stable equilibrium vs d²U/dx² < 0 for unstable equilibrium.',
    },
    init(p) {
      const U = (x) => 0.25 * x ** 4 - 0.5 * p.a * x ** 2;
      const x0 = Math.sqrt(p.a);
      const k0 = Math.max(0.05, p.E - U(x0));
      return { x: x0, v: Math.sqrt(2 * k0), phase: [[x0, Math.sqrt(2 * k0)]], t: 0 };
    },
    step(st, p, dt) {
      const sub = 6, h = dt / sub;
      for (let i = 0; i < sub; i++) {
        const force = -(st.x ** 3 - p.a * st.x) - p.damp * st.v;
        st.v += force * h;
        st.x += st.v * h;
        st.t += h;
      }
      st.phase.push([st.x, st.v]);
      if (st.phase.length > 350) st.phase.shift();
    },
    render(s, g, st, p) {
      const { ctx, w, h } = s;
      PhysSim.clearGrid(ctx, w, h, 40);
      const U = (x) => 0.25 * x ** 4 - 0.5 * p.a * x ** 2;
      const cam = { dist: 7.0 };

      // 3D Ribbed Potential Trough U(x) extruded along z
      for (let z = -1.2; z <= 1.21; z += 0.6) {
        const ribbon = [];
        for (let x = -2.2; x <= 2.21; x += 0.12) {
          ribbon.push([x, Math.min(2.4, U(x)) * 0.75 - 0.2, z]);
        }
        PhysSim.drawPolyline3D(ctx, w, h, ribbon, z === 0 ? C.cyan : 'rgba(88,196,221,0.28)', z === 0 ? 3 : 1.3, z === 0, cam);
      }
      // Energy level reference line E
      const curU = U(st.x), curK = 0.5 * st.v * st.v, curE = curU + curK;
      PhysSim.drawLine3D(ctx, w, h, [-2.2, curE * 0.75 - 0.2, 0], [2.2, curE * 0.75 - 0.2, 0], C.gold, 1.6, true, cam);
      // Rolling marble
      const py = curU * 0.75 - 0.2;
      PhysSim.drawSphere3D(ctx, w, h, [st.x, py + 0.14, 0], 0.14, C.coral, 'm', cam);
      PhysSim.draw3DHint(ctx, w, h);

      PhysSim.drawPlot(g.ctx, g.w, g.h, {
        xMin: -2.4, xMax: 2.4, yMin: -2.8, yMax: 2.8,
        xLabel: 'Position x (m)', yLabel: 'Velocity v (m/s)',
        series: [{ pts: st.phase, color: C.cyan, label: 'Phase Trajectory (x, v)' }],
        markers: [
          { x: st.x, y: st.v, color: C.coral, label: 'State' },
          { x: Math.sqrt(p.a), y: 0, color: C.green, r: 4 },
          { x: -Math.sqrt(p.a), y: 0, color: C.green, r: 4 },
        ],
      });
      return {
        readout: `E = ${curE.toFixed(2)} J  (K = ${curK.toFixed(2)}, U = ${curU.toFixed(2)})`,
        metrics: [
          { k: 'Kinetic K', v: `${curK.toFixed(2)} J` },
          { k: 'Potential U', v: `${curU.toFixed(2)} J` },
          { k: 'Total E', v: `${curE.toFixed(2)} J` },
          { k: 'Stable Min', v: `±${Math.sqrt(p.a).toFixed(2)} m` },
        ],
      };
    },
  });

  // -------------------------------------------------------------------------
  // Ch 05: Centre of Mass & Collisions — 3D Elastic/Inelastic Arena
  // -------------------------------------------------------------------------
  PhysSim.register({
    id: 'ch-05', num: 5, grade: 11, section: 1,
    title: 'Centre of Mass & Collisions',
    keywords: 'centre of mass com collision elastic inelastic restitution momentum',
    simTitle: '3D Collision Chamber — Live COM Path (Zero External Force)',
    graphTitle: 'System Kinetic Energy K(t) vs Momentum |P| Conservation',
    equation: 'm₁u₁ + m₂u₂ = m₁v₁ + m₂v₂',
    controls: [
      { key: 'm1', label: 'Mass m₁ (Cyan)', min: 1, max: 8, step: 0.5, default: 3, unit: 'kg', dec: 1, resetOnChange: true },
      { key: 'm2', label: 'Mass m₂ (Coral)', min: 1, max: 8, step: 0.5, default: 2, unit: 'kg', dec: 1, resetOnChange: true },
      { key: 'e', label: 'Restitution e', min: 0, max: 1, step: 0.05, default: 0.85, dec: 2, resetOnChange: true },
      { key: 'offset', label: 'Impact Offset b', min: 0, max: 0.55, step: 0.05, default: 0.22, dec: 2, resetOnChange: true },
    ],
    hcv: {
      intuition: 'No matter how violent or inelastic a collision is, internal impact forces come in equal-and-opposite Newton-III pairs—so the Centre of Mass glides at a rock-steady constant velocity!',
      law: 'Total linear momentum P is ALWAYS conserved (F_ext = 0). Kinetic energy loss ΔK = ½ μ (1 − e²) v_rel² vanishes only for perfectly elastic collisions (e = 1).',
      formula: 'v_COM = (m₁v₁ + m₂v₂)/(m₁+m₂)  |  ΔK = ½ μ (1 − e²) v_rel²',
      trap: 'Momentum is conserved even in a completely inelastic collision (e = 0) where two bodies stick together—only KINETIC ENERGY is converted into heat/deformation!',
    },
    init(p) {
      return {
        t: 0, collided: false,
        b1: { x: -2.0, y: 0, z: -p.offset, vx: 2.2, vz: 0, r: 0.22 + p.m1 * 0.025 },
        b2: { x: 1.5, y: 0, z: p.offset, vx: -0.9, vz: 0, r: 0.22 + p.m2 * 0.025 },
        comTrail: [], hist: [],
      };
    },
    step(st, p, dt) {
      st.t += dt;
      const { b1, b2 } = st;
      b1.x += b1.vx * dt; b1.z += b1.vz * dt;
      b2.x += b2.vx * dt; b2.z += b2.vz * dt;

      // Elastic/inelastic 2D impulse collision in X-Z plane
      const dx = b2.x - b1.x, dz = b2.z - b1.z;
      const dist = Math.hypot(dx, dz), minD = b1.r + b2.r;
      if (dist < minD && dist > 1e-5) {
        const nx = dx / dist, nz = dz / dist;
        const rvx = b2.vx - b1.vx, rvz = b2.vz - b1.vz;
        const vn = rvx * nx + rvz * nz;
        if (vn < 0) {
          const j = -(1 + p.e) * vn / (1 / p.m1 + 1 / p.m2);
          b1.vx -= (j / p.m1) * nx; b1.vz -= (j / p.m1) * nz;
          b2.vx += (j / p.m2) * nx; b2.vz += (j / p.m2) * nz;
          st.collided = true;
        }
      }
      const M = p.m1 + p.m2;
      const cx = (p.m1 * b1.x + p.m2 * b2.x) / M;
      const cz = (p.m1 * b1.z + p.m2 * b2.z) / M;
      st.comTrail.push([cx, 0, cz]);
      const K = 0.5 * p.m1 * (b1.vx ** 2 + b1.vz ** 2) + 0.5 * p.m2 * (b2.vx ** 2 + b2.vz ** 2);
      const P = Math.hypot(p.m1 * b1.vx + p.m2 * b2.vx, p.m1 * b1.vz + p.m2 * b2.vz);
      st.hist.push([st.t, K, P]);
      if (st.t > 4.2) Object.assign(st, this.init(p));
    },
    render(s, g, st, p) {
      const { ctx, w, h } = s;
      PhysSim.clearGrid(ctx, w, h, 40);
      const cam = { dist: 6.8 };
      PhysSim.drawFloorGrid3D(ctx, w, h, 3, 1, -0.35, cam);
      const { b1, b2 } = st;
      PhysSim.drawPolyline3D(ctx, w, h, st.comTrail, C.gold, 2.2, true, cam);
      PhysSim.drawSphere3D(ctx, w, h, [b1.x, 0, b1.z], b1.r, C.cyan, 'm₁', cam);
      PhysSim.drawSphere3D(ctx, w, h, [b2.x, 0, b2.z], b2.r, C.coral, 'm₂', cam);
      PhysSim.drawVector3D(ctx, w, h, [b1.x, 0, b1.z], [b1.x + b1.vx * 0.45, 0, b1.z + b1.vz * 0.45], C.cyan, '', 2, cam);
      PhysSim.drawVector3D(ctx, w, h, [b2.x, 0, b2.z], [b2.x + b2.vx * 0.45, 0, b2.z + b2.vz * 0.45], C.coral, '', 2, cam);
      if (st.comTrail.length) {
        const last = st.comTrail[st.comTrail.length - 1];
        PhysSim.drawSphere3D(ctx, w, h, last, 0.09, C.gold, 'COM', cam);
      }
      PhysSim.draw3DHint(ctx, w, h);

      const K0 = 0.5 * p.m1 * 2.2 ** 2 + 0.5 * p.m2 * 0.9 ** 2;
      const curK = st.hist.length ? st.hist[st.hist.length - 1][1] : K0;
      const curP = st.hist.length ? st.hist[st.hist.length - 1][2] : 0;
      PhysSim.drawPlot(g.ctx, g.w, g.h, {
        xMin: 0, xMax: 4.2, yMin: 0, yMax: Math.max(K0, curP) * 1.3,
        xLabel: 'Time t (s)', yLabel: 'K (J) & |P| (kg·m/s)',
        series: [
          { pts: st.hist.map(([t, K]) => [t, K]), color: C.coral, label: 'Kinetic K(t)' },
          { pts: st.hist.map(([t, , P]) => [t, P]), color: C.gold, label: '|P| (Const!)' },
        ],
      });
      return {
        readout: st.collided ? `POST-IMPACT · ΔK = ${(K0 - curK).toFixed(2)} J` : 'APPROACHING...',
        metrics: [
          { k: 'Restitution e', v: p.e.toFixed(2) },
          { k: 'Total |P|', v: `${curP.toFixed(2)} N·s` },
          { k: 'Current K', v: `${curK.toFixed(2)} J` },
          { k: 'Energy Lost', v: `${Math.max(0, K0 - curK).toFixed(2)} J` },
        ],
      };
    },
  });

  // -------------------------------------------------------------------------
  // Ch 06: Rotational Mechanics — 3D Rolling Race (Sphere vs Disc vs Ring)
  // -------------------------------------------------------------------------
  PhysSim.register({
    id: 'ch-06', num: 6, grade: 11, section: 1,
    title: 'Rotational Mechanics: Rolling Race',
    keywords: 'rotation moment of inertia rolling sphere disc ring cycloid torque',
    simTitle: '3D Rolling Without Slipping Race (Solid Sphere vs Disc vs Ring)',
    graphTitle: 'Downhill Speed v(t) & Moment-of-Inertia Factor β = I/(MR²)',
    equation: 'a = g sinθ / (1 + I/MR²)',
    controls: [
      { key: 'theta', label: 'Ramp Angle θ', min: 10, max: 45, step: 1, default: 25, unit: '°', resetOnChange: true },
    ],
    hcv: {
      intuition: 'Mass concentrated near the center (Solid Sphere, I = ⅖MR²) requires LESS rotational energy per unit speed than a Ring (I = MR²)—so more gravitational potential energy goes into linear translation and the sphere ALWAYS wins, regardless of mass or radius!',
      law: 'For pure rolling (v = ωR), a = g sinθ / (1 + β) where β = I/(MR²): Sphere (0.4) > Solid Disc (0.5) > Hollow Sphere (0.67) > Ring (1.0).',
      formula: 'a = g sinθ / (1 + β)  |  v_bottom = √(2gh / (1 + β))',
      trap: 'Static friction DOES work ZERO in pure rolling because the instantaneous point of contact has ZERO velocity (v_contact = v − ωR = 0)! Yet friction is still essential to provide the torque τ = fR.',
    },
    init: () => ({ t: 0, s: [0, 0, 0], hist: [[0, 0, 0, 0]] }),
    step(st, p, dt) {
      const g = 9.8, sinT = Math.sin(p.theta * Math.PI / 180);
      const betas = [0.4, 0.5, 1.0];
      st.t += dt;
      const v = betas.map((b) => (g * sinT / (1 + b)) * st.t);
      st.s = betas.map((b) => 0.5 * (g * sinT / (1 + b)) * st.t * st.t);
      st.hist.push([st.t, v[0], v[1], v[2]]);
      if (st.s[0] > 4.2) Object.assign(st, this.init(p));
    },
    render(s, g, st, p) {
      const { ctx, w, h } = s;
      PhysSim.clearGrid(ctx, w, h, 40);
      const cam = { dist: 7.4 };
      const rad = p.theta * Math.PI / 180, cosT = Math.cos(rad), sinT = Math.sin(rad);
      const L = 4.4, x0 = -2.1, y0 = 1.0;

      // 3-lane inclined ramp
      for (const z of [-1.2, -0.4, 0.4, 1.2]) {
        PhysSim.drawLine3D(ctx, w, h, [x0, y0, z], [x0 + L * cosT, y0 - L * sinT, z], 'rgba(88,196,221,0.3)', 1.5, false, cam);
      }
      const lanes = [
        { name: 'Sphere (2/5)', z: -0.8, color: C.green, beta: 0.4 },
        { name: 'Disc (1/2)', z: 0.0, color: C.cyan, beta: 0.5 },
        { name: 'Ring (1)', z: 0.8, color: C.coral, beta: 1.0 },
      ];
      lanes.forEach((ln, i) => {
        const d = Math.min(L - 0.3, st.s[i]);
        const cx = x0 + d * cosT + 0.24 * sinT;
        const cy = y0 - d * sinT + 0.24 * cosT;
        const angle = d / 0.24;
        PhysSim.drawSphere3D(ctx, w, h, [cx, cy, ln.z], 0.23, ln.color, ln.name, cam);
        // Rotating spoke marker showing pure rolling rotation!
        PhysSim.drawLine3D(ctx, w, h, [cx, cy, ln.z],
          [cx + 0.22 * Math.cos(-angle), cy + 0.22 * Math.sin(-angle), ln.z], C.gold, 2.5, false, cam);
      });
      PhysSim.draw3DHint(ctx, w, h);

      const maxV = Math.max(4, st.hist[st.hist.length - 1][1] * 1.2);
      PhysSim.drawPlot(g.ctx, g.w, g.h, {
        xMin: 0, xMax: Math.max(1.8, st.t * 1.05), yMin: 0, yMax: maxV,
        xLabel: 'Time t (s)', yLabel: 'Speed v (m/s)',
        series: [
          { pts: st.hist.map(([t, v0]) => [t, v0]), color: C.green, label: 'Sphere (0.4)' },
          { pts: st.hist.map(([t, , v1]) => [t, v1]), color: C.cyan, label: 'Disc (0.5)' },
          { pts: st.hist.map(([t, , , v2]) => [t, v2]), color: C.coral, label: 'Ring (1.0)' },
        ],
      });
      const a0 = 9.8 * sinT / 1.4, a2 = 9.8 * sinT / 2.0;
      return {
        readout: `Sphere leads by ${(st.s[0] - st.s[2]).toFixed(2)} m`,
        metrics: [
          { k: 'a (Sphere)', v: `${a0.toFixed(2)} m/s²` },
          { k: 'a (Disc)', v: `${(9.8 * sinT / 1.5).toFixed(2)} m/s²` },
          { k: 'a (Ring)', v: `${a2.toFixed(2)} m/s²` },
          { k: 'Ratio aₛ/aᵣ', v: '1.43×' },
        ],
      };
    },
  });

  // -------------------------------------------------------------------------
  // Ch 07: Gravitation & Kepler's Laws — 3D Orbital Mechanics Simulator
  // -------------------------------------------------------------------------
  PhysSim.register({
    id: 'ch-07', num: 7, grade: 11, section: 1,
    title: 'Gravitation & Kepler Orbital Mechanics',
    keywords: 'gravitation kepler orbit ellipse escape velocity angular momentum',
    simTitle: '3D Kepler Orbit — Equal-Area Sweep & Escape Transition',
    graphTitle: 'Orbital Speed v(t) & Inverse-Square Distance r(t)',
    equation: 'F = −GMm/r² r̂,  dA/dt = L/(2m)',
    controls: [
      { key: 'v0', label: 'Launch Speed v₀ / v_circ', min: 0.65, max: 1.48, step: 0.02, default: 1.18, dec: 2, resetOnChange: true },
      { key: 'inc', label: 'Orbital Inclination', min: 0, max: 55, step: 5, default: 20, unit: '°' },
    ],
    hcv: {
      intuition: 'Gravity is a central force (zero torque τ = r × F = 0), so angular momentum L = m r × v is strictly conserved. That forces the planet to stay in a fixed 3D plane AND sweep equal areas in equal times (faster at perihelion, slower at aphelion)!',
      law: 'At v₀ = v_circ: circle (e=0). For v_circ < v₀ < √2 v_circ: ellipse (0 < e < 1). At v₀ = √2 v_circ (≈1.414): parabolic escape trajectory (E = 0)!',
      formula: 'v_circ = √(GM/r)  |  v_esc = √2 · v_circ  |  T² ∝ a³',
      trap: 'Total mechanical energy of ANY bound orbit is NEGATIVE: E = −GMm/(2a) = −K = U/2. Speeding up a satellite moves it to a HIGHER orbit where its final orbital speed is actually LOWER!',
    },
    init(p) {
      const r0 = 1.65, GM = 4.2, vc = Math.sqrt(GM / r0);
      return { t: 0, x: r0, z: 0, vx: 0, vz: p.v0 * vc, GM, r0, vc, trail: [[r0, 0]], hist: [[0, p.v0 * vc, r0]] };
    },
    step(st, p, dt) {
      const sub = 8, h = dt / sub;
      for (let i = 0; i < sub; i++) {
        const r = Math.hypot(st.x, st.z);
        if (r < 0.25 || r > 8) { Object.assign(st, this.init(p)); return; }
        const a = -st.GM / (r * r * r);
        st.vx += a * st.x * h;
        st.vz += a * st.z * h;
        st.x += st.vx * h;
        st.z += st.vz * h;
        st.t += h;
      }
      st.trail.push([st.x, st.z]);
      if (st.trail.length > 420) st.trail.shift();
      st.hist.push([st.t, Math.hypot(st.vx, st.vz), Math.hypot(st.x, st.z)]);
      if (st.hist.length > 260) st.hist.shift();
    },
    render(s, g, st, p) {
      const { ctx, w, h } = s;
      PhysSim.clearGrid(ctx, w, h, 40);
      const cam = { dist: 8.2 };
      const inc = p.inc * Math.PI / 180;
      const to3 = ([x, z]) => [x, z * Math.sin(inc), z * Math.cos(inc)];
      PhysSim.drawFloorGrid3D(ctx, w, h, 3, 1, -1.5, cam);

      // Equal-area sweep wedge (last 18 trail pts)
      if (st.trail.length > 18) {
        const o = PhysSim.project3D(0, 0, 0, w, h, cam);
        ctx.save();
        ctx.fillStyle = 'rgba(240, 196, 25, 0.2)';
        ctx.beginPath();
        ctx.moveTo(o.sx, o.sy);
        st.trail.slice(-18).forEach((pt) => {
          const p3 = to3(pt), pr = PhysSim.project3D(p3[0], p3[1], p3[2], w, h, cam);
          ctx.lineTo(pr.sx, pr.sy);
        });
        ctx.closePath();
        ctx.fill();
        ctx.restore();
      }
      PhysSim.drawPolyline3D(ctx, w, h, st.trail.map(to3), C.cyan, 2.2, true, cam);
      PhysSim.drawSphere3D(ctx, w, h, [0, 0, 0], 0.3, C.gold, 'Star M', cam);
      const pPos = to3([st.x, st.z]);
      PhysSim.drawSphere3D(ctx, w, h, pPos, 0.14, C.cyan, 'm', cam);
      const v3 = to3([st.vx * 0.35, st.vz * 0.35]);
      PhysSim.drawVector3D(ctx, w, h, pPos, [pPos[0] + v3[0], pPos[1] + v3[1], pPos[2] + v3[2]], C.green, 'v', 2, cam);
      PhysSim.draw3DHint(ctx, w, h);

      const t0 = st.hist[0][0], t1 = Math.max(t0 + 2, st.t);
      PhysSim.drawPlot(g.ctx, g.w, g.h, {
        xMin: t0, xMax: t1, yMin: 0, yMax: 5.0,
        xLabel: 'Time t', yLabel: 'Speed v & Distance r',
        series: [
          { pts: st.hist.map(([t, v]) => [t, v]), color: C.green, label: 'Speed v(t)' },
          { pts: st.hist.map(([t, , r]) => [t, r]), color: C.cyan, label: 'Radius r(t)' },
        ],
      });
      const r = Math.hypot(st.x, st.z), v = Math.hypot(st.vx, st.vz);
      const E = 0.5 * v * v - st.GM / r;
      const regime = p.v0 >= 1.414 ? 'ESCAPE (Hyperbola)' : Math.abs(p.v0 - 1) < 0.03 ? 'CIRCLE' : 'ELLIPSE';
      return {
        readout: `${regime} · E/m = ${E.toFixed(2)}`,
        metrics: [
          { k: 'Orbit Type', v: regime },
          { k: 'v₀ / v_esc', v: (p.v0 / Math.SQRT2).toFixed(2) },
          { k: 'Speed v', v: v.toFixed(2) },
          { k: 'Distance r', v: r.toFixed(2) },
        ],
      };
    },
  });

  // -------------------------------------------------------------------------
  // Ch 08: Mechanical Properties of Fluids — 3D Torricelli Tank & Bernoulli
  // -------------------------------------------------------------------------
  PhysSim.register({
    id: 'ch-08', num: 8, grade: 11, section: 1,
    title: 'Fluid Mechanics: Bernoulli & Torricelli Jet',
    keywords: 'fluids bernoulli torricelli efflux pressure continuity jet range',
    simTitle: '3D Cylindrical Tank — Torricelli Efflux v = √(2gh)',
    graphTitle: 'Jet Range R(h) = 2√(h(H−h)) — Peaks at h = H/2!',
    equation: 'P + ½ρv² + ρgh = const',
    controls: [
      { key: 'H', label: 'Water Height H', min: 1.0, max: 3.0, step: 0.1, default: 2.4, unit: 'm', dec: 1 },
      { key: 'ratio', label: 'Hole Depth h/H', min: 0.1, max: 0.9, step: 0.05, default: 0.5, dec: 2 },
    ],
    hcv: {
      intuition: 'Bernoulli’s principle is simply Conservation of Energy per unit volume of a flowing fluid! Deeper holes have higher efflux speed v = √(2gh), but less height (H − h) left to fall—so maximum horizontal range occurs right at the midpoint h = H/2!',
      law: 'Continuity A₁v₁ = A₂v₂ paired with P + ½ρv² + ρgh = const yields Torricelli’s speed v = √(2gh) and range R = 2√(h(H−h)).',
      formula: 'v = √(2gh)  |  R = 2√(h(H − h))  |  R_max = H at h = H/2',
      trap: 'Notice the symmetry: holes at depth h and depth (H − h) produce the EXACT SAME horizontal range R, just like complementary projectile angles θ and 90°−θ!',
    },
    init: () => ({ t: 0 }),
    step: (st, p, dt) => { st.t += dt; },
    render(s, g, st, p) {
      const { ctx, w, h } = s;
      PhysSim.clearGrid(ctx, w, h, 40);
      const cam = { dist: 7.4 };
      PhysSim.drawFloorGrid3D(ctx, w, h, 3, 1, -1.2, cam);

      // 3D Water tank box on left
      const tx = -1.6, baseY = -1.2, Hw = p.H * 0.8;
      PhysSim.drawBox3D(ctx, w, h, tx, baseY + Hw / 2, 0, 1.0, Hw, 1.0, C.cyan, 'rgba(88,196,221,0.22)', cam);
      const depth = p.ratio * p.H;
      const holeY = baseY + Hw - depth * 0.8;
      const v = Math.sqrt(2 * 9.8 * depth);
      const fallH = p.H - depth;
      const tFlight = Math.sqrt(2 * fallH / 9.8);
      const R = v * tFlight;

      // Animated water stream parabola
      const jet = [];
      for (let i = 0; i <= 40; i++) {
        const tf = (i / 40) * tFlight;
        const jx = (tx + 0.5) + v * tf * 0.8;
        const jy = holeY - 0.5 * 9.8 * tf * tf * 0.8;
        jet.push([jx, Math.max(baseY, jy), 0]);
      }
      PhysSim.drawPolyline3D(ctx, w, h, jet, C.teal, 3.2, true, cam);
      // Moving droplets along jet
      for (let k = 0; k < 5; k++) {
        const phase = ((st.t * 1.4 + k / 5) % 1) * tFlight;
        const dx = (tx + 0.5) + v * phase * 0.8;
        const dy = Math.max(baseY, holeY - 0.5 * 9.8 * phase * phase * 0.8);
        PhysSim.drawSphere3D(ctx, w, h, [dx, dy, 0], 0.06, C.cyan, '', cam);
      }
      PhysSim.draw3DHint(ctx, w, h);

      // Graph: R(h) vs h/H
      const rPts = [];
      for (let r = 0; r <= 1.001; r += 0.02) {
        rPts.push([r, 2 * Math.sqrt(Math.max(0, r * (1 - r))) * p.H]);
      }
      PhysSim.drawPlot(g.ctx, g.w, g.h, {
        xMin: 0, xMax: 1, yMin: 0, yMax: p.H * 1.15,
        xLabel: 'Hole Depth Fraction h / H', yLabel: 'Horizontal Range R (m)',
        series: [{ pts: rPts, color: C.teal, label: 'R(h) = 2√(h(H−h))' }],
        markers: [
          { x: p.ratio, y: R, color: C.gold, label: `R = ${R.toFixed(2)}m` },
          { x: 0.5, y: p.H, color: C.green, r: 4, label: 'Max' },
        ],
      });
      return {
        readout: `v = ${v.toFixed(2)} m/s · Range R = ${R.toFixed(2)} m`,
        metrics: [
          { k: 'Depth h', v: `${depth.toFixed(2)} m` },
          { k: 'Efflux Speed', v: `${v.toFixed(2)} m/s` },
          { k: 'Range R', v: `${R.toFixed(2)} m` },
          { k: 'Max R (h=H/2)', v: `${p.H.toFixed(2)} m` },
        ],
      };
    },
  });
})();
