<script setup>
import { AlertTriangle, RotateCcw } from 'lucide-vue-next'
import BaseButton from '@/components/common/BaseButton.vue'

defineProps({
  title: {
    type: String,
    default: 'Gagal Memuat Data Portofolio'
  },
  message: {
    type: String,
    default: 'Terjadi gangguan koneksi saat menghubungi layanan API. Silakan coba beberapa saat lagi.'
  },
  retryLabel: {
    type: String,
    default: 'Coba Lagi'
  }
})

const emit = defineEmits(['retry'])
</script>

<template>
  <div
    role="alert"
    data-testid="error-state"
    class="rounded-2xl border border-rose-200 dark:border-rose-900/60 bg-rose-50/70 dark:bg-rose-950/30 p-8 sm:p-10 text-center max-w-2xl mx-auto"
  >
    <div
      class="mx-auto mb-4 flex h-14 w-14 items-center justify-center rounded-2xl bg-rose-100 text-rose-600 dark:bg-rose-500/20 dark:text-rose-400"
    >
      <AlertTriangle class="h-7 w-7" aria-hidden="true" />
    </div>
    <h3 class="text-lg font-bold text-slate-900 dark:text-white">
      {{ title }}
    </h3>
    <p class="mt-2 text-sm text-slate-600 dark:text-slate-300 leading-relaxed max-w-lg mx-auto">
      {{ message }}
    </p>
    <div class="mt-6 flex justify-center">
      <BaseButton variant="danger" size="md" @click="emit('retry')">
        <RotateCcw class="h-4 w-4" aria-hidden="true" />
        <span>{{ retryLabel }}</span>
      </BaseButton>
    </div>
  </div>
</template>
