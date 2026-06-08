import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';
import path from 'path';

const pages = [
  'index',
  'terms',
  'privacy',
  'downloads',
  'changelog',
  'roadmap',
  'about',
  'blog',
  'careers',
  'press',
  'help',
  'community',
  'api',
  'status',
  'brand',
  'cookie',
  'dmca',
  'licenses',
];

export default defineConfig({
  plugins: [react()],
  resolve: {
    alias: {
      '@': path.resolve(__dirname, './src'),
    },
  },
  build: {
    rollupOptions: {
      input: Object.fromEntries(pages.map((p) => [p, `./${p}.html`])),
    },
  },
});
