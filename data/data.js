/* ============================================================
   Surface Science Navigator: product database
   Every entry is condensed from the official Scienta Omicron
   product pages (retrieved August 2026). Specs are quoted as
   published; url points to the source page for each product.
   Data belongs to Scienta Omicron. Educational use only.
   ============================================================ */

window.SSN_DATA = {

  categories: [
    { id: "system",   label: "Integrated systems" },
    { id: "analyser", label: "Electron analysers" },
    { id: "spm",      label: "Scanning probe microscopy" },
    { id: "thinfilm", label: "Thin film deposition" },
    { id: "platform", label: "Materials platform" },
    { id: "component",label: "Sources & components" }
  ],

  products: [

    /* ---------- Integrated systems ---------- */

    {
      id: "arpes-lab", name: "ARPES Lab", cat: "system",
      kicker: "The complete band structure lab",
      desc: "A complete laboratory system for angle resolved photoemission: DFS30 analyser, monochromated VUV5k helium source, optional lasers, and cryogenic manipulators, wrapped in mu-metal shielding.",
      specs: [
        ["Energy resolution", "< 1.8 meV (< 1.0 meV opt.)"],
        ["Angular range", "±15° full cone"],
        ["Sample temperature", "< 3.5 K to 400 K"],
        ["Base pressure", "1×10⁻¹¹ mbar"],
        ["Magnetic shielding", "< 500 nT (< 100 nT opt.)"]
      ],
      tech: ["ARPES", "HR-ARPES", "µARPES", "Spin-ARPES", "tr-ARPES"],
      url: "https://scientaomicron.com/ARPES-Lab"
    },
    {
      id: "deepcore-x", name: "DeepCore-X", cat: "system",
      kicker: "XPS and HAXPES in one lab",
      desc: "Lab-based hard X-ray photoelectron spectroscopy, the successor to the HAXPES Lab. A monochromated 9.25 keV gallium MetalJet source (by Excillum) and the EW4000 analyser read chemistry up to roughly 50 nm deep, without destroying a single layer.",
      specs: [
        ["X-ray sources", "Ga Kα 9.25 keV + Al Kα 1.49 keV"],
        ["Analyser", "EW4000, 60° acceptance"],
        ["Information depth", "up to ~50 nm"],
        ["Sample handling", "100 mm carriers, 4\" wafer opt."],
        ["Modes", "XPS · HAXPES · operando bias"]
      ],
      tech: ["XPS", "HAXPES", "Depth profiling"],
      url: "https://scientaomicron.com/DeepCore-X"
    },
    {
      id: "xps-lab", name: "XPS Lab", cat: "system",
      kicker: "Quantitative surface analysis",
      desc: "The quantitative XPS platform built around the Argus CU analyser and a monochromated aluminium source, with charge compensation and modular sample handling from flag plates to 4 inch wafers.",
      specs: [
        ["Detection", "128 channels"],
        ["Base pressure", "< 2×10⁻¹⁰ mbar"],
        ["Sample temperature", "130 K to 1100 K"],
        ["Modes", "XPS · iXPS · ARXPS · depth profiling"]
      ],
      tech: ["XPS", "ARXPS", "UPS (opt.)", "AES (opt.)"],
      url: "https://scientaomicron.com/en/products-solutions/electron-spectroscopy/XPS-Lab"
    },
    {
      id: "hipp-lab", name: "HiPP Lab", cat: "system",
      kicker: "Photoemission at working pressure",
      desc: "Ambient pressure photoelectron spectroscopy in the home lab: the HiPP-3 analyser and a small-spot monochromated aluminium source follow surface chemistry while gases or liquids surround the sample at millibar pressures.",
      specs: [
        ["Sample environment", "several mbar"],
        ["Analyser", "HiPP-3, imaging mode"],
        ["Source", "monochromated Al Kα, small spot"],
        ["Extensions", "prep chambers, MIP integration"]
      ],
      tech: ["APPES", "APXPS", "AP-UPS"],
      url: "https://scientaomicron.com/HiPP-Lab"
    },
    {
      id: "bar-xps", name: "BAR XPS", cat: "system",
      kicker: "Beyond one bar",
      desc: "Photoelectron spectroscopy above atmospheric pressure. A virtual gas cell concentrates high pressure right at the catalytically active surface, with demonstrated core-level spectra at up to 2.5 bar of helium.",
      specs: [
        ["Demonstrated", "Cu 2p at 2.5 bar He"],
        ["Gas mixtures", "790 mbar demonstrated"],
        ["Analysers", "R4000 & HiPP-2"],
        ["Positioning", "high-precision hexapod"]
      ],
      tech: ["APPES", "APXPS", "AP-HAXPES"],
      url: "https://scientaomicron.com/BAR-XPS"
    },
    {
      id: "nanoesca", name: "NanoESCA", cat: "system",
      kicker: "Momentum microscopy",
      desc: "An energy-filtering photoemission microscope that switches between real-space imaging and full momentum-space maps of tiny sample regions, down to micron-scale flakes and devices.",
      specs: [
        ["Energy resolution", "< 25 meV"],
        ["Momentum resolution", "< 0.02 Å⁻¹"],
        ["Lateral resolution", "< 40 nm"],
        ["Momentum range", "±2.5 Å⁻¹"],
        ["Sample temperature", "< 40 K to 600 K"]
      ],
      tech: ["Momentum microscopy", "µARPES", "Spin-ARPES", "PEEM", "XPS"],
      url: "https://scientaomicron.com/en/products-solutions/electron-spectroscopy/NanoESCA"
    },
    {
      id: "nanoscan-lab", name: "NanoScan Lab", cat: "system",
      kicker: "Nanoscale surface analysis",
      desc: "UHV scanning electron and Auger microscopy around a UHV-adapted Zeiss Gemini column: elemental analysis, magnetic imaging, and electron-beam patterning at the nanometre scale.",
      specs: [
        ["SEM resolution", "< 3 nm @ 15 keV"],
        ["Auger resolution", "< 5 nm"],
        ["Beam energy", "0.1 to 30 keV"],
        ["Sample temperature", "< 40 K to 750 K"]
      ],
      tech: ["SEM", "SAM", "SEMPA", "EDX", "EBL"],
      url: "https://scientaomicron.com/en/products-solutions/electron-spectroscopy/NanoScan-Lab"
    },
    {
      id: "peem-lab", name: "PEEM Lab", cat: "system",
      kicker: "Photoemission microscopy, daily driver",
      desc: "A compact UHV system for photoemission electron microscopy: watch work-function contrast, magnetic domains, or plasmon dynamics live, with optional time-of-flight energy filtering.",
      specs: [
        ["Lateral resolution", "< 40 nm"],
        ["Field of view", "3 to 800 µm"],
        ["Energy range", "0 to 1595 eV"],
        ["TOF energy resolution", "< 30 meV"],
        ["Sample cooling", "below 30 K (opt.)"]
      ],
      tech: ["PEEM", "µARPES", "tr-ARPES"],
      url: "https://scientaomicron.com/en/products-solutions/electron-spectroscopy/PEEM-Lab"
    },

    /* ---------- Electron analysers ---------- */

    {
      id: "dfs30", name: "DFS30", cat: "analyser",
      kicker: "ARPES flagship, self-focusing",
      desc: "The newest ARPES analyser adds electrostatic 3D focus adjustment: the focal point moves electronically in three directions, so micron-scale samples stay perfectly aligned without touching a screw.",
      specs: [
        ["Energy resolution", "from < 1.0 meV"],
        ["Kinetic energy", "0.5 to 1500 eV"],
        ["Deflection modes", "±3.5° / ±7° / ±15° (0.5 to 200 eV)"],
        ["Focus adjustment", "X,Y ±1 mm · WD ±2.5 mm"],
        ["Mounting", "DN200CF"]
      ],
      tech: ["ARPES", "µARPES", "nanoARPES"],
      url: "https://scientaomicron.com/en/Instruments/Electron-Analysers/DFS30"
    },
    {
      id: "da30-l", name: "DA30-L", cat: "analyser",
      kicker: "The deflector standard",
      desc: "The original patented deflector analyser: it sweeps a 30° cone of emission angles electronically, mapping full k-space while the sample never moves and the measurement geometry never changes.",
      specs: [
        ["Energy resolution", "< 1.8 meV"],
        ["Kinetic energy", "0.5 to 1500 eV"],
        ["Deflection cone", "30° full, no rotation (3 to 200 eV)"],
        ["Angular accuracy", "better than 0.1°"]
      ],
      tech: ["ARPES", "HR-ARPES", "Spin-ARPES", "UPS"],
      url: "https://scientaomicron.com/en/Instruments/Electron-Analysers/DA30-L"
    },
    {
      id: "da30-l-8000", name: "DA30-L-8000", cat: "analyser",
      kicker: "Laser ARPES specialist",
      desc: "A DA30-L tuned for the slowest electrons: ultra-low kinetic energies from narrow-band laser sources, resolved to better than a millielectronvolt near the Fermi level.",
      specs: [
        ["Energy resolution", "< 1.0 meV"],
        ["Kinetic energy", "0.5 to 12 eV (ext. 100 eV)"],
        ["Deflection cone", "30° full, no rotation"],
        ["Angular resolution", "better than 0.1°"]
      ],
      tech: ["Laser-ARPES", "HR-ARPES", "UPS"],
      url: "https://scientaomicron.com/en/Instruments/Electron-Analysers/DA30-L-8000"
    },
    {
      id: "da20", name: "DA20", cat: "analyser",
      kicker: "Deflection ARPES, compact",
      desc: "The 135 mm compact analyser that brings deflector-based full-cone ARPES to XPS and UPS class machines, on a DN100CF flange that fits where the big instruments cannot.",
      specs: [
        ["Energy resolution", "< 3 meV"],
        ["Kinetic energy", "0.5 to 1500 eV"],
        ["Acceptance", "±6° or ±10° cone (deflection 3 to 200 eV)"],
        ["Mounting", "DN100CF"]
      ],
      tech: ["XPS", "UPS", "ARPES"],
      url: "https://scientaomicron.com/en/Instruments/Electron-Analysers/DA20"
    },
    {
      id: "ew4000", name: "EW4000", cat: "analyser",
      kicker: "The HAXPES analyser",
      desc: "Built for fast, high-energy photoelectrons: a 60° wide acceptance angle collects a huge cone of electrons at once, which is exactly what keeps hard X-ray photoemission practical despite small cross sections.",
      specs: [
        ["Kinetic energy", "5 to 10,000 eV"],
        ["Angular modes", "±22° / ±30°"],
        ["Energy resolution", "< 40 meV @ 6 kV"],
        ["Working distance", "40 mm"]
      ],
      tech: ["HAXPES", "XPS", "APPES"],
      url: "https://scientaomicron.com/en/Instruments/Electron-Analysers/EW4000"
    },
    {
      id: "artof-2", name: "ARTOF-2", cat: "analyser",
      kicker: "Time-of-flight ARPES",
      desc: "A slitless time-of-flight analyser that records energy and both emission angles for every electron, with up to 250 times the transmission of a hemispherical design. Gentle on radiation-sensitive samples, ideal for pulsed sources.",
      specs: [
        ["Energy resolution", "< 0.36 meV @ 2 eV"],
        ["Kinetic energy", "0.2 to 1000 eV"],
        ["Acceptance", "±7° / ±15° full cone"],
        ["Max repetition rate", "~3 MHz"]
      ],
      tech: ["ARPES", "tr-ARPES", "Coincidence PES"],
      url: "https://scientaomicron.com/en/Instruments/Electron-Analysers/ARTOF-2"
    },
    {
      id: "argus-cu", name: "Argus CU", cat: "analyser",
      kicker: "XPS workhorse",
      desc: "A high-transmission analyser with a 128-channel detector for fast, quantitative XPS, from sub-100 micron spots to centimetre areas, in scanning or snapshot mode.",
      specs: [
        ["Detection", "128-channel stripe anode"],
        ["Pass energy", "5 to 200 eV"],
        ["Count rate", "7 Mcps @ 0.85 eV FWHM"],
        ["Analysis area", "< 60 µm to > 10 mm"]
      ],
      tech: ["XPS", "iXPS", "ARXPS"],
      url: "https://scientaomicron.com/en/Instruments/Electron-Analysers/Argus-CU"
    },
    {
      id: "hipp-2", name: "HiPP-2", cat: "analyser",
      kicker: "Ambient pressure plus HAXPES",
      desc: "The analyser that spans both frontiers at once: differential pumping for tens of millibar at the sample, and a kinetic energy range that reaches 10 keV for hard X-ray work.",
      specs: [
        ["Pressure range", "2×10⁻¹⁰ mbar to 50 mbar"],
        ["Kinetic energy", "5 to 10,000 eV"],
        ["Energy resolution", "< 15 meV @ 500 eV"],
        ["Angular acceptance", "26°"]
      ],
      tech: ["APPES", "APXPS", "HAXPES"],
      url: "https://scientaomicron.com/en/Instruments/Electron-Analysers/HiPP-2"
    },
    {
      id: "hipp-3", name: "HiPP-3", cat: "analyser",
      kicker: "Imaging XPS at pressure",
      desc: "Ambient pressure XPS that also sees where the chemistry happens: better than 15 micron spatial resolution in imaging mode, and a swift acceleration mode that multiplies count rates.",
      specs: [
        ["Spatial resolution", "< 15 µm"],
        ["Pressure range", "2×10⁻¹⁰ to 30 mbar"],
        ["Kinetic energy", "20 to 1500 eV (ext. 5 to 6000)"],
        ["Energy resolution", "< 15 meV @ 500 eV"]
      ],
      tech: ["APPES", "APXPS", "AP-UPS"],
      url: "https://scientaomicron.com/en/Instruments/Electron-Analysers/HiPP-3"
    },
    {
      id: "spin-vleed", name: "3D Spin VLEED", cat: "analyser",
      kicker: "All three spin components",
      desc: "A spin detection package using two orthogonal VLEED exchange-scattering targets, around 50 times more efficient than classic Mott detectors. Paired with a DA30-L it resolves the full spin vector across k-space without moving the sample.",
      specs: [
        ["Sherman function", "S ≥ 28%"],
        ["Reflectivity", "I/I₀ ≥ 10%"],
        ["Spin components", "all three (3D)"],
        ["Pairs with", "DA30-L"]
      ],
      tech: ["Spin-ARPES"],
      url: "https://scientaomicron.com/en/Instruments/Electron-Analysers/3D-Spin-VLEED"
    },

    /* ---------- Scanning probe microscopy ---------- */

    {
      id: "lt-stm-lab", name: "LT STM Lab", cat: "spm",
      kicker: "The classic below 5 K",
      desc: "The flagship liquid-helium bath cryostat STM, in its third generation since 1996 and among the most widely published low-temperature SPM platforms, with over 200 systems installed. Atoms, molecules, and their spectra at millielectronvolt resolution.",
      specs: [
        ["Operating temperature", "below 5 K (5 to 300 K)"],
        ["LHe hold time", "> 65 h"],
        ["Spectroscopic resolution", "< 1 meV"],
        ["Modes", "STM · QPlus AFM · STS · SP-STM"],
        ["Variants", "LT S · LT XP · LT XA"]
      ],
      tech: ["STM", "QPlus AFM", "STS", "Atom manipulation", "TERS"],
      url: "https://scientaomicron.com/en/products-solutions/SPM/LT-STM-Lab"
    },
    {
      id: "polar-spm-lab", name: "POLAR SPM Lab", cat: "spm",
      kicker: "Cold, in a magnetic field",
      desc: "A compact bath-cryostat SPM built around the TRIBUS head: below 5 K as standard, below 1.5 K with the optional 1 K pot, and an optional superconducting magnet. Made for spin physics: spin-polarised tunneling and spectroscopy in field.",
      specs: [
        ["Temperature", "< 5 K (< 1.5 K w/ 1 K pot) to 420 K"],
        ["Magnetic field", "up to ±5 T (opt.)"],
        ["He hold time", "> 200 h below 5 K"],
        ["He consumption", "< 1 l per 24 h"]
      ],
      tech: ["STM", "SP-STM", "QPlus AFM", "IETS"],
      url: "https://scientaomicron.com/en/products-solutions/SPM/POLAR-SPM-Lab"
    },
    {
      id: "arctic-spm-lab", name: "ARCTIC SPM Lab", cat: "spm",
      kicker: "Newest: dry, cold, in field",
      desc: "The newest closed-cycle ultra-low-temperature SPM around the non-magnetic TRIBUS Ultra head: continuous cryogen-free cooling to 4 K, a dry superconducting magnet, and nine optical ports for light and RF experiments.",
      specs: [
        ["Temperature", "down to 4 K (1 K on request)"],
        ["Magnetic field", "up to 5 T, dry magnet"],
        ["Cooling", "closed cycle, unattended"],
        ["Optical access", "9 ports"],
        ["Base pressure", "3×10⁻¹⁰ mbar"]
      ],
      tech: ["STM", "QPlus AFM", "STS", "ESR-type spectroscopy"],
      url: "https://scientaomicron.com/arctic"
    },
    {
      id: "infinity-spm-lab", name: "INFINITY SPM Lab", cat: "spm",
      kicker: "Low temperature, zero helium",
      desc: "A pulse-tube cooled SPM that needs no liquid cryogens at all: the cooler sits in its own vacuum chamber for vibration decoupling, and the microscope can stay cold for months.",
      specs: [
        ["Temperature", "10 K to 420 K"],
        ["Cryogen consumption", "none"],
        ["Cold duration", "several months"],
        ["Damping", "springs + eddy current"]
      ],
      tech: ["STM", "QPlus AFM", "nc-AFM", "STS"],
      url: "https://scientaomicron.com/en/products-solutions/SPM/INFINITY-SPM-Lab"
    },
    {
      id: "stream-spm-lab", name: "STREAM SPM Lab", cat: "spm",
      kicker: "Flow-cryostat value",
      desc: "The cost-effective route to low-temperature SPM: a flow cryostat cools both tip and sample below 10 K with modest helium use, in a package that bolts onto existing UHV systems.",
      specs: [
        ["Temperature", "< 10 K to 420 K"],
        ["Cryostat", "LHe flow (< 10 K) or LN₂ (< 100 K)"],
        ["SPM head", "TRIBUS"],
        ["Integration", "standalone or cluster"]
      ],
      tech: ["STM", "QPlus AFM", "STS"],
      url: "https://scientaomicron.com/en/products-solutions/SPM/Stream-SPM-Lab"
    },
    {
      id: "vt-spm-lab", name: "VT SPM Lab", cat: "spm",
      kicker: "The variable-temperature workhorse",
      desc: "The successor to the most widely used UHV SPM family, with over 500 installations: STM and AFM from 30 K to 600 K, in a compact machine that also drives hydrogen-depassivation lithography.",
      specs: [
        ["Temperature", "30 K to 600 K"],
        ["Scan range", "12 × 12 × 1.5 µm"],
        ["Coarse motion", "10 × 10 × 10 mm"],
        ["AFM modes", "beam deflection + QPlus"]
      ],
      tech: ["STM", "AFM", "KPFM", "MFM", "HDL lithography"],
      url: "https://scientaomicron.com/en/products-solutions/SPM/VT-SPM-Lab"
    },
    {
      id: "lt-nanoprobe-lab", name: "LT NANOPROBE Lab", cat: "spm",
      kicker: "Four tips, one device",
      desc: "Four independent STM probes navigated by a UHV electron microscope, all below 5 K: contact nanostructures, measure local transport, and image with full LT-STM quality using any of the four tips.",
      specs: [
        ["Probes", "4 independent SPMs"],
        ["Temperature", "< 5 K (> 45 h per fill)"],
        ["Navigation", "UHV Gemini SEM column"],
        ["Drift", "few Å per hour regime"]
      ],
      tech: ["Multi-probe transport", "STM", "STS", "QPlus AFM"],
      url: "https://scientaomicron.com/en/products-solutions/SPM/LT-NANOPROBE-Lab"
    },
    {
      id: "zyvector", name: "ZyVector", cat: "spm",
      kicker: "Write with atoms",
      desc: "A control system that turns an STM into an automated atomic-precision lithography tool: hydrogen depassivation patterns written vector by vector, aligned to the silicon lattice itself.",
      specs: [
        ["Pixel", "2 Si dimers (0.768 nm)"],
        ["Control", "20-bit real-time DSP box"],
        ["Software", "Scanz, scripting, metrology"],
        ["Technology", "Zyvex Labs"]
      ],
      tech: ["STM lithography", "HDL", "Atomic devices"],
      url: "https://scientaomicron.com/en/Instruments/SPMs/ZyVector"
    },
    {
      id: "tribus", name: "TRIBUS SPM Head", cat: "component",
      kicker: "One head, many labs",
      desc: "The ultra-compact, non-magnetic SPM head used in the STREAM, INFINITY, and POLAR labs, with the millikelvin-ready Ultra variant in ARCTIC: independent tip and sample exchange, true 3D coarse motion, and up to ten sample contacts.",
      specs: [
        ["Variants", "TRIBUS (> 1.1 K) · Ultra (mK range)"],
        ["Field compatibility", "Ultra: > 2 T"],
        ["Sample contacts", "up to 10"]
      ],
      tech: ["STM", "QPlus AFM", "SP-STM"],
      url: "https://scientaomicron.com/en/Instruments/SPMs/TRIBUS-SPM"
    },
    {
      id: "matrix", name: "MATRIX SPM Control", cat: "component",
      kicker: "The SPM controller",
      desc: "The company's main SPM control electronics and software, currently the MATRIX 4 Control System: dual feedback loops, full 64-bit software, and modular upgrades from imaging and force microscopy to lithography and multi-probe work.",
      specs: [
        ["Feedback", "TWIN Regulator, dual loop"],
        ["Software", "full 64-bit, modular"],
        ["Modes", "STM · AFM · 4P-SPM · lithography"]
      ],
      tech: ["STM", "AFM", "Lithography", "4-probe SPM"],
      url: "https://scientaomicron.com/en/Instruments/SPMs/MATRIX-SPM-Controller"
    },

    /* ---------- Thin film deposition ---------- */

    {
      id: "lab10-mbe", name: "Lab10 MBE", cat: "thinfilm",
      kicker: "Exploratory growth, small footprint",
      desc: "A compact MBE platform for explorative materials research on 10 mm samples: up to eight effusion cells, high-temperature or cryogenic manipulators, and a footprint that fits a normal lab.",
      specs: [
        ["Base pressure", "< 1×10⁻¹⁰ mbar"],
        ["Sample size", "10 × 10 mm"],
        ["Sources", "up to 8 effusion cells"],
        ["Sample temperature", "RT to 1400 °C"],
        ["Footprint", "1.8 × 0.92 × 1.8 m"]
      ],
      tech: ["MBE", "Oxides", "2D materials", "Topological insulators"],
      url: "https://scientaomicron.com/en/products-solutions/thin-film-deposition/Lab10-MBE"
    },
    {
      id: "evo-mbe", name: "EVO 25/50 MBE", cat: "thinfilm",
      kicker: "Research epitaxy, 1 to 2 inch",
      desc: "Small-scale research MBE for substrates up to two inches, with ten source ports, a double-walled liquid nitrogen cryopanel, and RHEED preconfigured for live growth monitoring.",
      specs: [
        ["Base pressure", "< 1×10⁻¹⁰ mbar"],
        ["Substrates", "EVO 25: 1\" · EVO 50: 2\""],
        ["Source ports", "10× DN63CF"],
        ["Monitoring", "RHEED, QCM, flux monitor, RGA"]
      ],
      tech: ["MBE", "Heterostructures", "TMDs", "Semiconductors"],
      url: "https://scientaomicron.com/en/products-solutions/thin-film-deposition/EVO-25-50-MBE"
    },
    {
      id: "pro-mbe", name: "PRO-75/100 MBE", cat: "thinfilm",
      kicker: "Epitaxy up to 4 inch",
      desc: "The larger research MBE line for three and four inch substrates, with twelve source ports and the same growth monitoring suite, standalone or connected to a materials platform.",
      specs: [
        ["Base pressure", "< 1×10⁻¹⁰ mbar"],
        ["Substrates", "PRO 75: 3\" · PRO 100: 4\""],
        ["Source ports", "12 (6× DN100CF + 6× DN63CF)"],
        ["Monitoring", "RHEED, QCM, flux monitor, RGA"]
      ],
      tech: ["MBE", "Oxides", "III-V", "Heterostructures"],
      url: "https://scientaomicron.com/en/products-solutions/thin-film-deposition/PRO-75-100-MBE"
    },
    {
      id: "pvd50", name: "PVD 50 System", cat: "thinfilm",
      kicker: "Sputtering meets UHV",
      desc: "A physical vapour deposition system to UHV standards: sputter sources, multi-pocket e-beam evaporation, and plasma sources on one chamber, for metals, oxides, magnetic and superconducting films.",
      specs: [
        ["Base pressure", "< 3×10⁻¹⁰ mbar"],
        ["Substrates", "up to 2\""],
        ["Sources", "2× sputter · 3× e-beam · 2× plasma"],
        ["Monitoring", "flux, QCM, RGA, pyrometer"]
      ],
      tech: ["PVD", "Sputtering", "MBE"],
      url: "https://scientaomicron.com/en/products-solutions/thin-film-deposition/PVD-50-System"
    },
    {
      id: "ebeam-evap", name: "E-Beam Evaporators", cat: "thinfilm",
      kicker: "EFM family and friends",
      desc: "Electron beam evaporators from the classic EFM 3, cited in thousands of publications, to triple-source and large-area variants and the EFM-H atomic hydrogen source.",
      specs: [
        ["Models", "EFM 3 / 3i / 3T / 4 · EFM-H"],
        ["Large area", "EBV series up to 10 kW"],
        ["Coverage", "up to 4\" substrates"]
      ],
      tech: ["Evaporation", "Sub-monolayer growth"],
      url: "https://scientaomicron.com/en/productDetailPages/products-solutions/thin-film-deposition/E-Beam%20Evaporators"
    },
    {
      id: "effusion-cells", name: "Effusion Cells", cat: "thinfilm",
      kicker: "Fourteen ways to make a beam",
      desc: "A full family of effusion cells: standard and high-temperature cells to 2000 °C, oxygen-resistant and organics cells, silicon sublimation, carbon doping, and valved cracker sources for arsenic and other tricky elements.",
      specs: [
        ["Standard cells", "LTEC · MTEC (to 1400 °C)"],
        ["High temperature", "HTEZ / HTS (to 2000 °C)"],
        ["Special", "OREZ · OME · SUSI · SUKO"],
        ["Crackers", "VACS · VGCS · VCCS · TCC · HABS"]
      ],
      tech: ["MBE sources"],
      url: "https://scientaomicron.com/en/productDetailPages/products-solutions/thin-film-deposition/Effusion%20Cells"
    },
    {
      id: "leed-rheed", name: "LEED & RHEED", cat: "thinfilm",
      kicker: "Watch your lattice",
      desc: "Diffraction instruments for structure control: LEED optics from 450 to 800 series including sensitive microchannel-plate versions, and RHEED guns to 30 kV for live monitoring during growth.",
      specs: [
        ["LEED", "450 / 600 / 800 (+ MCP variants)"],
        ["LEED + AES", "800 series"],
        ["RHEED", "15 / 20 / 30 kV"]
      ],
      tech: ["Diffraction", "Growth monitoring"],
      url: "https://scientaomicron.com/en/productDetailPages/products-solutions/thin-film-deposition/LEED%20-%20RHEED"
    },

    /* ---------- Materials platform ---------- */

    {
      id: "mip", name: "Materials Innovation Platform", cat: "platform",
      kicker: "Grow, transfer, measure. Never break vacuum.",
      desc: "Customized interconnected UHV platforms that link deposition modules with analysis instruments through linear transfer lines or radial distribution chambers, so samples move between process steps without ever leaving the clean UHV environment.",
      specs: [
        ["Backbones", "Linear Transfer Line · RDC"],
        ["Example config", "5 deposition modules + XPS, UPS, AES, ISS, SPM"],
        ["Portable option", "UHV Suitcase"],
        ["Control", "MISTRAL software"]
      ],
      tech: ["UHV cluster", "Multi-technique"],
      url: "https://scientaomicron.com/en/products-solutions/materials-platform"
    },

    /* ---------- Sources & components ---------- */

    {
      id: "photon-sources", name: "Photon Sources", cat: "component",
      kicker: "Light for photoemission",
      desc: "Laboratory light sources for every photoemission flavour: the XM1000 monochromated X-ray source, the dual-anode DSX400, the HIS 13 and HIS 14 HD vacuum ultraviolet sources, and the monochromated high-flux VUV5k.",
      specs: [
        ["X-ray", "XM1000 · DSX400"],
        ["VUV", "HIS 13 · HIS 14 HD · VUV5k"]
      ],
      tech: ["XPS excitation", "UPS/ARPES excitation"],
      url: "https://scientaomicron.com/en/products-solutions/electron-spectroscopy"
    },
    {
      id: "charged-sources", name: "Electron & Ion Sources", cat: "component",
      kicker: "Charge control and cleaning",
      desc: "Electron and ion optics that keep spectroscopy honest: the FDG 15 and FDG 150 ion sources for sputter cleaning and slow-ion charge neutralisation of insulators, the MCES150 monochromated electron source, and the GCIB 10S gas cluster ion beam for depth profiling of soft materials.",
      specs: [
        ["Ion sources", "FDG 15 · FDG 150"],
        ["Electron source", "MCES150"],
        ["Cluster ion beam", "GCIB 10S"]
      ],
      tech: ["Charge compensation", "Depth profiling"],
      url: "https://scientaomicron.com/en/products-solutions/electron-spectroscopy"
    },
    {
      id: "manipulators", name: "Cryo Manipulators", cat: "component",
      kicker: "Hold cold, move precisely",
      desc: "Open-cycle and closed-cycle cryogenic manipulator families for photoemission systems, from liquid helium flow designs to cryogen-free coolers, in four to six axis versions.",
      specs: [
        ["Families", "open cycle · closed cycle"],
        ["Axes", "4 to 6"]
      ],
      tech: ["Sample environment"],
      url: "https://scientaomicron.com/en/products-solutions/electron-spectroscopy"
    },
    {
      id: "peak", name: "PEAK Software", cat: "component",
      kicker: "One brain for the spectrometer",
      desc: "The acquisition and control software for electron spectroscopy: modular, network-transparent, with live visualisation, high data rates, and an API for scripted experiments.",
      specs: [
        ["Analysers", "DA30-L · DA20 · EW4000 · R4000"],
        ["Detectors", "MCP camera · DLD"],
        ["Interface", "network API, live view"]
      ],
      tech: ["ARPES", "HAXPES", "Automation"],
      url: "https://scientaomicron.com/en/Instruments/Electron-Analysers/PEAK"
    }
  ],

  /* ---------- Applications (from the official applications library) ---------- */

  applications: [
    {
      name: "Bandstructure Mapping",
      url: "https://scientaomicron.com/en/Applications/application/Bandstructure-Mapping/9375",
      summary: "Mapping E(k) with ARPES to understand what makes a material conduct, insulate, or superconduct.",
      products: ["arpes-lab", "dfs30", "da30-l", "da30-l-8000", "da20"]
    },
    {
      name: "Graphene",
      url: "https://scientaomicron.com/en/Applications/application/Graphene/9376",
      summary: "Dirac cones and linear dispersion in the original 2D material, seen by ARPES and STM.",
      products: ["arpes-lab", "lt-stm-lab", "polar-spm-lab", "dfs30", "da30-l-8000", "da30-l"]
    },
    {
      name: "Twisted Graphene",
      url: "https://scientaomicron.com/en/Applications/application/Twisted-Graphene/9383",
      summary: "Stack two layers, add a twist angle, and tune the same material from insulator to superconductor.",
      products: ["lt-stm-lab", "arpes-lab", "polar-spm-lab", "dfs30", "da30-l"]
    },
    {
      name: "Interfaces and Buried Thin Films",
      url: "https://scientaomicron.com/en/Applications/application/Interfaces-and-Buried-Thin-Films/9384",
      summary: "Reading the chemistry of layers tens of nanometres down, without sputtering them away.",
      products: ["deepcore-x", "lab10-mbe", "evo-mbe", "pvd50"]
    },
    {
      name: "Luttinger Liquids",
      url: "https://scientaomicron.com/en/Applications/application/Luttinger-Liquids/9386",
      summary: "One-dimensional electron systems where the usual quasiparticle picture breaks down.",
      products: ["da30-l", "da20", "dfs30", "lt-stm-lab", "polar-spm-lab"]
    },
    {
      name: "Majorana Fermions",
      url: "https://scientaomicron.com/en/Applications/application/Majorana-Fermions/9387",
      summary: "Hunting zero-energy modes in superconductors with low-temperature tunneling spectroscopy.",
      products: ["lt-stm-lab", "polar-spm-lab", "lab10-mbe"]
    },
    {
      name: "Molecular Electronics",
      url: "https://scientaomicron.com/en/Applications/application/Molecular-Electronics/9388",
      summary: "Building electronic devices from single atoms and molecules, the ultimate miniaturisation.",
      products: ["lt-stm-lab", "infinity-spm-lab", "polar-spm-lab", "lt-nanoprobe-lab"]
    },
    {
      name: "Molecular Orbital Imaging",
      url: "https://scientaomicron.com/en/Applications/application/Molecular-Orbital-Imaging/9389",
      summary: "Making individual molecular orbitals visible with tuning-fork qPlus microscopy.",
      products: ["lt-stm-lab", "polar-spm-lab", "infinity-spm-lab"]
    },
    {
      name: "On Surface Synthesis",
      url: "https://scientaomicron.com/en/Applications/application/On-Surface-Synthesis/9390",
      summary: "Chemistry one molecule at a time: building covalent nanostructures directly on a surface.",
      products: ["lt-stm-lab", "lt-nanoprobe-lab", "infinity-spm-lab", "polar-spm-lab"]
    },
    {
      name: "Picosecond Time Resolved XPS",
      url: "https://scientaomicron.com/en/Applications/application/Picosecond-Time-Resolved-XPS/9391",
      summary: "Pump with a laser, probe with an X-ray pulse, and watch electronic structure change in real time.",
      products: ["artof-2", "dfs30", "da20", "nanoesca"]
    },
    {
      name: "Quantum Bits and Quantum Dots",
      url: "https://scientaomicron.com/en/Applications/application/Quantum-Bits-and-Quantum-Dots/9392",
      summary: "Fabricating quantum devices with atomic precision, including STM-based lithography.",
      products: ["vt-spm-lab", "lt-nanoprobe-lab", "zyvector"]
    },
    {
      name: "Spin Resolved Momentum Microscopy",
      url: "https://scientaomicron.com/en/Applications/application/Spin-Resolved-Momentum-Microscopy/9393",
      summary: "Adding the spin quantum number to band maps, essential for topological and magnetic materials.",
      products: ["nanoesca", "arpes-lab", "da30-l", "polar-spm-lab"]
    },
    {
      name: "STM-Induced Fluorescence",
      url: "https://scientaomicron.com/en/Applications/application/STM-Induced-Fluorescence/9394",
      summary: "Using the tunneling tip as a local light switch to excite and map single-molecule fluorescence.",
      products: ["lt-stm-lab", "infinity-spm-lab", "polar-spm-lab"]
    },
    {
      name: "Topological Insulators",
      url: "https://scientaomicron.com/en/Applications/application/Topological-Insulators/9395",
      summary: "Insulating inside, conducting on the surface: Dirac states mapped by spin-resolved ARPES.",
      products: ["dfs30", "da30-l", "arpes-lab", "nanoesca"]
    }
  ]
};
