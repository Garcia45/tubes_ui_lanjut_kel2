<script setup>
import { computed, watchEffect } from 'vue'
import { useRoute } from 'vue-router'
import { usePortfolioStore } from '@/stores/usePortfolioStore'
import { isGroupProject, projectBand, splitTitle } from '@/utils/portfolio'
import { morph } from '@/utils/motion'
import BackButton from '@/components/common/BackButton.vue'
import SkeletonCard from '@/components/common/SkeletonCard.vue'
import ErrorState from '@/components/common/ErrorState.vue'
import FlowDiagram from '@/components/common/FlowDiagram.vue'

const route = useRoute()
const store = usePortfolioStore()

const project = computed(() => store.getProjectById(route.params.id))
/** Proyek yang ditambah lewat web hanya ada di API, jadi tunggu dulu sebelum bilang tidak ditemukan. */
const isFindingProject = computed(() => !project.value && store.apiMeta.status === 'syncing')
const heading = computed(() => splitTitle(project.value?.title))

const contributors = computed(() =>
  (project.value?.memberIds ?? []).map((id) => store.getMemberById(id)).filter(Boolean)
)
const isGroup = computed(() => isGroupProject(project.value))
/** Pemilik proyek pribadi. Proyek kelompok tidak punya satu pemilik. */
const owner = computed(() => (isGroup.value ? null : (contributors.value[0] ?? null)))

/** Peran dan tugas tiap kontributor. */
const work = computed(() =>
  contributors.value.map((member) => {
    const entry = project.value.contributions?.[member.id]
    return { member, role: entry?.role ?? '', tasks: entry?.tasks ?? [] }
  })
)

/** Yang belum mengisi disebut bersama di bawah, supaya tidak berulang untuk tiap nama. */
const filled = computed(() => work.value.filter(({ role, tasks }) => role || tasks.length))
const unfilled = computed(() => work.value.filter(({ role, tasks }) => !role && !tasks.length))

const nextProject = computed(() => {
  if (!project.value) return null
  const list = owner.value ? store.getProjectsByMemberId(owner.value.id) : store.projects
  if (list.length < 2) return null
  const index = list.findIndex((item) => item.id === project.value.id)
  return list[(index + 1) % list.length]
})

watchEffect(() => {
  if (project.value) document.title = `${heading.value.name} — SI-23-02 Collective`
})
</script>

