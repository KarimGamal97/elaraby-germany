<script setup lang="ts">
import { computed } from 'vue'
import type { BlogItem } from '~/features/blog/types/blog.types'
import BlogRecentCard from '~/components/ui/BlogRecentCard.vue'

interface Props {
  blogs?: BlogItem[] | null
}

const props = defineProps<Props>()
const { locale } = useI18n()
const localePath = useLocalePath()

const items = computed(() => props.blogs || [])
const featuredBlog = computed(() => items.value[0] || null)
const recentBlogs = computed(() => items.value.slice(1))

const featuredLink = computed(() => {
  if (!featuredBlog.value?.slug) return '#'
  return localePath(`/blogs/${featuredBlog.value.slug}`)
})

const formattedFeaturedDate = computed(() => {
  if (!featuredBlog.value?.date) return ''
  try {
    const d = new Date(featuredBlog.value.date)
    if (isNaN(d.getTime())) return featuredBlog.value.date
    return d.toLocaleDateString(locale.value === 'ar' ? 'ar-EG' : locale.value === 'de' ? 'de-DE' : 'en-US', {
      month: 'long',
      day: 'numeric',
      year: 'numeric',
    })
  } catch {
    return featuredBlog.value.date
  }
})
</script>

<template>
  <UISection v-if="items.length" class="bg-white">
    <UIContainer class="flex flex-col gap-8">
      
      <!-- Section Title -->
      <div class="text-start">
        <h2 class="text-[#081628] text-3xl md:text-4xl font-bold tracking-tight">
          {{ $t('blog.mostRecent') }}
        </h2>
      </div>

      <!-- Main Columns Grid -->
      <div class="grid grid-cols-1 lg:grid-cols-12 gap-10 items-stretch w-full">
        
        <!-- Left Side: Featured Blog Card (lg:col-span-6) -->
        <div 
          v-if="featuredBlog"
          class="lg:col-span-6 flex flex-col justify-between gap-5 group text-start"
        >
          <div class="flex flex-col gap-4">
            <!-- Featured Image -->
            <NuxtLink 
              v-if="featuredBlog.image" 
              :to="featuredLink" 
              class="w-full h-[320px] sm:h-[380px] md:h-[420px] rounded-2xl overflow-hidden shadow-sm border border-slate-100 bg-slate-100 block"
            >
              <img 
                :src="featuredBlog.image" 
                :alt="featuredBlog.altImage || featuredBlog.title || 'Featured Blog'" 
                class="w-full h-full object-cover object-center transition-transform duration-500 group-hover:scale-[1.01]"
              />
            </NuxtLink>

            <!-- Featured Metadata -->
            <div 
              v-if="featuredBlog.category || formattedFeaturedDate" 
              class="flex items-center justify-between gap-4 text-xs mt-1"
            >
              <span 
                v-if="featuredBlog.category"
                class="bg-[#F1F5F9] text-slate-600 text-[11px] px-3 py-1 rounded-md font-semibold tracking-wider uppercase leading-none"
              >
                {{ featuredBlog.category }}
              </span>
              <span v-if="formattedFeaturedDate" class="text-slate-400 font-medium">
                {{ formattedFeaturedDate }}
              </span>
            </div>

            <!-- Featured Title & Description -->
            <div class="flex flex-col gap-2">
              <NuxtLink :to="featuredLink">
                <h3 v-if="featuredBlog.title" class="text-[#081628] text-xl md:text-2xl font-bold tracking-tight leading-snug group-hover:text-primary transition-colors duration-200">
                  {{ featuredBlog.title }}
                </h3>
              </NuxtLink>
              <p v-if="featuredBlog.description" class="text-slate-500 text-sm leading-relaxed font-normal line-clamp-2">
                {{ featuredBlog.description }}
              </p>
            </div>
          </div>

          <div>
            <UIButton 
              :to="featuredLink" 
              variant="primary" 
              class="font-medium px-6 py-3 rounded-xl shadow-md"
            >
              {{ featuredBlog.buttonText || $t('action.readMore') }}
            </UIButton>
          </div>
        </div>

        <!-- Right Side: Recent Blogs List (lg:col-span-6) -->
        <div v-if="recentBlogs.length" class="lg:col-span-6 flex flex-col gap-6 w-full justify-between">
          <BlogRecentCard 
            v-for="(item, index) in recentBlogs" 
            :key="item.id || index"
            :image="item.image"
            :alt-image="item.altImage"
            :category="item.category"
            :date="item.date"
            :title="item.title"
            :description="item.description"
            :button-text="item.buttonText"
            :slug="item.slug"
          />
        </div>

      </div>

    </UIContainer>
  </UISection>
</template>
