# Product Requirements Document (PRD)
## SI-23-02 Collective (Team 02) — Team Portfolio & Project Showcase

| Atribut Dokumen | Keterangan |
| :--- | :--- |
| **Nama Produk** | SI-23-02 Collective — Team Portfolio & Project Showcase |
| **Kelompok / Kelas** | Kelompok 2 — Kelas SI-23-02 |
| **Program Studi** | S1 Sistem Informasi |
| **Tech Stack Utama** | Vue 3 (`<script setup>`), Vite, Tailwind CSS, Pinia, Vue Router, Axios, Vitest, Laravel 12, SQLite |
| **Repositori GitHub** | `https://github.com/Garcia45/tubes_ui_lanjut_kel2` |
| **Status** | Build produksi berhasil · 153/153 tes lulus (31 Desember 2026) |

---

## 1. Project Overview & Identitas Tim

### 1.1 Ringkasan Proyek
**SI-23-02 Collective (Team 02)** adalah aplikasi web Single Page Application (SPA) modern berbasis **Vue 3** yang berfungsi sebagai platform portofolio terpadu dan katalog proyek Sistem Informasi milik **Kelompok 2 Kelas SI-23-02**. Aplikasi ini menampilkan profil 6 anggota tim, katalog proyek dengan pencarian & multi-filter, halaman detail dinamis untuk anggota dan proyek, daftar kontak keenam anggota, dukungan tema **Dark/Light Mode** persisten, integrasi HTTP API, serta verifikasi kualitas otomatis menggunakan **Vitest**.

### 1.2 Identitas Tim & Daftar 6 Anggota (Kelompok 2 — SI-23-02)

| No | Nama Lengkap | NIM | Peran (Role) |
| :-: | :--- | :--- | :--- |
| 1 | **Farhan** | `102042300164` | Project Manager & Product Owner |
| 2 | **Muhammad Rayhan Garcia Lubis** | `102042300187` | UI/UX Designer & Design System Lead |
| 3 | **Muhamad Fahry Ar Raafi** | `102042330159` | Lead Frontend Developer (Core & Reusable Components) |
| 4 | **Yonathan Hezron** | `102042300161` | Frontend Developer (Pages, Routing & Interactions) |
| 5 | **Muhammad Fathir Arhaj** | `102042300162` | API & State Management Engineer (Pinia & Data Integration) |
| 6 | **Charles Prayoga Sanjaya** | `102042300166` | QA Engineer & DevOps (Testing & Deployment) |

---

## 2. User Problem & Solusi

### 2.1 Permasalahan Pengguna (Problem Statement)
1. **Fragmentasi Informasi Profil & Karya:** Profil keahlian, NIM, peran, dan daftar proyek 6 mahasiswa Kelompok 2 sebelumnya tersebar di dokumen CV PDF, repositori GitHub terpisah, dan file presentasi yang sulit diakses secara cepat.
2. **Kesulitan Eksplorasi Kontribusi:** Dosen pengampu, rekan mahasiswa, maupun mitra eksternal tidak memiliki cara cepat untuk menyaring proyek berdasarkan kategori solusi (`Web App`, `UI/UX`, `Mobile`, `Game`, `Data`), tech stack, atau kontribusi per anggota.
3. **Kurangnya Standar Interaksi & Umpan Balik Sistem:** Website portofolio akademik konvensional sering kali statis, tidak responsif di perangkat mobile, tidak memiliki feedback saat loading/error API, dan belum menerapkan prinsip usability modern.

### 2.2 Solusi yang Ditawarkan
1. **Direktori Profil Terpusat:** Beranda dibuka dengan enam foto anggota dalam satu baris (`MemberPicker`). Saat satu anggota dipilih, lima lainnya menjadi abu-abu, lalu peran dan daftar proyeknya muncul di bawah. Halaman profil (`/member/:id`) memuat bio, keahlian, kontribusi pada situs ini, dan seluruh proyeknya.
2. **Katalog Proyek Multi-Filter:** Halaman `/proyek` menampilkan 15 proyek nyata milik anggota, dengan pencarian langsung, filter kategori, dan filter per anggota. Tiap proyek digambarkan lewat alur sistemnya sendiri (`FlowDiagram`).
3. **Proyek Pribadi dan Proyek Kelompok:** Proyek dengan satu anggota memakai warna anggota itu. Proyek yang dikerjakan bersama, seperti LiChick by LUCUIH, memakai warna netral dan muncul di semua anggota yang mengerjakannya.
4. **Umpan Balik Sistem yang Jelas:** Responsif di Desktop/Tablet/Mobile, Dark/Light Mode tersimpan di `localStorage`, serta dilengkapi `SkeletonCard`, `ErrorState` + Coba Lagi, `EmptyState` + Reset Filter, dan `ToastNotification`.

