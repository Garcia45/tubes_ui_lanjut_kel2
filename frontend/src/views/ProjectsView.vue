<script setup>
import { usePortfolioStore } from '@/stores/usePortfolioStore'
import BackButton from '@/components/common/BackButton.vue'
import SkeletonCard from '@/components/common/SkeletonCard.vue'
import ErrorState from '@/components/common/ErrorState.vue'
import EmptyState from '@/components/common/EmptyState.vue'
import ProjectCard from '@/components/features/ProjectCard.vue'
import ProjectFilterBar from '@/components/features/ProjectFilterBar.vue'

const store = usePortfolioStore()

function getContributors(memberIds) {
  return memberIds.map((id) => store.getMemberById(id)).filter(Boolean)
}
</script>

<template>
  <div>
    <div class="px-margin pb-10 pt-5 md:pt-6">
      <BackButton fallback="/" class="mb-6 md:mb-8" />
      <div class="mb-6 flex flex-wrap items-end justify-between gap-4 md:mb-10">
        <h1 class="text-title">Proyek</h1>
        <RouterLink
          :to="{ name: 'manage-projects' }"
          data-testid="manage-projects-link"
          class="text-link font-semibold"
        >
          Kelola Proyek
        </RouterLink>
      </div>
      <ProjectFilterBar
        v-model:search-query="store.searchQuery"
        v-model:selected-category="store.selectedCategory"
        v-model:selected-member-id="store.selectedMemberId"
        :categories="store.categories"
        :members="store.members"
        :result-count="store.filteredProjects.length"
        :total-count="store.projects.length"
      />
    </div>

    <SkeletonCard v-if="store.isLoading" variant="rows" />
    <ErrorState
      v-else-if="store.error"
      title="Gagal Memuat Katalog Proyek"
      :message="store.error"
      @retry="store.fetchPortfolioData()"
    />
    <EmptyState v-else-if="!store.filteredProjects.length" @reset="store.resetFilters()" />
    <TransitionGroup v-else name="list" tag="div" class="relative isolate grid gap-0.5" data-testid="project-list">
      <ProjectCard
        v-for="project in store.filteredProjects"
        :key="project.id"
        :project="project"
        :contributors="getContributors(project.memberIds)"
      />
    </TransitionGroup>
  </div>
</template>
