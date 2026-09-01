import { useBlogRepository } from '~/repositories/blog.repository'
import type { BlogDetailResponse } from '~/features/blog/types/blog.types'

export function useBlogDetailData() {
  const blogDetailData = useState<BlogDetailResponse | null>('blog_detail_data', () => null)
  const currentSlug = useState<string>('blog_detail_current_slug', () => '')
  const isLoading = useState<boolean>('blog_detail_loading', () => false)
  const error = useState<Error | null>('blog_detail_error', () => null)
  const { getBlogDetail } = useBlogRepository()

  async function fetchBlogDetail(slug: string, force = false): Promise<void> {
    if (!slug) return
    if (isLoading.value) return
    if (blogDetailData.value && currentSlug.value === slug && !force) return

    isLoading.value = true
    error.value = null

    try {
      const data = await getBlogDetail(slug)
      blogDetailData.value = data
      currentSlug.value = slug
    } catch (err) {
      error.value = err instanceof Error ? err : new Error('Failed to load Blog article')
    } finally {
      isLoading.value = false
    }
  }

  return {
    blogDetailData: readonly(blogDetailData),
    isLoading: readonly(isLoading),
    error: readonly(error),
    fetchBlogDetail,
  }
}
