/*
 * Copyright (c) 2018-2026 eAbhiSoft — Abhinav Jha (aBITnav)
 * Licensed under the eAbhiSoft Public License v1.0 (EASL-1.0)
 * SPDX-License-Identifier: LicenseRef-EASL-1.0
 * https://eabhisoft.github.io/eAbhiSoft/license.html
 */

/* ==========================================================================
   SECTION IV — Class 12: Optics & Modern Physics (Chapters 21 – 26, 3D)
   ========================================================================== */
(() => {
  const C = PhysSim.COLORS;

  // -------------------------------------------------------------------------
  // Ch 21: Ray Optics — 3D Optical Bench (Thin Lens Ray Tracing & v vs u)
  // -------------------------------------------------------------------------
  PhysSim.register({
    id: 'ch-21', num: 21, grade: 12, section: 4,
    title: 'Ray Optics: 3D Thin Lens Ray Tracer',
    keywords: 'ray optics lens mirror focal length magnification real virtual snell',
    simTitle: '3D Optical Bench — Principal Rays & Real/Virtual Image Formation',
    graphTitle: 'Thin Lens Hyperbola v(u) & Magnification m = v/u',
    equation: '1/v − 1/u = 1/f,  m = v/u',
    controls: [
      { key: 'u', label: 'Object Dist |u|', min: 0.4, max: 4.0, step: 0.1, default: 2.2, unit: 'm', dec: 1 },
      { key: 'f', label: 'Focal Length f', min: -2.0, max: 2.0, step: 0.1, default: 1.0, unit: 'm', dec: 1 },
      { key: 'ho', label: 'Object Height h₀', min: 0.4, max: 1.2, step: 0.1, default: 0.8, unit: 'm', dec: 1 },
    ],
    hcv: {
      intuition: 'Three principal rays determine every image: (1) parallel to axis bends through focus F₂, (2) through optical center passes straight undeviated, (3) through F₁ exits parallel. Move |u| inside f on a convex lens and rays diverge—forming a magnified erect VIRTUAL image!',
      law: 'Cartesian sign convention: light travels +x; u < 0, convex lens has f > 0, concave lens has f < 0. Lens formula: 1/v − 1/u = 1/f.',
      formula: 'v = uf / (u + f)  |  m = hᵢ/h₀ = v/u  |  Power P = 1/f (Diopters)',
      trap: 'Covering HALF of a lens does NOT cut off half the image! Every point on the object sends rays through the ENTIRE aperture, so the full image still forms—only at half the brightness!',
    },
    init: () => ({ t: 0 }),
    step: (st, p, dt) => { st.t += dt; },
    render(s, g, st, p) {
      const { ctx, w, h } = s;
      PhysSim.clearGrid(ctx, w, h, 40);
      const cam = { dist: 7.4 };
      PhysSim.drawFloorGrid3D(ctx, w, h, 3, 1, -1.3, cam);
      PhysSim.drawLine3D(ctx, w, h, [-3.4, 0, 0], [3.4, 0, 0], 'rgba(203,213,225,0.45)', 1.5, false, cam);

      const f = Math.abs(p.f) < 0.15 ? 0.15 : p.f;
      const u = -p.u;
      const denom = u + f;
      const v = Math.abs(denom) < 0.05 ? 30 : (u * f) / denom;
      const m = v / u;
      const hi = p.ho * m;

      // 3D Glass Lens Rim at x = 0
      const lensPts = [];
      for (let i = 0; i <= 40; i++) {
        const a = (i / 40) * Math.PI * 2;
        lensPts.push([0, 1.3 * Math.cos(a), 0.7 * Math.sin(a)]);
      }
      PhysSim.drawPolyline3D(ctx, w, h, lensPts, f > 0 ? C.cyan : C.purple, 2.8, true, cam);
      PhysSim.drawSphere3D(ctx, w, h, [-Math.abs(f), 0, 0], 0.07, C.gold, 'F₁', cam);
      PhysSim.drawSphere3D(ctx, w, h, [Math.abs(f), 0, 0], 0.07, C.gold, 'F₂', cam);

      // Object arrow at x = u
      PhysSim.drawVector3D(ctx, w, h, [u, 0, 0], [u, p.ho, 0], C.green, 'Obj', 3, cam);

      // Clamped image display
      const vc = Math.max(-3.3, Math.min(3.3, v));
      const hic = Math.max(-1.8, Math.min(1.8, hi));
      const isReal = v > 0;
      PhysSim.drawVector3D(ctx, w, h, [vc, 0, 0], [vc, hic, 0], isReal ? C.coral : C.purple, isReal ? 'Real Img' : 'Virtual Img', 3, cam);

      // Ray 1: parallel -> focus -> image
      PhysSim.drawLine3D(ctx, w, h, [u, p.ho, 0], [0, p.ho, 0], C.gold, 2, false, cam);
      const slope1 = -p.ho / f;
      PhysSim.drawLine3D(ctx, w, h, [0, p.ho, 0], [3.2, p.ho + slope1 * 3.2, 0], C.gold, 2, false, cam);
      if (!isReal) PhysSim.drawLine3D(ctx, w, h, [0, p.ho, 0], [vc, hic, 0], C.purple, 1.5, true, cam);

      // Ray 2: straight through optical center
      const slope2 = -p.ho / u;
      PhysSim.drawLine3D(ctx, w, h, [u, p.ho, 0], [3.2, slope2 * 3.2, 0], C.cyan, 2, false, cam);
      if (!isReal) PhysSim.drawLine3D(ctx, w, h, [0, 0, 0], [vc, hic, 0], C.purple, 1.5, true, cam);
      PhysSim.draw3DHint(ctx, w, h);

      // Graph: v vs |u|
      const vPts = [];
      for (let uu = 0.25; uu <= 4.0; uu += 0.05) {
        const d = -uu + f;
        if (Math.abs(d) < 0.12) { vPts.push([uu, NaN]); continue; }
        const vv = (-uu * f) / d;
        vPts.push([uu, Math.max(-6, Math.min(6, vv))]);
      }
      PhysSim.drawPlot(g.ctx, g.w, g.h, {
        xMin: 0, xMax: 4, yMin: -6, yMax: 6,
        xLabel: 'Object Distance |u| (m)', yLabel: 'Image Distance v (m)',
        series: [{ pts: vPts, color: C.cyan, label: 'v(|u|) Hyperbola' }],
        markers: [{ x: p.u, y: Math.max(-6, Math.min(6, v)), color: C.gold, label: `v=${v.toFixed(2)}m` }],
      });
      return {
        readout: `${isReal ? 'REAL & INVERTED' : 'VIRTUAL & ERECT'} · m = ${m.toFixed(2)}×`,
        metrics: [
          { k: 'Image Dist v', v: Math.abs(v) > 20 ? '∞' : `${v.toFixed(2)} m` },
          { k: 'Magnification', v: `${m.toFixed(2)}×` },
          { k: 'Nature', v: isReal ? 'Real' : 'Virtual' },
          { k: 'Power P', v: `${(1 / f).toFixed(2)} D` },
        ],
      };
    },
  });

  // -------------------------------------------------------------------------
  // Ch 22: Wave Optics — 3D YDSE Interference Wavefront Surface & RGB Fringes
  // -------------------------------------------------------------------------
  PhysSim.register({
    id: 'ch-22', num: 22, grade: 12, section: 4,
    title: 'Wave Optics: 3D Young’s Double Slit (YDSE)',
    keywords: 'wave optics ydse interference diffraction fringes wavelength coherent',
    simTitle: '3D Coherent Wavefront Superposition & Screen Intensity Pattern',
    graphTitle: 'Combined Interference + Diffraction Intensity I(θ) (True RGB)',
    equation: 'β = λD/d,  I = I₀ cos²(πd sinθ/λ) · sinc²(πa sinθ/λ)',
    controls: [
      { key: 'lam', label: 'Wavelength λ', min: 400, max: 700, step: 10, default: 520, unit: 'nm' },
      { key: 'd', label: 'Slit Spacing d', min: 1.5, max: 5.0, step: 0.25, default: 3.0, unit: 'a.u.', dec: 2 },
      { key: 'a', label: 'Slit Width a', min: 0.1, max: 1.2, step: 0.1, default: 0.4, unit: 'a.u.', dec: 1 },
    ],
    hcv: {
      intuition: 'Waves emerging from slits S₁ and S₂ travel different path lengths Δx = d sinθ to the screen. Where Δx = nλ they reinforce (bright fringe, 4I₀); where Δx = (n + ½)λ they cancel (dark fringe, 0). Finite slit width adds a single-slit sinc² diffraction envelope!',
      law: 'Fringe width β = λD/d increases with wavelength (red fringes are wider than violet!) and shrinks as slit spacing d increases.',
      formula: 'I(θ) = I_max cos²(π d sinθ / λ) · [sin(α)/α]²',
      trap: 'Dark fringes do NOT violate conservation of energy! Energy is never destroyed—average intensity across the screen stays strictly 2I₀ (redistributed from dark minima into 4I₀ bright maxima)!',
    },
    init: () => ({ t: 0 }),
    step: (st, p, dt) => { st.t += dt; },
    render(s, g, st, p) {
      const { ctx, w, h } = s;
      PhysSim.clearGrid(ctx, w, h, 40);
      const col = PhysSim.wavelengthToHex(p.lam);
      const cam = { dist: 7.4 };
      const k = 12 * (500 / p.lam);
      const sd = p.d * 0.28;

      // 3D Ripple Surface z = cos(k r1 - wt) + cos(k r2 - wt)
      for (let gx = -2.0; gx <= 2.01; gx += 0.34) {
        const line = [];
        for (let gz = -2.2; gz <= 2.21; gz += 0.16) {
          const r1 = Math.hypot(gx + 2.2, gz - sd) + 0.2;
          const r2 = Math.hypot(gx + 2.2, gz + sd) + 0.2;
          const amp = (Math.cos(k * r1 - 5 * st.t) / Math.sqrt(r1) + Math.cos(k * r2 - 5 * st.t) / Math.sqrt(r2)) * 0.28;
          line.push([gx, amp - 0.3, gz]);
        }
        PhysSim.drawPolyline3D(ctx, w, h, line, col, 1.5, false, cam);
      }
      // Two slit emitters on left
      PhysSim.drawSphere3D(ctx, w, h, [-2.2, -0.3, -sd], 0.12, col, 'S₁', cam);
      PhysSim.drawSphere3D(ctx, w, h, [-2.2, -0.3, sd], 0.12, col, 'S₂', cam);

      // Glowing fringe intensity profile projected on far screen x = 2.2
      const screenLine = [];
      const iPts = [], envPts = [];
      for (let i = 0; i <= 160; i++) {
        const y = -2.2 + (i / 160) * 4.4;
        const sinT = y / 4.8;
        const lamN = p.lam / 500;
        const beta = Math.PI * p.d * sinT / (lamN * 0.38);
        const alpha = Math.PI * p.a * sinT / (lamN * 0.38);
        const sinc = Math.abs(alpha) < 1e-4 ? 1 : Math.sin(alpha) / alpha;
        const env = sinc * sinc;
        const I = Math.cos(beta) ** 2 * env;
        iPts.push([y, I]);
        envPts.push([y, env]);
        if (i % 2 === 0) screenLine.push([2.25, -0.3 + I * 1.4, y]);
      }
      PhysSim.drawPolyline3D(ctx, w, h, screenLine, col, 3.0, true, cam);
      PhysSim.draw3DHint(ctx, w, h);

      PhysSim.drawPlot(g.ctx, g.w, g.h, {
        xMin: -2.2, xMax: 2.2, yMin: 0, yMax: 1.15,
        xLabel: 'Screen Position y', yLabel: 'Relative Intensity I / I_max',
        series: [
          { pts: iPts, color: col, label: `λ = ${p.lam} nm` },
          { pts: envPts, color: C.gold, dashed: true, label: 'Diffraction Env' },
        ],
      });
      const fringeW = (p.lam / 500) / p.d * 2.5;
      return {
        readout: `λ = ${p.lam} nm · Fringe Width β ∝ ${fringeW.toFixed(2)}`,
        metrics: [
          { k: 'Wavelength λ', v: `${p.lam} nm` },
          { k: 'Fringe β', v: `${fringeW.toFixed(2)} mm` },
          { k: 'Missing Order', v: `d/a = ${(p.d / p.a).toFixed(1)}` },
          { k: 'Peak I', v: '4 I₀' },
        ],
      };
    },
  });

  // -------------------------------------------------------------------------
  // Ch 23: Dual Nature — 3D Photoelectric Chamber + Einstein K_max(ν) Graph
  // -------------------------------------------------------------------------
  PhysSim.register({
    id: 'ch-23', num: 23, grade: 12, section: 4,
    title: 'Dual Nature: Photoelectric Effect',
    keywords: 'photoelectric einstein photon work function stopping potential threshold',
    simTitle: '3D Vacuum Phototube — Photon Packets Ejecting Photoelectrons',
    graphTitle: 'Einstein Linear Law: K_max = hν − φ (Slope = Planck h)',
    equation: 'K_max = hν − φ = eV₀',
    controls: [
      { key: 'lam', label: 'Photon λ', min: 200, max: 650, step: 10, default: 360, unit: 'nm' },
      { key: 'phi', label: 'Work Function φ', min: 1.8, max: 5.0, step: 0.1, default: 2.3, unit: 'eV', dec: 1 },
      { key: 'inten', label: 'Intensity (Photons/s)', min: 1, max: 10, step: 1, default: 6 },
    ],
    hcv: {
      intuition: 'Classical wave theory failed miserably here: dim blue light ejects electrons INSTANTLY, while blindingly bright red light below threshold frequency ν₀ ejects ZERO electrons! Einstein explained why: light delivers energy in discrete packets E = hν = 1240/λ(nm) eV.',
      law: 'Each photon transfers its entire energy to a single electron. Excess energy beyond work function φ becomes maximum kinetic energy K_max = hν − φ = eV₀.',
      formula: 'E_photon = 1240 / λ(nm) eV  |  K_max = hν − φ  |  λ₀ = 1240 / φ',
      trap: 'Increasing light INTENSITY increases the NUMBER of emitted photoelectrons (photocurrent I), NOT their maximum kinetic energy K_max or stopping potential V₀!',
    },
    init: () => ({ t: 0, photons: [], electrons: [] }),
    step(st, p, dt) {
      st.t += dt;
      const E = 1240 / p.lam;
      const Kmax = Math.max(0, E - p.phi);
      if (Math.random() < p.inten * dt * 2.5) {
        st.photons.push({ x: 0.2, y: 1.5, z: (Math.random() - 0.5) * 1.2 });
      }
      for (let i = st.photons.length - 1; i >= 0; i--) {
        const ph = st.photons[i];
        ph.x -= 2.4 * dt; ph.y -= 1.8 * dt;
        if (ph.x < -1.8) {
          if (Kmax > 0) {
            st.electrons.push({ x: -1.8, y: ph.y, z: ph.z, vx: 1.2 + Math.sqrt(Kmax) * 1.2 });
          }
          st.photons.splice(i, 1);
        }
      }
      for (let i = st.electrons.length - 1; i >= 0; i--) {
        st.electrons[i].x += st.electrons[i].vx * dt;
        if (st.electrons[i].x > 1.8) st.electrons.splice(i, 1);
      }
    },
    render(s, g, st, p) {
      const { ctx, w, h } = s;
      PhysSim.clearGrid(ctx, w, h, 40);
      const cam = { dist: 7.2 };
      const pCol = p.lam < 380 ? C.purple : PhysSim.wavelengthToHex(p.lam);

      // 3D Vacuum Chamber + Cathode (left) + Anode (right)
      PhysSim.drawBox3D(ctx, w, h, 0, 0, 0, 4.2, 2.2, 1.8, 'rgba(148,163,184,0.3)', null, cam);
      PhysSim.drawBox3D(ctx, w, h, -1.85, 0, 0, 0.16, 1.8, 1.4, C.gold, 'rgba(240,196,25,0.35)', cam);
      PhysSim.drawBox3D(ctx, w, h, 1.85, 0, 0, 0.16, 1.8, 1.4, C.green, 'rgba(131,193,103,0.28)', cam);

      for (const ph of st.photons) PhysSim.drawSphere3D(ctx, w, h, [ph.x, ph.y, ph.z], 0.085, pCol, '', cam);
      for (const el of st.electrons) PhysSim.drawSphere3D(ctx, w, h, [el.x, el.y, el.z], 0.075, C.cyan, '', cam);
      PhysSim.draw3DHint(ctx, w, h);

      const E = 1240 / p.lam;
      const Kmax = Math.max(0, E - p.phi);
      const pts = [];
      for (let ev = 1.5; ev <= 6.5; ev += 0.1) pts.push([ev, Math.max(0, ev - p.phi)]);
      PhysSim.drawPlot(g.ctx, g.w, g.h, {
        xMin: 1.5, xMax: 6.5, yMin: 0, yMax: 5.0,
        xLabel: 'Photon Energy hν (eV)', yLabel: 'Max Kinetic Energy K_max (eV)',
        series: [
          { pts, color: C.cyan, label: `K_max = hν − ${p.phi}eV` },
          { pts: [[p.phi, 0], [p.phi, 1.0]], color: C.coral, dashed: true, label: 'Threshold φ' },
        ],
        markers: [{ x: E, y: Kmax, color: pCol, label: Kmax > 0 ? `${Kmax.toFixed(2)} eV` : 'NO EMISSION' }],
      });
      return {
        readout: Kmax > 0 ? `EMITTING · V₀ = ${Kmax.toFixed(2)} V` : `BELOW THRESHOLD (λ₀ = ${(1240 / p.phi).toFixed(0)} nm)`,
        metrics: [
          { k: 'Photon hν', v: `${E.toFixed(2)} eV` },
          { k: 'Work Fn φ', v: `${p.phi.toFixed(1)} eV` },
          { k: 'Stopping V₀', v: `${Kmax.toFixed(2)} V` },
          { k: 'Threshold λ₀', v: `${(1240 / p.phi).toFixed(0)} nm` },
        ],
      };
    },
  });

  // -------------------------------------------------------------------------
  // Ch 24: Atoms — 3D Bohr Hydrogen Orbitals & Spectral Emission Series
  // -------------------------------------------------------------------------
  PhysSim.register({
    id: 'ch-24', num: 24, grade: 12, section: 4,
    title: 'Atoms: 3D Bohr Model & Spectral Lines',
    keywords: 'bohr atom hydrogen spectrum lyman balmer paschen energy levels photon',
    simTitle: '3D Quantized Bohr Shells (n = 1..5) & Photon Emission',
    graphTitle: 'Hydrogen Energy Level Diagram E_n = −13.6 / n² eV',
    equation: 'E_n = −13.6/n² eV,  1/λ = R(1/n_f² − 1/n_i²)',
    controls: [
      { key: 'ni', label: 'Initial Shell n_i', min: 2, max: 6, step: 1, default: 4 },
      { key: 'nf', label: 'Final Shell n_f', min: 1, max: 5, step: 1, default: 2 },
    ],
    hcv: {
      intuition: 'Bohr quantized angular momentum L = nħ, locking electrons onto discrete orbits r_n = n² a₀ with energies E_n = −13.6/n² eV. When an electron jumps down from n_i → n_f, it emits a photon of exact color ΔE = E_i − E_f!',
      law: 'n_f = 1 gives UV Lyman series; n_f = 2 gives visible Balmer series (H-α red 656 nm, H-β cyan 486 nm, H-γ blue 434 nm); n_f = 3 gives IR Paschen series.',
      formula: 'r_n = 0.529 n² Å  |  v_n = (c/137)/n  |  λ(nm) = 1240 / ΔE(eV)',
      trap: 'As n grows, the orbits spread out quadratically (r_n ∝ n²), yet the energy levels crowd closer and closer together toward 0 eV—so n=2→1 releases MORE energy (10.2 eV) than n=∞→2 (3.4 eV)!',
    },
    init: () => ({ t: 0, jumpPhase: 0 }),
    step(st, p, dt) { st.t += dt; st.jumpPhase = (st.jumpPhase + dt * 0.45) % 1; },
    render(s, g, st, p) {
      const { ctx, w, h } = s;
      PhysSim.clearGrid(ctx, w, h, 40);
      const ni = Math.max(p.ni, p.nf + 1), nf = Math.min(p.nf, ni - 1);
      const Ei = -13.6 / (ni * ni), Ef = -13.6 / (nf * nf);
      const dE = Ei - Ef;
      const lam = 1240 / dE;
      const pCol = lam < 380 ? C.purple : lam > 740 ? C.coral : PhysSim.wavelengthToHex(lam);
      const seriesName = nf === 1 ? 'Lyman (UV)' : nf === 2 ? 'Balmer (Visible)' : nf === 3 ? 'Paschen (IR)' : 'Brackett/Pfund (IR)';

      const cam = { yaw: PhysSim.cam.yaw + (PhysSim.cam.dragging ? 0 : st.t * 0.2), dist: 7.5 };
      PhysSim.drawSphere3D(ctx, w, h, [0, 0, 0], 0.22, C.coral, '+e', cam);

      for (let n = 1; n <= 5; n++) {
        const rad = 0.45 + (n - 1) * 0.44;
        const tilt = (n % 2 === 0 ? 0.25 : -0.2);
        const pts = [];
        for (let i = 0; i <= 64; i++) {
          const a = (i / 64) * Math.PI * 2;
          pts.push([rad * Math.cos(a), rad * Math.sin(a) * Math.sin(tilt), rad * Math.sin(a) * Math.cos(tilt)]);
        }
        const hi = (n === ni || n === nf);
        PhysSim.drawPolyline3D(ctx, w, h, pts, hi ? pCol : 'rgba(148,163,184,0.28)', hi ? 2.4 : 1.2, hi, cam);
      }

      // Orbiting electron transitioning from ni -> nf
      const curN = st.jumpPhase < 0.5 ? ni : nf;
      const curR = 0.45 + (Math.min(5, curN) - 1) * 0.44;
      const ang = st.t * (4.5 / curN);
      PhysSim.drawSphere3D(ctx, w, h, [curR * Math.cos(ang), 0, curR * Math.sin(ang)], 0.11, C.cyan, `e⁻ (n=${curN})`, cam);

      // Emitted photon wave packet flying outward during second half
      if (st.jumpPhase >= 0.5) {
        const pr = (st.jumpPhase - 0.5) * 6.0;
        const pWave = [];
        for (let i = 0; i <= 24; i++) {
          const u = pr + i * 0.04;
          pWave.push([u, 0.16 * Math.sin(i * 1.1), 0]);
        }
        PhysSim.drawPolyline3D(ctx, w, h, pWave, pCol, 2.8, true, cam);
      }
      PhysSim.draw3DHint(ctx, w, h);

      // Energy level diagram
      const series = [];
      for (let n = 1; n <= 6; n++) {
        const en = -13.6 / (n * n);
        series.push({ pts: [[0.5, en], [3.5, en]], color: (n === ni || n === nf) ? pCol : 'rgba(148,163,184,0.45)', label: n === 1 ? 'n=1 (−13.6)' : n === 2 ? 'n=2 (−3.4)' : '' });
      }
      series.push({ pts: [[2.0, Ei], [2.0, Ef]], color: pCol, width: 3.2, label: `ΔE=${dE.toFixed(2)}eV` });
      PhysSim.drawPlot(g.ctx, g.w, g.h, {
        xMin: 0, xMax: 4, yMin: -14.5, yMax: 0.8,
        xLabel: `Transition n=${ni} → n=${nf} (${seriesName})`, yLabel: 'Energy E_n (eV)',
        series,
        markers: [{ x: 2.0, y: Ef, color: pCol, label: `${lam.toFixed(0)} nm` }],
      });
      return {
        readout: `${seriesName} · λ = ${lam.toFixed(1)} nm`,
        metrics: [
          { k: 'Transition', v: `n=${ni} → n=${nf}` },
          { k: 'Photon ΔE', v: `${dE.toFixed(2)} eV` },
          { k: 'Wavelength λ', v: `${lam.toFixed(0)} nm` },
          { k: 'Series', v: seriesName.split(' ')[0] },
        ],
      };
    },
  });

  // -------------------------------------------------------------------------
  // Ch 25: Nuclei & Radioactivity — 3D Cubic Isotope Lattice Decay + N(t)
  // -------------------------------------------------------------------------
  PhysSim.register({
    id: 'ch-25', num: 25, grade: 12, section: 4,
    title: 'Nuclei & Radioactive Decay Law',
    keywords: 'nuclei radioactivity half life decay exponential binding energy fission fusion',
    simTitle: '3D 5×5×5 Radioactive Crystal Lattice — Stochastic Decay',
    graphTitle: 'Exponential Decay N(t) = N₀ e^(−λt) vs Live Sample Count',
    equation: 'N(t) = N₀ e^(−λt),  T_½ = ln(2)/λ',
    controls: [
      { key: 'thalf', label: 'Half-Life T_½', min: 1.5, max: 8.0, step: 0.5, default: 3.5, unit: 's', dec: 1, resetOnChange: true },
    ],
    hcv: {
      intuition: 'Radioactive decay is purely quantum and memoryless: every undecayed nucleus has the exact same decay probability λ dt in the next instant—regardless of how old it is! Across 125 nuclei, individual randomness smooths out into the razor-sharp exponential N(t) = N₀ e^(−λt).',
      law: 'Half-life T_½ = 0.693/λ; mean lifetime τ = 1/λ ≈ 1.44 T_½. Activity A = |dN/dt| = λN decays with the exact same half-life.',
      formula: 'N(t) = N₀ (½)^(t / T_½)  |  τ_mean = 1/λ = 1.443 T_½',
      trap: 'After TWO half-lives, a sample is NOT completely decayed! Half remains after 1 T_½, one-quarter after 2 T_½, one-eighth after 3 T_½—the mean life τ is strictly LARGER than the half-life T_½!',
    },
    init() {
      const nuclei = [];
      for (let ix = -2; ix <= 2; ix++) {
        for (let iy = -2; iy <= 2; iy++) {
          for (let iz = -2; iz <= 2; iz++) {
            nuclei.push({ x: ix * 0.52, y: iy * 0.52, z: iz * 0.52, decayed: false, flash: 0 });
          }
        }
      }
      return { t: 0, nuclei, hist: [[0, 125]] };
    },
    step(st, p, dt) {
      st.t += dt;
      const lam = Math.LN2 / p.thalf;
      const prob = 1 - Math.exp(-lam * dt);
      let alive = 0;
      for (const n of st.nuclei) {
        if (!n.decayed) {
          if (Math.random() < prob) { n.decayed = true; n.flash = 1.0; }
          else alive++;
        } else if (n.flash > 0) {
          n.flash = Math.max(0, n.flash - dt * 2.5);
        }
      }
      st.hist.push([st.t, alive]);
      if (st.t > p.thalf * 4.5) Object.assign(st, this.init(p));
    },
    render(s, g, st, p) {
      const { ctx, w, h } = s;
      PhysSim.clearGrid(ctx, w, h, 40);
      const cam = { yaw: PhysSim.cam.yaw + (PhysSim.cam.dragging ? 0 : st.t * 0.25), dist: 7.4 };
      const sorted = st.nuclei.map((n) => ({ n, pr: PhysSim.project3D(n.x, n.y, n.z, w, h, cam) }))
        .sort((a, b) => b.pr.depth - a.pr.depth);

      for (const { n } of sorted) {
        const col = !n.decayed ? C.cyan : n.flash > 0 ? C.gold : 'rgba(148,163,184,0.28)';
        PhysSim.drawSphere3D(ctx, w, h, [n.x, n.y, n.z], n.flash > 0 ? 0.13 : !n.decayed ? 0.095 : 0.055, col, '', cam);
      }
      PhysSim.draw3DHint(ctx, w, h);

      const lam = Math.LN2 / p.thalf;
      const tMax = p.thalf * 4.5;
      const theory = [];
      for (let t = 0; t <= tMax; t += tMax / 80) theory.push([t, 125 * Math.exp(-lam * t)]);
      const alive = st.hist[st.hist.length - 1][1];
      PhysSim.drawPlot(g.ctx, g.w, g.h, {
        xMin: 0, xMax: tMax, yMin: 0, yMax: 132,
        xLabel: 'Time t (s)', yLabel: 'Undecayed Nuclei N(t)',
        series: [
          { pts: theory, color: C.gold, dashed: true, label: 'Theory N₀e^(−λt)' },
          { pts: st.hist, color: C.cyan, label: 'Live Sample' },
        ],
        markers: [{ x: p.thalf, y: 62.5, color: C.green, r: 4, label: 'T_½ (50%)' }],
      });
      return {
        readout: `Alive: ${alive}/125 · t/T_½ = ${(st.t / p.thalf).toFixed(2)}`,
        metrics: [
          { k: 'Undecayed N', v: `${alive} / 125` },
          { k: 'Half-Life T_½', v: `${p.thalf.toFixed(1)} s` },
          { k: 'Mean Life τ', v: `${(1 / lam).toFixed(2)} s` },
          { k: 'Decay Const λ', v: `${lam.toFixed(2)} s⁻¹` },
        ],
      };
    },
  });

  // -------------------------------------------------------------------------
  // Ch 26: Semiconductors — 3D p-n Junction Depletion Zone & Shockley I-V Curve
  // -------------------------------------------------------------------------
  PhysSim.register({
    id: 'ch-26', num: 26, grade: 12, section: 4,
    title: 'Semiconductors: p-n Junction & Diode I-V',
    keywords: 'semiconductor pn junction diode depletion bias forward reverse rectifier',
    simTitle: '3D p-n Junction — Holes (P), Electrons (N) & Depletion Width W(V)',
    graphTitle: 'Shockley Diode Characteristic Curve I(V) = I_s (e^(V/ηV_T) − 1)',
    equation: 'I = I_s (e^(eV / ηkT) − 1)',
    controls: [
      { key: 'V', label: 'Bias Voltage V', min: -1.5, max: 1.0, step: 0.05, default: 0.65, unit: 'V', dec: 2 },
      { key: 'Vbi', label: 'Barrier V_bi (Si≈0.7)', min: 0.3, max: 1.2, step: 0.05, default: 0.7, unit: 'V', dec: 2 },
    ],
    hcv: {
      intuition: 'Joining P-type (excess holes) and N-type (excess electrons) silicon creates a central charge-free DEPLETION ZONE with an internal barrier V_bi (~0.7 V for Si). Forward bias shrinks the depletion wall until current surges exponentially; reverse bias widens the wall and blocks conduction!',
      law: 'Depletion width scales as W ∝ √(V_bi − V). Beyond knee voltage (~0.7 V for Si, ~0.3 V for Ge), diode acts as a low-resistance one-way valve (enabling rectification!).',
      formula: 'W(V) = W₀ √(max(0, 1 − V/V_bi))  |  I = I_s(e^(V/ηV_T) − 1)',
      trap: 'The depletion region is NOT electrically neutral! It contains uncovered immobile NEGATIVE acceptor ions on the P-side and POSITIVE donor ions on the N-side, generating the built-in field E from N → P.',
    },
    init: () => ({ t: 0 }),
    step: (st, p, dt) => { st.t += dt; },
    render(s, g, st, p) {
      const { ctx, w, h } = s;
      PhysSim.clearGrid(ctx, w, h, 40);
      const cam = { dist: 7.2 };
      const Wfrac = Math.max(0.08, Math.sqrt(Math.max(0.01, 1 - p.V / p.Vbi)) * 0.75);
      const depW = Math.min(2.2, Wfrac * 1.1);

      // P-region (left, coral) + Depletion zone (center, purple) + N-region (right, cyan)
      PhysSim.drawBox3D(ctx, w, h, -1.6, 0, 0, 1.8, 1.6, 1.4, C.coral, 'rgba(252,98,85,0.14)', cam);
      PhysSim.drawBox3D(ctx, w, h, 1.6, 0, 0, 1.8, 1.6, 1.4, C.cyan, 'rgba(88,196,221,0.14)', cam);
      PhysSim.drawBox3D(ctx, w, h, 0, 0, 0, depW, 1.62, 1.42, C.purple, 'rgba(154,114,172,0.34)', cam);

      // Majority carriers drifting across junction when forward biased > knee
      const conducting = p.V > p.Vbi * 0.75;
      const drift = conducting ? (st.t * 1.6) % 3.6 : 0;
      for (let i = 0; i < 8; i++) {
        const y = -0.5 + (i % 4) * 0.34;
        const z = i < 4 ? -0.32 : 0.32;
        const px = conducting ? -2.2 + ((drift + i * 0.45) % 4.4) : -2.1 + (i % 3) * 0.35;
        const nx = conducting ? 2.2 - ((drift + i * 0.45) % 4.4) : 2.1 - (i % 3) * 0.35;
        PhysSim.drawSphere3D(ctx, w, h, [px, y, z], 0.08, C.coral, '', cam);
        PhysSim.drawSphere3D(ctx, w, h, [nx, y, -z], 0.07, C.cyan, '', cam);
      }
      PhysSim.draw3DHint(ctx, w, h);

      // Shockley I-V curve
      const diodeI = (v) => {
        if (v < 0) return -0.04;
        const val = 0.015 * (Math.exp((v / p.Vbi) * 6.5) - 1);
        return Math.min(35, val);
      };
      const pts = [];
      for (let v = -1.5; v <= 1.02; v += 0.03) pts.push([v, diodeI(v)]);
      const curI = diodeI(p.V);
      PhysSim.drawPlot(g.ctx, g.w, g.h, {
        xMin: -1.5, xMax: 1.05, yMin: -2, yMax: 35,
        xLabel: 'Bias Voltage V (V)', yLabel: 'Diode Current I (mA)',
        series: [{ pts, color: C.green, label: 'Shockley I(V)' }],
        markers: [{ x: p.V, y: curI, color: conducting ? C.gold : C.coral, label: `${curI.toFixed(1)} mA` }],
      });
      const mode = p.V < -0.05 ? 'REVERSE BIAS (Blocked)' : conducting ? 'FORWARD CONDUCTION' : 'BELOW KNEE';
      return {
        readout: `${mode} · I = ${curI.toFixed(2)} mA`,
        metrics: [
          { k: 'Bias Mode', v: p.V < 0 ? 'Reverse' : 'Forward' },
          { k: 'Depletion W', v: `${depW.toFixed(2)} μm` },
          { k: 'Current I', v: `${curI.toFixed(2)} mA` },
          { k: 'Knee V_bi', v: `${p.Vbi.toFixed(2)} V` },
        ],
      };
    },
  });
})();
