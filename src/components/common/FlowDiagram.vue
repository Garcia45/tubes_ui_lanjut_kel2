<script setup>
import { onBeforeUnmount, onMounted, ref } from 'vue'

/**
 * Menggambar cara kerja proyek sebagai alur. Bentuknya mengikuti prosesnya:
 * tangga (stairs), garis lurus (line), kotak tertutup (box), atau cabang (split).
 */
defineProps({
  shape: {
    type: String,
    default: 'line',
    validator: (value) => ['stairs', 'line', 'box', 'split'].includes(value)
  },
  steps: {
    type: Array,
    required: true
  },
  source: {
    type: String,
    default: ''
  }
})

const root = ref(null)
// Panah selalu terlihat. Animasi menggambar hanya tambahan saat diagram masuk layar.
const isDrawing = ref(false)
let observer = null

onMounted(() => {
  if (typeof IntersectionObserver === 'undefined') return
  observer = new IntersectionObserver(([entry]) => {
    if (!entry.isIntersecting) return
    isDrawing.value = true
    observer.disconnect()
  })
  observer.observe(root.value)
})

onBeforeUnmount(() => observer?.disconnect())
</script>

<template>
  <div
    ref="root"
    data-testid="flow"
    :data-shape="shape"
    class="flow font-display font-bold"
    :class="{ 'is-drawing': isDrawing }"
  >
    <ol v-if="shape === 'stairs'" class="grid gap-2 md:gap-4">
      <li
        v-for="(step, index) in steps"
        :key="`${index}-${step}`"
        class="flex items-center gap-3"
        :style="{ marginLeft: `calc(${index} * var(--stair))` }"
      >
        <span class="whitespace-nowrap">{{ step }}</span>
        <svg
          v-if="index < steps.length - 1"
          viewBox="0 0 64 28"
          class="draw-x h-5 w-11 shrink-0 md:h-7 md:w-16"
          aria-hidden="true"
        >
          <path d="M0 14h56v12M50 20l6 6 6-6" />
        </svg>
      </li>
    </ol>

    <ol v-else-if="shape === 'line'" class="flex flex-col md:flex-row md:items-center">
      <template v-for="(step, index) in steps" :key="`${index}-${step}`">
        <li class="shrink-0 md:whitespace-nowrap">{{ step }}</li>
        <li v-if="index < steps.length - 1" class="md:min-w-8 md:flex-1 md:px-4" aria-hidden="true">
          <svg viewBox="0 0 16 32" class="draw-y my-2 ml-2 h-8 w-4 md:hidden">
            <path d="M8 0v30M2 24l6 6 6-6" />
          </svg>
          <span class="draw-x hidden items-center md:flex">
            <span class="h-0.5 flex-1 bg-current" />
            <svg viewBox="0 0 10 16" class="-ml-2.5 h-4 w-2.5"><path d="M1 2l7 6-7 6" /></svg>
          </span>
        </li>
      </template>
    </ol>

    <ol v-else-if="shape === 'box'" class="border-2 border-current p-5 md:p-8">
      <template v-for="(step, index) in steps" :key="`${index}-${step}`">
        <li>{{ step }}</li>
        <li v-if="index < steps.length - 1" aria-hidden="true">
          <svg viewBox="0 0 16 32" class="draw-y my-1 ml-2 h-8 w-4">
            <path d="M8 0v30M2 24l6 6 6-6" />
          </svg>
        </li>
      </template>
    </ol>

    <div v-else class="md:flex md:items-center">
      <p class="shrink-0 whitespace-nowrap md:pr-4">{{ source }}</p>
      <span class="hidden h-0.5 min-w-6 flex-1 bg-current md:block" aria-hidden="true" />
      <ul class="split ml-2 md:ml-0">
        <li v-for="(step, index) in steps" :key="`${index}-${step}`" class="relative py-2 pl-14 md:py-4 md:pl-28">
          <span class="draw-x branch" aria-hidden="true">
            <span class="h-0.5 flex-1 bg-current" />
            <svg viewBox="0 0 10 16" class="-ml-2.5 h-4 w-2.5"><path d="M1 2l7 6-7 6" /></svg>
          </span>
          <span class="md:whitespace-nowrap">{{ step }}</span>
        </li>
      </ul>
    </div>
  </div>
</template>

<style scoped>
.flow {
  --stair: 8%;
  font-size: clamp(1.75rem, 1.35rem + 1.7vw, 3rem);
  line-height: 1.1;
}

svg path {
  fill: none;
  stroke: currentColor;
  stroke-width: 2;
}

.branch {
  position: absolute;
  left: 0;
  top: 50%;
  display: flex;
  width: 2.75rem;
  align-items: center;
  transform: translateY(-50%);
}

/* Garis tegak yang menyambungkan semua cabang. */
.split li::before {
  content: '';
  position: absolute;
  left: 0;
  top: 0;
  bottom: 0;
  width: 2px;
  background: currentColor;
}

.split li:last-child::before {
  bottom: 50%;
}

.is-drawing .draw-x {
  animation: draw-x 600ms var(--ease-out);
}

.is-drawing .draw-y {
  animation: draw-y 600ms var(--ease-out);
}

@keyframes draw-x {
  from {
    clip-path: inset(0 100% 0 0);
  }
}

@keyframes draw-y {
  from {
    clip-path: inset(0 0 100% 0);
  }
}

@media (min-width: 768px) {
  .flow {
    --stair: 13%;
  }

  .branch {
    width: 6rem;
  }

  .split li:first-child::before {
    top: 50%;
  }
}
</style>
