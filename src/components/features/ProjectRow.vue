<script setup>
import { computed, nextTick, ref } from 'vue'
import { isGroupProject, projectBand, splitTitle } from '@/utils/portfolio'
import { morph } from '@/utils/motion'

const props = defineProps({
  project: {
    type: Object,
    required: true
  },
  /** Teks di sisi kanan. Bawaannya "Proyek kelompok" atau kategorinya. */
  note: {
    type: String,
    default: ''
  }
})

const heading = computed(() => splitTitle(props.project.title))
const kind = computed(() => (isGroupProject(props.project) ? 'Proyek kelompok' : props.project.category))

/**
 * Bidang yang mengikuti kursor: terang di mode terang, gelap di mode gelap. Masuk dari sisi datangnya kursor dan keluar ke sisi
 * perginya, jadi di deretan baris terlihat seperti satu bidang yang meluncur.
 * Idenya dari Flowing Menu (reactbits.dev), ditulis ulang dengan CSS.
 */
const band = ref(null)
const isTouched = ref(false)
let isHovered = false
const mainTech = computed(() => (props.project.techStack ?? []).slice(0, 3).join(', '))
const summary = computed(() => props.note || kind.value)

function edgeOf(event) {
  const box = event.currentTarget.getBoundingClientRect()
  return event.clientY < box.top + box.height / 2 ? '-101%' : '101%'
}

/** Pindahkan bidang tanpa gerakan, misalnya ke sisi datangnya kursor. */
function place(edge) {
  const el = band.value
  if (!el) return
  el.style.transition = 'none'
  el.classList.remove('is-on')
  el.style.setProperty('--edge', edge)
  void el.offsetHeight
  el.style.transition = ''
}

async function enter(event) {
  if (event.pointerType !== 'mouse') return
  isHovered = true
  const edge = edgeOf(event)
  isTouched.value = true
  await nextTick()
  if (!isHovered || !band.value) return
  if (band.value.style.getPropertyValue('--edge') !== edge) place(edge)
  band.value.classList.add('is-on')
}

function leave(event) {
  isHovered = false
  if (!band.value) return
  band.value.style.setProperty('--edge', edgeOf(event))
  band.value.classList.remove('is-on')
}

/** Saat diklik, bidangnya hilang dulu supaya warna baris bisa membesar ke halaman berikutnya. */
function clear() {
  if (band.value) place('101%')
}
</script>

<template>
  <RouterLink
    :to="{ name: 'project-detail', params: { id: project.id } }"
    data-testid="project-row"
    class="band group relative block px-margin py-4 -outline-offset-[6px] md:flex md:min-h-24 md:items-center md:justify-between md:gap-10"
    :style="[projectBand(project), morph('proyek', project.id)]"
    @pointerenter="enter"
    @pointerleave="leave"
    @click="clear"
  >
    <span
      :style="morph('judul', project.id, 'morph-text')"
      class="nudge block w-fit font-display text-[2.5rem] font-bold leading-none decoration-[3px] underline-offset-[6px] group-focus-visible:underline md:text-[2.75rem]"
    >
      {{ heading.name }}
    </span>
    <span class="mt-1 block md:mt-0 md:shrink-0 md:text-right">
      {{ summary }}
    </span>
    <span v-if="isTouched" class="frame" aria-hidden="true">
      <span ref="band" class="flowing block px-margin py-4 md:flex md:items-center md:justify-between md:gap-10" data-testid="flowing-band">
        <span class="nudge block w-fit font-display text-[2.5rem] font-bold leading-none md:text-[2.75rem]">
          {{ heading.name }}
        </span>
        <span class="mt-1 block md:mt-0 md:shrink-0 md:text-right">
          {{ summary }}<span v-if="mainTech" class="hidden lg:inline"> · {{ mainTech }}</span>
        </span>
      </span>
    </span>
  </RouterLink>
</template>

<style scoped>
/* Mengurung bidang di barisnya, supaya tidak menutupi baris tetangga saat meluncur. */
.frame {
  position: absolute;
  inset: 0;
  overflow: hidden;
}

.flowing {
  height: 100%;
  background-color: var(--figure);
  color: var(--band);
  transform: translateY(var(--edge, 101%));
  transition: transform 420ms var(--ease-out);
}

/* Di mode gelap bidangnya ikut gelap. Teksnya terang, karena warna anggota tidak terbaca di atasnya. */
:global(.dark .flowing) {
  background-color: var(--idle-box);
  color: var(--ink);
}

.flowing.is-on {
  transform: none;
}

@media (hover: none), (prefers-reduced-motion: reduce) {
  .frame {
    display: none;
  }
}
</style>
