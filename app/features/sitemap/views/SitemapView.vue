<script setup lang="ts">
import { computed, watch } from 'vue'
import { useSitemapData } from '~/composables/useSitemapData'
import { useMeta } from '~/composables/useMeta'

const { locale, t } = useI18n()
const localePath = useLocalePath()
const { sitemapData, isLoading, error, fetchSitemap } = useSitemapData()

await fetchSitemap()

const sectionsTitle = computed(() => sitemapData.value?.title || 'SiteMap')
const sectionsLinks = computed(() => sitemapData.value?.links || [])

// Use centralized SEO composable
useMeta(() => sitemapData.value?.seo, () => sectionsTitle.value)

// Refetch on locale change
watch(locale, async () => {
  try {
    await fetchSitemap(true)
  } catch (e) {
    console.error('Failed to refetch sitemap on locale change', e)
  }
})

// Helper to normalize slugs to valid routes
const formatPath = (slug?: string) => {
  if (!slug) return localePath('/')
  const trimmed = slug.trim()
  if (trimmed.toLowerCase() === 'home' || trimmed === '/') {
    return localePath('/')
  }
  const cleanPath = trimmed.startsWith('/') ? trimmed : `/${trimmed}`
  return localePath(cleanPath)
}
</script>

<template>
  <div class="w-full bg-white min-h-[70vh] pt-8 md:pt-12 pb-16 md:pb-24 text-start">
    <UIContainer class="max-w-5xl mx-auto">
      
      <!-- Breadcrumb -->
      <nav aria-label="Breadcrumb" class="mb-6 md:mb-8">
        <ol class="inline-flex items-center gap-2 text-sm text-gray-500">
          <li class="inline-flex items-center">
            <NuxtLink 
              :to="localePath('/')" 
              class="inline-flex items-center gap-1.5 hover:text-primary transition-colors text-gray-600"
            >
              <svg class="w-4 h-4" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
                <path d="m3 9 9-7 9 7v11a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2z"/>
                <polyline points="9 22 9 12 15 12 15 22"/>
              </svg>
              <span>{{ t('nav.home') || 'Home' }}</span>
            </NuxtLink>
          </li>
          <li>
            <svg class="w-3.5 h-3.5 text-gray-400 rtl:rotate-180" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
              <polyline points="9 18 15 12 9 6"/>
            </svg>
          </li>
          <li class="inline-flex items-center gap-1.5 text-gray-400 font-medium">
            <svg class="w-4 h-4" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
              <polygon points="3 6 9 3 15 6 21 3 21 18 15 21 9 18 3 21" />
              <line x1="9" y1="3" x2="9" y2="18" />
              <line x1="15" y1="6" x2="15" y2="21" />
            </svg>
            <span>{{ sectionsTitle }}</span>
          </li>
        </ol>
      </nav>

      <!-- Main Title -->
      <h1 class="text-4xl md:text-5xl font-extrabold text-[#081628] mb-8 md:mb-10 tracking-tight">
        {{ sectionsTitle }}
      </h1>

      <!-- Loading State -->
      <div v-if="isLoading" class="space-y-4 py-8 animate-pulse">
        <div class="h-5 bg-gray-200 rounded w-1/4"></div>
        <div class="h-4 bg-gray-100 rounded w-1/3 ms-6"></div>
        <div class="h-4 bg-gray-100 rounded w-1/2 ms-6"></div>
        <div class="h-5 bg-gray-200 rounded w-1/5 mt-6"></div>
        <div class="h-4 bg-gray-100 rounded w-2/5 ms-6"></div>
      </div>

      <!-- Error State -->
      <div v-else-if="error" class="py-8">
        <p class="text-red-600 mb-3">{{ t('state.error') || 'Something went wrong' }}</p>
        <button
          class="px-4 py-2 bg-primary text-white text-sm rounded-md hover:opacity-90 transition-opacity"
          @click="fetchSitemap(true)"
        >
          Try Again
        </button>
      </div>

      <!-- Sitemap Tree List -->
      <ul v-else-if="sectionsLinks && sectionsLinks.length" class="list-disc list-inside space-y-4 text-start">
        <li 
          v-for="(link, linkIndex) in sectionsLinks" 
          :key="linkIndex" 
          class="text-gray-800 text-base md:text-lg font-medium"
        >
          <NuxtLink 
            :to="formatPath(link.slug)" 
            class="text-gray-800 hover:text-primary hover:underline transition-colors"
          >
            {{ link.text }}
          </NuxtLink>

          <!-- Nested Sub-links (e.g. Services, Blogs, etc.) -->
          <ul 
            v-if="link.list && link.list.length" 
            class="list-disc list-inside ms-6 md:ms-8 mt-2.5 space-y-2.5"
          >
            <li 
              v-for="(subLink, subIndex) in link.list" 
              :key="subIndex" 
              class="text-gray-600 text-sm md:text-base font-normal"
            >
              <NuxtLink 
                :to="formatPath(subLink.slug)" 
                class="text-gray-600 hover:text-primary hover:underline transition-colors"
              >
                {{ subLink.text }}
              </NuxtLink>
            </li>
          </ul>
        </li>
      </ul>

      <!-- Empty State -->
      <div v-else class="text-gray-500 py-8">
        No links available.
      </div>

    </UIContainer>
  </div>
</template>
