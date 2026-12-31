// Menyalin data tim ke JSON supaya bisa dibaca seeder Laravel. Jalankan di folder frontend: npm run data:export
import { mkdirSync, writeFileSync } from 'node:fs'
import { TEAM_MEMBERS } from '../src/data/teamData.js'
import { TEAM_PROJECTS } from '../src/data/projectsData.js'

const folder = new URL('../../backend/database/data/', import.meta.url)
mkdirSync(folder, { recursive: true })

for (const [name, data] of [['members', TEAM_MEMBERS], ['projects', TEAM_PROJECTS]]) {
  writeFileSync(new URL(`${name}.json`, folder), JSON.stringify(data, null, 2) + '\n')
  console.log(`${name}.json: ${data.length} data`)
}
