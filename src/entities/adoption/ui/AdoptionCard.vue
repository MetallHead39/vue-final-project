<script setup lang="ts">
import { computed } from 'vue'
import {
  BaseBadge,
  BaseButton,
  BaseSelect,
  type BadgeVariant,
  type SelectOption,
} from '@/shared/ui'
import type { AdoptionRequest, AdoptionStatus, HousingType } from '../model/types'

interface Props {
  request: AdoptionRequest
  breedName?: string
}

const props = defineProps<Props>()

const emit = defineEmits<{
  'update-status': [id: string, status: AdoptionStatus]
  edit: [request: AdoptionRequest]
  delete: [id: string]
}>()

const STATUS_META: Record<AdoptionStatus, { label: string; variant: BadgeVariant }> = {
  pending: { label: 'На розгляді', variant: 'warning' },
  approved: { label: 'Схвалено', variant: 'success' },
  rejected: { label: 'Відхилено', variant: 'danger' },
}

const HOUSING_LABELS: Record<HousingType, string> = {
  apartment: 'Квартира',
  house: 'Приватний будинок',
  farm: 'Ферма / заміський дім',
}

const statusOptions: SelectOption[] = [
  { value: 'pending', label: 'На розгляді' },
  { value: 'approved', label: 'Схвалено' },
  { value: 'rejected', label: 'Відхилено' },
]

const statusMeta = computed(() => STATUS_META[props.request.status])
const housingLabel = computed(() => HOUSING_LABELS[props.request.housingType])
const displayBreedName = computed(() => props.breedName || props.request.breedName)
</script>

<template>
  <article class="adoption-card">
    <header class="adoption-card__header">
      <div>
        <h3 class="adoption-card__breed">{{ displayBreedName }}</h3>
        <span class="adoption-card__date">Подано: {{ request.createdAt }}</span>
      </div>
      <BaseBadge :variant="statusMeta.variant">{{ statusMeta.label }}</BaseBadge>
    </header>

    <dl class="adoption-card__details">
      <div>
        <dt>Заявник</dt>
        <dd>{{ request.applicantName }}</dd>
      </div>
      <div>
        <dt>Контакти</dt>
        <dd>{{ request.phone }} · {{ request.email }}</dd>
      </div>
      <div>
        <dt>Місто та житло</dt>
        <dd>
          {{ request.city }} · {{ housingLabel }}
          ({{ request.hasOtherPets ? 'є інші тварини' : 'без інших тварин' }})
        </dd>
      </div>
    </dl>

    <p class="adoption-card__motivation">{{ request.motivation }}</p>

    <footer class="adoption-card__footer">
      <div class="adoption-card__status-control">
        <BaseSelect
          :model-value="request.status"
          :options="statusOptions"
          aria-label="Змінити статус заявки"
          @update:model-value="emit('update-status', request.id, $event as AdoptionStatus)"
        />
      </div>

      <div class="adoption-card__actions">
        <BaseButton size="sm" variant="secondary" @click="emit('edit', request)">
          Редагувати
        </BaseButton>
        <BaseButton size="sm" variant="danger" @click="emit('delete', request.id)">
          Видалити
        </BaseButton>
      </div>
    </footer>
  </article>
</template>

<style scoped lang="scss">
.adoption-card {
  display: flex;
  flex-direction: column;
  gap: 0.9rem;
  padding: 1.25rem;
  border-radius: $radius-lg;
  border: 1px solid var(--color-border);
  background: var(--color-surface);

  &__header {
    display: flex;
    justify-content: space-between;
    align-items: flex-start;
    gap: 0.75rem;
  }

  &__breed {
    margin: 0 0 0.2rem;
    font-size: 1.12rem;
    color: var(--color-text);
  }

  &__date {
    font-size: 0.8rem;
    color: var(--color-text-muted);
  }

  &__details {
    margin: 0;
    display: flex;
    flex-direction: column;
    gap: 0.45rem;
    font-size: 0.88rem;

    div {
      display: flex;
      flex-direction: column;
      gap: 0.1rem;
    }

    dt {
      font-size: 0.76rem;
      color: var(--color-text-muted);
    }

    dd {
      margin: 0;
      font-weight: 500;
      color: var(--color-text);
      word-break: break-word;
    }
  }

  &__motivation {
    margin: 0;
    padding: 0.75rem;
    border-radius: $radius-md;
    background: var(--color-surface-alt);
    font-size: 0.88rem;
    line-height: 1.5;
    color: var(--color-text);
  }

  &__footer {
    margin-top: auto;
    padding-top: 0.75rem;
    border-top: 1px solid var(--color-border);
    display: flex;
    flex-wrap: wrap;
    align-items: center;
    justify-content: space-between;
    gap: 0.75rem;
  }

  &__status-control {
    min-width: 150px;
    flex: 1;
  }

  &__actions {
    display: flex;
    gap: 0.5rem;
  }
}
</style>
