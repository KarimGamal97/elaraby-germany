<script setup lang="ts">
import { ref, reactive, computed } from 'vue'
import { useContactRepository } from '~/repositories/contact.repository'
import type { ContactMsgItem } from '~/features/contact/types/contact.types'

interface Props {
  msg?: string | ContactMsgItem | Record<string, any> | null
}

const props = defineProps<Props>()
const { t } = useI18n()
const { sendContactMessage } = useContactRepository()

const formData = reactive({
  name: '',
  email: '',
  message: '',
})

const errors = reactive({
  name: '',
  email: '',
  message: '',
})

const isSubmitting = ref(false)
const showSuccess = ref(false)
const showError = ref(false)
const successMessageText = ref('')
const errorMessageText = ref('')

const formTitle = computed(() => {
  if (typeof props.msg === 'string' && props.msg) return props.msg
  if (props.msg && typeof props.msg === 'object' && (props.msg as any).title) return (props.msg as any).title
  return t('contact.directMessage') || 'Contact Us'
})

const formDescription = computed(() => {
  if (props.msg && typeof props.msg === 'object' && (props.msg as any).description) return (props.msg as any).description
  return t('contact.directMessageDesc') || "We're always here to assist you. Our customer support team is dedicated to addressing your inquiries."
})

const namePlaceholder = computed(() => {
  if (props.msg && typeof props.msg === 'object' && (props.msg as any).name_placeholder) {
    return (props.msg as any).name_placeholder
  }
  return t('contact.fullName') || 'Full Name'
})

const emailPlaceholder = computed(() => {
  if (props.msg && typeof props.msg === 'object' && (props.msg as any).email_placeholder) {
    return (props.msg as any).email_placeholder
  }
  return t('contact.email') || 'E-Mail'
})

const messagePlaceholder = computed(() => {
  if (props.msg && typeof props.msg === 'object' && (props.msg as any).message_placeholder) {
    return (props.msg as any).message_placeholder
  }
  return t('contact.message') || 'Message'
})

const buttonText = computed(() => {
  if (props.msg && typeof props.msg === 'object' && (props.msg as any).button_text) {
    return (props.msg as any).button_text
  }
  return t('contact.submit') || 'Send Message'
})

function validateEmail(email: string) {
  const re = /^[^\s@]+@[^\s@]+\.[^\s@]+$/
  return email.includes('@') && re.test(email)
}

async function handleSubmit() {
  errors.name = ''
  errors.email = ''
  errors.message = ''
  showSuccess.value = false
  showError.value = false

  let isValid = true

  const nameTrimmed = formData.name.trim()
  if (!nameTrimmed) {
    errors.name = t('contact.fullNameRequired') || 'Full name is required'
    isValid = false
  } else if (nameTrimmed.length < 3 || nameTrimmed.length > 50) {
    errors.name = t('contact.fullNameLength') || 'Name must be between 3 and 50 characters'
    isValid = false
  }

  const emailTrimmed = formData.email.trim()
  if (!emailTrimmed) {
    errors.email = t('contact.emailRequired') || 'Email is required'
    isValid = false
  } else if (!validateEmail(emailTrimmed)) {
    errors.email = t('contact.emailInvalid') || 'Please enter a valid email'
    isValid = false
  }

  const messageTrimmed = formData.message.trim()
  if (!messageTrimmed) {
    errors.message = t('contact.messageRequired') || 'Message is required'
    isValid = false
  } else if (messageTrimmed.length <= 5 || messageTrimmed.length > 500) {
    errors.message = t('contact.messageLength') || 'Message must be between 5 and 500 characters'
    isValid = false
  }

  if (!isValid) return

  isSubmitting.value = true

  try {
    const res = await sendContactMessage({
      fullName: formData.name.trim(),
      email: formData.email.trim(),
      message: formData.message.trim(),
    })

    if (res?.success !== false) {
      showSuccess.value = true
      successMessageText.value = res?.message || t('contact.sendSuccess') || 'Message sent successfully!'
      formData.name = ''
      formData.email = ''
      formData.message = ''
    } else {
      showError.value = true
      errorMessageText.value = res?.message || t('contact.sendError') || 'Failed to send message.'
    }
  } catch (err: any) {
    showError.value = true
    errorMessageText.value = err?.data?.message || err?.message || t('contact.sendError') || 'Failed to send message.'
  } finally {
    isSubmitting.value = false
  }
}
</script>

