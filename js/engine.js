/*
 * Copyright (c) 2018-2026 eAbhiSoft — Abhinav Jha (aBITnav)
 * Licensed under the eAbhiSoft Public License v1.0 (EASL-1.0)
 * SPDX-License-Identifier: LicenseRef-EASL-1.0
 * https://eabhisoft.github.io/eAbhiSoft/license.html
 */

/* ==========================================================================
   Physics Sim — Shared 3Blue1Brown / Manim HiDPI Canvas & Graphing Engine
   ========================================================================== */
window.PhysSim = window.PhysSim || {};

PhysSim.COLORS = {
  bg: '#050810',
  grid: 'rgba(148, 163, 184, 0.09)',
  axis: 'rgba(203, 213, 225, 0.45)',
  cyan: '#58c4dd',
  blue: '#3b82f6',
  gold: '#f0c419',
  coral: '#fc6255',
  green: '#83c167',
  purple: '#9a72ac',
  teal: '#2dd4bf',
  white: '#eef2ff',
  muted: '#94a3b8',
};

PhysSim.chapters = [];
PhysSim.register = function (chapter) {
  PhysSim.chapters.push(chapter);
};

/* Crisp HiDPI canvas resize helper */
PhysSim.prepCanvas = function (canvas) {
  const dpr = Math.min(window.devicePixelRatio || 1, 2);
  const rect = canvas.getBoundingClientRect();
  const w = Math.max(300, Math.floor(rect.width));
  const h = Math.max(220, Math.floor(rect.height));
  if (canvas.width !== Math.floor(w * dpr) || canvas.height !== Math.floor(h * dpr)) {
    canvas.width = Math.floor(w * dpr);
    canvas.height = Math.floor(h * dpr);
  }
  const ctx = canvas.getContext('2d');
  ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
  return { ctx, w, h };
};

/* Clear canvas with subtle Manim coordinate grid */
PhysSim.clearGrid = function (ctx, w, h, step = 36) {
  ctx.fillStyle = PhysSim.COLORS.bg;
  ctx.fillRect(0, 0, w, h);
  ctx.strokeStyle = PhysSim.COLORS.grid;
  ctx.lineWidth = 1;
  ctx.beginPath();
  for (let x = step; x < w; x += step) {
    ctx.moveTo(x, 0); ctx.lineTo(x, h);
  }
  for (let y = step; y < h; y += step) {
    ctx.moveTo(0, y); ctx.lineTo(w, y);
  }
  ctx.stroke();
};

/* Draw glowing Manim-style vector arrow */
PhysSim.drawVector = function (ctx, x1, y1, x2, y2, color, label = '', width = 2.4) {
  const dx = x2 - x1, dy = y2 - y1;
  const len = Math.hypot(dx, dy);
  if (len < 2) return;
  const ux = dx / len, uy = dy / len;
  ctx.save();
  ctx.strokeStyle = color;
  ctx.fillStyle = color;
  ctx.lineWidth = width;
  ctx.shadowColor = color;
  ctx.shadowBlur = 8;
  ctx.beginPath();
  ctx.moveTo(x1, y1);
  ctx.lineTo(x2 - ux * 8, y2 - uy * 8);
  ctx.stroke();

  const ah = 10, aw = 5;
  ctx.beginPath();
  ctx.moveTo(x2, y2);
  ctx.lineTo(x2 - ux * ah - uy * aw, y2 - uy * ah + ux * aw);
  ctx.lineTo(x2 - ux * ah + uy * aw, y2 - uy * ah - ux * aw);
  ctx.closePath();
  ctx.fill();
  ctx.shadowBlur = 0;

  if (label) {
    ctx.font = '600 12px "JetBrains Mono", monospace';
    ctx.fillText(label, x2 + 6, y2 - 4);
  }
  ctx.restore();
};

/* Glowing dot / particle */
PhysSim.drawGlowDot = function (ctx, x, y, r, color, stroke = null) {
  ctx.save();
  ctx.shadowColor = color;
  ctx.shadowBlur = 14;
  ctx.fillStyle = color;
  ctx.beginPath();
  ctx.arc(x, y, r, 0, Math.PI * 2);
  ctx.fill();
  ctx.shadowBlur = 0;
  if (stroke) {
    ctx.strokeStyle = stroke;
    ctx.lineWidth = 2;
    ctx.stroke();
  }
  ctx.restore();
};

