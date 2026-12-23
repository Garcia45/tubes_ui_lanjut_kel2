<script setup>
import { onMounted } from 'vue'
import { RouterView } from 'vue-router'
import { usePortfolioStore } from '@/stores/usePortfolioStore'
import AppNavbar from '@/components/layout/AppNavbar.vue'
import AppFooter from '@/components/layout/AppFooter.vue'
import ToastNotification from '@/components/common/ToastNotification.vue'

const store = usePortfolioStore()

onMounted(() => {
  store.initDarkMode()
  if (store.members.length === 0 && !store.isLoading) {
    store.fetchPortfolioData()
  }
})
</script>

<template>
  <div class="flex min-h-screen flex-col">
    <AppNavbar />

    <main>
      <RouterView />
    </main>

    <AppFooter />

    <ToastNotification
      :show="store.toast.show"
      :message="store.toast.message"
      :type="store.toast.type"
      @close="store.dismissToast()"
    />
  </div>
</template>
