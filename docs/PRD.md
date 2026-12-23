# Product Requirements Document (PRD)
## SI-23-02 Collective (Team 02) — Team Portfolio & Project Showcase

| Atribut Dokumen | Keterangan |
| :--- | :--- |
| **Nama Produk** | SI-23-02 Collective — Team Portfolio & Project Showcase |
| **Kelompok / Kelas** | Kelompok 2 — Kelas SI-23-02 |
| **Program Studi** | S1 Sistem Informasi |
| **Tech Stack Utama** | Vue 3 (`<script setup>`), Vite, Tailwind CSS, Pinia, Vue Router, Axios, Lucide Vue, Vitest |
| **Repositori GitHub** | `https://github.com/Garcia45/tubes_ui_lanjut_kel2` |
| **Status** | Production Build Verified · 13/13 Unit Tests Passed |

---

## 1. Project Overview & Identitas Tim

### 1.1 Ringkasan Proyek
**SI-23-02 Collective (Team 02)** adalah aplikasi web Single Page Application (SPA) modern berbasis **Vue 3** yang berfungsi sebagai platform portofolio terpadu dan katalog proyek Sistem Informasi milik **Kelompok 2 Kelas SI-23-02**. Aplikasi ini menampilkan profil komprehensif 6 anggota tim, katalog proyek interaktif dengan pencarian & multi-filter, halaman detail dinamis untuk anggota dan proyek, dukungan tema **Dark/Light Mode** persisten, formulir kolaborasi dengan validasi real-time, integrasi HTTP API, serta verifikasi kualitas otomatis menggunakan **Vitest**.

### 1.2 Identitas Tim & Daftar 6 Anggota (Kelompok 2 — SI-23-02)

| No | Nama Lengkap | NIM | Peran (Role) |
| :-: | :--- | :--- | :--- |
| 1 | **Farhan** | `102042300164` | Project Manager & Product Owner |
| 2 | **Muhammad Rayhan Garcia Lubis** | `102042300187` | UI/UX Designer & Design System Lead |
| 3 | **Muhamad Fahry Ar Raafi** | `102042330159` | Lead Frontend Developer (Core & Reusable Components) |
| 4 | **Yonatahan Hezron** | `102042300161` | Frontend Developer (Pages, Routing & Interactions) |
| 5 | **Muhammad Fathir Arhaj** | `102042300162` | API & State Management Engineer (Pinia & Data Integration) |
| 6 | **Charles Prayoga Sanjaya** | `102042300166` | QA Engineer & DevOps (Testing & Deployment) |

---

## 2. User Problem & Solusi

### 2.1 Permasalahan Pengguna (Problem Statement)
1. **Fragmentasi Informasi Profil & Karya:** Profil keahlian, NIM, peran, dan daftar proyek 6 mahasiswa Kelompok 2 sebelumnya tersebar di dokumen CV PDF, repositori GitHub terpisah, dan file presentasi yang sulit diakses secara cepat.
2. **Kesulitan Eksplorasi Kontribusi:** Dosen pengampu, rekan mahasiswa, maupun mitra eksternal tidak memiliki cara cepat untuk menyaring proyek berdasarkan kategori solusi (`Web App`, `UI/UX`, `Mobile`, `Data`), tech stack, atau kontribusi per anggota.
3. **Kurangnya Standar Interaksi & Umpan Balik Sistem:** Website portofolio akademik konvensional sering kali statis, tidak responsif di perangkat mobile, tidak memiliki feedback saat loading/error API, dan belum menerapkan prinsip usability modern.

### 2.2 Solusi yang Ditawarkan
1. **Direktori Profil Terpusat:** Menampilkan 6 kartu anggota (`MemberCard`) yang terhubung ke halaman profil detail (`/member/:id`) lengkap dengan bio, daftar keahlian, kontribusi proyek ini, serta seluruh proyek yang melibatkannya.
2. **Katalog Proyek Interaktif Multi-Filter:** Menyediakan 6 proyek realistis bertema Sistem Informasi (SIMBA Inventaris, SI-Pulse Analitik, LokaNiaga E-Commerce UMKM, RuangKita Booking, HadirQR Presensi, dan SI-23-02 Collective) dengan pencarian real-time, filter kategori, dan filter kontributor per anggota.
3. **Pengalaman Pengguna Berstandar Industri:** Responsif di Desktop/Tablet/Mobile, mendukung Dark/Light Mode tersimpan di `localStorage`, dilengkapi form kolaborasi bervalidasi real-time, `ToastNotification`, `SkeletonCard`, `ErrorState` + Retry, dan `EmptyState` + Reset Filter.

