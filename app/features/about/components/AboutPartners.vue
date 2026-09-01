<script setup lang="ts">
import { computed } from 'vue'

interface PartnerItem {
  displayOrder?: number
  id?: number
  title?: string
  image?: string
  altImage?: string | null
  link?: string | null
}

interface PartnersData {
  title?: string
  subTitle?: string
  description?: string
  body?: PartnerItem[]
}

interface Props {
  data?: PartnersData | null
}

const props = defineProps<Props>()

const subTitle = computed(() => props.data?.subTitle)
const title = computed(() => props.data?.title)
const description = computed(() => props.data?.description)
const partnersList = computed(() => props.data?.body || [])

const paragraphs = computed(() => {
  if (!description.value) return []
  return description.value.split('\n\n').filter(Boolean)
})
</script>

<template>
  <UISection v-if="data && (subTitle || title || description || partnersList.length)" class="bg-[#F6F8FC]">
    <UIContainer class="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-center w-full">
      
      <!-- Left Side: Text Content -->
      <div class="lg:col-span-6 flex flex-col gap-4 text-start">
        <span v-if="subTitle" class="text-primary text-sm font-semibold tracking-wider">
          {{ subTitle }}
        </span>
        <h2 v-if="title" class="text-[#081628] text-3xl md:text-4xl font-bold tracking-tight">
          {{ title }}
        </h2>
        
        <div v-if="paragraphs.length" class="flex flex-col gap-4 text-slate-600 text-[14px] md:text-[15px] leading-relaxed mt-2 font-normal">
          <p v-for="(p, index) in paragraphs" :key="index">
            {{ p }}
          </p>
        </div>
        <div v-else-if="description" class="text-slate-600 text-[14px] md:text-[15px] leading-relaxed mt-2 font-normal">
          <p>{{ description }}</p>
        </div>
      </div>

      <!-- Single Box Container for all partner logos -->
      <div v-if="partnersList.length" class="lg:col-span-6 w-full">
        <div class="bg-white rounded-3xl p-8 md:p-12 shadow-[0_4px_25px_rgba(0,0,0,0.02)] border border-slate-100 min-h-[280px] md:min-h-[340px] flex items-center justify-center">
          <div class="flex flex-wrap items-center justify-center gap-x-8 md:gap-x-10 lg:gap-x-12 gap-y-8 md:gap-y-10 w-full max-w-[560px] mx-auto">
            <component
              :is="partner.link && partner.link !== '#' ? 'a' : 'div'"
              v-for="(partner, index) in partnersList"
              :key="partner.id || index"
              :href="partner.link && partner.link !== '#' ? partner.link : undefined"
              :target="partner.link && partner.link !== '#' ? '_blank' : undefined"
              :rel="partner.link && partner.link !== '#' ? 'noopener noreferrer' : undefined"
              class="flex items-center justify-center p-1 transition-transform duration-300 hover:scale-110 flex-shrink-0"
            >
              <img 
                v-if="partner.image"
                :src="partner.image" 
                :alt="partner.altImage || partner.title" 
                class="max-h-8 sm:max-h-10 md:max-h-11 max-w-[100px] sm:max-w-[120px] w-auto h-auto object-contain"
              />
              <span v-else-if="partner.title" class="text-[#081628] font-bold text-sm sm:text-base text-center">
                {{ partner.title }}
              </span>
            </component>
          </div>
        </div>
      </div>
    </UIContainer>
  </UISection>
</template>
