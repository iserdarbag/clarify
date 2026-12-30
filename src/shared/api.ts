import { z } from 'zod'

// Used by the browser and by the Netlify function, so both agree on the format.

export const MODES = ['question', 'teaching', 'summary', 'test'] as const
export type Mode = (typeof MODES)[number]

export const MAX_TEXT_LENGTH = 50_000
export const MAX_IMAGE_BASE64_LENGTH = 1_000_000

export const generateRequestSchema = z.object({
  mode: z.enum(MODES),
  text: z.string().trim().min(1).max(MAX_TEXT_LENGTH),
  image: z
    .object({
      mimeType: z.enum(['image/jpeg', 'image/png', 'image/webp']),
      data: z.base64().max(MAX_IMAGE_BASE64_LENGTH),
    })
    .optional(),
})
export type GenerateRequest = z.infer<typeof generateRequestSchema>

export const LETTERS = ['A', 'B', 'C', 'D', 'E'] as const

export const testSchema = z.object({
  questions: z
    .array(
      z.object({
        question: z.string().min(1),
        options: z.array(z.string().min(1)).length(LETTERS.length),
        correctAnswer: z.enum(LETTERS),
        explanation: z.string().min(1),
      }),
    )
    .min(1),
})
export type TestQuestion = z.infer<typeof testSchema>['questions'][number]

export function scoreTest(questions: TestQuestion[], answers: Record<number, string>): number {
  return questions.filter((q, i) => answers[i] === q.correctAnswer).length
}
