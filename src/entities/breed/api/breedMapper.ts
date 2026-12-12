import type { Breed, BreedGroup } from '../model/types'
import type { DogApiBreedResourceDto, DogApiGroupResourceDto } from './breedDto'

export function mapBreedDtoToModel(dto: DogApiBreedResourceDto): Breed {
  const { attributes, relationships } = dto
  return {
    id: dto.id,
    name: attributes.name,
    description: attributes.description || 'Опис породи відсутній.',
    lifeSpanMin: attributes.life?.min ?? 10,
    lifeSpanMax: attributes.life?.max ?? 14,
    maleWeightRange: `${attributes.male_weight?.min ?? 0}–${attributes.male_weight?.max ?? 0} кг`,
    femaleWeightRange: `${attributes.female_weight?.min ?? 0}–${attributes.female_weight?.max ?? 0} кг`,
    hypoallergenic: Boolean(attributes.hypoallergenic),
    groupId: relationships?.group?.data?.id ?? null,
  }
}

export function mapGroupDtoToModel(dto: DogApiGroupResourceDto): BreedGroup {
  return {
    id: dto.id,
    name: dto.attributes.name,
    breedIds: dto.relationships?.breeds?.data?.map((item) => item.id) ?? [],
  }
}