<template>
  <SkeletonCard v-if="store.isLoading || isFindingProject" variant="page" />
  <ErrorState v-else-if="store.error" :message="store.error" @retry="store.fetchPortfolioData()" />

  <article v-else-if="project" :key="project.id" :style="projectBand(project)">
    <header class="band px-margin pb-10 pt-3 md:pb-14 md:pt-6" :style="morph('proyek', project.id)">
      <BackButton :fallback="{ name: 'projects' }" class="mb-2 mt-2 md:mt-0" />
      <nav aria-label="Breadcrumb" class="text-small">
        <ol class="flex flex-wrap items-center gap-x-2">
          <li><RouterLink to="/" class="text-link">Beranda</RouterLink></li>
          <li v-if="owner" class="before:mr-2 before:content-['/']">
            <RouterLink :to="{ path: '/', query: { anggota: owner.id } }" class="text-link">
              {{ owner.name }}
            </RouterLink>
          </li>
          <li v-else class="before:mr-2 before:content-['/']">
            <RouterLink :to="{ name: 'projects' }" class="text-link">Proyek</RouterLink>
          </li>
          <li aria-current="page" class="before:mr-2 before:content-['/']">{{ heading.name }}</li>
        </ol>
      </nav>
      <h1
        class="mt-5 w-fit text-project md:mt-8"
        :style="morph('judul', project.id, 'morph-text')"
      >
        {{ heading.name }}
      </h1>
      <p v-if="heading.subtitle" class="mt-4 text-lead font-semibold">{{ heading.subtitle }}</p>
    </header>

    <div class="px-margin py-10 lg:grid lg:grid-cols-12 lg:gap-10 lg:py-[72px]">
      <div class="space-y-12 lg:col-span-7 [&_p]:max-w-[65ch]">
        <section class="reveal">
          <h2 class="mb-4 text-heading-md">Ringkasan</h2>
          <p class="text-lead">{{ project.summary }}</p>
        </section>

        <section class="reveal" data-testid="project-work">
          <h2 class="mb-4 text-heading-md">Peran dan tanggung jawab</h2>
          <div class="space-y-8">
            <div v-for="{ member, role, tasks } in filled" :key="member.id">
              <p v-if="isGroup" class="text-ink-soft">{{ member.name }}</p>
              <p v-if="role" class="mb-3 font-semibold">{{ role }}</p>
              <ul v-if="tasks.length" class="space-y-3">
                <li v-for="(task, index) in tasks" :key="`${index}-${task}`"><p>{{ task }}</p></li>
              </ul>
            </div>
            <div v-if="unfilled.length" class="text-ink-soft">
              <p v-if="isGroup">{{ unfilled.map(({ member }) => member.name).join(', ') }}</p>
              <p>Belum dicantumkan.</p>
            </div>
          </div>
        </section>

        <section v-if="project.problem" class="reveal">
          <h2 class="mb-4 text-heading-md">Masalah</h2>
          <p>{{ project.problem }}</p>
        </section>
        <section v-if="project.solution" class="reveal">
          <h2 class="mb-4 text-heading-md">Solusi</h2>
          <p>{{ project.solution }}</p>
        </section>
        <section v-if="project.features?.length" class="reveal">
          <h2 class="mb-4 text-heading-md">Fitur utama</h2>
          <ul class="space-y-5">
            <li v-for="(feature, index) in project.features" :key="`${index}-${feature}`"><p>{{ feature }}</p></li>
          </ul>
        </section>
      </div>

      <div class="mt-12 lg:col-span-4 lg:col-start-9 lg:mt-0">
        <div class="lg:sticky lg:top-10">
          <dl class="space-y-5">
            <div>
              <dt class="text-ink-soft">Kategori</dt>
              <dd>{{ project.category }}</dd>
            </div>
            <div v-if="project.status">
              <dt class="text-ink-soft">Jenis</dt>
              <dd>{{ project.status }}</dd>
            </div>
            <div>
              <dt class="text-ink-soft">Teknologi</dt>
              <dd>{{ project.techStack.join(', ') }}</dd>
            </div>
            <div>
              <dt class="text-ink-soft">Kontributor</dt>
              <dd v-for="member in contributors" :key="member.id">
                <RouterLink :to="{ name: 'member-detail', params: { id: member.id } }" class="text-link">
                  {{ member.name }}
                </RouterLink>
              </dd>
            </div>
          </dl>
          <a
            v-if="project.repoUrl"
            :href="project.repoUrl"
            target="_blank"
            rel="noopener noreferrer"
            class="press mt-8 inline-flex h-[52px] items-center md:h-[44px] rounded-control bg-ink px-6 font-semibold text-page hover:bg-ink-hover"
          >
            Repositori GitHub
          </a>
          <p v-if="project.demoUrl" class="mt-3">
            <a :href="project.demoUrl" target="_blank" rel="noopener noreferrer" class="text-link">
              Lihat Demo
            </a>
          </p>
          <p class="mt-3">
            <RouterLink
              :to="{ name: 'manage-projects', query: { edit: project.id } }"
              data-testid="edit-project-link"
              class="text-link text-small text-ink-soft hover:text-ink"
            >
              Edit proyek ini
            </RouterLink>
          </p>
        </div>
      </div>
    </div>

    <section v-if="project.flow" class="band px-margin py-10 md:py-14">
      <h2 class="mb-8 text-heading-md">Alur sistem</h2>
      <FlowDiagram v-bind="project.flow" class="wide-flow" />
    </section>

    <p v-if="nextProject" class="px-margin py-14">
      <RouterLink
        :to="{ name: 'project-detail', params: { id: nextProject.id } }"
        data-testid="next-project"
        class="block w-fit"
      >
        Proyek berikutnya
        <span class="mt-2 block font-display text-band font-bold underline decoration-4 underline-offset-8">
          {{ splitTitle(nextProject.title).name }}
        </span>
      </RouterLink>
    </p>
  </article>

  <section v-else class="px-margin py-16">
    <h1 class="text-heading-lg">Proyek Tidak Ditemukan</h1>
    <p class="my-4">Proyek ini tidak tersedia di katalog, atau alamatnya tidak tepat.</p>
    <RouterLink :to="{ name: 'projects' }" class="text-link">Lihat Katalog Proyek</RouterLink>
  </section>
</template>

<style scoped>
/* Di halaman detail, diagram memakai lebar penuh, jadi anak tangganya lebih lebar. */
@media (min-width: 768px) {
  .wide-flow {
    --stair: 17%;
  }
}
</style>
