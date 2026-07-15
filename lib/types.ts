export type FamilyMember = {
  id: string
  name: string
  ageGroup: AgeGroup
  birthDay?: string
  birthMonth?: string
  birthYear?: string
  dietType?: string
  sugarLevel?: string
  portion?: string
  spiceLevel?: string
}

export type AgeGroup =
  | 'infant'
  | 'toddler'
  | 'child'
  | 'teen'
  | 'adult'
  | 'senior'

export type OnboardingData = {
  members: FamilyMember[]
  completedAt?: string
}

export type StoredUser = {
  name: string
  email: string
  onboarded: boolean
  onboarding?: OnboardingData
}
