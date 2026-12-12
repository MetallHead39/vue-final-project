export interface Breed {
  id: string
  name: string
  description: string
  lifeSpanMin: number
  lifeSpanMax: number
  maleWeightRange: string
  femaleWeightRange: string
  hypoallergenic: boolean
  groupId: string | null
}

export interface BreedGroup {
  id: string
  name: string
  breedIds: string[]
}

export interface PaginatedBreeds {
  items: Breed[]
  currentPage: number
  totalPages: number
  totalRecords: number
}
