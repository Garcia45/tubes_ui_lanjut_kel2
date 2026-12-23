import { existsSync, readFileSync } from 'node:fs'
import { describe, expect, it } from 'vitest'
import { TEAM_MEMBERS } from '@/data/teamData'
import { PROJECT_CATEGORIES, TEAM_PROJECTS } from '@/data/projectsData'

// Menangkap salah ketik saat anggota mengisi datanya, sebelum sampai ke situs.
const memberIds = TEAM_MEMBERS.map((member) => member.id)
const isLink = (value) => /^https:\/\/\S+$/.test(value)
const duplicates = (list) => list.filter((item, index) => list.indexOf(item) !== index)

describe('Data anggota', () => {
  it('memakai ID dan NIM yang berbeda, dan punya warna di main.css', () => {
    const css = readFileSync('src/assets/main.css', 'utf8')
    expect(duplicates(memberIds)).toEqual([])
    expect(duplicates(TEAM_MEMBERS.map((member) => member.nim))).toEqual([])
    memberIds.forEach((id) => expect(css, id).toContain(`--member-${id}:`))
  })

  it('memakai tautan yang benar dan foto yang berkasnya ada', () => {
    TEAM_MEMBERS.forEach(({ id, github, linkedin, instagram, email, photo }) => {
      ;[github, linkedin, instagram].filter(Boolean).forEach((url) => expect(isLink(url), `${id}: ${url}`).toBe(true))
      if (email) expect(email, id).toMatch(/^\S+@\S+\.\S+$/)
      if (photo) expect(existsSync(`public${photo}`), `${id}: ${photo}`).toBe(true)
    })
  })
})

describe('Data proyek', () => {
  it('memakai ID yang berbeda dan aman untuk alamat halaman', () => {
    expect(duplicates(TEAM_PROJECTS.map((project) => project.id))).toEqual([])
    TEAM_PROJECTS.forEach(({ id }) => expect(id).toMatch(/^[a-z0-9]+(-[a-z0-9]+)*$/))
  })

  it.each(TEAM_PROJECTS.map((project) => [project.id, project]))('mengisi %s dengan lengkap dan benar', (id, project) => {
    expect(project.title && project.summary).toBeTruthy()
    expect(PROJECT_CATEGORIES.slice(1)).toContain(project.category)
    expect(project.techStack.length).toBeGreaterThan(0)

    expect(project.memberIds.length).toBeGreaterThan(0)
    project.memberIds.forEach((member) => expect(memberIds).toContain(member))
    Object.keys(project.contributions ?? {}).forEach((member) => expect(project.memberIds).toContain(member))

    if (project.flow) {
      expect(['stairs', 'line', 'box', 'split']).toContain(project.flow.shape)
      expect(duplicates(project.flow.steps)).toEqual([])
      if (project.flow.shape === 'split') expect(project.flow.source).toBeTruthy()
    }
    ;[project.demoUrl, project.repoUrl].filter(Boolean).forEach((url) => expect(isLink(url), url).toBe(true))
  })
})
