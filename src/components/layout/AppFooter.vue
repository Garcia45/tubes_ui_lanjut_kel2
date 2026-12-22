<script setup>
import { ref } from 'vue'
import { useRouter } from 'vue-router'
import {
  Github,
  FlaskConical,
  Loader2,
  AlertTriangle,
  RefreshCw,
  ChevronDown,
  ChevronUp,
  Activity
} from 'lucide-vue-next'
import { usePortfolioStore } from '@/stores/usePortfolioStore'
import { TEAM_IDENTITY } from '@/data/teamData'

const store = usePortfolioStore()
const router = useRouter()

const showDemoPanel = ref(false)

async function triggerSimulation(mode) {
  if (router.currentRoute.value.path !== '/') {
    await router.push({ path: '/', hash: '#tim' })
  } else {
    const teamEl = document.getElementById('tim')
    if (teamEl) {
      teamEl.scrollIntoView({ behavior: 'smooth' })
    }
  }

  if (mode === 'loading') {
    store.showToast('Mode Demo: Menampilkan SkeletonCard (simulasi API lambat 3 detik)...', 'info', 3000)
    await store.fetchPortfolioData({ simulateMode: 'loading', loadingDelayMs: 3000 })
    store.showToast('Data berhasil dimuat kembali setelah simulasi loading.', 'success')
  } else if (mode === 'error') {
    await store.fetchPortfolioData({ simulateMode: 'error' })
    store.showToast('Mode Demo: Simulasi Error API aktif. Klik "Coba Lagi" untuk pemulihan.', 'error')
  } else {
    await store.fetchPortfolioData({ simulateMode: 'normal' })
    store.showToast('Koneksi API dipulihkan ke mode normal.', 'success')
  }
}
</script>

