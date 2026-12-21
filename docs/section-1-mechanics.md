# Section I — Class 11 Mechanics (Chapters 01–08)

> *"Do not memorize a formula until you have asked: what physical quantity is staying constant, what is causing the change, and in which frame of reference am I standing?"* — in the spirit of Prof. H.C. Verma (*Concepts of Physics, Vol. 1*)

[Launch Section I Live 3D Lab →](https://eabhisoft.github.io/physics-sim/#ch-01)

---

## Chapter 01 — Units, Dimensions & Error Propagation
**Live 3D Sim:** [`#ch-01` — 3D Uncertainty Shell & Error Propagation](https://eabhisoft.github.io/physics-sim/#ch-01)

### Physical Intuition
Physics is an experimental science: every measurement is an interval, never a mathematical real number. When you measure length $L$, breadth $B$, and height $H$ of a cuboid, the true volume does not live at a single point—it lives inside a **3D uncertainty shell** bounded by $L \pm \Delta L$, $B \pm \Delta B$, $H \pm \Delta H$.

### Core Fundamentals & Laws
- **Principle of Dimensional Homogeneity:** Every additive term in a physically valid equation must share identical dimensions $[M^a L^b T^c \dots]$. Transcendental arguments ($\sin\theta, e^x, \ln x$) must be strictly dimensionless.
- **Power-Law Propagation:** For $Z = A^p B^q / C^r$:
  - **Worst-Case (Maximum Permissible) Relative Error:**
    $$\frac{\Delta Z_{\max}}{Z} = |p|\frac{\Delta A}{A} + |q|\frac{\Delta B}{B} + |r|\frac{\Delta C}{C}$$
  - **Quadrature (Independent Random Gaussian Errors):**
    $$\frac{\Delta Z_{\text{rms}}}{Z} = \sqrt{\left(p\frac{\Delta A}{A}\right)^2 + \left(q\frac{\Delta B}{B}\right)^2 + \left(r\frac{\Delta C}{C}\right)^2}$$

### Classic H.C. Verma Conceptual Traps
1. **Dimensionally correct $\neq$ physically correct:** Dimensional analysis cannot determine dimensionless constants (like $\frac{1}{2}$ in $\frac{1}{2}at^2$ or $2\pi$ in $T = 2\pi\sqrt{l/g}$), nor can it distinguish between additive terms or vector vs. scalar nature (torque and work both have $[ML^2T^{-2}]$).
2. **Error in subtraction explodes relative error:** When subtracting two nearly equal quantities $A - B$, absolute errors still **add** ($\Delta(A-B) = \Delta A + \Delta B$), while the denominator $A-B$ shrinks toward zero.

---

## Chapter 02 — Kinematics: 3D Projectile Motion & Air Drag
**Live 3D Sim:** [`#ch-02` — 3D Projectile with Air Drag & Crosswind](https://eabhisoft.github.io/physics-sim/#ch-02)

### Physical Intuition
Galileo's deepest kinematic insight is **independence of orthogonal motions**: gravity pulls strictly along $-\hat{y}$, so in vacuum the horizontal velocity $v_x$ is untouched while $v_y$ evolves linearly with time. The moment you turn on quadratic air drag $\vec{F}_d = -c |\vec{v}_{\text{rel}}|\vec{v}_{\text{rel}}$ or a lateral crosswind $\vec{w}$, the $x, y, z$ axes **couple nonlinearly**—the trajectory loses its symmetry, bends sideways out of the launch plane, and reaches maximum range at a launch angle **below $45^\circ$**.

### Core Fundamentals & Laws
- **Vacuum Trajectory ($c = 0$):**
  $$x(t) = (v_0\cos\theta)\,t, \qquad y(t) = (v_0\sin\theta)\,t - \frac{1}{2}gt^2$$
  $$T = \frac{2v_0\sin\theta}{g}, \qquad H_{\max} = \frac{v_0^2\sin^2\theta}{2g}, \qquad R = \frac{v_0^2\sin 2\theta}{g}$$
- **Coupled 3D Drag & Crosswind:**
  $$\frac{d\vec{v}}{dt} = \vec{g} - \frac{k}{m}\left|\vec{v} - \vec{v}_{\text{wind}}\right|\left(\vec{v} - \vec{v}_{\text{wind}}\right)$$
- **Radius of Curvature at any instant:** $R_c = \dfrac{v^2}{a_\perp} = \dfrac{v^2}{g\cos\alpha}$, minimal at the apex ($R_{c,\min} = \frac{v_0^2\cos^2\theta}{g}$).

### Classic H.C. Verma Conceptual Traps
1. **Zero velocity $\neq$ zero acceleration:** At the apex of a projectile, $v_y = 0$, yet $\vec{a} = -g\hat{j} \neq \vec{0}$ (and $v_x \neq 0$, so total speed is non-zero).
2. **Relative path of two projectiles:** Since both experience identical acceleration $\vec{g}$, $\vec{a}_{12} = \vec{g} - \vec{g} = \vec{0}$. Seen from one projectile, another projectile always moves along a **straight line** at constant velocity!

---

## Chapter 03 — Laws of Motion & Friction (FBD)
**Live 3D Sim:** [`#ch-03` — 3D Inclined Plane, Live FBD & Static-to-Kinetic Transition](https://eabhisoft.github.io/physics-sim/#ch-03)

### Physical Intuition
Newton's Second Law $\sum \vec{F} = m\vec{a}$ is not a definition of force—it is a dynamical law valid only in **inertial frames**, requiring a ruthless discipline: isolate the body, draw **only** the forces exerted *on* it by external agents (never forces it exerts on others, and never $m\vec{a}$ as a "force"), and resolve along the acceleration axis.

Static friction $f_s$ is the most misunderstood force in mechanics: it is **self-adjusting**. It takes whatever magnitude and direction is necessary to prevent *relative slipping* at the contact surface, up to its ceiling $\mu_s N$.

### Core Fundamentals & Laws
- **Inclined Plane Resolution:**
  $$N = mg\cos\theta, \qquad F_{\parallel} = mg\sin\theta$$
- **Friction Regime Switch:**
  $$f_s \le \mu_s N \quad (\text{slides when } \tan\theta > \mu_s), \qquad f_k = \mu_k N \quad (\mu_k < \mu_s)$$
  $$a = g(\sin\theta - \mu_k\cos\theta) \quad \text{once sliding begins}$$
- **Non-Inertial Frame Correction:** In a frame accelerating at $\vec{a}_0$, append the pseudo-force $\vec{F}_{\text{pseudo}} = -m\vec{a}_0$ to restore $\sum \vec{F} + \vec{F}_{\text{pseudo}} = m\vec{a}_{\text{rel}}$.

### Classic H.C. Verma Conceptual Traps
1. **"Friction always opposes motion" — FALSE!** Friction opposes **relative motion (or impending relative motion)** between contacting surfaces. When you walk forward or a block rides atop an accelerating truck, static friction points *in the direction of motion* and does positive work.
2. **Normal force is not always $mg$:** On an incline $N = mg\cos\theta$; in an accelerating elevator $N = m(g \pm a)$; on a curved track $N$ supplies or opposes centripetal acceleration.
3. **Why the friction graph drops discontinuously:** At the exact angle of repose $\theta_r = \tan^{-1}(\mu_s)$, microscopic cold-welds break and friction abruptly drops from $\mu_s N$ down to $\mu_k N$, creating a sudden kick in acceleration.

---

## Chapter 04 — Work, Energy & Potential Wells
**Live 3D Sim:** [`#ch-04` — 3D Double-Well Potential Surface & Phase Space Portrait](https://eabhisoft.github.io/physics-sim/#ch-04)

### Physical Intuition
Forces tell you how velocity changes in time; energy tells you how speed changes in **space**. Whenever a force is **conservative** ($\oint \vec{F}\cdot d\vec{r} = 0$, equivalently $\vec{F} = -\nabla U$), you can sculpt the entire physics of the system into a **potential energy landscape $U(x)$**. A particle of total mechanical energy $E$ behaves like a marble rolling without friction on that curve—confined strictly to regions where $U(x) \le E$, turning around where $U(x) = E$.

### Core Fundamentals & Laws
- **Work-Energy Theorem (universal—valid for ALL forces, conservative or not, in inertial frames):**
  $$W_{\text{all forces}} = W_{\text{cons}} + W_{\text{non-cons}} + W_{\text{ext}} = \Delta K$$
- **Potential Energy & Force Gradient:**
  $$F_x = -\frac{dU}{dx}, \qquad \Delta U = -\int_{A}^{B} \vec{F}_{\text{cons}} \cdot d\vec{r}$$
- **Equilibrium Classification:**
  - **Stable:** $\dfrac{dU}{dx} = 0$ and $\dfrac{d^2U}{dx^2} > 0$ (local minimum; small oscillations with $\omega = \sqrt{U''(x_0)/m}$).
  - **Unstable:** $\dfrac{dU}{dx} = 0$ and $\dfrac{d^2U}{dx^2} < 0$ (local maximum; saddle point in phase space).
  - **Neutral:** $\dfrac{dU}{dx} = 0$ and $\dfrac{d^2U}{dx^2} = 0$.
- **Phase Space $(x, p)$:** Iso-energy contours $E = \frac{p^2}{2m} + U(x)$ split around the separatrix passing through the unstable peak—trapped oscillations inside a single well vs. unbounded roaming across both wells.

### Classic H.C. Verma Conceptual Traps
1. **Work is frame-dependent:** Kinetic energy $\frac{1}{2}mv^2$ and displacement $d\vec{r}$ depend on the observer's frame, so work done by a force depends on the frame—yet the Work-Energy Theorem $W_{\text{net}} = \Delta K$ holds cleanly in every inertial frame.
2. **Potential energy belongs to the *system*, not one body:** Saying "the stone has potential energy $mgh$" is shorthand for the gravitational interaction energy of the **stone + Earth system**.

---

## Chapter 05 — Centre of Mass & Collisions
**Live 3D Sim:** [`#ch-05` — 3D Collision Chamber, COM Trajectory & Energy Loss](https://eabhisoft.github.io/physics-sim/#ch-05)

### Physical Intuition
No matter how violent an internal explosion or collision is, **internal forces cancel in action-reaction pairs**. Consequently, the Centre of Mass (COM) glides smoothly as if the entire system's mass were concentrated at one point subject *only* to external forces. Viewing any collision from the **Zero-Momentum (COM) Frame** collapses messy algebra into pure symmetry: two bodies approach head-on, compress their mutual deformation potential energy, and rebound with speeds scaled simply by the coefficient of restitution $e$.

### Core Fundamentals & Laws
- **Centre of Mass Kinematics:**
  $$\vec{R}_{\text{cm}} = \frac{\sum m_i \vec{r}_i}{\sum m_i}, \qquad \vec{P}_{\text{sys}} = M\vec{V}_{\text{cm}}, \qquad \vec{F}_{\text{ext}} = M\vec{A}_{\text{cm}}$$
- **Newton's Law of Restitution (along line of impact $\hat{n}$):**
  $$e = \frac{(\vec{v}_2 - \vec{v}_1)\cdot \hat{n}}{(\vec{u}_1 - \vec{u}_2)\cdot \hat{n}} \in [0, 1]$$
- **Kinetic Energy Lost in Head-On Collision:**
  $$\Delta K_{\text{loss}} = \frac{1}{2}\mu (u_1 - u_2)^2 (1 - e^2), \qquad \mu = \frac{m_1 m_2}{m_1 + m_2}$$
  Notice how cleanly **reduced mass** $\mu$ separates total kinetic energy into $K_{\text{total}} = \frac{1}{2}M V_{\text{cm}}^2 + \frac{1}{2}\mu v_{\text{rel}}^2$: internal forces can *only* change the relative term!

### Classic H.C. Verma Conceptual Traps
1. **"Zero net external force means kinetic energy is conserved" — FALSE!** Internal forces cannot change $\vec{P}_{\text{sys}}$, but they *can* do net work (e.g., an exploding bomb increases $K$; an inelastic collision converts relative $K$ into heat).
2. **Maximum deformation occurs when $v_1 = v_2 = V_{\text{cm}}$:** Even in a perfectly elastic collision ($e=1$), kinetic energy is *not* conserved *during* the collision—at maximum compression it is temporarily stored as elastic potential energy.

---

## Chapter 06 — Rotational Mechanics: Rolling Race
**Live 3D Sim:** [`#ch-06` — 3D Rolling Race: Solid Sphere vs. Disc vs. Ring](https://eabhisoft.github.io/physics-sim/#ch-06)

### Physical Intuition
Drop a solid sphere, a flat disc, and a hollow ring of *any* masses and *any* radii down the same rough incline. Which wins? **Always the solid sphere**, regardless of its mass or radius! Why? Gravity gives each body potential energy $mgh$, which must be split between translational kinetic energy $\frac{1}{2}mv^2$ and rotational kinetic energy $\frac{1}{2}I\omega^2 = \frac{1}{2}\beta mv^2$ (where $I = \beta mR^2$). The smaller the mass-distribution factor $\beta$, the less energy gets "locked up" in spin and the more goes into forward translation.

### Core Fundamentals & Laws
- **Pure Rolling Constraint (Instantaneous Axis of Rotation at Contact Point):**
  $$v_{\text{cm}} = \omega R, \qquad a_{\text{cm}} = \alpha R$$
- **Acceleration on an Incline of Angle $\theta$:**
  $$a_{\text{cm}} = \frac{g\sin\theta}{1 + \beta}, \qquad f_s = \frac{\beta}{1 + \beta}\,mg\sin\theta$$
  where $\beta = \frac{I_{\text{cm}}}{mR^2}$:
  - Solid Sphere: $\beta = \frac{2}{5} = 0.40 \implies a = \frac{5}{7}g\sin\theta$ (fastest)
  - Solid Cylinder / Disc: $\beta = \frac{1}{2} = 0.50 \implies a = \frac{2}{3}g\sin\theta$
  - Hollow Sphere: $\beta = \frac{2}{3} \approx 0.67 \implies a = \frac{3}{5}g\sin\theta$
  - Thin Ring / Hoop: $\beta = 1.00 \implies a = \frac{1}{2}g\sin\theta$ (slowest)
- **No-Slip Condition:** $\mu_s \ge \dfrac{\beta}{1 + \beta}\tan\theta$.

### Classic H.C. Verma Conceptual Traps
1. **Static friction does ZERO work during pure rolling!** Because the contact point is instantaneously at rest ($\vec{v}_{\text{contact}} = \vec{v}_{\text{cm}} - \omega R = 0$), the power delivered by static friction is $P = \vec{f}_s \cdot \vec{v}_{\text{contact}} = 0$. Mechanical energy is strictly conserved even though friction is present!
2. **Direction of friction during rolling:** Going *down* a rough incline, static friction points **up** the incline (providing the torque to spin the wheel faster). Going *up* the incline freely, static friction **still points up** the incline (providing the torque to decelerate the spin!).

---

## Chapter 07 — Gravitation & Kepler Orbital Mechanics
**Live 3D Sim:** [`#ch-07` — 3D Inclined Kepler Orbit, Equal-Area Sweep & Escape Threshold](https://eabhisoft.github.io/physics-sim/#ch-07)

### Physical Intuition
Every central force $\vec{F}(\vec{r}) = f(r)\hat{r}$ exerts **zero torque** about the force center ($\vec{\tau} = \vec{r} \times \vec{F} = \vec{0}$). Two monumental consequences follow immediately:
1. Angular momentum $\vec{L} = \vec{r}\times\vec{p}$ is constant in *both* magnitude and direction, locking the entire orbit into a **fixed 3D plane**.
2. The rate of area swept by the radius vector is $\dfrac{dA}{dt} = \dfrac{L}{2m} = \text{const}$ — Kepler's Second Law is literally conservation of angular momentum in geometric disguise!

### Core Fundamentals & Laws
- **Universal Gravitation & Shell Theorem:** Outside a spherically symmetric mass $M$, gravity acts as if all mass sits at the center; inside a uniform hollow shell, $\vec{g} = \vec{0}$ everywhere.
- **Vis-Viva Equation & Orbital Energy:**
  $$E = \frac{1}{2}mv^2 - \frac{GMm}{r} = -\frac{GMm}{2a} \implies v = \sqrt{GM\left(\frac{2}{r} - \frac{1}{a}\right)}$$
- **Orbit Geometry by Total Energy $E$ (and Eccentricity $e$):**
  - $E < 0 \;(0 \le e < 1)$: Bound Circle / Ellipse
  - $E = 0 \;(e = 1)$: Parabolic Escape ($v_{\text{esc}} = \sqrt{2GM/r} = \sqrt{2}\,v_{\text{orb}}$)
  - $E > 0 \;(e > 1)$: Unbound Hyperbola
- **Kepler's Third Law:** $T^2 = \dfrac{4\pi^2}{GM}\,a^3$.

### Classic H.C. Verma Conceptual Traps
1. **Air drag makes a satellite move *faster*!** Weak atmospheric drag reduces total mechanical energy $E = -\frac{GMm}{2a}$, which shrinks orbital radius $a$ and *increases* kinetic energy $K = +\frac{GMm}{2a} = -E$ (negative heat capacity of gravitating systems).
2. **Escape speed is independent of launch direction** (as long as the trajectory does not intersect the planet's surface), because energy is a scalar!

---

## Chapter 08 — Fluid Mechanics: Bernoulli & Torricelli Jet
**Live 3D Sim:** [`#ch-08` — 3D Tank, Bernoulli Streamline & Torricelli Efflux](https://eabhisoft.github.io/physics-sim/#ch-08)

### Physical Intuition
Bernoulli's equation is simply the **Work-Energy Theorem written per unit volume** for an ideal fluid (incompressible, non-viscous, steady, irrotational flow along a streamline). Where streamlines crowd together (continuity: $A_1 v_1 = A_2 v_2$), the fluid must accelerate—and the only thing available to push it faster is a **pressure drop** from behind to front.

### Core Fundamentals & Laws
- **Equation of Continuity:** $A_1 v_1 = A_2 v_2$ (conservation of mass).
- **Bernoulli's Theorem (along a streamline):**
  $$P + \frac{1}{2}\rho v^2 + \rho g y = \text{constant}$$
- **Torricelli's Efflux Speed** (hole of area $a \ll A$ at depth $h$ below free surface in a tank of total height $H$):
  $$v = \sqrt{\frac{2gh}{1 - (a/A)^2}} \approx \sqrt{2gh}$$
- **Horizontal Range of Jet:**
  $$R(h) = v \cdot \sqrt{\frac{2(H - h)}{g}} = 2\sqrt{h(H - h)}$$
  Notice the symmetry $R(h) = R(H-h)$: two holes equidistant from the top and bottom hit the exact same spot, and maximum range $R_{\max} = H$ occurs at the midpoint $h = H/2$!

### Classic H.C. Verma Conceptual Traps
1. **Do NOT apply Bernoulli's equation across two different streamlines** unless the flow is irrotational, and NEVER apply it across a pump, turbine, or viscous boundary layer.
2. **Buoyant force is just net hydrostatic pressure:** In a freely falling elevator ($g_{\text{eff}} = 0$), the pressure gradient $\frac{dP}{dy} = -\rho g_{\text{eff}} = 0$, so buoyancy **vanishes completely**!
