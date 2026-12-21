import { defineConfig } from 'astro/config';
import sitemap from '@astrojs/sitemap';
import starlight from '@astrojs/starlight';
import { isIndexable, siteConfig } from './src/config/site.ts';
import { base, site } from './src/config/deployment.mjs';

export default defineConfig({
  site,
  base,
  trailingSlash: 'always',
  integrations: [
    sitemap({ filter: (url) => isIndexable(new URL(url).pathname, base) }),
    starlight({
      title: 'Daena Archive',
      description: 'Guides and reference documentation for Daena Archive.',
      favicon: '/branding/favicon-32.png',
      social: [
        {
          icon: 'github',
          label: 'GitHub',
          href: siteConfig.repository,
        },
      ],
      customCss: [
        '@fontsource-variable/newsreader/wght.css',
        '@fontsource-variable/newsreader/wght-italic.css',
        './src/styles/tokens.css',
        './src/styles/foundation.css',
        './src/styles/starlight.css',
      ],
      sidebar: [
        {
          label: 'Getting Started',
          items: [{ autogenerate: { directory: 'docs/getting-started' } }],
        },
        {
          label: 'Core Concepts',
          items: [{ autogenerate: { directory: 'docs/core-concepts' } }],
        },
        {
          label: 'Lore',
          items: [{ autogenerate: { directory: 'docs/lore' } }],
        },
        {
          label: 'Timeline',
          items: [{ autogenerate: { directory: 'docs/timeline' } }],
        },
        {
          label: 'Maps',
          items: [{ autogenerate: { directory: 'docs/maps' } }],
        },
        {
          label: 'Languages',
          items: [{ autogenerate: { directory: 'docs/languages' } }],
        },
        {
          label: 'Writing',
          items: [{ autogenerate: { directory: 'docs/writing' } }],
        },
        {
          label: 'Houses',
          items: [{ autogenerate: { directory: 'docs/houses' } }],
        },
        {
          label: 'Snapshots and Git',
          items: [{ autogenerate: { directory: 'docs/snapshots-git' } }],
        },
        {
          label: 'Optional AI',
          items: [{ autogenerate: { directory: 'docs/ai' } }],
        },
        {
          label: 'Plugins',
          items: [{ autogenerate: { directory: 'docs/plugins' } }],
        },
        {
          label: 'Project Storage',
          items: [{ autogenerate: { directory: 'docs/project-storage' } }],
        },
        {
          label: 'Import and Export',
          items: [{ autogenerate: { directory: 'docs/import-export' } }],
        },
        {
          label: 'Developer',
          items: [{ autogenerate: { directory: 'docs/developer' } }],
        },
        {
          label: 'Troubleshooting',
          items: [{ autogenerate: { directory: 'docs/troubleshooting' } }],
        },
      ],
      components: {
        Head: './src/components/StarlightHead.astro',
        Header: './src/components/StarlightHeader.astro',
        ThemeProvider: './src/components/StarlightThemeProvider.astro',
      },
      head: [
        {
          tag: 'meta',
          attrs: { name: 'theme-color', content: '#f7f6f2' },
        },
      ],
    }),
  ],
  vite: {
    build: {
      cssMinify: 'lightningcss',
    },
  },
});
