import { useAboutRepository } from '~/repositories/about.repository'
import type { AboutPageResponse } from '~/features/about/types/about.types'

export function useAboutData() {
  const aboutData = useState<AboutPageResponse | null>('about_page_data', () => null)
  const isLoading = useState<boolean>('about_page_loading', () => false)
  const error = useState<Error | null>('about_page_error', () => null)
  const { getAboutPage } = useAboutRepository()

  async function fetchAboutData(force = false): Promise<void> {
    if (isLoading.value) return
    if (aboutData.value && !force) return

    isLoading.value = true
    error.value = null

    try {
      const data = await getAboutPage()
      aboutData.value = data
    } catch (err) {
      error.value = err instanceof Error ? err : new Error('Failed to load About page data')
    } finally {
      isLoading.value = false
    }
  }

  return {
    aboutData: readonly(aboutData),
    isLoading: readonly(isLoading),
    error: readonly(error),
    fetchAboutData,
    fetchAboutPage: fetchAboutData,
  }
}
