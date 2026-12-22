import { describe, it, expect } from 'vitest'
import { mount } from '@vue/test-utils'
import BaseButton from '@/components/common/BaseButton.vue'

describe('BaseButton.vue', () => {
  it('merender teks slot dan menerapkan props variant serta size dengan benar', () => {
    const wrapper = mount(BaseButton, {
      props: {
        variant: 'outline',
        size: 'lg'
      },
      slots: {
        default: 'Jelajahi Proyek'
      }
    })

    const button = wrapper.get('button')
    expect(button.text()).toContain('Jelajahi Proyek')
    expect(button.attributes('data-variant')).toBe('outline')
    expect(button.attributes('data-size')).toBe('lg')
    expect(button.classes()).toContain('border')
  })

  it('menonaktifkan tombol dan mencegah event click saat prop disabled bernilai true', async () => {
    const wrapper = mount(BaseButton, {
      props: {
        disabled: true
      },
      slots: {
        default: 'Kirim Pesan'
      }
    })

    const button = wrapper.get('button')
    expect(button.attributes('disabled')).toBeDefined()

    await button.trigger('click')
    expect(wrapper.emitted('click')).toBeFalsy()
  })

  it('menampilkan spinner loading, aria-busy true, dan menonaktifkan tombol saat isLoading true', async () => {
    const wrapper = mount(BaseButton, {
      props: {
        isLoading: true
      },
      slots: {
        default: 'Memuat...'
      }
    })

    const button = wrapper.get('button')
    expect(wrapper.find('[data-testid="base-button-spinner"]').exists()).toBe(true)
    expect(button.attributes('aria-busy')).toBe('true')
    expect(button.attributes('disabled')).toBeDefined()

    await button.trigger('click')
    expect(wrapper.emitted('click')).toBeFalsy()
  })

  it('mengirimkan event click saat tombol aktif diklik', async () => {
    const wrapper = mount(BaseButton, {
      props: {
        variant: 'primary'
      },
      slots: {
        default: 'Coba Lagi'
      }
    })

    await wrapper.get('button').trigger('click')
    expect(wrapper.emitted('click')).toBeTruthy()
    expect(wrapper.emitted('click')).toHaveLength(1)
  })
})