<template>
  <footer
    class="border-t border-rule dark:border-ruleDark bg-cardstock dark:bg-folio transition-colors duration-200"
  >
    <div class="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8 py-14">
      <div class="grid grid-cols-1 md:grid-cols-12 gap-10 pb-10 border-b border-rule dark:border-ruleDark">
        <!-- Brand Column -->
        <div class="md:col-span-5 space-y-4">
          <div class="flex items-center gap-3">
            <span
              class="flex h-9 w-9 items-center justify-center rounded-lg bg-ink text-paper dark:bg-chalk dark:text-obsidian font-editorial italic text-base font-medium"
            >
              02
            </span>
            <div>
              <p class="text-base font-bold text-ink dark:text-chalk">
                {{ TEAM_IDENTITY.brandName }}
              </p>
              <p class="text-xs text-muted dark:text-pewter">
                {{ TEAM_IDENTITY.groupName }} · {{ TEAM_IDENTITY.program }}
              </p>
            </div>
          </div>

          <p class="text-sm text-muted dark:text-pewter leading-relaxed max-w-[44ch]">
            Direktori profil dan katalog karya digital enam mahasiswa Sistem Informasi kelas
            SI-23-02 yang dirancang dengan prinsip arsitektur modular Vue 3.
          </p>

          <!-- Live API Telemetry -->
          <div class="inline-flex items-center gap-2 text-xs text-muted dark:text-pewter pt-1">
            <Activity
              :class="[
                'h-3.5 w-3.5',
                store.apiMeta.status === 'error'
                  ? 'text-crimson dark:text-crimson-dark'
                  : store.isLoading
                    ? 'text-accent dark:text-accent-dark animate-pulse'
                    : 'text-pine dark:text-pine-dark'
              ]"
              aria-hidden="true"
            />
            <span class="font-mono tabular-nums-strict">
              <template v-if="store.isLoading">API: Syncing...</template>
              <template v-else-if="store.apiMeta.status === 'error'">API: Error State</template>
              <template v-else>
                API: {{ store.apiMeta.status === 'synced' ? 'HTTP 200 OK' : 'Local Fallback' }}
                <span v-if="store.apiMeta.latencyMs"> · {{ store.apiMeta.latencyMs }}ms</span>
              </template>
            </span>
          </div>
        </div>

        <!-- Team Index -->
        <div class="md:col-span-4 space-y-3">
          <h3 class="text-xs font-bold uppercase tracking-wider text-ink dark:text-chalk">
            Anggota Kelompok 2
          </h3>
          <ul class="space-y-2 text-sm">
            <li v-for="member in store.members" :key="member.id">
              <RouterLink
                :to="`/member/${member.id}`"
                class="text-muted hover:text-accent dark:text-pewter dark:hover:text-accent-dark transition-colors flex items-center justify-between gap-2"
              >
                <span class="truncate">{{ member.name }}</span>
                <span class="font-mono tabular-nums-strict text-[11px] text-muted/80 dark:text-pewter/75 shrink-0">
                  {{ member.nim }}
                </span>
              </RouterLink>
            </li>
          </ul>
        </div>

        <!-- Navigation & Repo -->
        <div class="md:col-span-3 space-y-3">
          <h3 class="text-xs font-bold uppercase tracking-wider text-ink dark:text-chalk">
            Navigasi
          </h3>
          <ul class="space-y-2 text-sm text-muted dark:text-pewter">
            <li>
              <RouterLink to="/" class="hover:text-ink dark:hover:text-chalk transition-colors">
                Beranda
              </RouterLink>
            </li>
            <li>
              <RouterLink
                :to="{ path: '/', hash: '#tim' }"
                class="hover:text-ink dark:hover:text-chalk transition-colors"
              >
                Profil 6 Anggota
              </RouterLink>
            </li>
            <li>
              <RouterLink
                :to="{ path: '/', hash: '#proyek' }"
                class="hover:text-ink dark:hover:text-chalk transition-colors"
              >
                Katalog Proyek SI
              </RouterLink>
            </li>
            <li>
              <RouterLink
                :to="{ path: '/', hash: '#kontak' }"
                class="hover:text-ink dark:hover:text-chalk transition-colors"
              >
                Form Kolaborasi
              </RouterLink>
            </li>
            <li class="pt-2">
              <a
                :href="TEAM_IDENTITY.repositoryUrl"
                target="_blank"
                rel="noopener noreferrer"
                class="inline-flex items-center gap-2 font-semibold text-ink dark:text-chalk hover:text-accent dark:hover:text-accent-dark transition-colors"
              >
                <Github class="h-4 w-4" aria-hidden="true" />
                <span>GitHub Repository</span>
              </a>
            </li>
          </ul>
        </div>
      </div>

      <!-- Bottom Bar + Presentation Demo Toggle -->
      <div class="pt-6 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
        <p class="text-xs text-muted dark:text-pewter">
          © {{ new Date().getFullYear() }} Kelompok 2 (SI-23-02) — SI-23-02 Collective. Vue 3, Pinia, Tailwind CSS & Vitest.
        </p>

        <!-- Presentation Demo Controls -->
        <div class="relative self-end sm:self-auto">
          <button
            type="button"
            data-testid="demo-sim-toggle"
            class="inline-flex items-center gap-1.5 rounded-lg border border-rule dark:border-ruleDark bg-paper dark:bg-obsidian px-2.5 py-1.5 text-[11px] font-medium text-muted hover:text-ink hover:border-ink/40 dark:text-pewter dark:hover:text-chalk dark:hover:border-pewter/50 transition-colors"
            @click="showDemoPanel = !showDemoPanel"
          >
            <FlaskConical class="h-3.5 w-3.5" aria-hidden="true" />
            <span>Simulasi Loading / Error API</span>
            <ChevronUp v-if="showDemoPanel" class="h-3 w-3" aria-hidden="true" />
            <ChevronDown v-else class="h-3 w-3" aria-hidden="true" />
          </button>

          <Transition name="fade">
            <div
              v-if="showDemoPanel"
              data-testid="demo-sim-panel"
              class="mt-2 sm:absolute sm:bottom-10 sm:right-0 w-72 rounded-card border border-rule dark:border-ruleDark bg-cardstock dark:bg-folio p-4 shadow-lift dark:shadow-liftDark z-30 space-y-3"
            >
              <div class="flex items-center justify-between">
                <span class="text-xs font-bold text-ink dark:text-chalk">
                  Demo Presentasi (API States)
                </span>
                <span class="font-mono text-[10px] px-1.5 py-0.5 rounded bg-stonewarm text-muted dark:bg-surfaceDark dark:text-pewter">
                  QA Mode
                </span>
              </div>
              <p class="text-[11px] text-muted dark:text-pewter leading-relaxed">
                Gunakan kontrol ini saat presentasi untuk memicu Skeleton Loading dan Error Recovery secara langsung.
              </p>
              <div class="grid grid-cols-1 gap-1.5">
                <button
                  type="button"
                  class="flex items-center gap-2 rounded-lg border border-rule dark:border-ruleDark bg-paper dark:bg-obsidian px-3 py-2 text-xs font-semibold text-ink dark:text-chalk hover:border-accent dark:hover:border-accent-dark transition-colors"
                  @click="triggerSimulation('loading')"
                >
                  <Loader2 class="h-3.5 w-3.5 text-accent dark:text-accent-dark animate-spin" aria-hidden="true" />
                  <span>Simulasi Loading (SkeletonCard)</span>
                </button>
                <button
                  type="button"
                  class="flex items-center gap-2 rounded-lg border border-crimson/30 dark:border-crimson-dark/35 bg-crimson-soft/60 dark:bg-crimson-darkSoft px-3 py-2 text-xs font-semibold text-crimson dark:text-crimson-dark hover:opacity-90 transition-opacity"
                  @click="triggerSimulation('error')"
                >
                  <AlertTriangle class="h-3.5 w-3.5" aria-hidden="true" />
                  <span>Simulasi Error API (ErrorState)</span>
                </button>
                <button
                  type="button"
                  class="flex items-center gap-2 rounded-lg border border-pine/30 dark:border-pine-dark/30 bg-pine-soft/70 dark:bg-pine-darkSoft px-3 py-2 text-xs font-semibold text-pine dark:text-pine-dark hover:opacity-90 transition-opacity"
                  @click="triggerSimulation('normal')"
                >
                  <RefreshCw class="h-3.5 w-3.5" aria-hidden="true" />
                  <span>Pulihkan Mode Normal</span>
                </button>
              </div>
            </div>
          </Transition>
        </div>
      </div>
    </div>
  </footer>
</template>
