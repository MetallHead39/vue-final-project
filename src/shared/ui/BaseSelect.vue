<script setup lang="ts">
import type { BaseSelectProps } from './types'

withDefaults(defineProps<BaseSelectProps>(), {
  placeholder: '',
  disabled: false,
  id: undefined,
  label: '',
  error: '',
  ariaLabel: undefined,
})

const emit = defineEmits<{
  'update:modelValue': [value: string]
  blur: []
}>()

function onChange(event: Event): void {
  const target = event.target as HTMLSelectElement
  emit('update:modelValue', target.value)
}
</script>

<template>
  <div class="base-select">
    <label v-if="label" :for="id" class="base-select__label">{{ label }}</label>
    <select
      :id="id"
      :value="modelValue"
      :disabled="disabled"
      :aria-label="ariaLabel || label || undefined"
      class="base-select__control"
      :class="{ 'base-select__control--error': Boolean(error) }"
      @change="onChange"
      @blur="emit('blur')"
    >
      <option v-if="placeholder" value="">{{ placeholder }}</option>
      <option v-for="option in options" :key="option.value" :value="option.value">
        {{ option.label }}
      </option>
    </select>
    <p v-if="error" class="base-select__error" role="alert">{{ error }}</p>
  </div>
</template>

<style scoped lang="scss">
.base-select {
  display: flex;
  flex-direction: column;
  gap: 0.35rem;

  &__label {
    font-size: 0.875rem;
    font-weight: 600;
    color: var(--color-text);
  }

  &__control {
    width: 100%;
    padding: 0.6rem 0.85rem;
    border: 1px solid var(--color-border);
    border-radius: $radius-md;
    background: var(--color-surface);
    color: var(--color-text);
    font-size: 0.95rem;
    transition: border-color 0.15s ease;
    cursor: pointer;

    &:focus {
      outline: none;
      border-color: var(--color-primary);
    }

    &:disabled {
      opacity: 0.55;
      cursor: not-allowed;
    }

    &--error {
      border-color: #dc2626;
    }
  }

  &__error {
    margin: 0;
    font-size: 0.8rem;
    color: #dc2626;
  }
}
</style>
