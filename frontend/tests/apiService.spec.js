import { existsSync, readFileSync } from 'node:fs'
import { createServer } from 'node:http'
import { afterAll, beforeAll, beforeEach, describe, expect, it, vi } from 'vitest'
import { TEAM_MEMBERS } from '@/data/teamData'
import { TEAM_PROJECTS } from '@/data/projectsData'

// Server HTTP sungguhan yang menirukan Laravel, supaya Axios ikut diuji.
let server
let reply
let requests
let apiService

beforeAll(async () => {
  server = createServer((req, res) => {
    let body = ''
    req.on('data', (chunk) => (body += chunk))
    req.on('end', () => {
      const cors = {
        'Access-Control-Allow-Origin': '*',
        'Access-Control-Allow-Headers': '*, content-type, x-member-nim, x-admin-pin',
        'Access-Control-Allow-Methods': '*, PUT, DELETE'
      }
      if (req.method === 'OPTIONS') return res.writeHead(204, cors).end()
      requests.push({ method: req.method, url: req.url, headers: req.headers, body: body && JSON.parse(body) })
      const [status, data] = reply(req)
      res.writeHead(status, { ...cors, 'Content-Type': 'application/json' })
      res.end(typeof data === 'string' ? data : JSON.stringify(data))
    })
  })
  await new Promise((resolve) => server.listen(0, '127.0.0.1', resolve))
  const baseURL = `http://127.0.0.1:${server.address().port}/api`

  const axios = (await import('axios')).default
  const create = axios.create.bind(axios)
  vi.spyOn(axios, 'create').mockImplementation((config) => create({ ...config, baseURL }))
  vi.resetModules()
  vi.doMock('axios', () => ({ default: axios }))
  apiService = (await import('@/services/apiService')).default
})

afterAll(() => {
  vi.doUnmock('axios')
  server.close()
})

beforeEach(() => {
  requests = []
})

describe('apiService', () => {
  it('mengambil anggota dan proyek dari API', async () => {
    reply = (req) => [200, { data: req.url === '/api/members' ? [{ id: 'a' }] : [{ id: 'dari-api' }] }]
    const result = await apiService.fetchPortfolioData()

    expect(requests.map((item) => item.url).sort()).toEqual(['/api/members', '/api/projects'])
    expect(result.projects).toEqual([{ id: 'dari-api' }])
    expect(result.meta).toMatchObject({ status: 'synced', httpStatus: 200, remoteRecordsCount: 1 })
  })

  it.each([
    ['backend error', () => [500, { message: 'Server Error' }]],
    ['balasan bukan data', () => [200, '"halaman html"']],
    ['database belum diisi', () => [200, { data: [] }]]
  ])('memakai data bawaan saat %s', async (_, answer) => {
    reply = answer
    const result = await apiService.fetchPortfolioData()
    expect(result.meta.status).toBe('fallback')
    expect(result.members).toEqual(TEAM_MEMBERS)
    expect(result.projects).toEqual(TEAM_PROJECTS)
  })

  it('mengirim NIM dan PIN lewat header, bukan lewat alamat', async () => {
    reply = () => [200, { data: { id: 'x' } }]
    await apiService.createProject({ title: 'Baru' }, '123')
    await apiService.updateProject('x', { title: 'Ubah' }, '123')
    await apiService.deleteProject('x', '456')
    await apiService.resetProjects('456')

    expect(requests.map(({ method, url }) => `${method} ${url}`)).toEqual([
      'POST /api/projects',
      'PUT /api/projects/x',
      'DELETE /api/projects/x',
      'POST /api/projects/reset'
    ])
    expect(requests[0].body).toEqual({ title: 'Baru' })
    expect(requests[0].headers['x-member-nim']).toBe('123')
    expect(requests[2].headers['x-admin-pin']).toBe('456')
  })

  it('tetap mendapat jawaban backend saat PIN berisi huruf yang tidak lazim', async () => {
    reply = () => [403, { message: 'Kode PIN salah.' }]
    await expect(apiService.deleteProject('x', 'π→🚀')).rejects.toThrow('Kode PIN salah.')
  })

  it.each([
    [[403, { message: 'Kode PIN salah.' }], 'Kode PIN salah.'],
    [[422, { message: 'x', errors: { title: ['Judul proyek minimal 3 karakter.'] } }], 'Judul proyek minimal 3 karakter.'],
    [[500, { message: 'SQLSTATE rahasia' }], 'Terjadi kesalahan di backend. Perubahan belum tersimpan.'],
    [[500, '""'], 'Backend tidak terhubung. Perubahan belum tersimpan.']
  ])('mengubah balasan gagal menjadi pesan yang jelas (%#)', async (answer, message) => {
    reply = () => answer
    await expect(apiService.deleteProject('x', '1')).rejects.toThrow(message)
  })
})

describe('Data awal backend', () => {
  it('sama dengan data di src/data (jalankan npm run data:export kalau gagal)', () => {
    const read = (name) => JSON.parse(readFileSync(`../backend/database/data/${name}.json`, 'utf8'))
    expect(existsSync('../backend/database/data/members.json')).toBe(true)
    expect(read('members')).toEqual(TEAM_MEMBERS)
    expect(read('projects')).toEqual(TEAM_PROJECTS)
  })
})
