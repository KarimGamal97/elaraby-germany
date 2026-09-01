export interface NewsletterSubscribeResponse {
  success?: boolean
  message?: string
}

export const useNewsletterRepository = () => {
  const api = useApi()

  return {
    subscribe: (email: string) => {
      return api<NewsletterSubscribeResponse>('/newsletter-subscribe', {
        method: 'POST',
        body: { email },
      })
    },
  }
}
