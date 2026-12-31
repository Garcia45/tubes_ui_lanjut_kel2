import { defineStore } from 'pinia'
import apiService, { API_SOURCE, LOCAL_SOURCE } from '@/services/apiService'
import { PROJECT_CATEGORIES } from '@/data/projectsData'

const THEME_STORAGE_KEY = 'si2302-collective-theme'
let toastTimer = null
let latestRequest = 0

// Sebagian browser memblokir localStorage. Situs harus tetap jalan, hanya tanpa mengingat tema.
function readTheme() {
  try {
    return window.localStorage.getItem(THEME_STORAGE_KEY)
  } catch {
    return null
  }
}

function saveTheme(value) {
  try {
    window.localStorage.setItem(THEME_STORAGE_KEY, value)
  } catch {
    // Tidak apa-apa: tema tetap berganti untuk kunjungan ini.
  }
}

function normalizeProjectPayload(payload, existing = null) {
  const memberIds = Array.isArray(payload.memberIds) ? [...payload.memberIds] : []
  const techStack = Array.isArray(payload.techStack)
    ? payload.techStack.map((item) => item.trim()).filter(Boolean)
    : []
  const features = Array.isArray(payload.features)
    ? payload.features.map((item) => item.trim()).filter(Boolean)
    : []

  const contributions = {}
  memberIds.forEach((memberId) => {
    const incoming = payload.contributions?.[memberId]
    const previous = existing?.contributions?.[memberId]
    if (incoming) {
      contributions[memberId] = {
        role: (incoming.role ?? '').trim(),
        tasks: (incoming.tasks ?? []).map((t) => t.trim()).filter(Boolean)
      }
    } else if (previous) {
      contributions[memberId] = {
        role: previous.role ?? '',
        tasks: [...(previous.tasks ?? [])]
      }
    } else {
      contributions[memberId] = { role: '', tasks: [] }
    }
  })

  return {
    title: payload.title.trim(),
    category: payload.category,
    status: (payload.status ?? '').trim(),
    summary: payload.summary.trim(),
    problem: (payload.problem ?? '').trim(),
    solution: (payload.solution ?? '').trim(),
    techStack,
    memberIds,
    features,
    flow: existing?.flow ?? null,
    contributions,
    demoUrl: (payload.demoUrl ?? '').trim(),
    repoUrl: (payload.repoUrl ?? '').trim()
  }
}

