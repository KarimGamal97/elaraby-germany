<script setup lang="ts">
interface Props {
  to?: string
  text?: string
  target?: string
  external?: boolean
}

const props = withDefaults(defineProps<Props>(), {
  to: '#',
  text: '',
  target: undefined,
  external: false,
})
</script>

<template>
  <NuxtLink 
    :to="props.to" 
    :target="props.target"
    :rel="props.target === '_blank' ? 'noopener noreferrer' : undefined"
    :external="props.external || props.target === '_blank'"
    class="inline-flex items-center gap-1.5 text-primary text-sm font-medium hover:underline self-start underline-offset-2"
  >
    <span>{{ props.text || $t('action.readMoreUpper') }}</span>
    <img src="@/assets/arrow.svg" alt="arrow-icon" class="w-3 h-3 rtl:rotate-180" />
  </NuxtLink>
</template>
