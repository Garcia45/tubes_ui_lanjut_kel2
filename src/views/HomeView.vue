<script setup>
import { reactive, ref, computed } from 'vue'
import { useRouter } from 'vue-router'
import {
  ArrowRight,
  ArrowUpRight,
  AlertCircle,
  Send,
  Mail,
  Github
} from 'lucide-vue-next'
import { usePortfolioStore } from '@/stores/usePortfolioStore'
import { TEAM_IDENTITY } from '@/data/teamData'
import BaseButton from '@/components/common/BaseButton.vue'
import SkeletonCard from '@/components/common/SkeletonCard.vue'
import ErrorState from '@/components/common/ErrorState.vue'
import EmptyState from '@/components/common/EmptyState.vue'
import MemberCard from '@/components/features/MemberCard.vue'
import ProjectCard from '@/components/features/ProjectCard.vue'
import ProjectFilterBar from '@/components/features/ProjectFilterBar.vue'

const router = useRouter()
const store = usePortfolioStore()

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
  return memberIds.map((id) => store.getMemberById(id)).filter(Boolean)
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
    // Error toast is already handled in store
  } finally {
    isSubmitting.value = false
  }
}

const usabilityPrinciples = [
  {
    title: 'Visibility of System Status',
    desc: 'Skeleton loader, indikator sync API, spinner tombol, dan notifikasi toast selalu memberi tahu kondisi sistem.'
  },
  {
    title: 'User Control & Freedom',
    desc: 'Reset filter instan, breadcrumb navigasi, tombol kembali, serta pengalih tema gelap/terang yang tersimpan.'
  },
  {
    title: 'Error Prevention & Recovery',
    desc: 'Validasi formulir secara langsung serta tampilan ErrorState dengan tombol Coba Lagi yang memulihkan data.'
  },
  {
    title: 'Consistency & Standards',
    desc: 'Tipografi terukur, komponen tombol dan label seragam, serta kontras warna yang ramah mata di dua mode.'
  }
]
</script>

