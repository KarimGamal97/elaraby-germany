<script setup lang="ts">
/**
 * UISelect
 */

export interface SelectOption {
  label: string
  value: string | number
  icon?: string
  flag?: string
  altImage?: string
}

interface Props {
  modelValue: string | number
  options: (SelectOption | string)[]
  placeholder?: string
  disabled?: boolean
  size?: 'sm' | 'md' | 'lg'
  variant?: 'pill' | 'form'
  fullWidth?: boolean
}

const props = withDefaults(defineProps<Props>(), {
  placeholder: 'Select option',
  disabled: false,
  size: 'md',
  variant: 'pill',
  fullWidth: false,
})

const emit = defineEmits<{
  'update:modelValue': [value: string | number]
  change: [value: string | number]
}>()

const isOpen = ref(false)
const rootRef = ref<HTMLElement | null>(null)

const normalizedOptions = computed<SelectOption[]>(() => {
  return props.options.map(opt => {
    if (typeof opt === 'string') {
      return { label: opt, value: opt }
    }
    return opt
  })
})

const selectedOption = computed(() =>
  normalizedOptions.value.find(
    opt => String(opt.value).toLowerCase() === String(props.modelValue).toLowerCase(),
  ),
)

function toggleOpen(): void {
  if (props.disabled) return
  isOpen.value = !isOpen.value
}

function selectOption(option: SelectOption): void {
  emit('update:modelValue', option.value)
  emit('change', option.value)
  isOpen.value = false
}

// Click outside handler
function handleClickOutside(event: MouseEvent): void {
  if (rootRef.value && !rootRef.value.contains(event.target as Node)) {
    isOpen.value = false
  }
}

// Keydown handler (Escape)
function handleKeydown(event: KeyboardEvent): void {
  if (event.key === 'Escape') {
    isOpen.value = false
  }
}

onMounted(() => {
  if (typeof window !== 'undefined') {
    window.addEventListener('click', handleClickOutside)
    window.addEventListener('keydown', handleKeydown)
  }
})

onUnmounted(() => {
  if (typeof window !== 'undefined') {
    window.removeEventListener('click', handleClickOutside)
    window.removeEventListener('keydown', handleKeydown)
  }
})
</script>

