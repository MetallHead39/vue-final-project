<script setup lang="ts">
import type { Breed } from '../model/types'

interface Props {
  breed: Breed
  groupName?: string
}

defineProps<Props>()

const emit = defineEmits<{
  select: [id: string]
}>()
</script>

<template>
  <article class="breed-card">
    <div class="breed-card__header">
      <span v-if="groupName" class="breed-card__badge">{{ groupName }}</span>
      <span v-if="breed.hypoallergenic" class="breed-card__badge breed-card__badge--eco">
        Гіпоалергенна
      </span>
      <div class="breed-card__action">
        <slot name="favorite" />
      </div>
    </div>

    <h3 class="breed-card__title" @click="emit('select', breed.id)">
      {{ breed.name }}
    </h3>

    <p class="breed-card__desc">
      {{ breed.description }}
    </p>

    <div class="breed-card__meta">
      <span>Тривалість життя: <strong>{{ breed.lifeSpanMin }}–{{ breed.lifeSpanMax }} р.</strong></span>
      <span>Вага (♂): <strong>{{ breed.maleWeightRange }}</strong></span>
    </div>

    <div class="breed-card__footer">
      <slot name="footer" />
    </div>
  </article>
</template>

<style scoped lang="scss">
.breed-card {
  display: flex;
  flex-direction: column;
  gap: 0.75rem;
  padding: 1.25rem;
  border: 1px solid var(--color-border);
  border-radius: $radius-lg;
  background: var(--color-surface);
  transition: transform 0.16s ease, box-shadow 0.16s ease;

  &:hover {
    transform: translateY(-2px);
    box-shadow: 0 8px 20px rgba(15, 23, 42, 0.08);
  }

  &__header {
    display: flex;
    align-items: center;
    flex-wrap: wrap;
    gap: 0.4rem;
  }

  &__action {
    margin-left: auto;
  }

  &__badge {
    padding: 0.2rem 0.55rem;
    border-radius: 999px;
    font-size: 0.75rem;
    font-weight: 600;
    background: var(--color-surface-alt);
    color: var(--color-primary);

    &--eco {
      background: rgba(16, 185, 129, 0.14);
      color: #059669;
    }
  }

  &__title {
    margin: 0;
    font-size: 1.15rem;
    cursor: pointer;
    color: var(--color-text);

    &:hover {
      color: var(--color-primary);
    }
  }

  &__desc {
    margin: 0;
    font-size: 0.9rem;
    color: var(--color-text-muted);
    display: -webkit-box;
    -webkit-line-clamp: 3;
    -webkit-box-orient: vertical;
    overflow: hidden;
  }

  &__meta {
    display: flex;
    flex-wrap: wrap;
    gap: 0.75rem;
    font-size: 0.82rem;
    color: var(--color-text-muted);
    margin-top: auto;
  }

  &__footer {
    padding-top: 0.5rem;
    border-top: 1px solid var(--color-border);
    display: flex;
    justify-content: space-between;
    align-items: center;
  }
}
</style>
