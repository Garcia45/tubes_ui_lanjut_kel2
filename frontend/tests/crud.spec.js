import { beforeEach, describe, expect, it, vi } from 'vitest'
import { flushPromises, mount } from '@vue/test-utils'
import { createPinia, setActivePinia } from 'pinia'
import { createMemoryHistory, createRouter } from 'vue-router'
import { usePortfolioStore } from '@/stores/usePortfolioStore'
import apiService from '@/services/apiService'
import { TEAM_MEMBERS } from '@/data/teamData'
import { TEAM_PROJECTS } from '@/data/projectsData'
import AppNavbar from '@/components/layout/AppNavbar.vue'
import ProjectsView from '@/views/ProjectsView.vue'
import ProjectDetailView from '@/views/ProjectDetailView.vue'
import ManageProjectsView from '@/views/ManageProjectsView.vue'
import HomeView from '@/views/HomeView.vue'
import MemberDetailView from '@/views/MemberDetailView.vue'

const RAYHAN_NIM = '102042300187'
const FARHAN_NIM = '102042300164'
const INVALID_NIM = '999999999999'
const VALID_PIN = 'pin-tes'
const INVALID_PIN = '000000'

function makeRouter() {
  return createRouter({
    history: createMemoryHistory(),
    routes: [
      { path: '/', name: 'home', component: HomeView },
      { path: '/proyek', name: 'projects', component: ProjectsView },
      { path: '/kelola', name: 'manage-projects', component: ManageProjectsView },
      { path: '/member/:id', name: 'member-detail', component: MemberDetailView },
      { path: '/project/:id', name: 'project-detail', component: ProjectDetailView }
    ]
  })
}

