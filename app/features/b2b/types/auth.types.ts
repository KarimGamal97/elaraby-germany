export interface LoginCredentials {
  userName: string
  password: string
  rememberMe?: boolean
}

export interface LogoutPayload {
  userId?: string | number
}

export interface ForgotPasswordPayload {
  email: string
}

export interface ForgotPasswordResponse {
  success?: boolean
  message?: string
  resetToken?: string | null
}

export interface RefreshTokenPayload {
  token: string
  refreshToken: string
}

export interface RefreshTokenResponse {
  success?: boolean
  message?: string
  token?: string | null
  refreshToken?: string | null
  expiration?: string | null
}

export interface ResetPasswordPayload {
  email: string
  token: string
  newPassword: string
}

export interface ResetPasswordResponse {
  success?: boolean
  message?: string
}

export interface RegisterCredentials {
  fullName: string
  email: string
  countryCode: string
  phoneNumber: string
  phone?: string
  password: string
}

export interface AuthUser {
  id?: string | number
  userId?: string | number
  userName?: string
  fullName?: string
  email?: string
  phone?: string
  role?: string
}

export interface AuthPageContent {
  title?: string | null
  subTitle?: string | null
  image?: string | null
  altImage?: string | null
  fullNameLabel?: string | null
  fullNamePlaceholder?: string | null
  emailLabel?: string | null
  emailPlaceholder?: string | null
  phoneLabel?: string | null
  phonePlaceholder?: string | null
  passwordLabel?: string | null
  passwordPlaceholder?: string | null
  rememberMeText?: string | null
  forgotPasswordText?: string | null
  submitText?: string | null
  footerText?: string | null
  footerLinkText?: string | null
  footerLinkUrl?: string | null
}

export interface AuthPagesResponse {
  login?: AuthPageContent
  signup?: AuthPageContent
  forgotPassword?: AuthPageContent
}

export interface AuthResponse {
  success?: boolean
  token?: string
  accessToken?: string
  refreshToken?: string
  user?: AuthUser
  userId?: string | number
  userName?: string
  message?: string
}
