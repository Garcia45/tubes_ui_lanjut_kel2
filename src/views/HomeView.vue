<script setup>
import { reactive, ref, computed } from 'vue'
import { useRouter } from 'vue-router'
import {
  Sparkles,
  Users,
  FolderKanban,
  Code2,
  ArrowRight,
  CheckCircle2,
  AlertCircle,
  ShieldCheck,
  Send,
  Mail,
  Github,
  Compass,
  Lightbulb
} from 'lucide-vue-next'
import { usePortfolioStore } from '@/stores/usePortfolioStore'
import { TEAM_IDENTITY } from '@/data/teamData'
import BaseButton from '@/components/common/BaseButton.vue'
import SkillBadge from '@/components/common/SkillBadge.vue'
import SkeletonCard from '@/components/common/SkeletonCard.vue'
import ErrorState from '@/components/common/ErrorState.vue'
import EmptyState from '@/components/common/EmptyState.vue'
import MemberCard from '@/components/features/MemberCard.vue'
import ProjectCard from '@/components/features/ProjectCard.vue'
import ProjectFilterBar from '@/components/features/ProjectFilterBar.vue'

const router = useRouter()
const store = usePortfolioStore()

// Contact Form State & Real-time Validation
const contactForm = reactive({
  name: '',
  email: '',
  message: ''
})

const touched = reactive({
  name: false,
  email: false,
  message: false
})

const isSubmitting = ref(false)

const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/

const fieldErrors = computed(() => ({
  name:
    contactForm.name.trim().length < 3
      ? 'Nama lengkap minimal terdiri dari 3 karakter.'
      : '',
  email: !emailRegex.test(contactForm.email.trim())
    ? 'Masukkan format alamat email yang valid (contoh: nama@kampus.ac.id).'
    : '',
  message:
    contactForm.message.trim().length < 10
      ? 'Pesan kolaborasi minimal 10 karakter agar kami memahami kebutuhan Anda.'
      : ''
}))

const isFormValid = computed(
  () => !fieldErrors.value.name && !fieldErrors.value.email && !fieldErrors.value.message
)

function goToMember(member) {
  router.push({ name: 'member-detail', params: { id: member.id } })
}

function goToProject(project) {
  router.push({ name: 'project-detail', params: { id: project.id } })
}

function getContributors(memberIds) {
  return memberIds
    .map((id) => store.getMemberById(id))
    .filter(Boolean)
}

async function handleContactSubmit() {
  touched.name = true
  touched.email = true
  touched.message = true

  if (!isFormValid.value) {
    store.showToast('Mohon lengkapi seluruh kolom formulir dengan benar.', 'error')
    return
  }

  isSubmitting.value = true
  try {
    await store.submitContactForm({
      name: contactForm.name.trim(),
      email: contactForm.email.trim(),
      message: contactForm.message.trim()
    })
    contactForm.name = ''
    contactForm.email = ''
    contactForm.message = ''
    touched.name = false
    touched.email = false
    touched.message = false
  } catch {
    // Error toast is already dispatched by the store
  } finally {
    isSubmitting.value = false
  }
}

const heuristicsHighlights = [
  {
    title: 'Visibility of System Status',
    desc: 'Skeleton loader, indikator sync API, tombol loading spinner, dan toast notifikasi.'
  },
  {
    title: 'User Control & Freedom',
    desc: 'Tombol Reset Filter cepat, navigasi breadcrumb, serta toggle Dark/Light Mode persisten.'
  },
  {
    title: 'Error Prevention & Recovery',
    desc: 'Validasi formulir real-time serta ErrorState interaktif dengan tombol Coba Lagi.'
  },
  {
    title: 'Consistency & Standards',
    desc: 'Design system modular dengan BaseButton, SkillBadge, dan tipografi terukur.'
  }
]
</script>

