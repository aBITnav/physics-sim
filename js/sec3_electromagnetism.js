/*
 * Copyright (c) 2018-2026 eAbhiSoft — Abhinav Jha (aBITnav)
 * Licensed under the eAbhiSoft Public License v1.0 (EASL-1.0)
 * SPDX-License-Identifier: LicenseRef-EASL-1.0
 * https://eabhisoft.github.io/eAbhiSoft/license.html
 */

/* ==========================================================================
   SECTION III — Class 12: Electromagnetism (Chapters 14 – 20, 3D Interactive)
   ========================================================================== */
(() => {
  const C = PhysSim.COLORS;

  // -------------------------------------------------------------------------
  // Ch 14: Electrostatics — 3D Electric Dipole Field Lines & Potential V(x)
  // -------------------------------------------------------------------------
  PhysSim.register({
    id: 'ch-14', num: 14, grade: 12, section: 3,
    title: 'Electrostatics: 3D Dipole Field & Potential',
    keywords: 'electrostatics coulomb dipole electric field potential gauss flux',
    simTitle: '3D Electric Dipole Field Lines (Drag to Inspect 3D Symmetry)',
    graphTitle: 'Axial Potential V(x) & Electric Field E(x) Along Axis',
    equation: 'E = −∇V,  ∮ E·dA = q_enc/ε₀',
    controls: [
      { key: 'q1', label: 'Charge q₁ (+)', min: 1, max: 5, step: 0.5, default: 3, unit: 'μC', dec: 1 },
      { key: 'q2', label: 'Charge q₂', min: -5, max: 5, step: 0.5, default: -3, unit: 'μC', dec: 1 },
      { key: 'sep', label: 'Separation 2a', min: 1.0, max: 3.2, step: 0.2, default: 2.0, unit: 'm', dec: 1 },
    ],
    hcv: {
      intuition: 'Electric field lines burst radially out of positive charges and terminate on negative charges, always crossing equipotential surfaces at 90°. For a dipole (q₂ = −q₁), far away the field drops faster as 1/r³ instead of 1/r²!',
      law: 'Superposition principle: total E = E₁ + E₂ (vector sum), while scalar potential V = k(q₁/r₁ + q₂/r₂) adds algebraically.',
      formula: 'E_axial ≈ 2kp/r³  |  E_eq ≈ −kp/r³  |  τ = p × E',
      trap: 'Zero electric potential V = 0 does NOT imply zero electric field E = 0! On the equatorial plane of a dipole, V = 0 everywhere yet E = −kp/r³ ≠ 0!',
    },
    init: () => ({ t: 0 }),
    step: (st, p, dt) => { st.t += dt; },
    render(s, g, st, p) {
      const { ctx, w, h } = s;
      PhysSim.clearGrid(ctx, w, h, 40);
      const cam = { yaw: PhysSim.cam.yaw + (PhysSim.cam.dragging ? 0 : st.t * 0.22), dist: 7.4 };
      const a = p.sep / 2;
      const charges = [{ x: -a, y: 0, z: 0, q: p.q1 }, { x: a, y: 0, z: 0, q: p.q2 }];
      PhysSim.drawFloorGrid3D(ctx, w, h, 3, 1, -1.6, cam);

      // Trace 3D field streamlines in multiple azimuthal planes around the X-axis!
      const fieldAt = (x, y, z) => {
        let ex = 0, ey = 0, ez = 0;
        for (const ch of charges) {
          const dx = x - ch.x, dy = y - ch.y, dz = z - ch.z;
          const r2 = dx * dx + dy * dy + dz * dz + 0.04;
          const r3 = r2 * Math.sqrt(r2);
          ex += ch.q * dx / r3; ey += ch.q * dy / r3; ez += ch.q * dz / r3;
        }
        return [ex, ey, ez];
      };

      const planes = [0, Math.PI / 3, (2 * Math.PI) / 3, Math.PI, (4 * Math.PI) / 3, (5 * Math.PI) / 3];
      for (const phi of planes) {
        for (const theta of [0.45, 1.15, 1.9, 2.6]) {
          let x = -a + 0.22 * Math.cos(theta);
          let y = 0.22 * Math.sin(theta) * Math.cos(phi);
          let z = 0.22 * Math.sin(theta) * Math.sin(phi);
          const pts = [[x, y, z]];
          for (let step = 0; step < 52; step++) {
            const [ex, ey, ez] = fieldAt(x, y, z);
            const mag = Math.hypot(ex, ey, ez);
            if (mag < 1e-4) break;
            x += (ex / mag) * 0.12; y += (ey / mag) * 0.12; z += (ez / mag) * 0.12;
            pts.push([x, y, z]);
            if (Math.hypot(x - a, y, z) < 0.22 || Math.hypot(x, y, z) > 3.6) break;
          }
          PhysSim.drawPolyline3D(ctx, w, h, pts, 'rgba(88, 196, 221, 0.55)', 1.5, false, cam);
        }
      }
      PhysSim.drawSphere3D(ctx, w, h, [-a, 0, 0], 0.22, C.coral, `+${p.q1}μC`, cam);
      PhysSim.drawSphere3D(ctx, w, h, [a, 0, 0], 0.22, p.q2 >= 0 ? C.coral : C.cyan, `${p.q2 >= 0 ? '+' : ''}${p.q2}μC`, cam);
      PhysSim.draw3DHint(ctx, w, h);

      // Graph: Axial V(x) & E_x(x)
      const vPts = [], ePts = [];
      for (let x = -3.2; x <= 3.21; x += 0.06) {
        const d1 = Math.abs(x + a), d2 = Math.abs(x - a);
        if (d1 < 0.25 || d2 < 0.25) { vPts.push([x, NaN]); ePts.push([x, NaN]); continue; }
        const V = p.q1 / d1 + p.q2 / d2;
        const Ex = p.q1 * Math.sign(x + a) / (d1 * d1) + p.q2 * Math.sign(x - a) / (d2 * d2);
        vPts.push([x, Math.max(-14, Math.min(14, V))]);
        ePts.push([x, Math.max(-14, Math.min(14, Ex))]);
      }
      PhysSim.drawPlot(g.ctx, g.w, g.h, {
        xMin: -3.2, xMax: 3.2, yMin: -14, yMax: 14,
        xLabel: 'Axial Position x (m)', yLabel: 'V(x) & Eₓ(x) (scaled)',
        series: [
          { pts: vPts, color: C.gold, label: 'Potential V(x)' },
          { pts: ePts, color: C.cyan, dashed: true, label: 'Field Eₓ(x)' },
        ],
      });
      const dipole = p.q2 === -p.q1 ? (p.q1 * p.sep).toFixed(1) + ' μC·m' : 'Asymmetric';
      return {
        readout: p.q2 < 0 ? 'Opposite Charges (Attraction)' : 'Like Charges (Null Point Between)',
        metrics: [
          { k: 'Net Charge', v: `${(p.q1 + p.q2).toFixed(1)} μC` },
          { k: 'Dipole p', v: dipole },
          { k: 'V at Midpoint', v: `${((p.q1 + p.q2) / a).toFixed(1)} kV` },
          { k: 'Gauss Flux', v: `${(p.q1 + p.q2).toFixed(1)}/ε₀` },
        ],
      };
    },
  });

  // -------------------------------------------------------------------------
  // Ch 15: Capacitors & RC Circuits — 3D Parallel-Plate Dielectric + RC Curves
  // -------------------------------------------------------------------------
  PhysSim.register({
    id: 'ch-15', num: 15, grade: 12, section: 3,
    title: 'Capacitors, Dielectrics & RC Transients',
    keywords: 'capacitor dielectric rc circuit charging time constant energy stored',
    simTitle: '3D Parallel-Plate Capacitor with Sliding Dielectric Slab (κ)',
    graphTitle: 'RC Charging q(t) = Q₀(1 − e^(−t/τ)) & Current I(t)',
    equation: 'C = κε₀A/d,  τ = RC,  U = ½CV²',
    controls: [
      { key: 'kappa', label: 'Dielectric κ', min: 1, max: 6, step: 0.5, default: 3.5, dec: 1 },
      { key: 'insert', label: 'Slab Insertion', min: 0, max: 1, step: 0.05, default: 0.65, dec: 2 },
      { key: 'R', label: 'Resistance R', min: 1, max: 10, step: 0.5, default: 3.0, unit: 'kΩ', dec: 1 },
      { key: 'V', label: 'Battery EMF V', min: 5, max: 20, step: 1, default: 12, unit: 'V' },
    ],
    hcv: {
      intuition: 'Sliding a dielectric slab into a capacitor polarizes bound surface charges that oppose the internal field, boosting capacitance C_eff = C₀(1 + (κ−1)x/L). With battery connected (V fixed), extra charge flows in and energy U = ½CV² INCREASES; if isolated (Q fixed), U = Q²/(2C) DECREASES!',
      law: 'In an RC circuit, charge grows asymptotically with time constant τ = RC: after 1τ it reaches 63.2%, and after 5τ it exceeds 99.3%.',
      formula: 'C_eff = C₀(1 + (κ−1)f)  |  q(t) = CV(1 − e^(−t/RC))  |  I(t) = (V/R)e^(−t/RC)',
      trap: 'Exactly 50% of the work done by a battery charging a capacitor (W_bat = CV²) is ALWAYS dissipated as heat in the resistor—regardless of the value of R!',
    },
    init: () => ({ t: 0 }),
    step: (st, p, dt) => { st.t = (st.t + dt * 1.6) % 12; },
    render(s, g, st, p) {
      const { ctx, w, h } = s;
      PhysSim.clearGrid(ctx, w, h, 40);
      const cam = { dist: 7.0 };
      PhysSim.drawFloorGrid3D(ctx, w, h, 3, 1, -1.5, cam);

      // Top (+) and Bottom (-) Capacitor Plates in 3D
      PhysSim.drawBox3D(ctx, w, h, 0, 0.72, 0, 2.8, 0.14, 1.8, C.coral, 'rgba(252,98,85,0.35)', cam);
      PhysSim.drawBox3D(ctx, w, h, 0, -0.72, 0, 2.8, 0.14, 1.8, C.cyan, 'rgba(88,196,221,0.35)', cam);

      // Sliding Dielectric Slab
      const slabX = -2.8 + p.insert * 2.8;
      if (p.insert > 0.01) {
        PhysSim.drawBox3D(ctx, w, h, slabX, 0, 0, 2.75, 1.15, 1.72, C.purple, 'rgba(154,114,172,0.38)', cam);
      }
      // Internal E-field vectors pointing down (+ to -)
      for (let ix = -1.0; ix <= 1.01; ix += 0.65) {
        const insideSlab = ix <= slabX + 1.37;
        PhysSim.drawVector3D(ctx, w, h, [ix, 0.58, 0], [ix, -0.58, 0], insideSlab ? C.purple : C.gold, '', insideSlab ? 1.5 : 2.3, cam);
      }
      PhysSim.draw3DHint(ctx, w, h);

      const C0 = 1.0; // mF
      const Ceff = C0 * (1 + (p.kappa - 1) * p.insert);
      const tau = p.R * Ceff * 0.4;
      const qPts = [], iPts = [];
      for (let t = 0; t <= 12; t += 0.15) {
        qPts.push([t, p.V * (1 - Math.exp(-t / tau))]);
        iPts.push([t, (p.V / p.R) * Math.exp(-t / tau) * 3]);
      }
      const vcNow = p.V * (1 - Math.exp(-st.t / tau));
      PhysSim.drawPlot(g.ctx, g.w, g.h, {
        xMin: 0, xMax: 12, yMin: 0, yMax: p.V * 1.15,
        xLabel: 'Time t (s)', yLabel: 'V_C(t) (V) & 3·I(t) (mA)',
        series: [
          { pts: qPts, color: C.cyan, label: 'V_C(t)' },
          { pts: iPts, color: C.coral, dashed: true, label: 'Current I(t)' },
        ],
        markers: [{ x: st.t, y: vcNow, color: C.gold, label: `τ=${tau.toFixed(1)}s` }],
      });
      const U = 0.5 * Ceff * p.V * p.V;
      return {
        readout: `C_eff = ${Ceff.toFixed(2)} C₀ · τ = ${tau.toFixed(2)} s`,
        metrics: [
          { k: 'C_eff / C₀', v: `${Ceff.toFixed(2)}×` },
          { k: 'Time Const τ', v: `${tau.toFixed(2)} s` },
          { k: 'Energy ½CV²', v: `${U.toFixed(0)} mJ` },
          { k: 'Heat Lost', v: `${U.toFixed(0)} mJ (50%)` },
        ],
      };
    },
  });

  // -------------------------------------------------------------------------
  // Ch 16: Current Electricity — 3D Drift Velocity & Max Power Transfer Theorem
  // -------------------------------------------------------------------------
  PhysSim.register({
    id: 'ch-16', num: 16, grade: 12, section: 3,
    title: 'Current Electricity: Drift & Max Power',
    keywords: 'current electricity ohms law drift velocity internal resistance max power',
    simTitle: '3D Metallic Conductor — Free Electron Drift Against E-Field',
    graphTitle: 'Load Power P(R) = E²R/(R+r)² — Peaks Exactly at R = r!',
    equation: 'I = n e A v_d,  P_max = E² / (4r)',
    controls: [
      { key: 'E', label: 'Battery EMF E', min: 4, max: 24, step: 1, default: 12, unit: 'V' },
      { key: 'r', label: 'Internal Res r', min: 1, max: 8, step: 0.5, default: 3.0, unit: 'Ω', dec: 1 },
      { key: 'R', label: 'Load Res R', min: 0.5, max: 15, step: 0.5, default: 3.0, unit: 'Ω', dec: 1 },
    ],
    hcv: {
      intuition: 'Inside a copper wire, electrons zoom thermally at ~10⁵ m/s in random directions, yet their net drift velocity v_d under an electric field is tiny (~0.1 mm/s)! Meanwhile, power delivered to an external load R peaks when load matches internal resistance (R = r).',
      law: 'Current I = E / (R + r), terminal voltage V = E − Ir, and load power P = I²R reaches P_max = E²/(4r) at R = r (at 50% efficiency).',
      formula: 'v_d = eEτ / m  |  P(R) = E²R / (R + r)²  |  R_opt = r',
      trap: 'Maximum Power Transfer (R = r) is ONLY 50% efficient—the other 50% heats up the battery internally! Power grids operate at R >> r for high efficiency, whereas RF/audio amplifiers match R = r for max power.',
    },
    init() {
      const e = [];
      for (let i = 0; i < 36; i++) {
        const ang = Math.random() * Math.PI * 2, rad = Math.random() * 0.62;
        e.push({ x: (Math.random() - 0.5) * 4.4, y: rad * Math.cos(ang), z: rad * Math.sin(ang), ph: Math.random() * 6 });
      }
      return { electrons: e, t: 0 };
    },
    step(st, p, dt) {
      st.t += dt;
      const I = p.E / (p.R + p.r);
      const vd = I * 0.35;
      for (const el of st.electrons) {
        el.x -= vd * dt; // Electrons drift OPPOSITE to conventional current I (+x)
        if (el.x < -2.2) el.x = 2.2;
      }
    },
    render(s, g, st, p) {
      const { ctx, w, h } = s;
      PhysSim.clearGrid(ctx, w, h, 40);
      const cam = { dist: 7.0 };
      PhysSim.drawBox3D(ctx, w, h, 0, 0, 0, 4.5, 1.4, 1.4, 'rgba(240,196,25,0.45)', 'rgba(240,196,25,0.06)', cam);
      PhysSim.drawVector3D(ctx, w, h, [-1.5, 1.05, 0], [1.5, 1.05, 0], C.coral, 'E-Field & Current I →', 2.4, cam);
      PhysSim.drawVector3D(ctx, w, h, [1.5, -1.05, 0], [-1.5, -1.05, 0], C.cyan, '← Electron Drift v_d', 2.4, cam);

      // Fixed copper ion lattice + drifting electrons
      for (let ix = -1.8; ix <= 1.81; ix += 0.9) {
        PhysSim.drawSphere3D(ctx, w, h, [ix, 0, 0], 0.12, 'rgba(240,196,25,0.65)', '', cam);
      }
      for (const el of st.electrons) {
        const jx = 0.08 * Math.sin(st.t * 14 + el.ph);
        const jy = 0.08 * Math.cos(st.t * 16 + el.ph);
        PhysSim.drawSphere3D(ctx, w, h, [el.x + jx, el.y + jy, el.z], 0.065, C.cyan, '', cam);
      }
      PhysSim.draw3DHint(ctx, w, h);

      const I = p.E / (p.R + p.r);
      const P = I * I * p.R;
      const Pmax = (p.E * p.E) / (4 * p.r);
      const pts = [];
      for (let R = 0.1; R <= 15; R += 0.2) pts.push([R, (p.E / (R + p.r)) ** 2 * R]);
      PhysSim.drawPlot(g.ctx, g.w, g.h, {
        xMin: 0, xMax: 15, yMin: 0, yMax: Pmax * 1.25,
        xLabel: 'Load Resistance R (Ω)', yLabel: 'Load Power P (W)',
        series: [{ pts, color: C.gold, label: 'P(R) = E²R/(R+r)²' }],
        markers: [
          { x: p.R, y: P, color: C.cyan, label: `${P.toFixed(1)} W` },
          { x: p.r, y: Pmax, color: C.green, r: 4, label: 'R=r Max' },
        ],
      });
      return {
        readout: `I = ${I.toFixed(2)} A · P_load = ${P.toFixed(2)} W`,
        metrics: [
          { k: 'Current I', v: `${I.toFixed(2)} A` },
          { k: 'Terminal V', v: `${(I * p.R).toFixed(2)} V` },
          { k: 'Load Power', v: `${P.toFixed(2)} W` },
          { k: 'Efficiency', v: `${((p.R / (p.R + p.r)) * 100).toFixed(0)}%` },
        ],
      };
    },
  });

  // -------------------------------------------------------------------------
  // Ch 17: Moving Charges & Magnetism — 3D Helical Lorentz Force Cyclotron
  // -------------------------------------------------------------------------
  PhysSim.register({
    id: 'ch-17', num: 17, grade: 12, section: 3,
    title: 'Magnetism: 3D Helical Lorentz Force',
    keywords: 'magnetism lorentz force cyclotron helix pitch biot savart magnetic field',
    simTitle: '3D Charged Particle Helix in Uniform Magnetic Field B = B ŷ',
    graphTitle: 'Cyclotron Radius r = mv⊥/(qB) & Helical Pitch vs B',
    equation: 'F = q(v × B),  ω_c = qB/m',
    controls: [
      { key: 'B', label: 'Magnetic Field B', min: 0.6, max: 3.5, step: 0.1, default: 1.8, unit: 'T', dec: 1, resetOnChange: true },
      { key: 'vperp', label: 'Perp Speed v⊥', min: 0.6, max: 2.6, step: 0.1, default: 1.8, dec: 1, resetOnChange: true },
      { key: 'vpar', label: 'Parallel Speed v∥', min: 0, max: 1.6, step: 0.1, default: 0.65, dec: 2, resetOnChange: true },
      { key: 'qSign', label: 'Charge Sign', type: 'select', default: '1', options: [
        { value: '1', label: '+q (Proton / Positron)' },
        { value: '-1', label: '−q (Electron)' },
      ] },
    ],
    hcv: {
      intuition: 'Because F = q(v × B) is ALWAYS perpendicular to velocity v, a static magnetic field does ZERO work and NEVER changes a particle’s speed! The perpendicular velocity curves into a circle while the parallel velocity drifts steadily along B—tracing a glowing 3D helix!',
      law: 'Cyclotron radius r = mv⊥/(qB), angular frequency ω = qB/m (independent of speed!), and helical pitch p = v∥ · (2πm / qB).',
      formula: 'r = mv⊥/(qB)  |  T = 2πm/(qB)  |  Pitch = 2πmv∥/(qB)',
      trap: 'Cyclotron time period T = 2πm/(qB) is completely INDEPENDENT of particle speed (in the non-relativistic regime)—faster particles trace a wider circle in the exact same time!',
    },
    init: () => ({ t: 0, trail: [] }),
    step(st, p, dt) {
      st.t += dt;
      if (st.t > 7.5) { st.t = 0; st.trail = []; }
      const q = Number(p.qSign);
      const omega = q * p.B * 1.4;
      const r = p.vperp / (p.B * 1.4);
      const x = r * Math.cos(omega * st.t);
      const z = r * Math.sin(omega * st.t);
      const y = -1.6 + p.vpar * st.t * 0.55;
      if (y > 1.8) { st.t = 0; st.trail = []; return; }
      st.trail.push([x, y, z]);
      if (st.trail.length > 360) st.trail.shift();
    },
    render(s, g, st, p) {
      const { ctx, w, h } = s;
      PhysSim.clearGrid(ctx, w, h, 40);
      const cam = { yaw: PhysSim.cam.yaw + (PhysSim.cam.dragging ? 0 : st.t * 0.14), dist: 7.4 };
      PhysSim.drawFloorGrid3D(ctx, w, h, 3, 1, -1.7, cam);

      // Uniform upward B-field vectors along Y
      for (const bx of [-1.8, 0, 1.8]) {
        for (const bz of [-1.5, 1.5]) {
          PhysSim.drawVector3D(ctx, w, h, [bx, -1.5, bz], [bx, 1.6, bz], 'rgba(131,193,103,0.32)', bx === 1.8 && bz === 1.5 ? 'B' : '', 1.6, cam);
        }
      }
      const col = Number(p.qSign) > 0 ? C.coral : C.cyan;
      PhysSim.drawPolyline3D(ctx, w, h, st.trail, col, 2.8, true, cam);
      if (st.trail.length) {
        const cur = st.trail[st.trail.length - 1];
        PhysSim.drawSphere3D(ctx, w, h, cur, 0.14, col, Number(p.qSign) > 0 ? '+q' : '−q', cam);
        // Centripetal magnetic force vector pointing to Y-axis
        PhysSim.drawVector3D(ctx, w, h, cur, [cur[0] * 0.35, cur[1], cur[2] * 0.35], C.gold, 'F_B', 2.2, cam);
      }
      PhysSim.draw3DHint(ctx, w, h);

      const rPts = [], pPts = [];
      for (let B = 0.6; B <= 3.5; B += 0.08) {
        rPts.push([B, p.vperp / B]);
        pPts.push([B, (2 * Math.PI * p.vpar) / B * 0.5]);
      }
      const rCur = p.vperp / p.B;
      const pitchCur = (2 * Math.PI * p.vpar) / p.B;
      PhysSim.drawPlot(g.ctx, g.w, g.h, {
        xMin: 0.5, xMax: 3.6, yMin: 0, yMax: 5.0,
        xLabel: 'Magnetic Field B (T)', yLabel: 'Radius r & ½ Pitch (m)',
        series: [
          { pts: rPts, color: col, label: 'Radius r ∝ 1/B' },
          { pts: pPts, color: C.gold, dashed: true, label: '½ Pitch ∝ 1/B' },
        ],
        markers: [{ x: p.B, y: rCur, color: C.white, label: `r=${rCur.toFixed(2)}` }],
      });
      return {
        readout: `ω_c = ${p.B.toFixed(1)} rad/s · r = ${rCur.toFixed(2)} m`,
        metrics: [
          { k: 'Radius r', v: `${rCur.toFixed(2)} m` },
          { k: 'Period T', v: `${(2 * Math.PI / p.B).toFixed(2)} s` },
          { k: 'Pitch', v: `${pitchCur.toFixed(2)} m` },
          { k: 'Work by B', v: '0.00 J (Always!)' },
        ],
      };
    },
  });

  // -------------------------------------------------------------------------
  // Ch 18: Electromagnetic Induction — 3D Solenoid Coil & Moving Bar Magnet
  // -------------------------------------------------------------------------
  PhysSim.register({
    id: 'ch-18', num: 18, grade: 12, section: 3,
    title: 'Electromagnetic Induction (Faraday & Lenz)',
    keywords: 'emi faraday lenz induction flux emf solenoid magnet motional',
    simTitle: '3D Helical Solenoid & Oscillating Bar Magnet — Live Flux Φ & EMF',
    graphTitle: 'Magnetic Flux Φ(t) vs Induced EMF ε(t) = −N dΦ/dt',
    equation: 'ε = −N dΦ_B / dt',
    controls: [
      { key: 'N', label: 'Coil Turns N', min: 3, max: 12, step: 1, default: 7 },
      { key: 'freq', label: 'Magnet Speed ω', min: 0.6, max: 3.6, step: 0.2, default: 1.8, unit: 'rad/s', dec: 1 },
    ],
    hcv: {
      intuition: 'A stationary magnet inside a coil induces ZERO EMF—nature only responds to CHANGE in magnetic flux (dΦ/dt)! The minus sign (Lenz’s Law) is pure conservation of energy: induced current always creates a magnetic pole that opposes the magnet’s motion.',
      law: 'Induced EMF ε = −N dΦ/dt peaks when the magnet crosses the coil mouth at maximum speed (steepest dΦ/dt), and flips polarity as the magnet exits!',
      formula: 'ε = −N dΦ_B/dt  |  Motional EMF: ε = Bℓv',
      trap: 'When the magnet sits right at the exact center of the coil, flux Φ is MAXIMUM, yet induced EMF ε = −N dΦ/dt is momentarily ZERO!',
    },
    init: () => ({ t: 0, hist: [] }),
    step(st, p, dt) {
      st.t += dt;
      const x = 2.0 * Math.sin(p.freq * st.t);
      const v = 2.0 * p.freq * Math.cos(p.freq * st.t);
      // Dipole-like smooth flux through coil centered at x = 0: Phi(x) = 1 / (1 + x^2)^1.5
      const phi = Math.pow(1 + x * x, -1.5);
      const dphiDx = -3 * x * Math.pow(1 + x * x, -2.5);
      const emf = -p.N * dphiDx * v * 0.22;
      st.hist.push([st.t, phi * 3, emf]);
      if (st.hist.length > 260) st.hist.shift();
    },
    render(s, g, st, p) {
      const { ctx, w, h } = s;
      PhysSim.clearGrid(ctx, w, h, 40);
      const cam = { dist: 7.4 };
      PhysSim.drawFloorGrid3D(ctx, w, h, 3, 1, -1.5, cam);

      // 3D Helical Solenoid centered at x = 0
      const coilPts = [];
      const turns = p.N;
      for (let i = 0; i <= turns * 24; i++) {
        const u = i / (turns * 24);
        const ang = u * turns * Math.PI * 2;
        coilPts.push([-0.9 + u * 1.8, 0.85 * Math.cos(ang), 0.85 * Math.sin(ang)]);
      }
      const curEmf = st.hist.length ? st.hist[st.hist.length - 1][2] : 0;
      const coilCol = curEmf > 0.2 ? C.coral : curEmf < -0.2 ? C.cyan : C.gold;
      PhysSim.drawPolyline3D(ctx, w, h, coilPts, coilCol, 2.5, true, cam);

      // Oscillating 3D Bar Magnet (N red half + S blue half)
      const mx = 2.0 * Math.sin(p.freq * st.t);
      PhysSim.drawBox3D(ctx, w, h, mx + 0.35, 0, 0, 0.7, 0.42, 0.42, C.coral, 'rgba(252,98,85,0.65)', cam);
      PhysSim.drawBox3D(ctx, w, h, mx - 0.35, 0, 0, 0.7, 0.42, 0.42, C.blue, 'rgba(59,130,246,0.65)', cam);
      PhysSim.draw3DHint(ctx, w, h);

      const t0 = st.hist.length ? st.hist[0][0] : 0;
      const t1 = Math.max(t0 + 4, st.t);
      PhysSim.drawPlot(g.ctx, g.w, g.h, {
        xMin: t0, xMax: t1, yMin: -6, yMax: 6,
        xLabel: 'Time t (s)', yLabel: '3Φ(t) & EMF ε(t)',
        series: [
          { pts: st.hist.map(([t, ph]) => [t, ph]), color: C.gold, label: 'Flux Φ(t)' },
          { pts: st.hist.map(([t, , e]) => [t, e]), color: C.cyan, label: 'EMF ε = −N dΦ/dt' },
        ],
      });
      const curPhi = st.hist.length ? st.hist[st.hist.length - 1][1] / 3 : 0;
      return {
        readout: `ε = ${curEmf.toFixed(2)} V · Φ = ${curPhi.toFixed(2)} Wb`,
        metrics: [
          { k: 'Turns N', v: String(p.N) },
          { k: 'Flux Φ', v: `${curPhi.toFixed(2)} Wb` },
          { k: 'Induced ε', v: `${curEmf.toFixed(2)} V` },
          { k: 'Lenz Sign', v: curEmf >= 0 ? 'Opposes +' : 'Opposes −' },
        ],
      };
    },
  });

  // -------------------------------------------------------------------------
  // Ch 19: Alternating Current & LCR Resonance — 3D Phasor Spiral + Resonance
  // -------------------------------------------------------------------------
  PhysSim.register({
    id: 'ch-19', num: 19, grade: 12, section: 3,
    title: 'Alternating Current & LCR Resonance',
    keywords: 'ac alternating current lcr resonance impedance phasor quality factor power factor',
    simTitle: '3D Rotating AC Phasors (V_R, V_L, V_C & Net V_rms)',
    graphTitle: 'LCR Resonance Curve I(ω) — Sharpness (Q-Factor)',
    equation: 'Z = √(R² + (ωL − 1/ωC)²),  ω₀ = 1/√(LC)',
    controls: [
      { key: 'omega', label: 'Drive Freq ω', min: 0.5, max: 5.5, step: 0.1, default: 2.5, unit: 'rad/s', dec: 1 },
      { key: 'R', label: 'Resistance R', min: 0.4, max: 3.5, step: 0.1, default: 1.0, unit: 'Ω', dec: 1 },
      { key: 'L', label: 'Inductance L', min: 0.4, max: 2.0, step: 0.1, default: 1.0, unit: 'H', dec: 1 },
      { key: 'Ccap', label: 'Capacitance C', min: 0.08, max: 0.5, step: 0.02, default: 0.16, unit: 'F', dec: 2 },
    ],
    hcv: {
      intuition: 'In an LCR series circuit, V_L leads current I by +90° while V_C lags I by −90°—so they point in EXACTLY opposite directions! At resonant frequency ω₀ = 1/√(LC), X_L = X_C cancels completely, impedance collapses to Z = R, and current surges to its sharp resonance peak!',
      law: 'Power factor cosφ = R/Z equals 1 at resonance. Quality factor Q = (1/R)√(L/C) controls tuning sharpness (why radios pick one station cleanly).',
      formula: 'ω₀ = 1/√(LC)  |  tanφ = (X_L − X_C)/R  |  P_avg = V_rms I_rms cosφ',
      trap: 'At resonance, individual voltages V_L and V_C can EACH exceed the total source voltage V_source by a factor of Q (voltage magnification!)—yet their vector sum is zero!',
    },
    init: () => ({ t: 0 }),
    step: (st, p, dt) => { st.t += dt; },
    render(s, g, st, p) {
      const { ctx, w, h } = s;
      PhysSim.clearGrid(ctx, w, h, 40);
      const XL = p.omega * p.L, XC = 1 / (p.omega * p.Ccap);
      const Z = Math.hypot(p.R, XL - XC);
      const I0 = 10 / Z;
      const phi = Math.atan2(XL - XC, p.R);
      const w0 = 1 / Math.sqrt(p.L * p.Ccap);
      const Q = (1 / p.R) * Math.sqrt(p.L / p.Ccap);

      // 3D Rotating Phasor Plane + Time-Axis Wave Projection
      const cam = { dist: 7.4 };
      PhysSim.drawAxes3D(ctx, w, h, 2.2, ['t', 'Im', 'Re'], cam);
      const ang = p.omega * st.t;
      const sc = 0.14;
      const vr = I0 * p.R * sc, vl = Math.min(2.2, I0 * XL * sc), vc = Math.min(2.2, I0 * XC * sc);

      const vec = (mag, a) => [-1.8, mag * Math.sin(a), mag * Math.cos(a)];
      const pVR = vec(vr, ang);
      const pVL = vec(vl, ang + Math.PI / 2);
      const pVC = vec(vc, ang - Math.PI / 2);
      const pNet = vec(10 * sc, ang + phi);

      PhysSim.drawVector3D(ctx, w, h, [-1.8, 0, 0], pVR, C.green, 'V_R', 2.5, cam);
      PhysSim.drawVector3D(ctx, w, h, [-1.8, 0, 0], pVL, C.coral, 'V_L (+90°)', 2.4, cam);
      PhysSim.drawVector3D(ctx, w, h, [-1.8, 0, 0], pVC, C.cyan, 'V_C (−90°)', 2.4, cam);
      PhysSim.drawVector3D(ctx, w, h, [-1.8, 0, 0], pNet, C.gold, 'V_src', 3.0, cam);

      // Trailing current & voltage sine waves along +X
      const iWave = [], vWave = [];
      for (let i = 0; i <= 70; i++) {
        const x = -1.8 + (i / 70) * 4.0;
        const a = ang - (i / 70) * 9.0;
        iWave.push([x, Math.min(1.6, I0 * 0.18) * Math.sin(a), 0]);
        vWave.push([x, 10 * sc * Math.sin(a + phi), 0]);
      }
      PhysSim.drawPolyline3D(ctx, w, h, iWave, C.green, 2.4, true, cam);
      PhysSim.drawPolyline3D(ctx, w, h, vWave, C.gold, 2.0, false, cam);
      PhysSim.draw3DHint(ctx, w, h);

      // Resonance curve I(ω)
      const pts = [];
      let peakI = 0;
      for (let wv = 0.5; wv <= 5.5; wv += 0.05) {
        const z = Math.hypot(p.R, wv * p.L - 1 / (wv * p.Ccap));
        const iv = 10 / z;
        if (iv > peakI) peakI = iv;
        pts.push([wv, iv]);
      }
      PhysSim.drawPlot(g.ctx, g.w, g.h, {
        xMin: 0.5, xMax: 5.5, yMin: 0, yMax: Math.max(5, peakI * 1.15),
        xLabel: 'Angular Frequency ω (rad/s)', yLabel: 'Current I₀ (A)',
        series: [
          { pts, color: C.cyan, label: `I(ω)  Q=${Q.toFixed(1)}` },
          { pts: [[w0, 0], [w0, peakI]], color: C.green, dashed: true, label: `ω₀=${w0.toFixed(2)}` },
        ],
        markers: [{ x: p.omega, y: I0, color: C.gold, label: `I=${I0.toFixed(1)}A` }],
      });
      return {
        readout: `ω₀ = ${w0.toFixed(2)} rad/s · cosφ = ${(p.R / Z).toFixed(2)}`,
        metrics: [
          { k: 'Impedance Z', v: `${Z.toFixed(2)} Ω` },
          { k: 'Resonant ω₀', v: `${w0.toFixed(2)} rad/s` },
          { k: 'Power Factor', v: (p.R / Z).toFixed(2) },
          { k: 'Q-Factor', v: Q.toFixed(2) },
        ],
      };
    },
  });

  // -------------------------------------------------------------------------
  // Ch 20: Electromagnetic Waves — 3D Orthogonal E(x,t) ⊥ B(x,t) ⊥ S
  // -------------------------------------------------------------------------
  PhysSim.register({
    id: 'ch-20', num: 20, grade: 12, section: 3,
    title: 'Electromagnetic Waves (3D E ⊥ B Propagation)',
    keywords: 'electromagnetic wave maxwell poynting polarization light transverse',
    simTitle: '3D Transverse EM Wave — E (Cyan, Y) ⊥ B (Coral, Z) → Propagation +X',
    graphTitle: 'Instantaneous Energy Density u(x) & Poynting Flux S = (E × B)/μ₀',
    equation: 'c = 1/√(μ₀ε₀),  E₀ = cB₀,  S = (E × B)/μ₀',
    controls: [
      { key: 'k', label: 'Wave Number k', min: 1.0, max: 3.6, step: 0.2, default: 2.0, dec: 1 },
      { key: 'E0', label: 'Amplitude E₀', min: 0.4, max: 1.6, step: 0.1, default: 1.2, dec: 1 },
      { key: 'pol', label: 'Polarization', type: 'select', default: 'linear', options: [
        { value: 'linear', label: 'Linear Polarization' },
        { value: 'circular', label: 'Circular Polarization (Helical E)' },
      ] },
    ],
    hcv: {
      intuition: 'Maxwell’s equations reveal light as a self-sustaining electromagnetic dance: a changing E-field induces a perpendicular B-field, which induces the next E-field—propagating at c = 1/√(μ₀ε₀) with E, B, and velocity forming a right-handed triad!',
      law: 'E and B oscillate strictly IN PHASE (peaking and hitting zero together), carrying equal average energy density u_E = u_B = ¼ε₀E₀².',
      formula: 'E × B points along propagation k̂  |  I = ½ ε₀ c E₀²',
      trap: 'Many students mistakenly think E and B are 90° out of phase in a travelling EM wave—they are 90° orthogonal in SPACE, but 0° (strictly IN PHASE) in TIME!',
    },
    init: () => ({ t: 0 }),
    step: (st, p, dt) => { st.t += dt; },
    render(s, g, st, p) {
      const { ctx, w, h } = s;
      PhysSim.clearGrid(ctx, w, h, 40);
      const cam = { dist: 7.2 };
      PhysSim.drawAxes3D(ctx, w, h, 2.3, ['k (Prop)', 'E', 'B'], cam);

      const ePts = [], bPts = [], sPts = [];
      for (let i = 0; i <= 90; i++) {
        const x = -2.4 + (i / 90) * 4.8;
        const ph = p.k * x - 3.2 * st.t;
        let ey, ez, by, bz;
        if (p.pol === 'linear') {
          ey = p.E0 * Math.sin(ph); ez = 0;
          by = 0; bz = p.E0 * 0.85 * Math.sin(ph);
        } else {
          ey = p.E0 * Math.sin(ph); ez = p.E0 * Math.cos(ph);
          by = -p.E0 * 0.85 * Math.cos(ph); bz = p.E0 * 0.85 * Math.sin(ph);
        }
        ePts.push([x, ey, ez]);
        bPts.push([x, by, bz]);
        sPts.push([x, (ey * bz - ez * by)]);
        if (i % 6 === 0) {
          PhysSim.drawLine3D(ctx, w, h, [x, 0, 0], [x, ey, ez], 'rgba(88,196,221,0.45)', 1.5, false, cam);
          PhysSim.drawLine3D(ctx, w, h, [x, 0, 0], [x, by, bz], 'rgba(252,98,85,0.45)', 1.5, false, cam);
        }
      }
      PhysSim.drawPolyline3D(ctx, w, h, ePts, C.cyan, 3.0, true, cam);
      PhysSim.drawPolyline3D(ctx, w, h, bPts, C.coral, 2.8, true, cam);
      PhysSim.drawVector3D(ctx, w, h, [-2.4, -1.5, 0], [2.2, -1.5, 0], C.gold, 'Poynting S = E×B/μ₀', 2.4, cam);
      PhysSim.draw3DHint(ctx, w, h);

      PhysSim.drawPlot(g.ctx, g.w, g.h, {
        xMin: -2.4, xMax: 2.4, yMin: 0, yMax: 2.6,
        xLabel: 'Position x', yLabel: 'Poynting Flux S(x, t)',
        series: [{ pts: sPts, color: C.gold, label: 'Instantaneous Flux S(x,t)' }],
      });
      const lam = (2 * Math.PI) / p.k;
      return {
        readout: `${p.pol.toUpperCase()} · λ = ${lam.toFixed(2)} units`,
        metrics: [
          { k: 'Wavelength λ', v: `${lam.toFixed(2)}` },
          { k: 'Phase (E vs B)', v: '0° (In Phase)' },
          { k: 'Angle (E ⊥ B)', v: '90° (Spatial)' },
          { k: 'Avg I ∝ E₀²', v: (0.5 * p.E0 * p.E0).toFixed(2) },
        ],
      };
    },
  });
})();
