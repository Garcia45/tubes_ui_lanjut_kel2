<script setup>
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
  <div data-testid="empty-state" class="px-margin py-12">
    <h2 class="text-heading-lg">{{ title }}</h2>
    <p class="mb-4 mt-4 max-w-[60ch]">{{ description }}</p>
    <BaseButton variant="text" @click="emit('reset')">{{ actionLabel }}</BaseButton>
  </div>
</template>
