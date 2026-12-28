# Content maintenance

Edit source records, never generated files in dist. Check desktop, keyboard, phone and both themes after changes. Rebuild and run node --test tests/release.test.mjs before release.

## Projects

- Add a record in src/data/projects.js inside featuredProjects. Use a stable unique id and slug, numeric priority, title, category, status, privacy, description and tech. Add only confirmed verifiedFeatures. Use plannedFeatures or scope for future work. A study needs problem, solution, contribution and challenge. Use null for unavailable actions. Update the expected ordering in the release test only after the selection is approved.
- Reorder by assigning consecutive unique priorities from 1. The export sorts them. Use focus for the compact caption beside the changing 3D sculpture. The GitHub count in src/data/siteContent.js describes the wider collection.
- Place approved, optimized covers in public/images/projects. Include a matching -800.webp thumbnail for each JPG. Reference the full-size images by /images/projects/filename with descriptive alt text in screenshots[0]. A conceptual illustration belongs in illustration and needs an accurate label. Review the caption logic in Projects.jsx and ProjectModal.jsx. Never place confidential files under public, even if no page links to them.
- Change privacy deliberately. Private entries use only the approved inline summary, technology and planned scope. UniPilot uses the public dashboard link and a screenshot cropped above the individual applications. Omit sensitive information entirely from client records. To remove an item from public presentation, remove it from the imported array and check the built bundle.
- At-Taysir links only to its public homepage at https://at-taysir-madrasa.vercel.app/. Its restricted entry uses the signed-out Bengali homepage screenshot and public features. Keep institutional records, student images and repository links out of the portfolio.

## Profile and career

- Keep hero-portrait.webp and hero-portrait-480.webp aligned with the corresponding portrait-mask-1122.webp and portrait-mask-480.webp files in src/assets/images. The image is preloaded in index.html. Update the alt text and dimensions in Hero.jsx and siteContent.js if they change. Review the separate public/og-image.jpg before sharing.
- Update src/data/experience.js. Use the title format Role · Company. A dated role needs details and verified responsibilities. Without dates, keep it in additional experience. The portrait reverse uses the same list, so test small screens. Update About.jsx, stats and metadata when claims change.
- Update education and achievements in src/data/education.js and experience.js. Keep training claims separate from public certificate downloads.

## Documents and research

- In src/data/links.js update both view and download for the resume or CV. Keep the public Drive view format ending /view?usp=sharing so CvResume.jsx can form /preview. For another host, provide a separate embedding URL and update that component. Test anonymously and verify PDF bytes, page count and permissions. Do not publish IDs, transcripts or personal application files.
- Add research records to researchProjects with DOI, title, authors in published order, journal, year and volumeIssuePages. Verify against the publisher and Crossref. The current components feature the first record. For an additional simultaneous publication, extract the article body in Research.jsx into a component with its own copy state and unique IDs, then map the records there, in Education.jsx and CvResume.jsx. Store each study’s models and methods separately. Add corresponding ScholarlyArticle objects in index.html, update tests and verify DOI actions and author order. Never reuse illustrative images as experimental evidence.
