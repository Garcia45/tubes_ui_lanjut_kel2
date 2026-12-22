<script setup>
import { ref, computed } from 'vue'
import { useRoute, useRouter } from 'vue-router'
import { Sun, Moon, Menu, X } from 'lucide-vue-next'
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
    class="sticky top-0 z-40 border-b border-rule dark:border-ruleDark bg-paper dark:bg-obsidian transition-colors duration-200"
  >
    <div class="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
      <div class="flex h-16 items-center justify-between gap-4">
        <!-- Editorial Wordmark -->
        <RouterLink
          to="/"
          class="group flex items-center gap-3 rounded-lg"
        >
          <span
            class="flex h-9 w-9 items-center justify-center rounded-lg bg-ink text-paper dark:bg-chalk dark:text-obsidian font-editorial italic text-base font-medium tracking-tight"
          >
            02
          </span>
          <span class="leading-tight">
            <span class="block text-sm sm:text-base font-bold tracking-tight text-ink dark:text-chalk">
              SI-23-02 Collective
            </span>
            <span class="block text-[11px] text-muted dark:text-pewter">
              Kelompok 2 · S1 Sistem Informasi
            </span>
          </span>
        </RouterLink>

        <!-- Desktop Navigation -->
        <nav aria-label="Navigasi Utama" class="hidden md:flex items-center gap-1">
          <button
            v-for="item in navItems"
            :key="item.id"
            type="button"
            :aria-current="activeNavId === item.id ? 'page' : undefined"
            :class="[
              'relative px-3.5 py-2 text-sm font-medium transition-colors duration-150 rounded-lg',
              activeNavId === item.id
                ? 'text-ink dark:text-chalk font-semibold'
                : 'text-muted hover:text-ink dark:text-pewter dark:hover:text-chalk'
            ]"
            @click="navigateTo(item)"
          >
            {{ item.label }}
            <span
              v-if="activeNavId === item.id"
              class="absolute inset-x-3.5 -bottom-[14px] h-[2px] bg-accent dark:bg-accent-dark"
            />
          </button>
        </nav>

        <!-- Right Controls -->
        <div class="flex items-center gap-2">
          <button
            type="button"
            data-testid="theme-toggle"
            :aria-label="store.isDarkMode ? 'Aktifkan Light Mode' : 'Aktifkan Dark Mode'"
            :title="store.isDarkMode ? 'Beralih ke Light Mode' : 'Beralih ke Dark Mode'"
            class="inline-flex h-9 w-9 items-center justify-center rounded-lg border border-rule dark:border-ruleDark bg-cardstock dark:bg-folio text-ink dark:text-chalk hover:border-ink/40 dark:hover:border-pewter/50 transition-colors"
            @click="store.toggleDarkMode()"
          >
            <Sun v-if="store.isDarkMode" class="h-4 w-4" aria-hidden="true" />
            <Moon v-else class="h-4 w-4" aria-hidden="true" />
          </button>

          <button
            type="button"
            class="md:hidden inline-flex h-9 w-9 items-center justify-center rounded-lg border border-rule dark:border-ruleDark bg-cardstock dark:bg-folio text-ink dark:text-chalk"
            :aria-expanded="isMobileMenuOpen"
            aria-label="Buka menu navigasi"
            @click="isMobileMenuOpen = !isMobileMenuOpen"
          >
            <X v-if="isMobileMenuOpen" class="h-4 w-4" aria-hidden="true" />
            <Menu v-else class="h-4 w-4" aria-hidden="true" />
          </button>
        </div>
      </div>
    </div>

    <!-- Mobile Nav Drawer -->
    <Transition name="fade">
      <div
        v-if="isMobileMenuOpen"
        class="md:hidden border-t border-rule dark:border-ruleDark bg-cardstock dark:bg-folio px-4 py-3 space-y-1"
      >
        <button
          v-for="item in navItems"
          :key="item.id"
          type="button"
          :class="[
            'block w-full text-left px-3.5 py-2.5 rounded-lg text-sm font-medium transition-colors',
            activeNavId === item.id
              ? 'bg-stonewarm text-ink font-semibold dark:bg-surfaceDark dark:text-chalk'
              : 'text-muted hover:bg-stonewarm/60 hover:text-ink dark:text-pewter dark:hover:bg-surfaceDark/60 dark:hover:text-chalk'
          ]"
          @click="navigateTo(item)"
        >
          {{ item.label }}
        </button>
      </div>
    </Transition>
  </header>
</template>
