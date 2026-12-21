# Portfolio audit · Phase 01

Scope covers initialization, content and verification. Existing styling, interaction model, dependencies, deployment settings and prior workspace edits were retained. See [product brief](../PRODUCT.md) and [inventory](content-inventory.md).

## Baseline

Vite ran locally with npm run dev. Impeccable captured full pages before edits at [1440 × 900](baseline/1440x900-full.png) and [390 × 844](baseline/390x844-full.png). These are viewport captures using browser automation. Offscreen reveal states may differ during scrolling.

## Reuse and preserve

- React 19 and Vite 7 serve a single document. App.jsx composes anchored sections. Keep hash navigation, skip link, mobile menu, scroll progress, theme preference, portrait, document downloads and contact options. No route migration is needed.
- Card, Button, Chip, ProjectArtwork, ProjectCard, ProjectModal and SectionHeading support both the project and research flows. The native dialog restores focus and coordinates with Lenis through useProjectModal. Preserve Escape, focus restoration and scroll locking.
- globals.css supplies themes and responsive grids with 860 and 600 px breakpoints. workbench.css isolates the hero preview. Framer Motion handles viewport reveals. Reduced motion bypasses Lenis and reveal transitions.
- Workbench.jsx starts with three local SVGs. Desktop fine pointers above 860 px with hover and motion enabled can opt into React Three Fiber and Three.js. Keep dynamic import, the 15-second fallback, context-loss handling, abort cleanup, ResizeObserver, demand rendering and the 1.5 DPR ceiling. Preserve native touch scrolling.
- Contact.jsx uses EmailJS with Vite service, template, public key and recipient variables, validation, a submission lock and email fallback. No messages were sent. Check delivery and provider restrictions in an authorized integration test before release. Keep secrets outside client variables.
- vite.config.js uses the React plugin. Netlify builds with npm run build and publishes dist. No deployment or configuration change was made.

## Risks and follow-up

1. The separate WorkbenchScene chunk is 642.32 kB minified and 172.08 kB gzipped, above Vite’s 500 kB advisory threshold. Main JS is 404.86 kB and 129.27 kB gzipped. Profile parse time and GPU memory on lower-end hardware before adding geometry. Keep 3D opt-in.
2. TypeScript checks only Workbench TSX. JSX, project data and contact logic lack equivalent static coverage. No lint or test script is configured. Add repeatable data and browser regression tests in a future engineering pass.
3. Fonts depend on Google Fonts. CV and résumé use external Drive links. Verify availability and anonymous document access before release. Public assets include archived imagery even though those records are absent from the JS bundle.
4. Text-only private cards intentionally have no image. Review grid rhythm and long titles when the design phase begins. Keep real evidence distinct from illustrations and preserve privacy restrictions.

## Checks

- All 20 project SKILL.md files were present and declared names. Impeccable reported enabled and wired. The Codex manifest defines PostToolUse and Stop. Runtime approval state is unavailable from the manifest. Check /hooks for outstanding prompts. No approvals, ignores or hook settings changed.
- npm run typecheck, npm run build and git diff --check passed. Git reported an existing line-ending warning for globals.css.
- Browser checks at 320, 390, 768 and 1440 px opened six project dialogs and one publication dialog, closed them via Escape and found no horizontal document or modal overflow. No broken loaded images were reported. The final DOI href matched the registered identifier.
- Desktop 3D reached ready with a 535 × 428 canvas and returned to the static preview after exit and reduced motion. No physical-device GPU benchmark was performed.
- Node assertions verified ordering, action counts and hidden restricted URLs and artwork. A bundle search found no private UniPilot URLs or excluded project names. See the inventory for external verification limits.

## Phase 02

Ready for design planning with the six-project order and separate publication record. Resolve evidence gaps before expanding claims. Track PRODUCT.md, the docs and content changes together. If later created, track DESIGN.md, .impeccable/config.json, .impeccable/surfaces/, .impeccable/design.json, .impeccable/live/config.json and .impeccable/critique/ignore.md. Keep config.local.json local.
