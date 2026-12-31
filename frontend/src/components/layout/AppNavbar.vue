<script setup>
import { computed, nextTick, ref, watch } from 'vue'
import { useRoute, useRouter } from 'vue-router'
import { usePortfolioStore } from '@/stores/usePortfolioStore'
import { goToHomeSection } from '@/utils/portfolio'
import { withTransition } from '@/utils/motion'

const route = useRoute()
const router = useRouter()
const store = usePortfolioStore()
const isMenuOpen = ref(false)

const navItems = [
  { id: 'tim', label: 'Tim Kami', to: { path: '/', hash: '#tim' } },
  { id: 'proyek', label: 'Proyek', to: { name: 'projects' } },
  { id: 'kelola', label: 'Kelola', to: { name: 'manage-projects' } },
  { id: 'kontak', label: 'Kontak', to: { path: '/', hash: '#kontak' } }
]

const activeId = computed(() => {
  if (route.name === 'member-detail') return 'tim'
  if (route.name === 'projects' || route.name === 'project-detail') return 'proyek'
  if (route.name === 'manage-projects') return 'kelola'
  return ''
})

const themeLabel = computed(() => (store.isDarkMode ? 'Mode terang' : 'Mode gelap'))

function toggleTheme() {
  withTransition(async () => {
    store.toggleDarkMode()
    await nextTick()
  })
}

function handleNav(item) {
  isMenuOpen.value = false
  if (item.to.hash && route.hash === item.to.hash) goToHomeSection(router, item.to.hash)
}

watch(
  () => route.fullPath,
  () => {
    isMenuOpen.value = false
  }
)
</script>

<template>
  <header class="px-margin">
    <div class="flex h-16 items-center justify-between gap-5">
      <!-- Di Beranda nama tim sudah jadi judul besar, jadi di sini disembunyikan. -->
      <RouterLink
        to="/"
        class="inline-flex min-h-[44px] items-center whitespace-nowrap font-semibold"
        :class="{ invisible: route.name === 'home' }"
      >
        SI-23-02 Collective
      </RouterLink>

      <nav aria-label="Navigasi utama" class="hidden items-center gap-8 md:flex">
        <RouterLink
          v-for="item in navItems"
          :key="item.id"
          :to="item.to"
          class="text-link"
          :class="{ 'font-semibold': activeId === item.id }"
          :aria-current="activeId === item.id ? 'page' : undefined"
          @click="handleNav(item)"
        >
          {{ item.label }}
        </RouterLink>
        <button type="button" class="min-h-[44px] hover:underline" @click="toggleTheme">
          {{ themeLabel }}
        </button>
      </nav>

      <button
        type="button"
        class="text-link md:hidden"
        aria-controls="menu-hp"
        :aria-expanded="isMenuOpen ? 'true' : 'false'"
        @click="isMenuOpen = !isMenuOpen"
      >
        {{ isMenuOpen ? 'Tutup' : 'Menu' }}
      </button>
    </div>

    <Transition name="pop">
      <nav
        v-if="isMenuOpen"
        id="menu-hp"
        aria-label="Navigasi HP"
        class="flex flex-col items-start gap-1 pb-6 md:hidden"
      >
        <RouterLink
          v-for="item in navItems"
          :key="item.id"
          :to="item.to"
          class="inline-flex min-h-[48px] items-center font-display text-heading-md font-bold"
          :aria-current="activeId === item.id ? 'page' : undefined"
          @click="handleNav(item)"
        >
          {{ item.label }}
        </RouterLink>
        <button type="button" class="text-link" @click="toggleTheme">{{ themeLabel }}</button>
      </nav>
    </Transition>
  </header>
</template>
