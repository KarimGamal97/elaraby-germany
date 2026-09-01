<script setup lang="ts">
import { ref, computed, onMounted, onUnmounted } from 'vue'

interface CountryOption {
  code: string
  name: string
  flag: string
}

interface Props {
  modelValue: string
  countryCode?: string
  label?: string
  placeholder?: string
  error?: string
  disabled?: boolean
  required?: boolean
  id?: string
}

const props = withDefaults(defineProps<Props>(), {
  countryCode: '+20',
  placeholder: 'Phone Number',
  disabled: false,
  required: false,
})

const emit = defineEmits<{
  'update:modelValue': [value: string]
  'update:countryCode': [code: string]
  blur: [event: FocusEvent]
  focus: [event: FocusEvent]
}>()

const countries: CountryOption[] = [
  { code: '+20', name: 'Egypt', flag: '🇪🇬' },
  { code: '+49', name: 'Germany', flag: '🇩🇪' },
  { code: '+966', name: 'Saudi Arabia', flag: '🇸🇦' },
  { code: '+971', name: 'UAE', flag: '🇦🇪' },
  { code: '+44', name: 'United Kingdom', flag: '🇬🇧' },
  { code: '+1', name: 'United States', flag: '🇺🇸' },
]

const isOpen = ref(false)
const dropdownRef = ref<HTMLElement | null>(null)
const autoId = useId()
const inputId = computed(() => props.id || autoId)

const selectedCountry = computed(() => {
  return countries.find(c => c.code === props.countryCode) || countries[0]
})

function selectCountry(country: CountryOption) {
  emit('update:countryCode', country.code)
  isOpen.value = false
}

function handleInput(event: Event) {
  const target = event.target as HTMLInputElement
  const sanitized = target.value.replace(/[^\d\s-]/g, '')
  emit('update:modelValue', sanitized)
}

function handleClickOutside(event: MouseEvent) {
  if (dropdownRef.value && !dropdownRef.value.contains(event.target as Node)) {
    isOpen.value = false
  }
}

onMounted(() => {
  if (typeof window !== 'undefined') {
    document.addEventListener('click', handleClickOutside)
  }
})

onUnmounted(() => {
  if (typeof window !== 'undefined') {
    document.removeEventListener('click', handleClickOutside)
  }
})
</script>

<template>
  <div class="w-full flex flex-col gap-1.5 text-left font-['Noto_Sans',sans-serif]">
    <!-- Label -->
    <label
      v-if="props.label"
      :for="inputId"
      class="text-sm font-semibold text-[#081628]"
    >
      {{ props.label }}
      <span v-if="props.required" class="text-red-500">*</span>
    </label>

    <!-- Composite Input Container -->
    <div
      ref="dropdownRef"
      :class="[
        'relative flex items-center w-full rounded-[10px] h-[48px] bg-white border transition-all duration-200',
        props.disabled ? 'bg-slate-50 cursor-not-allowed opacity-60' : 'bg-white',
        props.error
          ? 'border-red-500 ring-1 ring-red-500'
          : isOpen
            ? 'border-[#0056b3] ring-2 ring-[#0056b3]/15'
            : 'border-gray-200 focus-within:border-[#0056b3] focus-within:ring-2 focus-within:ring-[#0056b3]/15'
      ]"
    >
      <!-- Country Selector Button -->
      <div class="relative h-full flex items-center">
        <button
          type="button"
          :disabled="props.disabled"
          class="h-full px-3 flex items-center gap-1.5 text-sm font-medium text-gray-700 hover:text-gray-900 focus:outline-none transition-colors border-e border-gray-200 select-none cursor-pointer"
          @click="isOpen = !isOpen"
        >
          <span class="text-xs font-mono font-semibold">{{ selectedCountry.code }}</span>
          <span class="text-base leading-none">{{ selectedCountry.flag }}</span>
          <svg
            class="w-3.5 h-3.5 text-gray-400 transition-transform duration-200"
            :class="{ 'rotate-180 text-[#0056b3]': isOpen }"
            fill="none"
            stroke="currentColor"
            viewBox="0 0 24 24"
          >
            <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M19 9l-7 7-7-7" />
          </svg>
        </button>

        <!-- Dropdown Menu -->
        <div
          v-if="isOpen"
          class="absolute start-0 top-full mt-1.5 w-52 bg-white rounded-xl shadow-[0_10px_25px_rgba(0,0,0,0.1)] border border-gray-100 py-1.5 z-50 max-h-56 overflow-y-auto"
        >
          <button
            v-for="country in countries"
            :key="country.code"
            type="button"
            class="w-full px-3.5 py-2 text-start text-xs sm:text-sm flex items-center justify-between hover:bg-gray-50 transition-colors cursor-pointer"
            :class="country.code === selectedCountry.code ? 'text-[#0056b3] font-semibold bg-blue-50/50' : 'text-gray-700'"
            @click="selectCountry(country)"
          >
            <div class="flex items-center gap-2">
              <span class="text-base leading-none">{{ country.flag }}</span>
              <span>{{ country.name }}</span>
            </div>
            <span class="font-mono text-gray-400 text-xs">{{ country.code }}</span>
          </button>
        </div>
      </div>

      <!-- Phone Number Input -->
      <input
        :id="inputId"
        type="tel"
        :placeholder="props.placeholder"
        :value="props.modelValue"
        :disabled="props.disabled"
        :required="props.required"
        class="flex-1 h-full px-3.5 text-[15px] text-gray-700 placeholder:text-gray-400 outline-none bg-transparent"
        @input="handleInput"
        @blur="emit('blur', $event)"
        @focus="emit('focus', $event)"
      />
    </div>

    <!-- Error message -->
    <span
      v-if="props.error"
      class="text-xs text-red-500 mt-0.5"
    >
      {{ props.error }}
    </span>
  </div>
</template>
