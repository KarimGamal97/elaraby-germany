<script setup lang="ts">
import { ref, reactive, computed, watch, onMounted } from 'vue'
import { useB2bProducts } from '../composables/useB2bProducts'
import type { B2bProductListParams } from '../types/product.types'

const { locale, t } = useI18n()
const localePath = useLocalePath()
const route = useRoute()
const router = useRouter()

const { productsData, isLoading, fetchProducts } = useB2bProducts()

// Filter states
const selectedBrandId = ref<number | null>(null)
const selectedProductTypeId = ref<number | null>(null)
const selectedConstructionTypeId = ref<number | null>(null)
const searchQuery = ref('')
const currentPage = ref(1)
const pageSize = ref(6)
const sortOrder = ref('relevance')

// Collapsible filter groups
const collapsedFilters = reactive({
  brand: false,
  construction: false,
  productType: false,
})

function buildParams(): B2bProductListParams {
  const params: B2bProductListParams = {
    page: currentPage.value,
    page_size: pageSize.value,
  }
  if (searchQuery.value.trim()) {
    params.search = searchQuery.value.trim()
  }
  if (selectedBrandId.value != null) {
    params.brandId = selectedBrandId.value
  }
  if (selectedProductTypeId.value != null) {
    params.productTypeId = selectedProductTypeId.value
  }
  if (selectedConstructionTypeId.value != null) {
    params.constructionTypeId = selectedConstructionTypeId.value
  }
  return params
}

// Initial fetch
await fetchProducts(buildParams())

// Dynamic SEO
useHead(() => {
  const seo = productsData.value?.seo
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

  return {
    title: seo?.metaTitle || 'B2B Portal - Products | ElAraby Germany',
    meta: [
      {
        name: 'description',
        content: seo?.metaDescription || 'Explore our premium B2B catalog of home appliances with official wholesale warranty and technical specs.',
      },
      ...(seo?.metaKeywords ? [{ name: 'keywords', content: seo.metaKeywords }] : []),
    ],
    script: scripts,
  }
})

// Extract data from API response
const productsList = computed(() => {
  const list = productsData.value?.products || []
  if (sortOrder.value === 'title-asc') {
    return [...list].sort((a, b) => (a.title || a.productName || '').localeCompare(b.title || b.productName || ''))
  } else if (sortOrder.value === 'title-desc') {
    return [...list].sort((a, b) => (b.title || b.productName || '').localeCompare(a.title || a.productName || ''))
  }
  return list
})

const filterBrands = computed(() => productsData.value?.filters?.brands || [])
const filterProductTypes = computed(() => productsData.value?.filters?.productTypes || [])
const filterConstructionTypes = computed(() => productsData.value?.filters?.constructionTypes || [])

const pagination = computed(() => productsData.value?.pagination || {
  page: 1,
  pageSize: 6,
  totalCount: 0,
  totalPages: 1,
})

const totalPages = computed(() => pagination.value.totalPages || 1)

// Handlers
function onBrandToggle(id: number) {
  selectedBrandId.value = selectedBrandId.value === id ? null : id
  currentPage.value = 1
  fetchProducts(buildParams(), true)
}

function onProductTypeToggle(id: number) {
  selectedProductTypeId.value = selectedProductTypeId.value === id ? null : id
  currentPage.value = 1
  fetchProducts(buildParams(), true)
}

function onConstructionTypeToggle(id: number) {
  selectedConstructionTypeId.value = selectedConstructionTypeId.value === id ? null : id
  currentPage.value = 1
  fetchProducts(buildParams(), true)
}

function handleSearch() {
  currentPage.value = 1
  fetchProducts(buildParams(), true)
}

function resetAllFilters() {
  selectedBrandId.value = null
  selectedProductTypeId.value = null
  selectedConstructionTypeId.value = null
  searchQuery.value = ''
  currentPage.value = 1
  fetchProducts(buildParams(), true)
}

function handlePageChange(page: number) {
  currentPage.value = page
  fetchProducts(buildParams(), true)
  if (typeof window !== 'undefined') {
    window.scrollTo({ top: 0, behavior: 'smooth' })
  }
}

function toggleFilterGroup(group: 'brand' | 'construction' | 'productType') {
  collapsedFilters[group] = !collapsedFilters[group]
}

// Re-fetch on language change
watch(locale, () => {
  fetchProducts(buildParams(), true)
})
</script>

