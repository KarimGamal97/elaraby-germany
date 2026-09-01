<script setup lang="ts">
import { ref, computed } from 'vue'
import type { BlogItem } from '~/features/blog/types/blog.types'
import BlogGridCard from './BlogGridCard.vue'

interface Props {
  slides: BlogItem[]
}

const props = defineProps<Props>()
const { locale } = useI18n()

const currentIndex = ref(0)
const totalSlides = computed(() => props.slides?.length || 0)

const maxIndex = computed(() => Math.max(0, totalSlides.value - 3))
const dotCount = computed(() => maxIndex.value + 1)

let touchStartX = 0

function goToSlide(index: number) {
  currentIndex.value = Math.max(0, Math.min(index, maxIndex.value))
}

function onTouchStart(e: TouchEvent) {
  touchStartX = e.touches[0].clientX
}

function onTouchEnd(e: TouchEvent) {
  const delta = e.changedTouches[0].clientX - touchStartX
  const isRtl = locale.value === 'ar'
  if (Math.abs(delta) > 40) {
    if (isRtl) {
      delta > 0 ? goToSlide(currentIndex.value + 1) : goToSlide(currentIndex.value - 1)
    } else {
      delta < 0 ? goToSlide(currentIndex.value + 1) : goToSlide(currentIndex.value - 1)
    }
  }
}
</script>

<template>
  <div v-if="slides?.length" class="w-full" @touchstart="onTouchStart" @touchend="onTouchEnd">
    <!-- Slides viewport -->
    <div class="overflow-hidden w-full">
      <div
        class="flex transition-transform duration-500 ease-in-out"
        :style="{
          gap: '24px',
          transform: locale === 'ar'
            ? `translateX(calc(${currentIndex} * (100% / 3 + 8px)))`
            : `translateX(calc(-${currentIndex} * (100% / 3 + 8px)))`
        }"
      >
        <div
          v-for="(slide, index) in slides"
          :key="slide.id || index"
          style="flex-shrink: 0; width: calc(33.333% - 16px);"
          class="min-w-[280px] sm:min-w-[320px] lg:min-w-0"
        >
          <BlogGridCard
            :image="slide.image"
            :alt-image="slide.altImage"
            :category="slide.category"
            :date="slide.date"
            :title="slide.title"
            :description="slide.description"
            :button-text="slide.buttonText"
            :slug="slide.slug"
          />
        </div>
      </div>
    </div>

    <!-- Navigation Dots (only shown when more than 3 slides) -->
    <div v-if="totalSlides > 3" class="flex justify-center items-center gap-2 mt-8">
      <button
        v-for="(_, i) in dotCount"
        :key="i"
        :class="[
          'h-2 rounded-full transition-all duration-300 focus:outline-none cursor-pointer',
          currentIndex === i
            ? 'w-14 bg-primary'
            : 'w-4 bg-slate-200 hover:bg-slate-300'
        ]"
        :aria-label="`Go to slide ${i + 1}`"
        @click="goToSlide(i)"
      />
    </div>
  </div>
</template>
