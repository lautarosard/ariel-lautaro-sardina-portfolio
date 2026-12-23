// @ts-check
import react from '@astrojs/react';
import tailwindcss from '@tailwindcss/vite';
import { defineConfig } from 'astro/config';

export default defineConfig({
  site: 'https://ariel-lautaro-sardina-portfolio.vercel.app',
  output: 'static',
  i18n: { defaultLocale: 'es', locales: ['es', 'en'] },
  integrations: [react()],
  vite: {
    // Lowers light-dark() for browsers before Safari 17.5; without this they would lose every colour.
    build: { cssTarget: ['chrome111', 'firefox113', 'safari16.4'] },
    plugins: [tailwindcss()],
  },
});
