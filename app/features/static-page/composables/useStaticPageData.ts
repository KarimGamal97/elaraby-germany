import { useStaticPageRepository } from '~/repositories/static-page.repository'
import type { StaticPageDetailsResponse } from '~/features/static-page/types/static-page.types'

export function useStaticPageData() {
  const staticPageData = useState<StaticPageDetailsResponse | null>('static_page_data', () => null)
  const currentSlug = useState<string>('static_page_current_slug', () => '')
  const isLoading = useState<boolean>('static_page_loading', () => false)
  const error = useState<Error | null>('static_page_error', () => null)
  const { getStaticPageDetails } = useStaticPageRepository()

  async function fetchStaticPage(slug: string, force = false): Promise<void> {
    if (!slug) {
      throw createError({
        statusCode: 404,
        statusMessage: 'Page Not Found',
        fatal: true,
      })
    }

    if (isLoading.value) return
    if (staticPageData.value && currentSlug.value === slug && !force) return

    isLoading.value = true
    error.value = null

    try {
      const data = await getStaticPageDetails(slug)
      const isEmpty = !data || (!data.name && !data.title && !data.content && !data.description)

      if (isEmpty) {
        throw createError({
          statusCode: 404,
          statusMessage: 'Page Not Found',
          fatal: true,
        })
      }

      staticPageData.value = data
      currentSlug.value = slug
    } catch (err: any) {
      error.value = err
      throw createError({
        statusCode: err?.statusCode || err?.status || 404,
        statusMessage: err?.statusMessage || 'Page Not Found',
        fatal: true,
      })
    } finally {
      isLoading.value = false
    }
  }

  return {
    staticPageData: readonly(staticPageData),
    isLoading: readonly(isLoading),
    error: readonly(error),
    fetchStaticPage,
  }
}
