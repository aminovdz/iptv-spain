import { defineConfig } from 'astro/config';
import cloudflare from '@astrojs/cloudflare';
import sitemap from '@astrojs/sitemap';
import tailwindcss from '@tailwindcss/vite';

// https://astro.build/config
export default defineConfig({
  site: 'https://iptv-espana.cloud',
  trailingSlash: 'always',
  output: 'static',
  adapter: cloudflare({
    imageService: 'compile'
  }),
  integrations: [
    sitemap({
      customPages: ['https://iptv-espana.cloud/livescore/'],
      filter: (page) => {
        const excludedPaths = [
          '/404',
          '/admin',
          '/landing-v2/',
          '/landing-v3/',
          '/locations/',
          '/privacy/',
          '/terms/',
          '/dmca/',
          '/disclaimer/',
          '/refund/',
        ];
        return !excludedPaths.some((excluded) => page.includes(excluded));
      },
    })
  ],
  vite: {
    plugins: [tailwindcss()]
  },
  build: {
    inlineStylesheets: 'auto'
  }
});
