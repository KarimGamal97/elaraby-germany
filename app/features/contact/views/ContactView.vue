<script setup lang="ts">
import { computed, watch } from 'vue'
import { useContactData } from '../composables/useContactData'
import { useMeta } from '~/composables/useMeta'
import ContactInfo from '../components/ContactInfo.vue'
import ContactForm from '../components/ContactForm.vue'

const { locale, t } = useI18n()
const { contactData, isLoading, error, fetchContactData } = useContactData()

await fetchContactData()

useMeta(() => contactData.value?.seo, () => (contactData.value?.msg as any)?.title || 'Contact Us')

const phoneData = computed(() => contactData.value?.phone || null)
const emailData = computed(() => contactData.value?.email || null)
const msgData = computed(() => contactData.value?.msg || null)
const hasContactInfo = computed(() => Boolean(phoneData.value || emailData.value))

watch(locale, () => {
  fetchContactData(true)
})
</script>

<template>
  <div class="flex flex-col bg-white min-h-[70vh] py-10 md:py-16 text-start">
    <UIContainer>
      
      <!-- Loading State -->
      <div v-if="isLoading" class="grid grid-cols-1 lg:grid-cols-12 gap-8 animate-pulse py-8">
        <div class="lg:col-span-4 space-y-4">
          <div class="h-32 bg-slate-100 rounded-2xl"></div>
          <div class="h-32 bg-slate-100 rounded-2xl"></div>
        </div>
        <div class="lg:col-span-8 h-96 bg-slate-100 rounded-3xl"></div>
      </div>

      <!-- Error State -->
      <div v-else-if="error" class="py-12 text-center max-w-md mx-auto">
        <p class="text-red-600 mb-4">{{ t('state.error') || 'Failed to load contact data' }}</p>
        <button
          class="px-5 py-2.5 bg-primary text-white text-sm font-medium rounded-xl hover:bg-primary/90 transition-colors"
          @click="fetchContactData(true)"
        >
          Try Again
        </button>
      </div>

      <!-- Main Content Grid -->
      <div
        v-else
        class="grid grid-cols-1 gap-8 lg:gap-12 items-start"
        :class="hasContactInfo ? 'lg:grid-cols-12' : 'max-w-4xl mx-auto'"
      >
        <!-- Left Side: Phone & Email Cards -->
        <ContactInfo 
          v-if="hasContactInfo" 
          :phone="phoneData" 
          :email="emailData" 
          class="lg:col-span-4" 
        />

        <!-- Right Side: Contact Message Form -->
        <ContactForm 
          :msg="msgData" 
          :class="hasContactInfo ? 'lg:col-span-8' : 'w-full'" 
        />
      </div>
    </UIContainer>
  </div>
</template>
