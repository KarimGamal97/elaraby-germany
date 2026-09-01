import { useAuthRepository } from '~/repositories/auth.repository'
import type { AuthPagesResponse } from '~/features/b2b/types/auth.types'

export function useAuthPagesData() {
  const authPagesData = useState<AuthPagesResponse | null>('auth_pages_data', () => null)
  const isLoading = useState<boolean>('auth_pages_loading', () => false)
  const error = useState<Error | null>('auth_pages_error', () => null)
  const { getAuthPages } = useAuthRepository()

  async function fetchAuthPages(force = false): Promise<void> {
    if (isLoading.value) return
    if (authPagesData.value && !force) return

    isLoading.value = true
    error.value = null

    try {
      const data = await getAuthPages()
      authPagesData.value = data
    } catch (err) {
      error.value = err instanceof Error ? err : new Error('Failed to load Auth Pages data')
    } finally {
      isLoading.value = false
    }
  }

  return {
    authPagesData: readonly(authPagesData),
    isLoading: readonly(isLoading),
    error: readonly(error),
    fetchAuthPages,
  }
}
