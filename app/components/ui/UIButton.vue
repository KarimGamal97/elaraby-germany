<script setup lang="ts">
/**
 * UIButton
 *
 * Primary CTA, Ghost, Secondary, and Outline buttons.
 * Supports both `href` and `to` for routing/navigation.
 */
export type ButtonVariant = 'primary' | 'secondary' | 'outline' | 'ghost'

interface Props {
  variant?: ButtonVariant
  size?: 'sm' | 'md' | 'lg'
  href?: string
  to?: string
  external?: boolean
  disabled?: boolean
  type?: 'button' | 'submit' | 'reset'
}

const props = withDefaults(defineProps<Props>(), {
  variant: 'primary',
  size: 'md',
  external: false,
  disabled: false,
  type: 'button',
})

const sizeClasses: Record<NonNullable<Props['size']>, string> = {
  sm: 'px-4 py-2 text-xs sm:text-sm gap-1.5',
  md: 'px-5 py-2.5 text-sm gap-2',
  lg: 'px-6 py-3 text-base sm:text-lg gap-2.5',
}

const variantClasses: Record<ButtonVariant, string> = {
  primary:
    'bg-[#0056b3] text-white hover:bg-[#004085] hover:shadow-lg border border-transparent',
  secondary:
    'bg-white text-slate-700 border border-slate-200 hover:border-[#0056b3] hover:text-[#0056b3] hover:shadow-sm',
  outline:
    'bg-transparent text-[#0056b3] border border-[#0056b3] hover:bg-[#0056b3]/5',
  ghost:
    'bg-transparent text-slate-700 hover:text-[#0056b3] border border-transparent',
}

const resolvedHref = computed(() => {
  const target = props.to || props.href
  if (!target) return null
  if (props.external || target.startsWith('http') || target.startsWith('#')) return target
  return target
})
</script>

<template>
  <NuxtLink
    v-if="resolvedHref && !props.external"
    :to="resolvedHref"
    :class="[
      'inline-flex items-center justify-center rounded-xl font-medium transition-all duration-200 focus:outline-none cursor-pointer',
      sizeClasses[props.size],
      variantClasses[props.variant],
      props.disabled ? 'opacity-50 pointer-events-none' : '',
    ]"
  >
    <slot />
  </NuxtLink>

  <a
    v-else-if="resolvedHref && props.external"
    :href="resolvedHref"
    target="_blank"
    rel="noopener noreferrer"
    :class="[
      'inline-flex items-center justify-center rounded-xl font-medium transition-all duration-200 focus:outline-none cursor-pointer',
      sizeClasses[props.size],
      variantClasses[props.variant],
      props.disabled ? 'opacity-50 pointer-events-none' : '',
    ]"
  >
    <slot />
  </a>

  <button
    v-else
    :type="props.type"
    :disabled="props.disabled"
    :class="[
      'inline-flex items-center justify-center rounded-xl font-medium transition-all duration-200 focus:outline-none cursor-pointer',
      sizeClasses[props.size],
      variantClasses[props.variant],
      props.disabled ? 'opacity-50 cursor-not-allowed' : '',
    ]"
  >
    <slot />
  </button>
</template>
