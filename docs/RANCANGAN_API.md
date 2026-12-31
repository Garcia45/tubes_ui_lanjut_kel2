# Rancangan: API Backend dengan Laravel dan SQLite

Status: sudah dibuat.

## Tujuan

Dosen akan meminta kelompok menjelaskan API-nya: bagaimana cara kerjanya dan dari mana datanya. Sekarang situs memanggil JSONPlaceholder, tetapi isinya tidak dipakai; data yang tampil berasal dari berkas di dalam frontend. Setelah perubahan ini, data anggota dan proyek diambil dari API Laravel buatan sendiri yang membaca SQLite.

**Termasuk:** API Laravel, database, CRUD proyek, frontend yang memakainya, tes, cara menjalankan, dan bahan penjelasan.

**Tidak termasuk:** deploy, akun dan login, serta mengubah profil anggota lewat web.

**Yang harus dihindari:** API yang sulit dijelaskan, dan pesan "berhasil" padahal data tidak tersimpan.

## Batasan

- Semuanya berjalan di laptop; tidak di-deploy.
- Laptop yang diperiksa memakai XAMPP dengan PHP 8.2.12, Composer, dan `pdo_sqlite`. Laravel 13 butuh PHP 8.3, jadi dipakai **Laravel 12**. Database memakai SQLite, satu berkas di `backend/database/database.sqlite`, jadi tidak ada server database yang harus dinyalakan.
- Database ada di tiap laptop. Proyek yang ditambah di satu laptop tidak muncul di laptop lain. Untuk presentasi, tentukan satu laptop.

## Pendekatan

| Pilihan | Pertimbangan |
| :--- | :--- |
| **Laravel + SQLite (dipilih)** | Framework backend yang disarankan anggota tim, dengan database sungguhan dan CRUD. Perlu menjalankan Laravel selain Vue. |
| Express di laptop | Satu bahasa dengan frontend dan lebih ringan, tetapi tidak dipilih. |
| Vercel Functions | Gugur karena situs tidak di-deploy. |

## Alur

```
Browser → Vue (localhost:5173) → Axios → /api/... → Laravel (localhost:8000) → SQLite
                                 ← JSON ←
```

Vite meneruskan `/api` ke `http://127.0.0.1:8000`, jadi frontend cukup memanggil `/api/projects` dan tidak perlu pengaturan CORS.

## Database

Berkas database dibuat di tiap laptop dan tidak masuk Git.

| Tabel | Isi |
| :--- | :--- |
| `members` | Data 6 anggota. ID-nya tetap `farhan`, `rayhan`, dan seterusnya. |
| `projects` | Data proyek. ID-nya tetap slug seperti `hrms-antara`, ditambah urutan tampil. |
| `member_project` | Penghubung anggota dan proyek, berisi peran, tugas, dan urutan anggota. |

Satu proyek bisa dikerjakan banyak anggota, dan satu anggota bisa punya banyak proyek (many-to-many). Daftar pendek seperti teknologi, fitur, keahlian, dan alur disimpan sebagai kolom JSON.

**Data awal:** skrip Node menyalin `teamData.js` dan `projectsData.js` menjadi JSON di `backend/database/data/`, lalu seeder Laravel memasukkannya ke SQLite. Setelah itu SQLite menjadi sumber data. Berkas JavaScript tetap dipakai sebagai data awal dan cadangan.

## Endpoint

| Method dan alamat | Fungsi | Verifikasi |
| :--- | :--- | :--- |
| `GET /api/members` | Semua anggota | - |
| `GET /api/projects` | Semua proyek | - |
| `GET /api/projects/{id}` | Satu proyek | - |
| `POST /api/projects` | Tambah proyek | NIM |
| `PUT /api/projects/{id}` | Ubah proyek | NIM |
| `DELETE /api/projects/{id}` | Hapus proyek | PIN |
| `POST /api/projects/reset` | Kembalikan ke data awal | PIN |

- Hasil: `{ "data": ... }`, dengan nama isian yang sama seperti di frontend (`techStack`, `memberIds`, dan seterusnya).
- Status: 200, 201 saat menambah, 403 kalau NIM atau PIN salah, 404 kalau tidak ada, dan 422 kalau isian tidak valid. Semua error berbentuk JSON.
- NIM dikirim lewat header `X-Member-Nim`, PIN lewat `X-Admin-Pin`. Keduanya diperiksa Laravel, bukan hanya oleh tampilan.
- PIN baru disimpan di `backend/.env` yang tidak masuk Git. PIN lama dihapus dari frontend.
- Ini cukup untuk demo di laptop. NIM tampil di situs, jadi bukan pengaman untuk situs yang di-deploy.

## Bagian backend

Semua ada di folder `backend/`:

- `routes/api.php`: daftar alamat API.
- `MemberController` dan `ProjectController`: menerima permintaan dan mengirim balasan.
- Form Request: memeriksa isian. Aturannya mengikuti `ProjectForm.vue`.
- API Resource: mengubah data database menjadi bentuk JSON untuk frontend.
- Model `Member` dan `Project`, migration, serta seeder.
- Middleware untuk memeriksa NIM dan PIN.

Menyimpan proyek beserta anggotanya, dan reset, dilakukan dalam satu transaksi supaya tidak tersimpan setengah.

## Perubahan frontend

- `apiService.js` memakai API Laravel, dengan batas waktu 10 detik. Rancangan awal memakai 3 detik, tetapi permintaan pertama bisa melewatinya saat Vite baru dijalankan. JSONPlaceholder dihapus.
- Data bawaan langsung tampil, lalu diganti data dari API.
- Kalau Laravel mati, situs tetap menampilkan data bawaan dan footer menulis `API: Data lokal`. Tambah, ubah, hapus, dan reset ditolak dengan pesan gagal, dan isian form tidak hilang.
- Proyek tidak lagi disimpan di `localStorage`. Perubahan lama di browser tidak dihapus, tetapi tidak dipakai lagi.
- Tampilan `/kelola` tetap sama. Simulasi loading dan error di footer juga tetap ada.

## Cara menjalankan

Sekali di awal, di `backend/`: `composer install`, siapkan `.env`, `php artisan key:generate`, dan `php artisan migrate --seed`.

Setiap kali dipakai: `php artisan serve` di `backend/`, dan `npm run dev` di `frontend/`.

## Pengujian

- Laravel: semua endpoint, NIM dan PIN salah, isian tidak valid, data tidak ada, dan reset. Memakai database sementara di memori supaya data asli tidak tersentuh.
- Frontend: data dari API, API mati, dan penyimpanan gagal. Tes CRUD yang memeriksa `localStorage` dan PIN lama disesuaikan.
- Dicoba langsung di browser: tambah, ubah, dan hapus proyek, lalu muat ulang halaman.
- Seluruh tes dan `npm run build` tetap lolos.

## Dokumen

README, PRD bagian API, `PITCH_DECK_OUTLINE.md`, `PANDUAN_BELAJAR.md`, dan kalimat JSONPlaceholder di `teamData.js` disesuaikan. Tanya jawab di bawah disalin ke `PANDUAN_BELAJAR.md`.

## Bahan penjelasan untuk dosen

Jawaban singkat untuk pertanyaan yang mungkin muncul.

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
