<script>
// Animasi pembuka cukup sekali per kunjungan, bukan setiap kembali ke Beranda.
let introPlayed = false
</script>

<script setup>
import { computed } from 'vue'
import { useRoute, useRouter } from 'vue-router'
import { usePortfolioStore } from '@/stores/usePortfolioStore'
import { TEAM_IDENTITY } from '@/data/teamData'
import { isGroupProject, memberBand } from '@/utils/portfolio'
import SocialLink from '@/components/common/SocialLink.vue'
import BaseButton from '@/components/common/BaseButton.vue'
import SkeletonCard from '@/components/common/SkeletonCard.vue'
import ErrorState from '@/components/common/ErrorState.vue'
import MemberPicker from '@/components/features/MemberPicker.vue'
import ProjectRow from '@/components/features/ProjectRow.vue'

const route = useRoute()
const router = useRouter()
const store = usePortfolioStore()

const titleWords = [
  { letters: [...'SI-23-02'], start: 0 },
  { letters: [...'Collective'], start: 8 }
]

const showIntro = !introPlayed
introPlayed = true

// Pilihan disimpan di alamat (?anggota=rayhan), jadi bisa dibagikan dan tetap ada saat kembali.
const selectedMember = computed(() => store.getMemberById(route.query.anggota))
const selectedId = computed(() => selectedMember.value?.id ?? '')
const selectedProjects = computed(() => store.getProjectsByMemberId(selectedId.value))

// Satu proyek pribadi dari tiap anggota. Proyek kelompok ada di daftar anggota dan halaman Proyek.
const featured = computed(() =>
  store.members.map((member) => ({
    member,
    project:
      store.projects.find(
        (project) => !isGroupProject(project) && project.memberIds[0] === member.id
      ) ?? null
  }))
)

function selectMember(id) {
  router.replace({ path: '/', query: id ? { anggota: id } : {} })
}

const principles = [
  {
    title: 'Visibility of System Status',
    desc: 'Skeleton loader, indikator sync API, dan notifikasi toast selalu memberi tahu kondisi sistem.'
  },
  {
    title: 'User Control & Freedom',
    desc: 'Reset filter instan, breadcrumb navigasi, tombol kembali, serta pengalih tema gelap/terang yang tersimpan.'
  },
  {
    title: 'Error Prevention & Recovery',
    desc: 'Tampilan ErrorState dengan tombol Coba Lagi yang memulihkan data.'
  },
  {
    title: 'Consistency & Standards',
    desc: 'Tipografi terukur, komponen tombol dan label seragam, serta kontras warna yang ramah mata di dua mode.'
  }
]
</script>

