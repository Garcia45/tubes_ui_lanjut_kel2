<script setup>
/** Blok polos berukuran sama dengan isi aslinya selama data dimuat. */
defineProps({
  variant: {
    type: String,
    default: 'members',
    validator: (value) => ['members', 'rows', 'page'].includes(value)
  }
})

const nameWidths = ['45%', '85%', '80%', '70%', '75%', '80%']
</script>

<template>
  <div data-testid="skeleton" role="status">
    <span class="sr-only">Memuat data</span>

    <div v-if="variant === 'members'" class="grid grid-cols-3 gap-x-0.5 gap-y-5 md:mx-margin md:grid-cols-6">
      <div v-for="(width, index) in nameWidths" :key="index">
        <div class="aspect-square bg-idle-box" />
        <div class="ml-3 mt-3 h-6 bg-idle-box md:ml-0 md:h-8" :style="{ width }" />
      </div>
    </div>

    <div v-else-if="variant === 'rows'" class="grid gap-0.5">
      <div v-for="n in 4" :key="n" class="h-24 bg-idle-box" />
    </div>

    <div v-else>
      <div class="h-[320px] bg-idle-box" />
      <div class="grid gap-4 px-margin py-16">
        <div class="h-10 w-1/3 bg-idle-box" />
        <div class="h-6 w-2/3 bg-idle-box" />
        <div class="h-6 w-1/2 bg-idle-box" />
      </div>
    </div>
  </div>
</template>
