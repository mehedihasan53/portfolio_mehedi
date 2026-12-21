# Netlify release guide

The local release preview is http://127.0.0.1:4195/. The canonical site is https://mehedi-hasan-emon.netlify.app/. No deployment has been requested.

## Reproduce locally

Use Node 24 as tested. On a clean checkout run the following from the folder containing package.json. Keep local overrides in the ignored .env.local file.

```powershell
npm.cmd ci
npm.cmd run typecheck
npm.cmd run build
node --test tests/release.test.mjs
npm.cmd run preview -- --host 127.0.0.1 --port 4195 --strictPort
```

Stop an existing preview before reusing the same port. Use a separate terminal for browser checks. The tests inspect dist, so rebuild after edits. No lint script is configured.

## Configure the existing Netlify site

1. After explicit release approval, open the existing site in Netlify. Verify its repository, production branch and base directory. The base is the directory containing netlify.toml. If it is the repository root, leave the base empty.
2. Use npm run build and publish dist. Set NODE_VERSION to 24 if necessary. Keep the lockfile. The Vite middleware for dev-only design previews is excluded. No redirect is required for fragment links.
3. Configure VITE_EMAILJS_SERVICE_ID, VITE_EMAILJS_TEMPLATE_ID, VITE_EMAILJS_PUBLIC_KEY and VITE_EMAILJS_RECIPIENT for the intended build context. Vite exposes these values to visitors. Never add private keys or OAuth credentials. Confirm approved origins and template field names with the EmailJS account owner. Rebuild after changes.
4. Check the deploy preview before publishing. Test direct entry at /#research, project keyboard controls, mobile navigation, both themes, the PDF viewer and the static sculptures with reduced motion. Use mocked EmailJS responses. Sending a real message needs separate permission.
5. Confirm /robots.txt, /sitemap.xml, /favicon.svg and /og-image.jpg return the correct content types. Check that only fingerprinted /assets/ resources receive immutable caching. Verify the homepage and the two social cards point at the canonical hostname. The current social JPG retains the earlier visual identity.
6. Publish only after approval. Check the release on a real phone, then monitor errors and real-user metrics. If a regression appears, republish the last known-good deploy from Netlify’s deploy history and record its build identifier. No remote settings were changed by this QA pass.
