import { defineConfig } from 'vitepress'

const base = '/NOVA_document/'

export default defineConfig({
  title: 'NOVA Docs',
  description: 'Development wiki for NOVA: Non-connected Object Vision and Actuation for Proactive Smart Homes',
  base,
  cleanUrls: true,
  lastUpdated: true,
  rewrites: {
    'live-demo/README.md': 'live-demo/index.md',
    'dataset/README.md': 'dataset/index.md',
  },
  head: [
    ['link', { rel: 'icon', type: 'image/svg+xml', href: `${base}logo.svg` }],
    ['meta', { name: 'theme-color', content: '#4552d6' }],
  ],
  themeConfig: {
    logo: '/logo.svg',
    nav: [
      { text: 'Overview', link: '/overview/', activeMatch: '/overview/' },
      { text: 'Product', link: '/product/requirements', activeMatch: '/product/' },
      { text: 'Data', link: '/dataset/labeling', activeMatch: '/dataset/' },
      { text: 'API', link: '/api/', activeMatch: '/api/' },
      { text: 'Standards', link: '/standards/', activeMatch: '/standards/' },
      { text: 'Papers', link: '/papers/', activeMatch: '/papers/' },
    ],
    sidebar: [
      {
        text: 'Overview',
        items: [
          { text: 'Introduction', link: '/overview/' },
          { text: 'Architecture', link: '/overview/architecture' },
          { text: 'Stack', link: '/overview/stack' },
          { text: 'Database', link: '/overview/database' },
          { text: 'Modules', link: '/overview/modules' },
          { text: 'Related work', link: '/overview/related-work' },
          { text: 'Team', link: '/overview/team' },
          { text: 'Repositories', link: '/overview/repositories' },
        ],
      },
      {
        text: 'Product',
        items: [
          { text: 'Documents', link: '/product/' },
          { text: 'Requirements', link: '/product/requirements' },
          { text: 'Development environment', link: '/product/environment' },
          { text: 'Models', link: '/product/models' },
          { text: 'Simulator', link: '/product/simulator' },
        ],
      },
      {
        text: 'Data',
        items: [
          { text: 'Documents', link: '/dataset/' },
          { text: 'Plan', link: '/dataset/PLAN' },
          { text: 'PRD', link: '/dataset/PRD' },
          { text: 'Prompts', link: '/dataset/PROMPTS' },
          { text: 'Labeling spec', link: '/dataset/labeling' },
        ],
      },
      {
        text: 'Dashboard (NOVA_frontend)',
        items: [
          { text: 'Documents', link: '/live-demo/' },
          { text: 'Plan', link: '/live-demo/PLAN' },
          { text: 'PRD', link: '/live-demo/PRD' },
          { text: 'Prompts', link: '/live-demo/PROMPTS' },
        ],
      },
      {
        text: 'API',
        items: [
          { text: 'Conventions', link: '/api/' },
          { text: 'NOVA_backend API', link: '/api/backend-server' },
          { text: 'Hub messages', link: '/api/hub-messages' },
          { text: 'NOVA_AI interface', link: '/api/ai-engine' },
        ],
      },
      {
        text: 'Standards',
        items: [
          { text: 'Overview', link: '/standards/' },
          { text: 'Common rules', link: '/standards/common' },
          { text: 'Data model', link: '/standards/data-model' },
          { text: 'Execution log', link: '/standards/execution-log' },
          { text: 'AI output', link: '/standards/ai-output' },
          { text: 'Per-repo obligations', link: '/standards/per-repo' },
        ],
      },
      {
        text: 'Papers',
        items: [
          { text: 'All papers', link: '/papers/' },
          { text: 'Proposal', link: '/papers/proposal' },
        ],
      },
      { text: 'Contributing', link: '/contributing' },
    ],
    search: { provider: 'local' },
    outline: { level: [2, 3] },
    socialLinks: [{ icon: 'github', link: 'https://github.com/sweg9' }],
    editLink: {
      pattern: 'https://github.com/sweg9/NOVA_document/edit/main/wiki/:path',
      text: 'Edit this page on GitHub',
    },
    lastUpdated: { text: 'Updated' },
    footer: { message: 'Hanyang University, Department of Information Systems' },
  },
  vite: {
    // pdfjs-dist ships modern syntax
    build: { target: 'esnext' },
    optimizeDeps: { esbuildOptions: { target: 'esnext' } },
  },
})
