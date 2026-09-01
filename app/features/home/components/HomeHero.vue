<script setup lang="ts">
import { computed } from 'vue'
import type { HeroResponse } from '~/features/home/types/home.types'

interface Props {
  data?: HeroResponse | Record<string, any> | null
}

const props = defineProps<Props>()

const title = computed(() => props.data?.title || '')
const subtitle = computed(() => props.data?.subTitle || props.data?.subtitle || '')
const description = computed(() => props.data?.description || '')
const buttonText = computed(() => props.data?.buttonText || props.data?.buttonTextOne || '')
const imageSrc = computed(() => props.data?.image || props.data?.img || null)
</script>

<template>
  <!-- Using your UIContainer component for the outer wrapper -->
  <UIContainer class="hero-container">
    <div class="hero-card" :style="imageSrc ? { backgroundImage: `url(${imageSrc})` } : { backgroundColor: '#081628' }">
      <!-- Dark Gradient Overlay -->
      <div class="hero-overlay"></div>

      <!-- Content wrapper positioned absolutely at the bottom -->
      <div class="hero-content">
        <span v-if="subtitle" dir="auto" class="text-sm uppercase tracking-wider text-white/80 font-medium mb-2 block">
          {{ subtitle }}
        </span>
        <h1 v-if="title" dir="auto" class="hero-title">{{ title }}</h1>
        <p v-if="description" dir="auto" class="hero-description">{{ description }}</p>
        <div v-if="buttonText" class="hero-cta">
          <UIButton
            to="#"
            variant="primary"
            size="lg"
            class="hero-button"
          >
            {{ buttonText }}
          </UIButton>
        </div>
      </div>
    </div>
  </UIContainer>
</template>

<style scoped>
.hero-container {
  max-width: 1600px;
  width: 100%;
  margin-left: auto;
  margin-right: auto;
  padding-left: 16px !important;
  padding-right: 16px !important;
  padding-top: 24px !important;
  padding-bottom: 24px !important;
  box-sizing: border-box;
}

.hero-card {
  position: relative;
  width: 100%;
  height: calc(100vh - 128px);
  min-height: 480px;
  border-radius: 18px;
  overflow: hidden;
  background-size: cover;
  background-position: center;
  background-repeat: no-repeat;
  display: flex;
  flex-direction: column;
  justify-content: flex-end;
  box-sizing: border-box;
}

@media (max-width: 768px) {
  .hero-card {
    border-radius: 24px;
    height: calc(100vh - 128px);
  }
}

.hero-overlay {
  position: absolute;
  inset: 0;
  background: linear-gradient(to top, #081628 0%, rgba(0, 0, 0, 0) 100%);
  pointer-events: none;
  z-index: 1;
}

.hero-content {
  position: relative;
  z-index: 10;
  width: 100%;
  padding: 64px;
  box-sizing: border-box;
}

@media (max-width: 768px) {
  .hero-content {
    padding: 32px;
  }
}

.hero-title {
  color: #ffffff;
  font-size: 56px;
  font-weight: 700;
  line-height: 1.1;
  letter-spacing: -0.02em;
  margin: 0 0 16px 0;
}

@media (max-width: 1024px) {
  .hero-title {
    font-size: 44px;
  }
}

@media (max-width: 768px) {
  .hero-title {
    font-size: 32px;
  }
}

.hero-description {
  color: rgba(255, 255, 255, 0.9);
  font-size: 20px;
  font-weight: 400;
  line-height: 1.5;
  margin: 0 0 24px 0;
  max-width: 650px;
}

@media (max-width: 768px) {
  .hero-description {
    font-size: 16px;
    margin-bottom: 20px;
  }
}

.hero-cta {
  display: block;
}

.hero-button {
  border-radius: 15px !important;
  font-weight: 600 !important;
  box-shadow: 0 10px 20px rgba(0, 0, 0, 0.15) !important;
  transition: transform 0.2s ease !important;
}

.hero-button:hover {
  transform: scale(1.02) !important;
}
</style>
