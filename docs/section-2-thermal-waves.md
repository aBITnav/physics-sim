# Section II — Class 11 Thermal Physics, SHM & Waves (Chapters 09–13)

> *"Temperature is not heat, heat is not internal energy, and a wave does not transport matter—once you stop confusing these three pairs, half of thermal physics and acoustics becomes crystal clear."* — H.C. Verma style

[Launch Section II Live 3D Lab →](https://eabhisoft.github.io/physics-sim/#ch-09)

---

## Chapter 09 — Thermal Properties & Phase Transitions
**Live 3D Sim:** [`#ch-09` — 3D Vibrating Molecular Lattice & $T(Q)$ Latent-Heat Curve](https://eabhisoft.github.io/physics-sim/#ch-09)

### Physical Intuition
At the microscopic level, adding thermal energy $dQ$ does one of two distinct jobs:
1. **Sensible Heating ($Q = mc\Delta T$):** Increases the average translational/vibrational **kinetic energy** of molecules, raising temperature $T$.
2. **Phase Transition ($Q = mL$):** Breaks intermolecular potential-energy bonds *without* changing average kinetic energy—so temperature stalls on a flat **latent-heat plateau** while entropy and internal potential energy jump!

### Core Fundamentals & Laws
- **Calorimetry & Phase Plateaus:**
  $$Q_{\text{sensible}} = mc\Delta T, \qquad Q_{\text{latent}} = mL_f \text{ (fusion) or } mL_v \text{ (vaporization)}$$
- **Thermal Expansion:** $\Delta L = L_0 \alpha \Delta T$, $\Delta A = A_0 (2\alpha)\Delta T$, $\Delta V = V_0 (3\alpha)\Delta T$.
- **Heat Transfer Modes:**
  - Conduction (Fourier): $\dfrac{dQ}{dt} = -kA\dfrac{dT}{dx}$
  - Radiation (Stefan-Boltzmann): $P = \varepsilon \sigma A T^4$
  - Newton's Law of Cooling (small $\Delta T$): $\dfrac{dT}{dt} = -k(T - T_{\text{env}})$

### Classic H.C. Verma Conceptual Traps
1. **Steam at $100^\circ\text{C}$ burns far worse than boiling water at $100^\circ\text{C}$:** Each gram of steam releases an extra $L_v \approx 2260\text{ J}$ (540 cal) while condensing on your skin before it even begins cooling below $100^\circ\text{C}$.
2. **A hole in a heated metal plate *expands*, it does not shrink:** Uniform thermal expansion acts like a photographic enlargement—every linear dimension, including a cavity diameter, scales by $(1 + \alpha\Delta T)$.

---

## Chapter 10 — Kinetic Theory of Gases (Maxwell-Boltzmann)
**Live 3D Sim:** [`#ch-10` — 3D Gas Chamber & Maxwell-Boltzmann Speed Distribution](https://eabhisoft.github.io/physics-sim/#ch-10)

### Physical Intuition
Pressure is not a static mystical push—it is the **time-averaged impulse per unit area** from billions of elastic molecular bombardments against the container walls. Even at a fixed temperature $T$, molecules do **not** share the same speed: collisions continually redistribute energy into the asymmetric **Maxwell-Boltzmann distribution**. Heating the gas flattens and broadens the peak rightward while keeping the total area under $f(v)$ strictly equal to $1$.

### Core Fundamentals & Laws
- **Microscopic Origin of Pressure:**
  $$P = \frac{1}{3}\rho v_{\text{rms}}^2 = \frac{1}{3}\frac{Nm}{V}\langle v^2 \rangle$$
- **Maxwell-Boltzmann Speed Distribution:**
  $$f(v) = 4\pi \left(\frac{m}{2\pi k_B T}\right)^{3/2} v^2 \exp\left(-\frac{mv^2}{2k_B T}\right)$$
- **Three Characteristic Speeds (always $v_p < v_{\text{avg}} < v_{\text{rms}}$):**
  $$v_p = \sqrt{\frac{2RT}{M}}, \qquad v_{\text{avg}} = \sqrt{\frac{8RT}{\pi M}}, \qquad v_{\text{rms}} = \sqrt{\frac{3RT}{M}}$$
- **Equipartition of Energy:** Each quadratic degree of freedom contributes $\frac{1}{2}k_B T$ per molecule:
  $$U = \frac{f}{2}nRT, \qquad C_V = \frac{f}{2}R, \qquad C_P = C_V + R, \qquad \gamma = 1 + \frac{2}{f}$$

### Classic H.C. Verma Conceptual Traps
1. **Root-mean-square speed $\neq$ average speed:** Because $v_{\text{rms}} = \sqrt{\langle v^2 \rangle}$ weights fast molecules quadratically, $v_{\text{rms}} > v_{\text{avg}} > v_p$ always ($1.732 : 1.596 : 1.414$).
2. **Internal energy of an ideal gas depends *only* on temperature $T$:** Not on pressure, not on volume, and not on the process path!

---

## Chapter 11 — Thermodynamics: Carnot Cycle & $P$-$V$ Work
**Live 3D Sim:** [`#ch-11` — 3D Piston-Cylinder & Shaded Carnot $P$-$V$ Indicator Diagram](https://eabhisoft.github.io/physics-sim/#ch-11)

### Physical Intuition
The First Law of Thermodynamics is energy conservation with a crucial geometric distinction: **internal energy $U$ is a state function** (depends only on where you are on the $P$-$V$ plane), whereas **heat $Q$ and work $W = \int P\,dV$ are path functions** (depend on the route you took). Around a closed clockwise cycle, $\Delta U_{\text{cycle}} = 0$, so the **enclosed loop area equals the net work output $W_{\text{net}} = Q_H - Q_C$**.

### Core Fundamentals & Laws
- **First Law of Thermodynamics:**
  $$dQ = dU + dW = nC_V\,dT + P\,dV$$
- **Four Canonical Processes:**
  - **Isobaric ($P = \text{const}$):** $W = P\Delta V = nR\Delta T$
  - **Isochoric ($V = \text{const}$):** $W = 0,\; Q = \Delta U = nC_V\Delta T$
  - **Isothermal ($T = \text{const}$):** $\Delta U = 0,\; Q = W = nRT\ln(V_2/V_1)$
  - **Adiabatic ($Q = 0$):** $PV^\gamma = \text{const},\; TV^{\gamma-1} = \text{const},\; W = -\Delta U = \dfrac{P_1V_1 - P_2V_2}{\gamma - 1}$
- **Second Law & Carnot Limit (Reversible Engine between $T_H$ and $T_C$):**
  $$\eta_{\text{Carnot}} = 1 - \frac{T_C}{T_H}, \qquad \oint \frac{dQ_{\text{rev}}}{T} = 0$$

### Classic H.C. Verma Conceptual Traps
1. **Why an adiabatic curve is steeper than an isotherm at the same $(P, V)$:**
   $$\left(\frac{dP}{dV}\right)_{\text{adiabatic}} = -\gamma\frac{P}{V} = \gamma \left(\frac{dP}{dV}\right)_{\text{isothermal}}$$
   Since $\gamma > 1$, during adiabatic expansion the gas cools ($T$ drops), forcing $P$ to fall *faster* than during isothermal expansion.
2. **Free expansion into vacuum:** Even though $Q = 0$ and $W = 0$ (so $\Delta U = 0 \implies T_f = T_i$ for an ideal gas), it is **NOT** a quasi-static isothermal process—you cannot draw a continuous $P$-$V$ curve between its endpoints, and entropy strictly increases ($\Delta S = nR\ln(V_f/V_i) > 0$).

---

## Chapter 12 — Oscillations: SHM, Phasor Helix & Damping
**Live 3D Sim:** [`#ch-12` — 3D Rotating Phasor Helix Projected onto Damped SHM](https://eabhisoft.github.io/physics-sim/#ch-12)

### Physical Intuition
Simple Harmonic Motion is **uniform circular motion viewed from the side**. Extend that circle smoothly along the time axis in 3D and you obtain a **phasor helix**: its shadow on the horizontal wall is $x(t) = A\cos(\omega t + \phi)$ and its shadow on the vertical wall is $v(t)/\omega = -A\sin(\omega t + \phi)$—making the $90^\circ$ phase lead of velocity and $180^\circ$ phase opposition of acceleration visually obvious without algebra.

### Core Fundamentals & Laws
- **Defining Equation of SHM:**
  $$\frac{d^2x}{dt^2} + \omega^2 x = 0 \implies x(t) = A\cos(\omega t + \phi)$$
- **Energy Partition in SHM:**
  $$K(x) = \frac{1}{2}k(A^2 - x^2), \qquad U(x) = \frac{1}{2}kx^2, \qquad E = \frac{1}{2}kA^2 = \text{const}$$
  Kinetic and potential energy oscillate at frequency **$2f$** (twice the mechanical frequency)!
- **Damped Harmonic Oscillator ($m\ddot{x} + b\dot{x} + kx = 0$, $\gamma = b/2m$):**
  - Underdamped ($\gamma < \omega_0$): $x(t) = A_0 e^{-\gamma t}\cos(\omega_d t + \phi)$, $\omega_d = \sqrt{\omega_0^2 - \gamma^2}$
  - Critically damped ($\gamma = \omega_0$): fastest non-oscillatory return to equilibrium
  - Overdamped ($\gamma > \omega_0$): sluggish exponential decay

### Classic H.C. Verma Conceptual Traps
1. **A simple pendulum's $T = 2\pi\sqrt{l/g}$ is only an approximation:** It assumes $\sin\theta \approx \theta$. At large amplitudes, the restoring torque grows slower than linearly, so the true period **increases** ($T \approx T_0(1 + \frac{1}{16}\theta_0^2)$).
2. **Damping lowers the oscillation frequency:** The damped frequency $\omega_d = \sqrt{\omega_0^2 - \gamma^2}$ is always slightly *less* than the natural frequency $\omega_0$.

---

## Chapter 13 — Waves: Superposition, Beats & Doppler
**Live 3D Sim:** [`#ch-13` — 3D Standing Waves, Beats & Doppler Wavefront Cones](https://eabhisoft.github.io/physics-sim/#ch-13)

### Physical Intuition
A mechanical wave is a **propagating disturbance of phase and energy**, not matter. When two waves cross the same linear medium, they pass straight through each other without scattering—the net displacement is simply their algebraic sum (**Superposition Principle**). Depending on how the two waves relate, superposition births three iconic phenomena:
- **Opposite directions, same $f$:** **Standing Waves** (stationary nodes and antinodes trapping energy in loops).
- **Same direction, slightly different $f_1, f_2$:** **Beats** (periodic amplitude modulation at $f_{\text{beat}} = |f_1 - f_2|$).
- **Moving source/observer:** **Doppler Shift** (wavefronts physically bunch up ahead of a moving source and stretch behind it; at $v_s > c$ they pile into a supersonic **Mach shock cone**).

### Core Fundamentals & Laws
- **1D Travelling Wave & Wave Speed:**
  $$y(x,t) = A\sin(kx - \omega t + \phi), \qquad v_{\text{string}} = \sqrt{\frac{T}{\mu}}, \qquad v_{\text{sound}} = \sqrt{\frac{\gamma RT}{M}}$$
- **Standing Wave:**
  $$y(x,t) = \underbrace{2A\sin(kx)}_{\text{spatial envelope}}\cos(\omega t), \qquad \text{Node spacing} = \frac{\lambda}{2}$$
- **Beats:**
  $$y = 2A\cos\!\left(\frac{\Delta\omega}{2}t\right)\sin(\bar{\omega} t) \implies f_{\text{beat}} = |f_1 - f_2|$$
- **Doppler Effect (Sound in Medium):**
  $$f' = f\,\frac{v \pm v_o}{v \mp v_s}, \qquad \sin\theta_{\text{Mach}} = \frac{v}{v_s}$$

### Classic H.C. Verma Conceptual Traps
1. **Particle velocity $\neq$ wave velocity:** For a transverse wave on a string, $v_{\text{particle}} = \frac{\partial y}{\partial t} = -v_{\text{wave}}\frac{\partial y}{\partial x}$. Particles oscillate vertically while energy glides horizontally at $v_{\text{wave}} = \sqrt{T/\mu}$.
2. **In a standing wave, every particle between two adjacent nodes oscillates in *identical* phase** (differing only in amplitude)—unlike a travelling wave where phase lags continuously with $x$.
3. **Why the beat frequency is $|f_1 - f_2|$, not $\frac{1}{2}|f_1 - f_2|$:** The envelope $\cos(\pi \Delta f\, t)$ hits *both* $+1$ and $-1$ within one full cosine cycle; loudness depends on amplitude squared, so you hear **two** maxima per envelope period!
