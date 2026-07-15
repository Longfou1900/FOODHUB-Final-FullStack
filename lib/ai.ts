import { FOODS, type DietTag, type FoodItem, type MealTime } from './food-data'

// Fast, cost-effective model for structured recommendation/filtering.
export const AI_MODEL = 'openai/gpt-4.1-mini'

/** Compact catalog string the model can reason over without huge token usage. */
export function catalogSummary() {
  return FOODS.map(
    (f) =>
      `- id:${f.id} | ${f.nameLatin} (${f.name}) | ${f.category} | $${f.price} | ${f.calories}kcal | protein:${f.protein}g | sugar:${f.sugar}g | spice:${f.spiceLevel}/3 | rating:${f.rating} | ${f.distanceKm}km | meals:${f.mealTime.join(',')} | tags:${f.tags.join(',')}`,
  ).join('\n')
}

/* ------------------------------------------------------------------ */
/* Local recommendation engine — powers the app for free when the      */
/* AI Gateway isn't billed yet, and as a safety net if the LLM fails.  */
/* ------------------------------------------------------------------ */

type MemberLike = {
  ageGroup?: string
  dietType?: string
  sugarLevel?: string
  spiceLevel?: string
}

const AGE_LABELS: Record<string, string> = {
  infant: 'ទារក',
  toddler: 'ក្មេងតូច',
  child: 'កុមារ',
  teen: 'ក្មេងជំទង់',
  adult: 'មនុស្សពេញវ័យ',
  senior: 'មនុស្សចាស់',
}

/** Score a single food against the whole family; returns 0-100 + reason. */
function scoreFood(food: FoodItem, members: MemberLike[], query: string) {
  let score = food.rating * 12 // base: 0-60ish
  const reasons: string[] = []
  const q = query.toLowerCase()

  const hasChild = members.some((m) => ['infant', 'toddler', 'child'].includes(m.ageGroup ?? ''))
  const hasSenior = members.some((m) => m.ageGroup === 'senior')
  const wantsLowSugar = members.some((m) => (m.sugarLevel ?? '').match(/0|low|តិច/))
  const wantsHealthy = members.some((m) => (m.dietType ?? '').match(/health|សុខ|healthy/i))
  const wantsVeg = members.some((m) => (m.dietType ?? '').match(/veg|បួស/i))
  const lowSpice = members.some((m) => (m.spiceLevel ?? '').match(/0|no|ស្រាល|មិន/))

  if (hasChild && food.tags.includes('kid-friendly')) {
    score += 18
    reasons.push('ល្អសម្រាប់កុមារ')
  }
  if (hasSenior && (food.tags.includes('healthy') || food.tags.includes('low-sugar'))) {
    score += 12
    reasons.push('ស្រាល ល្អសម្រាប់មនុស្សចាស់')
  }
  if (wantsLowSugar && food.sugar <= 8) {
    score += 12
    reasons.push('ជាតិស្ករតិច')
  }
  if (wantsHealthy && food.tags.includes('healthy')) {
    score += 14
    reasons.push('សម្បូរជីវជាតិ')
  }
  if (wantsVeg && (food.tags.includes('vegetarian') || food.tags.includes('vegan'))) {
    score += 16
    reasons.push('ជាមុខម្ហូបបួស')
  }
  if (lowSpice && food.spiceLevel === 0) {
    score += 8
    reasons.push('មិនហឹរ')
  }

  // query keyword matching
  if (q) {
    const hay = `${food.nameLatin} ${food.name} ${food.tags.join(' ')} ${food.description}`.toLowerCase()
    if (q.match(/drink|ភេសជ្ជ|ទឹក|coffee|កាហ្វេ|tea|តែ/) && food.category === 'drink') score += 20
    if (q.match(/food|ម្ហូប|អាហារ/) && food.category === 'food') score += 8
    if (q.match(/breakfast|ព្រឹក/) && food.mealTime.includes('breakfast')) score += 14
    if (q.match(/lunch|ថ្ងៃត្រង់/) && food.mealTime.includes('lunch')) score += 14
    if (q.match(/dinner|ល្ងាច/) && food.mealTime.includes('dinner')) score += 14
    if (q.match(/spicy|ហឹរ/) && food.spiceLevel >= 2) score += 16
    if (q.match(/health|សុខ/) && food.tags.includes('healthy')) score += 14
    if (q.match(/cheap|ថោក|តម្លៃ/) && food.price <= 1.5) score += 10
    if (hay.includes(q)) score += 10
  }

  if (food.distanceKm <= 1) score += 4
  if (reasons.length === 0) reasons.push('ត្រូវនឹងចំណូលចិត្តរបស់អ្នក')

  return { score: Math.min(100, Math.round(score)), reason: reasons.slice(0, 2).join(' · ') }
}

