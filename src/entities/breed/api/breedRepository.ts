import { httpClient } from '@/shared/api'
import type { Breed, BreedGroup, PaginatedBreeds } from '../model/types'
import type {
  DogApiBreedResourceDto,
  DogApiGroupResourceDto,
  DogApiListResponseDto,
  DogApiSingleResponseDto,
} from './breedDto'
import { mapBreedDtoToModel, mapGroupDtoToModel } from './breedMapper'

export interface FetchBreedsParams {
  page?: number
  pageSize?: number
}

export const breedRepository = {
  async getBreeds(params: FetchBreedsParams = {}): Promise<PaginatedBreeds> {
    const page = params.page ?? 1
    const pageSize = params.pageSize ?? 12

    const { data } = await httpClient.get<DogApiListResponseDto<DogApiBreedResourceDto>>('/breeds', {
      params: {
        'page[number]': page,
        'page[size]': pageSize,
      },
    })

    const pagination = data.meta?.pagination
    return {
      items: data.data.map(mapBreedDtoToModel),
      currentPage: pagination?.current ?? page,
      totalPages: pagination?.last ?? 1,
      totalRecords: pagination?.records ?? data.data.length,
    }
  },

  async getBreedById(id: string): Promise<Breed> {
    const { data } = await httpClient.get<DogApiSingleResponseDto<DogApiBreedResourceDto>>(
      `/breeds/${encodeURIComponent(id)}`,
    )
    return mapBreedDtoToModel(data.data)
  },

  async getGroups(): Promise<BreedGroup[]> {
    const { data } = await httpClient.get<DogApiListResponseDto<DogApiGroupResourceDto>>('/groups')
    return data.data.map(mapGroupDtoToModel)
  },

  async getGroupById(groupId: string): Promise<BreedGroup> {
    const { data } = await httpClient.get<DogApiSingleResponseDto<DogApiGroupResourceDto>>(
      `/groups/${encodeURIComponent(groupId)}`,
    )
    return mapGroupDtoToModel(data.data)
  },
}
