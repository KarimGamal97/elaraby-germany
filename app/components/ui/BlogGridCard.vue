<script setup lang="ts">
import { computed } from 'vue'

interface Props {
  image?: string | null
  altImage?: string | null
  category?: string | null
  date?: string | null
  title?: string | null
  description?: string | null
  buttonText?: string | null
  slug?: string | null
  link?: string | null
}

const props = defineProps<Props>()
const { locale } = useI18n()
const localePath = useLocalePath()

const articleLink = computed(() => {
  if (props.link) return props.link
  if (props.slug) return localePath(`/blogs/${props.slug}`)
  return '#'
})

const formattedDate = computed(() => {
  if (!props.date) return ''
  try {
    const d = new Date(props.date)
    if (isNaN(d.getTime())) return props.date
    return d.toLocaleDateString(locale.value === 'ar' ? 'ar-EG' : locale.value === 'de' ? 'de-DE' : 'en-US', {
      month: 'long',
      day: 'numeric',
      year: 'numeric',
    })
  } catch {
    return props.date
  }
})
</script>

<template>
  <div 
    class="flex flex-col gap-4 p-4 sm:p-5 bg-[#F6F8FC] rounded-2xl border border-slate-100/60 group transition-all duration-300 hover:shadow-card hover:border-primary/20 text-start w-full h-full justify-between"
  >
    <div class="flex flex-col gap-4">
      <!-- Thumbnail Image -->
      <NuxtLink :to="articleLink" class="w-full aspect-video rounded-xl overflow-hidden flex-shrink-0 bg-slate-100">
        <img 
          v-if="image"
          :src="image" 
          :alt="altImage || title || 'Blog'" 
          class="w-full h-full object-cover object-center transition-transform duration-500 group-hover:scale-105"
        />
        <div v-else class="w-full h-full bg-slate-200 flex items-center justify-center text-slate-400">
          No Image
        </div>
      </NuxtLink>

      <!-- Content Details -->
      <div class="flex-grow flex flex-col justify-between">
        <div>
          <!-- Metadata Row -->
          <div v-if="category || formattedDate" class="flex items-center justify-between gap-3 text-[11px] text-slate-400 mb-2.5 w-full">
            <span 
              v-if="category"
              class="bg-white text-slate-600 text-[11px] px-2.5 py-1 rounded-md font-semibold tracking-wider uppercase leading-none border border-slate-100/50"
            >
              {{ category }}
            </span>
            <span v-if="formattedDate" class="font-medium text-slate-500">
              {{ formattedDate }}
            </span>
          </div>

          <!-- Title -->
          <NuxtLink :to="articleLink">
            <h4 v-if="title" class="text-[#081628] text-base font-bold line-clamp-2 leading-snug group-hover:text-primary transition-colors duration-200">
              {{ title }}
            </h4>
          </NuxtLink>

          <!-- Short Description -->
          <p v-if="description" class="text-slate-500 text-xs leading-relaxed line-clamp-3 mt-2 font-normal">
            {{ description }}
          </p>
        </div>
      </div>
    </div>

    <!-- Read More Link with Diagonal Arrow -->
    <div class="mt-3">
      <NuxtLink 
        :to="articleLink" 
        class="text-[11px] font-bold uppercase tracking-wider text-primary hover:text-primary/80 inline-flex items-center gap-1.5 transition-colors"
      >
        {{ buttonText || $t('action.readMore') }}
        <svg xmlns="http://www.w3.org/2000/svg" class="w-3.5 h-3.5 transform transition-transform rtl:-scale-x-100 group-hover:translate-x-0.5 rtl:group-hover:-translate-x-0.5 group-hover:-translate-y-0.5" fill="none" viewBox="0 0 24 24" stroke="currentColor" stroke-width="2.5">
          <path stroke-linecap="round" stroke-linejoin="round" d="M4.5 19.5l15-15m0 0H8.25m11.25 0v11.25" />
        </svg>
      </NuxtLink>
    </div>
  </div>
</template>
