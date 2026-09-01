import type { SeoData } from '~/types/layout.types'

export interface ContactPhoneItem {
  title?: string
  phone_Number?: string
  value?: string
  description?: string
  link?: string
  icon?: string
}

export interface ContactEmailItem {
  title?: string
  email?: string
  value?: string
  description?: string
  link?: string
  icon?: string
}

export interface ContactMsgItem {
  title?: string
  description?: string
  name_placeholder?: string
  email_placeholder?: string
  message_placeholder?: string
  button_text?: string
}

export interface ContactSectionResponse {
  phone?: ContactPhoneItem | string | null
  email?: ContactEmailItem | string | null
  msg?: ContactMsgItem | string | null
  seo?: SeoData | null
}

export interface SendContactMessagePayload {
  fullName: string
  email: string
  message: string
}

export interface SendContactMessageResponse {
  success: boolean
  message?: string
}
