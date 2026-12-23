import { afterEach, describe, it, expect, vi } from 'vitest'
import { createRouter, createMemoryHistory } from 'vue-router'
import { installPageTransitions, withTransition } from '@/utils/motion'

const page = { template: '<div />' }

function makeRouter() {
  const router = createRouter({
    history: createMemoryHistory(),
    routes: [
      { path: '/', name: 'home', component: page },
      { path: '/proyek', name: 'projects', component: page }
    ]
  })
  installPageTransitions(router)
  return router
}

function fakeBrowser({ reduced = false } = {}) {
  vi.stubGlobal('matchMedia', () => ({ matches: reduced }))
  Object.defineProperty(document, 'hidden', { value: false, configurable: true })
  document.startViewTransition = vi.fn((update) => {
    const done = Promise.resolve().then(update)
    return { ready: done, finished: done, updateCallbackDone: done }
  })
}

describe('utils/motion.js', () => {
  afterEach(() => {
    delete document.startViewTransition
    delete document.hidden
    vi.unstubAllGlobals()
  })

  it('tetap menjalankan perubahan dan pindah halaman di browser tanpa View Transitions', async () => {
    const update = vi.fn()
    withTransition(update)
    expect(update).toHaveBeenCalledOnce()

    const router = makeRouter()
    await router.push('/')
    await router.push('/proyek')
    expect(router.currentRoute.value.name).toBe('projects')
  })

  it('memberi peralihan saat pindah halaman, tapi tidak saat memilih anggota', async () => {
    fakeBrowser()
    const router = makeRouter()
    await router.push('/')
    await router.push('/?anggota=fahry')
    expect(document.startViewTransition).not.toHaveBeenCalled()

    await router.push('/proyek')
    expect(document.startViewTransition).toHaveBeenCalledOnce()
    expect(router.currentRoute.value.name).toBe('projects')
  })

  it('mematikan peralihan saat perangkat meminta gerakan dikurangi', async () => {
    fakeBrowser({ reduced: true })
    const router = makeRouter()
    await router.push('/')
    await router.push('/proyek')
    expect(document.startViewTransition).not.toHaveBeenCalled()
  })
})