export const usePortfolioStore = defineStore('portfolio', {
  state: () => ({
    members: [],
    projects: [],
    selectedCategory: 'Semua',
    selectedMemberId: 'all',
    searchQuery: '',
    isLoading: false,
    isMutating: false,
    error: null,
    isDarkMode: false,
    toast: {
      show: false,
      message: '',
      type: 'success'
    },
    apiMeta: {
      status: 'idle',
      httpStatus: null,
      remoteRecordsCount: 0,
      source: '',
      latencyMs: null,
      syncedAt: null
    }
  }),

  getters: {
    categories: () => PROJECT_CATEGORIES,

    filteredProjects(state) {
      const normalizedQuery = state.searchQuery.trim().toLowerCase()

      return state.projects.filter((project) => {
        const matchesCategory =
          state.selectedCategory === 'Semua' || project.category === state.selectedCategory

        const matchesMember =
          !state.selectedMemberId ||
          state.selectedMemberId === 'all' ||
          project.memberIds.includes(state.selectedMemberId)

        if (!normalizedQuery) {
          return matchesCategory && matchesMember
        }

        const contributorNames = project.memberIds
          .map((id) => state.members.find((m) => m.id === id)?.name || '')
          .join(' ')
          .toLowerCase()

        const matchesSearch =
          project.title.toLowerCase().includes(normalizedQuery) ||
          project.summary.toLowerCase().includes(normalizedQuery) ||
          project.category.toLowerCase().includes(normalizedQuery) ||
          project.techStack.some((tech) => tech.toLowerCase().includes(normalizedQuery)) ||
          contributorNames.includes(normalizedQuery)

        return matchesCategory && matchesMember && matchesSearch
      })
    },

    getMemberById(state) {
      return (id) => state.members.find((member) => member.id === id) || null
    },

    getMemberByNim(state) {
      return (nim) => {
        const cleaned = String(nim ?? '').trim()
        if (!cleaned) return null
        return state.members.find((member) => member.nim === cleaned) || null
      }
    },

    getProjectById(state) {
      return (id) => state.projects.find((project) => project.id === id) || null
    },

    getProjectsByMemberId(state) {
      return (memberId) =>
        state.projects.filter((project) => project.memberIds.includes(memberId))
    }
  },

  actions: {
    initDarkMode() {
      // Selalu mulai dari mode terang. Mode gelap hanya aktif kalau pengunjung memilihnya.
      this.isDarkMode = readTheme() === 'dark'
      this.applyThemeClass()
    },

    applyThemeClass() {
      document.documentElement.classList.toggle('dark', this.isDarkMode)
    },

    toggleDarkMode() {
      this.isDarkMode = !this.isDarkMode
      this.applyThemeClass()
      saveTheme(this.isDarkMode ? 'dark' : 'light')
    },

    /**
     * Data tim langsung tampil dan API dicek di belakang layar. Hanya simulasi yang menunggu.
     * Kalau dipanggil lagi sebelum selesai, hanya panggilan terakhir yang dipakai.
     * Mengembalikan false kalau hasilnya sudah tergantikan.
     */
    async fetchPortfolioData(options = {}) {
      const request = ++latestRequest
      this.error = null
      this.isLoading = Boolean(options.simulateMode)
      if (!options.simulateMode) {
        // Data dari API yang sudah tampil tidak diganti data bawaan selama dimuat ulang.
        if (this.apiMeta.source !== API_SOURCE) {
          const local = apiService.getLocalData()
          this.members = local.members
          this.projects = local.projects
          this.apiMeta.source = LOCAL_SOURCE
        }
        this.apiMeta = { ...this.apiMeta, status: 'syncing' }
      }

      try {
        const result = await apiService.fetchPortfolioData({
          simulateMode: options.simulateMode,
          loadingDelayMs: options.loadingDelayMs
        })
        if (request !== latestRequest) return false
        this.members = result.members
        this.projects = result.projects
        this.apiMeta = result.meta
      } catch (err) {
        if (request !== latestRequest) return false
        this.error =
          err?.message || 'Terjadi kesalahan saat mengambil data portofolio. Silakan coba lagi.'
        this.apiMeta = {
          ...this.apiMeta,
          status: 'error'
        }
      }

      this.isLoading = false
      return true
    },

    verifyMemberNim(nim) {
      const member = this.getMemberByNim(nim)
      if (!member) {
        const message = 'NIM tidak terdaftar sebagai anggota Kelompok 2 (SI-23-02).'
        this.showToast(message, 'error')
        throw new Error(message)
      }
      return member
    },

    /**
     * Menjalankan perubahan data lewat API. Data di layar baru berubah setelah API menyimpannya.
     * Kalau gagal, pesannya ditampilkan dan dilempar lagi supaya form tetap terbuka.
     */
    async mutate(request) {
      this.isMutating = true
      try {
        return await request()
      } catch (err) {
        this.showToast(err?.message || 'Perubahan gagal disimpan.', 'error')
        throw err
      } finally {
        this.isMutating = false
      }
    },

    async addProject(payload, verifierNim) {
      const author = this.verifyMemberNim(verifierNim)
      const project = await this.mutate(() =>
        apiService.createProject(normalizeProjectPayload(payload), author.nim)
      )
      this.projects = [project, ...this.projects]
      this.showToast(`Proyek "${project.title}" berhasil ditambahkan oleh ${author.name}.`, 'success')
      return project
    },

    async updateProject(id, payload, verifierNim) {
      const author = this.verifyMemberNim(verifierNim)
      const existing = this.getProjectById(id)
      if (!existing) {
        this.showToast('Proyek tidak ditemukan.', 'error')
        return null
      }

      const project = await this.mutate(() => {
        // Isian ini berasal dari data bawaan, jadi bisa menimpa data yang lebih baru di database.
        if (this.apiMeta.source === LOCAL_SOURCE) {
          throw new Error('Data belum diambil dari API. Jalankan backend, lalu muat ulang halaman sebelum mengubah proyek.')
        }
        return apiService.updateProject(id, normalizeProjectPayload(payload, existing), author.nim)
      })
      this.projects = this.projects.map((item) => (item.id === id ? project : item))
      this.showToast(`Perubahan pada "${project.title}" disimpan oleh ${author.name}.`, 'success')
      return project
    },

    async deleteProject(id, pin) {
      const target = this.getProjectById(id)
      if (!target) {
        this.showToast('Proyek tidak ditemukan.', 'error')
        return false
      }

      await this.mutate(() => apiService.deleteProject(id, pin))
      this.projects = this.projects.filter((item) => item.id !== id)
      this.showToast(`Proyek "${target.title}" berhasil dihapus.`, 'success')
      return true
    },

    async resetProjectsToDefault(pin) {
      this.projects = await this.mutate(() => apiService.resetProjects(pin))
      this.showToast('Daftar proyek dikembalikan ke data awal.', 'info')
    },

    resetFilters() {
      this.selectedCategory = 'Semua'
      this.selectedMemberId = 'all'
      this.searchQuery = ''
    },

    showToast(message, type = 'success', duration = 4200) {
      if (toastTimer) {
        clearTimeout(toastTimer)
        toastTimer = null
      }

      this.toast = {
        show: true,
        message,
        type
      }

      if (duration > 0) {
        toastTimer = setTimeout(() => {
          this.dismissToast()
        }, duration)
      }
    },

    dismissToast() {
      if (toastTimer) {
        clearTimeout(toastTimer)
        toastTimer = null
      }
      this.toast.show = false
    }
  }
})
