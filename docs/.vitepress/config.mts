import { defineConfig } from 'vitepress'

export default defineConfig({
  lang: 'en-US',
  title: 'Bio-Here',
  base: '/',
  titleTemplate: 'Bio-Here',
  description: 'Bioinformatics, right here. Open-source bioinformatics tools that researchers and developers can run locally.',
  head: [
    ['link', { rel: 'icon', type: 'image/svg+xml', href: '/brand/favicon.svg' }],
  ],
  lastUpdated: true,
  metaChunk: true,
  sitemap: {
    hostname: 'https://bio-here.github.io',
  },
  themeConfig: {
    i18nRouting: true,
    logo: {
      light: '/brand/bio-here.svg',
      dark: '/brand/bio-here-inverse.svg',
      alt: '',
    },
    search: {
      provider: 'local',
      options: {
        locales: {
          zh: {
            translations: {
              button: {
                buttonText: '搜索',
                buttonAriaLabel: '搜索',
              },
              modal: {
                noResultsText: '没有结果',
                resetButtonTitle: '重置',
                footer: {
                  selectText: '选择',
                  navigateText: '切换',
                  closeText: '关闭',
                },
              },
            },
          },
        },
      },
    },
    nav: [
      { text: 'Projects', link: '/project', activeMatch: '^/project(?:\\.html)?$' },
      { text: 'Docs', link: '/document', activeMatch: '^/(document|project/(placecare|seq-here))' },
      { text: 'Cite', link: '/citation' },
      { text: 'About', link: '/project/bio-here' },
    ],
    sidebar: [
      { text: 'Projects', link: '/project' },
      { text: 'Docs', link: '/document', items: [
        { text: 'placecare', link: '/project/placecare' },
        { text: 'seq-here', link: '/project/seq-here' },
        { text: 'Cite software', link: '/citation' },
      ] },
      { text: 'About Bio-Here', link: '/project/bio-here' },
    ],
    socialLinks: [
      { icon: 'github', link: 'https://github.com/bio-here' },
    ],
    footer: {
      message: 'Code: MIT. Data licenses apply separately.',
      copyright: 'Copyright © 2025–present Bio-Here',
    },
  },
  locales: {
    root: {
      label: 'English',
      lang: 'en',
    },
    zh: {
      label: '简体中文',
      lang: 'zh',
      link: '/zh/',
      description: 'Bio-Here 为研究者和开发者提供可在本地运行的开源生信工具。',
      themeConfig: {
        nav: [
          { text: '项目', link: '/zh/project', activeMatch: '^/zh/project(?:\\.html)?$' },
          { text: '文档', link: '/zh/document', activeMatch: '^/zh/(document|project/(placecare|seq-here))' },
          { text: '引用', link: '/zh/citation' },
          { text: '关于', link: '/zh/project/bio-here' },
        ],
        sidebar: [
          { text: '项目', link: '/zh/project' },
          { text: '文档', link: '/zh/document', items: [
            { text: 'placecare', link: '/zh/project/placecare' },
            { text: 'seq-here', link: '/zh/project/seq-here' },
            { text: '软件引用', link: '/zh/citation' },
          ] },
          { text: '关于 Bio-Here', link: '/zh/project/bio-here' },
        ],
        footer: {
          message: '代码采用 MIT 许可，数据另有许可。',
          copyright: 'Copyright © 2025–至今 Bio-Here',
        },
      },
    },
  },
})
