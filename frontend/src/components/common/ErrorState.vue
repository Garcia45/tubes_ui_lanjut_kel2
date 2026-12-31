<script setup>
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
  <div role="alert" data-testid="error-state" class="px-margin py-16">
    <h2 class="text-heading-lg">{{ title }}</h2>
    <p class="mb-8 mt-4 max-w-[60ch]">{{ message }}</p>
    <BaseButton @click="emit('retry')">{{ retryLabel }}</BaseButton>
  </div>
</template>