/* Draw zigzag spring between (x1, y1) and (x2, y2) */
PhysSim.drawSpring = function (ctx, x1, y1, x2, y2, coils = 10, amp = 10, color = '#58c4dd') {
  const dx = x2 - x1, dy = y2 - y1;
  const len = Math.hypot(dx, dy);
  if (len < 10) return;
  const ux = dx / len, uy = dy / len;
  const px = -uy, py = ux;
  ctx.save();
  ctx.strokeStyle = color;
  ctx.lineWidth = 2;
  ctx.beginPath();
  ctx.moveTo(x1, y1);
  const lead = 12;
  const body = Math.max(10, len - 2 * lead);
  ctx.lineTo(x1 + ux * lead, y1 + uy * lead);
  for (let i = 1; i <= coils * 2; i++) {
    const t = lead + (body * i) / (coils * 2 + 1);
    const side = i % 2 === 1 ? amp : -amp;
    ctx.lineTo(x1 + ux * t + px * side, y1 + uy * t + py * side);
  }
  ctx.lineTo(x2 - ux * lead, y2 - uy * lead);
  ctx.lineTo(x2, y2);
  ctx.stroke();
  ctx.restore();
};

/* Reusable multi-series 2D coordinate plot with Manim aesthetic */
PhysSim.drawPlot = function (ctx, w, h, opts) {
  PhysSim.clearGrid(ctx, w, h, 36);
  const pad = { l: 54, r: 20, t: 42, b: 36 };
  const pw = w - pad.l - pad.r;
  const ph = h - pad.t - pad.b;

  const xMin = opts.xMin ?? 0, xMax = opts.xMax ?? 10;
  const yMin = opts.yMin ?? -1, yMax = opts.yMax ?? 1;
  const mapX = (x) => pad.l + ((x - xMin) / (xMax - xMin || 1)) * pw;
  const mapY = (y) => pad.t + ph - ((y - yMin) / (yMax - yMin || 1)) * ph;

  // Plot frame & zero axes
  ctx.strokeStyle = 'rgba(148, 163, 184, 0.28)';
  ctx.lineWidth = 1;
  ctx.strokeRect(pad.l, pad.t, pw, ph);

  if (yMin < 0 && yMax > 0) {
    const zy = mapY(0);
    ctx.strokeStyle = PhysSim.COLORS.axis;
    ctx.beginPath(); ctx.moveTo(pad.l, zy); ctx.lineTo(pad.l + pw, zy); ctx.stroke();
  }
  if (xMin < 0 && xMax > 0) {
    const zx = mapX(0);
    ctx.strokeStyle = PhysSim.COLORS.axis;
    ctx.beginPath(); ctx.moveTo(zx, pad.t); ctx.lineTo(zx, pad.t + ph); ctx.stroke();
  }

  // Axis labels & min/max ticks
  ctx.fillStyle = PhysSim.COLORS.muted;
  ctx.font = '11px "JetBrains Mono", monospace';
  ctx.textAlign = 'right';
  ctx.fillText(yMax.toFixed(opts.yDec ?? 1), pad.l - 7, pad.t + 10);
  ctx.fillText(yMin.toFixed(opts.yDec ?? 1), pad.l - 7, pad.t + ph);
  ctx.textAlign = 'center';
  ctx.fillText(opts.xLabel || 'x', pad.l + pw / 2, h - 10);
  ctx.textAlign = 'left';
  ctx.fillText(opts.yLabel || 'y', pad.l + 4, 14);

  // Shaded area if provided
  if (opts.fillSeries) {
    const fs = opts.fillSeries;
    if (fs.pts.length > 2) {
      ctx.save();
      ctx.fillStyle = fs.color;
      ctx.beginPath();
      fs.pts.forEach(([x, y], i) => {
        const px = mapX(x), py = mapY(y);
        if (i === 0) ctx.moveTo(px, py); else ctx.lineTo(px, py);
      });
      ctx.closePath();
      ctx.fill();
      ctx.restore();
    }
  }

  // Reference lines (horizontal / vertical)
  (opts.hLines || []).forEach((hl) => {
    const py = mapY(hl.y);
    if (py < pad.t || py > pad.t + ph) return;
    ctx.save();
    ctx.strokeStyle = hl.color || 'rgba(240, 196, 25, 0.45)';
    ctx.setLineDash([4, 4]);
    ctx.lineWidth = 1.2;
    ctx.beginPath(); ctx.moveTo(pad.l, py); ctx.lineTo(pad.l + pw, py); ctx.stroke();
    if (hl.label) {
      ctx.fillStyle = hl.color || '#f0c419';
      ctx.font = '600 10px "JetBrains Mono", monospace';
      ctx.fillText(hl.label, pad.l + 6, py - 4);
    }
    ctx.restore();
  });
  (opts.vLines || []).forEach((vl) => {
    const px = mapX(vl.x);
    if (px < pad.l || px > pad.l + pw) return;
    ctx.save();
    ctx.strokeStyle = vl.color || 'rgba(88, 196, 221, 0.45)';
    ctx.setLineDash([4, 4]);
    ctx.lineWidth = 1.2;
    ctx.beginPath(); ctx.moveTo(px, pad.t); ctx.lineTo(px, pad.t + ph); ctx.stroke();
    if (vl.label) {
      ctx.fillStyle = vl.color || '#58c4dd';
      ctx.font = '600 10px "JetBrains Mono", monospace';
      ctx.fillText(vl.label, px + 5, pad.t + 12);
    }
    ctx.restore();
  });

  // Scatter points (Poincare sections / phase samples)
  (opts.scatter || []).forEach((sc) => {
    if (!sc.pts || !sc.pts.length) return;
    ctx.save();
    ctx.fillStyle = sc.color || '#f0c419';
    ctx.shadowColor = sc.color || '#f0c419';
    ctx.shadowBlur = sc.glow ? 6 : 0;
    const rad = sc.r || 2.1;
    for (const [x, y] of sc.pts) {
      if (!Number.isFinite(x) || !Number.isFinite(y)) continue;
      const px = mapX(x), py = mapY(y);
      if (px < pad.l || px > pad.l + pw || py < pad.t || py > pad.t + ph) continue;
      ctx.beginPath();
      ctx.arc(px, py, rad, 0, Math.PI * 2);
      ctx.fill();
    }
    ctx.restore();
  });

  // Series lines
  (opts.series || []).forEach((s) => {
    if (!s.pts || s.pts.length < 2) return;
    ctx.save();
    ctx.strokeStyle = s.color;
    ctx.lineWidth = s.width || 2.3;
    if (s.dashed) ctx.setLineDash([6, 5]);
    ctx.shadowColor = s.color;
    ctx.shadowBlur = s.glow === false ? 0 : 6;
    ctx.beginPath();
    let started = false;
    for (const [x, y] of s.pts) {
      if (!Number.isFinite(x) || !Number.isFinite(y)) { started = false; continue; }
      const px = mapX(x), py = mapY(y);
      if (!started) { ctx.moveTo(px, py); started = true; } else ctx.lineTo(px, py);
    }
    ctx.stroke();
    ctx.restore();
  });

  // Marker dots
  (opts.markers || []).forEach((m) => {
    if (!Number.isFinite(m.x) || !Number.isFinite(m.y)) return;
    PhysSim.drawGlowDot(ctx, mapX(m.x), mapY(m.y), m.r || 5, m.color);
    if (m.label) {
      ctx.fillStyle = m.color;
      ctx.font = '600 11px "JetBrains Mono", monospace';
      ctx.fillText(m.label, mapX(m.x) + 8, mapY(m.y) - 6);
    }
  });

  // Legend (dedicated second header row so it never collides with yLabel)
  let lx = pad.l + pw - 6;
  ctx.font = '600 10.5px "JetBrains Mono", monospace';
  ctx.textAlign = 'right';
  for (let i = (opts.series || []).length - 1; i >= 0; i--) {
    const s = opts.series[i];
    if (!s.label) continue;
    ctx.fillStyle = s.color;
    ctx.fillText('● ' + s.label, lx, pad.t - 10);
    lx -= ctx.measureText('● ' + s.label).width + 12;
  }
  ctx.textAlign = 'left';
};

