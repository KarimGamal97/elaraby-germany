import { useContactRepository } from '~/repositories/contact.repository'
import type { ContactSectionResponse } from '~/features/contact/types/contact.types'

export function useContactData() {
  const contactData = useState<ContactSectionResponse | null>('contact_page_data', () => null)
  const isLoading = useState<boolean>('contact_loading', () => false)
  const error = useState<Error | null>('contact_error', () => null)
  const { getContactSection } = useContactRepository()

  async function fetchContactData(force = false): Promise<void> {
    if (isLoading.value) return
    if (contactData.value && !force) return

    isLoading.value = true
    error.value = null

    try {
      const data = await getContactSection()
      contactData.value = data
    } catch (err) {
      error.value = err instanceof Error ? err : new Error('Failed to load Contact page data')
    } finally {
      isLoading.value = false
    }
  }

  return {
    contactData: readonly(contactData),
    isLoading: readonly(isLoading),
    error: readonly(error),
    fetchContactData,
  }
}
