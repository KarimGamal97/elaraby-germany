import type { BlogListResponse, BlogDetailResponse, BlogListParams } from '~/features/blog/types/blog.types'

export const useBlogRepository = () => {
  const api = useApi()

  return {
    getBlogList: (params?: BlogListParams) => {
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

      return api<BlogListResponse>('/BlogsList', {
        params: queryParams,
      })
    },
    getBlogDetail: (slug: string) => {
      return api<BlogDetailResponse>(`/Blog/${slug}`)
    },
  }
}
