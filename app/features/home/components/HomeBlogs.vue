<script setup lang="ts">
import { computed } from 'vue'

interface BlogItem {
  id?: number | string
  displayOrder?: number
  title?: string
  description?: string
  buttonText?: string
  image?: string
  altImage?: string | null
  slug?: string
  category?: string | null
  categorySlug?: string | null
  date?: string | null
}

interface BlogsData {
  title?: string
  subTitle?: string
  description?: string
  buttonText?: string
  body?: BlogItem[]
}

interface Props {
  data?: BlogsData | null
}

const props = defineProps<Props>()
const localePath = useLocalePath()

const subtitle = computed(() => props.data?.subTitle)
const title = computed(() => props.data?.title)
const description = computed(() => props.data?.description)
const buttonText = computed(() => props.data?.buttonText)
const buttonLink = computed(() => localePath('/blogs'))

const allBlogs = computed(() => props.data?.body || [])
const featuredBlog = computed(() => allBlogs.value[0] || null)
const recentBlogs = computed(() => allBlogs.value.slice(1))

const resolveBlogLink = (slug?: string) => {
  if (!slug) return localePath('/blogs')
  return localePath(`/blogs/${slug}`)
}
</script>

<template>
  <UISection class="bg-white text-text-default">
    <UIContainer class="flex flex-col gap-12">
      
      <!-- Section Header -->
      <div v-if="title || subtitle || description" class="flex flex-col md:flex-row md:items-end justify-between gap-6">
        <div class="flex flex-col gap-1">
          <span v-if="subtitle && subtitle !== title" class="text-primary text-sm font-semibold tracking-wider">
            {{ subtitle }}
          </span>
          <h2 v-if="title" class="text-text-default text-3xl md:text-[44px] font-medium leading-[1.1] tracking-tight">
            {{ title }}
          </h2>
        </div>
        <p v-if="description" class="text-text-muted max-w-[500px]">
          {{ description }}
        </p>
      </div>

      <!-- Blogs Main Layout Grid -->
      <div v-if="featuredBlog" class="grid grid-cols-1 lg:grid-cols-12 gap-10 items-stretch w-full mt-4">
        
        <!-- Featured Blog Card -->
        <div class="lg:col-span-7 flex flex-col justify-between gap-5 group cursor-pointer">
          <NuxtLink :to="resolveBlogLink(featuredBlog.slug)" class="flex flex-col gap-4">
            <!-- Featured Image -->
            <div v-if="featuredBlog.image" class="w-full h-[320px] sm:h-[380px] md:h-[420px] rounded-card overflow-hidden shadow-sm border border-border/10">
              <img 
                :src="featuredBlog.image" 
                :alt="featuredBlog.altImage || featuredBlog.title" 
                class="w-full h-full object-cover object-center transition-transform duration-300 group-hover:scale-[1.01]"
              />
            </div>

            <!-- Featured Metadata -->
            <div v-if="featuredBlog.category || featuredBlog.date" class="flex items-center justify-between w-full text-xs mt-1">
              <span v-if="featuredBlog.category" class="bg-[#f0f4f8] text-text-muted text-[12px] px-3 py-1 rounded-[6px] font-medium leading-none">
                {{ featuredBlog.category }}
              </span>
              <span v-if="featuredBlog.date" class="text-text-muted font-medium">
                {{ featuredBlog.date }}
              </span>
            </div>

            <!-- Featured Title & Description -->
            <div class="flex flex-col gap-2">
              <h3 class="text-text-default text-xl md:text-2xl font-medium tracking-tight leading-snug group-hover:text-primary transition-colors duration-200">
                {{ featuredBlog.title }}
              </h3>
              <p v-if="featuredBlog.description" class="text-text-muted text-sm md:text-base leading-relaxed line-clamp-2">
                {{ featuredBlog.description }}
              </p>
            </div>
          </NuxtLink>

          <div>
            <UIButton :to="resolveBlogLink(featuredBlog.slug)" class="px-6 py-2.5 text-sm rounded-xl">
              {{ featuredBlog.buttonText || $t('action.readMore') }}
            </UIButton>
          </div>
        </div>

        <!-- Recent Blogs List  -->
        <div v-if="recentBlogs.length" class="lg:col-span-5 flex flex-col gap-6 w-full justify-between">
          <NuxtLink 
            v-for="item in recentBlogs" 
            :key="item.id || item.slug"
            :to="resolveBlogLink(item.slug)"
            class="flex gap-4 p-4 rounded-xl hover:bg-slate-50 border border-transparent hover:border-slate-100 transition-all duration-200 group"
          >
            <!-- Thumbnail -->
            <div v-if="item.image" class="w-[120px] h-[90px] sm:w-[140px] sm:h-[100px] flex-shrink-0 rounded-lg overflow-hidden border border-border/10">
              <img 
                :src="item.image" 
                :alt="item.altImage || item.title"
                class="w-full h-full object-cover object-center group-hover:scale-105 transition-transform duration-300"
              />
            </div>

            <!-- Text info -->
            <div class="flex flex-col justify-center flex-grow gap-1">
              <div v-if="item.category || item.date" class="flex items-center justify-between gap-2 text-xs text-text-muted mb-1">
                <span v-if="item.category" class="bg-[#f0f4f8] text-[11px] px-2 py-0.5 rounded font-medium">
                  {{ item.category }}
                </span>
                <span v-if="item.date">{{ item.date }}</span>
              </div>
              <h4 class="text-text-default text-base font-medium leading-snug group-hover:text-primary transition-colors duration-200 line-clamp-2">
                {{ item.title }}
              </h4>
              <p v-if="item.description" class="text-text-muted text-xs leading-relaxed line-clamp-2">
                {{ item.description }}
              </p>
            </div>
          </NuxtLink>
        </div>

      </div>

      <!-- CTA -->
      <div v-if="buttonText" class="flex justify-center mt-6">
        <UIButton 
          variant="outline" 
          :to="buttonLink" 
          class="px-8 py-3 border-primary text-primary hover:bg-primary/5"
        >
          {{ buttonText }}
        </UIButton>
      </div>
    </UIContainer>
  </UISection>
</template>
