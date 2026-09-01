import type { StaticPageDetailsResponse } from '~/features/static-page/types/static-page.types'

export const useStaticPageRepository = () => {
  const api = useApi()

  return {
    getStaticPageDetails: (slug: string) => {
      return api<StaticPageDetailsResponse>(`/StaticPage/Details/${slug}`)
    },
  }
}
