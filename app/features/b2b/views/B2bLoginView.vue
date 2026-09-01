<script setup lang="ts">
import { ref, reactive, computed, watch } from 'vue'
import Swal from 'sweetalert2'
import { useB2bAuth } from '~/composables/useB2bAuth'
import { useAuthPagesData } from '~/composables/useAuthPagesData'
import teamImage from '~/assets/about.png'

const { t, locale } = useI18n()
const localePath = useLocalePath()
const router = useRouter()
const { login, isLoading, authError } = useB2bAuth()
const { authPagesData, fetchAuthPages } = useAuthPagesData()

// Fetch dynamic auth page content from API
await fetchAuthPages()

// Re-fetch on language change
watch(locale, () => {
  fetchAuthPages(true)
})

const content = computed(() => authPagesData.value?.login)

useHead(() => ({
  title: `${content.value?.title || 'Login'} | ElAraby Germany`,
  meta: [
    {
      name: 'description',
      content: content.value?.subTitle || 'Login to ElAraby Germany B2B Portal to access premium home appliances catalog and wholesale solutions.',
    },
  ],
}))

const form = reactive({
  email: '',
  password: '',
  rememberMe: true,
})

const errors = reactive({
  email: '',
  password: '',
})

function validateEmail(val: string) {
  const re = /^[^\s@]+@[^\s@]+\.[^\s@]+$/
  return re.test(val)
}

function validateForm(): boolean {
  let isValid = true
  errors.email = ''
  errors.password = ''

  const emailTrimmed = form.email.trim()
  if (!emailTrimmed) {
    errors.email = t('validation.emailRequired')
    isValid = false
  } else if (!validateEmail(emailTrimmed)) {
    errors.email = t('validation.emailInvalid')
    isValid = false
  }

  if (!form.password) {
    errors.password = t('validation.passwordRequired')
    isValid = false
  } else if (form.password.length < 6) {
    errors.password = t('validation.passwordMinLength')
    isValid = false
  }

  return isValid
}

async function handleLogin() {
  if (!validateForm()) return

  try {
    await login({
      userName: form.email.trim(),
      password: form.password,
      rememberMe: form.rememberMe,
    })

    await Swal.fire({
      title: t('auth.welcomeBack'),
      text: t('auth.loginSuccessful'),
      icon: 'success',
      confirmButtonText: t('action.submit') || 'Continue',
      confirmButtonColor: '#0056b3',
      customClass: {
        popup: 'rounded-2xl',
        confirmButton: 'rounded-xl px-6 py-2.5 font-medium',
      },
    })

    router.push(localePath('/b2b-portal'))
  } catch (err: any) {
    const errorMsg = authError.value || t('auth.loginFailed')
    Swal.fire({
      title: t('auth.loginFailed'),
      text: errorMsg,
      icon: 'error',
      confirmButtonText: 'OK',
      confirmButtonColor: '#0056b3',
      customClass: {
        popup: 'rounded-2xl',
        confirmButton: 'rounded-xl px-6 py-2.5 font-medium',
      },
    })
  }
}
</script>

<template>
  <div class="bg-white min-h-[85vh] flex items-center py-10 md:py-16">
    <UIContainer class="max-w-6xl mx-auto">
      <div class="grid grid-cols-1 md:grid-cols-2 gap-8 lg:gap-16 items-stretch">
        
        <!-- Left Side: Brand Team Image Banner -->
        <div class="w-full order-1 flex flex-col">
          <div class="relative w-full h-[400px] md:h-full min-h-[460px] md:min-h-[560px] lg:min-h-[620px] rounded-3xl overflow-hidden shadow-[0_10px_35px_rgba(0,0,0,0.08)] bg-slate-100 flex-1">
            <img
              :src="content?.image || teamImage"
              :alt="content?.altImage || 'login'"
              class="absolute inset-0 w-full h-full object-cover object-center"
            />
            <div class="absolute inset-0 bg-gradient-to-t from-black/25 via-transparent to-transparent pointer-events-none"></div>
          </div>
        </div>

        <!-- Right Side: Login Form -->
        <div class="w-full flex flex-col justify-center max-w-md mx-auto md:mx-0 order-2 py-4">
          <!-- Title & Subtitle from API -->
          <div class="mb-8 text-start">
            <h1 class="text-3xl md:text-[40px] font-bold text-[#081628] tracking-tight">
              {{ content?.title }}
            </h1>
            <p v-if="content?.subTitle" class="text-sm text-gray-500 mt-2">
              {{ content?.subTitle }}
            </p>
          </div>

          <!-- Form Fields -->
          <form class="flex flex-col gap-5 text-start" @submit.prevent="handleLogin">
            
            <!-- Email Input from API -->
            <UIInput
              v-model="form.email"
              :label="content?.emailLabel"
              type="email"
              :placeholder="content?.emailPlaceholder"
              :error="errors.email"
              required
              @input="errors.email = ''"
            />

            <!-- Password Input with Toggle from API -->
            <UIInput
              v-model="form.password"
              :label="content?.passwordLabel"
              type="password"
              :placeholder="content?.passwordPlaceholder"
              :error="errors.password"
              show-password-toggle
              required
              @input="errors.password = ''"
            />

            <!-- Options Row: Remember Me & Forgot Password -->
            <div class="flex items-center justify-between text-sm pt-1">
              <label v-if="content?.rememberMeText" class="inline-flex items-center gap-2 cursor-pointer select-none text-gray-700 font-medium">
                <input
                  v-model="form.rememberMe"
                  type="checkbox"
                  class="w-4 h-4 rounded border-gray-300 text-[#0056b3] focus:ring-[#0056b3] cursor-pointer"
                />
                <span>{{ content?.rememberMeText }}</span>
              </label>

              <NuxtLink
                v-if="content?.forgotPasswordText"
                :to="localePath('/forgot-password')"
                class="text-sm font-medium text-[#0056b3] hover:underline"
              >
                {{ content?.forgotPasswordText }}
              </NuxtLink>
            </div>

            <!-- Submit Button from API -->
            <button
              type="submit"
              :disabled="isLoading"
              class="w-full h-12 mt-2 bg-[#0056b3] hover:bg-[#004085] text-white font-semibold rounded-xl transition-all duration-200 shadow-sm flex items-center justify-center gap-2 focus:outline-none focus:ring-2 focus:ring-[#0056b3]/30 disabled:opacity-60 disabled:cursor-not-allowed cursor-pointer"
            >
              <svg
                v-if="isLoading"
                class="animate-spin -ms-1 me-2 h-4 w-4 text-white"
                fill="none"
                viewBox="0 0 24 24"
              >
                <circle class="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" stroke-width="4"></circle>
                <path class="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path>
              </svg>
              <span>{{ isLoading ? (t('action.loading') || '...') : content?.submitText }}</span>
            </button>

            <!-- Bottom Redirect Link from API -->
            <div v-if="content?.footerText || content?.footerLinkText" class="text-center text-sm text-gray-600 mt-4">
              <span v-if="content?.footerText">{{ content?.footerText }}</span>
              <NuxtLink
                v-if="content?.footerLinkText"
                :to="localePath(content?.footerLinkUrl || '/signup')"
                class="text-[#0056b3] hover:underline ms-2"
              >
                {{ content?.footerLinkText }}
              </NuxtLink>
            </div>

          </form>
        </div>

      </div>
    </UIContainer>
  </div>
</template>
