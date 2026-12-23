# SI-23-02 Collective (Team 02) — Team Portfolio & Project Showcase

Website **Team Portfolio & Project Showcase** resmi **Kelompok 2 — Kelas SI-23-02** (S1 Sistem Informasi), dibangun menggunakan **Vue 3 (`<script setup>`)**, **Vite**, **Tailwind CSS**, **Pinia**, **Vue Router**, **Axios**, dan **Vitest**.

## Anggota Kelompok 2 (SI-23-02)

| No | Nama | NIM | Role |
| :-: | :--- | :--- | :--- |
| 1 | **Farhan** | `102042300164` | Project Manager & Product Owner |
| 2 | **Muhammad Rayhan Garcia Lubis** | `102042300187` | UI/UX Designer & Design System Lead |
| 3 | **Muhamad Fahry Ar Raafi** | `102042330159` | Lead Frontend Developer (Core & Reusable Components) |
| 4 | **Yonathan Hezron** | `102042300161` | Frontend Developer (Pages, Routing & Interactions) |
| 5 | **Muhammad Fathir Arhaj** | `102042300162` | API & State Management Engineer (Pinia & Data Integration) |
| 6 | **Charles Prayoga Sanjaya** | `102042300166` | QA Engineer & DevOps (Testing & Deployment) |

## Fitur Utama
- **Pilih anggota di Beranda:** enam foto dalam satu baris. Klik satu anggota untuk melihat peran dan proyeknya.
- **Profil Anggota** di `/member/:id`: bio, keahlian, kontribusi, kontak, dan seluruh proyeknya.
- **Katalog Proyek** di `/proyek` dengan pencarian, filter kategori (`Semua`, `Web App`, `UI/UX`, `Mobile`, `Game`, `Data`), dan filter per anggota.
- **Detail Proyek** di `/project/:id`: ringkasan, peran dan tanggung jawab, masalah, solusi, fitur, dan alur sistem.
- **Daftar Kontak** enam anggota: GitHub, LinkedIn, Email, dan Instagram.
- **Dark/Light Mode** tersimpan di `localStorage`, dan tampilan menyesuaikan HP, tablet, serta laptop.
- **Panel Demo Presentasi di Footer** (*Simulasi Loading / Error API*) untuk menunjukkan `SkeletonCard`, `ErrorState`, dan tombol **Coba Lagi** saat presentasi.
- **Tes otomatis** dengan Vitest & Vue Test Utils (**72/72 lulus**).
- **Dokumentasi:** [`docs/PRD.md`](docs/PRD.md), [`docs/PITCH_DECK_OUTLINE.md`](docs/PITCH_DECK_OUTLINE.md), [`docs/PANDUAN_BELAJAR.md`](docs/PANDUAN_BELAJAR.md), dan aturan desain di [`DESIGN.md`](DESIGN.md).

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

## Mengonlinekan ke Vercel

Impor repositori ini di Vercel, lalu deploy. Pengaturannya terbaca otomatis dari Vite dan `vercel.json`. Di hosting lain, arahkan semua alamat ke `index.html` dan isi variabel `SITE_URL` dengan alamat situs supaya gambar pratinjau tautan tampil.

## Cara Melengkapi Data Diri (Anggota Kelompok 2)

Buka **`src/data/teamData.js`**, cari namamu, lalu isi:

| Isian | Keterangan |
| :--- | :--- |
| `bio`, `skills` | Perkenalan singkat dan daftar keahlianmu |
| `github`, `linkedin`, `instagram` | Alamat lengkap profilmu, misalnya `https://github.com/username` |
| `email` | Email yang boleh dilihat umum |
| `photo` | Simpan foto di `public/foto/`, lalu isi path-nya, misalnya `/foto/farhan.png` |

**Foto:** satu orang menghadap kamera, terlihat dari kepala sampai bahu, format kotak 1:1. Hapus latarnya dan simpan sebagai PNG atau WebP transparan, supaya warna anggotamu terlihat di belakang.

Untuk mengirimnya, ikuti langkah branch, tes, dan Pull Request di bawah.

## Cara Menambahkan Proyek (Anggota Kelompok 2)

Setiap anggota cukup mengedit satu file: **`src/data/projectsData.js`**. Proyek otomatis muncul di **halaman Proyek** (`/proyek`), **halaman profil**, dan **Beranda** saat namamu dipilih. Proyek pribadi pertamamu juga tampil di **Proyek pilihan**.

Kalau `memberIds` berisi lebih dari satu orang, proyek itu dianggap **proyek kelompok**: warnanya netral dan muncul di semua anggota yang terdaftar.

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
  category: 'Web App', // Pilihan: 'Web App' | 'UI/UX' | 'Mobile' | 'Game' | 'Data'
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
  flow: {
    shape: 'line', // 'stairs' | 'line' | 'box' | 'split' (split butuh source: '...')
    steps: ['Langkah 1', 'Langkah 2', 'Langkah 3']
  },
  contributions: {
    farhan: { role: 'Peranmu di proyek ini', tasks: ['Tugas 1.', 'Tugas 2.'] }
  },
  demoUrl: '', // Isi URL live demo jika ada, kosongkan '' jika hanya repo GitHub
  repoUrl: 'https://github.com/username/nama-repo' // Kosongkan '' jika repo privat
}
```

**Daftar `memberIds` Anggota:**

| Nama Anggota | `memberIds` |
| :--- | :--- |
| Farhan | `'farhan'` |
| Muhammad Rayhan Garcia Lubis | `'rayhan'` |
| Muhamad Fahry Ar Raafi | `'fahry'` |
| Yonathan Hezron | `'yonathan'` |
| Muhammad Fathir Arhaj | `'fathir'` |
| Charles Prayoga Sanjaya | `'charles'` |

### 3. Uji lokal sebelum push

Tes ini juga memeriksa isianmu: ID ganda, kategori yang salah, tautan tanpa `https://`, atau foto yang berkasnya tidak ada.

```bash
npm run test
npm run build
```

### 4. Commit, push & buat Pull Request
```bash
git add src/data public/foto
git commit -m "feat(data): tambah data dan proyek NamaKamu"
git push -u origin feat/projects-namakamu
```
Setelah push, buka link Pull Request di GitHub untuk di-merge ke `main`.
