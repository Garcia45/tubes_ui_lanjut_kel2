<script setup>
import { computed, onBeforeUnmount, onMounted, ref } from 'vue'
import { useRouter } from 'vue-router'
import { usePortfolioStore } from '@/stores/usePortfolioStore'
import { goToHomeSection } from '@/utils/portfolio'

const store = usePortfolioStore()
const router = useRouter()
const isPanelOpen = ref(false)
const panelContainer = ref(null)

function handleOutsideClick(event) {
  if (isPanelOpen.value && panelContainer.value && !panelContainer.value.contains(event.target)) {
    isPanelOpen.value = false
  }
}

onMounted(() => {
  document.addEventListener('click', handleOutsideClick)
})

onBeforeUnmount(() => {
  document.removeEventListener('click', handleOutsideClick)
})

const apiStatus = computed(() => {
  if (store.isLoading || store.apiMeta.status === 'syncing') return 'API: Memuat'
  if (store.apiMeta.status === 'error') return 'API: Error'
  if (store.apiMeta.status === 'synced') return 'API: HTTP 200 OK'
  if (store.apiMeta.status === 'fallback') return 'API: Data lokal'
  return 'API: Belum terhubung'
})

async function triggerSimulation(mode) {
  isPanelOpen.value = false
  await goToHomeSection(router, '#tim')

  if (mode === 'loading') {
    store.showToast('Simulasi API lambat selama 3 detik.', 'info', 3000)
    const done = await store.fetchPortfolioData({ simulateMode: 'loading', loadingDelayMs: 3000 })
    if (done) store.showToast('Data berhasil dimuat kembali setelah simulasi loading.', 'success')
  } else if (mode === 'error') {
    const done = await store.fetchPortfolioData({ simulateMode: 'error' })
    if (done) store.showToast('Simulasi error API aktif. Pilih "Coba Lagi" untuk memulihkan data.', 'error')
  } else {
    const done = await store.fetchPortfolioData()
    if (done && store.apiMeta.status === 'synced') {
      store.showToast('Koneksi API dipulihkan ke mode normal.', 'success')
    } else if (done) {
      store.showToast('Backend tidak terhubung. Yang tampil adalah data bawaan.', 'error')
    }
  }
}
</script>

<template>
  <footer
    class="mt-auto flex flex-col gap-2 px-margin py-10 text-small md:flex-row md:items-center md:justify-between"
  >
    <p>© {{ new Date().getFullYear() }} Kelompok 2 (<span class="whitespace-nowrap">SI-23-02</span>)</p>
    <p data-testid="api-status">{{ apiStatus }}</p>

    <div class="flex flex-wrap items-center gap-x-6 gap-y-1">
      <RouterLink :to="{ name: 'manage-projects' }" class="text-link">
        Kelola Proyek
      </RouterLink>

      <div ref="panelContainer" class="relative" @keydown.esc="isPanelOpen = false">
        <button
          type="button"
          data-testid="demo-sim-toggle"
          class="text-link"
          :aria-expanded="isPanelOpen ? 'true' : 'false'"
          @click="isPanelOpen = !isPanelOpen"
        >
          Simulasi Loading / Error API
        </button>
        <Transition name="pop">
          <div
            v-if="isPanelOpen"
            data-testid="demo-sim-panel"
            style="--pop-from: 8px"
            class="absolute bottom-full left-0 z-30 mb-2 flex w-64 flex-col items-start rounded-control border border-ink-soft bg-page px-5 py-3 md:left-auto md:right-0"
          >
            <button type="button" class="text-link" @click="triggerSimulation('loading')">
              Simulasi Loading
            </button>
            <button type="button" class="text-link" @click="triggerSimulation('error')">
              Simulasi Error API
            </button>
            <button type="button" class="text-link" @click="triggerSimulation('normal')">
              Pulihkan Mode Normal
            </button>
          </div>
        </Transition>
      </div>
    </div>
  </footer>
</template>
