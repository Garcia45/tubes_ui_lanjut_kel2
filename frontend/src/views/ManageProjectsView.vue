<script setup>
import { computed, nextTick, ref, watch } from 'vue'
import { useRoute, useRouter } from 'vue-router'
import { usePortfolioStore } from '@/stores/usePortfolioStore'
import { projectBand, splitTitle } from '@/utils/portfolio'
import BackButton from '@/components/common/BackButton.vue'
import BaseButton from '@/components/common/BaseButton.vue'
import EmptyState from '@/components/common/EmptyState.vue'
import SkeletonCard from '@/components/common/SkeletonCard.vue'
import ProjectForm from '@/components/features/ProjectForm.vue'

const route = useRoute()
const router = useRouter()
const store = usePortfolioStore()

const formMode = ref(null) // null | 'create' | 'edit'
const editingId = ref(null)
const searchText = ref('')
const memberFilter = ref('all')
const formContainer = ref(null)
const verifyContainer = ref(null)
const nimInputRef = ref(null)

/**
 * Aksi CRUD yang sudah selesai diisi dan menunggu verifikasi NIM salah satu dari 6 anggota.
 * { type: 'create' | 'edit' | 'delete' | 'reset', id?: string, payload?: Object, label: string }
 */
const pendingAction = ref(null)
const nimInput = ref('')
const nimError = ref('')

const formCategories = computed(() => store.categories.filter((item) => item !== 'Semua'))

const editingProject = computed(() =>
  editingId.value ? store.getProjectById(editingId.value) : null
)

// Form baru dibuka setelah data API datang, supaya isian lama tidak menimpa data di database.
const isSyncing = computed(() => store.isLoading || store.apiMeta.status === 'syncing')

const requiresPin = computed(
  () => pendingAction.value?.type === 'delete' || pendingAction.value?.type === 'reset'
)

const matchedMember = computed(() =>
  requiresPin.value ? null : store.getMemberByNim(nimInput.value)
)

const managedProjects = computed(() => {
  const q = searchText.value.trim().toLowerCase()
  return store.projects.filter((project) => {
    const matchesMember =
      memberFilter.value === 'all' || project.memberIds.includes(memberFilter.value)
    if (!q) return matchesMember
    return (
      matchesMember &&
      (project.title.toLowerCase().includes(q) ||
        project.category.toLowerCase().includes(q) ||
        project.techStack.some((t) => t.toLowerCase().includes(q)))
    )
  })
})

function memberNames(memberIds) {
  return memberIds
    .map((id) => store.getMemberById(id)?.name)
    .filter(Boolean)
    .join(', ')
}

async function scrollToElement(elRef) {
  await nextTick()
  if (elRef.value && typeof elRef.value.scrollIntoView === 'function') {
    elRef.value.scrollIntoView({ behavior: 'smooth', block: 'start' })
  }
}

async function openVerification(action) {
  pendingAction.value = action
  nimInput.value = ''
  nimError.value = ''
  await scrollToElement(verifyContainer)
  nimInputRef.value?.focus()
}

function cancelVerification() {
  pendingAction.value = null
  nimInput.value = ''
  nimError.value = ''
}

function openCreateForm() {
  pendingAction.value = null
  formMode.value = 'create'
  editingId.value = null
  router.replace({ name: 'manage-projects', query: { aksi: 'tambah' } })
  scrollToElement(formContainer)
}

function openEditForm(project) {
  pendingAction.value = null
  formMode.value = 'edit'
  editingId.value = project.id
  router.replace({ name: 'manage-projects', query: { edit: project.id } })
  scrollToElement(formContainer)
}

function closeForm() {
  formMode.value = null
  editingId.value = null
  pendingAction.value = null
  nimInput.value = ''
  nimError.value = ''
  if (route.query.aksi || route.query.edit) {
    router.replace({ name: 'manage-projects' })
  }
}

function handleFormSubmit(payload) {
  if (formMode.value === 'edit' && editingId.value) {
    openVerification({
      type: 'edit',
      id: editingId.value,
      payload,
      label: `Simpan perubahan pada proyek "${payload.title}"`
    })
  } else {
    openVerification({
      type: 'create',
      payload,
      label: `Tambahkan proyek baru "${payload.title}"`
    })
  }
}

function requestDelete(project) {
  openVerification({
    type: 'delete',
    id: project.id,
    label: `Hapus proyek "${splitTitle(project.title).name}"`
  })
}

function requestReset() {
  openVerification({
    type: 'reset',
    label: 'Kembalikan seluruh daftar proyek ke data awal'
  })
}

