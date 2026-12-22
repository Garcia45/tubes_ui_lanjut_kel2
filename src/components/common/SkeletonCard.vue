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
    class="rounded-card border border-rule dark:border-ruleDark bg-cardstock dark:bg-folio overflow-hidden animate-pulse"
  >
    <template v-if="type === 'project'">
      <div class="px-6 py-4 border-b border-rule dark:border-ruleDark flex items-center justify-between">
        <div class="h-5 w-20 rounded bg-stonewarm dark:bg-surfaceDark" />
        <div class="h-4 w-24 rounded bg-stonewarm dark:bg-surfaceDark" />
      </div>
      <div class="p-6 space-y-4">
        <div class="h-6 w-4/5 rounded bg-stonewarm dark:bg-surfaceDark" />
        <div class="space-y-2">
          <div class="h-3.5 w-full rounded bg-stonewarm dark:bg-surfaceDark" />
          <div class="h-3.5 w-5/6 rounded bg-stonewarm dark:bg-surfaceDark" />
        </div>
        <div class="flex gap-2 pt-2">
          <div class="h-6 w-16 rounded bg-stonewarm dark:bg-surfaceDark" />
          <div class="h-6 w-20 rounded bg-stonewarm dark:bg-surfaceDark" />
          <div class="h-6 w-14 rounded bg-stonewarm dark:bg-surfaceDark" />
        </div>
      </div>
    </template>

    <template v-else>
      <div class="p-6 space-y-5">
        <div class="flex items-center gap-4">
          <div class="h-12 w-12 rounded-lg bg-stonewarm dark:bg-surfaceDark shrink-0" />
          <div class="space-y-2 flex-1">
            <div class="h-5 w-2/3 rounded bg-stonewarm dark:bg-surfaceDark" />
            <div class="h-3.5 w-1/3 rounded bg-stonewarm dark:bg-surfaceDark" />
          </div>
        </div>
        <div class="space-y-2">
          <div class="h-3.5 w-full rounded bg-stonewarm dark:bg-surfaceDark" />
          <div class="h-3.5 w-5/6 rounded bg-stonewarm dark:bg-surfaceDark" />
        </div>
        <div class="flex flex-wrap gap-2">
          <div class="h-6 w-20 rounded bg-stonewarm dark:bg-surfaceDark" />
          <div class="h-6 w-24 rounded bg-stonewarm dark:bg-surfaceDark" />
          <div class="h-6 w-16 rounded bg-stonewarm dark:bg-surfaceDark" />
        </div>
      </div>
    </template>
  </div>
</template>
