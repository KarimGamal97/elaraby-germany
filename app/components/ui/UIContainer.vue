<script setup lang="ts">
/**
 * UIContainer
 */
interface Props {
  as?: string
  fluid?: boolean
}

const props = withDefaults(defineProps<Props>(), {
  as: 'div',
  fluid: false,
})
</script>

<template>
  <component
    :is="props.as"
    :class="[
      'mx-auto w-full',
      'px-6 md:px-12 xl:px-[50px]',
      !props.fluid && 'max-w-[1440px]',
    ]"
  >
    <slot />
  </component>
</template>
