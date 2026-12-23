import { sectionSelector } from '@/utils/scroll'

/** Warna milik anggota. Nilainya ada di src/assets/main.css (--member-<id>). */
export function memberBand(memberId) {
  return { '--band': `var(--member-${memberId}, var(--idle))` }
}

/** Proyek yang dikerjakan lebih dari satu anggota adalah proyek kelompok, tanpa satu pemilik. */
export function isGroupProject(project) {
  return (project?.memberIds?.length ?? 0) > 1
}

/** Proyek pribadi memakai warna pemiliknya, proyek kelompok memakai warna netral. */
export function projectBand(project) {
  if (isGroupProject(project)) return { '--band': 'var(--group)' }
  return memberBand(project?.memberIds?.[0])
}

/** "HRMS Antara — Human Resource…" menjadi nama pendek dan penjelasannya. */
export function splitTitle(title = '') {
  const [name, ...rest] = title.split(' — ')
  return { name, subtitle: rest.join(' — ') }
}

/** JPG selalu punya latar, jadi fotonya mengisi penuh kotak. PNG transparan tidak. */
export function hasFullPhoto(member) {
  return /\.jpe?g$/i.test(member?.photo ?? '')
}

/**
 * Buka bagian tertentu di Beranda. Kalau alamatnya sudah sama, router tidak menggulir lagi,
 * jadi digulir langsung.
 */
export async function goToHomeSection(router, hash) {
  const current = router.currentRoute.value
  if (current.path === '/' && current.hash === hash) {
    document.querySelector(sectionSelector(hash))?.scrollIntoView({ behavior: 'smooth' })
    return
  }
  await router.push({ path: '/', hash })
}
