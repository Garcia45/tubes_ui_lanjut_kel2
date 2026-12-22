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
      'bg-accent text-paper hover:bg-accent-hover active:bg-accent-hover dark:bg-accent-dark dark:text-obsidian dark:hover:bg-accent-darkHover',
    secondary:
      'bg-ink text-paper hover:bg-ink/90 dark:bg-chalk dark:text-obsidian dark:hover:bg-chalk/90',
    outline:
      'border border-rule bg-cardstock text-ink hover:border-ink/40 hover:bg-stonewarm/60 dark:border-ruleDark dark:bg-folio dark:text-chalk dark:hover:border-pewter/50 dark:hover:bg-surfaceDark',
    ghost:
      'bg-transparent text-muted hover:bg-stonewarm/70 hover:text-ink dark:text-pewter dark:hover:bg-surfaceDark dark:hover:text-chalk',
    danger:
      'bg-crimson text-paper hover:bg-crimson/90 dark:bg-crimson-dark dark:text-obsidian dark:hover:bg-crimson-dark/90'
  }
  return map[props.variant] || map.primary
})

const sizeClasses = computed(() => {
  const map = {
    sm: 'px-3 py-1.5 text-xs gap-1.5 rounded-lg',
    md: 'px-4 py-2.5 text-sm gap-2 rounded-lg',
    lg: 'px-5 py-3 text-sm sm:text-base gap-2 rounded-lg'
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
      'inline-flex items-center justify-center font-semibold tracking-tight transition-colors duration-150 select-none',
      variantClasses,
      sizeClasses,
      isButtonDisabled ? 'opacity-55 cursor-not-allowed pointer-events-none' : 'cursor-pointer'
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