/* Convert visible wavelength (380-750 nm) to vibrant RGB color */
PhysSim.wavelengthToHex = function (nm) {
  let r = 0, g = 0, b = 0;
  if (nm < 440) { r = -(nm - 440) / 60; b = 1; }
  else if (nm < 490) { g = (nm - 440) / 50; b = 1; }
  else if (nm < 510) { g = 1; b = -(nm - 510) / 20; }
  else if (nm < 580) { r = (nm - 510) / 70; g = 1; }
  else if (nm < 645) { r = 1; g = -(nm - 645) / 65; }
  else { r = 1; }
  const toHex = (v) => Math.round(Math.max(0, Math.min(1, v)) * 255).toString(16).padStart(2, '0');
  return `#${toHex(r)}${toHex(g)}${toHex(b)}`;
};

/* ==========================================================================
   3Blue1Brown / Manim Interactive 3D Perspective Camera & Primitives
   ========================================================================== */
PhysSim.cam = {
  yaw: 0.62,
  pitch: 0.36,
  dist: 7.5,
  fov: 520,
  zoom: 1.0,
  targetZoom: 1.0,
  velYaw: 0,
  velPitch: 0,
  autoSpin: false,
  dragging: false,
};

PhysSim.stepCamera = function (dt) {
  const c = PhysSim.cam;
  if (!c.dragging) {
    c.yaw += c.velYaw * dt * 60;
    c.pitch = Math.max(-1.25, Math.min(1.25, c.pitch + c.velPitch * dt * 60));
    const damp = Math.pow(0.88, dt * 60);
    c.velYaw *= damp;
    c.velPitch *= damp;
    if (Math.abs(c.velYaw) < 1e-4) c.velYaw = 0;
    if (Math.abs(c.velPitch) < 1e-4) c.velPitch = 0;
    if (c.autoSpin) c.yaw += dt * 0.28;
  }
  c.zoom += (c.targetZoom - c.zoom) * Math.min(1, dt * 10);
};

