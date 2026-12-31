const STORAGE_KEY = 'si2302-collective-scroll'

/**
 * Bagian Beranda untuk alamat seperti '/#kontak'. ID-nya sengaja berbeda dari alamat: kalau sama,
 * browser meloncat sendiri ke bagian itu setiap refresh.
 */
export const sectionSelector = (hash) => `#bagian-${hash.slice(1)}`

const currentUrl = () => window.location.pathname + window.location.search + window.location.hash

/**
 * Catat posisi gulir saat halaman ditinggalkan. Vue Router mencatatnya di riwayat browser,
 * tetapi catatan itu tidak tersimpan saat halaman di-refresh.
 */
export function rememberScroll() {
  const save = () => {
    try {
      const position = { url: currentUrl(), left: window.scrollX, top: window.scrollY }
      window.sessionStorage.setItem(STORAGE_KEY, JSON.stringify(position))
    } catch {
      // Penyimpanan diblokir: halaman tetap jalan, hanya posisinya tidak diingat.
    }
  }
  window.addEventListener('pagehide', save)
  return () => window.removeEventListener('pagehide', save)
}

/** Posisi gulir sebelum refresh, atau null kalau halaman dibuka dengan cara lain. */
export function getScrollBeforeReload() {
  if (performance.getEntriesByType?.('navigation')[0]?.type !== 'reload') return null
  try {
    const { url, left, top } = JSON.parse(window.sessionStorage.getItem(STORAGE_KEY)) ?? {}
    return url === currentUrl() ? { left, top } : null
  } catch {
    return null
  }
}