async function executeVerifiedAction() {
  const cleanedInput = nimInput.value.trim()
  const action = pendingAction.value
  if (!action || store.isMutating) return

  if (requiresPin.value) {
    if (!cleanedInput) {
      nimError.value = 'Masukkan kode PIN terlebih dahulu.'
      return
    }
  } else {
    if (!cleanedInput) {
      nimError.value = 'Masukkan NIM anggota Kelompok 2 terlebih dahulu.'
      return
    }

    const member = store.getMemberByNim(cleanedInput)
    if (!member) {
      nimError.value =
        'NIM tidak terdaftar sebagai salah satu dari 6 anggota Kelompok 2 (SI-23-02).'
      return
    }
  }

  nimError.value = ''
  try {
    if (action.type === 'create') {
      await store.addProject(action.payload, cleanedInput)
      closeForm()
    } else if (action.type === 'edit') {
      await store.updateProject(action.id, action.payload, cleanedInput)
      closeForm()
    } else if (action.type === 'delete') {
      await store.deleteProject(action.id, cleanedInput)
      if (editingId.value === action.id) {
        closeForm()
      } else {
        cancelVerification()
      }
    } else if (action.type === 'reset') {
      await store.resetProjectsToDefault(cleanedInput)
      closeForm()
    }
  } catch (err) {
    nimError.value = err?.message || 'Verifikasi gagal.'
  }
}

function resetLocalFilter() {
  searchText.value = ''
  memberFilter.value = 'all'
}

// Sinkronkan deep-link query: /kelola?aksi=tambah atau /kelola?edit=<id>
watch(
  () => [route.query.aksi, route.query.edit, store.projects.length, isSyncing.value],
  ([aksi, editId]) => {
    if (isSyncing.value) return
    if (typeof editId === 'string' && editId) {
      const target = store.getProjectById(editId)
      if (target) {
        formMode.value = 'edit'
        editingId.value = target.id
      }
    } else if (aksi === 'tambah') {
      formMode.value = 'create'
      editingId.value = null
    }
  },
  { immediate: true }
)
</script>

