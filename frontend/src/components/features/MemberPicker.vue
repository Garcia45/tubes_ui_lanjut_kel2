<script setup>
import { nextTick, ref, watch } from 'vue'
import MemberCard from '@/components/features/MemberCard.vue'

const props = defineProps({
  members: {
    type: Array,
    required: true
  },
  selectedId: {
    type: String,
    default: ''
  }
})

/** Mengirim ID anggota, atau string kosong saat pilihan dibatalkan. */
const emit = defineEmits(['change'])
const row = ref(null)

/**
 * Di HP, baris foto berubah dari 3x2 menjadi 6x1. Ukuran lamanya dicatat lebih dulu, lalu tiap
 * kotak digerakkan dari posisi lama ke posisi barunya supaya tidak meloncat.
 */
watch(
  () => props.selectedId,
  async () => {
    const boxes = [...(row.value?.querySelectorAll('.photo-box') ?? [])]
    if (!boxes[0]?.animate || window.matchMedia('(prefers-reduced-motion: reduce)').matches) return
    const before = boxes.map((box) => box.getBoundingClientRect())
    await nextTick()
    boxes.forEach((box, index) => {
      const from = before[index]
      const to = box.getBoundingClientRect()
      if (!to.width || Math.abs(from.width - to.width) < 1) return
      box.animate(
        [
          {
            transformOrigin: '0 0',
            transform: `translate(${from.left - to.left}px, ${from.top - to.top}px) scale(${from.width / to.width})`
          },
          { transformOrigin: '0 0', transform: 'none' }
        ],
        { duration: 320, easing: 'cubic-bezier(0.23, 1, 0.32, 1)' }
      )
    })
  }
)

function toggle(member) {
  emit('change', member.id === props.selectedId ? '' : member.id)
}

async function move(step) {
  const current = props.members.findIndex((member) => member.id === props.selectedId)
  if (current < 0) return
  const next = (current + step + props.members.length) % props.members.length
  emit('change', props.members[next].id)
  await nextTick()
  row.value?.querySelectorAll('button')[next]?.focus({ preventScroll: true })
}
</script>

<template>
  <div
    ref="row"
    role="group"
    aria-label="Pilih anggota"
    data-testid="member-picker"
    class="grid md:mx-margin"
    :class="selectedId ? 'has-selection grid-cols-6' : 'grid-cols-3 gap-y-5 md:grid-cols-6'"
    @keydown.right.prevent="move(1)"
    @keydown.left.prevent="move(-1)"
    @keydown.esc="selectedId && emit('change', '')"
  >
    <MemberCard
      v-for="member in members"
      :key="member.id"
      :member="member"
      :is-selected="member.id === selectedId"
      :is-idle="Boolean(selectedId) && member.id !== selectedId"
      @select="toggle"
    />
  </div>
</template>

<style scoped>
/* Di HP, enam foto mengecil jadi satu baris supaya proyeknya cepat terlihat. */
@media (max-width: 767px) {
  .has-selection :deep([data-testid='member-name']) {
    display: none;
  }
}
</style>
