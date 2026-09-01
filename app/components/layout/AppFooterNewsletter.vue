<script setup lang="ts">
import { ref, computed } from 'vue'
import { useLayoutData } from '~/composables/useLayoutData'
import { useNewsletterRepository } from '~/repositories/newsletter.repository'

interface Props {
  title?: string | null
  placeholder?: string | null
  description?: string | null
}

const props = defineProps<Props>()
const { t } = useI18n()
const { layout } = useLayoutData()
const { subscribe } = useNewsletterRepository()

const email = ref('')
const isSubmitting = ref(false)
const showSuccess = ref(false)
const showError = ref(false)
const successMessage = ref('')
const errorMessage = ref('')

const newsletterTitle = computed(() => {
  return props.title || layout.value?.footer?.footer_Newsletter_Title || ''
})

const newsletterPlaceholder = computed(() => {
  return props.placeholder || layout.value?.footer?.footer_NewsLetterPlaceholder || t('newsletter.placeholder')
})

const newsletterDescription = computed(() => {
  return props.description || layout.value?.footer?.footer_Newsletter_Description || ''
})

async function handleSubscribe() {
  if (!email.value.trim()) return

  isSubmitting.value = true
  showSuccess.value = false
  showError.value = false

  try {
    const res = await subscribe(email.value.trim())
    showSuccess.value = true
    successMessage.value = res?.message || t('state.success')
    email.value = ''
  } catch (err: any) {
    showError.value = true
    errorMessage.value = err?.data?.message || err?.message || t('state.error')
  } finally {
    isSubmitting.value = false
  }
}
</script>

<template>
  <div class="flex flex-col gap-4 text-start w-full">
    <h3 v-if="newsletterTitle" class="text-white text-lg leading-snug max-w-[320px] font-semibold">
      {{ newsletterTitle }}
    </h3>
    
    <form @submit.prevent="handleSubscribe" class="flex flex-col sm:flex-row w-full gap-3 mt-2">
      <input 
        v-model="email"
        type="email" 
        :placeholder="newsletterPlaceholder" 
        class="flex-grow bg-[#00479b] border rounded-xl px-4 py-2.5 text-sm text-white placeholder-white focus:outline-none focus:border-white focus:ring-1 focus:ring-white transition-all text-start"
        required
        :disabled="isSubmitting"
      />
      <button 
        type="submit" 
        :disabled="isSubmitting"
        class="bg-white text-black font-medium hover:bg-slate-100 px-6 py-2.5 rounded-xl text-sm transition-all shadow-sm shrink-0 flex items-center justify-center gap-2 cursor-pointer disabled:opacity-75"
      >
        <span v-if="isSubmitting" class="w-4 h-4 border-2 border-primary border-t-transparent rounded-full animate-spin"></span>
        <span>{{ isSubmitting ? $t('contact.submitting') : $t('action.submit') }}</span>
      </button>
    </form>

    <!-- Feedback messages -->
    <p v-if="showSuccess" class="text-green-300 text-xs leading-relaxed font-medium">
      {{ successMessage }}
    </p>
    <p v-if="showError" class="text-red-300 text-xs leading-relaxed font-medium">
      {{ errorMessage }}
    </p>

    <p v-if="newsletterDescription" class="text-white/60 text-xs md:text-sm leading-relaxed mt-1 max-w-[360px]">
      {{ newsletterDescription }}
    </p>
  </div>
</template>
