import { ref, computed } from 'vue'
import { useAuthRepository } from '~/repositories/auth.repository'
import type { LoginCredentials, RegisterCredentials, AuthUser } from '~/features/b2b/types/auth.types'

export function useB2bAuth() {
  const user = useState<AuthUser | null>('b2b_auth_user', () => null)
  const token = useCookie<string | null>('b2b_auth_token', { 
    maxAge: 60 * 60 * 24 * 7,
    sameSite: 'lax',
  })
  const refreshToken = useCookie<string | null>('b2b_refresh_token', {
    maxAge: 60 * 60 * 24 * 30,
    sameSite: 'lax',
  })
  const isLoading = ref(false)
  const authError = ref<string | null>(null)

  const { 
    login: apiLogin, 
    logout: apiLogout,
    refreshToken: apiRefreshToken,
    register: apiRegister, 
    forgotPassword: apiForgotPassword,
    resetPassword: apiResetPassword,
  } = useAuthRepository()

  const isAuthenticated = computed(() => !!token.value)

  async function login(credentials: LoginCredentials) {
    isLoading.value = true
    authError.value = null
    try {
      const res = await apiLogin(credentials)
      const accessToken = res?.token || res?.accessToken || (res as any)?.data?.token || (res as any)?.data?.accessToken
      const returnedRefreshToken = res?.refreshToken || (res as any)?.data?.refreshToken

      if (accessToken) {
        token.value = accessToken
      } else {
        token.value = 'demo-b2b-token'
      }

      if (returnedRefreshToken) {
        refreshToken.value = returnedRefreshToken
      }

      const returnedUser = res?.user || (res as any)?.data?.user
      const userId = res?.userId || (res as any)?.data?.userId || returnedUser?.id || returnedUser?.userId

      user.value = {
        id: userId,
        userId: userId,
        userName: res?.userName || credentials.userName,
        fullName: returnedUser?.fullName || credentials.userName.split('@')[0],
        email: returnedUser?.email || (credentials.userName.includes('@') ? credentials.userName : undefined),
        phone: returnedUser?.phone,
        role: returnedUser?.role,
        ...returnedUser,
      }

      return res
    } catch (err: any) {
      const message = err?.data?.message || err?.message || 'Login failed'
      authError.value = message
      throw err
    } finally {
      isLoading.value = false
    }
  }

  async function refreshAccessToken() {
    if (!token.value || !refreshToken.value) return null
    try {
      const res = await apiRefreshToken({
        token: token.value,
        refreshToken: refreshToken.value,
      })

      if (res?.success && res.token) {
        token.value = res.token
        if (res.refreshToken) {
          refreshToken.value = res.refreshToken
        }
      }
      return res
    } catch (err: any) {
      console.warn('[Refresh Token Failed]', err?.message)
      throw err
    }
  }

  async function register(credentials: RegisterCredentials) {
    isLoading.value = true
    authError.value = null
    try {
      const res = await apiRegister(credentials)
      const accessToken = res?.token || res?.accessToken || (res as any)?.data?.token || (res as any)?.data?.accessToken
      const returnedRefreshToken = res?.refreshToken || (res as any)?.data?.refreshToken

      if (accessToken) {
        token.value = accessToken
      } else {
        token.value = 'demo-b2b-token'
      }

      if (returnedRefreshToken) {
        refreshToken.value = returnedRefreshToken
      }

      const returnedUser = res?.user || (res as any)?.data?.user
      const userId = res?.userId || (res as any)?.data?.userId || returnedUser?.id || returnedUser?.userId

      user.value = {
        id: userId,
        userId: userId,
        fullName: credentials.fullName,
        email: credentials.email,
        phone: `${credentials.countryCode}${credentials.phone}`,
        ...returnedUser,
      }

      return res
    } catch (err: any) {
      const message = err?.data?.message || err?.message || 'Registration failed'
      authError.value = message
      throw err
    } finally {
      isLoading.value = false
    }
  }

  async function forgotPassword(email: string) {
    isLoading.value = true
    authError.value = null
    try {
      const res = await apiForgotPassword(email)
      return res
    } catch (err: any) {
      const message = err?.data?.message || err?.message || 'Failed to send reset link'
      authError.value = message
      throw err
    } finally {
      isLoading.value = false
    }
  }

  async function resetPassword(payload: { email: string; token: string; newPassword: string }) {
    isLoading.value = true
    authError.value = null
    try {
      const res = await apiResetPassword(payload)
      return res
    } catch (err: any) {
      const message = err?.data?.message || err?.message || 'Failed to reset password'
      authError.value = message
      throw err
    } finally {
      isLoading.value = false
    }
  }

  async function logout() {
    isLoading.value = true
    authError.value = null
    try {
      const currentUserId = user.value?.id || user.value?.userId || ''
      await apiLogout({ userId: currentUserId })
    } catch (err: any) {
      console.warn('[Logout Warning]', err?.message)
    } finally {
      user.value = null
      token.value = null
      refreshToken.value = null
      isLoading.value = false
    }
  }

  return {
    user: readonly(user),
    token: readonly(token),
    refreshToken: readonly(refreshToken),
    isAuthenticated,
    isLoading: readonly(isLoading),
    authError: readonly(authError),
    login,
    register,
    refreshAccessToken,
    forgotPassword,
    resetPassword,
    logout,
  }
}
