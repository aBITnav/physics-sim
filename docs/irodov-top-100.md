# Top 100 Iconic I.E. Irodov Problems — Solutions, Tricks & Live Visualizers

> **Interactive Explorer with Live Animated Visualizers:** [Launch Top 100 Irodov Lab →](https://eabhisoft.github.io/physics-sim/#irodov-1)

Curated set of **100 classic problems** from I.E. Irodov (*Problems in General Physics*) spanning all 6 parts. Every entry includes **The Irodov Trick**, step-by-step analytical derivation, exact closed-form answer, and a one-click live interactive visualization.

## Quick Index

| Rank | Irodov # | Part | Topic | Difficulty | Problem & Live Visualizer | Final Answer |
| :-: | :-: | :-: | :--- | :---: | :--- | :--- |
| 1 | **1.12** | 1 | Kinematics | `Classic Trick` | [Three Particles Chasing Along an Equilateral Triangle](https://eabhisoft.github.io/physics-sim/#irodov-1) | `t = 2a / (3v)` |
| 2 | **1.13** | 1 | Kinematics | `Olympiad` | [Perpendicular Constant-Speed Chase Curve](https://eabhisoft.github.io/physics-sim/#irodov-2) | `r_∞ = l / 2` |
| 3 | **1.29** | 1 | Projectile | `JEE Adv` | [Minimum Launch Speed Over a High Wall (Safety Parabola)](https://eabhisoft.github.io/physics-sim/#irodov-3) | `v_min = √[ g (h + √(s² + h²)) ]` |
| 4 | **1.34** | 1 | Projectile | `Classic Trick` | [Elastic Bounces Down an Inclined Plane](https://eabhisoft.github.io/physics-sim/#irodov-4) | `L = 8 h sin α` |
| 5 | **1.46** | 1 | Curvilinear | `JEE Adv` | [Radius of Curvature of a Projectile Trajectory](https://eabhisoft.github.io/physics-sim/#irodov-5) | `R_min = (v₀² cos²α) / g` |
| 6 | **1.62** | 1 | Dynamics | `Classic Trick` | [Minimum Pulling Force on a Rough Horizontal Floor](https://eabhisoft.github.io/physics-sim/#irodov-6) | `F_min = μmg / √(1 + μ²),   α = arctan(μ)` |
| 7 | **1.71** | 1 | Dynamics | `JEE Adv` | [Block Sliding Down a Smooth Movable Wedge](https://eabhisoft.github.io/physics-sim/#irodov-7) | `A = (m g sin α cos α) / (M + m sin²α)` |
| 8 | **1.77** | 1 | Constraints | `Olympiad` | [Double-Pulley Constraint on an Accelerating Wedge](https://eabhisoft.github.io/physics-sim/#irodov-8) | `a_rel = g(m₂ − m₁ sin α) / (m₁ + m₂ − ...)` |
| 9 | **1.88** | 1 | Circular Motion | `Olympiad` | [Bead on a Rotating Vertical Hoop (Pitchfork Bifurcation)](https://eabhisoft.github.io/physics-sim/#irodov-9) | `θ = 0 (ω ≤ √(g/R)),   cos θ = g/(ω²R) (ω > √(g/R))` |
| 10 | **1.97** | 1 | Work & Energy | `Classic Trick` | [Particle Detaching From a Smooth Hemisphere](https://eabhisoft.github.io/physics-sim/#irodov-10) | `cos θ = 2/3  (θ ≈ 48.2°),   v = √(2gR / 3)` |
| 11 | **1.115** | 1 | Work & Energy | `JEE Adv` | [Uniform Chain Slipping Off a Smooth Table](https://eabhisoft.github.io/physics-sim/#irodov-11) | `v = √[ g (l² − l₀²) / l ]` |
| 12 | **1.148** | 1 | Work & Energy | `Olympiad` | [Chain Released Along a Smooth Hemisphere](https://eabhisoft.github.io/physics-sim/#irodov-12) | `a₀ = (gR / l) [1 − cos(l / R)]` |
| 13 | **1.163** | 1 | Variable Mass | `Classic Trick` | [Meshchersky Equation & Tsiolkovsky Rocket Velocity](https://eabhisoft.github.io/physics-sim/#irodov-13) | `v = u ln(m₀ / m)` |
| 14 | **1.178** | 1 | Variable Mass | `JEE Adv` | [Sand Falling Onto a Constant-Speed Conveyor Belt](https://eabhisoft.github.io/physics-sim/#irodov-14) | `F = μv,   P_motor = μv²  (50% heat loss!)` |
| 15 | **1.196** | 1 | Collisions | `JEE Adv` | [Elastic Collision in COM Frame & Maximum Deflection Angle](https://eabhisoft.github.io/physics-sim/#irodov-15) | `sin θ_max = m₂ / m₁   (for m₁ > m₂)` |
| 16 | **1.212** | 1 | Gravitation | `Olympiad` | [Minimum Impulse to Escape or Enter a Hohmann Transfer](https://eabhisoft.github.io/physics-sim/#irodov-16) | `Δv₁ = √(GM/r₁) · [√(2r₂/(r₁+r₂)) − 1]` |
| 17 | **1.224** | 1 | Gravitation | `Classic Trick` | [Uniform Gravity Inside an Eccentric Spherical Cavity](https://eabhisoft.github.io/physics-sim/#irodov-17) | `g = −(4/3) π G ρ a   (Uniform everywhere inside!)` |
| 18 | **1.236** | 1 | Gravitation | `JEE Adv` | [Gravitational Tunnel Through a Chord of Earth](https://eabhisoft.github.io/physics-sim/#irodov-18) | `T = 2π √(R / g) ≈ 84.6 min   (One-way = 42.3 min)` |
| 19 | **1.255** | 1 | Rotation | `Classic Trick` | [The Rolling Spool / Yo-Yo Critical Pull Angle](https://eabhisoft.github.io/physics-sim/#irodov-19) | `Rolls forward if cos α > r/R, backward if cos α < r/R` |
| 20 | **1.269** | 1 | Rotation | `Olympiad` | [Solid Cylinder Rolling on an Accelerated Plank](https://eabhisoft.github.io/physics-sim/#irodov-20) | `a_cm = a₀ / 3,   f = m a₀ / 3` |
| 21 | **1.278** | 1 | Rotation | `Olympiad` | [Slender Rod Falling Against a Smooth Vertical Wall](https://eabhisoft.github.io/physics-sim/#irodov-21) | `cos θ = 2/3   (θ ≈ 48.2° — identical to the hemisphere!)` |
| 22 | **1.287** | 1 | Rotation | `JEE Adv` | [Center of Percussion (Sweet Spot of a Pivoted Rod)](https://eabhisoft.github.io/physics-sim/#irodov-22) | `x = 2l / 3   from the pivot` |
| 23 | **1.295** | 1 | Gyroscope | `Olympiad` | [Steady Precession of a Fast Spinning Gyroscope](https://eabhisoft.github.io/physics-sim/#irodov-23) | `Ω = m g l / (I ω)` |
| 24 | **1.318** | 1 | Fluids | `JEE Adv` | [Emptying Time of a Cylindrical Tank (Torricelli)](https://eabhisoft.github.io/physics-sim/#irodov-24) | `T = (S₁ / S₂) √(2H / g)` |
| 25 | **1.326** | 1 | Fluids | `Classic Trick` | [Paraboloid Free Surface of a Rotating Liquid](https://eabhisoft.github.io/physics-sim/#irodov-25) | `z(r) = z₀ + ω² r² / (2g)` |
| 26 | **1.342** | 1 | Relativity | `JEE Adv` | [Relativistic Muon Survival & Length Contraction](https://eabhisoft.github.io/physics-sim/#irodov-26) | `L_lab = γ v τ₀ = v τ₀ / √(1 − v²/c²)` |
| 27 | **1.358** | 1 | Relativity | `Olympiad` | [Relativistic Inelastic Collision & Rest Mass Creation](https://eabhisoft.github.io/physics-sim/#irodov-27) | `M = m √[ 4 + 2T / (mc²) ]` |
| 28 | **1.258** | 1 | Rotation | `JEE Adv` | [Transition From Pure Sliding to Pure Rolling (Bowling Ball)](https://eabhisoft.github.io/physics-sim/#irodov-28) | `v_f = (5/7) v₀,   t₁ = 2v₀ / (7μg)` |
| 29 | **1.132** | 1 | Work & Energy | `JEE Adv` | [Minimum Speed to Loop a Vertical Circle (String vs. Rod)](https://eabhisoft.github.io/physics-sim/#irodov-29) | `String: √(5gR)   &#124;   Rigid Rod: √(4gR)` |
| 30 | **1.218** | 1 | Gravitation | `Olympiad` | [Double-Star Binary Orbit Period](https://eabhisoft.github.io/physics-sim/#irodov-30) | `T = 2π √[ d³ / G(m₁ + m₂) ]` |
| 31 | **1.274** | 1 | Rotation | `Olympiad` | [Solid Sphere Rolling Inside a Fixed Concave Bowl](https://eabhisoft.github.io/physics-sim/#irodov-31) | `T = 2π √[ 7(R − r) / (5g) ]` |
| 32 | **1.304** | 1 | Elasticity | `JEE Adv` | [Elongation of a Heavy Rotating Rod Under Centrifugal Tension](https://eabhisoft.github.io/physics-sim/#irodov-32) | `Δl = ρ ω² l³ / (3Y)` |
| 33 | **2.14** | 2 | Ideal Gas | `JEE Adv` | [Isothermal Barometric Formula & Atmospheric Scale Height](https://eabhisoft.github.io/physics-sim/#irodov-33) | `P(h) = P₀ exp(−Mgh / RT)` |
| 34 | **2.28** | 2 | First Law | `Classic Trick` | [Molar Heat Capacity of a Polytropic Process (PVⁿ = const)](https://eabhisoft.github.io/physics-sim/#irodov-34) | `C = R/(γ − 1) + R/(1 − n)   (Negative for 1 < n < γ!)` |
| 35 | **2.45** | 2 | Thermodynamics | `Olympiad` | [Adiabatic Oscillation Frequency of a Piston (Rüchardt Experiment)](https://eabhisoft.github.io/physics-sim/#irodov-35) | `ω = S √(γ P₀ / m V₀)` |
| 36 | **2.58** | 2 | First Law | `JEE Adv` | [Maximum Temperature Reached Along a Linear P–V Path](https://eabhisoft.github.io/physics-sim/#irodov-36) | `T_max = P₀² / (4 α R)   at V = P₀/(2α)` |
| 37 | **2.72** | 2 | Kinetic Theory | `Classic Trick` | [Maxwell–Boltzmann Most Probable vs. RMS Speed Ratio](https://eabhisoft.github.io/physics-sim/#irodov-37) | `v_p = √(2RT/M) < ⟨v⟩ = √(8RT/πM) < v_rms = √(3RT/M)` |
| 38 | **2.91** | 2 | Kinetic Theory | `JEE Adv` | [Mean Free Path & Effusion Rate Through a Pinhole](https://eabhisoft.github.io/physics-sim/#irodov-38) | `λ = k_B T / (√2 π d² P)` |
| 39 | **2.114** | 2 | Heat Engines | `JEE Adv` | [Otto Cycle (Internal Combustion) Thermal Efficiency](https://eabhisoft.github.io/physics-sim/#irodov-39) | `η_Otto = 1 − 1 / r^{γ−1}` |
| 40 | **2.129** | 2 | Entropy | `Olympiad` | [Maximum Work Extractable From Two Finite Thermal Bodies](https://eabhisoft.github.io/physics-sim/#irodov-40) | `T_f = √(T₁ T₂),   W_max = C (√T₁ − √T₂)²` |
| 41 | **2.156** | 2 | Surface Tension | `Classic Trick` | [Coalescence of Two Soap Bubbles Under Isothermal Conditions](https://eabhisoft.github.io/physics-sim/#irodov-41) | `P₀(R³ − r₁³ − r₂³) + 4σ(R² − r₁² − r₂²) = 0` |
| 42 | **2.174** | 2 | Surface Tension | `JEE Adv` | [Capillary Rise in a Tube of Insufficient Length](https://eabhisoft.github.io/physics-sim/#irodov-42) | `No overflow! New meniscus radius R′ = 2σ / (ρgh)` |
| 43 | **2.198** | 2 | Real Gases | `Olympiad` | [Van der Waals Critical Constants & Critical Compressibility](https://eabhisoft.github.io/physics-sim/#irodov-43) | `V_c = 3b,  P_c = a/(27b²),  T_c = 8a/(27Rb),  Z_c = 3/8` |
| 44 | **2.226** | 2 | Heat Transfer | `JEE Adv` | [Steady-State Temperature Profile of a Spherical Thermal Shell](https://eabhisoft.github.io/physics-sim/#irodov-44) | `Φ = 4πk r₁ r₂ (T₁ − T₂) / (r₂ − r₁)` |
| 45 | **2.39** | 2 | First Law | `Classic Trick` | [Entropy & Work of Irreversible Free Expansion vs. Reversible Isotherm](https://eabhisoft.github.io/physics-sim/#irodov-45) | `Free: Q=W=0, ΔS = R ln 2  &#124;  Rev: Q=W=RT ln 2, ΔS = R ln 2` |
| 46 | **2.64** | 2 | Thermodynamics | `JEE Adv` | [Heating a Gas Inside a Spring-Loaded Piston Cylinder](https://eabhisoft.github.io/physics-sim/#irodov-46) | `C = C_V + R / 2` |
| 47 | **2.118** | 2 | Heat Engines | `Olympiad` | [Efficiency of a Triangular Cycle on a P–V Diagram](https://eabhisoft.github.io/physics-sim/#irodov-47) | `η = 8 / 21 ≈ 38.1%  (Classic HCV/Irodov trap!)` |
| 48 | **2.244** | 2 | Radiation | `JEE Adv` | [Cooling Time & Equilibrium Temperature With Radiation Shields](https://eabhisoft.github.io/physics-sim/#irodov-48) | `Φ_N = Φ₀ / (N + 1)` |
| 49 | **3.12** | 3 | Electrostatics | `Classic Trick` | [Maximum Axial Electric Field of a Uniformly Charged Ring](https://eabhisoft.github.io/physics-sim/#irodov-49) | `x_max = ±R / √2,   T_small = 2π √(4πε₀ m R³ / Qq)` |
| 50 | **3.38** | 3 | Gauss Law | `Classic Trick` | [Uniform Electric Field Inside an Eccentric Charged Sphere Cavity](https://eabhisoft.github.io/physics-sim/#irodov-50) | `E = ρ a / (3ε₀)   (Strictly uniform!)` |
| 51 | **3.55** | 3 | Conductors | `Olympiad` | [Method of Images: Point Charge Near a Grounded Conducting Plane](https://eabhisoft.github.io/physics-sim/#irodov-51) | `F = q² / (16πε₀ d²),   W_∞ = q² / (16πε₀ d)` |
| 52 | **3.74** | 3 | Capacitors | `JEE Adv` | [Electrostatic Pull-In Force on a Dielectric Slab](https://eabhisoft.github.io/physics-sim/#irodov-52) | `F = ε₀ (ε − 1) b V² / (2d)` |
| 53 | **3.92** | 3 | Electrostatics | `Olympiad` | [Electrostatic Self-Energy & Electrostatic Pressure of a Charged Shell](https://eabhisoft.github.io/physics-sim/#irodov-53) | `P_e = σ² / (2ε₀) = ½ ε₀ E²` |
| 54 | **3.124** | 3 | Conductors | `Olympiad` | [Uncharged Conducting Sphere Placed in a Uniform Electric Field](https://eabhisoft.github.io/physics-sim/#irodov-54) | `σ(θ) = 3 ε₀ E₀ cos θ,   E_max = 3 E₀` |
| 55 | **3.148** | 3 | Circuits | `Classic Trick` | [Resistance Between Adjacent Nodes of an Infinite 2D Square Grid](https://eabhisoft.github.io/physics-sim/#irodov-55) | `R_AB = r / 2   (Pure symmetry magic!)` |
| 56 | **3.154** | 3 | Circuits | `Classic Trick` | [Infinite Resistor Ladder & the Golden Ratio](https://eabhisoft.github.io/physics-sim/#irodov-56) | `R_eq = ½ [ r₁ + √(r₁² + 4 r₁ r₂) ]  (= φr if r₁ = r₂ = r)` |
| 57 | **3.172** | 3 | RC Circuits | `JEE Adv` | [Universal 50% Heat Dissipation in Capacitor Charging / Sharing](https://eabhisoft.github.io/physics-sim/#irodov-57) | `H = ½ [ C₁ C₂ / (C₁ + C₂) ] V₀²` |
| 58 | **3.196** | 3 | Current & Fields | `Olympiad` | [Self-Discharge Time Constant of a Leaky Dielectric Capacitor](https://eabhisoft.github.io/physics-sim/#irodov-58) | `τ = R C = ρ ε ε₀   (Geometry-independent!)` |
| 59 | **3.214** | 3 | Magnetism | `JEE Adv` | [Magnetic Field Uniformity of Helmholtz Coils](https://eabhisoft.github.io/physics-sim/#irodov-59) | `d = R,   B_mid = (4/5)^{3/2} (μ₀ I / R)` |
| 60 | **3.252** | 3 | Magnetism | `Olympiad` | [Magnetic Mirror Trap & Adiabatic Invariant μ](https://eabhisoft.github.io/physics-sim/#irodov-60) | `B_reflect = B₀ / sin²α₀   (Loss cone: sin α₀ < √(B₀/B_max))` |
| 61 | **3.274** | 3 | EM Induction | `JEE Adv` | [Conducting Rod Sliding Down Tilted Rails in a Magnetic Field](https://eabhisoft.github.io/physics-sim/#irodov-61) | `v_term = (m g R sin α) / (B² l² cos²α)` |
| 62 | **3.298** | 3 | EM Induction | `Classic Trick` | [Faraday Homopolar Disc Generator](https://eabhisoft.github.io/physics-sim/#irodov-62) | `E = ½ B ω R²` |
| 63 | **3.314** | 3 | EM Induction | `Olympiad` | [The Betatron 2:1 Magnetic Flux Condition](https://eabhisoft.github.io/physics-sim/#irodov-63) | `B_orbit = ½ ⟨B⟩_enclosed   (Widerøe 2:1 Condition)` |
| 64 | **3.336** | 3 | Inductance | `JEE Adv` | [Current Division Between Two Parallel Inductors & Flux Conservation](https://eabhisoft.github.io/physics-sim/#irodov-64) | `I = −Φ_ext / L   (Total flux strictly conserved!)` |
| 65 | **3.358** | 3 | AC & LC | `JEE Adv` | [Maximum Current & Charge in an Undamped LC Tank Circuit](https://eabhisoft.github.io/physics-sim/#irodov-65) | `I_max = V₀ √(C / L),   ω = 1 / √(LC)` |
| 66 | **3.374** | 3 | Maxwell / Poynting | `Olympiad` | [Poynting Vector Flow Into a Joule-Heating Cylindrical Wire!](https://eabhisoft.github.io/physics-sim/#irodov-66) | `S = V I / (2π a l) radially INWARD  ⇒  ∮ S·dA = I² R!` |
| 67 | **3.229** | 3 | Magnetism | `JEE Adv` | [Magnetic Field Inside an Off-Center Cylindrical Cavity in a Wire](https://eabhisoft.github.io/physics-sim/#irodov-67) | `B = ½ μ₀ (J × a)   (Uniform inside cavity!)` |
| 68 | **3.344** | 3 | Inductance | `JEE Adv` | [Magnetic Energy & Inductance per Unit Length of a Coaxial Cable](https://eabhisoft.github.io/physics-sim/#irodov-68) | `L′ = (μ₀ / 2π) ln(b / a),   v = 1/√(L′C′) = c` |
| 69 | **3.26** | 3 | Electrostatics | `JEE Adv` | [Electric Field of a Finite Uniformly Charged Rod (Perpendicular Bisector)](https://eabhisoft.github.io/physics-sim/#irodov-69) | `E = λ L / [ 2πε₀ y √(L² + y²) ]` |
| 70 | **3.394** | 3 | EM Waves | `Olympiad` | [Displacement Current Inside a Charging Circular Parallel-Plate Capacitor](https://eabhisoft.github.io/physics-sim/#irodov-70) | `B(r < R) = μ₀ I r / (2π R²),   B(r ≥ R) = μ₀ I / (2π r)` |
| 71 | **4.12** | 4 | SHM | `Classic Trick` | [Minimum Period of a Physical Pendulum & Center of Oscillation](https://eabhisoft.github.io/physics-sim/#irodov-71) | `l_opt = k,   T_min = 2π √(2k / g)` |
| 72 | **4.26** | 4 | SHM | `JEE Adv` | [Oscillation of a Liquid Column Inside a U-Tube](https://eabhisoft.github.io/physics-sim/#irodov-72) | `T = 2π √[ L / (g(sin α + sin β)) ]` |
| 73 | **4.42** | 4 | SHM | `Olympiad` | [Effective Mass of a Heavy Spring (The Famous m_s / 3 Result)](https://eabhisoft.github.io/physics-sim/#irodov-73) | `ω = √[ k / (M + m_s / 3) ]` |
| 74 | **4.58** | 4 | Coupled SHM | `Olympiad` | [Two Identical Pendulums Coupled by a Weak Spring (Energy Beats)](https://eabhisoft.github.io/physics-sim/#irodov-74) | `t_transfer = π / (ω₂ − ω₁) ≈ (π m / k) √(g / l)` |
| 75 | **4.74** | 4 | Damped SHM | `JEE Adv` | [Quality Factor Q & Logarithmic Decrement of a Damped Oscillator](https://eabhisoft.github.io/physics-sim/#irodov-75) | `Q = π / λ = ω₀ / (2β) ≈ 2π / (ΔE/E)_cycle` |
| 76 | **4.92** | 4 | Forced SHM | `Olympiad` | [Displacement Resonance vs. Velocity Resonance Frequency](https://eabhisoft.github.io/physics-sim/#irodov-76) | `ω_amp = √(ω₀² − 2β²)   &#124;   ω_vel = ω_power = ω₀` |
| 77 | **4.115** | 4 | Waves | `JEE Adv` | [Reflection & Transmission of a Pulse at a String Density Junction](https://eabhisoft.github.io/physics-sim/#irodov-77) | `r = (v₂ − v₁)/(v₂ + v₁),   t = 2v₂/(v₁ + v₂)` |
| 78 | **4.138** | 4 | Acoustics | `JEE Adv` | [Doppler Beat Frequency From a Moving Sound Source + Wall Echo](https://eabhisoft.github.io/physics-sim/#irodov-78) | `f_beat = 2 u f₀ / (v − u)` |
| 79 | **4.156** | 4 | Standing Waves | `Classic Trick` | [Energy Density & Energy Flow Inside a Standing Wave](https://eabhisoft.github.io/physics-sim/#irodov-79) | `u_K peaks at antinodes, u_P peaks at nodes; zero energy crosses nodes` |
| 80 | **4.172** | 4 | Dispersion | `Olympiad` | [Phase Velocity vs. Group Velocity of Deep-Water Gravity Waves](https://eabhisoft.github.io/physics-sim/#irodov-80) | `v_g = dω/dk = ½ v_p   (Crests move 2× faster than packet!)` |
| 81 | **4.33** | 4 | SHM | `JEE Adv` | [Two-Body Spring System & Reduced Mass Frequency](https://eabhisoft.github.io/physics-sim/#irodov-81) | `ω = √[ k(m₁ + m₂) / (m₁ m₂) ]` |
| 82 | **4.124** | 4 | Waves | `Olympiad` | [Time for a Pulse to Climb a Heavy Hanging Rope](https://eabhisoft.github.io/physics-sim/#irodov-82) | `T = 2 √(L / g)   (Uniform pulse acceleration a = g/2!)` |
| 83 | **5.14** | 5 | Ray Optics | `JEE Adv` | [Minimum Deviation in a Prism & Critical No-Emergence Angle](https://eabhisoft.github.io/physics-sim/#irodov-83) | `n = sin[(A + δ_m)/2] / sin(A/2),   A_max = 2 arcsin(1/n)` |
| 84 | **5.32** | 5 | Ray Optics | `JEE Adv` | [Silvered Plano-Convex Lens Equivalent Mirror](https://eabhisoft.github.io/physics-sim/#irodov-84) | `Flat silvered: R/[2(n−1)]   &#124;   Curved silvered: R/(2n)` |
| 85 | **5.48** | 5 | GRIN Optics | `Olympiad` | [Curved Light Ray in a Gradient-Index Medium (Mirage Equation)](https://eabhisoft.github.io/physics-sim/#irodov-85) | `y(x) = (α / 4) x²   (Exact parabolic mirage ray!)` |
| 86 | **5.66** | 5 | Interference | `Classic Trick` | [YDSE Fringe Shift From a Thin Transparent Slab](https://eabhisoft.github.io/physics-sim/#irodov-86) | `Δy = (n − 1) t D / d,   ΔN = (n − 1) t / λ` |
| 87 | **5.78** | 5 | Interference | `JEE Adv` | [Newton’s Rings & Why the Center Spot Is Dark](https://eabhisoft.github.io/physics-sim/#irodov-87) | `r_m(dark) = √(m λ R)   (Center dark due to π reflection shift)` |
| 88 | **5.96** | 5 | Interference | `JEE Adv` | [Anti-Reflection Thin-Film Coating on Camera Lenses](https://eabhisoft.github.io/physics-sim/#irodov-88) | `n_f = √n_g,   t_min = λ / (4 n_f)` |
| 89 | **5.114** | 5 | Diffraction | `JEE Adv` | [Fraunhofer Single-Slit Diffraction & Rayleigh Resolution Limit](https://eabhisoft.github.io/physics-sim/#irodov-89) | `Slit: Δθ_0 = 2λ/a   &#124;   Circular Aperture: θ_R = 1.22 λ / D` |
| 90 | **5.134** | 5 | Diffraction | `Olympiad` | [Missing Orders in Double-Slit & Resolving Power of a Grating](https://eabhisoft.github.io/physics-sim/#irodov-90) | `Missing orders: m = p(d/a)   &#124;   Resolving Power: R = m N` |
| 91 | **5.162** | 5 | Polarization | `Classic Trick` | [Brewster’s Angle & Malus’s Law Through N Cascaded Polarizers](https://eabhisoft.github.io/physics-sim/#irodov-91) | `tan θ_B = n   &#124;   I_N = I₀ [cos²(π / 2N)]^N → I₀ as N → ∞!` |
| 92 | **5.188** | 5 | Quantum Optics | `JEE Adv` | [Radiation Pressure Force on a Perfectly Reflecting Sphere](https://eabhisoft.github.io/physics-sim/#irodov-92) | `F_absorb = F_reflect = π R² I / c   (Famous Irodov surprise!)` |
| 93 | **6.14** | 6 | Photoelectric | `JEE Adv` | [Maximum Potential Reached by an Isolated Illuminated Metal Sphere](https://eabhisoft.github.io/physics-sim/#irodov-93) | `V_max = (hc/λ − φ) / e` |
| 94 | **6.32** | 6 | Compton Effect | `Classic Trick` | [Compton Scattering Wavelength Shift & Recoil Electron Energy](https://eabhisoft.github.io/physics-sim/#irodov-94) | `Δλ = (h / m_e c)(1 − cos θ),   λ_C = 2.426 pm` |
| 95 | **6.56** | 6 | Scattering | `Olympiad` | [Rutherford Hyperbolic Scattering Angle vs. Impact Parameter](https://eabhisoft.github.io/physics-sim/#irodov-95) | `tan(θ/2) = Z e² / (2πε₀ b T)   (for α-particle q = 2e)` |
| 96 | **6.78** | 6 | Bohr Atom | `JEE Adv` | [Positronium vs. Hydrogen Energy Levels & Recoil Shift](https://eabhisoft.github.io/physics-sim/#irodov-96) | `E₁(Ps) = −6.8 eV,   a(Ps) = 2 a₀ = 1.058 Å` |
| 97 | **6.104** | 6 | Quantum Mechanics | `JEE Adv` | [Particle in a 1D Infinite Quantum Well & Zero-Point Energy](https://eabhisoft.github.io/physics-sim/#irodov-97) | `E_n = n² h² / (8 m L²),   ψ_n(x) = √(2/L) sin(nπx/L)` |
| 98 | **6.128** | 6 | Uncertainty | `Olympiad` | [Heisenberg Uncertainty Estimate of the Hydrogen Ground State](https://eabhisoft.github.io/physics-sim/#irodov-98) | `r_min = 4πε₀ ħ² / (m e²) = a₀,   E_min = −13.6 eV` |
| 99 | **6.154** | 6 | Nuclear Decay | `Olympiad` | [Radioactive Parent–Daughter Decay Chain (Bateman Equation)](https://eabhisoft.github.io/physics-sim/#irodov-99) | `t_max = ln(λ₂ / λ₁) / (λ₂ − λ₁)` |
| 100 | **6.182** | 6 | Nuclear Reactions | `Classic Trick` | [Threshold Kinetic Energy of an Endothermic Nuclear Reaction](https://eabhisoft.github.io/physics-sim/#irodov-100) | `T_th = &#124;Q&#124; (1 + m₁ / m₂)   (Non-relativistic)` |

---

## Part I — Physical Fundamentals of Mechanics

### #01 · Irodov 1.12 — Three Particles Chasing Along an Equilateral Triangle (`Classic Trick` · Kinematics)
**Live Animated Visualizer:** [Open `#irodov-1` →](https://eabhisoft.github.io/physics-sim/#irodov-1)

**Problem:** Three points sit at the vertices of an equilateral triangle of side a. Each moves with constant speed v, always aiming directly toward the next clockwise particle. How long until they meet?

> **💡 The Irodov Trick:** Avoid solving the logarithmic spiral! Project the relative approach velocity along the instantaneous side connecting two adjacent particles.

**Step-by-Step Solution:**
1. By 3-fold rotational symmetry, the particles always form a shrinking, rotating equilateral triangle.
2. Particle 1 moves toward Particle 2 at speed v; Particle 2 moves at 60° to line 1–2, contributing −v cos 60° = −v/2 to their separation.
3. Rate of decrease of side length: −dl/dt = v + v cos 60° = 3v/2 (constant!).
4. Integrate l from a to 0: t = a / (3v/2) = 2a / 3v.

**Final Answer:** `t = 2a / (3v)`

### #02 · Irodov 1.13 — Perpendicular Constant-Speed Chase Curve (`Olympiad` · Kinematics)
**Live Animated Visualizer:** [Open `#irodov-2` →](https://eabhisoft.github.io/physics-sim/#irodov-2)

**Problem:** Point A moves uniformly with velocity v along a straight line. Point B starts distance l away (perpendicularly) and always moves directly toward A at the same speed v. Find their limiting separation as t → ∞.

> **💡 The Irodov Trick:** Combine two differential rates: d(distance r)/dt and d(horizontal projection x)/dt—their sum integrates directly without solving the curve!

**Step-by-Step Solution:**
1. Let θ be the angle between line BA and A’s velocity vector v. Rate of approach: dr/dt = v cos θ − v.
2. Meanwhile, projection along A’s line satisfies d(r cos θ)/dt = v − v cos θ? Better: rate of horizontal lag dx/dt = v − v cos θ.
3. Notice dr/dt + dx/dt = 0 ⇒ r(t) + x(t) = const = l + 0 = l.
4. As t → ∞, B trails directly behind A so x → r ⇒ 2r_∞ = l ⇒ r_∞ = l/2.

**Final Answer:** `r_∞ = l / 2`

### #03 · Irodov 1.29 — Minimum Launch Speed Over a High Wall (Safety Parabola) (`JEE Adv` · Projectile)
**Live Animated Visualizer:** [Open `#irodov-3` →](https://eabhisoft.github.io/physics-sim/#irodov-3)

**Problem:** Find the minimum speed v₀ needed to launch a projectile from the ground so it clears a vertical wall of height h at horizontal distance s, or reaches a target (s, h).

> **💡 The Irodov Trick:** Use the Parabola of Safety (envelope of all trajectories for fixed v₀): maximize y for fixed x by optimizing tan θ as a quadratic!

**Step-by-Step Solution:**
1. Trajectory: y = x tan θ − (gx²/2v₀²)(1 + tan²θ).
2. Treat this as a quadratic in u = tan θ: (gx²/2v₀²)u² − xu + (y + gx²/2v₀²) = 0.
3. Real roots exist iff Discriminant ≥ 0: x² − 4(gx²/2v₀²)(y + gx²/2v₀²) ≥ 0.
4. Solve for v₀²: v₀² ≥ g(y + √(x² + y²)) = g(h + √(s² + h²)).

**Final Answer:** `v_min = √[ g (h + √(s² + h²)) ]`

### #04 · Irodov 1.34 — Elastic Bounces Down an Inclined Plane (`Classic Trick` · Projectile)
**Live Animated Visualizer:** [Open `#irodov-4` →](https://eabhisoft.github.io/physics-sim/#irodov-4)

**Problem:** A ball falls vertically from height h onto a smooth inclined plane of angle α and bounces elastically. Find the distance along the incline between the 1st and 2nd impacts.

> **💡 The Irodov Trick:** Rotate your axes parallel and perpendicular to the incline: a_⊥ = −g cos α and a_∥ = +g sin α.

**Step-by-Step Solution:**
1. Impact speed v₀ = √(2gh); after elastic bounce, v_⊥ = v₀ cos α and v_∥ = v₀ sin α.
2. Flight time between bounces: T = 2v_⊥ / (g cos α) = 2v₀ / g (independent of α!).
3. Distance down incline: L = v_∥ T + ½(g sin α)T² = (v₀ sin α)(2v₀/g) + ½g sin α (4v₀²/g²).
4. Simplify with v₀² = 2gh: L = 4v₀² sin α / g = 8h sin α.

**Final Answer:** `L = 8 h sin α`

### #05 · Irodov 1.46 — Radius of Curvature of a Projectile Trajectory (`JEE Adv` · Curvilinear)
**Live Animated Visualizer:** [Open `#irodov-5` →](https://eabhisoft.github.io/physics-sim/#irodov-5)

**Problem:** A particle is launched with speed v₀ at angle α to the horizontal. Find the radius of curvature R(t) of its trajectory as a function of time and its minimum value.

> **💡 The Irodov Trick:** Never compute d²y/dx²! Simply use R = v² / a_⊥ where a_⊥ = g cos θ and v cos θ = v₀ cos α.

**Step-by-Step Solution:**
1. Horizontal velocity is invariant: v cos θ = v₀ cos α ⇒ cos θ = (v₀ cos α) / v.
2. Normal acceleration perpendicular to velocity: a_⊥ = g cos θ = g v₀ cos α / v.
3. Thus R = v² / a_⊥ = v³ / (g v₀ cos α) with v(t) = √(v₀² − 2v₀gt sin α + g²t²).
4. Minimum occurs at the apex where v = v₀ cos α: R_min = (v₀² cos²α) / g.

**Final Answer:** `R_min = (v₀² cos²α) / g`

### #06 · Irodov 1.62 — Minimum Pulling Force on a Rough Horizontal Floor (`Classic Trick` · Dynamics)
**Live Animated Visualizer:** [Open `#irodov-6` →](https://eabhisoft.github.io/physics-sim/#irodov-6)

**Problem:** Find the minimum force F_min needed to drag a block of mass m across a rough horizontal floor with friction coefficient μ, and the optimal pulling angle α.

> **💡 The Irodov Trick:** Pulling slightly upward reduces the normal force N = mg − F sin α faster than it loses horizontal pull F cos α!

**Step-by-Step Solution:**
1. Equilibrium on verge of slipping: F cos α = μ(mg − F sin α).
2. Solve for F(α) = μmg / (cos α + μ sin α).
3. Maximize denominator √(1 + μ²) cos(α − φ) where tan φ = μ.
4. Hence F_min = μmg / √(1 + μ²) at optimal angle α = arctan(μ).

**Final Answer:** `F_min = μmg / √(1 + μ²),   α = arctan(μ)`

### #07 · Irodov 1.71 — Block Sliding Down a Smooth Movable Wedge (`JEE Adv` · Dynamics)
**Live Animated Visualizer:** [Open `#irodov-7` →](https://eabhisoft.github.io/physics-sim/#irodov-7)

**Problem:** A block of mass m slides down a smooth wedge of mass M and angle α resting on a frictionless horizontal floor. Find the horizontal acceleration A of the wedge.

> **💡 The Irodov Trick:** Switch to the wedge’s non-inertial frame (add pseudo-force mA horizontally) and require horizontal momentum conservation.

**Step-by-Step Solution:**
1. In wedge frame, block’s acceleration perpendicular to incline is 0: N = m(g cos α − A sin α).
2. Horizontal equation of the wedge: M A = N sin α = m(g cos α − A sin α) sin α.
3. Collect terms in A: A(M + m sin²α) = mg sin α cos α.
4. Divide by M + m sin²α to get A cleanly.

**Final Answer:** `A = (m g sin α cos α) / (M + m sin²α)`

### #08 · Irodov 1.77 — Double-Pulley Constraint on an Accelerating Wedge (`Olympiad` · Constraints)
**Live Animated Visualizer:** [Open `#irodov-8` →](https://eabhisoft.github.io/physics-sim/#irodov-8)

**Problem:** Two masses m₁ and m₂ are connected by an inextensible string over a pulley fixed to a smooth wedge. Relate their accelerations using virtual work / string-length invariance.

> **💡 The Irodov Trick:** Differentiate the total string length L = Σ lᵢ = const twice to get the exact kinematic constraint between blocks and wedge.

**Step-by-Step Solution:**
1. Write string segments in ground coordinates: (x_w − x₁) + y₂ = const ⇒ a₁_rel = a₂.
2. Apply Newton’s 2nd law to m₁ (along incline), m₂ (vertical), and wedge M (horizontal).
3. Eliminate tension T and normal force N simultaneously.
4. Check limiting cases: M → ∞ recovers standard fixed Atwood/incline acceleration.

**Final Answer:** `a_rel = g(m₂ − m₁ sin α) / (m₁ + m₂ − ...)`

### #09 · Irodov 1.88 — Bead on a Rotating Vertical Hoop (Pitchfork Bifurcation) (`Olympiad` · Circular Motion)
**Live Animated Visualizer:** [Open `#irodov-9` →](https://eabhisoft.github.io/physics-sim/#irodov-9)

**Problem:** A smooth bead sits on a vertical circular hoop of radius R rotating about its vertical diameter at angular speed ω. Find all equilibrium angles θ and their stability.

> **💡 The Irodov Trick:** Write the effective potential U_eff(θ) = −mgR cos θ − ½mω²R² sin²θ; a stability bifurcation happens at ω_c = √(g/R)!

**Step-by-Step Solution:**
1. Equilibrium requires dU_eff/dθ = mgR sin θ − mω²R² sin θ cos θ = 0.
2. Root 1: θ = 0 (bottom). Stable only if ω² < g/R; becomes UNSTABLE above ω_c = √(g/R)!
3. Root 2 (for ω > √(g/R)): cos θ = g / (ω²R) — a stable symmetric equilibrium rising up the hoop!
4. Small oscillation frequency around the lifted equilibrium: Ω = ω sin θ.

**Final Answer:** `θ = 0 (ω ≤ √(g/R)),   cos θ = g/(ω²R) (ω > √(g/R))`

### #10 · Irodov 1.97 — Particle Detaching From a Smooth Hemisphere (`Classic Trick` · Work & Energy)
**Live Animated Visualizer:** [Open `#irodov-10` →](https://eabhisoft.github.io/physics-sim/#irodov-10)

**Problem:** A tiny block slides from rest at the top of a smooth fixed hemisphere of radius R. At what angle θ from the vertical does it fly off, and what is its speed?

> **💡 The Irodov Trick:** Detachment occurs the exact instant the normal reaction N drops to zero (never before!).

**Step-by-Step Solution:**
1. Energy conservation: ½mv² = mgR(1 − cos θ) ⇒ v² = 2gR(1 − cos θ).
2. Radial Newton’s 2nd law: mg cos θ − N = mv² / R.
3. Set N = 0: g cos θ = 2g(1 − cos θ) ⇒ 3 cos θ = 2.
4. Hence cos θ = 2/3 (θ ≈ 48.2°), height h = 2R/3, speed v = √(2gR/3).

**Final Answer:** `cos θ = 2/3  (θ ≈ 48.2°),   v = √(2gR / 3)`

### #11 · Irodov 1.115 — Uniform Chain Slipping Off a Smooth Table (`JEE Adv` · Work & Energy)
**Live Animated Visualizer:** [Open `#irodov-11` →](https://eabhisoft.github.io/physics-sim/#irodov-11)

**Problem:** A uniform flexible chain of length l hangs with length l₀ over the edge of a smooth horizontal table and is released from rest. Find its speed v the instant the last link leaves the table.

> **💡 The Irodov Trick:** Avoid variable-force F = ma; use pure mechanical energy conservation by tracking the centre of mass of the hanging segment!

**Step-by-Step Solution:**
1. Initial potential energy (tabletop = 0): U_i = −(m · l₀/l) g (l₀/2) = −mg l₀² / (2l).
2. Final potential energy (entire chain hanging): U_f = −mg(l/2).
3. ΔK = −ΔU ⇒ ½mv² = (mg/2l)(l² − l₀²).
4. Hence v = √[ g(l² − l₀²) / l ].

**Final Answer:** `v = √[ g (l² − l₀²) / l ]`

### #12 · Irodov 1.148 — Chain Released Along a Smooth Hemisphere (`Olympiad` · Work & Energy)
**Live Animated Visualizer:** [Open `#irodov-12` →](https://eabhisoft.github.io/physics-sim/#irodov-12)

**Problem:** A uniform flexible chain of length l (< πR/2) lies along the top arc of a smooth fixed hemisphere of radius R with one end at the apex. Find its initial tangential acceleration and speed when it slides through angle α.

> **💡 The Irodov Trick:** Integrate gravitational tangential force dF = λR dφ · g sin φ along the arc—internal chain tension cancels identically!

**Step-by-Step Solution:**
1. Total tangential force: F_t = ∫₀^{l/R} (m/l) g R sin φ dφ = (mgR/l)[1 − cos(l/R)].
2. Initial acceleration: a₀ = F_t / m = (gR/l)[1 − cos(l/R)].
3. Potential energy drop after sliding angle θ: −ΔU = ∫ (dm) g R cos φ.
4. Energy conservation gives v(θ) directly from the integrated cosine change.

**Final Answer:** `a₀ = (gR / l) [1 − cos(l / R)]`

### #13 · Irodov 1.163 — Meshchersky Equation & Tsiolkovsky Rocket Velocity (`Classic Trick` · Variable Mass)
**Live Animated Visualizer:** [Open `#irodov-13` →](https://eabhisoft.github.io/physics-sim/#irodov-13)

**Problem:** A rocket of initial mass m₀ ejects exhaust gas at constant relative speed u backward in free space. Find its velocity v(m) and optimal stage ratio.

> **💡 The Irodov Trick:** Apply momentum conservation to the closed system (rocket + infinitesimal ejected gas dm) in the rocket’s instantaneous rest frame: m dv = −u dm.

**Step-by-Step Solution:**
1. In rocket frame over dt: (m + dm)(dv) + (−dm)(−u) = 0 (where dm < 0).
2. Cancel second-order dm·dv: m dv = −u dm.
3. Integrate from (m₀, 0) to (m, v): v = u ln(m₀ / m).
4. In uniform gravity g with burn time t: v = u ln(m₀/m) − gt.

**Final Answer:** `v = u ln(m₀ / m)`

### #14 · Irodov 1.178 — Sand Falling Onto a Constant-Speed Conveyor Belt (`JEE Adv` · Variable Mass)
**Live Animated Visualizer:** [Open `#irodov-14` →](https://eabhisoft.github.io/physics-sim/#irodov-14)

**Problem:** Sand drops vertically at steady mass rate μ = dm/dt onto a horizontal conveyor belt moving at constant speed v. Find the required horizontal motor force and power—and where half the power goes!

> **💡 The Irodov Trick:** External force equals rate of momentum gain F = v(dm/dt), so motor power is P = Fv = μv², while kinetic energy grows at only ½μv²!

**Step-by-Step Solution:**
1. Momentum delivered per second to falling sand: F = dp/dt = v (dm/dt) = μv.
2. Mechanical power supplied by motor: P_motor = F v = μv².
3. Rate of kinetic energy gain of sand: dK/dt = ½(dm/dt)v² = ½μv².
4. Exactly 50% (½μv²) is inevitably dissipated as friction heat while each grain accelerates up to belt speed!

**Final Answer:** `F = μv,   P_motor = μv²  (50% heat loss!)`

### #15 · Irodov 1.196 — Elastic Collision in COM Frame & Maximum Deflection Angle (`JEE Adv` · Collisions)
**Live Animated Visualizer:** [Open `#irodov-15` →](https://eabhisoft.github.io/physics-sim/#irodov-15)

**Problem:** A particle of mass m₁ collides elastically with a stationary mass m₂ (m₁ > m₂). Find the maximum possible laboratory scattering angle θ_max of m₁.

> **💡 The Irodov Trick:** In the COM frame, m₁’s velocity vector simply rotates on a circle of radius v₁* = m₂v₀/(m₁+m₂). Draw the tangent from the lab origin!

**Step-by-Step Solution:**
1. COM velocity V_cm = m₁v₀ / (m₁ + m₂); relative radius in velocity space is v₁* = m₂v₀ / (m₁ + m₂).
2. Since m₁ > m₂, V_cm > v₁*, so the lab origin lies OUTSIDE the scattering circle!
3. Maximum lab angle occurs when the final velocity vector is tangent to the circle.
4. Thus sin θ_max = v₁* / V_cm = m₂ / m₁.

**Final Answer:** `sin θ_max = m₂ / m₁   (for m₁ > m₂)`

### #16 · Irodov 1.212 — Minimum Impulse to Escape or Enter a Hohmann Transfer (`Olympiad` · Gravitation)
**Live Animated Visualizer:** [Open `#irodov-16` →](https://eabhisoft.github.io/physics-sim/#irodov-16)

**Problem:** A satellite orbits a planet in a circle of radius r₁. Find the minimum Δv boost needed to transfer elliptically to an outer circular orbit of radius r₂.

> **💡 The Irodov Trick:** Fire tangentially at perigee to match the transfer ellipse semi-major axis a = (r₁ + r₂)/2 using Vis-Viva!

**Step-by-Step Solution:**
1. Initial circular speed: v_c1 = √(GM / r₁).
2. Perigee speed of transfer ellipse (a = (r₁+r₂)/2): v_p = √[GM(2/r₁ − 2/(r₁+r₂))] = v_c1 √[2r₂/(r₁+r₂)].
3. First burn Δv₁ = v_c1 (√[2r₂/(r₁+r₂)] − 1); second circularization burn at apogee Δv₂ similarly.
4. Transfer time is exactly half the ellipse period: T_trans = π √[(r₁+r₂)³ / (8GM)].

**Final Answer:** `Δv₁ = √(GM/r₁) · [√(2r₂/(r₁+r₂)) − 1]`

### #17 · Irodov 1.224 — Uniform Gravity Inside an Eccentric Spherical Cavity (`Classic Trick` · Gravitation)
**Live Animated Visualizer:** [Open `#irodov-17` →](https://eabhisoft.github.io/physics-sim/#irodov-17)

**Problem:** Inside a uniform solid sphere of density ρ, a smaller spherical cavity is carved out with its center displaced by vector a from the sphere’s center. Find the gravitational field g inside the cavity.

> **💡 The Irodov Trick:** Principle of Superposition: treat the cavity as the full positive-density sphere PLUS a negative-density sphere (−ρ) centered at a!

**Step-by-Step Solution:**
1. Inside a uniform sphere of density ρ, field at position r is g₁(r) = −(4/3)πGρ r.
2. Superpose a negative-mass sphere (−ρ) at offset a: g₂(r) = +(4/3)πGρ (r − a).
3. Sum: g = g₁ + g₂ = −(4/3)πGρ a — COMPLETELY UNIFORM everywhere inside the cavity!
4. Amazingly, the field magnitude is independent of the cavity radius!

**Final Answer:** `g = −(4/3) π G ρ a   (Uniform everywhere inside!)`

### #18 · Irodov 1.236 — Gravitational Tunnel Through a Chord of Earth (`JEE Adv` · Gravitation)
**Live Animated Visualizer:** [Open `#irodov-18` →](https://eabhisoft.github.io/physics-sim/#irodov-18)

**Problem:** A smooth straight tunnel is drilled along ANY chord of a uniform Earth of radius R. Show that a dropped mail capsule executes SHM with period independent of the chord length!

> **💡 The Irodov Trick:** Only the radial component along the chord acts: F_x = −(GMm/R³) r cos θ = −(mg/R) x!

**Step-by-Step Solution:**
1. At distance x from the midpoint of the chord, radial distance is r and x = r cos θ.
2. Tangential gravitational force along tunnel: F_x = −(mg r / R)(x / r) = −(mg/R) x.
3. Notice r cancels out completely—exact Hooke’s law with k_eff = mg/R!
4. Period T = 2π √(R/g) ≈ 84.6 minutes (identical to a grazing LEO satellite!), one-way trip = 42.3 min.

**Final Answer:** `T = 2π √(R / g) ≈ 84.6 min   (One-way = 42.3 min)`

### #19 · Irodov 1.255 — The Rolling Spool / Yo-Yo Critical Pull Angle (`Classic Trick` · Rotation)
**Live Animated Visualizer:** [Open `#irodov-19` →](https://eabhisoft.github.io/physics-sim/#irodov-19)

**Problem:** A spool of outer radius R and inner axle radius r rests on a rough floor. A thread wound on the underside of the axle is pulled at angle α to the horizontal. Which way does the spool roll?

> **💡 The Irodov Trick:** Take torque about the Instantaneous Axis of Rotation (the floor contact point P)! Look at where the line of action of F passes relative to P.

**Step-by-Step Solution:**
1. Lever arm of tension F about floor contact point P is d = R cos α − r.
2. If cos α > r/R: line of action passes ABOVE P → clockwise torque → spool rolls FORWARD (toward you)!
3. If cos α < r/R: line of action passes BELOW P → counterclockwise torque → spool rolls BACKWARD (away from you)!
4. At exact critical angle cos α_c = r/R, torque about P is zero—the spool drags without rolling!

**Final Answer:** `Rolls forward if cos α > r/R, backward if cos α < r/R`

### #20 · Irodov 1.269 — Solid Cylinder Rolling on an Accelerated Plank (`Olympiad` · Rotation)
**Live Animated Visualizer:** [Open `#irodov-20` →](https://eabhisoft.github.io/physics-sim/#irodov-20)

**Problem:** A uniform solid cylinder of mass m rests on a horizontal plank pulled with constant horizontal acceleration a₀. Assuming no slipping, find the cylinder’s ground-frame acceleration a and required friction f.

> **💡 The Irodov Trick:** Pure rolling on a moving plank means the contact point matches the plank: a_cm − αR = a₀ (watch the signs carefully!).

**Step-by-Step Solution:**
1. Only horizontal force on cylinder is friction f forward: f = m a_cm.
2. Torque about COM spins cylinder backward (CCW): f R = I α = (½mR²) α ⇒ αR = 2 a_cm.
3. No-slip constraint at bottom contact: a_cm + αR = a₀ ⇒ 3 a_cm = a₀.
4. Hence a_cm = a₀ / 3 forward, f = m a₀ / 3, and required μ_s ≥ a₀ / (3g).

**Final Answer:** `a_cm = a₀ / 3,   f = m a₀ / 3`

### #21 · Irodov 1.278 — Slender Rod Falling Against a Smooth Vertical Wall (`Olympiad` · Rotation)
**Live Animated Visualizer:** [Open `#irodov-21` →](https://eabhisoft.github.io/physics-sim/#irodov-21)

**Problem:** A uniform rod of length l leans vertically against a smooth wall on a smooth floor and starts tipping slightly. At what angle θ with the vertical does its top end lose contact with the wall?

> **💡 The Irodov Trick:** While touching the wall, the rod’s COM moves along a circle of radius l/2! Maximize its horizontal speed v_x (since wall force N_w = m a_x vanishes when v_x peaks!).

**Step-by-Step Solution:**
1. COM coordinates while in contact: x = (l/2) sin θ, y = (l/2) cos θ; v_cm = (l/2) θ̇.
2. Energy conservation: ½(m l²/3) θ̇² = mg(l/2)(1 − cos θ) ⇒ θ̇² = (3g/l)(1 − cos θ).
3. Horizontal velocity v_x = (l/2) θ̇ cos θ ⇒ v_x² ∝ (1 − cos θ) cos²θ.
4. Set d/d(cos θ)[(1 − c)c²] = 0 ⇒ 2c − 3c² = 0 ⇒ cos θ = 2/3!

**Final Answer:** `cos θ = 2/3   (θ ≈ 48.2° — identical to the hemisphere!)`

### #22 · Irodov 1.287 — Center of Percussion (Sweet Spot of a Pivoted Rod) (`JEE Adv` · Rotation)
**Live Animated Visualizer:** [Open `#irodov-22` →](https://eabhisoft.github.io/physics-sim/#irodov-22)

**Problem:** A uniform rod of mass M and length l hangs freely from a top pivot. Where should an impulse J strike horizontally so that the pivot feels ZERO horizontal reaction jerk?

> **💡 The Irodov Trick:** Require the impulse’s translational kick J/M to exactly cancel the backward rotational kick at the pivot!

**Step-by-Step Solution:**
1. Linear impulse (with pivot impulse J_p = 0): J = M v_cm.
2. Angular impulse about COM: J (x − l/2) = I_cm ω = (Ml²/12) ω.
3. Pivot remains instantaneously stationary: v_cm = ω (l/2) ⇒ ω = 2J / (Ml).
4. Substitute ω: x − l/2 = (l²/12)(2/l) = l/6 ⇒ x = 2l / 3 (the Center of Percussion!).

**Final Answer:** `x = 2l / 3   from the pivot`

### #23 · Irodov 1.295 — Steady Precession of a Fast Spinning Gyroscope (`Olympiad` · Gyroscope)
**Live Animated Visualizer:** [Open `#irodov-23` →](https://eabhisoft.github.io/physics-sim/#irodov-23)

**Problem:** A symmetric gyroscope of moment of inertia I spins rapidly at ω around its axis, pivoted at distance l from its COM. Find its steady horizontal precession rate Ω.

> **💡 The Irodov Trick:** Gravity’s torque τ = mgl points HORIZONTALLY perpendicular to L, so dL/dt = τ swings the tip of L in a horizontal circle instead of letting it fall!

**Step-by-Step Solution:**
1. Spin angular momentum along axis: L = I ω (assuming ω ≫ Ω).
2. Gravitational torque about pivot: τ = m g l sin θ (perpendicular to L and vertical).
3. Tip of L sweeps circle of radius L sin θ at speed dL/dt = Ω (L sin θ).
4. Equate Ω L sin θ = mgl sin θ ⇒ Ω = m g l / (I ω) (independent of tilt angle θ!).

**Final Answer:** `Ω = m g l / (I ω)`

### #24 · Irodov 1.318 — Emptying Time of a Cylindrical Tank (Torricelli) (`JEE Adv` · Fluids)
**Live Animated Visualizer:** [Open `#irodov-24` →](https://eabhisoft.github.io/physics-sim/#irodov-24)

**Problem:** A cylindrical vessel of cross-section S₁ filled to height H has a small orifice of area S₂ ≪ S₁ at its bottom. Find the total time T to empty the tank completely.

> **💡 The Irodov Trick:** Combine continuity −S₁ dh/dt = S₂ √(2gh) and integrate h^{−1/2} dh from H down to 0.

**Step-by-Step Solution:**
1. Efflux speed at height h: v(h) = √(2gh).
2. Volume conservation: −S₁ dh = S₂ √(2gh) dt.
3. Separate variables: dt = −(S₁ / S₂√(2g)) h^{−1/2} dh.
4. Integrate h from H to 0: T = (S₁ / S₂) √(2H / g) (exactly TWICE the time if speed stayed constant!).

**Final Answer:** `T = (S₁ / S₂) √(2H / g)`

### #25 · Irodov 1.326 — Paraboloid Free Surface of a Rotating Liquid (`Classic Trick` · Fluids)
**Live Animated Visualizer:** [Open `#irodov-25` →](https://eabhisoft.github.io/physics-sim/#irodov-25)

**Problem:** A cylindrical bucket of liquid rotates uniformly about its vertical axis at angular velocity ω. Find the exact shape z(r) of the liquid’s free surface.

> **💡 The Irodov Trick:** In the rotating frame, the free surface is an equipotential perpendicular to g_eff = −g ẑ + ω²r r̂!

**Step-by-Step Solution:**
1. Slope of free surface is perpendicular to g_eff: dz/dr = (ω²r) / g.
2. Integrate radially from r = 0: z(r) = z₀ + ω²r² / (2g) — an exact Paraboloid of Revolution!
3. Notice the focal length of this liquid-mirror telescope is f = g / (2ω²)!
4. By volume conservation, the center dips by Δh/2 and the rim rises by Δh/2 where Δh = ω²R²/(2g).

**Final Answer:** `z(r) = z₀ + ω² r² / (2g)`

### #26 · Irodov 1.342 — Relativistic Muon Survival & Length Contraction (`JEE Adv` · Relativity)
**Live Animated Visualizer:** [Open `#irodov-26` →](https://eabhisoft.github.io/physics-sim/#irodov-26)

**Problem:** Cosmic-ray muons (proper lifetime τ₀ = 2.2 μs) are created 10 km up traveling at v = 0.995c. Why do they reach Earth’s surface when cτ₀ is only 660 m?

> **💡 The Irodov Trick:** Both frames agree on the outcome via complementary effects: Time Dilation in Earth’s frame, Length Contraction in the muon’s frame!

**Step-by-Step Solution:**
1. Lorentz factor γ = 1 / √(1 − 0.995²) ≈ 10.01.
2. Earth frame: muon’s clock runs 10× slower → dilated lifetime τ = γτ₀ ≈ 22 μs → range ≈ 6.6 km (large fraction survives!).
3. Muon frame: lifetime is still 2.2 μs, but the 10 km atmosphere contracts to L = L₀/γ ≈ 1.0 km!
4. Survival fraction N/N₀ = exp(−L₀ / (γvτ₀)) is strictly Lorentz-invariant.

**Final Answer:** `L_lab = γ v τ₀ = v τ₀ / √(1 − v²/c²)`

### #27 · Irodov 1.358 — Relativistic Inelastic Collision & Rest Mass Creation (`Olympiad` · Relativity)
**Live Animated Visualizer:** [Open `#irodov-27` →](https://eabhisoft.github.io/physics-sim/#irodov-27)

**Problem:** A particle of rest mass m and kinetic energy T collides head-on and sticks to an identical stationary particle. Find the rest mass M and velocity V of the composite particle.

> **💡 The Irodov Trick:** Use the Lorentz invariant four-momentum squared: (E_tot)² − (p_tot c)² = (M c²)²!

**Step-by-Step Solution:**
1. Initial total energy: E_tot = (mc² + T) + mc² = 2mc² + T.
2. Initial momentum: (p c)² = (mc² + T)² − (mc²)² = T² + 2mc²T.
3. Invariant mass squared: M²c⁴ = E_tot² − p²c² = 4m²c⁴ + 2mc²T.
4. Hence M = m √(4 + 2T/mc²) > 2m — kinetic energy literally converted into rest mass!

**Final Answer:** `M = m √[ 4 + 2T / (mc²) ]`

### #28 · Irodov 1.258 — Transition From Pure Sliding to Pure Rolling (Bowling Ball) (`JEE Adv` · Rotation)
**Live Animated Visualizer:** [Open `#irodov-28` →](https://eabhisoft.github.io/physics-sim/#irodov-28)

**Problem:** A uniform solid sphere of radius R is projected horizontally on a rough floor (friction μ) with initial speed v₀ and zero spin. Find the time t₁ and final speed v_f when pure rolling starts.

> **💡 The Irodov Trick:** Conserve angular momentum about ANY point on the floor—friction passes straight through the floor line, exerting ZERO torque!

**Step-by-Step Solution:**
1. Angular momentum about floor contact line before = after: m v₀ R = m v_f R + I_cm ω_f.
2. For solid sphere I_cm = (2/5)mR² and pure rolling ω_f = v_f / R.
3. Thus m v₀ R = (7/5) m v_f R ⇒ v_f = (5/7) v₀ (independent of μ!).
4. Time to reach v_f under friction a = −μg: t₁ = (v₀ − v_f)/(μg) = 2v₀ / (7μg).

**Final Answer:** `v_f = (5/7) v₀,   t₁ = 2v₀ / (7μg)`

### #29 · Irodov 1.132 — Minimum Speed to Loop a Vertical Circle (String vs. Rod) (`JEE Adv` · Work & Energy)
**Live Animated Visualizer:** [Open `#irodov-29` →](https://eabhisoft.github.io/physics-sim/#irodov-29)

**Problem:** Compare the minimum bottom speed v_min required for a bob to complete a full vertical circle of radius R when attached to (a) a massless string vs. (b) a massless rigid rod.

> **💡 The Irodov Trick:** A string cannot push (requires tension T ≥ 0 at top ⇒ v_top ≥ √(gR)); a rigid rod can support the bob (v_top → 0⁺ suffices)!

**Step-by-Step Solution:**
1. String: at apex, mg + T = mv_top²/R ⇒ T ≥ 0 requires v_top² ≥ gR.
2. Energy conservation: ½mv_min² = ½m(gR) + mg(2R) ⇒ v_min(string) = √(5gR).
3. Rigid rod: bob merely needs to reach apex with v_top → 0⁺.
4. Energy conservation: ½mv_min² = mg(2R) ⇒ v_min(rod) = √(4gR) = 2√(gR).

**Final Answer:** `String: √(5gR)   |   Rigid Rod: √(4gR)`

### #30 · Irodov 1.218 — Double-Star Binary Orbit Period (`Olympiad` · Gravitation)
**Live Animated Visualizer:** [Open `#irodov-30` →](https://eabhisoft.github.io/physics-sim/#irodov-30)

**Problem:** Two stars of masses m₁ and m₂ separated by distance d orbit their common centre of mass in circles under mutual gravity. Find their orbital period T.

> **💡 The Irodov Trick:** Use reduced mass μ = m₁m₂/(m₁+m₂) in the relative-coordinate equation: μ ω² d = G m₁ m₂ / d²!

**Step-by-Step Solution:**
1. Relative equation of motion: μ ω² d = G m₁ m₂ / d².
2. Divide by μ = m₁m₂/(m₁+m₂): ω² = G(m₁ + m₂) / d³.
3. Period T = 2π / ω = 2π √[ d³ / (G(m₁ + m₂)) ].
4. Both stars share the identical angular speed ω and orbit at radii r₁ = m₂d/(m₁+m₂), r₂ = m₁d/(m₁+m₂).

**Final Answer:** `T = 2π √[ d³ / G(m₁ + m₂) ]`

### #31 · Irodov 1.274 — Solid Sphere Rolling Inside a Fixed Concave Bowl (`Olympiad` · Rotation)
**Live Animated Visualizer:** [Open `#irodov-31` →](https://eabhisoft.github.io/physics-sim/#irodov-31)

**Problem:** A small uniform solid sphere of radius r rolls without slipping near the bottom of a large fixed spherical bowl of radius R. Find its small-oscillation period T.

> **💡 The Irodov Trick:** Write total energy in terms of angular position θ of the sphere’s center (at radius R − r): rolling adds factor (1 + β) = 7/5 to inertia!

**Step-by-Step Solution:**
1. Center of sphere moves along arc of radius (R − r): v_cm = (R − r) θ̇.
2. Pure rolling about center: K = ½m(1 + 2/5) v_cm² = (7/10) m(R − r)² θ̇².
3. Gravitational potential energy: U ≈ ½ m g (R − r) θ².
4. Equate d(K+U)/dt = 0 ⇒ ω² = 5g / [7(R − r)] ⇒ T = 2π √[7(R − r)/(5g)].

**Final Answer:** `T = 2π √[ 7(R − r) / (5g) ]`

### #32 · Irodov 1.304 — Elongation of a Heavy Rotating Rod Under Centrifugal Tension (`JEE Adv` · Elasticity)
**Live Animated Visualizer:** [Open `#irodov-32` →](https://eabhisoft.github.io/physics-sim/#irodov-32)

**Problem:** A uniform elastic rod of length l, density ρ, and Young’s modulus Y rotates in a horizontal plane about one end at angular speed ω. Find its total elastic elongation Δl.

> **💡 The Irodov Trick:** Tension T(x) is NOT uniform—integrate the centrifugal force of the outer segment from x to l first, then integrate strain T(x)/(AY)!

**Step-by-Step Solution:**
1. Tension at distance x from pivot supports the outer piece [x, l]: T(x) = ∫_x^l (ρA dr) ω² r = ½ρAω²(l² − x²).
2. Local stretch of element dx: d(Δl) = [T(x) / (AY)] dx = (ρω² / 2Y)(l² − x²) dx.
3. Integrate x from 0 to l: Δl = (ρω² / 2Y) [l³ − l³/3] = ρω² l³ / (3Y).
4. Maximum stress occurs at the pivot (x = 0): σ_max = ½ρω²l², setting the burst speed ω_max = √(2σ_u / ρ)/l.

**Final Answer:** `Δl = ρ ω² l³ / (3Y)`


---

## Part II — Thermodynamics & Molecular Physics

### #33 · Irodov 2.14 — Isothermal Barometric Formula & Atmospheric Scale Height (`JEE Adv` · Ideal Gas)
**Live Animated Visualizer:** [Open `#irodov-33` →](https://eabhisoft.github.io/physics-sim/#irodov-33)

**Problem:** Derive the variation of atmospheric pressure P(h) with altitude h in an isothermal column of gas of molar mass M at temperature T.

> **💡 The Irodov Trick:** Balance hydrostatic pressure drop dP = −ρg dh with the ideal gas density ρ = PM/(RT).

**Step-by-Step Solution:**
1. Hydrostatic equilibrium: dP = −ρ g dh = −(PM / RT) g dh.
2. Separate variables: dP / P = −(Mg / RT) dh.
3. Integrate from h = 0 (P₀) to h: P(h) = P₀ exp(−Mgh / RT).
4. Scale height H = RT/(Mg) ≈ 8.5 km for Earth’s air at 290 K.

**Final Answer:** `P(h) = P₀ exp(−Mgh / RT)`

### #34 · Irodov 2.28 — Molar Heat Capacity of a Polytropic Process (PVⁿ = const) (`Classic Trick` · First Law)
**Live Animated Visualizer:** [Open `#irodov-34` →](https://eabhisoft.github.io/physics-sim/#irodov-34)

**Problem:** An ideal gas with adiabatic index γ undergoes a polytropic process PVⁿ = const. Find its molar heat capacity C and the range of n where C is NEGATIVE!

> **💡 The Irodov Trick:** Divide the First Law dQ = nC_V dT + PdV by n dT and substitute dV/dT from PVⁿ = const!

**Step-by-Step Solution:**
1. From PV = RT and PVⁿ = const ⇒ TV^{n−1} = const ⇒ (dV/V) = −dT / [(n−1)T].
2. Work per mole per dT: P dV / dT = (RT/V)(dV/dT) = −R / (n − 1) = R / (1 − n).
3. Hence C = C_V + R / (1 − n) = R/(γ − 1) + R/(1 − n).
4. Amazingly, for 1 < n < γ, C < 0: adding heat makes the gas expand so strongly that its temperature DROPS!

**Final Answer:** `C = R/(γ − 1) + R/(1 − n)   (Negative for 1 < n < γ!)`

### #35 · Irodov 2.45 — Adiabatic Oscillation Frequency of a Piston (Rüchardt Experiment) (`Olympiad` · Thermodynamics)
**Live Animated Visualizer:** [Open `#irodov-35` →](https://eabhisoft.github.io/physics-sim/#irodov-35)

**Problem:** A frictionless piston of mass m and area S seals gas of volume V₀ and pressure P₀ inside a vertical adiabatic cylinder. Displace it slightly and find its SHM frequency ω.

> **💡 The Irodov Trick:** Fast small displacements are adiabatic (PV^γ = const), so ΔP = −γ(P₀/V₀) ΔV acts like a stiff pneumatic spring!

**Step-by-Step Solution:**
1. Differentiate PV^γ = const: dP / P₀ = −γ dV / V₀ = −γ (S x) / V₀.
2. Restoring force on piston: F = S dP = −(γ P₀ S² / V₀) x.
3. Effective spring stiffness k_eff = γ P₀ S² / V₀.
4. Angular frequency ω = √(k_eff / m) = S √(γ P₀ / (m V₀)) — used experimentally to measure γ!

**Final Answer:** `ω = S √(γ P₀ / m V₀)`

### #36 · Irodov 2.58 — Maximum Temperature Reached Along a Linear P–V Path (`JEE Adv` · First Law)
**Live Animated Visualizer:** [Open `#irodov-36` →](https://eabhisoft.github.io/physics-sim/#irodov-36)

**Problem:** One mole of ideal gas expands along the straight line P = P₀ − αV from V₁ to V₂. Find the maximum temperature T_max attained during the process.

> **💡 The Irodov Trick:** Express T(V) = PV/R = (P₀V − αV²)/R — an inverted parabola peaking cleanly at V* = P₀ / (2α)!

**Step-by-Step Solution:**
1. Ideal gas law along linear path: RT(V) = V(P₀ − αV) = P₀V − αV².
2. Differentiate with respect to V: d(RT)/dV = P₀ − 2αV = 0 ⇒ V* = P₀ / (2α).
3. Corresponding pressure P* = P₀ / 2 (exact midpoint of intercepts!).
4. Maximum temperature: T_max = P₀² / (4 α R).

**Final Answer:** `T_max = P₀² / (4 α R)   at V = P₀/(2α)`

### #37 · Irodov 2.72 — Maxwell–Boltzmann Most Probable vs. RMS Speed Ratio (`Classic Trick` · Kinetic Theory)
**Live Animated Visualizer:** [Open `#irodov-37` →](https://eabhisoft.github.io/physics-sim/#irodov-37)

**Problem:** From the 3D Maxwell speed distribution f(v) ∝ v² exp(−mv²/2kT), find the most probable speed v_p, mean speed ⟨v⟩, and rms speed v_rms, and the temperature at which v_p doubles.

> **💡 The Irodov Trick:** Maximize ln f(v) = 2 ln v − mv²/(2kT) for v_p; notice the factor v² comes from 3D spherical shell volume 4πv² dv!

**Step-by-Step Solution:**
1. Set d(ln f)/dv = 2/v − mv/(kT) = 0 ⇒ v_p = √(2kT/m) = √(2RT/M).
2. Integrate ∫ v f(v) dv ⇒ ⟨v⟩ = √(8RT / πM); integrate ∫ v² f(v) dv ⇒ v_rms = √(3RT/M).
3. Universal ratios: v_p : ⟨v⟩ : v_rms = √2 : √(8/π) : √3 ≈ 1.414 : 1.596 : 1.732.
4. Because v_p ∝ √T, doubling v_p requires quadrupling absolute temperature (4T).

**Final Answer:** `v_p = √(2RT/M) < ⟨v⟩ = √(8RT/πM) < v_rms = √(3RT/M)`

### #38 · Irodov 2.91 — Mean Free Path & Effusion Rate Through a Pinhole (`JEE Adv` · Kinetic Theory)
**Live Animated Visualizer:** [Open `#irodov-38` →](https://eabhisoft.github.io/physics-sim/#irodov-38)

**Problem:** Find the mean free path λ of gas molecules of diameter d at pressure P and temperature T, and show how λ behaves during an isothermal vs. isochoric heating process.

> **💡 The Irodov Trick:** Relative collision speed brings in the famous √2 factor: λ = 1 / (√2 π d² n)!

**Step-by-Step Solution:**
1. Number density n = P / (k_B T).
2. Collision cross-section σ = π d²; average relative speed v_rel = √2 ⟨v⟩.
3. Mean free path: λ = 1 / (√2 π d² n) = k_B T / (√2 π d² P).
4. Isochoric (n = const): λ stays CONSTANT as T rises! Isobaric (P = const): λ grows linearly with T.

**Final Answer:** `λ = k_B T / (√2 π d² P)`

### #39 · Irodov 2.114 — Otto Cycle (Internal Combustion) Thermal Efficiency (`JEE Adv` · Heat Engines)
**Live Animated Visualizer:** [Open `#irodov-39` →](https://eabhisoft.github.io/physics-sim/#irodov-39)

**Problem:** An ideal gas engine operates on the Otto cycle: two adiabats and two isochores with compression ratio r = V_max / V_min. Derive its thermal efficiency η.

> **💡 The Irodov Trick:** Along both adiabats TV^{γ−1} = const share the exact same volume ratio r, so temperatures cancel cleanly!

**Step-by-Step Solution:**
1. Heat enters along isochore 2→3: Q_in = n C_V (T₃ − T₂).
2. Heat leaves along isochore 4→1: Q_out = n C_V (T₄ − T₁).
3. Adiabats give T₂/T₁ = T₃/T₄ = r^{γ−1} ⇒ (T₄ − T₁)/(T₃ − T₂) = r^{1−γ}.
4. Efficiency η = 1 − Q_out/Q_in = 1 − 1 / r^{γ−1}.

**Final Answer:** `η_Otto = 1 − 1 / r^{γ−1}`

### #40 · Irodov 2.129 — Maximum Work Extractable From Two Finite Thermal Bodies (`Olympiad` · Entropy)
**Live Animated Visualizer:** [Open `#irodov-40` →](https://eabhisoft.github.io/physics-sim/#irodov-40)

**Problem:** Two identical solid bodies of constant heat capacity C at initial temperatures T₁ and T₂ are used to power a reversible heat engine until they equalize. Find the final temperature T_f and maximum work W_max!

> **💡 The Irodov Trick:** For maximum work, the process must be REVERSIBLE (ΔS_total = 0), giving the GEOMETRIC mean √(T₁T₂) instead of the arithmetic mean!

**Step-by-Step Solution:**
1. Total entropy change = 0: C ln(T_f / T₁) + C ln(T_f / T₂) = 0.
2. Solve: T_f² = T₁ T₂ ⇒ T_f = √(T₁ T₂) < (T₁ + T₂)/2!
3. By energy conservation, the missing thermal energy became mechanical work:
4. W_max = C(T₁ + T₂ − 2T_f) = C (√T₁ − √T₂)².

**Final Answer:** `T_f = √(T₁ T₂),   W_max = C (√T₁ − √T₂)²`

### #41 · Irodov 2.156 — Coalescence of Two Soap Bubbles Under Isothermal Conditions (`Classic Trick` · Surface Tension)
**Live Animated Visualizer:** [Open `#irodov-41` →](https://eabhisoft.github.io/physics-sim/#irodov-41)

**Problem:** Two soap bubbles of radii r₁ and r₂ coalesce isothermally in vacuum vs. under atmospheric pressure P₀ into a single bubble of radius R. Find R and check what happens to surface area!

> **💡 The Irodov Trick:** Conserve total moles of trapped air (P₁V₁ + P₂V₂ = P_f V_f) where each soap bubble has TWO surfaces: P_in = P₀ + 4σ/r!

**Step-by-Step Solution:**
1. Isothermal gas conservation: (P₀ + 4σ/r₁)r₁³ + (P₀ + 4σ/r₂)r₂³ = (P₀ + 4σ/R)R³.
2. Rearrange: P₀(R³ − r₁³ − r₂³) + 4σ(R² − r₁² − r₂²) = 0.
3. In vacuum (P₀ = 0): R = √(r₁² + r₂²) — surface area is conserved!
4. In air (P₀ > 0): since R³ > r₁³ + r₂³, surface area actually SHRINKS slightly (R < √(r₁²+r₂²)) to minimize free energy.

**Final Answer:** `P₀(R³ − r₁³ − r₂³) + 4σ(R² − r₁² − r₂²) = 0`

### #42 · Irodov 2.174 — Capillary Rise in a Tube of Insufficient Length (`JEE Adv` · Surface Tension)
**Live Animated Visualizer:** [Open `#irodov-42` →](https://eabhisoft.github.io/physics-sim/#irodov-42)

**Problem:** Water rises to height H in a long capillary tube of radius r. If the tube is cut to height h < H, does water overflow like a fountain?

> **💡 The Irodov Trick:** Perpetual motion is forbidden! Instead, the meniscus flattens out to a larger radius of curvature R′ = r / cos θ′ so 2σ/R′ = ρgh.

**Step-by-Step Solution:**
1. Normal equilibrium rise: H = 2σ cos θ₀ / (ρgr).
2. When truncated at h < H, water climbs to the rim and stops; the contact angle increases to θ′.
3. Equilibrium at rim: 2σ cos θ′ / (ρgr) = h ⇒ cos θ′ = (h/H) cos θ₀.
4. Meniscus radius increases to R′ = 2σ / (ρgh) > r.

**Final Answer:** `No overflow! New meniscus radius R′ = 2σ / (ρgh)`

### #43 · Irodov 2.198 — Van der Waals Critical Constants & Critical Compressibility (`Olympiad` · Real Gases)
**Live Animated Visualizer:** [Open `#irodov-43` →](https://eabhisoft.github.io/physics-sim/#irodov-43)

**Problem:** For a Van der Waals gas (P + a/V²)(V − b) = RT, find the critical point (P_c, V_c, T_c) and show that P_c V_c / (RT_c) = 3/8 universally!

> **💡 The Irodov Trick:** At the critical isotherm inflection point, ALL THREE roots of the cubic in V merge: (∂P/∂V)_T = 0 and (∂²P/∂V²)_T = 0.

**Step-by-Step Solution:**
1. Write cubic: V³ − (b + RT/P)V² + (a/P)V − ab/P = 0.
2. At critical point this equals (V − V_c)³ = V³ − 3V_c V² + 3V_c² V − V_c³.
3. Match coefficients: V_c = 3b,  P_c = a / (27b²),  T_c = 8a / (27Rb).
4. Compute universal ratio: Z_c = P_c V_c / (RT_c) = 3/8 = 0.375 for every VdW gas!

**Final Answer:** `V_c = 3b,  P_c = a/(27b²),  T_c = 8a/(27Rb),  Z_c = 3/8`

### #44 · Irodov 2.226 — Steady-State Temperature Profile of a Spherical Thermal Shell (`JEE Adv` · Heat Transfer)
**Live Animated Visualizer:** [Open `#irodov-44` →](https://eabhisoft.github.io/physics-sim/#irodov-44)

**Problem:** A hollow spherical shell of inner radius r₁ (at T₁) and outer radius r₂ (at T₂) has thermal conductivity k. Find the steady heat flux Φ and temperature T(r).

> **💡 The Irodov Trick:** In steady state with no internal sources, the total heat current Φ = −k(4πr²) dT/dr is constant across every concentric sphere!

**Step-by-Step Solution:**
1. Separate variables: dT = −(Φ / 4πk) dr / r².
2. Integrate from r₁ to r₂: T₁ − T₂ = (Φ / 4πk)(1/r₁ − 1/r₂).
3. Thermal resistance R_th = (r₂ − r₁) / (4πk r₁ r₂).
4. Temperature profile varies as 1/r (NOT linearly!): T(r) = T₁ − (T₁−T₂)[(1/r₁ − 1/r)/(1/r₁ − 1/r₂)].

**Final Answer:** `Φ = 4πk r₁ r₂ (T₁ − T₂) / (r₂ − r₁)`

### #45 · Irodov 2.39 — Entropy & Work of Irreversible Free Expansion vs. Reversible Isotherm (`Classic Trick` · First Law)
**Live Animated Visualizer:** [Open `#irodov-45` →](https://eabhisoft.github.io/physics-sim/#irodov-45)

**Problem:** One mole of ideal gas doubles its volume (V → 2V) first via adiabatic free expansion into vacuum, and second via a reversible isotherm. Compare Q, W, ΔU, and ΔS.

> **💡 The Irodov Trick:** ΔU and ΔS are STATE functions—so ΔS = R ln 2 is IDENTICAL in both processes even though Q = 0 in free expansion!

**Step-by-Step Solution:**
1. Free expansion: W = 0, Q = 0 ⇒ ΔU = 0 ⇒ T_f = T_i (for ideal gas).
2. Reversible isotherm: ΔU = 0, W = Q = RT ln 2.
3. To compute ΔS for irreversible free expansion, integrate dQ_rev/T along a reversible isotherm connecting the same endpoints:
4. ΔS_gas = R ln 2 in BOTH cases; ΔS_universe = R ln 2 > 0 (free) vs. 0 (reversible).

**Final Answer:** `Free: Q=W=0, ΔS = R ln 2  |  Rev: Q=W=RT ln 2, ΔS = R ln 2`

### #46 · Irodov 2.64 — Heating a Gas Inside a Spring-Loaded Piston Cylinder (`JEE Adv` · Thermodynamics)
**Live Animated Visualizer:** [Open `#irodov-46` →](https://eabhisoft.github.io/physics-sim/#irodov-46)

**Problem:** An ideal gas is trapped beneath a piston connected to a Hookean spring (k) whose natural length coincides with V = 0. Find the molar heat capacity C during slow heating.

> **💡 The Irodov Trick:** Since P = F/S = kx/S = (k/S²)V, pressure is strictly proportional to V (PV^{−1} = const ⇒ polytropic index n = −1)!

**Step-by-Step Solution:**
1. Force balance: P = (k/S²) V ⇒ P/V = const ⇒ PV^{−1} = const.
2. Substitute polytropic exponent n = −1 into C = C_V + R/(1 − n).
3. Obtain C = C_V + R / 2!
4. Half of the extra energy goes into gas kinetic energy, and the spring absorbs ½PdV = ½RdT per mole.

**Final Answer:** `C = C_V + R / 2`

### #47 · Irodov 2.118 — Efficiency of a Triangular Cycle on a P–V Diagram (`Olympiad` · Heat Engines)
**Live Animated Visualizer:** [Open `#irodov-47` →](https://eabhisoft.github.io/physics-sim/#irodov-47)

**Problem:** An ideal monatomic gas runs a clockwise triangular cycle connecting (P₀, V₀) → (3P₀, V₀) → (P₀, 3V₀) → (P₀, V₀). Find its exact efficiency η.

> **💡 The Irodov Trick:** Careful! Along the diagonal leg (3P₀, V₀) → (P₀, 3V₀), heat flows IN during the first half and OUT during the second half—find where dQ = 0!

**Step-by-Step Solution:**
1. Net work = area of triangle = ½(2V₀)(2P₀) = 2 P₀ V₀.
2. Isochoric leg 1→2 absorbs Q₁₂ = (3/2)V₀(2P₀) = 3 P₀ V₀.
3. Along diagonal P(V) = 4P₀ − (P₀/V₀)V: dQ = (3/2)VdP + (5/2)PdV = 0 at V* = (5/2)V₀? Actually dQ = [10P₀ − 4(P₀/V₀)V]dV = 0 at V* = 2.5V₀? Wait: (3/2)V(−P₀/V₀)+(5/2)(4P₀−P₀V/V₀) = P₀(10 − 4V/V₀) = 0 ⇒ V* = 2.5V₀!
4. Integrate dQ from V₀ to 2.5V₀: Q_diag,in = (9/4)P₀V₀ ⇒ Q_in = 5.25 P₀V₀ ⇒ η = 2 / 5.25 = 8/21 ≈ 38.1%!

**Final Answer:** `η = 8 / 21 ≈ 38.1%  (Classic HCV/Irodov trap!)`

### #48 · Irodov 2.244 — Cooling Time & Equilibrium Temperature With Radiation Shields (`JEE Adv` · Radiation)
**Live Animated Visualizer:** [Open `#irodov-48` →](https://eabhisoft.github.io/physics-sim/#irodov-48)

**Problem:** Two large parallel blackbody plates at T₁ and T₂ exchange radiant heat. Insert N identical thin black radiation shields between them. By what factor does heat flux drop?

> **💡 The Irodov Trick:** Each shield sits in radiative steady state (σT_k⁴ is arithmetic in T⁴!), adding N identical thermal radiation resistances in series!

**Step-by-Step Solution:**
1. Without shields: Φ₀ = σ(T₁⁴ − T₂⁴).
2. With N shields, flux between every adjacent pair is identical: Φ = σ(T_k⁴ − T_{k+1}⁴).
3. Summing all (N + 1) gaps telescopes: (N + 1)Φ = σ(T₁⁴ − T₂⁴).
4. Hence Φ = Φ₀ / (N + 1) — adding just 1 shield cuts heat loss in HALF!

**Final Answer:** `Φ_N = Φ₀ / (N + 1)`


---

## Part III — Electrodynamics

### #49 · Irodov 3.12 — Maximum Axial Electric Field of a Uniformly Charged Ring (`Classic Trick` · Electrostatics)
**Live Animated Visualizer:** [Open `#irodov-49` →](https://eabhisoft.github.io/physics-sim/#irodov-49)

**Problem:** A thin ring of radius R carries total charge Q. Find the axial distance x where E(x) is maximum and the SHM period of a small opposite charge −q released near the center.

> **💡 The Irodov Trick:** Differentiate E(x) = kQx / (R² + x²)^{3/2}: it vanishes at x = 0 and x → ∞, peaking cleanly at x = ±R/√2!

**Step-by-Step Solution:**
1. Axial field: E(x) = (1/4πε₀) Qx / (R² + x²)^{3/2}.
2. Set dE/dx = 0 ⇒ (R² + x²) − 3x² = 0 ⇒ x = ±R / √2.
3. Peak field magnitude: E_max = Q / (6√3 π ε₀ R²).
4. For |x| ≪ R: F = −(kQq/R³) x ⇒ SHM with T = 2π √(4πε₀ m R³ / Qq).

**Final Answer:** `x_max = ±R / √2,   T_small = 2π √(4πε₀ m R³ / Qq)`

### #50 · Irodov 3.38 — Uniform Electric Field Inside an Eccentric Charged Sphere Cavity (`Classic Trick` · Gauss Law)
**Live Animated Visualizer:** [Open `#irodov-50` →](https://eabhisoft.github.io/physics-sim/#irodov-50)

**Problem:** A sphere of uniform volume charge density ρ has a spherical cavity offset by vector a from its center. Find the electric field E inside the cavity.

> **💡 The Irodov Trick:** Exact electrostatic twin of Irodov 1.224: superpose +ρ sphere and −ρ cavity sphere using Gauss’s Law E = ρr/(3ε₀)!

**Step-by-Step Solution:**
1. Field inside full +ρ sphere: E₁ = ρ r / (3ε₀).
2. Field of superposed −ρ sphere centered at a: E₂ = −ρ (r − a) / (3ε₀).
3. Total field inside cavity: E = E₁ + E₂ = ρ a / (3ε₀) — completely uniform and pointing along a!
4. Independent of both cavity radius and position inside the cavity!

**Final Answer:** `E = ρ a / (3ε₀)   (Strictly uniform!)`

### #51 · Irodov 3.55 — Method of Images: Point Charge Near a Grounded Conducting Plane (`Olympiad` · Conductors)
**Live Animated Visualizer:** [Open `#irodov-51` →](https://eabhisoft.github.io/physics-sim/#irodov-51)

**Problem:** A point charge +q is held at distance d above an infinite grounded conducting plane. Find the attractive force on q, induced surface charge density σ(r), and work to pull q to infinity.

> **💡 The Irodov Trick:** Replace the entire conductor with a single virtual image charge −q at distance d BELOW the plane—it matches V = 0 on the plane identically!

**Step-by-Step Solution:**
1. Potential above plane (z ≥ 0) equals dipole potential of +q at +d and −q at −d.
2. Force on +q equals Coulomb attraction to image −q at distance 2d: F = q² / (16πε₀ d²).
3. Induced charge density: σ(r) = ε₀ E_z(0) = −qd / [2π (r² + d²)^{3/2}] (integrates to −q!).
4. Careful! Interaction energy is HALF the dipole energy (field exists only in z > 0): U = −q² / (16πε₀ d)!

**Final Answer:** `F = q² / (16πε₀ d²),   W_∞ = q² / (16πε₀ d)`

### #52 · Irodov 3.74 — Electrostatic Pull-In Force on a Dielectric Slab (`JEE Adv` · Capacitors)
**Live Animated Visualizer:** [Open `#irodov-52` →](https://eabhisoft.github.io/physics-sim/#irodov-52)

**Problem:** A dielectric slab (permittivity ε, thickness d, width b) is partially inserted into a parallel-plate capacitor kept at constant voltage V. Find the inward force F sucking the slab in.

> **💡 The Irodov Trick:** At constant V, the battery also does work! Therefore F = +(∂U/∂x)_V = +½ V² (dC/dx) (positive sign, unlike constant Q where F = −(∂U/∂x)_Q)!

**Step-by-Step Solution:**
1. Capacitance with insertion length x: C(x) = (ε₀ b / d) [L + (ε − 1) x].
2. Wait—for constant V, dW_mech = dW_battery − dU = V dQ − d(½CV²) = +½ V² dC.
3. Thus F_in = +½ V² (dC/dx) = (ε₀ (ε − 1) b V²) / (2d) — constant regardless of x!
4. Because F is constant, a frictionless slab released at the edge oscillates back and forth with non-harmonic sawtooth acceleration!

**Final Answer:** `F = ε₀ (ε − 1) b V² / (2d)`

### #53 · Irodov 3.92 — Electrostatic Self-Energy & Electrostatic Pressure of a Charged Shell (`Olympiad` · Electrostatics)
**Live Animated Visualizer:** [Open `#irodov-53` →](https://eabhisoft.github.io/physics-sim/#irodov-53)

**Problem:** A conducting soap bubble of radius R carries charge Q. Find the outward electrostatic pressure P_e tending to burst the shell.

> **💡 The Irodov Trick:** The charge on an element dA feels ONLY the field from the *rest* of the shell—which is E_self = ½ E_outside = σ / (2ε₀)!

**Step-by-Step Solution:**
1. Just outside conductor: E_out = σ/ε₀; just inside: E_in = 0.
2. Field of local patch dA is ±σ/(2ε₀); subtracting it leaves E_rest = σ / (2ε₀) outward.
3. Force per unit area: P_e = σ E_rest = σ² / (2ε₀) = ½ ε₀ E² (identical to field energy density!).
4. Equivalently, virtual work dU/d(4πR² dr) = P_e confirms ½ε₀E².

**Final Answer:** `P_e = σ² / (2ε₀) = ½ ε₀ E²`

### #54 · Irodov 3.124 — Uncharged Conducting Sphere Placed in a Uniform Electric Field (`Olympiad` · Conductors)
**Live Animated Visualizer:** [Open `#irodov-54` →](https://eabhisoft.github.io/physics-sim/#irodov-54)

**Problem:** An uncharged conducting sphere of radius R is placed in an initially uniform field E₀. Find the induced surface charge density σ(θ) and the maximum field on the sphere.

> **💡 The Irodov Trick:** Superpose the uniform field E₀ with an induced central point dipole p = 4πε₀ R³ E₀ so that the sphere surface r = R stays at V = 0!

**Step-by-Step Solution:**
1. Outside potential: V(r,θ) = −E₀ r cos θ + (p cos θ) / (4πε₀ r²).
2. Set V(R,θ) = 0 ⇒ p = 4πε₀ R³ E₀.
3. Radial field at r = R: E_r(R,θ) = −∂V/∂r|_{r=R} = 3 E₀ cos θ (3× field enhancement at poles!).
4. Induced surface charge density: σ(θ) = ε₀ E_r(R,θ) = 3 ε₀ E₀ cos θ.

**Final Answer:** `σ(θ) = 3 ε₀ E₀ cos θ,   E_max = 3 E₀`

### #55 · Irodov 3.148 — Resistance Between Adjacent Nodes of an Infinite 2D Square Grid (`Classic Trick` · Circuits)
**Live Animated Visualizer:** [Open `#irodov-55` →](https://eabhisoft.github.io/physics-sim/#irodov-55)

**Problem:** An infinite 2D square wire grid has identical resistors r along every edge. Find the exact equivalent resistance R_AB between two adjacent grid nodes A and B.

> **💡 The Irodov Trick:** Principle of Superposition! Inject +I into A (flowing symmetrically to ∞ as I/4 per edge), then extract −I from B (drawing I/4 from each of B’s 4 edges)!

**Step-by-Step Solution:**
1. Case 1 (inject +I at A, drain at ∞): by 4-fold symmetry, edge AB carries I/4 from A → B.
2. Case 2 (inject at ∞, extract −I at B): by 4-fold symmetry, edge AB carries I/4 from A → B.
3. Superpose both: total current enters A (+I), exits B (−I), and edge AB carries I/4 + I/4 = I/2!
4. Voltage drop V_AB = (I/2) r ⇒ R_AB = V_AB / I = r / 2!

**Final Answer:** `R_AB = r / 2   (Pure symmetry magic!)`

### #56 · Irodov 3.154 — Infinite Resistor Ladder & the Golden Ratio (`Classic Trick` · Circuits)
**Live Animated Visualizer:** [Open `#irodov-56` →](https://eabhisoft.github.io/physics-sim/#irodov-56)

**Problem:** Find the input resistance R_eq of an infinite ladder network built from repeating L-sections of series resistor r₁ and shunt resistor r₂ (with r₁ = r₂ = r).

> **💡 The Irodov Trick:** Self-similarity: cutting off the first L-section leaves the EXACT same infinite ladder of resistance R_eq!

**Step-by-Step Solution:**
1. Replace everything past the first node by R_eq: R_eq = r₁ + (r₂ || R_eq).
2. Expand: R_eq = r₁ + (r₂ R_eq) / (r₂ + R_eq) ⇒ R_eq² − r₁ R_eq − r₁ r₂ = 0.
3. Take the positive root: R_eq = ½ [ r₁ + √(r₁² + 4 r₁ r₂) ].
4. For r₁ = r₂ = r: R_eq = [(1 + √5) / 2] r = φ r ≈ 1.618 r (the Golden Ratio!).

**Final Answer:** `R_eq = ½ [ r₁ + √(r₁² + 4 r₁ r₂) ]  (= φr if r₁ = r₂ = r)`

### #57 · Irodov 3.172 — Universal 50% Heat Dissipation in Capacitor Charging / Sharing (`JEE Adv` · RC Circuits)
**Live Animated Visualizer:** [Open `#irodov-57` →](https://eabhisoft.github.io/physics-sim/#irodov-57)

**Problem:** Two capacitors C₁ (charged to V₀) and C₂ (uncharged) are connected through a resistor R. Find the total heat dissipated in R.

> **💡 The Irodov Trick:** Conserve total charge Q = C₁V₀; heat equals ΔU = U_i − U_f, completely independent of the resistance R!

**Step-by-Step Solution:**
1. Common final voltage: V_f = C₁ V₀ / (C₁ + C₂).
2. Initial energy U_i = ½ C₁ V₀²; final energy U_f = ½ (C₁ + C₂) V_f² = ½ C₁² V₀² / (C₁ + C₂).
3. Heat dissipated: H = U_i − U_f = ½ [ C₁ C₂ / (C₁ + C₂) ] V₀².
4. Even as R → 0, the exact same ½ C_eff V₀² energy is lost to electromagnetic radiation and spark resistance!

**Final Answer:** `H = ½ [ C₁ C₂ / (C₁ + C₂) ] V₀²`

### #58 · Irodov 3.196 — Self-Discharge Time Constant of a Leaky Dielectric Capacitor (`Olympiad` · Current & Fields)
**Live Animated Visualizer:** [Open `#irodov-58` →](https://eabhisoft.github.io/physics-sim/#irodov-58)

**Problem:** A capacitor of arbitrary geometry is filled with a slightly conducting homogeneous medium (permittivity ε, resistivity ρ). Find its self-discharge time constant τ.

> **💡 The Irodov Trick:** Both capacitance C = Q/V and conductance G = I/V share the exact same geometric integral ∮ E·dA / ∫ E·dl — so geometry cancels completely!

**Step-by-Step Solution:**
1. By Gauss’s Law: Q = ε ε₀ ∮ E · dA.
2. By microscopic Ohm’s Law J = E/ρ: leakage current I = (1/ρ) ∮ E · dA = Q / (ρ ε ε₀).
3. Thus dQ/dt = −I = −Q / (ρ ε ε₀) ⇒ Q(t) = Q₀ exp(−t / τ).
4. Relaxation time τ = RC = ρ ε ε₀ — 100% independent of plate shape, spacing, or area!

**Final Answer:** `τ = R C = ρ ε ε₀   (Geometry-independent!)`

### #59 · Irodov 3.214 — Magnetic Field Uniformity of Helmholtz Coils (`JEE Adv` · Magnetism)
**Live Animated Visualizer:** [Open `#irodov-59` →](https://eabhisoft.github.io/physics-sim/#irodov-59)

**Problem:** Two identical circular coils of radius R carrying equal co-directional currents I are placed coaxially at separation d. Find the separation d that produces the flattest possible magnetic field at the midpoint.

> **💡 The Irodov Trick:** By symmetry dB/dx = 0 automatically at midpoint; set the SECOND derivative d²B/dx² = 0 to flatten curvature!

**Step-by-Step Solution:**
1. Axial field of one coil at offset x: B(x) = μ₀ I R² / [2 (R² + x²)^{3/2}].
2. Midpoint sits at x = ±d/2 from each coil. Set d²B/dx²|_{x=d/2} = 0.
3. Differentiate twice: (R² + x²) − 5x² = 0 ⇒ 4x² = R² ⇒ x = R/2.
4. Hence optimal separation d = 2x = R, giving B_mid = (4/5)^{3/2} (μ₀ I / R) ≈ 0.7155 μ₀ I / R.

**Final Answer:** `d = R,   B_mid = (4/5)^{3/2} (μ₀ I / R)`

### #60 · Irodov 3.252 — Magnetic Mirror Trap & Adiabatic Invariant μ (`Olympiad` · Magnetism)
**Live Animated Visualizer:** [Open `#irodov-60` →](https://eabhisoft.github.io/physics-sim/#irodov-60)

**Problem:** A charged particle spirals into a converging magnetic field B(z) with pitch angle α₀ where B = B₀. At what field strength B_max does the particle reflect back?

> **💡 The Irodov Trick:** Magnetic flux through the cyclotron orbit (equivalently orbital magnetic moment μ = mv_⊥² / 2B) is conserved as an adiabatic invariant!

**Step-by-Step Solution:**
1. Static B does zero work ⇒ total speed v = const.
2. Adiabatic invariance of magnetic moment: sin²α(z) / B(z) = sin²α₀ / B₀ = const.
3. Reflection occurs when pitch angle reaches α = 90° (v_∥ = 0, sin α = 1).
4. Therefore B_reflect = B₀ / sin²α₀ — particles inside the loss cone (sin²α₀ < B₀/B_max) escape!

**Final Answer:** `B_reflect = B₀ / sin²α₀   (Loss cone: sin α₀ < √(B₀/B_max))`

### #61 · Irodov 3.274 — Conducting Rod Sliding Down Tilted Rails in a Magnetic Field (`JEE Adv` · EM Induction)
**Live Animated Visualizer:** [Open `#irodov-61` →](https://eabhisoft.github.io/physics-sim/#irodov-61)

**Problem:** A rod of mass m and length l slides smoothly down parallel rails inclined at α (shorted via resistor R) inside a vertical uniform magnetic field B. Find its terminal speed v_term.

> **💡 The Irodov Trick:** Watch the angle! Only the component of B perpendicular to the rail plane (B cos α) generates motional EMF and retarding magnetic force along the rails!

**Step-by-Step Solution:**
1. Motional EMF: E = (v × B)·l = B l v cos α ⇒ current I = (B l v cos α) / R.
2. Horizontal magnetic force F_B = I l B; its component UP the incline is F_B cos α = B² l² v cos²α / R.
3. At terminal velocity, F_B cos α = mg sin α.
4. Solve: v_term = (m g R sin α) / (B² l² cos²α).

**Final Answer:** `v_term = (m g R sin α) / (B² l² cos²α)`

### #62 · Irodov 3.298 — Faraday Homopolar Disc Generator (`Classic Trick` · EM Induction)
**Live Animated Visualizer:** [Open `#irodov-62` →](https://eabhisoft.github.io/physics-sim/#irodov-62)

**Problem:** A copper disc of radius R rotates at constant angular speed ω in a uniform axial magnetic field B. Find the EMF induced between the axle and the rim.

> **💡 The Irodov Trick:** Integrate radial motional EMF dE = (v × B)·dr = (ω r B) dr from r = 0 to R—a DC generator with NO commutator!

**Step-by-Step Solution:**
1. An electron at radius r moves tangentially at v = ωr, experiencing radial Lorentz force eωrB.
2. Integrate electric field from center to rim: E = ∫₀^R B ω r dr = ½ B ω R².
3. Equivalently, any radial spoke sweeps area ΔA = ½ R² (ω dt) per dt ⇒ dΦ/dt = ½ B ω R².
4. With external load R_load, magnetic braking torque τ = ½ I B R² opposes the shaft rotation.

**Final Answer:** `E = ½ B ω R²`

### #63 · Irodov 3.314 — The Betatron 2:1 Magnetic Flux Condition (`Olympiad` · EM Induction)
**Live Animated Visualizer:** [Open `#irodov-63` →](https://eabhisoft.github.io/physics-sim/#irodov-63)

**Problem:** In a Betatron electron accelerator, a rising axisymmetric magnetic field both accelerates electrons tangentially (Faraday’s Law) and holds them on a FIXED circular radius R. What condition links B(R) to the average field ⟨B⟩ inside the orbit?

> **💡 The Irodov Trick:** Match the momentum boost dp/dt = e E_ind = e(R/2) d⟨B⟩/dt with the cyclotron orbit condition p = e R B(R)!

**Step-by-Step Solution:**
1. Faraday’s Law on orbit of radius R: 2πR E = dΦ/dt = πR² d⟨B⟩/dt ⇒ E = (R/2) d⟨B⟩/dt.
2. Tangential acceleration: dp/dt = e E = (eR/2) d⟨B⟩/dt.
3. Fixed orbital radius R requires p = e R B_orbit ⇒ dp/dt = e R dB_orbit/dt.
4. Equating both yields the famous Widerøe / Betatron 2:1 rule: B_orbit = ½ ⟨B⟩!

**Final Answer:** `B_orbit = ½ ⟨B⟩_enclosed   (Widerøe 2:1 Condition)`

### #64 · Irodov 3.336 — Current Division Between Two Parallel Inductors & Flux Conservation (`JEE Adv` · Inductance)
**Live Animated Visualizer:** [Open `#irodov-64` →](https://eabhisoft.github.io/physics-sim/#irodov-64)

**Problem:** A superconducting loop (R = 0) of self-inductance L carries zero initial current when an external magnetic flux Φ_ext is turned on. Find the induced persistent current I.

> **💡 The Irodov Trick:** Zero resistance means total magnetic flux Φ_total = Φ_ext + L I can NEVER change (dΦ_total/dt = −IR = 0)!

**Step-by-Step Solution:**
1. Kirchhoff’s Law for closed superconducting loop: −dΦ_ext/dt − L dI/dt = I R = 0.
2. Integrate directly in time: Φ_ext(t) + L I(t) = const = 0.
3. Therefore I = −Φ_ext / L (exact Meissner-like flux trapping!).
4. Switching off the external field leaves a persistent superconducting current!

**Final Answer:** `I = −Φ_ext / L   (Total flux strictly conserved!)`

### #65 · Irodov 3.358 — Maximum Current & Charge in an Undamped LC Tank Circuit (`JEE Adv` · AC & LC)
**Live Animated Visualizer:** [Open `#irodov-65` →](https://eabhisoft.github.io/physics-sim/#irodov-65)

**Problem:** A capacitor C charged to V₀ is switched across an ideal inductor L. Find the peak current I_max and show how energy oscillates between E-field and B-field.

> **💡 The Irodov Trick:** Energy bounces back and forth cleanly at ω = 1/√(LC): ½ C V₀² = ½ L I_max²!

**Step-by-Step Solution:**
1. Loop equation: L d²q/dt² + q/C = 0 ⇒ q(t) = C V₀ cos(ωt), ω = 1/√(LC).
2. Current i(t) = −C V₀ ω sin(ωt) ⇒ I_max = V₀ √(C / L).
3. Notice Z₀ = √(L/C) acts as the characteristic surge impedance of the LC resonator.
4. At t = π/(2ω), all electric energy has converted 100% into magnetic energy in the solenoid.

**Final Answer:** `I_max = V₀ √(C / L),   ω = 1 / √(LC)`

### #66 · Irodov 3.374 — Poynting Vector Flow Into a Joule-Heating Cylindrical Wire! (`Olympiad` · Maxwell / Poynting)
**Live Animated Visualizer:** [Open `#irodov-66` →](https://eabhisoft.github.io/physics-sim/#irodov-66)

**Problem:** A long cylindrical wire of radius a and resistance R carries steady DC current I. Compute the Poynting vector S = (E × B)/μ₀ at the wire surface and show where the Joule heat I²R actually enters from!

> **💡 The Irodov Trick:** SHOCKING RESULT: Energy does NOT flow down inside the copper wire—it flows RADIALLY INWARD through the empty space outside the wire!

**Step-by-Step Solution:**
1. Electric field along wire: E = V / l (axial). Magnetic field at surface: B = μ₀ I / (2πa) (azimuthal).
2. Cross product E × B points RADIALLY INWARD into the wire!
3. Magnitude: S = E B / μ₀ = (V / l) · I / (2πa) = V I / (2π a l).
4. Integrate S over cylindrical surface area (2π a l): Power_in = V I = I² R — exact Joule heat!

**Final Answer:** `S = V I / (2π a l) radially INWARD  ⇒  ∮ S·dA = I² R!`

### #67 · Irodov 3.229 — Magnetic Field Inside an Off-Center Cylindrical Cavity in a Wire (`JEE Adv` · Magnetism)
**Live Animated Visualizer:** [Open `#irodov-67` →](https://eabhisoft.github.io/physics-sim/#irodov-67)

**Problem:** A long cylindrical conductor of uniform current density J has a cylindrical hole parallel to its axis shifted by vector a. Find B inside the hole.

> **💡 The Irodov Trick:** Ampère’s Law twin of Irodov 3.38: superpose +J cylinder (B = ½μ₀ J × r) and −J cavity cylinder!

**Step-by-Step Solution:**
1. Inside solid cylinder: B₁ = ½ μ₀ (J × r).
2. Inside negative-current cavity centered at a: B₂ = −½ μ₀ [J × (r − a)].
3. Sum: B = ½ μ₀ (J × a) — completely uniform everywhere inside the cylindrical cavity!
4. Perpendicular to both the wire axis and the offset vector a.

**Final Answer:** `B = ½ μ₀ (J × a)   (Uniform inside cavity!)`

### #68 · Irodov 3.344 — Magnetic Energy & Inductance per Unit Length of a Coaxial Cable (`JEE Adv` · Inductance)
**Live Animated Visualizer:** [Open `#irodov-68` →](https://eabhisoft.github.io/physics-sim/#irodov-68)

**Problem:** Find the self-inductance per unit length L′ of a coaxial cable with inner conductor radius a and outer sheath radius b.

> **💡 The Irodov Trick:** Ampère’s Law gives B(r) = μ₀ I / (2πr) strictly in the annular region a < r < b; integrate flux per unit length!

**Step-by-Step Solution:**
1. Magnetic field between conductors: B(r) = μ₀ I / (2πr); zero outside r > b.
2. Flux per unit length: Φ′ = ∫_a^b [μ₀ I / (2πr)] dr = (μ₀ I / 2π) ln(b / a).
3. Therefore L′ = Φ′ / I = (μ₀ / 2π) ln(b / a).
4. Combined with C′ = 2πε₀ / ln(b/a), wave speed v = 1/√(L′C′) = 1/√(μ₀ε₀) = c identically!

**Final Answer:** `L′ = (μ₀ / 2π) ln(b / a),   v = 1/√(L′C′) = c`

### #69 · Irodov 3.26 — Electric Field of a Finite Uniformly Charged Rod (Perpendicular Bisector) (`JEE Adv` · Electrostatics)
**Live Animated Visualizer:** [Open `#irodov-69` →](https://eabhisoft.github.io/physics-sim/#irodov-69)

**Problem:** A thin rod of length 2L carries uniform charge density λ. Find E at distance y along its perpendicular bisector and check both limits (y ≪ L and y ≫ L).

> **💡 The Irodov Trick:** Substitute x = y tan θ so dx / (x² + y²)^{3/2} simplifies to (cos θ dθ) / y²!

**Step-by-Step Solution:**
1. By symmetry E_x = 0; E_y = 2 ∫₀^L (k λ dx / r²) cos θ.
2. With x = y tan θ, r = y sec θ, dx = y sec²θ dθ: E_y = (2kλ / y) ∫₀^{θ₀} cos θ dθ = (2kλ / y) sin θ₀.
3. Substitute sin θ₀ = L / √(L² + y²): E_y = 2kλ L / [ y √(L² + y²) ].
4. Limits: y ≪ L → 2kλ/y (infinite wire); y ≫ L → k(2λL)/y² (point charge Q)!

**Final Answer:** `E = λ L / [ 2πε₀ y √(L² + y²) ]`

### #70 · Irodov 3.394 — Displacement Current Inside a Charging Circular Parallel-Plate Capacitor (`Olympiad` · EM Waves)
**Live Animated Visualizer:** [Open `#irodov-70` →](https://eabhisoft.github.io/physics-sim/#irodov-70)

**Problem:** A circular parallel-plate capacitor of radius R is charged by steady current I. Find the magnetic field B(r) inside the gap for r < R and r > R.

> **💡 The Irodov Trick:** Maxwell’s Ampère Law ∮ B·dl = μ₀ I_d(enc) produces the exact same B(r) inside the air gap as inside a solid copper wire carrying I!

**Step-by-Step Solution:**
1. Electric flux inside radius r < R: Φ_E(r) = E · πr² = (q / ε₀ π R²) · πr² = (q / ε₀)(r² / R²).
2. Enclosed displacement current: I_d(r) = ε₀ dΦ_E/dt = I (r² / R²).
3. By Ampère–Maxwell Law: B(2πr) = μ₀ I (r²/R²) ⇒ B(r) = μ₀ I r / (2π R²) (linear in r!).
4. Outside the gap (r ≥ R): B(r) = μ₀ I / (2π r), matching the connecting wire seamlessly!

**Final Answer:** `B(r < R) = μ₀ I r / (2π R²),   B(r ≥ R) = μ₀ I / (2π r)`


---

## Part IV — Oscillations & Waves

### #71 · Irodov 4.12 — Minimum Period of a Physical Pendulum & Center of Oscillation (`Classic Trick` · SHM)
**Live Animated Visualizer:** [Open `#irodov-71` →](https://eabhisoft.github.io/physics-sim/#irodov-71)

**Problem:** A rigid body of radius of gyration k about its COM is pivoted at distance l from its COM. Find the pivot distance l that minimizes its small-oscillation period T.

> **💡 The Irodov Trick:** Use Parallel Axis Theorem I = m(k² + l²) and apply AM–GM to (l + k²/l) ≥ 2k!

**Step-by-Step Solution:**
1. Period of physical pendulum: T = 2π √[ (k² + l²) / (g l) ] = 2π √[ (l + k²/l) / g ].
2. By AM–GM inequality: l + k²/l ≥ 2k, with equality iff l = k!
3. Thus minimum possible period is T_min = 2π √(2k / g) (for a uniform rod of length L, k = L/√12).
4. Bonus: switching pivot to the conjugate distance l′ = k²/l gives the EXACT same period (Kater’s reversible pendulum!).

**Final Answer:** `l_opt = k,   T_min = 2π √(2k / g)`

### #72 · Irodov 4.26 — Oscillation of a Liquid Column Inside a U-Tube (`JEE Adv` · SHM)
**Live Animated Visualizer:** [Open `#irodov-72` →](https://eabhisoft.github.io/physics-sim/#irodov-72)

**Problem:** A liquid column of total length L sits inside a uniform U-tube (arms inclined at angles α and β to the horizontal). Find its small-oscillation period T.

> **💡 The Irodov Trick:** Displacing the liquid by x creates a height difference Δh = x(sin α + sin β), giving an exact linear restoring force!

**Step-by-Step Solution:**
1. Total mass of liquid: m = ρ A L.
2. Displacing column by x shifts weight imbalance F = −ρ g A x (sin α + sin β).
3. Equation of motion: L ẍ + g(sin α + sin β) x = 0.
4. Period T = 2π √[ L / (g (sin α + sin β)) ] (vertical U-tube α = β = 90° ⇒ T = 2π√(L/2g)).

**Final Answer:** `T = 2π √[ L / (g(sin α + sin β)) ]`

### #73 · Irodov 4.42 — Effective Mass of a Heavy Spring (The Famous m_s / 3 Result) (`Olympiad` · SHM)
**Live Animated Visualizer:** [Open `#irodov-73` →](https://eabhisoft.github.io/physics-sim/#irodov-73)

**Problem:** A block of mass M hangs from a uniform spring of stiffness k and NON-NEGLIGIBLE mass m_s. Find its fundamental oscillation frequency ω using the Rayleigh energy method.

> **💡 The Irodov Trick:** Assume velocity varies linearly along the spring v(y) = (y/L) v_M and integrate ½(dm)v(y)² from 0 to L!

**Step-by-Step Solution:**
1. Velocity of spring element at distance y from anchor: v(y) = (y / L) v_M.
2. Spring kinetic energy: K_spring = ∫₀^L ½ (m_s / L) (y/L)² v_M² dy = ½ (m_s / 3) v_M².
3. Total kinetic energy: K = ½ (M + m_s / 3) v_M²; potential energy U = ½ k x².
4. Hence effective mass is M_eff = M + m_s/3, giving ω = √[ k / (M + m_s / 3) ]!

**Final Answer:** `ω = √[ k / (M + m_s / 3) ]`

### #74 · Irodov 4.58 — Two Identical Pendulums Coupled by a Weak Spring (Energy Beats) (`Olympiad` · Coupled SHM)
**Live Animated Visualizer:** [Open `#irodov-74` →](https://eabhisoft.github.io/physics-sim/#irodov-74)

**Problem:** Two identical pendulums (m, l) are connected by a weak horizontal spring (k). Displace Pendulum 1 alone and release. Find the beat time T_beat for 100% of its energy to transfer to Pendulum 2.

> **💡 The Irodov Trick:** Decompose into symmetric mode ω₁ = √(g/l) and antisymmetric mode ω₂ = √(g/l + 2k/m)!

**Step-by-Step Solution:**
1. Normal coordinates: q₁ = x₁ + x₂ (spring unstretched ⇒ ω₁ = √(g/l)); q₂ = x₁ − x₂ (spring stretches 2x ⇒ ω₂ = √(g/l + 2k/m)).
2. Initial condition x₁(0) = A, x₂(0) = 0 gives x₁ = A cos(Δω t/2) cos(ω̄ t), x₂ = A sin(Δω t/2) sin(ω̄ t).
3. Complete energy transfer occurs when cos(Δω t/2) = 0 ⇒ t_transfer = π / (ω₂ − ω₁).
4. For weak coupling (k ≪ mg/l): t_transfer ≈ (π m / k) √(g / l).

**Final Answer:** `t_transfer = π / (ω₂ − ω₁) ≈ (π m / k) √(g / l)`

### #75 · Irodov 4.74 — Quality Factor Q & Logarithmic Decrement of a Damped Oscillator (`JEE Adv` · Damped SHM)
**Live Animated Visualizer:** [Open `#irodov-75` →](https://eabhisoft.github.io/physics-sim/#irodov-75)

**Problem:** A damped harmonic oscillator loses a fraction η of its mechanical energy per cycle. Relate its logarithmic decrement λ = βT to its Quality Factor Q.

> **💡 The Irodov Trick:** Remember energy E ∝ A² decays TWICE as fast as amplitude A(t) = A₀ e^{−βt}!

**Step-by-Step Solution:**
1. Amplitude after one period T: A(T) = A₀ e^{−βT} = A₀ e^{−λ}.
2. Energy decays as E(t) = E₀ e^{−2βt}, so fractional loss per cycle η = 1 − e^{−2λ} ≈ 2λ.
3. Definition of Quality Factor: Q = 2π (Energy stored) / (Energy lost per cycle) = 2π / (2λ) = π / λ.
4. Equivalently Q = ω₀ / (2β) — high Q means razor-sharp resonance and slow ringdown!

**Final Answer:** `Q = π / λ = ω₀ / (2β) ≈ 2π / (ΔE/E)_cycle`

### #76 · Irodov 4.92 — Displacement Resonance vs. Velocity Resonance Frequency (`Olympiad` · Forced SHM)
**Live Animated Visualizer:** [Open `#irodov-76` →](https://eabhisoft.github.io/physics-sim/#irodov-76)

**Problem:** A damped oscillator (natural ω₀, damping β) is driven by F₀ cos(ωt). Show that amplitude resonance occurs BELOW ω₀ while velocity (and power!) resonance occurs EXACTLY at ω₀!

> **💡 The Irodov Trick:** Compare denominator of amplitude A(ω) vs. velocity V(ω) = ω A(ω)!

**Step-by-Step Solution:**
1. Steady-state amplitude: A(ω) = (F₀/m) / √[ (ω₀² − ω²)² + 4β²ω² ].
2. Minimize denominator w.r.t. ω²: −2(ω₀² − ω²) + 4β² = 0 ⇒ ω_amp = √(ω₀² − 2β²) < ω₀!
3. Velocity amplitude: V(ω) = ω A(ω) = (F₀/m) / √[ (ω₀²/ω − ω)² + 4β² ].
4. Velocity and average absorbed power peak cleanly at ω_vel = ω₀ regardless of damping β!

**Final Answer:** `ω_amp = √(ω₀² − 2β²)   |   ω_vel = ω_power = ω₀`

### #77 · Irodov 4.115 — Reflection & Transmission of a Pulse at a String Density Junction (`JEE Adv` · Waves)
**Live Animated Visualizer:** [Open `#irodov-77` →](https://eabhisoft.github.io/physics-sim/#irodov-77)

**Problem:** A wave pulse travels on a string of linear density μ₁ (speed v₁) into a joined string of density μ₂ (speed v₂) under identical tension T. Find reflection and transmission amplitude ratios.

> **💡 The Irodov Trick:** Match BOTH displacement continuity (y_i + y_r = y_t) AND vertical slope/force continuity (∂y/∂x) at the knot!

**Step-by-Step Solution:**
1. Continuity at x = 0: A_i + A_r = A_t.
2. Force balance T ∂y/∂x continuous: k₁(A_i − A_r) = k₂ A_t (since ω = k₁v₁ = k₂v₂ ⇒ k₂/k₁ = v₁/v₂).
3. Solve linear pair: A_r / A_i = (v₂ − v₁) / (v₂ + v₁),  A_t / A_i = 2v₂ / (v₁ + v₂).
4. Entering a heavier string (v₂ < v₁) flips the reflected pulse upside down (π phase inversion)!

**Final Answer:** `r = (v₂ − v₁)/(v₂ + v₁),   t = 2v₂/(v₁ + v₂)`

### #78 · Irodov 4.138 — Doppler Beat Frequency From a Moving Sound Source + Wall Echo (`JEE Adv` · Acoustics)
**Live Animated Visualizer:** [Open `#irodov-78` →](https://eabhisoft.github.io/physics-sim/#irodov-78)

**Problem:** A siren of frequency f₀ moves toward a stationary cliff at speed u (speed of sound v). Find the beat frequency heard by an observer sitting on the moving siren!

> **💡 The Irodov Trick:** Apply Doppler TWICE: cliff receives f_wall = f₀ v/(v − u), then reflects it as a stationary source back to the approaching observer!

**Step-by-Step Solution:**
1. Frequency striking the wall: f_wall = f₀ · v / (v − u).
2. Wall re-emits f_wall; approaching observer hears f_echo = f_wall · (v + u) / v = f₀ (v + u) / (v − u).
3. Observer hears direct siren f₀ plus reflected echo f_echo.
4. Beat frequency: f_beat = f_echo − f₀ = f₀ · 2u / (v − u).

**Final Answer:** `f_beat = 2 u f₀ / (v − u)`

### #79 · Irodov 4.156 — Energy Density & Energy Flow Inside a Standing Wave (`Classic Trick` · Standing Waves)
**Live Animated Visualizer:** [Open `#irodov-79` →](https://eabhisoft.github.io/physics-sim/#irodov-79)

**Problem:** In a standing wave y = A sin(kx) cos(ωt), where is the kinetic energy concentrated, where is the elastic potential energy concentrated, and does energy flow across nodes?

> **💡 The Irodov Trick:** Kinetic energy peaks at ANTINODES (when string is flat); potential energy peaks at NODES (where slope ∂y/∂x is steepest)!

**Step-by-Step Solution:**
1. Kinetic energy density: u_K = ½μ(∂y/∂t)² = ½μω²A² sin²(kx) sin²(ωt) → peaks at antinodes!
2. Potential energy density: u_P = ½T(∂y/∂x)² = ½Tk²A² cos²(kx) cos²(ωt) → peaks at nodes!
3. Every quarter period, energy sloshes back and forth between nodes and antinodes inside each λ/2 loop.
4. Because ∂y/∂t = 0 forever at nodes, ZERO net energy ever crosses a node!

**Final Answer:** `u_K peaks at antinodes, u_P peaks at nodes; zero energy crosses nodes`

### #80 · Irodov 4.172 — Phase Velocity vs. Group Velocity of Deep-Water Gravity Waves (`Olympiad` · Dispersion)
**Live Animated Visualizer:** [Open `#irodov-80` →](https://eabhisoft.github.io/physics-sim/#irodov-80)

**Problem:** Deep-water ocean waves obey the dispersion relation ω = √(gk). Show that wave crests race ahead at TWICE the speed of the wave packet envelope!

> **💡 The Irodov Trick:** Phase velocity is v_p = ω/k, whereas energy/information travels at the group velocity v_g = dω/dk!

**Step-by-Step Solution:**
1. Phase velocity (individual ripples): v_p = ω / k = √(g / k).
2. Group velocity (wave packet envelope): v_g = dω / dk = ½ √(g / k) = ½ v_p!
3. Watch a ripple born at the rear of a ship-wake packet: it glides forward through the packet and vanishes at the front!
4. General Rayleigh relation: v_g = v_p − λ (dv_p / dλ).

**Final Answer:** `v_g = dω/dk = ½ v_p   (Crests move 2× faster than packet!)`

### #81 · Irodov 4.33 — Two-Body Spring System & Reduced Mass Frequency (`JEE Adv` · SHM)
**Live Animated Visualizer:** [Open `#irodov-81` →](https://eabhisoft.github.io/physics-sim/#irodov-81)

**Problem:** Two masses m₁ and m₂ on a smooth horizontal floor are joined by a spring of stiffness k. Find their natural oscillation frequency ω.

> **💡 The Irodov Trick:** Switch to relative separation x = x₂ − x₁: internal spring force gives μ ẍ = −k x with reduced mass μ = m₁m₂/(m₁+m₂)!

**Step-by-Step Solution:**
1. Equations of motion: m₁ ẍ₁ = +k(x₂ − x₁),  m₂ ẍ₂ = −k(x₂ − x₁).
2. Subtract accelerations: ẍ₂ − ẍ₁ = −k(1/m₁ + 1/m₂)(x₂ − x₁) = −(k/μ) x.
3. Frequency ω = √(k / μ) = √[ k(m₁ + m₂) / (m₁ m₂) ].
4. COM stays stationary while amplitudes split inversely by mass: A₁/A₂ = m₂/m₁.

**Final Answer:** `ω = √[ k(m₁ + m₂) / (m₁ m₂) ]`

### #82 · Irodov 4.124 — Time for a Pulse to Climb a Heavy Hanging Rope (`Olympiad` · Waves)
**Live Animated Visualizer:** [Open `#irodov-82` →](https://eabhisoft.github.io/physics-sim/#irodov-82)

**Problem:** A uniform heavy rope of length L hangs vertically from a ceiling. A transverse flick is sent up from the bottom end. How long does it take to reach the ceiling?

> **💡 The Irodov Trick:** Tension grows linearly with height T(y) = μgy, so wave speed v(y) = √(gy) — identical to constant acceleration a = g/2!

**Step-by-Step Solution:**
1. At height y above bottom, tension T(y) = μ g y ⇒ local wave speed v(y) = √(T/μ) = √(gy).
2. Differentiate v² = gy w.r.t. t: 2v (dv/dt) = g v ⇒ a = dv/dt = g/2 (constant upward acceleration!).
3. Integrate dt = dy / √(gy) from 0 to L: T = 2 √(L / g).
4. Surprisingly independent of both the rope’s mass and linear density μ!

**Final Answer:** `T = 2 √(L / g)   (Uniform pulse acceleration a = g/2!)`


---

## Part V — Optics

### #83 · Irodov 5.14 — Minimum Deviation in a Prism & Critical No-Emergence Angle (`JEE Adv` · Ray Optics)
**Live Animated Visualizer:** [Open `#irodov-83` →](https://eabhisoft.github.io/physics-sim/#irodov-83)

**Problem:** A ray passes through a glass prism of apex angle A and index n. Derive the minimum deviation angle δ_m and the maximum apex angle A_max for any ray to emerge.

> **💡 The Irodov Trick:** Minimum deviation occurs by exact symmetry when r₁ = r₂ = A/2 and i₁ = i₂ = (A + δ_m)/2!

**Step-by-Step Solution:**
1. Inside prism: r₁ + r₂ = A; total deviation δ = i₁ + i₂ − A.
2. By symmetry at minimum deviation: r₁ = r₂ = A/2 ⇒ Snell’s law gives sin[(A + δ_m)/2] = n sin(A/2).
3. For a ray to emerge at all, r₂ ≤ θ_c = arcsin(1/n) while max r₁ = θ_c (grazing incidence).
4. Therefore no ray can ever emerge if A > 2 θ_c = 2 arcsin(1/n)!

**Final Answer:** `n = sin[(A + δ_m)/2] / sin(A/2),   A_max = 2 arcsin(1/n)`

### #84 · Irodov 5.32 — Silvered Plano-Convex Lens Equivalent Mirror (`JEE Adv` · Ray Optics)
**Live Animated Visualizer:** [Open `#irodov-84` →](https://eabhisoft.github.io/physics-sim/#irodov-84)

**Problem:** A plano-convex glass lens (index n, curved radius R) is silvered on (a) its flat face vs. (b) its curved face. Find its equivalent focal length f_eq in each case.

> **💡 The Irodov Trick:** Light passes through the lens TWICE plus one mirror reflection: P_eq = 2 P_lens + P_mirror (1/f_eq = 2/f_L + 1/f_m)!

**Step-by-Step Solution:**
1. Lens power P_L = (n − 1) / R.
2. Case (a) flat face silvered (plane mirror P_m = 0): 1/f_eq = 2(n − 1)/R ⇒ f_eq = R / [2(n − 1)].
3. Case (b) curved face silvered (concave mirror f_m = R/2, P_m = 2/R): 1/f_eq = 2(n−1)/R + 2/R = 2n/R.
4. Hence f_eq(curved silvered) = R / (2n) — much stronger convergence!

**Final Answer:** `Flat silvered: R/[2(n−1)]   |   Curved silvered: R/(2n)`

### #85 · Irodov 5.48 — Curved Light Ray in a Gradient-Index Medium (Mirage Equation) (`Olympiad` · GRIN Optics)
**Live Animated Visualizer:** [Open `#irodov-85` →](https://eabhisoft.github.io/physics-sim/#irodov-85)

**Problem:** Light enters horizontally into a stratified atmosphere whose refractive index increases with height as n(y) = n₀ √(1 + αy). Find the exact trajectory y(x) of the ray!

> **💡 The Irodov Trick:** Continuous Snell’s Law n(y) cos θ(y) = n₀ = const turns into a clean first-order ODE for dy/dx = tan θ!

**Step-by-Step Solution:**
1. Snell’s invariant: n(y) cos θ = n₀ ⇒ sec²θ = 1 + (dy/dx)² = n(y)² / n₀² = 1 + αy.
2. Therefore (dy/dx)² = αy ⇒ dy / √y = √α dx.
3. Integrate from (0, 0): 2√y = √α x ⇒ y(x) = (α / 4) x²!
4. The light ray bends smoothly along an exact PARABOLA toward the region of higher refractive index!

**Final Answer:** `y(x) = (α / 4) x²   (Exact parabolic mirage ray!)`

### #86 · Irodov 5.66 — YDSE Fringe Shift From a Thin Transparent Slab (`Classic Trick` · Interference)
**Live Animated Visualizer:** [Open `#irodov-86` →](https://eabhisoft.github.io/physics-sim/#irodov-86)

**Problem:** A thin glass sheet of thickness t and refractive index n is placed over one slit in Young’s Double Slit Experiment. How far does the entire fringe pattern shift?

> **💡 The Irodov Trick:** Inside the glass, light slows down, adding extra optical path length Δ_opt = (n − 1) t — shifting the central bright fringe TOWARD the covered slit!

**Step-by-Step Solution:**
1. New zero optical path condition: (y d / D) − (n − 1) t = 0.
2. Central maximum shifts to Δy = (n − 1) t D / d.
3. Number of fringes shifted: ΔN = Δy / β = (n − 1) t / λ.
4. Notice fringe spacing β = λD/d remains unchanged—the entire pattern translates rigidly!

**Final Answer:** `Δy = (n − 1) t D / d,   ΔN = (n − 1) t / λ`

### #87 · Irodov 5.78 — Newton’s Rings & Why the Center Spot Is Dark (`JEE Adv` · Interference)
**Live Animated Visualizer:** [Open `#irodov-87` →](https://eabhisoft.github.io/physics-sim/#irodov-87)

**Problem:** A plano-convex lens of large radius R rests on a flat glass plate under monochromatic light λ. Find the radii r_m of the dark rings and explain why the contact center is dark!

> **💡 The Irodov Trick:** Reflection at the lower air-to-glass interface suffers a π phase shift (extra λ/2 optical path), turning zero gap into DESTRUCTIVE interference!

**Step-by-Step Solution:**
1. Air-film thickness at radius r: t ≈ r² / (2R) (sagitta approximation).
2. Total optical path difference (including π shift at glass plate): Δ = 2t + λ/2 = r²/R + λ/2.
3. Dark rings satisfy 2t = mλ ⇒ r_m = √(m λ R) (m = 0, 1, 2, ...).
4. Immerse in liquid of index n (between air and glass): radii shrink by 1/√n!

**Final Answer:** `r_m(dark) = √(m λ R)   (Center dark due to π reflection shift)`

### #88 · Irodov 5.96 — Anti-Reflection Thin-Film Coating on Camera Lenses (`JEE Adv` · Interference)
**Live Animated Visualizer:** [Open `#irodov-88` →](https://eabhisoft.github.io/physics-sim/#irodov-88)

**Problem:** Find the minimum thickness t and optimal refractive index n_f of a thin film coated on glass (n_g = 1.5) to cancel reflection of wavelength λ completely.

> **💡 The Irodov Trick:** Choose 1 < n_f < n_g so BOTH reflections flip phase by π (relative shift = 0); then quarter-wave thickness t = λ/(4n_f) gives exact cancellation!

**Step-by-Step Solution:**
1. Equal amplitude cancellation requires √(n_air n_g) = n_f ⇒ n_f = √n_g ≈ 1.225 (MgF₂ ≈ 1.38).
2. Both air→film and film→glass reflections undergo π phase shift (net shift 0).
3. Destructive interference condition: 2 n_f t = (m + ½) λ.
4. Minimum thickness: t_min = λ / (4 n_f) (quarter-wave coating!).

**Final Answer:** `n_f = √n_g,   t_min = λ / (4 n_f)`

### #89 · Irodov 5.114 — Fraunhofer Single-Slit Diffraction & Rayleigh Resolution Limit (`JEE Adv` · Diffraction)
**Live Animated Visualizer:** [Open `#irodov-89` →](https://eabhisoft.github.io/physics-sim/#irodov-89)

**Problem:** Explain why the central diffraction maximum is TWICE as wide as every secondary maximum, and state the Rayleigh angular resolution of a circular telescope aperture of diameter D.

> **💡 The Irodov Trick:** Minima occur at a sin θ = mλ (m = ±1, ±2, ...)—notice m = 0 is the bright center, so the central lobe spans from −λ/a to +λ/a (width 2λ/a)!

**Step-by-Step Solution:**
1. Single-slit intensity: I(θ) = I₀ (sin β / β)² where β = (π a sin θ) / λ.
2. First minima at sin θ = ±λ/a ⇒ angular width of central peak = 2λ/a (2× side lobes!).
3. For a circular aperture (Bessel J₁ first zero = 3.8317): sin θ_min = 1.22 λ / D.
4. Rayleigh criterion: two stars are just resolved when one’s central peak sits on the other’s first Airy dark ring!

**Final Answer:** `Slit: Δθ_0 = 2λ/a   |   Circular Aperture: θ_R = 1.22 λ / D`

### #90 · Irodov 5.134 — Missing Orders in Double-Slit & Resolving Power of a Grating (`Olympiad` · Diffraction)
**Live Animated Visualizer:** [Open `#irodov-90` →](https://eabhisoft.github.io/physics-sim/#irodov-90)

**Problem:** A diffraction grating has N slits of width a and spacing d. Which interference orders vanish, and what is the grating’s spectral resolving power λ/Δλ in order m?

> **💡 The Irodov Trick:** An interference peak d sin θ = mλ vanishes whenever it lands on a single-slit diffraction dark zero a sin θ = pλ ⇒ m/p = d/a!

**Step-by-Step Solution:**
1. Missing orders occur when m = p (d / a) for integer p = 1, 2, ... (e.g., if d = 3a, orders 3, 6, 9 vanish!).
2. Half-width of an N-slit principal maximum: Δ(sin θ) = λ / (N d).
3. Angular dispersion of order m: d(sin θ)/dλ = m / d.
4. Equate via Rayleigh criterion: Resolving Power R = λ / Δλ = m N!

**Final Answer:** `Missing orders: m = p(d/a)   |   Resolving Power: R = m N`

### #91 · Irodov 5.162 — Brewster’s Angle & Malus’s Law Through N Cascaded Polarizers (`Classic Trick` · Polarization)
**Live Animated Visualizer:** [Open `#irodov-91` →](https://eabhisoft.github.io/physics-sim/#irodov-91)

**Problem:** Find the angle of incidence θ_B where reflected light is 100% linearly polarized, and compute the transmitted intensity through N polarizers each rotated by π/(2N) between two crossed polarizers!

> **💡 The Irodov Trick:** At Brewster’s angle, reflected and refracted rays are perpendicular (θ_B + r = 90°), so oscillating dipoles cannot radiate along their own axis!

**Step-by-Step Solution:**
1. Snell’s law with r = 90° − θ_B: sin θ_B = n cos θ_B ⇒ tan θ_B = n (Brewster’s Law!).
2. Two crossed polarizers block 100% of light (I = 0). Insert N−1 intermediate plates rotated by α = π/(2N):
3. Each plate passes cos²(α) ⇒ I_out = I_in [cos²(π / 2N)]^N.
4. As N → ∞, cos²(π/2N)^N → 1 — magically rotating polarization 90° with ZERO energy loss (Quantum Zeno analog)!

**Final Answer:** `tan θ_B = n   |   I_N = I₀ [cos²(π / 2N)]^N → I₀ as N → ∞!`

### #92 · Irodov 5.188 — Radiation Pressure Force on a Perfectly Reflecting Sphere (`JEE Adv` · Quantum Optics)
**Live Animated Visualizer:** [Open `#irodov-92` →](https://eabhisoft.github.io/physics-sim/#irodov-92)

**Problem:** A parallel light beam of intensity I strikes a sphere of radius R. Show that the radiation pressure force F = π R² I / c is the SAME whether the sphere is totally absorbing OR perfectly reflecting!

> **💡 The Irodov Trick:** For a reflecting sphere, each ring at angle θ gets a 2× normal impulse 2 cos θ, whose forward projection cos θ integrates with sin θ dθ to give the exact same πR²I/c!

**Step-by-Step Solution:**
1. Absorbing sphere: catches power P = I (πR²) ⇒ F_abs = P / c = π R² I / c.
2. Reflecting sphere: ring dA = 2πR² sin θ dθ receives flux I cos θ dA; reflected normal impulse is (2 I cos θ / c) dA.
3. Forward projection along beam adds another cos θ: F_ref = (2πR² I / c) ∫₀^{π/2} 2 cos³θ sin θ dθ?
4. Careful: flux uses cos θ, impulse uses 2 cos θ, projection uses cos θ ⇒ ∫₀^{π/2} 2 cos³θ sin θ dθ = ½ ⇒ F_ref = π R² I / c identically!

**Final Answer:** `F_absorb = F_reflect = π R² I / c   (Famous Irodov surprise!)`


---

## Part VI — Atomic & Nuclear Physics

### #93 · Irodov 6.14 — Maximum Potential Reached by an Isolated Illuminated Metal Sphere (`JEE Adv` · Photoelectric)
**Live Animated Visualizer:** [Open `#irodov-93` →](https://eabhisoft.github.io/physics-sim/#irodov-93)

**Problem:** An isolated copper sphere (work function φ) is irradiated by UV light of wavelength λ. What steady positive electrostatic potential V_max does it charge up to?

> **💡 The Irodov Trick:** As electrons escape, the sphere charges positively until its electrostatic pull equals the fastest photoelectron’s kinetic energy eV_max = K_max!

**Step-by-Step Solution:**
1. Maximum kinetic energy of emitted electrons: K_max = hc/λ − φ.
2. Once sphere reaches potential V, escaping electrons lose energy eV.
3. Emission halts completely when e V_max = K_max.
4. Equilibrium charge on sphere of radius R: Q_max = 4πε₀ R (hc/λ − φ) / e.

**Final Answer:** `V_max = (hc/λ − φ) / e`

### #94 · Irodov 6.32 — Compton Scattering Wavelength Shift & Recoil Electron Energy (`Classic Trick` · Compton Effect)
**Live Animated Visualizer:** [Open `#irodov-94` →](https://eabhisoft.github.io/physics-sim/#irodov-94)

**Problem:** An X-ray photon of wavelength λ scatters at angle θ off a stationary free electron. Derive the wavelength shift Δλ and maximum kinetic energy of the recoiling electron.

> **💡 The Irodov Trick:** Apply relativistic 4-momentum conservation (p_γ − p′_γ)² = (p_e − p_{e0})² — it depends ONLY on θ, never on incident λ!

**Step-by-Step Solution:**
1. Energy: hν + m_e c² = hν′ + √(p_e²c² + m_e²c⁴).
2. Momentum triangle: p_e² = (h/λ)² + (h/λ′)² − 2(h²/λλ′) cos θ.
3. Eliminate p_e: Δλ = λ′ − λ = (h / m_e c)(1 − cos θ) = λ_C (1 − cos θ), with λ_C = 0.0243 Å.
4. Maximum recoil kinetic energy occurs for 180° backscattering (Δλ = 2λ_C): T_max = E_γ / [1 + m_e c² / (2 E_γ)].

**Final Answer:** `Δλ = (h / m_e c)(1 − cos θ),   λ_C = 2.426 pm`

### #95 · Irodov 6.56 — Rutherford Hyperbolic Scattering Angle vs. Impact Parameter (`Olympiad` · Scattering)
**Live Animated Visualizer:** [Open `#irodov-95` →](https://eabhisoft.github.io/physics-sim/#irodov-95)

**Problem:** An alpha particle of kinetic energy T approaches a heavy nucleus Ze with impact parameter b. Find the exact scattering angle θ and closest approach distance r_min.

> **💡 The Irodov Trick:** Conserve angular momentum L = b √(2mT) and integrate the transverse Coulomb impulse along the symmetric hyperbola!

**Step-by-Step Solution:**
1. Head-on distance of closest approach (b = 0): d₀ = (2 Z e²) / (4πε₀ T).
2. For arbitrary impact parameter b, hyperbolic geometry yields cot(θ/2) = 2 b / d₀.
3. Thus θ = 2 arctan(d₀ / 2b) — smaller impact parameter b gives sharper deflection!
4. Closest approach for general b: r_min = (d₀/2) [1 + csc(θ/2)].

**Final Answer:** `tan(θ/2) = Z e² / (2πε₀ b T)   (for α-particle q = 2e)`

### #96 · Irodov 6.78 — Positronium vs. Hydrogen Energy Levels & Recoil Shift (`JEE Adv` · Bohr Atom)
**Live Animated Visualizer:** [Open `#irodov-96` →](https://eabhisoft.github.io/physics-sim/#irodov-96)

**Problem:** Compare the ground-state binding energy and Bohr radius of Positronium (an e⁻–e⁺ bound pair) to ordinary Hydrogen.

> **💡 The Irodov Trick:** Replace electron mass m_e with the two-body reduced mass μ = m₁m₂/(m₁+m₂) = ½ m_e!

**Step-by-Step Solution:**
1. In Hydrogen (m_p ≫ m_e), μ ≈ m_e, E₁ = −13.6 eV, a₀ = 0.529 Å.
2. In Positronium (m₁ = m₂ = m_e): reduced mass μ = m_e / 2.
3. Since E_n ∝ μ and r_n ∝ 1/μ: E₁(Ps) = −6.8 eV (half!), radius = 2 a₀ = 1.058 Å (double!).
4. Every spectral wavelength of positronium is exactly 2× longer than hydrogen’s!

**Final Answer:** `E₁(Ps) = −6.8 eV,   a(Ps) = 2 a₀ = 1.058 Å`

### #97 · Irodov 6.104 — Particle in a 1D Infinite Quantum Well & Zero-Point Energy (`JEE Adv` · Quantum Mechanics)
**Live Animated Visualizer:** [Open `#irodov-97` →](https://eabhisoft.github.io/physics-sim/#irodov-97)

**Problem:** An electron is trapped in a 1D rigid box of width L. Find its quantized energy eigenvalues E_n and explain why E₁ cannot be zero.

> **💡 The Irodov Trick:** Standing de Broglie waves must vanish at both walls (L = n · λ/2), forcing discrete momentum p_n = n h / (2L)!

**Step-by-Step Solution:**
1. Boundary conditions ψ(0) = ψ(L) = 0 ⇒ ψ_n(x) = √(2/L) sin(nπx / L), n = 1, 2, 3, ...
2. Quantized momentum magnitude: p_n = n h / (2L) = n π ħ / L.
3. Energy levels scale quadratically with n: E_n = p_n² / (2m) = n² h² / (8 m L²).
4. Zero-point energy E₁ > 0 is enforced directly by Heisenberg Uncertainty (Δx ≤ L ⇒ Δp ≥ ħ/2L)!

**Final Answer:** `E_n = n² h² / (8 m L²),   ψ_n(x) = √(2/L) sin(nπx/L)`

### #98 · Irodov 6.128 — Heisenberg Uncertainty Estimate of the Hydrogen Ground State (`Olympiad` · Uncertainty)
**Live Animated Visualizer:** [Open `#irodov-98` →](https://eabhisoft.github.io/physics-sim/#irodov-98)

**Problem:** Use Δr · Δp ~ ħ alone (without solving Schrödinger’s PDE!) to estimate the minimum energy and Bohr radius of the Hydrogen atom.

> **💡 The Irodov Trick:** Confining the electron to radius r lowers Coulomb potential (−ke²/r) but raises kinetic energy (+ħ² / 2mr²)—minimize their sum!

**Step-by-Step Solution:**
1. Total energy estimate: E(r) ≈ p²/(2m) − k e²/r ≈ ħ² / (2 m r²) − e² / (4πε₀ r).
2. Set dE/dr = 0: −ħ²/(m r³) + e²/(4πε₀ r²) = 0.
3. Solve for optimal radius: r_min = 4πε₀ ħ² / (m e²) = a₀ = 0.529 Å (EXACT Bohr radius!).
4. Substitute back: E_min = −m e⁴ / [2(4πε₀ ħ)²] = −13.6 eV — uncertainty prevents atomic collapse!

**Final Answer:** `r_min = 4πε₀ ħ² / (m e²) = a₀,   E_min = −13.6 eV`

### #99 · Irodov 6.154 — Radioactive Parent–Daughter Decay Chain (Bateman Equation) (`Olympiad` · Nuclear Decay)
**Live Animated Visualizer:** [Open `#irodov-99` →](https://eabhisoft.github.io/physics-sim/#irodov-99)

**Problem:** Parent nuclei A (initial N₀, constant λ₁) decay into radioactive daughter B (constant λ₂), which decays into stable C. Find N₂(t) and the exact time t_max when daughter population peaks!

> **💡 The Irodov Trick:** Solve the linear ODE dN₂/dt + λ₂ N₂ = λ₁ N₀ e^{−λ₁t}; daughter peaks the instant its production rate equals its decay rate (λ₁ N₁ = λ₂ N₂)!

**Step-by-Step Solution:**
1. Parent decays exponentially: N₁(t) = N₀ e^{−λ₁ t}.
2. Integrating factor e^{λ₂ t} solves dN₂/dt + λ₂ N₂ = λ₁ N₁:
3. N₂(t) = N₀ [λ₁ / (λ₂ − λ₁)] (e^{−λ₁ t} − e^{−λ₂ t}).
4. Set dN₂/dt = 0 ⇒ λ₁ e^{−λ₁ t} = λ₂ e^{−λ₂ t} ⇒ t_max = ln(λ₂ / λ₁) / (λ₂ − λ₁)!

**Final Answer:** `t_max = ln(λ₂ / λ₁) / (λ₂ − λ₁)`

### #100 · Irodov 6.182 — Threshold Kinetic Energy of an Endothermic Nuclear Reaction (`Classic Trick` · Nuclear Reactions)
**Live Animated Visualizer:** [Open `#irodov-100` →](https://eabhisoft.github.io/physics-sim/#irodov-100)

**Problem:** A projectile of mass m₁ strikes a stationary target nucleus m₂ to trigger an endothermic reaction absorbing energy |Q| (Q < 0). Why is T_th strictly GREATER than |Q|?

> **💡 The Irodov Trick:** Momentum conservation forbids the products from being at rest! Only the COM-frame kinetic energy K_cm = [m₂ / (m₁ + m₂)] T is available to pay |Q|!

**Step-by-Step Solution:**
1. Total lab kinetic energy splits into COM motion + relative internal energy: T = K_COM + K_rel.
2. K_COM = ½(m₁+m₂)V_cm² = [m₁ / (m₁ + m₂)] T CANNOT be converted into mass/reaction energy!
3. Available relative energy: K_rel = [m₂ / (m₁ + m₂)] T ≥ |Q|.
4. Hence Threshold Kinetic Energy T_th = |Q| (1 + m₁ / m₂)!

**Final Answer:** `T_th = |Q| (1 + m₁ / m₂)   (Non-relativistic)`
