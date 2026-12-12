import { computed, ref } from 'vue'
import { defineStore } from 'pinia'
import type { NormalizedApiError } from '@/shared/api'
import { breedRepository } from '../api/breedRepository'
import type { Breed, BreedGroup } from './types'

export const useBreedsStore = defineStore(
  'breeds',
  () => {
    const breeds = ref<Breed[]>([])
    const groups = ref<BreedGroup[]>([])
    const currentPage = ref(1)
    const totalPages = ref(1)
    const totalRecords = ref(0)
    const loading = ref(false)
    const error = ref<string | null>(null)

    const favoriteIds = ref<string[]>([])
    const favoritesCount = computed(() => favoriteIds.value.length)

    function isFavorite(id: string): boolean {
      return favoriteIds.value.includes(id)
    }

    function toggleFavorite(id: string): void {
      if (isFavorite(id)) {
        favoriteIds.value = favoriteIds.value.filter((item) => item !== id)
      } else {
        favoriteIds.value = [...favoriteIds.value, id]
      }
    }

    async function fetchBreeds(page = 1, pageSize = 12): Promise<void> {
      loading.value = true
      error.value = null
      try {
        const result = await breedRepository.getBreeds({ page, pageSize })
        breeds.value = result.items
        currentPage.value = result.currentPage
        totalPages.value = result.totalPages
        totalRecords.value = result.totalRecords
      } catch (err) {
        const apiError = err as NormalizedApiError
        error.value = apiError.message || 'Помилка завантаження каталогу порід.'
      } finally {
        loading.value = false
      }
    }

    async function fetchGroups(): Promise<void> {
      if (groups.value.length > 0) return
      try {
        groups.value = await breedRepository.getGroups()
      } catch {
        // Non-blocking secondary resource
      }
    }

    return {
      breeds,
      groups,
      currentPage,
      totalPages,
      totalRecords,
      loading,
      error,
      favoriteIds,
      favoritesCount,
      isFavorite,
      toggleFavorite,
      fetchBreeds,
      fetchGroups,
    }
  },
  {
    persist: {
      paths: ['favoriteIds'],
    },
  },
)
