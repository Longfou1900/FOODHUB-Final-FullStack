import { generateText, Output } from 'ai'
import { z } from 'zod'
import { AI_MODEL, catalogSummary, localRecommend } from '@/lib/ai'
import { FOODS } from '@/lib/food-data'

export const maxDuration = 30

const schema = z.object({
  summary: z.string().describe('One short friendly sentence in Khmer summarizing the picks'),
  recommendations: z
    .array(
      z.object({
        id: z.string().describe('food id from the catalog'),
        reason: z.string().describe('short reason in Khmer why it fits this family/query'),
        matchScore: z.number().min(0).max(100).describe('how well it matches, 0-100'),
      }),
    )
    .max(6),
})

export async function POST(req: Request) {
  try {
    const body = await req.json().catch(() => ({}))
    const members: Array<Record<string, unknown>> = body?.members ?? []
    const query: string = body?.query ?? ''

    const familyText =
      members.length > 0
        ? members
            .map(
              (m, i) =>
                `សមាជិក ${i + 1}: អាយុ=${m.ageGroup ?? '-'}, របប=${m.dietType ?? '-'}, ស្ករ=${m.sugarLevel ?? '-'}, ហឹរ=${m.spiceLevel ?? '-'}`,
            )
            .join('\n')
        : 'គ្មានព័ត៌មានគ្រួសារ'

    const { output } = await generateText({
      model: AI_MODEL,
      output: Output.object({ schema }),
      system:
        'You are FoodHub, a Cambodian food recommendation assistant. Recommend dishes ONLY from the provided catalog using their exact ids. Consider family diet preferences, ages (kid-friendly for children, low-sugar/healthy for seniors), sugar and spice tolerance, and the user query. Respond with concise Khmer text for summary and reasons.',
      prompt: `ព័ត៌មានគ្រួសារ:\n${familyText}\n\nសំណើអ្នកប្រើ: "${query || 'ណែនាំអាហារល្អសម្រាប់គ្រួសារ'}"\n\nបញ្ជីម្ហូប (catalog):\n${catalogSummary()}\n\nសូមណែនាំ ៣-៦ មុខ ដែលសាកសមបំផុត។`,
    })

    // validate ids against catalog
    const valid = output.recommendations.filter((r) => FOODS.some((f) => f.id === r.id))
    return Response.json({ summary: output.summary, recommendations: valid })
  } catch (err) {
    console.log('[v0] recommend error:', (err as Error).message)
    // graceful fallback: top rated
    const fallback = [...FOODS]
      .sort((a, b) => b.rating - a.rating)
      .slice(0, 4)
      .map((f) => ({ id: f.id, reason: 'ពេញនិយម និងវាយតម្លៃខ្ពស់', matchScore: 80 }))
    return Response.json({
      summary: 'នេះជាម្ហូបពេញនិយមសម្រាប់អ្នក',
      recommendations: fallback,
      fallback: true,
    })
  }
}
