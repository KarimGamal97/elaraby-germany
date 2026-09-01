<script setup lang="ts">
import { computed } from 'vue'

interface Props {
  modelValue: string
  label?: string
  placeholder?: string
  error?: string
  disabled?: boolean
  required?: boolean
  id?: string
  name?: string
  rows?: number
}

const props = withDefaults(defineProps<Props>(), {
  disabled: false,
  required: false,
  rows: 4,
})

const emit = defineEmits<{
  'update:modelValue': [value: string]
  blur: [event: FocusEvent]
  focus: [event: FocusEvent]
}>()

const autoId = useId()
const textareaId = computed(() => props.id || autoId)

function handleInput(event: Event) {
  const target = event.target as HTMLTextAreaElement
  emit('update:modelValue', target.value)
}
</script>

<template>
  <div class="w-full flex flex-col gap-1.5 text-left font-['Noto_Sans',sans-serif]">
    <!-- Label -->
    <label
      v-if="props.label"
      :for="textareaId"
      class="text-sm font-semibold text-[#081628]"
    >
      {{ props.label }}
      <span v-if="props.required" class="text-red-500">*</span>
    </label>

    <!-- Textarea wrapper -->
    <div class="relative">
      <textarea
        :id="textareaId"
        :name="props.name"
        :placeholder="props.placeholder"
        :value="props.modelValue"
        :disabled="props.disabled"
        :required="props.required"
        :rows="props.rows"
        :class="[
          'w-full text-gray-700 rounded-[10px] p-[14px] text-[15px] transition-all duration-200 outline-none bg-white border border-gray-200 placeholder:text-gray-400 resize-none',
          props.disabled ? 'bg-slate-50 cursor-not-allowed opacity-60' : 'bg-white',
          props.error
            ? 'border-red-500 ring-1 ring-red-500 focus:border-red-500 focus:ring-red-500'
            : 'focus:border-[#0056b3] focus:ring-2 focus:ring-[#0056b3]/15'
        ]"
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