---

## 3. UI Design & Prinsip Desain

### 3.1 Sistem Desain (Design System)
- **Tipografi:** `Plus Jakarta Sans` untuk heading & antarmuka yang modern dan bersih, dipadukan dengan `JetBrains Mono` untuk NIM, tech stack badge, dan telemetry API.
- **Palet Warna & Dual Theme (Light/Dark Mode):**
  - *Light Mode:* Surface `#f8fafc` (Slate 50), Card `#ffffff`, Border `#e2e8f0`, Brand Accent `#4f46e5` (Indigo 600), Ink `#0f172a`.
  - *Dark Mode:* Surface `#020617` (Slate 950), Card `#0f172a` (Slate 900), Border `#1e293b`, Brand Accent `#6366f1` (Indigo 500), Ink `#f8fafc`.
  - Preferensi tema disimpan otomatis ke `localStorage` (`si2302-collective-theme`) dan diterapkan pada root class `html.dark`.
- **Responsivitas:** Layout grid adaptif Tailwind CSS (`grid-cols-1` pada Mobile, `md:grid-cols-2` pada Tablet, `lg:grid-cols-3` pada Desktop) serta navigasi drawer khusus layar mobile.

### 3.2 Penerapan Nielsen's Usability Heuristics

| Prinsip Nielsen | Implementasi Konkret pada Website |
| :--- | :--- |
| **1. Visibility of System Status** | Indikator live API status di footer (`HTTP 200 OK` + latency), animasi `SkeletonCard` saat memuat data, spinner loading pada `BaseButton`, indikator active route di `AppNavbar`, dan `ToastNotification`. |
| **2. Match Between System & Real World** | Bahasa Indonesia yang natural dan jelas bagi civitas akademika Sistem Informasi; penamaan kategori (`Web App`, `UI/UX`, `Mobile`, `Data`) dan peran tim yang mudah dipahami. |
| **3. User Control & Freedom** | Tombol **Reset Filter** pada `ProjectFilterBar` & `EmptyState`, tombol **Kembali** dan Breadcrumb di halaman detail, tombol tutup pada `ToastNotification`, serta toggle Dark/Light Mode kapan saja. |
| **4. Consistency & Standards** | Penggunaan komponen standar `BaseButton`, `SkillBadge`, struktur kartu seragam, dan ring fokus aksesibilitas (`focus-visible:ring-2`) di seluruh halaman. |
| **5. Error Prevention** | Validasi real-time pada Contact Form (nama ≥ 3 karakter, format email valid, pesan ≥ 10 karakter) beserta penghitung karakter sebelum pengiriman. |
| **6. Recognition Rather Than Recall** | Placeholder pencarian berisi contoh tech stack, dropdown anggota menampilkan nama + peran singkat, dan counter hasil ("Menampilkan X dari Y proyek"). |
| **7. Aesthetic & Minimalist Design** | Hierarki visual tegas, ruang kosong (whitespace) seimbang, kartu ringkas pada beranda dengan informasi mendalam pada halaman detail. |
| **8. Help Users Recognize, Diagnose & Recover from Errors** | Komponen `ErrorState` menampilkan penyebab gangguan secara jelas lengkap dengan tombol **Coba Lagi** (`@retry`), serta halaman `NotFoundView` (404) dengan navigasi pemulihan ke Beranda. |

---

## 4. Component Architecture

### 4.1 Struktur Folder Proyek

```text
tubes_ui_lanjut_kel2/
├── docs/
│   ├── PRD.md
│   └── PITCH_DECK_OUTLINE.md
├── public/
├── src/
│   ├── assets/
│   │   └── main.css
│   ├── components/
│   │   ├── common/
│   │   │   ├── BaseButton.vue
│   │   │   ├── EmptyState.vue
│   │   │   ├── ErrorState.vue
│   │   │   ├── SkeletonCard.vue
│   │   │   ├── SkillBadge.vue
│   │   │   └── ToastNotification.vue
│   │   ├── features/
│   │   │   ├── MemberCard.vue
│   │   │   ├── ProjectCard.vue
│   │   │   └── ProjectFilterBar.vue
│   │   └── layout/
│   │       ├── AppFooter.vue
│   │       └── AppNavbar.vue
│   ├── data/
│   │   ├── projectsData.js
│   │   └── teamData.js
│   ├── router/
│   │   └── index.js
│   ├── services/
│   │   └── apiService.js
│   ├── stores/
│   │   └── usePortfolioStore.js
│   ├── views/
│   │   ├── HomeView.vue
│   │   ├── MemberDetailView.vue
│   │   ├── NotFoundView.vue
│   │   └── ProjectDetailView.vue
│   ├── App.vue
│   └── main.js
├── tests/
│   ├── BaseButton.spec.js
│   ├── MemberCard.spec.js
│   └── portfolioStore.spec.js
├── index.html
├── package.json
├── postcss.config.js
├── tailwind.config.js
└── vite.config.js
```

