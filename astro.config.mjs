import { defineConfig } from 'astro/config';
import starlight from '@astrojs/starlight';

export default defineConfig({
  site: 'https://docs.runform.dev',
  integrations: [
    starlight({
      title: 'Runform Docs',
      description:
        'Public documentation for Runform — composable heavy-binary pipelines and stateless Remote MCP inside single-use, hardware-isolated microVMs.',
      favicon: '/favicon.svg',
      logo: {
        light: './src/assets/runform-lockup-light.svg',
        dark: './src/assets/runform-lockup-dark.svg',
        replacesTitle: true,
      },
      social: [
        {
          icon: 'github',
          label: 'GitHub',
          href: 'https://github.com/runformdev/docs',
        },
        {
          icon: 'external',
          label: 'runform.dev',
          href: 'https://runform.dev',
        },
      ],
      editLink: {
        baseUrl: 'https://github.com/runformdev/docs/edit/main/',
      },
      head: [
        {
          tag: 'meta',
          attrs: { property: 'og:image', content: 'https://docs.runform.dev/og-card.png' },
        },
        {
          tag: 'meta',
          attrs: { property: 'og:image:type', content: 'image/png' },
        },
        {
          tag: 'meta',
          attrs: { property: 'og:image:width', content: '1200' },
        },
        {
          tag: 'meta',
          attrs: { property: 'og:image:height', content: '630' },
        },
        {
          tag: 'meta',
          attrs: { name: 'twitter:card', content: 'summary_large_image' },
        },
        {
          tag: 'meta',
          attrs: { name: 'twitter:image', content: 'https://docs.runform.dev/og-card.png' },
        },
      ],
      customCss: [
        '@fontsource-variable/geist',
        '@fontsource-variable/geist-mono',
        './src/styles/runform.css',
      ],
      expressiveCode: {
        themes: ['github-dark-default'],
        styleOverrides: {
          borderRadius: '0.5rem',
          borderColor: 'rgba(148, 163, 184, 0.24)',
          codeBackground: '#080F1B',
          codeFontFamily:
            "'Geist Mono Variable', 'Geist Mono', 'Geist Mono Fallback', ui-monospace, SFMono-Regular, Menlo, Monaco, Consolas, monospace",
          codeFontSize: '0.84rem',
          frames: {
            frameBoxShadowCssValue: 'none',
            editorBackground: '#080F1B',
            editorTabBarBackground: '#0C1628',
            editorActiveTabBackground: '#080F1B',
            editorActiveTabIndicatorTopColor: '#FF4D00',
            editorTabBarBorderBottomColor: 'rgba(148, 163, 184, 0.20)',
            terminalBackground: '#080F1B',
            terminalTitlebarBackground: '#0C1628',
            terminalTitlebarBorderBottomColor: 'rgba(148, 163, 184, 0.20)',
          },
        },
      },
      components: {
        Head: './src/components/Head.astro',
        ThemeProvider: './src/components/ThemeProvider.astro',
        Hero: './src/components/Hero.astro',
      },
      sidebar: [
        {
          label: 'Getting Started',
          items: [
            { label: 'Overview', slug: 'index' },
            { label: 'Quickstart', slug: 'getting-started/quickstart' },
            { label: 'Core Concepts', slug: 'getting-started/concepts' },
            { label: 'Billing & Limits', slug: 'getting-started/billing-and-limits' },
          ],
        },
        {
          label: 'Guides',
          items: [
            { label: 'Composite Recipes', slug: 'guides/recipes' },
            { label: 'Multi-Step Pipelines', slug: 'guides/pipelines' },
            { label: 'TypeScript SDK (@runform/sdk)', slug: 'guides/sdk' },
            { label: 'Remote MCP Server', slug: 'guides/mcp' },
            { label: 'Keys & Security', slug: 'guides/keys-and-security' },
            { label: 'BYO Storage & Webhooks', slug: 'guides/storage-and-webhooks' },
          ],
        },
        {
          label: 'Examples',
          items: [{ autogenerate: { directory: 'examples' } }],
        },
        {
          label: 'Reference',
          items: [
            { label: 'Operations Catalog', slug: 'reference/operations' },
            { label: 'REST API v1', slug: 'reference/rest-api' },
            { label: 'Error Codes', slug: 'reference/errors' },
            { label: 'Machine Discovery (/llms.txt)', slug: 'reference/discovery' },
          ],
        },
        {
          label: 'Trust',
          items: [
            { label: 'Security Overview', slug: 'trust/security-overview' },
            { label: 'Data Flow & Retention', slug: 'trust/data-flow-and-retention' },
            { label: 'Subprocessors', slug: 'trust/subprocessors' },
            { label: 'Vulnerability Disclosure', slug: 'trust/vulnerability-disclosure' },
          ],
        },
      ],
    }),
  ],
});