PhysSim.project3D = function (x, y, z, w, h, camOverride) {
  const c = Object.assign({}, PhysSim.cam, camOverride || {});
  const cy = Math.cos(c.yaw), sy = Math.sin(c.yaw);
  const cp = Math.cos(c.pitch), sp = Math.sin(c.pitch);
  // Rotate around Y (yaw) then X (pitch) — Y is UP!
  const x1 = x * cy - z * sy;
  const z1 = x * sy + z * cy;
  const y2 = y * cp - z1 * sp;
  const z2 = y * sp + z1 * cp + c.dist;
  const safeZ = Math.max(0.6, z2);
  const scale = (c.fov * (c.zoom || 1.0)) / safeZ;
  return {
    sx: w * 0.5 + x1 * scale,
    sy: h * 0.54 - y2 * scale,
    depth: z2,
    scale,
  };
};

PhysSim.drawFloorGrid3D = function (ctx, w, h, half = 3, step = 1, yLevel = 0, cam) {
  ctx.save();
  ctx.strokeStyle = 'rgba(88, 196, 221, 0.13)';
  ctx.lineWidth = 1;
  ctx.beginPath();
  for (let i = -half; i <= half; i += step) {
    const a = PhysSim.project3D(i, yLevel, -half, w, h, cam);
    const b = PhysSim.project3D(i, yLevel, half, w, h, cam);
    ctx.moveTo(a.sx, a.sy); ctx.lineTo(b.sx, b.sy);
    const c = PhysSim.project3D(-half, yLevel, i, w, h, cam);
    const d = PhysSim.project3D(half, yLevel, i, w, h, cam);
    ctx.moveTo(c.sx, c.sy); ctx.lineTo(d.sx, d.sy);
  }
  ctx.stroke();
  ctx.restore();
};

PhysSim.drawAxes3D = function (ctx, w, h, len = 2.6, labels = ['x', 'y', 'z'], cam) {
  const o = PhysSim.project3D(0, 0, 0, w, h, cam);
  const ax = PhysSim.project3D(len, 0, 0, w, h, cam);
  const ay = PhysSim.project3D(0, len, 0, w, h, cam);
  const az = PhysSim.project3D(0, 0, len, w, h, cam);
  PhysSim.drawVector(ctx, o.sx, o.sy, ax.sx, ax.sy, 'rgba(252, 98, 85, 0.7)', labels[0], 1.7);
  PhysSim.drawVector(ctx, o.sx, o.sy, ay.sx, ay.sy, 'rgba(131, 193, 103, 0.7)', labels[1], 1.7);
  PhysSim.drawVector(ctx, o.sx, o.sy, az.sx, az.sy, 'rgba(88, 196, 221, 0.7)', labels[2], 1.7);
};

PhysSim.drawLine3D = function (ctx, w, h, p1, p2, color, width = 2, dashed = false, cam) {
  const a = PhysSim.project3D(p1[0], p1[1], p1[2], w, h, cam);
  const b = PhysSim.project3D(p2[0], p2[1], p2[2], w, h, cam);
  ctx.save();
  ctx.strokeStyle = color;
  ctx.lineWidth = width;
  if (dashed) ctx.setLineDash([5, 4]);
  ctx.beginPath();
  ctx.moveTo(a.sx, a.sy);
  ctx.lineTo(b.sx, b.sy);
  ctx.stroke();
  ctx.restore();
};

