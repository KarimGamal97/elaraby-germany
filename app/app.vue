<script setup lang="ts">
/**
 * App root component.
 * Sets html[lang] and html[dir] attributes for i18n/RTL support.
 */
interface LocaleObject {
  code: string
  iso?: string
  dir?: 'ltr' | 'rtl' | string
}

const { locale, locales } = useI18n()
const { fetchLayout } = useLayoutData()

// Fetch layout data at root level for SSR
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
  htmlAttrs: {
    lang: htmlLang,
    dir: htmlDir,
  },
})

</script>

<template>
  <NuxtLayout>
    <NuxtPage />
  </NuxtLayout>
</template>
