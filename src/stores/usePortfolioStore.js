import { defineStore } from 'pinia'
import apiService from '@/services/apiService'
import { PROJECT_CATEGORIES } from '@/data/projectsData'

const THEME_STORAGE_KEY = 'si2302-collective-theme'
let toastTimer = null

export const usePortfolioStore = defineStore('portfolio', {
  state: () => ({
    members: [],
    projects: [],
    selectedCategory: 'All',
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
    },
    simulationMode: 'normal'
  }),

  getters: {
    categories: () => PROJECT_CATEGORIES,

    filteredProjects(state) {
      const normalizedQuery = state.searchQuery.trim().toLowerCase()

      return state.projects.filter((project) => {
        const matchesCategory =
          state.selectedCategory === 'All' || project.category === state.selectedCategory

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
    },

    hasActiveFilters(state) {
      return (
        state.selectedCategory !== 'All' ||
        (state.selectedMemberId !== 'all' && state.selectedMemberId !== '') ||
        state.searchQuery.trim().length > 0
      )
    }
  },

  actions: {
    initDarkMode() {
      if (typeof window === 'undefined') return
      const savedTheme = window.localStorage.getItem(THEME_STORAGE_KEY)
      if (savedTheme === 'dark') {
        this.isDarkMode = true
      } else if (savedTheme === 'light') {
        this.isDarkMode = false
      } else {
        this.isDarkMode =
          typeof window.matchMedia === 'function' &&
          window.matchMedia('(prefers-color-scheme: dark)').matches
      }
      this.applyThemeClass()
    },

    applyThemeClass() {
      if (typeof document === 'undefined') return
      document.documentElement.classList.toggle('dark', this.isDarkMode)
    },

    toggleDarkMode() {
      this.isDarkMode = !this.isDarkMode
      this.applyThemeClass()
      if (typeof window !== 'undefined') {
        window.localStorage.setItem(THEME_STORAGE_KEY, this.isDarkMode ? 'dark' : 'light')
      }
    },

    async fetchPortfolioData(options = {}) {
      const mode = options.simulateMode || 'normal'
      this.simulationMode = mode
      this.isLoading = true
      this.error = null

      try {
        const result = await apiService.fetchPortfolioData({
          simulateMode: mode,
          loadingDelayMs: options.loadingDelayMs
        })
        this.members = result.members
        this.projects = result.projects
        this.apiMeta = result.meta
        this.simulationMode = 'normal'
      } catch (err) {
        this.error =
          err?.message || 'Terjadi kesalahan saat mengambil data portofolio. Silakan coba lagi.'
        this.apiMeta = {
          ...this.apiMeta,
          status: 'error'
        }
      } finally {
        this.isLoading = false
      }
    },

    resetFilters() {
      this.selectedCategory = 'All'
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
    },

    async submitContactForm(payload) {
      try {
        const result = await apiService.submitContactMessage(payload)
        this.showToast(
          `Terima kasih ${payload.name}! Pesan kolaborasi Anda berhasil dikirim (Ref #${result.id}).`,
          'success'
        )
        return result
      } catch (err) {
        const errorMessage = err?.message || 'Gagal mengirim pesan. Silakan coba kembali.'
        this.showToast(errorMessage, 'error')
        throw err
      }
    }
  }
})
