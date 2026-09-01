<script setup lang="ts">
import { computed } from 'vue'
import CalendarIcon from '@/assets/calendar.svg'

interface NewsItem {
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

interface NewsData {
  title?: string
  subTitle?: string
  description?: string
  buttonText?: string
  body?: NewsItem[]
}

interface Props {
  data?: NewsData | null
}

const props = defineProps<Props>()
const localePath = useLocalePath()

const subtitle = computed(() => props.data?.subTitle)
const title = computed(() => props.data?.title)
const description = computed(() => props.data?.description)
const buttonText = computed(() => props.data?.buttonText)
const buttonLink = computed(() => localePath('/news'))

const newsArticles = computed(() => {
  return props.data?.body || []
})

const resolveArticleLink = (slug?: string) => {
  if (!slug) return localePath('/news')
  return localePath(`/news/${slug}`)
}
</script>

<template>
  <UISection class="bg-white text-text-default">
    <UIContainer class="flex flex-col gap-12 text-center">
      <!-- Section Header -->
      <div class="flex flex-col gap-1">
        <span v-if="subtitle" class="text-primary text-sm font-semibold tracking-wider">
          {{ subtitle }}
        </span>
        <h2 v-if="title" class="text-text-default text-3xl md:text-[44px] font-medium leading-[1.1] tracking-tight mb-1">
          {{ title }}
        </h2>
        <p v-if="description" class="text-text-muted text-base md:text-lg leading-relaxed max-w-[650px] mx-auto">
          {{ description }}
        </p>
      </div>

      <!-- News Cards Grid -->
      <div v-if="newsArticles.length" class="grid grid-cols-1 md:grid-cols-3 gap-8 w-full mt-4 text-start">
        <NuxtLink 
          v-for="article in newsArticles" 
          :key="article.id || article.slug"
          :to="resolveArticleLink(article.slug)"
          class="flex flex-col gap-4 group cursor-pointer"
        >
          <!-- Image Container -->
          <div v-if="article.image" class="w-full h-[240px] rounded-card overflow-hidden shadow-sm border border-border/10">
            <img 
              :src="article.image" 
              :alt="article.altImage || article.title || 'News'" 
              class="w-full h-full object-cover object-center transition-transform duration-300 group-hover:scale-[1.02]"
            />
          </div>

          <!-- Date & Category -->
          <div v-if="article.date || article.category" class="flex items-center justify-between w-full mt-1">
            <div v-if="article.date" class="flex items-center gap-2 text-text-muted text-sm">
              <img :src="CalendarIcon" alt="Calendar" class="w-4 h-4" />
              <span>{{ article.date }}</span>
            </div>

            <span v-if="article.category" class="bg-gray-50 text-black text-[12px] px-3 py-1 rounded-lg">
              {{ article.category }}
            </span>
          </div>

          <!-- Content Title & Description -->
          <div class="flex flex-col gap-2">
            <h3 class="text-text-default text-lg md:text-xl font-medium tracking-tight leading-snug group-hover:text-primary transition-colors duration-200 line-clamp-1">
              {{ article.title }}
            </h3>
            <p v-if="article.description" class="text-text-muted text-sm leading-relaxed line-clamp-2">
              {{ article.description }}
            </p>
          </div>
        </NuxtLink>
      </div>

      <!-- Centered View All News CTA -->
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
