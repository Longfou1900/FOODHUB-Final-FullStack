import { generateText, Output } from 'ai'
import { z } from 'zod'
import { AI_MODEL } from '@/lib/ai'

export const maxDuration = 30

const schema = z.object({
  category: z.enum(['food', 'drink', 'dessert', 'any']).describe('food type filter'),
  maxPrice: z.number().nullable().describe('max price in USD, null if none'),
  tags: z
    .array(
      z.enum([
        'healthy',
        'vegetarian',
        'vegan',
        'high-protein',
        'low-sugar',
        'kid-friendly',
        'spicy',
        'traditional',
      ]),
    )
    .describe('diet tags requested'),
  mealTime: z
    .enum(['breakfast', 'lunch', 'afternoon', 'dinner', 'anytime', 'any'])
    .describe('meal time filter'),
  sortBy: z.enum(['rating', 'price', 'distance', 'calories']).describe('how to sort results'),
  interpreted: z.string().describe('short Khmer sentence describing the interpreted filter'),
})

export async function POST(req: Request) {
  try {
    const body = await req.json().catch(() => ({}))
    const query: string = body?.query ?? ''

    const { output } = await generateText({
      model: AI_MODEL,
      output: Output.object({ schema }),
      system:
        'You convert a natural-language Cambodian/English food search into structured filters for FoodHub. Infer diet tags, category, price ceiling, meal time and sort order. Default unknown fields to "any"/null. Write the interpreted field in Khmer.',
      prompt: `Search query: "${query}"`,
    })

    return Response.json(output)
  } catch (err) {
    console.log('[v0] filter error:', (err as Error).message)
    return Response.json({
      category: 'any',
      maxPrice: null,
      tags: [],
      mealTime: 'any',
      sortBy: 'rating',
      interpreted: 'បង្ហាញម្ហូបទាំងអស់',
      fallback: true,
    })
  }
}
