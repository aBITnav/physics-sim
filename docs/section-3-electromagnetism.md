# Section III — Class 12 Electromagnetism (Chapters 14–20)

> *"Electric and magnetic fields are not mathematical bookkeeping tricks—they carry real energy, real momentum, and travel across empty space on their own at $c = 1/\sqrt{\mu_0\varepsilon_0}$."* — H.C. Verma style

[Launch Section III Live 3D Lab →](https://eabhisoft.github.io/physics-sim/#ch-14)

---

## Chapter 14 — Electrostatics: 3D Dipole Field & Potential
**Live 3D Sim:** [`#ch-14` — 3D Electric Dipole Streamlines & Axial $V(x), E_x(x)$](https://eabhisoft.github.io/physics-sim/#ch-14)

### Physical Intuition
Charges do not reach across empty space instantaneously; a charge modifies the surrounding space into an **electric field $\vec{E}(\vec{r})$**, and another charge feels the local field where it sits. Because electrostatic fields are conservative ($\nabla \times \vec{E} = \vec{0}$), every 3D field pattern can be compressed into a single scalar landscape—the **electric potential $V(\vec{r})$**—with field lines always running downhill perpendicular to equipotential surfaces ($\vec{E} = -\nabla V$).

### Core Fundamentals & Laws
- **Coulomb's Law & Gauss's Law:**
  $$\vec{E} = \frac{1}{4\pi\varepsilon_0}\frac{q}{r^2}\hat{r}, \qquad \oint_S \vec{E}\cdot d\vec{A} = \frac{Q_{\text{enc}}}{\varepsilon_0}$$
- **Electric Dipole ($\vec{p} = q\vec{d}$, far field $r \gg d$):**
  $$V(r,\theta) = \frac{p\cos\theta}{4\pi\varepsilon_0 r^2}, \qquad E_{\text{axial}} = \frac{2p}{4\pi\varepsilon_0 r^3}, \qquad E_{\text{equatorial}} = -\frac{p}{4\pi\varepsilon_0 r^3}$$
  Notice how opposite charges partially cancel at long range, making dipole potential drop as $1/r^2$ and dipole field as $1/r^3$ (faster than a monopole's $1/r$ and $1/r^2$).

### Classic H.C. Verma Conceptual Traps
1. **$E = 0$ does NOT imply $V = 0$, and $V = 0$ does NOT imply $E = 0$!**
   - Inside a hollow charged conducting sphere: $E = 0$, yet $V = kQ/R \neq 0$.
   - On the equatorial plane of a dipole: $V = 0$ everywhere, yet $\vec{E} \neq \vec{0}$ (pointing antiparallel to $\vec{p}$)!
2. **Gauss's Law $\vec{E}$ includes ALL charges—inside AND outside:** The *flux* depends only on $Q_{\text{enc}}$, but the local field $\vec{E}$ on the Gaussian surface is the superposition of *every* charge in the universe.

---

## Chapter 15 — Capacitors, Dielectrics & RC Transients
**Live 3D Sim:** [`#ch-15` — 3D Parallel Plates, Sliding Dielectric & RC Charging](https://eabhisoft.github.io/physics-sim/#ch-15)

### Physical Intuition
A capacitor stores energy not "on the metal plates" but **inside the electric field** between them ($u_E = \frac{1}{2}\varepsilon_0 E^2$). When you slide a dielectric slab of constant $\kappa$ between the plates, bound polarization charges appear on the dielectric faces, opposing the applied field and lowering the energy density for a fixed free charge $Q$—which means the **fringing field physically sucks the dielectric slab inward**!

### Core Fundamentals & Laws
- **Parallel-Plate Capacitance with Partial Dielectric Insertion (fraction $x/L$):**
  $$C(x) = \frac{\varepsilon_0 A}{d}\left[1 + (\kappa - 1)\frac{x}{L}\right]$$
- **Energy Stored:** $U = \frac{1}{2}CV^2 = \frac{Q^2}{2C} = \frac{1}{2}QV$.
- **RC Charging Transient (Time Constant $\tau = RC$):**
  $$q(t) = C\mathcal{E}\left(1 - e^{-t/\tau}\right), \qquad i(t) = \frac{\mathcal{E}}{R}e^{-t/\tau}$$

### Classic H.C. Verma Conceptual Traps
1. **Battery connected ($V = \text{const}$) vs. Battery disconnected ($Q = \text{const}$):**
   - Inserting a dielectric with **battery disconnected**: $Q$ stays fixed, $C \uparrow$ by $\kappa$, so $V \downarrow$ and $U = Q^2/(2C)$ **decreases** (slab pulled in).
   - Inserting a dielectric with **battery connected**: $V$ stays fixed, $C \uparrow$ by $\kappa$, so $Q \uparrow$ and $U = \frac{1}{2}CV^2$ **increases**—yet the slab is *still* pulled in because the battery supplies $2\Delta U$ of work (half into field energy, half into pulling the slab)!
2. **Why charging a capacitor through *any* resistor $R$ always wastes 50% of the battery's energy:** The battery does work $W_b = Q\mathcal{E} = C\mathcal{E}^2$, the capacitor stores $\frac{1}{2}C\mathcal{E}^2$, and exactly $\frac{1}{2}C\mathcal{E}^2$ dissipates as Joule heat in $R$—independent of the value of $R$!

---

## Chapter 16 — Current Electricity: Drift & Maximum Power
**Live 3D Sim:** [`#ch-16` — 3D Metallic Conductor Electron Drift & Maximum Power Transfer](https://eabhisoft.github.io/physics-sim/#ch-16)

### Physical Intuition
Electrons inside copper zip randomly in thermal chaos at $\sim 10^5\text{ m/s}$, colliding with lattice ions every $\tau \sim 10^{-14}\text{ s}$. Turning on an electric field adds a tiny steady **drift velocity** $v_d \sim 0.1\text{ mm/s}$—slower than a snail! Yet lights turn on instantaneously because the **electric field signal** propagates along the wire at nearly the speed of light, nudging every electron along the circuit simultaneously.

### Core Fundamentals & Laws
- **Microscopic Ohm's Law:**
  $$\vec{v}_d = -\frac{e\tau}{m}\vec{E}, \qquad I = n e A v_d, \qquad \vec{J} = \sigma \vec{E}, \qquad \rho = \frac{m}{ne^2\tau}$$
- **Real Cell & Maximum Power Transfer Theorem:**
  $$I = \frac{\mathcal{E}}{R + r}, \qquad V_{\text{term}} = \mathcal{E} - Ir, \qquad P_{\text{load}}(R) = \frac{\mathcal{E}^2 R}{(R + r)^2}$$
  Setting $\dfrac{dP}{dR} = 0$ yields maximum load power $P_{\max} = \dfrac{\mathcal{E}^2}{4r}$ at **$R = r$**.

### Classic H.C. Verma Conceptual Traps
1. **Maximum power $\neq$ maximum efficiency:** At impedance matching $R = r$, the load receives maximum power, but **efficiency is only 50%** (half the power heats the battery's internal resistance $r$). Power grids operate at $R \gg r$ for high efficiency, whereas RF/audio stages match $R = r$ for maximum signal power.
2. **Current is a scalar, current density $\vec{J}$ is a vector:** Even though we draw arrows on wires, currents at a junction add algebraically ($I_1 + I_2 = I_3$), not by the parallelogram law.

---

## Chapter 17 — Magnetism: 3D Helical Lorentz Force
**Live 3D Sim:** [`#ch-17` — 3D Helical Cyclotron Trajectory in Uniform $\vec{B}$](https://eabhisoft.github.io/physics-sim/#ch-17)

### Physical Intuition
The magnetic Lorentz force $\vec{F} = q(\vec{v} \times \vec{B})$ is **always perpendicular to the velocity $\vec{v}$**. Therefore a static magnetic field can **never speed up or slow down** a charged particle—it can only curve its direction! Split initial velocity into $v_\parallel$ (along $\vec{B}$, untouched) and $v_\perp$ (perpendicular to $\vec{B}$, bent into a circle), and the combined 3D trajectory is an exact **helix**.

### Core Fundamentals & Laws
- **Lorentz Force Law:** $\vec{F} = q(\vec{E} + \vec{v} \times \vec{B})$.
- **Cyclotron Radius, Period & Helical Pitch:**
  $$R = \frac{mv_\perp}{|q|B}, \qquad T = \frac{2\pi m}{|q|B}, \qquad \text{Pitch } p = v_\parallel T = \frac{2\pi m v\cos\theta}{|q|B}$$
  Notice the astonishing **isochronism** of $T$: the orbital period is completely **independent of speed $v$ and radius $R$** (non-relativistically)—the very principle that makes cyclotrons work!

### Classic H.C. Verma Conceptual Traps
1. **"Magnetic force does no work, so it cannot lift a ferromagnetic scrap car" — Wait!** The magnetic force on moving charges does zero net work on a single charge, *yet* in a current-carrying wire or magnetized iron, the Hall electric field / lattice constraint transfers work between the external agent/battery and the mechanical motion.
2. **Magnetic field lines are always closed loops:** Because $\nabla \cdot \vec{B} = 0$ (no magnetic monopoles), field lines never start or terminate.

---

## Chapter 18 — Electromagnetic Induction (Faraday & Lenz)
**Live 3D Sim:** [`#ch-18` — 3D Solenoid, Oscillating Magnet & $\Phi(t)$ vs. $\mathcal{E}(t)$](https://eabhisoft.github.io/physics-sim/#ch-18)

### Physical Intuition
A steady magnetic field—no matter how gigantic—induces **zero EMF**. Nature responds only to the **rate of change** of magnetic flux $\Phi_B = \int \vec{B}\cdot d\vec{A}$. And Lenz's Law (the minus sign in Faraday's Law) is not an arbitrary rule—it is **conservation of energy** enforcing itself: if the induced current aided the magnet's motion instead of opposing it, the magnet would accelerate forever, creating free energy out of nothing!

### Core Fundamentals & Laws
- **Faraday–Lenz Law:**
  $$\mathcal{E} = -N\frac{d\Phi_B}{dt} = \oint \vec{E}_{\text{ind}}\cdot d\vec{l}$$
- **Motional EMF & Self-Inductance:**
  $$\mathcal{E}_{\text{motional}} = \int (\vec{v}\times\vec{B})\cdot d\vec{l}, \qquad \mathcal{E}_L = -L\frac{dI}{dt}, \qquad U_B = \frac{1}{2}LI^2$$
- **Phase Relationship:** When flux varies sinusoidally as $\Phi(t) = \Phi_0\cos(\omega t)$, induced EMF peaks at the **zero crossings** of flux ($\mathcal{E}(t) = +N\Phi_0\omega\sin(\omega t)$), lagging/leading by $90^\circ$.

### Classic H.C. Verma Conceptual Traps
1. **Induced electric fields are NON-CONSERVATIVE:** Unlike electrostatic fields, $\oint \vec{E}_{\text{ind}}\cdot d\vec{l} = -\frac{d\Phi_B}{dt} \neq 0$. You cannot define a single-valued electrostatic potential $V$ inside a region with a changing magnetic field!
2. **Induced EMF exists even in an open loop (no wire at all!):** Cutting the wire sets current $I = 0$, but the circular induced electric field $\vec{E}_{\text{ind}}$ still swirls in empty space around the changing magnetic flux.

---

## Chapter 19 — Alternating Current & LCR Resonance
**Live 3D Sim:** [`#ch-19` — 3D Rotating Phasors, Trailing Waves & LCR Resonance Peak](https://eabhisoft.github.io/physics-sim/#ch-19)

### Physical Intuition
An inductor fights *changes* in current (voltage leads current by $+90^\circ$), while a capacitor fights *changes* in voltage (voltage lags current by $-90^\circ$). Representing sinusoids as **rotating 3D phasors** turns ugly differential equations into triangle geometry! At the exact angular frequency $\omega_0 = 1/\sqrt{LC}$, the opposing reactances $X_L = \omega L$ and $X_C = 1/(\omega C)$ **cancel each other out completely**—leaving pure resistance $Z = R$ and a razor-sharp current surge.

### Core Fundamentals & Laws
- **Impedance & Phase Angle:**
  $$Z = \sqrt{R^2 + (X_L - X_C)^2}, \qquad \tan\phi = \frac{X_L - X_C}{R}$$
- **Resonance Frequency & Quality Factor:**
  $$\omega_0 = \frac{1}{\sqrt{LC}}, \qquad Q = \frac{\omega_0 L}{R} = \frac{1}{R}\sqrt{\frac{L}{C}}$$
- **Average Power & Power Factor:**
  $$P_{\text{avg}} = V_{\text{rms}} I_{\text{rms}} \cos\phi, \qquad \cos\phi = \frac{R}{Z}$$

### Classic H.C. Verma Conceptual Traps
1. **Individual voltages can exceed the source voltage!** At resonance in a high-$Q$ series LCR circuit, $V_L = V_C = Q \cdot V_{\text{source}}$ can be $10\times$ larger than the generator voltage—yet $V_L$ and $V_C$ are $180^\circ$ out of phase, so their vector sum is zero and KVL still holds at every instant.
2. **Wattless current:** A pure inductor or capacitor carries AC current $I_{\text{rms}} \neq 0$ while consuming **zero average power** ($\cos 90^\circ = 0$): energy simply sloshes back and forth between source and field every quarter-cycle.

---

## Chapter 20 — Electromagnetic Waves (3D $\vec{E} \perp \vec{B}$ Propagation)
**Live 3D Sim:** [`#ch-20` — 3D Orthogonal $\vec{E} \perp \vec{B}$ Linear/Circular Polarization & Poynting Flux](https://eabhisoft.github.io/physics-sim/#ch-20)

### Physical Intuition
Maxwell noticed an asymmetry in Ampère's Law: a changing magnetic field creates an electric field (Faraday), so a changing electric field—the **displacement current** $\varepsilon_0 \frac{d\Phi_E}{dt}$—must likewise create a magnetic field! Once coupled, $\vec{E}$ and $\vec{B}$ leapfrog each other endlessly through vacuum as a self-sustaining transverse wave at speed $c = 1/\sqrt{\mu_0\varepsilon_0} \approx 3\times 10^8\text{ m/s}$, revealing that **light itself is an electromagnetic wave**.

### Core Fundamentals & Laws
- **Transverse Orthogonality & Amplitude Ratio:**
  $$\vec{E} \perp \vec{B} \perp \hat{k}, \qquad \frac{E_0}{B_0} = c = \frac{1}{\sqrt{\mu_0\varepsilon_0}}$$
- **Energy Density & Poynting Vector (Energy Flux):**
  $$u_E = \frac{1}{2}\varepsilon_0 E^2 = u_B = \frac{B^2}{2\mu_0}, \qquad \vec{S} = \frac{1}{\mu_0}(\vec{E} \times \vec{B}), \qquad I = \langle S \rangle = \frac{1}{2}\varepsilon_0 c E_0^2$$
- **Radiation Pressure:** $P_{\text{rad}} = I/c$ (total absorption), $P_{\text{rad}} = 2I/c$ (perfect reflection).

### Classic H.C. Verma Conceptual Traps
1. **$\vec{E}$ and $\vec{B}$ are strictly IN PHASE, not $90^\circ$ out of phase!** A common misconception from Faraday's Law is that $\vec{E}$ and $\vec{B}$ should be $90^\circ$ apart; in a *travelling* EM wave, both $\partial/\partial x$ and $\partial/\partial t$ shift phase by $90^\circ$ together, so $\vec{E}$ and $\vec{B}$ reach peak and zero simultaneously!
2. **Equal energy split:** Even though $E_0 = c B_0$ looks numerically huge in SI units, the electric and magnetic fields carry **exactly equal** energy densities ($u_E = u_B$) at every point and every instant.
