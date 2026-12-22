<script setup>
import { computed } from 'vue'
import {
  ArrowUpRight,
  Package,
  BarChart3,
  ShoppingBag,
  CalendarCheck,
  QrCode,
  Layers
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
  Layers
}

const projectIcon = computed(() => iconMap[props.project.iconName] || Layers)

const categoryVariant = computed(() => {
  const map = {
    'Web App': 'primary',
    'UI/UX': 'success',
    Mobile: 'warning',
    Data: 'mono'
  }
  return map[props.project.category] || 'primary'
})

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
    class="group flex flex-col justify-between overflow-hidden rounded-2xl border border-slate-200/90 dark:border-slate-800 bg-white dark:bg-slate-900 shadow-soft transition-all duration-300 hover:-translate-y-1 hover:border-brand-300 dark:hover:border-brand-500/60 hover:shadow-xl hover:shadow-brand-500/10 focus:outline-none focus-visible:ring-2 focus-visible:ring-brand-500 cursor-pointer"
    @click="handleSelect"
    @keydown.enter.prevent="handleSelect"
    @keydown.space.prevent="handleSelect"
  >
    <div>
      <!-- Visual Header Banner -->
      <div
        :class="[
          'relative h-40 w-full bg-gradient-to-br p-5 flex flex-col justify-between overflow-hidden',
          project.bannerGradient || 'from-brand-600 to-indigo-700'
        ]"
      >
        <div
          class="absolute inset-0 opacity-20"
          style="
            background-image: radial-gradient(circle at 1px 1px, rgba(255, 255, 255, 0.7) 1px, transparent 0);
            background-size: 18px 18px;
          "
        />
        <div class="relative z-10 flex items-center justify-between gap-2">
          <span
            class="inline-flex items-center rounded-full bg-white/20 backdrop-blur-sm px-3 py-1 text-xs font-semibold text-white border border-white/25"
          >
            {{ project.category }}
          </span>
          <span class="font-mono text-xs font-medium text-white/90">
            {{ project.year }} · {{ project.status }}
          </span>
        </div>

        <div class="relative z-10 flex items-end justify-between">
          <div
            class="flex h-12 w-12 items-center justify-center rounded-xl bg-white/20 backdrop-blur-md border border-white/30 text-white shadow-lg transition-transform duration-300 group-hover:scale-110"
          >
            <component :is="projectIcon" class="h-6 w-6" aria-hidden="true" />
          </div>
          <span
            class="inline-flex h-8 w-8 items-center justify-center rounded-full bg-white/20 text-white backdrop-blur-sm transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
          >
            <ArrowUpRight class="h-4 w-4" aria-hidden="true" />
          </span>
        </div>
      </div>

      <!-- Content -->
      <div class="p-6">
        <div class="flex items-center gap-2 mb-2">
          <SkillBadge :label="project.category" :variant="categoryVariant" />
        </div>

        <h3
          class="text-base sm:text-lg font-bold text-slate-900 dark:text-white leading-snug group-hover:text-brand-600 dark:group-hover:text-brand-400 transition-colors"
        >
          {{ project.title }}
        </h3>

        <p class="mt-2.5 text-sm text-slate-600 dark:text-slate-300 leading-relaxed line-clamp-3">
          {{ project.summary }}
        </p>

        <!-- Tech Stack -->
        <div class="mt-4 flex flex-wrap gap-1.5">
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
      class="px-6 py-4 border-t border-slate-100 dark:border-slate-800/90 flex items-center justify-between gap-3 bg-slate-50/50 dark:bg-slate-900/60"
    >
      <div class="flex items-center gap-2">
        <div class="flex -space-x-2">
          <span
            v-for="member in contributors"
            :key="member.id"
            :title="`${member.name} (${member.shortRole})`"
            :class="[
              'inline-flex h-7 w-7 items-center justify-center rounded-full bg-gradient-to-br text-[10px] font-bold text-white ring-2 ring-white dark:ring-slate-900',
              member.avatarGradient
            ]"
          >
            {{ member.initials }}
          </span>
        </div>
        <span class="text-xs text-slate-500 dark:text-slate-400">
          {{ contributors.length }} Kontributor
        </span>
      </div>

      <span class="text-xs font-semibold text-brand-600 dark:text-brand-400">
        Detail →
      </span>
    </div>
  </article>
</template>
