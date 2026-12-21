# Phase 05 · Release QA

Historical baseline preceding the [portfolio revision](portfolio-redesign-prompt.md). The Lighthouse figures below apply to that earlier build. See [updated screenshots](revised/) for the new design.

**Decision:** Ready for owner acceptance on the local production preview at http://127.0.0.1:4195/. No release, push or commit. Address the remaining content and device checks below before making stronger claims about accessibility or real-world speed.

[Revision brief](revision-prompt.md) · [Deployment](deployment-guide.md) · [Content updates](content-update-guide.md)

## Final visual evidence

| Theme | Desktop | Mobile |
| --- | --- | --- |
| Light | [1440 × 900](final/light-1440.png) | [390 × 844](final/light-390.png) |
| Dark | [1440 × 900](final/dark-1440.png) | [390 × 844](final/dark-390.png) |

These full-page captures used Edge at the indicated viewports. The Workbench was scrolled into view before capture. Compared the cover, typography, spacing, colors, alignment and long-page flow visually with the Phase 04 captures. The new wordmark, smaller name, removal of the overlaid initials, consistent themes, reordered employment, expanded biography, illustrated project rows and reworked closing sections are intentional. No automated pixel-diff threshold was used.

## Production measurements

Local Lighthouse 13.9.1 in headless Edge. One pre-change sample, then three samples per release profile before the final hash-navigation-only patch. Scores are lab measurements on a shared machine. Some checks overlapped the initial sample, so use the ranges and avoid interpreting the changes as controlled device benchmarks.

| Profile | Performance | Accessibility | Best Practices | SEO | LCP | CLS | TBT |
| --- | ---: | ---: | ---: | ---: | ---: | ---: | ---: |
| Before desktop | 71 | 100 | 100 | 92 | 0.6 s | 0 | 1020 ms |
| Before mobile | 67 | 100 | 100 | 92 | 2.7 s | 0 | 2920 ms |
| Desktop 1 | 82 | 100 | 100 | 100 | 0.4 s | 0 | 410 ms |
| Desktop 2 | 100 | 100 | 100 | 100 | 0.4 s | 0 | 30 ms |
| Desktop 3 | 100 | 100 | 100 | 100 | 0.4 s | 0 | 40 ms |
| Mobile 1 | 98 | 100 | 100 | 100 | 2.0 s | 0 | 100 ms |
| Mobile 2 | 86 | 100 | 100 | 100 | 1.7 s | 0 | 530 ms |
| Mobile 3 | 88 | 100 | 100 | 100 | 1.7 s | 0 | 460 ms |

Median performance was 100 desktop and 88 mobile. One desktop run missed 90. Mobile blocking time varied and needs monitoring. No field data or INP was measured. TBT is a separate lab metric. Initial JS fell from 409.90 to 288.05 kB minified, 131.43 to 90.54 kB gzip. EmailJS loads at submission. Framer Motion now observes entry with lightweight CSS transitions. The original 74.44 kB JPEG is preloaded without altering the face. The audit still flags possible smaller image variants. Fonts are local system faces. The optional 642.51 kB Workbench chunk (172.15 kB gzip) still triggers Vite’s 500 kB warning. Bundle limits were not raised.

## Severity and fixes

- **P0:** No release-blocking failure observed in the tested flows.
- **P1:** Reduced-motion fragment loads and refresh could land at the top in Chromium and WebKit. Added post-mount and history restoration. Removed automatic WebGL startup from the cover. The former 3D overlay was removed per the revised brief.
- **P2:** Fixed inconsistent theme surfaces, menu focus and dismissal, active navigation, heading clipping, accessible control names, duplicate link cues, email feedback and missing crawler files. Fixed canvas resizing and retained the static fallback.
- **P3:** Retuned mobile labels, contact action alignment and section rhythm. The old social JPG remains a branding gap. Automatic approval review rejected replacing it because the original production asset could be lost. Its public URL and file remain functional.

## Coverage

- Production build, TypeScript check for Workbench TSX, git diff whitespace check and four Node release tests passed. No project lint command exists. Existing unrelated workspace edits were retained. The two independent baseline reviews are in .impeccable/critique and .impeccable/audit. The critique scored 28/36 and manual technical review 14/20 before fixes. URL detector output was partial. No claim of a certified WCAG audit.
- Edge/Chromium 159, Firefox 144 and WebKit 26.0 each rendered 2560×1440, 1920×1080, 1440×900, 1366×768, 1280×800, 1024×768, 768×1024, 430×932, 414×896, 390×844, 375×812, 360×800, 320×568 and the six reversed phone sizes. Final width checks reported no overflow in the tested containers. Windows emulation only. Physical iPhone, VoiceOver and actual Safari remain untested.
- In all three engines, tested mobile menu Escape, touch navigation, project keyboard opening, Escape focus return, image tap, DOI copy handler, empty-field validation, loading, mocked failure and retry success. Browser requests to EmailJS were intercepted, no message sent. Reduced-motion deep links, back, forward and reload landed at the expected 84 px offset. A follow-up with motion enabled exposed a stale Lenis position on backward navigation. Recomputing the absolute target on the next frame restored the expected section in Chromium. The actual DOI clipboard round trip also passed in Edge. Axe reported no violations in the final sampled Chromium states at 1440, 390, 320, 768 and 1024 px. Manual screen-reader and forced-color checks remain open.
- WebGL 2.0 headless Chromium began with zero canvases. Scrolling to About initialized a 560 CSS pixel canvas at 840 drawing pixels. A 329 px mobile mount used 411 drawing pixels. The draw counter changed from 28 to 42 after pointer input and stayed at 42 while idle. Resize, reduced motion, simulated context loss and denied WebGL were exercised. The scene uses simple meshes and local SVG textures, capped resolution, demand rendering, observer cleanup and explicit texture disposal. Visibility guards defer hidden-tab initialization. No physical GPU timing, long-session memory profile or sustained FPS claim.
- Public checks returned HTTP 200 for four live projects, six source links, GitHub profile, five model papers, Netlify root and social JPG. Both Drive view URLs and downloads responded and downloads began with PDF signatures. Both embedded previews loaded during the portfolio checks. LinkedIn rejected automated access with HTTP 999. DOI redirected to the expected journal article but publisher access timed out. Retest these destinations manually before sharing.
- The GitHub REST check returned 67 public non-fork, non-archived repositories. The owner’s conservative 20+ wording distinguishes the portfolio from its six exhibits. At-Taysir uses an original decorative cover and planned modules only. UniPilot has one cleared URL and a sample illustration. Neither contains real application records. The owner’s published contact address and EmailJS public configuration are visible by design. Static scans and source review found no private project URL, student record, private message or server key. Pattern tests cannot prove the absence of all possible secrets.
- SEO checks cover the canonical hostname, Person and ScholarlyArticle records, Open Graph and Twitter metadata, favicon, robots and sitemap. Production excludes the separate preview application. Netlify build and publish paths match the produced output. Cache headers require a real host to verify.

## Open assets and decisions

Approved hardware photography, paired research imagery and public certificates remain unavailable. Generic equipment photos are labelled. The original social graphic retains the previous branding. Do not infer medical results, institutional permissions or job dates. Confirm the social link and DOI in an unrestricted browser, test on iOS, and arrange any real contact delivery test separately with authorization.
