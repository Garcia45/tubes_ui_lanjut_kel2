<script setup>
import { computed } from 'vue'
import { useRoute, useRouter } from 'vue-router'
import {
  ArrowLeft,
  ChevronRight,
  ExternalLink,
  Github,
  Check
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
  <div class="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8 py-10 sm:py-16">
    <!-- Breadcrumb & Back -->
    <div class="flex flex-wrap items-center justify-between gap-4 pb-8 border-b border-rule dark:border-ruleDark">
      <nav aria-label="Breadcrumb" class="flex items-center gap-2 text-xs sm:text-sm text-muted dark:text-pewter">
        <RouterLink to="/" class="hover:text-ink dark:hover:text-chalk transition-colors">
          Home
        </RouterLink>
        <ChevronRight class="h-3.5 w-3.5" aria-hidden="true" />
        <RouterLink
          :to="{ path: '/', hash: '#proyek' }"
          class="hover:text-ink dark:hover:text-chalk transition-colors"
        >
          Proyek
        </RouterLink>
        <ChevronRight class="h-3.5 w-3.5" aria-hidden="true" />
        <span class="font-semibold text-ink dark:text-chalk truncate max-w-[220px] sm:max-w-md">
          {{ project ? project.title : 'Detail Proyek' }}
        </span>
      </nav>

      <BaseButton variant="outline" size="sm" @click="router.push({ path: '/', hash: '#proyek' })">
        <ArrowLeft class="h-4 w-4" aria-hidden="true" />
        <span>Kembali ke Proyek</span>
      </BaseButton>
    </div>

    <!-- Loading -->
    <div v-if="store.isLoading" class="mt-10 grid grid-cols-1 md:grid-cols-2 gap-6">
      <SkeletonCard type="project" />
      <SkeletonCard type="member" />
    </div>

    <!-- Not Found -->
    <div
      v-else-if="!project"
      class="mt-12 rounded-card border border-rule dark:border-ruleDark bg-cardstock dark:bg-folio p-10 text-center max-w-xl mx-auto"
    >
      <h1 class="font-editorial text-2xl font-medium text-ink dark:text-chalk">
        Proyek Tidak Ditemukan
      </h1>
      <p class="mt-2 text-sm text-muted dark:text-pewter">
        Proyek dengan ID <span class="font-mono font-semibold">{{ route.params.id }}</span> tidak ditemukan dalam katalog Kelompok 2.
      </p>
      <div class="mt-6">
        <BaseButton variant="primary" @click="router.push({ path: '/', hash: '#proyek' })">
          Lihat Semua Proyek
        </BaseButton>
      </div>
    </div>

    <!-- Editorial Case Study -->
    <div v-else class="pt-10 space-y-14">
      <!-- Masthead -->
      <header class="space-y-6 pb-10 border-b border-rule dark:border-ruleDark">
        <div class="flex flex-wrap items-center gap-2.5">
          <SkillBadge :label="project.category" variant="primary" />
          <span class="font-mono tabular-nums-strict text-xs text-muted dark:text-pewter">
            {{ project.year }} · {{ project.status }}
          </span>
        </div>

        <h1 class="font-editorial text-3xl sm:text-5xl font-medium text-ink dark:text-chalk leading-tight max-w-4xl">
          {{ project.title }}
        </h1>

        <p class="text-base sm:text-lg text-muted dark:text-pewter leading-relaxed max-w-[62ch]">
          {{ project.summary }}
        </p>

        <div class="flex flex-wrap items-center gap-3 pt-2">
          <a
            v-if="project.demoUrl"
            :href="project.demoUrl"
            target="_blank"
            rel="noopener noreferrer"
            class="inline-flex items-center gap-2 rounded-lg bg-accent hover:bg-accent-hover dark:bg-accent-dark dark:hover:bg-accent-darkHover px-5 py-2.5 text-sm font-semibold text-paper dark:text-obsidian transition-colors"
          >
            <ExternalLink class="h-4 w-4" aria-hidden="true" />
            <span>Live Demo</span>
          </a>
          <a
            v-if="project.repoUrl"
            :href="project.repoUrl"
            target="_blank"
            rel="noopener noreferrer"
            :class="[
              'inline-flex items-center gap-2 rounded-lg px-5 py-2.5 text-sm font-semibold transition-colors',
              project.demoUrl
                ? 'border border-rule dark:border-ruleDark bg-cardstock dark:bg-folio text-ink dark:text-chalk hover:border-ink/40 dark:hover:border-pewter/50'
                : 'bg-accent hover:bg-accent-hover dark:bg-accent-dark dark:hover:bg-accent-darkHover text-paper dark:text-obsidian'
            ]"
          >
            <Github class="h-4 w-4" aria-hidden="true" />
            <span>Repository GitHub</span>
          </a>
        </div>

        <!-- Metrics Strip -->
        <div
          v-if="project.metrics?.length"
          class="mt-8 grid grid-cols-1 sm:grid-cols-3 rounded-card border border-rule dark:border-ruleDark bg-cardstock dark:bg-folio divide-y sm:divide-y-0 sm:divide-x divide-rule dark:divide-ruleDark"
        >
          <div v-for="metric in project.metrics" :key="metric.label" class="p-5 sm:p-6">
            <p class="font-editorial text-2xl sm:text-3xl font-medium text-ink dark:text-chalk tabular-nums-strict">
              {{ metric.value }}
            </p>
            <p class="mt-1 text-xs text-muted dark:text-pewter">
              {{ metric.label }}
            </p>
          </div>
        </div>
      </header>

      <!-- Problem & Solution Editorial Columns -->
      <section class="grid grid-cols-1 md:grid-cols-2 gap-10 pb-12 border-b border-rule dark:border-ruleDark">
        <div class="space-y-3">
          <h2 class="text-sm font-bold text-ink dark:text-chalk pb-2 border-b border-rule dark:border-ruleDark">
            Latar Belakang Masalah
          </h2>
          <p class="text-sm sm:text-base text-muted dark:text-pewter leading-relaxed">
            {{ project.problem }}
          </p>
        </div>

        <div class="space-y-3">
          <h2 class="text-sm font-bold text-ink dark:text-chalk pb-2 border-b border-accent dark:border-accent-dark">
            Solusi yang Dibangun
          </h2>
          <p class="text-sm sm:text-base text-muted dark:text-pewter leading-relaxed">
            {{ project.solution }}
          </p>
        </div>
      </section>

      <!-- Key Features + Tech Stack & Contributors -->
      <section class="grid grid-cols-1 lg:grid-cols-12 gap-12">
        <div class="lg:col-span-7 space-y-4">
          <h2 class="font-editorial text-2xl font-medium text-ink dark:text-chalk">
            Fitur Utama
          </h2>
          <ul class="divide-y divide-rule dark:divide-ruleDark border-y border-rule dark:border-ruleDark">
            <li
              v-for="(feature, idx) in project.features"
              :key="idx"
              class="py-4 flex items-start gap-3 text-sm sm:text-base text-ink/90 dark:text-chalk/90 leading-relaxed"
            >
              <Check class="h-4 w-4 text-accent dark:text-accent-dark shrink-0 mt-1" aria-hidden="true" />
              <span>{{ feature }}</span>
            </li>
          </ul>
        </div>

        <div class="lg:col-span-5 lg:pl-10 lg:border-l border-rule dark:border-ruleDark space-y-10">
          <!-- Tech Stack -->
          <div class="space-y-3">
            <h2 class="text-sm font-bold text-ink dark:text-chalk">
              Tech Stack
            </h2>
            <div class="flex flex-wrap gap-2">
              <SkillBadge
                v-for="tech in project.techStack"
                :key="tech"
                :label="tech"
                variant="mono"
              />
            </div>
          </div>

          <!-- Contributors -->
          <div class="space-y-3">
            <h2 class="text-sm font-bold text-ink dark:text-chalk">
              Kontributor Kelompok 2 ({{ contributors.length }})
            </h2>

            <ul class="divide-y divide-rule dark:divide-ruleDark border-y border-rule dark:border-ruleDark">
              <li v-for="member in contributors" :key="member.id">
                <RouterLink
                  :to="`/member/${member.id}`"
                  class="group py-3.5 flex items-center justify-between gap-3"
                >
                  <div class="flex items-center gap-3 min-w-0">
                    <span
                      class="flex h-9 w-9 shrink-0 items-center justify-center rounded-md border border-rule dark:border-ruleDark bg-cardstock dark:bg-folio font-editorial text-xs font-medium text-ink dark:text-chalk group-hover:border-accent dark:group-hover:border-accent-dark group-hover:text-accent dark:group-hover:text-accent-dark transition-colors"
                    >
                      {{ member.initials }}
                    </span>
                    <div class="min-w-0">
                      <p class="truncate text-sm font-semibold text-ink dark:text-chalk group-hover:text-accent dark:group-hover:text-accent-dark transition-colors">
                        {{ member.name }}
                      </p>
                      <p class="truncate font-mono tabular-nums-strict text-xs text-muted dark:text-pewter">
                        NIM {{ member.nim }}
                      </p>
                    </div>
                  </div>
                  <span class="text-xs font-semibold text-muted dark:text-pewter group-hover:text-accent dark:group-hover:text-accent-dark transition-colors">
                    Profil →
                  </span>
                </RouterLink>
              </li>
            </ul>
          </div>
        </div>
      </section>
    </div>
  </div>
</template>
