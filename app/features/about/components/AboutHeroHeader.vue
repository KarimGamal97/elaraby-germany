<script setup lang="ts">
import { computed } from 'vue'

interface HeroData {
  title?: string
  subTitle?: string
  description?: string
  image?: string
  altImage?: string | null
}

interface Props {
  data?: HeroData | null
}

const props = defineProps<Props>()

const title = computed(() => props.data?.title)
const subtitle = computed(() => props.data?.subTitle)
const description = computed(() => props.data?.description)
const imageSrc = computed(() => props.data?.image)
const imageAlt = computed(() => props.data?.altImage || props.data?.title)
</script>

<template>
  <section v-if="data" class="w-full px-4 md:px-8 py-4 bg-white">
    <div class="relative w-full h-[260px] md:h-[340px] rounded-2xl overflow-hidden shadow-card">
      
      <!-- Background Image -->
      <img 
        v-if="imageSrc"
        :src="imageSrc" 
        :alt="imageAlt"
        class="absolute inset-0 w-full h-full object-cover object-center"
      />

      <!-- Dark Overlay -->
      <div class="absolute inset-0 bg-[#081628]/60" />

      <!-- Centered Text Content -->
      <div class="relative z-10 h-full flex flex-col items-center justify-center text-center px-6">
        <h1 v-if="title" class="text-white text-4xl md:text-5xl font-bold tracking-tight">
          {{ title }}
        </h1>
        <p v-if="subtitle" class="text-white/90 text-base md:text-lg mt-3 max-w-xl font-medium">
          {{ subtitle }}
        </p>
        <p v-if="description" class="text-white/80 text-sm md:text-base mt-2 max-w-2xl leading-relaxed">
          {{ description }}
        </p>
      </div>

    </div>
  </section>
</template>
