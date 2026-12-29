import { defineConfig } from 'astro/config';
import sitemap from '@astrojs/sitemap';

// Dominio público del sitio (por defecto el de producción). Para otro dominio:  SITE_URL=https://otro.com npm run build
// Con el dominio cargado se activan canonical, og:url, og:image absoluta, sitemap y robots con sitemap.
const site = process.env.SITE_URL || 'https://streetracingmotoparts.com';

export default defineConfig({
  site,
  integrations: [sitemap()],
  build: { inlineStylesheets: 'auto' },
});
