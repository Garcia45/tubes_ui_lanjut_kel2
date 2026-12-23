import axios from 'axios'
import { TEAM_MEMBERS } from '@/data/teamData'
import { TEAM_PROJECTS } from '@/data/projectsData'

const API_BASE_URL = 'https://jsonplaceholder.typicode.com'

// Data tim ada di situs ini sendiri, jadi pengunjung tidak perlu menunggu API publik terlalu lama.
const apiClient = axios.create({
  baseURL: API_BASE_URL,
  timeout: 3000,
  headers: {
    'Content-Type': 'application/json'
  }
})

/** Data tim yang disimpan di situs ini, jadi bisa tampil tanpa menunggu API. */
function getLocalData() {
  return {
    members: TEAM_MEMBERS.map((member) => ({ ...member })),
    projects: TEAM_PROJECTS.map((project) => ({ ...project }))
  }
}

const wait = (ms) => new Promise((resolve) => setTimeout(resolve, ms))

/**
 * Mengambil data portofolio tim melalui layer service asinkron.
 * Menggabungkan dataset terstruktur Kelompok 2 SI-23-02 dengan HTTP GET nyata ke
 * JSONPlaceholder Public API untuk memvalidasi siklus request-response, latency, dan error handling.
 *
 * @param {Object} options
 * @param {'normal'|'loading'|'error'} [options.simulateMode='normal']
 * @param {number} [options.loadingDelayMs=2400]
 */
async function fetchPortfolioData({ simulateMode = 'normal', loadingDelayMs = 2400 } = {}) {
  const startedAt = Date.now()

  if (simulateMode === 'error') {
    await wait(550)
    const error = new Error(
      'Gagal terhubung ke layanan API (HTTP 503 Service Unavailable). Simulasi error aktif — klik "Coba Lagi" untuk memulihkan data.'
    )
    error.code = 'SIMULATED_API_ERROR'
    throw error
  }

  if (simulateMode === 'loading') {
    await wait(loadingDelayMs)
  }

  let httpStatus = 200
  let remoteRecordsCount = 0
  let syncSource = 'JSONPlaceholder Public API + Curated SI-23-02 Dataset'

  try {
    const response = await apiClient.get('/posts', {
      params: { _limit: 6 }
    })
    httpStatus = response.status || 200
    remoteRecordsCount = Array.isArray(response.data) ? response.data.length : 0
  } catch (networkErr) {
    // Graceful degradation jika lingkungan offline / firewall kampus memblokir API publik,
    // namun tetap melaporkan status fallback pada metadata sistem.
    httpStatus = networkErr?.response?.status || 0
    syncSource = 'Local Curated Dataset (Offline Fallback)'
  }

  const latencyMs = Math.max(1, Date.now() - startedAt)

  return {
    ...getLocalData(),
    meta: {
      status: httpStatus === 200 ? 'synced' : 'fallback',
      httpStatus,
      remoteRecordsCount,
      source: syncSource,
      latencyMs,
      syncedAt: new Date().toISOString()
    }
  }
}

export default {
  getLocalData,
  fetchPortfolioData
}
