<script setup>
import { ArrowUpRight, Github, Linkedin } from 'lucide-vue-next'
import SkillBadge from '@/components/common/SkillBadge.vue'

const props = defineProps({
  member: {
    type: Object,
    required: true
  },
  projectCount: {
    type: Number,
    default: 0
  }
})

const emit = defineEmits(['select'])

function handleCardClick() {
  emit('select', props.member)
}
</script>

<template>
  <article
    data-testid="member-card"
    tabindex="0"
    role="button"
    :aria-label="`Lihat detail profil ${member.name}`"
    class="group relative flex flex-col justify-between rounded-2xl border border-slate-200/90 dark:border-slate-800 bg-white dark:bg-slate-900 p-6 shadow-soft transition-all duration-300 hover:-translate-y-1 hover:border-brand-300 dark:hover:border-brand-500/60 hover:shadow-xl hover:shadow-brand-500/10 focus:outline-none focus-visible:ring-2 focus-visible:ring-brand-500 cursor-pointer"
    @click="handleCardClick"
    @keydown.enter.prevent="handleCardClick"
    @keydown.space.prevent="handleCardClick"
  >
    <div>
      <!-- Top Header: Avatar + Name + NIM -->
      <div class="flex items-start gap-4">
        <div
          :class="[
            'flex h-14 w-14 shrink-0 items-center justify-center rounded-2xl bg-gradient-to-br text-white font-extrabold text-lg tracking-tight shadow-md transition-transform duration-300 group-hover:scale-105',
            member.avatarGradient || 'from-brand-500 to-indigo-600'
          ]"
        >
          {{ member.initials }}
        </div>

        <div class="min-w-0 flex-1">
          <div class="flex items-start justify-between gap-2">
            <h3
              data-testid="member-name"
              class="text-base font-bold text-slate-900 dark:text-white leading-snug group-hover:text-brand-600 dark:group-hover:text-brand-400 transition-colors"
            >
              {{ member.name }}
            </h3>
            <ArrowUpRight
              class="h-4 w-4 shrink-0 text-slate-400 transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:text-brand-500"
              aria-hidden="true"
            />
          </div>

          <p
            data-testid="member-nim"
            class="mt-1 inline-flex items-center font-mono text-xs font-medium text-slate-500 dark:text-slate-400 bg-slate-100 dark:bg-slate-800/80 px-2 py-0.5 rounded-md"
          >
            NIM {{ member.nim }}
          </p>
        </div>
      </div>

      <!-- Role -->
      <p
        data-testid="member-role"
        class="mt-4 text-xs font-semibold uppercase tracking-wider text-brand-600 dark:text-brand-400"
      >
        {{ member.role }}
      </p>

      <!-- Short Bio -->
      <p class="mt-2 text-sm text-slate-600 dark:text-slate-300 leading-relaxed line-clamp-3">
        {{ member.bio }}
      </p>

      <!-- Skill Badges -->
      <div data-testid="member-skills" class="mt-4 flex flex-wrap gap-1.5">
        <SkillBadge
          v-for="skill in member.skills"
          :key="skill"
          :label="skill"
          variant="default"
        />
      </div>
    </div>

    <!-- Footer Actions -->
    <div
      class="mt-6 pt-4 border-t border-slate-100 dark:border-slate-800/90 flex items-center justify-between gap-3"
    >
      <div class="flex items-center gap-2" @click.stop>
        <a
          :href="member.github"
          target="_blank"
          rel="noopener noreferrer"
          :aria-label="`GitHub ${member.name}`"
          class="inline-flex h-8 w-8 items-center justify-center rounded-lg border border-slate-200 dark:border-slate-700 text-slate-500 hover:border-brand-300 hover:text-brand-600 dark:text-slate-400 dark:hover:text-brand-400 transition-colors"
        >
          <Github class="h-4 w-4" aria-hidden="true" />
        </a>
        <a
          :href="member.linkedin"
          target="_blank"
          rel="noopener noreferrer"
          :aria-label="`LinkedIn ${member.name}`"
          class="inline-flex h-8 w-8 items-center justify-center rounded-lg border border-slate-200 dark:border-slate-700 text-slate-500 hover:border-brand-300 hover:text-brand-600 dark:text-slate-400 dark:hover:text-brand-400 transition-colors"
        >
          <Linkedin class="h-4 w-4" aria-hidden="true" />
        </a>
      </div>

      <span class="text-xs font-semibold text-slate-500 dark:text-slate-400 group-hover:text-brand-600 dark:group-hover:text-brand-400 transition-colors">
        <template v-if="projectCount > 0">{{ projectCount }} Proyek · </template>
        Lihat Profil →
      </span>
    </div>
  </article>
</template>
