export const TEAM_REPOSITORY_URL = 'https://github.com/Garcia45/tubes_ui_lanjut_kel2'

/**
 * Enam anggota Kelompok 2. Urutan di sini menentukan urutan di Beranda.
 *
 * `role`: peran di pembuatan situs ini. Peran di tiap proyek diisi di `contributions` pada
 * projectsData.js.
 *
 * `instagram`: selama masih 'https://www.instagram.com/', tautannya membuka halaman depan
 * Instagram. Ganti dengan alamat profil, misalnya 'https://www.instagram.com/username/'.
 *
 * `photo`: hapus latar fotonya, simpan sebagai PNG atau WebP transparan di `public/foto/`, lalu
 * isi path-nya, misalnya '/foto/farhan.png'. Potong pas di bahu, supaya orangnya berdiri di atas
 * warna anggota. Selama kosong, yang tampil adalah siluet.
 */
export const TEAM_MEMBERS = [
  {
    id: 'farhan',
    name: 'Farhan',
    nim: '102042300164',
    role: 'Project Manager & Product Owner',
    bio: 'Mahasiswa Sistem Informasi Telkom University yang berfokus pada manajemen produk dan pengelolaan proyek secara menyeluruh, mulai dari perencanaan kebutuhan, analisis sistem, hingga koordinasi pengembangan dan pengujian. Saat ini tengah memimpin pengembangan SIGAP (Sarana Informasi Gerakan Aktivitas Pendampingan), sebuah parent site untuk memantau aktivitas dan pendampingan anak di sekolah.',
    skills: [
      'Product Management',
      'System Analysis',
      'Agile, Scrum & PRD',
      'Cyber Security',
      'Next.js, React & Inertia.js',
      'Express.js & REST API',
      'Laravel & PHP',
      'TypeScript & JavaScript',
      'MySQL & Prisma',
      'Vue 3 & Tailwind CSS',
      'Kotlin & Android (Room)',
      'Visualisasi Data (Recharts)',
      'Quality Assurance & PHPUnit',
      'Git & GitHub'
    ],
    contributions: [
      'Menyusun Product Requirements Document (PRD) dan struktur Pitch Deck Kelompok 2.',
      'Mengelola backlog fitur, timeline sprint, dan pembagian tugas 6 anggota di Kanban board.',
      'Melakukan validasi user problem, acceptance criteria, dan kesiapan demo presentasi.'
    ],
    github: 'https://github.com/HansMain',
    linkedin: 'https://www.linkedin.com/in/farhan-bahri-06b708427/',
    email: 'farhanbahri565@gmail.com',
    instagram: 'https://www.instagram.com/parhanaajee/',
    photo: '/foto/farhan.png'
  },
  {
    id: 'rayhan',
    name: 'Muhammad Rayhan Garcia Lubis',
    nim: '102042300187',
    role: 'UI/UX Designer & Design System Lead',
    bio: 'Mahasiswa Sistem Informasi Telkom University dengan fokus pada desain antarmuka (UI/UX), pengembangan web full-stack, dan aplikasi mobile Android. Berpengalaman membangun sistem HRMS LKBN Antara, platform bantuan pendidikan berbasis Laravel dan React, serta aplikasi Buku Tamu Digital berbasis Kotlin.',
    skills: ['UI/UX Design', 'Design System', 'Figma', 'Tailwind CSS', 'PHP & Laravel', 'React & Next.js', 'MySQL', 'Kotlin & Android'],
    contributions: [
      'Merancang token warna, tipografi, grid layout, dan tema Dark/Light Mode yang konsisten.',
      'Menerapkan Nielsen\'s Usability Heuristics pada navigasi dan feedback sistem.',
      'Menyusun spesifikasi visual untuk kartu anggota, katalog proyek, dan halaman detail.'
    ],
    github: 'https://github.com/Garcia45',
    linkedin: 'https://www.linkedin.com/in/muhammad-rayhan-garcia-lubis-502540406',
    email: 'rayhangarcialubis@gmail.com',
    instagram: 'https://www.instagram.com/rgarcialubis_/',
    photo: '/foto/rayhan.webp'
  },
  {
    id: 'fahry',
    name: 'Muhamad Fahry Ar Raafi',
    nim: '102042330159',
    role: 'Lead Frontend Developer',
    bio: 'Mahasiswa Sistem Informasi Telkom University dan Web Developer bersertifikat BNSP. Berpengalaman membangun aplikasi web full-stack, dashboard data, aplikasi Android native, dan game Roblox, dari perancangan sampai pengujian.',
    skills: [
      'Next.js, React & Inertia.js',
      'Vue 3 & Pinia',
      'TypeScript & JavaScript',
      'Tailwind CSS',
      'Laravel & PHP',
      'REST API & WebSocket',
      'PostgreSQL, MySQL & Prisma',
      'Kotlin & Jetpack Compose',
      'Room, CameraX & ML Kit',
      'Roblox Studio & Luau',
      'Python',
      'Visualisasi Data',
      'Playwright & PHPUnit',
      'Git, GitHub Actions & Vercel'
    ],
    contributions: [
      'Membangun komponen inti reusable: BaseButton, SkeletonCard, ErrorState, EmptyState, dan ToastNotification.',
      'Mengembangkan pemilih anggota di Beranda, baris proyek, diagram alur, dan tautan kontak.',
      'Menambahkan gerakan halus dan memastikan tampilan rapi di HP, tablet, dan laptop.'
    ],
    github: 'https://github.com/raafisupremacy',
    linkedin: 'https://www.linkedin.com/in/muhamad-fahry-ar-raafi-26a5a62b7',
    email: 'fahryraafi@gmail.com',
    instagram: 'https://www.instagram.com/fahryraafi/',
    photo: '/foto/fahry.webp'
  },
  {
    id: 'yonathan',
    name: 'Yonathan Hezron',
    nim: '102042300161',
    role: 'Frontend Developer (Pages & Routing)',
    bio: 'Mahasiswa Sistem Informasi Telkom University yang membangun aplikasi web full-stack. Pernah magang di bagian Automation and Digitalization PT Ecogreen Oleochemicals Batam (Juli–September 2026), mengembangkan dan menguji aplikasi internal dengan Laravel, Vue 3, PostgreSQL, dan Docker. Memegang sertifikat CCSA dari BNSP serta MTCRE dan MTCNA dari MikroTik.',
    skills: [
      'Full-Stack Development',
      'Vue 3 & Vue Router',
      'React & Next.js',
      'Laravel & PHP',
      'C# & .NET',
      'PostgreSQL & MongoDB',
      'Docker',
      'Network Engineering (MTCRE, MTCNA)',
      'Cyber Security (CCSA)',
      'Market Research'
    ],
    contributions: [
      'Mengembangkan HomeView, MemberDetailView, ProjectDetailView, dan NotFoundView.',
      'Mengonfigurasi routing dinamis (/member/:id, /project/:id) serta smooth scroll navigation.'
    ],
    github: 'https://github.com/natannielz',
    linkedin: 'https://www.linkedin.com/in/yonathan-hezron/',
    email: 'stghezron@gmail.com',
    instagram: 'https://www.instagram.com/nezti.ten/',
    photo: '/foto/yonathan.webp'
  },
  {
    id: 'fathir',
    name: 'Muhammad Fathir Arhaj',
    nim: '102042300162',
    role: 'API & State Management Engineer',
    bio: 'Mahasiswa Sistem Informasi Telkom University Kampus Jakarta dengan fokus pada integrasi API, autentikasi, dan pengujian web. Di luar pengembangan web, ia pernah menjadi penanggung jawab turnamen Mobile Legends berskala besar di Salu Competition.',
    skills: ['Pinia', 'Axios & REST API', 'Async State', 'Data Modeling', 'Error Handling', 'Laravel & PHP', 'Selenium & PHPUnit', 'Event Management'],
    contributions: [
      'Membangun Pinia Store (usePortfolioStore) untuk state anggota, proyek, filter, tema, dan toast.',
      'Mengintegrasikan apiService.js dengan public API (JSONPlaceholder), timeout handling, dan fallback.',
      'Menyediakan fitur Simulasi Loading & Error API pada footer untuk kebutuhan demonstrasi live.'
    ],
    github: 'https://github.com/fathireightwo',
    linkedin: 'https://www.linkedin.com/in/fathir-arhaj-029456299/',
    email: 'fathirarhaj15@gmail.com',
    instagram: 'https://www.instagram.com/fathirarhajj/',
    photo: '/foto/fathir.webp'
  },
  {
    id: 'charles',
    name: 'Charles Prayoga Sanjaya',
    nim: '102042300166',
    role: 'QA Engineer & DevOps',
    bio: 'Menjamin kualitas kode melalui automated unit testing dengan Vitest & Vue Test Utils, verifikasi build produksi, serta manajemen repositori Git dan deployment.',
    skills: ['Vitest', 'Vue Test Utils', 'Quality Assurance', 'Git & CI/CD', 'Build Verification'],
    contributions: [
      'Menulis dan menjalankan suite unit test otomatis untuk MemberCard, BaseButton, dan portfolioStore.',
      'Melakukan pengujian end-to-end responsivitas Desktop/Tablet/Mobile serta skenario error recovery.',
      'Mengelola workflow Git, verifikasi Vite production build, dan publikasi ke GitHub repository.'
    ],
    github: 'https://github.com/CharlesThegoodguy',
    linkedin: 'https://www.linkedin.com/in/charles-prayoga-a861a72a0/',
    email: 'cvcatph@gmail.com',
    instagram: 'https://www.instagram.com/chrls.los/?hl=id',
    photo: '/foto/charles.png'
  }
]
