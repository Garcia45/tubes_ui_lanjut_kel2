import { defineStore } from 'pinia'
import apiService, { createProjectSlug } from '@/services/apiService'
import { PROJECT_CATEGORIES } from '@/data/projectsData'

const THEME_STORAGE_KEY = 'si2302-collective-theme'
export const ADMIN_ACTION_PIN = '121007'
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
    id: existing?.id ?? payload.id,
    title: payload.title.trim(),
    category: payload.category,
    status: (payload.status ?? '').trim() || (memberIds.length > 1 ? 'Proyek kelompok' : 'Proyek individu'),
    summary: payload.summary.trim(),
    problem: (payload.problem ?? '').trim(),
    solution: (payload.solution ?? '').trim(),
    techStack,
    memberIds,
    features,
    flow: existing?.flow,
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
    hasCustomProjects: false,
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
        const local = apiService.getLocalData()
        this.members = local.members
        this.projects = local.projects
        this.hasCustomProjects = Boolean(local.hasCustomProjects)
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
        this.hasCustomProjects = Boolean(result.hasCustomProjects)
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

    verifyAdminPin(pin) {
      const cleaned = String(pin ?? '').trim()
      if (cleaned !== ADMIN_ACTION_PIN) {
        const message = 'Kode PIN salah. Masukkan PIN yang benar untuk menghapus atau mereset data.'
        this.showToast(message, 'error')
        throw new Error(message)
      }
      return true
    },

    async addProject(payload, verifierNim) {
      const author = this.verifyMemberNim(verifierNim)
      this.isMutating = true
      try {
        const existingIds = this.projects.map((item) => item.id)
        const id = createProjectSlug(payload.title, existingIds)
        const normalized = normalizeProjectPayload({ ...payload, id })
        const { project } = await apiService.createProject(normalized)
        this.projects = [project, ...this.projects]
        apiService.saveProjects(this.projects)
        this.hasCustomProjects = true
        this.showToast(`Proyek "${project.title}" berhasil ditambahkan oleh ${author.name}.`, 'success')
        return project
      } catch (err) {
        this.showToast(err?.message || 'Gagal menambahkan proyek.', 'error')
        throw err
      } finally {
        this.isMutating = false
      }
    },

    async updateProject(id, payload, verifierNim) {
      const author = this.verifyMemberNim(verifierNim)
      const index = this.projects.findIndex((item) => item.id === id)
      if (index === -1) {
        this.showToast('Proyek tidak ditemukan.', 'error')
        return null
      }

      this.isMutating = true
      try {
        const existing = this.projects[index]
        const normalized = normalizeProjectPayload(payload, existing)
        const { project } = await apiService.updateProject(id, normalized)
        const next = [...this.projects]
        next[index] = project
        this.projects = next
        apiService.saveProjects(this.projects)
        this.hasCustomProjects = true
        this.showToast(`Perubahan pada "${project.title}" disimpan oleh ${author.name}.`, 'success')
        return project
      } catch (err) {
        this.showToast(err?.message || 'Gagal menyimpan perubahan proyek.', 'error')
        throw err
      } finally {
        this.isMutating = false
      }
    },

    async deleteProject(id, pin) {
      this.verifyAdminPin(pin)
      const target = this.projects.find((item) => item.id === id)
      if (!target) {
        this.showToast('Proyek tidak ditemukan.', 'error')
        return false
      }

      this.isMutating = true
      try {
        await apiService.deleteProject(id)
        this.projects = this.projects.filter((item) => item.id !== id)
        apiService.saveProjects(this.projects)
        this.hasCustomProjects = true
        this.showToast(`Proyek "${target.title}" berhasil dihapus.`, 'success')
        return true
      } catch (err) {
        this.showToast(err?.message || 'Gagal menghapus proyek.', 'error')
        throw err
      } finally {
        this.isMutating = false
      }
    },

    resetProjectsToDefault(pin) {
      this.verifyAdminPin(pin)
      apiService.clearSavedProjects()
      this.projects = apiService.getDefaultProjects()
      this.hasCustomProjects = false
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
