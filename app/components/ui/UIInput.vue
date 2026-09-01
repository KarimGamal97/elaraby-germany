<script setup lang="ts">
import { ref, computed } from 'vue'

interface Props {
  modelValue: string | number
  label?: string
  placeholder?: string
  type?: string
  error?: string
  disabled?: boolean
  required?: boolean
  id?: string
  name?: string
  showPasswordToggle?: boolean
}

const props = withDefaults(defineProps<Props>(), {
  type: 'text',
  disabled: false,
  required: false,
  showPasswordToggle: false,
})

const emit = defineEmits<{
  'update:modelValue': [value: string]
  blur: [event: FocusEvent]
  focus: [event: FocusEvent]
}>()

const autoId = useId()
const inputId = computed(() => props.id || autoId)
const isPasswordVisible = ref(false)

const effectiveType = computed(() => {
  if (props.type === 'password' || props.showPasswordToggle) {
    return isPasswordVisible.value ? 'text' : 'password'
  }
  return props.type
})

const isPasswordField = computed(() => props.type === 'password' || props.showPasswordToggle)

function handleInput(event: Event) {
  const target = event.target as HTMLInputElement
  emit('update:modelValue', target.value)
}

function togglePasswordVisibility() {
  isPasswordVisible.value = !isPasswordVisible.value
}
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

    <!-- Input wrapper -->
    <div class="relative flex items-center">
      <!-- Prefix Slot -->
      <div v-if="$slots.prefix" class="absolute inset-y-0 start-0 flex items-center ps-3 z-10 pointer-events-none">
        <slot name="prefix" />
      </div>

      <input
        :id="inputId"
        :type="effectiveType"
        :name="props.name"
        :placeholder="props.placeholder"
        :value="props.modelValue"
        :disabled="props.disabled"
        :required="props.required"
        :class="[
          'w-full text-gray-700 rounded-[10px] h-[48px] px-[14px] text-[15px] transition-all duration-200 outline-none bg-white border border-gray-200 placeholder:text-gray-400',
          $slots.prefix ? 'ps-10' : '',
          isPasswordField || $slots.suffix ? 'pe-11' : '',
          props.disabled ? 'bg-slate-50 cursor-not-allowed opacity-60' : 'bg-white',
          props.error
            ? 'border-red-500 ring-1 ring-red-500 focus:border-red-500 focus:ring-red-500'
            : 'focus:border-[#0056b3] focus:ring-2 focus:ring-[#0056b3]/15'
        ]"
        @input="handleInput"
        @blur="emit('blur', $event)"
        @focus="emit('focus', $event)"
      />

      <!-- Password Eye Toggle -->
      <button
        v-if="isPasswordField"
        type="button"
        tabindex="-1"
        class="absolute inset-y-0 end-0 flex items-center pe-3 text-gray-400 hover:text-gray-600 focus:outline-none transition-colors cursor-pointer"
        @click="togglePasswordVisibility"
      >
        <!-- Eye Open -->
        <svg
          v-if="isPasswordVisible"
          class="w-5 h-5"
          fill="none"
          stroke="currentColor"
          viewBox="0 0 24 24"
        >
          <path stroke-linecap="round" stroke-linejoin="round" stroke-width="1.8" d="M15 12a3 3 0 11-6 0 3 3 0 016 0z" />
          <path stroke-linecap="round" stroke-linejoin="round" stroke-width="1.8" d="M2.458 12C3.732 7.943 7.523 5 12 5c4.478 0 8.268 2.943 9.542 7-1.274 4.057-5.064 7-9.542 7-4.477 0-8.268-2.943-9.542-7z" />
        </svg>
        <!-- Eye Crossed / Closed -->
        <svg
          v-else
          class="w-5 h-5"
          fill="none"
          stroke="currentColor"
          viewBox="0 0 24 24"
        >
          <path stroke-linecap="round" stroke-linejoin="round" stroke-width="1.8" d="M13.875 18.825A10.05 10.05 0 0112 19c-4.478 0-8.268-2.943-9.543-7a9.97 9.97 0 011.563-3.029m5.858.908a3 3 0 114.243 4.243M9.878 9.878l4.242 4.242M9.88 9.88l-3.29-3.29m7.532 7.532l3.29 3.29M3 3l18 18" />
        </svg>
      </button>

      <!-- Suffix Slot -->
      <div v-else-if="$slots.suffix" class="absolute inset-y-0 end-0 flex items-center pe-3">
        <slot name="suffix" />
      </div>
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
