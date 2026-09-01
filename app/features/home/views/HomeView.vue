<script setup lang="ts">
/**
 * HomeView
 */
import { useHomeData } from '../composables/useHomeData'
import HomeHero from '../components/HomeHero.vue'
import HomeAbout from '../components/HomeAbout.vue'
import HomeValues from '../components/HomeValues.vue'
import HomeBrands from '../components/HomeBrands.vue'
import HomeNews from '../components/HomeNews.vue'
import HomeBlogs from '../components/HomeBlogs.vue'
import HomeSales from '../components/HomeSales.vue'

const { locale } = useI18n()
const { homeData, fetchHomeData } = useHomeData()

await fetchHomeData()

useHead(() => {
  const seo = homeData.value?.seo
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
    title: seo?.metaTitle || 'Home',
    meta: metaList,
    script: scripts,
  }
})

watch(locale, () => {
  fetchHomeData(true)
})
</script>

<template>
  <div>
    <!-- Hero section -->
    <HomeHero :data="homeData?.home || homeData?.hero" />
    <!-- About section -->
    <HomeAbout :data="homeData?.aboutUs || homeData?.about" />
    <!-- Values section -->
    <HomeValues :data="homeData?.['Values&Mission&Vision'] || homeData?.values" />
    <!-- Brands section -->
    <HomeBrands :data="homeData?.brands || homeData?.ourBrands" />
    <!-- News section -->
    <HomeNews :data="homeData?.news" />
    <!-- Blogs section -->
    <HomeBlogs :data="homeData?.blogs" />
    <!-- Sales section -->
    <HomeSales :data="homeData?.ElarabySales || homeData?.sales" />
  </div>
</template>