PhysSim.drawVector3D = function (ctx, w, h, p1, p2, color, label = '', width = 2.3, cam) {
  const a = PhysSim.project3D(p1[0], p1[1], p1[2], w, h, cam);
  const b = PhysSim.project3D(p2[0], p2[1], p2[2], w, h, cam);
  PhysSim.drawVector(ctx, a.sx, a.sy, b.sx, b.sy, color, label, width);
};

PhysSim.drawPolyline3D = function (ctx, w, h, pts, color, width = 2.2, glow = true, cam) {
  if (!pts || pts.length < 2) return;
  ctx.save();
  ctx.strokeStyle = color;
  ctx.lineWidth = width;
  if (glow) { ctx.shadowColor = color; ctx.shadowBlur = 8; }
  ctx.beginPath();
  pts.forEach((p, i) => {
    const pr = PhysSim.project3D(p[0], p[1], p[2], w, h, cam);
    if (i === 0) ctx.moveTo(pr.sx, pr.sy);
    else ctx.lineTo(pr.sx, pr.sy);
  });
  ctx.stroke();
  ctx.restore();
};

PhysSim.drawSphere3D = function (ctx, w, h, p, radiusWorld, color, label = '', cam) {
  const pr = PhysSim.project3D(p[0], p[1], p[2], w, h, cam);
  const r = Math.max(3, radiusWorld * pr.scale);
  ctx.save();
  const grad = ctx.createRadialGradient(pr.sx - r * 0.32, pr.sy - r * 0.32, r * 0.1, pr.sx, pr.sy, r);
  grad.addColorStop(0, '#ffffff');
  grad.addColorStop(0.32, color);
  grad.addColorStop(1, '#090d1a');
  ctx.shadowColor = color;
  ctx.shadowBlur = 12;
  ctx.fillStyle = grad;
  ctx.beginPath();
  ctx.arc(pr.sx, pr.sy, r, 0, Math.PI * 2);
  ctx.fill();
  ctx.shadowBlur = 0;
  if (label) {
    ctx.fillStyle = PhysSim.COLORS.white;
    ctx.font = '600 11px "JetBrains Mono", monospace';
    ctx.fillText(label, pr.sx + r + 5, pr.sy + 4);
  }
  ctx.restore();
  return pr;
};

PhysSim.drawBox3D = function (ctx, w, h, cx, cy, cz, sx, sy, sz, strokeColor = 'rgba(88,196,221,0.55)', fillColor = null, cam) {
  const hx = sx / 2, hy = sy / 2, hz = sz / 2;
  const v = [
    [cx - hx, cy - hy, cz - hz], [cx + hx, cy - hy, cz - hz],
    [cx + hx, cy + hy, cz - hz], [cx - hx, cy + hy, cz - hz],
    [cx - hx, cy - hy, cz + hz], [cx + hx, cy - hy, cz + hz],
    [cx + hx, cy + hy, cz + hz], [cx - hx, cy + hy, cz + hz],
  ].map((p) => PhysSim.project3D(p[0], p[1], p[2], w, h, cam));

  if (fillColor) {
    const faces = [[0,1,2,3],[4,5,6,7],[0,1,5,4],[2,3,7,6],[1,2,6,5],[0,3,7,4]];
    ctx.save();
    ctx.fillStyle = fillColor;
    faces.forEach((f) => {
      ctx.beginPath();
      f.forEach((idx, k) => k === 0 ? ctx.moveTo(v[idx].sx, v[idx].sy) : ctx.lineTo(v[idx].sx, v[idx].sy));
      ctx.closePath();
      ctx.fill();
    });
    ctx.restore();
  }
  const edges = [[0,1],[1,2],[2,3],[3,0],[4,5],[5,6],[6,7],[7,4],[0,4],[1,5],[2,6],[3,7]];
  ctx.save();
  ctx.strokeStyle = strokeColor;
  ctx.lineWidth = 1.6;
  ctx.beginPath();
  edges.forEach(([a, b]) => {
    ctx.moveTo(v[a].sx, v[a].sy);
    ctx.lineTo(v[b].sx, v[b].sy);
  });
  ctx.stroke();
  ctx.restore();
};

