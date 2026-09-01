<script setup lang="ts">
import { ref, computed, watch } from 'vue'
import { useB2bProductDetail } from '../composables/useB2bProductDetail'
import aboutImg from '~/assets/about.png'

const { locale } = useI18n()
const localePath = useLocalePath()
const route = useRoute()

const productSlug = computed(() => String(route.params.slug || route.params.id || ''))
const { productDetailData, isLoading, fetchProductDetail } = useB2bProductDetail()

// Fetch product details
if (productSlug.value) {
  await fetchProductDetail(productSlug.value)
}

// Watch slug and locale
watch(productSlug, (newSlug) => {
  if (newSlug) {
    fetchProductDetail(newSlug, true)
  }
})

watch(locale, () => {
  if (productSlug.value) {
    fetchProductDetail(productSlug.value, true)
  }
})

// Dynamic SEO
useHead(() => {
  const seo = productDetailData.value?.seo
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
    title: seo?.metaTitle || (productDetailData.value?.title ? `${productDetailData.value.title} | ElAraby Germany` : 'Product Details | ElAraby Germany'),
    meta: [
      {
        name: 'description',
        content: seo?.metaDescription || productDetailData.value?.shortDescription || productDetailData.value?.description || 'Product details from ElAraby Germany B2B Portal',
      },
      ...(seo?.metaKeywords ? [{ name: 'keywords', content: seo.metaKeywords }] : []),
    ],
    script: scripts,
  }
})

const product = computed(() => productDetailData.value)

// Gallery
const activeThumbnailIndex = ref(0)
const galleryImages = computed(() => {
  const list: Array<{ image: string; altImage?: string | null }> = []
  if (product.value?.mainImage) {
    list.push({ image: product.value.mainImage, altImage: product.value.altImage || product.value.title })
  }
  if (product.value?.images?.length) {
    product.value.images.forEach(img => {
      if (img.image && img.image !== product.value?.mainImage) {
        list.push({ image: img.image, altImage: img.altImage || product.value?.title })
      }
    })
  }
  return list
})

const activeMainImage = computed(() => {
  if (galleryImages.value.length && galleryImages.value[activeThumbnailIndex.value]) {
    return galleryImages.value[activeThumbnailIndex.value]
  }
  return galleryImages.value[0] || null
})

// Video slider
const currentVideoIndex = ref(0)
const videoList = computed(() => product.value?.videos || [])
</script>

