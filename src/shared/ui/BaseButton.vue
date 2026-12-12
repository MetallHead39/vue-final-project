<script setup lang="ts">
interface Props {
  variant?: 'primary' | 'secondary' | 'ghost' | 'danger'
  size?: 'sm' | 'md'
  type?: 'button' | 'submit' | 'reset'
  disabled?: boolean
  loading?: boolean
}

const props = withDefaults(defineProps<Props>(), {
  variant: 'primary',
  size: 'md',
  type: 'button',
  disabled: false,
  loading: false,
})

const emit = defineEmits<{
  click: [event: MouseEvent]
}>()

function onClick(event: MouseEvent): void {
  if (!props.disabled && !props.loading) {
    emit('click', event)
  }
}
</script>

<template>
  <button
    :type="type"
    class="base-btn"
    :class="[`base-btn--${variant}`, `base-btn--${size}`, { 'base-btn--loading': loading }]"
    :disabled="disabled || loading"
    @click="onClick"
  >
    <span v-if="loading" class="base-btn__spinner" aria-hidden="true" />
    <slot />
  </button>
</template>

<style scoped lang="scss">
.base-btn {
  display: inline-flex;
  align-items: center;
  justify-content: center;
  gap: 0.5rem;
  border: 1px solid transparent;
  border-radius: $radius-md;
  font-weight: 600;
  cursor: pointer;
  transition: all 0.18s ease;

  &--sm {
    padding: 0.4rem 0.75rem;
    font-size: 0.85rem;
  }

  &--md {
    padding: 0.6rem 1.1rem;
    font-size: 0.95rem;
  }

  &--primary {
    background: var(--color-primary);
    color: #ffffff;
    &:hover:not(:disabled) {
      filter: brightness(1.08);
    }
  }

  &--secondary {
    background: var(--color-surface);
    color: var(--color-text);
    border-color: var(--color-border);
    &:hover:not(:disabled) {
      border-color: var(--color-primary);
    }
  }

  &--ghost {
    background: transparent;
    color: var(--color-text-muted);
    &:hover:not(:disabled) {
      background: var(--color-surface-alt);
      color: var(--color-text);
    }
  }

  &--danger {
    background: #dc2626;
    color: #ffffff;
    &:hover:not(:disabled) {
      background: #b91c1c;
    }
  }

  &:disabled {
    opacity: 0.55;
    cursor: not-allowed;
  }

  &__spinner {
    width: 14px;
    height: 14px;
    border: 2px solid currentColor;
    border-right-color: transparent;
    border-radius: 50%;
    animation: spin 0.7s linear infinite;
  }
}

@keyframes spin {
  to {
    transform: rotate(360deg);
  }
}
</style>
