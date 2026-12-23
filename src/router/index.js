import { createRouter, createWebHistory } from 'vue-router'
import HomeView from '@/views/HomeView.vue'
import ProjectsView from '@/views/ProjectsView.vue'
import MemberDetailView from '@/views/MemberDetailView.vue'
import ProjectDetailView from '@/views/ProjectDetailView.vue'
import NotFoundView from '@/views/NotFoundView.vue'

const routes = [
  {
    path: '/',
    name: 'home',
    component: HomeView,
    meta: {
      title: 'SI-23-02 Collective (Team 02) — Team Portfolio & Project Showcase'
    }
  },
  {
    path: '/proyek',
    name: 'projects',
    component: ProjectsView,
    meta: {
      title: 'Proyek — Kelompok 2 (SI-23-02)'
    }
  },
  {
    path: '/member/:id',
    name: 'member-detail',
    component: MemberDetailView,
    meta: {
      title: 'Profil Anggota — Kelompok 2 (SI-23-02)'
    }
  },
  {
    path: '/project/:id',
    name: 'project-detail',
    component: ProjectDetailView,
    meta: {
      title: 'Detail Proyek — Kelompok 2 (SI-23-02)'
    }
  },
  {
    path: '/:pathMatch(.*)*',
    name: 'not-found',
    component: NotFoundView,
    meta: {
      title: 'Halaman Tidak Ditemukan — SI-23-02 Collective'
    }
  }
]

const router = createRouter({
  history: createWebHistory(import.meta.env.BASE_URL),
  routes,
  scrollBehavior(to, from, savedPosition) {
    if (savedPosition) {
      return savedPosition
    }
    if (to.hash) {
      return { el: to.hash, behavior: 'smooth' }
    }
    // Memilih anggota hanya mengubah query di Beranda, jadi posisi gulir tidak boleh bergeser.
    if (to.path === from.path) {
      return false
    }
    return { top: 0 }
  }
})

router.afterEach((to) => {
  if (typeof document !== 'undefined' && to.meta?.title) {
    document.title = to.meta.title
  }
})

export default router
