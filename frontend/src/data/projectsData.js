export const PROJECT_CATEGORIES = ['Semua', 'Web App', 'UI/UX', 'Mobile', 'Game', 'Data']

/**
 * Daftar proyek Kelompok 2 (SI-23-02).
 * Setiap anggota menambahkan proyek nyata mereka dengan mencantumkan ID anggota di `memberIds`.
 * Satu ID berarti proyek pribadi dan memakai warna anggota itu. Lebih dari satu ID berarti
 * proyek kelompok, yang memakai warna netral dan tidak dianggap milik satu orang.
 * Proyek pribadi yang paling atas di antara milik seorang anggota tampil di Beranda.
 *
 * `flow` menggambar cara kerja proyek. Pilih bentuk yang sesuai prosesnya:
 *   'stairs' untuk tahapan, 'line' untuk serah terima, 'box' untuk yang berjalan sendiri atau
 *   offline, dan 'split' untuk satu sumber (`source`) ke beberapa tujuan (`steps`).
 * `contributions` berisi peran dan tugas tiap anggota di proyek itu.
 * `problem`, `solution`, `demoUrl`, dan `repoUrl` boleh kosong; bagiannya tidak ditampilkan.
 */
export const TEAM_PROJECTS = [
  {
    id: 'hrms-antara',
    title: 'HRMS Antara — Human Resource Management System',
    category: 'Web App',
    status: 'HRIS Platform',
    summary:
      'Sistem Manajemen SDM terintegrasi untuk pengelolaan data pegawai, rotasi departemen, pemantauan kontrak, rekrutmen pelamar, serta ekspor laporan Excel dengan keamanan 2FA dan enkripsi NIP.',
    problem:
      'Pengelolaan data pegawai, pemantauan masa kontrak yang mendekati tenggat, dan pelacakan tahapan rekrutmen membutuhkan sistem terpusat yang aman terhadap data sensitif sekaligus mampu menyajikan peringatan dini bagi admin HR.',
    solution:
      'Membangun aplikasi HRMS berbasis PHP PDO & MySQL yang dilengkapi autentikasi Two-Factor (2FA), enkripsi nilai NIP, proteksi CSRF, dashboard agregasi pegawai & rekrutmen, notifikasi kontrak kritis, serta ekspor laporan Excel via PhpSpreadsheet.',
    techStack: ['PHP', 'PDO MySQL', 'PhpSpreadsheet', '2FA Auth', 'JavaScript'],
    memberIds: ['rayhan'],
    features: [
      'Dashboard agregasi metrik pegawai (aktif, nonaktif, rekrutmen baru, departemen, jabatan, dan riwayat rotasi).',
      'Modul rekrutmen end-to-end mencakup lowongan, kuota, seleksi administrasi, tes, interview, hingga offering.',
      'Sistem notifikasi otomatis untuk kontrak berakhir/kritis, jadwal interview mendatang, dan pelamar baru.',
      'Keamanan berlapis menggunakan Two-Factor Authentication (2FA), enkripsi NIP, CSRF helper, serta ekspor Excel.'
    ],
    flow: {
      shape: 'stairs',
      steps: ['Lowongan', 'Administrasi', 'Tes', 'Interview', 'Offering']
    },
    contributions: {
      rayhan: {
        role: 'Full-Stack Web Developer',
        tasks: [
          'Mengembangkan modul kepegawaian (mutasi, promosi, riwayat karir, autocomplete AJAX) dan portal rekrutmen lengkap dari lowongan, jadwal interview, multi-pewawancara, scoring, hingga konversi pegawai.',
          'Membangun sistem notifikasi in-app, pusat monitoring kontrak pegawai, dan pengiriman email notifikasi pelamar berbasis SMTP.',
          'Menerapkan keamanan Two-Factor Authentication (2FA), RBAC, CAPTCHA, audit trail & activity logging, serta proteksi folder upload dan session cookie.',
          'Mengimplementasikan ekspor laporan Excel resmi LKBN Antara dengan PhpSpreadsheet serta pembaruan UI dashboard dan dark mode.'
        ]
      }
    },
    demoUrl: '',
    repoUrl: 'https://github.com/Garcia45/Hrms-antara'
  },
  {
    id: '774-hub',
    title: '774 HUB — Web Ordering, POS & RFM Promotion Engine',
    category: 'Web App',
    status: 'Proyek Capstone',
    summary:
      'Sistem pemesanan mandiri QR meja, Point of Sale (POS) kasir, Kitchen Display System (KDS), invoice digital, program loyalitas poin, dan mesin promosi perilaku berbasis segmentasi analitik RFM (Recency, Frequency, Monetary).',
    problem:
      'Operasional pemesanan, kasir, dapur, pencatatan loyalitas, dan promosi pelanggan sering berjalan di sistem terpisah sehingga memicu rekonsiliasi manual, antrean dapur lambat, serta promo yang tidak tepat sasaran.',
    solution:
      'Membangun sistem terpusat berkonsep Transaction as the Hub menggunakan Laravel 12, Vue 3, Livewire, dan Tailwind CSS v4 yang menghubungkan QR meja pelanggan, pembayaran Tunai/QRIS, KDS real-time, invoice PDF/Email, loyalitas poin, serta segmentasi RFM 90 hari.',
    techStack: ['Laravel 12', 'Vue 3', 'Tailwind CSS v4', 'Livewire', 'Chart.js', 'DomPDF', 'Docker'],
    memberIds: ['rayhan'],
    features: [
      'Pemesanan mandiri lewat QR meja dengan nomor meja terisi otomatis serta pembayaran Tunai di Kasir dan QRIS Digital.',
      'Kasir POS terintegrasi dengan editor item pesanan belum dibayar, pencarian member, dan cetak struk termal fisik.',
      'Kitchen Display System (KDS) real-time yang otomatis menampilkan antrean dapur setelah status transaksi Dibayar.',
      'Invoice digital HTML + lampiran PDF otomatis lewat Email/WhatsApp dengan mekanisme retry.',
      'Program loyalitas poin reward dan Behavioral Promotion Engine berbasis segmentasi analitik RFM 90 hari.',
      'Laporan penjualan & KPI pendapatan operasional dengan kontrol akses 6 peran (RBAC).'
    ],
    flow: {
      shape: 'stairs',
      steps: ['QR Meja', 'Bayar POS/QRIS', 'Dapur KDS', 'Invoice & Poin', 'Promo RFM']
    },
    contributions: {
      rayhan: {
        role: 'Full-Stack Developer & Maintainer, proyek capstone',
        tasks: [
          'Membangun fitur POS kasir termasuk cetak struk termal fisik, editor item pesanan belum dibayar, pencarian member, dan perbaikan QA pada alur POS & KDS.',
          'Mengembangkan invoice digital HTML Mailable dengan lampiran PDF melalui Gmail SMTP serta meningkatkan deliverability email.',
          'Mengimplementasikan pintasan penukaran poin loyalitas saat checkout, kompresi foto menu, dan penyesuaian hak akses RBAC.',
          'Menangani integrasi pull request tim serta perbaikan error simulasi QRIS pada deployment container.'
        ]
      }
    },
    demoUrl: '',
    repoUrl: 'https://github.com/Capstone-35/Capstone-035'
  },
  {
    id: 'e-simpati',
    title: 'E-SIMPATI — Sistem Informasi Manajemen Pendidikan & Bantuan Terintegrasi',
    category: 'Web App',
    status: 'Web Platform',
    summary:
      'Platform web yang menghubungkan donatur dengan siswa kurang mampu melalui sekolah-sekolah terdaftar, dibangun menggunakan Laravel 11, React, Inertia.js, dan Tailwind CSS.',
    problem:
      'Penyaluran bantuan pendidikan kepada siswa yang membutuhkan sering terkendala transparansi, verifikasi data penerima, serta belum tersedianya jembatan digital yang terstruktur antara donatur dan sekolah.',
    solution:
      'Mengembangkan platform web terpadu berbasis Laravel 11 dan React (Inertia.js) dengan autentikasi Laravel Sanctum + Google OAuth (Socialite), pengelolaan tabel data menggunakan TanStack Table v8, dan alur distribusi bantuan berbasis sekolah terdaftar.',
    techStack: ['Laravel 11', 'React', 'Inertia.js', 'Tailwind CSS', 'MySQL', 'TanStack Table'],
    memberIds: ['rayhan'],
    features: [
      'Menghubungkan donatur langsung dengan siswa penerima bantuan melalui verifikasi sekolah terdaftar.',
      'Antarmuka SPA modern dengan React + Inertia.js dan styling Tailwind CSS.',
      'Pengelolaan tabel data terstruktur dengan fitur sorting & filtering menggunakan TanStack Table v8.',
      'Sistem autentikasi aman memakai Laravel Sanctum serta dukungan login Google OAuth (Socialite).'
    ],
    flow: {
      shape: 'line',
      steps: ['Donatur', 'Sekolah', 'Siswa']
    },
    contributions: {
      rayhan: {
        role: 'Frontend Developer, proyek tim',
        tasks: [
          'Membangun tampilan halaman pihak sekolah (Dashboard, Tambah Siswa, dan Edit Siswa) menggunakan React, Inertia.js, dan Tailwind CSS.',
          'Menyelaraskan antarmuka pengelolaan data siswa dengan alur autentikasi dan tabel interaktif pada platform.'
        ]
      }
    },
    demoUrl: '',
    repoUrl: 'https://github.com/Garcia45/E-SIMPATI'
  },
  {
    id: 'buku-tamu-digital',
    title: 'Buku Tamu Digital — Aplikasi Android Offline-First',
    category: 'Mobile',
    status: 'Android App',
    summary:
      'Aplikasi Android offline-first berbahasa Kotlin dengan Room Persistence Library (SQLite) yang menggantikan buku tamu kertas bagi resepsionis dan staf kantor dengan isolasi data privat per pengguna.',
    problem:
      'Buku tamu kertas konvensional sering sulit dibaca, waktu kunjungan tidak tercatat konsisten, menyulitkan rekapitulasi harian, serta rentan hilang atau diakses oleh pihak lain.',
    solution:
      'Membangun aplikasi Android native berbasis Kotlin dengan database lokal Room (SQLite) sehingga berjalan penuh tanpa internet, mencatat timestamp kunjungan otomatis, menyediakan rekap harian, dan mengisolasi data tamu berdasarkan relasi user_id.',
    techStack: ['Kotlin', 'Android', 'Room (SQLite)', 'Gradle', 'PHP'],
    memberIds: ['rayhan'],
    features: [
      'Pencatatan, daftar, pengubahan, dan penghapusan data tamu kunjungan secara terstruktur (CRUD).',
      'Arsitektur offline-first menggunakan Room Persistence Library (SQLite) tanpa ketergantungan koneksi internet.',
      'Timestamp kunjungan otomatis serta rekapitulasi jumlah tamu harian secara instan.',
      'Isolasi privasi data antar pengguna melalui relasi foreign key user_id.'
    ],
    flow: {
      shape: 'box',
      steps: ['Tamu dicatat', 'Tersimpan di HP', 'Rekap harian']
    },
    contributions: {
      rayhan: {
        role: 'Android & Backend Developer, proyek tim',
        tasks: [
          'Membangun MVP aplikasi Android Buku Tamu Digital berbahasa Kotlin dengan penyimpanan lokal Room (SQLite).',
          'Memperbaiki dukungan edge-to-edge window insets Android 15 dan menyempurnakan komposisi tata letak mobile.',
          'Mengembangkan backend PHP REST API serta mengintegrasikannya dengan aplikasi Android.'
        ]
      }
    },
    demoUrl: '',
    repoUrl: 'https://github.com/Garcia45/BukuTamuDigital'
  },
  {
    id: 'sigap',
    title: 'SIGAP — Sarana Informasi Gerakan Aktivitas Pendampingan',
    category: 'Web App',
    status: 'Parent Site',
    summary:
      'Portal orang tua dan pendampingan literasi anak jenjang Sekolah Dasar yang menghubungkan Admin Sekolah, Wali Kelas, Orang Tua, dan Kepala Sekolah, lengkap dengan manajemen nilai/KKM, jurnal membaca, rekomendasi literasi adaptif, dan dasbor monitoring eksekutif.',
    problem:
      'Informasi pengumuman sekolah, capaian nilai terhadap KKM, catatan guru, dan aktivitas pendampingan membaca di rumah sering tersebar di berbagai saluran sehingga orang tua maupun sekolah kesulitan memantau perkembangan literasi anak secara runtut.',
    solution:
      'Membangun portal web universal dengan pemisahan Backend Express.js/Prisma/MySQL dan Frontend Next.js 15/React 19/Tailwind CSS v4, dilengkapi mesin rekomendasi literasi berbasis aturan (usia, kelas, KKM) yang terintegrasi Open Library & Project Gutenberg serta keamanan sesi cookie HttpOnly HMAC-SHA256 dan RBAC 4 peran.',
    techStack: ['Next.js 15', 'React 19', 'TypeScript', 'Tailwind CSS v4', 'Express.js', 'Prisma', 'MySQL', 'Recharts'],
    memberIds: ['farhan'],
    features: [
      'Manajemen data induk sekolah universal: profil sekolah, tahun ajaran dengan salin struktur kelas/mapel, akun 4 peran, dan dukungan lebih dari satu anak per akun orang tua.',
      'Pengelolaan mata pelajaran, standar KKM per mapel, input nilai tugas/ujian, serta catatan personal wali kelas untuk orang tua.',
      'Mesin rekomendasi literasi adaptif (Penguatan Dasar < KKM, Pengayaan Prestasi ≥ KKM, Literasi Harian) terintegrasi Open Library & Project Gutenberg.',
      'Jurnal pendampingan membaca di rumah dengan verifikasi wali kelas, umpan balik, dan lencana apresiasi.',
      'Info sekolah, kalender akademik, agenda kelas, serta dasbor monitoring eksekutif dengan grafik perbandingan kelas dan tren 6 minggu.',
      'Keamanan autentikasi bcryptjs, sesi cookie HttpOnly bertanda tangan HMAC-SHA256, dan pembatasan akses RBAC 4 peran.'
    ],
    flow: {
      shape: 'stairs',
      steps: ['Input Nilai & KKM', 'Rekomendasi Bacaan', 'Jurnal Orang Tua', 'Apresiasi Guru', 'Monitoring Sekolah']
    },
    contributions: {
      farhan: {
        role: 'Full-Stack Web Developer & Product Manager, Individual Project',
        tasks: [
          'Merancang arsitektur terpisah Backend (Express.js, Prisma, MySQL) dan Frontend (Next.js 15, React 19, Tailwind CSS v4 dengan token OKLCH).',
          'Mengembangkan mesin rekomendasi literasi berbasis aturan (usia, kelas, KKM) serta integrasi API literatur Open Library dan Project Gutenberg.',
          'Membangun kontrol akses RBAC 4 peran (Admin Sekolah, Wali Kelas, Orang Tua, Kepala Sekolah), autentikasi bcryptjs, dan sesi cookie HttpOnly HMAC-SHA256.',
          'Menyusun modul nilai/KKM, jurnal pendampingan, katalog literasi, info sekolah, dan dasbor monitoring eksekutif dengan Recharts.'
        ]
      }
    },
    demoUrl: '',
    repoUrl: 'https://github.com/HansMain/SIGAP'
  },
  {
    id: 'uyuy-jastip',
    title: 'Uyuy Jastip — Sistem Informasi Pre-Order Parfum',
    category: 'Web App',
    status: 'Team Project',
    summary:
      'Platform web pengelolaan pre-order (PO) jasa titip parfum berbasis Laravel 12 dengan pemisahan peran Customer, Admin, dan Owner, verifikasi pembayaran BCA Merchant, analitik eksekutif, serta log audit sistem.',
    problem:
      'Pengelolaan pre-order parfum dengan sekitar 200 pelanggan per minggu yang sebelumnya tersebar di WhatsApp, Instagram, TikTok, dan Threads membuat pesanan rawan terlewat, bukti transfer sulit dilacak, dan rekap pengadaan ke vendor memakan waktu.',
    solution:
      'Membangun sistem informasi pre-order terintegrasi berbasis Laravel 12, Blade, Bootstrap 5, dan MySQL dengan kontrol akses RBAC 3 peran, penyimpanan privat bukti pembayaran, pelacakan status 5 tahap, rekap kebutuhan botol ekspor CSV, serta dashboard analitik Owner.',
    techStack: ['Laravel 12', 'PHP', 'Blade', 'Bootstrap 5', 'MySQL', 'Vite', 'GSAP', 'PHPUnit'],
    memberIds: ['farhan'],
    features: [
      'Katalog parfum dengan varian ukuran (35, 60, 100 ml), detail aroma (top, middle, base notes), dan jadwal periode PO aktif.',
      'Checkout pre-order dengan unggah bukti transfer BCA Merchant ke penyimpanan privat dan verifikasi manual Admin.',
      'Pelacakan 5 tahapan status pesanan (Menunggu Pembayaran sampai Selesai) beserta pengajuan pembatalan.',
      'Dashboard analitik Owner (omzet terverifikasi, tren per periode PO, top 5 parfum terlaris), direktori pelanggan, dan log audit aktivitas.',
      'Rekapitulasi dan ekspor CSV kebutuhan botol per varian untuk pengadaan langsung ke vendor In Parfume.',
      'Kontrol akses 3 peran (Customer, Admin, Owner) dengan isolasi data pelanggan dan pengujian otomatis PHPUnit.'
    ],
    flow: {
      shape: 'stairs',
      steps: ['Pilih Parfum', 'Checkout PO', 'Verifikasi BCA', 'Rekap Vendor', 'Selesai']
    },
    contributions: {
      farhan: {
        role: 'Full-Stack & UX Developer, Team Project',
        tasks: [
          'Membangun dashboard analitik Owner, fitur audit log sistem (/owner/aktivitas), manajemen pelanggan, dan halaman profil pelanggan.',
          'Menyempurnakan alur storefront (katalog, detail produk, keranjang, pesanan, pagination, dan rekap vendor) beserta halaman error editorial (403, 404, 500).',
          'Melakukan hardening kontras antarmuka dan responsivitas lintas perangkat pada sistem desain Editorial Stone v2.',
          'Menulis pengujian otomatis fitur UX dan responsivitas dengan PHPUnit.'
        ]
      }
    },
    demoUrl: '',
    repoUrl: 'https://github.com/arilaso123/Capstone'
  },
  {
    id: 'gatherly',
    title: 'Gatherly — Aplikasi Katalog & Manajemen Acara',
    category: 'Web App',
    status: 'Web Platform',
    summary:
      'Aplikasi web katalog acara, pendaftaran peserta dengan tiket digital otomatis, serta dasbor manajemen panitia berbasis Vue 3 (Composition API), Vue Router, dan integrasi REST API asinkron (MockAPI).',
    problem:
      'Penelusuran informasi acara, pendaftaran peserta dengan kuota terbatas, hingga pengelolaan daftar acara oleh panitia membutuhkan antarmuka web yang terstruktur, responsif terhadap kondisi jaringan, dan memisahkan alur publik dengan panel penyelenggara.',
    solution:
      'Membangun SPA berbasis Vue 3 dan Vite dengan arsitektur multi-layout (publik dan organizer dashboard), composable state terpusat, validasi formulir real-time, penerbitan kode tiket digital unik (GTH-xxxx), serta penanganan 4 kondisi UI (Loading Skeleton, Error, Empty, Data) terhadap REST API.',
    techStack: ['Vue 3', 'Vite', 'Vue Router', 'Pinia', 'JavaScript', 'REST API (MockAPI)'],
    memberIds: ['farhan'],
    features: [
      'Katalog acara publik dengan pencarian, filter kategori, animasi Skeleton Shimmer, tombol muat ulang, dan penanganan status error jaringan.',
      'Formulir pendaftaran peserta dengan validasi real-time per kolom, pengecekan kuota, dan penerbitan Tiket Digital berkode booking unik (GTH-xxxx).',
      'Halaman Tiket Saya untuk meninjau daftar acara yang diikuti, membuka kembali tiket digital, dan membatalkan pendaftaran.',
      'Dasbor Panitia (Organizer) dengan statistik ringkas, pembuatan acara baru (POST), penandaan acara selesai (PUT), dan penghapusan acara (DELETE) beserta cascading delete tiket.'
    ],
    flow: {
      shape: 'stairs',
      steps: ['Cari Acara', 'Daftar Peserta', 'Tiket Digital', 'Kelola Panitia']
    },
    contributions: {
      farhan: {
        role: 'Frontend Developer, Individual Project',
        tasks: [
          'Merancang arsitektur aplikasi Vue 3 bertahap dari Modul 1 sampai Modul 6 mencakup multi-layout routing dan sistem tata letak grid 12 kolom.',
          'Membangun komponen reusable (AppButton, AppCard, AppModal, EventCard) dan composable useEvents untuk sinkronisasi state dengan localStorage serta REST API.',
          'Mengimplementasikan alur pendaftaran peserta, penerbitan tiket digital, dasbor manajemen panitia CRUD, dan 4 kondisi UI asinkron.'
        ]
      }
    },
    demoUrl: '',
    repoUrl: 'https://github.com/HansMain/FARHAN_102042300164_UILANJUT'
  },
  {
    id: 'digital-guestbook',
    title: 'Digital Guestbook — Aplikasi Pencatatan Kunjungan Android',
    category: 'Mobile',
    status: 'Android App',
    summary:
      'Aplikasi Android native offline-first berbasis Kotlin dan Room Database (SQLite) untuk registrasi akun, pencatatan kunjungan tamu (CRUD), pencarian real-time, rekap harian, serta isolasi data antar pengguna.',
    problem:
      'Pencatatan tamu secara manual di buku kertas rawan rusak atau hilang, menyulitkan pencarian riwayat kunjungan secara cepat, serta menghambat rekapitulasi jumlah tamu harian.',
    solution:
      'Membangun aplikasi Android native berbahasa Kotlin dengan penyimpanan lokal Room (SQLite), Kotlin Coroutines, ViewBinding, dan SessionManager berbasis SharedPreferences sehingga seluruh pencatatan berjalan penuh secara offline dengan isolasi data per akun.',
    techStack: ['Kotlin', 'Android', 'Room (SQLite)', 'Coroutines', 'Material Components', 'ViewBinding'],
    memberIds: ['farhan'],
    features: [
      'Autentikasi multi-user (Register & Login) dengan validasi username unik, auto-login via SharedPreferences, dan konfirmasi logout.',
      'Dashboard rekapitulasi jumlah tamu hari ini, total keseluruhan tamu, dan pengelompokan kunjungan per tanggal berformat lokal Indonesia.',
      'CRUD data tamu (nama, alamat/instansi, keperluan) dengan pencatatan timestamp otomatis dan daftar RecyclerView terurut terbaru.',
      'Pencarian real-time menggunakan TextWatcher berdasarkan nama, alamat, maupun keperluan tamu.',
      'Isolasi data penuh antar akun melalui relasi Foreign Key user_id dengan ON DELETE CASCADE.'
    ],
    flow: {
      shape: 'box',
      steps: ['Login Akun', 'Catat & Cari Tamu', 'Rekap Harian Offline']
    },
    contributions: {
      farhan: {
        role: 'Native Android Developer, Individual Project',
        tasks: [
          'Merancang skema database lokal Room (user_164 dan guest_164 berelasi Foreign Key) beserta DAO query CRUD, pencarian, dan rekap harian.',
          'Membangun 5 layar Activity (Login, Register, Dashboard, GuestList, GuestForm) menggunakan Kotlin, ViewBinding, RecyclerView, dan Material Components.',
          'Mengimplementasikan pengelolaan sesi auto-login dengan SharedPreferences, format tanggal lokal Indonesia, dan operasi asinkron dengan Kotlin Coroutines.'
        ]
      }
    },
    demoUrl: '',
    repoUrl: 'https://github.com/HansMain/BukuTamuDigital_164'
  },
  {
    id: 'e-simpati-ppl',
    title: 'E-SIMPATI — Sistem Informasi Manajemen Pendataan & Transparansi',
    category: 'Web App',
    status: 'Team Project',
    summary:
      'Platform web donasi pendidikan yang menghubungkan donatur, sekolah terdaftar, dan admin dengan pemisahan backend Laravel 11 (Sanctum, Google OAuth, Midtrans) dan frontend React 19 SPA untuk transparansi penyaluran bantuan siswa.',
    problem:
      'Penyaluran bantuan pendidikan kepada siswa membutuhkan transparansi status donasi, verifikasi pendaftaran sekolah oleh admin, serta mekanisme penguncian donasi agar bantuan tidak tumpang tindih.',
    solution:
      'Membangun platform donasi pendidikan berarsitektur terpisah menggunakan Laravel 11 (Sanctum, Socialite, Midtrans, Inertia.js) dan React 19 SPA (React Router v7, Tailwind CSS v4, Recharts) dengan RBAC 3 peran (Admin, Sekolah, Donatur), persetujuan sekolah, dan pembayaran terintegrasi.',
    techStack: ['Laravel 11', 'React 19', 'Tailwind CSS v4', 'Inertia.js', 'Midtrans', 'Sanctum', 'Recharts'],
    memberIds: ['farhan'],
    features: [
      'Hak akses 3 peran (Admin, Sekolah, Donatur) dengan autentikasi session cookie Laravel Sanctum dan Google OAuth (Socialite).',
      'Panel Admin untuk dashboard statistik total donasi tersalurkan, persetujuan pendaftaran sekolah (pending/disetujui/ditolak), serta aktivasi dan penonaktifan akun pengguna.',
      'Alur donasi siswa dengan mekanisme penguncian 30 menit, pembayaran Midtrans, detail donasi, dan riwayat donasi lengkap bagi donatur.',
      'Pemisahan arsitektur Backend Laravel 11 (REST API & Inertia) dan Frontend React 19 SPA dengan visualisasi data Recharts.'
    ],
    flow: {
      shape: 'stairs',
      steps: ['Daftar Sekolah', 'Verifikasi Admin', 'Pilih Siswa', 'Donasi Midtrans', 'Pantau Statistik']
    },
    contributions: {
      farhan: {
        role: 'Frontend Developer, Team Project',
        tasks: [
          'Membangun antarmuka seluruh halaman sisi Admin (Dashboard, Manajemen Akun, dan Persetujuan Pendaftaran Sekolah).',
          'Menyelaraskan tata letak, navigasi, dan konsistensi tampilan halaman Admin dengan alur API backend Laravel.'
        ]
      }
    },
    demoUrl: '',
    repoUrl: 'https://github.com/KELOMPOK-PPL-E/E-SIMPATI'
  },
  {
    id: 'lichick-preorder',
    title: 'LiChick by LUCUIH — Platform Pre-Order Kuliner',
    category: 'Web App',
    status: 'Proyek kelompok',
    summary:
      'Website pre-order kuliner Friesmoy & Macmoy berbasis Next.js App Router + TypeScript + Tailwind CSS v4 dengan pencatatan otomatis ke Google Sheets, bukti QRIS ke Google Drive, dan konfirmasi WhatsApp.',
    problem:
      'Pengelolaan pre-order kuliner dengan kuota terbatas melalui chat manual rawan salah hitung stok, bukti transfer QRIS mudah tercecer, dan pembeli kesulitan memantau status pesanan secara langsung.',
    solution:
      'Merancang web pre-order tanpa server backend terpisah menggunakan Next.js App Router, TypeScript, dan Google Apps Script yang menyinkronkan pesanan ke Google Sheets, menyimpan bukti bayar QRIS ke Google Drive, serta mengarahkan struk konfirmasi ke WhatsApp Admin.',
    techStack: ['Next.js', 'TypeScript', 'Tailwind CSS v4', 'Google Sheets API', 'Vercel'],
    memberIds: ['farhan', 'rayhan', 'fahry', 'yonathan', 'fathir'],
    features: [
      'Menu Highlight Stage interaktif untuk 4 varian menu (Friesmoy & Macmoy varian Gerah & Original).',
      'Drawer keranjang belanja dengan pelacakan kuota porsi global secara real-time.',
      'Alur pembayaran QRIS terintegrasi unggah bukti transfer otomatis tersimpan ke Google Drive.',
      'Pencatatan pesanan otomatis ke Google Sheets serta konfirmasi struk langsung ke WhatsApp Admin.',
      'Pelacakan status pesanan untuk pembeli, dari verifikasi pembayaran sampai selesai.',
      'Dashboard admin dengan mode kasir, rekap dapur, dan ekspor Excel.'
    ],
    flow: {
      shape: 'split',
      source: 'Pesanan',
      steps: ['Google Sheets', 'Google Drive', 'WhatsApp']
    },
    contributions: {
      farhan: {
        role: 'Data & Quality Assurance, Team Project',
        tasks: [
          'Menyusun data pesanan yang perlu dicatat.',
          'Menentukan tahapan status pesanan, dari verifikasi pembayaran sampai selesai.',
          'Menguji alur pemesanan, unggah bukti QRIS, dan konfirmasi WhatsApp.'
        ]
      },
      rayhan: {
        role: 'Web Developer, proyek kelompok',
        tasks: [
          'Membangun versi awal website pre-order.',
          'Mengarahkan alur pemesanan langsung ke WhatsApp.',
          'Menentukan tipografi untuk versi awal website.'
        ]
      },
      fahry: {
        role: 'Full-Stack Web Developer, proyek kelompok',
        tasks: [
          'Membangun ulang aplikasi dari Laravel ke Next.js, TypeScript, dan Tailwind CSS.',
          'Mengintegrasikan Google Sheets dan Google Drive untuk pesanan dan bukti pembayaran QRIS.',
          'Mengembangkan dashboard admin, pelacakan pesanan, dan keamanan aplikasi.'
        ]
      },
      yonathan: {
        role: 'Content & User Flow, proyek kelompok',
        tasks: [
          'Menyusun nama, deskripsi, dan kategori menu.',
          'Meninjau alur pembeli dari memilih menu sampai melacak pesanan.',
          'Memeriksa kejelasan teks dan petunjuk di halaman pemesanan.'
        ]
      },
      fathir: {
        role: 'Product Planner, proyek kelompok',
        tasks: [
          'Menyusun kebutuhan pembeli dan admin untuk alur pre-order.',
          'Merencanakan kuota porsi dan jadwal pengambilan pesanan.',
          'Menentukan prioritas fitur untuk pembeli dan admin.'
        ]
      }
    },
    demoUrl: 'https://lichick.vercel.app/',
    repoUrl: 'https://github.com/Garcia45/lichick'
  },
  {
    id: 'apple-inspired-design',
    title: 'Apple-Inspired Design — Agent Skill untuk Desain Antarmuka',
    category: 'UI/UX',
    status: 'Agent Skill',
    summary:
      'Skill untuk agen AI yang membantu merancang, meninjau, dan membangun antarmuka web dan mobile yang terinspirasi gaya Apple, dengan warna merek pengguna sendiri. Proyek ini tidak berafiliasi dengan Apple.',
    techStack: ['Agent Skills', 'Python', 'Markdown', 'Design Tokens'],
    memberIds: ['fahry'],
    features: [
      'Formulir awal tentang produk, warna, dan suasana sebelum desain dimulai.',
      'Pembuat palet dari satu warna untuk CSS, Tailwind, SwiftUI, Compose, dan Flutter.',
      'Penyesuaian kontras warna untuk mode terang dan gelap.',
      'Panduan tipografi, tata letak, gerakan, aksesibilitas, dan daftar periksa.'
    ],
    flow: {
      shape: 'line',
      steps: ['Formulir', 'Palet', 'Desain', 'Tinjauan']
    },
    contributions: {
      fahry: {
        role: 'Creator & Maintainer, proyek individu',
        tasks: [
          'Menyusun panduan desain untuk iOS, Android, web, dashboard, dan materi promosi.',
          'Membuat pembuat palet dan pemeriksa token dengan Python.',
          'Merilis versi 2.0 dengan formulir awal dan kebebasan warna.'
        ]
      }
    },
    demoUrl: '',
    repoUrl: 'https://github.com/raafisupremacy/apple-inspired-design-skill'
  },
  {
    id: 'traffic-performance',
    title: 'Traffic Performance — KPI Web Dashboard',
    category: 'Data',
    status: 'Web Dashboard',
    summary:
      'Dashboard interaktif full-stack untuk memantau performa trafik bulanan dan pencapaian KPI lintas proyek, segmen, layanan, dan kategori, dengan data yang ditarik otomatis dari Google Sheets.',
    techStack: ['Next.js', 'TypeScript', 'Laravel', 'PHP', 'REST API', 'Google Sheets'],
    memberIds: ['fahry'],
    features: [
      'Analisis Year-to-Date (YTD) dan Month-over-Month (MoM).',
      'Perankingan proyek, filter interaktif, pencarian, sorting, dan pagination.',
      'Sinkronisasi otomatis tiap 60 detik, dengan refresh manual.'
    ],
    flow: {
      shape: 'line',
      steps: ['Google Sheets', 'Laravel API', 'Dashboard']
    },
    contributions: {
      fahry: {
        role: 'Full-Stack Web Developer, proyek individu',
        tasks: [
          'Membangun pipeline Laravel API untuk menarik, membersihkan, dan mengagregasi data Google Sheets.',
          'Mengimplementasikan analisis YTD dan MoM, perankingan proyek, filter, pencarian, dan caching.',
          'Menyiapkan penanganan error dan pengujian backend API.'
        ]
      }
    },
    demoUrl: 'https://traffic-performance-web.vercel.app/',
    repoUrl: ''
  },
  {
    id: 'makeu',
    title: 'MakeU — Android Personal Finance Application',
    category: 'Mobile',
    status: 'Android App',
    summary:
      'Aplikasi keuangan pribadi native Android untuk mencatat transaksi lewat pindai struk, mengatur jatah bulanan per kategori, dan memantau kesehatan keuangan dalam satu skor.',
    techStack: ['Kotlin', 'Jetpack Compose', 'Material 3', 'MVVM', 'Room Database', 'DataStore', 'CameraX', 'ML Kit OCR', 'Biometric', 'GitHub Actions'],
    memberIds: ['fahry'],
    features: [
      'Pindai struk di perangkat untuk mengambil total belanja, lalu tinjau sebelum disimpan.',
      'Jatah bulanan per kategori, dengan saran jatah dari kebiasaan belanja.',
      'Skor kesehatan keuangan dari 0 sampai 100, lengkap dengan laporan jatah.',
      'Beberapa dompet, transfer saldo, dan target tabungan.',
      'Pengingat transaksi bulanan dan widget di layar utama.',
      'Kunci aplikasi dengan biometrik atau PIN perangkat, serta cadangan data terenkripsi.',
      'Ekspor riwayat ke Excel atau CSV, dan pilihan tema terang atau gelap.',
      'Semua data tersimpan di perangkat, tanpa akses internet.'
    ],
    flow: {
      shape: 'stairs',
      steps: ['Foto struk', 'Tinjau total', 'Catat transaksi', 'Skor keuangan']
    },
    contributions: {
      fahry: {
        role: 'Native Android Developer, proyek individu',
        tasks: [
          'Membangun aplikasi native dengan Kotlin, Jetpack Compose, Material 3, MVVM, Repository Pattern, dan Room Database.',
          'Mengintegrasikan CameraX dan ML Kit OCR untuk mengambil total belanja dari struk fisik.',
          'Merancang perhitungan jatah, saran jatah, dan skor kesehatan keuangan.',
          'Menerapkan kunci aplikasi, perlindungan layar, dan enkripsi AES-GCM untuk cadangan data.',
          'Menyiapkan unit test, tes antarmuka di emulator, Android lint, dan pemeriksaan otomatis dengan GitHub Actions.'
        ]
      }
    },
    demoUrl: '',
    repoUrl: ''
  },
  {
    id: 'itungin',
    title: 'Itungin — Mobile-First Split Bill Platform',
    category: 'Web App',
    status: 'Web Platform',
    summary:
      'Aplikasi web pembagian tagihan yang mengutamakan tampilan HP. Pengguna menghitung bersama tanpa login, cukup dengan kode sesi unik.',
    techStack: ['Next.js App Router', 'TypeScript', 'Prisma', 'PostgreSQL (Neon)', 'Tailwind CSS', 'Playwright'],
    memberIds: ['fahry'],
    features: [
      'Sesi yang bisa dibagikan tanpa login lewat kode unik.',
      'Unggah struk dan pembagian item dengan drag-and-drop atau ketukan.',
      'Pajak dan biaya layanan dihitung proporsional untuk tiap orang.',
      'Ekspor hasil hitungan sebagai gambar.'
    ],
    flow: {
      shape: 'line',
      steps: ['Kode sesi', 'Unggah struk', 'Bagi item', 'Hasil']
    },
    contributions: {
      fahry: {
        role: 'Full-Stack Developer, proyek individu',
        tasks: [
          'Merancang alur sesi tanpa login, unggah struk, manajemen partisipan, dan kalkulasi proporsional.',
          'Membangun aplikasi dengan Next.js App Router, Server Actions, Prisma ORM, dan PostgreSQL.',
          'Menguji alur dari awal sampai akhir dengan Playwright.'
        ]
      }
    },
    demoUrl: '',
    repoUrl: ''
  },
  {
    id: 'luxedrop',
    title: 'LuxeDrop — Equipment & Vehicle Rental Management System',
    category: 'Web App',
    status: 'Web Platform',
    summary:
      'Platform rental kendaraan dan manajemen peralatan berbasis web, dengan peta interaktif TomTom, pengelolaan inventaris, dan live chat real-time.',
    techStack: ['Laravel 11', 'React.js', 'Inertia.js', 'Tailwind CSS', 'TomTom Maps API', 'WebSocket', 'MySQL'],
    memberIds: ['fahry'],
    features: [
      'Manajemen inventaris dan alur booking.',
      'Titik jemput dan antar dipilih langsung di peta.',
      'Biaya pengantaran dan towing dihitung otomatis.',
      'Live chat antara pengguna dan administrator.'
    ],
    flow: {
      shape: 'stairs',
      steps: ['Pilih unit', 'Titik antar', 'Hitung biaya', 'Booking']
    },
    contributions: {
      fahry: {
        role: 'Full-Stack Developer, proyek individu',
        tasks: [
          'Merancang dan mengembangkan manajemen inventaris, alur booking, dan kalkulasi biaya pengantaran.',
          'Mengimplementasikan live chat real-time berbasis WebSocket.',
          'Mengintegrasikan TomTom Maps API untuk menentukan titik jemput dan antar.',
          'Menyusun Product Requirements Document (PRD) dan use case.'
        ]
      }
    },
    demoUrl: '',
    repoUrl: ''
  },
  {
    id: 'gaplek-pos-ronda',
    title: 'Gaplek Pos Ronda — Game Domino Multiplayer di Roblox',
    category: 'Game',
    status: 'Terbit di Roblox',
    summary:
      'Game domino gaplek untuk empat pemain dengan suasana pos ronda malam hari di kampung Indonesia, dimainkan dari sudut pandang orang pertama. Terbit di Roblox dengan nama Dominoes: Night Watch.',
    techStack: ['Roblox Studio', 'Luau', 'Rojo'],
    memberIds: ['fahry'],
    features: [
      'Mode 2 lawan 2 dan individu.',
      'Enam meja untuk bermain bersama teman, dengan bot untuk mengisi kursi kosong.',
      'Kartu 3D di atas meja, dengan tangan pemain yang terlihat bergerak.',
      'Misi harian, hadiah, dan papan juara mingguan.',
      'Kartu lawan tidak pernah dikirim ke perangkat pemain lain.'
    ],
    flow: {
      shape: 'line',
      steps: ['Duduk', 'Pilih mode', 'Main', 'Hasil']
    },
    contributions: {
      fahry: {
        role: 'Game Designer & Developer, proyek individu',
        tasks: [
          'Menyusun aturan permainan, perhitungan skor, dan perilaku bot.',
          'Mengembangkan permainan orang pertama dengan kartu 3D dan sinkronisasi antarpemain.',
          'Menguji logika permainan dengan lebih dari 600 tes otomatis dan simulasi 20.000 ronde.'
        ]
      }
    },
    demoUrl: 'https://www.roblox.com/games/119591022442209',
    repoUrl: ''
  },
  {
    id: 'ai-daily-journal',
    title: 'AI Daily Journal — AI-Powered Daily Journal Application',
    category: 'Web App',
    status: 'Proyek tim akademik',
    summary:
      'Aplikasi jurnal harian yang memakai Gemini API untuk menganalisis tulisan pengguna, lalu merekomendasikan musik dan film yang sesuai.',
    techStack: ['Laravel', 'React.js', 'Gemini API', 'MySQL', 'Clean Architecture'],
    memberIds: ['fahry'],
    features: [
      'Analisis sentimen pada entri jurnal.',
      'Rekomendasi musik dan film yang selaras dengan suasana jurnal.'
    ],
    flow: {
      shape: 'split',
      source: 'Jurnal',
      steps: ['Musik', 'Film']
    },
    contributions: {
      fahry: {
        role: 'Full-Stack Developer, proyek tim akademik',
        tasks: [
          'Mengembangkan aplikasi jurnal bersama tim dengan integrasi Gemini API.',
          'Mengimplementasikan sistem rekomendasi musik dan film.',
          'Menerapkan prinsip Clean Architecture pada backend.'
        ]
      }
    },
    demoUrl: '',
    repoUrl: ''
  },
  {
    id: 'e-commerce',
    title: 'E-Commerce Platform',
    category: 'Web App',
    status: 'Proyek tim akademik',
    summary:
      'Website e-commerce dengan akses terpisah untuk admin dan pengguna, manajemen katalog produk, serta alur transaksi yang terstruktur.',
    techStack: ['Laravel', 'React.js', 'MySQL', 'REST API', 'Git & GitHub'],
    memberIds: ['fahry'],
    features: [
      'Dashboard admin untuk mengelola inventaris.',
      'Toko dan checkout untuk pengguna.',
      'Hak akses berbeda untuk admin dan pengguna.'
    ],
    flow: {
      shape: 'line',
      steps: ['Admin', 'Katalog', 'Pembeli']
    },
    contributions: {
      fahry: {
        role: 'Full-Stack Developer, proyek tim akademik',
        tasks: [
          'Mengembangkan backend dan antarmuka dengan Laravel dan React.js.',
          'Membangun manajemen inventaris, hak akses ganda, dan keamanan data transaksi.',
          'Mengelola kolaborasi tim dengan Git dan GitHub.'
        ]
      }
    },
    demoUrl: '',
    repoUrl: ''
  },
  {
    id: 'hospital-appointment',
    title: 'Hospital Appointment System',
    category: 'Web App',
    status: 'Proyek tim akademik',
    summary:
      'Platform penjadwalan layanan kesehatan untuk booking janji temu dokter, dengan pengingat pasien yang terkirim otomatis.',
    techStack: ['Laravel', 'PHP', 'MySQL', 'REST API', 'Task Scheduling'],
    memberIds: ['fahry'],
    features: [
      'Booking janji temu dokter.',
      'Email pengingat otomatis sehari sebelum jadwal konsultasi.'
    ],
    flow: {
      shape: 'stairs',
      steps: ['Booking', 'Terjadwal', 'Email H-1', 'Konsultasi']
    },
    contributions: {
      fahry: {
        role: 'Backend & System Architect, proyek tim akademik',
        tasks: [
          'Merancang skema database (ERD) dan arsitektur backend dengan MySQL dan Laravel.',
          'Mengimplementasikan email pengingat otomatis dengan task scheduling.',
          'Membangun platform penjadwalan untuk alur dokter dan pasien.'
        ]
      }
    },
    demoUrl: '',
    repoUrl: ''
  },
  {
    id: 'lokerin',
    title: 'Lokerin — Platform Pencari Lowongan Kerja',
    category: 'Web App',
    status: 'Proyek tim, 6 orang',
    summary:
      'Website lowongan kerja berbasis Laravel yang mempertemukan pencari kerja dan perusahaan. Pencari kerja bisa mencari lowongan, melamar, dan memantau status lamarannya dalam satu tempat.',
    problem:
      'Pencari kerja perlu mencari lowongan, mengirim CV, dan menanyakan kabar lamaran lewat tempat yang berbeda-beda, sedangkan perusahaan harus menyortir pelamar secara manual.',
    solution:
      'Menyatukan pencarian lowongan, profil dan CV, lamaran, serta seleksi pelamar dalam satu website, dengan halaman terpisah untuk pencari kerja, perusahaan, dan admin.',
    techStack: ['Laravel', 'PHP', 'Blade', 'Tailwind CSS', 'PHPUnit', 'Selenium'],
    memberIds: ['fathir'],
    features: [
      'Pencarian lowongan berdasarkan kata kunci, lokasi, kategori, jenis kerja, dan rentang gaji.',
      'Profil pencari kerja berisi pendidikan, keahlian, pengalaman, dan CV.',
      'Status lamaran dari menunggu ditinjau, diproses, sampai lolos seleksi atau ditolak.',
      'Halaman perusahaan untuk mengelola lowongan dan meninjau pelamar.',
      'Halaman admin untuk memverifikasi perusahaan dan mengawasi lowongan.'
    ],
    flow: {
      shape: 'stairs',
      steps: ['Daftar', 'Cari lowongan', 'Kirim lamaran', 'Pantau status']
    },
    contributions: {
      fathir: {
        role: 'Authentication & QA Engineer, proyek tim',
        tasks: [
          'Mengembangkan pendaftaran akun dengan pilihan peran pencari kerja atau perusahaan.',
          'Membuat logout yang aman dan verifikasi Google reCAPTCHA untuk login dan pendaftaran.',
          'Menguji alur pendaftaran, login, dan logout dengan PHPUnit dan Selenium.',
          'Menggabungkan hasil kerja tim dan memperbaiki halaman yang bermasalah setelah digabung.'
        ]
      }
    },
    demoUrl: '',
    repoUrl: 'https://github.com/kelompok-f-si24/SI2402-KELF'
  },
  {
    id: 'campcer',
    title: 'Campcer — Sistem Pemesanan Camping Ground',
    category: 'Web App',
    status: 'Proyek pribadi',
    summary:
      'Aplikasi pemesanan camping ground berbasis web dengan autentikasi pengguna, dashboard admin, dan pengelolaan reservasi.',
    problem:
      'Pemesanan lapak camping, pengelolaan ketersediaan, dan pencatatan reservasi memerlukan satu sistem terpusat agar proses bagi pengguna dan admin berjalan lebih teratur.',
    solution:
      'Membangun aplikasi React/Vite dengan backend Node.js & Express serta database MySQL, dilengkapi autentikasi JWT, dashboard admin, dan alur reservasi.',
    techStack: ['React', 'Vite', 'TypeScript', 'Tailwind CSS', 'Node.js', 'Express', 'MySQL', 'JWT'],
    memberIds: ['charles'],
    features: [
      'Autentikasi pengguna dan admin dengan JSON Web Token.',
      'Dashboard admin untuk memantau serta mengelola data reservasi.',
      'Pengelolaan informasi dan ketersediaan camping ground.',
      'Antarmuka pemesanan berbasis React dan Tailwind CSS.',
      'Backend REST API dengan Express dan penyimpanan MySQL.'
    ],
    flow: {
      shape: 'stairs',
      steps: ['Pilih camping ground', 'Login', 'Buat reservasi', 'Kelola di dashboard']
    },
    contributions: {
      charles: {
        role: 'Full-Stack Web Developer',
        tasks: [
          'Mengembangkan aplikasi web Campcer beserta alur pemesanan camping ground.',
          'Menyusun antarmuka pengguna menggunakan React, Vite, dan Tailwind CSS.',
          'Mengimplementasikan autentikasi dan API backend untuk manajemen reservasi.',
          'Menghubungkan aplikasi dengan database MySQL dan dokumentasi konfigurasi proyek.'
        ]
      }
    },
    demoUrl: '',
    repoUrl: 'https://github.com/CharlesThegoodguy/Campcer'
  },
  {
    id: 'kosku',
    title: 'Kosku — Platform Pencarian dan Booking Kos',
    category: 'Web App',
    status: 'Proyek tim',
    summary:
      'Website berbasis Laravel untuk mencari dan memesan kos. Pencari kos bisa menyaring pilihan, menyimpan favorit, dan memesan kamar, sedangkan pemilik mengelola data kos dan pesanan yang masuk.',
    problem:
      'Informasi kos tersebar di banyak tempat, sehingga harga, fasilitas, dan lokasinya sulit dibandingkan sebelum memesan.',
    solution:
      'Mengumpulkan data kos dalam satu website dengan pencarian, favorit, dan booking, serta halaman terpisah untuk pencari kos, pemilik, dan admin.',
    techStack: ['Laravel', 'PHP', 'Blade', 'CSS'],
    memberIds: ['fathir'],
    features: [
      'Pencarian kos berdasarkan kata kunci, kota, kategori sewa, jenis kos, harga, dan fasilitas.',
      'Daftar kos favorit untuk pencari kos.',
      'Booking kos, riwayat pesanan, dan pembatalan.',
      'Halaman pemilik untuk mengelola data kos dan status booking.',
      'Halaman admin untuk mengelola akun pengguna.'
    ],
    flow: {
      shape: 'stairs',
      steps: ['Cari kos', 'Simpan favorit', 'Booking', 'Konfirmasi pemilik']
    },
    contributions: {
      fathir: {
        role: 'Web Developer, proyek tim',
        tasks: [
          'Mengembangkan pencarian kos dengan filter kota, kategori, jenis kos, harga, dan fasilitas.',
          'Membangun halaman daftar dan detail kos dengan Laravel dan Blade.',
          'Menghubungkan data kos dengan kota, kategori, dan fasilitas.'
        ]
      }
    },
    demoUrl: '',
    repoUrl: 'https://github.com/RefaD-ux/TUBESPAW05'
  },
  {
    id: 'unit-toko',
    title: 'Unit Toko — Platform Operasional Toko Koperasi',
    category: 'Web App',
    status: 'Proyek capstone, masih dikerjakan',
    summary:
      'Platform operasional toko koperasi untuk cabang BNI, dari katalog dan pesanan sampai pengiriman dan invoice.',
    problem:
      'Pemesanan toko koperasi tersebar di WhatsApp, telepon, dan berkas terpisah.',
    solution:
      'Menyatukan pemesanan, persetujuan, stok, dan penagihan dalam satu aplikasi. Setiap persetujuan dilakukan orang yang berbeda dari pengajunya. Demo yang bisa dibuka masih pratinjau tampilan.',
    techStack: ['C#', '.NET', 'Next.js', 'MongoDB'],
    memberIds: ['yonathan'],
    features: [
      'Katalog per kemasan, keranjang, dan pesanan cabang.',
      'Persetujuan, stok, dan pengadaan ke pemasok.',
      'Pengiriman dengan surat jalan dan bukti penerimaan.',
      'Invoice dan bukti pembayaran dengan bantuan OCR.'
    ],
    flow: {
      shape: 'line',
      steps: ['Pesanan cabang', 'Persetujuan', 'Pengiriman', 'Invoice']
    },
    contributions: {
      yonathan: {
        role: 'Full-Stack Web Developer',
        tasks: [
          'Mengembangkan tampilan dengan Next.js dan layanan dengan .NET dan MongoDB.',
          'Membangun alur pesanan, persetujuan, pengiriman, dan invoice.'
        ]
      }
    },
    demoUrl: 'https://unit-toko-bni.vercel.app',
    repoUrl: 'https://github.com/natannielz/Capstone'
  },
  {
    id: 'warehouse',
    title: 'WareHouse — Sistem Manajemen Gudang',
    category: 'Web App',
    status: 'Web Platform',
    summary:
      'Sistem manajemen gudang untuk Warung Pakpahan. Stok berubah otomatis setiap ada barang masuk atau keluar.',
    problem: '',
    solution:
      'Memindahkan aplikasi React yang terhubung ke API Laravel menjadi satu aplikasi Laravel dan Blade dengan tampilan yang sama, supaya cukup dijalankan dengan satu perintah.',
    techStack: ['Laravel', 'Blade', 'Alpine.js', 'Chart.js'],
    memberIds: ['yonathan'],
    features: [
      'Stok otomatis dari barang masuk dan keluar, dengan peringatan stok menipis.',
      'Recycle Bin untuk memulihkan produk yang dihapus.',
      'Laporan penjualan, inventori, dan keuntungan.',
      'Ekspor ke CSV, Excel, dan PDF.'
    ],
    flow: {
      shape: 'split',
      source: 'Stok',
      steps: ['Penjualan', 'Inventori', 'Keuntungan']
    },
    contributions: {
      yonathan: {
        role: 'Full-Stack Web Developer',
        tasks: [
          'Memindahkan aplikasi dari React dan API Laravel ke Laravel dan Blade.',
          'Membangun pencatatan stok, laporan, dan ekspor data.'
        ]
      }
    },
    demoUrl: '',
    repoUrl: 'https://github.com/natannielz/WareHouse_Website'
  },
  {
    id: 'bagipangan',
    title: 'BagiPangan — Penyaluran Makanan Berlebih',
    category: 'Web App',
    status: 'Prototipe',
    summary:
      'Platform yang menyalurkan makanan berlebih dari donatur ke penerima, supaya tidak terbuang.',
    problem: '',
    solution:
      'Donatur mengunggah makanan berlebih, admin memeriksanya sebelum tampil, lalu penerima mengklaim dan mengambilnya langsung. Foto bukti pengambilan menutup prosesnya.',
    techStack: ['Laravel', 'Alpine.js', 'Tailwind CSS'],
    memberIds: ['yonathan'],
    features: [
      'Tiga peran: donatur, penerima, dan admin.',
      'Pencarian donasi menurut kategori dan lokasi.',
      'Bukti pengambilan berupa foto.',
      'Catatan audit dan laporan untuk admin.'
    ],
    flow: {
      shape: 'stairs',
      steps: ['Donasi', 'Pemeriksaan', 'Klaim', 'Pengambilan']
    },
    contributions: {
      yonathan: {
        role: 'Full-Stack Web Developer',
        tasks: [
          'Membangun alur donasi, klaim, dan bukti pengambilan.',
          'Membuat halaman pemeriksaan, catatan audit, dan laporan admin.'
        ]
      }
    },
    demoUrl: '',
    repoUrl: 'https://github.com/natannielz/BagiPangan_Proto'
  },
  {
    id: 'infrastructure-builder',
    title: 'Infrastructure Builder — Kanvas Arsitektur Jaringan',
    category: 'Web App',
    status: 'Alat interaktif',
    summary:
      'Kanvas untuk menggambar arsitektur jaringan: seret komponennya, sambungkan, lalu lihat datanya mengalir.',
    problem: '',
    solution:
      'Menjelaskan apa yang terjadi di balik sebuah permintaan web. Komponen seperti DNS, firewall, load balancer, dan database punya penjelasan singkat, dan tersedia contoh siap pakai.',
    techStack: ['React', 'Tailwind CSS', 'Vite'],
    memberIds: ['yonathan'],
    features: [
      'Seret dan sambungkan komponen di kanvas.',
      'Animasi aliran data yang bisa dijeda dan diatur kecepatannya.',
      'Peta kecil, zoom, dan pintasan keyboard.',
      'Simpan sebagai PNG atau JSON.'
    ],
    flow: {
      shape: 'box',
      steps: ['Seret komponen', 'Sambungkan', 'Jalankan aliran', 'Simpan']
    },
    contributions: {
      yonathan: {
        role: 'Frontend Developer',
        tasks: [
          'Membangun kanvas interaktif dan animasi aliran data dengan React.',
          'Menyusun penjelasan komponen dan contoh arsitektur siap pakai.'
        ]
      }
    },
    demoUrl: '',
    repoUrl: 'https://github.com/natannielz/Network-Visual'
  },
  {
    id: 'weight-of-the-world',
    title: 'Weight of the World — Cerita Interaktif 3D',
    category: 'Web App',
    status: 'Web interaktif',
    summary:
      'Ulasan lagu NieR: Automata dalam bentuk cerita yang dibuka dengan gulir, lengkap dengan adegan 3D.',
    problem: '',
    solution:
      'Halaman dibuka seperti komputer tua yang sedang menyala. Setelah itu ulasannya muncul bagian demi bagian mengikuti gulir, dengan latar 3D yang ikut berubah.',
    techStack: ['React', 'React Three Fiber', 'Framer Motion'],
    memberIds: ['yonathan'],
    features: [
      'Pembuka bergaya terminal.',
      'Cerita yang dibagi menjadi beberapa adegan.',
      'Latar 3D dengan React Three Fiber.',
      'Pemutar musik di dalam halaman.'
    ],
    flow: {
      shape: 'line',
      steps: ['Pembuka terminal', 'Gulir cerita', 'Latar 3D berubah']
    },
    contributions: {
      yonathan: {
        role: 'Frontend Developer',
        tasks: [
          'Menyusun cerita dan animasi yang mengikuti gulir.',
          'Membangun adegan 3D dengan React Three Fiber.'
        ]
      }
    },
    demoUrl: '',
    repoUrl: 'https://github.com/natannielz/The-weight-of-the-world'
  }
]
