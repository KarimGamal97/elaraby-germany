import { useBlogRepository } from '~/repositories/blog.repository'
import type { BlogListResponse, BlogListParams } from '~/features/blog/types/blog.types'

export function useBlogData() {
  const blogListData = useState<BlogListResponse | null>('blog_list_page_data', () => null)
  const isLoading = useState<boolean>('blog_list_loading', () => false)
  const error = useState<Error | null>('blog_list_error', () => null)
  const { getBlogList } = useBlogRepository()

  async function fetchBlogData(params?: BlogListParams, force = false): Promise<void> {
    if (isLoading.value) return
    if (blogListData.value && !force && (!params?.page || blogListData.value.pagination?.page === params.page)) {
      return
    }

    isLoading.value = true
    error.value = null

    try {
      const data = await getBlogList(params)
      blogListData.value = data
    } catch (err) {
      error.value = err instanceof Error ? err : new Error('Failed to load Blog list data')
    } finally {
      isLoading.value = false
    }
  }

  return {
    blogListData: readonly(blogListData),
    isLoading: readonly(isLoading),
    error: readonly(error),
    fetchBlogData,
  }
}
