<script setup>
import { computed, reactive, ref, watch } from 'vue'
import BaseButton from '@/components/common/BaseButton.vue'

const props = defineProps({
  mode: {
    type: String,
    default: 'create',
    validator: (value) => ['create', 'edit'].includes(value)
  },
  initialProject: {
    type: Object,
    default: null
  },
  members: {
    type: Array,
    default: () => []
  },
  categories: {
    type: Array,
    default: () => ['Web App', 'UI/UX', 'Mobile', 'Game', 'Data']
  },
  isSubmitting: {
    type: Boolean,
    default: false
  }
})

const emit = defineEmits(['submit', 'cancel'])

const form = reactive({
  title: '',
  category: 'Web App',
  status: '',
  summary: '',
  techStackText: '',
  memberIds: [],
  contributions: {},
  problem: '',
  solution: '',
  featuresText: '',
  repoUrl: '',
  demoUrl: ''
})

const touched = reactive({
  title: false,
  summary: false,
  techStackText: false,
  memberIds: false,
  repoUrl: false,
  demoUrl: false
})

function ensureContributionEntry(memberId) {
  if (!form.contributions[memberId]) {
    form.contributions[memberId] = { role: '', tasksText: '' }
  }
}

function hydrateFromProject(project) {
  form.title = project?.title ?? ''
  form.category = project?.category ?? props.categories[0] ?? 'Web App'
  form.status = project?.status ?? ''
  form.summary = project?.summary ?? ''
  form.techStackText = (project?.techStack ?? []).join(', ')
  form.memberIds = [...(project?.memberIds ?? [])]
  form.problem = project?.problem ?? ''
  form.solution = project?.solution ?? ''
  form.featuresText = (project?.features ?? []).join('\n')
  form.repoUrl = project?.repoUrl ?? ''
  form.demoUrl = project?.demoUrl ?? ''

  form.contributions = {}
  form.memberIds.forEach((memberId) => {
    const entry = project?.contributions?.[memberId]
    form.contributions[memberId] = {
      role: entry?.role ?? '',
      tasksText: (entry?.tasks ?? []).join('\n')
    }
  })

  Object.keys(touched).forEach((key) => {
    touched[key] = false
  })

  isExtraOpen.value = Boolean(
    form.problem.trim() ||
      form.solution.trim() ||
      form.featuresText.trim() ||
      form.repoUrl.trim() ||
      form.demoUrl.trim()
  )
}

const isExtraOpen = ref(false)

watch(
  () => [props.mode, props.initialProject?.id ?? null],
  () => hydrateFromProject(props.mode === 'edit' ? props.initialProject : null),
  { immediate: true }
)

function toggleMember(memberId) {
  touched.memberIds = true
  if (form.memberIds.includes(memberId)) {
    form.memberIds = form.memberIds.filter((id) => id !== memberId)
  } else {
    form.memberIds = [...form.memberIds, memberId]
    ensureContributionEntry(memberId)
  }
}

const isHttpsUrl = (value) => !value.trim() || /^https:\/\/\S+$/.test(value.trim())

const parsedTechStack = computed(() =>
  form.techStackText
    .split(',')
    .map((item) => item.trim())
    .filter(Boolean)
)

const errors = computed(() => ({
  title: form.title.trim().length < 3 ? 'Judul proyek minimal 3 karakter.' : '',
  summary: form.summary.trim().length < 10 ? 'Ringkasan minimal 10 karakter.' : '',
  techStackText:
    parsedTechStack.value.length === 0 ? 'Masukkan minimal 1 teknologi (pisahkan dengan koma).' : '',
  memberIds: form.memberIds.length === 0 ? 'Pilih minimal 1 anggota Kelompok 2.' : '',
  repoUrl: !isHttpsUrl(form.repoUrl) ? 'Tautan repositori harus diawali https://.' : '',
  demoUrl: !isHttpsUrl(form.demoUrl) ? 'Tautan demo harus diawali https://.' : ''
}))

const isValid = computed(() => Object.values(errors.value).every((msg) => !msg))

const selectedMembers = computed(() =>
  form.memberIds
    .map((id) => props.members.find((member) => member.id === id))
    .filter(Boolean)
)

function handleSubmit() {
  Object.keys(touched).forEach((key) => {
    touched[key] = true
  })

  if (!isValid.value) return

  const contributions = {}
  form.memberIds.forEach((memberId) => {
    const entry = form.contributions[memberId] ?? { role: '', tasksText: '' }
    contributions[memberId] = {
      role: entry.role.trim(),
      tasks: entry.tasksText
        .split('\n')
        .map((line) => line.trim())
        .filter(Boolean)
    }
  })

  emit('submit', {
    title: form.title.trim(),
    category: form.category,
    status: form.status.trim(),
    summary: form.summary.trim(),
    techStack: parsedTechStack.value,
    memberIds: [...form.memberIds],
    contributions,
    problem: form.problem.trim(),
    solution: form.solution.trim(),
    features: form.featuresText
      .split('\n')
      .map((line) => line.trim())
      .filter(Boolean),
    repoUrl: form.repoUrl.trim(),
    demoUrl: form.demoUrl.trim()
  })
}
</script>

