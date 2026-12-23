<script setup>
import { RouterView } from 'vue-router'
import { usePortfolioStore } from '@/stores/usePortfolioStore'
import AppNavbar from '@/components/layout/AppNavbar.vue'
import AppFooter from '@/components/layout/AppFooter.vue'
import ToastNotification from '@/components/common/ToastNotification.vue'

const store = usePortfolioStore()

// Dijalankan sebelum halaman digambar, supaya mode gelap tidak didahului kedipan terang.
store.initDarkMode()
store.fetchPortfolioData()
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
