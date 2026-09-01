<script setup lang="ts">
/**
 * UISection
 *
 * Standard section wrapper with consistent vertical padding.
 * All home sections should be wrapped in UISection.
 */
interface Props {
  as?: string
  /** Additional background class or style override */
  noPadding?: boolean
}

const props = withDefaults(defineProps<Props>(), {
  as: 'section',
  noPadding: false,
})
</script>

<template>
  <component
    :is="props.as"
    :class="['w-full', !props.noPadding && 'py-[60px] md:py-[80px]']"
  >
    <slot />
  </component>
</template>
