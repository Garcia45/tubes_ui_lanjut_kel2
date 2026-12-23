import { describe, it, expect, beforeEach } from 'vitest'
import { flushPromises, mount } from '@vue/test-utils'
import { createPinia, setActivePinia } from 'pinia'
import { createMemoryHistory, createRouter } from 'vue-router'
import { usePortfolioStore } from '@/stores/usePortfolioStore'
import { TEAM_MEMBERS } from '@/data/teamData'
import { TEAM_PROJECTS } from '@/data/projectsData'
import SocialLink from '@/components/common/SocialLink.vue'
import HomeView from '@/views/HomeView.vue'
import ProjectsView from '@/views/ProjectsView.vue'
import ProjectDetailView from '@/views/ProjectDetailView.vue'
import MemberDetailView from '@/views/MemberDetailView.vue'

let store

async function open(path) {
  const router = createRouter({
    history: createMemoryHistory(),
    routes: [
      { path: '/', name: 'home', component: HomeView },
      { path: '/proyek', name: 'projects', component: ProjectsView },
      { path: '/member/:id', name: 'member-detail', component: MemberDetailView },
      { path: '/project/:id', name: 'project-detail', component: ProjectDetailView }
    ]
  })
  await router.push(path)
  const wrapper = mount({ template: '<RouterView />' }, { global: { plugins: [router] } })
  await flushPromises()
  return { wrapper, router }
}

beforeEach(() => {
  setActivePinia(createPinia())
  store = usePortfolioStore()
  store.members = TEAM_MEMBERS
  store.projects = TEAM_PROJECTS
})

describe('Beranda', () => {
  it('menampilkan satu baris karya per anggota dan enam baris kontak', async () => {
    const { wrapper } = await open('/')

    expect(wrapper.findAll('[data-testid="featured-list"] > li')).toHaveLength(6)
    expect(wrapper.findAll('[data-testid="contact-row"]')).toHaveLength(6)
    expect(wrapper.find('[data-testid="member-role"]').exists()).toBe(false)
  })

  it('menampilkan jobdesk dan proyek setelah anggota dipilih, tanpa NIM', async () => {
    const { wrapper, router } = await open('/')

    await wrapper.findAll('[data-testid="member-card"]')[1].trigger('click')
    await flushPromises()

    expect(router.currentRoute.value.query.anggota).toBe('rayhan')
    const panel = wrapper.get('[data-testid="selected-member"]')
    expect(panel.get('[data-testid="member-role"]').text()).toBe(TEAM_MEMBERS[1].role)
    expect(panel.findAll('[data-testid="project-row"]')).toHaveLength(4)
    expect(panel.text()).not.toContain(TEAM_MEMBERS[1].nim)
  })

  it('menampilkan peran di situs ini, lalu peran yang berbeda di tiap proyek', async () => {
    const { wrapper } = await open('/?anggota=fahry')
    expect(wrapper.get('[data-testid="member-role"]').text()).toBe('Lead Frontend Developer')

    const rows = wrapper.findAll('[data-testid="project-row"]').map((row) => row.text())
    expect(rows).toHaveLength(7)
    expect(rows.find((text) => text.includes('MakeU'))).toContain('Native Android Developer')
    expect(rows.find((text) => text.includes('Hospital'))).toContain('Backend & System Architect')
  })

  it('menampilkan tombol profil di atas daftar proyek, juga saat proyeknya kosong', async () => {
    const { wrapper } = await open('/?anggota=fahry')
    const button = wrapper.get('[data-testid="profile-link"]')
    const firstRow = wrapper.get('[data-testid="project-row"]')
    expect(button.attributes('href')).toBe('/member/fahry')
    expect(button.element.compareDocumentPosition(firstRow.element)).toBe(Node.DOCUMENT_POSITION_FOLLOWING)

    const empty = (await open('/?anggota=farhan')).wrapper
    expect(empty.get('[data-testid="profile-link"]').attributes('href')).toBe('/member/farhan')
    expect((await open('/')).wrapper.find('[data-testid="profile-link"]').exists()).toBe(false)
  })

  it('mengatakan apa adanya saat anggota belum punya proyek', async () => {
    const { wrapper } = await open('/?anggota=farhan')
    expect(wrapper.get('[data-testid="no-projects"]').text()).toBe('Belum ada proyek yang ditampilkan.')
  })
})

