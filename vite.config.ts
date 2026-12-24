import tailwindcss from '@tailwindcss/vite';
import react from '@vitejs/plugin-react';
import { defineConfig } from 'vite';
import { page } from './build-tools/page.ts';

export default defineConfig({
  plugins: [page(), react(), tailwindcss()],
  // index.html: главная страница, legal.html: /oferta и /privacy
  build: { rolldownOptions: { input: ['index.html', 'legal.html'] } },
  server: {
    // HMR is disabled in AI Studio via DISABLE_HMR env var.
    hmr: process.env.DISABLE_HMR !== 'true',
    watch: process.env.DISABLE_HMR === 'true' ? null : {},
  },
});