export function localRecommend(members: MemberLike[], query: string, limit = 6) {
  const scored = FOODS.map((f) => {
    const { score, reason } = scoreFood(f, members, query)
    return { id: f.id, reason, matchScore: score }
  })
    .sort((a, b) => b.matchScore - a.matchScore)
    .slice(0, limit)

  const ageList = members
    .map((m) => AGE_LABELS[m.ageGroup ?? ''] || '')
    .filter(Boolean)
    .join(', ')
  const summary =
    members.length > 0
      ? `ណែនាំសម្រាប់គ្រួសារ (${ageList || members.length + ' នាក់'}) តាមចំណូលចិត្តរបស់អ្នក`
      : 'ម្ហូបល្អៗ ដែលយើងគិតថាអ្នកនឹងចូលចិត្ត'

  return { summary, recommendations: scored }
}

export type LocalFilter = {
  category: 'food' | 'drink' | 'dessert' | 'any'
  maxPrice: number | null
  tags: DietTag[]
  mealTime: MealTime | 'any'
  sortBy: 'rating' | 'price' | 'distance' | 'calories'
  interpreted: string
}

export function localFilter(query: string): LocalFilter {
  const q = query.toLowerCase()
  const tags: DietTag[] = []
  if (q.match(/health|សុខ/)) tags.push('healthy')
  if (q.match(/veg|បួស/)) tags.push('vegetarian')
  if (q.match(/protein|ប្រូតេ/)) tags.push('high-protein')
  if (q.match(/low.?sugar|ស្ករតិច/)) tags.push('low-sugar')
  if (q.match(/kid|child|កុមារ|ក្មេង/)) tags.push('kid-friendly')
  if (q.match(/spicy|ហឹរ/)) tags.push('spicy')
  if (q.match(/tradition|បុរាណ|ខ្មែរ/)) tags.push('traditional')

  const category: LocalFilter['category'] = q.match(/drink|ភេសជ្ជ|ទឹក|coffee|កាហ្វេ|tea|តែ/)
    ? 'drink'
    : q.match(/food|ម្ហូប|អាហារ/)
      ? 'food'
      : 'any'

  const mealTime: LocalFilter['mealTime'] = q.match(/breakfast|ព្រឹក/)
    ? 'breakfast'
    : q.match(/lunch|ថ្ងៃត្រង/)
      ? 'lunch'
      : q.match(/afternoon|រសៀល/)
        ? 'afternoon'
        : q.match(/dinner|ល្ងាច/)
          ? 'dinner'
          : 'any'

  const priceMatch = q.match(/(\d+(?:\.\d+)?)\s*(?:\$|ដុល|usd)/)
  const maxPrice = q.match(/cheap|ថោក/) ? 1.5 : priceMatch ? Number(priceMatch[1]) : null

  const sortBy: LocalFilter['sortBy'] = q.match(/near|ជិត|distance/)
    ? 'distance'
    : q.match(/cheap|ថោក|price|តម្លៃ/)
      ? 'price'
      : q.match(/calor|កាឡូរី/)
        ? 'calories'
        : 'rating'

  const parts: string[] = []
  if (category !== 'any') parts.push(category === 'drink' ? 'ភេសជ្ជៈ' : 'ម្ហូប')
  if (tags.length) parts.push(tags.join(', '))
  if (maxPrice) parts.push(`តម្លៃក្រោម $${maxPrice}`)

  return {
    category,
    maxPrice,
    tags,
    mealTime,
    sortBy,
    interpreted: parts.length ? `បង្ហាញ ${parts.join(' · ')}` : 'បង្ហាញម្ហូបទាំងអស់ តាមការវាយតម្លៃ',
  }
}