describe('Halaman Proyek dan detail', () => {
  it('menyaring proyek lewat pencarian lalu memulihkannya dengan Reset Filter', async () => {
    const { wrapper } = await open('/proyek')
    expect(wrapper.findAll('[data-testid="project-card"]')).toHaveLength(TEAM_PROJECTS.length)

    await wrapper.get('input[type="search"]').setValue('tidak-ada-hasil')
    expect(wrapper.get('[data-testid="empty-state"]').text()).toContain('Tidak Ada Proyek')

    await wrapper.get('[data-testid="empty-state"] button').trigger('click')
    expect(wrapper.findAll('[data-testid="project-card"]')).toHaveLength(TEAM_PROJECTS.length)
  })

  it.each(TEAM_PROJECTS)('membuka detail $id dan kembali ke anggota pemiliknya', async (project) => {
    const { wrapper } = await open(`/project/${project.id}`)

    expect(wrapper.text()).toContain(project.summary)
    expect(wrapper.find('[data-testid="flow"]').exists()).toBe(true)
    expect(wrapper.find(`a[href="/?anggota=${project.memberIds[0]}"]`).exists()).toBe(true)
  })

  it('menampilkan peran dan tugas kalau sudah diisi', async () => {
    store.projects = [
      { ...TEAM_PROJECTS[0], contributions: { rayhan: { role: 'Peran Uji', tasks: ['Tugas uji'] } } }
    ]
    const { wrapper } = await open(`/project/${TEAM_PROJECTS[0].id}`)
    const work = wrapper.get('[data-testid="project-work"]').text()

    expect(work).toContain('Peran Uji')
    expect(work).toContain('Tugas uji')
    expect(work).toContain('Peran dan tanggung jawab')
    expect(work).not.toContain('Belum dicantumkan')
  })

  it('menyebut nama tiap kontributor hanya kalau proyeknya dikerjakan lebih dari satu anggota', async () => {
    const contributions = { rayhan: { role: 'Peran A', tasks: [] } }
    store.projects = [{ ...TEAM_PROJECTS[0], memberIds: ['rayhan'], contributions }]
    const solo = (await open(`/project/${TEAM_PROJECTS[0].id}`)).wrapper
    expect(solo.get('[data-testid="project-work"]').text()).not.toContain('Rayhan')

    store.projects = [{ ...TEAM_PROJECTS[0], memberIds: ['rayhan', 'fahry'], contributions }]
    const team = (await open(`/project/${TEAM_PROJECTS[0].id}`)).wrapper
    const work = team.get('[data-testid="project-work"]').text()
    expect(work).toContain('Muhammad Rayhan Garcia Lubis')
    expect(work).toMatch(/Muhamad Fahry Ar Raafi\s*Belum dicantumkan/)
  })

  it('menyembunyikan tahun, masalah, dan solusi yang belum diisi', async () => {
    store.projects = [{ ...TEAM_PROJECTS[0], year: '', problem: '', solution: '' }]
    const detail = (await open(`/project/${TEAM_PROJECTS[0].id}`)).wrapper.text()
    ;['Tahun', 'Masalah', 'Solusi'].forEach((label) => expect(detail).not.toContain(label))

    const { wrapper } = await open('/?anggota=rayhan')
    expect(wrapper.get('[data-testid="project-row"]').text()).toMatch(/Web App$/)
  })

  it('memberi tahu saat proyek atau anggota tidak ditemukan', async () => {
    expect((await open('/project/tidak-ada')).wrapper.text()).toContain('Proyek Tidak Ditemukan')
    expect((await open('/member/tidak-ada')).wrapper.text()).toContain('Anggota Tidak Ditemukan')
  })

  it('menampilkan empat tautan berlogo di profil', async () => {
    const { wrapper } = await open('/member/fahry')
    const links = wrapper.findAll('[data-social]')

    expect(links.map((link) => [link.attributes('data-social'), link.attributes('href')])).toEqual([
      ['github', 'https://github.com/raafisupremacy'],
      ['linkedin', 'https://www.linkedin.com/in/muhamad-fahry-ar-raafi-26a5a62b7'],
      ['email', 'mailto:fahryraafi@gmail.com'],
      ['instagram', 'https://www.instagram.com/fahryraafi/']
    ])
    expect(links.every((link) => link.find('svg').exists())).toBe(true)
  })

  it('menampilkan empat tautan yang sama untuk keenam anggota di daftar kontak', async () => {
    const { wrapper } = await open('/')
    const rows = wrapper
      .findAll('[data-testid="contact-row"]')
      .map((row) => row.findAll('[data-social]').map((link) => link.attributes('data-social')))

    expect(rows).toEqual(Array(6).fill(['github', 'linkedin', 'email', 'instagram']))
  })

  it('tidak menampilkan tautan yang alamatnya kosong', () => {
    const wrapper = mount(SocialLink, { props: { type: 'instagram', member: { name: 'Farhan' } } })
    expect(wrapper.find('a').exists()).toBe(false)
  })
})