<template>
  <div>
    <section id="tim" aria-labelledby="judul-beranda" :class="{ intro: showIntro }">
      <div class="px-margin pb-6 pt-3 md:pb-8 md:pt-6">
        <h1 id="judul-beranda" class="text-title" aria-label="SI-23-02 Collective">
          <template v-for="(word, w) in titleWords" :key="w">
            <span class="title-word" aria-hidden="true"><span
                v-for="(letter, i) in word.letters"
                :key="i"
                class="title-letter"
                :style="{ '--i': word.start + i }"
              >{{ letter }}</span></span>{{ w === 0 ? ' ' : '' }}
          </template>
        </h1>
        <p class="intro-text mt-3 text-lead md:mt-4">
          Portofolio enam mahasiswa S1 Sistem Informasi, kelas
          <span class="whitespace-nowrap">SI-23-02</span>.
        </p>
        <div class="mt-1 flex min-h-14 items-center md:min-h-[44px]">
          <BaseButton v-if="selectedMember" variant="text" @click="selectMember('')">
            Lihat semua anggota
          </BaseButton>
          <p v-else class="text-ink-soft">Pilih anggota untuk melihat peran dan proyeknya.</p>
        </div>
      </div>

      <SkeletonCard v-if="store.isLoading" variant="members" />
      <ErrorState
        v-else-if="store.error"
        :message="store.error"
        @retry="store.fetchPortfolioData()"
      />
      <MemberPicker
        v-else
        :members="store.members"
        :selected-id="selectedId"
        @change="selectMember"
      />
    </section>

    <template v-if="!store.isLoading && !store.error">
      <section
        v-if="selectedMember"
        data-testid="selected-member"
        :aria-label="`Proyek ${selectedMember.name}`"
        class="pt-5 md:pt-8"
      >
        <div class="px-margin pb-5 md:flex md:items-center md:justify-between md:gap-6 md:pb-6">
          <div aria-live="polite">
            <p class="mb-1 font-semibold md:sr-only">{{ selectedMember.name }}</p>
            <h2 :key="selectedMember.id" class="panel-in text-role" data-testid="member-role">{{ selectedMember.role }}</h2>
            <p class="mt-1 text-ink-soft">Peran dalam pengembangan situs ini</p>
          </div>
          <div class="mt-4 flex flex-wrap items-center gap-x-6 gap-y-3 md:mt-0 md:shrink-0 md:flex-nowrap">
            <RouterLink
              :to="{ name: 'member-detail', params: { id: selectedMember.id } }"
              data-testid="profile-link"
              class="press inline-flex h-[52px] items-center whitespace-nowrap rounded-control bg-ink px-6 font-semibold text-page hover:bg-ink-hover md:order-last md:h-[44px]"
            >
              Lihat Profil Lengkap
            </RouterLink>
            <p v-if="selectedProjects.length" class="whitespace-nowrap">
              {{ selectedProjects.length }} proyek
            </p>
          </div>
        </div>

        <div v-if="selectedProjects.length" :key="selectedMember.id" class="sweep-in grid gap-0.5">
          <ProjectRow
            v-for="project in selectedProjects"
            :key="project.id"
            :project="project"
            :note="project.contributions?.[selectedMember.id]?.role"
            :style="memberBand(selectedMember.id)"
          />
        </div>
        <div v-else :key="`kosong-${selectedMember.id}`" class="sweep-in">
          <div class="band px-margin py-10" :style="memberBand(selectedMember.id)">
            <p data-testid="no-projects">
              Belum ada proyek yang ditampilkan.
            </p>
          </div>
        </div>
      </section>

      <section v-else class="pt-12 md:pt-[72px]" aria-labelledby="judul-karya">
        <h2 id="judul-karya" class="px-margin pb-5 text-heading-lg md:pb-8">
          Proyek pilihan
        </h2>
        <ul data-testid="featured-list">
          <li v-for="{ member, project } in featured" :key="member.id" class="reveal-sweep">
            <ProjectRow v-if="project" :project="project" :note="member.name" />
            <div
              v-else
              class="band px-margin py-4 md:flex md:min-h-24 md:items-center md:justify-between md:gap-10"
              :style="memberBand(member.id)"
            >
              <p>Belum ada proyek pribadi</p>
              <p class="mt-1 md:mt-0">{{ member.name }}</p>
            </div>
          </li>
        </ul>
        <p class="px-margin pt-5">
          <RouterLink :to="{ name: 'projects' }" class="text-link">Lihat Semua Proyek</RouterLink>
        </p>
      </section>
    </template>

    <section class="px-margin pt-20 lg:grid lg:grid-cols-12 lg:gap-10" aria-labelledby="judul-tentang">
      <h2 id="judul-tentang" class="mb-6 text-heading-lg lg:col-span-4 lg:mb-0">Tentang situs</h2>
      <div class="lg:col-span-8">
        <div class="reveal max-w-[65ch] space-y-5 text-body-lg">
          <p>
            Profil keahlian dan karya enam anggota sebelumnya tersebar di CV, repositori pribadi,
            dan berkas presentasi terpisah.
          </p>
          <p>
            Situs ini menyajikan direktori profil terpusat untuk enam anggota, dan katalog proyek
            Sistem Informasi dengan pencarian langsung, filter kategori, dan penyaringan per anggota.
          </p>
        </div>
        <dl class="mt-10 grid gap-6">
          <div v-for="item in principles" :key="item.title" class="reveal md:grid md:grid-cols-[5fr_7fr] md:gap-10">
            <dt class="font-semibold">{{ item.title }}</dt>
            <dd class="text-ink-soft">{{ item.desc }}</dd>
          </div>
        </dl>
      </div>
    </section>

    <section
      id="kontak"
      class="px-margin pb-14 pt-20 lg:grid lg:grid-cols-12 lg:gap-10"
      aria-labelledby="judul-kontak"
    >
      <div class="mb-6 lg:col-span-4 lg:mb-0">
        <h2 id="judul-kontak" class="text-heading-lg">Kontak</h2>
        <a :href="TEAM_IDENTITY.repositoryUrl" target="_blank" rel="noopener noreferrer" class="text-link mt-3">
          Repositori GitHub
        </a>
      </div>
      <ul class="grid gap-5 md:gap-3 lg:col-span-8">
        <li
          v-for="member in store.members"
          :key="member.id"
          data-testid="contact-row"
          class="reveal md:grid md:min-h-11 md:grid-cols-[1fr_6.75rem_7.25rem_6rem_7rem] md:items-center"
        >
          <p class="text-body-lg font-semibold">{{ member.name }}</p>
          <div class="grid grid-cols-[auto_auto] justify-start gap-x-10 md:contents">
            <SocialLink
              v-for="type in ['github', 'linkedin', 'email', 'instagram']"
              :key="type"
              :type="type"
              :member="member"
              class="justify-self-start"
            />
          </div>
        </li>
      </ul>
    </section>
  </div>
</template>
