<script setup>
import { ref } from 'vue'
import { useRouter } from 'vue-router'
import {
  Layers,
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
    class="border-t border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-950 transition-colors"
  >
    <div class="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-12">
      <div class="grid grid-cols-1 md:grid-cols-12 gap-8 pb-10 border-b border-slate-200/80 dark:border-slate-800/80">
        <!-- Brand Column -->
        <div class="md:col-span-5 space-y-4">
          <div class="flex items-center gap-3">
            <div
              class="flex h-10 w-10 items-center justify-center rounded-xl bg-gradient-to-br from-brand-600 to-indigo-600 text-white"
            >
              <Layers class="h-5 w-5" aria-hidden="true" />
            </div>
            <div>
              <p class="text-base font-extrabold text-slate-900 dark:text-white">
                {{ TEAM_IDENTITY.brandName }}
              </p>
              <p class="font-mono text-xs text-slate-500 dark:text-slate-400">
                {{ TEAM_IDENTITY.groupName }} · {{ TEAM_IDENTITY.program }}
              </p>
            </div>
          </div>

          <p class="text-sm text-slate-600 dark:text-slate-400 leading-relaxed max-w-md">
            Platform portofolio terpusat untuk menampilkan kompetensi, peran, dan karya digital
            enam mahasiswa Sistem Informasi kelas SI-23-02 dengan arsitektur Vue 3 modern.
          </p>

          <!-- Live API Telemetry Pill -->
          <div class="inline-flex items-center gap-2 rounded-full border border-slate-200 dark:border-slate-800 bg-slate-50 dark:bg-slate-900 px-3 py-1.5 text-xs">
            <Activity
              :class="[
                'h-3.5 w-3.5',
                store.apiMeta.status === 'error'
                  ? 'text-rose-500'
                  : store.isLoading
                    ? 'text-amber-500 animate-pulse'
                    : 'text-emerald-500'
              ]"
              aria-hidden="true"
            />
            <span class="font-mono text-slate-600 dark:text-slate-300">
              <template v-if="store.isLoading">API: Syncing...</template>
              <template v-else-if="store.apiMeta.status === 'error'">API: Error State</template>
              <template v-else>
                API: {{ store.apiMeta.status === 'synced' ? 'HTTP 200 OK' : 'Local Fallback' }}
                <span v-if="store.apiMeta.latencyMs"> ({{ store.apiMeta.latencyMs }}ms)</span>
              </template>
            </span>
          </div>
        </div>

        <!-- Team Quick Links -->
        <div class="md:col-span-4 space-y-3">
          <h3 class="text-xs font-bold uppercase tracking-wider text-slate-900 dark:text-white">
            Anggota Kelompok 2
          </h3>
          <ul class="space-y-2 text-sm">
            <li v-for="member in store.members" :key="member.id">
              <RouterLink
                :to="`/member/${member.id}`"
                class="text-slate-600 hover:text-brand-600 dark:text-slate-400 dark:hover:text-brand-400 transition-colors flex items-center justify-between gap-2"
              >
                <span class="truncate">{{ member.name }}</span>
                <span class="font-mono text-[11px] text-slate-400 shrink-0">{{ member.nim }}</span>
              </RouterLink>
            </li>
          </ul>
        </div>

        <!-- Navigation & Repo -->
        <div class="md:col-span-3 space-y-3">
          <h3 class="text-xs font-bold uppercase tracking-wider text-slate-900 dark:text-white">
            Navigasi & Tautan
          </h3>
          <ul class="space-y-2 text-sm text-slate-600 dark:text-slate-400">
            <li>
              <RouterLink to="/" class="hover:text-brand-600 dark:hover:text-brand-400 transition-colors">
                Beranda
              </RouterLink>
            </li>
            <li>
              <RouterLink
                :to="{ path: '/', hash: '#tim' }"
                class="hover:text-brand-600 dark:hover:text-brand-400 transition-colors"
              >
                Profil 6 Anggota
              </RouterLink>
            </li>
            <li>
              <RouterLink
                :to="{ path: '/', hash: '#proyek' }"
                class="hover:text-brand-600 dark:hover:text-brand-400 transition-colors"
              >
                Katalog Proyek SI
              </RouterLink>
            </li>
            <li>
              <RouterLink
                :to="{ path: '/', hash: '#kontak' }"
                class="hover:text-brand-600 dark:hover:text-brand-400 transition-colors"
              >
                Form Kolaborasi
              </RouterLink>
            </li>
            <li class="pt-1">
              <a
                :href="TEAM_IDENTITY.repositoryUrl"
                target="_blank"
                rel="noopener noreferrer"
                class="inline-flex items-center gap-2 font-semibold text-slate-800 dark:text-slate-200 hover:text-brand-600 dark:hover:text-brand-400 transition-colors"
              >
                <Github class="h-4 w-4" aria-hidden="true" />
                <span>GitHub Repository</span>
              </a>
            </li>
          </ul>
        </div>
      </div>

      <!-- Bottom Bar + Hidden Presentation Demo Toggle -->
      <div class="pt-6 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
        <p class="text-xs text-slate-500 dark:text-slate-400">
          © {{ new Date().getFullYear() }} Kelompok 2 (SI-23-02) — SI-23-02 Collective. Dibangun dengan Vue 3, Pinia, Tailwind CSS & Vitest.
        </p>

        <!-- Presentation Demo Controls (Corner Toggle) -->
        <div class="relative self-end sm:self-auto">
          <button
            type="button"
            data-testid="demo-sim-toggle"
            class="inline-flex items-center gap-1.5 rounded-lg border border-slate-200/80 dark:border-slate-800 bg-slate-50/70 dark:bg-slate-900/70 px-2.5 py-1.5 text-[11px] font-medium text-slate-500 hover:text-brand-600 hover:border-brand-300 dark:text-slate-400 dark:hover:text-brand-400 transition-colors"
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
              class="mt-2 sm:absolute sm:bottom-10 sm:right-0 w-72 rounded-2xl border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-900 p-3.5 shadow-xl z-30 space-y-2.5"
            >
              <div class="flex items-center justify-between">
                <span class="text-xs font-bold text-slate-900 dark:text-white">
                  Demo Presentasi (API States)
                </span>
                <span class="font-mono text-[10px] px-1.5 py-0.5 rounded bg-brand-50 text-brand-700 dark:bg-brand-500/20 dark:text-brand-300">
                  QA Mode
                </span>
              </div>
              <p class="text-[11px] text-slate-500 dark:text-slate-400 leading-relaxed">
                Gunakan tombol di bawah saat presentasi untuk mendemonstrasikan Skeleton Loading dan Error Recovery tanpa mematikan internet.
              </p>
              <div class="grid grid-cols-1 gap-1.5">
                <button
                  type="button"
                  class="flex items-center gap-2 rounded-xl border border-amber-200 dark:border-amber-800/70 bg-amber-50/80 dark:bg-amber-500/10 px-3 py-2 text-xs font-semibold text-amber-800 dark:text-amber-300 hover:bg-amber-100 dark:hover:bg-amber-500/20 transition-colors"
                  @click="triggerSimulation('loading')"
                >
                  <Loader2 class="h-3.5 w-3.5 animate-spin" aria-hidden="true" />
                  <span>Simulasi Loading (SkeletonCard)</span>
                </button>
                <button
                  type="button"
                  class="flex items-center gap-2 rounded-xl border border-rose-200 dark:border-rose-800/70 bg-rose-50/80 dark:bg-rose-500/10 px-3 py-2 text-xs font-semibold text-rose-700 dark:text-rose-300 hover:bg-rose-100 dark:hover:bg-rose-500/20 transition-colors"
                  @click="triggerSimulation('error')"
                >
                  <AlertTriangle class="h-3.5 w-3.5" aria-hidden="true" />
                  <span>Simulasi Error API (ErrorState)</span>
                </button>
                <button
                  type="button"
                  class="flex items-center gap-2 rounded-xl border border-emerald-200 dark:border-emerald-800/70 bg-emerald-50/80 dark:bg-emerald-500/10 px-3 py-2 text-xs font-semibold text-emerald-700 dark:text-emerald-300 hover:bg-emerald-100 dark:hover:bg-emerald-500/20 transition-colors"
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
