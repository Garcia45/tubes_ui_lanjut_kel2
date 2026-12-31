# Pitch Deck Outline (Slide 1 – Slide 8)
## SI-23-02 Collective (Team 02) — Team Portfolio & Project Showcase

Dokumen ini berisi poin siap tempel untuk **PowerPoint / Canva / Google Slides**, lengkap dengan **Pembagian Presenter (6 Anggota Kelompok 2 — SI-23-02)**, **Speaker Notes**, dan **Skenario Live Demo**.

---

### Pembagian Presenter (Total Estimasi: 10–12 Menit)

| Slide | Judul Slide | Presenter (PIC) | NIM | Durasi |
| :-: | :--- | :--- | :--- | :-: |
| **Slide 1** | Cover & Project Overview | **Farhan** | `102042300164` | 1 menit |
| **Slide 2** | User Problem & Solusi | **Farhan** | `102042300164` | 1 menit |
| **Slide 3** | UI Design & Nielsen's Heuristics | **Muhammad Rayhan Garcia Lubis** | `102042300187` | 1.5 menit |
| **Slide 4** | Component Architecture (Vue 3) | **Muhamad Fahry Ar Raafi** | `102042330159` | 1.5 menit |
| **Slide 5** | User Flow, Pages & Interactions | **Yonathan Hezron** | `102042300161` | 1.5 menit |
| **Slide 6** | State Management (Pinia) & API Integration | **Muhammad Fathir Arhaj** | `102042300162` | 1.5 menit |
| **Slide 7** | Automated Testing (Vitest) & DevOps | **Charles Prayoga Sanjaya** | `102042300166` | 1.5 menit |
| **Slide 8** | Manajemen Tim, Demo Live & Penutup | **Farhan + Seluruh Tim** | Semua PIC | 2 menit |

---

## Slide 1 — Project Overview & Identitas Tim
**Judul Slide:** `SI-23-02 Collective (Team 02) — Team Portfolio & Project Showcase`
**Subjudul:** Platform Portofolio & Katalog Proyek Sistem Informasi Berbasis Vue 3

**Poin Isi Slide:**
- **Kelompok:** Kelompok 2 — Kelas SI-23-02 (S1 Sistem Informasi)
- **Tech Stack:** Vue 3 (`<script setup>`), Vite, Tailwind CSS, Pinia, Vue Router, Axios, Vitest, Laravel, SQLite
- **Anggota Tim (6 Orang):**
  1. Farhan (`102042300164`) — PM & Product Owner
  2. Muhammad Rayhan Garcia Lubis (`102042300187`) — UI/UX & Design System Lead
  3. Muhamad Fahry Ar Raafi (`102042330159`) — Lead Frontend Developer
  4. Yonathan Hezron (`102042300161`) — Frontend Developer (Pages & Routing)
  5. Muhammad Fathir Arhaj (`102042300162`) — API & State Management Engineer
  6. Charles Prayoga Sanjaya (`102042300166`) — QA Engineer & DevOps

> **Speaker Notes (Farhan):**
> "Selamat pagi/siang Bapak/Ibu Dosen dan teman-teman SI-23-02. Kami dari Kelompok 2 dengan brand **SI-23-02 Collective** mempersembahkan website Team Portfolio & Project Showcase berbasis Vue 3. Proyek ini dibangun secara kolaboratif oleh 6 anggota dengan pembagian peran layaknya tim engineering profesional."

---

## Slide 2 — User Problem & Solusi
**Judul Slide:** `Dari Profil Terpencar Menjadi Satu Showcase Interaktif`

**Poin Isi Slide (Layout 2 Kolom):**
- **Masalah (Problem):**
  - Profil keahlian & proyek 6 mahasiswa tersebar di CV, GitHub pribadi, dan slide terpisah.
  - Sulit mencari proyek berdasarkan kategori, tech stack, atau kontributor tertentu.
  - Portofolio statis minim feedback sistem (loading/error) dan belum teruji secara otomatis.
- **Solusi (SI-23-02 Collective):**
  - Direktori terpusat 6 anggota + halaman detail profil (`/member/:id`).
  - Katalog 15 proyek nyata dengan pencarian langsung, filter kategori, dan filter per anggota.
  - Setiap proyek digambarkan lewat alur sistemnya sendiri.
  - Daftar kontak enam anggota dan Dark/Light Mode.

> **Speaker Notes (Farhan):**
> "Masalah utama yang kami temukan adalah sulitnya mempresentasikan profil dan rekam jejak karya seluruh anggota tim dalam satu tempat yang mudah dijelajahi. Karena itu, kami membangun SI-23-02 Collective yang menyatukan profil 6 anggota dan 15 proyek yang benar-benar kami kerjakan."

---

## Slide 3 — UI Design & Prinsip Usability (Nielsen's Heuristics)
**Judul Slide:** `Design System Modern & Penerapan Nielsen's Usability Heuristics`

