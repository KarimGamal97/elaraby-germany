<script setup lang="ts">
import { ref, watch, onMounted, onUnmounted } from 'vue'

interface Props {
  value: string | number
  duration?: number
  threshold?: number
}

const props = withDefaults(defineProps<Props>(), {
  value: '',
  duration: 2000,
  threshold: 0.2,
})

const elementRef = ref<HTMLElement | null>(null)
const displayValue = ref<string>('')
let hasAnimated = false
let observer: IntersectionObserver | null = null

function parseStat(raw: string | number) {
  const str = String(raw ?? '').trim()
  const match = str.match(/^([^\d]*)([\d,.]+)(.*)$/)
  if (!match) {
    return { prefix: '', number: 0, suffix: str, hasComma: false }
  }
  const prefix = match[1] || ''
  const numStr = match[2] || '0'
  const suffix = match[3] || ''
  const hasComma = numStr.includes(',')
  const number = parseFloat(numStr.replace(/,/g, '')) || 0
  return { prefix, number, suffix, hasComma }
}

const reset = () => {
  const p = parseStat(props.value)
  displayValue.value = `${p.prefix}0${p.suffix}`
}

const startCounting = () => {
  if (hasAnimated || !props.value) return
  hasAnimated = true

  const p = parseStat(props.value)
  if (p.number === 0) {
    displayValue.value = String(props.value)
    return
  }

  const startTime = performance.now()

  const step = (currentTime: number) => {
    const elapsed = currentTime - startTime
    const progress = Math.min(elapsed / props.duration, 1)
    // Ease-out cubic curve
    const ease = 1 - Math.pow(1 - progress, 3)

    const current = Math.round(p.number * ease)
    const formattedNumber = p.hasComma
      ? current.toLocaleString('en-US')
      : String(current)

    displayValue.value = `${p.prefix}${formattedNumber}${p.suffix}`

    if (progress < 1) {
      requestAnimationFrame(step)
    } else {
      displayValue.value = String(props.value)
    }
  }

  requestAnimationFrame(step)
}

onMounted(() => {
  reset()
  if (typeof IntersectionObserver !== 'undefined' && elementRef.value) {
    observer = new IntersectionObserver(
      (entries) => {
        if (entries[0]?.isIntersecting) {
          startCounting()
          if (observer && elementRef.value) {
            observer.unobserve(elementRef.value)
          }
        }
      },
      { threshold: props.threshold }
    )
    observer.observe(elementRef.value)
  } else {
    displayValue.value = String(props.value)
  }
})

watch(
  () => props.value,
  () => {
    hasAnimated = false
    reset()
    if (observer && elementRef.value) {
      observer.observe(elementRef.value)
    }
  }
)

onUnmounted(() => {
  if (observer) {
    observer.disconnect()
  }
})
</script>

<template>
  <span ref="elementRef" class="tabular-nums">
    {{ displayValue || value }}
  </span>
</template>