<template>
  <div class="bg-white min-h-screen pt-6 pb-16 font-sans text-start">
    <UIContainer class="max-w-[1280px]">
      
      <!-- Back Link -->
      <div class="flex justify-start mb-8">
        <NuxtLink
          :to="localePath('/b2b-portal')"
          class="inline-flex items-center gap-2 text-slate-500 hover:text-[#0055b8] text-sm font-semibold transition-all group"
        >
          <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" stroke-width="2.5" stroke="currentColor" class="w-4 h-4 group-hover:-translate-x-0.5 transition-transform rtl:rotate-180">
            <path stroke-linecap="round" stroke-linejoin="round" d="M15.75 19.5L8.25 12l7.5-7.5" />
          </svg>
          <span>Back to Products List</span>
        </NuxtLink>
      </div>

      <!-- Loading State -->
      <div v-if="isLoading" class="grid grid-cols-1 lg:grid-cols-12 gap-10 items-start animate-pulse">
        <div class="lg:col-span-5 flex flex-col gap-6">
          <div class="bg-slate-200 rounded-2xl aspect-square w-full"></div>
          <div class="flex gap-3">
            <div v-for="i in 4" :key="i" class="w-16 h-16 bg-slate-200 rounded-xl"></div>
          </div>
        </div>
        <div class="lg:col-span-7 flex flex-col gap-4">
          <div class="h-6 bg-slate-200 rounded w-1/4"></div>
          <div class="h-10 bg-slate-200 rounded w-3/4"></div>
          <div class="h-4 bg-slate-200 rounded w-full"></div>
          <div class="h-4 bg-slate-200 rounded w-2/3"></div>
        </div>
      </div>

      <!-- Product Found -->
      <div v-else-if="product" class="flex flex-col gap-16">
        <!-- Main Columns Grid -->
        <div class="grid grid-cols-1 lg:grid-cols-12 gap-10 items-start">
          
          <!-- Left Side: Images & Files (col-span-5) -->
          <div class="lg:col-span-5 flex flex-col gap-8 w-full">
            <!-- Main Product Image Frame -->
            <div class="bg-slate-50 border border-slate-100 rounded-2xl p-6 aspect-square flex items-center justify-center relative overflow-hidden shadow-sm">
              <img
                v-if="activeMainImage"
                :src="activeMainImage.image"
                :alt="activeMainImage.altImage || product.title"
                class="w-full h-full object-contain object-center transition-all duration-300"
              />
              <svg v-else viewBox="0 0 24 24" class="w-48 h-48 text-[#0055B8]/40" fill="none" stroke="currentColor" stroke-width="1.5">
                <rect x="5" y="3" width="14" height="18" rx="3" />
                <circle cx="12" cy="15" r="3" />
              </svg>
            </div>

            <!-- Thumbnails Row -->
            <div v-if="galleryImages.length > 1" class="flex items-center gap-3 relative w-full overflow-x-auto py-1">
              <button
                v-for="(thumb, idx) in galleryImages"
                :key="idx"
                @click="activeThumbnailIndex = idx"
                class="w-[72px] h-[72px] rounded-xl border-2 bg-slate-50/50 flex items-center justify-center p-1 shrink-0 transition-all cursor-pointer overflow-hidden"
                :class="activeThumbnailIndex === idx ? 'border-[#0055b8]' : 'border-slate-100 hover:border-slate-200'"
              >
                <img :src="thumb.image" :alt="thumb.altImage || product.title" class="w-full h-full object-contain" />
              </button>
            </div>

            <!-- Files Section -->
            <div v-if="product.files && product.files.length" class="flex flex-col gap-4 text-start">
              <h3 class="text-slate-800 text-lg font-bold">
                Files
              </h3>
              
              <div class="flex flex-col gap-3">
                <div
                  v-for="(file, index) in product.files"
                  :key="file.id || index"
                  class="flex items-center justify-between p-4 rounded-xl border border-slate-100 bg-white hover:shadow-md transition-shadow"
                >
                  <div class="flex items-center gap-3">
                    <!-- PDF / File Icon -->
                    <div class="w-10 h-10 bg-red-50 text-red-600 rounded-lg flex flex-col items-center justify-center shrink-0">
                      <span class="text-[9px] font-bold uppercase leading-none">{{ file.fileType || 'PDF' }}</span>
                      <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" stroke-width="2" stroke="currentColor" class="w-4 h-4 mt-0.5">
                        <path stroke-linecap="round" stroke-linejoin="round" d="M19.5 14.25v-2.625a3.375 3.375 0 00-3.375-3.375h-1.5A1.125 1.125 0 0113.5 7.125v-1.5a3.375 3.375 0 00-3.375-3.375H8.25m.75 12h10.5m-10.5 3h10.5M8.25 9.75h1.5" />
                      </svg>
                    </div>
                    <div>
                      <h4 class="text-slate-800 text-sm font-semibold">
                        {{ file.title }}
                      </h4>
                      <p v-if="file.fileSize" class="text-slate-400 text-xs">
                        {{ file.fileSize }}
                      </p>
                    </div>
                  </div>

                  <a
                    v-if="file.fileUrl"
                    :href="file.fileUrl"
                    target="_blank"
                    rel="noopener noreferrer"
                    download
                    class="text-slate-400 hover:text-[#0055b8] p-1.5 rounded-lg hover:bg-slate-50 transition-colors"
                    aria-label="Download document"
                  >
                    <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" stroke-width="2" stroke="currentColor" class="w-5 h-5">
                      <path stroke-linecap="round" stroke-linejoin="round" d="M3 16.5v2.25A2.25 2.25 0 005.25 21h13.5A2.25 2.25 0 0021 18.75V16.5M16.5 12L12 16.5m0 0L7.5 12m4.5 4.5V3" />
                    </svg>
                  </a>
                </div>
              </div>
            </div>
          </div>

          <!-- Right Side: Specs & Details (col-span-7) -->
          <div class="lg:col-span-7 flex flex-col gap-6 text-start w-full">
            <!-- Brand Badge -->
            <div v-if="product.brand" class="flex justify-start">
              <span class="px-3.5 py-1 text-xs font-extrabold text-white bg-red-600 tracking-wider rounded uppercase">
                {{ product.brand }}
              </span>
            </div>

            <!-- Product Title -->
            <h1 class="text-slate-900 text-2xl md:text-3xl font-bold tracking-tight leading-snug">
              {{ product.title || product.productName }}
            </h1>

            <!-- Specs Stacked List -->
            <div class="flex flex-col gap-4 text-sm mt-1">
              <div v-if="product.brand" class="flex flex-col">
                <span class="text-slate-800 font-bold">Brand</span>
                <span class="text-slate-500 mt-0.5">{{ product.brand }}</span>
              </div>
              <div v-if="product.productName" class="flex flex-col">
                <span class="text-slate-800 font-bold">Product Name</span>
                <span class="text-slate-500 mt-0.5">{{ product.productName }}</span>
              </div>
              <div v-if="product.productCode" class="flex flex-col">
                <span class="text-slate-800 font-bold">Product Code</span>
                <span class="text-slate-500 mt-0.5">{{ product.productCode }}</span>
              </div>
              <div v-if="product.gtin" class="flex flex-col">
                <span class="text-slate-800 font-bold">GTIN (EAN/UPC)</span>
                <span class="text-slate-500 mt-0.5">{{ product.gtin }}</span>
              </div>
              <div v-if="product.category" class="flex flex-col">
                <span class="text-slate-800 font-bold">Category</span>
                <span class="text-slate-500 mt-0.5">{{ product.category }}</span>
              </div>
              <div v-if="product.productType" class="flex flex-col">
                <span class="text-slate-800 font-bold">Product Type</span>
                <span class="text-slate-500 mt-0.5">{{ product.productType }}</span>
              </div>
              <div v-if="product.constructionType" class="flex flex-col">
                <span class="text-slate-800 font-bold">Construction Type</span>
                <span class="text-slate-500 mt-0.5">{{ product.constructionType }}</span>
              </div>
              <div v-if="product.externalId" class="flex flex-col">
                <span class="text-slate-800 font-bold">External ID</span>
                <span class="text-slate-500 mt-0.5">{{ product.externalId }}</span>
              </div>
              <div v-if="product.dataSheetQuality" class="flex flex-col">
                <span class="text-slate-800 font-bold">Data-sheet quality</span>
                <span class="text-slate-500 mt-0.5">{{ product.dataSheetQuality }}</span>
              </div>
              <div v-if="product.productViews != null" class="flex flex-col">
                <span class="text-slate-800 font-bold">Product views</span>
                <span class="text-slate-500 mt-0.5">{{ product.productViews }}</span>
              </div>
              <div v-if="product.warranty" class="flex flex-col">
                <span class="text-slate-800 font-bold">Warranty</span>
                <span class="text-slate-500 mt-0.5">{{ product.warranty }}</span>
              </div>
            </div>

            <!-- Bullet Points -->
            <div v-if="product.bulletPoints && product.bulletPoints.length" class="flex flex-col gap-2 mt-2">
              <h3 class="text-slate-800 text-base font-bold">
                Bullet Points
              </h3>
              <ul class="flex flex-col gap-2 list-disc ps-5 text-slate-600 text-sm">
                <li v-for="(bullet, index) in product.bulletPoints" :key="index">
                  {{ bullet }}
                </li>
              </ul>
            </div>

            <!-- Short Description -->
            <div v-if="product.shortDescription" class="flex flex-col gap-2 mt-2">
              <h3 class="text-slate-800 text-base font-bold">
                Short Description
              </h3>
              <p class="text-slate-600 text-sm leading-relaxed whitespace-pre-line">
                {{ product.shortDescription }}
              </p>
            </div>

            <!-- Description -->
            <div v-if="product.description" class="flex flex-col gap-2 mt-2">
              <h3 class="text-slate-800 text-base font-bold">
                Description
              </h3>
              <p class="text-slate-600 text-sm leading-relaxed whitespace-pre-line">
                {{ product.description }}
              </p>
            </div>
          </div>

        </div>

        <!-- Videos Section -->
        <section v-if="videoList.length" class="border-t border-slate-100 pt-12 flex flex-col gap-6 text-start overflow-hidden">
          <h2 class="text-slate-900 text-2xl font-bold">
            Videos
          </h2>

          <div class="w-full overflow-hidden">
            <div 
              class="flex transition-transform duration-500 ease-out" 
              :style="{ transform: `translateX(-${currentVideoIndex * 100}%)` }"
            >
              <div 
                v-for="(video, index) in videoList" 
                :key="video.id || index" 
                class="w-full shrink-0 grid grid-cols-1 lg:grid-cols-12 gap-8 items-center"
              >
                <!-- Video Player / Card Left -->
                <div class="lg:col-span-7 relative w-full aspect-video rounded-2xl overflow-hidden bg-slate-950 border border-slate-100 shadow-md group">
                  <video 
                    v-if="video.videoUrl && (video.videoUrl.endsWith('.mp4') || video.videoUrl.endsWith('.webm'))"
                    :src="video.videoUrl" 
                    controls 
                    :poster="video.thumbnail || aboutImg"
                    class="w-full h-full object-cover"
                  ></video>
                  <iframe
                    v-else-if="video.videoUrl"
                    :src="video.videoUrl"
                    class="w-full h-full border-0"
                    allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                    allowfullscreen
                  ></iframe>
                  <div v-else class="relative w-full h-full">
                    <img
                      :src="video.thumbnail || aboutImg"
                      alt="Video Preview"
                      class="w-full h-full object-cover opacity-70"
                    />
                  </div>
                </div>

                <!-- Video Description Right -->
                <div class="lg:col-span-5 flex flex-col gap-4">
                  <p v-if="video.description" class="text-slate-600 text-base leading-relaxed pe-4 whitespace-pre-line">
                    {{ video.description }}
                  </p>
                </div>
              </div>
            </div>
          </div>

          <!-- Video Slider Dots -->
          <div v-if="videoList.length > 1" class="flex justify-center items-center gap-2 mt-4">
            <button
              v-for="(_, index) in videoList"
              :key="index"
              @click="currentVideoIndex = index"
              :class="[
                'h-2 rounded-full transition-all duration-300 focus:outline-none cursor-pointer',
                currentVideoIndex === index ? 'w-14 bg-[#0055b8]' : 'w-4 bg-slate-200 hover:bg-slate-300'
              ]"
              :aria-label="`Go to video slide ${index + 1}`"
            />
          </div>
        </section>
      </div>

      <!-- Not Found State -->
      <div v-else class="flex flex-col items-center justify-center py-24 text-center">
        <h2 class="text-2xl font-bold text-slate-800">Product Not Found</h2>
        <p class="text-slate-500 mt-2">The requested product could not be found or is no longer available.</p>
        <NuxtLink
          :to="localePath('/b2b-portal')"
          class="mt-6 px-6 py-2.5 bg-[#0055b8] text-white font-semibold rounded-xl hover:bg-[#004494] transition-all"
        >
          Return to Products List
        </NuxtLink>
      </div>

    </UIContainer>
  </div>
</template>
