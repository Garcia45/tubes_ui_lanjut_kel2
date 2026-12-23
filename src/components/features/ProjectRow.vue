<script setup>
import { computed } from 'vue'
import { isGroupProject, projectBand, splitTitle } from '@/utils/portfolio'
import { morph } from '@/utils/motion'

const props = defineProps({
  project: {
    type: Object,
    required: true
  },
  /** Teks di sisi kanan. Bawaannya "Proyek kelompok" atau kategorinya, lalu tahun kalau ada. */
  note: {
    type: String,
    default: ''
  }
})

const heading = computed(() => splitTitle(props.project.title))
const kind = computed(() => (isGroupProject(props.project) ? 'Proyek kelompok' : props.project.category))
</script>

<template>
  <RouterLink
    :to="{ name: 'project-detail', params: { id: project.id } }"
    data-testid="project-row"
    class="band group block px-margin py-4 -outline-offset-[6px] md:flex md:min-h-24 md:items-center md:justify-between md:gap-10"
    :style="[projectBand(project), morph('proyek', project.id)]"
  >
    <span
      :style="morph('judul', project.id, 'morph-text')"
      class="nudge block w-fit font-display text-[2.5rem] font-bold leading-none decoration-[3px] underline-offset-[6px] group-focus-visible:underline md:text-[2.75rem]"
    >
      {{ heading.name }}
    </span>
    <span class="mt-1 block md:mt-0 md:shrink-0 md:text-right">
      {{ note || [kind, project.year].filter(Boolean).join(', ') }}
    </span>
  </RouterLink>
</template>
