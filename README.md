# Surface Science Navigator

[![Live](https://img.shields.io/badge/Live-GitHub%20Pages-2a78d6)](https://jeelswami.github.io/surface-science-navigator/)
![Stack](https://img.shields.io/badge/Stack-HTML%20%2B%20CSS%20%2B%20vanilla%20JS-1baf7a)
![Status](https://img.shields.io/badge/Status-Active-brightgreen)
[![License](https://img.shields.io/badge/License-Educational%20use-52514e)](LICENSE)

**Deployed at: [jeelswami.github.io/surface-science-navigator](https://jeelswami.github.io/surface-science-navigator/)**

An independent, interactive guide to the Scienta Omicron surface science instrument family. Answer a few questions about your research and the finder points you to the analyser, microscope, or growth system that fits, with the physics reasoning spelled out at every step.

Built by [Jeel Swami](https://github.com/JeelSwami), a condensed matter physicist who has spent years on the user side of instruments like these and wanted to show what technical sales should feel like from the researcher's chair.

![The navigator's home page: find the right instrument for you, with a schematic of photoemission and the entry to the instrument finder](assets/screenshot-home.png)

## What is inside

- **Instrument finder.** A guided wizard: you describe the scientific question (band structure, buried interfaces, atomic imaging, operando chemistry, materials growth), it recommends an instrument. Every recommendation explains the physics behind the match, offers alternatives, and suggests smart questions to bring to the vendor conversation. A free-text quick-match box routes you by material or topic (perovskite solar cells, twisted graphene, ammonia catalysis, and friends).
- **Product catalog.** Forty current products condensed to spec cards, from the DFS30 analyser to the ARCTIC SPM Lab to effusion cells, each linked to its official source page.
- **Techniques in plain language.** ARPES, XPS, HAXPES, ambient pressure photoemission, SPM, and MBE explained without acronym fog.
- **Probing depth widget.** An interactive universal-curve model: drag the photon energy from a helium lamp to a 9.25 keV gallium source and watch the information depth grow through a layered sample.
- **Applications library.** The fourteen research themes from Scienta Omicron's own applications pages, mapped to the instruments they recommend.
- **Questions researchers ask.** Six questions drawn from the themes in Scienta Omicron's public seminars and from the conversations every lab has before committing to an instrument, answered with sources.
- **References.** A numbered reference list in the credits section, from the official product pages to Seah and Dench (1979) and the TPP-2M paper behind the depth widget.

No frameworks, no build step, no tracking. One HTML file, one stylesheet, vanilla JavaScript.

## Run it locally

```bash
python3 -m http.server 4173 --directory .
```

Then open http://localhost:4173. Or simply open `index.html` in a browser.

## Accuracy and honesty

Every product name, specification, and application mapping was checked against the official pages on scientaomicron.com in August 2026, and the whole database went through a second independent verification pass afterwards. Specs are quoted as published; nothing is invented. Where the site was ambiguous, the entry says less rather than more.

This catalog is a snapshot. A few names visible in the site's navigation in August 2026 (ToF MIM, Impetus MIM, ACCESS-HAXPES) had no reachable product pages yet and are deliberately excluded until they can be verified.

The probing-depth widget uses a simplified universal-curve fit for the electron inelastic mean free path (after Seah and Dench, 1979) with information depth taken as three times that value. It is illustrative; for quantitative work researchers use the TPP-2M formula with material parameters.

Found an error? Please [open an issue](../../issues). Corrections make this better for everyone.

## Credits and acknowledgements

- All product data, names, and trademarks belong to **Scienta Omicron** ([scientaomicron.com](https://scientaomicron.com/en)). This project quotes and links their published pages as its source of truth, with gratitude for the engineering it documents.
- Company history follows Scienta Omicron's own account: the 1981 Nobel Prize to Kai Siegbahn for ESCA as the starting point of Scienta, the 1986 STM Nobel to Binnig and Rohrer preceding Omicron's first commercial STM, and the 2015 merger of VG Scienta and Omicron NanoTechnology.
- The MetalJet X-ray source in DeepCore-X is developed by [Excillum AB](https://www.excillum.com). VLEED spin detectors originate from Focus GmbH. ZyVector lithography technology comes from Zyvex Labs.
- App concept, design, data curation, and code: Jeel Swami.

## Independence

This is a personal, educational project. It is not affiliated with, endorsed by, or commissioned by Scienta Omicron. Nothing here is an official specification; always confirm details with the manufacturer before purchase decisions.

## Legal position, in short

This project was reviewed against German and EU law before publication, and it is built to stay on the safe side of all of it:

- **Trademarks.** Company and product names appear as plain text, only to refer to the actual products, the way a review or textbook would (referential use under § 23 MarkenG and Art. 14 EUTMR, in the sense of the BMW and Gillette judgments of the European Court of Justice). No logos, no marks in the domain, and a prominent independence disclaimer.
- **Copyright.** Technical specifications are facts, which are not protected; all descriptive text here is written in my own words (the standard set by the German Federal Court of Justice in the Perlentaucher decision). No product photos, brochures, or page designs are reproduced.
- **Database rights.** The catalog quotes a small number of fields per product with a link out, far below any substantial extraction from the manufacturer's materials, and it will stay that way.
- **Privacy.** No cookies, no analytics, no third-party requests of any kind; fonts are self-hosted (see fonts/LICENSE for the SIL Open Font License notices). The theme preference lives only in your browser. GitHub Pages logs visitor IPs for security under GitHub's own privacy statement.
- **Responsiveness.** If you hold rights in anything referenced here and want it changed or removed, open an issue; I will act promptly.

This section describes how the project is built, not legal advice for reusing it.

## License

Free to use for study, teaching, and research. **Commercial use is not permitted.** The referenced product data remains the property of Scienta Omicron and the respective owners; if you want to reuse anything from this project elsewhere, please ask first via a GitHub issue. See [LICENSE](LICENSE) for the full terms.
