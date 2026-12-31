<script setup>
import MemberFigure from '@/components/common/MemberFigure.vue'
import { hasFullPhoto, memberBand } from '@/utils/portfolio'
import { morph } from '@/utils/motion'

defineProps({
  member: {
    type: Object,
    required: true
  },
  isSelected: {
    type: Boolean,
    default: false
  },
  /** Anggota lain sedang dipilih, jadi yang ini menjadi abu-abu. */
  isIdle: {
    type: Boolean,
    default: false
  }
})

const emit = defineEmits(['select'])
</script>

<template>
  <button
    type="button"
    data-testid="member-card"
    :aria-pressed="isSelected ? 'true' : 'false'"
    :aria-label="member.name"
    class="group flex w-full min-w-0 flex-col text-left focus-visible:z-10"
    :style="memberBand(member.id)"
    @click="emit('select', member)"
  >
    <span
      class="photo-box press relative block aspect-square w-full overflow-hidden"
      :class="{ 'is-idle': isIdle }"
      :style="isSelected && morph('anggota', member.id)"
    >
      <MemberFigure
        :member="member"
        class="figure absolute inset-x-0 bottom-0 mx-auto w-full"
        :class="[hasFullPhoto(member) ? 'h-full' : 'h-[88%]', { 'is-selected': isSelected }]"
        :style="isSelected && morph('orang', member.id, 'morph-figure')"
      />
    </span>
    <span
      data-testid="member-name"
      class="member-name px-3 pt-2 font-display font-bold leading-none decoration-[3px] underline-offset-[5px] transition-colors duration-300 group-hover:underline group-focus-visible:underline md:pl-0 md:pr-3 md:pt-3"
      :class="isIdle ? 'text-idle' : 'text-ink'"
    >
      {{ member.name }}
    </span>
  </button>
</template>

<style scoped>
.photo-box {
  background-color: var(--band);
  fill: var(--figure);
  transition: background-color 280ms ease, fill 280ms ease, transform 160ms var(--ease-out);
}

/* Anggota terpilih maju sedikit, seperti melangkah ke depan. */
.figure {
  transform-origin: bottom;
  transition: transform 320ms var(--ease-out), opacity 280ms ease, filter 280ms ease;
}

.figure.is-selected,
.group:focus-visible .figure {
  transform: scale(1.1);
}

.photo-box.is-idle {
  background-color: var(--idle-box);
  fill: var(--idle-figure);
}

.photo-box.is-idle img {
  filter: grayscale(1);
  opacity: 0.6;
}

/* Arahkan kursor ke anggota abu-abu untuk melihat warnanya. */
@media (hover: hover) and (pointer: fine) {
  .group:hover .figure {
    transform: scale(1.1);
  }

  .group:hover .photo-box.is-idle {
    background-color: var(--band);
    fill: var(--figure);
  }

  .group:hover .photo-box.is-idle img {
    filter: none;
    opacity: 1;
  }
}

.member-name {
  font-size: clamp(1.5rem, 1rem + 1vw, 2.125rem);
}

@media (max-width: 767px) {
  .member-name {
    font-size: 1.5rem;
  }
}
</style>
