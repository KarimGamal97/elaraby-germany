import type { LayoutResponse } from '~/types/layout.types'

export const useLayoutRepository = () => {
  const api = useApi()

  return {
    getLayout: (): Promise<LayoutResponse> => api<LayoutResponse>('/Layout'),
  }
}
