# SI-23-02 Collective (Team 02) — Team Portfolio & Project Showcase

Website **Team Portfolio & Project Showcase** resmi **Kelompok 2 — Kelas SI-23-02** (S1 Sistem Informasi), dibangun menggunakan **Vue 3 (`<script setup>`)**, **Vite**, **Tailwind CSS**, **Pinia**, **Vue Router**, **Axios**, dan **Vitest**, dengan backend **Laravel** dan **SQLite**.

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
- **REST API sendiri** dengan Laravel dan SQLite di folder `backend/`. Proyek yang ditambah, diubah, atau dihapus di `/kelola` tersimpan di database.
- **Tes otomatis** dengan Vitest & Vue Test Utils untuk frontend, dan PHPUnit untuk API.
- **Dokumentasi:** [`docs/PRD.md`](docs/PRD.md), [`docs/PITCH_DECK_OUTLINE.md`](docs/PITCH_DECK_OUTLINE.md), [`docs/PANDUAN_BELAJAR.md`](docs/PANDUAN_BELAJAR.md), dan aturan desain di [`docs/DESIGN.md`](docs/DESIGN.md).

## Struktur Folder

```
tubes_ui_lanjut_kel2/
├── frontend/        # Tampilan web (Vue)
│   ├── src/         # Halaman, komponen, dan data awal
│   ├── public/      # Foto dan ikon
│   ├── scripts/     # Penyalin data awal ke backend
│   └── tests/       # Tes frontend
├── backend/         # API (Laravel) dan database SQLite
│   ├── app/         # Controller, model, dan pemeriksa isian
│   ├── database/    # Tabel dan data awal
│   ├── routes/      # Daftar alamat API
│   └── tests/       # Tes API
├── docs/            # PRD, pitch deck, panduan belajar, dan aturan desain
└── README.md
```

## Menjalankan Proyek Secara Lokal

