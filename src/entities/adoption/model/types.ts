export type AdoptionStatus = 'pending' | 'approved' | 'rejected'

export type HousingType = 'apartment' | 'house' | 'farm'

export interface AdoptionFormValues {
  breedId: string
  applicantName: string
  email: string
  phone: string
  city: string
  housingType: HousingType
  hasOtherPets: boolean
  motivation: string
}

export interface AdoptionRequest extends AdoptionFormValues {
  id: string
  breedName: string
  status: AdoptionStatus
  createdAt: string
}
