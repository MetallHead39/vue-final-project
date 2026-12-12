import { ref } from 'vue'
import type { NormalizedApiError } from '@/shared/api'
import { breedRepository } from '../api/breedRepository'
import type { Breed } from './types'

export function useBreedDetails() {
  const breed = ref<Breed | null>(null)
  const loading = ref(false)
  const error = ref<string | null>(null)

  async function loadBreed(id: string): Promise<void> {
    loading.value = true
    error.value = null
    try {
      breed.value = await breedRepository.getBreedById(id)
    } catch (err) {
      const apiError = err as NormalizedApiError
      error.value = apiError.message || 'Не вдалося завантажити деталі породи.'
    } finally {
      loading.value = false
    }
  }

  return {
    breed,
    loading,
    error,
    loadBreed,
  }
}
