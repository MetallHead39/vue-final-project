<script setup lang="ts">
import { onMounted, ref, watch } from 'vue'
import { BreedCard, useBreedsStore } from '@/entities/breed'
import { FavoriteButton } from '@/features/toggle-favorite'
import { AsyncStateWrapper, BaseButton } from '@/shared/ui'

const store = useBreedsStore()
const page = ref(1)

function getGroupName(groupId: string | null): string | undefined {
  if (!groupId) return undefined
  return store.groups.find((g) => g.id === groupId)?.name
}

watch(page, (nextPage) => {
  store.fetchBreeds(nextPage)
})

onMounted(async () => {
  await Promise.all([store.fetchBreeds(page.value), store.fetchGroups()])
})
</script>

<template>
  <div class="catalog-page">
    <div class="catalog-page__head">
      <div>
        <h1 class="catalog-page__title">Каталог порід собак</h1>
        <p class="catalog-page__subtitle">
          Дані отримуються з Dog API v2 через BreedRepository (загалом записів: {{ store.totalRecords }})
        </p>
      </div>
    </div>

    <AsyncStateWrapper
      :loading="store.loading"
      :error="store.error"
      :is-empty="store.breeds.length === 0"
      @retry="store.fetchBreeds(page)"
    >
      <TransitionGroup name="list" tag="div" class="catalog-page__grid">
        <BreedCard
          v-for="breed in store.breeds"
          :key="breed.id"
          :breed="breed"
          :group-name="getGroupName(breed.groupId)"
        >
          <template #favorite>
            <FavoriteButton :breed-id="breed.id" />
          </template>
        </BreedCard>
      </TransitionGroup>

      <div class="catalog-page__pagination">
        <BaseButton
          size="sm"
          variant="secondary"
          :disabled="page <= 1"
          @click="page = Math.max(1, page - 1)"
        >
          ← Попередня
        </BaseButton>
        <span>Сторінка {{ store.currentPage }} із {{ store.totalPages }}</span>
        <BaseButton
          size="sm"
          variant="secondary"
          :disabled="page >= store.totalPages"
          @click="page = Math.min(store.totalPages, page + 1)"
        >
          Наступна →
        </BaseButton>
      </div>
    </AsyncStateWrapper>
  </div>
</template>

<style scoped lang="scss">
.catalog-page {
  display: flex;
  flex-direction: column;
  gap: 1.25rem;

  &__title {
    margin: 0 0 0.25rem;
    font-size: 1.65rem;
  }

  &__subtitle {
    margin: 0;
    color: var(--color-text-muted);
  }

  &__grid {
    display: grid;
    grid-template-columns: repeat(auto-fill, minmax(290px, 1fr));
    gap: 1rem;
  }

  &__pagination {
    display: flex;
    align-items: center;
    justify-content: center;
    gap: 1rem;
    margin-top: 1.5rem;
  }
}
</style>
