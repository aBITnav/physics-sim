/*
 * Copyright (c) 2018-2026 eAbhiSoft — Abhinav Jha (aBITnav)
 * Licensed under the eAbhiSoft Public License v1.0 (EASL-1.0)
 * SPDX-License-Identifier: LicenseRef-EASL-1.0
 * https://eabhisoft.github.io/eAbhiSoft/license.html
 */

/* ==========================================================================
   Physics Sim — GPU-Accelerated WebGL GLSL Physics Shaders (60 FPS)
   5 Real-Time Shaders:
     1. 3D Volumetric Quantum Hydrogen Orbitals |psi_{n,l,m}|^2 (Raymarched)
     2. GPU Coherent Multi-Slit Wave Interference & Doppler Mach Field
     3. Relativistic Schwarzschild Black Hole & Gravitational Lensing
     4. Interactive Electrostatic Potential Contours & Flowing Field Lines
     5. Ideal Fluid Vorticity, Streamlines & Magnetic Dipole Flux
   ========================================================================== */
(() => {
  const VERT_SRC = `
    attribute vec2 a_pos;
    varying vec2 v_uv;
    void main() {
      v_uv = a_pos * 0.5 + 0.5;
      gl_Position = vec4(a_pos, 0.0, 1.0);
    }
  `;

  const SHADERS = [
    {
      id: 'sh-quantum',
      title: '3D Volumetric Quantum Hydrogen Orbitals',
      badge: 'WebGL Raymarch · Schrödinger |ψ|²',
      equation: 'ψₙ,ₗ,ₘ(r,θ,φ) = Rₙ,ₗ(r) · Yₗᵐ(θ,φ)',
      description: 'Real-time GPU volumetric raymarching of exact hydrogen atomic orbitals. Bright cyan/gold lobes indicate opposite wavefunction phase signs (+ψ vs −ψ) with nodal planes and radial shells.',
      hcvNote: 'Unlike Bohr’s flat circular tracks, the Schrödinger equation confines the electron into 3D standing probability clouds |ψ|². Nodes (dark planes/cones/spheres) are regions of exact zero probability density.',
      controls: [
        { key: 'orbital', label: 'Quantum State (n, l, m)', type: 'select', default: '2', options: [
          { value: '0', label: '1s  (n=1, l=0, m=0) — Spherical Ground' },
          { value: '1', label: '2p_z (n=2, l=1, m=0) — Dumbbell' },
          { value: '2', label: '3d_z² (n=3, l=2, m=0) — Doughnut + Lobes' },
          { value: '3', label: '3d_xz (n=3, l=2, m=±1) — Cloverleaf' },
          { value: '4', label: '4f_z³ (n=4, l=3, m=0) — Triple-Ring f-Orbital' },
        ]},
        { key: 'p1', label: 'Probability Gain', min: 0.4, max: 3.0, step: 0.05, default: 1.5, unit: '×' },
        { key: 'p2', label: 'Quantum Phase Speed', min: 0.0, max: 3.0, step: 0.1, default: 1.0, unit: 'ω' },
        { key: 'p3', label: 'Cross-Section Cut', min: 0.0, max: 1.0, step: 0.05, default: 0.0, unit: '' },
      ],
      frag: `
        precision highp float;
        varying vec2 v_uv;
        uniform vec2 u_res;
        uniform float u_time;
        uniform vec2 u_cam;
        uniform float u_zoom;
        uniform float u_mode;
        uniform float u_p1;
        uniform float u_p2;
        uniform float u_p3;

        float evalPsi(vec3 p, float mode) {
          float r = length(p);
          if (r < 0.001) return 0.0;
          float ct = p.y / r;
          float st = sqrt(max(0.0, 1.0 - ct * ct));
          float cp = p.x / max(0.001, length(p.xz));
          if (mode < 0.5) {
            // 1s
            return 2.4 * exp(-r * 1.45);
          } else if (mode < 1.5) {
            // 2p_z
            return 2.0 * r * exp(-r * 0.92) * ct;
          } else if (mode < 2.5) {
            // 3d_z^2
            return 0.72 * r * r * exp(-r * 0.72) * (3.0 * ct * ct - 1.0);
          } else if (mode < 3.5) {
            // 3d_xz
            return 1.35 * r * r * exp(-r * 0.72) * st * ct * cp;
          } else {
            // 4f_z^3
            return 0.32 * r * r * r * exp(-r * 0.58) * (5.0 * ct * ct * ct - 3.0 * ct);
          }
        }

        void main() {
          vec2 uv = (gl_FragCoord.xy - 0.5 * u_res) / min(u_res.x, u_res.y);
          float yaw = u_cam.x + u_time * 0.18 * u_p2;
          float pitch = clamp(u_cam.y, -1.25, 1.25);

          float dist = 7.4 / max(0.45, u_zoom);
          vec3 ro = vec3(
            dist * cos(pitch) * sin(yaw),
            dist * sin(pitch),
            dist * cos(pitch) * cos(yaw)
          );
          vec3 fwd = normalize(-ro);
          vec3 right = normalize(cross(fwd, vec3(0.0, 1.0, 0.0)));
          vec3 up = cross(right, fwd);
          vec3 rd = normalize(fwd * 1.45 + right * uv.x + up * uv.y);

          // Subtle obsidian backdrop & radial glow
          vec3 col = vec3(0.018, 0.030, 0.062) * (1.15 - 0.55 * length(uv));

          // Volumetric raymarch through bounding sphere r < 5.0
          float t = max(0.2, dist - 5.2);
          float tMax = dist + 5.2;
          vec3 accum = vec3(0.0);
          float phaseShift = u_time * 1.6 * u_p2;

          for (int i = 0; i < 64; i++) {
            vec3 p = ro + rd * t;
            float r = length(p);
            if (r < 4.4) {
              // Optional octant cross-section slice to reveal radial nodes
              if (!(u_p3 > 0.15 && p.x > 0.0 && p.z > 0.0 && p.y > (0.5 - u_p3) * 3.0)) {
                float psi = evalPsi(p, u_mode);
                float prob = psi * psi * u_p1;
                float shimmer = 0.85 + 0.15 * sin(r * 4.0 - phaseShift);
                // Positive lobe = Manim Cyan, Negative lobe = Manim Gold/Coral
                vec3 lobeCol = psi >= 0.0
                  ? mix(vec3(0.18, 0.62, 0.92), vec3(0.45, 0.95, 1.0), clamp(prob * 1.4, 0.0, 1.0))
                  : mix(vec3(0.95, 0.55, 0.18), vec3(1.0, 0.88, 0.32), clamp(prob * 1.4, 0.0, 1.0));
                accum += lobeCol * prob * shimmer * 0.068;
              }
            }
            t += 0.14;
            if (t > tMax) break;
          }

          // Glowing nucleus core
          float b = dot(ro, rd);
          float dCore = length(ro - rd * b);
          float nuc = exp(-dCore * dCore * 260.0);
          accum += vec3(1.0, 0.96, 0.88) * nuc * 1.4;

          // Tone map (ACES-inspired filmic curve)
          col += accum;
          col = col / (1.0 + col * 0.55);
          col = pow(col, vec3(0.92));
          gl_FragColor = vec4(col, 1.0);
        }
      `,
    },
    {
      id: 'sh-blackhole',
      title: 'Schwarzschild Black Hole & Gravitational Lensing',
      badge: 'WebGL Geodesics · General Relativity',
      equation: 'ds² = −(1 − rₛ/r)c²dt² + (1 − rₛ/r)⁻¹dr² + r²dΩ²',
      description: 'GPU geodesic ray-bending around a Schwarzschild black hole. Watch light bend around the photon sphere (r = 1.5 rₛ), forming an Einstein ring and lifting the rear half of the accretion disk above and below the shadow!',
      hcvNote: 'Even though photons have zero rest mass, they follow null geodesics in curved spacetime. At the photon sphere r = 1.5 rₛ, light can orbit the black hole in an unstable circle.',
      controls: [
        { key: 'p1', label: 'Schwarzschild Radius rₛ', min: 0.45, max: 1.45, step: 0.02, default: 0.95, unit: 'r₀' },
        { key: 'p2', label: 'Disk Spin & Doppler', min: 0.0, max: 3.0, step: 0.1, default: 1.4, unit: 'c' },
        { key: 'p3', label: 'Lensing Strength', min: 0.4, max: 2.2, step: 0.05, default: 1.25, unit: 'GM' },
      ],
      frag: `
        precision highp float;
        varying vec2 v_uv;
        uniform vec2 u_res;
        uniform float u_time;
        uniform vec2 u_cam;
        uniform float u_zoom;
        uniform float u_p1;
        uniform float u_p2;
        uniform float u_p3;

        float hash21(vec2 p) {
          p = fract(p * vec2(123.34, 456.21));
          p += dot(p, p + 45.32);
          return fract(p.x * p.y);
        }

        vec3 starfield(vec3 dir) {
          vec2 uv = vec2(atan(dir.z, dir.x) / 6.2831853 + 0.5, asin(clamp(dir.y, -1.0, 1.0)) / 3.1415926 + 0.5);
          vec2 gv = fract(uv * vec2(110.0, 55.0)) - 0.5;
          vec2 id = floor(uv * vec2(110.0, 55.0));
          float n = hash21(id);
          float star = smoothstep(0.08, 0.005, length(gv)) * step(0.91, n);
          vec3 tint = mix(vec3(0.65, 0.82, 1.0), vec3(1.0, 0.85, 0.65), fract(n * 31.7));
          float mw = exp(-pow((uv.y - 0.5 + 0.12 * sin(uv.x * 6.28)) * 5.0, 2.0)) * 0.08;
          return vec3(0.012, 0.02, 0.045) + tint * star * 1.4 + vec3(0.18, 0.28, 0.52) * mw;
        }

        void main() {
          vec2 uv = (gl_FragCoord.xy - 0.5 * u_res) / min(u_res.x, u_res.y);
          float yaw = u_cam.x + u_time * 0.1;
          float pitch = clamp(u_cam.y * 0.75 + 0.18, -1.1, 1.1);

          float dist = 10.6 / max(0.5, u_zoom);
          vec3 ro = vec3(
            dist * cos(pitch) * sin(yaw),
            dist * sin(pitch),
            dist * cos(pitch) * cos(yaw)
          );
          vec3 fwd = normalize(-ro);
          vec3 right = normalize(cross(fwd, vec3(0.0, 1.0, 0.0)));
          vec3 up = cross(right, fwd);
          vec3 rd = normalize(fwd * 1.5 + right * uv.x + up * uv.y);

          float rs = u_p1;
          vec3 p = ro;
          vec3 v = rd;
          vec3 glow = vec3(0.0);
          bool captured = false;

          // Geodesic deflection integrator: a = -1.5 * r_s * |L|^2 / r^5 * r_vec
          float dt = 0.13;
          for (int i = 0; i < 125; i++) {
            float r = length(p);
            if (r < rs * 1.01) {
              captured = true;
              break;
            }
            if (r > 22.0) break;

            vec3 prevP = p;
            vec3 L = cross(p, v);
            float h2 = dot(L, L);
            vec3 acc = -1.5 * rs * u_p3 * h2 * p / pow(r, 5.0);
            v = normalize(v + acc * dt);
            p += v * dt;

            // Photon ring halo near r = 1.5 * rs
            float pring = exp(-pow((r - 1.52 * rs) * 4.5, 2.0));
            glow += vec3(0.35, 0.78, 1.0) * pring * 0.018;

            // Accretion disk crossing (y = 0 plane)
            if (prevP.y * p.y <= 0.0) {
              float frac = abs(prevP.y) / max(0.0001, abs(prevP.y - p.y));
              vec3 hit = mix(prevP, p, frac);
              float hr = length(hit.xz);
              float inner = rs * 1.55;
              float outer = rs * 5.2;
              if (hr > inner && hr < outer) {
                float ang = atan(hit.z, hit.x);
                float spiral = 0.55 + 0.45 * sin(ang * 4.0 + hr * 5.5 - u_time * 2.2 * u_p2);
                float rings = 0.65 + 0.35 * sin(hr * 14.0 - u_time * 1.4 * u_p2);
                float radial = smoothstep(inner, inner + 0.45, hr) * smoothstep(outer, inner + 0.6, hr);
                // Relativistic Doppler beaming (approaching side brighter & bluer)
                vec3 velDir = normalize(vec3(-hit.z, 0.0, hit.x));
                float doppler = clamp(1.0 + 0.52 * u_p2 * dot(velDir, -v), 0.35, 2.2);
                vec3 diskCol = mix(vec3(0.98, 0.36, 0.14), vec3(1.0, 0.86, 0.42), radial * spiral);
                diskCol = mix(diskCol, vec3(0.45, 0.88, 1.0), clamp((doppler - 1.15) * 0.75, 0.0, 0.75));
                glow += diskCol * radial * rings * spiral * doppler * 0.72;
              }
            }
          }

          vec3 col = captured ? vec3(0.0) : starfield(v);
          col += glow;
          col = col / (1.0 + col * 0.5);
          gl_FragColor = vec4(col, 1.0);
        }
      `,
    },
    {
      id: 'sh-wave',
      title: 'GPU Coherent Wave Interference & Doppler Mach Field',
      badge: 'WebGL Wavefield · Superposition & Shocks',
      equation: 'Ψ(r,t) = Σ (A / √rᵢ) cos(krᵢ − ωt + φᵢ)',
      description: 'Per-pixel GPU superposition of coherent circular wavefronts. Switch between Young’s Double Slit, 5-Slit Diffraction Grating, Phased Array Beam Steering, and a Supersonic Doppler Mach Cone!',
      hcvNote: 'Watch the dark stationary hyperbolic nodal curves in YDSE where path difference Δr = (n + ½)λ holds forever—and notice how a phased array steers the main interference beam without moving a single physical slit!',
      controls: [
        { key: 'orbital', label: 'Wave Configuration', type: 'select', default: '0', options: [
          { value: '0', label: 'Young’s Double Slit (2 Coherent Sources)' },
          { value: '1', label: '5-Slit Diffraction Grating' },
          { value: '2', label: 'Phased Array Beam Steering (Δφ)' },
          { value: '3', label: 'Supersonic Doppler & Mach Cone (v > c)' },
        ]},
        { key: 'p1', label: 'Wavenumber k (2π/λ)', min: 6.0, max: 32.0, step: 0.5, default: 18.0, unit: 'rad/m' },
        { key: 'p2', label: 'Source Spacing d / Mach M', min: 0.2, max: 2.2, step: 0.05, default: 0.85, unit: '' },
        { key: 'p3', label: 'Phase Offset Δφ', min: -3.14, max: 3.14, step: 0.05, default: 0.0, unit: 'rad' },
      ],
      frag: `
        precision highp float;
        varying vec2 v_uv;
        uniform vec2 u_res;
        uniform float u_time;
        uniform float u_mode;
        uniform float u_p1;
        uniform float u_p2;
        uniform float u_p3;

        void main() {
          vec2 p = (gl_FragCoord.xy - 0.5 * u_res) / min(u_res.x, u_res.y) * 3.0;
          float k = u_p1;
          float w = u_time * 5.2;
          float psi = 0.0;
          float srcGlow = 0.0;

          if (u_mode < 0.5) {
            // Double Slit
            vec2 s1 = vec2(-0.8,  u_p2 * 0.55);
            vec2 s2 = vec2(-0.8, -u_p2 * 0.55);
            float r1 = length(p - s1) + 0.08;
            float r2 = length(p - s2) + 0.08;
            psi = (cos(k * r1 - w) / sqrt(r1) + cos(k * r2 - w + u_p3) / sqrt(r2)) * 0.42;
            srcGlow = exp(-r1 * r1 * 80.0) + exp(-r2 * r2 * 80.0);
          } else if (u_mode < 1.5) {
            // 5-Slit Grating
            for (int i = -2; i <= 2; i++) {
              vec2 s = vec2(-0.95, float(i) * u_p2 * 0.28);
              float r = length(p - s) + 0.08;
              psi += cos(k * r - w + float(i) * u_p3 * 0.4) / sqrt(r);
              srcGlow += exp(-r * r * 120.0);
            }
            psi *= 0.22;
          } else if (u_mode < 2.5) {
            // 6-Element Phased Array
            for (int i = 0; i < 6; i++) {
              float fi = float(i) - 2.5;
              vec2 s = vec2(-1.0, fi * u_p2 * 0.22);
              float r = length(p - s) + 0.08;
              psi += cos(k * r - w + fi * u_p3) / sqrt(r);
              srcGlow += exp(-r * r * 130.0);
            }
            psi *= 0.2;
          } else {
            // Doppler / Mach Cone: moving source emitting 18 wave pulses
            float mach = 0.35 + u_p2 * 0.95;
            float c = 0.72;
            float vs = mach * c;
            float cycle = 3.2;
            float tc = mod(u_time, cycle);
            vec2 curS = vec2(-1.3 + vs * tc, 0.0);
            srcGlow = exp(-dot(p - curS, p - curS) * 90.0);
            for (int i = 0; i < 20; i++) {
              float te = float(i) * (cycle / 20.0);
              if (tc > te) {
                vec2 emitP = vec2(-1.3 + vs * te, 0.0);
                float age = tc - te;
                float R = c * age;
                float d = abs(length(p - emitP) - R);
                float ring = exp(-d * d * 420.0) / (1.0 + age * 0.85);
                psi += ring * 0.85;
              }
            }
          }

          // Manim color mapping: cyan crests, coral troughs, obsidian nodal curves
          vec3 col = vec3(0.02, 0.032, 0.064);
          if (u_mode > 2.5) {
            col += mix(vec3(0.18, 0.68, 0.98), vec3(1.0, 0.84, 0.3), clamp(psi * 0.7, 0.0, 1.0)) * psi;
          } else {
            float pos = max(0.0, psi);
            float neg = max(0.0, -psi);
            col += vec3(0.24, 0.78, 0.96) * pow(pos, 1.15) * 1.15;
            col += vec3(0.98, 0.38, 0.34) * pow(neg, 1.15) * 1.05;
            // Subtle intensity caustic highlight on maxima
            col += vec3(1.0, 0.92, 0.55) * pow(abs(psi), 3.2) * 0.55;
          }
          col += vec3(1.0, 0.94, 0.68) * srcGlow * 1.4;

          // Subtle Manim grid overlay
          vec2 g = abs(fract(p * 1.5 - 0.5) - 0.5) / fwidth(p * 1.5);
          float grid = 1.0 - min(min(g.x, g.y), 1.0);
          col += vec3(0.45, 0.6, 0.85) * grid * 0.06;

          gl_FragColor = vec4(col / (1.0 + col * 0.35), 1.0);
        }
      `,
    },
    {
      id: 'sh-efield',
      title: 'Electrostatic Equipotential Contours & Flowing Field',
      badge: 'WebGL Field Shader · E = −∇V',
      equation: 'V(r) = Σ kqᵢ / |r − rᵢ|,   E = −∇V',
      description: 'GPU-evaluated scalar potential V(r) and vector field E(r) with glowing Manim equipotential isolines (always strictly orthogonal to the flowing field pulses). Drag across the canvas to move the test charge!',
      hcvNote: 'Notice how equipotential contours crowd tightly where |E| is strongest, and cross the dipole’s perpendicular bisector at V = 0 even though E ≠ 0 right along that line!',
      controls: [
        { key: 'orbital', label: 'Charge Topology', type: 'select', default: '0', options: [
          { value: '0', label: 'Electric Dipole (+q, −q)' },
          { value: '1', label: 'Linear Quadrupole (+q, −2q, +q)' },
          { value: '2', label: '2D Quadrupole Alternating Corners' },
          { value: '3', label: 'Interactive Dipole + Draggable Test Charge' },
        ]},
        { key: 'p1', label: 'Contour Density', min: 6.0, max: 30.0, step: 1.0, default: 16.0, unit: 'lines' },
        { key: 'p2', label: 'Charge Separation', min: 0.35, max: 1.35, step: 0.05, default: 0.78, unit: 'm' },
        { key: 'p3', label: 'Charge Ratio q₂/q₁', min: -2.0, max: 2.0, step: 0.1, default: -1.0, unit: '' },
      ],
      frag: `
        precision highp float;
        varying vec2 v_uv;
        uniform vec2 u_res;
        uniform float u_time;
        uniform vec2 u_mouse;
        uniform float u_mode;
        uniform float u_p1;
        uniform float u_p2;
        uniform float u_p3;

        void addCharge(vec2 p, vec2 c, float q, inout float V, inout vec2 E, inout float glow) {
          vec2 d = p - c;
          float r2 = dot(d, d) + 0.006;
          float r = sqrt(r2);
          V += q / r;
          E += q * d / (r2 * r);
          glow += exp(-r2 * 140.0) * (q > 0.0 ? 1.0 : -1.0);
        }

        void main() {
          vec2 p = (gl_FragCoord.xy - 0.5 * u_res) / min(u_res.x, u_res.y) * 2.8;
          float V = 0.0;
          vec2 E = vec2(0.0);
          float glow = 0.0;
          float a = u_p2;

          if (u_mode < 0.5) {
            addCharge(p, vec2(-a, 0.0), 1.0, V, E, glow);
            addCharge(p, vec2( a, 0.0), u_p3, V, E, glow);
          } else if (u_mode < 1.5) {
            addCharge(p, vec2(-a, 0.0), 1.0, V, E, glow);
            addCharge(p, vec2(0.0, 0.0), -2.0, V, E, glow);
            addCharge(p, vec2( a, 0.0), 1.0, V, E, glow);
          } else if (u_mode < 2.5) {
            addCharge(p, vec2(-a*0.75, -a*0.75),  1.0, V, E, glow);
            addCharge(p, vec2( a*0.75, -a*0.75), -1.0, V, E, glow);
            addCharge(p, vec2( a*0.75,  a*0.75),  1.0, V, E, glow);
            addCharge(p, vec2(-a*0.75,  a*0.75), -1.0, V, E, glow);
          } else {
            vec2 mPos = (u_mouse - 0.5) * 2.6;
            addCharge(p, vec2(-a, 0.0), 1.0, V, E, glow);
            addCharge(p, vec2( a, 0.0), -1.0, V, E, glow);
            addCharge(p, mPos, u_p3, V, E, glow);
          }

          float Emag = length(E);
          float angle = atan(E.y, E.x);

          // Equipotential isolines
          float contourPhase = V * u_p1 * 0.42;
          float iso = smoothstep(0.91, 0.995, abs(cos(contourPhase * 3.14159)));
          // Zero-potential highlight line (V = 0)
          float zeroV = exp(-V * V * 45.0);

          // Animated flux stream pulses orthogonal to equipotentials
          float stream = smoothstep(0.86, 0.99, abs(sin(angle * 8.0 + sin(V * 3.0)))) *
                         (0.45 + 0.55 * sin(V * 5.0 - u_time * 3.8));

          vec3 col = vec3(0.02, 0.032, 0.062);
          // Warm coral (+V) vs Cool cyan (-V) background potential tint
          col += mix(vec3(0.08, 0.24, 0.36), vec3(0.36, 0.14, 0.18), smoothstep(-1.4, 1.4, V)) *
                 clamp(log(1.0 + Emag) * 0.35, 0.0, 0.7);
          col += vec3(0.95, 0.80, 0.28) * iso * 0.62;
          col += vec3(0.38, 0.86, 0.98) * stream * clamp(Emag * 0.32, 0.08, 0.78);
          col += vec3(0.55, 0.95, 0.65) * zeroV * 0.35;

          // Charge spheres
          col += vec3(1.0, 0.42, 0.36) * max(0.0, glow) * 1.6;
          col += vec3(0.36, 0.82, 1.0) * max(0.0, -glow) * 1.6;

          gl_FragColor = vec4(col / (1.0 + col * 0.4), 1.0);
        }
      `,
    },
    {
      id: 'sh-vortex',
      title: 'Fluid Potential Flow, Vorticity & Magnus Effect',
      badge: 'WebGL Fluid Mechanics · Complex Potential',
      equation: 'w(z) = U(z + R²/z) + (iΓ / 2π) ln(z)',
      description: 'Real-time complex-potential fluid flow around a spinning cylinder (Kutta–Joukowski Magnus lift) or counter-rotating vortex pair. Watch the stagnation points migrate and asymmetric streamlines generate upward Bernoulli lift!',
      hcvNote: 'Adding circulation Γ speeds up fluid over the top of a spinning cylinder and slows it underneath. By Bernoulli’s equation P + ½ρv² = const, lower pressure above creates a net upward Magnus lift force F = ρUΓ!',
      controls: [
        { key: 'orbital', label: 'Flow Regime', type: 'select', default: '0', options: [
          { value: '0', label: 'Spinning Cylinder (Magnus Effect)' },
          { value: '1', label: 'Counter-Rotating Vortex Dipole' },
          { value: '2', label: 'Rankine Oval (Source + Sink in Stream)' },
        ]},
        { key: 'p1', label: 'Circulation Γ (Spin)', min: -4.0, max: 4.0, step: 0.1, default: 2.1, unit: 'm²/s' },
        { key: 'p2', label: 'Free-Stream Speed U', min: 0.4, max: 2.4, step: 0.05, default: 1.2, unit: 'm/s' },
        { key: 'p3', label: 'Cylinder Radius R', min: 0.3, max: 0.9, step: 0.02, default: 0.52, unit: 'm' },
      ],
      frag: `
        precision highp float;
        varying vec2 v_uv;
        uniform vec2 u_res;
        uniform float u_time;
        uniform float u_mode;
        uniform float u_p1;
        uniform float u_p2;
        uniform float u_p3;

        void main() {
          vec2 p = (gl_FragCoord.xy - 0.5 * u_res) / min(u_res.x, u_res.y) * 2.8;
          float U = u_p2;
          float R = u_p3;
          float G = u_p1;

          float phi = 0.0; // Velocity potential
          float psi = 0.0; // Stream function
          float speed = 0.0;
          bool insideBody = false;

          if (u_mode < 0.5) {
            float r2 = dot(p, p);
            float r = sqrt(max(0.0001, r2));
            if (r < R) insideBody = true;
            float R2 = R * R;
            phi = U * p.x * (1.0 + R2 / r2) - (G / 6.28318) * atan(p.y, p.x);
            psi = U * p.y * (1.0 - R2 / r2) + (G / 6.28318) * log(r / R);
            // Analytical velocity u - iv = dw/dz
            float c2 = (p.x * p.x - p.y * p.y) / (r2 * r2);
            float s2 = (2.0 * p.x * p.y) / (r2 * r2);
            float vx = U * (1.0 - R2 * c2) + (G / 6.28318) * p.y / r2;
            float vy = -U * R2 * s2 - (G / 6.28318) * p.x / r2;
            speed = length(vec2(vx, vy));
          } else if (u_mode < 1.5) {
            vec2 c1 = vec2(0.0,  R * 1.15);
            vec2 c2 = vec2(0.0, -R * 1.15);
            float r1 = length(p - c1) + 0.05;
            float r2 = length(p - c2) + 0.05;
            psi = (G / 4.0) * log(r1 / r2) + U * p.y * 0.35;
            phi = -(G / 4.0) * (atan(p.y - c1.y, p.x - c1.x) - atan(p.y - c2.y, p.x - c2.x)) + U * p.x * 0.35;
            speed = clamp(abs(G) * (0.25 / r1 + 0.25 / r2) + U * 0.35, 0.0, 4.0);
          } else {
            vec2 s1 = vec2(-R * 1.3, 0.0);
            vec2 s2 = vec2( R * 1.3, 0.0);
            float r1 = length(p - s1) + 0.06;
            float r2 = length(p - s2) + 0.06;
            float m = abs(G) * 0.35 + 0.4;
            psi = U * p.y + m * (atan(p.y, p.x - s1.x) - atan(p.y, p.x - s2.x));
            phi = U * p.x + m * log(r1 / r2);
            speed = clamp(U + m * (0.5 / r1 + 0.5 / r2), 0.0, 4.0);
          }

          vec3 col = vec3(0.02, 0.032, 0.065);
          if (insideBody) {
            // Spinning metallic cylinder with rotation spokes
            float ang = atan(p.y, p.x) + u_time * G * 1.1;
            float spoke = smoothstep(0.92, 0.99, abs(cos(ang * 3.0)));
            float rim = smoothstep(R - 0.04, R, length(p));
            col = vec3(0.08, 0.13, 0.22) + vec3(0.35, 0.78, 0.92) * (spoke * 0.35 + rim * 0.7);
          } else {
            // Bernoulli pressure color: high speed -> low pressure (cyan/gold), stagnation -> deep indigo
            float cp = clamp(speed / (U * 2.1 + 0.01), 0.0, 1.4);
            vec3 pressCol = mix(vec3(0.14, 0.16, 0.44), vec3(0.18, 0.72, 0.88), clamp(cp, 0.0, 1.0));
            pressCol = mix(pressCol, vec3(0.98, 0.76, 0.24), clamp((cp - 0.85) * 1.6, 0.0, 1.0));
            col += pressCol * 0.48;

            // Flowing streamlines (psi = const) animated along velocity potential phi
            float sLine = smoothstep(0.86, 0.99, abs(cos(psi * 11.0)));
            float advect = 0.55 + 0.45 * sin(phi * 5.0 - u_time * 4.2 * U);
            col += vec3(0.75, 0.95, 1.0) * sLine * advect * 0.85;

            // Faint equipotential orthogonal mesh
            float pLine = smoothstep(0.94, 0.995, abs(cos(phi * 7.0)));
            col += vec3(0.55, 0.45, 0.85) * pLine * 0.16;
          }

          gl_FragColor = vec4(col / (1.0 + col * 0.35), 1.0);
        }
      `,
    },
  ];

  // WebGL Compiler & Renderer Manager
  const glCache = new WeakMap();

  function compileShader(gl, type, src) {
    const sh = gl.createShader(type);
    gl.shaderSource(sh, src);
    gl.compileShader(sh);
    if (!gl.getShaderParameter(sh, gl.COMPILE_STATUS)) {
      console.error('GLSL compile error:', gl.getShaderInfoLog(sh));
      gl.deleteShader(sh);
      return null;
    }
    return sh;
  }

  function ensureGL(canvas) {
    let state = glCache.get(canvas);
    if (state) return state;
    const gl = canvas.getContext('webgl', { antialias: true, preserveDrawingBuffer: false })
            || canvas.getContext('experimental-webgl');
    if (!gl) return null;
    gl.getExtension('OES_standard_derivatives');
    const buf = gl.createBuffer();
    gl.bindBuffer(gl.ARRAY_BUFFER, buf);
    gl.bufferData(gl.ARRAY_BUFFER, new Float32Array([-1, -1, 1, -1, -1, 1, -1, 1, 1, -1, 1, 1]), gl.STATIC_DRAW);
    state = { gl, buf, programs: {} };
    glCache.set(canvas, state);
    return state;
  }

  function getProgram(state, shaderDef) {
    if (state.programs[shaderDef.id]) return state.programs[shaderDef.id];
    const { gl } = state;
    const vs = compileShader(gl, gl.VERTEX_SHADER, VERT_SRC);
    const fsHeader = shaderDef.frag.indexOf('fwidth') !== -1
      ? '#extension GL_OES_standard_derivatives : enable\n'
      : '';
    const fs = compileShader(gl, gl.FRAGMENT_SHADER, fsHeader + shaderDef.frag);
    if (!vs || !fs) return null;
    const prog = gl.createProgram();
    gl.attachShader(prog, vs);
    gl.attachShader(prog, fs);
    gl.linkProgram(prog);
    if (!gl.getProgramParameter(prog, gl.LINK_STATUS)) {
      console.error('GLSL link error:', gl.getProgramInfoLog(prog));
      return null;
    }
    const locs = {
      a_pos: gl.getAttribLocation(prog, 'a_pos'),
      u_res: gl.getUniformLocation(prog, 'u_res'),
      u_time: gl.getUniformLocation(prog, 'u_time'),
      u_cam: gl.getUniformLocation(prog, 'u_cam'),
      u_zoom: gl.getUniformLocation(prog, 'u_zoom'),
      u_mouse: gl.getUniformLocation(prog, 'u_mouse'),
      u_mode: gl.getUniformLocation(prog, 'u_mode'),
      u_p1: gl.getUniformLocation(prog, 'u_p1'),
      u_p2: gl.getUniformLocation(prog, 'u_p2'),
      u_p3: gl.getUniformLocation(prog, 'u_p3'),
    };
    state.programs[shaderDef.id] = { prog, locs };
    return state.programs[shaderDef.id];
  }

  window.PhysSim = window.PhysSim || {};
  PhysSim.shaders = SHADERS;
  PhysSim.renderWebGL = function (canvas, shaderDef, t, params, mouseNorm) {
    const state = ensureGL(canvas);
    if (!state) return false;
    const { gl, buf } = state;
    const dpr = Math.min(window.devicePixelRatio || 1, 2);
    const rect = canvas.getBoundingClientRect();
    const w = Math.max(300, Math.floor(rect.width * dpr));
    const h = Math.max(240, Math.floor(rect.height * dpr));
    if (canvas.width !== w || canvas.height !== h) {
      canvas.width = w;
      canvas.height = h;
    }
    gl.viewport(0, 0, w, h);

    const entry = getProgram(state, shaderDef);
    if (!entry) return false;
    const { prog, locs } = entry;
    gl.useProgram(prog);
    gl.bindBuffer(gl.ARRAY_BUFFER, buf);
    gl.enableVertexAttribArray(locs.a_pos);
    gl.vertexAttribPointer(locs.a_pos, 2, gl.FLOAT, false, 0, 0);

    if (locs.u_res) gl.uniform2f(locs.u_res, w, h);
    if (locs.u_time) gl.uniform1f(locs.u_time, t);
    if (locs.u_cam) gl.uniform2f(locs.u_cam, PhysSim.cam.yaw, PhysSim.cam.pitch);
    if (locs.u_zoom) gl.uniform1f(locs.u_zoom, PhysSim.cam.zoom || 1.0);
    if (locs.u_mouse) gl.uniform2f(locs.u_mouse, mouseNorm.x, mouseNorm.y);
    if (locs.u_mode) gl.uniform1f(locs.u_mode, parseFloat(params.orbital ?? 0));
    if (locs.u_p1) gl.uniform1f(locs.u_p1, parseFloat(params.p1 ?? 1));
    if (locs.u_p2) gl.uniform1f(locs.u_p2, parseFloat(params.p2 ?? 1));
    if (locs.u_p3) gl.uniform1f(locs.u_p3, parseFloat(params.p3 ?? 0));

    gl.drawArrays(gl.TRIANGLES, 0, 6);
    return true;
  };
})();
