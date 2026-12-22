<script setup>
import { computed } from 'vue'
import { useRoute, useRouter } from 'vue-router'
import {
  ArrowLeft,
  ChevronRight,
  Github,
  Linkedin,
  Mail,
  CheckCircle2,
  Briefcase,
  Sparkles
} from 'lucide-vue-next'
import { usePortfolioStore } from '@/stores/usePortfolioStore'
import BaseButton from '@/components/common/BaseButton.vue'
import SkillBadge from '@/components/common/SkillBadge.vue'
import SkeletonCard from '@/components/common/SkeletonCard.vue'
import ProjectCard from '@/components/features/ProjectCard.vue'

const route = useRoute()
const router = useRouter()
const store = usePortfolioStore()

const member = computed(() => store.getMemberById(route.params.id))

const memberProjects = computed(() => {
  if (!member.value) return []
  return store.getProjectsByMemberId(member.value.id)
})

const otherMembers = computed(() => {
  if (!member.value) return store.members
  return store.members.filter((m) => m.id !== member.value.id)
})

function getContributors(memberIds) {
  return memberIds.map((id) => store.getMemberById(id)).filter(Boolean)
}

function goToProject(project) {
  router.push({ name: 'project-detail', params: { id: project.id } })
}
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
          :to="{ path: '/', hash: '#tim' }"
          class="hover:text-brand-600 dark:hover:text-brand-400 transition-colors"
        >
          Tim Kami
        </RouterLink>
        <ChevronRight class="h-4 w-4" aria-hidden="true" />
        <span class="font-semibold text-slate-900 dark:text-white truncate max-w-[200px] sm:max-w-none">
          {{ member ? member.name : 'Detail Anggota' }}
        </span>
      </nav>

      <BaseButton variant="outline" size="sm" @click="router.push({ path: '/', hash: '#tim' })">
        <ArrowLeft class="h-4 w-4" aria-hidden="true" />
        <span>Kembali ke Tim</span>
      </BaseButton>
    </div>

    <!-- Loading -->
    <div v-if="store.isLoading" class="grid grid-cols-1 md:grid-cols-2 gap-6">
      <SkeletonCard type="member" />
      <SkeletonCard type="project" />
    </div>

    <!-- Not Found Member -->
    <div
      v-else-if="!member"
      class="rounded-2xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 p-10 text-center max-w-xl mx-auto"
    >
      <h1 class="text-xl font-bold text-slate-900 dark:text-white">Profil Anggota Tidak Ditemukan</h1>
      <p class="mt-2 text-sm text-slate-600 dark:text-slate-400">
        Data anggota dengan ID <span class="font-mono font-semibold">{{ route.params.id }}</span> tidak tersedia pada daftar Kelompok 2 (SI-23-02).
      </p>
      <div class="mt-6">
        <BaseButton variant="primary" @click="router.push('/')">Kembali ke Beranda</BaseButton>
      </div>
    </div>

    <!-- Member Profile Content -->
    <div v-else class="space-y-12">
      <!-- Profile Hero Card -->
      <section
        class="rounded-3xl border border-slate-200/90 dark:border-slate-800 bg-white dark:bg-slate-900 p-6 sm:p-10 shadow-soft"
      >
        <div class="flex flex-col lg:flex-row lg:items-center justify-between gap-8">
          <div class="flex flex-col sm:flex-row items-start sm:items-center gap-6">
            <div
              :class="[
                'flex h-24 w-24 shrink-0 items-center justify-center rounded-3xl bg-gradient-to-br text-3xl font-extrabold text-white shadow-lg',
                member.avatarGradient
              ]"
            >
              {{ member.initials }}
            </div>

            <div class="space-y-2">
              <div class="flex flex-wrap items-center gap-2">
                <SkillBadge :label="`NIM ${member.nim}`" variant="mono" />
                <SkillBadge label="Kelompok 2 · SI-23-02" variant="primary" />
              </div>

              <h1 class="text-2xl sm:text-4xl font-extrabold tracking-tight text-slate-900 dark:text-white">
                {{ member.name }}
              </h1>

              <p class="text-sm sm:text-base font-semibold text-brand-600 dark:text-brand-400 flex items-center gap-2">
                <Briefcase class="h-4 w-4 shrink-0" aria-hidden="true" />
                <span>{{ member.role }}</span>
              </p>

              <p class="text-xs font-medium text-emerald-600 dark:text-emerald-400 inline-flex items-center gap-1.5">
                <Sparkles class="h-3.5 w-3.5" aria-hidden="true" />
                {{ member.availability }}
              </p>
            </div>
          </div>

          <!-- Social Links -->
          <div class="flex flex-wrap items-center gap-2.5">
            <a
              :href="member.github"
              target="_blank"
              rel="noopener noreferrer"
              class="inline-flex items-center gap-2 rounded-xl border border-slate-200 dark:border-slate-700 px-4 py-2.5 text-sm font-semibold text-slate-700 dark:text-slate-200 hover:border-brand-400 hover:text-brand-600 dark:hover:text-brand-400 transition-colors"
            >
              <Github class="h-4 w-4" aria-hidden="true" />
              <span>GitHub</span>
            </a>
            <a
              :href="member.linkedin"
              target="_blank"
              rel="noopener noreferrer"
              class="inline-flex items-center gap-2 rounded-xl border border-slate-200 dark:border-slate-700 px-4 py-2.5 text-sm font-semibold text-slate-700 dark:text-slate-200 hover:border-brand-400 hover:text-brand-600 dark:hover:text-brand-400 transition-colors"
            >
              <Linkedin class="h-4 w-4" aria-hidden="true" />
              <span>LinkedIn</span>
            </a>
            <a
              :href="`mailto:${member.email}`"
              class="inline-flex items-center gap-2 rounded-xl bg-brand-600 hover:bg-brand-700 px-4 py-2.5 text-sm font-semibold text-white transition-colors"
            >
              <Mail class="h-4 w-4" aria-hidden="true" />
              <span>Email</span>
            </a>
          </div>
        </div>

        <!-- Bio, Skills & Contributions -->
        <div class="mt-8 pt-8 border-t border-slate-100 dark:border-slate-800 grid grid-cols-1 lg:grid-cols-12 gap-8">
          <div class="lg:col-span-6 space-y-6">
            <div>
              <h2 class="text-sm font-bold uppercase tracking-wider text-slate-900 dark:text-white mb-2">
                Tentang Anggota
              </h2>
              <p class="text-sm sm:text-base text-slate-600 dark:text-slate-300 leading-relaxed">
                {{ member.bio }}
              </p>
            </div>

            <div>
              <h2 class="text-sm font-bold uppercase tracking-wider text-slate-900 dark:text-white mb-3">
                Keahlian & Teknologi
              </h2>
              <div class="flex flex-wrap gap-2">
                <SkillBadge
                  v-for="skill in member.skills"
                  :key="skill"
                  :label="skill"
                  variant="primary"
                />
              </div>
            </div>
          </div>

          <div class="lg:col-span-6">
            <h2 class="text-sm font-bold uppercase tracking-wider text-slate-900 dark:text-white mb-3">
              Kontribusi Utama dalam Proyek Ini
            </h2>
            <ul class="space-y-3">
              <li
                v-for="(item, index) in member.contributions"
                :key="index"
                class="flex items-start gap-3 rounded-xl border border-slate-100 dark:border-slate-800 bg-slate-50/70 dark:bg-slate-950/60 p-3.5 text-sm text-slate-700 dark:text-slate-300"
              >
                <CheckCircle2 class="h-4 w-4 text-emerald-500 shrink-0 mt-0.5" aria-hidden="true" />
                <span>{{ item }}</span>
              </li>
            </ul>
          </div>
        </div>
      </section>

      <!-- Projects Involving This Member -->
      <section class="space-y-6">
        <div class="flex items-end justify-between gap-4">
          <div>
            <span class="text-xs font-bold uppercase tracking-wider text-brand-600 dark:text-brand-400">
              Rekam Jejak Karya
            </span>
            <h2 class="mt-1 text-2xl font-extrabold text-slate-900 dark:text-white">
              Proyek yang Melibatkan {{ member.name.split(' ')[0] }} ({{ memberProjects.length }})
            </h2>
          </div>
        </div>

        <div class="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          <ProjectCard
            v-for="project in memberProjects"
            :key="project.id"
            :project="project"
            :contributors="getContributors(project.memberIds)"
            @select="goToProject"
          />
        </div>
      </section>

      <!-- Quick Switch to Other Team Members -->
      <section class="pt-6 border-t border-slate-200 dark:border-slate-800">
        <h3 class="text-sm font-bold uppercase tracking-wider text-slate-500 dark:text-slate-400 mb-4">
          Lihat Anggota Kelompok 2 Lainnya
        </h3>
        <div class="flex flex-wrap gap-2.5">
          <RouterLink
            v-for="other in otherMembers"
            :key="other.id"
            :to="`/member/${other.id}`"
            class="inline-flex items-center gap-2.5 rounded-xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 px-3.5 py-2 text-xs sm:text-sm font-semibold text-slate-700 dark:text-slate-200 hover:border-brand-400 hover:text-brand-600 dark:hover:text-brand-400 transition-all"
          >
            <span
              :class="[
                'flex h-6 w-6 items-center justify-center rounded-lg bg-gradient-to-br text-[10px] font-bold text-white',
                other.avatarGradient
              ]"
            >
              {{ other.initials }}
            </span>
            <span>{{ other.name }}</span>
          </RouterLink>
        </div>
      </section>
    </div>
  </div>
</template>
