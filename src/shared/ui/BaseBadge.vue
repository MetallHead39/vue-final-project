<script setup lang="ts">
import type { BaseBadgeProps } from './types'

withDefaults(defineProps<BaseBadgeProps>(), {
  variant: 'default',
})
</script>

<template>
  <span class="base-badge" :class="`base-badge--${variant}`">
    <slot />
  </span>
</template>

<style scoped lang="scss">
.base-badge {
  display: inline-flex;
  align-items: center;
  gap: 0.25rem;
  padding: 0.2rem 0.6rem;
  border-radius: 999px;
  font-size: 0.75rem;
  font-weight: 600;
  line-height: 1.3;
  white-space: nowrap;

  &--default {
    background: var(--color-surface-alt);
    color: var(--color-text-muted);
  }

  &--info {
    background: rgba(59, 130, 246, 0.14);
    color: var(--color-primary);
  }

  &--success {
    background: rgba(16, 185, 129, 0.14);
    color: #059669;
  }

  &--warning {
    background: rgba(245, 158, 11, 0.16);
    color: #d97706;
  }

  &--danger {
    background: rgba(220, 38, 38, 0.14);
    color: #dc2626;
  }
}
</style>
