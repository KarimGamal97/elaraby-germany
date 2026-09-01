<script setup lang="ts">
import { computed } from 'vue'

interface StatItem {
  Stat?: string
  value?: string
  title?: string
  label?: string
}

interface AboutData {
  title?: string
  subTitle?: string
  description?: string
  slug?: string
  buttonText?: string
  image?: string
  altImage?: string
  stats?: StatItem[]
}

interface Props {
  data?: AboutData | null
}

const props = defineProps<Props>()
const localePath = useLocalePath()

const subtitle = computed(() => props.data?.title)
const title = computed(() => props.data?.subTitle)
const description = computed(() => props.data?.description)
const buttonText = computed(() => props.data?.buttonText)
const buttonLink = computed(() => {
  const slug = props.data?.slug || 'about-us'
  return localePath(slug.startsWith('/') ? slug : `/${slug}`)
})
const imageSrc = computed(() => props.data?.image || null)
const imageAlt = computed(() => props.data?.altImage || props.data?.subTitle || 'About ElAraby')

const stats = computed(() => {
  if (props.data?.stats?.length) {
    return props.data.stats.map(s => ({
      value: s.Stat || s.value || '',
      label: s.title || s.label || '',
    }))
  }
  return []
})
</script>

<template>
  <UISection v-if="title || subtitle || description || imageSrc">
    <UIContainer class="flex flex-col gap-12">
      <!-- Content & Stats -->
      <div class="flex flex-col lg:flex-row gap-12 lg:gap-16 items-start w-full">
        <!-- Title & Description -->
        <div class="flex-1 lg:flex-[7] flex flex-col gap-3">
          <span v-if="subtitle" class="text-primary text-sm font-semibold tracking-wider">
            {{ subtitle }}
          </span>
          <h2 v-if="title" class="text-text-default w-full lg:w-[75%] text-3xl md:text-[44px] font-medium leading-[1.1] tracking-tight">
            {{ title }}
          </h2>
          <p v-if="description" class="text-text-muted text-base leading-relaxed mt-2 max-w-[600px]">
            {{ description }}
          </p>
          <div v-if="buttonText" class="mt-4">
            <UIButton
              :to="buttonLink"
              variant="outline"
              size="md"
            >
              {{ buttonText }}
            </UIButton>
          </div>
        </div>

        <!-- Stats -->
        <div 
          v-if="stats.length" 
          class="flex-1 lg:flex-[5] grid grid-cols-2 gap-8 lg:gap-x-12 lg:gap-y-10 w-full"
        >
          <div v-for="(stat, index) in stats" :key="index" class="flex flex-col gap-1">
            <span class="text-text-default text-4xl md:text-[48px] font-semibold leading-none">
              <UICounter :value="stat.value" />
            </span>
            <span class="text-text-muted text-[15px]">
              {{ stat.label }}
            </span>
          </div>
        </div>
      </div>

      <!-- Image -->
      <div v-if="imageSrc" class="w-full h-[450px] rounded-card overflow-hidden shadow-card">
        <img 
          :src="imageSrc" 
          :alt="imageAlt" 
          class="w-full h-full object-cover object-center transition-transform duration-300 hover:scale-[1.01]"
        />
      </div>
    </UIContainer>
  </UISection>
</template>