### 4.2 Daftar Reusable & Feature Components

| Komponen | Lokasi | Props Utama | Emits / Peran |
| :--- | :--- | :--- | :--- |
| `BaseButton` | `src/components/common/` | `variant`, `size`, `isLoading`, `disabled`, `type` | `click` — Tombol standar dengan loading spinner & state disable |
| `SkillBadge` | `src/components/common/` | `label`, `variant` | Badge keahlian, kategori, NIM, dan tech stack |
| `SkeletonCard` | `src/components/common/` | `type` (`'member' \| 'project'`) | Placeholder animasi shimmer saat data API dimuat |
| `ErrorState` | `src/components/common/` | `title`, `message`, `retryLabel` | `retry` — Tampilan error informatif + aksi pemulihan |
| `EmptyState` | `src/components/common/` | `title`, `description`, `actionLabel` | `reset` — Tampilan saat hasil pencarian/filter kosong |
| `ToastNotification` | `src/components/common/` | `show`, `message`, `type` | `close` — Notifikasi floating dengan transisi halus |
| `MemberCard` | `src/components/features/` | `member`, `projectCount` | `select` — Kartu profil anggota dengan avatar, NIM, role & skills |
| `ProjectCard` | `src/components/features/` | `project`, `contributors` | `select` — Kartu proyek dengan visual banner, stack & kontributor |
| `ProjectFilterBar` | `src/components/features/` | `searchQuery`, `selectedCategory`, `selectedMemberId`, `categories`, `members`, `resultCount`, `totalCount`, `hasActiveFilters` | `update:*`, `reset` — Pencarian & multi-filter katalog proyek |

---

## 5. User Flow & State Management

### 5.1 Diagram User Flow (Mermaid)

```mermaid
flowchart TD
    A["Pengguna Membuka Website (/)"] --> B["App.vue: initDarkMode() & fetchPortfolioData()"]
    B --> C{"Status Request API"}
    C -- "Loading" --> D["Tampilkan SkeletonCard (Member & Project)"]
    C -- "Error" --> E["Tampilkan ErrorState + Tombol Coba Lagi"]
    E -- "Klik Coba Lagi" --> B
    C -- "Berhasil (200 OK)" --> F["Render HomeView (Hero, About, 6 MemberCard, 6 ProjectCard)"]

    F --> G["Klik Kartu Anggota"]
    G --> H["Route: /member/:id (MemberDetailView)"]
    H --> I["Klik Proyek Terkait"]

    F --> J["Gunakan Search / Filter Kategori / Filter Anggota"]
    J --> K{"Hasil Filter > 0?"}
    K -- "Tidak" --> L["Tampilkan EmptyState + Tombol Reset Filter"]
    L -- "Klik Reset Filter" --> F
    K -- "Ya" --> M["Klik Kartu Proyek"]

    I --> N["Route: /project/:id (ProjectDetailView)"]
    M --> N
    N -- "Klik Kontributor Tim" --> H

    F --> O["Isi Form Kontak & Kolaborasi"]
    O --> P{"Validasi Real-Time Lolos?"}
    P -- "Tidak" --> Q["Tampilkan Pesan Error Inline per Field"]
    P -- "Ya" --> R["POST API + Loading Button"]
    R --> S["Tampilkan ToastNotification Sukses"]

    A -- "URL Tidak Valid" --> T["Route: /:pathMatch(.*)* (NotFoundView 404)"]
```

### 5.2 Manajemen State Global dengan Pinia (`src/stores/usePortfolioStore.js`)

