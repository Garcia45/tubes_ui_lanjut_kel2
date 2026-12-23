import { describe, it, expect, beforeEach, vi } from 'vitest'
import { setActivePinia, createPinia } from 'pinia'
import { usePortfolioStore } from '@/stores/usePortfolioStore'
import apiService from '@/services/apiService'
import { TEAM_MEMBERS } from '@/data/teamData'

const MOCK_PROJECTS = [
  {
    id: 'simba-inventaris',
    title: 'SIMBA — Sistem Manajemen Inventaris',
    category: 'Web App',
    summary: 'Pelacakan aset laboratorium SI.',
    techStack: ['Vue 3', 'Pinia', 'PostgreSQL'],
    memberIds: ['farhan', 'fahry']
  },
  {
    id: 'si-pulse-analytics',
    title: 'SI-Pulse — Dashboard Analitik',
    category: 'Data',
    summary: 'Visualisasi data akademik.',
    techStack: ['Vue 3', 'FastAPI', 'SQL'],
    memberIds: ['fathir', 'rayhan']
  }
]

describe('usePortfolioStore', () => {
  beforeEach(() => {
    setActivePinia(createPinia())
    vi.restoreAllMocks()
    window.localStorage.clear()
  })

  it('mengambil data anggota dan proyek melalui fetchPortfolioData', async () => {
    vi.spyOn(apiService, 'fetchPortfolioData').mockResolvedValue({
      members: TEAM_MEMBERS,
      projects: MOCK_PROJECTS,
      meta: {
        status: 'synced',
        httpStatus: 200,
        remoteRecordsCount: 6,
        source: 'Mocked API',
        latencyMs: 42,
        syncedAt: '2026-12-22T00:00:00.000Z'
      }
    })

    const store = usePortfolioStore()
    await store.fetchPortfolioData()

    expect(store.isLoading).toBe(false)
    expect(store.error).toBeNull()
    expect(store.members).toHaveLength(6)
    expect(store.projects).toHaveLength(2)
    expect(store.apiMeta.status).toBe('synced')
  })

  it('menangani error state dengan benar ketika fetchPortfolioData gagal', async () => {
    vi.spyOn(apiService, 'fetchPortfolioData').mockRejectedValue(
      new Error('Gagal terhubung ke layanan API (HTTP 503)')
    )

    const store = usePortfolioStore()
    await store.fetchPortfolioData({ simulateMode: 'error' })

    expect(store.isLoading).toBe(false)
    expect(store.error).toBe('Gagal terhubung ke layanan API (HTTP 503)')
    expect(store.apiMeta.status).toBe('error')
  })

  it('memfilter proyek berdasarkan kategori, searchQuery, dan anggota (filteredProjects)', () => {
    const store = usePortfolioStore()
    store.members = [...TEAM_MEMBERS]
    store.projects = [...MOCK_PROJECTS]

    // Filter kategori 'Web App'
    store.selectedCategory = 'Web App'
    expect(store.filteredProjects).toHaveLength(1)
    expect(store.filteredProjects.every((p) => p.category === 'Web App')).toBe(true)

    // Filter searchQuery berdasarkan tech stack 'Pinia'
    store.selectedCategory = 'Semua'
    store.searchQuery = 'Pinia'
    expect(store.filteredProjects).toHaveLength(1)
    expect(
      store.filteredProjects.every((p) =>
        p.techStack.some((t) => t.toLowerCase().includes('pinia'))
      )
    ).toBe(true)

    // Filter per anggota (Farhan)
    store.searchQuery = ''
    store.selectedMemberId = 'farhan'
    expect(store.filteredProjects).toHaveLength(1)
    expect(store.filteredProjects.every((p) => p.memberIds.includes('farhan'))).toBe(true)

    // Pencarian yang tidak cocok menghasilkan array kosong
    store.searchQuery = 'kata-kunci-tidak-ada-xyz'
    expect(store.filteredProjects).toHaveLength(0)
  })

  it('mengembalikan seluruh state filter ke default saat resetFilters dipanggil', () => {
    const store = usePortfolioStore()
    store.members = [...TEAM_MEMBERS]
    store.projects = [...MOCK_PROJECTS]

    store.selectedCategory = 'Data'
    store.selectedMemberId = 'fathir'
    store.searchQuery = 'FastAPI'

    store.resetFilters()

    expect(store.selectedCategory).toBe('Semua')
    expect(store.selectedMemberId).toBe('all')
    expect(store.searchQuery).toBe('')
    expect(store.filteredProjects).toHaveLength(MOCK_PROJECTS.length)
  })

  it('menyimpan preferensi Dark Mode ke localStorage saat toggleDarkMode dipanggil', () => {
    const store = usePortfolioStore()
    expect(store.isDarkMode).toBe(false)

    store.toggleDarkMode()
    expect(store.isDarkMode).toBe(true)
    expect(window.localStorage.getItem('si2302-collective-theme')).toBe('dark')
    expect(document.documentElement.classList.contains('dark')).toBe(true)

    store.toggleDarkMode()
    expect(store.isDarkMode).toBe(false)
    expect(window.localStorage.getItem('si2302-collective-theme')).toBe('light')
    expect(document.documentElement.classList.contains('dark')).toBe(false)
  })

  it('selalu mulai dari mode terang walau perangkat memakai mode gelap', () => {
    vi.stubGlobal('matchMedia', () => ({ matches: true }))
    const store = usePortfolioStore()

    store.initDarkMode()

    expect(store.isDarkMode).toBe(false)
    expect(document.documentElement.classList.contains('dark')).toBe(false)
    vi.unstubAllGlobals()
  })

  it('tetap mengingat mode gelap yang dipilih pengunjung', () => {
    window.localStorage.setItem('si2302-collective-theme', 'dark')
    const store = usePortfolioStore()

    store.initDarkMode()

    expect(store.isDarkMode).toBe(true)
  })

  it('tetap berjalan saat browser memblokir localStorage', () => {
    const blocked = () => {
      throw new Error('SecurityError')
    }
    vi.spyOn(Storage.prototype, 'getItem').mockImplementation(blocked)
    vi.spyOn(Storage.prototype, 'setItem').mockImplementation(blocked)

    const store = usePortfolioStore()
    store.initDarkMode()
    expect(store.isDarkMode).toBe(false)
    store.toggleDarkMode()
    expect(store.isDarkMode).toBe(true)
  })

  it('hanya memakai hasil permintaan terakhir saat simulasi ditekan bertumpuk', async () => {
    let finishFirst
    vi.spyOn(apiService, 'fetchPortfolioData')
      .mockImplementationOnce(() => new Promise((resolve) => (finishFirst = resolve)))
      .mockRejectedValueOnce(new Error('HTTP 503'))

    const store = usePortfolioStore()
    const first = store.fetchPortfolioData({ simulateMode: 'loading' })
    expect(await store.fetchPortfolioData({ simulateMode: 'error' })).toBe(true)

    finishFirst({ members: TEAM_MEMBERS, projects: [], meta: { status: 'synced' } })
    expect(await first).toBe(false)
    expect(store.error).toBe('HTTP 503')
    expect(store.apiMeta.status).toBe('error')
    expect(store.isLoading).toBe(false)
  })

  it('langsung menampilkan data tim tanpa menunggu API, kecuali saat simulasi loading', async () => {
    let finish
    vi.spyOn(apiService, 'fetchPortfolioData').mockImplementation(
      () => new Promise((resolve) => (finish = resolve))
    )

    const store = usePortfolioStore()
    const request = store.fetchPortfolioData()
    expect(store.isLoading).toBe(false)
    expect(store.members).toHaveLength(6)
    expect(store.projects.length).toBeGreaterThan(0)
    expect(store.apiMeta.status).toBe('syncing')

    finish({ members: TEAM_MEMBERS, projects: MOCK_PROJECTS, meta: { status: 'synced' } })
    await request
    expect(store.apiMeta.status).toBe('synced')

    store.fetchPortfolioData({ simulateMode: 'loading' })
    expect(store.isLoading).toBe(true)
  })
})
