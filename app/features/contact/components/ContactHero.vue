<script setup lang="ts">
interface Props {
  title?: string | null
  subtitle?: string | null
}

defineProps<Props>()
</script>

<template>
  <section v-if="title || subtitle" class="w-full px-4 md:px-8 pt-12 pb-6 bg-white text-center">
    <div class="max-w-3xl mx-auto flex flex-col items-center gap-4">
      <h1 v-if="title" class="text-slate-900 text-4xl md:text-[48px] font-bold tracking-tight">
        {{ title }}
      </h1>
      <p v-if="subtitle" class="text-slate-500 text-sm md:text-base max-w-2xl leading-relaxed font-normal">
        {{ subtitle }}
      </p>
    </div>
  </section>
</template>
