<script setup>
import { hasFullPhoto } from '@/utils/portfolio'

/** Foto anggota. Selama `photo` masih kosong, yang tampil siluet polos. */
defineProps({
  member: {
    type: Object,
    required: true
  }
})
</script>

<template>
  <img
    v-if="member.photo"
    :src="member.photo"
    :alt="`Foto ${member.name}`"
    :class="hasFullPhoto(member) ? 'object-cover' : 'object-contain object-bottom'"
  />
  <svg v-else viewBox="0 0 240 300" preserveAspectRatio="xMidYMax meet" data-testid="silhouette" aria-hidden="true">
    <circle cx="120" cy="72" r="54" />
    <path d="M98 116h44v34c56 8 82 36 86 88l4 62H8l4-62c4-52 30-80 86-88z" />
  </svg>
</template>
