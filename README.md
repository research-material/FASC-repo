#This Simulations Runs Under: Flux Accelerated Super Cascade (FASC) Program 
a href="[https://github.io]([https://data-availability.github.io/BlackSaturn-Simulator/web](https://research-material.github.io/FASC-repo/)" target="_blank">
  <img src="https://shields.io/badge/BBN-Simulator-green" alt="BBN-Simulator">
</a>

**A collaborative program in high energy particle physics for the study and high-performance simulation of high-energy particles.**
Author: **Prof. dr. Ahmed Ali** 
Current Research Affiliate in Theoretical Particle Physics and Cosmology
(ORCID [0009-0007-8516-2621](https://orcid.org/0009-0007-8516-2621), 
Email: ahmed.ali.mpi@hotmail.com) · 

License: MIT

This Simulations is a static, dependency-free web program. Every page runs in the browser (HTML + JavaScript + Canvas; the 3D page uses Three.js r128 from cdnjs). It illustrates the physics of non-thermal reheating from warped-throat gluonic plasmas and its imprint on Big Bang Nucleosynthesis (BBN), one equation and one interactive result per page.

## Run

```bash
python3 -m http.server 8000     # inside this folder
# open http://localhost:8000/index.html
```
Any static host (GitHub Pages, Netlify) works unchanged.

## Layout

| Path | Role |
|---|---|
| `index.html` | Entry page and navigation |
| `geometry.html` … `tritium.html` | The ten interactive pages (thin stubs) |
| `dive.html` | 3D atom → nucleus → nucleon dive (Three.js) and neutron-fraction timeline |
| `assets/fasc.js` | Numerical core (quadrature, Maxwell–Boltzmann, Gamow rates, reduced network, plotting, page engine) |
| `assets/style.css` | Light/dark theme |

## The ten pages

| # | Page | Equation / assumption | Interactive output |
|---|---|---|---|
| 1 | `geometry.html` | ξ = ⟨E_gluon⟩/T_reheat = (R/r_IR)^¼, e^A = r/R | ξ versus throat depth |
| 2 | `energy.html` | ρ_glue = g(π²/30)T⁴ξ⁴, g = 16, g* = 106.75; f_nth = gξ⁴/(g*+gξ⁴); H/H₀ = √(1+(g/g*)ξ⁴) | Energy fraction and expansion-rate ratio |
| 3 | `tail.html` | Bath at T plus Maxwell–Boltzmann tail at ξT with number ratio x = n_tail/n_th | Two-population energy spectrum |
| 4 | `norm.html` | f_tail = A E² e^(−E/ξT); ∫E f_tail dE = f_nth·(3/2)T ⇒ A = f_nth/(4ξ⁴T³) | Amplitude and numerical check of the integral |
| 5 | `gamow.html` | σ = (S/E)e^(−2πη); E_G = 2μc²(παZ₁Z₂)²; T_eff of a pair = (T_a+T_b)/2; c₁ = 2r₁/ξ, c₂ = r₂/ξ² | Gamow integrands at T and ξT; r₁, r₂, c₁, c₂ |
| 6 | `rate.html` | ⟨σv⟩_eff/⟨σv⟩_th = (1+2r₁x+r₂x²)/(1+x)² | Rate enhancement versus x |
| 7 | `freeze.html` | X_n′ = −λX_n + λe^(−Q/T)(1−X_n) − X_n/τ_n; λ = qT⁵(1+αf); T = 1.32 MeV/√(tB) | Neutron fraction X_n(t), standard versus modified |
| 8 | `yield.html` | B(ξ) = H/H₀ fed to the reduced network, Y_p ≈ 2X_n(T = 0.07 MeV) | Y_p versus ξ |
| 9 | `observ.html` | z = (P−O)/σ_O, χ² = Σz², with model abundances tabulated in the manuscript | z-scores versus ξ |
| 10 | `tritium.html` | N/N₀ = 2^(−t/t½), t½ = 12.32 yr | Survival of primordial tritium |

`dive.html` adds a 3D zoom from the electron cloud to the nucleus (²H, ⁴He, ⁷Li, ⁷Be) and the valence quarks with gluon flux, plus an animated neutron-to-helium timeline.

## Scope

FASC is an educational and exploratory tool. Pages 5–8 evaluate the stated equations directly with a reduced weak-rate network and a Gamow-window quadrature; they are not a replacement for a full reaction-network code such as PRIMAT. Page 9 uses abundance values tabulated in the manuscript as input data. Parameters are exposed as sliders so that every quantity can be explored and reproduced from the displayed equations.

## How to cite

> A. Ali, *Non-Thermal Reheating from Warped Throat Gluonic Plasmas: An Indirect Resolution to BBN Tensions*, manuscript (2027).
> A. Ali, *Flux Accelerated Super Cascade*, software, MIT license, 2027.

## References and their role in the program

Geometry and reheating (pages 1–2): [16] KKLT; [18] Klebanov–Strassler; [19] Baumann–McAllister; [20] Giddings–Maharana; [21] Conlon–Quevedo; [22] Amin et al.; [23] Cicoli et al.; [15] Allahverdi et al.
Rates and network (pages 5–8): [24] Bernstein–Brown–Feinberg; [25] NACRE; [26] Lepage (VEGAS); [4]/[27] PRIMAT; [28] Drees–Godbole–Roy (g*(T)); [17] Huang–Kohri–Takahashi.
Observations and context (pages 9–10): [1]–[3], [5]–[14], [29]–[40].

1. G. Steigman, Adv. High Energy Phys. 2012, 268321 (2012). doi:10.1155/2012/268321
2. B.D. Fields, K.A. Olive, T.H. Yeh, C. Young, Ann. Rev. Nucl. Part. Sci. 70, 225 (2020). doi:10.1146/annurev-nucl-010220-053427
3. R.H. Cyburt, B.D. Fields, K.A. Olive, T.H. Yeh, Rev. Mod. Phys. 88, 015004 (2016). doi:10.1103/RevModPhys.88.015004
4. C. Pitrou, A. Coc, J.P. Uzan, E. Vangioni, Phys. Rept. 754, 1 (2018). doi:10.1016/j.physrep.2018.04.005
5. M. Spite, F. Spite, P. Bonifacio, E. Caffau, Astron. Astrophys. 683, A137 (2024). doi:10.1051/0004-6361/202347849
6. E. Aver, D.A. Berg, K.A. Olive, R.W. Pogge, J.J. Salzer, E.D. Skillman, JCAP 03, 024 (2023). doi:10.1088/1475-7516/2023/03/024
7. R.J. Cooke, M. Pettini, MNRAS 517, 6030 (2022). doi:10.1093/mnras/stac2921
8. G. Mangano, O. Pisanti, D. Voskresenskaya, Phys. Rev. D 105, 023514 (2022). doi:10.1103/PhysRevD.105.023514
9. K.M. Nollett, G. Steigman, Phys. Rev. D 91, 083505 (2015). doi:10.1103/PhysRevD.91.083505
10. T.H. Yeh, J. Shelton, K.A. Olive, B.D. Fields, JCAP 05, 012 (2024). doi:10.1088/1475-7516/2024/05/012
11. M. Pospelov, J. Pradler, Phys. Rev. D 82, 103514 (2010). doi:10.1103/PhysRevD.82.103514
12. M.Yu. Khlopov, A.G. Mayorov, E.Yu. Soldatov, Phys. Rev. D 107, 043507 (2023). doi:10.1103/PhysRevD.107.043507
13. A. Coc, P. Descouvemont, J.P. Uzan, E. Vangioni, Phys. Rev. D 86, 043523 (2012). doi:10.1103/PhysRevD.86.043523
14. C. Casella, G. Imbriani, R. Bonetti, E. Costantini, Nucl. Phys. A 706, 203 (2002). doi:10.1016/S0375-9474(02)00749-2
15. R. Allahverdi, R. Brandenberger, F.Y. Cyr-Racine, A. Mazumdar, Ann. Rev. Nucl. Part. Sci. 60, 27 (2010). doi:10.1146/annurev.nucl.012809.104511
16. S. Kachru, R. Kallosh, A. Linde, S.P. Trivedi, Phys. Rev. D 68, 046005 (2003). doi:10.1103/PhysRevD.68.046005
17. W. Huang, K. Kohri, K. Takahashi, Phys. Rev. D 64, 023514 (2001). doi:10.1103/PhysRevD.64.023514
18. I.R. Klebanov, M.J. Strassler, JHEP 08, 052 (2000). doi:10.1088/1126-6708/2000/08/052
19. D. Baumann, L. McAllister, *Inflation and String Theory*, Cambridge University Press (2015). arXiv:1404.2601
20. S.B. Giddings, A. Maharana, Phys. Rev. D 73, 126003 (2006). doi:10.1103/PhysRevD.73.126003
21. J.P. Conlon, F. Quevedo, JCAP 01, 023 (2006). doi:10.1088/1475-7516/2006/01/023
22. M.A. Amin, M.P. Hertzberg, D.I. Kaiser, J. Karouby, Phys. Rept. 558, 1 (2014). doi:10.1016/j.physrep.2014.11.003
23. M. Cicoli, J.P. Conlon, A. Maharana, S. Parameswaran, F. Quevedo, I. Zavala, Phys. Rept. 974, 1 (2022). doi:10.1016/j.physrep.2022.03.001
24. J. Bernstein, L.S. Brown, G. Feinberg, Rev. Mod. Phys. 61, 25 (1989). doi:10.1103/RevModPhys.61.25
25. C. Angulo, M. Arnould, M. Rayet, P. Descouvemont, Nucl. Phys. A 656, 3 (1999). doi:10.1016/S0375-9474(99)00030-5
26. G.P. Lepage, J. Comput. Phys. 27, 192 (1978). doi:10.1016/0021-9991(78)90004-9
27. C. Pitrou, A. Coc, J.P. Uzan, E. Vangioni, Phys. Rept. 754, 1–66 (2018). doi:10.1016/j.physrep.2018.04.005
28. M. Drees, R. Godbole, P. Roy, *Theory and Phenomenology of Sparticles*, World Scientific (2005). doi:10.1142/4001
29. T.M. Bania, R.T. Rood, D.S. Balser, Astrophys. J. 961, 123 (2024). doi:10.3847/1538-4357/ad0b7c
30. P.-G. Reinhard, W. Nazarewicz, Phys. Rev. C 95, 064328 (2017). doi:10.1103/PhysRevC.95.064328
31. M. Asplund, D.L. Lambert, P.E. Nissen, F. Primas, V.V. Smith, Astrophys. J. 644, 229 (2006). doi:10.1086/503538
32. S. Borsanyi, G. Endrodi, Z. Fodor, A. Jakovac, Nature 511, 7510 (2014). doi:10.1038/nature13501
33. A.J. Korn, F. Grundahl, O. Richard, P.S. Barklem, Nature 442, 657 (2006). doi:10.1038/nature05011
34. M. Spite, F. Spite, E. Caffau, P. Bonifacio, Astron. Astrophys. 648, A53 (2021). doi:10.1051/0004-6361/202039729
35. J. Chluba, R.A. Sunyaev, MNRAS 419, 1294 (2012). doi:10.1111/j.1365-2966.2011.19786.x
36. A. Kogut, D.J. Fixsen, D.T. Chuss, J. Dotson, JCAP 07, 025 (2011). doi:10.1088/1475-7516/2011/07/025
37. K. Abazajian, G.E. Addison, P. Adshead, Z. Ahmed, Bull. Am. Astron. Soc. 51, 53 (2019). arXiv:1907.04473
38. M. Pettini, R.J. Cooke, MNRAS 425, 2477 (2012). doi:10.1111/j.1365-2966.2012.21285.x
39. E. Aver, K.A. Olive, E.D. Skillman, JCAP 2015, 011 (2015). doi:10.1088/1475-7516/2015/07/011
40. F. Spite, M. Spite, Astron. Astrophys. 115, 357 (1982). 1982A&A...115..357S