**Poin Isi Slide:**
- **Ide Desain:** Beranda dibuka seperti layar pilih karakter di game. Tiap anggota punya warna sendiri yang tua dan senada: biru, maroon, dan satu merah bata.
- **Visual & Responsivitas:** Dasar abu kebiruan, font `Sofia Sans`, tampilan menyesuaikan Desktop/Tablet/Mobile, dan **Dark/Light Mode** persisten (`localStorage`).
- **4 Pilar Utama Nielsen's Heuristics yang Diterapkan:**
  - **Visibility of System Status:** `SkeletonCard`, status API di footer, dan `ToastNotification`.
  - **User Control & Freedom:** "Lihat semua anggota", Reset Filter, breadcrumb, dan pengalih tema.
  - **Error Prevention & Recovery:** Filter dipilih dari daftar, `ErrorState` + tombol **Coba Lagi**, serta halaman 404.
  - **Consistency & Standards:** Komponen standar (`BaseButton`, `ProjectRow`, `SocialLink`) dan kontras teks yang terjaga di dua mode.

> **Speaker Notes (Muhammad Rayhan Garcia Lubis):**
> "Dari sisi desain antarmuka, kami tidak hanya mengejar estetika, tetapi juga kegunaan berbasis Nielsen's Usability Heuristics. Pengguna selalu tahu status sistem, mulai dari loading skeleton hingga notifikasi toast, dan selalu punya jalan kembali saat terjadi error atau pencarian tidak menemukan hasil."

---

## Slide 4 — Component Architecture (Vue 3 Modular)
**Judul Slide:** `Arsitektur Komponen Reusable & Terstruktur`

**Poin Isi Slide:**
- **Pendekatan:** Vue 3 Composition API (`<script setup>`) dengan pemisahan `common/`, `features/`, dan `layout/`.
- **8 Common Components:**
  - `BaseButton` (`variant`, `isLoading`, `disabled`)
  - `FlowDiagram` (gambar alur sistem: `stairs`, `line`, `box`, `split`)
  - `MemberFigure` (foto atau siluet) & `SocialLink` (tautan kontak berlogo)
  - `SkeletonCard` (placeholder untuk anggota, baris proyek, dan halaman)
  - `ErrorState` (`@retry`) & `EmptyState` (`@reset`)
  - `ToastNotification` (feedback sukses/error/info)
- **5 Feature Components:** `MemberCard`, `MemberPicker`, `ProjectRow`, `ProjectCard`, dan `ProjectFilterBar`.

> **Speaker Notes (Muhamad Fahry Ar Raafi):**
> "Untuk menjaga kode tetap bersih dan mudah dirawat oleh 6 orang secara paralel, saya membangun fondasi komponen reusable. Contohnya `BaseButton` yang menangani seluruh variasi tombol dan state loading secara terpusat, serta `MemberCard` dan `ProjectCard` yang hanya menerima props bersih sehingga mudah diuji."

---

## Slide 5 — User Flow, Routing & Interaksi Halaman
**Judul Slide:** `Navigasi Dinamis & Pengalaman Eksplorasi End-to-End`

**Poin Isi Slide:**
- **Struktur Route (`vue-router`):**
  - `/` (`HomeView`) — 6 Anggota, Proyek pilihan, Tentang situs, Kontak
  - `/proyek` (`ProjectsView`) — Katalog proyek dengan pencarian dan filter
  - `/member/:id` (`MemberDetailView`) — Profil lengkap, kontribusi & proyek anggota terkait
  - `/project/:id` (`ProjectDetailView`) — Ringkasan, peran, masalah, solusi, fitur, alur sistem & kontributor yang bisa diklik
  - `/:pathMatch(.*)*` (`NotFoundView`) — Halaman 404 ramah pengguna
- **Interaksi Unggulan:** Pilih anggota langsung di Beranda (`/?anggota=id`, bisa dibagikan sebagai tautan), perpindahan halaman yang halus, dan cross-linking antara profil anggota ↔ detail proyek.
- *(Tempelkan diagram Mermaid User Flow dari `docs/PRD.md` Bab 5 pada sisi kanan slide).*

> **Speaker Notes (Yonathan Hezron):**
> "Pada sisi halaman dan routing, pengguna dapat berpindah mulus dari beranda ke detail masing-masing anggota maupun proyek. Menariknya, di halaman detail proyek setiap kontributor Kelompok 2 bisa langsung diklik menuju profilnya, begitu pula sebaliknya—menciptakan alur eksplorasi dua arah yang intuitif."

---

## Slide 6 — State Management (Pinia) & Integrasi API
**Judul Slide:** `Pinia Store Terpusat & Layer Service Axios`

**Poin Isi Slide:**
- **Pinia Store (`usePortfolioStore.js`):**
  - **State:** `members`, `projects`, `selectedCategory`, `selectedMemberId`, `searchQuery`, `isLoading`, `error`, `apiMeta`, `isDarkMode`, `toast`.
  - **Getters:** `filteredProjects` (kombinasi search + kategori + anggota), `getMemberById`, `getProjectsByMemberId`.
  - **Actions:** `fetchPortfolioData()`, `toggleDarkMode()`, `resetFilters()`, `showToast()`.
