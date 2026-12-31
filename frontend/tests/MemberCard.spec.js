import { describe, it, expect } from 'vitest'
import { mount } from '@vue/test-utils'
import MemberCard from '@/components/features/MemberCard.vue'
import MemberPicker from '@/components/features/MemberPicker.vue'
import { TEAM_MEMBERS } from '@/data/teamData'

describe('MemberCard.vue', () => {
  const sampleMember = TEAM_MEMBERS[1] // Muhammad Rayhan Garcia Lubis

  it('hanya menampilkan nama, tanpa role, NIM, atau jumlah proyek', () => {
    const wrapper = mount(MemberCard, { props: { member: sampleMember } })

    expect(wrapper.text()).toBe('Muhammad Rayhan Garcia Lubis')
    expect(wrapper.find('[data-testid="member-role"]').exists()).toBe(false)
  })

  it('menampilkan siluet selama foto kosong, dan foto saat sudah diisi', async () => {
    const wrapper = mount(MemberCard, { props: { member: { ...sampleMember, photo: '' } } })
    expect(wrapper.find('[data-testid="silhouette"]').exists()).toBe(true)

    await wrapper.setProps({ member: { ...sampleMember, photo: '/foto/rayhan.png' } })
    expect(wrapper.find('[data-testid="silhouette"]').exists()).toBe(false)
    expect(wrapper.get('img').attributes('src')).toBe('/foto/rayhan.png')
  })

  it('foto JPG mengisi penuh kotak, PNG transparan berdiri di atas warnanya', async () => {
    const wrapper = mount(MemberCard, { props: { member: { ...sampleMember, photo: '/foto/a.jpg' } } })
    expect(wrapper.get('img').classes()).toContain('h-full')

    await wrapper.setProps({ member: { ...sampleMember, photo: '/foto/a.png' } })
    expect(wrapper.get('img').classes()).not.toContain('h-full')
  })

  it('mengirimkan event select dengan data anggota saat diklik', async () => {
    const wrapper = mount(MemberCard, { props: { member: sampleMember } })

    await wrapper.get('[data-testid="member-card"]').trigger('click')

    expect(wrapper.emitted('select')[0]).toEqual([sampleMember])
  })

  it('data 6 anggota Kelompok 2 lengkap dengan NIM dan role', () => {
    expect(TEAM_MEMBERS).toHaveLength(6)
    TEAM_MEMBERS.forEach((member) => {
      expect(member.nim).toMatch(/^\d{12}$/)
      expect(member.role).toBeTruthy()
    })
  })
})

describe('MemberPicker.vue', () => {
  const mountPicker = (selectedId = '') =>
    mount(MemberPicker, { props: { members: TEAM_MEMBERS, selectedId } })

  it('menampilkan enam anggota berwarna saat belum ada yang dipilih', () => {
    const wrapper = mountPicker()

    expect(wrapper.findAll('[data-testid="member-card"]')).toHaveLength(6)
    expect(wrapper.findAll('.is-idle')).toHaveLength(0)
  })

  it('membuat lima anggota lain abu-abu saat satu dipilih', () => {
    const wrapper = mountPicker('fahry')

    expect(wrapper.findAll('.is-idle')).toHaveLength(5)
    const pressed = wrapper.findAll('[aria-pressed="true"]')
    expect(pressed).toHaveLength(1)
    expect(pressed[0].text()).toBe('Muhamad Fahry Ar Raafi')
  })

  it('membatalkan pilihan saat anggota yang sama diklik atau Escape ditekan', async () => {
    const wrapper = mountPicker('fahry')

    await wrapper.findAll('[data-testid="member-card"]')[2].trigger('click')
    await wrapper.get('[data-testid="member-picker"]').trigger('keydown', { key: 'Escape' })

    expect(wrapper.emitted('change')).toEqual([[''], ['']])
  })

  it('berpindah anggota dengan panah kiri dan kanan', async () => {
    const wrapper = mountPicker('charles')
    const picker = wrapper.get('[data-testid="member-picker"]')

    await picker.trigger('keydown', { key: 'ArrowRight' })
    await picker.trigger('keydown', { key: 'ArrowLeft' })

    expect(wrapper.emitted('change')).toEqual([['farhan'], ['fathir']])
  })
})
