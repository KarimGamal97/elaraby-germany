import { useHomeRepository } from '~/repositories/home.repository'
import type { HomePageResponse } from '~/features/home/types/home.types'

export function useHomeData() {
  const homeData = useState<HomePageResponse | null>('home_page_data', () => null)
  const isLoading = useState<boolean>('home_page_loading', () => false)
  const error = useState<Error | null>('home_page_error', () => null)
  const { getHomePage } = useHomeRepository()

  async function fetchHomeData(force = false): Promise<void> {
    if (isLoading.value) return
    if (homeData.value && !force) return

    isLoading.value = true
    error.value = null

    try {
      const data = await getHomePage()
      homeData.value = data
    } catch (err) {
      error.value = err instanceof Error ? err : new Error('Failed to load Home page data')
    } finally {
      isLoading.value = false
    }
  }

  return {
    homeData: readonly(homeData),
    isLoading: readonly(isLoading),
    error: readonly(error),
    fetchHomeData,
    fetchHomePage: fetchHomeData,
  }
}
