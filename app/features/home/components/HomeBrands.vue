<script setup lang="ts">
import { computed } from 'vue'

interface BrandItem {
  id?: number | string
  displayOrder?: number
  title?: string
  name?: string
  description?: string
  image?: string
  logo?: string
  altImage?: string
  slug?: string
  buttonText?: string
}

interface BrandsData {
  title?: string
  subTitle?: string
  description?: string
  buttonText?: string
  body?: BrandItem[]
  items?: BrandItem[]
}

interface Props {
  data?: BrandsData | null
}

const props = defineProps<Props>()
const localePath = useLocalePath()

const subtitle = computed(() => props.data?.subTitle)
const title = computed(() => props.data?.title)
const description = computed(() => props.data?.description)

const brands = computed(() => {
  const list = props.data?.body || props.data?.items || []
  return list.map(item => ({
    id: item.id || item.slug,
    name: item.title || item.name || '',
    description: item.description || '',
    slug: item.slug || '',
    buttonText: item.buttonText,
    image: item.image || item.logo || '',
    altImage: item.altImage || item.title || item.name || '',
  }))
})

const resolveLink = (slug?: string) => {
  if (!slug) return '#'
  return localePath(slug.startsWith('/') ? slug : `/${slug}`)
}
</script>

<template>
  <UISection class="bg-primary text-white">
    <UIContainer class="flex flex-col gap-12 text-center">
      <!-- Section Header -->
      <div v-if="title || subtitle || description" class="flex flex-col gap-1">
        <span v-if="subtitle" class="text-white text-sm font-semibold tracking-wider">
          {{ subtitle }}
        </span>
        <h2 v-if="title" class="text-white text-3xl md:text-[44px] font-medium leading-[1.1] tracking-tight mb-1">
          {{ title }}
        </h2>
        <p v-if="description" class="text-white text-base md:text-lg leading-relaxed max-w-[650px] mx-auto">
          {{ description }}
        </p>
      </div>

      <!-- Brands Cards Grid -->
      <div v-if="brands.length" class="grid grid-cols-1 md:grid-cols-3 gap-8 w-full mt-4 text-start">
        <div 
          v-for="brand in brands" 
          :key="brand.id"
          class="bg-white rounded-card p-6 pb-8 flex flex-col justify-between border border-border/10 shadow-card hover:translate-y-[-4px] transition-transform duration-300"
        >
          <!-- Logo container box (only if image from API exists) -->
          <div v-if="brand.image" class="bg-slate-50 w-full h-[180px] rounded-xl flex items-center justify-center p-6 mb-6">
            <img 
              :src="brand.image" 
              :alt="brand.altImage || brand.name" 
              class="max-w-[70%] max-h-[60%] object-contain"
            />
          </div>

          <!-- Content and description -->
          <div class="flex-grow flex flex-col justify-between">
            <div>
              <h3 v-if="brand.name" class="text-text-default text-xl font-medium tracking-tight mb-2">
                {{ brand.name }}
              </h3>
              <p v-if="brand.description" class="text-text-muted text-[14px] leading-relaxed mb-6">
                {{ brand.description }}
              </p>
            </div>
            
            <!-- Read More Link -->
            <UIReadMore 
              v-if="brand.slug || brand.buttonText"
              :to="resolveLink(brand.slug)" 
              :text="brand.buttonText" 
              target="_blank" 
            />
          </div>
        </div>
      </div>
    </UIContainer>
  </UISection>
</template>
