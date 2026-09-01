import type { NewsListResponse, NewsDetailResponse, NewsListParams } from '~/features/news/types/news.types'

export const useNewsRepository = () => {
  const api = useApi()

  return {
    getNewsList: (params?: NewsListParams) => {
      const queryParams: Record<string, any> = {
        page: params?.page || 1,
        page_size: params?.page_size || 6,
      }
      if (params?.category) {
        queryParams.category = params.category
      }
      if (params?.date) {
        queryParams.date = params.date
      }

      return api<NewsListResponse>('/NewsList', {
        params: queryParams,
      })
    },
    getNewsDetail: (slug: string) => {
      return api<NewsDetailResponse>(`/News/${slug}`)
    },
  }
}
