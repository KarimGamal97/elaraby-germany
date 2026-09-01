<script setup lang="ts">
import { useAboutData } from '~/composables/useAboutData'
import AboutHeroHeader from '../components/AboutHeroHeader.vue'
import AboutIntro from '../components/AboutIntro.vue'
import AboutVisionMission from '../components/AboutVisionMission.vue'
import AboutManagement from '../components/AboutManagement.vue'
import AboutPartners from '../components/AboutPartners.vue'

const { locale } = useI18n()
const { aboutData, fetchAboutData } = useAboutData()

await fetchAboutData()

useHead(() => {
  const seo = aboutData.value?.seo
  const scripts: Array<{ type: string; children: string }> = []

  if (seo?.breadcrumbJsonLd) {
    scripts.push({
      type: 'application/ld+json',
      children: typeof seo.breadcrumbJsonLd === 'string'
        ? seo.breadcrumbJsonLd
        : JSON.stringify(seo.breadcrumbJsonLd),
    })
  }

  if (seo?.faqJsonLd) {
    scripts.push({
      type: 'application/ld+json',
      children: typeof seo.faqJsonLd === 'string'
        ? seo.faqJsonLd
        : JSON.stringify(seo.faqJsonLd),
    })
  }

  if (seo?.articleJsonLd) {
    scripts.push({
      type: 'application/ld+json',
      children: typeof seo.articleJsonLd === 'string'
        ? seo.articleJsonLd
        : JSON.stringify(seo.articleJsonLd),
    })
  }

  const metaList: Array<{ name: string; content: string }> = []
  if (seo?.metaDescription) {
    metaList.push({ name: 'description', content: seo.metaDescription })
  }
  if (seo?.metaKeywords) {
    metaList.push({ name: 'keywords', content: seo.metaKeywords })
  }

  return {
    title: seo?.metaTitle || aboutData.value?.hero?.title || 'About Us',
    meta: metaList,
    script: scripts,
  }
})

watch(locale, () => {
  fetchAboutData(true)
})
</script>

<template>
  <div class="flex flex-col">
    <!-- Hero Header -->
    <AboutHeroHeader :data="aboutData?.hero" />

    <!-- About Intro + Stats -->
    <AboutIntro :about="aboutData?.about" :stats="aboutData?.stats" />

    <!-- Vision, Mission & Values -->
    <AboutVisionMission 
      :our-vision="aboutData?.our_vision" 
      :our-values="aboutData?.our_values" 
    />

    <!-- Management & Leadership -->
    <AboutManagement :data="aboutData?.board_members" />

    <!-- Strategic Partners -->
    <AboutPartners :data="aboutData?.partners" />
  </div>
</template>
