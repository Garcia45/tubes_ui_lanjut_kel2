<script setup>
defineProps({
  searchQuery: {
    type: String,
    default: ''
  },
  selectedCategory: {
    type: String,
    default: 'Semua'
  },
  selectedMemberId: {
    type: String,
    default: 'all'
  },
  categories: {
    type: Array,
    default: () => ['Semua', 'Web App', 'UI/UX', 'Mobile', 'Game', 'Data']
  },
  members: {
    type: Array,
    default: () => []
  },
  resultCount: {
    type: Number,
    default: 0
  },
  totalCount: {
    type: Number,
    default: 0
  }
})

const emit = defineEmits([
  'update:searchQuery',
  'update:selectedCategory',
  'update:selectedMemberId'
])
</script>

<template>
  <div class="flex flex-col gap-4 md:flex-row md:flex-wrap md:items-center md:gap-x-8">
    <input
      type="search"
      aria-label="Cari proyek"
      placeholder="Cari judul proyek, kategori, atau teknologi"
      class="field w-full md:w-[340px]"
      :value="searchQuery"
      @input="emit('update:searchQuery', $event.target.value)"
    />

    <div role="group" aria-label="Kategori proyek" class="flex flex-wrap gap-x-6">
      <button
        v-for="category in categories"
        :key="category"
        type="button"
        :aria-pressed="category === selectedCategory ? 'true' : 'false'"
        class="min-h-[44px] underline-offset-4 hover:underline"
        :class="category === selectedCategory ? 'font-semibold underline decoration-2' : 'text-ink-soft'"
        @click="emit('update:selectedCategory', category)"
      >
        {{ category }}
      </button>
    </div>

    <select
      aria-label="Filter anggota"
      class="field w-full md:w-auto"
      :value="selectedMemberId"
      @change="emit('update:selectedMemberId', $event.target.value)"
    >
      <option value="all">Semua Anggota</option>
      <option v-for="member in members" :key="member.id" :value="member.id">
        {{ member.name }}
      </option>
    </select>

    <p aria-live="polite" class="text-ink-soft" data-testid="result-count">
      Menampilkan {{ resultCount }} dari {{ totalCount }} proyek
    </p>
  </div>
</template>