---

## 3. UI Design & Prinsip Desain

### 3.1 Sistem Desain (Design System)
Aturan lengkapnya ada di [`DESIGN.md`](DESIGN.md).

- **Ide utama:** Sistem Informasi mengurus ke mana data mengalir, jadi setiap proyek diwakili alur datanya sendiri. Beranda dibuka seperti layar pilih karakter di game.
- **Tipografi:** Satu keluarga huruf. `Sofia Sans Extra Condensed` untuk nama, judul, dan kata pada alur. `Sofia Sans` untuk teks yang dibaca sebagai kalimat.
- **Warna dasar:**
  - *Light Mode:* Halaman `#DFE4EB` (abu kebiruan), teks `#161B26`, teks sekunder `#4A5160`.
  - *Dark Mode:* Halaman `#121826`, teks `#EEF1F6`, teks sekunder `#A9B1C0`.
- **Warna anggota:** Biru dan maroon tua, ditambah satu merah bata untuk Rayhan. Tidak ada warna terang. Teks di atasnya selalu putih.

| Anggota | Light Mode | Dark Mode |
| :--- | :--- | :--- |
| Farhan | `#4B6079` | `#56708F` |
| Rayhan | `#8A4A3C` | `#9A5545` |
| Fahry | `#1B2F5B` | `#2C4A8A` |
| Yonathan | `#275566` | `#2F687C` |
| Fathir | `#6B2230` | `#842B3D` |
| Charles | `#43242C` | `#6A3945` |
| Proyek kelompok | `#333A47` | `#454E60` |

- **Tema:** Situs selalu mulai dari Light Mode. Pilihan pengunjung disimpan ke `localStorage` (`si2302-collective-theme`) dan diterapkan pada class `html.dark`.
- **Gerak:** CSS dan View Transitions bawaan browser, tanpa library animasi. Semua gerak mati kalau pengunjung mengaktifkan *reduced motion* di perangkatnya.
- **Responsivitas:** Enam foto berjajar satu baris di Desktop dan Tablet, lalu tiga kolom dua baris di Mobile. Navigasi Mobile memakai tombol Menu.

### 3.2 Penerapan Nielsen's Usability Heuristics

| Prinsip Nielsen | Implementasi Konkret pada Website |
| :--- | :--- |
| **1. Visibility of System Status** | Status API di footer (`API: HTTP 200 OK`, `API: Memuat`, `API: Error`, atau `API: Data lokal`), `SkeletonCard` saat simulasi loading, penanda halaman aktif di `AppNavbar`, dan `ToastNotification`. |
| **2. Match Between System & Real World** | Bahasa Indonesia yang jelas bagi civitas akademika Sistem Informasi, serta alur proyek yang digambar sesuai proses aslinya (tahapan, serah terima, atau satu sumber ke beberapa tujuan). |
| **3. User Control & Freedom** | Batalkan pilihan anggota lewat "Lihat semua anggota" atau tombol Escape, **Reset Filter** saat hasil pencarian kosong, tombol **Kembali** di semua halaman selain Beranda, breadcrumb di halaman detail, tombol tutup pada `ToastNotification`, dan pengalih tema. |
| **4. Consistency & Standards** | Satu gaya tombol utama (`BaseButton`), satu baris proyek (`ProjectRow`) di Beranda dan profil, tautan kontak seragam (`SocialLink`), dan penanda fokus keyboard di seluruh halaman. |
| **5. Error Prevention** | Kategori dan anggota dipilih dari daftar, bukan diketik. Tombol repositori dan demo tidak ditampilkan kalau alamatnya belum ada. |
| **6. Recognition Rather Than Recall** | Placeholder pencarian menjelaskan apa yang bisa dicari, dropdown menampilkan nama lengkap anggota, dan ada penghitung hasil ("Menampilkan X dari Y proyek"). |
| **7. Aesthetic & Minimalist Design** | Bidang warna polos tanpa kartu, bayangan, atau gradasi. Beranda hanya memuat nama dan karya, sedangkan rinciannya ada di halaman detail. |
| **8. Help Users Recognize, Diagnose & Recover from Errors** | `ErrorState` menjelaskan gangguannya dan menyediakan tombol **Coba Lagi** (`@retry`). Halaman 404 memberi jalan ke Beranda dan katalog proyek. |

