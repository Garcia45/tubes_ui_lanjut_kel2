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
  <div class="min-h-screen flex flex-col bg-paper dark:bg-obsidian text-ink dark:text-chalk transition-colors duration-200">
    <AppNavbar />

    <main class="flex-1">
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
