# Mehedi Hasan Emon | Software engineering portfolio

[Visit the portfolio](https://mehedi-hasan-emon.vercel.app/) · [GitHub profile](https://github.com/mehedihasan53) · [Research paper](https://doi.org/10.4236/ojrad.2026.164021)

I built this portfolio with React, Vite and Three.js to bring software projects, professional experience and medical imaging research together. The project pages explain decisions that are hard to see from a source tree alone.

## Suggested walkthrough

- [BloodConnect](https://mehedi-hasan-emon.vercel.app/projects/blood-donation-platform) · Follow a donor request across user roles.
- [MHE Store](https://mehedi-hasan-emon.vercel.app/projects/mhe-store) · Explore bilingual shopping and checkout.
- [UniPilot](https://mehedi-hasan-emon.vercel.app/projects/unipilot) · See how I distinguish an application update from an admission decision.
- [Ultrasound research](https://mehedi-hasan-emon.vercel.app/research/ultrasound-super-resolution) · Compare five models across organ datasets.

## Vercel deployment

[View the live portfolio](https://mehedi-hasan-emon.vercel.app/). Vercel builds the GitHub `main` branch on push and publishes `dist` after a successful build. Configure the four public EmailJS settings from `.env.example` in the Vercel project before rebuilding. Vercel is the canonical host for search and social sharing.

## Local development

Use Node.js 22.12 or newer. Run `npm ci`, copy `.env.example` to `.env.local` and supply the EmailJS public key to enable contact form delivery. Only public settings belong in Vite client variables.

Run `npm run dev` to start the site.

## Release checks

```sh
npm run typecheck
npm run build
node --test tests/release.test.mjs
npm run preview
```

See the [content guide](docs/content-update-guide.md) and [deployment guide](docs/deployment-guide.md).
