export const TEAM_IDENTITY = {
  groupName: 'Kelompok 2 (SI-23-02)',
  brandName: 'SI-23-02 Collective (Team 02)',
  className: 'SI-23-02',
  program: 'S1 Sistem Informasi',
  repositoryUrl: 'https://github.com/Garcia45/tubes_ui_lanjut_kel2'
}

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
    nickname: 'Farhan',
    name: 'Farhan',
    nim: '102042300164',
    role: 'Project Manager & Product Owner',
    bio: 'Memimpin perencanaan produk, penyusunan PRD, manajemen sprint, serta memastikan seluruh fitur website portofolio tim selaras dengan kebutuhan pengguna dan target evaluasi.',
    skills: ['Product Management', 'Agile & Scrum', 'PRD & Roadmap', 'System Analysis', 'Stakeholder Alignment'],
    contributions: [
      'Menyusun Product Requirements Document (PRD) dan struktur Pitch Deck Kelompok 2.',
      'Mengelola backlog fitur, timeline sprint, dan pembagian tugas 6 anggota di Kanban board.',
      'Melakukan validasi user problem, acceptance criteria, dan kesiapan demo presentasi.'
    ],
    github: 'https://github.com/Garcia45/tubes_ui_lanjut_kel2',
    linkedin: 'https://linkedin.com/in/farhan-si2302',
    email: 'farhan@si2302-team02.id',
    instagram: 'https://www.instagram.com/',
    photo: ''
  },
  {
    id: 'rayhan',
    nickname: 'Rayhan',
    name: 'Muhammad Rayhan Garcia Lubis',
    nim: '102042300187',
    role: 'UI/UX Designer & Design System Lead',
    bio: 'Merancang arsitektur informasi, wireframe, design system responsif Dark/Light Mode, serta menerapkan prinsip Nielsen\'s Usability Heuristics di setiap interaksi pengguna.',
    skills: ['UI/UX Design', 'Design System', 'Figma', 'Tailwind CSS', 'Usability Heuristics'],
    contributions: [
      'Merancang token warna, tipografi, grid layout, dan tema Dark/Light Mode yang konsisten.',
      'Menerapkan 10 Nielsen\'s Usability Heuristics pada navigasi, feedback sistem, dan form validasi.',
      'Menyusun spesifikasi visual untuk kartu anggota, katalog proyek, dan halaman detail.'
    ],
    github: 'https://github.com/Garcia45',
    linkedin: 'https://linkedin.com/in/rayhan-garcia-si2302',
    email: 'rayhan.garcia@si2302-team02.id',
    instagram: 'https://www.instagram.com/',
    photo: ''
  },
  {
    id: 'fahry',
    nickname: 'Fahry',
    name: 'Muhamad Fahry Ar Raafi',
    nim: '102042330159',
    role: 'Lead Frontend Developer',
    bio: 'Mahasiswa Sistem Informasi Telkom University dan Web Developer bersertifikat BNSP, dengan pengalaman membangun dashboard data full-stack, aplikasi Android native, dan produk web mobile-first.',
    skills: ['Next.js & React', 'TypeScript', 'Laravel & PHP', 'Kotlin & Jetpack Compose', 'PostgreSQL & MySQL', 'REST API', 'Visualisasi Data', 'Playwright & PHPUnit'],
    contributions: [
      'Membangun komponen inti reusable: BaseButton, SkeletonCard, ErrorState, EmptyState, dan ToastNotification.',
      'Mengembangkan komponen fitur MemberCard, ProjectCard, dan ProjectFilterBar.',
      'Menjaga standar arsitektur komponen, props contract, dan performa rendering Vue 3.'
    ],
    github: 'https://github.com/raafisupremacy',
    linkedin: 'https://www.linkedin.com/in/muhamad-fahry-ar-raafi-26a5a62b7',
    email: 'fahryraafi@gmail.com',
    instagram: 'https://www.instagram.com/fahryraafi/',
    photo: '/foto/fahry.webp'
  },
  {
    id: 'yonatahan',
    nickname: 'Yonatahan',
    name: 'Yonatahan Hezron',
    nim: '102042300161',
    role: 'Frontend Developer (Pages & Routing)',
    bio: 'Mengimplementasikan halaman utama, halaman detail dinamis berbasis Vue Router, mikro-interaksi, serta alur formulir kolaborasi dengan validasi real-time.',
    skills: ['Vue Router', 'Interactive UI', 'Form Validation', 'Responsive Web', 'JavaScript ES6+'],
    contributions: [
      'Mengembangkan HomeView, MemberDetailView, ProjectDetailView, dan NotFoundView.',
      'Mengonfigurasi routing dinamis (/member/:id, /project/:id) serta smooth scroll navigation.',
      'Mengimplementasikan Contact Form dengan validasi real-time dan integrasi Toast Notification.'
    ],
    github: 'https://github.com/Garcia45/tubes_ui_lanjut_kel2',
    linkedin: 'https://linkedin.com/in/yonatahan-hezron-si2302',
    email: 'yonatahan.hezron@si2302-team02.id',
    instagram: 'https://www.instagram.com/',
    photo: ''
  },
  {
    id: 'fathir',
    nickname: 'Fathir',
    name: 'Muhammad Fathir Arhaj',
    nim: '102042300162',
    role: 'API & State Management Engineer',
    bio: 'Merancang manajemen state global menggunakan Pinia, mengintegrasikan HTTP client asinkron dengan Axios, serta menyiapkan mekanisme caching tema dan simulasi status API.',
    skills: ['Pinia', 'Axios & REST API', 'Async State', 'Data Modeling', 'Error Handling'],
    contributions: [
      'Membangun Pinia Store (usePortfolioStore) untuk state anggota, proyek, filter, tema, dan toast.',
      'Mengintegrasikan apiService.js dengan public API (JSONPlaceholder), timeout handling, dan fallback.',
      'Menyediakan fitur Simulasi Loading & Error API pada footer untuk kebutuhan demonstrasi live.'
    ],
    github: 'https://github.com/Garcia45/tubes_ui_lanjut_kel2',
    linkedin: 'https://linkedin.com/in/fathir-arhaj-si2302',
    email: 'fathir.arhaj@si2302-team02.id',
    instagram: 'https://www.instagram.com/',
    photo: ''
  },
  {
    id: 'charles',
    nickname: 'Charles',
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
    github: 'https://github.com/Garcia45/tubes_ui_lanjut_kel2',
    linkedin: 'https://linkedin.com/in/charles-prayoga-si2302',
    email: 'charles.prayoga@si2302-team02.id',
    instagram: 'https://www.instagram.com/',
    photo: ''
  }
]
