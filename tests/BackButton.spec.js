import { afterEach, describe, expect, it, vi } from 'vitest'
import { flushPromises, mount } from '@vue/test-utils'
import { createRouter, createWebHistory } from 'vue-router'
import BackButton from '@/components/common/BackButton.vue'

const Page = { template: '<p />' }
const Detail = { components: { BackButton }, template: '<BackButton fallback="/proyek" />' }

let wrapper

/** Riwayat browser sungguhan, karena tombol ini membaca halaman sebelumnya dari sana. */
async function start(...paths) {
  window.history.replaceState(null, '', '/')
  const router = createRouter({
    history: createWebHistory(),
    routes: [
      { path: '/', component: Page },
      { path: '/proyek', component: Page },
      { path: '/member/:id', component: Page },
      { path: '/project/:id', component: Detail }
    ]
  })
  await router.replace(paths[0])
  for (const path of paths.slice(1)) await router.push(path)
  wrapper = mount({ template: '<RouterView />' }, { global: { plugins: [router] } })
  await flushPromises()
  return router
}

afterEach(() => wrapper?.unmount())

describe('BackButton', () => {
  it('kembali ke halaman sebelumnya', async () => {
    const router = await start('/member/fahry', '/project/makeu')
    await wrapper.get('[data-testid="back-button"]').trigger('click')
    await vi.waitFor(() => expect(router.currentRoute.value.fullPath).toBe('/member/fahry'))
  })

  it('menuju halaman pengganti saat dibuka langsung dari tautan', async () => {
    const router = await start('/project/makeu')
    await wrapper.get('[data-testid="back-button"]').trigger('click')
    await vi.waitFor(() => expect(router.currentRoute.value.fullPath).toBe('/proyek'))
  })
})