describe('CRUD Proyek dengan Verifikasi NIM 6 Anggota', () => {
  let pinia
  let store

  beforeEach(() => {
    window.localStorage.clear()
    vi.restoreAllMocks()
    pinia = createPinia()
    setActivePinia(pinia)
    store = usePortfolioStore()
    store.members = TEAM_MEMBERS.map((m) => ({ ...m }))
    store.projects = TEAM_PROJECTS.map((p) => ({ ...p }))

    // Backend tiruan: ID dibuat dan PIN diperiksa di sini, seperti di Laravel.
    const checkPin = (pin) => {
      if (pin !== VALID_PIN) throw new Error('Kode PIN salah.')
    }
    const slug = (title) => title.toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/^-|-$/g, '')
    vi.spyOn(apiService, 'createProject').mockImplementation(async (project) => ({
      ...project,
      id: slug(project.title)
    }))
    vi.spyOn(apiService, 'updateProject').mockImplementation(async (id, project) => ({ ...project, id }))
    vi.spyOn(apiService, 'deleteProject').mockImplementation(async (_id, pin) => checkPin(pin))
    vi.spyOn(apiService, 'resetProjects').mockImplementation(async (pin) => {
      checkPin(pin)
      return TEAM_PROJECTS
    })
  })

  it('menolak Create jika NIM tidak valid, dan menolak Delete/Reset jika PIN salah', async () => {
    const initialCount = store.projects.length

    await expect(
      store.addProject(
        {
          title: 'Proyek Ilegal',
          category: 'Web App',
          summary: 'Mencoba menambah tanpa NIM anggota Kelompok 2.',
          techStack: ['Vue 3'],
          memberIds: ['rayhan']
        },
        INVALID_NIM
      )
    ).rejects.toThrow('NIM tidak terdaftar')

    await expect(store.deleteProject(TEAM_PROJECTS[0].id, INVALID_PIN)).rejects.toThrow(
      'Kode PIN salah'
    )
    await expect(store.deleteProject(TEAM_PROJECTS[0].id, RAYHAN_NIM)).rejects.toThrow(
      'Kode PIN salah'
    )
    await expect(store.resetProjectsToDefault(INVALID_PIN)).rejects.toThrow('Kode PIN salah')
    expect(store.projects).toHaveLength(initialCount)
  })

  it('mengizinkan Create & Update dengan NIM anggota, serta Delete & Reset dengan PIN', async () => {
    const initialCount = store.projects.length

    // Create dengan NIM Rayhan
    const created = await store.addProject(
      {
        title: 'KantinKu — Sistem Pesan Kantin',
        category: 'Web App',
        status: 'Proyek kelompok',
        summary: 'Aplikasi pemesanan kantin kampus berbasis web agar antrean lebih cepat.',
        techStack: ['Vue 3', 'Pinia'],
        memberIds: ['rayhan', 'farhan'],
        contributions: {
          rayhan: { role: 'Frontend Developer', tasks: ['Membuat tampilan katalog menu.'] },
          farhan: { role: 'Product Manager', tasks: ['Menyusun alur pesanan.'] }
        },
        repoUrl: 'https://github.com/Garcia45/kantinku'
      },
      RAYHAN_NIM
    )

    expect(created.id).toBe('kantinku-sistem-pesan-kantin')
    expect(store.projects).toHaveLength(initialCount + 1)
    expect(store.toast.message).toContain('Muhammad Rayhan Garcia Lubis')
    expect(apiService.createProject.mock.calls[0][1]).toBe(RAYHAN_NIM)

    // Update dengan NIM Farhan
    const updated = await store.updateProject(
      created.id,
      {
        ...created,
        title: 'KantinKu v2 — Sistem Pesan Kantin',
        summary: 'Versi terbaru dengan pembayaran QRIS dan pelacakan status dapur.'
      },
      FARHAN_NIM
    )
    expect(updated.title).toBe('KantinKu v2 — Sistem Pesan Kantin')
    expect(store.toast.message).toContain('Farhan')

    // Delete dengan PIN
    expect(await store.deleteProject(created.id, VALID_PIN)).toBe(true)
    expect(store.getProjectById(created.id)).toBeNull()

    // Reset ke data awal dengan PIN
    await store.resetProjectsToDefault(VALID_PIN)
    expect(store.projects).toHaveLength(TEAM_PROJECTS.length)
  })

  it('menampilkan akses langsung Kelola di Navbar, /proyek, dan /project/:id', async () => {
    const router = makeRouter()
    await router.push('/')
    await router.isReady()

    const navbarWrapper = mount(AppNavbar, { global: { plugins: [pinia, router] } })
    expect(navbarWrapper.html()).toContain('/kelola')

    await router.push('/proyek')
    await flushPromises()
    const projectsWrapper = mount(ProjectsView, { global: { plugins: [pinia, router] } })
    expect(projectsWrapper.get('[data-testid="manage-projects-link"]').attributes('href')).toBe('/kelola')

    await router.push('/project/hrms-antara')
    await flushPromises()
    const detailWrapper = mount(ProjectDetailView, { global: { plugins: [pinia, router] } })
    expect(detailWrapper.get('[data-testid="edit-project-link"]').attributes('href')).toBe(
      '/kelola?edit=hrms-antara'
    )
  })

  it('meminta verifikasi NIM setelah selesai Create, Edit, dan Delete di halaman /kelola', async () => {
    const router = makeRouter()
    await router.push('/kelola')
    await router.isReady()

    const wrapper = mount(ManageProjectsView, { global: { plugins: [pinia, router] } })

    // 1. Isi form Create lalu submit -> muncul panel verifikasi NIM
    await wrapper.get('[data-testid="open-create-btn"]').trigger('click')
    await flushPromises()
    await wrapper.get('#project-title').setValue('SIAKAD Mini — Portal Akademik')
    await wrapper.get('#project-summary').setValue('Portal akademik ringkas untuk jadwal kuliah dan nilai.')
    await wrapper.get('#project-tech').setValue('Vue 3, Tailwind CSS')
    await wrapper.get('[data-testid="member-toggle-rayhan"]').trigger('click')
    await wrapper.get('[data-testid="project-form"]').trigger('submit')
    await flushPromises()

    expect(wrapper.find('[data-testid="nim-verify-panel"]').exists()).toBe(true)

    // Coba NIM salah -> ditolak & proyek belum ditambahkan
    await wrapper.get('[data-testid="nim-verify-input"]').setValue(INVALID_NIM)
    await wrapper.get('[data-testid="nim-verify-panel"] form').trigger('submit')
    await flushPromises()
    expect(wrapper.get('[data-testid="nim-verify-error"]').text()).toContain('tidak terdaftar')

    const createdId = 'siakad-mini-portal-akademik'
    expect(store.getProjectById(createdId)).toBeNull()

    // Masukkan NIM Rayhan yang valid -> pratinjau nama muncul & proyek tersimpan
    await wrapper.get('[data-testid="nim-verify-input"]').setValue(RAYHAN_NIM)
    expect(wrapper.get('[data-testid="nim-matched-member"]').text()).toContain(
      'Muhammad Rayhan Garcia Lubis'
    )
    await wrapper.get('[data-testid="nim-verify-panel"] form').trigger('submit')
    await flushPromises()
    expect(wrapper.find(`[data-testid="manage-row-${createdId}"]`).exists()).toBe(true)

    // 2. Edit proyek lalu konfirmasi dengan NIM Farhan
    await wrapper.get(`[data-testid="edit-btn-${createdId}"]`).trigger('click')
    await flushPromises()
    await wrapper.get('#project-title').setValue('SIAKAD Mini — Portal Akademik SI')
    await wrapper.get('[data-testid="project-form"]').trigger('submit')
    await flushPromises()
    await wrapper.get('[data-testid="nim-verify-input"]').setValue(FARHAN_NIM)
    await wrapper.get('[data-testid="nim-verify-panel"] form').trigger('submit')
    await flushPromises()
    expect(store.getProjectById(createdId).title).toBe('SIAKAD Mini — Portal Akademik SI')

    // 3. Delete proyek -> tolak PIN salah, lalu konfirmasi dengan PIN yang benar
    await wrapper.get(`[data-testid="delete-btn-${createdId}"]`).trigger('click')
    await flushPromises()
    await wrapper.get('[data-testid="nim-verify-input"]').setValue(INVALID_PIN)
    await wrapper.get('[data-testid="nim-verify-panel"] form').trigger('submit')
    await flushPromises()
    expect(wrapper.get('[data-testid="nim-verify-error"]').text()).toContain('Kode PIN salah')
    expect(wrapper.find(`[data-testid="manage-row-${createdId}"]`).exists()).toBe(true)

    await wrapper.get('[data-testid="nim-verify-input"]').setValue(VALID_PIN)
    await wrapper.get('[data-testid="nim-verify-panel"] form').trigger('submit')
    await flushPromises()
    expect(wrapper.find(`[data-testid="manage-row-${createdId}"]`).exists()).toBe(false)
  })

  it('mempertahankan alur sistem saat proyek diedit lewat form', async () => {
    const target = store.getProjectById('hrms-antara')
    await store.updateProject(target.id, { ...target, flow: undefined, title: 'HRMS Baru' }, RAYHAN_NIM)
    expect(store.getProjectById('hrms-antara').flow).toEqual(target.flow)
  })

  it('tidak mengubah daftar dan tetap menampilkan form saat backend gagal menyimpan', async () => {
    apiService.createProject.mockRejectedValue(new Error('Backend tidak terhubung.'))
    const count = store.projects.length
    const router = makeRouter()
    await router.push('/kelola?aksi=tambah')
    const wrapper = mount(ManageProjectsView, { global: { plugins: [pinia, router] } })

    await wrapper.get('#project-title').setValue('Proyek Gagal')
    await wrapper.get('#project-summary').setValue('Isian ini tidak boleh hilang.')
    await wrapper.get('#project-tech').setValue('Vue 3')
    await wrapper.get('[data-testid="member-toggle-rayhan"]').trigger('click')
    await wrapper.get('[data-testid="project-form"]').trigger('submit')
    await flushPromises()
    await wrapper.get('[data-testid="nim-verify-input"]').setValue(RAYHAN_NIM)
    await wrapper.get('[data-testid="nim-verify-panel"] form').trigger('submit')
    await flushPromises()

    expect(wrapper.get('[data-testid="nim-verify-error"]').text()).toContain('Backend tidak terhubung')
    expect(wrapper.get('#project-title').element.value).toBe('Proyek Gagal')
    expect(store.projects).toHaveLength(count)
    expect(store.toast.type).toBe('error')
    expect(store.isMutating).toBe(false)
  })

  it('menolak edit dari data bawaan supaya data di database tidak tertimpa', async () => {
    store.apiMeta.source = 'Data bawaan'
    const target = store.projects[0]
    await expect(store.updateProject(target.id, target, RAYHAN_NIM)).rejects.toThrow('muat ulang')
    expect(apiService.updateProject).not.toHaveBeenCalled()
  })

  it('membuka form edit dengan data API, bukan data bawaan', async () => {
    store.apiMeta.status = 'syncing'
    const router = makeRouter()
    await router.push('/kelola?edit=hrms-antara')
    const wrapper = mount(ManageProjectsView, { global: { plugins: [pinia, router] } })
    expect(wrapper.find('[data-testid="project-form"]').exists()).toBe(false)

    store.projects = store.projects.map((item) =>
      item.id === 'hrms-antara' ? { ...item, title: 'Judul dari database' } : item
    )
    store.apiMeta.status = 'synced'
    await flushPromises()
    expect(wrapper.get('#project-title').element.value).toBe('Judul dari database')
  })

  it('menunggu API sebelum menyebut proyek baru tidak ditemukan', async () => {
    store.apiMeta.status = 'syncing'
    const router = makeRouter()
    await router.push('/project/proyek-dari-api')
    const wrapper = mount(ProjectDetailView, { global: { plugins: [pinia, router] } })
    expect(wrapper.find('[data-testid="skeleton"]').exists()).toBe(true)

    store.projects = [{ ...TEAM_PROJECTS[0], id: 'proyek-dari-api' }]
    store.apiMeta.status = 'synced'
    await flushPromises()
    expect(wrapper.find('[data-testid="skeleton"]').exists()).toBe(false)
    expect(wrapper.find('h1').text()).toContain('HRMS Antara')
  })

  it('tetap menolak edit data bawaan setelah Simulasi Error ditekan', async () => {
    const fetchData = vi.spyOn(apiService, 'fetchPortfolioData')
    fetchData.mockResolvedValueOnce({
      ...apiService.getLocalData(),
      meta: { status: 'fallback', source: 'Data bawaan' }
    })
    await store.fetchPortfolioData()
    fetchData.mockRejectedValueOnce(new Error('Simulasi'))
    await store.fetchPortfolioData({ simulateMode: 'error' })

    const target = store.projects[0]
    await expect(store.updateProject(target.id, target, RAYHAN_NIM)).rejects.toThrow('muat ulang')
    expect(apiService.updateProject).not.toHaveBeenCalled()
  })

  it('tidak mengganti data API dengan data bawaan saat dimuat ulang', async () => {
    const fromApi = [{ ...TEAM_PROJECTS[0], id: 'proyek-dari-api' }]
    const fetchData = vi.spyOn(apiService, 'fetchPortfolioData')
    fetchData.mockResolvedValueOnce({
      members: TEAM_MEMBERS,
      projects: fromApi,
      meta: { status: 'synced', source: 'API Laravel' }
    })
    await store.fetchPortfolioData()
    fetchData.mockReturnValueOnce(new Promise(() => {}))
    store.fetchPortfolioData()
    expect(store.projects).toEqual(fromApi)
  })

  it('hanya menyimpan sekali walau konfirmasi terkirim dua kali', async () => {
    const router = makeRouter()
    await router.push('/kelola?edit=hrms-antara')
    const wrapper = mount(ManageProjectsView, { global: { plugins: [pinia, router] } })
    await wrapper.get('[data-testid="project-form"]').trigger('submit')
    await flushPromises()
    await wrapper.get('[data-testid="nim-verify-input"]').setValue(RAYHAN_NIM)
    const form = wrapper.get('[data-testid="nim-verify-panel"] form')
    form.element.dispatchEvent(new Event('submit'))
    form.element.dispatchEvent(new Event('submit'))
    await flushPromises()
    expect(apiService.updateProject).toHaveBeenCalledTimes(1)
  })

  it('menampilkan proyek tanpa alur di katalog dan halaman detail', async () => {
    store.projects = [{ ...TEAM_PROJECTS[0], id: 'tanpa-alur', flow: null, features: [], problem: '', solution: '' }]
    const router = makeRouter()
    await router.push('/project/tanpa-alur')
    expect(mount(ProjectDetailView, { global: { plugins: [pinia, router] } }).find('h1').exists()).toBe(true)
    expect(mount(ProjectsView, { global: { plugins: [pinia, router] } }).text()).toContain('HRMS Antara')
  })
})
