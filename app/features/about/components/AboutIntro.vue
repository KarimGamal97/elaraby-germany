<script setup lang="ts">
import { computed } from 'vue'
import employeesIcon from '@/assets/employees.svg'
import factoryIcon from '@/assets/factory.svg'
import archiveIcon from '@/assets/archive.svg'
import globeIcon from '@/assets/globe.svg'

interface AboutSectionData {
  title?: string
  highlighted_Title?: string
  description?: string
  image?: string
  altImage?: string | null
  video?: string | null
}

interface StatItem {
  Stat?: string
  value?: string
  title?: string
  label?: string
}

interface Props {
  data?: AboutSectionData | null
  about?: AboutSectionData | null
  stats?: StatItem[] | null
}

const props = defineProps<Props>()

const aboutData = computed(() => props.about || props.data)
const mainTitle = computed(() => aboutData.value?.highlighted_Title)
const subTitle = computed(() => aboutData.value?.title)
const description = computed(() => aboutData.value?.description)
const imageSrc = computed(() => aboutData.value?.image)
const imageAlt = computed(() => aboutData.value?.altImage)

const paragraphs = computed(() => {
  if (!description.value) return []
  return description.value.split('\n\n').filter(Boolean)
})

const statsList = computed(() => {
  const items = props.stats || []
  return items.map(s => ({
    value: s.Stat || s.value || '',
    label: s.title || s.label || '',
  }))
})

const getIcon = (label: string) => {
  const l = (label || '').toLowerCase()
  if (l.includes('employee')) return employeesIcon
  if (l.includes('factor')) return factoryIcon
  if (l.includes('product')) return archiveIcon
  if (l.includes('countr')) return globeIcon
  return globeIcon
}
</script>

<template>
  <UISection>
    <UIContainer class="flex flex-col gap-10">

      <!-- Text Block -->
      <div class="flex flex-col gap-4 w-full text-start">
        <!-- Section Title -->
        <h2 v-if="mainTitle" class="text-[#081628] text-3xl md:text-4xl font-bold tracking-tight">
          {{ mainTitle }}
        </h2>

        <!-- Subtitle -->
        <h3 v-if="subTitle" class="text-[#081628] text-xl md:text-xl font-normal">
          {{ subTitle }}
        </h3>

        <!-- Description Paragraphs -->
        <div v-if="paragraphs.length" class="flex flex-col gap-4 text-slate-600 text-[15px] leading-relaxed text-start">
          <p v-for="(p, index) in paragraphs" :key="index">
            {{ p }}
          </p>
        </div>
        <div v-else-if="description" class="text-slate-600 text-[15px] leading-relaxed text-start">
          <p>{{ description }}</p>
        </div>
      </div>

      <!-- Image Banner -->
      <div v-if="imageSrc" class="w-full h-[320px] md:h-[420px] rounded-2xl overflow-hidden shadow-card">
        <img 
          :src="imageSrc" 
          :alt="imageAlt" 
          class="w-full h-full object-cover object-center transition-transform duration-300 hover:scale-[1.01]"
        />
      </div>

      <!-- Stats Grid -->
      <div 
        v-if="statsList.length" 
        class="grid grid-cols-2 md:grid-cols-4 gap-4"
      >
        <div
          v-for="(stat, index) in statsList"
          :key="index"
          class="flex flex-col justify-between min-h-[160px] p-6 bg-white border border-slate-100 rounded-2xl shadow-sm relative overflow-hidden"
        >
          <!-- Icon on the right (in LTR: end, in RTL: end) -->
          <div class="flex justify-end text-primary w-full">
            <img 
              :src="getIcon(stat.label)" 
              :alt="stat.label"
              class="w-7 h-7 object-contain"
            />
          </div>

          <!-- Value & Label -->
          <div class="flex flex-col gap-1 w-full text-start">
            <span class="text-[#081628] text-3xl font-bold">
              <UICounter :value="stat.value" />
            </span>
            <span class="text-slate-500 text-sm font-normal">
              {{ stat.label }}
            </span>
          </div>

          <!-- Blue bottom accent bar -->
          <div class="absolute bottom-0 left-0 right-0 h-[7px] bg-primary rounded-b-2xl" />
        </div>
      </div>

    </UIContainer>
  </UISection>
</template>
