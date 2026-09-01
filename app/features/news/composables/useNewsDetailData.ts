import { useNewsRepository } from '~/repositories/news.repository'
import type { NewsDetailResponse } from '~/features/news/types/news.types'

export function useNewsDetailData() {
  const newsDetailData = useState<NewsDetailResponse | null>('news_detail_data', () => null)
  const currentSlug = useState<string>('news_detail_current_slug', () => '')
  const isLoading = useState<boolean>('news_detail_loading', () => false)
  const error = useState<Error | null>('news_detail_error', () => null)
  const { getNewsDetail } = useNewsRepository()

  async function fetchNewsDetail(slug: string, force = false): Promise<void> {
    if (!slug) return
    if (isLoading.value) return
    if (newsDetailData.value && currentSlug.value === slug && !force) return

    isLoading.value = true
    error.value = null

    try {
      const data = await getNewsDetail(slug)
      newsDetailData.value = data
      currentSlug.value = slug
    } catch (err) {
      error.value = err instanceof Error ? err : new Error('Failed to load News article')
    } finally {
      isLoading.value = false
    }
  }

  return {
    newsDetailData: readonly(newsDetailData),
    isLoading: readonly(isLoading),
    error: readonly(error),
    fetchNewsDetail,
  }
}
