<script setup lang="ts">
import { ref, computed, watch } from 'vue'
import { useNewsData } from '../composables/useNewsData'
import NewsCard from '../components/NewsCard.vue'

const { locale, t } = useI18n()
const { newsListData, isLoading, fetchNewsData } = useNewsData()

const currentPage = ref(1)
const selectedCategory = ref('')
const selectedDate = ref('')

await fetchNewsData({ page: currentPage.value, page_size: 6 })

// Dynamic SEO
useHead(() => {
  const seo = newsListData.value?.seo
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
  if (seo?.metaDescription) {
    metaList.push({ name: 'description', content: seo.metaDescription })
  }
  if (seo?.metaKeywords) {
    metaList.push({ name: 'keywords', content: seo.metaKeywords })
  }

  return {
    title: seo?.metaTitle || newsListData.value?.news?.title || 'Media Centre',
    meta: metaList,
    script: scripts,
  }
})

// Header details
const headerData = computed(() => newsListData.value?.news)
const subTitle = computed(() => headerData.value?.subTitle)
const title = computed(() => headerData.value?.title || 'Media Centre')
const description = computed(() => headerData.value?.description)

// News items from backend
const articles = computed(() => headerData.value?.body || [])

// Category dropdown options from backend response
const categoryOptions = computed(() => {
  const categories = newsListData.value?.categories || []
  return [
    { label: t('news.category') || 'Category', value: '' },
    ...categories.map(c => ({ 
      label: c.title || c.slug || '', 
      value: c.slug || c.title || '' 
    })),
  ]
})

// Format date for dropdown label
const formatDateLabel = (dateStr: string) => {
  try {
    const d = new Date(dateStr)
    return d.toLocaleDateString(locale.value === 'ar' ? 'ar-EG' : locale.value === 'de' ? 'de-DE' : 'en-US', {
      day: 'numeric',
      month: 'short',
      year: 'numeric',
    })
  } catch {
    return dateStr
  }
}

// Date dropdown options from backend response
const dateOptions = computed(() => {
  const dates = newsListData.value?.dates || []
  return [
    { label: t('news.date') || 'Date', value: '' },
    ...dates.map(d => ({ 
      label: formatDateLabel(d), 
      value: d 
    })),
  ]
})

// Total pages from backend pagination
const totalPages = computed(() => {
  return newsListData.value?.pagination?.totalPages || 1
})

// Handle category / date filter change
async function handleFilterChange() {
  currentPage.value = 1
  await fetchNewsData({
    page: 1,
    page_size: 6,
    category: selectedCategory.value || undefined,
    date: selectedDate.value || undefined,
  }, true)
}

// Handle pagination page change
async function handlePageChange(page: number) {
  currentPage.value = page
  await fetchNewsData({
    page,
    page_size: 6,
    category: selectedCategory.value || undefined,
    date: selectedDate.value || undefined,
  }, true)

  if (typeof window !== 'undefined') {
    window.scrollTo({ top: 0, behavior: 'smooth' })
  }
}

// Refetch on locale switch
watch(locale, () => {
  fetchNewsData({
    page: currentPage.value,
    page_size: 6,
    category: selectedCategory.value || undefined,
    date: selectedDate.value || undefined,
  }, true)
})
</script>

<template>
  <div class="w-full bg-white">
    <UISection>
      <UIContainer class="flex flex-col gap-10">
        
        <!-- Header with Title, Description, and Filters -->
        <div class="flex flex-col md:flex-row md:items-end md:justify-between gap-6 border-b border-slate-100 pb-8">
          <!-- Title & Description -->
          <div class="flex flex-col gap-2 text-start max-w-2xl">
            <span v-if="subTitle" class="text-primary text-sm font-semibold tracking-wider">
              {{ subTitle }}
            </span>
            <h1 v-if="title" class="text-[#081628] text-3xl md:text-5xl font-bold tracking-tight">
              {{ title }}
            </h1>
            <p v-if="description" class="text-slate-500 text-sm md:text-base leading-relaxed mt-1">
              {{ description }}
            </p>
          </div>

          <!-- Filters -->
          <div v-if="categoryOptions.length > 1 || dateOptions.length > 1" class="flex flex-col gap-1.5 text-start md:items-start flex-shrink-0">
            <span class="text-xs font-bold text-[#081628] tracking-wide">{{ $t('news.filterBy') }}</span>
            <div class="flex items-center gap-3">
              <UISelect 
                v-if="categoryOptions.length > 1"
                v-model="selectedCategory" 
                :options="categoryOptions" 
                :placeholder="$t('news.category')" 
                class="w-[180px] sm:w-[220px]"
                variant="form"
                @change="handleFilterChange"
              />
              <UISelect 
                v-if="dateOptions.length > 1"
                v-model="selectedDate" 
                :options="dateOptions" 
                :placeholder="$t('news.date')" 
                class="w-[180px] sm:w-[220px]"
                variant="form"
                @change="handleFilterChange"
              />
            </div>
          </div>
        </div>

        <!-- News Cards Grid (3 Columns) -->
        <div v-if="articles.length" class="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 md:gap-8">
          <NewsCard 
            v-for="(article, index) in articles" 
            :key="article.id || index"
            :image="article.image"
            :alt-image="article.altImage"
            :category="article.category"
            :date="article.date"
            :title="article.title"
            :description="article.description"
            :button-text="article.buttonText"
            :slug="article.slug"
          />
        </div>

        <!-- Empty State -->
        <div v-else-if="!isLoading" class="py-16 text-center text-slate-500">
          {{ $t('news.noArticles') }}
        </div>

        <!-- Pagination Section -->
        <div v-if="totalPages > 1" class="mt-8 flex justify-center">
          <UIPagination 
            :current-page="currentPage" 
            :total-pages="totalPages" 
            @change-page="handlePageChange"
          />
        </div>

      </UIContainer>
    </UISection>
  </div>
</template>
