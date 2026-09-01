import type {
  ContactSectionResponse,
  SendContactMessagePayload,
  SendContactMessageResponse,
} from '~/features/contact/types/contact.types'

export const useContactRepository = () => {
  const api = useApi()

  return {
    getContactSection: (): Promise<ContactSectionResponse> => {
      return api<ContactSectionResponse>('/GetContactSection')
    },
    sendContactMessage: (payload: SendContactMessagePayload) => {
      return api<SendContactMessageResponse>('/SendContactMessage', {
        method: 'POST',
        body: payload,
      })
    },
  }
}