---

## 4. Component Architecture

### 4.1 Struktur Folder Proyek

```text
tubes_ui_lanjut_kel2/
├── frontend/                      # Tampilan web (Vue + Vite)
│   ├── public/                    # Foto anggota, favicon, gambar pratinjau tautan
│   ├── scripts/exportData.js      # Menyalin data awal ke backend
│   ├── src/
│   │   ├── assets/                # main.css dan motion.css
│   │   ├── components/
│   │   │   ├── common/            # Tombol, skeleton, error, toast, dan sejenisnya
│   │   │   ├── features/          # Kartu anggota, kartu proyek, filter, dan form proyek
│   │   │   └── layout/            # Navbar dan footer
│   │   ├── data/                  # Data awal anggota dan proyek
│   │   ├── router/                # Alamat halaman
│   │   ├── services/              # apiService.js, penghubung ke API
│   │   ├── stores/                # usePortfolioStore.js (Pinia)
│   │   ├── utils/
│   │   ├── views/                 # Halaman
│   │   ├── App.vue
│   │   └── main.js
│   ├── tests/                     # Tes Vitest
│   └── vercel.json                # Alamat seperti /proyek tetap terbuka saat di-refresh
├── backend/                       # API Laravel
│   ├── app/                       # Controller, model, pemeriksa isian, NIM, dan PIN
│   ├── database/                  # Tabel, data awal, dan berkas SQLite
│   ├── routes/api.php             # Daftar alamat API
│   └── tests/                     # Tes PHPUnit
├── docs/                          # PRD, pitch deck, panduan belajar, dan aturan desain
└── README.md
```

### 4.2 Daftar Reusable & Feature Components

| Komponen | Lokasi | Props Utama | Emits / Peran |
| :--- | :--- | :--- | :--- |
| `BaseButton` | `frontend/src/components/common/` | `variant` (`'primary' \| 'text'`), `isLoading`, `disabled`, `type` | `click` — Tombol standar dengan spinner loading & state disable |
| `FlowDiagram` | `frontend/src/components/common/` | `shape` (`'stairs' \| 'line' \| 'box' \| 'split'`), `steps`, `source` | Gambar alur sistem tiap proyek |
| `MemberFigure` | `frontend/src/components/common/` | `member` | Foto anggota, atau siluet selama fotonya kosong |
| `SocialLink` | `frontend/src/components/common/` | `type` (`'github' \| 'linkedin' \| 'email' \| 'instagram'`), `member` | Tautan kontak berlogo |
| `SkeletonCard` | `frontend/src/components/common/` | `variant` (`'members' \| 'rows' \| 'page'`) | Placeholder saat data dimuat |
| `ErrorState` | `frontend/src/components/common/` | `title`, `message`, `retryLabel` | `retry` — Tampilan error + aksi pemulihan |
| `EmptyState` | `frontend/src/components/common/` | `title`, `description`, `actionLabel` | `reset` — Tampilan saat hasil pencarian/filter kosong |
| `ToastNotification` | `frontend/src/components/common/` | `show`, `message`, `type` | `close` — Notifikasi di sudut layar |
| `MemberCard` | `frontend/src/components/features/` | `member`, `isSelected`, `isIdle` | `select` — Kotak foto dan nama satu anggota |
| `MemberPicker` | `frontend/src/components/features/` | `members`, `selectedId` | `change` — Baris enam anggota, bisa dipilih dengan mouse atau keyboard |
| `ProjectRow` | `frontend/src/components/features/` | `project`, `note` | Baris proyek di Beranda dan halaman profil |
| `ProjectCard` | `frontend/src/components/features/` | `project`, `contributors` | Bidang proyek beserta alurnya di halaman Proyek |
| `ProjectFilterBar` | `frontend/src/components/features/` | `searchQuery`, `selectedCategory`, `selectedMemberId`, `categories`, `members`, `resultCount`, `totalCount` | `update:*` — Pencarian & filter katalog proyek |

