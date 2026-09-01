<script setup lang="ts">
import { ref, computed, watch, onMounted, onUnmounted } from 'vue'
import { useNewsDetailData } from '../composables/useNewsDetailData'
import NewsGridSlider from '../components/NewsGridSlider.vue'
import backArrowIcon from '@/assets/back-arrow.svg'

interface Props {
  slug?: string
}

const props = defineProps<Props>()
const route = useRoute()
const { locale } = useI18n()
const localePath = useLocalePath()

const articleSlug = computed(() => (props.slug || (route.params.slug as string) || ''))
const { newsDetailData, isLoading, fetchNewsDetail } = useNewsDetailData()

await fetchNewsDetail(articleSlug.value)

// SEO
useHead(() => {
  const seo = newsDetailData.value?.seo
  const scripts: Array<{ type: string; children: string }> = []

  if (seo?.breadcrumbJsonLd) {
    scripts.push({
      type: 'application/ld+json',
      children: typeof seo.breadcrumbJsonLd === 'string'
        ? seo.breadcrumbJsonLd
        : JSON.stringify(seo.breadcrumbJsonLd),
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
  if (seo?.metaDescription || newsDetailData.value?.description) {
    metaList.push({ 
      name: 'description', 
      content: seo?.metaDescription || newsDetailData.value?.description || '',
    })
  }
  if (seo?.metaKeywords) {
    metaList.push({ name: 'keywords', content: seo.metaKeywords })
  }

  return {
    title: seo?.metaTitle || newsDetailData.value?.title || 'News Detail',
    meta: metaList,
    script: scripts,
  }
})

// Article fields
const title = computed(() => newsDetailData.value?.title)
const description = computed(() => newsDetailData.value?.description)
const imageSrc = computed(() => newsDetailData.value?.image)
const altImage = computed(() => newsDetailData.value?.altImage || newsDetailData.value?.title)
const category = computed(() => newsDetailData.value?.category)
const sections = computed(() => newsDetailData.value?.sections || [])
const tableOfContent = computed(() => newsDetailData.value?.tableOfContent || [])
const relatedNews = computed(() => newsDetailData.value?.relatedNews || [])

const formattedDate = computed(() => {
  if (!newsDetailData.value?.date) return ''
  try {
    const d = new Date(newsDetailData.value.date)
    if (isNaN(d.getTime())) return newsDetailData.value.date
    return d.toLocaleDateString('en-US', {
      month: 'long',
      day: 'numeric',
      year: 'numeric',
    })
  } catch {
    return newsDetailData.value.date
  }
})

// Active TOC Anchor
const activeSection = ref('')

function scrollToAnchor(anchor?: string) {
  if (!anchor || typeof document === 'undefined') return
  activeSection.value = anchor
  const el = document.getElementById(anchor)
  if (el) {
    el.scrollIntoView({ behavior: 'smooth' })
  }
}

watch(articleSlug, (newSlug) => {
  if (newSlug) {
    fetchNewsDetail(newSlug, true)
    if (typeof window !== 'undefined') {
      window.scrollTo({ top: 0, behavior: 'smooth' })
    }
  }
})

watch(locale, () => {
  fetchNewsDetail(articleSlug.value, true)
})
</script>

<template>
  <div v-if="newsDetailData" class="w-full bg-white text-start">
    <UISection>
      <UIContainer>
        
        <!-- Back Link -->
        <NuxtLink 
          :to="localePath('/news')" 
          class="inline-flex items-center gap-2 text-sm text-[#081628] hover:text-primary transition-colors mb-8 font-semibold"
        >
          <img :src="backArrowIcon" alt="Back" class="w-4 h-4 rtl:rotate-180 flex-shrink-0" />
          <span>{{ $t('news.backToMediaCentre') }}</span>
        </NuxtLink>

        <!-- Main Featured Hero Image Banner -->
        <div v-if="imageSrc" class="w-full h-[320px] md:h-[460px] rounded-2xl overflow-hidden shadow-card mb-8">
          <img 
            :src="imageSrc" 
            :alt="altImage" 
            class="w-full h-full object-cover object-center"
          />
        </div>

        <!-- Content + TOC Grid -->
        <div class="grid grid-cols-1 lg:grid-cols-[1fr_280px] gap-10 lg:gap-16">
          
          <!-- Article Content -->
          <article class="flex flex-col text-start">
            <!-- Category Badge -->
            <span 
              v-if="category"
              class="inline-block border border-slate-200 text-slate-600 text-xs font-semibold px-3 py-1.5 rounded-md mb-4 w-fit uppercase tracking-wider"
            >
              {{ category }}
            </span>

            <!-- Title -->
            <h1 v-if="title" class="text-[#081628] text-3xl md:text-4xl font-bold tracking-tight leading-snug mb-4">
              {{ title }}
            </h1>

            <!-- Description lead paragraph -->
            <p v-if="description" class="text-slate-600 text-base md:text-lg leading-relaxed mb-6">
              {{ description }}
            </p>

            <!-- Date Row -->
            <div v-if="formattedDate" class="pb-6 border-b border-slate-100 mb-8">
              <span class="text-slate-500 text-sm font-medium">
                {{ formattedDate }}
              </span>
            </div>

            <!-- Article Body Sections -->
            <div v-if="sections.length" class="flex flex-col gap-10 text-start">
              <div 
                v-for="section in sections" 
                :key="section.id || section.anchor"
                :id="section.anchor || undefined"
                class="flex flex-col gap-4 scroll-mt-28"
              >
                <h2 v-if="section.title" class="text-[#081628] text-xl md:text-2xl font-bold tracking-tight">
                  {{ section.title }}
                </h2>

                <div v-if="section.image" class="w-full rounded-2xl overflow-hidden shadow-sm my-2">
                  <img 
                    :src="section.image" 
                    :alt="section.altImage || section.title || ''"
                    class="w-full object-cover max-h-[420px]"
                  />
                </div>

                <p v-if="section.body" class="text-slate-600 text-sm md:text-base leading-relaxed whitespace-pre-line">
                  {{ section.body }}
                </p>
              </div>
            </div>
          </article>

          <!-- Right Column: Sticky Table of Contents -->
          <aside v-if="tableOfContent.length" class="hidden lg:block">
            <div class="sticky top-28 bg-[#F6F8FC] border border-slate-100 rounded-2xl p-6 text-start">
              <h3 class="text-[#081628] text-base font-bold mb-4">
                {{ $t('news.tableOfContents') }}
              </h3>
              <ul class="flex flex-col gap-1">
                <li 
                  v-for="(item, idx) in tableOfContent" 
                  :key="idx"
                  class="flex items-stretch"
                >
                  <div 
                    class="w-[3px] me-3 rounded-full transition-colors"
                    :class="activeSection === item.anchor ? 'bg-primary' : 'bg-transparent'"
                  />
                  <button 
                    type="button"
                    class="py-2 text-xs text-start transition-colors cursor-pointer"
                    :class="activeSection === item.anchor ? 'text-primary font-semibold' : 'text-slate-500 hover:text-[#081628]'"
                    @click="scrollToAnchor(item.anchor)"
                  >
                    {{ item.title }}
                  </button>
                </li>
              </ul>
            </div>
          </aside>

        </div>

      </UIContainer>
    </UISection>

    <!-- Related News Section -->
    <UISection v-if="relatedNews.length" class="bg-[#F6F8FC]">
      <UIContainer class="flex flex-col gap-8 text-start">
        <h2 class="text-[#081628] text-3xl md:text-4xl font-bold tracking-tight">
          {{ $t('news.relatedNews') }}
        </h2>
        <NewsGridSlider :slides="relatedNews" />
      </UIContainer>
    </UISection>
  </div>
</template>
