# Portfolio release guide

The canonical site is https://mehedi-hasan-emon.vercel.app/. Vercel builds main with npm run build and serves dist. Keep netlify.toml for the secondary Netlify site.

## Local checks

Use Node 24 and npm ci for a fresh checkout. Configure the public EmailJS values described in .env.example in .env.local. Keep private credentials outside the client and the repository.

```sh
npm run typecheck
npm run build
node --test tests/release.test.mjs
npm run preview -- --host 127.0.0.1
```

Open the printed URL. Test desktop and mobile navigation, both themes, the portrait flip, project gallery, case studies, research, PDF previews and the reduced-motion fallback. Mock EmailJS to test delivery without sending mail. Check the sitemap and direct links to each detail page.

## Release

For an approved release, verify the branch, commit and hosting project. Check the four public EmailJS settings on each active host. Publish the reviewed commit and verify that the live deployment matches it. Check direct navigation, the canonical URL, social image and contact form. If a regression occurs, restore the previous working deployment on the affected host.
