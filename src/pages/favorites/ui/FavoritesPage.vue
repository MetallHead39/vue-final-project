<script setup lang="ts">
import { computed, onMounted, ref, watch } from 'vue'
import { useRouter } from 'vue-router'
import { BreedCard, breedRepository, useBreedsStore, type Breed } from '@/entities/breed'
import { FavoriteButton } from '@/features/toggle-favorite'
import { AsyncStateWrapper, BaseButton } from '@/shared/ui'

const router = useRouter()
const store = useBreedsStore()

const resolvedById = ref<Record<string, Breed>>({})
const loading = ref(false)
const error = ref<string | null>(null)

const favoriteBreeds = computed<Breed[]>(() =>
  store.favoriteIds
    .map((id) => store.breeds.find((b) => b.id === id) ?? resolvedById.value[id])
    .filter((breed): breed is Breed => Boolean(breed)),
)

function getGroupName(groupId: string | null): string | undefined {
  if (!groupId) return undefined
  return store.groups.find((g) => g.id === groupId)?.name
}

async function loadFavoriteBreeds(): Promise<void> {
  const missingIds = store.favoriteIds.filter(
    (id) => !store.breeds.some((b) => b.id === id) && !resolvedById.value[id],
  )

  if (missingIds.length === 0) return

  loading.value = true
  error.value = null

  try {
    const results = await Promise.allSettled(
      missingIds.map((id) => breedRepository.getBreedById(id)),
    )

    const nextResolved: Record<string, Breed> = { ...resolvedById.value }
    let failedCount = 0

    for (const result of results) {
      if (result.status === 'fulfilled') {
        nextResolved[result.value.id] = result.value
      } else {
        failedCount += 1
      }
    }

    resolvedById.value = nextResolved

    if (failedCount === missingIds.length) {
      error.value = 'Не вдалося завантажити обрані породи.'
    }
  } finally {
    loading.value = false
  }
}

watch(
  () => store.favoriteIds,
  () => {
    void loadFavoriteBreeds()
  },
)

onMounted(async () => {
  await Promise.all([store.fetchGroups(), loadFavoriteBreeds()])
})
</script>

<template>
  <div class="favorites-page">
    <div class="favorites-page__head">
      <h1 class="favorites-page__title">Обрані породи ({{ store.favoritesCount }})</h1>
      <p class="favorites-page__subtitle">
        Список збережених порід автоматично синхронізується з localStorage.
      </p>
    </div>

    <AsyncStateWrapper
      :loading="loading"
      :error="error"
      :is-empty="favoriteBreeds.length === 0"
      empty-title="У вас поки немає обраних порід"
      empty-description="Додавайте вподобані породи в каталозі за допомогою кнопки серця."
      @retry="loadFavoriteBreeds"
    >
      <template #empty-action>
        <BaseButton size="sm" @click="router.push('/')">Перейти до каталогу</BaseButton>
      </template>

      <TransitionGroup name="list" tag="div" class="favorites-page__grid">
        <BreedCard
          v-for="breed in favoriteBreeds"
          :key="breed.id"
          :breed="breed"
          :group-name="getGroupName(breed.groupId)"
          @select="router.push(`/breeds/${$event}`)"
        >
          <template #favorite>
            <FavoriteButton :breed-id="breed.id" />
          </template>
          <template #footer>
            <BaseButton
              size="sm"
              variant="secondary"
              @click.stop="router.push(`/breeds/${breed.id}`)"
            >
              Детальніше →
            </BaseButton>
          </template>
        </BreedCard>
      </TransitionGroup>
    </AsyncStateWrapper>
  </div>
</template>

<style scoped lang="scss">
.favorites-page {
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
}
</style>
