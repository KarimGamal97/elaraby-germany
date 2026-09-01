<script setup lang="ts">
import { ref, reactive, computed, onMounted } from 'vue'
import Swal from 'sweetalert2'
import { useB2bAuth } from '~/composables/useB2bAuth'
import teamImage from '~/assets/about.png'

const { t } = useI18n()
const route = useRoute()
const router = useRouter()
const localePath = useLocalePath()
const { resetPassword, isLoading, authError } = useB2bAuth()

useHead({
  title: 'Reset Password | ElAraby Germany',
  meta: [
    {
      name: 'description',
      content: 'Reset your ElAraby Germany account password securely.',
    },
  ],
})

const form = reactive({
  email: '',
  token: '',
  newPassword: '',
  confirmPassword: '',
})

const errors = reactive({
  email: '',
  token: '',
  newPassword: '',
  confirmPassword: '',
})

onMounted(() => {
  if (route.query.email) {
    form.email = String(route.query.email)
  }
  if (route.query.token) {
    form.token = String(route.query.token)
  }
})

function validateEmail(val: string) {
  const re = /^[^\s@]+@[^\s@]+\.[^\s@]+$/
  return re.test(val)
}

function validateForm(): boolean {
  let isValid = true
  errors.email = ''
  errors.token = ''
  errors.newPassword = ''
  errors.confirmPassword = ''

  const emailTrimmed = form.email.trim()
  if (!emailTrimmed) {
    errors.email = t('validation.emailRequired')
    isValid = false
  } else if (!validateEmail(emailTrimmed)) {
    errors.email = t('validation.emailInvalid')
    isValid = false
  }

  if (!form.token.trim()) {
    errors.token = t('validation.tokenRequired')
    isValid = false
  }

  if (!form.newPassword) {
    errors.newPassword = t('validation.passwordRequired')
    isValid = false
  } else if (form.newPassword.length < 6) {
    errors.newPassword = t('validation.passwordMinLength')
    isValid = false
  }

  if (!form.confirmPassword) {
    errors.confirmPassword = t('validation.passwordRequired')
    isValid = false
  } else if (form.newPassword !== form.confirmPassword) {
    errors.confirmPassword = t('validation.passwordsDoNotMatch')
    isValid = false
  }

  return isValid
}

async function handleResetPassword() {
  if (!validateForm()) return

  try {
    const res = await resetPassword({
      email: form.email.trim(),
      token: form.token.trim(),
      newPassword: form.newPassword,
    })

    await Swal.fire({
      title: t('auth.passwordResetSuccess'),
      text: res?.message || t('auth.passwordResetSuccessMsg'),
      icon: 'success',
      confirmButtonText: t('action.submit') || 'OK',
      confirmButtonColor: '#0056b3',
      customClass: {
        popup: 'rounded-2xl',
        confirmButton: 'rounded-xl px-6 py-2.5 font-medium',
      },
    })

    router.push(localePath('/login'))
  } catch (err: any) {
    const errorMsg = authError.value || t('auth.resetFailed')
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
              :src="teamImage"
              alt="reset password"
              class="absolute inset-0 w-full h-full object-cover object-center"
            />
            <div class="absolute inset-0 bg-gradient-to-t from-black/25 via-transparent to-transparent pointer-events-none"></div>
          </div>
        </div>

        <!-- Right Side: Reset Password Form -->
        <div class="w-full flex flex-col justify-center max-w-md mx-auto md:mx-0 order-2 py-4">
          <!-- Title & Subtitle -->
          <div class="mb-8 text-start">
            <h1 class="text-3xl md:text-[40px] font-bold text-[#081628] tracking-tight">
              Reset Password
            </h1>
            <p class="text-sm text-gray-500 mt-2">
              Enter your new password below to reset your account credentials.
            </p>
          </div>

          <!-- Form Fields -->
          <form class="flex flex-col gap-4 text-start" @submit.prevent="handleResetPassword">
            
            <!-- Email Input -->
            <UIInput
              v-model="form.email"
              label="Email"
              type="email"
              placeholder="info@example.com"
              :error="errors.email"
              required
              @input="errors.email = ''"
            />

            <!-- Reset Token (Hidden or shown if empty) -->
            <UIInput
              v-if="!route.query.token"
              v-model="form.token"
              label="Reset Token"
              placeholder="Enter reset token"
              :error="errors.token"
              required
              @input="errors.token = ''"
            />

            <!-- New Password Input -->
            <UIInput
              v-model="form.newPassword"
              label="New Password"
              type="password"
              placeholder="••••••••"
              :error="errors.newPassword"
              show-password-toggle
              required
              @input="errors.newPassword = ''"
            />

            <!-- Confirm New Password Input -->
            <UIInput
              v-model="form.confirmPassword"
              label="Confirm New Password"
              type="password"
              placeholder="••••••••"
              :error="errors.confirmPassword"
              show-password-toggle
              required
              @input="errors.confirmPassword = ''"
            />

            <!-- Submit Button -->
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
              <span>{{ isLoading ? 'Resetting Password...' : 'Reset Password' }}</span>
            </button>

            <!-- Bottom Redirect Link -->
            <div class="text-center text-sm text-gray-600 mt-4">
              <span>Remembered your password? </span>
              <NuxtLink
                :to="localePath('/login')"
                class="text-[#0056b3] font-semibold hover:underline"
              >
                Login now
              </NuxtLink>
            </div>

          </form>
        </div>

      </div>
    </UIContainer>
  </div>
</template>
