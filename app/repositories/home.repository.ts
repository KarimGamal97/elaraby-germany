import type { HomePageResponse } from '~/features/home/types/home.types'

export const useHomeRepository = () => {
  const api = useApi()

  return {
    getHomePage: (): Promise<HomePageResponse> => api<HomePageResponse>('/Home'),
  }
}
