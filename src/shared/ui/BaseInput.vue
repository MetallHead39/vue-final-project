<script setup lang="ts">
interface Props {
  modelValue: string
  label?: string
  placeholder?: string
  type?: 'text' | 'search' | 'number' | 'tel' | 'email'
  error?: string
  id?: string
}

withDefaults(defineProps<Props>(), {
  label: '',
  placeholder: '',
  type: 'text',
  error: '',
  id: undefined,
})

const emit = defineEmits<{
  'update:modelValue': [value: string]
  blur: []
}>()

function onInput(event: Event): void {
  const target = event.target as HTMLInputElement
  emit('update:modelValue', target.value)
}
</script>

<template>
  <div class="base-field">
    <label v-if="label" :for="id" class="base-field__label">{{ label }}</label>
    <input
      :id="id"
      :type="type"
      :value="modelValue"
      :placeholder="placeholder"
      class="base-field__input"
      :class="{ 'base-field__input--error': Boolean(error) }"
      @input="onInput"
      @blur="emit('blur')"
    />
    <p v-if="error" class="base-field__error" role="alert">{{ error }}</p>
  </div>
</template>

<style scoped lang="scss">
.base-field {
  display: flex;
  flex-direction: column;
  gap: 0.35rem;

  &__label {
    font-size: 0.875rem;
    font-weight: 600;
    color: var(--color-text);
  }

  &__input {
    width: 100%;
    padding: 0.6rem 0.85rem;
    border: 1px solid var(--color-border);
    border-radius: $radius-md;
    background: var(--color-surface);
    color: var(--color-text);
    font-size: 0.95rem;
    transition: border-color 0.15s ease;

    &:focus {
      outline: none;
      border-color: var(--color-primary);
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
