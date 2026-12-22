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
    class="rounded-card border border-crimson/30 dark:border-crimson-dark/35 bg-crimson-soft/70 dark:bg-crimson-darkSoft p-8 sm:p-10 max-w-2xl"
  >
    <div class="flex items-start gap-4">
      <div
        class="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg bg-cardstock dark:bg-folio text-crimson dark:text-crimson-dark border border-crimson/20 dark:border-crimson-dark/30"
      >
        <AlertTriangle class="h-5 w-5" aria-hidden="true" />
      </div>
      <div class="space-y-2">
        <h3 class="text-base font-bold text-ink dark:text-chalk">
          {{ title }}
        </h3>
        <p class="text-sm text-muted dark:text-pewter leading-relaxed max-w-[56ch]">
          {{ message }}
        </p>
        <div class="pt-3">
          <BaseButton variant="danger" size="md" @click="emit('retry')">
            <RotateCcw class="h-4 w-4" aria-hidden="true" />
            <span>{{ retryLabel }}</span>
          </BaseButton>
        </div>
      </div>
    </div>
  </div>
</template>
