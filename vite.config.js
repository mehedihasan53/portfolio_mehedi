import { createServer, defineConfig } from 'vite';
import { createElement } from 'react';
import { renderToString } from 'react-dom/server';
import react from '@vitejs/plugin-react';

export default defineConfig({
  plugins: [
    react(),
    {
      name: 'prerender-portfolio',
      apply: 'build',
      transformIndexHtml: {
        order: 'pre',
        async handler(html) {
          // Render the same components as the browser, without starting a network server.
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
            const content = renderToString(createElement(SmoothScroll, null, createElement(App)));
            return html.replace('<div id="root"></div>', () => '<div id="root">' + content + '</div>');
          } finally {
            await server.close();
          }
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
