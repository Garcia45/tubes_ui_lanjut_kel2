import { createRouter, createWebHistory, START_LOCATION } from 'vue-router'
import { getScrollBeforeReload, sectionSelector } from '@/utils/scroll'
import HomeView from '@/views/HomeView.vue'
import ProjectsView from '@/views/ProjectsView.vue'
import ManageProjectsView from '@/views/ManageProjectsView.vue'
import MemberDetailView from '@/views/MemberDetailView.vue'
import ProjectDetailView from '@/views/ProjectDetailView.vue'
import NotFoundView from '@/views/NotFoundView.vue'

const routes = [
  {
    path: '/',
    name: 'home',
    component: HomeView,
    meta: {
      title: 'SI-23-02 Collective — Portofolio Kelompok 2'
    }
  },
  {
    path: '/proyek',
    name: 'projects',
    component: ProjectsView,
    meta: {
      title: 'Proyek — SI-23-02 Collective'
    }
  },
  {
    path: '/kelola',
    name: 'manage-projects',
    component: ManageProjectsView,
    meta: {
      title: 'Kelola Proyek — SI-23-02 Collective'
    }
  },
  {
    path: '/member/:id',
    name: 'member-detail',
    component: MemberDetailView,
    meta: {
      title: 'Profil Anggota — SI-23-02 Collective'
    }
  },
  {
    path: '/project/:id',
    name: 'project-detail',
    component: ProjectDetailView,
    meta: {
      title: 'Detail Proyek — SI-23-02 Collective'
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
    // Refresh tidak boleh memindahkan pembaca, walau alamatnya berisi #kontak.
    const beforeReload = from === START_LOCATION && getScrollBeforeReload()
    if (beforeReload) {
      return beforeReload
    }
    if (savedPosition) {
      return savedPosition
    }
    if (to.hash) {
      return { el: sectionSelector(to.hash), behavior: 'smooth' }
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