PhysSim.draw3DHint = function (ctx, w, h) {
  ctx.save();
  ctx.fillStyle = 'rgba(148, 163, 184, 0.62)';
  ctx.font = '11px "JetBrains Mono", monospace';
  ctx.textAlign = 'right';
  ctx.fillText('3D · Drag orbit · Scroll zoom', w - 12, h - 10);
  ctx.restore();
};

/* Luminous tapered comet trail in 3D (additive bloom aesthetic) */
PhysSim.drawTrail3D = function (ctx, w, h, pts, hexColor, maxWidth = 3.0, cam) {
  if (!pts || pts.length < 2) return;
  ctx.save();
  ctx.globalCompositeOperation = 'lighter';
  ctx.lineCap = 'round';
  const n = pts.length;
  const step = Math.max(1, Math.floor(n / 140));
  for (let i = step; i < n; i += step) {
    const frac = i / n;
    const p0 = PhysSim.project3D(pts[i - step][0], pts[i - step][1], pts[i - step][2], w, h, cam);
    const p1 = PhysSim.project3D(pts[i][0], pts[i][1], pts[i][2], w, h, cam);
    ctx.strokeStyle = hexColor;
    ctx.globalAlpha = Math.pow(frac, 1.8) * 0.85;
    ctx.lineWidth = Math.max(0.7, maxWidth * frac);
    ctx.beginPath();
    ctx.moveTo(p0.sx, p0.sy);
    ctx.lineTo(p1.sx, p1.sy);
    ctx.stroke();
  }
  ctx.restore();
};

/* Luminous tapered comet trail in 2D */
PhysSim.drawTrail2D = function (ctx, pts, hexColor, maxWidth = 3.0) {
  if (!pts || pts.length < 2) return;
  ctx.save();
  ctx.globalCompositeOperation = 'lighter';
  ctx.lineCap = 'round';
  const n = pts.length;
  const step = Math.max(1, Math.floor(n / 160));
  for (let i = step; i < n; i += step) {
    const frac = i / n;
    ctx.strokeStyle = hexColor;
    ctx.globalAlpha = Math.pow(frac, 1.7) * 0.88;
    ctx.lineWidth = Math.max(0.7, maxWidth * frac);
    ctx.beginPath();
    ctx.moveTo(pts[i - step][0], pts[i - step][1]);
    ctx.lineTo(pts[i][0], pts[i][1]);
    ctx.stroke();
  }
  ctx.restore();
};

/* 4th-order Runge-Kutta (RK4) integrator for arbitrary state vectors */
PhysSim.rk4 = function (y, dt, derivFn) {
  const n = y.length;
  const k1 = derivFn(y);
  const y2 = new Array(n);
  for (let i = 0; i < n; i++) y2[i] = y[i] + 0.5 * dt * k1[i];
  const k2 = derivFn(y2);
  const y3 = new Array(n);
  for (let i = 0; i < n; i++) y3[i] = y[i] + 0.5 * dt * k2[i];
  const k3 = derivFn(y3);
  const y4 = new Array(n);
  for (let i = 0; i < n; i++) y4[i] = y[i] + dt * k3[i];
  const k4 = derivFn(y4);
  const out = new Array(n);
  for (let i = 0; i < n; i++) out[i] = y[i] + (dt / 6) * (k1[i] + 2 * k2[i] + 2 * k3[i] + k4[i]);
  return out;
};

/* Normalized Discrete Fourier Magnitude Spectrum for live FFT graphs */
PhysSim.computeSpectrum = function (samples, sampleRate, maxBins = 40) {
  const N = samples.length;
  if (N < 8) return [];
  const mean = samples.reduce((a, b) => a + b, 0) / N;
  const bins = Math.min(maxBins, Math.floor(N / 2));
  const pts = [];
  for (let k = 0; k <= bins; k++) {
    let re = 0, im = 0;
    const freq = (k * sampleRate) / N;
    for (let n = 0; n < N; n++) {
      // Hann window suppresses spectral leakage
      const win = 0.5 * (1 - Math.cos((2 * Math.PI * n) / (N - 1)));
      const v = (samples[n] - mean) * win;
      const ang = (2 * Math.PI * k * n) / N;
      re += v * Math.cos(ang);
      im -= v * Math.sin(ang);
    }
    const mag = (2 / N) * Math.hypot(re, im);
    pts.push([freq, mag]);
  }
  return pts;
};

