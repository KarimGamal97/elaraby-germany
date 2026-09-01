<script setup lang="ts">
import { computed, watch } from 'vue'
import { clearError } from '#app'
import { useLayoutData } from '~/composables/useLayoutData'

interface LocaleObject {
  code: string
  iso?: string
  dir?: 'ltr' | 'rtl' | string
}

interface Props {
  error: {
    url?: string
    statusCode?: number
    statusMessage?: string
    message?: string
    description?: string
  }
}

const props = defineProps<Props>()
const localePath = useLocalePath()
const { locale, locales } = useI18n()
const { fetchLayout } = useLayoutData()

// Ensure layout data is loaded on the error page
await fetchLayout()

watch(locale, () => {
  fetchLayout(true)
})

const currentLocale = computed<LocaleObject | undefined>(() => {
  const list = locales.value as unknown as LocaleObject[]
  return Array.isArray(list) ? list.find(l => typeof l === 'object' && l.code === locale.value) : undefined
})

const htmlLang = computed(() => currentLocale.value?.iso ?? 'en')
const htmlDir = computed(() => (currentLocale.value?.dir as 'ltr' | 'rtl') ?? 'ltr')

useHead({
  title: 'Page Not Found - ElAraby Germany',
  htmlAttrs: {
    lang: htmlLang,
    dir: htmlDir,
  },
})

function handleGoHome() {
  clearError({ redirect: localePath('/') })
}

function handleGoBack() {
  if (typeof window !== 'undefined') {
    window.history.back()
  }
}
</script>

<template>
  <div class="min-h-screen flex flex-col bg-white text-start">
    <!-- Header -->
    <AppHeader />

    <!-- Error Content -->
    <main class="flex-grow flex flex-col items-center justify-center text-center px-6 py-28 md:py-36 min-h-[65vh]">
      <div class="max-w-xl flex flex-col items-center">
        <!-- Status Code -->
        <h1 class="text-primary text-8xl md:text-[120px] font-bold tracking-tight leading-none mb-6">
          {{ props.error?.statusCode || 404 }}
        </h1>

        <!-- Main error description text -->
        <p class="text-slate-800 text-lg md:text-xl font-normal leading-relaxed max-w-md mb-2">
          {{ props.error?.statusCode === 404 
             ? $t('error.404.message') 
             : (props.error?.message || $t('error.generic.message'))
          }}
        </p>

        <!-- Subheading -->
        <p class="text-slate-500 text-sm md:text-base mb-8">
          {{ $t('error.subheading') }}
        </p>

        <!-- CTA Buttons -->
        <div class="flex flex-row items-center gap-4">
          <!-- Go to Homepage -->
          <button
            type="button"
            @click="handleGoHome"
            class="bg-primary hover:bg-primary/90 text-white px-6 h-[46px] rounded-xl text-sm font-semibold transition-all duration-200 cursor-pointer shadow-sm hover:shadow"
          >
            {{ $t('error.goToHome') }}
          </button>

          <!-- Go Back -->
          <button
            type="button"
            @click="handleGoBack"
            class="bg-white hover:bg-slate-50 text-slate-700 border border-slate-200 px-6 h-[46px] rounded-xl text-sm font-semibold transition-all duration-200 cursor-pointer shadow-sm hover:shadow"
          >
            {{ $t('error.goBack') }}
          </button>
        </div>
      </div>
    </main>

    <!-- Footer -->
    <AppFooter />

    <!-- Cookies -->
    <AppCookies />
  </div>
</template>