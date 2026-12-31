# Ringkasan Belajar Cepat — SI-23-02 Collective

Panduan singkat supaya semua anggota **Kelompok 2 (SI-23-02)** bisa paham isi proyek ini dalam 5 menit.

---

## 1. Cara Kerja Website Ini (Versi 30 Detik)

1. **Data** disimpan di database SQLite. Isinya dibaca dan diubah oleh **API Laravel** di folder `backend/`.
2. **`apiService.js`** meminta data itu ke API lewat **Axios**, dan API membalas dalam bentuk JSON. Kalau API mati, data bawaan dari `frontend/src/data/` yang dipakai.
3. **Pinia (`usePortfolioStore.js`)** menyimpan semua data dan status (`loading`, `error`, `filter`, `darkMode`, `toast`) di satu tempat.
4. **Halaman (`frontend/src/views/`)** mengambil data dari Pinia lalu menampilkannya memakai **Komponen (`frontend/src/components/`)**.
5. **Router (`frontend/src/router/index.js`)** mengatur perpindahan halaman (`/`, `/proyek`, `/member/:id`, `/project/:id`, dan 404).

---

## 2. File yang Paling Penting Saja

| File | Isinya Apa? |
| :--- | :--- |
| `frontend/src/App.vue` | Kerangka utama (Navbar + Halaman + Footer + Toast). |
| `frontend/src/router/index.js` | Daftar alamat URL halaman. |
| `frontend/src/stores/usePortfolioStore.js` | Otak penyimpanan data global (Pinia). |
| `frontend/src/services/apiService.js` | Tempat request ke API pakai Axios (`GET`, `POST`, `PUT`, `DELETE`) + simulasi Loading/Error. |
| `backend/routes/api.php` | Daftar alamat API. |
| `backend/app/Http/Controllers/ProjectController.php` | Kode yang membalas permintaan proyek. |
| `backend/database/database.sqlite` | Database berisi anggota dan proyek. |
| `frontend/src/data/teamData.js` | Data awal 6 anggota Kelompok 2 (bio, keahlian, kontak, foto). |
| `frontend/src/data/projectsData.js` | Data awal proyek. |
| `frontend/src/assets/motion.css` | Semua animasi, tanpa library tambahan. |
| `docs/DESIGN.md` | Aturan warna, huruf, dan tampilan. |
| `frontend/tests/*.spec.js` | Pengujian otomatis (Vitest). |

---

## 3. Istilah Penting (1 Kalimat Saja)

- **`ref()`**: Menyimpan 1 data yang bisa berubah (misal `isMenuOpen = ref(false)` untuk menu di HP).
- **`computed()`**: Data hasil hitungan otomatis (contoh: daftar proyek milik anggota yang dipilih).
- **`props` & `emit`**: `props` = kirim data dari Induk ke Anak; `emit` = Anak melapor balik ke Induk (misal `MemberCard` mengirim `select` saat fotonya diklik).
- **Pinia (`state`, `getters`, `actions`)**:
  - `state` = data yang disimpan.
  - `getters` = data hasil filter/cari (contoh: `filteredProjects`).
  - `actions` = fungsi pengubah data (contoh: `fetchPortfolioData()`, `toggleDarkMode()`).
- **Vue Router**: `useRoute()` untuk **baca** URL (`:id` atau `?anggota=`), `useRouter()` untuk **pindah** halaman (`router.push()`).
- **`localStorage`**: Penyimpanan kecil di browser agar **Dark/Light Mode** tidak reset saat di-refresh.
- **Vitest**: Tool untuk mengetes kode secara otomatis (`npm run test`).

---

## 4. Cara Anggota Lain Menambah Proyek (5 Langkah)

Untuk mengisi foto, bio, dan kontak, lihat **Cara Melengkapi Data Diri** di [`README.md`](../README.md).

1. Tarik update terbaru lalu buat branch sendiri:
   ```bash
   git checkout main
   git pull origin main
   git checkout -b feat/projects-namakamu
   ```
2. Buka `frontend/src/data/projectsData.js`, tambahkan 1 objek baru di dalam `TEAM_PROJECTS`:
   ```js
   {
     id: 'slug-proyek',
     title: 'Nama Proyek',
     category: 'Web App', // Web App | UI/UX | Mobile | Game | Data
     status: 'Web Platform',
     summary: 'Ringkasan singkat 1-2 kalimat.',
     problem: 'Masalah yang diselesaikan.',
     solution: 'Solusi yang dibuat.',
     techStack: ['Vue 3', 'Tailwind CSS'],
     memberIds: ['farhan'], // Pilihan ID: farhan, rayhan, fahry, yonathan, fathir, charles. Isi lebih dari 1 untuk proyek kelompok
     features: ['Fitur 1', 'Fitur 2'],
     flow: { shape: 'line', steps: ['Langkah 1', 'Langkah 2', 'Langkah 3'] }, // stairs | line | box | split
     contributions: { farhan: { role: 'Peranmu', tasks: ['Tugas 1.', 'Tugas 2.'] } },
     demoUrl: '',
     repoUrl: 'https://github.com/username/repo'
   }
   ```
