import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';

export default defineConfig({
  plugins: [
    react(),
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
