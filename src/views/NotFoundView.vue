<template>
  <section class="px-margin py-12 md:py-24">
    <h1 class="text-project">Halaman Tidak Ditemukan</h1>
    <p class="mb-6 mt-6">Alamat halaman yang Anda tuju tidak tersedia atau telah dipindahkan.</p>
    <div class="flex flex-wrap gap-x-10">
      <RouterLink to="/" class="text-link">Kembali ke Beranda</RouterLink>
      <RouterLink :to="{ name: 'projects' }" class="text-link">Lihat Katalog Proyek</RouterLink>
    </div>
  </section>
</template>
