<script setup lang="ts">
import { computed } from 'vue'

interface MissionBodyItem {
  icon?: string | null
  altImage?: string | null
  title: string
  description?: string | null
}

interface OurValuesData {
  title?: string
  body?: MissionBodyItem[]
}

interface OurVisionData {
  mission_title?: string
  mission_description?: string
  vision_title?: string
  vision_description?: string
  main_icon?: string
  mission_icon?: string | null
  vision_icon?: string | null
  altImage?: string
  altVisionIcon?: string | null
  altMissionIcon?: string | null
}

interface ValuesData {
  title?: string
  subTitle?: string
  description?: string
  our_vision?: OurVisionData
  our_values?: OurValuesData
}

interface Props {
  data?: ValuesData | null
}

const props = defineProps<Props>()

// Header
const subtitle = computed(() => props.data?.subTitle)
const title = computed(() => props.data?.title)
const description = computed(() => props.data?.description)

// Left Side: Our Mission (our_values in API)
const missionTitle = computed(() => props.data?.our_values?.title)
const missionItems = computed(() => props.data?.our_values?.body || [])

// Our Values (mission_title / mission_description in our_vision)
const valuesTitle = computed(() => props.data?.our_vision?.mission_title)
const valuesDescription = computed(() => props.data?.our_vision?.mission_description)
const valuesIcon = computed(() => props.data?.our_vision?.mission_icon)

// Our Vision (vision_title / vision_description in our_vision)
const visionTitle = computed(() => props.data?.our_vision?.vision_title)
const visionDescription = computed(() => props.data?.our_vision?.vision_description)
const visionIcon = computed(() => props.data?.our_vision?.vision_icon)

// Image Collage
const imageSrc = computed(() => props.data?.our_vision?.main_icon || null)
const imageAlt = computed(() => props.data?.our_vision?.altImage || 'Values, Vision & Mission')
</script>

<template>
  <UISection v-if="title || subtitle || description || missionItems.length || valuesTitle || visionTitle" class="bg-surface">
    <UIContainer class="flex flex-col gap-12">
      <!-- Section Header -->
      <div v-if="title || subtitle || description" class="flex flex-col gap-3">
        <span v-if="subtitle" class="text-primary text-sm font-semibold tracking-wider">
          {{ subtitle }}
        </span>
        <h2 v-if="title" class="text-text-default text-3xl md:text-[44px] font-medium leading-[1.1] tracking-tight">
          {{ title }}
        </h2>
        <p v-if="description" class="text-text-muted text-base md:text-lg leading-relaxed mt-2 max-w-[600px]">
          {{ description }}
        </p>
      </div>

      <!-- Main Layout Grid -->
      <div class="grid grid-cols-1 lg:grid-cols-12 gap-8 items-stretch w-full">
        
        <!-- Our Mission Card -->
        <div v-if="missionItems.length || missionTitle" class="lg:col-span-5 bg-white rounded-card shadow-card p-8 md:p-10 flex flex-col justify-between border border-border/40">
          <div>
            <h3 v-if="missionTitle" class="text-text-default text-2xl font-medium tracking-tight mb-6">
              {{ missionTitle }}
            </h3>
            
            <div v-if="missionItems.length" class="flex flex-col gap-6">
              <div 
                v-for="(item, index) in missionItems" 
                :key="index" 
                class="flex gap-4 items-start"
              >
                <!-- Double digit number format -->
                <span class="text-primary text-lg md:text-xl leading-none w-10 flex-shrink-0">
                  {{ String(index + 1).padStart(2, '0') }}.
                </span>
                <p class="text-text-muted text-[15px] leading-relaxed">
                  {{ item.title }}
                </p>
              </div>
            </div>
          </div>
        </div>

        <!-- Values, Vision & Image Collage -->
        <div :class="missionItems.length || missionTitle ? 'lg:col-span-7' : 'lg:col-span-12'" class="flex flex-col gap-6 justify-between">
          
          <!-- Our Values Card -->
          <div v-if="valuesTitle || valuesDescription" class="bg-primary rounded-card p-8 md:p-10 text-white flex flex-col gap-3 shadow-card hover:bg-primary-hover transition-colors duration-200">
            <div class="flex items-center gap-3">
              <img v-if="valuesIcon" :src="valuesIcon" alt="" class="w-6 h-6 object-contain brightness-0 invert" />
              <h3 class="text-2xl font-medium tracking-tight">
                {{ valuesTitle }}
              </h3>
            </div>
            <p v-if="valuesDescription" class="text-white/80 text-sm md:text-base leading-relaxed">
              {{ valuesDescription }}
            </p>
          </div>

          <!-- Our Vision Card -->
          <div v-if="visionTitle || visionDescription" class="bg-primary rounded-card p-8 md:p-10 text-white flex flex-col gap-3 shadow-card hover:bg-primary-hover transition-colors duration-200">
            <div class="flex items-center gap-3">
              <img v-if="visionIcon" :src="visionIcon" alt="" class="w-6 h-6 object-contain brightness-0 invert" />
              <h3 class="text-2xl font-medium tracking-tight">
                {{ visionTitle }}
              </h3>
            </div>
            <p v-if="visionDescription" class="text-white/80 text-sm md:text-base leading-relaxed">
              {{ visionDescription }}
            </p>
          </div>

          <!-- Image Collage -->
          <div v-if="imageSrc" class="w-full h-[220px] rounded-card overflow-hidden shadow-card border border-border/40">
            <img 
              :src="imageSrc" 
              :alt="imageAlt" 
              class="w-full h-full object-cover object-center transition-transform duration-300 hover:scale-[1.01]"
            />
          </div>
        </div>
      </div>
    </UIContainer>
  </UISection>
</template>
