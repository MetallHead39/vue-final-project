<script setup lang="ts">
import { computed, onMounted, ref, watch } from 'vue'
import { useRoute, useRouter } from 'vue-router'
import {
  AdoptionCard,
  useAdoptionsStore,
  type AdoptionFormValues,
  type AdoptionRequest,
  type AdoptionStatus,
} from '@/entities/adoption'
import { breedRepository, useBreedsStore, type Breed } from '@/entities/breed'
import { AdoptionForm } from '@/features/adoption-form'
import { AsyncStateWrapper, BaseButton, BaseModal } from '@/shared/ui'

type StatusFilter = 'all' | AdoptionStatus

const route = useRoute()
const router = useRouter()
const adoptionsStore = useAdoptionsStore()
const breedsStore = useBreedsStore()

const statusFilter = ref<StatusFilter>('all')
const isModalOpen = ref(false)
const editingRequest = ref<AdoptionRequest | null>(null)
const preselectedBreedId = ref('')
const extraBreeds = ref<Breed[]>([])
const toastMessage = ref<string | null>(null)
let toastTimer: ReturnType<typeof setTimeout> | null = null

const availableBreeds = computed<Breed[]>(() => {
  const map = new Map<string, Breed>()

  for (const breed of breedsStore.breeds) {
    map.set(breed.id, breed)
  }
  for (const breed of extraBreeds.value) {
    if (!map.has(breed.id)) {
      map.set(breed.id, breed)
    }
  }
  if (editingRequest.value && !map.has(editingRequest.value.breedId)) {
    map.set(editingRequest.value.breedId, {
      id: editingRequest.value.breedId,
      name: editingRequest.value.breedName,
      description: '',
      lifeSpanMin: 10,
      lifeSpanMax: 14,
      maleWeightRange: '',
      femaleWeightRange: '',
      hypoallergenic: false,
      groupId: null,
    })
  }

  return Array.from(map.values())
})

const statusTabs = computed<Array<{ value: StatusFilter; label: string; count: number }>>(() => {
  const all = adoptionsStore.requests
  return [
    { value: 'all', label: 'Усі', count: all.length },
    {
      value: 'pending',
      label: 'На розгляді',
      count: all.filter((r) => r.status === 'pending').length,
    },
    {
      value: 'approved',
      label: 'Схвалені',
      count: all.filter((r) => r.status === 'approved').length,
    },
    {
      value: 'rejected',
      label: 'Відхилені',
      count: all.filter((r) => r.status === 'rejected').length,
    },
  ]
})

const filteredRequests = computed<AdoptionRequest[]>(() => {
  if (statusFilter.value === 'all') return adoptionsStore.requests
  return adoptionsStore.requests.filter((r) => r.status === statusFilter.value)
})

const formInitialValues = computed<Partial<AdoptionFormValues>>(() => {
  if (editingRequest.value) {
    return {
      breedId: editingRequest.value.breedId,
      applicantName: editingRequest.value.applicantName,
      email: editingRequest.value.email,
      phone: editingRequest.value.phone,
      city: editingRequest.value.city,
      housingType: editingRequest.value.housingType,
      hasOtherPets: editingRequest.value.hasOtherPets,
      motivation: editingRequest.value.motivation,
    }
  }

  return preselectedBreedId.value ? { breedId: preselectedBreedId.value } : {}
})

function resolveBreedName(breedId: string, fallback?: string): string {
  return availableBreeds.value.find((b) => b.id === breedId)?.name ?? fallback ?? breedId
}

function showToast(message: string): void {
  toastMessage.value = message
  if (toastTimer) clearTimeout(toastTimer)
  toastTimer = setTimeout(() => {
    toastMessage.value = null
  }, 3500)
}

function openCreateModal(breedId = ''): void {
  editingRequest.value = null
  preselectedBreedId.value = breedId
  isModalOpen.value = true
}

function openEditModal(request: AdoptionRequest): void {
  editingRequest.value = request
  preselectedBreedId.value = ''
  isModalOpen.value = true
}

function closeModal(): void {
  isModalOpen.value = false
  editingRequest.value = null
  preselectedBreedId.value = ''

  if (route.query.breedId) {
    const restQuery = { ...route.query }
    delete restQuery.breedId
    void router.replace({ query: restQuery })
  }
}

function handleFormSubmit(values: AdoptionFormValues): void {
  const breedName = resolveBreedName(values.breedId, editingRequest.value?.breedName)

  if (editingRequest.value) {
    adoptionsStore.updateRequest(editingRequest.value.id, {
      ...values,
      breedName,
    })
    showToast('Заявку успішно оновлено!')
  } else {
    adoptionsStore.createRequest({
      ...values,
      breedName,
    })
    showToast('Заявку успішно створено та збережено!')
  }

  closeModal()
}

function handleStatusUpdate(id: string, status: AdoptionStatus): void {
  adoptionsStore.updateStatus(id, status)
  showToast('Статус заявки оновлено.')
}

function handleDelete(id: string): void {
  adoptionsStore.deleteRequest(id)
  showToast('Заявку видалено.')
}

