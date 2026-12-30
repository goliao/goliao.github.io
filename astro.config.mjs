import { defineConfig } from 'astro/config';
import sitemap from '@astrojs/sitemap';
import yaml from '@rollup/plugin-yaml';

export default defineConfig({
  site: 'https://gliao.xyz',
  redirects: {
    '/tokenisation': { status: 301, destination: '/tokenized-markets/' },
  },
  integrations: [sitemap()],
  vite: { plugins: [yaml()] },
});
