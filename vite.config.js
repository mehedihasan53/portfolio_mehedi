import { createServer, defineConfig } from 'vite';
import { createElement } from 'react';
import { renderToString } from 'react-dom/server';
import react from '@vitejs/plugin-react';

let homepage;

export default defineConfig({
  plugins: [
    react(),
    {
      name: 'prerender-portfolio',
      apply: 'build',
      async buildStart() {
        const server = await createServer({
          configFile: false,
          appType: 'custom',
          esbuild: { jsx: 'automatic' },
          server: { middlewareMode: true, hmr: false, watch: null },
          optimizeDeps: { noDiscovery: true },
        });
        try {
          const { default: App } = await server.ssrLoadModule('/src/App.jsx');
          const { default: SmoothScroll } = await server.ssrLoadModule('/src/components/layout/SmoothScroll.jsx');
          homepage = renderToString(createElement(SmoothScroll, null, createElement(App)));
          const { portfolioPages } = await server.ssrLoadModule('/scripts/portfolio-pages.jsx');
          for (const [path, source] of portfolioPages()) {
            const fileName = path.slice(1) + (path.endsWith('.xml') ? '' : '.html');
            this.emitFile({ type: 'asset', fileName, source });
          }
        } finally {
          await server.close();
        }
      },
      transformIndexHtml: {
        order: 'pre',
        handler(html) {
          return html.replace('<div id="root"></div>', () => '<div id="root">' + homepage + '</div>');
        },
      },
    },
    {
      name: 'inline-portfolio-css',
      apply: 'build',
      transformIndexHtml: {
        order: 'post',
        handler(html, { bundle }) {
          return html.replace('<script type="module"', '<script type="module" fetchpriority="low"')
            .replace(/<link rel="stylesheet"[^>]*href="\/([^"]+\.css)"[^>]*>/g,
              (link, file) => bundle[file] ? '<style>' + bundle[file].source + '</style>' : link);
        },
      },
    },
    {
      name: 'local-design-previews',
      apply: 'serve',
      configureServer(server) {
        server.middlewares.use(async (req, res, next) => {
          const path = req.url.split('?')[0];
          if (!/^\/(projects\/|research\/|sitemap\.xml$)/.test(path)) return next();
          try {
            const { portfolioPages } = await server.ssrLoadModule('/scripts/portfolio-pages.jsx');
            const page = portfolioPages().get(path);
            if (!page) return next();
            res.setHeader('Content-Type', path.endsWith('.xml') ? 'application/xml' : 'text/html; charset=utf-8');
            res.end(page);
          } catch (error) { next(error); }
        });
        server.middlewares.use((req, _res, next) => {
          if (/^\/design-preview\/[abc]\/?(?:\?|$)/.test(req.url)) {
            req.url = '/design-preview/index.html';
          }
          next();
        });
      },
    },
  ],
});
