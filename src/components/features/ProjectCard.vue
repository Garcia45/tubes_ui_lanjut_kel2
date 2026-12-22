<script setup>
import { computed } from 'vue'
import {
  ArrowUpRight,
  Package,
  BarChart3,
  ShoppingBag,
  CalendarCheck,
  QrCode,
  Layers,
  Users,
  GraduationCap,
  BookOpen
} from 'lucide-vue-next'
import SkillBadge from '@/components/common/SkillBadge.vue'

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

const emit = defineEmits(['select'])

const iconMap = {
  Package,
  BarChart3,
  ShoppingBag,
  CalendarCheck,
  QrCode,
  Layers,
  Users,
  GraduationCap,
  BookOpen
}

const projectIcon = computed(() => iconMap[props.project.iconName] || Layers)

function handleSelect() {
  emit('select', props.project)
}
</script>

<template>
  <article
    data-testid="project-card"
    tabindex="0"
    role="button"
    :aria-label="`Lihat detail proyek ${project.title}`"
    class="group flex flex-col justify-between overflow-hidden rounded-card border border-rule dark:border-ruleDark bg-cardstock dark:bg-folio transition-colors duration-200 hover:border-ink/40 dark:hover:border-pewter/50 cursor-pointer"
    @click="handleSelect"
    @keydown.enter.prevent="handleSelect"
    @keydown.space.prevent="handleSelect"
  >
    <div>
      <!-- Editorial Header Band (no rainbow gradients) -->
      <div
        class="px-6 py-4 border-b border-rule/80 dark:border-ruleDark bg-stonewarm/45 dark:bg-surfaceDark/60 flex items-center justify-between gap-3"
      >
        <div class="flex items-center gap-2.5">
          <component
            :is="projectIcon"
            class="h-4 w-4 text-accent dark:text-accent-dark shrink-0"
            aria-hidden="true"
          />
          <SkillBadge :label="project.category" variant="primary" />
        </div>

        <div class="flex items-center gap-2">
          <span class="font-mono tabular-nums-strict text-[11px] text-muted dark:text-pewter">
            {{ project.year }} · {{ project.status }}
          </span>
          <ArrowUpRight
            class="h-4 w-4 text-muted dark:text-pewter transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:text-accent dark:group-hover:text-accent-dark"
            aria-hidden="true"
          />
        </div>
      </div>

      <!-- Body -->
      <div class="p-6">
        <h3
          class="font-editorial text-xl font-medium text-ink dark:text-chalk leading-snug group-hover:text-accent dark:group-hover:text-accent-dark transition-colors"
        >
          {{ project.title }}
        </h3>

        <p class="mt-3 text-sm text-muted dark:text-pewter leading-relaxed line-clamp-3">
          {{ project.summary }}
        </p>

        <!-- Tech Stack -->
        <div class="mt-5 flex flex-wrap gap-1.5">
          <SkillBadge
            v-for="tech in project.techStack"
            :key="tech"
            :label="tech"
            variant="mono"
          />
        </div>
      </div>
    </div>

    <!-- Footer: Contributors -->
    <div
      class="px-6 py-4 border-t border-rule/80 dark:border-ruleDark flex items-center justify-between gap-3"
    >
      <div class="flex items-center gap-2.5">
        <div class="flex -space-x-1.5">
          <span
            v-for="member in contributors"
            :key="member.id"
            :title="member.name"
            class="inline-flex h-7 w-7 items-center justify-center rounded-full border border-rule dark:border-ruleDark bg-stonewarm dark:bg-surfaceDark text-[10px] font-bold text-ink dark:text-chalk ring-2 ring-cardstock dark:ring-folio"
          >
            {{ member.initials }}
          </span>
        </div>
        <span class="text-xs text-muted dark:text-pewter tabular-nums-strict">
          {{ contributors.length }} Kontributor
        </span>
      </div>

      <span class="text-xs font-semibold text-ink dark:text-chalk group-hover:text-accent dark:group-hover:text-accent-dark transition-colors">
        Baca Detail →
      </span>
    </div>
  </article>
</template>
