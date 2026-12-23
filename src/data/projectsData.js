export const PROJECT_CATEGORIES = ['All', 'Web App', 'UI/UX', 'Mobile', 'Data']

/**
 * Daftar proyek Kelompok 2 (SI-23-02).
 * Setiap anggota menambahkan proyek nyata mereka dengan mencantumkan ID anggota di `memberIds`.
 * ID pertama adalah pemiliknya dan menentukan warna proyek.
 *
 * `flow` menggambar cara kerja proyek. Pilih bentuk yang sesuai prosesnya:
 *   'stairs' untuk tahapan, 'line' untuk serah terima, 'box' untuk yang berjalan sendiri atau
 *   offline, dan 'split' untuk satu sumber (`source`) ke beberapa tujuan (`steps`).
 * `contributions` berisi peran dan tugas tiap anggota di proyek itu.
 */
export const TEAM_PROJECTS = [
  {
    id: 'hrms-antara',
    title: 'HRMS Antara — Human Resource Management System',
    category: 'Web App',
    year: '2026',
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
    metrics: [
      { label: 'Keamanan Akses', value: '2FA + CSRF' },
      { label: 'Ekspor Laporan', value: 'Excel (.xlsx)' },
      { label: 'Modul Inti', value: 'Pegawai & Rekrutmen' }
    ],
    flow: {
      shape: 'stairs',
      steps: ['Lowongan', 'Administrasi', 'Tes', 'Interview', 'Offering']
    },
    contributions: {
      rayhan: { role: '', tasks: [] }
    },
    demoUrl: '',
    repoUrl: 'https://github.com/Garcia45/Hrms-antara'
  },
  {
    id: 'e-simpati',
    title: 'E-SIMPATI — Sistem Informasi Manajemen Pendidikan & Bantuan Terintegrasi',
    category: 'Web App',
    year: '2026',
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
    metrics: [
      { label: 'Backend', value: 'Laravel 11' },
      { label: 'Frontend', value: 'React + Inertia' },
      { label: 'Autentikasi', value: 'Sanctum & OAuth' }
    ],
    flow: {
      shape: 'line',
      steps: ['Donatur', 'Sekolah', 'Siswa']
    },
    contributions: {
      rayhan: { role: '', tasks: [] }
    },
    demoUrl: '',
    repoUrl: 'https://github.com/Garcia45/E-SIMPATI'
  },
  {
    id: 'buku-tamu-digital',
    title: 'Buku Tamu Digital — Aplikasi Android Offline-First',
    category: 'Mobile',
    year: '2026',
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
    metrics: [
      { label: 'Platform', value: 'Android Native' },
      { label: 'Mode Operasi', value: 'Offline-First' },
      { label: 'Database Lokal', value: 'Room SQLite' }
    ],
    flow: {
      shape: 'box',
      steps: ['Tamu dicatat', 'Tersimpan di HP', 'Rekap harian']
    },
    contributions: {
      rayhan: { role: '', tasks: [] }
    },
    demoUrl: '',
    repoUrl: 'https://github.com/Garcia45/BukuTamuDigital'
  },
  {
    id: 'lichick-preorder',
    title: 'LiChick by LUCUIH — Platform Pre-Order Kuliner',
    category: 'Web App',
    year: '2026',
    status: 'Pre-Order Web',
    summary:
      'Website pre-order kuliner Friesmoy & Macmoy berbasis Next.js App Router + TypeScript + Tailwind CSS v4 dengan pencatatan otomatis ke Google Sheets, bukti QRIS ke Google Drive, dan konfirmasi WhatsApp.',
    problem:
      'Pengelolaan pre-order kuliner dengan kuota terbatas melalui chat manual rawan salah hitung stok, bukti transfer QRIS mudah tercecer, dan pembeli kesulitan memantau status pesanan secara langsung.',
    solution:
      'Merancang web pre-order tanpa server backend terpisah menggunakan Next.js App Router, TypeScript, dan Google Apps Script yang menyinkronkan pesanan ke Google Sheets, menyimpan bukti bayar QRIS ke Google Drive, serta mengarahkan struk konfirmasi ke WhatsApp Admin.',
    techStack: ['Next.js', 'TypeScript', 'Tailwind CSS v4', 'Google Sheets API', 'Vercel'],
    memberIds: ['rayhan'],
    features: [
      'Menu Highlight Stage interaktif untuk 4 varian menu (Friesmoy & Macmoy varian Gerah & Original).',
      'Drawer keranjang belanja dengan pelacakan kuota porsi global secara real-time.',
      'Alur pembayaran QRIS terintegrasi unggah bukti transfer otomatis tersimpan ke Google Drive.',
      'Pencatatan pesanan otomatis ke Google Sheets serta konfirmasi struk langsung ke WhatsApp Admin.'
    ],
    metrics: [
      { label: 'Framework', value: 'Next.js + TS' },
      { label: 'Integrasi', value: 'Sheets & Drive' },
      { label: 'Deployment', value: 'Vercel Ready' }
    ],
    flow: {
      shape: 'split',
      source: 'Pesanan',
      steps: ['Google Sheets', 'Google Drive', 'WhatsApp']
    },
    contributions: {
      rayhan: { role: '', tasks: [] }
    },
    demoUrl: '',
    repoUrl: 'https://github.com/Garcia45/lichick'
  }
]
