/* ============================================================
   Surface Science Navigator - application logic
   Finder wizard, product catalog, applications, depth widget.
   Vanilla JS, no dependencies. Data lives in data/data.js.
   ============================================================ */

(function () {
  "use strict";

  var DATA = window.SSN_DATA;
  var productById = {};
  DATA.products.forEach(function (p) { productById[p.id] = p; });

  /* ============================================================
     FINDER
     ============================================================ */

  var PATHS = {

    band: {
      label: "Electronic structure",
      questions: [
        {
          id: "sample",
          q: "What does your sample look like?",
          sub: "Photoemission is surface sensitive, so the shape and size of your sample decides the optics you need.",
          options: [
            { id: "crystal", title: "A cleavable single crystal", desc: "Millimetre-scale crystals you can cleave to a fresh surface in vacuum" },
            { id: "flake", title: "Micron-scale flakes or devices", desc: "Exfoliated 2D materials, patterned structures, tiny domains" },
            { id: "film", title: "Films I grow myself", desc: "Epitaxial layers that should never see air before measurement" },
            { id: "unsure", title: "Still deciding", desc: "Sample strategy is part of the question" }
          ]
        },
        {
          id: "priority",
          q: "What matters most in the measurement?",
          sub: "Every analyser is a compromise. Pick the axis you refuse to compromise on.",
          options: [
            { id: "resolution", title: "Ultimate energy resolution", desc: "Sub-meV features near the Fermi level, laser or narrow-band sources" },
            { id: "spin", title: "Spin resolution", desc: "The spin texture of the bands, not just their dispersion" },
            { id: "mapping", title: "Fast full k-space maps", desc: "Complete Fermi surfaces without rotating the sample" },
            { id: "allround", title: "A dependable all-rounder", desc: "One system that covers most band mapping needs" }
          ]
        }
      ],
      result: function (a) {
        if (a.sample === "flake") {
          return {
            lead: { id: "nanoesca", why: "Your structures live on the micron scale, so the limiting factor is not energy resolution but finding and isolating the region of interest. A momentum microscope images in real space (below 40 nm lateral resolution), lets you pick a single flake, then switches to a full momentum map of just that spot." },
            alts: [
              { id: "dfs30", why: "If a hemispherical analyser fits your setup better, its electrostatic 3D focus adjustment keeps a micron-scale spot aligned electronically, which is what makes µARPES on flakes practical." },
              { id: "arpes-lab", why: "The complete system route: DFS30 optics, cryogenic manipulator, and shielding in one package." }
            ],
            ask: [
              "What is the smallest region I can reliably isolate in momentum mode with my photon source?",
              "How do I navigate from an optical image of my device to the measurement position?",
              "What sample mounting do exfoliated flakes need for good electrical contact?"
            ]
          };
        }
        if (a.sample === "film") {
          return {
            lead: { id: "mip", why: "Films that must never see air change the question from one instrument to a connected platform. A Materials Innovation Platform links your growth chamber to the analysis system through a vacuum transfer backbone, so a film grown before lunch is band-mapped after lunch, still pristine." },
            alts: [
              { id: "arpes-lab", why: "The analysis end of that platform: a full ARPES system that docks onto a transfer line." },
              { id: "evo-mbe", why: "The growth end: research MBE for substrates up to two inches, with RHEED to watch every layer form." }
            ],
            ask: [
              "Which transfer backbone, linear or radial, fits my lab geometry and future modules?",
              "What is the pressure during sample transfer between growth and analysis?",
              "Can I add a deposition or SPM module to the platform in three years?"
            ]
          };
        }
        if (a.priority === "resolution") {
          return {
            lead: { id: "da30-l-8000", why: "At laser photon energies the electrons leave the sample slowly, and this analyser is tuned exactly for that regime: kinetic energies from 0.5 to 12 eV resolved to better than 1 meV, while keeping the full 30 degree deflection cone. That is the tool for gaps, kinks, and quasiparticle physics at the Fermi edge." },
            alts: [
              { id: "artof-2", why: "The time-of-flight alternative: up to 250 times higher transmission, which matters when your sample is fragile or your pulsed source is photon-starved. Below 0.4 meV resolution at 2 eV kinetic energy." },
              { id: "arpes-lab", why: "If you are building the lab from scratch, the integrated system carries the sub-1.5 K cryostat and shielding this physics also demands." }
            ],
            ask: [
              "What is the total system resolution with my actual light source, not just the analyser contribution?",
              "How stable is the Fermi edge position over a 24 hour measurement?",
              "What sample temperature can I hold during a full deflection map?"
            ]
          };
        }
        if (a.priority === "spin") {
          return {
            lead: { id: "da30-l", why: "Spin is measured one channel at a time, so efficiency decides feasibility. This analyser pairs with the 3D Spin VLEED detector, about 50 times more efficient than classic Mott detectors, and its deflection mode steers each k-point onto the spin detector without ever moving the sample." },
            alts: [
              { id: "spin-vleed", why: "The spin package itself: two orthogonal VLEED targets resolving all three spin components." },
              { id: "nanoesca", why: "For spin texture across small structures, spin-filtered momentum microscopy maps whole Brillouin zones in parallel." }
            ],
            ask: [
              "What is the effective Sherman function and total efficiency of the full spin detection chain?",
              "How long does a spin-resolved map of my Fermi surface realistically take?",
              "How often do the VLEED targets need regeneration?"
            ]
          };
        }
        if (a.priority === "mapping") {
          return {
            lead: { id: "da30-l", why: "This is the analyser that introduced electronic deflection mapping: a 30 degree cone of emission angles swept electronically, so the full Fermi surface arrives without a single sample rotation. Fixed geometry means fixed matrix elements and clean, comparable intensities across the map." },
            alts: [
              { id: "dfs30", why: "The newer flagship adds electrostatic focus alignment on top of the same deflection concept, worth it if your samples are small or your beamline spot wanders." },
              { id: "arpes-lab", why: "The same mapping capability delivered as a complete lab system." }
            ],
            ask: [
              "How do deflection-mode intensities compare to rotation scans for my crystal symmetry?",
              "What angular range do I need to reach the zone boundary at my photon energy?",
              "Which manipulator axes remain necessary with deflection mapping?"
            ]
          };
        }
        return {
          lead: { id: "arpes-lab", why: "For broad band-structure work the integrated system is the honest recommendation: DFS30 analyser, monochromated helium source, sub-4 K cryogenic manipulator, and magnetic shielding engineered as one instrument. It measures the day it is commissioned, and every component upgrade path stays open." },
          alts: [
            { id: "da30-l", why: "If you already have a UHV system and light source, the deflection analyser alone may be the missing piece." },
            { id: "da20", why: "On a tighter footprint, the compact analyser still delivers deflection ARPES plus XPS and UPS duty." }
          ],
          ask: [
            "What sample temperature does my physics actually require, and which cryostat option reaches it?",
            "What are realistic count rates with the helium source versus a future laser upgrade?",
            "How is the system aligned and calibrated after delivery, and by whom?"
          ]
        };
      }
    },

    chem: {
      label: "Composition & bonding",
      questions: [
        {
          id: "need",
          q: "What kind of chemical analysis?",
          sub: "XPS answers what is there and how it is bonded. The variants differ in throughput, sample tolerance, and depth.",
          options: [
            { id: "routine", title: "Quantitative surface analysis", desc: "Reliable composition and chemical states, sample after sample" },
            { id: "insulators", title: "Difficult, charging samples", desc: "Polymers, ceramics, glasses: materials that charge up under X-rays" },
            { id: "profiles", title: "Thin film depth profiles", desc: "How composition changes through the top nanometres" },
            { id: "compact", title: "XPS plus UPS in one compact tool", desc: "Core levels and valence bands, limited floor space" }
          ]
        }
      ],
      result: function (a) {
        if (a.need === "insulators") {
          return {
            lead: { id: "xps-lab", why: "Charging is the practical enemy of XPS on insulators, and this system is built to fight it: an electron flood gun for charge neutralisation, and a gas cluster ion beam option that depth-profiles soft materials without cooking their chemistry." },
            alts: [
              { id: "charged-sources", why: "The relevant components on their own: flood guns and the GCIB 10S cluster source, if you are extending an existing chamber." }
            ],
            ask: [
              "Show me survey and high-resolution spectra of an uncoated glass or polymer standard.",
              "Which neutralisation settings work for my worst-case sample geometry?",
              "Does cluster sputtering preserve the chemistry of my organic layers?"
            ]
          };
        }
        if (a.need === "profiles") {
          return {
            lead: { id: "xps-lab", why: "For the top ten nanometres, angle-resolved XPS on this system profiles non-destructively by tilting the emission geometry, and the sputter option handles thicker films when erosion is acceptable." },
            alts: [
              { id: "deepcore-x", why: "If your layers of interest sit deeper than about ten nanometres, no amount of angle-resolving soft X-ray XPS will reach them. Hard X-rays will: this is the point where you should be looking at HAXPES." }
            ],
            ask: [
              "Where does angle-resolved profiling stop being reliable for my film stack?",
              "What does the sputter crater do to the chemistry I am measuring?",
              "At which film thickness does HAXPES become the better tool for me?"
            ]
          };
        }
        if (a.need === "compact") {
          return {
            lead: { id: "da20", why: "A 135 mm analyser on a standard DN100CF flange that covers XPS and UPS, and then surprises you: the deflection technology of the big ARPES machines is inside, so full-cone band mapping up to ±10 degrees comes with the package, no sample rotation needed." },
            alts: [
              { id: "xps-lab", why: "If throughput and automated quantification matter more than valence-band physics, the dedicated XPS system remains the workhorse answer." }
            ],
            ask: [
              "What energy resolution do I get in UPS mode with a helium lamp?",
              "Which port and flange geometry does my existing chamber offer?",
              "What does the upgrade path to spin or higher resolution look like?"
            ]
          };
        }
        return {
          lead: { id: "xps-lab", why: "This is the purpose-built answer for quantitative surface chemistry: the Argus CU analyser reads 128 channels in parallel for fast, statistically solid quantification, with charge compensation and sample handling from small flags to four inch wafers." },
          alts: [
            { id: "argus-cu", why: "The analyser alone, if you are assembling or upgrading your own chamber." },
            { id: "da20", why: "The compact alternative when you want UPS and a taste of ARPES alongside XPS." }
          ],
          ask: [
            "What is the detection limit for my critical trace element in a realistic measurement time?",
            "How repeatable is quantification across operators and days?",
            "What does sample throughput look like including pump-down and transfer?"
          ]
        };
      }
    },

    buried: {
      label: "Buried interfaces",
      questions: [
        {
          id: "depth",
          q: "How deep is the layer you care about?",
          sub: "Photoelectron escape depth is the whole game here. Be honest about your stack.",
          options: [
            { id: "fewnm", title: "Within the top ~10 nm", desc: "Ultrathin films, native oxides, adsorbed layers" },
            { id: "tens", title: "Tens of nanometres down", desc: "Capped device stacks, junctions, electrode interfaces" },
            { id: "operando", title: "Deep, and under operation", desc: "Interfaces inside a device while voltage is applied" }
          ]
        }
      ],
      result: function (a) {
        if (a.depth === "fewnm") {
          return {
            lead: { id: "xps-lab", why: "Within the top ten nanometres, classic soft X-ray XPS with angle-resolved measurements profiles your stack non-destructively and quantitatively. No need for heavier machinery yet." },
            alts: [
              { id: "deepcore-x", why: "Keep it on the radar: the moment a capping layer thickens beyond soft X-ray reach, hard X-rays become the only non-destructive route." }
            ],
            ask: [
              "Can my full stack be profiled by angle resolution alone, or will sputtering be needed?",
              "How do I separate surface contamination from the layer signal?",
              "What measurement time does my thinnest buried signal require?"
            ]
          };
        }
        if (a.depth === "operando") {
          return {
            lead: { id: "deepcore-x", why: "This is precisely the experiment the system was designed for: hard 9.25 keV X-rays from a gallium MetalJet reach through tens of nanometres, while the sample stage applies an electrical bias. You watch core levels shift inside a working device, no cross-sectioning, no sputtering, no guesswork." },
            alts: [
              { id: "bar-xps", why: "If operation means gas pressure rather than bias, the above-atmospheric photoemission system is the frontier instrument." },
              { id: "hipp-2", why: "For custom operando setups, this analyser spans both ambient pressure and hard X-ray energies." }
            ],
            ask: [
              "What bias range and contact scheme does the sample stage support?",
              "How do I separate bias-induced shifts from charging artefacts?",
              "What time resolution can I reach for switching experiments?"
            ]
          };
        }
        return {
          lead: { id: "deepcore-x", why: "Tens of nanometres is hard X-ray territory. At 9.25 keV the photoelectrons escape from up to roughly 50 nanometres, so buried interfaces are read through their capping layers, chemically intact. The physics tax of hard X-rays, small photoionisation cross sections, is paid back by the EW4000 analyser's unusually wide 60 degree acceptance." },
          alts: [
            { id: "ew4000", why: "The analyser alone, for labs adding HAXPES capability to an existing system or beamline." },
            { id: "xps-lab", why: "Still the right partner for the top ten nanometres and routine quantification alongside the deep work." }
          ],
          ask: [
            "What integration time will my weakest deep core level need at 9.25 keV?",
            "Show me a depth-resolved measurement of a stack like mine, capping layer included.",
            "How does the dual soft plus hard X-ray source combination work in one session?"
          ]
        };
      }
    },

    atoms: {
      label: "Atomic-scale imaging",
      questions: [
        {
          id: "physics",
          q: "At what conditions does your physics live?",
          sub: "Temperature and field decide the microscope. The colder and stiller, the finer the spectroscopy.",
          options: [
            { id: "quantum", title: "Very cold, in a magnetic field", desc: "Superconductivity, spin physics, quantum phases below a few kelvin" },
            { id: "cold", title: "Cold and stable, around 5 K", desc: "Single molecules, atom manipulation, meV spectroscopy" },
            { id: "variable", title: "Room temperature to variable", desc: "Growth studies, dynamics, everyday atomic imaging" },
            { id: "transport", title: "Transport through nanostructures", desc: "Contacting and measuring devices with multiple probes" },
            { id: "fabricate", title: "Building atomic-scale devices", desc: "Atomically precise lithography and patterning" }
          ]
        },
        {
          id: "cryo",
          q: "How do you feel about liquid helium?",
          sub: "Bath cryostats are quiet and proven; closed-cycle systems never need a refill. Labs differ on which constraint hurts more.",
          options: [
            { id: "bath", title: "Helium is fine", desc: "We have supply and enjoy the quietest possible measurements" },
            { id: "dry", title: "Cryogen-free, please", desc: "No helium logistics; the microscope should just stay cold" },
            { id: "flex", title: "No strong preference", desc: "Convince me with performance per budget" }
          ]
        }
      ],
      result: function (a) {
        if (a.physics === "transport") {
          return {
            lead: { id: "lt-nanoprobe-lab", why: "Four independent STM tips under an electron microscope's eye, all below 5 K: you land probes on a single nanostructure, measure transport between them, and still have full low-temperature STM imaging and spectroscopy in each tip. There is no other way to do this experiment at this resolution." },
            alts: [
              { id: "vt-spm-lab", why: "If single-probe imaging with occasional transport suffices, the variable-temperature workhorse is simpler to run." }
            ],
            ask: [
              "What is the smallest structure I can reliably contact with two probes?",
              "How does tip positioning work near delicate devices without crashing?",
              "What signal levels can the transport electronics resolve?"
            ]
          };
        }
        if (a.physics === "fabricate") {
          return {
            lead: { id: "zyvector", why: "Writing devices atom by atom means lithography, not just imaging: this control system turns an STM into an automated hydrogen-depassivation writer, aligned to the silicon lattice with sub-nanometre pixels and built-in creep correction. Atomic precision as a workflow, not a heroic one-off." },
            alts: [
              { id: "vt-spm-lab", why: "A proven host microscope for that lithography, with the sample handling to match." },
              { id: "lt-nanoprobe-lab", why: "For measuring the devices you just wrote, in the same vacuum world." }
            ],
            ask: [
              "What is the practical writing speed for my pattern sizes?",
              "How repeatable is tip conditioning for lithography-grade tips?",
              "What does the dopant-incorporation workflow look like after patterning?"
            ]
          };
        }
        if (a.physics === "quantum") {
          if (a.cryo === "bath") {
            return {
              lead: { id: "polar-spm-lab", why: "Below 5 kelvin as standard, below 1.5 kelvin with the optional 1 K pot, in fields to five tesla, with a bath cryostat that holds for more than 200 hours: this is the classic route to spin-resolved and superconductivity physics. The TRIBUS head keeps tip and sample exchange simple even at base temperature." },
              alts: [
                { id: "arctic-spm-lab", why: "The cryogen-free counterpart: 4 K and 5 T from a closed-cycle cooler with a dry magnet, and nine optical ports for ESR-type and light-coupled experiments." },
                { id: "lt-stm-lab", why: "If field can wait, the flagship 5 K microscope is the most published platform in its class." }
              ],
              ask: [
                "What is the electron temperature, not just the thermometer reading, at base?",
                "How does the field ramp affect drift and how long until I can measure again?",
                "Which spin-polarised tip preparations does the system support?"
              ]
            };
          }
          return {
            lead: { id: "arctic-spm-lab", why: "The newest answer to quantum-materials SPM without helium logistics: continuous closed-cycle cooling to 4 kelvin, a dry superconducting magnet to five tesla, and a non-magnetic TRIBUS Ultra head. Nine optical ports leave the door open for RF and light-driven spectroscopies, where this field is heading." },
            alts: [
              { id: "polar-spm-lab", why: "The bath-cryostat alternative reaches below 5 K, and below 1.5 K with its 1 K pot option, when ultimate energy resolution outranks helium convenience." }
            ],
            ask: [
              "What is the vibration level at the tip with the pulse tube running?",
              "Can the system reach 1 K, and what does that option change?",
              "How stable is the dry magnet during long spectroscopic maps?"
            ]
          };
        }
        if (a.physics === "variable") {
          return {
            lead: { id: "vt-spm-lab", why: "From 30 to 600 kelvin in one microscope, STM and AFM in both beam-deflection and QPlus flavours: this is the successor of the most installed UHV SPM family for a reason. It is the microscope for watching surfaces change with temperature." },
            alts: [
              { id: "infinity-spm-lab", why: "If your variable-temperature work keeps drifting toward long cold measurements, the cryogen-free system holds low temperature for months." }
            ],
            ask: [
              "What is the drift while actively heating or cooling through my temperature range?",
              "Which AFM mode fits my insulating samples best?",
              "How does tip exchange work mid-experiment?"
            ]
          };
        }
        /* cold */
        if (a.cryo === "dry") {
          return {
            lead: { id: "infinity-spm-lab", why: "Low-temperature SPM without a drop of liquid helium: the pulse-tube cooler sits in its own chamber, mechanically divorced from the microscope, and the system stays cold for months. Long molecular-assembly campaigns love exactly this." },
            alts: [
              { id: "arctic-spm-lab", why: "Also cryogen-free, colder (4 K) and with a magnet, when the physics asks for more." },
              { id: "lt-stm-lab", why: "The bath-cryostat flagship remains the reference for ultimate quietness below 5 K." }
            ],
            ask: [
              "What noise floor does the pulse tube leave in tunneling spectra?",
              "What are the service intervals of the cooler?",
              "How fast can I cycle samples without warming the microscope?"
            ]
          };
        }
        return {
          lead: { id: "lt-stm-lab", why: "The reference instrument of low-temperature SPM: three generations refined since 1996, more than 200 installed, and a publication record no competitor matches. Below 5 kelvin it delivers sub-meV spectroscopy, atom manipulation, and QPlus force microscopy, with more than 65 hours per helium fill." },
          alts: [
            { id: "stream-spm-lab", why: "The flow-cryostat route to below 10 K at a friendlier price, sharing the TRIBUS head." },
            { id: "infinity-spm-lab", why: "The cryogen-free option when helium supply is the constraint." }
          ],
          ask: [
            "What spectroscopic energy resolution do I get at 4.5 K in practice?",
            "Which optical access options exist for light-coupled experiments?",
            "What does the QPlus upgrade change for molecule imaging?"
          ]
        };
      }
    },

    operando: {
      label: "Real conditions",
      questions: [
        {
          id: "pressure",
          q: "How close to real-world pressure must you get?",
          sub: "Every decade of pressure between UHV and ambient costs pumping stages. Buy only the decades your chemistry needs.",
          options: [
            { id: "mbar", title: "Millibar range", desc: "Water, catalytic gas mixes, humid surfaces, battery interfaces" },
            { id: "bar", title: "A full bar and beyond", desc: "Industrial catalysis at genuinely realistic pressures" },
            { id: "custom", title: "Building my own setup", desc: "A beamline endstation or custom chamber needs an analyser" }
          ]
        }
      ],
      result: function (a) {
        if (a.pressure === "bar") {
          return {
            lead: { id: "bar-xps", why: "Most ambient-pressure systems stop in the millibar range; the pressure gap to industrial reactors stays open. This one closes it: a virtual gas cell concentrates the gas right at the catalyst surface, with demonstrated core-level spectra at 2.5 bar of helium. Fischer-Tropsch and ammonia chemistry at conditions that finally resemble the plant." },
            alts: [
              { id: "hipp-lab", why: "If your reactions live comfortably in the millibar range, the standard ambient-pressure lab system is the simpler instrument." }
            ],
            ask: [
              "Which of my reaction gases are compatible with the analyser front end?",
              "How is the photon path kept usable at these pressures?",
              "What does a realistic day of operando measurements look like?"
            ]
          };
        }
        if (a.pressure === "custom") {
          return {
            lead: { id: "hipp-2", why: "For a self-built endstation you want the analyser with the widest reach: four differential pumping zones for up to 50 millibar at the sample, and a kinetic energy range to 10 keV that keeps ambient-pressure HAXPES on the table. One analyser, both frontiers." },
            alts: [
              { id: "hipp-3", why: "If imaging matters more than hard X-rays: better than 15 micron spatial resolution at pressure, plus a swift acceleration mode for count-hungry experiments." },
              { id: "ew4000", why: "For a pure HAXPES endstation, the wide-acceptance workhorse." }
            ],
            ask: [
              "Which front cone geometries fit my chamber and working distance?",
              "What differential pumping does my gas load actually require?",
              "How does the analyser integrate with my beamline control system?"
            ]
          };
        }
        return {
          lead: { id: "hipp-lab", why: "Ambient-pressure photoemission as a complete lab instrument: the HiPP-3 analyser watches chemical states evolve while gases or liquids surround the sample at millibar pressures. Catalysis, batteries, and corrosion science stop pretending their surfaces live in vacuum." },
          alts: [
            { id: "hipp-3", why: "The analyser alone, including its imaging mode, for integration into your own system." },
            { id: "bar-xps", why: "When millibars are not realistic enough, the above-one-bar system is the next step." }
          ],
          ask: [
            "What pressure can I hold at the sample with my specific gas mixture?",
            "How close to the sample must the analyser cone sit, and what does that mean for my cell design?",
            "How are binding energies referenced as the gas phase changes?"
          ]
        };
      }
    },

    grow: {
      label: "Materials growth",
      questions: [
        {
          id: "scale",
          q: "What are you growing, and how big?",
          sub: "Substrate size sets the machine class. Exploration favours small and flexible; devices favour wafers.",
          options: [
            { id: "explore", title: "Exploratory, 10 mm samples", desc: "New materials, quick iterations, surface science samples" },
            { id: "research", title: "Research wafers, 1 to 2 inch", desc: "Reproducible epitaxy on standard small substrates" },
            { id: "larger", title: "3 to 4 inch wafers", desc: "Toward device processing and collaborations with fabs" },
            { id: "pvd", title: "Sputtering and e-beam PVD", desc: "Metals, oxides, magnetic or superconducting films" }
          ]
        },
        {
          id: "analysis",
          q: "Will you analyse the films without breaking vacuum?",
          sub: "Air ruins delicate surfaces in seconds. The answer shapes the whole architecture.",
          options: [
            { id: "yes", title: "Yes, growth and analysis connected", desc: "Samples travel under UHV from chamber to chamber" },
            { id: "no", title: "Not yet, growth first", desc: "A standalone tool now, expansion maybe later" }
          ]
        }
      ],
      result: function (a) {
        var leads = {
          explore: { id: "lab10-mbe", why: "For exploratory growth the small machine wins: eight effusion cells on a compact chamber, samples to 1400 degrees, and a footprint under two metres. You iterate materials weekly instead of quarterly, which is what exploration actually needs." },
          research: { id: "evo-mbe", why: "The research epitaxy standard for one and two inch substrates: ten source ports, a double-walled liquid nitrogen cryopanel for clean backgrounds, and RHEED preconfigured so every growth run is monitored layer by layer." },
          larger: { id: "pro-mbe", why: "Three and four inch substrates need the larger platform: twelve source ports and the same monitoring suite, sized for the step from materials research toward device runs." },
          pvd: { id: "pvd50", why: "Sputtering and e-beam evaporation to genuine UHV standards in one chamber: sputter sources, a multi-pocket e-beam evaporator, and plasma sources together cover metals, oxides, and magnetic or superconducting films without compromising base pressure." }
        };
        var lead = leads[a.scale] || leads.research;
        var alts, ask;
        if (a.analysis === "yes") {
          alts = [
            { id: "mip", why: "The architecture answer: a Materials Innovation Platform connects this growth module to analysis instruments through a UHV transfer backbone, so films are measured minutes after growth, never oxidised." },
            { id: "leed-rheed", why: "In-vacuum structure checks belong in the loop regardless: LEED and RHEED verify what the lattice is doing." }
          ];
          ask = [
            "Which transfer backbone geometry fits my room and my five-year module plan?",
            "Which analysis modules can dock later without redesigning the platform?",
            "What is the sample environment during transfer, and how long does a transfer take?"
          ];
        } else {
          alts = [
            { id: "effusion-cells", why: "The source family matters as much as the chamber: from high-temperature cells to valved crackers, matched to your elements." },
            { id: "leed-rheed", why: "Growth monitoring and structure verification: RHEED during growth, LEED after." }
          ];
          ask = [
            "Which effusion cells and crackers fit my specific elements, including the corrosive ones?",
            "What does source maintenance look like in yearly operating hours?",
            "Can this chamber dock to a transfer backbone if the lab grows?"
          ];
        }
        return { lead: lead, alts: alts, ask: ask };
      }
    }
  };

  var ROOT_QUESTION = {
    q: "What is the question your experiment needs to answer?",
    sub: "Not which machine, which question. The machine follows.",
    options: [
      { id: "band", title: "Where do my electrons live?", desc: "Band structure, Fermi surfaces, the E(k) map of a material" },
      { id: "chem", title: "What is my surface made of?", desc: "Elemental composition and chemical bonding, quantified" },
      { id: "buried", title: "What hides below the surface?", desc: "Buried layers and interfaces inside real device stacks" },
      { id: "atoms", title: "What does it look like, atom by atom?", desc: "Real-space imaging, spectroscopy, and moving single atoms" },
      { id: "operando", title: "What happens while it works?", desc: "Surfaces under gas, liquid, or bias, at realistic pressures" },
      { id: "grow", title: "I need to build the material first", desc: "Epitaxial films, heterostructures, controlled growth" }
    ]
  };

  /* material quick-match: keyword to path, with a friendly note */
  var QUICKMATCH = [
    { re: /perovskit|solar|photovolta|battery|batteri|sei\b|electrode|cathode|anode/i, path: "buried", note: "Energy materials usually hinge on buried interfaces: electrode contacts, transport layers, interphases. Starting you on that track." },
    { re: /catalys|fuel cell|electrolys|co2|ammonia|haber|reforming/i, path: "operando", note: "Catalysis lives at real pressures, so the ambient-pressure track is where your answers are." },
    { re: /topolog|weyl|dirac|rashba/i, path: "band", note: "Topological physics is band-structure physics, often with spin resolution. Starting you on the electronic structure track." },
    { re: /supercond|majorana|kondo|quantum spin|mott/i, path: "atoms", note: "Quantum phases at low temperature: the scanning probe track fits, though ARPES may be your second stop." },
    { re: /graphene|2d material|tmd|mos2|wse2|hbn|black phos|twisted/i, path: "band", note: "2D materials split between band mapping and atomic-scale imaging. Starting with electronic structure; the finder will offer SPM alternatives." },
    { re: /molecul|organic|polymer|self.assembl|porphyrin/i, path: "atoms", note: "Molecules on surfaces are scanning-probe territory, with photoemission as backup. Starting you there." },
    { re: /semiconduct|transistor|gate|memory|reram|3d.nand|chip/i, path: "buried", note: "Device stacks mean buried interfaces. The hard X-ray track is where those questions get answered." },
    { re: /oxide|heterostructur|epitax|thin film|mbe|growth|lao|sto/i, path: "grow", note: "Sounds like the material itself is the project. Starting you on the growth track." },
    { re: /magnet|spintronic|skyrmion|spin/i, path: "atoms", note: "Magnetism at surfaces: spin-polarised scanning probes in field, with spin-ARPES as the momentum-space partner." },
    { re: /qubit|quantum comput|quantum dot|dopant device/i, path: "atoms", note: "Atomic-scale device fabrication: the scanning probe track, lithography included." },
    { re: /corros|coating|glass|ceramic|weld|steel|alloy/i, path: "chem", note: "Applied surface chemistry: the composition track will sort out the practical instrument questions." }
  ];

  /* ---------- finder state & rendering ---------- */

  var finderRoot = document.getElementById("finder-root");
  var state = { path: null, step: -1, answers: {}, note: null };

  function resetFinder() {
    state = { path: null, step: -1, answers: {}, note: null };
    renderFinder();
  }

  function totalSteps() {
    return state.path ? PATHS[state.path].questions.length + 1 : 1;
  }

  function currentStepIndex() {
    return state.step + 1; /* -1 => 0 (root question) */
  }

  function esc(s) {
    return String(s).replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;").replace(/"/g, "&quot;");
  }

  function renderFinder() {
    var html = "";
    var stepNow = currentStepIndex();
    var stepsTotal = totalSteps();
    var atResults = state.path && state.step >= PATHS[state.path].questions.length;

    html += '<div class="finder-head">' +
      '<span class="steps">' + (atResults
        ? "RECOMMENDATION"
        : "QUESTION " + (stepNow + 1) + (state.path ? " OF " + (stepsTotal + 0) : "")) + '</span>' +
      (state.path ? '<span class="steps">' + esc(PATHS[state.path].label).toUpperCase() + ' TRACK</span>' : '<span class="steps">SURFACE SCIENCE NAVIGATOR</span>') +
      '</div>' +
      '<div class="finder-progress"><div class="finder-progress-bar" style="width:' +
      (atResults ? 100 : Math.round((stepNow) / (stepsTotal) * 100)) + '%"></div></div>';

    html += '<div class="finder-body">';

    if (!state.path) {
      html += '<div class="finder-q">' + esc(ROOT_QUESTION.q) + '</div>';
      html += '<p class="finder-sub">' + esc(ROOT_QUESTION.sub) + '</p>';
      html += '<div class="choice-grid">';
      ROOT_QUESTION.options.forEach(function (o) {
        html += '<button class="choice" data-action="root" data-id="' + o.id + '">' +
          '<span class="c-title">' + esc(o.title) + '</span>' +
          '<span class="c-desc">' + esc(o.desc) + '</span></button>';
      });
      html += '</div>';
      html += '<div class="quickmatch">' +
        '<input type="text" id="quickmatch-input" placeholder="Or type your material or topic: perovskite solar cells, twisted graphene, ammonia catalysis..." aria-label="Describe your material or research topic">' +
        '<button class="btn btn-secondary" data-action="quickmatch">Point me somewhere</button>' +
        '</div>' +
        '<div id="quickmatch-note" class="small muted" style="margin-top:10px;"></div>';
    } else if (!atResults) {
      var q = PATHS[state.path].questions[state.step];
      if (state.note && state.step === 0) {
        html += '<div class="result-why" style="margin-top:0;margin-bottom:18px;">' + esc(state.note) + '</div>';
      }
      html += '<div class="finder-q">' + esc(q.q) + '</div>';
      html += '<p class="finder-sub">' + esc(q.sub) + '</p>';
      html += '<div class="choice-grid">';
      q.options.forEach(function (o) {
        var sel = state.answers[q.id] === o.id ? " selected" : "";
        html += '<button class="choice' + sel + '" data-action="answer" data-q="' + q.id + '" data-id="' + o.id + '">' +
          '<span class="c-title">' + esc(o.title) + '</span>' +
          '<span class="c-desc">' + esc(o.desc) + '</span></button>';
      });
      html += '</div>';
    } else {
      var res = PATHS[state.path].result(state.answers);
      html += renderResult(res);
    }

    html += '</div>'; /* finder-body */

    html += '<div class="finder-foot">';
    if (state.path) {
      html += '<button class="btn btn-ghost" data-action="back">← Back</button>';
      html += '<button class="btn btn-ghost" data-action="restart">Start over</button>';
    } else {
      html += '<span class="small muted">No tracking, no data collected. This all runs in your browser.</span>';
    }
    html += '</div>';

    finderRoot.innerHTML = html;
  }

  function renderResult(res) {
    var lead = productById[res.lead.id];
    var html = "";
    if (!lead) return "<p>Something went wrong. Please start over.</p>";

    html += '<div class="result-card lead">' +
      '<span class="verdict-badge primary">Primary match</span>' +
      '<h3 style="margin:10px 0 2px;">' + esc(lead.name) + '</h3>' +
      '<p class="small muted" style="margin-bottom:10px;">' + esc(lead.kicker) + '</p>' +
      '<div class="result-why"><strong>Why this one:</strong> ' + esc(res.lead.why) + '</div>' +
      '<table class="spec-table">' + lead.specs.map(function (s) {
        return '<tr><td>' + esc(s[0]) + '</td><td>' + esc(s[1]) + '</td></tr>';
      }).join("") + '</table>' +
      '<div class="p-links" style="margin-top:10px;">' +
      '<a href="' + lead.url + '" target="_blank" rel="noopener">Official product page ↗</a>' +
      '<button class="btn btn-ghost" data-action="show-in-catalog" data-id="' + lead.id + '">See in catalog</button>' +
      '</div></div>';

    res.alts.forEach(function (alt) {
      var p = productById[alt.id];
      if (!p) return;
      html += '<div class="result-card">' +
        '<span class="verdict-badge alt">Also consider</span>' +
        '<h4 style="margin:8px 0 2px;">' + esc(p.name) + '</h4>' +
        '<p class="small muted" style="margin:0 0 6px;">' + esc(alt.why) + '</p>' +
        '<a class="small" href="' + p.url + '" target="_blank" rel="noopener">Official page ↗</a>' +
        '</div>';
    });

    html += '<div class="result-card">' +
      '<h4 style="margin:0 0 4px;">Smart questions for the vendor conversation</h4>' +
      '<p class="small muted" style="margin:0;">A good technical sales discussion is a physics consultation. These are the questions I would put on the table:</p>' +
      '<ul class="ask-list">' + res.ask.map(function (q) { return '<li>' + esc(q) + '</li>'; }).join("") + '</ul>' +
      '</div>';

    return html;
  }

  finderRoot.addEventListener("click", function (ev) {
    var btn = ev.target.closest("[data-action]");
    if (!btn) return;
    var action = btn.getAttribute("data-action");

    if (action === "root") {
      state.path = btn.getAttribute("data-id");
      state.step = 0;
      state.answers = {};
      renderFinder();
      finderRoot.scrollIntoView({ block: "nearest" });
    } else if (action === "answer") {
      state.answers[btn.getAttribute("data-q")] = btn.getAttribute("data-id");
      state.step += 1;
      renderFinder();
      finderRoot.scrollIntoView({ block: "nearest" });
    } else if (action === "back") {
      if (state.step <= 0) { resetFinder(); }
      else { state.step -= 1; renderFinder(); }
    } else if (action === "restart") {
      resetFinder();
    } else if (action === "quickmatch") {
      var input = document.getElementById("quickmatch-input");
      var text = (input.value || "").trim();
      var noteEl = document.getElementById("quickmatch-note");
      if (!text) { noteEl.textContent = "Type a material, topic, or method first. Even one word helps."; return; }
      var hit = null;
      for (var i = 0; i < QUICKMATCH.length; i++) {
        if (QUICKMATCH[i].re.test(text)) { hit = QUICKMATCH[i]; break; }
      }
      if (hit) {
        state.path = hit.path;
        state.step = 0;
        state.answers = {};
        state.note = hit.note;
        renderFinder();
      } else {
        noteEl.textContent = "I do not have a shortcut for that one yet. Pick the question above that feels closest; the tracks converge quickly.";
      }
    } else if (action === "show-in-catalog") {
      var pid = btn.getAttribute("data-id");
      setFilter("all");
      var card = document.querySelector('.product-card[data-id="' + pid + '"]');
      if (card) {
        card.scrollIntoView({ behavior: "smooth", block: "center" });
        card.classList.add("flash");
        setTimeout(function () { card.classList.remove("flash"); }, 2200);
      }
    }
  });

  finderRoot.addEventListener("keydown", function (ev) {
    if (ev.key === "Enter" && ev.target && ev.target.id === "quickmatch-input") {
      var b = finderRoot.querySelector('[data-action="quickmatch"]');
      if (b) b.click();
    }
  });

  /* ============================================================
     CATALOG
     ============================================================ */

  var catalogRoot = document.getElementById("catalog-root");
  var activeFilter = "all";

  function renderCatalog() {
    var html = '<div class="filter-bar" role="group" aria-label="Filter products by category">';
    html += '<button class="filter-chip' + (activeFilter === "all" ? " active" : "") + '" data-filter="all">All (' + DATA.products.length + ')</button>';
    DATA.categories.forEach(function (c) {
      var n = DATA.products.filter(function (p) { return p.cat === c.id; }).length;
      if (!n) return;
      html += '<button class="filter-chip' + (activeFilter === c.id ? " active" : "") + '" data-filter="' + c.id + '">' + esc(c.label) + ' (' + n + ')</button>';
    });
    html += '</div><div class="product-grid">';

    DATA.products.forEach(function (p) {
      var hidden = (activeFilter !== "all" && p.cat !== activeFilter) ? " hidden" : "";
      var catLabel = "";
      DATA.categories.forEach(function (c) { if (c.id === p.cat) catLabel = c.label; });
      html += '<article class="product-card' + hidden + '" data-id="' + p.id + '">' +
        '<span class="p-cat">' + esc(catLabel) + '</span>' +
        '<h3>' + esc(p.name) + '</h3>' +
        '<p class="small muted" style="margin:0;">' + esc(p.kicker) + '</p>' +
        '<p class="p-desc">' + esc(p.desc) + '</p>' +
        '<table class="spec-table">' + p.specs.map(function (s) {
          return '<tr><td>' + esc(s[0]) + '</td><td>' + esc(s[1]) + '</td></tr>';
        }).join("") + '</table>' +
        '<div class="tech-tags">' + p.tech.map(function (t) { return '<span class="tech-tag">' + esc(t) + '</span>'; }).join("") + '</div>' +
        '<div class="p-links"><a href="' + p.url + '" target="_blank" rel="noopener">Official product page ↗</a></div>' +
        '</article>';
    });

    html += '</div>';
    catalogRoot.innerHTML = html;
  }

  function setFilter(f) {
    activeFilter = f;
    renderCatalog();
  }

  catalogRoot.addEventListener("click", function (ev) {
    var chip = ev.target.closest("[data-filter]");
    if (chip) setFilter(chip.getAttribute("data-filter"));
  });

  /* ============================================================
     APPLICATIONS
     ============================================================ */

  var appsRoot = document.getElementById("applications-root");

  function renderApplications() {
    var html = "";
    DATA.applications.forEach(function (app) {
      html += '<article class="app-card reveal">' +
        '<h3><a href="' + app.url + '" target="_blank" rel="noopener" style="color:inherit;text-decoration:none;">' + esc(app.name) + '</a></h3>' +
        '<p>' + esc(app.summary) + '</p>' +
        '<div class="app-products">' + app.products.map(function (pid) {
          var p = productById[pid];
          if (!p) return "";
          return '<button class="app-product-link" data-goto="' + pid + '">' + esc(p.name) + '</button>';
        }).join("") + '</div>' +
        '</article>';
    });
    appsRoot.innerHTML = html;
  }

  appsRoot.addEventListener("click", function (ev) {
    var b = ev.target.closest("[data-goto]");
    if (!b) return;
    var pid = b.getAttribute("data-goto");
    setFilter("all");
    var card = document.querySelector('.product-card[data-id="' + pid + '"]');
    if (card) {
      card.scrollIntoView({ behavior: "smooth", block: "center" });
      card.classList.add("flash");
      setTimeout(function () { card.classList.remove("flash"); }, 2200);
    }
  });

  /* ============================================================
     DEPTH WIDGET
     How deep can photoemission see?
     Universal-curve style approximation, labelled as illustrative:
     lambda(nm) = 143/KE^2 + 0.0042 * KE^0.88   (KE in eV)
     information depth = 3 * lambda (normal emission)
     ============================================================ */

  var slider = document.getElementById("depth-slider");
  var readout = document.getElementById("depth-readout");
  var presetsBox = document.getElementById("depth-presets");
  var depthSvg = document.getElementById("depth-svg");

  var HV_MIN = Math.log10(15), HV_MAX = Math.log10(10000);
  var PRESETS = [
    { label: "He I · 21.2 eV", hv: 21.2 },
    { label: "He II · 40.8 eV", hv: 40.8 },
    { label: "Al Kα · 1486.6 eV", hv: 1486.6 },
    { label: "Ga Kα · 9252 eV", hv: 9252 }
  ];

  function sliderToHv(v) {
    return Math.pow(10, HV_MIN + (v / 1000) * (HV_MAX - HV_MIN));
  }
  function hvToSlider(hv) {
    return Math.round((Math.log10(hv) - HV_MIN) / (HV_MAX - HV_MIN) * 1000);
  }
  function lambdaNm(ke) {
    return 143 / (ke * ke) + 0.0042 * Math.pow(ke, 0.88);
  }
  function fmtHv(hv) {
    return hv >= 1000 ? (hv / 1000).toFixed(2) + " keV" : Math.round(hv) + " eV";
  }

  /* layer stack drawn to scale, in nm */
  var LAYERS = [
    { name: "surface layer", from: 0, to: 1, color: "var(--ink-faint)", opacity: 0.5 },
    { name: "capping / contact", from: 1, to: 4, color: "var(--steel-blue)", opacity: 0.45 },
    { name: "active layer", from: 4, to: 14, color: "var(--copper)", opacity: 0.4 },
    { name: "substrate", from: 14, to: 60, color: "var(--ink-faint)", opacity: 0.18 }
  ];
  var SCALE_MAX = 60; /* nm shown */

  function renderDepth() {
    var hv = sliderToHv(parseFloat(slider.value));
    var ke = Math.max(hv - 4.5, 1); /* valence electrons, ~4.5 eV work function */
    var lam = lambdaNm(ke);
    var info = 3 * lam;

    readout.innerHTML =
      'hν = <strong>' + fmtHv(hv) + '</strong>' +
      ' <span style="opacity:.55">·</span> λ ≈ ' + (lam < 1 ? lam.toFixed(2) : lam.toFixed(1)) + " nm" +
      ' <span style="opacity:.55">·</span> information depth ≈ <strong>' +
      (info < 1 ? info.toFixed(2) : info.toFixed(1)) + " nm</strong>";

    var W = 720, H = 300, top = 44, bottom = 292, plotH = bottom - top;
    var pxPerNm = plotH / SCALE_MAX;
    var x0 = 90, x1 = 545;

    var s = "";
    /* beam */
    s += '<line x1="' + (x0 + 120) + '" y1="6" x2="' + (x0 + 170) + '" y2="' + (top - 2) + '" stroke="var(--copper)" stroke-width="2"></line>';
    s += '<text x="' + (x0 + 96) + '" y="16" font-family="IBM Plex Mono, monospace" font-size="12" fill="var(--copper)" font-style="italic">hν</text>';
    /* escaping electron arrow */
    s += '<line x1="' + (x0 + 230) + '" y1="' + (top - 4) + '" x2="' + (x0 + 205) + '" y2="12" stroke="var(--steel-blue)" stroke-width="2"></line>';
    s += '<circle cx="' + (x0 + 209) + '" cy="10" r="3.5" fill="var(--steel-blue)"></circle>';
    s += '<text x="' + (x0 + 240) + '" y="14" font-family="IBM Plex Mono, monospace" font-size="10" fill="var(--steel-blue)">e⁻</text>';

    /* layers */
    LAYERS.forEach(function (L) {
      var y = top + L.from * pxPerNm;
      var h = (L.to - L.from) * pxPerNm;
      s += '<rect x="' + x0 + '" y="' + y + '" width="' + (x1 - x0) + '" height="' + h + '" fill="' + L.color + '" opacity="' + L.opacity + '"></rect>';
      s += '<text x="' + (x1 + 12) + '" y="' + (y + Math.min(h / 2 + 4, h - 2)) + '" font-family="IBM Plex Mono, monospace" font-size="10" fill="var(--ink-faint)">' + L.name + '</text>';
    });
    /* buried interface marker */
    var yInt = top + 14 * pxPerNm;
    s += '<line x1="' + x0 + '" y1="' + yInt + '" x2="' + x1 + '" y2="' + yInt + '" stroke="var(--ink)" stroke-width="1" stroke-dasharray="5 4" opacity="0.5"></line>';
    s += '<text x="' + (x1 + 12) + '" y="' + (yInt + 4) + '" font-family="IBM Plex Mono, monospace" font-size="10" fill="var(--ink-soft)">buried interface · 14 nm</text>';

    /* depth axis */
    s += '<line x1="' + (x0 - 14) + '" y1="' + top + '" x2="' + (x0 - 14) + '" y2="' + bottom + '" stroke="var(--line-strong)" stroke-width="1"></line>';
    [0, 10, 20, 30, 40, 50, 60].forEach(function (nm) {
      var y = top + nm * pxPerNm;
      s += '<line x1="' + (x0 - 18) + '" y1="' + y + '" x2="' + (x0 - 10) + '" y2="' + y + '" stroke="var(--line-strong)" stroke-width="1"></line>';
      s += '<text x="' + (x0 - 24) + '" y="' + (y + 3.5) + '" text-anchor="end" font-family="IBM Plex Mono, monospace" font-size="10" fill="var(--ink-faint)">' + nm + '</text>';
    });
    s += '<text x="18" y="' + (top + plotH / 2) + '" font-family="IBM Plex Mono, monospace" font-size="10" fill="var(--ink-faint)" transform="rotate(-90 18 ' + (top + plotH / 2) + ')">depth (nm)</text>';

    /* probing window */
    var probeNm = Math.min(info, SCALE_MAX);
    var yP = top + probeNm * pxPerNm;
    s += '<rect x="' + x0 + '" y="' + top + '" width="' + (x1 - x0) + '" height="' + (yP - top) + '" fill="var(--copper)" opacity="0.16"></rect>';
    s += '<line x1="' + x0 + '" y1="' + yP + '" x2="' + x1 + '" y2="' + yP + '" stroke="var(--copper)" stroke-width="2"></line>';
    s += '<text x="' + (x0 + 8) + '" y="' + Math.min(yP - 6, bottom - 6) + '" font-family="IBM Plex Mono, monospace" font-size="11" fill="var(--copper-strong)">signal escapes from here' + (info > SCALE_MAX ? " (beyond scale)" : "") + '</text>';

    depthSvg.setAttribute("viewBox", "0 0 " + W + " " + H);
    depthSvg.innerHTML = s;

    /* preset active states */
    Array.prototype.forEach.call(presetsBox.children, function (b) {
      var pv = parseFloat(b.getAttribute("data-hv"));
      b.classList.toggle("active", Math.abs(Math.log10(pv) - Math.log10(hv)) < 0.02);
    });
  }

  PRESETS.forEach(function (p) {
    var b = document.createElement("button");
    b.className = "filter-chip";
    b.textContent = p.label;
    b.setAttribute("data-hv", p.hv);
    b.addEventListener("click", function () {
      slider.value = hvToSlider(p.hv);
      renderDepth();
    });
    presetsBox.appendChild(b);
  });

  slider.addEventListener("input", renderDepth);

  /* ============================================================
     init
     ============================================================ */

  renderFinder();
  renderCatalog();
  renderApplications();
  renderDepth();
})();
