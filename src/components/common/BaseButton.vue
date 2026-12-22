<script setup>
import { computed } from 'vue'
import { Loader2 } from 'lucide-vue-next'

const props = defineProps({
  variant: {
    type: String,
    default: 'primary',
    validator: (value) => ['primary', 'secondary', 'outline', 'ghost', 'danger'].includes(value)
  },
  size: {
    type: String,
    default: 'md',
    validator: (value) => ['sm', 'md', 'lg'].includes(value)
  },
  isLoading: {
    type: Boolean,
    default: false
  },
  disabled: {
    type: Boolean,
    default: false
  },
  type: {
    type: String,
    default: 'button'
  }
})

const emit = defineEmits(['click'])

const isButtonDisabled = computed(() => props.disabled || props.isLoading)

const variantClasses = computed(() => {
  const map = {
    primary:
      'bg-brand-600 text-white hover:bg-brand-700 active:bg-brand-800 shadow-sm hover:shadow-glow focus-visible:ring-brand-500 dark:bg-brand-500 dark:hover:bg-brand-400 dark:text-white',
    secondary:
      'bg-slate-900 text-white hover:bg-slate-800 focus-visible:ring-slate-500 dark:bg-slate-100 dark:text-slate-900 dark:hover:bg-white',
    outline:
      'border border-slate-300 bg-white text-slate-700 hover:bg-slate-50 hover:border-brand-400 hover:text-brand-700 focus-visible:ring-brand-500 dark:border-slate-700 dark:bg-slate-900 dark:text-slate-200 dark:hover:bg-slate-800 dark:hover:border-brand-400',
    ghost:
      'bg-transparent text-slate-700 hover:bg-slate-100 hover:text-slate-900 focus-visible:ring-slate-400 dark:text-slate-300 dark:hover:bg-slate-800 dark:hover:text-white',
    danger:
      'bg-rose-600 text-white hover:bg-rose-700 focus-visible:ring-rose-500 dark:bg-rose-500 dark:hover:bg-rose-600'
  }
  return map[props.variant] || map.primary
})

const sizeClasses = computed(() => {
  const map = {
    sm: 'px-3 py-1.5 text-xs gap-1.5 rounded-lg',
    md: 'px-4 py-2.5 text-sm gap-2 rounded-xl',
    lg: 'px-6 py-3 text-base gap-2.5 rounded-xl'
  }
  return map[props.size] || map.md
})

function handleClick(event) {
  if (isButtonDisabled.value) {
    event.preventDefault()
    return
  }
  emit('click', event)
}
</script>

<template>
  <button
    :type="type"
    :disabled="isButtonDisabled"
    :aria-busy="isLoading ? 'true' : 'false'"
    :data-variant="variant"
    :data-size="size"
    :class="[
      'inline-flex items-center justify-center font-semibold transition-all duration-200 focus:outline-none focus-visible:ring-2 focus-visible:ring-offset-2 dark:focus-visible:ring-offset-slate-950 select-none',
      variantClasses,
      sizeClasses,
      isButtonDisabled ? 'opacity-60 cursor-not-allowed pointer-events-none' : 'cursor-pointer'
    ]"
    @click="handleClick"
  >
    <Loader2
      v-if="isLoading"
      data-testid="base-button-spinner"
      class="h-4 w-4 animate-spin shrink-0"
      aria-hidden="true"
    />
    <span :class="{ 'opacity-90': isLoading }" class="inline-flex items-center gap-2">
      <slot />
    </span>
  </button>
</template>
