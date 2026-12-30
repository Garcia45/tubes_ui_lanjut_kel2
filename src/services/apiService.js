import axios from 'axios'
import { TEAM_MEMBERS } from '@/data/teamData'
import { TEAM_PROJECTS } from '@/data/projectsData'

const API_BASE_URL = 'https://jsonplaceholder.typicode.com'
export const PROJECTS_STORAGE_KEY = 'si2302-collective-projects-v1'
const KNOWN_DEFAULTS_KEY = 'si2302-collective-known-defaults-v1'

// Data tim ada di situs ini sendiri, jadi pengunjung tidak perlu menunggu API publik terlalu lama.
const apiClient = axios.create({
  baseURL: API_BASE_URL,
  timeout: 3000,
  headers: {
    'Content-Type': 'application/json'
  }
})

function cloneProject(project) {
  return {
    ...project,
    techStack: [...(project.techStack ?? [])],
    memberIds: [...(project.memberIds ?? [])],
    features: [...(project.features ?? [])],
    flow: project.flow
      ? { ...project.flow, steps: [...(project.flow.steps ?? [])] }
      : undefined,
    contributions: project.contributions
      ? Object.fromEntries(
          Object.entries(project.contributions).map(([memberId, entry]) => [
            memberId,
            { role: entry?.role ?? '', tasks: [...(entry?.tasks ?? [])] }
          ])
        )
      : {}
  }
}

function isValidStoredProject(item) {
  return Boolean(
    item &&
      typeof item === 'object' &&
      typeof item.id === 'string' &&
      item.id.trim() &&
      typeof item.title === 'string' &&
      typeof item.summary === 'string' &&
      typeof item.category === 'string'
  )
}

function readKnownDefaultIds() {
  if (typeof window === 'undefined') return null
  try {
    const raw = window.localStorage.getItem(KNOWN_DEFAULTS_KEY)
    if (!raw) return null
    const parsed = JSON.parse(raw)
    return Array.isArray(parsed) ? parsed.filter((id) => typeof id === 'string') : null
  } catch {
    return null
  }
}

function readSavedProjects() {
  if (typeof window === 'undefined') return null
  try {
    const raw = window.localStorage.getItem(PROJECTS_STORAGE_KEY)
    if (!raw) return null
    const parsed = JSON.parse(raw)
    if (!Array.isArray(parsed)) return null

    const validSaved = parsed.filter(isValidStoredProject).map(cloneProject)
    if (!validSaved.length && parsed.length > 0) return null

    const savedIds = new Set(validSaved.map((item) => item.id))
    const knownDefaults = readKnownDefaultIds()
    // Jika belum ada daftar knownDefaults (cache lama), gabungkan proyek baru dari kode
    // yang belum pernah ada di cache agar proyek baru dari Git tidak hilang.
    const knownSet = new Set(knownDefaults ?? validSaved.map((item) => item.id))
    const newDefaults = TEAM_PROJECTS.filter(
      (item) => !savedIds.has(item.id) && !knownSet.has(item.id)
    ).map(cloneProject)

    return newDefaults.length ? [...validSaved, ...newDefaults] : validSaved
  } catch {
    return null
  }
}

function saveProjects(projects) {
  if (typeof window === 'undefined') return
  try {
    window.localStorage.setItem(PROJECTS_STORAGE_KEY, JSON.stringify(projects))
    window.localStorage.setItem(
      KNOWN_DEFAULTS_KEY,
      JSON.stringify(TEAM_PROJECTS.map((item) => item.id))
    )
  } catch {
    // Tetap berjalan di memori sesi ini bila localStorage diblokir browser.
  }
}

function clearSavedProjects() {
  if (typeof window === 'undefined') return
  try {
    window.localStorage.removeItem(PROJECTS_STORAGE_KEY)
    window.localStorage.removeItem(KNOWN_DEFAULTS_KEY)
  } catch {
    // Abaikan bila localStorage tidak tersedia.
  }
}

function getDefaultProjects() {
  return TEAM_PROJECTS.map(cloneProject)
}

/** Data tim yang disimpan di situs ini (plus perubahan CRUD lokal bila ada). */
function getLocalData() {
  const saved = readSavedProjects()
  return {
    members: TEAM_MEMBERS.map((member) => ({ ...member })),
    projects: saved ?? getDefaultProjects(),
    hasCustomProjects: Boolean(saved)
  }
}

/** Membuat ID slug URL-safe yang unik untuk proyek baru. */
export function createProjectSlug(title, existingIds = []) {
  const base =
    String(title || 'proyek-baru')
      .toLowerCase()
      .normalize('NFD')
      .replace(/[\u0300-\u036f]/g, '')
      .replace(/[^a-z0-9]+/g, '-')
      .replace(/^-+|-+$/g, '')
      .slice(0, 48) || 'proyek-baru'

  if (!existingIds.includes(base)) return base
  let suffix = 2
  while (existingIds.includes(`${base}-${suffix}`)) {
    suffix += 1
  }
  return `${base}-${suffix}`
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
  const local = getLocalData()

  return {
    members: local.members,
    projects: local.projects,
    hasCustomProjects: local.hasCustomProjects,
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

/** Mengirim permintaan HTTP POST saat menambahkan proyek baru. */
async function createProject(project) {
  let httpStatus = 201
  try {
    const response = await apiClient.post('/posts', {
      title: project.title,
      body: project.summary,
      category: project.category,
      memberIds: project.memberIds
    })
    httpStatus = response.status || 201
  } catch {
    httpStatus = 0
  }

  return { project: cloneProject(project), httpStatus }
}

/** Mengirim permintaan HTTP PUT saat memperbarui data proyek. */
async function updateProject(id, project) {
  let httpStatus = 200
  try {
    const response = await apiClient.put('/posts/1', {
      id,
      title: project.title,
      body: project.summary,
      category: project.category,
      memberIds: project.memberIds
    })
    httpStatus = response.status || 200
  } catch {
    httpStatus = 0
  }

  return { project: cloneProject(project), httpStatus }
}

/** Mengirim permintaan HTTP DELETE saat menghapus proyek. */
async function deleteProject(id) {
  let httpStatus = 200
  try {
    const response = await apiClient.delete('/posts/1')
    httpStatus = response.status || 200
  } catch {
    httpStatus = 0
  }

  return { id, httpStatus }
}

export default {
  getLocalData,
  getDefaultProjects,
  readSavedProjects,
  saveProjects,
  clearSavedProjects,
  createProjectSlug,
  fetchPortfolioData,
  createProject,
  updateProject,
  deleteProject
}
