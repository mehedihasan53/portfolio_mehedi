# portfolio_mehedi

Mehedi Hasan Emon's portfolio, built with React, Vite and Three.js. It includes selected projects, professional experience, research and a contact form.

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
