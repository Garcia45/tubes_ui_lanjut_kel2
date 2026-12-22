<script setup>
import { useRouter } from 'vue-router'
import { Compass, Home, FolderKanban } from 'lucide-vue-next'
import BaseButton from '@/components/common/BaseButton.vue'

const router = useRouter()
</script>

<template>
  <section class="mx-auto max-w-3xl px-4 sm:px-6 lg:px-8 py-24 text-center">
    <div
      class="mx-auto mb-6 flex h-20 w-20 items-center justify-center rounded-3xl bg-brand-50 text-brand-600 dark:bg-brand-500/15 dark:text-brand-400"
    >
      <Compass class="h-10 w-10" aria-hidden="true" />
    </div>

    <p class="font-mono text-sm font-bold uppercase tracking-widest text-brand-600 dark:text-brand-400">
      Error 404
    </p>
    <h1 class="mt-2 text-3xl sm:text-4xl font-extrabold tracking-tight text-slate-900 dark:text-white">
      Halaman Tidak Ditemukan
    </h1>
    <p class="mt-4 text-sm sm:text-base text-slate-600 dark:text-slate-300 leading-relaxed max-w-lg mx-auto">
      Maaf, alamat halaman yang Anda tuju tidak tersedia atau telah dipindahkan. Gunakan tombol di
      bawah untuk kembali menjelajahi portofolio Kelompok 2 (SI-23-02).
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
