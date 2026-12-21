/*
 * Copyright (c) 2018-2026 eAbhiSoft — Abhinav Jha (aBITnav)
 * Licensed under the eAbhiSoft Public License v1.0 (EASL-1.0)
 * SPDX-License-Identifier: LicenseRef-EASL-1.0
 * https://eabhisoft.github.io/eAbhiSoft/license.html
 */

/* ==========================================================================
   SECTION II — Class 11: Thermal Physics, SHM & Waves (Chapters 9 – 13, 3D)
   ========================================================================== */
(() => {
  const C = PhysSim.COLORS;

  // -------------------------------------------------------------------------
  // Ch 09: Thermal Properties & Calorimetry — 3D Lattice Vibration + Heating Curve
  // -------------------------------------------------------------------------
  PhysSim.register({
    id: 'ch-09', num: 9, grade: 11, section: 2,
    title: 'Thermal Properties & Phase Transitions',
    keywords: 'thermal calorimetry latent heat melting boiling phase curve newton cooling',
    simTitle: '3D Molecular Lattice: Solid → Liquid → Vapor Phase Change',
    graphTitle: 'Heating Curve T(Q) — Flat Latent Heat Plateaus',
    equation: 'Q = mcΔT  |  Q = mL',
    controls: [
      { key: 'Q', label: 'Heat Added Q', min: 0, max: 3200, step: 20, default: 680, unit: 'kJ/kg' },
      { key: 'rate', label: 'Auto-Heat Rate', min: 0, max: 180, step: 10, default: 60, unit: 'kJ/s' },
    ],
    hcv: {
      intuition: 'Adding heat does NOT always raise temperature! During melting (0°C) and boiling (100°C), temperature stays completely flat while 100% of supplied energy breaks intermolecular bonds (Latent Heat) instead of boosting molecular kinetic energy.',
      law: 'For 1 kg ice from −20°C to 120°C steam: c_ice ≈ 2.1, L_f = 334, c_water = 4.18, L_v = 2260, c_steam ≈ 2.0 kJ/kg.',
      formula: 'ΔT = Q/(mc)  (slope 1/mc)  |  ΔT = 0 during phase change',
      trap: 'Steam at 100°C causes far worse burns than boiling water at 100°C because steam releases an extra 2,260 kJ/kg of latent heat of vaporization upon condensing on skin!',
    },
    init: () => ({ t: 0, qRun: 0 }),
    step(st, p, dt) { st.t += dt; st.qRun = (st.qRun + p.rate * dt) % 3200; },
    render(s, g, st, p) {
      const { ctx, w, h } = s;
      PhysSim.clearGrid(ctx, w, h, 40);
      const Q = p.rate > 0 ? st.qRun : p.Q;
      const tempAt = (q) => {
        if (q < 42) return -20 + q / 2.1;
        if (q < 376) return 0;
        if (q < 794) return (q - 376) / 4.18;
        if (q < 3054) return 100;
        return 100 + (q - 3054) / 2.0;
      };
      const T = tempAt(Q);
      const phase = Q < 42 ? 'ICE (Solid)' : Q < 376 ? 'MELTING (Ice+Water)' : Q < 794 ? 'LIQUID WATER' : Q < 3054 ? 'BOILING (Water+Steam)' : 'SUPERHEATED STEAM';
      const cam = { yaw: PhysSim.cam.yaw + (PhysSim.cam.dragging ? 0 : st.t * 0.25), dist: 6.8 };
      PhysSim.drawBox3D(ctx, w, h, 0, 0, 0, 2.8, 2.8, 2.8, 'rgba(88,196,221,0.35)', null, cam);

      // 3x3x3 molecules vibrating / melting / flying as gas
      const disorder = Q < 42 ? 0.05 : Q < 376 ? 0.14 : Q < 794 ? 0.35 : Q < 3054 ? 0.7 : 1.05;
      const col = T <= 0 ? C.cyan : T < 100 ? C.blue : C.coral;
      for (let ix = -1; ix <= 1; ix++) {
        for (let iy = -1; iy <= 1; iy++) {
          for (let iz = -1; iz <= 1; iz++) {
            const id = (ix + 2) * 7 + (iy + 2) * 13 + (iz + 2) * 19;
            const amp = disorder;
            const px = ix * 0.72 + amp * Math.sin(st.t * (3 + disorder * 4) + id);
            const py = iy * 0.72 + amp * Math.cos(st.t * (3.3 + disorder * 4) + id * 1.3);
            const pz = iz * 0.72 + amp * Math.sin(st.t * (2.7 + disorder * 4) + id * 0.7);
            PhysSim.drawSphere3D(ctx, w, h, [px, py, pz], 0.11, col, '', cam);
          }
        }
      }
      PhysSim.draw3DHint(ctx, w, h);

      const curve = [];
      for (let q = 0; q <= 3200; q += 20) curve.push([q, tempAt(q)]);
      PhysSim.drawPlot(g.ctx, g.w, g.h, {
        xMin: 0, xMax: 3200, yMin: -30, yMax: 180,
        xLabel: 'Heat Supplied Q (kJ/kg)', yLabel: 'Temp T (°C)',
        series: [{ pts: curve, color: C.gold, label: 'T(Q) Curve' }],
        markers: [{ x: Q, y: T, color: col, label: `${T.toFixed(0)}°C` }],
      });
      return {
        readout: `${phase} · T = ${T.toFixed(1)} °C`,
        metrics: [
          { k: 'Phase', v: phase.split(' ')[0] },
          { k: 'Temp T', v: `${T.toFixed(1)} °C` },
          { k: 'Heat Q', v: `${Q.toFixed(0)} kJ/kg` },
          { k: 'L_vap / L_fus', v: '6.77×' },
        ],
      };
    },
  });

  // -------------------------------------------------------------------------
  // Ch 10: Kinetic Theory of Gases — 3D Gas Box + Maxwell-Boltzmann Curve
  // -------------------------------------------------------------------------
  PhysSim.register({
    id: 'ch-10', num: 10, grade: 11, section: 2,
    title: 'Kinetic Theory of Gases (Maxwell-Boltzmann)',
    keywords: 'ktg kinetic theory gas maxwell boltzmann rms pressure temperature',
    simTitle: '3D Ideal Gas Container — Elastic Molecular Collisions',
    graphTitle: 'Maxwell-Boltzmann Speed Distribution f(v) (v_mp < v_avg < v_rms)',
    equation: 'PV = ⅓Nmv²_rms,  v_rms = √(3RT/M)',
    controls: [
      { key: 'T', label: 'Temperature T', min: 150, max: 900, step: 25, default: 350, unit: 'K' },
      { key: 'M', label: 'Molar Mass M', min: 4, max: 44, step: 2, default: 28, unit: 'g/mol' },
    ],
    hcv: {
      intuition: 'Gas pressure is the collective drumbeat of billions of elastic molecular rebounds off container walls. Raising temperature T flattens and stretches the Maxwell-Boltzmann speed bell curve rightward while keeping the area under it equal to 1!',
      law: 'Average translational kinetic energy per molecule depends ONLY on temperature: ⟨K⟩ = (3/2)k_B T, independent of gas identity.',
      formula: 'v_mp : v_avg : v_rms = √2 : √(8/π) : √3 ≈ 1 : 1.13 : 1.22',
      trap: 'Even at a single fixed temperature, molecules do NOT all move at the same speed—some barely crawl while the high-speed tail drives evaporation and chemical activation.',
    },
    init() {
      const particles = [];
      for (let i = 0; i < 42; i++) {
        // Approximate Maxwellian speeds via Box-Muller 3D components
        const g1 = () => Math.sqrt(-2 * Math.log(Math.random() + 1e-6)) * Math.cos(2 * Math.PI * Math.random());
        particles.push({
          x: (Math.random() - 0.5) * 2.4, y: (Math.random() - 0.5) * 2.4, z: (Math.random() - 0.5) * 2.4,
          vx: g1(), vy: g1(), vz: g1(),
        });
      }
      return { particles, t: 0 };
    },
    step(st, p, dt) {
      st.t += dt;
      const spdScale = Math.sqrt(p.T / (p.M * 12));
      const lim = 1.25;
      for (const m of st.particles) {
        m.x += m.vx * spdScale * dt * 1.4;
        m.y += m.vy * spdScale * dt * 1.4;
        m.z += m.vz * spdScale * dt * 1.4;
        if (m.x > lim) { m.x = lim; m.vx = -Math.abs(m.vx); }
        if (m.x < -lim) { m.x = -lim; m.vx = Math.abs(m.vx); }
        if (m.y > lim) { m.y = lim; m.vy = -Math.abs(m.vy); }
        if (m.y < -lim) { m.y = -lim; m.vy = Math.abs(m.vy); }
        if (m.z > lim) { m.z = lim; m.vz = -Math.abs(m.vz); }
        if (m.z < -lim) { m.z = -lim; m.vz = Math.abs(m.vz); }
      }
    },
    render(s, g, st, p) {
      const { ctx, w, h } = s;
      PhysSim.clearGrid(ctx, w, h, 40);
      const cam = { yaw: PhysSim.cam.yaw + (PhysSim.cam.dragging ? 0 : st.t * 0.16), dist: 6.8 };
      PhysSim.drawBox3D(ctx, w, h, 0, 0, 0, 2.7, 2.7, 2.7, C.cyan, 'rgba(88,196,221,0.05)', cam);

      // Depth-sort particles for true 3D occlusion
      const sorted = st.particles.map((m) => ({
        m,
        spd: Math.hypot(m.vx, m.vy, m.vz),
        pr: PhysSim.project3D(m.x, m.y, m.z, w, h, cam),
      })).sort((a, b) => b.pr.depth - a.pr.depth);

      for (const item of sorted) {
        const col = item.spd > 2.2 ? C.coral : item.spd > 1.3 ? C.gold : C.cyan;
        PhysSim.drawSphere3D(ctx, w, h, [item.m.x, item.m.y, item.m.z], 0.085, col, '', cam);
      }
      PhysSim.draw3DHint(ctx, w, h);

      // Theoretical Maxwell-Boltzmann curve (m/s)
      const R = 8.314, Mkg = p.M / 1000;
      const vmp = Math.sqrt(2 * R * p.T / Mkg);
      const vavg = Math.sqrt(8 * R * p.T / (Math.PI * Mkg));
      const vrms = Math.sqrt(3 * R * p.T / Mkg);
      const pts = [];
      const vMax = 2400;
      const coeff = 4 * Math.PI * Math.pow(Mkg / (2 * Math.PI * R * p.T), 1.5);
      let peakY = 0;
      for (let v = 0; v <= vMax; v += 20) {
        const y = coeff * v * v * Math.exp(-Mkg * v * v / (2 * R * p.T)) * 1000;
        if (y > peakY) peakY = y;
        pts.push([v, y]);
      }
      PhysSim.drawPlot(g.ctx, g.w, g.h, {
        xMin: 0, xMax: vMax, yMin: 0, yMax: Math.max(2.5, peakY * 1.25),
        xLabel: 'Molecular Speed v (m/s)', yLabel: 'f(v) × 10³',
        series: [
          { pts, color: C.cyan, label: `T=${p.T}K, M=${p.M}` },
          { pts: [[vmp, 0], [vmp, peakY]], color: C.green, dashed: true, label: 'v_mp' },
          { pts: [[vrms, 0], [vrms, peakY * 0.78]], color: C.coral, dashed: true, label: 'v_rms' },
        ],
      });
      return {
        readout: `v_rms = ${vrms.toFixed(0)} m/s · v_mp = ${vmp.toFixed(0)} m/s`,
        metrics: [
          { k: 'v_mp', v: `${vmp.toFixed(0)} m/s` },
          { k: 'v_avg', v: `${vavg.toFixed(0)} m/s` },
          { k: 'v_rms', v: `${vrms.toFixed(0)} m/s` },
          { k: '⟨K⟩', v: `${(1.5 * 8.314 * p.T / 1000).toFixed(2)} kJ/mol` },
        ],
      };
    },
  });

  // -------------------------------------------------------------------------
  // Ch 11: Thermodynamics — 3D Carnot Piston Engine + Shaded P-V Cycle
  // -------------------------------------------------------------------------
  PhysSim.register({
    id: 'ch-11', num: 11, grade: 11, section: 2,
    title: 'Thermodynamics: Carnot Cycle & P-V Work',
    keywords: 'thermodynamics carnot pv diagram isothermal adiabatic efficiency entropy',
    simTitle: '3D Heat Engine Cylinder — 4-Stroke Carnot Cycle',
    graphTitle: 'P-V Indicator Diagram (Shaded Net Work W = ∮ P dV)',
    equation: 'ΔQ = ΔU + PΔV,  η = 1 − T_C/T_H',
    controls: [
      { key: 'TH', label: 'Hot Reservoir T_H', min: 450, max: 900, step: 25, default: 700, unit: 'K' },
      { key: 'TC', label: 'Cold Reservoir T_C', min: 200, max: 420, step: 20, default: 300, unit: 'K' },
      { key: 'gamma', label: 'Adiabatic γ (Cp/Cv)', min: 1.33, max: 1.67, step: 0.07, default: 1.4, dec: 2 },
    ],
    hcv: {
      intuition: 'The Carnot engine runs two isothermal strokes (heat exchange at T_H and T_C) joined by two steeper adiabatic strokes (zero heat exchange, PV^γ = const). The enclosed area on the P-V diagram equals the exact net mechanical work delivered per cycle!',
      law: 'No heat engine operating between T_H and T_C can ever exceed Carnot efficiency η_max = 1 − T_C/T_H (Second Law of Thermodynamics).',
      formula: 'PV^γ = const (Adiabatic)  |  η = 1 − T_C/T_H  |  ∮ dQ/T = 0',
      trap: 'Adiabatic curve is ALWAYS steeper than an isotherm at any intersection: (dP/dV)_adiab = γ · (dP/dV)_iso.',
    },
    init: () => ({ phase: 0 }),
    step(st, p, dt) { st.phase = (st.phase + dt * 0.22) % 1; },
    render(s, g, st, p) {
      const { ctx, w, h } = s;
      PhysSim.clearGrid(ctx, w, h, 40);
      const R = 8.314, V1 = 1.0, V2 = 2.0;
      const g1 = p.gamma - 1;
      const V3 = V2 * Math.pow(p.TH / p.TC, 1 / g1);
      const V4 = V1 * Math.pow(p.TH / p.TC, 1 / g1);

      const seg = (Va, Vb, fn) => {
        const out = [];
        for (let i = 0; i <= 25; i++) {
          const V = Va + (Vb - Va) * (i / 25);
          out.push([V, fn(V)]);
        }
        return out;
      };
      const isoH = seg(V1, V2, (V) => R * p.TH / V);
      const adExp = seg(V2, V3, (V) => (R * p.TH / V2) * Math.pow(V2 / V, p.gamma));
      const isoC = seg(V3, V4, (V) => R * p.TC / V);
      const adComp = seg(V4, V1, (V) => (R * p.TC / V4) * Math.pow(V4 / V, p.gamma));
      const allPts = [...isoH, ...adExp, ...isoC, ...adComp];

      const idx = Math.floor(st.phase * allPts.length) % allPts.length;
      const [curV, curP] = allPts[idx];
      const stroke = st.phase < 0.25 ? '1. Isothermal Expansion (Hot)' : st.phase < 0.5 ? '2. Adiabatic Expansion' : st.phase < 0.75 ? '3. Isothermal Compression (Cold)' : '4. Adiabatic Compression';
      const strokeCol = st.phase < 0.25 ? C.coral : st.phase < 0.5 ? C.gold : st.phase < 0.75 ? C.cyan : C.purple;

      // 3D Cylinder + Moving Piston
      const cam = { dist: 7.0 };
      PhysSim.drawFloorGrid3D(ctx, w, h, 3, 1, -1.5, cam);
      const normV = Math.min(1, (curV - V1) / (Math.max(0.5, V3 - V1)));
      const pistonY = -0.8 + normV * 1.9;
      PhysSim.drawBox3D(ctx, w, h, 0, -0.1, 0, 1.8, 2.8, 1.8, 'rgba(148,163,184,0.45)', null, cam);
      PhysSim.drawBox3D(ctx, w, h, 0, (-1.5 + pistonY) / 2, 0, 1.72, Math.max(0.2, pistonY + 1.5), 1.72, strokeCol, strokeCol + '33', cam);
      PhysSim.drawBox3D(ctx, w, h, 0, pistonY + 0.12, 0, 1.76, 0.24, 1.76, C.gold, 'rgba(240,196,25,0.45)', cam);
      PhysSim.drawLine3D(ctx, w, h, [0, pistonY + 0.24, 0], [0, pistonY + 1.2, 0], C.white, 4, false, cam);
      PhysSim.draw3DHint(ctx, w, h);

      const maxP = (R * p.TH / V1) * 1.1;
      PhysSim.drawPlot(g.ctx, g.w, g.h, {
        xMin: 0.5, xMax: Math.max(4, V3 * 1.1), yMin: 0, yMax: maxP,
        xLabel: 'Volume V (L)', yLabel: 'Pressure P (kPa)',
        fillSeries: { pts: allPts, color: 'rgba(240, 196, 25, 0.14)' },
        series: [
          { pts: isoH, color: C.coral, label: 'Iso T_H' },
          { pts: adExp, color: C.gold, label: 'Adiab' },
          { pts: isoC, color: C.cyan, label: 'Iso T_C' },
          { pts: adComp, color: C.purple },
        ],
        markers: [{ x: curV, y: curP, color: C.white, label: 'State' }],
      });
      const eta = (1 - p.TC / p.TH) * 100;
      const Wnet = R * (p.TH - p.TC) * Math.log(V2 / V1);
      return {
        readout: `${stroke}`,
        metrics: [
          { k: 'Carnot η', v: `${eta.toFixed(1)}%` },
          { k: 'Net Work W', v: `${Wnet.toFixed(0)} J` },
          { k: 'Current V', v: `${curV.toFixed(2)} L` },
          { k: 'Current P', v: `${curP.toFixed(0)} kPa` },
        ],
      };
    },
  });

  // -------------------------------------------------------------------------
  // Ch 12: Oscillations (SHM) — 3D Reference Circle Phasor + Damped/Driven SHM
  // -------------------------------------------------------------------------
  PhysSim.register({
    id: 'ch-12', num: 12, grade: 11, section: 2,
    title: 'Oscillations: SHM, Phasor Helix & Damping',
    keywords: 'shm simple harmonic motion oscillation spring phasor damping resonance',
    simTitle: '3D SHM Phasor Helix — Circular Projection Onto x(t)',
    graphTitle: 'Live Position x(t), Velocity v(t) & Acceleration a(t)',
    equation: 'd²x/dt² + 2γ(dx/dt) + ω₀²x = 0',
    controls: [
      { key: 'omega', label: 'Natural Freq ω₀', min: 1, max: 6, step: 0.2, default: 3.0, unit: 'rad/s', dec: 1 },
      { key: 'amp', label: 'Amplitude A', min: 0.5, max: 1.8, step: 0.1, default: 1.4, unit: 'm', dec: 1, resetOnChange: true },
      { key: 'gamma', label: 'Damping γ', min: 0, max: 0.8, step: 0.04, default: 0.08, dec: 2, resetOnChange: true },
    ],
    hcv: {
      intuition: '3Blue1Brown’s favorite mental model: Simple Harmonic Motion is literally the 1D shadow of uniform circular motion! Viewing the rotating phasor stretched along a time axis forms a 3D helix whose vertical projection is x(t) = A e^(−γt) cos(ωt).',
      law: 'Velocity leads displacement by π/2 (90°); acceleration a = −ω²x leads by π (always opposite to x). Time period T = 2π/ω = 2π√(m/k) is independent of amplitude!',
      formula: 'x(t) = A e^(−γt) cos(ωt)  |  v_max = Aω  |  a_max = Aω²',
      trap: 'At the mean position (x = 0), acceleration is ZERO while speed is MAXIMUM. At the extreme points (x = ±A), speed is ZERO while restoring force & acceleration are MAXIMUM!',
    },
    init: (p) => ({ t: 0, x: p.amp, v: 0, hist: [[0, p.amp, 0, -p.omega * p.omega * p.amp]] }),
    step(st, p, dt) {
      const sub = 6, h = dt / sub;
      for (let i = 0; i < sub; i++) {
        const a = -p.omega * p.omega * st.x - 2 * p.gamma * st.v;
        st.v += a * h;
        st.x += st.v * h;
        st.t += h;
      }
      const a = -p.omega * p.omega * st.x - 2 * p.gamma * st.v;
      st.hist.push([st.t, st.x, st.v / p.omega, a / (p.omega * p.omega)]);
      if (st.hist.length > 260) st.hist.shift();
    },
    render(s, g, st, p) {
      const { ctx, w, h } = s;
      PhysSim.clearGrid(ctx, w, h, 40);
      const cam = { dist: 7.4 };
      PhysSim.drawAxes3D(ctx, w, h, 2.2, ['t', 'x', 'v/ω'], cam);

      // 3D Phasor Helix (time along X, x along Y, v/ω along Z)
      const helix = [];
      const tNow = st.t;
      const n = st.hist.length;
      for (let i = 0; i < n; i++) {
        const [t, x, vn] = st.hist[i];
        const tx = -2.2 + (i / Math.max(1, n - 1)) * 4.2;
        helix.push([tx, x, vn]);
      }
      PhysSim.drawPolyline3D(ctx, w, h, helix, C.purple, 2.2, true, cam);
      // Shadow wave on Z = 0 plane (pure x(t) cosine!)
      PhysSim.drawPolyline3D(ctx, w, h, helix.map(([tx, x]) => [tx, x, 0]), C.cyan, 2.5, true, cam);
      if (helix.length) {
        const tip = helix[helix.length - 1];
        PhysSim.drawVector3D(ctx, w, h, [tip[0], 0, 0], tip, C.gold, 'Phasor', 2.4, cam);
        PhysSim.drawLine3D(ctx, w, h, tip, [tip[0], tip[1], 0], 'rgba(240,196,25,0.55)', 1.5, true, cam);
        PhysSim.drawSphere3D(ctx, w, h, [tip[0], tip[1], 0], 0.13, C.cyan, 'x(t)', cam);
      }
      PhysSim.draw3DHint(ctx, w, h);

      const t0 = st.hist[0][0], t1 = Math.max(t0 + 4, tNow);
      PhysSim.drawPlot(g.ctx, g.w, g.h, {
        xMin: t0, xMax: t1, yMin: -p.amp * 1.25, yMax: p.amp * 1.25,
        xLabel: 'Time t (s)', yLabel: 'Normalized x, v/ω, a/ω²',
        series: [
          { pts: st.hist.map(([t, x]) => [t, x]), color: C.cyan, label: 'x(t)' },
          { pts: st.hist.map(([t, , vn]) => [t, vn]), color: C.green, label: 'v/ω' },
          { pts: st.hist.map(([t, , , an]) => [t, an]), color: C.coral, dashed: true, label: 'a/ω²' },
        ],
      });
      return {
        readout: `T = ${(2 * Math.PI / p.omega).toFixed(2)} s · x = ${st.x.toFixed(2)} m`,
        metrics: [
          { k: 'Period T', v: `${(2 * Math.PI / p.omega).toFixed(2)} s` },
          { k: 'Position x', v: `${st.x.toFixed(2)} m` },
          { k: 'Velocity v', v: `${st.v.toFixed(2)} m/s` },
          { k: 'Regime', v: p.gamma === 0 ? 'Undamped' : p.gamma < p.omega ? 'Underdamped' : 'Overdamped' },
        ],
      };
    },
  });

  // -------------------------------------------------------------------------
  // Ch 13: Waves, Beats & Doppler Effect — 3D Standing Wave / Doppler Cone
  // -------------------------------------------------------------------------
  PhysSim.register({
    id: 'ch-13', num: 13, grade: 11, section: 2,
    title: 'Waves: Superposition, Beats & Doppler',
    keywords: 'waves standing harmonics beats doppler mach cone superposition',
    simTitle: '3D Wave Superposition / Moving-Source Doppler Wavefronts',
    graphTitle: 'Resultant Waveform & Beat Envelope y₁ + y₂',
    equation: 'f_obs = f₀(v ± v_o)/(v ∓ v_s)',
    controls: [
      { key: 'mode', label: 'Phenomenon', type: 'select', default: 'standing', options: [
        { value: 'standing', label: 'Standing Wave Harmonics' },
        { value: 'beats', label: 'Acoustic Beats (f₁ vs f₂)' },
        { value: 'doppler', label: 'Doppler Effect & Mach Cone' },
      ] },
      { key: 'n', label: 'Harmonic n / Δf', min: 1, max: 6, step: 1, default: 3 },
      { key: 'vs', label: 'Source Mach (v_s/v)', min: 0, max: 1.4, step: 0.05, default: 0.6, dec: 2 },
    ],
    hcv: {
      intuition: 'Standing waves arise when two identical waves travel in opposite directions—creating stationary NODES (always zero) and ANTINODES (max swing). Beats occur when two close frequencies drift in and out of phase at f_beat = |f₁ − f₂|.',
      law: 'String of length L fixed at both ends resonates at f_n = n·v/(2L). For a moving source, wavefronts bunch up ahead (higher pitch) and stretch behind (lower pitch); at v_s > v they pile into a sonic Mach cone sinθ = v/v_s!',
      formula: 'y = 2A sin(kx) cos(ωt)  |  f_beat = |f₁ − f₂|  |  sinθ_Mach = v/v_s',
      trap: 'In a standing wave, ALL points between two adjacent nodes oscillate IN PHASE with each other (not out of phase like a travelling wave), and zero net energy flows past a node!',
    },
    init: () => ({ t: 0, rings: [] }),
    step(st, p, dt) {
      st.t += dt;
      if (p.mode === 'doppler') {
        if (!st.rings.length || st.t - st.rings[st.rings.length - 1].t0 > 0.28) {
          const sx = -2.2 + ((st.t * p.vs * 1.1) % 4.6);
          st.rings.push({ x: sx, t0: st.t });
          if (st.rings.length > 14) st.rings.shift();
        }
      }
    },
    render(s, g, st, p) {
      const { ctx, w, h } = s;
      PhysSim.clearGrid(ctx, w, h, 40);
      const cam = { dist: 7.2 };
      PhysSim.drawFloorGrid3D(ctx, w, h, 3, 1, -1.2, cam);

      if (p.mode === 'doppler') {
        const sx = -2.2 + ((st.t * p.vs * 1.1) % 4.6);
        for (const ring of st.rings) {
          const R = (st.t - ring.t0) * 1.1;
          if (R > 3.8) continue;
          const pts = [];
          for (let a = 0; a <= 48; a++) {
            const ang = (a / 48) * Math.PI * 2;
            pts.push([ring.x + R * Math.cos(ang), 0, R * Math.sin(ang)]);
          }
          PhysSim.drawPolyline3D(ctx, w, h, pts, 'rgba(88,196,221,0.55)', 1.8, false, cam);
        }
        PhysSim.drawSphere3D(ctx, w, h, [sx, 0, 0], 0.14, C.coral, 'Source', cam);
        PhysSim.draw3DHint(ctx, w, h);
        const fAhead = p.vs < 0.99 ? 1 / (1 - p.vs) : 10;
        const fBehind = 1 / (1 + p.vs);
        const dPts = [];
        for (let m = 0; m <= 0.92; m += 0.02) dPts.push([m, 1 / (1 - m)]);
        PhysSim.drawPlot(g.ctx, g.w, g.h, {
          xMin: 0, xMax: 1.4, yMin: 0, yMax: 6,
          xLabel: 'Mach Number v_s / v', yLabel: 'Observed f_ahead / f₀',
          series: [{ pts: dPts, color: C.coral, label: 'Approaching f/f₀' }],
          markers: [{ x: Math.min(0.92, p.vs), y: Math.min(6, fAhead), color: C.gold, label: p.vs >= 1 ? 'SUPERSONIC!' : `${fAhead.toFixed(2)}×` }],
        });
        return {
          readout: p.vs >= 1 ? `SONIC BOOM · Mach ${p.vs.toFixed(2)}` : `f_ahead = ${fAhead.toFixed(2)}f₀ · f_behind = ${fBehind.toFixed(2)}f₀`,
          metrics: [
            { k: 'Mach v_s/v', v: p.vs.toFixed(2) },
            { k: 'f_ahead', v: p.vs >= 1 ? 'Shock' : `${fAhead.toFixed(2)} f₀` },
            { k: 'f_behind', v: `${fBehind.toFixed(2)} f₀` },
            { k: 'Mach Angle', v: p.vs >= 1 ? `${(Math.asin(1 / p.vs) * 180 / Math.PI).toFixed(1)}°` : 'Subsonic' },
          ],
        };
      }

      // Standing wave or Beats in 3D ribbon
      const w1 = [], w2 = [], sumW = [];
      const k1 = p.mode === 'standing' ? p.n * Math.PI / 5.0 : 4.0;
      const k2 = p.mode === 'beats' ? 4.0 + p.n * 0.22 : k1;
      for (let i = 0; i <= 100; i++) {
        const x = -2.5 + (i / 100) * 5.0;
        let y1, y2, ys;
        if (p.mode === 'standing') {
          const xn = x + 2.5;
          y1 = 0.65 * Math.sin(k1 * xn - 4 * st.t);
          y2 = 0.65 * Math.sin(k1 * xn + 4 * st.t);
          ys = y1 + y2;
        } else {
          y1 = 0.6 * Math.sin(k1 * x - 4.0 * st.t);
          y2 = 0.6 * Math.sin(k2 * x - (4.0 + p.n * 0.35) * st.t);
          ys = y1 + y2;
        }
        w1.push([x, y1, -0.7]);
        w2.push([x, y2, 0.7]);
        sumW.push([x, ys, 0]);
      }
      PhysSim.drawPolyline3D(ctx, w, h, w1, 'rgba(131,193,103,0.45)', 1.7, false, cam);
      PhysSim.drawPolyline3D(ctx, w, h, w2, 'rgba(252,98,85,0.45)', 1.7, false, cam);
      PhysSim.drawPolyline3D(ctx, w, h, sumW, C.cyan, 3.0, true, cam);
      if (p.mode === 'standing') {
        for (let m = 0; m <= p.n; m++) {
          PhysSim.drawSphere3D(ctx, w, h, [-2.5 + (m / p.n) * 5.0, 0, 0], 0.08, C.gold, '', cam);
        }
      }
      PhysSim.draw3DHint(ctx, w, h);

      PhysSim.drawPlot(g.ctx, g.w, g.h, {
        xMin: -2.5, xMax: 2.5, yMin: -1.6, yMax: 1.6,
        xLabel: 'Position x', yLabel: 'Displacement y(x, t)',
        series: [
          { pts: sumW.map(([x, y]) => [x, y]), color: C.cyan, label: 'Superposition y₁+y₂' },
          { pts: w1.map(([x, y]) => [x, y]), color: C.green, dashed: true, label: 'Wave 1' },
        ],
      });
      return {
        readout: p.mode === 'standing' ? `Harmonic n = ${p.n} · ${p.n + 1} Nodes` : `Beats Δf = ${(p.n * 0.35 / (2 * Math.PI)).toFixed(2)} Hz`,
        metrics: [
          { k: 'Mode', v: p.mode === 'standing' ? `n = ${p.n}` : 'Beats' },
          { k: 'Nodes', v: p.mode === 'standing' ? String(p.n + 1) : 'Moving' },
          { k: 'Antinodes', v: p.mode === 'standing' ? String(p.n) : 'Envelope' },
          { k: 'λ', v: p.mode === 'standing' ? `2L/${p.n}` : 'Modulated' },
        ],
      };
    },
  });
})();
