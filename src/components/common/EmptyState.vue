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
      'Ubah kata kunci pencarian, kategori, atau pilihan anggota untuk melihat seluruh karya Kelompok 2.'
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
    class="rounded-card border border-dashed border-rule dark:border-ruleDark bg-cardstock/60 dark:bg-folio/60 p-10 text-center max-w-xl mx-auto"
  >
    <div
      class="mx-auto mb-4 flex h-11 w-11 items-center justify-center rounded-lg bg-stonewarm text-muted dark:bg-surfaceDark dark:text-pewter"
    >
      <SearchX class="h-5 w-5" aria-hidden="true" />
    </div>
    <h3 class="text-base font-bold text-ink dark:text-chalk">
      {{ title }}
    </h3>
    <p class="mt-2 text-sm text-muted dark:text-pewter leading-relaxed">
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
