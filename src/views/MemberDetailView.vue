<script setup>
import { computed } from 'vue'
import { useRoute, useRouter } from 'vue-router'
import {
  ArrowLeft,
  ChevronRight,
  Github,
  Linkedin,
  Mail,
  Check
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
  <div class="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8 py-10 sm:py-16">
    <!-- Top Breadcrumb & Back -->
    <div class="flex flex-wrap items-center justify-between gap-4 pb-8 border-b border-rule dark:border-ruleDark">
      <nav aria-label="Breadcrumb" class="flex items-center gap-2 text-xs sm:text-sm text-muted dark:text-pewter">
        <RouterLink to="/" class="hover:text-ink dark:hover:text-chalk transition-colors">
          Home
        </RouterLink>
        <ChevronRight class="h-3.5 w-3.5" aria-hidden="true" />
        <RouterLink
          :to="{ path: '/', hash: '#tim' }"
          class="hover:text-ink dark:hover:text-chalk transition-colors"
        >
          Tim Kami
        </RouterLink>
        <ChevronRight class="h-3.5 w-3.5" aria-hidden="true" />
        <span class="font-semibold text-ink dark:text-chalk truncate max-w-[200px] sm:max-w-none">
          {{ member ? member.name : 'Detail Anggota' }}
        </span>
      </nav>

      <BaseButton variant="outline" size="sm" @click="router.push({ path: '/', hash: '#tim' })">
        <ArrowLeft class="h-4 w-4" aria-hidden="true" />
        <span>Kembali ke Tim</span>
      </BaseButton>
    </div>

    <!-- Loading -->
    <div v-if="store.isLoading" class="mt-10 grid grid-cols-1 md:grid-cols-2 gap-6">
      <SkeletonCard type="member" />
      <SkeletonCard type="member" />
    </div>

    <!-- Not Found -->
    <div
      v-else-if="!member"
      class="mt-12 rounded-card border border-rule dark:border-ruleDark bg-cardstock dark:bg-folio p-10 text-center max-w-xl mx-auto"
    >
      <h1 class="font-editorial text-2xl font-medium text-ink dark:text-chalk">
        Profil Anggota Tidak Ditemukan
      </h1>
      <p class="mt-2 text-sm text-muted dark:text-pewter">
        Data anggota dengan ID <span class="font-mono font-semibold">{{ route.params.id }}</span> tidak tersedia pada daftar Kelompok 2 (SI-23-02).
      </p>
      <div class="mt-6">
        <BaseButton variant="primary" @click="router.push('/')">Kembali ke Beranda</BaseButton>
      </div>
    </div>

    <!-- Editorial Member Dossier (open layout, zero nested cards) -->
    <div v-else class="pt-10 space-y-12">
      <!-- Header -->
      <header class="flex flex-col lg:flex-row lg:items-end justify-between gap-8 pb-10 border-b border-rule dark:border-ruleDark">
        <div class="flex flex-col sm:flex-row items-start sm:items-center gap-6">
          <div
            class="flex h-20 w-20 shrink-0 items-center justify-center rounded-card border border-rule dark:border-ruleDark bg-cardstock dark:bg-folio font-editorial text-3xl font-medium text-ink dark:text-chalk"
          >
            {{ member.initials }}
          </div>

          <div class="space-y-2.5">
            <div class="flex flex-wrap items-center gap-2">
              <SkillBadge :label="`NIM ${member.nim}`" variant="mono" />
              <SkillBadge label="Kelompok 2 · SI-23-02" variant="primary" />
            </div>

            <h1 class="font-editorial text-3xl sm:text-5xl font-medium text-ink dark:text-chalk leading-tight">
              {{ member.name }}
            </h1>
          </div>
        </div>

        <!-- Direct Links -->
        <div class="flex flex-wrap items-center gap-2">
          <a
            :href="member.github"
            target="_blank"
            rel="noopener noreferrer"
            class="inline-flex items-center gap-2 rounded-lg border border-rule dark:border-ruleDark bg-cardstock dark:bg-folio px-4 py-2 text-sm font-semibold text-ink dark:text-chalk hover:border-ink/40 dark:hover:border-pewter/50 transition-colors"
          >
            <Github class="h-4 w-4" aria-hidden="true" />
            <span>GitHub</span>
          </a>
          <a
            :href="member.linkedin"
            target="_blank"
            rel="noopener noreferrer"
            class="inline-flex items-center gap-2 rounded-lg border border-rule dark:border-ruleDark bg-cardstock dark:bg-folio px-4 py-2 text-sm font-semibold text-ink dark:text-chalk hover:border-ink/40 dark:hover:border-pewter/50 transition-colors"
          >
            <Linkedin class="h-4 w-4" aria-hidden="true" />
            <span>LinkedIn</span>
          </a>
          <a
            :href="`mailto:${member.email}`"
            class="inline-flex items-center gap-2 rounded-lg bg-accent hover:bg-accent-hover dark:bg-accent-dark dark:hover:bg-accent-darkHover px-4 py-2 text-sm font-semibold text-paper dark:text-obsidian transition-colors"
          >
            <Mail class="h-4 w-4" aria-hidden="true" />
            <span>Email</span>
          </a>
        </div>
      </header>

      <!-- Bio, Skills & Contributions -->
      <section class="grid grid-cols-1 lg:grid-cols-12 gap-12">
        <div class="lg:col-span-5 space-y-8">
          <div class="space-y-2.5">
            <h2 class="text-sm font-bold text-ink dark:text-chalk">
              Tentang Anggota
            </h2>
            <p class="text-sm sm:text-base text-muted dark:text-pewter leading-relaxed max-w-[52ch]">
              {{ member.bio }}
            </p>
          </div>

          <div class="space-y-3">
            <h2 class="text-sm font-bold text-ink dark:text-chalk">
              Keahlian &amp; Teknologi
            </h2>
            <div class="flex flex-wrap gap-2">
              <SkillBadge
                v-for="skill in member.skills"
                :key="skill"
                :label="skill"
                variant="default"
              />
            </div>
          </div>
        </div>

        <div class="lg:col-span-7 lg:pl-10 lg:border-l border-rule dark:border-ruleDark space-y-4">
          <h2 class="text-sm font-bold text-ink dark:text-chalk">
            Kontribusi Utama dalam Proyek Ini
          </h2>
          <ul class="divide-y divide-rule dark:divide-ruleDark border-y border-rule dark:border-ruleDark">
            <li
              v-for="(item, index) in member.contributions"
              :key="index"
              class="py-4 flex items-start gap-3 text-sm sm:text-base text-ink/90 dark:text-chalk/90 leading-relaxed"
            >
              <Check class="h-4 w-4 text-accent dark:text-accent-dark shrink-0 mt-1" aria-hidden="true" />
              <span>{{ item }}</span>
            </li>
          </ul>
        </div>
      </section>

      <!-- Projects by This Member (shown only when member has added projects) -->
      <section v-if="memberProjects.length > 0" class="pt-10 border-t border-rule dark:border-ruleDark space-y-6">
        <div class="flex items-baseline justify-between gap-4">
          <h2 class="font-editorial text-2xl sm:text-3xl font-medium text-ink dark:text-chalk">
            Proyek yang Pernah Dikerjakan ({{ memberProjects.length }})
          </h2>
        </div>

        <div class="grid grid-cols-1 md:grid-cols-2 gap-5">
          <ProjectCard
            v-for="project in memberProjects"
            :key="project.id"
            :project="project"
            :contributors="getContributors(project.memberIds)"
            @select="goToProject"
          />
        </div>
      </section>

      <!-- Other Team Members Switcher -->
      <section class="pt-10 border-t border-rule dark:border-ruleDark">
        <h2 class="text-sm font-bold text-ink dark:text-chalk mb-4">
          Anggota Kelompok 2 Lainnya
        </h2>
        <div class="flex flex-wrap gap-2.5">
          <RouterLink
            v-for="other in otherMembers"
            :key="other.id"
            :to="`/member/${other.id}`"
            class="inline-flex items-center gap-2.5 rounded-lg border border-rule dark:border-ruleDark bg-cardstock dark:bg-folio px-3.5 py-2 text-xs sm:text-sm font-medium text-ink dark:text-chalk hover:border-accent dark:hover:border-accent-dark hover:text-accent dark:hover:text-accent-dark transition-colors"
          >
            <span class="font-editorial text-xs font-medium text-muted dark:text-pewter">
              {{ other.initials }}
            </span>
            <span>{{ other.name }}</span>
          </RouterLink>
        </div>
      </section>
    </div>
  </div>
</template>
