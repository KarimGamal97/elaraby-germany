<script setup lang="ts">
import { ref, onMounted } from 'vue'
import { ICONS } from '~/constants/assets'

const localePath = useLocalePath()
const showBanner = ref(false)
const acceptedTerms = ref(true)

// Nuxt built-in reactive cookie
const cookieConsent = useCookie<'accepted' | 'rejected' | null>('cookie_consent', {
  maxAge: 60 * 60 * 24 * 365,
  sameSite: 'lax',
  path: '/'
})

onMounted(() => {
  // Show banner only if no consent decision was made yet
  if (!cookieConsent.value) {
    setTimeout(() => {
      showBanner.value = true
    }, 800)
  }
})
// Accept Cookies
const acceptCookies = () => {
  cookieConsent.value = 'accepted'
  showBanner.value = false
}
// Close
const closeBanner = () => {
  cookieConsent.value = 'rejected'
  showBanner.value = false
}
</script>


<template>
  <Transition
    enter-active-class="transition duration-300 ease-out"
    enter-from-class="transform translate-y-8 opacity-0"
    enter-to-class="transform translate-y-0 opacity-100"
    leave-active-class="transition duration-200 ease-in"
    leave-from-class="transform translate-y-0 opacity-100"
    leave-to-class="transform translate-y-8 opacity-0"
  >
    <div 
      v-if="showBanner" 
      class="fixed bottom-6 start-6 end-6 md:end-auto md:max-w-[480px] bg-white rounded-[16px] shadow-[0_8px_30px_rgb(0,0,0,0.12)] border border-slate-100 z-50 overflow-hidden text-start"
    >
      <!-- Top Section: Icon, Text & Close Button -->
      <div class="flex items-start gap-3 p-4 md:p-5 relative">
        
        <!-- Cookie Icon Box -->
        <div class="w-10 h-10 bg-[#0055B81A] rounded-xl flex items-center justify-center flex-shrink-0">
          <!-- Custom Cookie SVG Icon -->
          <img :src="ICONS.cookie" alt="Cookie Icon" class="w-6 h-6 object-contain" />
        </div>

        <!-- Text Block -->
        <div class="flex-grow text-start pe-6">
          <h3 class="text-[#081628] text-sm font-medium leading-snug">
            {{ $t('cookie.title') }}
          </h3>
          <p class="text-text-muted text-[12px] leading-relaxed mt-1">
            {{ $t('cookie.description') }}
          </p>
        </div>

        <!-- Close Button (X) -->
        <button 
          @click="closeBanner" 
          class="absolute top-4 end-4 text-slate-400 hover:text-slate-600 transition-colors p-1 cursor-pointer"
          aria-label="Close privacy notice"
        >
       <img :src="ICONS.close" alt="Close" class="w-3.5 h-3.5 object-contain" />
        </button>

      </div>

      <!-- Divider -->
      <hr class="border-slate-100" />

      <!-- Bottom Action Row -->
      <div class="flex flex-col sm:flex-row sm:items-center justify-between gap-3 p-4 md:p-5 bg-slate-50/50">
        
        <!-- Left Side: Checkbox Accept terms -->
        <label class="flex items-center gap-2.5 cursor-pointer text-slate-700 text-[12px] select-none">
          <input 
            type="checkbox" 
            v-model="acceptedTerms" 
            class="w-3.5 h-3.5 rounded text-primary border-slate-300 focus:ring-primary cursor-pointer"
          />
          <i18n-t keypath="cookie.acceptTerms" tag="span">
            <template #link>
              <NuxtLink 
                :to="localePath('/terms-of-use')" 
                class="text-primary hover:underline underline-offset-2 font-normal"
              >
                {{ $t('cookie.termsLinkText') }}
              </NuxtLink>
            </template>
          </i18n-t>
        </label>

        <!-- Right Side: Buttons -->
        <div class="flex items-center gap-2.5 w-full sm:w-auto justify-end">
          <NuxtLink 
            :to="localePath('/cookie-policy')"
            @click="closeBanner"
            class="px-4 py-2 text-xs font-normal rounded-lg border border-slate-200 text-text-default hover:bg-slate-50 transition-colors text-center w-full sm:w-auto cursor-pointer"
          >
            {{ $t('cookie.viewDetails') }}
          </NuxtLink>
          <button 
            @click="acceptCookies" 
            class="px-5 py-2 text-xs font-normal rounded-lg bg-primary text-white hover:bg-primary-hover transition-colors text-center w-full sm:w-auto cursor-pointer"
          >
            {{ $t('cookie.accept') }}
          </button>
        </div>
      </div>
    </div>
  </Transition>
</template>
