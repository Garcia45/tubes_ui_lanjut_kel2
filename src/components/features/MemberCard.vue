<script setup>
import { ArrowUpRight, Github, Linkedin } from 'lucide-vue-next'
import SkillBadge from '@/components/common/SkillBadge.vue'

const props = defineProps({
  member: {
    type: Object,
    required: true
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
    class="group flex flex-col justify-between rounded-card border border-rule dark:border-ruleDark bg-cardstock dark:bg-folio p-6 transition-colors duration-200 hover:border-ink/40 dark:hover:border-pewter/50 cursor-pointer"
    @click="handleCardClick"
    @keydown.enter.prevent="handleCardClick"
    @keydown.space.prevent="handleCardClick"
  >
    <div>
      <!-- Top Row: Monogram + Name + NIM -->
      <div class="flex items-start gap-4">
        <div
          class="flex h-12 w-12 shrink-0 items-center justify-center rounded-lg border border-rule dark:border-ruleDark bg-stonewarm/80 dark:bg-surfaceDark font-editorial text-lg font-medium text-ink dark:text-chalk transition-colors duration-200 group-hover:border-accent dark:group-hover:border-accent-dark group-hover:text-accent dark:group-hover:text-accent-dark"
        >
          {{ member.initials }}
        </div>

        <div class="min-w-0 flex-1">
          <div class="flex items-start justify-between gap-2">
            <h3
              data-testid="member-name"
              class="text-base font-bold text-ink dark:text-chalk leading-snug group-hover:text-accent dark:group-hover:text-accent-dark transition-colors"
            >
              {{ member.name }}
            </h3>
            <ArrowUpRight
              class="h-4 w-4 shrink-0 text-muted dark:text-pewter transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:text-accent dark:group-hover:text-accent-dark"
              aria-hidden="true"
            />
          </div>

          <p
            data-testid="member-nim"
            class="mt-1 font-mono tabular-nums-strict text-xs text-muted dark:text-pewter"
          >
            NIM {{ member.nim }}
          </p>
        </div>
      </div>

      <!-- Bio -->
      <p class="mt-4 text-sm text-muted dark:text-pewter leading-relaxed line-clamp-3">
        {{ member.bio }}
      </p>

      <!-- Skill Badges -->
      <div data-testid="member-skills" class="mt-5 flex flex-wrap gap-1.5">
        <SkillBadge
          v-for="skill in member.skills"
          :key="skill"
          :label="skill"
          variant="default"
        />
      </div>
    </div>

    <!-- Footer Row -->
    <div
      class="mt-6 pt-4 border-t border-rule/80 dark:border-ruleDark flex items-center justify-between gap-3"
    >
      <div class="flex items-center gap-1.5" @click.stop>
        <a
          :href="member.github"
          target="_blank"
          rel="noopener noreferrer"
          :aria-label="`GitHub ${member.name}`"
          class="inline-flex h-8 w-8 items-center justify-center rounded-md border border-rule dark:border-ruleDark text-muted hover:border-ink/40 hover:text-ink dark:text-pewter dark:hover:border-pewter/50 dark:hover:text-chalk transition-colors"
        >
          <Github class="h-3.5 w-3.5" aria-hidden="true" />
        </a>
        <a
          :href="member.linkedin"
          target="_blank"
          rel="noopener noreferrer"
          :aria-label="`LinkedIn ${member.name}`"
          class="inline-flex h-8 w-8 items-center justify-center rounded-md border border-rule dark:border-ruleDark text-muted hover:border-ink/40 hover:text-ink dark:text-pewter dark:hover:border-pewter/50 dark:hover:text-chalk transition-colors"
        >
          <Linkedin class="h-3.5 w-3.5" aria-hidden="true" />
        </a>
      </div>

      <span class="text-xs font-semibold text-ink dark:text-chalk group-hover:text-accent dark:group-hover:text-accent-dark transition-colors">
        Lihat Profil →
      </span>
    </div>
  </article>
</template>
