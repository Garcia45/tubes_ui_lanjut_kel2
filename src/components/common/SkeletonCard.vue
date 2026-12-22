<script setup>
defineProps({
  type: {
    type: String,
    default: 'member',
    validator: (value) => ['member', 'project'].includes(value)
  }
})
</script>

<template>
  <div
    data-testid="skeleton-card"
    aria-hidden="true"
    class="rounded-2xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 overflow-hidden animate-pulse"
  >
    <!-- Project Skeleton -->
    <template v-if="type === 'project'">
      <div class="h-44 w-full bg-slate-200 dark:bg-slate-800" />
      <div class="p-6 space-y-4">
        <div class="flex items-center justify-between">
          <div class="h-5 w-20 rounded-full bg-slate-200 dark:bg-slate-800" />
          <div class="h-4 w-16 rounded bg-slate-200 dark:bg-slate-800" />
        </div>
        <div class="h-6 w-3/4 rounded bg-slate-200 dark:bg-slate-800" />
        <div class="space-y-2">
          <div class="h-3.5 w-full rounded bg-slate-200 dark:bg-slate-800" />
          <div class="h-3.5 w-5/6 rounded bg-slate-200 dark:bg-slate-800" />
        </div>
        <div class="flex gap-2 pt-2">
          <div class="h-6 w-16 rounded-full bg-slate-200 dark:bg-slate-800" />
          <div class="h-6 w-20 rounded-full bg-slate-200 dark:bg-slate-800" />
          <div class="h-6 w-14 rounded-full bg-slate-200 dark:bg-slate-800" />
        </div>
      </div>
    </template>

    <!-- Member Skeleton -->
    <template v-else>
      <div class="p-6 space-y-5">
        <div class="flex items-center gap-4">
          <div class="h-14 w-14 rounded-2xl bg-slate-200 dark:bg-slate-800 shrink-0" />
          <div class="space-y-2 flex-1">
            <div class="h-5 w-2/3 rounded bg-slate-200 dark:bg-slate-800" />
            <div class="h-3.5 w-1/3 rounded bg-slate-200 dark:bg-slate-800" />
          </div>
        </div>
        <div class="h-4 w-4/5 rounded bg-slate-200 dark:bg-slate-800" />
        <div class="space-y-2">
          <div class="h-3.5 w-full rounded bg-slate-200 dark:bg-slate-800" />
          <div class="h-3.5 w-5/6 rounded bg-slate-200 dark:bg-slate-800" />
        </div>
        <div class="flex flex-wrap gap-2">
          <div class="h-6 w-20 rounded-full bg-slate-200 dark:bg-slate-800" />
          <div class="h-6 w-24 rounded-full bg-slate-200 dark:bg-slate-800" />
          <div class="h-6 w-16 rounded-full bg-slate-200 dark:bg-slate-800" />
        </div>
      </div>
    </template>
  </div>
</template>
