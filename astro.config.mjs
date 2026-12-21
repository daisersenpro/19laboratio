import { defineConfig } from 'astro/config';
import tailwindcss from '@tailwindcss/vite';

export default defineConfig({
  site: 'https://19labproduce.cl',
  output: 'static',
  vite: {
    plugins: [tailwindcss()],
  },
});
