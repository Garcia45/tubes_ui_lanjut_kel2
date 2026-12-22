<script setup>
import { Search, X, Users, RotateCcw, ChevronDown } from 'lucide-vue-next'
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
    class="rounded-card border border-rule dark:border-ruleDark bg-cardstock dark:bg-folio p-4 sm:p-5 space-y-4"
  >
    <!-- Top Row: Search + Member Filter -->
    <div class="grid grid-cols-1 lg:grid-cols-12 gap-3">
      <div class="lg:col-span-7 relative">
        <Search
          class="pointer-events-none absolute left-3.5 top-1/2 -translate-y-1/2 h-4 w-4 text-muted dark:text-pewter"
          aria-hidden="true"
        />
        <input
          :value="searchQuery"
          type="search"
          aria-label="Cari proyek berdasarkan judul atau tech stack"
          placeholder="Cari judul proyek, kategori, atau teknologi (mis. Vue 3, Pinia, Figma)..."
          class="w-full rounded-lg border border-rule dark:border-ruleDark bg-paper/70 dark:bg-obsidian pl-10 pr-10 py-2.5 text-sm text-ink dark:text-chalk placeholder:text-muted/80 dark:placeholder:text-pewter/75 focus:border-accent dark:focus:border-accent-dark focus:bg-cardstock dark:focus:bg-folio transition-colors"
          @input="emit('update:searchQuery', $event.target.value)"
        />
        <button
          v-if="searchQuery"
          type="button"
          aria-label="Hapus pencarian"
          class="absolute right-3 top-1/2 -translate-y-1/2 rounded p-1 text-muted hover:bg-stonewarm hover:text-ink dark:text-pewter dark:hover:bg-surfaceDark dark:hover:text-chalk"
          @click="emit('update:searchQuery', '')"
        >
          <X class="h-3.5 w-3.5" aria-hidden="true" />
        </button>
      </div>

      <div class="lg:col-span-5 relative">
        <Users
          class="pointer-events-none absolute left-3.5 top-1/2 -translate-y-1/2 h-4 w-4 text-muted dark:text-pewter"
          aria-hidden="true"
        />
        <select
          :value="selectedMemberId"
          aria-label="Filter proyek berdasarkan anggota Kelompok 2"
          class="w-full appearance-none rounded-lg border border-rule dark:border-ruleDark bg-paper/70 dark:bg-obsidian pl-10 pr-9 py-2.5 text-sm text-ink dark:text-chalk focus:border-accent dark:focus:border-accent-dark focus:bg-cardstock dark:focus:bg-folio transition-colors cursor-pointer"
          @change="emit('update:selectedMemberId', $event.target.value)"
        >
          <option value="all">Semua Anggota Kelompok 2 (6 Orang)</option>
          <option v-for="member in members" :key="member.id" :value="member.id">
            {{ member.name }}
          </option>
        </select>
        <ChevronDown
          class="pointer-events-none absolute right-3.5 top-1/2 -translate-y-1/2 h-4 w-4 text-muted dark:text-pewter"
          aria-hidden="true"
        />
      </div>
    </div>

    <!-- Bottom Row: Category Tabs + Counter + Reset -->
    <div class="flex flex-wrap items-center justify-between gap-3 pt-2 border-t border-rule/70 dark:border-ruleDark">
      <div class="flex flex-wrap items-center gap-1.5" role="tablist" aria-label="Filter kategori proyek">
        <button
          v-for="category in categories"
          :key="category"
          type="button"
          role="tab"
          :aria-selected="selectedCategory === category"
          :class="[
            'px-3.5 py-1.5 rounded-full text-xs sm:text-sm font-semibold transition-colors duration-150',
            selectedCategory === category
              ? 'bg-ink text-paper dark:bg-chalk dark:text-obsidian'
              : 'text-muted hover:bg-stonewarm hover:text-ink dark:text-pewter dark:hover:bg-surfaceDark dark:hover:text-chalk'
          ]"
          @click="emit('update:selectedCategory', category)"
        >
          {{ category }}
        </button>
      </div>

      <div class="flex items-center gap-3 ml-auto">
        <p class="text-xs font-medium text-muted dark:text-pewter tabular-nums-strict">
          Menampilkan <span class="font-bold text-ink dark:text-chalk">{{ resultCount }}</span>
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