---

## 5. User Flow & State Management

### 5.1 Diagram User Flow (Mermaid)

```mermaid
flowchart TD
    A["Pengguna membuka website (/)"] --> B["App.vue: initDarkMode() & fetchPortfolioData()"]
    B --> C{"Mode"}
    C -- "Simulasi loading" --> D["Tampilkan SkeletonCard"]
    C -- "Simulasi error" --> E["Tampilkan ErrorState + tombol Coba Lagi"]
    E -- "Klik Coba Lagi" --> B
    C -- "Normal: data langsung tampil, API dicek di belakang layar" --> F["Beranda: 6 anggota, Proyek pilihan, Tentang situs, Kontak"]

    F --> G["Pilih satu anggota (/?anggota=id)"]
    G --> H["Peran dan daftar proyek anggota itu"]
    H -- "Lihat Profil Lengkap" --> I["/member/:id (MemberDetailView)"]
    H -- "Klik proyek" --> N["/project/:id (ProjectDetailView)"]
    I -- "Klik proyek" --> N
    N -- "Klik kontributor" --> I

    F -- "Menu Proyek" --> J["/proyek (ProjectsView): cari dan filter"]
    J --> K{"Ada hasil?"}
    K -- "Tidak" --> L["Tampilkan EmptyState + Reset Filter"]
    L -- "Klik Reset Filter" --> J
    K -- "Ya, klik proyek" --> N

    F -- "Kontak" --> O["Buka GitHub, LinkedIn, Email, atau Instagram anggota"]

    A -- "Alamat tidak valid" --> T["/:pathMatch(.*)* (NotFoundView 404)"]
```

### 5.2 Manajemen State Global dengan Pinia (`frontend/src/stores/usePortfolioStore.js`)

| Kategori | Nama Properti / Method | Fungsi |
| :--- | :--- | :--- |
| **State** | `members`, `projects` | Menyimpan daftar 6 anggota Kelompok 2 dan seluruh proyeknya |
| **State** | `selectedCategory`, `selectedMemberId`, `searchQuery` | Mengontrol state filter kategori (`Semua`, `Web App`, `UI/UX`, `Mobile`, `Game`, `Data`), anggota, dan pencarian |
| **State** | `isLoading`, `error`, `apiMeta` | Mengelola status asinkron request API dan metadata latency |
| **State** | `isDarkMode`, `toast` | Mengelola preferensi Dark/Light Mode (tersimpan di `localStorage`) dan notifikasi toast global |
| **Getters** | `filteredProjects` | Memfilter proyek secara reaktif berdasarkan kombinasi kategori, anggota, dan kata kunci (judul, deskripsi, tech stack, nama anggota) |
| **Getters** | `categories` | Daftar kategori proyek |
| **Getters** | `getMemberById`, `getProjectById`, `getProjectsByMemberId` | Mengambil entitas profil/proyek untuk halaman detail dan relasi kontributor |
| **Actions** | `fetchPortfolioData(options)` | Menampilkan data tim, memanggil API di belakang layar lewat `apiService.fetchPortfolioData()`, serta menangani loading/error state dan mode demo. Kalau dipanggil bertumpuk, hanya hasil terakhir yang dipakai |
| **Actions** | `toggleDarkMode()`, `initDarkMode()` | Sinkronisasi tema gelap/terang ke DOM `html.dark` dan `localStorage` |
| **Actions** | `resetFilters()` | Mengembalikan seluruh filter katalog proyek ke nilai default |
| **Actions** | `showToast()`, `dismissToast()` | Menampilkan dan menutup notifikasi toast |

---

## 6. API Integration & Data

### 6.1 Tabel Endpoint (`backend/routes/api.php`)

API dibuat sendiri dengan Laravel, dan datanya disimpan di SQLite.

