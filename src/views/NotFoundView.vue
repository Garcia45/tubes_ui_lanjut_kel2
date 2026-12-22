<script setup>
import { useRouter } from 'vue-router'
import { Home, FolderKanban } from 'lucide-vue-next'
import BaseButton from '@/components/common/BaseButton.vue'

const router = useRouter()
</script>

<template>
  <section class="mx-auto max-w-2xl px-4 sm:px-6 lg:px-8 py-24 text-center">
    <p class="font-mono tabular-nums-strict text-sm font-medium text-accent dark:text-accent-dark">
      404
    </p>
    <h1 class="mt-3 font-editorial text-3xl sm:text-5xl font-medium text-ink dark:text-chalk">
      Halaman Tidak Ditemukan
    </h1>
    <p class="mt-4 text-sm sm:text-base text-muted dark:text-pewter leading-relaxed max-w-md mx-auto">
      Alamat halaman yang Anda tuju tidak tersedia atau telah dipindahkan. Gunakan navigasi di bawah
      untuk kembali ke portofolio Kelompok 2 (SI-23-02).
    </p>

    <div class="mt-8 flex flex-wrap items-center justify-center gap-3">
      <BaseButton variant="primary" size="md" @click="router.push('/')">
        <Home class="h-4 w-4" aria-hidden="true" />
        <span>Kembali ke Beranda</span>
      </BaseButton>
      <BaseButton variant="outline" size="md" @click="router.push({ path: '/', hash: '#proyek' })">
        <FolderKanban class="h-4 w-4" aria-hidden="true" />
        <span>Lihat Katalog Proyek</span>
      </BaseButton>
    </div>
  </section>
</template>
