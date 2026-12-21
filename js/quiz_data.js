/*
 * Copyright (c) 2018-2026 eAbhiSoft — Abhinav Jha (aBITnav)
 * Licensed under the eAbhiSoft Public License v1.0 (EASL-1.0)
 * SPDX-License-Identifier: LicenseRef-EASL-1.0
 * https://eabhisoft.github.io/eAbhiSoft/license.html
 */

/* ==========================================================================
   Physics Sim — Interactive H.C. Verma & I.E. Irodov Conceptual Quiz Bank
   32 Sharp Conceptual, Paradox & Olympiad Questions Linked to Live Sims
   ========================================================================== */
window.PhysSim = window.PhysSim || {};

PhysSim.quizzes = [
  // ---- Section I: Mechanics ----
  {
    id: 'q-01', section: 1, chapterId: 'ch-02', tag: 'H.C. Verma Trap',
    q: 'Two projectiles are launched simultaneously from different points with different speeds and angles (no air drag). Viewed from Projectile 1, what is the path of Projectile 2?',
    options: [
      'A parabola curved downward',
      'A straight line traversed at constant velocity',
      'A circle whose radius grows linearly with time',
      'A hyperbola opening horizontally',
    ],
    ans: 1,
    explain: 'Both projectiles share identical acceleration g downward, so relative acceleration a₁₂ = g − g = 0! Therefore v₁₂ is strictly constant and the relative trajectory is a straight line.',
  },
  {
    id: 'q-02', section: 1, chapterId: 'ch-03', tag: 'H.C. Verma Trap',
    q: 'A small block sits on top of a rough flat truck bed that accelerates forward at a. Which direction does static friction act on the block, and what is the sign of its work in the ground frame?',
    options: [
      'Backward; negative work',
      'Forward; positive work',
      'Backward; zero work',
      'Forward; zero work',
    ],
    ans: 1,
    explain: 'Friction opposes RELATIVE slipping (not motion!). Without friction the block would slip backward relative to the truck, so static friction pushes the block FORWARD—accelerating it and doing positive work in the ground frame!',
  },
  {
    id: 'q-03', section: 1, chapterId: 'ch-06', tag: 'H.C. Verma Trap',
    q: 'A solid sphere rolls purely (without slipping) UP a rough inclined plane and then rolls purely back DOWN. In which direction does static friction point during ascent and descent?',
    options: [
      'Down the incline going up; up the incline coming down',
      'Up the incline BOTH going up AND coming down',
      'Down the incline BOTH going up AND coming down',
      'Zero friction during ascent; up the incline coming down',
    ],
    ans: 1,
    explain: 'Going down, friction points UP to generate spin torque; going up, gravity slows translation so spin must also decelerate—requiring torque in the SAME uphill direction! Pure rolling static friction also does ZERO net work.',
  },
  {
    id: 'q-04', section: 1, chapterId: 'ch-06', tag: 'Concept Check',
    q: 'A heavy solid iron sphere (10 kg, R = 20 cm) and a tiny light solid wooden sphere (0.1 kg, R = 2 cm) roll purely from rest down the same incline. Which reaches the bottom first?',
    options: [
      'The heavy iron sphere',
      'The tiny wooden sphere',
      'Exact tie — acceleration depends only on geometry factor β = I/(mR²)',
      'Depends on the static friction coefficient μ_s',
    ],
    ans: 2,
    explain: 'Pure rolling acceleration is a = g sin θ / (1 + β). Both solid spheres have β = 2/5, so both mass m and radius R cancel out completely!',
  },
  {
    id: 'q-05', section: 1, chapterId: 'ch-07', tag: 'H.C. Verma Trap',
    q: 'A low-Earth-orbit satellite experiences weak upper-atmospheric air drag over many orbits. What happens to its orbital speed v and total mechanical energy E?',
    options: [
      'Speed decreases; total energy decreases',
      'Speed INCREASES; total energy decreases',
      'Speed stays constant; total energy decreases',
      'Speed increases; total energy increases',
    ],
    ans: 1,
    explain: 'Drag removes total energy E = −GMm/(2a), shrinking orbital radius a. Because kinetic energy K = +GMm/(2a) = −E, losing total energy makes the satellite drop inward and SPEED UP!',
  },
  {
    id: 'q-06', section: 1, chapterId: 'ch-08', tag: 'H.C. Verma Trap',
    q: 'A wooden block floats half-submerged in a bucket of water inside an elevator. Suddenly the elevator cable snaps (free fall). What happens to the block?',
    options: [
      'It pops completely out of the water',
      'It sinks straight to the bottom',
      'It stays at the exact same submerged level with zero buoyant force',
      'It oscillates violently up and down',
    ],
    ans: 2,
    explain: 'In free fall g_eff = 0, so the hydrostatic pressure gradient dP/dy = −ρ g_eff vanishes completely. Buoyancy drops to zero, weight in the elevator frame is zero, so net force is zero and the block stays put!',
  },
  {
    id: 'q-07', section: 1, chapterId: 'ch-05', tag: 'Irodov Olympiad',
    q: 'Sand drops vertically at constant rate μ = dm/dt onto a conveyor belt moving steadily at speed v. What fraction of the motor’s mechanical power is lost to friction heat?',
    options: [
      '0% — all power becomes kinetic energy',
      '25%',
      '50% — always exactly half!',
      'Depends on the friction coefficient μ_k of the belt',
    ],
    ans: 2,
    explain: 'Motor force F = dp/dt = μv, so motor power is P = Fv = μv², while kinetic energy of sand grows at only dK/dt = ½μv². Exactly 50% dissipates as heat (Irodov 1.178)!',
  },
  {
    id: 'q-08', section: 1, chapterId: 'ch-06', tag: 'Irodov Olympiad',
    q: 'A bead sits at the bottom of a smooth vertical hoop of radius R spinning about its vertical diameter at ω. What happens once ω exceeds √(g/R)?',
    options: [
      'The bead flies off the hoop',
      'The bottom θ = 0 becomes UNSTABLE and two stable equilibria rise to cos θ = g/(ω²R)',
      'The bead stays stable at θ = 0 for all ω',
      'The bead jumps immediately to the equator θ = 90°',
    ],
    ans: 1,
    explain: 'Classic pitchfork bifurcation (Irodov 1.88): centrifugal force overcomes gravity at the bottom once ω > √(g/R), lifting the stable equilibrium symmetrically to cos θ = g/(ω²R)!',
  },

  // ---- Section II: Thermal, SHM & Waves ----
  {
    id: 'q-09', section: 2, chapterId: 'ch-09', tag: 'H.C. Verma Trap',
    q: 'A circular hole is drilled in the center of a flat copper sheet. When the sheet is heated uniformly by 100 °C, what happens to the diameter of the hole?',
    options: [
      'It shrinks as copper expands inward',
      'It expands at the exact same rate α as solid copper',
      'It stays strictly unchanged',
      'It turns into an ellipse',
    ],
    ans: 1,
    explain: 'Uniform thermal expansion scales every distance like a photographic enlargement—the missing disc of copper would have expanded by (1 + αΔT), so the hole expands identically!',
  },
  {
    id: 'q-10', section: 2, chapterId: 'ch-11', tag: 'H.C. Verma Trap',
    q: 'An ideal gas expands freely into an evacuated chamber through a burst diaphragm (adiabatic walls). Which statement is TRUE?',
    options: [
      'It is a quasi-static isothermal process with ΔS = 0',
      'Temperature stays unchanged (T_f = T_i), yet the process is irreversible with ΔS = nR ln(V_f/V_i) > 0',
      'The gas cools down because PV^γ = const',
      'Work done W = nRT ln(V_f/V_i)',
    ],
    ans: 1,
    explain: 'Since Q = 0 and W = 0, ΔU = 0 ⇒ T_f = T_i for an ideal gas—but there are NO intermediate equilibrium states (not quasi-static!) and entropy strictly increases by nR ln(V_f/V_i).',
  },
  {
    id: 'q-11', section: 2, chapterId: 'ch-11', tag: 'Irodov Olympiad',
    q: 'For an ideal gas undergoing polytropic expansion PVⁿ = const, in what range of n is the molar heat capacity C NEGATIVE (adding heat lowers temperature)?',
    options: [
      'n < 0',
      '0 < n < 1',
      '1 < n < γ',
      'n > γ',
    ],
    ans: 2,
    explain: 'From Irodov 2.28, C = R/(γ−1) + R/(1−n). Whenever 1 < n < γ, the negative second term outweighs C_V: the gas performs so much expansion work that T drops even while absorbing heat!',
  },
  {
    id: 'q-12', section: 2, chapterId: 'ch-12', tag: 'Concept Check',
    q: 'A block executes SHM with frequency f. At what frequency does its kinetic energy K(t) oscillate?',
    options: [
      'f / 2',
      'f',
      '2f',
      '4f',
    ],
    ans: 2,
    explain: 'K(t) = ½mω²A² sin²(ωt) = ¼mω²A² [1 − cos(2ωt)]. Kinetic energy hits its maximum TWICE per mechanical oscillation (passing equilibrium left and right), so its frequency is 2f!',
  },
  {
    id: 'q-13', section: 2, chapterId: 'ch-13', tag: 'H.C. Verma Trap',
    q: 'In a standing wave y = A sin(kx) cos(ωt) on a stretched string, where is the elastic potential energy density maximum at the instant the string reaches peak displacement?',
    options: [
      'At the antinodes (maximum displacement)',
      'At the nodes (zero displacement, steepest slope!)',
      'Uniformly distributed everywhere',
      'Halfway between nodes and antinodes',
    ],
    ans: 1,
    explain: 'Elastic stretch energy density is u_P = ½T(∂y/∂x)² ∝ cos²(kx), which peaks strictly at the NODES where the string is stretched at its steepest angle (Irodov 4.156)!',
  },
  {
    id: 'q-14', section: 2, chapterId: 'ch-12', tag: 'Irodov Olympiad',
    q: 'A heavy uniform spring of mass m_s and stiffness k hangs vertically carrying a block M. What effective mass enters ω = √(k / M_eff)?',
    options: [
      'M + m_s',
      'M + m_s / 2',
      'M + m_s / 3',
      'M + m_s / 4',
    ],
    ans: 2,
    explain: 'Because spring velocity scales linearly from 0 at the anchor to v at the block, ∫₀¹ u² du = 1/3 gives K_spring = ½(m_s/3)v², so M_eff = M + m_s/3 (Irodov 4.42)!',
  },
  {
    id: 'q-15', section: 2, chapterId: 'ch-13', tag: 'Irodov Olympiad',
    q: 'For deep-water ocean gravity waves obeying ω = √(gk), how does the speed of the wave packet envelope (v_g) compare to the speed of individual crests (v_p)?',
    options: [
      'v_g = v_p',
      'v_g = 2 v_p',
      'v_g = ½ v_p (crests race forward through the packet at 2× speed!)',
      'v_g = 0',
    ],
    ans: 2,
    explain: 'v_p = ω/k = √(g/k), whereas v_g = dω/dk = ½√(g/k) = ½ v_p (Irodov 4.172). Individual wave crests emerge at the back of a wake packet, race through it, and disappear at the front!',
  },

  // ---- Section III: Electromagnetism ----
  {
    id: 'q-16', section: 3, chapterId: 'ch-14', tag: 'H.C. Verma Trap',
    q: 'Which statement about electric field E and electrostatic potential V is ALWAYS true?',
    options: [
      'If E = 0 at a point, then V must be 0 there',
      'If V = 0 at a point, then E must be 0 there',
      'V = 0 everywhere on a dipole’s equatorial plane, yet E ≠ 0 there',
      'Gauss’s Law field E on a surface depends only on enclosed charges',
    ],
    ans: 2,
    explain: 'On a dipole’s perpendicular bisector, V = 0 everywhere while E points antiparallel to p. Conversely, inside a charged conducting sphere E = 0 while V = kQ/R ≠ 0!',
  },
  {
    id: 'q-17', section: 3, chapterId: 'ch-15', tag: 'H.C. Verma Trap',
    q: 'A parallel-plate capacitor is connected to a constant-voltage battery V. A dielectric slab (κ > 1) is partially slipped between the plates and released. Which way does the electric force pull the slab?',
    options: [
      'Pushes it OUT because stored energy ½CV² increased',
      'Pulls it IN — the battery supplies 2ΔU, half into field energy and half pulling the slab!',
      'Zero force because V is constant',
      'Pulls it in only if the battery is disconnected',
    ],
    ans: 1,
    explain: 'At constant V, F = +(∂U/∂x)_V = +½V² dC/dx > 0! The battery performs work VΔQ = 2ΔU: half raises capacitor energy by +ΔU and half does +ΔU mechanical work sucking the dielectric inward (Irodov 3.74)!',
  },
  {
    id: 'q-18', section: 3, chapterId: 'ch-16', tag: 'H.C. Verma Trap',
    q: 'At the Maximum Power Transfer condition (load resistance R equals battery internal resistance r), what is the electrical efficiency of the circuit?',
    options: [
      '100%',
      '75%',
      '50%',
      '25%',
    ],
    ans: 2,
    explain: 'At R = r, the load receives peak power E²/(4r), but an identical E²/(4r) dissipates inside the battery’s internal resistance r—so efficiency is strictly 50%!',
  },
  {
    id: 'q-19', section: 3, chapterId: 'ch-17', tag: 'Concept Check',
    q: 'A proton enters a uniform magnetic field B perpendicularly with speed v. If you DOUBLE its launch speed to 2v (non-relativistic), what happens to its cyclotron orbital period T?',
    options: [
      'Halves (T/2)',
      'Doubles (2T)',
      'Stays strictly UNCHANGED (T = 2πm / qB)',
      'Quadruples (4T)',
    ],
    ans: 2,
    explain: 'Doubling v doubles orbital radius R = mv/(qB), so the circumference doubles right alongside the speed—leaving period T = 2πm/(qB) completely invariant!',
  },
  {
    id: 'q-20', section: 3, chapterId: 'ch-18', tag: 'H.C. Verma Trap',
    q: 'Inside a long solenoid whose current increases linearly (dB/dt = const), can you define a single-valued scalar electrostatic potential V for the induced electric field E_ind?',
    options: [
      'Yes, V = −∫ E_ind · dl works everywhere',
      'No! Because ∮ E_ind · dl = −dΦ/dt ≠ 0, the induced electric field is strictly NON-CONSERVATIVE',
      'Yes, provided the solenoid is infinitely long',
      'Only along circular paths concentric with the solenoid',
    ],
    ans: 1,
    explain: 'Closed-loop line integral ∮ E_ind·dl ≠ 0 means work depends on the path! Two identical voltmeters connected to the exact same two points around a changing solenoid flux actually read DIFFERENT voltages!',
  },
  {
    id: 'q-21', section: 3, chapterId: 'ch-19', tag: 'H.C. Verma Trap',
    q: 'A high-Q series LCR circuit driven by a 10 V AC source is tuned to resonance (ω = 1/√LC). The voltage across the inductor reads 100 V! Is Kirchhoff’s Voltage Law violated?',
    options: [
      'Yes, KVL breaks down at AC resonance',
      'No — V_C is ALSO 100 V and 180° out of phase with V_L, so V_L + V_C = 0 at every instant!',
      'Only possible if the inductor has a ferromagnetic core',
      'No — the resistor drops −90 V to compensate',
    ],
    ans: 1,
    explain: 'At resonance X_L = X_C, so V_L = Q·V_src (+90°) and V_C = Q·V_src (−90°) cancel identically at every instant, leaving V_R = V_src = 10 V!',
  },
  {
    id: 'q-22', section: 3, chapterId: 'ch-20', tag: 'H.C. Verma Trap',
    q: 'In a plane electromagnetic wave travelling through vacuum, what is the phase difference between the E-field and B-field vectors, and how do their energy densities u_E and u_B compare?',
    options: [
      '90° out of phase; u_E ≫ u_B because E₀ = c B₀',
      '0° (strictly IN PHASE); u_E = u_B identically at every point and instant!',
      '180° out of phase; u_E = u_B',
      '90° out of phase; u_E = u_B',
    ],
    ans: 1,
    explain: 'Both E and B hit crests and zeros together (0° phase difference), and since B = E/c with c² = 1/(μ₀ε₀), u_B = B²/(2μ₀) = ½ε₀E² = u_E identically!',
  },
  {
    id: 'q-23', section: 3, chapterId: 'ch-16', tag: 'Irodov Olympiad',
    q: 'A steady DC current I heats a cylindrical copper wire (Joule heating I²R). According to Maxwell’s equations, WHICH direction does electromagnetic energy (Poynting vector S) enter the wire?',
    options: [
      'Down the length of the copper wire alongside electrons',
      'Opposite to electron flow inside the wire',
      'RADIALLY INWARD from the empty space surrounding the wire!',
      'Radially outward from the wire center',
    ],
    ans: 2,
    explain: 'Irodov 3.374: Axial E and azimuthal B make S = (E × B)/μ₀ point RADIALLY INWARD through the wire’s outer surface, integrating cleanly to ∮ S·dA = VI = I²R!',
  },
  {
    id: 'q-24', section: 3, chapterId: 'ch-16', tag: 'Irodov Olympiad',
    q: 'An infinite 2D square grid has identical resistors r on every edge. What is the exact equivalent resistance between two adjacent nodes A and B?',
    options: [
      'r',
      'r / 2',
      'r / 4',
      '(1 + √5) r / 2',
    ],
    ans: 1,
    explain: 'Irodov 3.148 superposition symmetry: inject +I at A (I/4 along AB) and extract −I at B (another I/4 along AB) ⇒ total I_AB = I/2 ⇒ V_AB = Ir/2 ⇒ R_AB = r/2!',
  },

  // ---- Section IV: Optics & Modern Physics ----
  {
    id: 'q-25', section: 4, chapterId: 'ch-21', tag: 'H.C. Verma Trap',
    q: 'A convex lens projects a sharp real image of a bright candle on a screen. You tape opaque black cardboard over the LOWER HALF of the lens. What happens to the image?',
    options: [
      'The lower half of the candle disappears',
      'The upper half of the candle disappears',
      'The ENTIRE candle stays intact at the same spot, just at half the brightness!',
      'The image blurs out completely',
    ],
    ans: 2,
    explain: 'Every patch of the lens refracts rays from EVERY point of the object to the image plane. Blocking half the aperture merely cuts light flux in half without slicing the image!',
  },
  {
    id: 'q-26', section: 4, chapterId: 'ch-22', tag: 'H.C. Verma Trap',
    q: 'In Young’s Double Slit Experiment, dark fringes have zero light intensity. Does destructive interference destroy electromagnetic energy?',
    options: [
      'Yes, opposite fields annihilate energy into heat on the screen',
      'No — energy is redistributed into the bright fringes (peak 4I₀ instead of 2I₀), conserving average intensity 2I₀!',
      'Yes, energy reflects back toward the slits',
      'Only for coherent laser sources',
    ],
    ans: 1,
    explain: 'Spatial average of 4I₀ cos²(φ/2) over a fringe period is strictly 2I₀ = I₁ + I₂. Energy is never destroyed—merely redirected from dark bands to bright bands!',
  },
  {
    id: 'q-27', section: 4, chapterId: 'ch-23', tag: 'Concept Check',
    q: 'Monochromatic UV light (ν > ν₀) ejects electrons from sodium metal. If you TRIPLE the light intensity while keeping wavelength fixed, what happens to stopping potential V₀ and photocurrent i_sat?',
    options: [
      'Both V₀ and i_sat triple',
      'V₀ stays STRICTLY UNCHANGED; i_sat triples',
      'V₀ triples; i_sat stays unchanged',
      'V₀ increases by √3; i_sat triples',
    ],
    ans: 1,
    explain: 'Higher intensity at fixed ν means 3× more photons per second (tripling electron count i_sat), while each individual photon’s energy hν—and thus K_max = eV₀ = hν − φ—is untouched!',
  },
  {
    id: 'q-28', section: 4, chapterId: 'ch-24', tag: 'H.C. Verma Trap',
    q: 'White light passes through a jar of cool room-temperature atomic hydrogen gas. Which dark absorption series appears in the transmitted spectrum?',
    options: [
      'Visible Balmer series only',
      'Ultraviolet Lyman series only (nearly all cool H atoms sit in ground state n = 1!)',
      'Both Lyman and Balmer series equally strongly',
      'Infrared Paschen series only',
    ],
    ans: 1,
    explain: 'Since k_B T ≈ 0.025 eV ≪ 10.2 eV, virtually 100% of cool hydrogen atoms occupy n = 1. Absorption can only jump FROM n = 1 (Lyman UV)—Balmer absorption requires hot stellar atmospheres!',
  },
  {
    id: 'q-29', section: 4, chapterId: 'ch-25', tag: 'Concept Check',
    q: 'A radioactive isotope has half-life T₁/₂ = 10 days. How does its mean lifetime τ compare to T₁/₂, and how much remains after 20 days?',
    options: [
      'τ = 10 days; 0% remains',
      'τ = 14.43 days (> T₁/₂); 25% remains',
      'τ = 6.93 days (< T₁/₂); 25% remains',
      'τ = 20 days; 50% remains',
    ],
    ans: 1,
    explain: 'τ = 1/λ = T₁/₂ / ln 2 ≈ 1.443 T₁/₂ = 14.43 days (pulled higher by the long exponential tail). After 2 half-lives, (½)² = 25% remains!',
  },
  {
    id: 'q-30', section: 4, chapterId: 'ch-26', tag: 'H.C. Verma Trap',
    q: 'An unbiased silicon p-n junction has a built-in barrier potential of 0.7 V across its depletion zone. Why doesn’t connecting a copper wire across its terminals produce continuous free current?',
    options: [
      'The resistance of silicon is infinite',
      'Metal–semiconductor contact potentials at the two leads sum to −0.7 V, cancelling the loop EMF identically!',
      'The barrier potential only exists when a voltmeter touches it',
      'Electrons cannot travel through copper from p-type silicon',
    ],
    ans: 1,
    explain: 'In thermal equilibrium, the Fermi level is flat everywhere around the closed circuit—contact potentials at the metal junctions exactly cancel the internal junction barrier, upholding the 2nd Law of Thermodynamics!',
  },
  {
    id: 'q-31', section: 4, chapterId: 'ch-22', tag: 'Irodov Olympiad',
    q: 'Two crossed polarizers block 100% of light. If you insert N−1 intermediate polarizers rotated smoothly by π/(2N) each and let N → ∞, what fraction of light passes through?',
    options: [
      '0% — crossed polarizers always block light',
      '25%',
      '50%',
      '100%!  lim_{N→∞} [cos²(π / 2N)]^N = 1 (Optical Quantum Zeno Effect)',
    ],
    ans: 3,
    explain: 'Irodov 5.162: Since cos²(π/2N) ≈ 1 − (π/2N)², raising to power N gives ~1 − π²/(4N) → 1! Infinitely many gentle projections rotate polarization 90° with zero energy loss!',
  },
  {
    id: 'q-32', section: 4, chapterId: 'ch-25', tag: 'Irodov Olympiad',
    q: 'A proton (m₁) strikes a stationary target nucleus (m₂) to trigger an endothermic nuclear reaction requiring energy |Q|. Why is the threshold kinetic energy T_th strictly larger than |Q|?',
    options: [
      'Coulomb repulsion absorbs the extra energy',
      'Momentum conservation locks [m₁/(m₁+m₂)]T in unavoidable COM kinetic energy, so T_th = |Q|(1 + m₁/m₂)',
      'Neutrinos carry away the difference',
      'Relativistic time dilation reduces collision energy',
    ],
    ans: 1,
    explain: 'Irodov 6.182: Because total momentum p ≠ 0, final products CANNOT be at rest. Only relative COM energy K_rel = [m₂/(m₁+m₂)]T is usable, demanding T_th = |Q|(1 + m₁/m₂)!',
  },
];
