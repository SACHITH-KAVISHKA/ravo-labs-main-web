import tailwindcss from '@tailwindcss/vite';
import react from '@vitejs/plugin-react';
import path from 'path';
import {defineConfig} from 'vite';

export default defineConfig(() => {
  return {
    plugins: [react(), tailwindcss()],
    resolve: {
      alias: {
        '@': path.resolve(__dirname, '.'),
      },
    },
    server: {
      // Book a demo posts to the ravoHR platform at /hr (same origin in production).
      // Locally, forward /hr to the Team360 app served by Herd.
      proxy: {
        '/hr': {
          target: process.env.DEMO_API_PROXY ?? 'https://ravohr.test',
          changeOrigin: true,
          secure: false,
          rewrite: (p: string) => p.replace(/^\/hr/, ''),
        },
      },
      // HMR is disabled in AI Studio via DISABLE_HMR env var.
      // Do not modify—file watching is disabled to prevent flickering during agent edits.
      hmr: process.env.DISABLE_HMR !== 'true',
      // Disable file watching when DISABLE_HMR is true to save CPU during agent edits.
      watch: process.env.DISABLE_HMR === 'true' ? null : {},
    },
  };
});
