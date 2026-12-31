import axios from 'axios'
import { TEAM_MEMBERS } from '@/data/teamData'
import { TEAM_PROJECTS } from '@/data/projectsData'

// Alamat /api diteruskan Vite ke backend Laravel di http://127.0.0.1:8000 (lihat vite.config.js).
// Batasnya 10 detik karena permintaan pertama bisa lambat saat Vite baru dijalankan.
// Kalau backend mati, Vite langsung membalas error, jadi pengunjung tidak menunggu selama itu.
const apiClient = axios.create({
  baseURL: '/api',
  timeout: 10000,
  headers: { Accept: 'application/json' }
})

// Asal data yang sedang tampil, disimpan di apiMeta.source.
export const API_SOURCE = 'API Laravel'
export const LOCAL_SOURCE = 'Data bawaan'

const wait = (ms) => new Promise((resolve) => setTimeout(resolve, ms))

/** Data bawaan situs: langsung tampil sambil menunggu API, dan jadi cadangan kalau API mati. */
function getLocalData() {
  return {
    members: structuredClone(TEAM_MEMBERS),
    projects: structuredClone(TEAM_PROJECTS)
  }
}

function readList(response) {
  const list = response.data?.data
  if (!Array.isArray(list)) throw new Error('Bentuk data dari API tidak sesuai.')
  return list
}

/** Mengubah error Axios menjadi kalimat yang bisa dibaca pengguna. */
function toReadableError(error) {
  const body = error.response?.data
  const firstInvalid = Object.values(body?.errors ?? {})[0]?.[0]

  if (firstInvalid) return new Error(firstInvalid)
  if (error.response?.status < 500 && body?.message) return new Error(body.message)
  if (error.code === 'ECONNABORTED') {
    return new Error('API terlalu lama membalas. Muat ulang halaman untuk memastikan perubahan tersimpan atau belum.')
  }
  if (body?.message) return new Error('Terjadi kesalahan di backend. Perubahan belum tersimpan.')
  return new Error('Backend tidak terhubung. Perubahan belum tersimpan.')
}

/** Mengirim perubahan ke API dan mengembalikan isi `data` dari balasannya. */
async function send(config) {
  try {
    const response = await apiClient.request(config)
    return response.data?.data
  } catch (error) {
    throw toReadableError(error)
  }
}

/**
 * Mengambil data anggota dan proyek dari API Laravel (GET /api/members dan GET /api/projects).
 * Kalau API mati atau lewat 10 detik, data bawaan yang dipakai.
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

  let data
  let meta
  try {
    const [members, projects] = await Promise.all([
      apiClient.get('/members'),
      apiClient.get('/projects')
    ])
    data = { members: readList(members), projects: readList(projects) }
    // Tabel anggota yang kosong berarti database belum diisi dengan `php artisan migrate --seed`.
    if (!data.members.length) throw new Error('Database belum diisi.')
    meta = {
      status: 'synced',
      httpStatus: projects.status,
      remoteRecordsCount: data.projects.length,
      source: API_SOURCE
    }
  } catch (error) {
    data = getLocalData()
    meta = {
      status: 'fallback',
      httpStatus: error.response?.status ?? 0,
      remoteRecordsCount: 0,
      source: LOCAL_SOURCE
    }
  }

  return {
    ...data,
    meta: {
      ...meta,
      latencyMs: Math.max(1, Date.now() - startedAt),
      syncedAt: new Date().toISOString()
    }
  }
}

/** POST /api/projects. ID proyek dibuat oleh backend. */
function createProject(project, nim) {
  return send({ method: 'post', url: '/projects', data: project, headers: { 'X-Member-Nim': nim } })
}

/** PUT /api/projects/:id */
function updateProject(id, project, nim) {
  return send({
    method: 'put',
    url: `/projects/${encodeURIComponent(id)}`,
    data: project,
    headers: { 'X-Member-Nim': nim }
  })
}

/** DELETE /api/projects/:id */
function deleteProject(id, pin) {
  return send({
    method: 'delete',
    url: `/projects/${encodeURIComponent(id)}`,
    headers: { 'X-Admin-Pin': pin }
  })
}

/** POST /api/projects/reset. Mengembalikan daftar proyek awal. */
function resetProjects(pin) {
  return send({ method: 'post', url: '/projects/reset', headers: { 'X-Admin-Pin': pin } })
}

export default {
  getLocalData,
  fetchPortfolioData,
  createProject,
  updateProject,
  deleteProject,
  resetProjects
}
