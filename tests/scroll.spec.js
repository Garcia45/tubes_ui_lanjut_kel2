import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest'
import { mount } from '@vue/test-utils'
import { createPinia, setActivePinia } from 'pinia'
import { START_LOCATION } from 'vue-router'
import router from '@/router'
import { rememberScroll, sectionSelector } from '@/utils/scroll'
import HomeView from '@/views/HomeView.vue'

const scrollBehavior = router.options.scrollBehavior
const contact = { path: '/', hash: '#kontak' }
let stop

function openedBy(type) {
  performance.getEntriesByType = vi.fn(() => [{ type }])
}

function leavePageAt(top) {
  window.scrollX = 0
  window.scrollY = top
  window.dispatchEvent(new Event('pagehide'))
}

beforeEach(() => {
  window.sessionStorage.clear()
  window.history.replaceState(null, '', '/#kontak')
  stop = rememberScroll()
})

afterEach(() => {
  stop()
  vi.restoreAllMocks()
})

describe('Posisi gulir', () => {
  it('tetap di posisi terakhir saat di-refresh, walau alamatnya berisi #kontak', () => {
    openedBy('reload')
    leavePageAt(0)
    expect(scrollBehavior(contact, START_LOCATION, null)).toEqual({ left: 0, top: 0 })

    leavePageAt(300)
    // Posisi lama dari riwayat browser tidak boleh mengalahkan posisi terakhir.
    expect(scrollBehavior(contact, START_LOCATION, { left: 0, top: 1492 })).toEqual({ left: 0, top: 300 })
  })

  it('tetap membuka bagian Kontak dari tautan atau menu', () => {
    leavePageAt(300)
    openedBy('navigate')
    expect(scrollBehavior(contact, START_LOCATION, null).el).toBe('#bagian-kontak')
    openedBy('reload')
    expect(scrollBehavior(contact, { path: '/proyek' }, null).el).toBe('#bagian-kontak')
  })

  it('tidak memakai ID yang sama dengan alamat, supaya browser tidak meloncat sendiri saat refresh', () => {
    setActivePinia(createPinia())
    const wrapper = mount(HomeView, { global: { plugins: [router] } })
    ;['tim', 'kontak'].forEach((name) => {
      expect(wrapper.find(`#${name}`).exists()).toBe(false)
      expect(wrapper.find(sectionSelector(`#${name}`)).exists()).toBe(true)
    })
  })

  it('tidak memakai posisi dari halaman lain dan tetap jalan saat penyimpanan diblokir', () => {
    openedBy('reload')
    leavePageAt(300)
    window.history.replaceState(null, '', '/proyek')
    expect(scrollBehavior({ path: '/proyek', hash: '' }, START_LOCATION, null)).toEqual({ top: 0 })

    const blocked = () => {
      throw new Error('SecurityError')
    }
    vi.spyOn(Storage.prototype, 'getItem').mockImplementation(blocked)
    vi.spyOn(Storage.prototype, 'setItem').mockImplementation(blocked)
    leavePageAt(300)
    expect(scrollBehavior(contact, START_LOCATION, null).el).toBe('#bagian-kontak')
  })
})
