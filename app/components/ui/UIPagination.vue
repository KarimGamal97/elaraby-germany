<script setup lang="ts">
import { computed } from 'vue'

interface Props {
  currentPage: number
  totalPages: number
}

const props = defineProps<Props>()

const emit = defineEmits<{
  (e: 'change-page', page: number): void
}>()

const pages = computed(() => {
  const list: (number | string)[] = []
  const total = props.totalPages
  const current = props.currentPage

  if (total <= 5) {
    for (let i = 1; i <= total; i++) list.push(i)
    return list
  }

  list.push(1)

  if (current > 3) {
    list.push('...')
  }

  const start = Math.max(2, current - 1)
  const end = Math.min(total - 1, current + 1)

  for (let i = start; i <= end; i++) {
    list.push(i)
  }

  if (current < total - 2) {
    list.push('...')
  }

  list.push(total)

  return list
})

function onPageClick(page: number | string): void {
  if (typeof page === 'number' && page !== props.currentPage) {
    emit('change-page', page)
  }
}
</script>

<template>
  <nav class="flex items-center justify-center gap-2 py-8" aria-label="Pagination Navigation">
    <!-- Previous Button -->
    <button
      type="button"
      :disabled="props.currentPage <= 1"
      class="px-4 py-2 rounded-xl text-sm font-medium transition-colors bg-white text-slate-700 border border-slate-200 hover:bg-slate-50 disabled:opacity-40 disabled:cursor-not-allowed"
      aria-label="Previous Page"
      @click="onPageClick(props.currentPage - 1)"
    >
      Previous
    </button>

    <!-- Page Numbers -->
    <button
      v-for="(p, idx) in pages"
      :key="idx"
      type="button"
      :disabled="p === '...'"
      :class="[
        'w-10 h-10 rounded-xl text-sm font-medium transition-colors flex items-center justify-center',
        p === props.currentPage
          ? 'bg-[#0056b3] text-white font-bold shadow-sm'
          : p === '...'
            ? 'bg-transparent text-slate-400 cursor-default'
            : 'bg-white text-slate-700 border border-slate-200 hover:bg-slate-50',
      ]"
      @click="onPageClick(p)"
    >
      {{ p }}
    </button>

    <!-- Next Button -->
    <button
      type="button"
      :disabled="props.currentPage >= props.totalPages"
      class="px-4 py-2 rounded-xl text-sm font-medium transition-colors bg-white text-slate-700 border border-slate-200 hover:bg-slate-50 disabled:opacity-40 disabled:cursor-not-allowed"
      aria-label="Next Page"
      @click="onPageClick(props.currentPage + 1)"
    >
      Next
    </button>
  </nav>
</template>
