import { defineConfig } from 'astro/config';
import sitemap from '@astrojs/sitemap';

// Dominio público del sitio. Se define al compilar:  SITE_URL=https://tudominio.com.ar npm run build
// Con el dominio cargado se activan canonical, og:url, og:image absoluta, sitemap y robots con sitemap.
const site = process.env.SITE_URL || undefined;

export default defineConfig({
  site,
  integrations: [sitemap()],
  build: { inlineStylesheets: 'auto' },
});
