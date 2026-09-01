import type { 
  LoginCredentials, 
  LogoutPayload,
  ForgotPasswordPayload,
  ForgotPasswordResponse,
  ResetPasswordPayload,
  ResetPasswordResponse,
  RefreshTokenPayload,
  RefreshTokenResponse,
  RegisterCredentials, 
  AuthResponse, 
  AuthPagesResponse 
} from '~/features/b2b/types/auth.types'

export const useAuthRepository = () => {
  const api = useApi()

  return {
    getAuthPages: (): Promise<AuthPagesResponse> => {
      return api<AuthPagesResponse>('/AuthPages')
    },
    login: (credentials: LoginCredentials): Promise<AuthResponse> => {
      return api<AuthResponse>('/Account/Login', {
        method: 'POST',
        body: {
          userName: credentials.userName,
          password: credentials.password,
        },
      })
    },
    logout: (payload?: LogoutPayload): Promise<{ success?: boolean; message?: string }> => {
      return api<{ success?: boolean; message?: string }>('/Account/Logout', {
        method: 'POST',
        body: {
          userId: payload?.userId != null ? String(payload.userId) : '',
        },
      })
    },
    refreshToken: (payload: RefreshTokenPayload): Promise<RefreshTokenResponse> => {
      return api<RefreshTokenResponse>('/Account/RefreshToken', {
        method: 'POST',
        body: payload,
      })
    },
    register: (credentials: RegisterCredentials): Promise<AuthResponse> => {
      return api<AuthResponse>('/Account/Register', {
        method: 'POST',
        body: {
          fullName: credentials.fullName,
          email: credentials.email,
          countryCode: credentials.countryCode,
          phoneNumber: credentials.phoneNumber || credentials.phone,
          password: credentials.password,
        },
      })
    },
    forgotPassword: (payload: ForgotPasswordPayload | string): Promise<ForgotPasswordResponse> => {
      const email = typeof payload === 'string' ? payload : payload.email
      return api<ForgotPasswordResponse>('/Account/ForgotPassword', {
        method: 'POST',
        body: { email },
      })
    },
    resetPassword: (payload: ResetPasswordPayload): Promise<ResetPasswordResponse> => {
      return api<ResetPasswordResponse>('/Account/ResetPassword', {
        method: 'POST',
        body: {
          email: payload.email,
          token: payload.token,
          newPassword: payload.newPassword,
        },
      })
    },
  }
}
