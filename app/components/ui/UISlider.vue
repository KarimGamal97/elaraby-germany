<script setup lang="ts">
import { ref, onMounted, onUnmounted } from 'vue'

interface Slide {
  image?: string | null
  title?: string | null
  description?: string | null
  link?: string | null
  slug?: string | null
  buttonText?: string | null
}

interface Props {
  slides: Slide[]
  autoplay?: boolean
  autoplayInterval?: number
}

const props = withDefaults(defineProps<Props>(), {
  autoplay: true,
  autoplayInterval: 5000,
})

const { locale } = useI18n()
const localePath = useLocalePath()

const currentIndex = ref(0)
let autoplayTimer: ReturnType<typeof setInterval> | null = null

const resolveSlideLink = (slide: Slide) => {
  if (slide.link) return slide.link
  if (slide.slug) return localePath(`/blogs/${slide.slug}`)
  return '#'
}

const nextSlide = () => {
  if (props.slides.length === 0) return
  currentIndex.value = (currentIndex.value + 1) % props.slides.length
}

const prevSlide = () => {
  if (props.slides.length === 0) return
  currentIndex.value = (currentIndex.value - 1 + props.slides.length) % props.slides.length
}

const goToSlide = (index: number) => {
  currentIndex.value = index
}

// Touch swipe support
const touchStartX = ref(0)
const touchEndX = ref(0)

const onTouchStart = (e: TouchEvent) => {
  touchStartX.value = e.targetTouches[0].clientX
}

const onTouchMove = (e: TouchEvent) => {
  touchEndX.value = e.targetTouches[0].clientX
}

const onTouchEnd = () => {
  const swipeThreshold = 50
  const diff = touchStartX.value - touchEndX.value
  const isRtl = locale.value === 'ar'
  
  if (diff > swipeThreshold) {
    isRtl ? prevSlide() : nextSlide()
  } else if (diff < -swipeThreshold) {
    isRtl ? nextSlide() : prevSlide()
  }
}

// Autoplay
const startAutoplay = () => {
  if (props.autoplay && props.slides.length > 1) {
    stopAutoplay()
    autoplayTimer = setInterval(nextSlide, props.autoplayInterval)
  }
}

const stopAutoplay = () => {
  if (autoplayTimer) {
    clearInterval(autoplayTimer)
    autoplayTimer = null
  }
}

onMounted(() => {
  startAutoplay()
})

onUnmounted(() => {
  stopAutoplay()
})
</script>

<template>
  <div 
    v-if="slides?.length"
    class="relative w-full overflow-hidden py-4"
    @mouseenter="stopAutoplay"
    @mouseleave="startAutoplay"
  >
    <!-- Slider Track Wrapper -->
    <div 
      class="w-full overflow-hidden"
      @touchstart="onTouchStart"
      @touchmove="onTouchMove"
      @touchend="onTouchEnd"
    >
      <div 
        class="slider-track flex transition-transform duration-500 ease-out"
        :style="{ '--current-index': currentIndex } as any"
      >
        <div 
          v-for="(slide, index) in slides" 
          :key="index"
          class="slider-item shrink-0 transition-all duration-500"
          :class="[
            currentIndex === index 
              ? 'scale-100 opacity-100 z-10' 
              : 'scale-95 opacity-55 cursor-pointer hover:opacity-75 z-0'
          ]"
          @click="currentIndex !== index && goToSlide(index)"
        >
          <div class="relative w-full h-[280px] sm:h-[360px] md:h-[450px] rounded-2xl md:rounded-3xl overflow-hidden shadow-lg border border-slate-100 bg-slate-900">
            <!-- Background Image -->
            <img 
              v-if="slide.image"
              :src="slide.image" 
              :alt="slide.title || 'Slide'"
              class="absolute inset-0 w-full h-full object-cover object-center"
            />

            <!-- Gradient Overlay (Active Only) -->
            <div 
              class="absolute inset-0 bg-gradient-to-t from-[#081628]/95 via-[#081628]/45 to-transparent transition-opacity duration-500" 
              :class="currentIndex === index ? 'opacity-100' : 'opacity-0'"
            />

            <!-- Text Content and Action Button (Active Only) -->
            <div 
              class="absolute inset-x-0 bottom-0 p-6 md:p-10 z-10 flex flex-col md:flex-row md:items-end md:justify-between gap-4 text-white transition-opacity duration-500"
              :class="currentIndex === index ? 'opacity-100 delay-100' : 'opacity-0 pointer-events-none'"
            >
              <div class="max-w-2xl text-start">
                <h2 v-if="slide.title" class="text-lg md:text-3xl font-bold tracking-tight leading-snug">
                  {{ slide.title }}
                </h2>
                <p 
                  v-if="slide.description" 
                  class="text-white/80 text-xs md:text-sm mt-2 line-clamp-2 md:line-clamp-3 font-normal"
                >
                  {{ slide.description }}
                </p>
              </div>
              <div v-if="slide.slug || slide.link" class="shrink-0 flex justify-start md:justify-end">
                <UIButton 
                  :to="resolveSlideLink(slide)" 
                  size="md" 
                  variant="primary"
                >
                  {{ slide.buttonText || $t('action.readMore') }}
                </UIButton>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>

    <!-- Navigation Dots -->
    <div v-if="slides.length > 1" class="flex justify-center items-center gap-2 mt-6">
      <button
        v-for="(_, index) in slides"
        :key="index"
        @click="goToSlide(index)"
        :class="[
          'h-2 rounded-full transition-all duration-300 focus:outline-none cursor-pointer',
          currentIndex === index ? 'w-14 bg-primary' : 'w-4 bg-slate-200 hover:bg-slate-300'
        ]"
        :aria-label="`Go to slide ${index + 1}`"
      />
    </div>
  </div>
</template>

<style scoped>
.slider-track {
  --slide-width: 85%;
  --slide-gap: 16px;
  gap: var(--slide-gap);
  transform: translateX(
    calc(
      (100% - var(--slide-width)) / 2 - 
      var(--current-index) * (var(--slide-width) + var(--slide-gap))
    )
  );
}

[dir="rtl"] .slider-track {
  transform: translateX(
    calc(
      -(100% - var(--slide-width)) / 2 + 
      var(--current-index) * (var(--slide-width) + var(--slide-gap))
    )
  );
}

.slider-item {
  width: var(--slide-width);
}

@media (min-width: 768px) {
  .slider-track {
    --slide-width: 75%;
    --slide-gap: 24px;
  }
}
</style>
