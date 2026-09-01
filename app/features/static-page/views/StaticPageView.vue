<script setup lang="ts">
import { computed, watch } from 'vue'
import { useStaticPageData } from '../composables/useStaticPageData'

interface Props {
  slug?: string
}

const props = defineProps<Props>()
const route = useRoute()
const { locale } = useI18n()
const { staticPageData, isLoading, fetchStaticPage } = useStaticPageData()

const pageSlug = computed(() => {
  if (props.slug) return props.slug
  if (route.params.slug) return route.params.slug as string
  const segments = route.path.split('/').filter(Boolean)
  // Exclude locale prefix if present
  const last = segments.pop() || ''
  return (last === 'en' || last === 'de' || last === 'ar') ? '' : last
})

await fetchStaticPage(pageSlug.value)

// Dynamic SEO
useHead(() => {
  const seo = staticPageData.value?.seo
  const scripts: Array<{ type: string; children: string }> = []

  if (seo?.breadcrumbJsonLd) {
    scripts.push({
      type: 'application/ld+json',
      children: typeof seo.breadcrumbJsonLd === 'string'
        ? seo.breadcrumbJsonLd
        : JSON.stringify(seo.breadcrumbJsonLd),
    })
  }

  if (seo?.faqJsonLd) {
    scripts.push({
      type: 'application/ld+json',
      children: typeof seo.faqJsonLd === 'string'
        ? seo.faqJsonLd
        : JSON.stringify(seo.faqJsonLd),
    })
  }

  if (seo?.articleJsonLd) {
    scripts.push({
      type: 'application/ld+json',
      children: typeof seo.articleJsonLd === 'string'
        ? seo.articleJsonLd
        : JSON.stringify(seo.articleJsonLd),
    })
  }

  const metaList: Array<{ name: string; content: string }> = []
  if (seo?.metaDescription || staticPageData.value?.description) {
    metaList.push({
      name: 'description',
      content: seo?.metaDescription || staticPageData.value?.description || '',
    })
  }
  if (seo?.metaKeywords) {
    metaList.push({ name: 'keywords', content: seo.metaKeywords })
  }

  return {
    title: seo?.metaTitle || staticPageData.value?.title || staticPageData.value?.name || 'ElAraby Germany',
    meta: metaList,
    script: scripts,
  }
})

const title = computed(() => staticPageData.value?.title || staticPageData.value?.name)
const description = computed(() => staticPageData.value?.description)
const imageSrc = computed(() => staticPageData.value?.image)
const content = computed(() => staticPageData.value?.content)

watch(pageSlug, async (newSlug) => {
  if (newSlug) {
    try {
      await fetchStaticPage(newSlug, true)
      if (typeof window !== 'undefined') {
        window.scrollTo({ top: 0, behavior: 'smooth' })
      }
    } catch (err: any) {
      showError(err)
    }
  }
})

watch(locale, async () => {
  try {
    await fetchStaticPage(pageSlug.value, true)
  } catch (err: any) {
    showError(err)
  }
})
</script>

<template>
  <div class="bg-white min-h-[60vh] text-start">
    <!-- Header / Banner -->
    <header v-if="title || description" class="w-full px-4 md:px-8 pt-16 pb-8 bg-white text-center border-b border-slate-100">
      <div class="max-w-3xl mx-auto flex flex-col items-center gap-4">
        <h1 v-if="title" class="text-slate-900 text-3xl md:text-[44px] font-bold tracking-tight">
          {{ title }}
        </h1>
        <p v-if="description" class="text-slate-500 text-sm md:text-base max-w-2xl leading-relaxed font-normal">
          {{ description }}
        </p>
      </div>
    </header>

    <!-- Content Section -->
    <UISection>
      <UIContainer class="max-w-4xl mx-auto">
        <!-- Optional Image Banner -->
        <div v-if="imageSrc" class="w-full h-[320px] md:h-[420px] rounded-2xl overflow-hidden shadow-card mb-8">
          <img 
            :src="imageSrc" 
            :alt="title || 'Banner'" 
            class="w-full h-full object-cover object-center"
          />
        </div>

        <!-- Rich HTML Content from Backend API -->
        <div
          v-if="content"
          class="static-page-content text-start"
          v-html="content"
        />

        <!-- Loading State -->
        <div v-else-if="isLoading" class="flex flex-col items-center justify-center py-20 gap-4">
          <div class="w-10 h-10 border-4 border-primary border-t-transparent rounded-full animate-spin"></div>
        </div>
      </UIContainer>
    </UISection>
  </div>
</template>

<style scoped>
.static-page-content :deep(h1),
.static-page-content :deep(h2),
.static-page-content :deep(h3),
.static-page-content :deep(h4) {
  color: #081628;
  font-weight: 700;
  margin-top: 2rem;
  margin-bottom: 0.75rem;
}

.static-page-content :deep(h1) { font-size: 2rem; }
.static-page-content :deep(h2) { font-size: 1.5rem; }
.static-page-content :deep(h3) { font-size: 1.25rem; }
.static-page-content :deep(h4) { font-size: 1.1rem; }

.static-page-content :deep(p) {
  font-size: 0.95rem;
  color: #64748b;
  line-height: 1.75;
  margin-bottom: 1.25rem;
}

.static-page-content :deep(ul),
.static-page-content :deep(ol) {
  padding-inline-start: 1.5rem;
  margin-bottom: 1.5rem;
  color: #64748b;
  font-size: 0.95rem;
  line-height: 1.7;
}

.static-page-content :deep(ul) { list-style-type: disc; }
.static-page-content :deep(ol) { list-style-type: decimal; }

.static-page-content :deep(li) {
  margin-bottom: 0.5rem;
}

.static-page-content :deep(a) {
  color: var(--primary, #0056b3);
  text-decoration: none;
  font-weight: 500;
}

.static-page-content :deep(a:hover) {
  text-decoration: underline;
}
</style>
