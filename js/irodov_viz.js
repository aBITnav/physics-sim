/*
 * Copyright (c) 2018-2026 eAbhiSoft — Abhinav Jha (aBITnav)
 * Licensed under the eAbhiSoft Public License v1.0 (EASL-1.0)
 * SPDX-License-Identifier: LicenseRef-EASL-1.0
 * https://eabhisoft.github.io/eAbhiSoft/license.html
 */

/* ==========================================================================
   Physics Sim — Dedicated Interactive Visualizers for All Top 100 Irodov Problems
   15 Parametric Animation Engines with Live Interactive Parameter Slider
   ========================================================================== */
(() => {
  const C = PhysSim.COLORS;

  function drawBadge(ctx, text, x = 14, y = 22, color = C.gold) {
    ctx.save();
    ctx.fillStyle = color;
    ctx.font = '600 11px "JetBrains Mono", monospace';
    ctx.fillText(text, x, y);
    ctx.restore();
  }

  const VIZ_META = {
    pursuit:    { paramLabel: 'Speed / Ratio', min: 0.4, max: 2.0, step: 0.05, default: 1.0 },
    projectile: { paramLabel: 'Launch Angle / Slope', min: 15, max: 75, step: 1, default: 42 },
    wedge:      { paramLabel: 'Incline / Pull Angle α', min: 15, max: 60, step: 1, default: 32 },
    hemisphere: { paramLabel: 'Angular Speed ω / Scale', min: 0.6, max: 2.8, step: 0.05, default: 1.75 },
    chain:      { paramLabel: 'Initial Fraction / Rate', min: 0.15, max: 0.85, step: 0.05, default: 0.35 },
    rolling:    { paramLabel: 'Pull Angle / Spin ω', min: 10, max: 80, step: 1, default: 35 },
    orbital:    { paramLabel: 'Transfer / Impact Param', min: 0.3, max: 2.2, step: 0.05, default: 1.0 },
    fluid:      { paramLabel: 'Spin ω / Pressure Ratio', min: 0.5, max: 2.5, step: 0.05, default: 1.3 },
    thermo:     { paramLabel: 'Polytropic Index n / γ', min: 0.2, max: 2.4, step: 0.05, default: 1.2 },
    electro:    { paramLabel: 'Field / Offset Scale', min: 0.3, max: 2.0, step: 0.05, default: 1.0 },
    circuit:    { paramLabel: 'Resistance Ratio r₂/r₁', min: 0.4, max: 2.5, step: 0.05, default: 1.0 },
    mag_ind:    { paramLabel: 'Magnetic Field B', min: 0.5, max: 2.5, step: 0.05, default: 1.3 },
    osc_wave:   { paramLabel: 'Damping / Coupling / Ratio', min: 0.2, max: 2.5, step: 0.05, default: 1.0 },
    optics:     { paramLabel: 'Refractive Index n / Angle', min: 1.15, max: 2.2, step: 0.02, default: 1.52 },
    modern:     { paramLabel: 'Scattering θ / Quantum n', min: 1, max: 5, step: 0.1, default: 2.0 },
  };

  function renderIrodovViz(canvas, prob, t, pVal) {
    const { ctx, w, h } = PhysSim.prepCanvas(canvas);
    PhysSim.clearGrid(ctx, w, h, 32);
    const kind = prob.viz || 'pursuit';
    const cfg = prob.vizCfg || {};
    const cx = w * 0.5, cy = h * 0.52;
    const R = Math.min(w, h) * 0.33;

    if (kind === 'pursuit') {
      const n = cfg.n || 3;
      if (n === 3) {
        // 3 turtles spiral meeting at exact center in T = 2a / 3v
        const period = 4.6 / pVal;
        const u = (t % period) / period; // 0 -> 1
        const rNow = R * (1 - u);
        const rot = -Math.log(Math.max(0.02, 1 - u)) / Math.sqrt(3);
        const cols = [C.cyan, C.gold, C.coral];
        const pts = [];
        for (let k = 0; k < 3; k++) {
          const base = (k * 2 * Math.PI) / 3 - Math.PI / 2;
          // Draw logarithmic spiral path
          ctx.save();
          ctx.strokeStyle = cols[k];
          ctx.globalAlpha = 0.42;
          ctx.lineWidth = 1.8;
          ctx.beginPath();
          for (let i = 0; i <= 70; i++) {
            const uu = (i / 70) * 0.985;
            const rr = R * (1 - uu);
            const aa = base - Math.log(1 - uu) / Math.sqrt(3);
            const px = cx + rr * Math.cos(aa), py = cy + rr * Math.sin(aa);
            if (i === 0) ctx.moveTo(px, py); else ctx.lineTo(px, py);
          }
          ctx.stroke();
          ctx.restore();
          const px = cx + rNow * Math.cos(base + rot);
          const py = cy + rNow * Math.sin(base + rot);
          pts.push([px, py]);
        }
        // Instantaneous shrinking equilateral triangle
        ctx.strokeStyle = 'rgba(238,242,255,0.42)';
        ctx.setLineDash([4, 4]);
        ctx.beginPath();
        ctx.moveTo(pts[0][0], pts[0][1]); ctx.lineTo(pts[1][0], pts[1][1]); ctx.lineTo(pts[2][0], pts[2][1]); ctx.closePath();
        ctx.stroke();
        ctx.setLineDash([]);
        pts.forEach((p, k) => {
          const nxt = pts[(k + 1) % 3];
          const dx = nxt[0] - p[0], dy = nxt[1] - p[1], L = Math.hypot(dx, dy) || 1;
          PhysSim.drawVector(ctx, p[0], p[1], p[0] + (dx / L) * 34, p[1] + (dy / L) * 34, cols[k], '', 2.0);
          PhysSim.drawGlowDot(ctx, p[0], p[1], 6.5, cols[k], '#eef2ff');
        });
        drawBadge(ctx, `Irodov ${prob.num} · Relative approach = 3v/2 · Progress ${(u * 100).toFixed(0)}%`);
      } else {
        // Perpendicular chase curve converging to r_inf = l/2
        const u = (t * 0.45 * pVal) % 3.5;
        const scale = Math.min(w, h) * 0.24;
        const ox = w * 0.16, oy = h * 0.28;
        ctx.strokeStyle = 'rgba(88,196,221,0.35)';
        ctx.beginPath(); ctx.moveTo(ox, oy); ctx.lineTo(w - 24, oy); ctx.stroke();
        const ax = ox + u * scale * 0.72;
        // Analytical tractrix-like chase curve
        const bx = ax - scale * 0.5 * (1 - Math.exp(-u * 1.4));
        const by = oy + scale * Math.exp(-u * 0.95);
        ctx.strokeStyle = C.coral; ctx.lineWidth = 2.2; ctx.beginPath();
        for (let i = 0; i <= 50; i++) {
          const uu = (i / 50) * u;
          const x = ox + uu * scale * 0.72 - scale * 0.5 * (1 - Math.exp(-uu * 1.4));
          const y = oy + scale * Math.exp(-uu * 0.95);
          if (i === 0) ctx.moveTo(x, y); else ctx.lineTo(x, y);
        }
        ctx.stroke();
        PhysSim.drawVector(ctx, bx, by, ax, oy, C.gold, 'r → l/2', 1.7);
        PhysSim.drawGlowDot(ctx, ax, oy, 7, C.cyan, '#fff');
        PhysSim.drawGlowDot(ctx, bx, by, 7, C.coral, '#fff');
        drawBadge(ctx, `Irodov ${prob.num} · Limiting distance r_∞ = l/2`);
      }
      return;
    }

    if (kind === 'projectile') {
      const gx = w * 0.12, gy = h * 0.82;
      ctx.strokeStyle = 'rgba(203,213,225,0.4)';
      ctx.beginPath(); ctx.moveTo(gx, gy); ctx.lineTo(w - 20, gy); ctx.stroke();
      const v0 = 18;
      const g = 9.8;
      const sc = (w * 0.74) / (v0 * v0 / g);
      // Parabola of safety envelope: y = v0^2/(2g) - g x^2 / (2 v0^2)
      ctx.strokeStyle = C.gold; ctx.lineWidth = 2.2; ctx.setLineDash([6, 4]);
      ctx.beginPath();
      for (let i = 0; i <= 60; i++) {
        const x = (i / 60) * (v0 * v0 / g);
        const y = (v0 * v0) / (2 * g) - (g * x * x) / (2 * v0 * v0);
        const px = gx + x * sc, py = gy - y * sc;
        if (i === 0) ctx.moveTo(px, py); else ctx.lineTo(px, py);
      }
      ctx.stroke(); ctx.setLineDash([]);
      // Family of trajectories + active animated projectile
      [25, 45, 65, pVal].forEach((deg, idx) => {
        const th = (deg * Math.PI) / 180;
        const isMain = idx === 3;
        ctx.strokeStyle = isMain ? C.cyan : 'rgba(88,196,221,0.22)';
        ctx.lineWidth = isMain ? 2.5 : 1.2;
        ctx.beginPath();
        const T = (2 * v0 * Math.sin(th)) / g;
        for (let i = 0; i <= 50; i++) {
          const tt = (i / 50) * T;
          const x = v0 * Math.cos(th) * tt;
          const y = v0 * Math.sin(th) * tt - 0.5 * g * tt * tt;
          const px = gx + x * sc, py = gy - y * sc;
          if (i === 0) ctx.moveTo(px, py); else ctx.lineTo(px, py);
        }
        ctx.stroke();
        if (isMain) {
          const tt = (t * 0.9) % T;
          const x = v0 * Math.cos(th) * tt;
          const y = v0 * Math.sin(th) * tt - 0.5 * g * tt * tt;
          const vx = v0 * Math.cos(th), vy = v0 * Math.sin(th) - g * tt;
          const px = gx + x * sc, py = gy - y * sc;
          PhysSim.drawGlowDot(ctx, px, py, 7, C.cyan, '#fff');
          // Osculating circle at current point
          const speed = Math.hypot(vx, vy);
          const Rc = (speed ** 3) / (g * v0 * Math.cos(th));
          if (Rc * sc < w * 0.6) {
            const nx = vy / speed, ny = -vx / speed; // inward normal
            ctx.strokeStyle = 'rgba(252,98,85,0.45)'; ctx.lineWidth = 1.4;
            ctx.beginPath(); ctx.arc(px + nx * Rc * sc, py - ny * Rc * sc, Rc * sc, 0, Math.PI * 2); ctx.stroke();
          }
        }
      });
      drawBadge(ctx, `Irodov ${prob.num} · Safety Envelope (Gold) & Osculating Circle (Coral) · θ = ${pVal.toFixed(0)}°`);
      return;
    }

    if (kind === 'wedge') {
      const a = (pVal * Math.PI) / 180;
      const baseY = h * 0.80;
      const phase = (t * 0.65) % 2.2;
      const shift = cfg.mode === 'movable' ? Math.min(phase * phase * 18, 65) : 0;
      const wx = w * 0.25 - shift * 0.5;
      const wW = Math.min(w * 0.42, 220), wH = wW * Math.tan(a);
      // Floor
      ctx.strokeStyle = 'rgba(148,163,184,0.45)'; ctx.lineWidth = 2;
      ctx.beginPath(); ctx.moveTo(20, baseY); ctx.lineTo(w - 20, baseY); ctx.stroke();
      // Wedge triangle
      ctx.fillStyle = 'rgba(88,196,221,0.14)'; ctx.strokeStyle = C.cyan; ctx.lineWidth = 2.2;
      ctx.beginPath(); ctx.moveTo(wx, baseY); ctx.lineTo(wx + wW, baseY); ctx.lineTo(wx, baseY - Math.min(wH, h * 0.52)); ctx.closePath();
      ctx.fill(); ctx.stroke();
      // Block sliding along slope
      const topY = baseY - Math.min(wH, h * 0.52);
      const slopeL = Math.hypot(wW, baseY - topY);
      const frac = Math.min(0.88, 0.14 + phase * phase * 0.19);
      const bx = wx + wW * frac, by = topY + (baseY - topY) * frac;
      const ang = Math.atan2(baseY - topY, wW);
      ctx.save();
      ctx.translate(bx, by); ctx.rotate(ang);
      ctx.fillStyle = C.gold; ctx.fillRect(-16, -24, 32, 24);
      ctx.strokeStyle = '#fff'; ctx.lineWidth = 1.4; ctx.strokeRect(-16, -24, 32, 24);
      ctx.restore();
      PhysSim.drawVector(ctx, bx, by - 12, bx, by + 34, C.coral, 'mg', 2);
      PhysSim.drawVector(ctx, bx, by - 12, bx + Math.sin(ang) * 42, by - 12 - Math.cos(ang) * 42, C.green, 'N', 2);
      if (cfg.mode === 'movable') {
        PhysSim.drawVector(ctx, wx + 20, baseY - 14, wx - 26, baseY - 14, C.purple, 'A_wedge', 2.2);
      }
      drawBadge(ctx, `Irodov ${prob.num} · α = ${pVal.toFixed(0)}° · Smooth Wedge + FBD`);
      return;
    }

    if (kind === 'hemisphere') {
      if (cfg.mode === 'hoop') {
        // Rotating vertical hoop bifurcation
        const omega = pVal * 2.2;
        const gR = 9.8 / 1.0;
        const crit = Math.sqrt(gR);
        const eqTheta = omega > crit ? Math.acos(gR / (omega * omega)) : 0;
        const spin = Math.cos(t * omega * 0.6);
        // Draw ellipse representing rotating 3D hoop
        ctx.strokeStyle = C.cyan; ctx.lineWidth = 2.6;
        ctx.beginPath(); ctx.ellipse(cx, cy, Math.max(12, Math.abs(spin) * R), R, 0, 0, Math.PI * 2); ctx.stroke();
        // Vertical axis
        ctx.strokeStyle = 'rgba(240,196,25,0.45)'; ctx.setLineDash([5, 4]);
        ctx.beginPath(); ctx.moveTo(cx, cy - R - 20); ctx.lineTo(cx, cy + R + 20); ctx.stroke(); ctx.setLineDash([]);
        // Bead oscillating gently around equilibrium angle eqTheta
        const th = eqTheta + 0.08 * Math.sin(t * 4.5);
        const bx = cx + spin * R * Math.sin(th);
        const by = cy + R * Math.cos(th);
        PhysSim.drawGlowDot(ctx, bx, by, 8.5, C.gold, '#fff');
        drawBadge(ctx, `Irodov ${prob.num} · ω/ω_c = ${(omega / crit).toFixed(2)} · θ_eq = ${(eqTheta * 180 / Math.PI).toFixed(1)}°`);
      } else {
        // Hemisphere detachment at cos(theta) = 2/3 (48.2°)
        const floorY = h * 0.80;
        const Rh = Math.min(w, h) * 0.44;
        ctx.fillStyle = 'rgba(88,196,221,0.12)'; ctx.strokeStyle = C.cyan; ctx.lineWidth = 2.4;
        ctx.beginPath(); ctx.arc(cx, floorY, Rh, Math.PI, 0); ctx.closePath(); ctx.fill(); ctx.stroke();
        const thCrit = Math.acos(2 / 3);
        const u = (t * 0.55 * pVal) % 1.45;
        let px, py, detached = false;
        if (u < 0.85) {
          const th = (u / 0.85) * thCrit;
          px = cx + Rh * Math.sin(th); py = floorY - Rh * Math.cos(th);
        } else {
          detached = true;
          const dt = (u - 0.85) * 1.4;
          const x0 = Rh * Math.sin(thCrit), y0 = Rh * Math.cos(thCrit);
          const v = Math.sqrt(2 / 3) * Rh * 1.4;
          px = cx + x0 + v * Math.cos(thCrit) * dt;
          py = floorY - (y0 - v * Math.sin(thCrit) * dt - 0.5 * Rh * 1.8 * dt * dt);
        }
        // Critical angle ray
        ctx.strokeStyle = 'rgba(240,196,25,0.55)'; ctx.setLineDash([4, 4]);
        ctx.beginPath(); ctx.moveTo(cx, floorY); ctx.lineTo(cx + Rh * 1.15 * Math.sin(thCrit), floorY - Rh * 1.15 * Math.cos(thCrit)); ctx.stroke(); ctx.setLineDash([]);
        PhysSim.drawGlowDot(ctx, px, Math.min(floorY, py), 8, detached ? C.coral : C.gold, '#fff');
        drawBadge(ctx, `Irodov ${prob.num} · Detachment at cos θ = 2/3 (48.2°) · ${detached ? 'AIRBORNE (N=0)!' : 'SLIDING'}`);
      }
      return;
    }

    if (kind === 'chain') {
      if (cfg.mode === 'rocket') {
        const u = (t * 0.35) % 1.0;
        const mFrac = Math.max(0.18, 1 - u * 0.82);
        const rx = w * 0.18 + u * w * 0.62, ry = cy;
        // Exhaust plume
        for (let i = 0; i < 16; i++) {
          const ex = rx - 24 - ((t * 140 + i * 19) % 110);
          const ey = ry + (Math.sin(i * 4.3 + t * 9) * 12);
          PhysSim.drawGlowDot(ctx, ex, ey, 3.5, C.coral);
        }
        ctx.fillStyle = C.cyan; ctx.fillRect(rx - 22, ry - 14, 44, 28);
        ctx.fillStyle = C.gold; ctx.fillRect(rx - 18, ry - 10, 36 * mFrac, 20);
        const dv = pVal * 2.5 * Math.log(1 / mFrac);
        drawBadge(ctx, `Irodov ${prob.num} · Mass m/m₀ = ${(mFrac * 100).toFixed(0)}% · v = u ln(m₀/m) = ${dv.toFixed(2)}`);
      } else {
        // Chain slipping smoothly off table
        const tx = w * 0.56, ty = h * 0.36;
        ctx.fillStyle = 'rgba(88,196,221,0.12)'; ctx.strokeStyle = C.cyan; ctx.lineWidth = 2;
        ctx.fillRect(24, ty, tx - 24, h - ty - 20); ctx.strokeRect(24, ty, tx - 24, h - ty - 20);
        const L = Math.min(w * 0.42, 180);
        const hang = Math.min(L, L * pVal + ((t * 58) % (L * (1 - pVal) + 20)));
        const onTable = Math.max(0, L - hang);
        for (let i = 0; i <= 18; i++) {
          const s = (i / 18) * L;
          const px = s <= onTable ? tx - (onTable - s) : tx + 5;
          const py = s <= onTable ? ty - 5 : ty + (s - onTable);
          PhysSim.drawGlowDot(ctx, px, py, 4.5, C.gold);
        }
        drawBadge(ctx, `Irodov ${prob.num} · Hanging ${(hang / L * 100).toFixed(0)}% · v = √[g(l²−l₀²)/l]`);
      }
      return;
    }

    if (kind === 'rolling') {
      const floorY = h * 0.78;
      ctx.strokeStyle = 'rgba(148,163,184,0.45)'; ctx.lineWidth = 2;
      ctx.beginPath(); ctx.moveTo(20, floorY); ctx.lineTo(w - 20, floorY); ctx.stroke();
      const a = (pVal * Math.PI) / 180;
      const Ro = Math.min(w, h) * 0.21;
      const ri = Ro * 0.48;
      const dir = Math.cos(a) > ri / Ro ? 1 : -1;
      const x = cx + Math.sin(t * 1.1) * dir * w * 0.20;
      const rot = (x - cx) / Ro;
      // Outer rim & inner axle
      ctx.strokeStyle = C.cyan; ctx.lineWidth = 3;
      ctx.beginPath(); ctx.arc(x, floorY - Ro, Ro, 0, Math.PI * 2); ctx.stroke();
      ctx.strokeStyle = C.gold; ctx.lineWidth = 2.2;
      ctx.beginPath(); ctx.arc(x, floorY - Ro, ri, 0, Math.PI * 2); ctx.stroke();
      // Rotation spokes
      for (let k = 0; k < 4; k++) {
        const ang = rot + (k * Math.PI) / 2;
        ctx.strokeStyle = 'rgba(88,196,221,0.45)'; ctx.lineWidth = 1.5;
        ctx.beginPath(); ctx.moveTo(x, floorY - Ro); ctx.lineTo(x + Ro * Math.cos(ang), floorY - Ro + Ro * Math.sin(ang)); ctx.stroke();
      }
      // Pull thread at angle α from bottom of inner axle
      const tx = x + ri * Math.sin(a), ty = floorY - Ro + ri * Math.cos(a);
      PhysSim.drawVector(ctx, tx, ty, tx + 95 * Math.cos(a), ty - 95 * Math.sin(a), C.coral, `F (α=${pVal.toFixed(0)}°)`, 2.4);
      PhysSim.drawGlowDot(ctx, x, floorY, 5, C.green);
      const critDeg = (Math.acos(ri / Ro) * 180 / Math.PI).toFixed(1);
      drawBadge(ctx, `Irodov ${prob.num} · Critical α_c = ${critDeg}° · Rolls ${dir > 0 ? 'FORWARD →' : '← BACKWARD'}`);
      return;
    }

    if (kind === 'orbital') {
      if (cfg.mode === 'rutherford' || cfg.mode === 'scatter') {
        // Hyperbolic Rutherford scattering
        const nx = cx + 30, ny = cy;
        PhysSim.drawGlowDot(ctx, nx, ny, 11, C.coral, '#fff');
        [0.45, 0.85, 1.35, pVal].forEach((b, idx) => {
          const isMain = idx === 3;
          const d0 = 0.7;
          const th = 2 * Math.atan(d0 / (2 * Math.max(0.15, b)));
          const pts = [];
          for (let i = -30; i <= 30; i++) {
            const s = i / 14;
            const px = nx - 130 + (s + 2.1) * 58;
            const deflect = s > 0 ? Math.tan(th) * s * 42 : 0;
            pts.push([px, ny - b * 55 - deflect]);
          }
          ctx.strokeStyle = isMain ? C.cyan : 'rgba(88,196,221,0.22)';
          ctx.lineWidth = isMain ? 2.5 : 1.2;
          ctx.beginPath();
          pts.forEach(([x, y], i) => i === 0 ? ctx.moveTo(x, y) : ctx.lineTo(x, y));
          ctx.stroke();
          if (isMain) {
            const k = Math.floor(((t * 28) % pts.length));
            PhysSim.drawGlowDot(ctx, pts[k][0], pts[k][1], 6.5, C.gold, '#fff');
            drawBadge(ctx, `Irodov ${prob.num} · Impact b = ${b.toFixed(2)} · Deflection θ = ${(th * 180 / Math.PI).toFixed(1)}°`);
          }
        });
      } else {
        // Hohmann Transfer Orbit / Chord Tunnel
        const r1 = R * 0.48, r2 = Math.min(R * 1.15, r1 * (1.2 + pVal * 0.65));
        ctx.strokeStyle = 'rgba(88,196,221,0.35)'; ctx.lineWidth = 1.6;
        ctx.beginPath(); ctx.arc(cx, cy, r1, 0, Math.PI * 2); ctx.stroke();
        ctx.strokeStyle = 'rgba(131,193,103,0.35)';
        ctx.beginPath(); ctx.arc(cx, cy, r2, 0, Math.PI * 2); ctx.stroke();
        // Transfer ellipse
        const a = (r1 + r2) / 2, c = (r2 - r1) / 2, b = Math.sqrt(r1 * r2);
        ctx.strokeStyle = C.gold; ctx.lineWidth = 2.4; ctx.setLineDash([6, 4]);
        ctx.beginPath(); ctx.ellipse(cx + c, cy, a, b, 0, 0, Math.PI * 2); ctx.stroke(); ctx.setLineDash([]);
        PhysSim.drawGlowDot(ctx, cx, cy, 12, C.gold, '#fff');
        const ang = (t * 1.35) % (Math.PI * 2);
        const sx = cx + c + a * Math.cos(ang), sy = cy + b * Math.sin(ang);
        PhysSim.drawGlowDot(ctx, sx, sy, 6.5, C.cyan, '#fff');
        drawBadge(ctx, `Irodov ${prob.num} · Hohmann Transfer r₂/r₁ = ${(r2 / r1).toFixed(2)}`);
      }
      return;
    }

    if (kind === 'fluid') {
      if (cfg.mode === 'paraboloid') {
        const bw = w * 0.56, bh = h * 0.62;
        const bx = cx - bw / 2, by = h * 0.22;
        ctx.strokeStyle = C.cyan; ctx.lineWidth = 2.4;
        ctx.beginPath(); ctx.moveTo(bx, by); ctx.lineTo(bx, by + bh); ctx.lineTo(bx + bw, by + bh); ctx.lineTo(bx + bw, by); ctx.stroke();
        // Rotating parabolic meniscus z(r) = z0 + w^2 r^2 / (2g)
        ctx.fillStyle = 'rgba(88,196,221,0.28)';
        ctx.beginPath(); ctx.moveTo(bx, by + bh);
        for (let i = 0; i <= 50; i++) {
          const u = (i / 50) * 2 - 1;
          const depth = bh * 0.48 - (u * u - 1 / 3) * pVal * 26;
          ctx.lineTo(bx + (i / 50) * bw, by + bh - Math.max(12, Math.min(bh - 8, depth)));
        }
        ctx.lineTo(bx + bw, by + bh); ctx.closePath(); ctx.fill();
        ctx.strokeStyle = C.gold; ctx.lineWidth = 2.4; ctx.stroke();
        drawBadge(ctx, `Irodov ${prob.num} · Rotating Paraboloid z(r) = z₀ + ω²r²/2g · ω = ${pVal.toFixed(2)}`);
      } else {
        // Two soap bubbles coalescing
        const u = 0.5 - 0.5 * Math.cos(t * 1.1);
        const r1 = 42, r2 = 32 * pVal * 0.7;
        const Rf = Math.hypot(r1, r2);
        const sep = (1 - u) * (r1 + r2 + 24);
        if (u < 0.75) {
          ctx.strokeStyle = C.cyan; ctx.lineWidth = 2.6;
          ctx.beginPath(); ctx.arc(cx - sep * 0.5, cy, r1, 0, Math.PI * 2); ctx.stroke();
          ctx.strokeStyle = C.gold;
          ctx.beginPath(); ctx.arc(cx + sep * 0.5, cy, r2, 0, Math.PI * 2); ctx.stroke();
        } else {
          ctx.strokeStyle = C.purple; ctx.lineWidth = 3;
          ctx.beginPath(); ctx.arc(cx, cy, Rf, 0, Math.PI * 2); ctx.stroke();
        }
        drawBadge(ctx, `Irodov ${prob.num} · Coalescence: R = √(r₁² + r₂²) (vacuum)`);
      }
      return;
    }

    if (kind === 'thermo') {
      // Interactive Polytropic P-V family / Carnot / Otto / Maxwell plot directly on canvas
      const n = pVal;
      const g = 1.4;
      const Cmol = 1 / (g - 1) + 1 / (1 - (Math.abs(n - 1) < 0.04 ? 1.04 : n));
      const ptsPoly = [], ptsIso = [], ptsAdia = [];
      for (let i = 0; i <= 60; i++) {
        const V = 0.6 + (i / 60) * 3.4;
        ptsPoly.push([V, Math.min(6, 2.2 * Math.pow(1.4 / V, n))]);
        ptsIso.push([V, Math.min(6, 2.2 * (1.4 / V))]);
        ptsAdia.push([V, Math.min(6, 2.2 * Math.pow(1.4 / V, g))]);
      }
      const Vcur = 0.9 + (0.5 + 0.5 * Math.sin(t * 1.2)) * 2.4;
      const Pcur = Math.min(6, 2.2 * Math.pow(1.4 / Vcur, n));
      PhysSim.drawPlot(ctx, w, h, {
        xMin: 0.5, xMax: 4.1, yMin: 0, yMax: 6.2,
        xLabel: 'Volume V', yLabel: `Pressure P (PVⁿ = const, n = ${n.toFixed(2)})`,
        series: [
          { pts: ptsIso, color: 'rgba(131,193,103,0.55)', width: 1.6, dashed: true, label: 'Isotherm (n=1)' },
          { pts: ptsAdia, color: 'rgba(252,98,85,0.55)', width: 1.6, dashed: true, label: 'Adiabat (n=1.4)' },
          { pts: ptsPoly, color: C.cyan, width: 2.8, label: `Polytrope C=${Cmol.toFixed(1)}R` },
        ],
        markers: [{ x: Vcur, y: Pcur, color: C.gold, r: 6, label: Cmol < 0 ? 'C < 0!' : '' }],
      });
      return;
    }

    if (kind === 'electro') {
      if (cfg.mode === 'cavity') {
        // Eccentric cavity with uniform field arrows!
        const Ro = R * 1.05, rc = R * 0.42;
        const off = R * 0.38 * Math.min(1.3, pVal);
        ctx.fillStyle = 'rgba(252,98,85,0.14)'; ctx.strokeStyle = C.coral; ctx.lineWidth = 2.4;
        ctx.beginPath(); ctx.arc(cx, cy, Ro, 0, Math.PI * 2); ctx.fill(); ctx.stroke();
        ctx.fillStyle = '#050810'; ctx.strokeStyle = C.cyan; ctx.lineWidth = 2.2;
        ctx.beginPath(); ctx.arc(cx + off, cy, rc, 0, Math.PI * 2); ctx.fill(); ctx.stroke();
        // Uniform parallel arrows inside cavity!
        for (let dy = -rc * 0.65; dy <= rc * 0.65; dy += rc * 0.38) {
          const half = Math.sqrt(Math.max(1, rc * rc - dy * dy)) * 0.72;
          PhysSim.drawVector(ctx, cx + off - half, cy + dy, cx + off + half, cy + dy, C.gold, '', 2.0);
        }
        drawBadge(ctx, `Irodov ${prob.num} · Uniform Field Inside Eccentric Cavity (∝ offset a)`);
      } else if (cfg.mode === 'image') {
        const px = cx;
        ctx.strokeStyle = C.cyan; ctx.lineWidth = 3;
        ctx.beginPath(); ctx.moveTo(px, 24); ctx.lineTo(px, h - 24); ctx.stroke();
        const d = R * 0.68 * Math.min(1.3, pVal);
        // Dipole field curves on right side only (real region)
        for (let a = -1.2; a <= 1.21; a += 0.3) {
          ctx.strokeStyle = 'rgba(88,196,221,0.45)'; ctx.lineWidth = 1.6;
          ctx.beginPath();
          let x = px + d + 10 * Math.cos(a), y = cy + 10 * Math.sin(a);
          ctx.moveTo(x, y);
          for (let s = 0; s < 55; s++) {
            const dx1 = x - (px + d), dy1 = y - cy, r1 = Math.hypot(dx1, dy1) ** 3 + 10;
            const dx2 = x - (px - d), dy2 = y - cy, r2 = Math.hypot(dx2, dy2) ** 3 + 10;
            const ex = dx1 / r1 - dx2 / r2, ey = dy1 / r1 - dy2 / r2;
            const m = Math.hypot(ex, ey) || 1;
            x += (ex / m) * 6; y += (ey / m) * 6;
            if (x < px) break;
            ctx.lineTo(x, y);
          }
          ctx.stroke();
        }
        PhysSim.drawGlowDot(ctx, px + d, cy, 8, C.coral, '#fff');
        ctx.setLineDash([4, 4]);
        PhysSim.drawGlowDot(ctx, px - d, cy, 7, 'rgba(88,196,221,0.55)');
        ctx.setLineDash([]);
        drawBadge(ctx, `Irodov ${prob.num} · Method of Images: Real +q (right) & Virtual −q (left)`);
      } else {
        // Charged ring axial E(x) peaking at R / sqrt(2)
        const pts = [];
        for (let i = -50; i <= 50; i++) {
          const x = (i / 50) * 3.0;
          const E = x / Math.pow(1 + x * x, 1.5);
          pts.push([x, E]);
        }
        const xOsc = 0.65 * Math.sin(t * 2.2 * pVal);
        PhysSim.drawPlot(ctx, w, h, {
          xMin: -3, xMax: 3, yMin: -0.48, yMax: 0.48,
          xLabel: 'Axial Position x / R', yLabel: 'Normalized E(x)',
          vLines: [{ x: 0.707, color: C.gold, label: '+R/√2' }, { x: -0.707, color: C.gold, label: '−R/√2' }],
          series: [{ pts, color: C.cyan, width: 2.5, label: 'Ring E(x)' }],
          markers: [{ x: xOsc, y: xOsc / Math.pow(1 + xOsc * xOsc, 1.5), color: C.coral, r: 6 }],
        });
      }
      return;
    }

    if (kind === 'circuit') {
      if (cfg.mode === 'grid') {
        // Infinite 2D square resistor grid current superposition
        const step = Math.min(w, h) * 0.14;
        const cols = 6, rows = 4;
        const ox = cx - (cols / 2) * step, oy = cy - (rows / 2) * step;
        ctx.strokeStyle = 'rgba(148,163,184,0.35)'; ctx.lineWidth = 1.6;
        for (let i = 0; i <= cols; i++) {
          ctx.beginPath(); ctx.moveTo(ox + i * step, oy); ctx.lineTo(ox + i * step, oy + rows * step); ctx.stroke();
        }
        for (let j = 0; j <= rows; j++) {
          ctx.beginPath(); ctx.moveTo(ox, oy + j * step); ctx.lineTo(ox + cols * step, oy + j * step); ctx.stroke();
        }
        const ax = ox + 2 * step, ay = oy + 2 * step;
        const bx = ox + 3 * step, by = oy + 2 * step;
        // Glowing A->B edge carrying I/2
        PhysSim.drawVector(ctx, ax, ay, bx, by, C.gold, 'I/2', 3.4);
        PhysSim.drawVector(ctx, ax, ay, ax - step * 0.7, ay, C.cyan, 'I/4', 1.8);
        PhysSim.drawVector(ctx, ax, ay, ax, ay - step * 0.7, C.cyan, '', 1.8);
        PhysSim.drawVector(ctx, ax, ay, ax, ay + step * 0.7, C.cyan, '', 1.8);
        PhysSim.drawGlowDot(ctx, ax, ay, 8, C.coral, '#fff');
        PhysSim.drawGlowDot(ctx, bx, by, 8, C.green, '#fff');
        drawBadge(ctx, `Irodov ${prob.num} · Superposition on ∞ Grid: I_AB = I/4 + I/4 = I/2 ⇒ R_AB = r/2`);
      } else {
        // Infinite ladder golden ratio convergence plot
        const ratio = pVal;
        const pts = [];
        let Rcur = 1 + ratio;
        for (let k = 1; k <= 14; k++) {
          pts.push([k, Rcur]);
          Rcur = 1 + (ratio * Rcur) / (ratio + Rcur);
        }
        const exact = 0.5 * (1 + Math.sqrt(1 + 4 * ratio));
        PhysSim.drawPlot(ctx, w, h, {
          xMin: 1, xMax: 14, yMin: 0.8, yMax: Math.max(2.6, exact * 1.3),
          xLabel: 'Ladder Stages N', yLabel: 'Input Resistance R_eq / r₁',
          hLines: [{ y: exact, color: C.gold, label: `Limit = ${exact.toFixed(3)} r₁` }],
          series: [{ pts, color: C.cyan, width: 2.5, label: 'Finite Ladder R(N)' }],
          markers: [{ x: 14, y: pts[pts.length - 1][1], color: C.gold, r: 5 }],
        });
      }
      return;
    }

    if (kind === 'mag_ind') {
      if (cfg.mode === 'poynting') {
        // Cylindrical wire with Poynting vectors flowing radially INWARD!
        const ww = w * 0.54, wh = h * 0.28;
        const wx = cx - ww / 2, wy = cy - wh / 2;
        ctx.fillStyle = 'rgba(240,196,25,0.12)'; ctx.strokeStyle = C.gold; ctx.lineWidth = 2.2;
        ctx.fillRect(wx, wy, ww, wh); ctx.strokeRect(wx, wy, ww, wh);
        // Axial current & E-field inside wire
        PhysSim.drawVector(ctx, wx + 25, cy, wx + ww - 25, cy, C.coral, 'I, E →', 2.6);
        // Radial inward Poynting flux pulses entering from empty space!
        const pulse = (t * 36 * pVal) % 44;
        for (let i = 0; i < 6; i++) {
          const x = wx + 28 + (i / 5) * (ww - 56);
          PhysSim.drawVector(ctx, x, wy - 58 + pulse * 0.4, x, wy - 8, C.cyan, i === 2 ? 'S = E×B/μ₀' : '', 2.0);
          PhysSim.drawVector(ctx, x, wy + wh + 58 - pulse * 0.4, x, wy + wh + 8, C.cyan, '', 2.0);
        }
        drawBadge(ctx, `Irodov ${prob.num} · Joule Heat Enters RADIALLY INWARD via Poynting Flux S!`);
      } else if (cfg.mode === 'disc') {
        // Rotating Faraday Homopolar Disc
        const ang = t * 2.2 * pVal;
        ctx.fillStyle = 'rgba(88,196,221,0.14)'; ctx.strokeStyle = C.cyan; ctx.lineWidth = 2.6;
        ctx.beginPath(); ctx.arc(cx, cy, R, 0, Math.PI * 2); ctx.fill(); ctx.stroke();
        for (let k = 0; k < 8; k++) {
          const a = ang + (k * Math.PI) / 4;
          ctx.strokeStyle = 'rgba(240,196,25,0.45)'; ctx.lineWidth = 1.6;
          ctx.beginPath(); ctx.moveTo(cx, cy); ctx.lineTo(cx + R * Math.cos(a), cy + R * Math.sin(a)); ctx.stroke();
        }
        PhysSim.drawVector(ctx, cx, cy, cx + R * 0.85, cy, C.coral, 'E = ½BωR²', 2.5);
        PhysSim.drawGlowDot(ctx, cx, cy, 6, C.gold, '#fff');
        drawBadge(ctx, `Irodov ${prob.num} · Faraday Disc / Betatron · B = ${pVal.toFixed(2)} T`);
      } else {
        // Magnetic mirror bottle / converging field lines
        ctx.strokeStyle = 'rgba(88,196,221,0.45)'; ctx.lineWidth = 1.6;
        [-1, -0.5, 0.5, 1].forEach((f) => {
          ctx.beginPath();
          for (let i = 0; i <= 60; i++) {
            const u = (i / 60) * 2 - 1;
            const y = cy + f * R * (0.45 + 0.55 * Math.cos(u * Math.PI * 0.72));
            const x = w * 0.1 + (i / 60) * w * 0.8;
            if (i === 0) ctx.moveTo(x, y); else ctx.lineTo(x, y);
          }
          ctx.stroke();
        });
        // Spiraling particle bouncing between mirror throats
        const uPos = Math.sin(t * 1.15) * 0.78;
        const px = cx + uPos * w * 0.38;
        const rOrb = (1 - Math.abs(uPos) * 0.55) * 26 / pVal;
        const py = cy + rOrb * Math.sin(t * 14);
        PhysSim.drawGlowDot(ctx, px, py, 7, C.gold, '#fff');
        drawBadge(ctx, `Irodov ${prob.num} · Magnetic Mirror Reflection: sin²α / B = const`);
      }
      return;
    }

    if (kind === 'osc_wave') {
      if (cfg.mode === 'pendulum') {
        // Physical pendulum T(l) curve showing exact minimum at l = k!
        const pts = [];
        const k = 1.0;
        for (let i = 1; i <= 60; i++) {
          const l = 0.25 + (i / 60) * 2.75;
          pts.push([l, Math.sqrt(l + (k * k) / l)]);
        }
        PhysSim.drawPlot(ctx, w, h, {
          xMin: 0.2, xMax: 3.0, yMin: 1.0, yMax: 2.4,
          xLabel: 'Pivot Offset l / k', yLabel: 'Period T / (2π√(k/g))',
          vLines: [{ x: 1.0, color: C.gold, label: 'Min at l = k' }],
          series: [{ pts, color: C.cyan, width: 2.6, label: 'T(l) = √(l + k²/l)' }],
          markers: [{ x: pVal, y: Math.sqrt(pVal + 1 / pVal), color: C.coral, r: 6 }],
        });
      } else if (cfg.mode === 'group') {
        // Group velocity vs phase velocity dispersive wave packet!
        const ptsEnv = [], ptsWave = [];
        const vp = 2.0 * pVal, vg = 1.0 * pVal;
        const x0 = ((t * vg) % 10);
        for (let i = 0; i <= 140; i++) {
          const x = (i / 140) * 10;
          const dx = ((x - x0 + 15) % 10) - 5;
          const env = Math.exp(-dx * dx * 0.65);
          ptsEnv.push([x, env]);
          ptsWave.push([x, env * Math.cos(5.5 * (x - vp * t))]);
        }
        PhysSim.drawPlot(ctx, w, h, {
          xMin: 0, xMax: 10, yMin: -1.15, yMax: 1.15,
          xLabel: 'Position x', yLabel: 'Deep-Water Packet (v_p = 2 v_g)',
          series: [
            { pts: ptsEnv, color: C.gold, width: 1.8, dashed: true, label: 'Envelope (v_g)' },
            { pts: ptsWave, color: C.cyan, width: 2.3, label: 'Carrier (v_p = 2v_g)' },
          ],
        });
      } else {
        // Forced damped resonance curve (Displacement vs Velocity peaks!)
        const beta = 0.22 * pVal;
        const ptsA = [], ptsV = [];
        for (let i = 1; i <= 80; i++) {
          const w0 = 1.0, om = (i / 80) * 2.2;
          const A = 1 / Math.hypot(w0 * w0 - om * om, 2 * beta * om);
          ptsA.push([om, Math.min(4.5, A)]);
          ptsV.push([om, Math.min(4.5, om * A)]);
        }
        const wAmp = Math.sqrt(Math.max(0.05, 1 - 2 * beta * beta));
        PhysSim.drawPlot(ctx, w, h, {
          xMin: 0, xMax: 2.2, yMin: 0, yMax: 4.5,
          xLabel: 'Drive Frequency ω / ω₀', yLabel: 'Response Amplitude',
          vLines: [
            { x: wAmp, color: C.cyan, label: 'ω_amp' },
            { x: 1.0, color: C.gold, label: 'ω_vel=ω₀' },
          ],
          series: [
            { pts: ptsA, color: C.cyan, width: 2.4, label: 'Disp A(ω)' },
            { pts: ptsV, color: C.gold, width: 2.2, label: 'Vel V(ω)' },
          ],
        });
      }
      return;
    }

    if (kind === 'optics') {
      if (cfg.mode === 'newton') {
        // Concentric Newton's rings with dark center!
        const lamScale = 1.5 / pVal;
        for (let m = 1; m <= 9; m++) {
          const r = Math.sqrt(m) * R * 0.34 * lamScale;
          if (r > Math.min(w, h) * 0.46) break;
          ctx.strokeStyle = C.cyan; ctx.lineWidth = Math.max(1.5, 5.5 / Math.sqrt(m));
          ctx.globalAlpha = 0.78;
          ctx.beginPath(); ctx.arc(cx, cy, r, 0, Math.PI * 2); ctx.stroke();
        }
        ctx.globalAlpha = 1;
        PhysSim.drawGlowDot(ctx, cx, cy, 4, '#050810', C.coral);
        drawBadge(ctx, `Irodov ${prob.num} · Newton’s Rings r_m = √(mλR) · Dark Center (π shift)`);
      } else if (cfg.mode === 'mirage') {
        // Parabolic curved ray in GRIN atmosphere n(y) = n0 sqrt(1 + a y)
        const pts = [];
        for (let i = 0; i <= 60; i++) {
          const x = (i / 60) * 4;
          pts.push([x, 0.25 * (pVal - 0.8) * x * x]);
        }
        PhysSim.drawPlot(ctx, w, h, {
          xMin: 0, xMax: 4, yMin: 0, yMax: 4.5,
          xLabel: 'Horizontal Distance x', yLabel: 'Height y(x) = (α/4) x²',
          series: [{ pts, color: C.gold, width: 2.8, label: 'Curved Mirage Ray' }],
          markers: [{ x: (t * 1.4) % 4, y: 0.25 * (pVal - 0.8) * (((t * 1.4) % 4) ** 2), color: C.cyan, r: 6 }],
        });
      } else if (cfg.mode === 'diffraction') {
        // Double-slit with single-slit sinc^2 envelope & missing orders!
        const pts = [], env = [];
        const ratio = Math.round(pVal * 2); // d / a
        for (let i = -100; i <= 100; i++) {
          const u = (i / 100) * 3.0;
          const b = Math.PI * u;
          const sinc = Math.abs(b) < 1e-4 ? 1 : Math.sin(b) / b;
          const e = sinc * sinc;
          const c = Math.cos(Math.PI * ratio * u);
          env.push([u, e]);
          pts.push([u, e * c * c]);
        }
        PhysSim.drawPlot(ctx, w, h, {
          xMin: -3, xMax: 3, yMin: 0, yMax: 1.12,
          xLabel: 'a sin θ / λ', yLabel: `Intensity I(θ) · Missing Order m = ${ratio}`,
          series: [
            { pts: env, color: C.gold, width: 1.6, dashed: true, label: 'sinc² Envelope' },
            { pts, color: C.cyan, width: 2.3, label: 'YDSE + Diffraction' },
          ],
        });
      } else {
        // Prism minimum deviation / Brewster ray geometry
        const n = pVal;
        const brew = (Math.atan(n) * 180) / Math.PI;
        const py = cy + 16;
        ctx.fillStyle = 'rgba(88,196,221,0.14)'; ctx.fillRect(24, py, w - 48, h - py - 18);
        ctx.strokeStyle = C.cyan; ctx.lineWidth = 2;
        ctx.beginPath(); ctx.moveTo(24, py); ctx.lineTo(w - 24, py); ctx.stroke();
        const th = Math.atan(n), tr = Math.PI / 2 - th;
        PhysSim.drawVector(ctx, cx - 120 * Math.sin(th), py - 120 * Math.cos(th), cx, py, C.gold, 'Incident', 2.4);
        PhysSim.drawVector(ctx, cx, py, cx + 110 * Math.sin(th), py - 110 * Math.cos(th), C.coral, 'Reflected (100% Pol)', 2.4);
        PhysSim.drawVector(ctx, cx, py, cx + 95 * Math.sin(tr), py + 95 * Math.cos(tr), C.green, 'Refracted (90°)', 2.4);
        drawBadge(ctx, `Irodov ${prob.num} · n = ${n.toFixed(2)} · Brewster θ_B = ${brew.toFixed(1)}° (90° apart)`);
      }
      return;
    }

    // Modern Physics (Quantum Well, Bateman Decay Chain, Compton Scattering)
    if (cfg.mode === 'qwell') {
      const n = Math.max(1, Math.round(pVal));
      const ptsPsi = [], ptsProb = [];
      for (let i = 0; i <= 100; i++) {
        const x = i / 100;
        const psi = Math.sin(n * Math.PI * x) * Math.cos(t * 2.5);
        ptsPsi.push([x, psi]);
        ptsProb.push([x, Math.sin(n * Math.PI * x) ** 2]);
      }
      PhysSim.drawPlot(ctx, w, h, {
        xMin: 0, xMax: 1, yMin: -1.15, yMax: 1.15,
        xLabel: 'Box Position x / L', yLabel: `Quantum State n = ${n} (E_n = ${n * n} E₁)`,
        series: [
          { pts: ptsPsi, color: C.cyan, width: 2.3, label: 'Re[ψ_n(x,t)]' },
          { pts: ptsProb, color: C.gold, width: 2.4, label: '|ψ_n(x)|²' },
        ],
      });
    } else if (cfg.mode === 'bateman') {
      const l1 = 0.55, l2 = Math.max(0.15, pVal * 0.45);
      const pts1 = [], pts2 = [];
      for (let i = 0; i <= 80; i++) {
        const tt = (i / 80) * 8;
        const n1 = Math.exp(-l1 * tt);
        const n2 = Math.abs(l2 - l1) < 0.03
          ? l1 * tt * Math.exp(-l1 * tt)
          : (l1 / (l2 - l1)) * (Math.exp(-l1 * tt) - Math.exp(-l2 * tt));
        pts1.push([tt, n1]); pts2.push([tt, Math.max(0, n2)]);
      }
      const tmax = Math.abs(l2 - l1) < 0.03 ? 1 / l1 : Math.log(l2 / l1) / (l2 - l1);
      PhysSim.drawPlot(ctx, w, h, {
        xMin: 0, xMax: 8, yMin: 0, yMax: 1.05,
        xLabel: 'Time t', yLabel: 'Nuclear Populations N₁(t), N₂(t)',
        vLines: [{ x: tmax, color: C.gold, label: `t_max=${tmax.toFixed(2)}` }],
        series: [
          { pts: pts1, color: C.cyan, width: 2.2, label: 'Parent N₁(t)' },
          { pts: pts2, color: C.coral, width: 2.6, label: 'Daughter N₂(t)' },
        ],
      });
    } else {
      // Compton scattering photon + electron recoil geometry
      const th = ((pVal * 32) % 165) * (Math.PI / 180);
      PhysSim.drawVector(ctx, cx - 140, cy, cx - 10, cy, C.cyan, 'γ (λ)', 2.8);
      PhysSim.drawGlowDot(ctx, cx, cy, 8, C.gold, '#fff');
      PhysSim.drawVector(ctx, cx, cy, cx + 110 * Math.cos(th), cy - 110 * Math.sin(th), C.purple, `γ′ (θ=${(th * 180 / Math.PI).toFixed(0)}°)`, 2.5);
      const phi = Math.atan(1 / Math.tan(th / 2 + 0.01)) * 0.65;
      PhysSim.drawVector(ctx, cx, cy, cx + 100 * Math.cos(phi), cy + 100 * Math.sin(phi), C.coral, 'Recoil e⁻', 2.4);
      const dl = 2.426 * (1 - Math.cos(th));
      drawBadge(ctx, `Irodov ${prob.num} · Compton Δλ = ${dl.toFixed(2)} pm · Relativistic Kinematics`);
    }
  }

  PhysSim.irodovVizMeta = VIZ_META;
  PhysSim.renderIrodovViz = renderIrodovViz;
})();
