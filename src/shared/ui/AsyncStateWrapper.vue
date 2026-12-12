<script setup lang="ts">
import BaseButton from './BaseButton.vue'

interface Props {
  loading: boolean
  error: string | null
  isEmpty?: boolean
  emptyTitle?: string
  emptyDescription?: string
}

withDefaults(defineProps<Props>(), {
  isEmpty: false,
  emptyTitle: 'Нічого не знайдено',
  emptyDescription: 'Спробуйте змінити параметри пошуку або фільтрації.',
})

const emit = defineEmits<{
  retry: []
}>()
</script>

<template>
  <div class="async-state">
    <div v-if="loading" class="async-state__box" role="status">
      <div class="async-state__loader" />
      <p>Завантаження даних...</p>
    </div>

    <div v-else-if="error" class="async-state__box async-state__box--error" role="alert">
      <p class="async-state__title">Не вдалося завантажити дані</p>
      <p class="async-state__desc">{{ error }}</p>
      <BaseButton variant="primary" size="sm" @click="emit('retry')">
        Спробувати ще раз
      </BaseButton>
    </div>

    <div v-else-if="isEmpty" class="async-state__box">
      <p class="async-state__title">{{ emptyTitle }}</p>
      <p class="async-state__desc">{{ emptyDescription }}</p>
      <slot name="empty-action" />
    </div>

    <slot v-else />
  </div>
</template>

<style scoped lang="scss">
.async-state {
  &__box {
    display: flex;
    flex-direction: column;
    align-items: center;
    justify-content: center;
    text-align: center;
    gap: 0.65rem;
    padding: 2.5rem 1.5rem;
    border: 1px dashed var(--color-border);
    border-radius: $radius-lg;
    background: var(--color-surface);

    &--error {
      border-color: #dc2626;
    }
  }

  &__title {
    margin: 0;
    font-weight: 700;
    font-size: 1.05rem;
  }

  &__desc {
    margin: 0;
    color: var(--color-text-muted);
    max-width: 420px;
  }

  &__loader {
    width: 30px;
    height: 30px;
    border: 3px solid var(--color-border);
    border-top-color: var(--color-primary);
    border-radius: 50%;
    animation: spin 0.75s linear infinite;
  }
}

@keyframes spin {
  to {
    transform: rotate(360deg);
  }
}
</style>
