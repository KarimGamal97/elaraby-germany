// https://nuxt.com/docs/api/configuration/nuxt-config
export default defineNuxtConfig({
  compatibilityDate: '2025-07-15',
  devtools: { enabled: true },

  nitro: {
    prerender: {
      failOnError: false,
    },
    routeRules: {
      '/apis/**': {
        proxy: 'https://elarabygermany-website-stage-b9hkfgcvehhteabg.westeurope-01.azurewebsites.net/apis/**',
      },
      '/img/**': {
        proxy: 'https://elarabygermany-website-stage-b9hkfgcvehhteabg.westeurope-01.azurewebsites.net/img/**',
      },
    },
  },

  runtimeConfig: {
    public: {
      BASE_URL: process.env.NUXT_PUBLIC_BASE_URL,
      DEFAULT_LANGUAGE: process.env.NUXT_PUBLIC_DEFAULT_LANGUAGE || 'en',
      SITE_URL: process.env.NUXT_PUBLIC_SITE_URL,
      APP_ENV: process.env.NUXT_APP_ENV || 'staging',
    },
  },

  modules: ['@nuxtjs/tailwindcss', '@nuxtjs/i18n'],

  /**
   * Component Auto-Imports
   * Scans app/components and feature components with pathPrefix: false.
   */
  components: [
    { path: '~/components/ui', pathPrefix: false },
    { path: '~/components/layout', pathPrefix: false },
    { path: '~/components', pathPrefix: false },
    { path: '~/features/home/components', pathPrefix: false },
    { path: '~/features/home/views', pathPrefix: false },
    { path: '~/features/about/components', pathPrefix: false },
    { path: '~/features/about/views', pathPrefix: false },
    { path: '~/features/news/components', pathPrefix: false },
    { path: '~/features/news/views', pathPrefix: false },
    { path: '~/features/faqs/components', pathPrefix: false },
    { path: '~/features/faqs/views', pathPrefix: false },
    { path: '~/features/partners/components', pathPrefix: false },
    { path: '~/features/partners/views', pathPrefix: false },
    { path: '~/features/epg/components', pathPrefix: false },
    { path: '~/features/epg/views', pathPrefix: false },
    { path: '~/features/products/components', pathPrefix: false },
    { path: '~/features/products/views', pathPrefix: false },
    { path: '~/features/blog/components', pathPrefix: false },
    { path: '~/features/blog/views', pathPrefix: false },
    { path: '~/features/contact/components', pathPrefix: false },
    { path: '~/features/contact/views', pathPrefix: false },
    { path: '~/features/privacy/views', pathPrefix: false },
    { path: '~/features/b2b/views', pathPrefix: false },
    { path: '~/features/sitemap/views', pathPrefix: false },
  ],

  /**
   * Composable Auto-Imports
   * Scans feature composables so they are auto-imported with full TypeScript support.
   */
  imports: {
    dirs: [
      'composables',
      'app/composables',
      'features/home/composables',
      'app/features/home/composables',
      'features/about/composables',
      'app/features/about/composables',
      'features/blog/composables',
      'app/features/blog/composables',
      'features/news/composables',
      'app/features/news/composables',
      'features/faqs/composables',
      'app/features/faqs/composables',
      'features/partners/composables',
      'app/features/partners/composables',
      'features/epg/composables',
      'app/features/epg/composables',
      'features/products/composables',
      'app/features/products/composables',
    ],
  },

  /**
   * TypeScript Configuration
   */
  typescript: {
    strict: true,
    shim: false,
  },

  /**
   * Global CSS
   * Loaded in this order: tokens → theme → tailwind directives.
   */
  css: ['~/styles/tailwind.css'],

  /**
   * Tailwind CSS module options
   */
  tailwindcss: {
    cssPath: '~/styles/tailwind.css',
    configPath: './tailwind.config.ts',
  },

  /**
   * i18n — Configuration
   */
  i18n: {
    bundle: { optimizeTranslationDirective: false },
    locales: [
      {
        code: 'en',
        iso: 'en-US',
        dir: 'ltr',
        file: 'en.ts',
        name: 'English',
      },
      {
        code: 'de',
        iso: 'de-DE',
        dir: 'ltr',
        file: 'de.ts',
        name: 'Deutsch',
      },
      {
        code: 'ar',
        iso: 'ar-EG',
        dir: 'rtl',
        file: 'ar.ts',
        name: 'عربى',
      },
    ],
    lazy: true,
    langDir: '../i18n/locales',
    strategy: 'prefix',
    defaultLocale: 'en',
    vueI18n: './i18n/i18n.config.ts',
    detectBrowserLanguage: {
      useCookie: true,
      cookieKey: 'i18n_redirected',
      alwaysRedirect: true,
      fallbackLocale: 'en',
    },
  },
})
