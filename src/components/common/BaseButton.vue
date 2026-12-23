<script setup>
import { computed } from 'vue'

const props = defineProps({
  variant: {
    type: String,
    default: 'primary',
    validator: (value) => ['primary', 'text'].includes(value)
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

const variantClasses = computed(() =>
  props.variant === 'text'
    ? 'text-link'
    : 'press inline-flex h-[52px] items-center md:h-[44px] justify-center gap-3 rounded-control bg-ink px-6 text-body font-semibold text-page hover:bg-ink-hover'
)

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
    :class="[variantClasses, isButtonDisabled ? 'cursor-not-allowed' : 'cursor-pointer']"
    @click="handleClick"
  >
    <span
      v-if="isLoading"
      data-testid="base-button-spinner"
      class="h-5 w-5 shrink-0 animate-spin rounded-full border-2 border-current border-t-transparent"
      aria-hidden="true"
    />
    <slot />
  </button>
</template>