| Method & Endpoint | Fungsi | Verifikasi |
| :--- | :--- | :--- |
| `GET /api/members` | Semua anggota | - |
| `GET /api/projects` | Semua proyek | - |
| `GET /api/projects/{id}` | Satu proyek | - |
| `POST /api/projects` | Tambah proyek | NIM (`X-Member-Nim`) |
| `PUT /api/projects/{id}` | Ubah proyek | NIM (`X-Member-Nim`) |
| `DELETE /api/projects/{id}` | Hapus proyek | PIN (`X-Admin-Pin`) |
| `POST /api/projects/reset` | Kembalikan ke data awal | PIN (`X-Admin-Pin`) |

Batas waktu tiap permintaan 10 detik. PIN disimpan di `backend/.env`.

### 6.2 Contoh Hasil `fetchPortfolioData()`

```json
{
  "members": ["... 6 anggota dari API"],
  "projects": ["... seluruh proyek dari API"],
  "meta": {
    "status": "synced",
    "httpStatus": 200,
    "remoteRecordsCount": 27,
    "source": "API Laravel",
    "latencyMs": 240,
    "syncedAt": "2026-12-31T03:50:00.000Z"
  }
}
```

Nilai `latencyMs` dan `syncedAt` di atas hanya contoh.

### 6.3 Penanganan Loading, Error & Fitur Demo Presentasi
- **Tanpa Menunggu:** Data anggota dan proyek langsung tampil saat halaman dibuka. API dipanggil di belakang layar, dan statusnya terlihat di footer.
- **Loading State:** `SkeletonCard` seukuran isi aslinya tampil saat simulasi loading, supaya halaman tidak bergeser.
- **Data Lokal:** Jika API tidak bisa dihubungi, data bawaan tetap tampil dan footer menulis `API: Data lokal`. Perubahan ditolak dengan pesan gagal, dan isian form tidak hilang.
- **Error Handling:** Jika pengambilan data gagal atau simulasi error aktif, aplikasi menampilkan `ErrorState` dengan pesan yang jelas dan tombol **Coba Lagi** (`retry`).
- **Panel Demo Presentasi di Footer (`AppFooter.vue`):** Terdapat tombol kecil **"Simulasi Loading / Error API"** di sudut kanan bawah footer. Saat presentasi kelas, presenter dapat langsung memicu:
  1. *Simulasi Loading (`SkeletonCard`)* selama 3 detik.
  2. *Simulasi Error API (`ErrorState`)* untuk mendemonstrasikan tombol **Coba Lagi** tanpa mematikan koneksi internet.
  3. *Pulihkan Mode Normal* untuk kembali ke status `API: HTTP 200 OK`.

---

## 7. Testing & Hasil Pengujian

### 7.1 Strategi Pengujian
Pengujian otomatis dilakukan pada tingkat komponen, halaman, dan logika store menggunakan **Vitest** + **@vue/test-utils** dengan environment **jsdom**. Perintah eksekusi: `npm run test`. API diuji dengan **PHPUnit** lewat `php artisan test`, memakai database sementara di memori.

### 7.2 Hasil Pengujian

*Dijalankan 31 Desember 2026 dengan `npm run test` dan `php artisan test`: **11 file tes lulus (11/11), 153 tes lulus (153/153)**. Jumlahnya bertambah sendiri saat ada proyek baru, karena data dan halaman detail tiap proyek ikut dites.*

