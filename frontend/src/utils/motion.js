import { nextTick } from 'vue'

function canTransition() {
  return (
    typeof document !== 'undefined' &&
    typeof document.startViewTransition === 'function' &&
    !document.hidden &&
    !window.matchMedia('(prefers-reduced-motion: reduce)').matches
  )
}

/** Jalankan perubahan tampilan dengan peralihan halus, atau langsung kalau tidak didukung. */
export function withTransition(update) {
  if (!canTransition()) return update()
  const transition = document.startViewTransition(update)
  // Peralihan yang terpotong klik berikutnya itu wajar, jadi bukan error.
  transition.ready.catch(() => {})
  transition.finished.catch(() => {})
  return transition.updateCallbackDone
}

/** Peralihan antarhalaman. Memilih anggota di Beranda tidak ikut, karena halamannya sama. */
export function installPageTransitions(router) {
  let finish = null

  function flushPending() {
    if (!finish) return
    const done = finish
    finish = null
    done()
  }

  router.beforeResolve((to, from) => {
    flushPending()
    if (!from.name || to.path === from.path || !canTransition()) return undefined

    return new Promise((resolve) => {
      withTransition(
        () =>
          new Promise((done) => {
            finish = done
            resolve()
          })
      )
    })
  })

  router.afterEach(async () => {
    if (!finish) return
    const done = finish
    finish = null
    // Tunggu halaman baru terpasang dan posisi gulirnya kembali ke atas.
    await nextTick()
    setTimeout(done)
  })

  router.onError(() => {
    flushPending()
  })
}

/** Elemen dengan nama yang sama di dua halaman akan menyambung saat pindah halaman. */
export function morph(kind, id, type = 'morph') {
  return { viewTransitionName: `${kind}-${id}`, viewTransitionClass: type }
}
