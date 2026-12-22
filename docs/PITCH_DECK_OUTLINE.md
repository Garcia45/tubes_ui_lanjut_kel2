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
| **Slide 5** | User Flow, Pages & Interactions | **Yonatahan Hezron** | `102042300161` | 1.5 menit |
| **Slide 6** | State Management (Pinia) & API Integration | **Muhammad Fathir Arhaj** | `102042300162` | 1.5 menit |
| **Slide 7** | Automated Testing (Vitest) & DevOps | **Charles Prayoga Sanjaya** | `102042300166` | 1.5 menit |
| **Slide 8** | Manajemen Tim, Demo Live & Penutup | **Farhan + Seluruh Tim** | Semua PIC | 2 menit |

---

## Slide 1 — Project Overview & Identitas Tim
**Judul Slide:** `SI-23-02 Collective (Team 02) — Team Portfolio & Project Showcase`
**Subjudul:** Platform Portofolio & Katalog Proyek Sistem Informasi Berbasis Vue 3

**Poin Isi Slide:**
- **Kelompok:** Kelompok 2 — Kelas SI-23-02 (S1 Sistem Informasi)
- **Tech Stack:** Vue 3 (`<script setup>`), Vite, Tailwind CSS, Pinia, Vue Router, Axios, Vitest
- **Anggota Tim (6 Orang):**
  1. Farhan (`102042300164`) — PM & Product Owner
  2. Muhammad Rayhan Garcia Lubis (`102042300187`) — UI/UX & Design System Lead
  3. Muhamad Fahry Ar Raafi (`102042330159`) — Lead Frontend Developer
  4. Yonatahan Hezron (`102042300161`) — Frontend Developer (Pages & Routing)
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
  - Katalog 6 proyek Sistem Informasi lengkap dengan pencarian real-time, filter kategori, dan filter per anggota.
  - Form kolaborasi bervalidasi real-time, Dark/Light Mode, dan siap didemonstrasikan secara live.

> **Speaker Notes (Farhan):**
> "Masalah utama yang kami temukan adalah sulitnya mempresentasikan profil dan rekam jejak karya seluruh anggota tim dalam satu tempat yang mudah dijelajahi. Karena itu, kami membangun SI-23-02 Collective yang menyatukan profil 6 anggota dan 6 proyek nyata bertema Sistem Informasi."

---

## Slide 3 — UI Design & Prinsip Usability (Nielsen's Heuristics)
**Judul Slide:** `Design System Modern & Penerapan Nielsen's Usability Heuristics`

**Poin Isi Slide:**
- **Visual & Responsivitas:** Grid responsif Desktop/Tablet/Mobile, font `Plus Jakarta Sans` + `JetBrains Mono`, dan **Dark/Light Mode** persisten (`localStorage`).
- **4 Pilar Utama Nielsen's Heuristics yang Diterapkan:**
  - **Visibility of System Status:** `SkeletonCard`, badge status API, tombol loading spinner, dan `ToastNotification`.
  - **User Control & Freedom:** Tombol Reset Filter, Breadcrumb, tombol Kembali, dan toggle tema.
  - **Error Prevention & Recovery:** Validasi real-time pada form kontak, `ErrorState` + tombol **Coba Lagi**, serta halaman 404.
  - **Consistency & Standards:** Komponen standar (`BaseButton`, `SkillBadge`) dan kontras aksesibel.

> **Speaker Notes (Muhammad Rayhan Garcia Lubis):**
> "Dari sisi desain antarmuka, kami tidak hanya mengejar estetika, tetapi juga kegunaan berbasis Nielsen's Usability Heuristics. Pengguna selalu tahu status sistem—mulai dari loading skeleton hingga notifikasi toast—serta terlindungi dari kesalahan input melalui validasi formulir real-time."

---

## Slide 4 — Component Architecture (Vue 3 Modular)
**Judul Slide:** `Arsitektur Komponen Reusable & Terstruktur`

**Poin Isi Slide:**
- **Pendekatan:** Vue 3 Composition API (`<script setup>`) dengan pemisahan `common/`, `features/`, dan `layout/`.
- **6 Reusable Common Components:**
  - `BaseButton` (`variant`, `size`, `isLoading`, `disabled`)
  - `SkillBadge` (`label`, `variant`)
  - `SkeletonCard` (animasi shimmer untuk member & project)
  - `ErrorState` (`@retry`) & `EmptyState` (`@reset`)
  - `ToastNotification` (feedback sukses/error/info)
- **3 Feature Components:** `MemberCard`, `ProjectCard`, dan `ProjectFilterBar`.

> **Speaker Notes (Muhamad Fahry Ar Raafi):**
> "Untuk menjaga kode tetap bersih dan mudah dirawat oleh 6 orang secara paralel, saya membangun fondasi komponen reusable. Contohnya `BaseButton` yang menangani seluruh variasi tombol dan state loading secara terpusat, serta `MemberCard` dan `ProjectCard` yang hanya menerima props bersih sehingga mudah diuji."

---

## Slide 5 — User Flow, Routing & Interaksi Halaman
**Judul Slide:** `Navigasi Dinamis & Pengalaman Eksplorasi End-to-End`

