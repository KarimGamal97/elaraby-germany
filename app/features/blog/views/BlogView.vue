<script setup lang="ts">
import { ref, computed, watch } from 'vue'
import { useBlogData } from '../composables/useBlogData'
import BlogRecent from '../components/BlogRecent.vue'
import BlogAll from '../components/BlogAll.vue'

const { locale } = useI18n()
const { blogListData, isLoading, fetchBlogData } = useBlogData()

const currentPage = ref(1)
const selectedCategory = ref('')
const selectedDate = ref('')

await fetchBlogData({ page: currentPage.value, page_size: 6 })

// Dynamic SEO
useHead(() => {
  const seo = blogListData.value?.seo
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
    title: seo?.metaTitle || blogListData.value?.blog?.title || 'Blogs',
    meta: metaList,
    script: scripts,
  }
})

const featuredBlogs = computed(() => blogListData.value?.featured || [])
const mostRecentBlogs = computed(() => blogListData.value?.mostRecent || [])
const blogHeaderData = computed(() => blogListData.value?.blog || null)
const categoriesData = computed(() => blogListData.value?.categories || [])
const datesData = computed(() => blogListData.value?.dates || [])
const paginationData = computed(() => blogListData.value?.pagination || null)

function handlePageChange(page: number) {
  currentPage.value = page
  fetchBlogData({
    page,
    page_size: 6,
    category: selectedCategory.value || undefined,
    date: selectedDate.value || undefined,
  }, true)
}

function handleFilterChange(filters: { category?: string; date?: string }) {
  selectedCategory.value = filters.category || ''
  selectedDate.value = filters.date || ''
  currentPage.value = 1
  fetchBlogData({
    page: 1,
    page_size: 6,
    category: selectedCategory.value || undefined,
    date: selectedDate.value || undefined,
  }, true)
}

watch(locale, () => {
  fetchBlogData({
    page: currentPage.value,
    page_size: 6,
    category: selectedCategory.value || undefined,
    date: selectedDate.value || undefined,
  }, true)
})
</script>

<template>
  <div class="w-full bg-white">
    <!-- Featured Blogs Carousel Banner -->
    <UISection v-if="featuredBlogs.length" class="pb-0">
      <UIContainer>
        <UISlider :slides="featuredBlogs" />
      </UIContainer>
    </UISection>

    <!-- Most Recent Section -->
    <BlogRecent 
      v-if="mostRecentBlogs.length" 
      :blogs="mostRecentBlogs" 
    />

    <!-- All Blogs Section with Filters and Pagination -->
    <BlogAll 
      :data="blogHeaderData" 
      :categories="categoriesData"
      :dates="datesData"
      :pagination="paginationData" 
      :is-loading="isLoading"
      @change-page="handlePageChange"
      @filter-change="handleFilterChange"
    />
  </div>
</template>
