import { defineConfig } from 'astro/config';
import starlight from '@astrojs/starlight';

export default defineConfig({
  site: 'https://docs.inactive-logout.com',
  outDir: 'site',
  integrations: [
    starlight({
      title: 'Inactive Logout Documentation',
      description:
        'User documentation for the free Inactive Logout plugin and Inactive Logout Pro.',
      favicon: '/favicon.ico',
      customCss: ['./src/styles/custom.css'],
      credits: false,
      disable404Route: true,
      head: [
        {
          tag: 'link',
          attrs: { rel: 'preconnect', href: 'https://fonts.googleapis.com' },
        },
        {
          tag: 'link',
          attrs: {
            rel: 'preconnect',
            href: 'https://fonts.gstatic.com',
            crossorigin: true,
          },
        },
        {
          tag: 'link',
          attrs: {
            rel: 'stylesheet',
            href: 'https://fonts.googleapis.com/css2?family=IBM+Plex+Mono:wght@400;500;600&family=Inter:wght@400;500;600;700&display=swap',
          },
        },
      ],
      sidebar: [
        { label: 'Overview', link: '/' },
        {
          label: 'Free Plugin',
          items: [
            'free/getting-started',
            'free/idle-logout',
            'free/session-lengths',
            'free/login-limits',
            'free/redirects',
            'free/role-based-settings',
          ],
        },
        {
          label: 'Pro Plugin',
          items: [
            'pro/requirements',
            'pro/features',
            {
              label: 'Shortcodes',
              items: ['shortcodes/user_control', 'shortcodes/user_login_history'],
            },
          ],
        },
      ],
      tableOfContents: { minHeadingLevel: 2, maxHeadingLevel: 3 },
      expressiveCode: { styleOverrides: { borderRadius: '0.6rem' } },
    }),
  ],
});
