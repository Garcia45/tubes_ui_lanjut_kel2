<script setup>
import { computed, watchEffect } from 'vue'
import { useRoute } from 'vue-router'
import { usePortfolioStore } from '@/stores/usePortfolioStore'
import { hasFullPhoto, memberBand } from '@/utils/portfolio'
import { morph } from '@/utils/motion'
import SocialLink from '@/components/common/SocialLink.vue'
import MemberFigure from '@/components/common/MemberFigure.vue'
import BackButton from '@/components/common/BackButton.vue'
import SkeletonCard from '@/components/common/SkeletonCard.vue'
import ErrorState from '@/components/common/ErrorState.vue'
import ProjectRow from '@/components/features/ProjectRow.vue'

const SOCIALS = ['github', 'linkedin', 'email', 'instagram']

const route = useRoute()
const store = usePortfolioStore()

const member = computed(() => store.getMemberById(route.params.id))
const projects = computed(() => (member.value ? store.getProjectsByMemberId(member.value.id) : []))
const others = computed(() => store.members.filter((item) => item.id !== member.value?.id))

function projectNote(project) {
  if (project.status === 'Team Project') return 'Team Project'
  if (project.contributions?.[member.value?.id]?.role?.includes('Team Project')) return 'Team Project'
  return ''
}

watchEffect(() => {
  if (member.value) document.title = `${member.value.name} — SI-23-02 Collective`
})
</script>

<template>
  <SkeletonCard v-if="store.isLoading" variant="page" />
  <ErrorState v-else-if="store.error" :message="store.error" @retry="store.fetchPortfolioData()" />

  <article v-else-if="member" :key="member.id" :style="memberBand(member.id)">
    <header class="band px-margin pt-3 md:grid md:min-h-[460px] md:grid-cols-12 md:gap-10 md:pt-6"
      :style="morph('anggota', member.id)"
    >
      <div class="flex flex-col md:col-span-7 md:pb-14">
        <BackButton :fallback="{ path: '/', hash: '#tim' }" class="mb-2 mt-2 md:mt-0" />
        <nav aria-label="Breadcrumb" class="text-small">
          <ol class="flex flex-wrap items-center gap-x-2">
            <li><RouterLink to="/" class="text-link">Beranda</RouterLink></li>
            <li class="before:mr-2 before:content-['/']">
              <RouterLink :to="{ path: '/', hash: '#tim' }" class="text-link">Tim Kami</RouterLink>
            </li>
            <li aria-current="page" class="before:mr-2 before:content-['/']">{{ member.name }}</li>
          </ol>
        </nav>
        <h1 class="mt-6 text-member md:mt-auto">{{ member.name }}</h1>
        <p class="mt-4 font-display text-heading-md font-bold">{{ member.role }}</p>
        <p class="mt-4 tabular-nums">NIM {{ member.nim }}</p>
        <div class="mt-1 grid grid-cols-[auto_auto] justify-start gap-x-10 lg:flex lg:flex-wrap lg:gap-x-7">
          <SocialLink v-for="type in SOCIALS" :key="type" :type="type" :member="member" />
        </div>
      </div>
      <div class="mt-8 flex items-end justify-center md:col-span-5 md:mt-0">
        <MemberFigure
          :member="member"
          :style="morph('orang', member.id, 'morph-figure')"
          class="h-64 fill-[var(--figure)] md:h-[380px]"
          :class="hasFullPhoto(member) ? 'aspect-square' : 'w-auto md:w-full'"
        />
      </div>
    </header>

    <div class="px-margin pt-10 lg:grid lg:grid-cols-12 lg:gap-10 lg:pt-20">
      <div class="lg:col-span-7">
        <p class="text-bio">{{ member.bio }}</p>
        <h2 class="mb-4 mt-12 text-heading-md">Kontribusi pada situs ini</h2>
        <ul class="max-w-[65ch] space-y-5">
          <li v-for="item in member.contributions" :key="item">{{ item }}</li>
        </ul>
      </div>
      <div class="mt-12 lg:col-span-4 lg:col-start-9 lg:mt-0">
        <h2 class="mb-4 text-heading-md">Keahlian</h2>
        <ul class="space-y-2 text-body-lg">
          <li v-for="skill in member.skills" :key="skill">{{ skill }}</li>
        </ul>
      </div>
    </div>

    <section class="pt-20" aria-labelledby="judul-proyek">
      <h2 id="judul-proyek" class="px-margin pb-5 text-heading-lg md:pb-8">Proyek</h2>
      <div v-if="projects.length" class="grid gap-0.5">
        <ProjectRow
          v-for="project in projects"
          :key="project.id"
          :project="project"
          :note="projectNote(project)"
          :style="memberBand(member.id)"
        />
      </div>
      <p v-else class="px-margin" data-testid="no-projects">
        Belum ada proyek yang ditampilkan.
      </p>
    </section>

    <section class="px-margin pb-14 pt-20" aria-labelledby="judul-lain">
      <h2 id="judul-lain" class="mb-4 font-sans text-body font-semibold tracking-normal">Anggota lainnya</h2>
      <ul>
        <li v-for="other in others" :key="other.id" class="reveal">
          <RouterLink
            :to="{ name: 'member-detail', params: { id: other.id } }"
            class="inline-block py-1.5 font-display text-[2rem] font-bold leading-tight text-idle decoration-[3px] underline-offset-[6px] hover:text-ink hover:underline md:text-[2.5rem]"
          >
            {{ other.name }}
          </RouterLink>
        </li>
      </ul>
    </section>
  </article>

  <section v-else class="px-margin py-16">
    <h1 class="text-heading-lg">Anggota Tidak Ditemukan</h1>
    <p class="my-4">Profil ini tidak tersedia, atau alamatnya tidak tepat.</p>
    <RouterLink :to="{ path: '/', hash: '#tim' }" class="text-link">Lihat semua anggota</RouterLink>
  </section>
</template>
