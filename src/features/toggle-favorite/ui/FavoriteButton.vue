<script setup lang="ts">
import { useBreedsStore } from '@/entities/breed'

interface Props {
  breedId: string
}

const props = defineProps<Props>()
const store = useBreedsStore()
</script>

<template>
  <button
    type="button"
    class="fav-btn"
    :class="{ 'fav-btn--active': store.isFavorite(props.breedId) }"
    :aria-pressed="store.isFavorite(props.breedId)"
    :title="store.isFavorite(props.breedId) ? 'Прибрати з обраного' : 'Додати в обране'"
    @click.stop="store.toggleFavorite(props.breedId)"
  >
    {{ store.isFavorite(props.breedId) ? '♥' : '♡' }}
  </button>
</template>

<style scoped lang="scss">
.fav-btn {
  display: inline-flex;
  align-items: center;
  justify-content: center;
  width: 32px;
  height: 32px;
  border-radius: 50%;
  border: 1px solid var(--color-border);
  background: var(--color-surface);
  color: var(--color-text-muted);
  font-size: 1.1rem;
  cursor: pointer;
  transition: all 0.15s ease;

  &--active {
    color: #e11d48;
    border-color: #fda4af;
    background: rgba(225, 29, 72, 0.08);
  }
}
</style>
