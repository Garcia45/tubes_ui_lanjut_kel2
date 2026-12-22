import axios from 'axios'
import { TEAM_MEMBERS } from '@/data/teamData'
import { TEAM_PROJECTS } from '@/data/projectsData'

export const API_BASE_URL = 'https://jsonplaceholder.typicode.com'

export const apiClient = axios.create({
  baseURL: API_BASE_URL,
  timeout: 6000,
  headers: {
    'Content-Type': 'application/json'
  }
})

const wait = (ms) => new Promise((resolve) => setTimeout(resolve, ms))

/**
 * Mengambil data portofolio tim (6 anggota & 6+ proyek) melalui layer service asinkron.
 * Menggabungkan dataset terstruktur Kelompok 2 SI-23-02 dengan HTTP GET nyata ke
 * JSONPlaceholder Public API untuk memvalidasi siklus request-response, latency, dan error handling.
 *
 * @param {Object} options
 * @param {'normal'|'loading'|'error'} [options.simulateMode='normal']
 * @param {number} [options.loadingDelayMs=2400]
 */
export async function fetchPortfolioData({ simulateMode = 'normal', loadingDelayMs = 2400 } = {}) {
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
    members: TEAM_MEMBERS.map((member) => ({ ...member })),
    projects: TEAM_PROJECTS.map((project, index) => ({
      ...project,
      remoteSyncId: index + 1
    })),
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

/**
 * Mengirim pesan kolaborasi/kontak ke public endpoint JSONPlaceholder (POST /posts)
 * untuk mensimulasikan integrasi HTTP POST dengan payload terstruktur.
 */
export async function submitContactMessage(payload) {
  const body = {
    title: `[SI-23-02 Collective] Pesan dari ${payload.name}`,
    body: payload.message,
    email: payload.email,
    senderName: payload.name,
    team: 'Kelompok 2 (SI-23-02)',
    submittedAt: new Date().toISOString()
  }

  try {
    const response = await apiClient.post('/posts', body)
    return {
      ok: true,
      id: response.data?.id ?? Date.now(),
      status: response.status || 201,
      receivedAt: body.submittedAt
    }
  } catch (err) {
    // Jika gagal koneksi karena offline, tetap kembalikan pesan error yang informatif
    const message =
      err?.code === 'ECONNABORTED'
        ? 'Permintaan timeout. Silakan coba kirim ulang beberapa saat lagi.'
        : 'Gagal mengirim pesan ke server API. Periksa koneksi internet Anda.'
    throw new Error(message)
  }
}

export default {
  fetchPortfolioData,
  submitContactMessage
}
