import { useLayoutRepository } from '~/repositories/layout.repository'
import type { LayoutResponse } from '~/types/layout.types'

export function useLayoutData() {
  const layout = useState<LayoutResponse | null>('layoutData', () => null)
  const isLoading = useState<boolean>('layoutData_loading', () => false)
  const error = useState<Error | null>('layoutData_error', () => null)
  const { getLayout } = useLayoutRepository()

  async function fetchLayout(force = false): Promise<void> {
    if (isLoading.value) return
    if (layout.value && !force) return

    isLoading.value = true
    error.value = null

    try {
      const data = await getLayout()
      layout.value = data
    } catch (err) {
      error.value = err instanceof Error ? err : new Error('Failed to load layout data')
    } finally {
      isLoading.value = false
    }
  }

  return {
    layout: readonly(layout),
    isLoading: readonly(isLoading),
    error: readonly(error),
    fetchLayout,
  }
}