<template>
  <div class="flex flex-col gap-6 text-start p-6 sm:p-8 rounded-3xl bg-white border border-slate-100 shadow-[0_4px_25px_rgba(0,0,0,0.04)]">
    <!-- Form Heading -->
    <div class="flex flex-col gap-2">
      <h2 class="text-2xl sm:text-3xl font-bold text-[#081628] tracking-tight">
        {{ formTitle }}
      </h2>
      <p class="text-sm sm:text-base text-slate-500 leading-relaxed">
        {{ formDescription }}
      </p>
    </div>

    <!-- Success Feedback Banner -->
    <div
      v-if="showSuccess"
      class="p-4 rounded-xl bg-emerald-50 border border-emerald-200 text-emerald-800 text-sm flex items-start gap-3"
    >
      <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" stroke-width="1.5" stroke="currentColor" class="w-5 h-5 text-emerald-600 shrink-0 mt-0.5">
        <path stroke-linecap="round" stroke-linejoin="round" d="M9 12.75 11.25 15 15 9.75M21 12a9 9 0 1 1-18 0 9 9 0 0 1 18 0Z" />
      </svg>
      <div>
        <p class="font-bold">{{ $t('state.success') || 'Success!' }}</p>
        <p class="text-emerald-700/90 mt-0.5">{{ successMessageText }}</p>
      </div>
    </div>

    <!-- Error Feedback Banner -->
    <div
      v-if="showError"
      class="p-4 rounded-xl bg-red-50 border border-red-200 text-red-800 text-sm flex items-start gap-3"
    >
      <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" stroke-width="1.5" stroke="currentColor" class="w-5 h-5 text-red-600 shrink-0 mt-0.5">
        <path stroke-linecap="round" stroke-linejoin="round" d="M12 9v3.75m9-.75a9 9 0 11-18 0 9 9 0 0118 0zm-9 3.75h.008v.008H12v-.008z" />
      </svg>
      <div>
        <p class="font-bold">{{ $t('state.error') || 'Error' }}</p>
        <p class="text-red-700/90 mt-0.5">{{ errorMessageText || $t('state.error') }}</p>
      </div>
    </div>

    <form @submit.prevent="handleSubmit" class="flex flex-col gap-4">
      <!-- Full Name -->
      <div>
        <UIInput
          v-model="formData.name"
          :placeholder="namePlaceholder"
          :error="errors.name"
          :disabled="isSubmitting"
          maxlength="50"
          @input="errors.name = ''"
        />
      </div>

      <!-- Email Address -->
      <div>
        <UIInput
          v-model="formData.email"
          type="email"
          :placeholder="emailPlaceholder"
          :error="errors.email"
          :disabled="isSubmitting"
          @input="errors.email = ''"
        />
      </div>

      <!-- Message -->
      <div>
        <UITextarea
          v-model="formData.message"
          :placeholder="messagePlaceholder"
          :error="errors.message"
          :rows="6"
          :disabled="isSubmitting"
          maxlength="500"
          @input="errors.message = ''"
        />
      </div>

      <!-- Submit Button -->
      <div class="mt-2">
        <button
          type="submit"
          :disabled="isSubmitting"
          class="w-full h-12 bg-[#0056b3] hover:bg-[#004085] text-white font-semibold rounded-xl transition-all duration-200 shadow-sm flex items-center justify-center gap-2 focus:outline-none focus:ring-2 focus:ring-[#0056b3]/30 disabled:opacity-60 disabled:cursor-not-allowed cursor-pointer"
        >
          <span v-if="isSubmitting" class="w-5 h-5 border-2 border-white border-t-transparent rounded-full animate-spin"></span>
          <span>{{ isSubmitting ? ($t('contact.submitting') || 'Sending...') : buttonText }}</span>
        </button>
      </div>
    </form>
  </div>
</template>
