# Ringkasan Belajar Cepat — SI-23-02 Collective

Panduan singkat supaya semua anggota **Kelompok 2 (SI-23-02)** bisa paham isi proyek ini dalam 5 menit.

---

## 1. Cara Kerja Website Ini (Versi 30 Detik)

1. **Data** disimpan di `src/data/` (`teamData.js` & `projectsData.js`).
2. **API (`apiService.js`)** mengambil data itu lewat **Axios** (sekalian cek koneksi ke public API).
3. **Pinia (`usePortfolioStore.js`)** menyimpan semua data dan status (`loading`, `error`, `filter`, `darkMode`, `toast`) di satu tempat.
4. **Halaman (`src/views/`)** mengambil data dari Pinia lalu menampilkannya memakai **Komponen (`src/components/`)**.
5. **Router (`src/router/index.js`)** mengatur perpindahan halaman (`/`, `/member/:id`, `/project/:id`, dan 404).

---

## 2. File yang Paling Penting Saja

| File | Isinya Apa? |
| :--- | :--- |
| `src/App.vue` | Kerangka utama (Navbar + Halaman + Footer + Toast). |
| `src/router/index.js` | Daftar alamat URL halaman. |
| `src/stores/usePortfolioStore.js` | Otak penyimpanan data global (Pinia). |
| `src/services/apiService.js` | Tempat request `GET` & `POST` pakai Axios + simulasi Loading/Error. |
| `src/data/teamData.js` | Data 6 anggota Kelompok 2. |
| `src/data/projectsData.js` | Data proyek (anggota lain cukup edit file ini). |
| `tests/*.spec.js` | Pengujian otomatis (Vitest). |

---

## 3. Istilah Penting (1 Kalimat Saja)

- **`ref()`**: Menyimpan 1 data yang bisa berubah (misal `isSubmitting = ref(false)`).
- **`reactive()`**: Menyimpan objek berisi beberapa data (misal `contactForm` isi `name`, `email`, `message`).
- **`computed()`**: Data hasil hitungan otomatis (contoh: cek error form & daftar proyek milik 1 anggota).
- **`props` & `emit`**: `props` = kirim data dari Induk ke Anak; `emit` = Anak melapor balik ke Induk (misal saat tombol diklik).
- **Pinia (`state`, `getters`, `actions`)**:
  - `state` = data yang disimpan.
  - `getters` = data hasil filter/cari (contoh: `filteredProjects`).
  - `actions` = fungsi pengubah data (contoh: `fetchPortfolioData()`, `toggleDarkMode()`).
- **Vue Router**: `useRoute()` untuk **baca** URL (`:id`), `useRouter()` untuk **pindah** halaman (`router.push()`).
- **`localStorage`**: Penyimpanan kecil di browser agar **Dark/Light Mode** tidak reset saat di-refresh.
- **Vitest**: Tool untuk mengetes kode secara otomatis (`npm run test`).

---

## 4. Cara Anggota Lain Menambah Proyek (5 Langkah)

1. Tarik update terbaru lalu buat branch sendiri:
   ```bash
   git checkout main
   git pull origin main
   git checkout -b feat/projects-namakamu
   ```
2. Buka `src/data/projectsData.js`, tambahkan 1 objek baru di dalam `TEAM_PROJECTS`:
   ```js
   {
     id: 'slug-proyek',
     title: 'Nama Proyek',
     category: 'Web App', // Web App | UI/UX | Mobile | Data
     year: '2026',
     status: 'Web Platform',
     summary: 'Ringkasan singkat 1-2 kalimat.',
     problem: 'Masalah yang diselesaikan.',
     solution: 'Solusi yang dibuat.',
     techStack: ['Vue 3', 'Tailwind CSS'],
     memberIds: ['farhan'], // Pilihan ID: farhan, rayhan, fahry, yonatahan, fathir, charles
     features: ['Fitur 1', 'Fitur 2'],
     metrics: [{ label: 'Platform', value: 'Web' }],
     flow: { shape: 'line', steps: ['Langkah 1', 'Langkah 2', 'Langkah 3'] }, // stairs | line | box | split
     contributions: { farhan: { role: 'Peranmu', tasks: ['Tugas 1.', 'Tugas 2.'] } },
     demoUrl: '',
     repoUrl: 'https://github.com/username/repo'
   }
   ```
3. Cek apakah masih aman:
   ```bash
   npm run test
   npm run build
   ```
4. Commit & push branch kamu:
   ```bash
   git add src/data/projectsData.js
   git commit -m "feat(projects): add projects for NamaKamu"
   git push -u origin feat/projects-namakamu
   ```
5. Buka link Pull Request di GitHub untuk di-merge ke `main`.

---

## 5. 7 Pertanyaan Dosen & Jawaban Singkat

1. **Kenapa pakai Pinia?**  
   Supaya data seperti daftar anggota, proyek, dark mode, dan toast tersimpan di satu pusat dan bisa dipakai halaman mana saja tanpa oper-operan `props` yang rumit.

2. **Guna API (`apiService.js`) buat apa?**  
   Untuk mempraktikkan request HTTP nyata (`GET` untuk cek sinkronisasi data & latency, `POST` untuk kirim form kontak), menangani status *loading/error*, dan memudahkan kalau nanti disambung ke backend sungguhan.

3. **Kalau internet mati bagaimana?**  
   Website otomatis masuk mode *Local Fallback* sehingga data tetap tampil. Untuk demo error di kelas, ada tombol **Simulasi Loading / Error API** di pojok kanan bawah footer.

4. **Dark Mode kok tidak hilang pas di-refresh?**  
   Karena pilihan `'dark'` / `'light'` disimpan ke `localStorage`, lalu dibaca ulang otomatis di `App.vue` saat halaman dibuka.

5. **Prinsip UI/UX (Nielsen's Heuristics) apa yang dipakai?**  
   - *Visibility of System Status*: Skeleton loading, status API di footer, spinner tombol, toast.
   - *Error Prevention & Recovery*: Validasi form langsung saat mengetik, `ErrorState` + tombol **Coba Lagi**, dan halaman 404.
   - *User Control*: Breadcrumb, tombol kembali, Reset Filter, dan toggle tema.

6. **Apa yang dites di Vitest?**  
   Komponen `BaseButton` (tombol disabled & loading), `MemberCard` (nama, NIM, skill, klik), dan Pinia `usePortfolioStore` (fetch API, error state, filter, reset filter, dark mode) — total **13 test PASS**.

7. **Bedanya `npm run dev` dan `npm run build`?**  
   `npm run dev` untuk jalan lokal saat ngoding (langsung berubah saat disimpan). `npm run build` untuk memaketkan kode jadi ringan di folder `dist/` siap upload/deploy.

---

## 6. Urutan Demo Cepat (1 Menit)

1. Klik tombol **Dark/Light Mode** di navbar → refresh browser (tunjukkan tema tetap tersimpan).
2. Klik kartu **Muhammad Rayhan Garcia Lubis** → buka detail proyeknya → kembali ke Beranda.
3. Coba **Search / Filter Kategori** di Katalog Proyek → ketik huruf acak untuk lihat **EmptyState** → klik **Reset Filter**.
4. Scroll ke pojok kanan bawah footer → klik **Simulasi Loading / Error API** → tunjukkan `SkeletonCard` & `ErrorState` → klik **Coba Lagi**.
5. Isi **Form Kontak** → kirim → tunjukkan **Toast Notification** sukses, lalu jalankan `npm run test` di terminal.