**Poin Isi Slide:**
- **Struktur Route (`vue-router`):**
  - `/` (`HomeView`) — Hero, About, 6 Anggota, Katalog Proyek, Contact Form
  - `/member/:id` (`MemberDetailView`) — Profil lengkap, kontribusi & proyek anggota terkait
  - `/project/:id` (`ProjectDetailView`) — Masalah, solusi, fitur, tech stack & kontributor klik-able
  - `/:pathMatch(.*)*` (`NotFoundView`) — Halaman 404 ramah pengguna
- **Interaksi Unggulan:** Sticky navbar dengan active route indicator, smooth scroll antar section, validasi real-time form kontak, dan cross-linking antara profil anggota ↔ detail proyek.
- *(Tempelkan diagram Mermaid User Flow dari `docs/PRD.md` Bab 5 pada sisi kanan slide).*

> **Speaker Notes (Yonatahan Hezron):**
> "Pada sisi halaman dan routing, pengguna dapat berpindah mulus dari beranda ke detail masing-masing anggota maupun proyek. Menariknya, di halaman detail proyek setiap kontributor Kelompok 2 bisa langsung diklik menuju profilnya, begitu pula sebaliknya—menciptakan alur eksplorasi dua arah yang intuitif."

---

## Slide 6 — State Management (Pinia) & Integrasi API
**Judul Slide:** `Pinia Store Terpusat & Layer Service Axios`

**Poin Isi Slide:**
- **Pinia Store (`usePortfolioStore.js`):**
  - **State:** `members`, `projects`, `selectedCategory`, `selectedMemberId`, `searchQuery`, `isLoading`, `error`, `isDarkMode`, `toast`.
  - **Getters:** `filteredProjects` (kombinasi search + kategori + anggota), `getMemberById`, `getProjectsByMemberId`.
  - **Actions:** `fetchPortfolioData()`, `toggleDarkMode()`, `resetFilters()`, `submitContactForm()`.
- **API Service (`apiService.js`):**
  - Axios client terhubung ke JSONPlaceholder Public API (`GET /posts?_limit=6` & `POST /posts`) dengan timeout 6 detik dan fallback terstruktur.
  - **Fitur Khusus Presentasi:** Toggle *"Simulasi Loading / Error API"* di sudut footer untuk demo live `SkeletonCard` dan `ErrorState`.

> **Speaker Notes (Muhammad Fathir Arhaj):**
> "Seluruh data dan status antarmuka dikelola secara terpusat di Pinia. Untuk integrasi API, kami menggunakan Axios ke public endpoint agar request-response HTTP benar-benar terjadi dan terlihat di Network tab, lengkap dengan simulasi Loading dan Error di footer untuk kebutuhan demonstrasi hari ini."

---

## Slide 7 — Automated Testing (Vitest) & Build Verification
**Judul Slide:** `Kualitas Terjamin: 13/13 Automated Unit Tests PASS`

**Poin Isi Slide:**
- **Stack Pengujian:** `Vitest` + `@vue/test-utils` + `jsdom` (`npm run test`).
- **Hasil Pengujian Aktual:**
  - `tests/MemberCard.spec.js` — **4/4 PASS** (rendering nama, NIM, role, skill badges, emit klik).
  - `tests/BaseButton.spec.js` — **4/4 PASS** (props variant, size, disabled, isLoading spinner).
  - `tests/portfolioStore.spec.js` — **5/5 PASS** (fetch API, error state, filter search/kategori/anggota, resetFilters, Dark Mode localStorage).
- **Total:** **3 Test Files Passed · 13 Tests Passed (100%)** & `npm run build` sukses tanpa error.

> **Speaker Notes (Charles Prayoga Sanjaya):**
> "Sebagai QA & DevOps, saya memastikan setiap komponen kritis dan logika state Pinia teruji secara otomatis menggunakan Vitest. Hasil eksekusi terakhir menunjukkan 13 dari 13 test case berstatus PASS 100%, dan production build Vite berjalan bersih tanpa error sebelum kami push ke GitHub."

---

## Slide 8 — Kolaborasi Tim, Live Demo & Penutup
**Judul Slide:** `Workflow Kolaborasi & Skenario Demo Live`

**Poin Isi Slide:**
- **Kolaborasi 6 PIC:** Pembagian tugas jelas (PM, UI/UX, Core Frontend, Pages/Routing, Pinia/API, QA/DevOps) dengan Kanban & Git workflow.
- **Checklist Live Demo (90 Detik):**
  1. Toggle **Dark/Light Mode** & tunjukkan persistensi setelah refresh.
  2. Filter katalog proyek (cari `"Pinia"`, filter kategori, filter per anggota → coba kata acak untuk tunjukkan `EmptyState` + **Reset Filter**).
  3. Buka `/member/rayhan` lalu klik proyek ke `/project/si2302-collective-web`.
  4. Klik **"Simulasi Loading / Error API"** di sudut footer → tunjukkan `SkeletonCard` & `ErrorState` + tombol **Coba Lagi**.
  5. Kirim pesan di **Contact Form** → tunjukkan validasi real-time & `ToastNotification`.
- **Repository:** `https://github.com/Garcia45/tubes_ui_lanjut_kel2`

> **Speaker Notes (Farhan & Seluruh Tim):**
> "Sekarang izinkan kami melakukan demonstrasi singkat selama 90 detik untuk memperlihatkan seluruh fitur secara langsung—mulai dari Dark Mode, multi-filter, halaman detail, simulasi Loading & Error API, hingga form kolaborasi. Terima kasih, kami buka sesi tanya jawab!"
