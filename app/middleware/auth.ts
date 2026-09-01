export default defineNuxtRouteMiddleware((to) => {
  const token = useCookie<string | null>('b2b_auth_token')
  const localePath = useLocalePath()

  if (!token.value) {
    return navigateTo(localePath('/login'))
  }
})
