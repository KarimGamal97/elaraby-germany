<script setup lang="ts">
import { computed } from 'vue'

interface SalesData {
  title?: string
  subTitle?: string | null
  highlightedTitle?: string | null
  description?: string
  buttonText?: string
  image?: string
  altImage?: string | null
}

interface Props {
  data?: SalesData | null
}

const props = defineProps<Props>()
const localePath = useLocalePath()

const title = computed(() => props.data?.title)
const subtitle = computed(() => props.data?.subTitle)
const description = computed(() => props.data?.description)
const buttonText = computed(() => props.data?.buttonText)
const imageSrc = computed(() => props.data?.image || null)
const buttonLink = computed(() => localePath('/contact-us'))
</script>

<template>
  <div v-if="title || subtitle || description || imageSrc" class="w-full py-12 md:py-16 bg-white">
    <UIContainer>
      <!-- CTA Card Wrapper -->
      <div 
        class="relative w-full rounded-card overflow-hidden bg-cover bg-center py-16 md:py-24 px-8 md:px-16 border border-border/10 shadow-card bg-primary"
        :style="imageSrc ? { backgroundImage: `url(${imageSrc})` } : {}"
      >
        <div class="absolute inset-0 bg-gradient-to-t from-[#081628] to-[#0055B8]/40 z-1 pointer-events-none"></div>

        <!-- Content Area -->
        <div class="relative z-10 flex flex-col items-start gap-4 text-start max-w-[650px]">
          <span v-if="subtitle" class="text-white/80 text-sm font-semibold tracking-wider">
            {{ subtitle }}
          </span>
          <h2 v-if="title" class="text-white text-3xl md:text-5xl font-medium tracking-tight leading-tight">
            {{ title }}
          </h2>
          <p v-if="description" class="text-white text-sm md:text-base leading-relaxed mt-2">
            {{ description }}
          </p>
          
          <!-- CTA Button -->
          <div v-if="buttonText" class="mt-6">
            <UIButton 
              variant="secondary"
              size="lg"
              :to="buttonLink" 
              class="hover:bg-slate-50 !border-none"
            >
              {{ buttonText }}
            </UIButton>
          </div>
        </div>
      </div>
    </UIContainer>
  </div>
</template>
