// @ts-check
import { defineConfig } from 'astro/config';
import sitemap from '@astrojs/sitemap';

export default defineConfig({
  site: 'https://www.dostkafe.com',
  // Bu ikisi artık ana sayfanın içinde
  redirects: { '/hakkimizda': '/#hakkimizda', '/iletisim': '/#iletisim' },
  integrations: [sitemap()],
});