Pasang dulu [Git](https://git-scm.com), [Node.js](https://nodejs.org) versi LTS, PHP 8.2 atau lebih baru (misalnya dari [XAMPP](https://www.apachefriends.org)), dan [Composer](https://getcomposer.org).

**Sekali di awal:**

```bash
git clone https://github.com/Garcia45/tubes_ui_lanjut_kel2.git
cd tubes_ui_lanjut_kel2/backend
composer setup
cd ../frontend
npm install
```

`composer setup` memasang Laravel, membuat `backend/.env`, lalu membuat dan mengisi database. Setelah itu buka `backend/.env` dan isi `ADMIN_PIN` dengan PIN pilihanmu. PIN ini dipakai untuk menghapus dan mereset proyek.

**Setiap kali dipakai**, buka dua terminal di folder utama.

Terminal 1, untuk API:

```bash
cd backend
php artisan serve
```

Terminal 2, untuk web:

```bash
cd frontend
npm run dev
```

Web ada di `http://localhost:5173`, dan API di `http://localhost:8000/api/projects`. Untuk menghentikannya, tekan **Ctrl + C** di tiap terminal. Kalau API tidak dijalankan, web tetap tampil dengan data bawaan, tetapi perubahan tidak bisa disimpan.

| Folder | Perintah | Kegunaan |
| :--- | :--- | :--- |
| `backend` | `php artisan serve` | Menjalankan API |
| `backend` | `php artisan test` | Menjalankan tes API |
| `backend` | `php artisan migrate:fresh --seed` | Mengosongkan database, lalu mengisinya dengan data awal |
| `frontend` | `npm run dev` | Menjalankan web untuk pengembangan |
| `frontend` | `npm run test` | Menjalankan tes frontend |
| `frontend` | `npm run data:export` | Menyalin `frontend/src/data/` ke data awal database |
| `frontend` | `npm run build` | Membuat versi produksi di `frontend/dist` |
| `frontend` | `npm run preview` | Membuka hasil `build`, biasanya di `http://localhost:4173` |

## API

| Method dan alamat | Fungsi | Header |
| :--- | :--- | :--- |
| `GET /api/members` | Semua anggota | - |
| `GET /api/projects` | Semua proyek | - |
| `GET /api/projects/{id}` | Satu proyek | - |
| `POST /api/projects` | Tambah proyek | `X-Member-Nim` |
| `PUT /api/projects/{id}` | Ubah proyek | `X-Member-Nim` |
| `DELETE /api/projects/{id}` | Hapus proyek | `X-Admin-Pin` |
| `POST /api/projects/reset` | Kembalikan ke data awal | `X-Admin-Pin` |

Database berupa satu berkas, `backend/database/database.sqlite`, dan ada di laptop masing-masing. Berkas itu tidak ikut ke Git, jadi proyek yang ditambah di satu laptop tidak muncul di laptop lain.

## Mengonlinekan ke Vercel

Yang bisa di-deploy ke Vercel hanya tampilannya. Backend Laravel tidak ikut, jadi situsnya memakai data bawaan dan `/kelola` tidak bisa menyimpan.

Impor repositori ini di Vercel, isi **Root Directory** dengan `frontend`, lalu deploy. Pengaturannya terbaca otomatis dari Vite dan `vercel.json`. Di hosting lain, arahkan semua alamat ke `index.html` dan isi variabel `SITE_URL` dengan alamat situs supaya gambar pratinjau tautan tampil.

## Cara Melengkapi Data Diri (Anggota Kelompok 2)

Ikuti dari atas ke bawah. Kamu hanya perlu mengubah dua berkas dan menambah satu foto:

| Yang diisi | Tempatnya |
| :--- | :--- |
| Profil dan kontak | `frontend/src/data/teamData.js` |
| Proyek | `frontend/src/data/projectsData.js` |
| Foto | `frontend/public/foto/` |

Jangan mengubah `id` anggota, karena dipakai untuk warna, alamat profil, dan proyek.

| Nama | ID |
| :--- | :--- |
| Farhan | `farhan` |
| Muhammad Rayhan Garcia Lubis | `rayhan` |
| Muhamad Fahry Ar Raafi | `fahry` |
| Yonathan Hezron | `yonathan` |
| Muhammad Fathir Arhaj | `fathir` |
| Charles Prayoga Sanjaya | `charles` |

### 1. Siapkan proyek di laptop

Pasang dulu [Git](https://git-scm.com) dan [Node.js](https://nodejs.org) versi LTS. Kalau belum pernah mengambil proyek ini:

```bash
git clone https://github.com/Garcia45/tubes_ui_lanjut_kel2.git
cd tubes_ui_lanjut_kel2
```

Kalau sudah punya, ambil versi terbaru:

```bash
git checkout main
git pull origin main
```

Lalu buat branch dengan namamu dan jalankan webnya:

```bash
git checkout -b feat/data-namakamu
cd frontend
npm install
npm run dev
```

Buka alamat yang muncul di terminal, biasanya `http://localhost:5173`. Biarkan tetap berjalan, karena setiap berkas yang kamu simpan langsung terlihat di sana.

### 2. Isi profil dan kontak

Buka `frontend/src/data/teamData.js`, cari namamu, lalu ganti isinya. Contoh:

```js
bio: 'Mahasiswa Sistem Informasi yang berfokus pada manajemen proyek. Terbiasa menyusun kebutuhan dan membagi tugas tim.',
skills: ['Product Management', 'Agile & Scrum', 'System Analysis'],
github: 'https://github.com/username',
linkedin: 'https://www.linkedin.com/in/username',
email: 'nama@gmail.com',
instagram: 'https://www.instagram.com/username/',
photo: '/foto/namakamu.png'
```

- Semua tautan harus lengkap dengan `https://`.
- Email akan terlihat oleh semua pengunjung.
- Kalau kontaknya tidak ada, isi `''`. Tautannya tidak akan ditampilkan.
- `role` dan `contributions` di berkas ini adalah peran dan tugasmu di **pembuatan web ini**, bukan di proyek lain.

### 3. Tambahkan foto

1. Pakai foto sendiri yang menghadap kamera, terlihat dari kepala sampai bahu.
2. Hapus latarnya, potong jadi kotak 1:1, lalu simpan sebagai PNG atau WebP transparan. Warna anggotamu akan terlihat di belakangnya.
3. Simpan di `frontend/public/foto/` dengan nama huruf kecil tanpa spasi, misalnya `farhan.png`.
4. Isi `photo` di langkah 2 dengan `/foto/farhan.png`. Huruf besar dan kecilnya harus sama persis.

### 4. Tambahkan proyek

Buka `frontend/src/data/projectsData.js`, lalu tempel ini di dalam `TEAM_PROJECTS`, tepat sebelum tanda `]` paling akhir:

```js
{
  id: 'nama-proyek',
  title: 'Nama Proyek — Penjelasan Singkat',
  category: 'Web App',
  status: 'Web Platform',
  summary: 'Ringkasan proyek dalam 1-2 kalimat.',
  problem: 'Masalah yang diselesaikan.',
  solution: 'Solusi yang dibangun.',
  techStack: ['Vue 3', 'Tailwind CSS'],
  memberIds: ['farhan'],
  features: ['Fitur utama 1.', 'Fitur utama 2.'],
  flow: {
    shape: 'line',
    steps: ['Langkah 1', 'Langkah 2', 'Langkah 3']
  },
  contributions: {
    farhan: { role: 'Peranmu di proyek ini', tasks: ['Tugas 1.', 'Tugas 2.'] }
  },
  demoUrl: '',
  repoUrl: 'https://github.com/username/nama-repo'
}
```

| Isian | Aturan |
| :--- | :--- |
| `id` | Huruf kecil dan tanda hubung, tidak boleh sama dengan proyek lain |
| `category` | Pilih satu: `Web App`, `UI/UX`, `Mobile`, `Game`, `Data` |
| `memberIds` | ID dari tabel di atas. Lebih dari satu ID berarti proyek kelompok dan warnanya netral |
| `flow.shape` | `stairs` untuk tahapan, `line` untuk alur lurus, `box` untuk yang offline, `split` untuk satu sumber ke beberapa tujuan (tambahkan `source: '...'`) |
| `problem`, `solution`, `demoUrl`, `repoUrl` | Boleh `''` kalau tidak ada |

Proyek otomatis muncul di halaman Proyek, profilmu, dan Beranda saat namamu dipilih.

### 5. Periksa peranmu di proyek yang sudah ada

- **Farhan, Rayhan, Yonathan, Fathir:** baca peran dan tugasmu di LiChick. Kalau belum sesuai, cari `lichick-preorder` di `frontend/src/data/projectsData.js`, lalu ubah isian di bawah namamu.
- **Rayhan:** isi `role` dan `tasks` yang masih kosong di `hrms-antara`, `e-simpati`, dan `buku-tamu-digital`.

### 6. Periksa isianmu

Salin perubahanmu ke data awal database, lalu isi ulang databasenya:

```bash
cd frontend
npm run data:export
cd ../backend
php artisan migrate:fresh --seed
```

> `migrate:fresh` menghapus proyek yang ditambah lewat `/kelola` di laptop ini.

Lihat hasilnya di browser, lalu hentikan web dengan **Ctrl + C** dan jalankan:

```bash
cd ../frontend
npm run test
npm run build
cd ..
```

Kalau ada tulisan merah, baca nama proyek atau anggota yang disebut. Penyebab yang paling sering:

| Masalah | Perbaikan |
| :--- | :--- |
| Halaman kosong atau `Unexpected token` | Ada koma, kutip, atau kurung yang kurang. Tiap proyek dipisah koma |
| Teks berisi tanda `'`, misalnya `Jum'at` | Tulis `\'` atau apit teksnya dengan `"..."` |
| Foto tidak muncul | Nama berkas dan isian `photo` tidak sama persis |
| Tautan dianggap salah | Belum diawali `https://` |

### 7. Kirim ke GitHub

```bash
git add frontend/src/data frontend/public/foto backend/database/data
git commit -m "feat(data): tambah data NamaKamu"
git push -u origin feat/data-namakamu
```

Buka tautan **Create a pull request** yang muncul di terminal, klik **Create pull request**, lalu kabari grup supaya digabungkan ke `main`.

Kalau `push` ditolak karena tidak punya akses, minta Rayhan menambahkan akun GitHub-mu sebagai *collaborator* di repositori ini.