<template>
  <div>
    <!-- ================= HERO SECTION ================= -->
    <section
      class="relative overflow-hidden border-b border-slate-200/80 dark:border-slate-800/80 bg-grid-pattern"
    >
      <div
        class="pointer-events-none absolute -top-28 left-1/2 -translate-x-1/2 h-96 w-[44rem] rounded-full bg-brand-500/15 dark:bg-brand-500/20 blur-3xl"
      />

      <div class="relative mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-16 sm:py-24">
        <div class="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
          <!-- Hero Left -->
          <div class="lg:col-span-7 space-y-6">
            <div class="inline-flex flex-wrap items-center gap-2">
              <span
                class="inline-flex items-center gap-2 rounded-full border border-brand-200 dark:border-brand-500/40 bg-brand-50/90 dark:bg-brand-500/15 px-3.5 py-1 text-xs font-semibold text-brand-700 dark:text-brand-300"
              >
                <Sparkles class="h-3.5 w-3.5" aria-hidden="true" />
                {{ TEAM_IDENTITY.groupName }} · {{ TEAM_IDENTITY.program }}
              </span>
              <span
                class="inline-flex items-center gap-1.5 rounded-full border border-emerald-200 dark:border-emerald-800/70 bg-emerald-50/90 dark:bg-emerald-500/10 px-3 py-1 font-mono text-[11px] font-medium text-emerald-700 dark:text-emerald-300"
              >
                <span class="h-2 w-2 rounded-full bg-emerald-500 animate-pulse" />
                Vue 3 + Pinia + Vitest
              </span>
            </div>

            <h1
              class="text-4xl sm:text-5xl lg:text-6xl font-extrabold tracking-tight text-slate-900 dark:text-white leading-[1.1]"
            >
              {{ TEAM_IDENTITY.brandName.split(' (')[0] }}
              <span
                class="block mt-1 bg-gradient-to-r from-brand-600 via-indigo-500 to-cyan-500 bg-clip-text text-transparent"
              >
                Team Portfolio & Showcase
              </span>
            </h1>

            <p class="text-base sm:text-lg text-slate-600 dark:text-slate-300 leading-relaxed max-w-2xl">
              {{ TEAM_IDENTITY.tagline }} Kami menyatukan keahlian Product Management, UI/UX Design,
              Frontend Engineering, Integrasi API, dan QA Automation dalam satu platform kolaboratif.
            </p>

            <!-- Hero CTAs -->
            <div class="flex flex-wrap items-center gap-3 pt-2">
              <BaseButton
                variant="primary"
                size="lg"
                @click="router.push({ path: '/', hash: '#tim' })"
              >
                <Users class="h-4 w-4" aria-hidden="true" />
                <span>Kenali 6 Anggota Tim</span>
              </BaseButton>
              <BaseButton
                variant="outline"
                size="lg"
                @click="router.push({ path: '/', hash: '#proyek' })"
              >
                <FolderKanban class="h-4 w-4" aria-hidden="true" />
                <span>Jelajahi Proyek</span>
                <ArrowRight class="h-4 w-4" aria-hidden="true" />
              </BaseButton>
            </div>

            <!-- Stats Row -->
            <div class="grid grid-cols-3 gap-4 pt-6 border-t border-slate-200/80 dark:border-slate-800/80 max-w-xl">
              <div>
                <p class="text-2xl sm:text-3xl font-extrabold text-slate-900 dark:text-white">6</p>
                <p class="text-xs sm:text-sm text-slate-500 dark:text-slate-400">Anggota SI-23-02</p>
              </div>
              <div>
                <p class="text-2xl sm:text-3xl font-extrabold text-brand-600 dark:text-brand-400">
                  {{ store.projects.length || 6 }}+
                </p>
                <p class="text-xs sm:text-sm text-slate-500 dark:text-slate-400">Proyek Sistem Informasi</p>
              </div>
              <div>
                <p class="text-2xl sm:text-3xl font-extrabold text-emerald-600 dark:text-emerald-400">
                  100%
                </p>
                <p class="text-xs sm:text-sm text-slate-500 dark:text-slate-400">Responsive & Tested</p>
              </div>
            </div>
          </div>

          <!-- Hero Right Visual Bento Card -->
          <div class="lg:col-span-5">
            <div
              class="rounded-3xl border border-slate-200/90 dark:border-slate-800 bg-white/90 dark:bg-slate-900/90 backdrop-blur-md p-6 shadow-xl shadow-slate-900/5 dark:shadow-black/30 space-y-5"
            >
              <div class="flex items-center justify-between">
                <div>
                  <p class="text-xs font-semibold uppercase tracking-wider text-brand-600 dark:text-brand-400">
                    Squad Roster
                  </p>
                  <h2 class="text-lg font-bold text-slate-900 dark:text-white">
                    Kelompok 2 — SI-23-02
                  </h2>
                </div>
                <span class="rounded-xl bg-brand-50 dark:bg-brand-500/15 p-2.5 text-brand-600 dark:text-brand-400">
                  <Code2 class="h-5 w-5" aria-hidden="true" />
                </span>
              </div>

              <!-- Mini Member Roster List -->
              <div class="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-1 gap-2.5">
                <button
                  v-for="member in store.members"
                  :key="member.id"
                  type="button"
                  class="flex items-center gap-3 rounded-xl border border-slate-100 dark:border-slate-800 bg-slate-50/70 dark:bg-slate-950/60 p-2.5 text-left hover:border-brand-300 dark:hover:border-brand-500/50 hover:bg-white dark:hover:bg-slate-800/80 transition-all"
                  @click="goToMember(member)"
                >
                  <span
                    :class="[
                      'flex h-9 w-9 shrink-0 items-center justify-center rounded-xl bg-gradient-to-br text-xs font-extrabold text-white',
                      member.avatarGradient
                    ]"
                  >
                    {{ member.initials }}
                  </span>
                  <div class="min-w-0 flex-1">
                    <p class="truncate text-xs sm:text-sm font-bold text-slate-900 dark:text-white">
                      {{ member.name }}
                    </p>
                    <p class="truncate text-[11px] text-slate-500 dark:text-slate-400">
                      {{ member.shortRole }} · <span class="font-mono">{{ member.nim }}</span>
                    </p>
                  </div>
                </button>
              </div>

              <!-- Tech Stack Strip -->
              <div class="pt-3 border-t border-slate-100 dark:border-slate-800 flex flex-wrap gap-1.5">
                <SkillBadge label="Vue 3" variant="primary" />
                <SkillBadge label="Tailwind CSS" variant="primary" />
                <SkillBadge label="Pinia" variant="mono" />
                <SkillBadge label="Vue Router" variant="mono" />
                <SkillBadge label="Axios" variant="default" />
                <SkillBadge label="Vitest" variant="success" />
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>

    <!-- ================= ABOUT & PROBLEM-SOLUTION SECTION ================= -->
    <section id="tentang" class="py-16 sm:py-20 bg-white dark:bg-slate-950/60 border-b border-slate-200/70 dark:border-slate-800/70">
      <div class="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div class="max-w-3xl">
          <span class="text-xs font-bold uppercase tracking-wider text-brand-600 dark:text-brand-400">
            Tentang Proyek Ini
          </span>
          <h2 class="mt-2 text-2xl sm:text-3xl font-extrabold tracking-tight text-slate-900 dark:text-white">
            Menyatukan Profil & Karya 6 Mahasiswa SI-23-02 dalam Satu Platform Terpusat
          </h2>
          <p class="mt-3 text-slate-600 dark:text-slate-300 leading-relaxed">
            Website ini dibangun sebagai solusi nyata untuk kebutuhan dokumentasi tim, evaluasi akademik,
            dan kolaborasi proyek digital di Program Studi Sistem Informasi.
          </p>
        </div>

        <div class="mt-10 grid grid-cols-1 md:grid-cols-2 gap-6">
          <!-- Problem Card -->
          <div class="rounded-2xl border border-rose-200/70 dark:border-rose-900/50 bg-rose-50/40 dark:bg-rose-950/20 p-6 sm:p-7">
            <div class="flex items-center gap-3">
              <div class="flex h-10 w-10 items-center justify-center rounded-xl bg-rose-100 text-rose-600 dark:bg-rose-500/20 dark:text-rose-400">
                <Compass class="h-5 w-5" aria-hidden="true" />
              </div>
              <h3 class="text-lg font-bold text-slate-900 dark:text-white">
                Masalah yang Dihadapi (User Problem)
              </h3>
            </div>
            <ul class="mt-4 space-y-2.5 text-sm text-slate-600 dark:text-slate-300">
              <li class="flex items-start gap-2.5">
                <span class="mt-1.5 h-1.5 w-1.5 rounded-full bg-rose-500 shrink-0" />
                <span>Profil keahlian dan karya 6 anggota tim sebelumnya tersebar di berbagai dokumen CV, repositori pribadi, dan slide presentasi terpisah.</span>
              </li>
              <li class="flex items-start gap-2.5">
                <span class="mt-1.5 h-1.5 w-1.5 rounded-full bg-rose-500 shrink-0" />
                <span>Dosen, rekan mahasiswa, maupun mitra kolaborasi kesulitan menelusuri proyek berdasarkan kategori, tech stack, atau peran masing-masing anggota.</span>
              </li>
              <li class="flex items-start gap-2.5">
                <span class="mt-1.5 h-1.5 w-1.5 rounded-full bg-rose-500 shrink-0" />
                <span>Tidak adanya standar tampilan responsif dan dokumentasi teknis yang mudah dipresentasikan secara langsung.</span>
              </li>
            </ul>
          </div>

          <!-- Solution Card -->
          <div class="rounded-2xl border border-emerald-200/70 dark:border-emerald-900/50 bg-emerald-50/40 dark:bg-emerald-950/20 p-6 sm:p-7">
            <div class="flex items-center gap-3">
              <div class="flex h-10 w-10 items-center justify-center rounded-xl bg-emerald-100 text-emerald-600 dark:bg-emerald-500/20 dark:text-emerald-400">
                <Lightbulb class="h-5 w-5" aria-hidden="true" />
              </div>
              <h3 class="text-lg font-bold text-slate-900 dark:text-white">
                Solusi SI-23-02 Collective
              </h3>
            </div>
            <ul class="mt-4 space-y-2.5 text-sm text-slate-600 dark:text-slate-300">
              <li class="flex items-start gap-2.5">
                <CheckCircle2 class="mt-0.5 h-4 w-4 text-emerald-500 shrink-0" aria-hidden="true" />
                <span>Menyajikan direktori 6 anggota lengkap dengan NIM, peran, bio, keahlian, dan halaman detail profil interaktif.</span>
              </li>
              <li class="flex items-start gap-2.5">
                <CheckCircle2 class="mt-0.5 h-4 w-4 text-emerald-500 shrink-0" aria-hidden="true" />
                <span>Katalog proyek Sistem Informasi dilengkapi pencarian real-time, filter kategori, dan filter kontributor per anggota.</span>
              </li>
              <li class="flex items-start gap-2.5">
                <CheckCircle2 class="mt-0.5 h-4 w-4 text-emerald-500 shrink-0" aria-hidden="true" />
                <span>Menerapkan arsitektur Vue 3 modular, manajemen state Pinia, integrasi HTTP API, Dark/Light Mode, dan automated testing Vitest.</span>
              </li>
            </ul>
          </div>
        </div>

        <!-- Nielsen's Usability Heuristics Bar -->
        <div class="mt-8 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
          <div
            v-for="item in heuristicsHighlights"
            :key="item.title"
            class="rounded-2xl border border-slate-200/80 dark:border-slate-800 bg-slate-50/70 dark:bg-slate-900/70 p-4"
          >
            <div class="flex items-center gap-2 text-brand-600 dark:text-brand-400">
              <ShieldCheck class="h-4 w-4 shrink-0" aria-hidden="true" />
              <h4 class="text-xs font-bold uppercase tracking-wide">{{ item.title }}</h4>
            </div>
            <p class="mt-2 text-xs text-slate-600 dark:text-slate-400 leading-relaxed">
              {{ item.desc }}
            </p>
          </div>
        </div>
      </div>
    </section>

    <!-- ================= TEAM SHOWCASE SECTION ================= -->
    <section id="tim" class="py-16 sm:py-20">
      <div class="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div class="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-10">
          <div>
            <span class="text-xs font-bold uppercase tracking-wider text-brand-600 dark:text-brand-400">
              Tim Kami · 6 Mahasiswa SI-23-02
            </span>
            <h2 class="mt-2 text-2xl sm:text-3xl font-extrabold tracking-tight text-slate-900 dark:text-white">
              Anggota Kelompok 2
            </h2>
            <p class="mt-2 text-sm sm:text-base text-slate-600 dark:text-slate-300 max-w-2xl">
              Klik salah satu kartu anggota untuk melihat profil lengkap, daftar keahlian, kontribusi
              dalam proyek ini, serta katalog proyek yang dikerjakannya.
            </p>
          </div>
          <SkillBadge label="6 Role Spesialis" variant="primary" />
        </div>

        <!-- Loading State -->
        <div v-if="store.isLoading" class="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          <SkeletonCard v-for="n in 6" :key="`member-skeleton-${n}`" type="member" />
        </div>

        <!-- Error State -->
        <ErrorState
          v-else-if="store.error"
          title="Gagal Memuat Profil Tim Kelompok 2"
          :message="store.error"
          @retry="store.fetchPortfolioData({ simulateMode: 'normal' })"
        />

        <!-- Team Cards Grid -->
        <div v-else class="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          <MemberCard
            v-for="member in store.members"
            :key="member.id"
            :member="member"
            :project-count="store.getProjectsByMemberId(member.id).length"
            @select="goToMember"
          />
        </div>
      </div>
    </section>

    <!-- ================= PROJECT SHOWCASE SECTION ================= -->
    <section
      id="proyek"
      class="py-16 sm:py-20 bg-white dark:bg-slate-950/60 border-y border-slate-200/70 dark:border-slate-800/70"
    >
      <div class="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div class="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-8">
          <div>
            <span class="text-xs font-bold uppercase tracking-wider text-brand-600 dark:text-brand-400">
              Project Showcase · Sistem Informasi
            </span>
            <h2 class="mt-2 text-2xl sm:text-3xl font-extrabold tracking-tight text-slate-900 dark:text-white">
              Katalog Proyek Unggulan
            </h2>
            <p class="mt-2 text-sm sm:text-base text-slate-600 dark:text-slate-300 max-w-2xl">
              Eksplorasi karya digital Kelompok 2 berdasarkan kata kunci, kategori solusi, maupun
              keterlibatan masing-masing anggota tim.
            </p>
          </div>
        </div>

        <!-- Search & Filter Bar -->
        <div class="mb-8">
          <ProjectFilterBar
            :search-query="store.searchQuery"
            :selected-category="store.selectedCategory"
            :selected-member-id="store.selectedMemberId"
            :categories="store.categories"
            :members="store.members"
            :result-count="store.filteredProjects.length"
            :total-count="store.projects.length"
            :has-active-filters="store.hasActiveFilters"
            @update:search-query="store.searchQuery = $event"
            @update:selected-category="store.selectedCategory = $event"
            @update:selected-member-id="store.selectedMemberId = $event"
            @reset="store.resetFilters()"
          />
        </div>

        <!-- Loading State -->
        <div v-if="store.isLoading" class="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          <SkeletonCard v-for="n in 6" :key="`project-skeleton-${n}`" type="project" />
        </div>

        <!-- Error State -->
        <ErrorState
          v-else-if="store.error"
          title="Gagal Memuat Katalog Proyek"
          :message="store.error"
          @retry="store.fetchPortfolioData({ simulateMode: 'normal' })"
        />

        <!-- Empty State -->
        <EmptyState
          v-else-if="store.filteredProjects.length === 0"
          @reset="store.resetFilters()"
        />

        <!-- Projects Grid -->
        <div v-else class="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          <ProjectCard
            v-for="project in store.filteredProjects"
            :key="project.id"
            :project="project"
            :contributors="getContributors(project.memberIds)"
            @select="goToProject"
          />
        </div>
      </div>
    </section>

    <!-- ================= CONTACT / COLLABORATION FORM SECTION ================= -->
    <section id="kontak" class="py-16 sm:py-20">
      <div class="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div class="grid grid-cols-1 lg:grid-cols-12 gap-10 items-start">
          <!-- Left Info -->
          <div class="lg:col-span-5 space-y-5">
            <span class="text-xs font-bold uppercase tracking-wider text-brand-600 dark:text-brand-400">
              Kontak & Kolaborasi
            </span>
            <h2 class="text-2xl sm:text-3xl font-extrabold tracking-tight text-slate-900 dark:text-white">
              Tertarik Berkolaborasi dengan Kelompok 2?
            </h2>
            <p class="text-sm sm:text-base text-slate-600 dark:text-slate-300 leading-relaxed">
              Kirimkan pesan terkait kolaborasi proyek Sistem Informasi, masukan untuk aplikasi kami,
              atau diskusi teknis. Formulir ini dilengkapi validasi real-time dan terintegrasi
              dengan layanan HTTP POST API.
            </p>

            <div class="space-y-3 pt-2">
              <div class="flex items-center gap-3 rounded-xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 p-4">
                <div class="flex h-10 w-10 items-center justify-center rounded-xl bg-brand-50 text-brand-600 dark:bg-brand-500/15 dark:text-brand-400">
                  <Mail class="h-5 w-5" aria-hidden="true" />
                </div>
                <div>
                  <p class="text-xs text-slate-500 dark:text-slate-400">Email Tim</p>
                  <p class="text-sm font-semibold text-slate-900 dark:text-white">
                    team02@si2302-collective.id
                  </p>
                </div>
              </div>

              <a
                :href="TEAM_IDENTITY.repositoryUrl"
                target="_blank"
                rel="noopener noreferrer"
                class="flex items-center gap-3 rounded-xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 p-4 hover:border-brand-300 dark:hover:border-brand-500/50 transition-colors"
              >
                <div class="flex h-10 w-10 items-center justify-center rounded-xl bg-slate-100 text-slate-800 dark:bg-slate-800 dark:text-slate-200">
                  <Github class="h-5 w-5" aria-hidden="true" />
                </div>
                <div class="min-w-0">
                  <p class="text-xs text-slate-500 dark:text-slate-400">Repositori Proyek</p>
                  <p class="truncate text-sm font-semibold text-slate-900 dark:text-white">
                    github.com/Garcia45/tubes_ui_lanjut_kel2
                  </p>
                </div>
              </a>
            </div>
          </div>

          <!-- Right Form Card -->
          <div class="lg:col-span-7">
            <form
              novalidate
              class="rounded-2xl border border-slate-200/90 dark:border-slate-800 bg-white dark:bg-slate-900 p-6 sm:p-8 shadow-soft space-y-5"
              @submit.prevent="handleContactSubmit"
            >
              <!-- Nama -->
              <div>
                <label
                  for="contact-name"
                  class="block text-sm font-semibold text-slate-800 dark:text-slate-200 mb-1.5"
                >
                  Nama Lengkap <span class="text-rose-500">*</span>
                </label>
                <input
                  id="contact-name"
                  v-model="contactForm.name"
                  type="text"
                  placeholder="Contoh: Budi Santoso"
                  :aria-invalid="touched.name && !!fieldErrors.name"
                  :class="[
                    'w-full rounded-xl border px-4 py-2.5 text-sm bg-slate-50/70 dark:bg-slate-950/60 text-slate-900 dark:text-slate-100 placeholder:text-slate-400 focus:outline-none focus:ring-2 transition-all',
                    touched.name && fieldErrors.name
                      ? 'border-rose-400 focus:border-rose-500 focus:ring-rose-500/20'
                      : 'border-slate-200 dark:border-slate-700 focus:border-brand-500 focus:ring-brand-500/20'
                  ]"
                  @blur="touched.name = true"
                  @input="touched.name = true"
                />
                <p
                  v-if="touched.name && fieldErrors.name"
                  class="mt-1.5 flex items-center gap-1.5 text-xs font-medium text-rose-600 dark:text-rose-400"
                >
                  <AlertCircle class="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
                  {{ fieldErrors.name }}
                </p>
              </div>

              <!-- Email -->
              <div>
                <label
                  for="contact-email"
                  class="block text-sm font-semibold text-slate-800 dark:text-slate-200 mb-1.5"
                >
                  Alamat Email <span class="text-rose-500">*</span>
                </label>
                <input
                  id="contact-email"
                  v-model="contactForm.email"
                  type="email"
                  placeholder="contoh: budi.santoso@kampus.ac.id"
                  :aria-invalid="touched.email && !!fieldErrors.email"
                  :class="[
                    'w-full rounded-xl border px-4 py-2.5 text-sm bg-slate-50/70 dark:bg-slate-950/60 text-slate-900 dark:text-slate-100 placeholder:text-slate-400 focus:outline-none focus:ring-2 transition-all',
                    touched.email && fieldErrors.email
                      ? 'border-rose-400 focus:border-rose-500 focus:ring-rose-500/20'
                      : 'border-slate-200 dark:border-slate-700 focus:border-brand-500 focus:ring-brand-500/20'
                  ]"
                  @blur="touched.email = true"
                  @input="touched.email = true"
                />
                <p
                  v-if="touched.email && fieldErrors.email"
                  class="mt-1.5 flex items-center gap-1.5 text-xs font-medium text-rose-600 dark:text-rose-400"
                >
                  <AlertCircle class="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
                  {{ fieldErrors.email }}
                </p>
              </div>

              <!-- Pesan -->
              <div>
                <div class="flex items-center justify-between mb-1.5">
                  <label
                    for="contact-message"
                    class="block text-sm font-semibold text-slate-800 dark:text-slate-200"
                  >
                    Pesan Kolaborasi <span class="text-rose-500">*</span>
                  </label>
                  <span class="font-mono text-[11px] text-slate-400">
                    {{ contactForm.message.trim().length }} karakter
                  </span>
                </div>
                <textarea
                  id="contact-message"
                  v-model="contactForm.message"
                  rows="4"
                  placeholder="Ceritakan ide proyek, pertanyaan teknis, atau rencana kolaborasi bersama Kelompok 2 SI-23-02..."
                  :aria-invalid="touched.message && !!fieldErrors.message"
                  :class="[
                    'w-full rounded-xl border px-4 py-2.5 text-sm bg-slate-50/70 dark:bg-slate-950/60 text-slate-900 dark:text-slate-100 placeholder:text-slate-400 focus:outline-none focus:ring-2 transition-all resize-y',
                    touched.message && fieldErrors.message
                      ? 'border-rose-400 focus:border-rose-500 focus:ring-rose-500/20'
                      : 'border-slate-200 dark:border-slate-700 focus:border-brand-500 focus:ring-brand-500/20'
                  ]"
                  @blur="touched.message = true"
                  @input="touched.message = true"
                />
                <p
                  v-if="touched.message && fieldErrors.message"
                  class="mt-1.5 flex items-center gap-1.5 text-xs font-medium text-rose-600 dark:text-rose-400"
                >
                  <AlertCircle class="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
                  {{ fieldErrors.message }}
                </p>
              </div>

              <!-- Submit Action -->
              <div class="flex flex-col sm:flex-row sm:items-center justify-between gap-3 pt-2">
                <p class="text-xs text-slate-500 dark:text-slate-400">
                  Validasi aktif secara real-time untuk mencegah kesalahan input.
                </p>
                <BaseButton
                  type="submit"
                  variant="primary"
                  size="md"
                  :is-loading="isSubmitting"
                  :disabled="isSubmitting"
                >
                  <Send class="h-4 w-4" aria-hidden="true" />
                  <span>{{ isSubmitting ? 'Mengirim Pesan...' : 'Kirim Pesan' }}</span>
                </BaseButton>
              </div>
            </form>
          </div>
        </div>
      </div>
    </section>
  </div>
</template>
