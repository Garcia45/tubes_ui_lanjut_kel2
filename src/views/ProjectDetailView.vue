<script setup>
import { computed } from 'vue'
import { useRoute, useRouter } from 'vue-router'
import {
  ArrowLeft,
  ChevronRight,
  ExternalLink,
  Github,
  CheckCircle2,
  AlertCircle,
  Lightbulb,
  Users,
  Layers
} from 'lucide-vue-next'
import { usePortfolioStore } from '@/stores/usePortfolioStore'
import BaseButton from '@/components/common/BaseButton.vue'
import SkillBadge from '@/components/common/SkillBadge.vue'
import SkeletonCard from '@/components/common/SkeletonCard.vue'

const route = useRoute()
const router = useRouter()
const store = usePortfolioStore()

const project = computed(() => store.getProjectById(route.params.id))

const contributors = computed(() => {
  if (!project.value) return []
  return project.value.memberIds
    .map((id) => store.getMemberById(id))
    .filter(Boolean)
})
</script>

<template>
  <div class="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-10 sm:py-14">
    <!-- Breadcrumb & Back -->
    <div class="flex flex-wrap items-center justify-between gap-4 mb-8">
      <nav aria-label="Breadcrumb" class="flex items-center gap-2 text-xs sm:text-sm text-slate-500 dark:text-slate-400">
        <RouterLink to="/" class="hover:text-brand-600 dark:hover:text-brand-400 transition-colors">
          Home
        </RouterLink>
        <ChevronRight class="h-4 w-4" aria-hidden="true" />
        <RouterLink
          :to="{ path: '/', hash: '#proyek' }"
          class="hover:text-brand-600 dark:hover:text-brand-400 transition-colors"
        >
          Proyek
        </RouterLink>
        <ChevronRight class="h-4 w-4" aria-hidden="true" />
        <span class="font-semibold text-slate-900 dark:text-white truncate max-w-[220px] sm:max-w-md">
          {{ project ? project.title : 'Detail Proyek' }}
        </span>
      </nav>

      <BaseButton variant="outline" size="sm" @click="router.push({ path: '/', hash: '#proyek' })">
        <ArrowLeft class="h-4 w-4" aria-hidden="true" />
        <span>Kembali ke Proyek</span>
      </BaseButton>
    </div>

    <!-- Loading -->
    <div v-if="store.isLoading" class="grid grid-cols-1 md:grid-cols-2 gap-6">
      <SkeletonCard type="project" />
      <SkeletonCard type="member" />
    </div>

    <!-- Not Found -->
    <div
      v-else-if="!project"
      class="rounded-2xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 p-10 text-center max-w-xl mx-auto"
    >
      <h1 class="text-xl font-bold text-slate-900 dark:text-white">Proyek Tidak Ditemukan</h1>
      <p class="mt-2 text-sm text-slate-600 dark:text-slate-400">
        Proyek dengan ID <span class="font-mono font-semibold">{{ route.params.id }}</span> tidak ditemukan dalam katalog Kelompok 2.
      </p>
      <div class="mt-6">
        <BaseButton variant="primary" @click="router.push({ path: '/', hash: '#proyek' })">
          Lihat Semua Proyek
        </BaseButton>
      </div>
    </div>

    <!-- Project Details -->
    <div v-else class="space-y-10">
      <!-- Hero Banner Card -->
      <section class="overflow-hidden rounded-3xl border border-slate-200/90 dark:border-slate-800 bg-white dark:bg-slate-900 shadow-soft">
        <div
          :class="[
            'relative bg-gradient-to-br p-8 sm:p-12 text-white',
            project.bannerGradient || 'from-brand-600 to-indigo-700'
          ]"
        >
          <div
            class="absolute inset-0 opacity-20"
            style="
              background-image: radial-gradient(circle at 1px 1px, rgba(255, 255, 255, 0.7) 1px, transparent 0);
              background-size: 20px 20px;
            "
          />

          <div class="relative z-10 max-w-4xl space-y-4">
            <div class="flex flex-wrap items-center gap-2">
              <span class="rounded-full bg-white/20 backdrop-blur-sm border border-white/30 px-3.5 py-1 text-xs font-bold">
                {{ project.category }}
              </span>
              <span class="rounded-full bg-black/20 backdrop-blur-sm px-3.5 py-1 font-mono text-xs">
                {{ project.year }} · {{ project.status }}
              </span>
            </div>

            <h1 class="text-2xl sm:text-4xl font-extrabold tracking-tight leading-tight">
              {{ project.title }}
            </h1>

            <p class="text-sm sm:text-base text-white/90 leading-relaxed max-w-3xl">
              {{ project.summary }}
            </p>

            <div class="flex flex-wrap items-center gap-3 pt-3">
              <a
                :href="project.demoUrl"
                target="_blank"
                rel="noopener noreferrer"
                class="inline-flex items-center gap-2 rounded-xl bg-white px-5 py-2.5 text-sm font-bold text-slate-900 hover:bg-slate-100 transition-colors shadow-sm"
              >
                <ExternalLink class="h-4 w-4" aria-hidden="true" />
                <span>Live Demo</span>
              </a>
              <a
                :href="project.repoUrl"
                target="_blank"
                rel="noopener noreferrer"
                class="inline-flex items-center gap-2 rounded-xl bg-white/15 hover:bg-white/25 backdrop-blur-sm border border-white/30 px-5 py-2.5 text-sm font-bold text-white transition-colors"
              >
                <Github class="h-4 w-4" aria-hidden="true" />
                <span>Repository GitHub</span>
              </a>
            </div>
          </div>
        </div>

        <!-- Metrics Strip -->
        <div
          v-if="project.metrics?.length"
          class="grid grid-cols-1 sm:grid-cols-3 divide-y sm:divide-y-0 sm:divide-x divide-slate-200 dark:divide-slate-800 bg-slate-50/70 dark:bg-slate-900/70"
        >
          <div v-for="metric in project.metrics" :key="metric.label" class="p-5 sm:p-6 text-center">
            <p class="text-2xl font-extrabold text-brand-600 dark:text-brand-400">
              {{ metric.value }}
            </p>
            <p class="mt-1 text-xs font-medium text-slate-500 dark:text-slate-400">
              {{ metric.label }}
            </p>
          </div>
        </div>
      </section>

      <!-- Problem & Solution -->
      <section class="grid grid-cols-1 md:grid-cols-2 gap-6">
        <div class="rounded-2xl border border-rose-200/80 dark:border-rose-900/50 bg-white dark:bg-slate-900 p-6 sm:p-7 shadow-soft">
          <div class="flex items-center gap-3 mb-3">
            <div class="flex h-10 w-10 items-center justify-center rounded-xl bg-rose-50 text-rose-600 dark:bg-rose-500/15 dark:text-rose-400">
              <AlertCircle class="h-5 w-5" aria-hidden="true" />
            </div>
            <h2 class="text-lg font-bold text-slate-900 dark:text-white">Latar Belakang Masalah</h2>
          </div>
          <p class="text-sm sm:text-base text-slate-600 dark:text-slate-300 leading-relaxed">
            {{ project.problem }}
          </p>
        </div>

        <div class="rounded-2xl border border-emerald-200/80 dark:border-emerald-900/50 bg-white dark:bg-slate-900 p-6 sm:p-7 shadow-soft">
          <div class="flex items-center gap-3 mb-3">
            <div class="flex h-10 w-10 items-center justify-center rounded-xl bg-emerald-50 text-emerald-600 dark:bg-emerald-500/15 dark:text-emerald-400">
              <Lightbulb class="h-5 w-5" aria-hidden="true" />
            </div>
            <h2 class="text-lg font-bold text-slate-900 dark:text-white">Solusi yang Dibangun</h2>
          </div>
          <p class="text-sm sm:text-base text-slate-600 dark:text-slate-300 leading-relaxed">
            {{ project.solution }}
          </p>
        </div>
      </section>

      <!-- Key Features + Tech Stack -->
      <section class="grid grid-cols-1 lg:grid-cols-12 gap-6">
        <div class="lg:col-span-7 rounded-2xl border border-slate-200/90 dark:border-slate-800 bg-white dark:bg-slate-900 p-6 sm:p-7 shadow-soft">
          <h2 class="text-lg font-bold text-slate-900 dark:text-white mb-4">Fitur Utama</h2>
          <ul class="space-y-3">
            <li
              v-for="(feature, idx) in project.features"
              :key="idx"
              class="flex items-start gap-3 rounded-xl bg-slate-50/80 dark:bg-slate-950/60 border border-slate-100 dark:border-slate-800 p-3.5 text-sm text-slate-700 dark:text-slate-300"
            >
              <CheckCircle2 class="h-4 w-4 text-brand-600 dark:text-brand-400 shrink-0 mt-0.5" aria-hidden="true" />
              <span>{{ feature }}</span>
            </li>
          </ul>
        </div>

        <div class="lg:col-span-5 space-y-6">
          <!-- Tech Stack Card -->
          <div class="rounded-2xl border border-slate-200/90 dark:border-slate-800 bg-white dark:bg-slate-900 p-6 shadow-soft">
            <div class="flex items-center gap-2 mb-4">
              <Layers class="h-5 w-5 text-brand-600 dark:text-brand-400" aria-hidden="true" />
              <h2 class="text-lg font-bold text-slate-900 dark:text-white">Tech Stack</h2>
            </div>
            <div class="flex flex-wrap gap-2">
              <SkillBadge
                v-for="tech in project.techStack"
                :key="tech"
                :label="tech"
                variant="mono"
              />
            </div>
          </div>

          <!-- Contributors Card (Clickable to /member/:id) -->
          <div class="rounded-2xl border border-slate-200/90 dark:border-slate-800 bg-white dark:bg-slate-900 p-6 shadow-soft">
            <div class="flex items-center gap-2 mb-4">
              <Users class="h-5 w-5 text-brand-600 dark:text-brand-400" aria-hidden="true" />
              <h2 class="text-lg font-bold text-slate-900 dark:text-white">
                Kontributor Kelompok 2 ({{ contributors.length }})
              </h2>
            </div>

            <div class="space-y-2.5">
              <RouterLink
                v-for="member in contributors"
                :key="member.id"
                :to="`/member/${member.id}`"
                class="group flex items-center gap-3 rounded-xl border border-slate-100 dark:border-slate-800 bg-slate-50/70 dark:bg-slate-950/60 p-3 hover:border-brand-300 dark:hover:border-brand-500/60 hover:bg-white dark:hover:bg-slate-800/80 transition-all"
              >
                <span
                  :class="[
                    'flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-gradient-to-br text-xs font-extrabold text-white',
                    member.avatarGradient
                  ]"
                >
                  {{ member.initials }}
                </span>
                <div class="min-w-0 flex-1">
                  <p class="truncate text-sm font-bold text-slate-900 dark:text-white group-hover:text-brand-600 dark:group-hover:text-brand-400 transition-colors">
                    {{ member.name }}
                  </p>
                  <p class="truncate text-xs text-slate-500 dark:text-slate-400">
                    {{ member.shortRole }} · <span class="font-mono">{{ member.nim }}</span>
                  </p>
                </div>
                <span class="text-xs font-semibold text-brand-600 dark:text-brand-400">Profil →</span>
              </RouterLink>
            </div>
          </div>
        </div>
      </section>
    </div>
  </div>
</template>
