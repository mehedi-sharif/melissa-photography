import { defineConfig } from 'astro/config';
import tailwindcss from '@tailwindcss/vite';

export default defineConfig({
  site: 'https://mehedi-sharif.github.io',
  base: '/melissa-photography',
  trailingSlash: 'always',
  vite: {
    plugins: [tailwindcss()],
  },
});