<template>
  <div class="bg-white min-h-screen">
    <UISection>
      <UIContainer class="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
        
        <!-- Left Column: Filters (lg:col-span-3) -->
        <aside class="lg:col-span-3 flex flex-col gap-6 p-6 rounded-2xl border border-slate-100 bg-[#f8fafc] text-start">
          <div class="flex items-center justify-between pb-4 border-b border-slate-200/60">
            <h2 class="text-slate-900 text-lg font-bold">
              Filter
            </h2>
            <button
              v-if="selectedBrandId !== null || selectedProductTypeId !== null || selectedConstructionTypeId !== null || searchQuery"
              @click="resetAllFilters"
              class="text-xs font-semibold text-[#0055b8] hover:underline cursor-pointer"
            >
              Reset All
            </button>
          </div>

          <!-- Brand Filter -->
          <div v-if="filterBrands.length" class="flex flex-col gap-3">
            <button
              @click="toggleFilterGroup('brand')"
              class="flex items-center justify-between text-slate-800 font-semibold text-sm w-full text-start cursor-pointer"
            >
              <span>Brand</span>
              <svg
                xmlns="http://www.w3.org/2000/svg"
                fill="none"
                viewBox="0 0 24 24"
                stroke-width="2.5"
                stroke="currentColor"
                class="w-4 h-4 text-slate-400 transition-transform duration-200"
                :class="{ 'rotate-180': collapsedFilters.brand }"
              >
                <path stroke-linecap="round" stroke-linejoin="round" d="m19.5 8.25-7.5 7.5-7.5-7.5" />
              </svg>
            </button>
            <div v-show="!collapsedFilters.brand" class="flex flex-col gap-2.5 ps-1">
              <label 
                v-for="brand in filterBrands" 
                :key="brand.id" 
                class="flex items-center gap-3 text-slate-600 text-sm cursor-pointer select-none"
              >
                <input
                  type="checkbox"
                  :checked="selectedBrandId === brand.id"
                  @change="onBrandToggle(brand.id)"
                  class="w-4.5 h-4.5 border border-slate-300 rounded text-[#0055b8] focus:ring-[#0055b8]/30 transition-all cursor-pointer"
                />
                <span>{{ brand.title }}</span>
              </label>
            </div>
          </div>

          <hr v-if="filterBrands.length && (filterConstructionTypes.length || filterProductTypes.length)" class="border-slate-200/60" />

          <!-- Construction Type Filter -->
          <div v-if="filterConstructionTypes.length" class="flex flex-col gap-3">
            <button
              @click="toggleFilterGroup('construction')"
              class="flex items-center justify-between text-slate-800 font-semibold text-sm w-full text-start cursor-pointer"
            >
              <span>Construction Type</span>
              <svg
                xmlns="http://www.w3.org/2000/svg"
                fill="none"
                viewBox="0 0 24 24"
                stroke-width="2.5"
                stroke="currentColor"
                class="w-4 h-4 text-slate-400 transition-transform duration-200"
                :class="{ 'rotate-180': collapsedFilters.construction }"
              >
                <path stroke-linecap="round" stroke-linejoin="round" d="m19.5 8.25-7.5 7.5-7.5-7.5" />
              </svg>
            </button>
            <div v-show="!collapsedFilters.construction" class="flex flex-col gap-2.5 ps-1">
              <label 
                v-for="cType in filterConstructionTypes" 
                :key="cType.id" 
                class="flex items-center gap-3 text-slate-600 text-sm cursor-pointer select-none"
              >
                <input
                  type="checkbox"
                  :checked="selectedConstructionTypeId === cType.id"
                  @change="onConstructionTypeToggle(cType.id)"
                  class="w-4.5 h-4.5 border border-slate-300 rounded text-[#0055b8] focus:ring-[#0055b8]/30 transition-all cursor-pointer"
                />
                <span>{{ cType.title }}</span>
              </label>
            </div>
          </div>

          <hr v-if="filterConstructionTypes.length && filterProductTypes.length" class="border-slate-200/60" />

          <!-- Product Type Filter -->
          <div v-if="filterProductTypes.length" class="flex flex-col gap-3">
            <button
              @click="toggleFilterGroup('productType')"
              class="flex items-center justify-between text-slate-800 font-semibold text-sm w-full text-start cursor-pointer"
            >
              <span>Product Type</span>
              <svg
                xmlns="http://www.w3.org/2000/svg"
                fill="none"
                viewBox="0 0 24 24"
                stroke-width="2.5"
                stroke="currentColor"
                class="w-4 h-4 text-slate-400 transition-transform duration-200"
                :class="{ 'rotate-180': collapsedFilters.productType }"
              >
                <path stroke-linecap="round" stroke-linejoin="round" d="m19.5 8.25-7.5 7.5-7.5-7.5" />
              </svg>
            </button>
            <div v-show="!collapsedFilters.productType" class="flex flex-col gap-2.5 ps-1">
              <label 
                v-for="pType in filterProductTypes" 
                :key="pType.id" 
                class="flex items-center gap-3 text-slate-600 text-sm cursor-pointer select-none"
              >
                <input
                  type="checkbox"
                  :checked="selectedProductTypeId === pType.id"
                  @change="onProductTypeToggle(pType.id)"
                  class="w-4.5 h-4.5 border border-slate-300 rounded text-[#0055b8] focus:ring-[#0055b8]/30 transition-all cursor-pointer"
                />
                <span>{{ pType.title }}</span>
              </label>
            </div>
          </div>
        </aside>

        <!-- Right Column: Products List (lg:col-span-9) -->
        <main class="lg:col-span-9 flex flex-col gap-6 text-start">
          <!-- List Header & Search Bar -->
          <div class="flex flex-col sm:flex-row sm:items-center justify-between gap-4 pb-4 border-b border-slate-100">
            <h1 class="text-slate-900 text-2xl font-bold">
              Products List
            </h1>

            <div class="flex items-center gap-3 flex-wrap">
              <!-- Search Bar -->
              <div class="relative min-w-[200px] flex-1 sm:flex-initial">
                <input
                  v-model="searchQuery"
                  type="text"
                  placeholder="Search products..."
                  class="w-full bg-white border border-slate-200 text-slate-700 text-sm rounded-xl h-10 ps-3 pe-8 focus:outline-none focus:border-[#0055b8] transition-all"
                  @keyup.enter="handleSearch"
                />
                <button 
                  @click="handleSearch"
                  class="absolute end-2.5 top-1/2 -translate-y-1/2 text-slate-400 hover:text-[#0055b8] cursor-pointer"
                >
                  <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" stroke-width="2" stroke="currentColor" class="w-4 h-4">
                    <path stroke-linecap="round" stroke-linejoin="round" d="m21 21-5.197-5.197m0 0A7.5 7.5 0 1 0 5.196 5.196a7.5 7.5 0 0 0 10.607 10.607Z" />
                  </svg>
                </button>
              </div>

              <!-- Sort Dropdown -->
              <div class="flex items-center gap-2">
                <span class="text-slate-500 text-sm font-medium">Sort By:</span>
                <select
                  v-model="sortOrder"
                  class="bg-white border border-slate-200 text-slate-700 text-sm font-semibold rounded-xl h-10 px-3 pr-8 focus:outline-none focus:border-[#0055b8] transition-all cursor-pointer"
                >
                  <option value="relevance">Relevance</option>
                  <option value="title-asc">Title: A to Z</option>
                  <option value="title-desc">Title: Z to A</option>
                </select>
              </div>
            </div>
          </div>

          <!-- Loading State -->
          <div v-if="isLoading" class="flex flex-col gap-4">
            <div v-for="i in 3" :key="i" class="animate-pulse flex flex-col sm:flex-row gap-5 p-5 rounded-2xl bg-white border border-slate-100 shadow-sm">
              <div class="w-full sm:w-[160px] h-[160px] bg-slate-200 rounded-xl"></div>
              <div class="flex-1 flex flex-col justify-between py-1 gap-3">
                <div class="h-4 bg-slate-200 rounded w-1/4"></div>
                <div class="h-6 bg-slate-200 rounded w-3/4"></div>
                <div class="h-4 bg-slate-200 rounded w-full"></div>
                <div class="h-4 bg-slate-200 rounded w-1/5 mt-auto"></div>
              </div>
            </div>
          </div>

          <!-- Empty State -->
          <div v-else-if="productsList.length === 0" class="flex flex-col items-center justify-center py-20 bg-slate-50 rounded-2xl border border-slate-100 text-center">
            <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" stroke-width="1.2" stroke="currentColor" class="w-16 h-16 text-slate-300 mb-4">
              <path stroke-linecap="round" stroke-linejoin="round" d="m20.25 7.5-.625 10.632a2.25 2.25 0 0 1-2.247 2.118H6.622a2.25 2.25 0 0 1-2.247-2.118L3.75 7.5M10 11.25h4M3.375 7.5h17.25c.621 0 1.125-.504 1.125-1.125v-1.5c0-.621-.504-1.125-1.125-1.125H3.375c-.621 0-1.125.504-1.125 1.125v1.5c0 .621.504 1.125 1.125 1.125Z" />
            </svg>
            <p class="text-slate-500 text-lg font-semibold">No products match your criteria</p>
            <p class="text-slate-400 text-sm mt-1">Try resetting filters or adjusting your search keyword.</p>
            <button 
              @click="resetAllFilters"
              class="mt-4 px-4 py-2 bg-[#0055b8] text-white text-sm font-semibold rounded-xl hover:bg-[#004494] transition-colors cursor-pointer"
            >
              Clear Filters
            </button>
          </div>

          <!-- Products Grid / Vertical Cards -->
          <div v-else class="flex flex-col gap-4">
            <div
              v-for="product in productsList"
              :key="product.id || product.slug"
              class="flex flex-col sm:flex-row gap-5 p-5 rounded-2xl bg-white border border-slate-100 shadow-md shadow-slate-100/50 hover:shadow-lg transition-all duration-300 text-start"
            >
              <!-- Product Image Container -->
              <div class="w-full sm:w-[160px] h-[160px] bg-slate-50 rounded-xl overflow-hidden shrink-0 flex items-center justify-center p-2 relative group">
                <img 
                  v-if="product.image" 
                  :src="product.image" 
                  :alt="product.altImage || product.title || product.productName || 'Product Image'"
                  class="w-full h-full object-contain object-center group-hover:scale-105 transition-transform duration-300"
                />
                <svg v-else viewBox="0 0 24 24" class="w-16 h-16 text-[#0055B8]/40" fill="none" stroke="currentColor" stroke-width="1.5">
                  <rect x="5" y="3" width="14" height="18" rx="3" />
                  <path d="M5 9h14M8 6h1M11 6h1M14 6h1" stroke-linecap="round" />
                  <circle cx="12" cy="15" r="2" />
                </svg>
              </div>

              <!-- Product Details -->
              <div class="flex-1 flex flex-col justify-between py-1 relative">
                <!-- Top details -->
                <div class="flex flex-col gap-1.5">
                  <div class="flex items-center justify-between gap-4">
                    <span v-if="product.brand" class="text-[#0055B8] text-xs font-bold uppercase tracking-wider">
                      {{ product.brand }}
                    </span>
                    <span v-if="product.productCode" class="text-slate-400 text-xs font-semibold uppercase">
                      {{ product.productCode }}
                    </span>
                  </div>

                  <h3 class="text-slate-800 text-lg font-bold leading-snug">
                    <NuxtLink :to="localePath('/b2b-portal/' + (product.slug || product.id))" class="hover:text-[#0055B8] transition-colors">
                      {{ product.title || product.productName }}
                    </NuxtLink>
                  </h3>

                  <p v-if="product.description" class="text-slate-500 text-sm font-normal leading-relaxed line-clamp-2 mt-1">
                    {{ product.description }}
                  </p>
                </div>

                <!-- Action Button -->
                <div class="mt-4 sm:mt-0 flex justify-start">
                  <NuxtLink
                    :to="localePath('/b2b-portal/' + (product.slug || product.id))"
                    class="text-[#0055B8] hover:text-[#004494] text-sm font-semibold inline-flex items-center gap-1.5 group transition-colors"
                  >
                    <span>VIEW DETAILS</span>
                    <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" stroke-width="2.2" stroke="currentColor" class="w-3.5 h-3.5 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-transform rtl:rotate-180">
                      <path stroke-linecap="round" stroke-linejoin="round" d="m4.5 19.5 15-15m0 0H8.25m11.25 0v11.25" />
                    </svg>
                  </NuxtLink>
                </div>
              </div>
            </div>
          </div>

          <!-- Pagination Component -->
          <div v-if="totalPages > 1" class="mt-6 border-t border-slate-100 pt-4">
            <UIPagination
              :current-page="currentPage"
              :total-pages="totalPages"
              @change-page="handlePageChange"
            />
          </div>
        </main>

      </UIContainer>
    </UISection>
  </div>
</template>

<style scoped>
input[type="checkbox"] {
  border-color: #cbd5e1;
}
input[type="checkbox"]:checked {
  background-color: #0055b8;
  border-color: #0055b8;
}
</style>
