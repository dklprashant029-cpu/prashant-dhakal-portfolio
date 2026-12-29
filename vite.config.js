import fs from 'node:fs';
import path from 'node:path';
import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';
import tailwindcss from '@tailwindcss/vite';
import { PAGES } from './src/pages.js';

/* Writes skills/index.html and so on, so opening a page's address directly works on any host without extra settings */
const pageFiles = {
  name: 'page-files',
  apply: 'build',
  writeBundle({ dir }) {
    const html = fs.readFileSync(path.join(dir, 'index.html'), 'utf8');
    for (const p of PAGES) {
      const to = path.join(dir, p.path);
      fs.mkdirSync(to, { recursive: true });
      fs.writeFileSync(path.join(to, 'index.html'), html.replace(/<title>.*?<\/title>/, `<title>${p.title}</title>`));
    }
    fs.writeFileSync(path.join(dir, '404.html'), html);
  },
};

export default defineConfig({
  base: '/', /* for a site in a subfolder, use '/folder/' */
  server: { allowedHosts: ['.trycloudflare.com'] },
  plugins: [react(), tailwindcss(), pageFiles],
});