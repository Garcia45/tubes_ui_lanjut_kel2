<script setup>
import { computed } from 'vue'

const props = defineProps({
  label: {
    type: String,
    required: true
  },
  variant: {
    type: String,
    default: 'default',
    validator: (value) =>
      ['default', 'primary', 'success', 'warning', 'outline', 'mono'].includes(value)
  }
})

const variantClasses = computed(() => {
  const map = {
    default:
      'bg-slate-100 text-slate-700 border border-slate-200/80 dark:bg-slate-800/80 dark:text-slate-300 dark:border-slate-700/80',
    primary:
      'bg-brand-50 text-brand-700 border border-brand-200/80 dark:bg-brand-500/15 dark:text-brand-300 dark:border-brand-500/30',
    success:
      'bg-emerald-50 text-emerald-700 border border-emerald-200/80 dark:bg-emerald-500/15 dark:text-emerald-300 dark:border-emerald-500/30',
    warning:
      'bg-amber-50 text-amber-700 border border-amber-200/80 dark:bg-amber-500/15 dark:text-amber-300 dark:border-amber-500/30',
    outline:
      'bg-transparent text-slate-600 border border-slate-300 dark:text-slate-300 dark:border-slate-700',
    mono:
      'font-mono bg-slate-900/5 text-slate-700 border border-slate-200 dark:bg-slate-800 dark:text-cyan-300 dark:border-slate-700'
  }
  return map[props.variant] || map.default
})
</script>

<template>
  <span
    :data-variant="variant"
    :class="[
      'inline-flex items-center px-2.5 py-1 rounded-full text-xs font-medium leading-none tracking-tight transition-colors',
      variantClasses
    ]"
  >
    {{ label }}
  </span>
</template>
