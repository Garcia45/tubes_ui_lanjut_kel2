export const TEAM_IDENTITY = {
  groupName: 'Kelompok 2 (SI-23-02)',
  brandName: 'SI-23-02 Collective (Team 02)',
  className: 'SI-23-02',
  program: 'S1 Sistem Informasi',
  tagline: 'Membangun Solusi Digital Sistem Informasi yang Terukur, Elegan, dan Berpusat pada Pengguna.',
  repositoryUrl: 'https://github.com/Garcia45/tubes_ui_lanjut_kel2'
}

export const TEAM_MEMBERS = [
  {
    id: 'farhan',
    name: 'Farhan',
    nim: '102042300164',
    role: 'Project Manager & Product Owner',
    shortRole: 'PM & Product Owner',
    initials: 'FH',
    avatarGradient: 'from-indigo-500 via-brand-600 to-violet-600',
    accentColor: 'indigo',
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
    availability: 'Open for Product & PM Collaboration'
  },
  {
    id: 'rayhan',
    name: 'Muhammad Rayhan Garcia Lubis',
    nim: '102042300187',
    role: 'UI/UX Designer & Design System Lead',
    shortRole: 'UI/UX & Design System',
    initials: 'RG',
    avatarGradient: 'from-cyan-500 via-sky-500 to-blue-600',
    accentColor: 'cyan',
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
    availability: 'Open for UI/UX & Design System Projects'
  },
  {
    id: 'fahry',
    name: 'Muhamad Fahry Ar Raafi',
    nim: '102042330159',
    role: 'Lead Frontend Developer (Core & Reusable Components)',
    shortRole: 'Lead Frontend Dev',
    initials: 'FR',
    avatarGradient: 'from-emerald-500 via-teal-500 to-cyan-600',
    accentColor: 'emerald',
    bio: 'Mengarsiteki fondasi Vue 3 Composition API dan membangun pustaka komponen modular yang reusable, aksesibel, dan mudah dipelihara oleh seluruh tim frontend.',
    skills: ['Vue 3', 'Composition API', 'Reusable Components', 'Tailwind CSS', 'Vite'],
    contributions: [
      'Membangun komponen inti reusable: BaseButton, SkillBadge, SkeletonCard, ErrorState, EmptyState, dan ToastNotification.',
      'Mengembangkan komponen fitur MemberCard, ProjectCard, dan ProjectFilterBar.',
      'Menjaga standar arsitektur komponen, props contract, dan performa rendering Vue 3.'
    ],
    github: 'https://github.com/Garcia45/tubes_ui_lanjut_kel2',
    linkedin: 'https://linkedin.com/in/fahry-arraafi-si2302',
    email: 'fahry.arraafi@si2302-team02.id',
    availability: 'Open for Frontend Architecture Roles'
  },
  {
    id: 'yonatahan',
    name: 'Yonatahan Hezron',
    nim: '102042300161',
    role: 'Frontend Developer (Pages, Routing & Interactions)',
    shortRole: 'Frontend Dev & Routing',
    initials: 'YH',
    avatarGradient: 'from-amber-500 via-orange-500 to-rose-500',
    accentColor: 'amber',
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
    availability: 'Open for Frontend Web Development'
  },
  {
    id: 'fathir',
    name: 'Muhammad Fathir Arhaj',
    nim: '102042300162',
    role: 'API & State Management Engineer (Pinia & Data Integration)',
    shortRole: 'API & Pinia Engineer',
    initials: 'FA',
    avatarGradient: 'from-violet-500 via-purple-600 to-fuchsia-600',
    accentColor: 'violet',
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
    availability: 'Open for Fullstack & API Integration'
  },
  {
    id: 'charles',
    name: 'Charles Prayoga Sanjaya',
    nim: '102042300166',
    role: 'QA Engineer & DevOps (Testing & Deployment)',
    shortRole: 'QA Engineer & DevOps',
    initials: 'CP',
    avatarGradient: 'from-rose-500 via-pink-600 to-indigo-600',
    accentColor: 'rose',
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
    availability: 'Open for QA Automation & DevOps'
  }
]
