import { ref } from 'vue'
import { defineStore } from 'pinia'
import type { AdoptionFormValues, AdoptionRequest, AdoptionStatus } from './types'

const INITIAL_REQUESTS: AdoptionRequest[] = [
  {
    id: 'req-1',
    breedId: '68f47c5a-5115-47cd-9849-e45d3c378f12',
    breedName: 'Golden Retriever',
    applicantName: 'Олена Коваленко',
    email: 'olena.kovalenko@example.com',
    phone: '+380671234567',
    city: 'Львів',
    housingType: 'house',
    hasOtherPets: false,
    motivation:
      'Маємо приватний будинок із великим подвір’ям та досвід догляду за собаками понад 6 років.',
    status: 'approved',
    createdAt: '2026-12-08',
  },
  {
    id: 'req-2',
    breedId: 'f9643a80-af1d-422a-9f15-18d466822053',
    breedName: 'Beagle',
    applicantName: 'Максим Дорошенко',
    email: 'maksym.doroshenko@example.com',
    phone: '+380992345678',
    city: 'Київ',
    housingType: 'apartment',
    hasOtherPets: true,
    motivation:
      'Працюю віддалено, щодня проводжу багато часу в парку, вже маю спокійну кішку.',
    status: 'pending',
    createdAt: '2026-12-12',
  },
  {
    id: 'req-3',
    breedId: 'dd9362cc-52e0-462d-b856-fccdcf24b140',
    breedName: 'Affenpinscher',
    applicantName: 'Ірина Мельник',
    email: 'iryna.melnyk@example.com',
    phone: '+380503456789',
    city: 'Чернівці',
    housingType: 'apartment',
    hasOtherPets: false,
    motivation:
      'Шукаю компактного та активного компаньйона для щоденних прогулянок і подорожей.',
    status: 'rejected',
    createdAt: '2026-12-14',
  },
]

export interface CreateAdoptionPayload extends AdoptionFormValues {
  breedName?: string
}

export type UpdateAdoptionPayload = Partial<AdoptionFormValues> & {
  breedName?: string
}

export const useAdoptionsStore = defineStore(
  'adoptions',
  () => {
    const requests = ref<AdoptionRequest[]>(INITIAL_REQUESTS)

    function createRequest(payload: CreateAdoptionPayload): AdoptionRequest {
      const created: AdoptionRequest = {
        breedId: payload.breedId,
        breedName: payload.breedName || payload.breedId,
        applicantName: payload.applicantName,
        email: payload.email,
        phone: payload.phone,
        city: payload.city,
        housingType: payload.housingType,
        hasOtherPets: payload.hasOtherPets,
        motivation: payload.motivation,
        id: `req-${Date.now()}`,
        status: 'pending',
        createdAt: new Date().toISOString().slice(0, 10),
      }
      requests.value = [created, ...requests.value]
      return created
    }

    function updateRequest(id: string, payload: UpdateAdoptionPayload): AdoptionRequest | null {
      const target = requests.value.find((item) => item.id === id)
      if (!target) return null

      const updated: AdoptionRequest = {
        ...target,
        ...payload,
        breedName: payload.breedName || target.breedName,
      }

      requests.value = requests.value.map((item) => (item.id === id ? updated : item))
      return updated
    }

    function updateStatus(id: string, status: AdoptionStatus): void {
      requests.value = requests.value.map((item) =>
        item.id === id ? { ...item, status } : item,
      )
    }

    function deleteRequest(id: string): void {
      requests.value = requests.value.filter((item) => item.id !== id)
    }

    return {
      requests,
      createRequest,
      updateRequest,
      updateStatus,
      deleteRequest,
    }
  },
  {
    persist: {
      paths: ['requests'],
    },
  },
)
