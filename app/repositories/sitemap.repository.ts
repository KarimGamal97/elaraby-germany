import type { SitemapResponse } from '~/types/sitemap.types'

export const useSitemapRepository = () => {
  const api = useApi()

  return {
    getSitemap: (): Promise<SitemapResponse> => api<SitemapResponse>('/Sitemap'),
  }
}
