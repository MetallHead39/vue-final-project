<script setup lang="ts">
import { computed } from 'vue'
import type { BreedGroup } from '@/entities/breed'
import { BaseButton, BaseInput, BaseSelect, type SelectOption } from '@/shared/ui'
import type { BreedSortOption } from '../model/useBreedFilters'

interface Props {
  search: string
  selectedGroup: string
  hypoallergenicOnly: boolean
  sortBy: BreedSortOption
  groups: BreedGroup[]
  foundCount: number
}

const props = defineProps<Props>()

const emit = defineEmits<{
  'update:search': [value: string]
  'update:selectedGroup': [value: string]
  'update:hypoallergenicOnly': [value: boolean]
  'update:sortBy': [value: BreedSortOption]
  reset: []
}>()

const groupOptions = computed<SelectOption[]>(() =>
  props.groups.map((g) => ({ value: g.id, label: g.name })),
)

const sortOptions: SelectOption[] = [
  { value: 'name-asc', label: 'Назва: А → Я' },
  { value: 'name-desc', label: 'Назва: Я → А' },
  { value: 'life-desc', label: 'Тривалість життя ↓' },
]

function onHypoChange(event: Event): void {
  const target = event.target as HTMLInputElement
  emit('update:hypoallergenicOnly', target.checked)
}
</script>

<template>
  <section class="filter-bar" aria-label="Фільтрація та пошук порід">
    <div class="filter-bar__controls">
      <div class="filter-bar__search">
        <BaseInput
          :model-value="search"
          type="search"
          placeholder="Пошук породи за назвою або описом..."
          @update:model-value="emit('update:search', $event)"
        />
      </div>

      <BaseSelect
        :model-value="selectedGroup"
        :options="groupOptions"
        placeholder="Усі групи порід"
        aria-label="Фільтр за групою порід"
        @update:model-value="emit('update:selectedGroup', $event)"
      />

      <BaseSelect
        :model-value="sortBy"
        :options="sortOptions"
        aria-label="Сортування"
        @update:model-value="emit('update:sortBy', $event as BreedSortOption)"
      />
    </div>

    <div class="filter-bar__bottom">
      <label class="filter-bar__checkbox">
        <input
          type="checkbox"
          :checked="hypoallergenicOnly"
          @change="onHypoChange"
        />
        <span>Тільки гіпоалергенні</span>
      </label>

      <div class="filter-bar__actions">
        <span class="filter-bar__count">
          Знайдено порід: <strong>{{ foundCount }}</strong>
        </span>

        <BaseButton variant="ghost" size="sm" @click="emit('reset')">
          Скинути фільтри
        </BaseButton>
      </div>
    </div>
  </section>
</template>

<style scoped lang="scss">
.filter-bar {
  display: flex;
  flex-direction: column;
  gap: 0.85rem;
  padding: 1rem;
  border-radius: $radius-lg;
  border: 1px solid var(--color-border);
  background: var(--color-surface);

  &__controls {
    display: grid;
    grid-template-columns: 2fr 1fr 1fr;
    gap: 0.75rem;
    align-items: center;

    @media (max-width: 768px) {
      grid-template-columns: 1fr;
    }
  }

  &__bottom {
    display: flex;
    align-items: center;
    justify-content: space-between;
    flex-wrap: wrap;
    gap: 0.75rem;
    padding-top: 0.65rem;
    border-top: 1px solid var(--color-border);
  }

  &__checkbox {
    display: inline-flex;
    align-items: center;
    gap: 0.5rem;
    font-size: 0.9rem;
    font-weight: 500;
    color: var(--color-text);
    cursor: pointer;

    input {
      width: 16px;
      height: 16px;
      accent-color: var(--color-primary);
      cursor: pointer;
    }
  }

  &__actions {
    display: flex;
    align-items: center;
    gap: 0.85rem;
    margin-left: auto;
  }

  &__count {
    font-size: 0.875rem;
    color: var(--color-text-muted);
  }
}
</style>
