import { generateText, Output } from 'ai'
import { z } from 'zod'
import { AI_MODEL } from '@/lib/ai'
import { getFood } from '@/lib/food-data'

export const maxDuration = 30

const schema = z.object({
  headline: z.string().describe('very short Khmer headline about the route/spot'),
  travelTip: z.string().describe('one short Khmer sentence with a travel/timing tip'),
  bestTime: z.string().describe('short Khmer phrase for best time to go'),
  etaMinutes: z.number().describe('estimated travel minutes'),
})

export async function POST(req: Request) {
  try {
    const body = await req.json().catch(() => ({}))
    const food = getFood(body?.id ?? '')
    if (!food) return Response.json({ error: 'not found' }, { status: 404 })

    const { output } = await generateText({
      model: AI_MODEL,
      output: Output.object({ schema }),
      system:
        'You are FoodHub Maps, giving concise Khmer travel guidance to reach a restaurant. Keep it practical and friendly.',
      prompt: `Restaurant: ${food.restaurant} at ${food.location}, ${food.distanceKm}km away, serving ${food.nameLatin}. Give a short travel insight.`,
    })

    return Response.json(output)
  } catch (err) {
    console.log('[v0] map error:', (err as Error).message)
    return Response.json({
      headline: 'ផ្លូវល្អសម្រាប់ធ្វើដំណើរ',
      travelTip: 'ចៀសវាងម៉ោងកកស្ទះ ដើម្បីទៅដល់លឿន',
      bestTime: 'ពេលរសៀល',
      etaMinutes: 12,
      fallback: true,
    })
  }
}
