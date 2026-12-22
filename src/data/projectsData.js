export const PROJECT_CATEGORIES = ['All', 'Web App', 'UI/UX', 'Mobile', 'Data']

export const TEAM_PROJECTS = [
  {
    id: 'simba-inventaris',
    title: 'SIMBA — Sistem Manajemen Inventaris & Aset Lab',
    category: 'Web App',
    year: '2026',
    status: 'Production Ready',
    bannerGradient: 'from-indigo-600 via-blue-600 to-cyan-500',
    iconName: 'Package',
    summary:
      'Platform terpusat untuk pelacakan peminjaman perangkat laboratorium, audit stok berkala, dan pelaporan kerusakan aset secara real-time di lingkungan prodi Sistem Informasi.',
    problem:
      'Pencatatan peminjaman perangkat lab komputer dan proyektor sebelumnya masih menggunakan buku log manual dan spreadsheet terpisah, sehingga sering terjadi selisih stok, keterlambatan pengembalian, dan sulitnya melacak riwayat kondisi barang.',
    solution:
      'Membangun aplikasi web terintegrasi berbasis Vue 3 dengan alur peminjaman satu klik, pemindaian kode aset, notifikasi tenggat otomatis, dan laporan inventaris yang dapat diekspor untuk kebutuhan audit laboratorium.',
    techStack: ['Vue 3', 'Tailwind CSS', 'Pinia', 'REST API', 'PostgreSQL'],
    memberIds: ['farhan', 'fahry', 'fathir', 'charles'],
    features: [
      'Katalog aset lab dengan status ketersediaan real-time (Tersedia, Dipinjam, Perawatan).',
      'Alur pengajuan & persetujuan peminjaman multi-peran (Mahasiswa & Asisten Lab).',
      'Log riwayat audit aset lengkap dengan ekspor laporan bulanan CSV/PDF.',
      'Peringatan otomatis untuk barang yang melewati batas waktu pengembalian.'
    ],
    metrics: [
      { label: 'Waktu Pencarian Aset', value: '-70%' },
      { label: 'Akurasi Stok Lab', value: '99.2%' },
      { label: 'Pengguna Aktif', value: '320+' }
    ],
    demoUrl: 'https://simba-si2302.vercel.app',
    repoUrl: 'https://github.com/Garcia45/tubes_ui_lanjut_kel2'
  },
  {
    id: 'si-pulse-analytics',
    title: 'SI-Pulse — Dashboard Analitik Akademik Kampus',
    category: 'Data',
    year: '2026',
    status: 'Beta Release',
    bannerGradient: 'from-violet-600 via-purple-600 to-indigo-600',
    iconName: 'BarChart3',
    summary:
      'Dashboard business intelligence untuk memvisualisasikan tren IPK, tingkat kehadiran kuliah, beban SKS, dan deteksi dini mahasiswa berisiko akademik.',
    problem:
      'Data akademik tersebar di beberapa sistem terpisah tanpa ringkasan visual yang mudah dibaca oleh dosen wali dan pengelola program studi, memperlambat pengambilan keputusan intervensi akademik.',
    solution:
      'Merancang dashboard analitik interaktif dengan filter lintas angkatan dan mata kuliah, KPI cards informatif, serta model scoring risiko sederhana agar dosen wali dapat melakukan pembinaan lebih cepat.',
    techStack: ['Vue 3', 'Chart.js', 'Python', 'FastAPI', 'SQL'],
    memberIds: ['farhan', 'rayhan', 'fathir', 'yonatahan'],
    features: [
      'Visualisasi distribusi nilai dan tren kehadiran per semester secara interaktif.',
      'Filter dinamis berdasarkan angkatan, kelas, dan kelompok mata kuliah inti.',
      'Indikator Early Warning System (EWS) untuk mahasiswa dengan penurunan performa.',
      'Mode ringkasan eksekutif siap presentasi untuk rapat evaluasi prodi.'
    ],
    metrics: [
      { label: 'Dataset Terolah', value: '12K+ baris' },
      { label: 'Waktu Laporan', value: '2 menit' },
      { label: 'Kecepatan Query', value: '< 180ms' }
    ],
    demoUrl: 'https://sipulse-si2302.vercel.app',
    repoUrl: 'https://github.com/Garcia45/tubes_ui_lanjut_kel2'
  },
  {
    id: 'lokaniaga-umkm',
    title: 'LokaNiaga — Redesign E-Commerce & Katalog UMKM Kampus',
    category: 'UI/UX',
    year: '2025',
    status: 'Case Study & Prototype',
    bannerGradient: 'from-emerald-500 via-teal-600 to-cyan-600',
    iconName: 'ShoppingBag',
    summary:
      'Perancangan ulang pengalaman belanja digital dan design system modular untuk marketplace UMKM mahasiswa agar proses checkout lebih cepat dan konversi meningkat.',
    problem:
      'Platform marketplace UMKM lokal memiliki navigasi yang membingungkan di layar mobile, alur checkout 6 langkah yang terlalu panjang, dan tampilan katalog yang tidak konsisten antar merchant.',
    solution:
      'Melakukan riset usability terhadap 25 responden mahasiswa, menyederhanakan checkout menjadi 2 langkah, serta membangun Design System dengan komponen UI terstandar dan dukungan aksesibilitas kontras tinggi.',
    techStack: ['Figma', 'Design System', 'Vue 3', 'Tailwind CSS', 'Usability Testing'],
    memberIds: ['rayhan', 'fahry', 'yonatahan'],
    features: [
      'Design System 40+ komponen atomik dengan dukungan Light & Dark surface.',
      'Alur Express Checkout 2 langkah terintegrasi metode pembayaran QRIS.',
      'Filter katalog cerdas berbasis kategori kuliner, jasa desain, dan merchandise.',
      'Skor System Usability Scale (SUS) meningkat dari 58 menjadi 86 pada pengujian iterasi ke-2.'
    ],
    metrics: [
      { label: 'Skor SUS', value: '86 / 100' },
      { label: 'Langkah Checkout', value: '6 → 2' },
      { label: 'Task Success Rate', value: '96%' }
    ],
    demoUrl: 'https://lokaniaga-si2302.vercel.app',
    repoUrl: 'https://github.com/Garcia45/tubes_ui_lanjut_kel2'
  },
  {
    id: 'ruangkita-booking',
    title: 'RuangKita — Aplikasi Booking Ruang Kelas & Diskusi',
    category: 'Web App',
    year: '2026',
    status: 'Active Pilot',
    bannerGradient: 'from-amber-500 via-orange-500 to-rose-600',
    iconName: 'CalendarCheck',
    summary:
      'Sistem reservasi ruang kelas, ruang rapat himpunan, dan lab riset dengan validasi bentrok jadwal otomatis serta persetujuan digital.',
    problem:
      'Bentrok jadwal penggunaan ruang diskusi dan ruang kuliah pengganti kerap terjadi karena pengajuan masih melalui pesan chat dan formulir kertas yang lambat dikonfirmasi.',
    solution:
      'Menghadirkan kalender ketersediaan ruang secara real-time dengan algoritma pencegahan double-booking, estimasi kapasitas fasilitas ruangan, dan bukti reservasi digital instan.',
    techStack: ['Vue 3', 'Vue Router', 'Pinia', 'Node.js', 'MySQL'],
    memberIds: ['farhan', 'rayhan', 'yonatahan', 'charles'],
    features: [
      'Tampilan jadwal harian & mingguan dengan indikator status slot kosong secara jelas.',
      'Validasi otomatis mencegah pemesanan ganda (conflict detection).',
      'Filter ruangan berdasarkan kapasitas kursi, proyektor, AC, dan papan tulis.',
      'Riwayat booking mahasiswa dan fitur pembatalan mandiri yang fleksibel.'
    ],
    metrics: [
      { label: 'Bentrok Jadwal', value: '0 Kasus' },
      { label: 'Persetujuan Rata-rata', value: '< 5 mnt' },
      { label: 'Ruangan Terdaftar', value: '28 Ruang' }
    ],
    demoUrl: 'https://ruangkita-si2302.vercel.app',
    repoUrl: 'https://github.com/Garcia45/tubes_ui_lanjut_kel2'
  },
  {
    id: 'hadirqr-presensi',
    title: 'HadirQR — Sistem Presensi Perkuliahan QR Dinamis',
    category: 'Mobile',
    year: '2025',
    status: 'Prototype Validated',
    bannerGradient: 'from-rose-500 via-pink-600 to-purple-600',
    iconName: 'QrCode',
    summary:
      'Aplikasi mobile-first PWA untuk pencatatan kehadiran kuliah menggunakan token QR rotasi setiap 30 detik guna mencegah kecurangan titip absen.',
    problem:
      'Proses absensi manual menyita 10–15 menit waktu perkuliahan untuk kelas besar, sementara kode QR statis rentan disebarkan melalui grup pesan oleh mahasiswa yang tidak hadir.',
    solution:
      'Mengembangkan aplikasi Progressive Web App (PWA) dengan pemindai kamera cepat dan QR token dinamis berbatas waktu yang tersinkronisasi langsung dengan rekap kehadiran dosen.',
    techStack: ['PWA', 'Vue 3', 'WebRTC Camera', 'REST API', 'JWT'],
    memberIds: ['fahry', 'fathir', 'charles'],
    features: [
      'Pemindaian QR instan langsung dari browser mobile tanpa instalasi aplikasi berat.',
      'Rotasi token kriptografis setiap 30 detik untuk mencegah penyalahgunaan kode.',
      'Mode antrean offline yang otomatis tersinkronisasi saat sinyal kembali stabil.',
      'Rekap persentase kehadiran real-time per mahasiswa dan per pertemuan.'
    ],
    metrics: [
      { label: 'Waktu Absensi Kelas', value: '< 45 dtk' },
      { label: 'Rotasi Token QR', value: '30 Detik' },
      { label: 'Keberhasilan Scan', value: '98.7%' }
    ],
    demoUrl: 'https://hadirqr-si2302.vercel.app',
    repoUrl: 'https://github.com/Garcia45/tubes_ui_lanjut_kel2'
  },
  {
    id: 'si2302-collective-web',
    title: 'SI-23-02 Collective — Team Portfolio & Project Showcase',
    category: 'Web App',
    year: '2026',
    status: 'Live Showcase',
    bannerGradient: 'from-blue-600 via-indigo-600 to-violet-700',
    iconName: 'Layers',
    summary:
      'Website resmi portofolio dan katalog karya Kelompok 2 Kelas SI-23-02 yang dibangun dengan Vue 3, Pinia, Tailwind CSS, integrasi HTTP API, dan pengujian otomatis Vitest.',
    problem:
      'Profil kompetensi, rekam jejak proyek, dan dokumentasi tugas besar keenam anggota Kelompok 2 sebelumnya terpencar di CV, GitHub pribadi, dan slide presentasi sehingga sulit dipresentasikan secara menyeluruh.',
    solution:
      'Membangun satu platform web responsif dan modular yang menyatukan profil 6 anggota, katalog proyek interaktif dengan pencarian & multi-filter, halaman detail dinamis, Dark/Light Mode, serta simulasi state API.',
    techStack: ['Vue 3', 'Vite', 'Tailwind CSS', 'Pinia', 'Vitest'],
    memberIds: ['farhan', 'rayhan', 'fahry', 'yonatahan', 'fathir', 'charles'],
    features: [
      'Arsitektur komponen modular (BaseButton, SkillBadge, SkeletonCard, ErrorState, EmptyState).',
      'Pencarian real-time, filter kategori, dan filter kontributor lintas 6 anggota tim.',
      'Integrasi Axios dengan Public API serta panel Simulasi Loading & Error untuk demo kelas.',
      'Terverifikasi otomatis menggunakan unit test Vitest & Vue Test Utils.'
    ],
    metrics: [
      { label: 'Anggota Terintegrasi', value: '6 Orang' },
      { label: 'Komponen Reusable', value: '9+ Modul' },
      { label: 'Status Unit Test', value: '100% Pass' }
    ],
    demoUrl: 'https://github.com/Garcia45/tubes_ui_lanjut_kel2',
    repoUrl: 'https://github.com/Garcia45/tubes_ui_lanjut_kel2'
  }
]