| File Tes | Jumlah | Yang Diuji | Hasil |
| :--- | :-: | :--- | :-: |
| `frontend/tests/BaseButton.spec.js` | 4 | Teks dan variant, tombol nonaktif, spinner dan `aria-busy` saat loading, event `click` | **PASS** |
| `frontend/tests/BackButton.spec.js` | 2 | Tombol Kembali ke halaman sebelumnya, atau ke halaman induk saat dibuka langsung dari tautan | **PASS** |
| `frontend/tests/data.spec.js` | 30 | ID, NIM, tautan, foto, kategori, dan alur, supaya salah ketik ketahuan sebelum sampai ke situs | **PASS** |
| `frontend/tests/MemberCard.spec.js` | 9 | Nama, foto dan siluet, event `select`, kelengkapan NIM dan role 6 anggota, lima anggota lain menjadi abu-abu saat satu dipilih, Escape dan tombol panah | **PASS** |
| `frontend/tests/portfolioStore.spec.js` | 10 | Pengambilan data, tampil tanpa menunggu API, error state, filter kategori/pencarian/anggota, reset filter, Dark Mode di `localStorage`, selalu mulai dari Light Mode, browser yang memblokir `localStorage`, simulasi yang ditekan bertumpuk | **PASS** |
| `frontend/tests/motion.spec.js` | 3 | Pindah halaman di browser tanpa View Transitions, dan gerak yang mati saat perangkat meminta gerakan dikurangi | **PASS** |
| `frontend/tests/scroll.spec.js` | 4 | Posisi halaman tetap saat refresh, menu dan tautan Kontak tetap membuka bagiannya, penyimpanan browser yang diblokir | **PASS** |
| `frontend/tests/views.spec.js` | 51 | Beranda, pilihan anggota, pencarian dan Reset Filter, detail setiap proyek, proyek kelompok, judul tab, tautan kontak, halaman yang tidak ditemukan | **PASS** |
| `frontend/tests/apiService.spec.js` | 11 | Permintaan ke API, data cadangan saat API mati, pesan error, kesamaan data awal frontend dan backend | **PASS** |
| `frontend/tests/crud.spec.js` | 13 | Tambah, ubah, hapus, reset, NIM dan PIN salah, kegagalan menyimpan, perlindungan data di database | **PASS** |
| `backend/tests/Feature/PortfolioApiTest.php` | 16 | Semua endpoint, NIM, PIN, isian yang salah, ID ganda, reset, seeder | **PASS** |

---

## 8. Tim & Manajemen Tugas

### 8.1 Pembagian PIC (Person In Charge) 6 Anggota

| Anggota | NIM | Role | Deliverables & Tanggung Jawab Utama |
| :--- | :--- | :--- | :--- |
| **Farhan** | `102042300164` | Project Manager & Product Owner | Penyusunan `docs/PRD.md`, `docs/PITCH_DECK_OUTLINE.md`, manajemen sprint/backlog, validasi scope & acceptance criteria |
| **Muhammad Rayhan Garcia Lubis** | `102042300187` | UI/UX Designer & Design System Lead | Design system Tailwind (`tailwind.config.js`, `main.css`), Dark/Light Mode, layout responsif, audit Nielsen's Usability Heuristics |
| **Muhamad Fahry Ar Raafi** | `102042330159` | Lead Frontend Developer | Setup Vue 3 + Vite, seluruh reusable components (`BaseButton`, `SkeletonCard`, `ErrorState`, `EmptyState`, `ToastNotification`) dan feature cards |
| **Yonathan Hezron** | `102042300161` | Frontend Developer (Pages & Routing) | Implementasi `HomeView`, `MemberDetailView`, `ProjectDetailView`, `NotFoundView`, `AppNavbar`, `AppFooter`, dan routing dinamis |
| **Muhammad Fathir Arhaj** | `102042300162` | API & State Management Engineer | Pinia store (`usePortfolioStore.js`), integrasi Axios (`apiService.js`), data modeling (`teamData.js`, `projectsData.js`), fitur Simulasi Loading/Error API |
| **Charles Prayoga Sanjaya** | `102042300166` | QA Engineer & DevOps | Suite unit test Vitest (`frontend/tests/*.spec.js`), verifikasi `npm run build`, pengecekan cross-viewport, Git branching & push ke GitHub |

### 8.2 Workflow Git & Manajemen Tugas (Kanban)
- **Papan Tugas (Kanban / Jira / GitHub Projects):** Kolom `Backlog` → `In Progress` → `Code Review / QA` → `Done`.
- **Strategi Branching Git:**
  - `main`: Branch stabil siap demo & produksi (terverifikasi `npm run test` dan `npm run build`).
  - `feat/<modul>`: Branch fitur per PIC (contoh: `feat/design-system`, `feat/core-components`, `feat/pinia-api`, `test/vitest-suite`).
- **Konvensi Commit:** Menggunakan *Conventional Commits* (`feat:`, `fix:`, `test:`, `docs:`, `chore:`) agar riwayat pengembangan mudah diaudit.
