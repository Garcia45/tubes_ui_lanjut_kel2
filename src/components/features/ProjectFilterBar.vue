<script setup>
import { Search, X, Users, RotateCcw, SlidersHorizontal } from 'lucide-vue-next'
import BaseButton from '@/components/common/BaseButton.vue'

defineProps({
  searchQuery: {
    type: String,
    default: ''
  },
  selectedCategory: {
    type: String,
    default: 'All'
  },
  selectedMemberId: {
    type: String,
    default: 'all'
  },
  categories: {
    type: Array,
    default: () => ['All', 'Web App', 'UI/UX', 'Mobile', 'Data']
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
  },
  hasActiveFilters: {
    type: Boolean,
    default: false
  }
})

const emit = defineEmits([
  'update:searchQuery',
  'update:selectedCategory',
  'update:selectedMemberId',
  'reset'
])
</script>

<template>
  <div
    class="rounded-2xl border border-slate-200/90 dark:border-slate-800 bg-white dark:bg-slate-900 p-4 sm:p-5 shadow-soft space-y-4"
  >
    <!-- Top Row: Search + Member Filter -->
    <div class="grid grid-cols-1 lg:grid-cols-12 gap-3">
      <!-- Search Input -->
      <div class="lg:col-span-7 relative">
        <Search
          class="pointer-events-none absolute left-3.5 top-1/2 -translate-y-1/2 h-4 w-4 text-slate-400"
          aria-hidden="true"
        />
        <input
          :value="searchQuery"
          type="search"
          aria-label="Cari proyek berdasarkan judul atau tech stack"
          placeholder="Cari judul proyek, kategori, atau tech stack (mis. Vue 3, Pinia, Figma)..."
          class="w-full rounded-xl border border-slate-200 dark:border-slate-700 bg-slate-50/70 dark:bg-slate-950/60 pl-10 pr-10 py-2.5 text-sm text-slate-900 dark:text-slate-100 placeholder:text-slate-400 focus:border-brand-500 focus:bg-white dark:focus:bg-slate-900 focus:outline-none focus:ring-2 focus:ring-brand-500/20 transition-all"
          @input="emit('update:searchQuery', $event.target.value)"
        />
        <button
          v-if="searchQuery"
          type="button"
          aria-label="Hapus pencarian"
          class="absolute right-3 top-1/2 -translate-y-1/2 rounded-md p-1 text-slate-400 hover:bg-slate-200/70 hover:text-slate-700 dark:hover:bg-slate-800 dark:hover:text-slate-200"
          @click="emit('update:searchQuery', '')"
        >
          <X class="h-3.5 w-3.5" aria-hidden="true" />
        </button>
      </div>

      <!-- Member Filter Select -->
      <div class="lg:col-span-5 relative">
        <Users
          class="pointer-events-none absolute left-3.5 top-1/2 -translate-y-1/2 h-4 w-4 text-slate-400"
          aria-hidden="true"
        />
        <select
          :value="selectedMemberId"
          aria-label="Filter proyek berdasarkan anggota Kelompok 2"
          class="w-full appearance-none rounded-xl border border-slate-200 dark:border-slate-700 bg-slate-50/70 dark:bg-slate-950/60 pl-10 pr-9 py-2.5 text-sm text-slate-900 dark:text-slate-100 focus:border-brand-500 focus:bg-white dark:focus:bg-slate-900 focus:outline-none focus:ring-2 focus:ring-brand-500/20 transition-all cursor-pointer"
          @change="emit('update:selectedMemberId', $event.target.value)"
        >
          <option value="all">Semua Anggota Kelompok 2 (6 Orang)</option>
          <option v-for="member in members" :key="member.id" :value="member.id">
            {{ member.name }} — {{ member.shortRole }}
          </option>
        </select>
        <SlidersHorizontal
          class="pointer-events-none absolute right-3.5 top-1/2 -translate-y-1/2 h-4 w-4 text-slate-400"
          aria-hidden="true"
        />
      </div>
    </div>

    <!-- Bottom Row: Category Pills + Result Summary + Reset -->
    <div class="flex flex-wrap items-center justify-between gap-3 pt-1">
      <div class="flex flex-wrap items-center gap-2" role="tablist" aria-label="Filter kategori proyek">
        <button
          v-for="category in categories"
          :key="category"
          type="button"
          role="tab"
          :aria-selected="selectedCategory === category"
          :class="[
            'px-3.5 py-1.5 rounded-xl text-xs sm:text-sm font-semibold transition-all duration-200',
            selectedCategory === category
              ? 'bg-brand-600 text-white shadow-sm dark:bg-brand-500'
              : 'bg-slate-100 text-slate-600 hover:bg-slate-200/80 hover:text-slate-900 dark:bg-slate-800 dark:text-slate-300 dark:hover:bg-slate-700'
          ]"
          @click="emit('update:selectedCategory', category)"
        >
          {{ category }}
        </button>
      </div>

      <div class="flex items-center gap-3 ml-auto">
        <p class="text-xs font-medium text-slate-500 dark:text-slate-400">
          Menampilkan <span class="font-bold text-slate-900 dark:text-white">{{ resultCount }}</span>
          dari {{ totalCount }} proyek
        </p>

        <BaseButton
          v-if="hasActiveFilters"
          variant="ghost"
          size="sm"
          @click="emit('reset')"
        >
          <RotateCcw class="h-3.5 w-3.5" aria-hidden="true" />
          <span>Reset</span>
        </BaseButton>
      </div>
    </div>
  </div>
</template>
