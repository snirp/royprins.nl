// @ts-check
import { defineConfig } from 'astro/config';

export default defineConfig({
  site: 'https://royprins.nl',
  trailingSlash: 'always',
  build: { format: 'directory' },
});