<template>
  <form
    novalidate
    data-testid="project-form"
    class="rounded-control border border-ink-soft bg-page p-6 md:p-8 space-y-6"
    @submit.prevent="handleSubmit"
  >
    <div class="flex flex-wrap items-baseline justify-between gap-4 border-b border-ink-soft/30 pb-4">
      <div>
        <h2 class="text-heading-md">
          {{ mode === 'edit' ? 'Edit Proyek' : 'Tambah Proyek Baru' }}
        </h2>
        <p class="mt-1 text-small text-ink-soft">
          {{
            mode === 'edit'
              ? 'Ubah informasi proyek lalu simpan. Perubahan langsung tampil di semua halaman.'
              : 'Isi data proyek untuk menampilkannya di katalog Proyek dan profil anggota terkait.'
          }}
        </p>
      </div>
      <BaseButton variant="text" @click="emit('cancel')">Tutup formulir</BaseButton>
    </div>

    <!-- Judul, Kategori, Status -->
    <div class="grid grid-cols-1 gap-5 md:grid-cols-12">
      <div class="md:col-span-6 space-y-1.5">
        <label for="project-title" class="block text-small font-semibold">
          Judul Proyek *
        </label>
        <input
          id="project-title"
          v-model="form.title"
          type="text"
          placeholder="Contoh: SIMBA — Sistem Inventaris Lab"
          class="field w-full"
          :aria-invalid="touched.title && !!errors.title"
          @blur="touched.title = true"
          @input="touched.title = true"
        />
        <p v-if="touched.title && errors.title" role="alert" class="text-small text-ink underline decoration-2">
          {{ errors.title }}
        </p>
      </div>

      <div class="md:col-span-3 space-y-1.5">
        <label for="project-category" class="block text-small font-semibold">
          Kategori *
        </label>
        <select id="project-category" v-model="form.category" class="field w-full">
          <option v-for="category in categories" :key="category" :value="category">
            {{ category }}
          </option>
        </select>
      </div>

      <div class="md:col-span-3 space-y-1.5">
        <label for="project-status" class="block text-small font-semibold">
          Jenis / Status
        </label>
        <input
          id="project-status"
          v-model="form.status"
          type="text"
          placeholder="Contoh: Web Platform"
          class="field w-full"
        />
      </div>
    </div>

    <!-- Ringkasan -->
    <div class="space-y-1.5">
      <label for="project-summary" class="block text-small font-semibold">
        Ringkasan *
      </label>
      <textarea
        id="project-summary"
        v-model="form.summary"
        rows="3"
        placeholder="Jelaskan secara singkat apa yang dibangun dan manfaat proyek ini..."
        class="w-full rounded-control border border-ink-soft bg-page px-4 py-3 text-body text-ink placeholder:text-ink-soft placeholder:opacity-100"
        :aria-invalid="touched.summary && !!errors.summary"
        @blur="touched.summary = true"
        @input="touched.summary = true"
      />
      <p v-if="touched.summary && errors.summary" role="alert" class="text-small text-ink underline decoration-2">
        {{ errors.summary }}
      </p>
    </div>

    <!-- Teknologi -->
    <div class="space-y-1.5">
      <label for="project-tech" class="block text-small font-semibold">
        Teknologi (pisahkan dengan koma) *
      </label>
      <input
        id="project-tech"
        v-model="form.techStackText"
        type="text"
        placeholder="Contoh: Vue 3, Pinia, Tailwind CSS, Laravel"
        class="field w-full"
        :aria-invalid="touched.techStackText && !!errors.techStackText"
        @blur="touched.techStackText = true"
        @input="touched.techStackText = true"
      />
      <p v-if="touched.techStackText && errors.techStackText" role="alert" class="text-small text-ink underline decoration-2">
        {{ errors.techStackText }}
      </p>
    </div>

    <!-- Pilih Anggota -->
    <fieldset class="space-y-2.5">
      <legend class="text-small font-semibold">
        Anggota yang Terlibat * (pilih 1 untuk proyek pribadi, lebih dari 1 untuk proyek kelompok)
      </legend>
      <div class="flex flex-wrap gap-2.5">
        <button
          v-for="member in members"
          :key="member.id"
          type="button"
          :data-testid="`member-toggle-${member.id}`"
          :aria-pressed="form.memberIds.includes(member.id) ? 'true' : 'false'"
          class="min-h-[44px] rounded-control border px-4 py-2 text-small font-medium transition-colors"
          :class="
            form.memberIds.includes(member.id)
              ? 'border-ink bg-ink text-page'
              : 'border-ink-soft bg-page text-ink hover:border-ink'
          "
          @click="toggleMember(member.id)"
        >
          {{ member.name }}
        </button>
      </div>
      <p v-if="touched.memberIds && errors.memberIds" role="alert" class="text-small text-ink underline decoration-2">
        {{ errors.memberIds }}
      </p>
    </fieldset>

    <!-- Peran & Tugas per Anggota Terpilih -->
    <div v-if="selectedMembers.length" class="space-y-4 border-t border-ink-soft/30 pt-5">
      <h3 class="text-lead font-semibold">Peran &amp; Tugas Anggota (Opsional)</h3>
      <div class="grid grid-cols-1 gap-4 md:grid-cols-2">
        <div
          v-for="member in selectedMembers"
          :key="member.id"
          class="space-y-2.5 rounded-control border border-ink-soft/40 p-4"
        >
          <p class="text-small font-semibold">{{ member.name }}</p>
          <input
            v-model="form.contributions[member.id].role"
            type="text"
            :aria-label="`Peran ${member.name}`"
            placeholder="Peran (mis. Full-Stack Developer)"
            class="field w-full"
          />
          <textarea
            v-model="form.contributions[member.id].tasksText"
            rows="2"
            :aria-label="`Tugas ${member.name}`"
            placeholder="Daftar tugas (tulis 1 tugas per baris)"
            class="w-full rounded-control border border-ink-soft bg-page px-4 py-2.5 text-small text-ink placeholder:text-ink-soft placeholder:opacity-100"
          />
        </div>
      </div>
    </div>

    <!-- Detail Tambahan (Progressive Disclosure) -->
    <details :open="isExtraOpen" class="border-t border-ink-soft/30 pt-5" @toggle="isExtraOpen = $event.target.open">
      <summary class="cursor-pointer select-none text-small font-semibold underline-offset-4 hover:underline">
        Detail Tambahan (Masalah, Solusi, Fitur Utama, Tautan GitHub &amp; Demo)
      </summary>

      <div class="mt-5 space-y-5">
        <div class="grid grid-cols-1 gap-5 md:grid-cols-2">
          <div class="space-y-1.5">
            <label for="project-problem" class="block text-small font-semibold">Masalah</label>
            <textarea
              id="project-problem"
              v-model="form.problem"
              rows="3"
              placeholder="Masalah yang melatarbelakangi proyek..."
              class="w-full rounded-control border border-ink-soft bg-page px-4 py-3 text-body text-ink placeholder:text-ink-soft placeholder:opacity-100"
            />
          </div>

          <div class="space-y-1.5">
            <label for="project-solution" class="block text-small font-semibold">Solusi</label>
            <textarea
              id="project-solution"
              v-model="form.solution"
              rows="3"
              placeholder="Pendekatan atau solusi teknis yang dibuat..."
              class="w-full rounded-control border border-ink-soft bg-page px-4 py-3 text-body text-ink placeholder:text-ink-soft placeholder:opacity-100"
            />
          </div>
        </div>

        <div class="space-y-1.5">
          <label for="project-features" class="block text-small font-semibold">
            Fitur Utama (tulis 1 fitur per baris)
          </label>
          <textarea
            id="project-features"
            v-model="form.featuresText"
            rows="3"
            placeholder="Pencarian real-time&#10;Filter kategori dan anggota"
            class="w-full rounded-control border border-ink-soft bg-page px-4 py-3 text-body text-ink placeholder:text-ink-soft placeholder:opacity-100"
          />
        </div>

        <div class="grid grid-cols-1 gap-5 md:grid-cols-2">
          <div class="space-y-1.5">
            <label for="project-repo" class="block text-small font-semibold">Tautan Repositori GitHub</label>
            <input
              id="project-repo"
              v-model="form.repoUrl"
              type="url"
              placeholder="https://github.com/username/repo"
              class="field w-full"
              :aria-invalid="touched.repoUrl && !!errors.repoUrl"
              @blur="touched.repoUrl = true"
              @input="touched.repoUrl = true"
            />
            <p v-if="touched.repoUrl && errors.repoUrl" role="alert" class="text-small text-ink underline decoration-2">
              {{ errors.repoUrl }}
            </p>
          </div>

          <div class="space-y-1.5">
            <label for="project-demo" class="block text-small font-semibold">Tautan Demo</label>
            <input
              id="project-demo"
              v-model="form.demoUrl"
              type="url"
              placeholder="https://nama-proyek.vercel.app"
              class="field w-full"
              :aria-invalid="touched.demoUrl && !!errors.demoUrl"
              @blur="touched.demoUrl = true"
              @input="touched.demoUrl = true"
            />
            <p v-if="touched.demoUrl && errors.demoUrl" role="alert" class="text-small text-ink underline decoration-2">
              {{ errors.demoUrl }}
            </p>
          </div>
        </div>
      </div>
    </details>

    <!-- Actions -->
    <div class="flex flex-wrap items-center gap-4 border-t border-ink-soft/30 pt-5">
      <BaseButton type="submit" variant="primary" :is-loading="isSubmitting" data-testid="submit-project-btn">
        {{
          isSubmitting
            ? 'Menyimpan...'
            : mode === 'edit'
              ? 'Simpan Perubahan'
              : 'Tambahkan Proyek'
        }}
      </BaseButton>
      <BaseButton variant="text" :disabled="isSubmitting" @click="emit('cancel')">
        Batal
      </BaseButton>
    </div>
  </form>
</template>
