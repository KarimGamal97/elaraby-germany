export default defineNuxtPlugin((nuxtApp) => {
  const config = useRuntimeConfig()
  const localeCookie = useCookie('i18n_redirected')

  const api = $fetch.create({
    baseURL: config.public.BASE_URL as string,

    onRequest({ options }) {
      let currentLocale: string

      const i18n = (nuxtApp as any).$i18n
      const i18nLocale = typeof i18n?.locale === 'object' ? i18n.locale.value : i18n?.locale

      if (i18nLocale) {
        currentLocale = i18nLocale
      } else if (import.meta.client && localStorage.getItem('locale')) {
        currentLocale = localStorage.getItem('locale')!
      } else {
        currentLocale = localeCookie.value || 'en'
      }

      const tokenCookie = useCookie<string | null>('b2b_auth_token')
      const authHeader = tokenCookie.value ? { Authorization: `Bearer ${tokenCookie.value}` } : {}

      options.headers = {
        ...options.headers,
        'Content-Type': 'application/json',
        'Accept': 'application/json',
        'Accept-Language': currentLocale,
        'Lang': currentLocale,
        ...authHeader,
      } as any
    },

    onRequestError({ error }) {
      console.error('[API Request Error]', error.message)
    },

    onResponseError({ response }) {
      console.error(
        '[API Response Error]',
        response.status,
        response._data?.message || response.statusText,
      )
    },
  })

  return {
    provide: {
      api,
    },
  }
})
