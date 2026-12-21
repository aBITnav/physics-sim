# Physics Sim — Interactive 3D Visual Lab for Class 11 & 12 Physics

<p align="center">
  <a href="https://eabhisoft.github.io/physics-sim/">
    <img src="https://img.shields.io/badge/Launch%20Live%20Lab-GitHub%20Pages-58c4dd?style=for-the-badge&logo=githubpages&logoColor=050810" alt="Launch Live 3D Lab" />
  </a>
  <img src="https://img.shields.io/badge/WebGL%20Shaders-5%20GPU%20GLSL%20Sims-9a72ac?style=for-the-badge" alt="WebGL Shaders" />
  <img src="https://img.shields.io/badge/Top%20100%20Irodov-Solutions%20%2B%20Visualizers-f0c419?style=for-the-badge" alt="Top 100 Irodov" />
  <img src="https://img.shields.io/badge/Chaos%20%26%20Curriculum-32%20Interactive%20Sims-83c167?style=for-the-badge" alt="32 Sims" />
</p>

> **Live Interactive Laboratory:** **[https://eabhisoft.github.io/physics-sim/](https://eabhisoft.github.io/physics-sim/)**
>
> *5 Focused, Uncluttered Modes: **✨ WebGL GPU Shaders** · **⚡ Advanced & Chaos (RK4)** · **🏆 Top 100 I.E. Irodov** · **🎯 Interactive Quiz Arena** · **🔬 26-Chapter 3D Lab***

---

## Five Focused Interactive Modes

1. **✨ GPU-Accelerated WebGL GLSL Shaders ([Launch →](https://eabhisoft.github.io/physics-sim/#sh-quantum))**
   - **3D Raymarched Quantum Hydrogen Orbitals** ($|\psi_{n,l,m}(r,\theta,\phi)|^2$ for $1s, 2p_z, 3d_{z^2}, 3d_{xz}, 4f_{z^3}$ with phase coloring & cross-section slicing)
   - **Schwarzschild Black Hole & Gravitational Lensing** (real-time geodesic light bending, photon sphere $r = 1.5 r_s$, Einstein ring & Doppler-beamed accretion disk)
   - **GPU Coherent Wave Interference & Mach Cone** (YDSE, 5-slit grating, 6-element phased array beam steering, and supersonic Doppler shockwaves)
   - **Electrostatic Equipotential Contours & Flowing Field Lines** (interactive draggable charge with orthogonal glowing isolines)
   - **Complex-Potential Fluid Vorticity & Magnus Effect** (spinning cylinder Kutta–Joukowski lift, vortex dipole & Rankine oval)

2. **⚡ Advanced Physics, Chaos & Nonlinear Dynamics ([Launch →](https://eabhisoft.github.io/physics-sim/#adv-01))**
   - **Double Pendulum Chaos & Twin Lyapunov Divergence** (RK4 solver, dual near-identical twins $\Delta\theta_0 = 0.002\text{ rad}$, additive comet trails + $(\theta_2, \omega_2)$ Phase-Space Portrait)
   - **3-Body Gravitational Choreography in 3D** (Chenciner–Montgomery Figure-8, Equilateral Dance & Chaotic Slingshot + live $K, U, E$ energy conservation plot)
   - **3D Coupled Oscillators, Normal Modes & Live FFT Spectrum** (real-time discrete Fourier transform exposing exact eigenfrequencies $f_1, f_2, f_3$)
   - **Relativistic Crossed $\vec{E} \times \vec{B}$ Cycloid Drift** (relativistic RK4 Lorentz integrator + live Lorentz factor $\gamma(t)$ & drift velocity plot)
   - **Calculus of Variations: Brachistochrone vs. Tautochrone Race (3D)** (cycloid beats straight line & arc; tautochrone simultaneous arrival from 3 heights)
   - **Driven Nonlinear Duffing Oscillator & Fractal Poincaré Section** (3D phase-time torus + live stroboscopic Poincaré strange attractor!)

3. **🏆 Top 100 Iconic I.E. Irodov Problems — Solutions & Visualizers ([Launch →](https://eabhisoft.github.io/physics-sim/#irodov-1) | [Markdown Handbook](docs/irodov-top-100.md))**
   - **All 100 hand-picked classic problems** spanning all 6 parts of I.E. Irodov (32 Mechanics · 16 Thermodynamics · 22 Electrodynamics · 12 Oscillations & Waves · 10 Optics · 8 Atomic & Nuclear).
   - Every single problem features its **problem statement**, **"The Irodov Trick"**, **step-by-step analytical derivation**, **closed-form answer**, AND a **dedicated live animated visualizer** with interactive slider control!

4. **🎯 Interactive H.C. Verma & Irodov Quiz Arena ([Launch →](https://eabhisoft.github.io/physics-sim/#quiz))**
   - 32 sharp conceptual, H.C. Verma Trap, and Irodov Olympiad questions with live score/streak tracking, instant intuition breakdowns, and one-click *"Test in 3D Lab →"* jumps.

5. **🔬 26-Chapter Class 11 & 12 3D Lab ([Launch →](https://eabhisoft.github.io/physics-sim/#ch-01))**
   - Smooth inertia-damped 3D orbit camera with scroll zoom, optional turntable auto-orbit, and a clean tabbed inspector (`Parameters & Telemetry` | `H.C. Verma Notes` | `Quick Concept Check`).

---

## Why This Exists

Too often, high-school and JEE/Olympiad physics is reduced to memorizing disconnected formulas. Two traditions cure that permanently:
1. **Prof. H.C. Verma (*Concepts of Physics, Vols. 1 & 2*)** — insisting on *physical intuition first*, rigorous free-body / frame discipline, and confronting subtle conceptual paradoxes before touching a single equation.
2. **3Blue1Brown (Grant Sanderson / Manim)** — letting geometry, live vector fields, phase-space portraits, and synchronized curves make abstract equations *impossible to unsee*.

**`physics-sim`** merges both across **all 26 chapters of Class 11 & Class 12 Physics**, organized cleanly into **4 curriculum sections**. Every chapter pairs:
- **Interactive 3D Perspective Simulation** (click-and-drag 3D orbit camera built from scratch on pure HTML5 Canvas — zero external frameworks, instant load).
- **Synchronized Real-Time Analytical Graph** (Manim-inspired obsidian dark palette `#050810` with luminous cyan `#58c4dd`, gold `#f0c419`, coral `#fc6255`, emerald `#83c167`, and violet `#9a72ac`).
- **Live Sliders, Presets & Telemetry Strip** (Play/Pause, Slow-Mo, Reset, keyboard navigation, URL hash deep-links `#ch-01` through `#ch-26`).
- **H.C. Verma Intuition & Conceptual Trap Cards** built directly into every simulation panel and expanded in the [`docs/`](docs/) reference chapters.

---

## Architecture Overview

```mermaid
flowchart LR
    A["index.html + styles.css<br/>3Blue1Brown Dark Obsidian UI"] --> B["js/app.js<br/>Chapter Router, #hash Deep-Links,<br/>3D Drag Orbit & RAF Loop"]
    B --> C["js/engine.js<br/>HiDPI 2D Manim Plotter +<br/>Custom 3D Perspective Camera"]
    C --> S1["js/sec1_mechanics.js<br/>Ch 01–08: Mechanics"]
    C --> S2["js/sec2_thermal_waves.js<br/>Ch 09–13: Thermal, SHM & Waves"]
    C --> S3["js/sec3_electromagnetism.js<br/>Ch 14–20: Electromagnetism"]
    C --> S4["js/sec4_optics_modern.js<br/>Ch 21–26: Optics & Modern Physics"]
```

---

## Complete Curriculum Summary (H.C. Verma Style)

Each section below summarizes the **core physical principle**, **key fundamental equation**, and **classic H.C. Verma conceptual trap** for every chapter, with one-click deep-links to both the **Live 3D Sim** and the **Detailed Section Guide**.

---

### Section I — Class 11 Mechanics (Chapters 01–08)
> Deep-dive notes, derivations & conceptual traps: **[`docs/section-1-mechanics.md`](docs/section-1-mechanics.md)**

| Ch | Chapter & Live 3D Sim | 3D Visualization + Synced Graph | Key Fundamental Principle & Equations | H.C. Verma Conceptual Trap |
| :-: | :--- | :--- | :--- | :--- |
| **01** | [**Units, Dimensions & Error Propagation**](https://eabhisoft.github.io/physics-sim/#ch-01) | 3D uncertainty cuboid shell + Worst-Case vs. RMS error bell curve | $\dfrac{\Delta Z_{\max}}{Z} = \sum \|p_i\|\dfrac{\Delta x_i}{x_i}$, $\quad \dfrac{\Delta Z_{\text{rms}}}{Z} = \sqrt{\sum \left(p_i\frac{\Delta x_i}{x_i}\right)^2}$ | Dimensionally valid $\neq$ physically valid; subtracting nearly equal numbers explodes relative error because absolute errors still *add*. |
| **02** | [**Kinematics: 3D Projectile & Air Drag**](https://eabhisoft.github.io/physics-sim/#ch-02) | 3D parabolic vs. quadratic drag + crosswind trajectory; $v_x, v_y, v_z(t)$ | $\dfrac{d\vec{v}}{dt} = \vec{g} - \dfrac{k}{m}\|\vec{v}_{\text{rel}}\|\vec{v}_{\text{rel}}$; vacuum $R = \dfrac{v_0^2\sin 2\theta}{g}$ | At the apex, $v_y = 0$ but $\vec{a} = -g\hat{j} \neq \vec{0}$. Viewed from one projectile, another always moves in a **straight line**. |
| **03** | [**Laws of Motion & Friction (FBD)**](https://eabhisoft.github.io/physics-sim/#ch-03) | 3D inclined wedge, live FBD vectors & static→kinetic friction drop graph | $f_s \le \mu_s N$ (self-adjusting), $f_k = \mu_k N$; slides when $\tan\theta > \mu_s$ | Friction does **not** oppose motion—it opposes *relative slipping* at contact. Walking forward relies on static friction pointing forward! |
| **04** | [**Work, Energy & Potential Wells**](https://eabhisoft.github.io/physics-sim/#ch-04) | 3D double-well energy surface $U(x)$ + phase-space portrait $(x, p)$ | $W_{\text{all}} = \Delta K$, $\quad F_x = -\dfrac{dU}{dx}$, $\quad E = \dfrac{p^2}{2m} + U(x)$ | Work & $K$ depend on reference frame, yet $W_{\text{all}} = \Delta K$ holds in every inertial frame. $U$ belongs to the *system*, not one particle. |
| **05** | [**Centre of Mass & Collisions**](https://eabhisoft.github.io/physics-sim/#ch-05) | 3D collision chamber, constant-velocity COM trail & $K$ vs. $\|\vec{P}\|$ | $\vec{F}_{\text{ext}} = M\vec{A}_{\text{cm}}$, $\quad \Delta K_{\text{loss}} = \frac{1}{2}\mu v_{\text{rel}}^2(1 - e^2)$ | Internal forces cannot change $\vec{P}_{\text{sys}}$, but they *can* change kinetic energy $K$ (explosions increase $K$; inelastic hits dissipate $K$). |
| **06** | [**Rotational Mechanics: Rolling Race**](https://eabhisoft.github.io/physics-sim/#ch-06) | 3D incline race: Solid Sphere vs. Disc vs. Ring + energy split | $a_{\text{cm}} = \dfrac{g\sin\theta}{1 + \beta}$ where $\beta = \dfrac{I_{\text{cm}}}{mR^2}$ ($\frac{2}{5} < \frac{1}{2} < 1$) | Solid sphere beats ring regardless of mass or radius! Pure rolling static friction does **zero work** and points *up* the incline both descending and ascending. |
| **07** | [**Gravitation & Kepler Orbital Mechanics**](https://eabhisoft.github.io/physics-sim/#ch-07) | 3D inclined orbit, equal-area sweep wedge & energy vs. $r$ | $\dfrac{dA}{dt} = \dfrac{L}{2m} = \text{const}$, $\quad E = -\dfrac{GMm}{2a}$, $\quad v_{\text{esc}} = \sqrt{2}\,v_{\text{orb}}$ | Atmospheric drag causes a satellite to lose total energy $E$, drop to a smaller radius $a$, and move **faster** ($K = -E$)! |
| **08** | [**Fluid Mechanics: Bernoulli & Torricelli Jet**](https://eabhisoft.github.io/physics-sim/#ch-08) | 3D tank, parabolic efflux jet & range symmetry $R(h)$ | $P + \frac{1}{2}\rho v^2 + \rho g y = \text{const}$, $\quad v = \sqrt{2gh}$, $\quad R = 2\sqrt{h(H-h)}$ | Holes at depths $h$ and $H - h$ hit the same range ($R_{\max} = H$ at $h = H/2$). In free fall ($g_{\text{eff}} = 0$), buoyancy vanishes completely. |

---

### Section II — Class 11 Thermal Physics, SHM & Waves (Chapters 09–13)
> Deep-dive notes, derivations & conceptual traps: **[`docs/section-2-thermal-waves.md`](docs/section-2-thermal-waves.md)**

| Ch | Chapter & Live 3D Sim | 3D Visualization + Synced Graph | Key Fundamental Principle & Equations | H.C. Verma Conceptual Trap |
| :-: | :--- | :--- | :--- | :--- |
| **09** | [**Thermal Properties & Phase Transitions**](https://eabhisoft.github.io/physics-sim/#ch-09) | 3D vibrating lattice (solid→liquid→gas) + $T(Q)$ latent-heat plateaus | $Q = mc\Delta T$ (raises $K_{\text{avg}}$), $\quad Q = mL$ (breaks bonds at const $T$) | Heating a metal plate with a hole makes the hole **expand**, not shrink. Steam at $100^\circ\text{C}$ burns far worse than boiling water due to $L_v$. |
| **10** | [**Kinetic Theory of Gases (Maxwell-Boltzmann)**](https://eabhisoft.github.io/physics-sim/#ch-10) | 3D elastic gas box + Maxwell-Boltzmann speed curve $f(v)$ | $P = \frac{1}{3}\rho v_{\text{rms}}^2$, $\quad v_p < v_{\text{avg}} < v_{\text{rms}} = \sqrt{\dfrac{3RT}{M}}$ | Ideal-gas internal energy $U = \frac{f}{2}nRT$ depends *strictly* on $T$—never on $P$, $V$, or the path taken. |
| **11** | [**Thermodynamics: Carnot Cycle & $P$-$V$ Work**](https://eabhisoft.github.io/physics-sim/#ch-11) | 3D piston-cylinder + shaded reversible Carnot $P$-$V$ loop | $dQ = dU + P\,dV$, $\quad PV^\gamma = \text{const}$, $\quad \eta_{\text{Carnot}} = 1 - \dfrac{T_C}{T_H}$ | Adiabats are steeper than isotherms by factor $\gamma$. Free expansion into vacuum has $\Delta T = 0$, yet is **irreversible** and not a quasi-static isotherm. |
| **12** | [**Oscillations: SHM, Phasor Helix & Damping**](https://eabhisoft.github.io/physics-sim/#ch-12) | 3D rotating phasor helix projected onto damped $x(t)$ & energy plot | $\ddot{x} + 2\gamma\dot{x} + \omega_0^2 x = 0$, $\quad \omega_d = \sqrt{\omega_0^2 - \gamma^2}$ | Kinetic and potential energy oscillate at **$2f$**, not $f$. Damping lowers oscillation frequency ($\omega_d < \omega_0$). |
| **13** | [**Waves: Superposition, Beats & Doppler**](https://eabhisoft.github.io/physics-sim/#ch-13) | 3D standing waves, beat envelopes & Doppler wavefronts / Mach cone | $y = 2A\sin(kx)\cos(\omega t)$, $\quad f_{\text{beat}} = \|f_1 - f_2\|$, $\quad f' = f\dfrac{v \pm v_o}{v \mp v_s}$ | Particle speed $\frac{\partial y}{\partial t} \neq$ wave speed $\sqrt{T/\mu}$. Beat frequency is $\|f_1 - f_2\|$ (not half) because intensity sees both $\pm 1$ envelope peaks. |

---

### Section III — Class 12 Electromagnetism (Chapters 14–20)
> Deep-dive notes, derivations & conceptual traps: **[`docs/section-3-electromagnetism.md`](docs/section-3-electromagnetism.md)**

| Ch | Chapter & Live 3D Sim | 3D Visualization + Synced Graph | Key Fundamental Principle & Equations | H.C. Verma Conceptual Trap |
| :-: | :--- | :--- | :--- | :--- |
| **14** | [**Electrostatics: 3D Dipole Field & Potential**](https://eabhisoft.github.io/physics-sim/#ch-14) | 3D multi-plane dipole streamlines + axial $V(x)$ and $E_x(x)$ | $\vec{E} = -\nabla V$, $\quad \oint \vec{E}\cdot d\vec{A} = \dfrac{Q_{\text{enc}}}{\varepsilon_0}$, $\quad E_{\text{dip}} \propto \dfrac{1}{r^3}$ | $E = 0 \not\Rightarrow V = 0$ (inside charged shell), and $V = 0 \not\Rightarrow E = 0$ (dipole equatorial plane)! |
| **15** | [**Capacitors, Dielectrics & RC Transients**](https://eabhisoft.github.io/physics-sim/#ch-15) | 3D parallel plates, sliding dielectric slab & $q(t), i(t)$ curves | $C(x) = \dfrac{\varepsilon_0 A}{d}\left[1 + (\kappa - 1)\dfrac{x}{L}\right]$, $\quad q(t) = C\mathcal{E}(1 - e^{-t/RC})$ | Charging through *any* resistor $R$ always dissipates **50%** of the battery's work as heat, independent of $R$. |
| **16** | [**Current Electricity: Drift & Max Power**](https://eabhisoft.github.io/physics-sim/#ch-16) | 3D conductor lattice with drifting electrons + $P_{\text{load}}(R)$ curve | $I = neAv_d$, $\quad P_{\text{load}} = \dfrac{\mathcal{E}^2 R}{(R+r)^2}$ peaks at $R = r$ | Electrons drift at $\sim 0.1\text{ mm/s}$, yet the E-field signal travels near $c$. Max power ($R=r$) gives only **50% efficiency**! |
| **17** | [**Magnetism: 3D Helical Lorentz Force**](https://eabhisoft.github.io/physics-sim/#ch-17) | 3D cyclotron helix in uniform $\vec{B}$ + $r(B)$ & pitch graph | $\vec{F} = q(\vec{v}\times\vec{B})$, $\quad R = \dfrac{mv_\perp}{\|q\|B}$, $\quad T = \dfrac{2\pi m}{\|q\|B}$ | Static $\vec{B}$ does **zero work** on a free charge; cyclotron period $T$ is completely independent of speed $v$ and radius $R$! |
| **18** | [**Electromagnetic Induction (Faraday & Lenz)**](https://eabhisoft.github.io/physics-sim/#ch-18) | 3D helical solenoid, oscillating magnet & $\Phi(t)$ vs. $\mathcal{E}(t)$ | $\mathcal{E} = -N\dfrac{d\Phi_B}{dt} = \oint \vec{E}_{\text{ind}}\cdot d\vec{l}$ | Induced $\vec{E}_{\text{ind}}$ is **non-conservative** ($\oint \vec{E}\cdot d\vec{l} \neq 0$)—potential $V$ does not exist! Lenz's Law is energy conservation. |
| **19** | [**Alternating Current & LCR Resonance**](https://eabhisoft.github.io/physics-sim/#ch-19) | 3D rotating phasors + trailing waves & resonance $I(\omega)$ curve | $Z = \sqrt{R^2 + (X_L - X_C)^2}$, $\quad \omega_0 = \dfrac{1}{\sqrt{LC}}$, $\quad P = V_{\text{rms}}I_{\text{rms}}\cos\phi$ | At high-$Q$ resonance, $V_L = V_C = Q\,V_{\text{src}}$ can vastly exceed the source voltage—because $V_L$ and $V_C$ are $180^\circ$ out of phase! |
| **20** | [**Electromagnetic Waves (3D $\vec{E} \perp \vec{B}$)**](https://eabhisoft.github.io/physics-sim/#ch-20) | 3D orthogonal $\vec{E} \perp \vec{B}$ (linear & circular) + Poynting flux | $c = \dfrac{1}{\sqrt{\mu_0\varepsilon_0}} = \dfrac{E_0}{B_0}$, $\quad \vec{S} = \dfrac{1}{\mu_0}(\vec{E}\times\vec{B})$, $\quad u_E = u_B$ | In a travelling EM wave, $\vec{E}$ and $\vec{B}$ are **in phase** (not $90^\circ$ out of phase) and carry strictly **equal** energy densities! |

---

### Section IV — Class 12 Optics & Modern Physics (Chapters 21–26)
> Deep-dive notes, derivations & conceptual traps: **[`docs/section-4-optics-modern.md`](docs/section-4-optics-modern.md)**

| Ch | Chapter & Live 3D Sim | 3D Visualization + Synced Graph | Key Fundamental Principle & Equations | H.C. Verma Conceptual Trap |
| :-: | :--- | :--- | :--- | :--- |
| **21** | [**Ray Optics: 3D Thin Lens Ray Tracer**](https://eabhisoft.github.io/physics-sim/#ch-21) | 3D optical bench, principal rays & $v(u)$ rectangular hyperbola | $\dfrac{1}{v} - \dfrac{1}{u} = \dfrac{1}{f}$, $\quad m = \dfrac{v}{u}$, $\quad \dfrac{1}{f} = \left(\dfrac{n_l}{n_m}-1\right)\left(\dfrac{1}{R_1}-\dfrac{1}{R_2}\right)$ | Blocking half a lens does **not** chop the image in half—it keeps the *full* image intact at half brightness! |
| **22** | [**Wave Optics: 3D Young's Double Slit (YDSE)**](https://eabhisoft.github.io/physics-sim/#ch-22) | 3D coherent wavefront surface, true RGB spectral fringes & $\text{sinc}^2$ | $\beta = \dfrac{\lambda D}{d}$, $\quad I(\theta) = 4I_0\cos^2\!\left(\dfrac{\pi d\sin\theta}{\lambda}\right)\text{sinc}^2\!\left(\dfrac{\pi a\sin\theta}{\lambda}\right)$ | Destructive interference does **not** destroy energy—it redistributes energy from dark bands ($0$) into bright bands ($4I_0$). |
| **23** | [**Dual Nature: Photoelectric Effect**](https://eabhisoft.github.io/physics-sim/#ch-23) | 3D vacuum phototube, photon/electron stream & Einstein $K_{\max}(\nu)$ | $K_{\max} = eV_0 = h\nu - \phi_0$, $\quad \lambda_{\text{dB}} = \dfrac{h}{p}$ | Increasing intensity at fixed $\nu > \nu_0$ increases photocurrent, **never** stopping potential $V_0$ or $K_{\max}$! |
| **24** | [**Atoms: 3D Bohr Model & Spectral Lines**](https://eabhisoft.github.io/physics-sim/#ch-24) | 3D tilted Bohr shells, photon emission & hydrogen energy ladder | $L = n\hbar$, $\quad r_n \propto \dfrac{n^2}{Z}$, $\quad E_n = -13.6\dfrac{Z^2}{n^2}\text{ eV}$ | Cool hydrogen gas absorbs only the UV **Lyman series** (since atoms sit in $n = 1$), not the visible Balmer lines! |
| **25** | [**Nuclei & Radioactive Decay Law**](https://eabhisoft.github.io/physics-sim/#ch-25) | 3D $5\times 5\times 5$ stochastic nuclear lattice + $N(t) = N_0 e^{-\lambda t}$ | $N(t) = N_0 e^{-\lambda t}$, $\quad T_{1/2} = \dfrac{\ln 2}{\lambda}$, $\quad \tau = \dfrac{1}{\lambda} = 1.443\,T_{1/2}$ | Radioactivity is memoryless; after $2T_{1/2}$, $25\%$ still remains (not $0\%$). Mean life $\tau$ is always *longer* than half-life $T_{1/2}$. |
| **26** | [**Semiconductors: p-n Junction & Diode $I$-$V$**](https://eabhisoft.github.io/physics-sim/#ch-26) | 3D P/depletion/N crystal with live depletion width + Shockley $I$-$V$ | $W(V) = W_0\sqrt{1 - V/V_{\text{bi}}}$, $\quad I = I_s\left(e^{eV/\eta k_B T} - 1\right)$ | The $0.7\text{ V}$ barrier potential cannot drive current in an external wire—metal-semiconductor contact potentials cancel it around the loop! |

---

## 10 Classic H.C. Verma Conceptual Paradoxes (Try Them in the Lab!)

1. **The Pure Rolling Friction Paradox ([`#ch-06`](https://eabhisoft.github.io/physics-sim/#ch-06)):** Why does static friction on a rough ramp conserve mechanical energy *and* point uphill whether the sphere rolls down or rolls up?
2. **The Faster-Under-Drag Satellite ([`#ch-07`](https://eabhisoft.github.io/physics-sim/#ch-07)):** Why does upper-atmosphere air drag *speed up* a low-Earth-orbit satellite?
3. **The 50% Capacitor Heat Tax ([`#ch-15`](https://eabhisoft.github.io/physics-sim/#ch-15)):** Why does charging an uncharged capacitor from a DC battery *always* turn half the battery's energy into heat, even if you shrink the resistor $R$ a thousandfold?
4. **The Snail-Speed Electron vs. Instant Lightbulb ([`#ch-16`](https://eabhisoft.github.io/physics-sim/#ch-16)):** If electrons drift slower than a snail ($v_d \approx 0.1\text{ mm/s}$), why does a lamp across the room turn on instantly?
5. **The Zero-Potential Non-Zero-Field Plane ([`#ch-14`](https://eabhisoft.github.io/physics-sim/#ch-14)):** How can $V = 0$ everywhere on a dipole's equatorial plane while $\vec{E} \neq \vec{0}$?
6. **The Voltage Multiplier Inside Series LCR ([`#ch-19`](https://eabhisoft.github.io/physics-sim/#ch-19)):** How can a $10\text{ V}$ AC generator produce $100\text{ V}$ across the inductor and $100\text{ V}$ across the capacitor simultaneously without violating Kirchhoff's Voltage Law?
7. **The Half-Covered Lens Myth ([`#ch-21`](https://eabhisoft.github.io/physics-sim/#ch-21)):** Why does taping black cardboard over the bottom half of a convex lens leave the entire image intact?
8. **The Missing-Energy Myth in YDSE ([`#ch-22`](https://eabhisoft.github.io/physics-sim/#ch-22)):** Where does the energy go at a dark interference fringe?
9. **The Non-Conservative Induced Electric Field ([`#ch-18`](https://eabhisoft.github.io/physics-sim/#ch-18)):** Why can two identical voltmeters connected to the exact same two points around a changing magnetic solenoid read *different* voltages?
10. **The Unbiased Diode Perpetual-Motion Trap ([`#ch-26`](https://eabhisoft.github.io/physics-sim/#ch-26)):** If a silicon p-n junction has a $0.7\text{ V}$ built-in barrier, why doesn't shorting its leads with a copper wire produce free endless current?

---

## Controls & Running Locally

No build step, no `npm install`, no bundler—pure standards-compliant HTML5, CSS3, and ES6 Canvas.

```bash
git clone https://github.com/eAbhiSoft/physics-sim.git
cd physics-sim
python3 -m http.server 8000
# Open http://localhost:8000
```

### Interactive Controls
| Action | Control |
| :--- | :--- |
| **Orbit 3D Camera** | Click and drag anywhere on the 3D Simulation Canvas |
| **Play / Pause** | `Space` or Play button |
| **Reset Simulation & Camera** | `R` or Reset button |
| **Previous / Next Chapter** | `←` / `→` arrow keys |
| **Direct Chapter Link** | Append `#ch-01` through `#ch-26` to the URL |

---

## Repository Structure

```text
physics-sim/
├── index.html                        # Clean 5-mode responsive workspace
├── styles.css                        # 3Blue1Brown obsidian dark theme & tabbed inspectors
├── js/
│   ├── engine.js                     # HiDPI 2D Manim plotter + 3D inertia camera + RK4 + FFT
│   ├── webgl_shaders.js              # 5 GPU GLSL shaders (Quantum, Black Hole, Waves, E-Field, Fluid)
│   ├── sec1_mechanics.js             # Section I: Class 11 Mechanics (Ch 01–08)
│   ├── sec2_thermal_waves.js         # Section II: Class 11 Thermal, SHM & Waves (Ch 09–13)
│   ├── sec3_electromagnetism.js      # Section III: Class 12 Electromagnetism (Ch 14–20)
│   ├── sec4_optics_modern.js         # Section IV: Class 12 Optics & Modern Physics (Ch 21–26)
│   ├── sec5_advanced.js              # 6 RK4 Chaos & Nonlinear Sims (Double Pendulum, 3-Body, FFT, Duffing)
│   ├── irodov_data.js                # Top 100 iconic I.E. Irodov problems, tricks & derivations
│   ├── irodov_viz.js                 # 15 parametric interactive visualizers covering all 100 Irodov problems
│   ├── quiz_data.js                  # 32 H.C. Verma & Irodov conceptual quiz questions
│   └── app.js                        # Unified 5-mode controller, orbit inertia & hash router
├── docs/
│   ├── irodov-top-100.md             # Complete Top 100 I.E. Irodov handbook & deep-links
│   ├── section-1-mechanics.md        # H.C. Verma deep-dive guide: Section I
│   ├── section-2-thermal-waves.md    # H.C. Verma deep-dive guide: Section II
│   ├── section-3-electromagnetism.md # H.C. Verma deep-dive guide: Section III
│   └── section-4-optics-modern.md    # H.C. Verma deep-dive guide: Section IV
├── LICENSE                           # eAbhiSoft Public License v1.0 (EASL-1.0)
└── README.md                         # Master overview & H.C. Verma curriculum guide
```

---

## License & Copyright

[![License: eAbhiSoft EASL-1.0](https://img.shields.io/badge/License-eAbhiSoft_EASL--1.0-6366f1?style=flat-square)](https://eabhisoft.github.io/eAbhiSoft/license.html)

**Copyright © 2018–2026 [eAbhiSoft](https://eabhisoft.github.io/eAbhiSoft/) — Founded by [Abhinav Jha (`aBITnav`)](https://github.com/aBITnav)**

This project is an official artifact under the **eAbhiSoft** umbrella, licensed under the **[eAbhiSoft Public License v1.0 (`EASL-1.0`)](LICENSE)** (`LicenseRef-EASL-1.0`) — see [COPYRIGHT.md](COPYRIGHT.md), [NOTICE](NOTICE), and the [Interactive License Portal](https://eabhisoft.github.io/eAbhiSoft/license.html).
