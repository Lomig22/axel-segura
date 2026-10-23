import { defineConfig } from 'astro/config';

export default defineConfig({
  site: 'https://www.axel-segura-renovation.fr',
  trailingSlash: 'never',
  build: {
    format: 'file',
  },
});
