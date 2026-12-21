// @ts-check
import { defineConfig } from 'astro/config';

import tailwindcss from '@tailwindcss/vite';

// Sur GitHub Pages, le site est servi sous un sous-chemin (ex. /ikam-sarl-site) :
// le workflow fournit BASE_PATH. Sur Vercel et en local, le site reste à la racine.
// https://astro.build/config
export default defineConfig({
  base: process.env.BASE_PATH || '/',
  vite: {
    plugins: [tailwindcss()]
  }
});
