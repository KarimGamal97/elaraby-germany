<script setup lang="ts">
import { ref, reactive, computed, watch } from 'vue'
import Swal from 'sweetalert2'
import { useB2bAuth } from '~/composables/useB2bAuth'
import { useAuthPagesData } from '~/composables/useAuthPagesData'
import teamImage from '~/assets/about.png'

const { t, locale } = useI18n()
const localePath = useLocalePath()
const router = useRouter()
const { forgotPassword, isLoading, authError } = useB2bAuth()
const { authPagesData, fetchAuthPages } = useAuthPagesData()

// Fetch dynamic auth page content from API
await fetchAuthPages()

// Re-fetch on language change
watch(locale, () => {
  fetchAuthPages(true)
})

const content = computed(() => authPagesData.value?.forgotPassword)

useHead(() => ({
  title: `${content.value?.title || 'Forgot Password'} | ElAraby Germany`,
  meta: [
    {
      name: 'description',
      content: content.value?.subTitle || 'Reset your password for ElAraby Germany account.',
    },
  ],
}))

const form = reactive({
  email: '',
})

const errors = reactive({
  email: '',
})

function validateEmail(val: string) {
  const re = /^[^\s@]+@[^\s@]+\.[^\s@]+$/
  return re.test(val)
}

function validateForm(): boolean {
  errors.email = ''
  const emailTrimmed = form.email.trim()

  if (!emailTrimmed) {
    errors.email = t('validation.emailRequired')
    return false
  }
  if (!validateEmail(emailTrimmed)) {
    errors.email = t('validation.emailInvalid')
    return false
  }

  return true
}

async function handleForgotPassword() {
  if (!validateForm()) return

  try {
    const res = await forgotPassword(form.email.trim())

    await Swal.fire({
      title: t('auth.resetLinkSent'),
      text: res?.message || 'If an account exists for this email, a reset link has been sent.',
      icon: 'success',
      confirmButtonText: t('action.submit') || 'OK',
      confirmButtonColor: '#0056b3',
      customClass: {
        popup: 'rounded-2xl',
        confirmButton: 'rounded-xl px-6 py-2.5 font-medium',
      },
    })

    const redirectPath = content.value?.footerLinkUrl || '/login'
    router.push(localePath(redirectPath))
  } catch (err: any) {
    const errorMsg = authError.value || 'Failed to send reset link. Please try again later.'
    Swal.fire({
      title: t('auth.resetFailed'),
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
        
        <!-- Left Side: Brand Image Banner -->
        <div class="w-full order-1 flex flex-col">
          <div class="relative w-full h-[400px] md:h-full min-h-[460px] md:min-h-[560px] lg:min-h-[620px] rounded-3xl overflow-hidden shadow-[0_10px_35px_rgba(0,0,0,0.08)] bg-slate-100 flex-1">
            <img
              :src="content?.image || teamImage"
              :alt="content?.altImage || 'forgot password'"
              class="absolute inset-0 w-full h-full object-cover object-center"
            />
            <div class="absolute inset-0 bg-gradient-to-t from-black/25 via-transparent to-transparent pointer-events-none"></div>
          </div>
        </div>

        <!-- Right Side: Forgot Password Form -->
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

          <!-- Form -->
          <form class="flex flex-col gap-5 text-start" @submit.prevent="handleForgotPassword">
            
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
                :to="localePath(content?.footerLinkUrl || '/login')"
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
