import { useSitemapRepository } from '~/repositories/sitemap.repository'
import type { SitemapResponse } from '~/types/sitemap.types'

export function useSitemapData() {
  const sitemapData = useState<SitemapResponse | null>('sitemap_page_data', () => null)
  const isLoading = useState<boolean>('sitemap_page_loading', () => false)
  const error = useState<Error | null>('sitemap_page_error', () => null)
  const { getSitemap } = useSitemapRepository()

  async function fetchSitemap(force = false): Promise<void> {
    if (isLoading.value) return
    if (sitemapData.value && !force) return

    isLoading.value = true
    error.value = null

    try {
      const data = await getSitemap()
      sitemapData.value = data
    } catch (err) {
      error.value = err instanceof Error ? err : new Error('Failed to load Sitemap data')
    } finally {
      isLoading.value = false
    }
  }

  return {
    sitemapData: readonly(sitemapData),
    isLoading: readonly(isLoading),
    error: readonly(error),
    fetchSitemap,
  }
}
