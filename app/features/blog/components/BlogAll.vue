<script setup lang="ts">
import { ref, computed } from 'vue'
import type { BlogHeader, BlogPagination, BlogCategoryItem } from '~/features/blog/types/blog.types'
import BlogGridCard from '~/components/ui/BlogGridCard.vue'

interface Props {
  data?: BlogHeader | null
  categories?: BlogCategoryItem[]
  dates?: string[]
  pagination?: BlogPagination | null
  isLoading?: boolean
}

const props = defineProps<Props>()
const emit = defineEmits<{
  (e: 'changePage', page: number): void
  (e: 'filterChange', filters: { category?: string; date?: string }): void
}>()

const { locale, t } = useI18n()

const selectedCategory = ref('')
const selectedDate = ref('')
const currentPage = ref(1)

const blogs = computed(() => props.data?.blogs || [])

// Category filter options from API
const categoryOptions = computed(() => {
  const categories = props.categories || []
  return [
    { label: t('blog.category') || 'Category', value: '' },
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

// Date filter options from API
const dateOptions = computed(() => {
  const dates = props.dates || []
  return [
    { label: t('blog.date') || 'Date', value: '' },
    ...dates.map(d => ({ 
      label: formatDateLabel(d), 
      value: d 
    })),
  ]
})

// Total Pages from API
const totalPages = computed(() => {
  return props.pagination?.totalPages || 1
})

function handlePageChange(page: number) {
  currentPage.value = page
  emit('changePage', page)
  if (typeof window !== 'undefined') {
    window.scrollTo({ top: 0, behavior: 'smooth' })
  }
}

function handleFilterChange() {
  currentPage.value = 1
  emit('filterChange', {
    category: selectedCategory.value || undefined,
    date: selectedDate.value || undefined,
  })
}
</script>

<template>
  <UISection class="bg-white">
    <UIContainer class="flex flex-col gap-8">
      
      <!-- Header with Title, Description, and Filters -->
      <div class="flex flex-col md:flex-row md:items-end md:justify-between gap-6 border-b border-slate-100 pb-8">
        <!-- Title & Description -->
        <div class="flex flex-col gap-2 text-start max-w-2xl">
          <span v-if="data?.subTitle" class="text-primary text-sm font-semibold tracking-wider">
            {{ data.subTitle }}
          </span>
          <h2 class="text-[#081628] text-3xl md:text-5xl font-bold tracking-tight">
            {{ data?.title || $t('blog.allBlogs') }}
          </h2>
          <p v-if="data?.description" class="text-slate-500 text-sm md:text-base leading-relaxed mt-1">
            {{ data.description }}
          </p>
        </div>

        <!-- Filters -->
        <div v-if="categoryOptions.length > 1 || dateOptions.length > 1" class="flex flex-col gap-1.5 text-start md:items-start flex-shrink-0">
          <span class="text-xs font-bold text-[#081628] tracking-wide">{{ $t('blog.filterBy') }}</span>
          <div class="flex items-center gap-3">
            <UISelect 
              v-if="categoryOptions.length > 1"
              v-model="selectedCategory" 
              :options="categoryOptions" 
              :placeholder="$t('blog.category')" 
              class="w-[180px] sm:w-[220px]"
              variant="form"
              @change="handleFilterChange"
            />
            <UISelect 
              v-if="dateOptions.length > 1"
              v-model="selectedDate" 
              :options="dateOptions" 
              :placeholder="$t('blog.date')" 
              class="w-[180px] sm:w-[220px]"
              variant="form"
              @change="handleFilterChange"
            />
          </div>
        </div>
      </div>

      <!-- Grid of Blogs -->
      <div v-if="blogs.length" class="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 md:gap-8 mt-4">
        <BlogGridCard 
          v-for="(blog, index) in blogs" 
          :key="blog.id || index"
          :image="blog.image"
          :alt-image="blog.altImage"
          :category="blog.category"
          :date="blog.date"
          :title="blog.title"
          :description="blog.description"
          :button-text="blog.buttonText"
          :slug="blog.slug"
        />
      </div>

      <!-- Empty State -->
      <div v-else-if="!isLoading" class="py-16 text-center text-slate-500">
        {{ $t('blog.noArticles') }}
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
</template>