| Kategori | Nama Properti / Method | Fungsi |
| :--- | :--- | :--- |
| **State** | `members`, `projects` | Menyimpan daftar 6 anggota Kelompok 2 dan 6+ proyek Sistem Informasi |
| **State** | `selectedCategory`, `selectedMemberId`, `searchQuery` | Mengontrol state filter kategori (`Semua`, `Web App`, `UI/UX`, `Mobile`, `Game`, `Data`), anggota, dan pencarian |
| **State** | `isLoading`, `error`, `apiMeta`, `simulationMode` | Mengelola status asinkron request API dan metadata latency |
| **State** | `isDarkMode`, `toast` | Mengelola preferensi Dark/Light Mode (tersimpan di `localStorage`) dan notifikasi toast global |
| **Getters** | `filteredProjects` | Memfilter proyek secara reaktif berdasarkan kombinasi kategori, anggota, dan kata kunci (judul, deskripsi, tech stack, nama anggota) |
| **Getters** | `getMemberById`, `getProjectById`, `getProjectsByMemberId` | Mengambil entitas profil/proyek untuk halaman detail dan relasi kontributor |
| **Actions** | `fetchPortfolioData(options)` | Memanggil `apiService.fetchPortfolioData()`, menangani loading/error state serta mode demo |
| **Actions** | `toggleDarkMode()`, `initDarkMode()` | Sinkronisasi tema gelap/terang ke DOM `html.dark` dan `localStorage` |
| **Actions** | `resetFilters()` | Mengembalikan seluruh filter katalog proyek ke nilai default |
| **Actions** | `submitContactForm(payload)` | Mengirim payload pesan via HTTP POST dan memicu `ToastNotification` |

---

## 6. API Integration & Data

### 6.1 Tabel Endpoint (`src/services/apiService.js`)

| Operasi | Method & Endpoint | Timeout | Kegunaan |
| :--- | :--- | :---: | :--- |
| Sinkronisasi Data Portofolio | `GET https://jsonplaceholder.typicode.com/posts?_limit=6` | `6000 ms` | Memvalidasi request-response HTTP nyata, mengukur latency, dan menggabungkannya dengan dataset terkurasi 6 anggota & 6 proyek SI-23-02 |
| Pengiriman Form Kolaborasi | `POST https://jsonplaceholder.typicode.com/posts` | `6000 ms` | Mengirimkan data kolaborasi (`name`, `email`, `message`, `team`) dan menerima ID referensi respons (`HTTP 201 Created`) |

### 6.2 Contoh Request & Response Form Kontak

**Request (`POST /posts`):**
```json
{
  "title": "[SI-23-02 Collective] Pesan dari Budi Santoso",
  "body": "Halo Kelompok 2, kami tertarik berdiskusi mengenai proyek SIMBA Inventaris.",
  "email": "budi.santoso@kampus.ac.id",
  "senderName": "Budi Santoso",
  "team": "Kelompok 2 (SI-23-02)",
  "submittedAt": "2026-12-22T03:50:00.000Z"
}
```

**Response (`201 Created`):**
```json
{
  "ok": true,
  "id": 101,
  "status": 201,
  "receivedAt": "2026-12-22T03:50:00.000Z"
}
```

### 6.3 Penanganan Loading, Error & Fitur Demo Presentasi
- **Loading State:** Menampilkan 6 kartu `SkeletonCard` selama request berlangsung untuk mencegah *layout shift*.
- **Error Handling & Graceful Fallback:** Jika terjadi kegagalan koneksi atau mode simulasi error aktif, aplikasi menampilkan `ErrorState` dengan pesan yang jelas dan tombol **Coba Lagi** (`retry`).
- **Panel Demo Presentasi di Footer (`AppFooter.vue`):** Terdapat tombol kecil **"Simulasi Loading / Error API"** di sudut kanan bawah footer. Saat presentasi kelas, presenter dapat langsung memicu:
  1. *Simulasi Loading (`SkeletonCard`)* selama 3 detik.
  2. *Simulasi Error API (`ErrorState`)* untuk mendemonstrasikan tombol **Coba Lagi** tanpa mematikan koneksi internet.
  3. *Pulihkan Mode Normal* untuk kembali ke status `HTTP 200 OK`.

---

## 7. Testing & Hasil Pengujian

### 7.1 Strategi Pengujian
Pengujian otomatis dilakukan pada tingkat **Component Unit Test** dan **Store Logic Unit Test** menggunakan **Vitest** + **@vue/test-utils** dengan environment **jsdom**. Perintah eksekusi: `npm run test`.

### 7.2 Tabel Test Case & Hasil Aktual Vitest

*Eksekusi aktual: `vitest run` — **3 Test Files Passed (3/3), 13 Tests Passed (13/13)** dalam waktu **4.37s**.*

