# SI-23-02 Collective (Team 02) — Team Portfolio & Project Showcase

Website **Team Portfolio & Project Showcase** resmi **Kelompok 2 — Kelas SI-23-02** (S1 Sistem Informasi), dibangun menggunakan **Vue 3 (`<script setup>`)**, **Vite**, **Tailwind CSS**, **Pinia**, **Vue Router**, **Axios**, **Lucide Icons**, dan **Vitest**.

## Anggota Kelompok 2 (SI-23-02)

| No | Nama | NIM | Role |
| :-: | :--- | :--- | :--- |
| 1 | **Farhan** | `102042300164` | Project Manager & Product Owner |
| 2 | **Muhammad Rayhan Garcia Lubis** | `102042300187` | UI/UX Designer & Design System Lead |
| 3 | **Muhamad Fahry Ar Raafi** | `102042330159` | Lead Frontend Developer (Core & Reusable Components) |
| 4 | **Yonatahan Hezron** | `102042300161` | Frontend Developer (Pages, Routing & Interactions) |
| 5 | **Muhammad Fathir Arhaj** | `102042300162` | API & State Management Engineer (Pinia & Data Integration) |
| 6 | **Charles Prayoga Sanjaya** | `102042300166` | QA Engineer & DevOps (Testing & Deployment) |

## Fitur Utama
- **Responsive Modern UI + Dark/Light Mode** persisten di `localStorage`.
- **6 Kartu Profil Anggota** dengan halaman detail dinamis (`/member/:id`).
- **Katalog Proyek Sistem Informasi** dengan **Search Bar**, **Filter Kategori** (`Semua`, `Web App`, `UI/UX`, `Mobile`, `Game`, `Data`), **Filter per Anggota**, dan halaman detail proyek (`/project/:id`).
- **Contact / Collaboration Form** dengan validasi real-time, tombol loading, HTTP POST API, dan `ToastNotification`.
- **Panel Demo Presentasi di Footer** (*Simulasi Loading / Error API*) untuk mendemonstrasikan `SkeletonCard` dan `ErrorState` + tombol **Coba Lagi** secara langsung saat presentasi kelas.
- **Automated Unit Testing** menggunakan Vitest & Vue Test Utils (**13/13 PASS**).
- **Dokumentasi & Panduan Belajar** di [`docs/PRD.md`](docs/PRD.md), [`docs/PITCH_DECK_OUTLINE.md`](docs/PITCH_DECK_OUTLINE.md), dan [`docs/PANDUAN_BELAJAR.md`](docs/PANDUAN_BELAJAR.md).

## Menjalankan Proyek Secara Lokal

```bash
# 1. Install dependencies
npm install

# 2. Jalankan development server
npm run dev

# 3. Jalankan automated unit tests (Vitest)
npm run test

# 4. Build versi produksi
npm run build
```

## Cara Menambahkan Proyek Pribadi (Anggota Kelompok 2)

Setiap anggota cukup mengedit satu file saja: **`src/data/projectsData.js`**. Proyek akan otomatis muncul di **Beranda**, **halaman Proyek** (`/proyek`), sekaligus di **halaman profil anggota** masing-masing.

### 1. Ambil update terbaru & buat branch sendiri
```bash
git checkout main
git pull origin main
git checkout -b feat/projects-namakamu
```

### 2. Tambahkan proyek ke `TEAM_PROJECTS` di `src/data/projectsData.js`
Salin template berikut dan masukkan ke dalam array `TEAM_PROJECTS`:

```js
{
  id: 'slug-proyek-unik',
  title: 'Judul Proyek — Deskripsi Singkat',
  category: 'Web App', // Pilihan: 'Web App' | 'UI/UX' | 'Mobile' | 'Data'
  year: '2026',
  status: 'Web Platform',
  summary: 'Ringkasan singkat proyek (1-2 kalimat).',
  problem: 'Masalah utama yang diselesaikan proyek ini.',
  solution: 'Solusi yang dibangun.',
  techStack: ['Vue 3', 'Tailwind CSS'],
  memberIds: ['farhan'], // Gunakan ID anggota dari tabel di bawah (bisa lebih dari 1)
  features: [
    'Fitur utama 1.',
    'Fitur utama 2.'
  ],
  metrics: [
    { label: 'Platform', value: 'Web' },
    { label: 'Status', value: 'Selesai' }
  ],
  flow: {
    shape: 'line', // 'stairs' | 'line' | 'box' | 'split' (split butuh source: '...')
    steps: ['Langkah 1', 'Langkah 2', 'Langkah 3']
  },
  contributions: {
    farhan: { role: 'Peranmu di proyek ini', tasks: ['Tugas 1.', 'Tugas 2.'] }
  },
  demoUrl: '', // Isi URL live demo jika ada, kosongkan '' jika hanya repo GitHub
  repoUrl: 'https://github.com/username/nama-repo'
}
```

**Daftar `memberIds` Anggota:**

| Nama Anggota | `memberIds` |
| :--- | :--- |
| Farhan | `'farhan'` |
| Muhammad Rayhan Garcia Lubis | `'rayhan'` |
| Muhamad Fahry Ar Raafi | `'fahry'` |
| Yonatahan Hezron | `'yonatahan'` |
| Muhammad Fathir Arhaj | `'fathir'` |
| Charles Prayoga Sanjaya | `'charles'` |

### 3. Uji lokal sebelum push
```bash
npm run test
npm run build
```

### 4. Commit, push & buat Pull Request
```bash
git add src/data/projectsData.js
git commit -m "feat(projects): add projects for NamaKamu"
git push -u origin feat/projects-namakamu
```
Setelah push, buka link Pull Request di GitHub untuk di-merge ke `main`.
