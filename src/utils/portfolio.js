/** Warna milik anggota. Nilainya ada di src/assets/main.css (--member-<id>). */
export function memberBand(memberId) {
  return { '--band': `var(--member-${memberId}, var(--idle))` }
}

/** Warna proyek mengikuti pemiliknya, yaitu ID pertama di `memberIds`. */
export function projectBand(project) {
  return memberBand(project?.memberIds?.[0])
}

/** "HRMS Antara — Human Resource…" menjadi nama pendek dan penjelasannya. */
export function splitTitle(title = '') {
  const [name, ...rest] = title.split(' — ')
  return { name, subtitle: rest.join(' — ') }
}

/** Nama panggilan untuk judul seperti "Proyek Rayhan". */
export function shortName(member) {
  return member?.nickname || member?.name || ''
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
    document.querySelector(hash)?.scrollIntoView({ behavior: 'smooth' })
    return
  }
  await router.push({ path: '/', hash })
}
