<script setup lang="ts">
import { computed, watch } from 'vue'
import { useRoute, useRouter } from 'vue-router'
import { useBreedDetails, useBreedsStore } from '@/entities/breed'
import { FavoriteButton } from '@/features/toggle-favorite'
import { AsyncStateWrapper, BaseBadge, BaseButton } from '@/shared/ui'

const route = useRoute()
const router = useRouter()
const breedsStore = useBreedsStore()
const { breed, loading, error, loadBreed } = useBreedDetails()

const breedId = computed(() => String(route.params.id ?? ''))

const groupName = computed(() => {
  const gId = breed.value?.groupId
  if (!gId) return undefined
  return breedsStore.groups.find((g) => g.id === gId)?.name
})

async function fetchDetails(id: string): Promise<void> {
  if (!id) return
  await Promise.all([loadBreed(id), breedsStore.fetchGroups()])
}

watch(
  breedId,
  (nextId) => {
    void fetchDetails(nextId)
  },
  { immediate: true },
)

function goToAdoption(): void {
  if (!breed.value) return
  void router.push({
    path: '/adoptions',
    query: { breedId: breed.value.id },
  })
}
</script>

<template>
  <div class="details-page">
    <BaseButton variant="ghost" size="sm" @click="router.push('/')">
      ← Назад до каталогу
    </BaseButton>

    <AsyncStateWrapper
      :loading="loading"
      :error="error"
      :is-empty="!breed"
      empty-title="Породу не знайдено"
      empty-description="Можливо, породу було видалено або вказано некоректний ідентифікатор."
      @retry="fetchDetails(breedId)"
    >
      <article v-if="breed" class="details-card">
        <div class="details-card__top">
          <div class="details-card__heading">
            <h1 class="details-card__title">{{ breed.name }}</h1>
            <div class="details-card__badges">
              <BaseBadge v-if="groupName" variant="info">{{ groupName }}</BaseBadge>
              <BaseBadge :variant="breed.hypoallergenic ? 'success' : 'default'">
                {{ breed.hypoallergenic ? 'Гіпоалергенна' : 'Не гіпоалергенна' }}
              </BaseBadge>
            </div>
          </div>
          <FavoriteButton :breed-id="breed.id" />
        </div>

        <p class="details-card__desc">{{ breed.description }}</p>

        <dl class="details-card__specs">
          <div>
            <dt>Тривалість життя</dt>
            <dd>{{ breed.lifeSpanMin }} – {{ breed.lifeSpanMax }} років</dd>
          </div>
          <div>
            <dt>Вага самців</dt>
            <dd>{{ breed.maleWeightRange }}</dd>
          </div>
          <div>
            <dt>Вага самиць</dt>
            <dd>{{ breed.femaleWeightRange }}</dd>
          </div>
          <div>
            <dt>Гіпоалергенність</dt>
            <dd>{{ breed.hypoallergenic ? 'Так' : 'Ні' }}</dd>
          </div>
        </dl>

        <div class="details-card__actions">
          <BaseButton variant="primary" @click="goToAdoption">
            Подати заявку на прихисток
          </BaseButton>
        </div>
      </article>
    </AsyncStateWrapper>
  </div>
</template>

<style scoped lang="scss">
.details-page {
  display: flex;
  flex-direction: column;
  align-items: flex-start;
  gap: 1rem;
}

.details-card {
  width: 100%;
  padding: 1.75rem;
  border-radius: $radius-lg;
  border: 1px solid var(--color-border);
  background: var(--color-surface);

  &__top {
    display: flex;
    justify-content: space-between;
    align-items: flex-start;
    gap: 1rem;
  }

  &__heading {
    display: flex;
    flex-direction: column;
    gap: 0.6rem;
  }

  &__title {
    margin: 0;
    font-size: 1.7rem;
  }

  &__badges {
    display: flex;
    flex-wrap: wrap;
    gap: 0.5rem;
  }

  &__desc {
    line-height: 1.65;
    color: var(--color-text-muted);
    margin: 1.1rem 0 0;
  }

  &__specs {
    display: grid;
    grid-template-columns: repeat(auto-fit, minmax(180px, 1fr));
    gap: 1rem;
    margin-top: 1.5rem;
    padding-top: 1.25rem;
    border-top: 1px solid var(--color-border);

    dt {
      font-size: 0.8rem;
      color: var(--color-text-muted);
    }

    dd {
      margin: 0.2rem 0 0;
      font-weight: 700;
      font-size: 1.05rem;
    }
  }

  &__actions {
    margin-top: 1.5rem;
    padding-top: 1.25rem;
    border-top: 1px solid var(--color-border);
    display: flex;
    justify-content: flex-end;
  }
}
</style>
