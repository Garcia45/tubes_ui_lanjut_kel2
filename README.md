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
- **6 Proyek Sistem Informasi** dengan **Search Bar**, **Filter Kategori** (`All`, `Web App`, `UI/UX`, `Mobile`, `Data`), **Filter per Anggota**, dan halaman detail proyek (`/project/:id`).
- **Contact / Collaboration Form** dengan validasi real-time, tombol loading, HTTP POST API, dan `ToastNotification`.
- **Panel Demo Presentasi di Footer** (*Simulasi Loading / Error API*) untuk mendemonstrasikan `SkeletonCard` dan `ErrorState` + tombol **Coba Lagi** secara langsung saat presentasi kelas.
- **Automated Unit Testing** menggunakan Vitest & Vue Test Utils (**13/13 PASS**).
- **Dokumentasi Pitch Deck Lengkap** di [`docs/PRD.md`](docs/PRD.md) dan [`docs/PITCH_DECK_OUTLINE.md`](docs/PITCH_DECK_OUTLINE.md).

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
