<script setup lang="ts">
import { computed } from 'vue'

interface MissionItem {
  icon?: string | null
  altImage?: string | null
  title?: string
  description?: string | null
}

interface OurValues {
  title?: string
  subTitle?: string
  description?: string
  body?: MissionItem[]
}

interface OurVision {
  mission_title?: string
  mission_description?: string
  vision_title?: string
  vision_description?: string
  main_icon?: string | null
  mission_icon?: string | null
  vision_icon?: string | null
  altImage?: string | null
  altVisionIcon?: string | null
  altMissionIcon?: string | null
}

interface ValuesSectionData {
  title?: string
  subTitle?: string
  description?: string
  our_vision?: OurVision | null
  our_values?: OurValues | null
}

interface Props {
  data?: ValuesSectionData | null
  ourVision?: OurVision | null
  ourValues?: OurValues | null
}

const props = defineProps<Props>()

const visionData = computed(() => props.ourVision || props.data?.our_vision)
const valuesData = computed(() => props.ourValues || props.data?.our_values)

// Header
const subTitle = computed(() => props.data?.subTitle)
const title = computed(() => visionData.value?.mission_title || props.data?.title)
const description = computed(() => visionData.value?.mission_description || props.data?.description)

// Left: Image & Vision
const imageSrc = computed(() => visionData.value?.main_icon)
const imageAlt = computed(() => visionData.value?.altImage || visionData.value?.vision_title)
const visionTitle = computed(() => visionData.value?.vision_title)
const visionDescription = computed(() => visionData.value?.vision_description)

// Mission
const missionTitle = computed(() => valuesData.value?.title)
const missionSubtitle = computed(() => valuesData.value?.description)
const missionItems = computed(() => {
  if (valuesData.value?.body?.length) {
    return valuesData.value.body
  }
  return []
})
</script>

<template>
  <UISection class="bg-[#F6F8FC]">
    <UIContainer class="flex flex-col gap-10">
      
      <!-- Section Header -->
      <div v-if="subTitle || title || description" class="flex flex-col gap-3 text-start">
        <span v-if="subTitle" class="text-primary text-sm font-semibold tracking-wider">
          {{ subTitle }}
        </span>
        <h2 v-if="title" class="text-[#081628] text-3xl md:text-4xl font-bold tracking-tight">
          {{ title }}
        </h2>
        <p v-if="description" class="text-slate-500 text-base md:text-lg max-w-3xl mt-1 font-normal leading-relaxed">
          {{ description }}
        </p>
      </div>

      <!-- Main Layout Grid -->
      <div class="grid grid-cols-1 lg:grid-cols-12 gap-8 items-stretch w-full text-start">
        
        <!-- Image & Vision Banner  -->
        <div class="lg:col-span-7 flex flex-col gap-6 justify-between text-start">
          <!-- Image Container -->
          <div v-if="imageSrc" class="w-full h-[320px] md:h-[380px] rounded-2xl overflow-hidden shadow-sm border border-slate-100">
            <img 
              :src="imageSrc" 
              :alt="imageAlt" 
              class="w-full h-full object-cover object-center"
            />
          </div>

          <!-- Our Vision Card Banner -->
          <div v-if="visionTitle || visionDescription" class="bg-primary rounded-2xl p-6 md:p-8 text-white flex flex-col sm:flex-row items-start sm:items-center justify-between gap-6 shadow-sm mt-auto text-start">
            <h3 v-if="visionTitle" class="text-2xl font-bold tracking-tight whitespace-nowrap">
              {{ visionTitle }}
            </h3>
            <p v-if="visionDescription" class="text-white/90 text-sm md:text-[15px] leading-relaxed font-normal flex-1">
              {{ visionDescription }}
            </p>
          </div>
        </div>

        <!-- Our Mission Card -->
        <div v-if="missionTitle || missionSubtitle || missionItems.length" class="lg:col-span-5 bg-white rounded-3xl border border-slate-100 shadow-[0_4px_25px_rgba(0,0,0,0.03)] p-6 md:p-8 flex flex-col justify-between text-start">
          <div>
            <h3 v-if="missionTitle" class="text-[#081628] text-2xl font-bold tracking-tight mb-3">
              {{ missionTitle }}
            </h3>
            <p v-if="missionSubtitle" class="text-slate-500 text-sm leading-relaxed mb-6 font-normal">
              {{ missionSubtitle }}
            </p>
            
            <div v-if="missionItems.length" class="flex flex-col gap-5">
              <div 
                v-for="(item, index) in missionItems" 
                :key="index" 
                class="flex gap-4 items-start text-start"
              >
                <!-- Double digit number format -->
                <span class="text-primary font-bold text-lg leading-none w-8 flex-shrink-0">
                  {{ String(index + 1).padStart(2, '0') }}.
                </span>
                <p v-if="item.title" class="text-slate-600 text-sm leading-relaxed font-normal flex-1">
                  {{ item.title }}
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </UIContainer>
  </UISection>
</template>