<template>
  <div class="px-margin pb-16 pt-5 md:pt-6">
    <BackButton :fallback="{ name: 'projects' }" class="mb-6 md:mb-8" />

    <!-- Header -->
    <div class="flex flex-col gap-5 pb-8 md:flex-row md:items-end md:justify-between">
      <div>
        <h1 class="text-title">Kelola Proyek</h1>
        <p class="mt-3 max-w-[62ch] text-ink-soft">
          Tambah atau ubah proyek dengan verifikasi NIM anggota Kelompok 2 (SI-23-02), serta hapus
          atau reset data menggunakan kode PIN khusus.
        </p>
      </div>

      <div class="flex flex-wrap items-center gap-4">
        <BaseButton
          v-if="formMode !== 'create'"
          :disabled="isSyncing"
          variant="primary"
          data-testid="open-create-btn"
          @click="openCreateForm"
        >
          + Tambah Proyek
        </BaseButton>
        <BaseButton
          v-if="store.apiMeta.status === 'synced'"
          variant="text"
          data-testid="reset-default-projects-btn"
          @click="requestReset"
        >
          Reset Data Awal
        </BaseButton>
      </div>
    </div>

    <p
      v-if="store.apiMeta.status === 'fallback'"
      role="status"
      data-testid="api-offline-note"
      class="mb-8 rounded-control border border-ink-soft p-4"
    >
      Backend tidak terhubung, jadi yang tampil adalah data bawaan dan perubahan tidak bisa disimpan.
      Jalankan <code>php artisan serve</code> di folder <code>backend</code>, lalu muat ulang halaman.
    </p>

    <!-- Step Verifikasi NIM (muncul setelah selesai isi form / klik Hapus / klik Reset) -->
    <section
      v-if="pendingAction"
      ref="verifyContainer"
      data-testid="nim-verify-panel"
      aria-labelledby="judul-verifikasi-nim"
      class="mb-10 rounded-control border-2 border-ink bg-page p-6 md:p-8"
    >
      <h2 id="judul-verifikasi-nim" class="text-heading-md">
        {{ requiresPin ? 'Verifikasi Kode PIN' : 'Verifikasi NIM Anggota Kelompok 2' }}
      </h2>
      <p class="mt-2 text-body">
        Aksi siap dijalankan: <span class="font-semibold">{{ pendingAction.label }}</span>.
      </p>
      <p class="mt-1 text-small text-ink-soft">
        {{
          requiresPin
            ? 'Aksi hapus dan reset data memerlukan kode PIN khusus. Masukkan PIN untuk mengonfirmasi.'
            : 'Hanya 6 anggota Kelompok 2 (SI-23-02) yang dapat menyimpan proyek. Masukkan NIM Anda untuk mengonfirmasi.'
        }}
      </p>

      <form class="mt-5 space-y-4" @submit.prevent="executeVerifiedAction">
        <div class="max-w-md space-y-1.5">
          <label for="verify-nim-input" class="block text-small font-semibold">
            {{ requiresPin ? 'Kode PIN *' : 'NIM Anggota Kelompok 2 *' }}
          </label>
          <input
            id="verify-nim-input"
            ref="nimInputRef"
            v-model="nimInput"
            data-testid="nim-verify-input"
            type="password"
            inputmode="numeric"
            autocomplete="off"
            :placeholder="requiresPin ? 'Masukkan kode PIN' : 'Masukkan NIM anggota'"
            class="field w-full"
            :aria-invalid="!!nimError"
            @input="nimError = ''"
          />
          <p v-if="matchedMember" data-testid="nim-matched-member" class="text-small font-semibold">
            Terverifikasi sebagai: {{ matchedMember.name }}
          </p>
          <p v-if="nimError" role="alert" data-testid="nim-verify-error" class="text-small underline decoration-2">
            {{ nimError }}
          </p>
        </div>

        <div class="flex flex-wrap items-center gap-4 pt-1">
          <BaseButton
            type="submit"
            variant="primary"
            :is-loading="store.isMutating"
            data-testid="nim-confirm-btn"
          >
            {{
              pendingAction.type === 'delete'
                ? 'Konfirmasi & Hapus'
                : pendingAction.type === 'reset'
                  ? 'Konfirmasi & Reset'
                  : 'Konfirmasi & Simpan'
            }}
          </BaseButton>
          <BaseButton
            variant="text"
            :disabled="store.isMutating"
            data-testid="nim-cancel-btn"
            @click="cancelVerification"
          >
            {{
              pendingAction.type === 'create' || pendingAction.type === 'edit'
                ? 'Kembali ke Formulir'
                : 'Batal'
            }}
          </BaseButton>
        </div>
      </form>
    </section>

    <!-- Inline Form Panel (Create / Edit) -->
    <div v-if="formMode" ref="formContainer" class="mb-10">
      <ProjectForm
        :mode="formMode"
        :initial-project="editingProject"
        :members="store.members"
        :categories="formCategories"
        :is-submitting="store.isMutating"
        @submit="handleFormSubmit"
        @cancel="closeForm"
      />
    </div>

    <!-- Filter & Search Bar -->
    <div class="mb-6 flex flex-col gap-4 md:flex-row md:flex-wrap md:items-center md:gap-x-6">
      <input
        v-model="searchText"
        type="search"
        aria-label="Cari proyek yang dikelola"
        placeholder="Cari judul proyek, kategori, atau teknologi"
        class="field w-full md:w-[340px]"
      />
      <select
        v-model="memberFilter"
        aria-label="Saring berdasarkan anggota"
        class="field w-full md:w-auto"
      >
        <option value="all">Semua Anggota</option>
        <option v-for="member in store.members" :key="member.id" :value="member.id">
          {{ member.name }}
        </option>
      </select>
      <p class="text-small text-ink-soft" data-testid="manage-count">
        {{ managedProjects.length }} dari {{ store.projects.length }} proyek
      </p>
    </div>

    <!-- List of Projects -->
    <SkeletonCard v-if="isSyncing" variant="rows" />
    <EmptyState
      v-else-if="!managedProjects.length"
      title="Tidak ada proyek yang cocok"
      description="Ubah kata kunci pencarian, pilihan anggota, atau tambahkan proyek baru."
      @reset="resetLocalFilter"
    />

    <ul v-else class="divide-y divide-ink-soft/25 border-y border-ink-soft/25" data-testid="manage-project-list">
      <li
        v-for="project in managedProjects"
        :key="project.id"
        :data-testid="`manage-row-${project.id}`"
        class="flex flex-col gap-4 py-5 md:flex-row md:items-center md:justify-between md:gap-8"
      >
        <div class="flex items-start gap-4 min-w-0">
          <span
            class="mt-1.5 h-4 w-4 shrink-0 rounded-full"
            :style="{ backgroundColor: projectBand(project)['--band'] }"
            aria-hidden="true"
          />
          <div class="min-w-0">
            <p class="font-semibold leading-snug">
              {{ splitTitle(project.title).name }}
              <span v-if="splitTitle(project.title).subtitle" class="font-normal text-ink-soft">
                — {{ splitTitle(project.title).subtitle }}
              </span>
            </p>
            <p class="mt-1 text-small text-ink-soft">
              {{ project.category }}
              <span v-if="memberNames(project.memberIds)"> · {{ memberNames(project.memberIds) }}</span>
            </p>
          </div>
        </div>

        <div class="flex flex-wrap items-center gap-x-5 gap-y-2 md:shrink-0">
          <RouterLink
            :to="{ name: 'project-detail', params: { id: project.id } }"
            class="text-link text-small"
          >
            Lihat
          </RouterLink>
          <button
            type="button"
            :data-testid="`edit-btn-${project.id}`"
            class="text-link text-small"
            @click="openEditForm(project)"
          >
            Edit
          </button>
          <button
            type="button"
            :data-testid="`delete-btn-${project.id}`"
            class="text-link text-small text-ink-soft hover:text-ink"
            @click="requestDelete(project)"
          >
            Hapus
          </button>
        </div>
      </li>
    </ul>
  </div>
</template>
