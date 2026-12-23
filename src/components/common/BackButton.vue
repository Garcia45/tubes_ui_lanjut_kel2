<script setup>
import { useRouter } from 'vue-router'

defineProps({
  /** Tujuan saat halaman dibuka langsung dari tautan, jadi belum ada halaman sebelumnya. */
  fallback: {
    type: [String, Object],
    required: true
  }
})

const router = useRouter()

function goBack(event, navigate) {
  const opensNewTab = event.metaKey || event.ctrlKey || event.shiftKey || event.altKey
  // Vue Router mencatat halaman sebelumnya di history.state, dan hanya untuk halaman situs ini.
  if (!opensNewTab && window.history.state?.back) {
    event.preventDefault()
    router.back()
    return
  }
  navigate(event)
}
</script>

<template>
  <RouterLink v-slot="{ href, navigate }" :to="fallback" custom>
    <a
      :href="href"
      data-testid="back-button"
      class="press inline-flex h-[44px] w-fit items-center rounded-control border border-current px-5 text-body font-semibold underline-offset-4 hover:underline"
      @click="goBack($event, navigate)"
    >
      Kembali
    </a>
  </RouterLink>
</template>
