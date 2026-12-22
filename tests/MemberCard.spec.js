import { describe, it, expect } from 'vitest'
import { mount } from '@vue/test-utils'
import MemberCard from '@/components/features/MemberCard.vue'
import { TEAM_MEMBERS } from '@/data/teamData'

describe('MemberCard.vue', () => {
  const sampleMember = TEAM_MEMBERS[1] // Muhammad Rayhan Garcia Lubis (102042300187)

  it('merender nama, NIM, dan role anggota secara akurat', () => {
    const wrapper = mount(MemberCard, {
      props: {
        member: sampleMember,
        projectCount: 4
      }
    })

    expect(wrapper.get('[data-testid="member-name"]').text()).toBe(
      'Muhammad Rayhan Garcia Lubis'
    )
    expect(wrapper.get('[data-testid="member-nim"]').text()).toContain('102042300187')
    expect(wrapper.get('[data-testid="member-role"]').text()).toBe(
      'UI/UX Designer & Design System Lead'
    )
    expect(wrapper.text()).toContain('4 Proyek')
  })

  it('merender seluruh skill badges milik anggota', () => {
    const wrapper = mount(MemberCard, {
      props: {
        member: sampleMember
      }
    })

    const skillsContainer = wrapper.get('[data-testid="member-skills"]')
    sampleMember.skills.forEach((skill) => {
      expect(skillsContainer.text()).toContain(skill)
    })
  })

  it('mengirimkan event select dengan data anggota saat kartu diklik', async () => {
    const wrapper = mount(MemberCard, {
      props: {
        member: sampleMember
      }
    })

    await wrapper.get('[data-testid="member-card"]').trigger('click')

    expect(wrapper.emitted('select')).toBeTruthy()
    expect(wrapper.emitted('select')[0]).toEqual([sampleMember])
  })

  it('menampilkan seluruh 6 anggota Kelompok 2 dengan NIM yang valid', () => {
    expect(TEAM_MEMBERS).toHaveLength(6)
    TEAM_MEMBERS.forEach((member) => {
      const wrapper = mount(MemberCard, {
        props: { member }
      })
      expect(wrapper.get('[data-testid="member-name"]').text()).toBe(member.name)
      expect(wrapper.get('[data-testid="member-nim"]').text()).toContain(member.nim)
    })
  })
})
