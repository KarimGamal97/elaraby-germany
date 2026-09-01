import { useNewsRepository } from '~/repositories/news.repository'
import type { NewsListResponse, NewsListParams } from '~/features/news/types/news.types'

export function useNewsData() {
  const newsListData = useState<NewsListResponse | null>('news_list_page_data', () => null)
  const isLoading = useState<boolean>('news_list_loading', () => false)
  const error = useState<Error | null>('news_list_error', () => null)
  const { getNewsList } = useNewsRepository()

  async function fetchNewsData(params?: NewsListParams, force = false): Promise<void> {
    if (isLoading.value) return
    if (newsListData.value && !force && (!params?.page || newsListData.value.pagination?.page === params.page)) {
      return
    }

    isLoading.value = true
    error.value = null

    try {
      const data = await getNewsList(params)
      newsListData.value = data
    } catch (err) {
      error.value = err instanceof Error ? err : new Error('Failed to load News list data')
    } finally {
      isLoading.value = false
    }
  }

  return {
    newsListData: readonly(newsListData),
    isLoading: readonly(isLoading),
    error: readonly(error),
    fetchNewsData,
  }
}
