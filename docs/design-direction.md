# Mehedi Hasan Emon · Design direction

Phase 02 · Experience · Three independent studies for selection

**Recommendation — A, Engineered by Mehedi.** The name and real face share the first screen, work and research have direct links, and a visitor who turns the print finds real employment history. The navigation still works if the visitor ignores the interaction. B is the clearest alternative for a research-led audience. C offers the strongest demonstration of creative coding with a higher interaction cost.

## Preview guide

Run npm run dev. The current local server uses port 5192. Each row links to a live route and four viewport captures. Each preview includes Blood Donation Platform, the published ultrasound study and links to their public evidence. The footer switches designs.

| Study | Desktop | Wide | Mobile | Compact |
| --- | --- | --- | --- | --- |
| [A](http://127.0.0.1:5192/design-preview/a) | [1440x900](previews/a-1440x900.png) | [1920x1080](previews/a-1920x1080.png) | [430x932](previews/a-430x932.png) | [390x844](previews/a-390x844.png) |
| [B](http://127.0.0.1:5192/design-preview/b) | [1440x900](previews/b-1440x900.png) | [1920x1080](previews/b-1920x1080.png) | [430x932](previews/b-430x932.png) | [390x844](previews/b-390x844.png) |
| [C](http://127.0.0.1:5192/design-preview/c) | [1440x900](previews/c-1440x900.png) | [1920x1080](previews/c-1920x1080.png) | [430x932](previews/c-430x932.png) | [390x844](previews/c-390x844.png) |

### A · Engineered by Mehedi

A carbon print spread places a three-line name opposite an angled portrait. The orange edge separates the physical print from the page. On narrow screens the last line meets the photograph's upper boundary. The project section reverses to ivory, giving the screenshot a quieter setting.

- Carbon #101112, ivory #F3F0E8, orange #E86532, graphite #292B2D and silver #A8A9A6.
- Heavy uppercase Arial, tight line spacing and Courier New production notes. The surname carries the accent. No font request delays the name.
- Lines rise sequentially over 850 ms. Pointer movement tilts the print within six degrees. Click, tap or press Enter to flip it to Digitex Crew. A second activation returns to the photograph. The top navigation stays direct.
- Uses CSS perspective and backface visibility. Keep the 4:5 portrait and verify very narrow line breaks if the font changes. The reverse carries secondary information, so retain the full experience section in a future production build.

### B · The Digital Atelier

A mounted print on the left and a two-line signature on the right suggest a photographic monograph. The blue first name repeats the hue in the suit. Opening the folio reveals the actual BloodConnect interface. The project follows on a cooler paper stock. The publication takes an italic title treatment.

- Warm paper #F6F4ED, ink #172131, cobalt #224BB1, mount #DEDFD9 and pale blue #E5E9EF.
- Times New Roman regular and italic, with Arial for prose and a monospaced print caption. The text wipes in horizontally.
- The native Index disclosure opens section links. The folio turns around a left hinge over 850 ms. Mobile stacks the print above the signature and removes the vertical imprint.
- CSS transforms avoid a scene runtime. Keep a consistent print ratio. More case studies would benefit from approved desktop screenshots. The index adds a step for visitors looking specifically for the paper.

### C · Inside the Engineering Process

Three groups of nine hollow ribs represent engineering, projects and research. A smaller portrait identifies the author while a lit brass layer marks the active chapter. The chapter rail changes the geometry, heading, explanation and destination together. Readers can also scroll straight to the evidence.

- Deep green #091615, ambient green #243D39, silver #ABC9C4, brass #F6B05B and text #E3EEE8.
- Sentence-case Arial display lettering, small monospaced indices and a quieter author credit. The heading resolves horizontally as the chosen layer moves into place.
- A custom rounded-square profile is twisted and projected in three dimensions with Three.js vectors and Euler rotation. Canvas 2D draws depth-sorted faces with directional highlights. The 800 ms transition runs only after selection. No continuous render loop, downloaded model or WebGL requirement.
- Mobile moves the chapter rail under the sculpture. Three buttons remain keyboard and touch accessible. The CPU renderer sorts thousands of faces per frame. Test on physical low-end phones before production. A depth buffer would improve occlusion where surfaces intersect. The technical metaphor earns attention but makes visitors choose a chapter to get the associated link.

## Shared constraints and assets

All three load the same original [800 × 1000 portrait](../src/assets/images/avatar.jpg) without a generated subject, facial retouching or a replacement background. Depth comes from mounting the whole image in space. The existing [project screenshot](../public/images/projects/bloodconnect-ui.jpg) and [project records](../src/data/projects.js) supply the sample. No new photograph is required for selection. An original higher-resolution photograph would help a future full-bleed crop.

The server-only middleware in vite.config.js maps the three paths to a separate HTML entry under design-preview. The homepage entry has no prototype imports. No dependencies were added. The production output retained the Phase 01 asset hashes and contained no preview route strings. The existing Workbench chunk warning remains.

## Evaluation

Scores are design judgments out of ten. Weighted total = sum of each score multiplied by its percentage weight, divided by ten. Performance estimates reflect rendering work and dependencies. They are not device benchmarks or user-study results.

| Criterion | Weight | A | B | C |
| --- | ---: | ---: | ---: | ---: |
| Originality | 25% | 9 | 8 | 10 |
| Professional credibility | 20% | 9 | 10 | 8 |
| Visual quality | 15% | 9 | 9 | 9 |
| Recruiter usability | 15% | 10 | 9 | 7 |
| Performance | 10% | 10 | 10 | 6 |
| Mobile experience | 10% | 9 | 9 | 8 |
| Maintainability | 5% | 9 | 9 | 6 |
| **Weighted total** | **100%** | **92.5** | **90.5** | **82.0** |

## Reference study

The 2025–26 sample draws on published build accounts, showcase discussions, award descriptions and independent portfolio content. Lessons below are design decisions for this portfolio. No reference artwork, source code or identifying interaction was imported. Gallery entries were reviewed through their available public records. Mobile recommendations are adaptations for this brief.

| Reference | Observation and application |
| --- | --- |
| [José Adrian Buctuanon · Awwwards, 2026](https://www.awwwards.com/sites/joseadrianbuctuanon-dev) | Bold type and a three-dimensional character frame engineering work. In A, give the real portrait that job. |
| [Stefan Vitasović · 2025](https://tympanus.net/codrops/2025/03/05/case-study-stefan-vitasovic-portfolio-2025/) | Minimal layouts leave space for a visual effect. Use one interactive object per introduction. |
| [Merouane Bali · 2025](https://tympanus.net/codrops/2025/01/21/the-journey-of-creating-a-3d-portfolio/) | Spatial exploration needs an obvious entry. Label the print action for touch users. |
| [Stas Bondar · 2025](https://tympanus.net/codrops/2025/03/25/stas-bondar-25-the-code-techniques-behind-a-next-level-portfolio/) | Coordinate type and image timing. Keep reading order stable as the name enters. |
| [Martin Laxenaire · 2025](https://tympanus.net/codrops/2025/10/06/self-doubt-and-the-quest-for-fun-how-i-ended-up-turning-my-portfolio-into-a-game/) | A playable portfolio changes how visitors seek projects. Preserve direct access to technical evidence. |
| [Garrett Larson · Three.js Showcase, 2025](https://discourse.threejs.org/t/new-3d-portfolio-launch-400-hours-garrett-larson/76899) | Feedback about access outside the 3D experience supports ordinary HTML sections below C. |
| [Corentin Bernadou · 2026](https://tympanus.net/codrops/2026/03/05/inside-corentin-bernadous-portfolio-swiss-inspired-layouts-webgl-geometry-and-thoughtful-motion/) | A rigorous grid gives complex geometry a stable counterpart. Keep C’s controls aligned independently of the moving ribs. |
| [Ravi Klaassens · 2026](https://tympanus.net/codrops/2026/04/07/r-k-26-the-thinking-and-code-behind-a-portfolio-led-by-presence/) | Personal presence can lead a portfolio. Give the portrait generous space before listing technologies. |
| [Thibault Guignand · 2026](https://tympanus.net/codrops/2026/05/06/from-shader-uniforms-to-clip-path-wipes-how-gsap-drives-my-portfolio/) | Translate the wipe principle into a single CSS reveal in B. Keep project facts in the existing data file. |
| [Arnaud Rocca · 2026](https://tympanus.net/codrops/2026/03/31/arnaud-roccas-portfolio-from-a-gsap-powered-motion-system-to-fluid-webgl/) | Movement can demonstrate engineering ability. Tie every change in the sculpture to a chapter choice. |
| [Ayush Yadav · Three.js Showcase, 2026](https://discourse.threejs.org/t/night-workspace-an-interactive-3d-room-portfolio-built-with-three-js/96127) | Warm directional light makes a scene legible. Reserve the warmer reflection for the selected layer. |
| [Valentin Gassend · July 2026](https://cssnectar.com/css-gallery-inspiration/valentin-gassend-creative-developer-portfolio/) | An immersive presentation needs a clear professional introduction. Keep the role visible before interaction. |
| [Andrew Alva](https://andrew.studio/) | Technical positioning appears next to resume access. C places the CV in its opening chapter. |
| [Đạt Đỗ · FWA](https://thefwa.com/w/at-o-portfolio-website) | The award description emphasizes craft and calm. B uses a quiet mount and restrained spacing around the photograph. |
| [Godly · design gallery](https://godly.website/) | The gallery separates motion, websites and stills. Compare the static captures and the actual interactive routes separately. Individual portfolio credits were unavailable in the accessible feed. |

## Verification and limits

The four captured sizes per concept were checked in Edge for horizontal overflow, portrait loading, keyboard activation and work/research anchor navigation. Reduced motion disables heading animations and makes state changes immediate. The original site remains a separate entry. Type checking still covers Workbench TSX only. The prototype JSX was exercised in the development browser. Physical mobile GPU, screen reader and cross-browser testing remain open. No production direction has been selected.
