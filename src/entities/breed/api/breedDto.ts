export interface DogApiRangeDto {
  min: number
  max: number
}

export interface DogApiBreedAttributesDto {
  name: string
  description: string
  life: DogApiRangeDto
  male_weight: DogApiRangeDto
  female_weight: DogApiRangeDto
  hypoallergenic: boolean
}

export interface DogApiRelationshipItemDto {
  id: string
  type: string
}

export interface DogApiBreedResourceDto {
  id: string
  type: 'breed'
  attributes: DogApiBreedAttributesDto
  relationships?: {
    group?: {
      data?: DogApiRelationshipItemDto | null
    }
  }
}

export interface DogApiGroupResourceDto {
  id: string
  type: 'group'
  attributes: {
    name: string
  }
  relationships?: {
    breeds?: {
      data?: DogApiRelationshipItemDto[]
    }
  }
}

export interface DogApiListResponseDto<T> {
  data: T[]
  meta?: {
    pagination?: {
      current: number
      next?: number
      last: number
      records: number
    }
  }
}

export interface DogApiSingleResponseDto<T> {
  data: T
}
