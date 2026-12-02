// @ts-check
import { defineConfig } from 'astro/config';
import sitemap from '@astrojs/sitemap';
import rehypeExternalLinks from 'rehype-external-links';

export default defineConfig({
  site: 'https://kealanmawhinney.com',
  // Leave the old /writing redirect pages out of the sitemap
  integrations: [sitemap({ filter: (page) => !page.includes('/writing') })],
  markdown: {
    // Links in posts that leave the site open in a new tab
    rehypePlugins: [[rehypeExternalLinks, { target: '_blank', rel: ['noopener'] }]],
  },
  // Old URLs from when the section was called Writing
  redirects: {
    '/writing': '/insights',
    '/writing/[id]': '/insights/[id]',
  },
  server: {
    // Listen on IPv4 so http://localhost and http://127.0.0.1 both work
    // (by default it can bind only to IPv6 ::1, which some browsers don't try).
    host: '127.0.0.1',
  },
});
