import { defineConfig } from 'astro/config';

const site = process.env.ASTRO_SITE || 'https://atharvamahamuni.github.io';
const base = process.env.ASTRO_BASE || '/';

export default defineConfig({
  site,
  base,
  output: 'static',
  trailingSlash: 'always',
  build: {
    format: 'directory',
    inlineStylesheets: 'always',
  },
});
