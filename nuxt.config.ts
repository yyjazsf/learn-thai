// https://nuxt.com/docs/api/configuration/nuxt-config
export default defineNuxtConfig({
  compatibilityDate: '2025-07-15',
  devtools: { enabled: true },

  css: [
    '~/assets/styles/variable.scss',
    '~/assets/styles/common.scss',
    '~/assets/styles/main.css',
  ],
  // vite: {
  //   css: {
  //     preprocessorOptions: {
  //       scss: {
  //       },
  //     },
  //   },
  // },
  ui: {
    content: false,
    // colorMode: false,
    // fonts: false,
    colors: ['primary', 'success', 'error'],
    icon: {
      mode: 'css',
      cssLayer: 'base',
      serverBundle: {
        collections: ['ic', 'circle-flags']
      }
    },
    // theme: {
    //   transitions: false
        // defaultVariants: {
        //   color: 'neutral',
        //   size: 'sm'
        // },
    // },
  },
  fonts: {
    processCSSVariables: true,
    families: [{ name: 'Noto Sans Thai', provider: 'google' }]
  },

  // icon: {
  //   mode: 'css',
  //   cssLayer: 'base'
  // },

  i18n: {
    locales: [
      { code: 'zh-CN', language: 'zh-CN', name: '中文', file: 'zh-CN.json' },
      { code: 'en-US', language: 'en-US', name: 'English', file: 'en-US.json' },
    ],
    langDir: 'locales',
    defaultLocale: 'zh-CN',
    strategy: 'prefix_except_default',
    detectBrowserLanguage: {
      useCookie: true,
      cookieKey: 'i18n_redirected',
    },
  },

  modules: [
    '@nuxt/a11y',
    '@nuxt/eslint',
    '@nuxt/fonts',
    '@nuxt/icon',
    '@nuxt/image',
    '@nuxt/scripts',
    '@nuxtjs/i18n',
    '@nuxt/ui',
  ]
})
