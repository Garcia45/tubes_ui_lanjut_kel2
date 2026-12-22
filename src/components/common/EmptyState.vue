<script setup>
import { SearchX, RotateCcw } from 'lucide-vue-next'
import BaseButton from '@/components/common/BaseButton.vue'

defineProps({
  title: {
    type: String,
    default: 'Tidak Ada Proyek yang Cocok'
  },
  description: {
    type: String,
    default:
      'Coba ubah kata kunci pencarian, kategori, atau pilihan anggota untuk melihat seluruh karya Kelompok 2.'
  },
  actionLabel: {
    type: String,
    default: 'Reset Filter'
  }
})

const emit = defineEmits(['reset'])
</script>

<template>
  <div
    data-testid="empty-state"
    class="rounded-2xl border border-dashed border-slate-300 dark:border-slate-700 bg-white/70 dark:bg-slate-900/50 p-10 text-center max-w-xl mx-auto"
  >
    <div
      class="mx-auto mb-4 flex h-14 w-14 items-center justify-center rounded-2xl bg-slate-100 text-slate-500 dark:bg-slate-800 dark:text-slate-400"
    >
      <SearchX class="h-7 w-7" aria-hidden="true" />
    </div>
    <h3 class="text-lg font-bold text-slate-900 dark:text-white">
      {{ title }}
    </h3>
    <p class="mt-2 text-sm text-slate-600 dark:text-slate-400 leading-relaxed">
      {{ description }}
    </p>
    <div class="mt-6 flex justify-center">
      <BaseButton variant="outline" size="md" @click="emit('reset')">
        <RotateCcw class="h-4 w-4" aria-hidden="true" />
        <span>{{ actionLabel }}</span>
      </BaseButton>
    </div>
  </div>
</template>