3. Salin ke data awal database, lalu cek apakah masih aman:
   ```bash
   cd frontend
   npm run data:export
   npm run test
   npm run build
   cd ..
   ```
4. Commit & push branch kamu:
   ```bash
   git add frontend/src/data/projectsData.js backend/database/data
   git commit -m "feat(projects): add projects for NamaKamu"
   git push -u origin feat/projects-namakamu
   ```
5. Buka link Pull Request di GitHub untuk di-merge ke `main`.

---

## 5. 7 Pertanyaan Dosen & Jawaban Singkat

1. **Kenapa pakai Pinia?**  
   Supaya data seperti daftar anggota, proyek, dark mode, dan toast tersimpan di satu pusat dan bisa dipakai halaman mana saja tanpa oper-operan `props` yang rumit.

2. **Guna API (`apiService.js`) buat apa?**  
   Untuk mengambil dan menyimpan data lewat API Laravel buatan kami. Data bawaan langsung tampil, lalu diganti data dari API, jadi pengunjung tidak perlu menunggu. Penjelasan lengkapnya ada di bagian 7.

3. **Kalau API mati bagaimana?**  
   Data bawaan tetap tampil, footer menulis `API: Data lokal`, dan perubahan tidak bisa disimpan. Untuk demo error di kelas, ada tombol **Simulasi Loading / Error API** di pojok kanan bawah footer.

4. **Dark Mode kok tidak hilang pas di-refresh?**  
   Karena pilihan `'dark'` / `'light'` disimpan ke `localStorage`, lalu dibaca ulang otomatis di `App.vue` saat halaman dibuka.

5. **Prinsip UI/UX (Nielsen's Heuristics) apa yang dipakai?**  
   - *Visibility of System Status*: Skeleton loading, status API di footer, dan toast.
   - *Error Prevention & Recovery*: Filter dipilih dari daftar, `ErrorState` + tombol **Coba Lagi**, dan halaman 404.
   - *User Control*: "Lihat semua anggota", breadcrumb, Reset Filter, dan pengalih tema.

6. **Apa yang dites di Vitest?**  
   Komponen `BaseButton` (tombol disabled & loading), `MemberCard` & `MemberPicker` (nama, foto, pilih anggota), Pinia `usePortfolioStore` (fetch API, error state, filter, reset filter, dark mode), animasi, isi data anggota dan proyek, serta semua halaman — total **137 tes lulus**, ditambah **16 tes API** di Laravel.

7. **Bedanya `npm run dev` dan `npm run build`?**  
   `npm run dev` untuk jalan lokal saat ngoding (langsung berubah saat disimpan). `npm run build` untuk memaketkan kode jadi ringan di folder `dist/` siap upload/deploy.

---

## 6. Urutan Demo Cepat (1 Menit)

1. Klik tombol **Dark/Light Mode** di navbar → refresh browser (tunjukkan tema tetap tersimpan).
2. Di Beranda, klik satu foto anggota → tunjukkan peran dan proyeknya → **Lihat Profil Lengkap** → buka salah satu proyek.
3. Buka halaman **Proyek** → coba **Search / Filter Kategori** → ketik huruf acak untuk lihat **EmptyState** → klik **Reset Filter**.
4. Scroll ke pojok kanan bawah footer → klik **Simulasi Loading / Error API** → tunjukkan `SkeletonCard` & `ErrorState` → klik **Coba Lagi**.
5. Jalankan `npm run test` di terminal untuk menunjukkan semua tes lulus.

---

## 7. Menjelaskan API ke Dosen

```
Vue → Axios → API Laravel → SQLite
          ← JSON ←
```

**API-nya bagaimana?**
"Kami membuat REST API sendiri dengan Laravel. Halaman Vue memanggilnya lewat Axios, lalu Laravel mengambil data dari SQLite dan membalas dalam bentuk JSON."

**Datanya dari mana?**
"Dari database SQLite. Data awalnya kami susun sendiri dan dimasukkan memakai seeder Laravel."

**Apa beda GET, POST, PUT, dan DELETE?**
"GET mengambil data, POST menambah, PUT mengubah, dan DELETE menghapus."

**Tabelnya apa saja?**
"Ada `members`, `projects`, dan `member_project` sebagai penghubung, karena satu proyek bisa dikerjakan beberapa anggota."

**Kalau API-nya mati?**
"Situs tetap menampilkan data bawaan, tetapi perubahan tidak bisa disimpan dan pengguna diberi tahu."

**Mana buktinya?**
Buka `localhost:8000/api/projects`, tambah proyek di `/kelola`, lalu muat ulang alamat itu; proyek barunya ikut muncul.
