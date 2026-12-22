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

const styleClasses = computed(() => {
  const map = {
    success:
      'border-emerald-200 bg-white text-slate-900 dark:border-emerald-800/70 dark:bg-slate-900 dark:text-slate-100',
    error:
      'border-rose-200 bg-white text-slate-900 dark:border-rose-800/70 dark:bg-slate-900 dark:text-slate-100',
    info:
      'border-brand-200 bg-white text-slate-900 dark:border-brand-800/70 dark:bg-slate-900 dark:text-slate-100'
  }
  return map[props.type] || map.success
})

const iconClasses = computed(() => {
  const map = {
    success: 'text-emerald-500 bg-emerald-50 dark:bg-emerald-500/15',
    error: 'text-rose-500 bg-rose-50 dark:bg-rose-500/15',
    info: 'text-brand-500 bg-brand-50 dark:bg-brand-500/15'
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
        :class="[
          'flex items-start gap-3.5 rounded-2xl border p-4 shadow-xl shadow-slate-900/10 dark:shadow-black/40',
          styleClasses
        ]"
      >
        <div
          :class="['flex h-9 w-9 shrink-0 items-center justify-center rounded-xl', iconClasses]"
        >
          <component :is="iconComponent" class="h-5 w-5" aria-hidden="true" />
        </div>

        <div class="flex-1 pt-0.5">
          <p class="text-sm font-semibold leading-snug">
            {{
              type === 'error'
                ? 'Terjadi Kendala'
                : type === 'info'
                  ? 'Informasi Sistem'
                  : 'Berhasil'
            }}
          </p>
          <p class="mt-0.5 text-xs sm:text-sm text-slate-600 dark:text-slate-300 leading-relaxed">
            {{ message }}
          </p>
        </div>

        <button
          type="button"
          aria-label="Tutup notifikasi"
          class="rounded-lg p-1 text-slate-400 hover:bg-slate-100 hover:text-slate-600 dark:hover:bg-slate-800 dark:hover:text-slate-200 transition-colors"
          @click="emit('close')"
        >
          <X class="h-4 w-4" aria-hidden="true" />
        </button>
      </div>
    </div>
  </Transition>
</template>