async function ensureBreedLoaded(breedId: string): Promise<void> {
  if (!breedId) return
  if (availableBreeds.value.some((b) => b.id === breedId)) return

  try {
    const fetched = await breedRepository.getBreedById(breedId)
    extraBreeds.value = [...extraBreeds.value, fetched]
  } catch {
    // Fallback gracefully if breed lookup fails
  }
}

watch(
  () => route.query.breedId,
  async (rawBreedId) => {
    if (typeof rawBreedId === 'string' && rawBreedId.trim()) {
      await ensureBreedLoaded(rawBreedId)
      openCreateModal(rawBreedId)
    }
  },
  { immediate: true },
)

onMounted(async () => {
  if (breedsStore.breeds.length === 0) {
    await breedsStore.fetchBreeds(1, 24)
  }
  if (typeof route.query.breedId === 'string' && route.query.breedId.trim()) {
    await ensureBreedLoaded(route.query.breedId)
  }
})
</script>

<template>
  <div class="adoptions-page">
    <div v-if="toastMessage" class="adoptions-page__toast" role="status">
      {{ toastMessage }}
    </div>

    <div class="adoptions-page__head">
      <div>
        <h1 class="adoptions-page__title">Заявки на прихисток</h1>
        <p class="adoptions-page__subtitle">
          Керуйте заявками на усиновлення собак із автоматичним збереженням у localStorage.
        </p>
      </div>

      <BaseButton variant="primary" @click="openCreateModal()">
        + Нова заявка
      </BaseButton>
    </div>

    <div class="adoptions-page__filters" role="tablist" aria-label="Фільтр заявок за статусом">
      <button
        v-for="tab in statusTabs"
        :key="tab.value"
        type="button"
        role="tab"
        :aria-selected="statusFilter === tab.value"
        class="adoptions-page__tab"
        :class="{ 'adoptions-page__tab--active': statusFilter === tab.value }"
        @click="statusFilter = tab.value"
      >
        {{ tab.label }} ({{ tab.count }})
      </button>
    </div>

    <AsyncStateWrapper
      :loading="false"
      :error="null"
      :is-empty="filteredRequests.length === 0"
      empty-title="Заявок за обраним фільтром немає"
      empty-description="Створіть нову заявку на прихисток або скиньте фільтр статусу."
    >
      <template #empty-action>
        <BaseButton
          v-if="statusFilter !== 'all'"
          variant="secondary"
          size="sm"
          @click="statusFilter = 'all'"
        >
          Показати всі заявки
        </BaseButton>
        <BaseButton v-else variant="primary" size="sm" @click="openCreateModal()">
          Подати першу заявку
        </BaseButton>
      </template>

      <TransitionGroup name="list" tag="div" class="adoptions-page__grid">
        <AdoptionCard
          v-for="request in filteredRequests"
          :key="request.id"
          :request="request"
          :breed-name="resolveBreedName(request.breedId, request.breedName)"
          @update-status="handleStatusUpdate"
          @edit="openEditModal"
          @delete="handleDelete"
        />
      </TransitionGroup>
    </AsyncStateWrapper>

    <BaseModal
      :open="isModalOpen"
      :title="editingRequest ? 'Редагування заявки' : 'Нова заявка на прихисток'"
      @close="closeModal"
    >
      <AdoptionForm
        :breeds="availableBreeds"
        :initial-values="formInitialValues"
        :is-editing="Boolean(editingRequest)"
        @submit="handleFormSubmit"
        @cancel="closeModal"
      />
    </BaseModal>
  </div>
</template>

<style scoped lang="scss">
.adoptions-page {
  display: flex;
  flex-direction: column;
  gap: 1.25rem;

  &__toast {
    padding: 0.85rem 1.1rem;
    border-radius: $radius-md;
    background: #059669;
    color: #ffffff;
    font-weight: 600;
  }

  &__head {
    display: flex;
    align-items: center;
    justify-content: space-between;
    flex-wrap: wrap;
    gap: 1rem;
  }

  &__title {
    margin: 0 0 0.25rem;
    font-size: 1.65rem;
  }

  &__subtitle {
    margin: 0;
    color: var(--color-text-muted);
  }

  &__filters {
    display: flex;
    flex-wrap: wrap;
    gap: 0.5rem;
  }

  &__tab {
    padding: 0.45rem 0.9rem;
    border-radius: 999px;
    border: 1px solid var(--color-border);
    background: var(--color-surface);
    color: var(--color-text-muted);
    font-size: 0.88rem;
    font-weight: 600;
    cursor: pointer;
    transition: all 0.15s ease;

    &:hover {
      border-color: var(--color-primary);
      color: var(--color-text);
    }

    &--active {
      background: var(--color-primary);
      border-color: var(--color-primary);
      color: #ffffff;

      &:hover {
        color: #ffffff;
      }
    }
  }

  &__grid {
    display: grid;
    grid-template-columns: repeat(auto-fill, minmax(310px, 1fr));
    gap: 1rem;
  }
}
</style>
