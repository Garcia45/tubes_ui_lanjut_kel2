<script setup>
import { computed } from 'vue'
import { CheckCircle2, AlertCircle, Info, X } from 'lucide-vue-next'

const props = defineProps({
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

const iconComponent = computed(() => {
  if (props.type === 'error') return AlertCircle
  if (props.type === 'info') return Info
  return CheckCircle2
})

const iconClasses = computed(() => {
  const map = {
    success: 'text-pine dark:text-pine-dark',
    error: 'text-crimson dark:text-crimson-dark',
    info: 'text-accent dark:text-accent-dark'
  }
  return map[props.type] || map.success
})
</script>

<template>
  <Transition name="toast">
    <div
      v-if="show"
      role="status"
      aria-live="polite"
      data-testid="toast-notification"
      class="fixed bottom-5 right-5 z-50 w-[calc(100vw-2.5rem)] max-w-md"
    >
      <div
        class="flex items-start gap-3 rounded-card border border-rule dark:border-ruleDark bg-cardstock dark:bg-folio p-4 shadow-lift dark:shadow-liftDark"
      >
        <component
          :is="iconComponent"
          :class="['h-5 w-5 shrink-0 mt-0.5', iconClasses]"
          aria-hidden="true"
        />

        <div class="flex-1 min-w-0">
          <p class="text-sm font-semibold text-ink dark:text-chalk leading-snug">
            {{
              type === 'error'
                ? 'Terjadi Kendala'
                : type === 'info'
                  ? 'Informasi Sistem'
                  : 'Berhasil'
            }}
          </p>
          <p class="mt-0.5 text-xs sm:text-sm text-muted dark:text-pewter leading-relaxed">
            {{ message }}
          </p>
        </div>

        <button
          type="button"
          aria-label="Tutup notifikasi"
          class="rounded-md p-1 text-muted hover:bg-stonewarm hover:text-ink dark:text-pewter dark:hover:bg-surfaceDark dark:hover:text-chalk transition-colors"
          @click="emit('close')"
        >
          <X class="h-4 w-4" aria-hidden="true" />
        </button>
      </div>
    </div>
  </Transition>
</template>
