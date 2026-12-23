import { defineStore } from 'pinia'
import apiService from '@/services/apiService'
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

export const usePortfolioStore = defineStore('portfolio', {
  state: () => ({
    members: [],
    projects: [],
    selectedCategory: 'Semua',
    selectedMemberId: 'all',
    searchQuery: '',
    isLoading: false,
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
        Object.assign(this, apiService.getLocalData())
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
