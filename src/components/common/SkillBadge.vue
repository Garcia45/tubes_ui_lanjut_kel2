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
      'bg-stonewarm/80 text-muted border border-rule/80 dark:bg-surfaceDark dark:text-pewter dark:border-ruleDark',
    primary:
      'bg-accent-soft text-accent border border-accent/25 dark:bg-accent-darkSoft dark:text-accent-dark dark:border-accent-dark/30',
    success:
      'bg-pine-soft text-pine border border-pine/20 dark:bg-pine-darkSoft dark:text-pine-dark dark:border-pine-dark/25',
    warning:
      'bg-stonewarm text-ink border border-rule dark:bg-surfaceDark dark:text-chalk dark:border-ruleDark',
    outline:
      'bg-transparent text-muted border border-rule dark:text-pewter dark:border-ruleDark',
    mono:
      'font-mono tabular-nums-strict bg-paper text-ink/80 border border-rule dark:bg-obsidian dark:text-chalk/85 dark:border-ruleDark'
  }
  return map[props.variant] || map.default
})
</script>

<template>
  <span
    :data-variant="variant"
    :class="[
      'inline-flex items-center px-2.5 py-1 rounded-md text-xs font-medium leading-none tracking-tight transition-colors',
      variantClasses
    ]"
  >
    {{ label }}
  </span>
</template>
