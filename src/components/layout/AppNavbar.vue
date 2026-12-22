<script setup>
import { ref, computed } from 'vue'
import { useRoute, useRouter } from 'vue-router'
import { Sun, Moon, Menu, X, Layers } from 'lucide-vue-next'
import { usePortfolioStore } from '@/stores/usePortfolioStore'

const route = useRoute()
const router = useRouter()
const store = usePortfolioStore()

const isMobileMenuOpen = ref(false)

const navItems = [
  { id: 'home', label: 'Home', to: { path: '/' } },
  { id: 'tim', label: 'Tim Kami', to: { path: '/', hash: '#tim' } },
  { id: 'proyek', label: 'Proyek', to: { path: '/', hash: '#proyek' } },
  { id: 'kontak', label: 'Kontak', to: { path: '/', hash: '#kontak' } }
]

const activeNavId = computed(() => {
  if (route.name === 'member-detail') return 'tim'
  if (route.name === 'project-detail') return 'proyek'
  if (route.path === '/') {
    if (route.hash === '#tim') return 'tim'
    if (route.hash === '#proyek') return 'proyek'
    if (route.hash === '#kontak') return 'kontak'
    return 'home'
  }
  return ''
})

function navigateTo(item) {
  isMobileMenuOpen.value = false
  router.push(item.to)
}
</script>

<template>
  <header
    class="sticky top-0 z-40 border-b border-slate-200/80 dark:border-slate-800/80 bg-white/85 dark:bg-slate-950/85 backdrop-blur-md transition-colors"
  >
    <div class="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
      <div class="flex h-16 items-center justify-between gap-4">
        <!-- Brand Logo -->
        <RouterLink
          to="/"
          class="group flex items-center gap-3 focus:outline-none focus-visible:ring-2 focus-visible:ring-brand-500 rounded-xl"
        >
          <div
            class="flex h-10 w-10 items-center justify-center rounded-xl bg-gradient-to-br from-brand-600 to-indigo-600 text-white shadow-sm group-hover:shadow-glow transition-shadow"
          >
            <Layers class="h-5 w-5" aria-hidden="true" />
          </div>
          <div class="leading-tight">
            <span class="block text-sm sm:text-base font-extrabold tracking-tight text-slate-900 dark:text-white">
              SI-23-02 <span class="text-brand-600 dark:text-brand-400">Collective</span>
            </span>
            <span class="block font-mono text-[11px] text-slate-500 dark:text-slate-400">
              Kelompok 2 · Team 02
            </span>
          </div>
        </RouterLink>

        <!-- Desktop Nav -->
        <nav aria-label="Navigasi Utama" class="hidden md:flex items-center gap-1">
          <button
            v-for="item in navItems"
            :key="item.id"
            type="button"
            :aria-current="activeNavId === item.id ? 'page' : undefined"
            :class="[
              'relative px-4 py-2 rounded-xl text-sm font-semibold transition-all duration-200',
              activeNavId === item.id
                ? 'text-brand-600 dark:text-brand-400 bg-brand-50/90 dark:bg-brand-500/10'
                : 'text-slate-600 hover:text-slate-900 hover:bg-slate-100/80 dark:text-slate-300 dark:hover:text-white dark:hover:bg-slate-800/70'
            ]"
            @click="navigateTo(item)"
          >
            {{ item.label }}
            <span
              v-if="activeNavId === item.id"
              class="absolute inset-x-4 -bottom-[13px] h-0.5 rounded-full bg-brand-600 dark:bg-brand-400"
            />
          </button>
        </nav>

        <!-- Right Controls -->
        <div class="flex items-center gap-2">
          <!-- Dark / Light Mode Toggle -->
          <button
            type="button"
            data-testid="theme-toggle"
            :aria-label="store.isDarkMode ? 'Aktifkan Light Mode' : 'Aktifkan Dark Mode'"
            :title="store.isDarkMode ? 'Beralih ke Light Mode' : 'Beralih ke Dark Mode'"
            class="inline-flex h-10 w-10 items-center justify-center rounded-xl border border-slate-200 dark:border-slate-800 bg-slate-50 dark:bg-slate-900 text-slate-700 dark:text-amber-300 hover:border-brand-300 dark:hover:border-brand-500/60 hover:bg-white dark:hover:bg-slate-800 transition-all"
            @click="store.toggleDarkMode()"
          >
            <Sun v-if="store.isDarkMode" class="h-4 w-4" aria-hidden="true" />
            <Moon v-else class="h-4 w-4" aria-hidden="true" />
          </button>

          <!-- Mobile Hamburger -->
          <button
            type="button"
            class="md:hidden inline-flex h-10 w-10 items-center justify-center rounded-xl border border-slate-200 dark:border-slate-800 bg-slate-50 dark:bg-slate-900 text-slate-700 dark:text-slate-200"
            :aria-expanded="isMobileMenuOpen"
            aria-label="Buka menu navigasi"
            @click="isMobileMenuOpen = !isMobileMenuOpen"
          >
            <X v-if="isMobileMenuOpen" class="h-5 w-5" aria-hidden="true" />
            <Menu v-else class="h-5 w-5" aria-hidden="true" />
          </button>
        </div>
      </div>
    </div>

    <!-- Mobile Nav Dropdown -->
    <Transition name="fade">
      <div
        v-if="isMobileMenuOpen"
        class="md:hidden border-t border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-950 px-4 py-3 space-y-1 shadow-lg"
      >
        <button
          v-for="item in navItems"
          :key="item.id"
          type="button"
          :class="[
            'block w-full text-left px-4 py-2.5 rounded-xl text-sm font-semibold transition-colors',
            activeNavId === item.id
              ? 'bg-brand-50 text-brand-700 dark:bg-brand-500/15 dark:text-brand-300'
              : 'text-slate-700 hover:bg-slate-100 dark:text-slate-200 dark:hover:bg-slate-800'
          ]"
          @click="navigateTo(item)"
        >
          {{ item.label }}
        </button>
      </div>
    </Transition>
  </header>
</template>
