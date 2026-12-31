<script setup>
defineProps({
  show: {
    type: Boolean,
    default: false
  },
  message: {
    type: String,
    default: ''
  },
  type: {
    type: String,
    default: 'success',
    validator: (value) => ['success', 'error', 'info'].includes(value)
  }
})

const emit = defineEmits(['close'])
</script>

<template>
  <div
    :role="type === 'error' ? 'alert' : 'status'"
    aria-live="polite"
    class="fixed inset-x-5 bottom-5 z-50 md:left-auto md:w-[480px]"
    :class="{ 'pointer-events-none': !show }"
  >
    <Transition name="toast">
      <div
        v-if="show"
        data-testid="toast-notification"
        :data-type="type"
        class="flex items-center justify-between gap-5 rounded-control bg-ink px-5 py-3 text-page dark:border dark:border-ink-soft dark:bg-idle-box dark:text-ink"
      >
        <p>{{ message }}</p>
        <button type="button" class="text-link shrink-0" @click="emit('close')">Tutup</button>
      </div>
    </Transition>
  </div>
</template>