| ID | File Test | Skenario Pengujian (Test Case) | Hasil Aktual |
| :-: | :--- | :--- | :---: |
| TC-01 | `tests/MemberCard.spec.js` | Merender nama (`Muhammad Rayhan Garcia Lubis`), NIM (`102042300187`), role, dan jumlah proyek secara akurat | **PASS** |
| TC-02 | `tests/MemberCard.spec.js` | Merender seluruh skill badges milik anggota pada kontainer skill | **PASS** |
| TC-03 | `tests/MemberCard.spec.js` | Mengirimkan event `select` dengan payload data anggota saat kartu diklik | **PASS** |
| TC-04 | `tests/MemberCard.spec.js` | Memverifikasi seluruh 6 anggota Kelompok 2 ter-render dengan NIM valid | **PASS** |
| TC-05 | `tests/BaseButton.spec.js` | Merender slot teks dan menerapkan props `variant` (`outline`) serta `size` (`lg`) | **PASS** |
| TC-06 | `tests/BaseButton.spec.js` | Menonaktifkan tombol dan mencegah emit `click` saat `disabled=true` | **PASS** |
| TC-07 | `tests/BaseButton.spec.js` | Menampilkan spinner loading, `aria-busy="true"`, dan menonaktifkan klik saat `isLoading=true` | **PASS** |
| TC-08 | `tests/BaseButton.spec.js` | Mengirimkan event `click` ketika tombol dalam keadaan aktif | **PASS** |
| TC-09 | `tests/portfolioStore.spec.js` | Aksi `fetchPortfolioData` memuat 6 anggota, 6 proyek, dan status `synced` | **PASS** |
| TC-10 | `tests/portfolioStore.spec.js` | Penanganan `error state` ketika `fetchPortfolioData` gagal (HTTP 503) | **PASS** |
| TC-11 | `tests/portfolioStore.spec.js` | Getter `filteredProjects` menyaring berdasarkan kategori, `searchQuery` (tech stack), anggota, dan kasus kosong | **PASS** |
| TC-12 | `tests/portfolioStore.spec.js` | Aksi `resetFilters` mengembalikan semua state filter ke default | **PASS** |
| TC-13 | `tests/portfolioStore.spec.js` | Aksi `toggleDarkMode` menyimpan preferensi tema ke `localStorage` dan class `html.dark` | **PASS** |

---

## 8. Tim & Manajemen Tugas

### 8.1 Pembagian PIC (Person In Charge) 6 Anggota

| Anggota | NIM | Role | Deliverables & Tanggung Jawab Utama |
| :--- | :--- | :--- | :--- |
| **Farhan** | `102042300164` | Project Manager & Product Owner | Penyusunan `docs/PRD.md`, `docs/PITCH_DECK_OUTLINE.md`, manajemen sprint/backlog, validasi scope & acceptance criteria |
| **Muhammad Rayhan Garcia Lubis** | `102042300187` | UI/UX Designer & Design System Lead | Design system Tailwind (`tailwind.config.js`, `main.css`), Dark/Light Mode, layout responsif, audit Nielsen's Usability Heuristics |
| **Muhamad Fahry Ar Raafi** | `102042330159` | Lead Frontend Developer | Setup Vue 3 + Vite, seluruh reusable components (`BaseButton`, `SkillBadge`, `SkeletonCard`, `ErrorState`, `EmptyState`, `ToastNotification`) dan feature cards |
| **Yonatahan Hezron** | `102042300161` | Frontend Developer (Pages & Routing) | Implementasi `HomeView`, `MemberDetailView`, `ProjectDetailView`, `NotFoundView`, `AppNavbar`, `AppFooter`, routing dinamis, dan validasi Contact Form |
| **Muhammad Fathir Arhaj** | `102042300162` | API & State Management Engineer | Pinia store (`usePortfolioStore.js`), integrasi Axios (`apiService.js`), data modeling (`teamData.js`, `projectsData.js`), fitur Simulasi Loading/Error API |
| **Charles Prayoga Sanjaya** | `102042300166` | QA Engineer & DevOps | Suite unit test Vitest (`tests/*.spec.js`), verifikasi `npm run build`, pengecekan cross-viewport, Git branching & push ke GitHub |

### 8.2 Workflow Git & Manajemen Tugas (Kanban)
- **Papan Tugas (Kanban / Jira / GitHub Projects):** Kolom `Backlog` → `In Progress` → `Code Review / QA` → `Done`.
- **Strategi Branching Git:**
  - `main`: Branch stabil siap demo & produksi (terverifikasi `npm run test` dan `npm run build`).
  - `feat/<modul>`: Branch fitur per PIC (contoh: `feat/design-system`, `feat/core-components`, `feat/pinia-api`, `test/vitest-suite`).
- **Konvensi Commit:** Menggunakan *Conventional Commits* (`feat:`, `fix:`, `test:`, `docs:`, `chore:`) agar riwayat pengembangan mudah diaudit.
