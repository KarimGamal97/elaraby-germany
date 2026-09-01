import { useBlogRepository } from '~/repositories/blog.repository'

export function useBlogData() {
  const blogs = useState<any[] | null>('blogsData', () => null)
  const activeBlog = useState<any | null>('activeBlogData', () => null)
  const isLoading = useState<boolean>('blogsData_loading', () => false)
  const error = useState<Error | null>('blogsData_error', () => null)
  const { getBlogs, getBlogBySlug } = useBlogRepository()

  async function fetchBlogs(params?: Record<string, any>, force = false): Promise<void> {
    if (isLoading.value) return
    if (blogs.value && !force) return

    isLoading.value = true
    error.value = null

    try {
      const data = await getBlogs(params)
      blogs.value = data
    } catch (err) {
      error.value = err instanceof Error ? err : new Error('Failed to load blogs')
    } finally {
      isLoading.value = false
    }
  }

  async function fetchBlogBySlug(slug: string): Promise<void> {
    isLoading.value = true
    error.value = null
    try {
      const data = await getBlogBySlug(slug)
      activeBlog.value = data
    } catch (err) {
      error.value = err instanceof Error ? err : new Error(`Failed to load blog post: ${slug}`)
    } finally {
      isLoading.value = false
    }
  }

  return {
    blogs: readonly(blogs),
    activeBlog: readonly(activeBlog),
    isLoading: readonly(isLoading),
    error: readonly(error),
    fetchBlogs,
    fetchBlogBySlug,
  }
}