<template>
  <div>
    <!-- ================= EDITORIAL HERO ================= -->
    <section class="border-b border-rule dark:border-ruleDark">
      <div class="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8 py-16 sm:py-24">
        <div class="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-10 items-start">
          <!-- Hero Statement (Left 7 cols) -->
          <div class="lg:col-span-7 space-y-6">
            <h1
              class="font-editorial text-4xl sm:text-5xl lg:text-[3.5rem] font-medium text-ink dark:text-chalk leading-[1.08]"
            >
              SI-23-02 Collective —
              <em class="italic text-accent dark:text-accent-dark font-normal">Portofolio Tim</em>
              &amp; Katalog Karya.
            </h1>

            <p class="text-base sm:text-lg text-muted dark:text-pewter leading-relaxed max-w-[54ch]">
              {{ TEAM_IDENTITY.tagline }} Kami adalah enam mahasiswa S1 Sistem Informasi kelas
              SI-23-02 yang menghimpun profil, riset antarmuka, dan rekayasa perangkat lunak dalam
              satu arsip bersama.
            </p>

            <div class="flex flex-wrap items-center gap-3 pt-2">
              <BaseButton
                variant="primary"
                size="lg"
                @click="router.push({ path: '/', hash: '#tim' })"
              >
                <span>Kenali 6 Anggota</span>
              </BaseButton>
              <BaseButton
                variant="outline"
                size="lg"
                @click="router.push({ path: '/', hash: '#proyek' })"
              >
                <span>Jelajahi Proyek</span>
                <ArrowRight class="h-4 w-4" aria-hidden="true" />
              </BaseButton>
            </div>

            <p class="pt-6 border-t border-rule dark:border-ruleDark text-xs sm:text-sm text-muted dark:text-pewter tabular-nums-strict">
              Kelompok 2 (SI-23-02) · 6 Anggota<template v-if="store.projects.length > 0"> · {{ store.projects.length }} Proyek Sistem Informasi</template> · Vue 3, Pinia &amp; Vitest
            </p>
          </div>

          <!-- Editorial Member Index (Right 5 cols — hairline list, not a nested card) -->
          <div class="lg:col-span-5 lg:pl-6 lg:border-l border-rule dark:border-ruleDark">
            <div class="flex items-baseline justify-between pb-3 border-b border-ink/20 dark:border-chalk/20">
              <h2 class="text-sm font-bold text-ink dark:text-chalk">
                Indeks Anggota Kelompok 2
              </h2>
              <span class="font-mono text-xs text-muted dark:text-pewter">SI-23-02</span>
            </div>

            <ul class="divide-y divide-rule dark:divide-ruleDark">
              <li v-for="member in store.members" :key="member.id">
                <button
                  type="button"
                  class="group w-full py-3.5 flex items-center justify-between gap-3 text-left transition-colors"
                  @click="goToMember(member)"
                >
                  <div class="flex items-center gap-3 min-w-0">
                    <span
                      class="flex h-8 w-8 shrink-0 items-center justify-center rounded-md border border-rule dark:border-ruleDark bg-cardstock dark:bg-folio font-editorial text-xs font-medium text-ink dark:text-chalk group-hover:border-accent dark:group-hover:border-accent-dark group-hover:text-accent dark:group-hover:text-accent-dark transition-colors"
                    >
                      {{ member.initials }}
                    </span>
                    <div class="min-w-0">
                      <p class="truncate text-sm font-semibold text-ink dark:text-chalk group-hover:text-accent dark:group-hover:text-accent-dark transition-colors">
                        {{ member.name }}
                      </p>
                      <p class="font-mono tabular-nums-strict text-[11px] text-muted dark:text-pewter">
                        NIM {{ member.nim }}
                      </p>
                    </div>
                  </div>
                  <ArrowUpRight
                    class="h-4 w-4 shrink-0 text-muted dark:text-pewter transition-transform duration-150 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:text-accent dark:group-hover:text-accent-dark"
                    aria-hidden="true"
                  />
                </button>
              </li>
            </ul>
          </div>
        </div>
      </div>
    </section>

    <!-- ================= ABOUT & PROBLEM-SOLUTION (EDITORIAL SPREAD) ================= -->
    <section id="tentang" class="py-16 sm:py-24 border-b border-rule dark:border-ruleDark bg-cardstock dark:bg-folio">
      <div class="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8 space-y-14">
        <div class="grid grid-cols-1 lg:grid-cols-12 gap-10">
          <!-- Left Heading -->
          <div class="lg:col-span-4">
            <h2 class="font-editorial text-3xl sm:text-4xl font-medium text-ink dark:text-chalk leading-tight">
              Menyatukan profil &amp; karya dalam satu ruang.
            </h2>
            <p class="mt-4 text-sm text-muted dark:text-pewter leading-relaxed">
              Dibangun untuk mempermudah dokumentasi kolaboratif, penelusuran karya, dan evaluasi
              akademik Kelompok 2 kelas SI-23-02.
            </p>
          </div>

          <!-- Right Problem / Solution Editorial Columns -->
          <div class="lg:col-span-8 grid grid-cols-1 sm:grid-cols-2 gap-8 sm:gap-10">
            <div class="space-y-3">
              <h3 class="text-sm font-bold text-ink dark:text-chalk pb-2 border-b border-rule dark:border-ruleDark">
                Masalah yang Dihadapi
              </h3>
              <ul class="space-y-3 text-sm text-muted dark:text-pewter leading-relaxed">
                <li>
                  Profil keahlian dan karya enam anggota sebelumnya terpencar di CV, repositori
                  pribadi, dan berkas presentasi terpisah.
                </li>
                <li>
                  Dosen maupun rekan kolaborasi kesulitan menelusuri proyek berdasarkan kategori
                  solusi atau teknologi yang digunakan.
                </li>
                <li>
                  Belum adanya standar antarmuka responsif dengan penanganan status jaringan yang
                  transparan.
                </li>
              </ul>
            </div>

            <div class="space-y-3">
              <h3 class="text-sm font-bold text-ink dark:text-chalk pb-2 border-b border-accent dark:border-accent-dark">
                Pendekatan SI-23-02 Collective
              </h3>
              <ul class="space-y-3 text-sm text-muted dark:text-pewter leading-relaxed">
                <li>
                  Menyajikan direktori profil terpusat untuk enam anggota beserta keahlian dan
                  halaman detail masing-masing.
                </li>
                <li>
                  Menyediakan katalog proyek Sistem Informasi dengan pencarian langsung, filter
                  kategori, dan penyaringan per anggota.
                </li>
                <li>
                  Menerapkan arsitektur Vue 3 modular, manajemen state Pinia, integrasi HTTP API,
                  serta pengujian otomatis Vitest.
                </li>
              </ul>
            </div>
          </div>
        </div>

        <!-- Usability Principles Strip (Typographic hairlines, no boxed cards) -->
        <div class="pt-10 border-t border-rule dark:border-ruleDark grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
          <div v-for="item in usabilityPrinciples" :key="item.title" class="space-y-2">
            <h3 class="text-sm font-bold text-ink dark:text-chalk">
              {{ item.title }}
            </h3>
            <p class="text-xs sm:text-sm text-muted dark:text-pewter leading-relaxed">
              {{ item.desc }}
            </p>
          </div>
        </div>
      </div>
    </section>

    <!-- ================= TEAM SHOWCASE ================= -->
    <section id="tim" class="py-16 sm:py-24 border-b border-rule dark:border-ruleDark">
      <div class="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <div class="max-w-2xl mb-10">
          <h2 class="font-editorial text-3xl sm:text-4xl font-medium text-ink dark:text-chalk">
            Anggota Kelompok 2
          </h2>
          <p class="mt-3 text-sm sm:text-base text-muted dark:text-pewter leading-relaxed">
            Pilih salah satu kartu anggota untuk membaca profil lengkap, daftar keahlian, dan
            kontribusi mereka pada platform ini.
          </p>
        </div>

        <div v-if="store.isLoading" class="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
          <SkeletonCard v-for="n in 6" :key="`member-skeleton-${n}`" type="member" />
        </div>

        <ErrorState
          v-else-if="store.error"
          title="Gagal Memuat Profil Tim Kelompok 2"
          :message="store.error"
          @retry="store.fetchPortfolioData({ simulateMode: 'normal' })"
        />

        <div v-else class="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
          <MemberCard
            v-for="member in store.members"
            :key="member.id"
            :member="member"
            @select="goToMember"
          />
        </div>
      </div>
    </section>

    <!-- ================= PROJECT SHOWCASE ================= -->
    <section id="proyek" class="py-16 sm:py-24 border-b border-rule dark:border-ruleDark bg-cardstock dark:bg-folio">
      <div class="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <div class="max-w-2xl mb-8">
          <h2 class="font-editorial text-3xl sm:text-4xl font-medium text-ink dark:text-chalk">
            Katalog Proyek Sistem Informasi
          </h2>
          <p class="mt-3 text-sm sm:text-base text-muted dark:text-pewter leading-relaxed">
            Telusuri karya Kelompok 2 berdasarkan kata kunci, kategori solusi, atau kontributor yang
            terlibat.
          </p>
        </div>

        <div v-if="store.projects.length > 0" class="mb-8">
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

        <div v-if="store.isLoading" class="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
          <SkeletonCard v-for="n in 6" :key="`project-skeleton-${n}`" type="project" />
        </div>

        <ErrorState
          v-else-if="store.error"
          title="Gagal Memuat Katalog Proyek"
          :message="store.error"
          @retry="store.fetchPortfolioData({ simulateMode: 'normal' })"
        />

        <div
          v-else-if="store.projects.length === 0"
          data-testid="projects-placeholder-empty"
          class="rounded-card border border-dashed border-rule dark:border-ruleDark bg-paper/60 dark:bg-obsidian/60 px-6 py-14 text-center"
        >
          <p class="font-editorial text-2xl font-medium text-ink dark:text-chalk">
            Belum Ada Proyek yang Ditambahkan
          </p>
          <p class="mt-2.5 text-sm text-muted dark:text-pewter leading-relaxed max-w-md mx-auto">
            Katalog proyek masih dikosongkan sementara agar setiap anggota Kelompok 2 (SI-23-02)
            dapat mengisi proyek nyata mereka masing-masing.
          </p>
        </div>

        <EmptyState
          v-else-if="store.filteredProjects.length === 0"
          @reset="store.resetFilters()"
        />

        <div v-else class="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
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

    <!-- ================= CONTACT / COLLABORATION FORM ================= -->
    <section id="kontak" class="py-16 sm:py-24">
      <div class="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <div class="grid grid-cols-1 lg:grid-cols-12 gap-12 items-start">
          <!-- Left Info -->
          <div class="lg:col-span-5 space-y-6">
            <h2 class="font-editorial text-3xl sm:text-4xl font-medium text-ink dark:text-chalk leading-tight">
              Diskusi &amp; Kolaborasi bersama Kelompok 2
            </h2>
            <p class="text-sm sm:text-base text-muted dark:text-pewter leading-relaxed max-w-[46ch]">
              Sampaikan ide proyek Sistem Informasi, masukan teknis, atau ajakan kolaborasi. Pesan
              divalidasi langsung di sisi klien dan dikirimkan melalui layanan HTTP POST API.
            </p>

            <div class="pt-4 border-t border-rule dark:border-ruleDark divide-y divide-rule dark:divide-ruleDark">
              <div class="py-3.5 flex items-center gap-3">
                <Mail class="h-4 w-4 text-accent dark:text-accent-dark shrink-0" aria-hidden="true" />
                <div>
                  <p class="text-xs text-muted dark:text-pewter">Email Tim</p>
                  <p class="text-sm font-semibold text-ink dark:text-chalk">
                    team02@si2302-collective.id
                  </p>
                </div>
              </div>

              <a
                :href="TEAM_IDENTITY.repositoryUrl"
                target="_blank"
                rel="noopener noreferrer"
                class="group py-3.5 flex items-center gap-3"
              >
                <Github class="h-4 w-4 text-ink dark:text-chalk shrink-0" aria-hidden="true" />
                <div class="min-w-0">
                  <p class="text-xs text-muted dark:text-pewter">Repositori GitHub</p>
                  <p class="truncate text-sm font-semibold text-ink dark:text-chalk group-hover:text-accent dark:group-hover:text-accent-dark transition-colors">
                    github.com/Garcia45/tubes_ui_lanjut_kel2
                  </p>
                </div>
              </a>
            </div>
          </div>

          <!-- Right Form -->
          <div class="lg:col-span-7">
            <form
              novalidate
              class="rounded-card border border-rule dark:border-ruleDark bg-cardstock dark:bg-folio p-6 sm:p-8 space-y-5"
              @submit.prevent="handleContactSubmit"
            >
              <div>
                <label
                  for="contact-name"
                  class="block text-sm font-semibold text-ink dark:text-chalk mb-1.5"
                >
                  Nama Lengkap <span class="text-accent dark:text-accent-dark">*</span>
                </label>
                <input
                  id="contact-name"
                  v-model="contactForm.name"
                  type="text"
                  placeholder="Contoh: Budi Santoso"
                  :aria-invalid="touched.name && !!fieldErrors.name"
                  :class="[
                    'w-full rounded-lg border px-3.5 py-2.5 text-sm bg-paper/60 dark:bg-obsidian text-ink dark:text-chalk placeholder:text-muted/75 dark:placeholder:text-pewter/65 transition-colors',
                    touched.name && fieldErrors.name
                      ? 'border-crimson dark:border-crimson-dark'
                      : 'border-rule dark:border-ruleDark focus:border-accent dark:focus:border-accent-dark focus:bg-cardstock dark:focus:bg-folio'
                  ]"
                  @blur="touched.name = true"
                  @input="touched.name = true"
                />
                <p
                  v-if="touched.name && fieldErrors.name"
                  class="mt-1.5 flex items-center gap-1.5 text-xs font-medium text-crimson dark:text-crimson-dark"
                >
                  <AlertCircle class="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
                  {{ fieldErrors.name }}
                </p>
              </div>

              <div>
                <label
                  for="contact-email"
                  class="block text-sm font-semibold text-ink dark:text-chalk mb-1.5"
                >
                  Alamat Email <span class="text-accent dark:text-accent-dark">*</span>
                </label>
                <input
                  id="contact-email"
                  v-model="contactForm.email"
                  type="email"
                  placeholder="contoh: budi.santoso@kampus.ac.id"
                  :aria-invalid="touched.email && !!fieldErrors.email"
                  :class="[
                    'w-full rounded-lg border px-3.5 py-2.5 text-sm bg-paper/60 dark:bg-obsidian text-ink dark:text-chalk placeholder:text-muted/75 dark:placeholder:text-pewter/65 transition-colors',
                    touched.email && fieldErrors.email
                      ? 'border-crimson dark:border-crimson-dark'
                      : 'border-rule dark:border-ruleDark focus:border-accent dark:focus:border-accent-dark focus:bg-cardstock dark:focus:bg-folio'
                  ]"
                  @blur="touched.email = true"
                  @input="touched.email = true"
                />
                <p
                  v-if="touched.email && fieldErrors.email"
                  class="mt-1.5 flex items-center gap-1.5 text-xs font-medium text-crimson dark:text-crimson-dark"
                >
                  <AlertCircle class="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
                  {{ fieldErrors.email }}
                </p>
              </div>

              <div>
                <div class="flex items-center justify-between mb-1.5">
                  <label
                    for="contact-message"
                    class="block text-sm font-semibold text-ink dark:text-chalk"
                  >
                    Pesan Kolaborasi <span class="text-accent dark:text-accent-dark">*</span>
                  </label>
                  <span class="font-mono tabular-nums-strict text-[11px] text-muted dark:text-pewter">
                    {{ contactForm.message.trim().length }} karakter
                  </span>
                </div>
                <textarea
                  id="contact-message"
                  v-model="contactForm.message"
                  rows="4"
                  placeholder="Ceritakan ide proyek, pertanyaan teknis, atau rencana kolaborasi bersama Kelompok 2..."
                  :aria-invalid="touched.message && !!fieldErrors.message"
                  :class="[
                    'w-full rounded-lg border px-3.5 py-2.5 text-sm bg-paper/60 dark:bg-obsidian text-ink dark:text-chalk placeholder:text-muted/75 dark:placeholder:text-pewter/65 transition-colors resize-y',
                    touched.message && fieldErrors.message
                      ? 'border-crimson dark:border-crimson-dark'
                      : 'border-rule dark:border-ruleDark focus:border-accent dark:focus:border-accent-dark focus:bg-cardstock dark:focus:bg-folio'
                  ]"
                  @blur="touched.message = true"
                  @input="touched.message = true"
                />
                <p
                  v-if="touched.message && fieldErrors.message"
                  class="mt-1.5 flex items-center gap-1.5 text-xs font-medium text-crimson dark:text-crimson-dark"
                >
                  <AlertCircle class="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
                  {{ fieldErrors.message }}
                </p>
              </div>

              <div class="flex flex-col sm:flex-row sm:items-center justify-between gap-3 pt-2">
                <p class="text-xs text-muted dark:text-pewter">
                  Validasi aktif otomatis saat Anda mengetik.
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
