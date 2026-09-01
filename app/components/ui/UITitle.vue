<script setup lang="ts">
import { computed } from 'vue'

interface Props {
  as?: 'h1' | 'h2' | 'h3' | 'h4' | 'h5' | 'h6'
  size?: 'xs' | 'sm' | 'md' | 'lg' | 'xl' | '2xl'
  variant?: 'default' | 'primary' | 'muted' | 'white'
}

const props = withDefaults(defineProps<Props>(), {
  as: 'h2',
  size: 'md',
  variant: 'default',
})

const sizeClasses = {
  xs: 'text-lg md:text-xl font-bold tracking-tight',
  sm: 'text-xl md:text-2xl font-bold tracking-tight',
  md: 'text-2xl md:text-3xl font-medium tracking-tight',
  lg: 'text-3xl md:text-[40px] font-medium tracking-tight leading-[1.1]',
  xl: 'text-4xl md:text-[48px] font-semibold tracking-tight leading-[1.1]',
  '2xl': 'text-5xl md:text-[56px] font-semibold tracking-tight leading-[1.1]',
}

const variantClasses = {
  default: 'text-[#081628]',
  primary: 'text-[#0056b3]',
  muted: 'text-slate-500',
  white: 'text-white',
}
</script>

<template>
  <component
    :is="props.as"
    :class="[
      'font-sans transition-all duration-200',
      sizeClasses[props.size],
      variantClasses[props.variant],
    ]"
  >
    <slot />
  </component>
</template>