<template>
  <div
    ref="rootRef"
    :class="['relative text-left font-[\'Noto_Sans\',sans-serif]', (fullWidth || variant === 'form') ? 'w-full' : 'inline-block w-auto']"
  >
    <!-- Trigger Button -->
    <button
      type="button"
      :class="[
        'flex items-center justify-between transition-all duration-200 focus:outline-none',
        disabled ? 'opacity-50 cursor-not-allowed' : 'cursor-pointer',
        variant === 'form'
          ? 'w-full text-gray-600 border-0 bg-white shadow-sm rounded-[10px] h-[46px] px-[12px] text-[16px] text-left'
          : 'rounded-full border bg-surface border-border hover:border-secondary text-white font-medium gap-2.5 px-4 py-2.5 text-sm',
        isOpen ? (variant === 'form' ? 'ring-1 ring-black/30' : 'border-secondary ring-1 ring-secondary/30') : '',
      ]"
      :disabled="disabled"
      :aria-expanded="isOpen"
      aria-haspopup="listbox"
      @click="toggleOpen"
    >
      <span
        :class="[
          'flex items-center gap-2 truncate',
          variant === 'form'
            ? (props.modelValue ? 'text-[#081628]' : 'text-[#081628]/50')
            : 'text-[#081628]'
        ]"
      >
        <img
          v-if="selectedOption?.flag"
          :src="selectedOption.flag"
          :alt="selectedOption.altImage || selectedOption.label"
          class="w-4 h-4 object-cover rounded-full shrink-0"
        />
        <span v-else-if="selectedOption?.icon" aria-hidden="true">{{ selectedOption.icon }}</span>
        <span>{{ selectedOption?.label ?? placeholder }}</span>
      </span>

      <!-- Chevron Icon -->
      <svg
        :class="[
          'w-5 h-5 text-[#081628]/50 transition-transform duration-200 shrink-0 ml-2',
          isOpen ? 'rotate-180 text-[#081628]' : ''
        ]"
        viewBox="0 0 20 20"
        fill="currentColor"
        aria-hidden="true"
      >
        <path
          fill-rule="evenodd"
          d="M5.23 7.21a.75.75 0 011.06.02L10 11.168l3.71-3.938a.75.75 0 111.08 1.04l-4.25 4.5a.75.75 0 01-1.08 0l-4.25-4.5a.75.75 0 01.02-1.06z"
          clip-rule="evenodd"
        />
      </svg>
    </button>

    <!-- Dropdown Menu -->
    <Transition
      enter-active-class="transition duration-150 ease-out"
      enter-from-class="transform scale-95 opacity-0 -translate-y-1"
      enter-to-class="transform scale-100 opacity-100 translate-y-0"
      leave-active-class="transition duration-100 ease-in"
      leave-from-class="transform scale-100 opacity-100 translate-y-0"
      leave-to-class="transform scale-95 opacity-0 -translate-y-1"
    >
      <ul
        v-if="isOpen"
        :class="[
          'absolute left-0 right-0 mt-2 z-50 rounded-[12px] border shadow-[0_8px_24px_rgba(0,0,0,0.12)] p-1.5 flex flex-col gap-1 focus:outline-none max-h-[240px] overflow-y-auto custom-scrollbar',
          variant === 'form' ? 'bg-white border-slate-200' : 'bg-[#150027] border-[#3d3d3d] backdrop-blur-xl',
          variant === 'form' ? 'w-full' : 'min-w-[160px]'
        ]"
        role="listbox"
      >
        <li
          v-for="option in normalizedOptions"
          :key="option.value"
          :class="[
            'flex items-center gap-2.5 px-3.5 py-2.5 rounded-[8px] text-sm cursor-pointer transition-all duration-150',
            variant === 'form'
              ? (String(option.value).toLowerCase() === String(props.modelValue).toLowerCase()
                ? 'bg-[#0055B8]/10 text-[#0055B8] font-semibold'
                : 'text-[#081628] hover:bg-slate-50')
              : (String(option.value).toLowerCase() === String(props.modelValue).toLowerCase()
                ? 'bg-[rgba(0,85,184,0.2)] text-white font-medium border border-[rgba(0,85,184,0.4)]'
                : 'text-white/80 hover:bg-[rgba(0,85,184,0.15)] hover:text-white'),
          ]"
          role="option"
          :aria-selected="String(option.value).toLowerCase() === String(props.modelValue).toLowerCase()"
          @click="selectOption(option)"
        >
          <img
            v-if="option.flag"
            :src="option.flag"
            :alt="option.altImage || option.label"
            class="w-4 h-4 object-cover rounded-full shrink-0"
          />
          <span v-else-if="option.icon" aria-hidden="true">{{ option.icon }}</span>
          <span class="flex-1 truncate">{{ option.label }}</span>

          <span v-if="String(option.value).toLowerCase() === String(props.modelValue).toLowerCase()" :class="variant === 'form' ? 'text-[#0055B8]' : 'text-[#0055B8]'" class="text-xs font-bold"></span>
        </li>
      </ul>
    </Transition>
  </div>
</template>

<style scoped>
.custom-scrollbar::-webkit-scrollbar {
  width: 6px;
}
.custom-scrollbar::-webkit-scrollbar-track {
  background: rgba(0, 0, 0, 0.04);
  border-radius: 4px;
}
.custom-scrollbar::-webkit-scrollbar-thumb {
  background: rgba(0, 85, 184, 0.4);
  border-radius: 4px;
}
.custom-scrollbar::-webkit-scrollbar-thumb:hover {
  background: rgba(0, 85, 184, 0.7);
}
</style>
