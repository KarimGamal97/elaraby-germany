<script setup lang="ts">
interface Props {
  as?: string
  size?: 'xs' | 'sm' | 'md' | 'lg' | 'xl'
  variant?: 'default' | 'muted' | 'white' | 'primary'
}

const props = withDefaults(defineProps<Props>(), {
  as: 'p',
  size: 'md',
  variant: 'default',
})

const sizeClasses = {
  xs: 'text-xs leading-normal',
  sm: 'text-sm leading-relaxed',
  md: 'text-base leading-relaxed',
  lg: 'text-lg leading-relaxed',
  xl: 'text-xl leading-relaxed',
}

const variantClasses = {
  default: 'text-slate-800',
  muted: 'text-slate-500',
  white: 'text-white/90',
  primary: 'text-[#0056b3]',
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
