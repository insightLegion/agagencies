import tailwindcss from '@tailwindcss/vite';
import react from '@vitejs/plugin-react';
import path from 'path';
import {defineConfig} from 'vite';

export default defineConfig({
  // GitHub Pages serves the site under /<repo>/; the Pages workflow sets VITE_BASE.
  base: process.env.VITE_BASE ?? '/',
  plugins: [react(), tailwindcss()],
  // Only the app's own page is scanned for dependencies; public/ holds self-contained pages (the papercraft scene).
  optimizeDeps: { entries: ['index.html'] },
  resolve: {
    alias: {
      '@': path.resolve(__dirname, 'src'),
    },
  },
  server: {
    port: 3000,
  },
});
