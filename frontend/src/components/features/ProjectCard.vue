<script setup>
import { computed } from 'vue'
import FlowDiagram from '@/components/common/FlowDiagram.vue'
import { projectBand, splitTitle } from '@/utils/portfolio'
import { morph } from '@/utils/motion'

const props = defineProps({
  project: {
    type: Object,
    required: true
  },
  contributors: {
    type: Array,
    default: () => []
  }
})

const heading = computed(() => splitTitle(props.project.title))
</script>

<template>
  <article
    data-testid="project-card"
    class="band group relative grid gap-8 px-margin py-10 lg:grid-cols-12 lg:items-center lg:gap-10 lg:py-14"
    :style="[projectBand(project), morph('proyek', project.id)]"
  >
    <div class="lg:col-span-5">
      <h2
        class="nudge w-fit text-band"
        :style="morph('judul', project.id, 'morph-text')"
        data-testid="project-title"
      >
        {{ heading.name }}
      </h2>
      <p v-if="heading.subtitle" class="mt-4 text-body-lg font-semibold">{{ heading.subtitle }}</p>
      <p class="mt-3">{{ project.techStack.join(', ') }}</p>
      <p class="mt-3">{{ contributors.map((member) => member.name).join(', ') }}</p>
      <!-- Area klik tautan ini meliputi seluruh bidang. -->
      <RouterLink
        :to="{ name: 'project-detail', params: { id: project.id } }"
        class="text-link stretched mt-3"
        :aria-label="`Baca detail ${heading.name}`"
      >
        Baca Detail
      </RouterLink>
    </div>

    <FlowDiagram v-if="project.flow" v-bind="project.flow" class="lg:col-span-7" />
  </article>
</template>

<style scoped>
.stretched::after {
  content: '';
  position: absolute;
  inset: 0;
}

.stretched:focus-visible {
  outline: none;
}

.stretched:focus-visible::after {
  outline: 3px solid currentColor;
  outline-offset: -6px;
}
</style>
