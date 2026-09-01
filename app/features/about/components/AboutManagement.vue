<script setup lang="ts">
import { computed } from 'vue'

interface MemberItem {
  title?: string
  description?: string
  image?: string
  altImage?: string | null
  links?: any[]
}

interface BoardMembersData {
  title?: string
  subTitle?: string
  description?: string
  members?: MemberItem[]
}

interface Props {
  data?: BoardMembersData | null
}

const props = defineProps<Props>()

const subTitle = computed(() => props.data?.subTitle)
const title = computed(() => props.data?.title)
const description = computed(() => props.data?.description)
const members = computed(() => props.data?.members || [])

const getParagraphs = (desc?: string) => {
  if (!desc) return []
  return desc.split('\n\n').filter(Boolean)
}
</script>

<template>
  <UISection class="bg-white">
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

      <!-- Leaders List -->
      <div v-if="members.length" class="flex flex-col gap-6 w-full">
        <div 
          v-for="(leader, index) in members" 
          :key="index"
          class="flex flex-col md:flex-row gap-6 md:gap-8 p-6 md:p-8 bg-white border border-slate-100 rounded-[24px] shadow-[0_4px_25px_rgba(0,0,0,0.02)] text-start items-start"
        >
          <!-- Leader Profile Image -->
          <div v-if="leader.image" class="w-full md:w-[240px] h-[260px] rounded-[18px] overflow-hidden flex-shrink-0 border border-slate-50">
            <img 
              :src="leader.image" 
              :alt="leader.altImage || leader.title || 'Leader'" 
              class="w-full h-full object-cover object-center transition-transform duration-300 hover:scale-[1.02]"
            />
          </div>

          <!-- Leader Details -->
          <div class="flex-grow flex flex-col text-start">
            <h3 class="text-[#081628] text-2xl font-bold tracking-tight">
              {{ leader.title }}
            </h3>
            
            <div v-if="leader.description" class="flex flex-col gap-3 text-slate-600 text-[14px] leading-relaxed mt-4 font-normal">
              <p v-for="(p, pIndex) in getParagraphs(leader.description)" :key="pIndex">
                {{ p }}
              </p>
            </div>
          </div>
        </div>
      </div>

    </UIContainer>
  </UISection>
</template>