- **API Service (`apiService.js`):**
  - Axios terhubung ke REST API Laravel buatan sendiri (`GET`, `POST`, `PUT`, `DELETE` di `/api/projects`) yang menyimpan data di SQLite. Batas waktunya 10 detik; kalau API mati, data bawaan tetap tampil.
  - **Fitur Khusus Presentasi:** Toggle *"Simulasi Loading / Error API"* di sudut footer untuk demo live `SkeletonCard` dan `ErrorState`.

> **Speaker Notes (Muhammad Fathir Arhaj):**
> "Seluruh data dan status antarmuka dikelola secara terpusat di Pinia. Untuk integrasi API, kami membuat REST API sendiri dengan Laravel dan SQLite. Axios memanggil API itu, dan request-nya bisa dilihat di Network tab, lengkap dengan simulasi Loading dan Error di footer untuk kebutuhan demonstrasi hari ini."

---

## Slide 7 — Automated Testing (Vitest) & Build Verification
**Judul Slide:** `Kualitas Terjamin: 153/153 Tes Otomatis Lulus`

**Poin Isi Slide:**
- **Stack Pengujian:** `Vitest` + `@vue/test-utils` + `jsdom` untuk frontend, dan `PHPUnit` untuk API (`php artisan test`).
- **Hasil Pengujian Aktual:**
  - `frontend/tests/BaseButton.spec.js` — **4/4** (variant, disabled, spinner loading, klik).
  - `frontend/tests/BackButton.spec.js` — **2/2** (kembali ke halaman sebelumnya, atau ke halaman induk).
  - `frontend/tests/data.spec.js` — **30/30** (ID, tautan, foto, dan isi setiap proyek).
  - `frontend/tests/MemberCard.spec.js` — **9/9** (nama, foto, pilihan anggota, keyboard).
  - `frontend/tests/portfolioStore.spec.js` — **10/10** (fetch API, tampil tanpa menunggu API, error state, simulasi bertumpuk, filter, reset, Dark Mode).
  - `frontend/tests/motion.spec.js` — **3/3** (perpindahan halaman dan *reduced motion*).
  - `frontend/tests/scroll.spec.js` — **4/4** (posisi halaman tetap saat refresh).
  - `frontend/tests/views.spec.js` — **51/51** (Beranda, pencarian, detail setiap proyek, kontak, 404).
  - `frontend/tests/apiService.spec.js` — **11/11** (permintaan ke API, data cadangan, pesan error).
  - `frontend/tests/crud.spec.js` — **13/13** (tambah, ubah, hapus, reset, dan kegagalan menyimpan).
  - `backend/tests/Feature/PortfolioApiTest.php` — **16/16** (semua endpoint, NIM, PIN, dan isian yang salah).
- **Total:** **11 file tes, 153 tes lulus (100%)** & `npm run build` sukses tanpa error.
- *(Jalankan `npm run test` dan `php artisan test` sebelum presentasi, karena jumlah tes bertambah tiap ada proyek baru.)*

> **Speaker Notes (Charles Prayoga Sanjaya):**
> "Sebagai QA & DevOps, saya memastikan setiap komponen kritis dan logika state Pinia teruji secara otomatis menggunakan Vitest, dan API-nya menggunakan PHPUnit. Hasil eksekusi terakhir menunjukkan 153 dari 153 tes lulus, dan production build Vite berjalan bersih tanpa error sebelum kami push ke GitHub."

---

## Slide 8 — Kolaborasi Tim, Live Demo & Penutup
**Judul Slide:** `Workflow Kolaborasi & Skenario Demo Live`

**Poin Isi Slide:**
- **Kolaborasi 6 PIC:** Pembagian tugas jelas (PM, UI/UX, Core Frontend, Pages/Routing, Pinia/API, QA/DevOps) dengan Kanban & Git workflow.
- **Checklist Live Demo (90 Detik):**
  1. Toggle **Dark/Light Mode** & tunjukkan persistensi setelah refresh.
  2. Di Beranda, klik satu anggota → tunjukkan peran dan proyeknya, lalu arahkan kursor ke baris proyek.
  3. Klik **Lihat Profil Lengkap** (`/member/fahry`) → buka salah satu proyek → klik nama kontributornya untuk kembali ke profil.
  4. Buka `/proyek` → cari `"Laravel"`, filter kategori, filter per anggota → ketik kata acak untuk tunjukkan `EmptyState` + **Reset Filter**.
  5. Klik **"Simulasi Loading / Error API"** di sudut footer → tunjukkan `SkeletonCard` & `ErrorState` + tombol **Coba Lagi**.
- **Repository:** `https://github.com/Garcia45/tubes_ui_lanjut_kel2`

> **Speaker Notes (Farhan & Seluruh Tim):**
> "Sekarang izinkan kami melakukan demonstrasi singkat selama 90 detik untuk memperlihatkan seluruh fitur secara langsung—mulai dari Dark Mode, pilihan anggota, halaman detail, pencarian proyek, hingga simulasi Loading & Error API. Terima kasih, kami buka sesi tanya jawab!"
